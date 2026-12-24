function mx(s,e){for(var t=0;t<e.length;t++){const r=e[t];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in s)){const l=Object.getOwnPropertyDescriptor(r,o);l&&Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function wg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var kc={exports:{}},Ba={},Bc={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function gx(){if(Jp)return mt;Jp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function x(O){return O===null||typeof O!="object"?null:(O=_&&O[_]||O["@@iterator"],typeof O=="function"?O:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,R={};function v(O,J,ke){this.props=O,this.context=J,this.refs=R,this.updater=ke||M}v.prototype.isReactComponent={},v.prototype.setState=function(O,J){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,J,"setState")},v.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function S(){}S.prototype=v.prototype;function P(O,J,ke){this.props=O,this.context=J,this.refs=R,this.updater=ke||M}var N=P.prototype=new S;N.constructor=P,E(N,v.prototype),N.isPureReactComponent=!0;var L=Array.isArray,F=Object.prototype.hasOwnProperty,D={current:null},y={key:!0,ref:!0,__self:!0,__source:!0};function C(O,J,ke){var se,ge={},Ee=null,Fe=null;if(J!=null)for(se in J.ref!==void 0&&(Fe=J.ref),J.key!==void 0&&(Ee=""+J.key),J)F.call(J,se)&&!y.hasOwnProperty(se)&&(ge[se]=J[se]);var xe=arguments.length-2;if(xe===1)ge.children=ke;else if(1<xe){for(var Ge=Array(xe),St=0;St<xe;St++)Ge[St]=arguments[St+2];ge.children=Ge}if(O&&O.defaultProps)for(se in xe=O.defaultProps,xe)ge[se]===void 0&&(ge[se]=xe[se]);return{$$typeof:s,type:O,key:Ee,ref:Fe,props:ge,_owner:D.current}}function Y(O,J){return{$$typeof:s,type:O.type,key:J,ref:O.ref,props:O.props,_owner:O._owner}}function k(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function $(O){var J={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(ke){return J[ke]})}var ie=/\/+/g;function V(O,J){return typeof O=="object"&&O!==null&&O.key!=null?$(""+O.key):J.toString(36)}function re(O,J,ke,se,ge){var Ee=typeof O;(Ee==="undefined"||Ee==="boolean")&&(O=null);var Fe=!1;if(O===null)Fe=!0;else switch(Ee){case"string":case"number":Fe=!0;break;case"object":switch(O.$$typeof){case s:case e:Fe=!0}}if(Fe)return Fe=O,ge=ge(Fe),O=se===""?"."+V(Fe,0):se,L(ge)?(ke="",O!=null&&(ke=O.replace(ie,"$&/")+"/"),re(ge,J,ke,"",function(St){return St})):ge!=null&&(k(ge)&&(ge=Y(ge,ke+(!ge.key||Fe&&Fe.key===ge.key?"":(""+ge.key).replace(ie,"$&/")+"/")+O)),J.push(ge)),1;if(Fe=0,se=se===""?".":se+":",L(O))for(var xe=0;xe<O.length;xe++){Ee=O[xe];var Ge=se+V(Ee,xe);Fe+=re(Ee,J,ke,Ge,ge)}else if(Ge=x(O),typeof Ge=="function")for(O=Ge.call(O),xe=0;!(Ee=O.next()).done;)Ee=Ee.value,Ge=se+V(Ee,xe++),Fe+=re(Ee,J,ke,Ge,ge);else if(Ee==="object")throw J=String(O),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.");return Fe}function K(O,J,ke){if(O==null)return O;var se=[],ge=0;return re(O,se,"","",function(Ee){return J.call(ke,Ee,ge++)}),se}function ce(O){if(O._status===-1){var J=O._result;J=J(),J.then(function(ke){(O._status===0||O._status===-1)&&(O._status=1,O._result=ke)},function(ke){(O._status===0||O._status===-1)&&(O._status=2,O._result=ke)}),O._status===-1&&(O._status=0,O._result=J)}if(O._status===1)return O._result.default;throw O._result}var z={current:null},W={transition:null},q={ReactCurrentDispatcher:z,ReactCurrentBatchConfig:W,ReactCurrentOwner:D};function Z(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:K,forEach:function(O,J,ke){K(O,function(){J.apply(this,arguments)},ke)},count:function(O){var J=0;return K(O,function(){J++}),J},toArray:function(O){return K(O,function(J){return J})||[]},only:function(O){if(!k(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},mt.Component=v,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=P,mt.StrictMode=r,mt.Suspense=f,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,mt.act=Z,mt.cloneElement=function(O,J,ke){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var se=E({},O.props),ge=O.key,Ee=O.ref,Fe=O._owner;if(J!=null){if(J.ref!==void 0&&(Ee=J.ref,Fe=D.current),J.key!==void 0&&(ge=""+J.key),O.type&&O.type.defaultProps)var xe=O.type.defaultProps;for(Ge in J)F.call(J,Ge)&&!y.hasOwnProperty(Ge)&&(se[Ge]=J[Ge]===void 0&&xe!==void 0?xe[Ge]:J[Ge])}var Ge=arguments.length-2;if(Ge===1)se.children=ke;else if(1<Ge){xe=Array(Ge);for(var St=0;St<Ge;St++)xe[St]=arguments[St+2];se.children=xe}return{$$typeof:s,type:O.type,key:ge,ref:Ee,props:se,_owner:Fe}},mt.createContext=function(O){return O={$$typeof:c,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},mt.createElement=C,mt.createFactory=function(O){var J=C.bind(null,O);return J.type=O,J},mt.createRef=function(){return{current:null}},mt.forwardRef=function(O){return{$$typeof:h,render:O}},mt.isValidElement=k,mt.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:ce}},mt.memo=function(O,J){return{$$typeof:p,type:O,compare:J===void 0?null:J}},mt.startTransition=function(O){var J=W.transition;W.transition={};try{O()}finally{W.transition=J}},mt.unstable_act=Z,mt.useCallback=function(O,J){return z.current.useCallback(O,J)},mt.useContext=function(O){return z.current.useContext(O)},mt.useDebugValue=function(){},mt.useDeferredValue=function(O){return z.current.useDeferredValue(O)},mt.useEffect=function(O,J){return z.current.useEffect(O,J)},mt.useId=function(){return z.current.useId()},mt.useImperativeHandle=function(O,J,ke){return z.current.useImperativeHandle(O,J,ke)},mt.useInsertionEffect=function(O,J){return z.current.useInsertionEffect(O,J)},mt.useLayoutEffect=function(O,J){return z.current.useLayoutEffect(O,J)},mt.useMemo=function(O,J){return z.current.useMemo(O,J)},mt.useReducer=function(O,J,ke){return z.current.useReducer(O,J,ke)},mt.useRef=function(O){return z.current.useRef(O)},mt.useState=function(O){return z.current.useState(O)},mt.useSyncExternalStore=function(O,J,ke){return z.current.useSyncExternalStore(O,J,ke)},mt.useTransition=function(){return z.current.useTransition()},mt.version="18.3.1",mt}var em;function pf(){return em||(em=1,Bc.exports=gx()),Bc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm;function vx(){if(tm)return Ba;tm=1;var s=pf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(h,f,p){var g,_={},x=null,M=null;p!==void 0&&(x=""+p),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(M=f.ref);for(g in f)r.call(f,g)&&!l.hasOwnProperty(g)&&(_[g]=f[g]);if(h&&h.defaultProps)for(g in f=h.defaultProps,f)_[g]===void 0&&(_[g]=f[g]);return{$$typeof:e,type:h,key:x,ref:M,props:_,_owner:o.current}}return Ba.Fragment=t,Ba.jsx=c,Ba.jsxs=c,Ba}var nm;function xx(){return nm||(nm=1,kc.exports=vx()),kc.exports}var b=xx(),Me=pf();const Tg=wg(Me),_x=mx({__proto__:null,default:Tg},[Me]);var fl={},zc={exports:{}},Gn={},Hc={exports:{}},Gc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function yx(){return im||(im=1,(function(s){function e(W,q){var Z=W.length;W.push(q);e:for(;0<Z;){var O=Z-1>>>1,J=W[O];if(0<o(J,q))W[O]=q,W[Z]=J,Z=O;else break e}}function t(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var q=W[0],Z=W.pop();if(Z!==q){W[0]=Z;e:for(var O=0,J=W.length,ke=J>>>1;O<ke;){var se=2*(O+1)-1,ge=W[se],Ee=se+1,Fe=W[Ee];if(0>o(ge,Z))Ee<J&&0>o(Fe,ge)?(W[O]=Fe,W[Ee]=Z,O=Ee):(W[O]=ge,W[se]=Z,O=se);else if(Ee<J&&0>o(Fe,Z))W[O]=Fe,W[Ee]=Z,O=Ee;else break e}}return q}function o(W,q){var Z=W.sortIndex-q.sortIndex;return Z!==0?Z:W.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,h=c.now();s.unstable_now=function(){return c.now()-h}}var f=[],p=[],g=1,_=null,x=3,M=!1,E=!1,R=!1,v=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(W){for(var q=t(p);q!==null;){if(q.callback===null)r(p);else if(q.startTime<=W)r(p),q.sortIndex=q.expirationTime,e(f,q);else break;q=t(p)}}function L(W){if(R=!1,N(W),!E)if(t(f)!==null)E=!0,ce(F);else{var q=t(p);q!==null&&z(L,q.startTime-W)}}function F(W,q){E=!1,R&&(R=!1,S(C),C=-1),M=!0;var Z=x;try{for(N(q),_=t(f);_!==null&&(!(_.expirationTime>q)||W&&!$());){var O=_.callback;if(typeof O=="function"){_.callback=null,x=_.priorityLevel;var J=O(_.expirationTime<=q);q=s.unstable_now(),typeof J=="function"?_.callback=J:_===t(f)&&r(f),N(q)}else r(f);_=t(f)}if(_!==null)var ke=!0;else{var se=t(p);se!==null&&z(L,se.startTime-q),ke=!1}return ke}finally{_=null,x=Z,M=!1}}var D=!1,y=null,C=-1,Y=5,k=-1;function $(){return!(s.unstable_now()-k<Y)}function ie(){if(y!==null){var W=s.unstable_now();k=W;var q=!0;try{q=y(!0,W)}finally{q?V():(D=!1,y=null)}}else D=!1}var V;if(typeof P=="function")V=function(){P(ie)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,K=re.port2;re.port1.onmessage=ie,V=function(){K.postMessage(null)}}else V=function(){v(ie,0)};function ce(W){y=W,D||(D=!0,V())}function z(W,q){C=v(function(){W(s.unstable_now())},q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(W){W.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,ce(F))},s.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<W?Math.floor(1e3/W):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(W){switch(x){case 1:case 2:case 3:var q=3;break;default:q=x}var Z=x;x=q;try{return W()}finally{x=Z}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(W,q){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Z=x;x=W;try{return q()}finally{x=Z}},s.unstable_scheduleCallback=function(W,q,Z){var O=s.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?O+Z:O):Z=O,W){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=Z+J,W={id:g++,callback:q,priorityLevel:W,startTime:Z,expirationTime:J,sortIndex:-1},Z>O?(W.sortIndex=Z,e(p,W),t(f)===null&&W===t(p)&&(R?(S(C),C=-1):R=!0,z(L,Z-O))):(W.sortIndex=J,e(f,W),E||M||(E=!0,ce(F))),W},s.unstable_shouldYield=$,s.unstable_wrapCallback=function(W){var q=x;return function(){var Z=x;x=q;try{return W.apply(this,arguments)}finally{x=Z}}}})(Gc)),Gc}var rm;function Sx(){return rm||(rm=1,Hc.exports=yx()),Hc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function Mx(){if(sm)return Gn;sm=1;var s=pf(),e=Sx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function x(n){return f.call(_,n)?!0:f.call(g,n)?!1:p.test(n)?_[n]=!0:(g[n]=!0,!1)}function M(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,u){if(i===null||typeof i>"u"||M(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,a,u,d,m,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=w}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){v[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];v[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){v[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){v[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){v[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){v[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){v[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){v[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){v[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);v[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);v[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);v[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){v[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),v.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){v[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,u){var d=v.hasOwnProperty(i)?v[i]:null;(d!==null?d.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,d,u)&&(a=null),u||d===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,u=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),D=Symbol.for("react.portal"),y=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),$=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),K=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),z=Symbol.for("react.offscreen"),W=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var Z=Object.assign,O;function J(n){if(O===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+n}var ke=!1;function se(n,i){if(!n||ke)return"";ke=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var u=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){u=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){u=ue}n()}}catch(ue){if(ue&&u&&typeof ue.stack=="string"){for(var d=ue.stack.split(`
`),m=u.stack.split(`
`),w=d.length-1,U=m.length-1;1<=w&&0<=U&&d[w]!==m[U];)U--;for(;1<=w&&0<=U;w--,U--)if(d[w]!==m[U]){if(w!==1||U!==1)do if(w--,U--,0>U||d[w]!==m[U]){var G=`
`+d[w].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=w&&0<=U);break}}}finally{ke=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?J(n):""}function ge(n){switch(n.tag){case 5:return J(n.type);case 16:return J("Lazy");case 13:return J("Suspense");case 19:return J("SuspenseList");case 0:case 2:case 15:return n=se(n.type,!1),n;case 11:return n=se(n.type.render,!1),n;case 1:return n=se(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case y:return"Fragment";case D:return"Portal";case Y:return"Profiler";case C:return"StrictMode";case V:return"Suspense";case re:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case $:return(n.displayName||"Context")+".Consumer";case k:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case K:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case ce:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function Fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function xe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ge(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function St(n){var i=Ge(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(w){u=""+w,m.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(w){u=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function et(n){n._valueTracker||(n._valueTracker=St(n))}function wt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=Ge(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function bt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ft(n,i){var a=i.checked;return Z({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function tn(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=xe(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ot(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function _n(n,i){Ot(n,i);var a=xe(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Cn(n,i.type,a):i.hasOwnProperty("defaultValue")&&Cn(n,i.type,xe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Dt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Cn(n,i,a){(i!=="number"||bt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Xt=Array.isArray;function nn(n,i,a,u){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&u&&(n[a].defaultSelected=!0)}else{for(a=""+xe(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,u&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function yn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Z({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Pn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Xt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:xe(a)}}function X(n,i){var a=xe(i.value),u=xe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function Nn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function It(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?It(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ce,Yt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ce=Ce||document.createElement("div"),Ce.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ce.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Je(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var st={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(st).forEach(function(n){I.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),st[i]=st[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||st.hasOwnProperty(n)&&st[n]?(""+i).trim():i+"px"}function ee(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,d=T(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,d):n[a]=d}}var _e=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(n,i){if(i){if(_e[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function be(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function fe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var he=null,Ae=null,ze=null;function B(n){if(n=wa(n)){if(typeof he!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ro(i),he(n.stateNode,n.type,i))}}function de(n){Ae?ze?ze.push(n):ze=[n]:Ae=n}function ve(){if(Ae){var n=Ae,i=ze;if(ze=Ae=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function Te(n,i){return n(i)}function De(){}var Ie=!1;function nt(n,i,a){if(Ie)return n(i,a);Ie=!0;try{return Te(n,i,a)}finally{Ie=!1,(Ae!==null||ze!==null)&&(De(),ve())}}function me(n,i){var a=n.stateNode;if(a===null)return null;var u=Ro(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ut=!1;if(h)try{var We={};Object.defineProperty(We,"passive",{get:function(){ut=!0}}),window.addEventListener("test",We,We),window.removeEventListener("test",We,We)}catch{ut=!1}function Ue(n,i,a,u,d,m,w,U,G){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(a,ue)}catch(Se){this.onError(Se)}}var ot=!1,kt=null,Sn=!1,cs=null,ra={onError:function(n){ot=!0,kt=n}};function lu(n,i,a,u,d,m,w,U,G){ot=!1,kt=null,Ue.apply(ra,arguments)}function oo(n,i,a,u,d,m,w,U,G){if(lu.apply(this,arguments),ot){if(ot){var ue=kt;ot=!1,kt=null}else throw Error(t(198));Sn||(Sn=!0,cs=ue)}}function Ei(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function wi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ds(n){if(Ei(n)!==n)throw Error(t(188))}function lo(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(u=d.return,u!==null){a=u;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return ds(d),n;if(m===u)return ds(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==u.return)a=d,u=m;else{for(var w=!1,U=d.child;U;){if(U===a){w=!0,a=d,u=m;break}if(U===u){w=!0,u=d,a=m;break}U=U.sibling}if(!w){for(U=m.child;U;){if(U===a){w=!0,a=m,u=d;break}if(U===u){w=!0,u=m,a=d;break}U=U.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function sa(n){return n=lo(n),n!==null?Ur(n):null}function Ur(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Ur(n);if(i!==null)return i;n=n.sibling}return null}var aa=e.unstable_scheduleCallback,oa=e.unstable_cancelCallback,Or=e.unstable_shouldYield,uu=e.unstable_requestPaint,Gt=e.unstable_now,uo=e.unstable_getCurrentPriorityLevel,la=e.unstable_ImmediatePriority,co=e.unstable_UserBlockingPriority,fs=e.unstable_NormalPriority,fo=e.unstable_LowPriority,A=e.unstable_IdlePriority,H=null,ae=null;function te(n){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(H,n,void 0,(n.current.flags&128)===128)}catch{}}var Q=Math.clz32?Math.clz32:Le,Ne=Math.log,Xe=Math.LN2;function Le(n){return n>>>=0,n===0?32:31-(Ne(n)/Xe|0)|0}var Oe=64,Qe=4194304;function tt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function dt(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,d=n.suspendedLanes,m=n.pingedLanes,w=a&268435455;if(w!==0){var U=w&~d;U!==0?u=tt(U):(m&=w,m!==0&&(u=tt(m)))}else w=a&~d,w!==0?u=tt(w):m!==0&&(u=tt(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&d)===0&&(d=u&-u,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-Q(i),d=1<<a,u|=n[a],i&=~d;return u}function Ye(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ht(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var w=31-Q(m),U=1<<w,G=d[w];G===-1?((U&a)===0||(U&u)!==0)&&(d[w]=Ye(U,i)):G<=i&&(n.expiredLanes|=U),m&=~U}}function Ft(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ct(){var n=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),n}function At(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function $t(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Q(i),n[i]=a}function je(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Q(a),m=1<<d;i[d]=0,u[d]=-1,n[d]=-1,a&=~m}}function on(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-Q(a),d=1<<u;d&i|n[u]&i&&(n[u]|=i),a&=~d}}var Ke=0;function Ti(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var ln,ar,li,Ai,_t,Kt=!1,Mn=[],Mt=null,Lt=null,un=null,or=new Map,ua=new Map,lr=[],O0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Uf(n,i){switch(n){case"focusin":case"focusout":Mt=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":or.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ua.delete(i.pointerId)}}function ca(n,i,a,u,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:m,targetContainers:[d]},i!==null&&(i=wa(i),i!==null&&ar(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function k0(n,i,a,u,d){switch(i){case"focusin":return Mt=ca(Mt,n,i,a,u,d),!0;case"dragenter":return Lt=ca(Lt,n,i,a,u,d),!0;case"mouseover":return un=ca(un,n,i,a,u,d),!0;case"pointerover":var m=d.pointerId;return or.set(m,ca(or.get(m)||null,n,i,a,u,d)),!0;case"gotpointercapture":return m=d.pointerId,ua.set(m,ca(ua.get(m)||null,n,i,a,u,d)),!0}return!1}function Of(n){var i=kr(n.target);if(i!==null){var a=Ei(i);if(a!==null){if(i=a.tag,i===13){if(i=wi(a),i!==null){n.blockedOn=i,_t(n.priority,function(){li(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ho(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=du(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Pe=u,a.target.dispatchEvent(u),Pe=null}else return i=wa(a),i!==null&&ar(i),n.blockedOn=a,!1;i.shift()}return!0}function kf(n,i,a){ho(n)&&a.delete(i)}function B0(){Kt=!1,Mt!==null&&ho(Mt)&&(Mt=null),Lt!==null&&ho(Lt)&&(Lt=null),un!==null&&ho(un)&&(un=null),or.forEach(kf),ua.forEach(kf)}function da(n,i){n.blockedOn===i&&(n.blockedOn=null,Kt||(Kt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,B0)))}function fa(n){function i(d){return da(d,n)}if(0<Mn.length){da(Mn[0],n);for(var a=1;a<Mn.length;a++){var u=Mn[a];u.blockedOn===n&&(u.blockedOn=null)}}for(Mt!==null&&da(Mt,n),Lt!==null&&da(Lt,n),un!==null&&da(un,n),or.forEach(i),ua.forEach(i),a=0;a<lr.length;a++)u=lr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)Of(a),a.blockedOn===null&&lr.shift()}var hs=L.ReactCurrentBatchConfig,po=!0;function z0(n,i,a,u){var d=Ke,m=hs.transition;hs.transition=null;try{Ke=1,cu(n,i,a,u)}finally{Ke=d,hs.transition=m}}function H0(n,i,a,u){var d=Ke,m=hs.transition;hs.transition=null;try{Ke=4,cu(n,i,a,u)}finally{Ke=d,hs.transition=m}}function cu(n,i,a,u){if(po){var d=du(n,i,a,u);if(d===null)bu(n,i,u,mo,a),Uf(n,u);else if(k0(d,n,i,a,u))u.stopPropagation();else if(Uf(n,u),i&4&&-1<O0.indexOf(n)){for(;d!==null;){var m=wa(d);if(m!==null&&ln(m),m=du(n,i,a,u),m===null&&bu(n,i,u,mo,a),m===d)break;d=m}d!==null&&u.stopPropagation()}else bu(n,i,u,null,a)}}var mo=null;function du(n,i,a,u){if(mo=null,n=fe(u),n=kr(n),n!==null)if(i=Ei(n),i===null)n=null;else if(a=i.tag,a===13){if(n=wi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return mo=n,null}function Bf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uo()){case la:return 1;case co:return 4;case fs:case fo:return 16;case A:return 536870912;default:return 16}default:return 16}}var ur=null,fu=null,go=null;function zf(){if(go)return go;var n,i=fu,a=i.length,u,d="value"in ur?ur.value:ur.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var w=a-n;for(u=1;u<=w&&i[a-u]===d[m-u];u++);return go=d.slice(n,1<u?1-u:void 0)}function vo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function xo(){return!0}function Hf(){return!1}function Xn(n){function i(a,u,d,m,w){this._reactName=a,this._targetInst=d,this.type=u,this.nativeEvent=m,this.target=w,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?xo:Hf,this.isPropagationStopped=Hf,this}return Z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=xo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=xo)},persist:function(){},isPersistent:xo}),i}var ps={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hu=Xn(ps),ha=Z({},ps,{view:0,detail:0}),G0=Xn(ha),pu,mu,pa,_o=Z({},ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==pa&&(pa&&n.type==="mousemove"?(pu=n.screenX-pa.screenX,mu=n.screenY-pa.screenY):mu=pu=0,pa=n),pu)},movementY:function(n){return"movementY"in n?n.movementY:mu}}),Gf=Xn(_o),V0=Z({},_o,{dataTransfer:0}),W0=Xn(V0),X0=Z({},ha,{relatedTarget:0}),gu=Xn(X0),j0=Z({},ps,{animationName:0,elapsedTime:0,pseudoElement:0}),q0=Xn(j0),Y0=Z({},ps,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),$0=Xn(Y0),K0=Z({},ps,{data:0}),Vf=Xn(K0),Z0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Q0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},J0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ev(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=J0[n])?!!i[n]:!1}function vu(){return ev}var tv=Z({},ha,{key:function(n){if(n.key){var i=Z0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=vo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Q0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vu,charCode:function(n){return n.type==="keypress"?vo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?vo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),nv=Xn(tv),iv=Z({},_o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wf=Xn(iv),rv=Z({},ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vu}),sv=Xn(rv),av=Z({},ps,{propertyName:0,elapsedTime:0,pseudoElement:0}),ov=Xn(av),lv=Z({},_o,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),uv=Xn(lv),cv=[9,13,27,32],xu=h&&"CompositionEvent"in window,ma=null;h&&"documentMode"in document&&(ma=document.documentMode);var dv=h&&"TextEvent"in window&&!ma,Xf=h&&(!xu||ma&&8<ma&&11>=ma),jf=" ",qf=!1;function Yf(n,i){switch(n){case"keyup":return cv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $f(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ms=!1;function fv(n,i){switch(n){case"compositionend":return $f(i);case"keypress":return i.which!==32?null:(qf=!0,jf);case"textInput":return n=i.data,n===jf&&qf?null:n;default:return null}}function hv(n,i){if(ms)return n==="compositionend"||!xu&&Yf(n,i)?(n=zf(),go=fu=ur=null,ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Xf&&i.locale!=="ko"?null:i.data;default:return null}}var pv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!pv[n.type]:i==="textarea"}function Zf(n,i,a,u){de(u),i=wo(i,"onChange"),0<i.length&&(a=new hu("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var ga=null,va=null;function mv(n){mh(n,0)}function yo(n){var i=ys(n);if(wt(i))return n}function gv(n,i){if(n==="change")return i}var Qf=!1;if(h){var _u;if(h){var yu="oninput"in document;if(!yu){var Jf=document.createElement("div");Jf.setAttribute("oninput","return;"),yu=typeof Jf.oninput=="function"}_u=yu}else _u=!1;Qf=_u&&(!document.documentMode||9<document.documentMode)}function eh(){ga&&(ga.detachEvent("onpropertychange",th),va=ga=null)}function th(n){if(n.propertyName==="value"&&yo(va)){var i=[];Zf(i,va,n,fe(n)),nt(mv,i)}}function vv(n,i,a){n==="focusin"?(eh(),ga=i,va=a,ga.attachEvent("onpropertychange",th)):n==="focusout"&&eh()}function xv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yo(va)}function _v(n,i){if(n==="click")return yo(i)}function yv(n,i){if(n==="input"||n==="change")return yo(i)}function Sv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ui=typeof Object.is=="function"?Object.is:Sv;function xa(n,i){if(ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var d=a[u];if(!f.call(i,d)||!ui(n[d],i[d]))return!1}return!0}function nh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ih(n,i){var a=nh(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=nh(a)}}function rh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?rh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function sh(){for(var n=window,i=bt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=bt(n.document)}return i}function Su(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Mv(n){var i=sh(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&rh(a.ownerDocument.documentElement,a)){if(u!==null&&Su(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(u.start,d);u=u.end===void 0?m:Math.min(u.end,d),!n.extend&&m>u&&(d=u,u=m,m=d),d=ih(a,m);var w=ih(a,u);d&&w&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>u?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Ev=h&&"documentMode"in document&&11>=document.documentMode,gs=null,Mu=null,_a=null,Eu=!1;function ah(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Eu||gs==null||gs!==bt(u)||(u=gs,"selectionStart"in u&&Su(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),_a&&xa(_a,u)||(_a=u,u=wo(Mu,"onSelect"),0<u.length&&(i=new hu("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=gs)))}function So(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var vs={animationend:So("Animation","AnimationEnd"),animationiteration:So("Animation","AnimationIteration"),animationstart:So("Animation","AnimationStart"),transitionend:So("Transition","TransitionEnd")},wu={},oh={};h&&(oh=document.createElement("div").style,"AnimationEvent"in window||(delete vs.animationend.animation,delete vs.animationiteration.animation,delete vs.animationstart.animation),"TransitionEvent"in window||delete vs.transitionend.transition);function Mo(n){if(wu[n])return wu[n];if(!vs[n])return n;var i=vs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in oh)return wu[n]=i[a];return n}var lh=Mo("animationend"),uh=Mo("animationiteration"),ch=Mo("animationstart"),dh=Mo("transitionend"),fh=new Map,hh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cr(n,i){fh.set(n,i),l(i,[n])}for(var Tu=0;Tu<hh.length;Tu++){var Au=hh[Tu],wv=Au.toLowerCase(),Tv=Au[0].toUpperCase()+Au.slice(1);cr(wv,"on"+Tv)}cr(lh,"onAnimationEnd"),cr(uh,"onAnimationIteration"),cr(ch,"onAnimationStart"),cr("dblclick","onDoubleClick"),cr("focusin","onFocus"),cr("focusout","onBlur"),cr(dh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ya="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Av=new Set("cancel close invalid load scroll toggle".split(" ").concat(ya));function ph(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,oo(u,i,void 0,n),n.currentTarget=null}function mh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],d=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var w=u.length-1;0<=w;w--){var U=u[w],G=U.instance,ue=U.currentTarget;if(U=U.listener,G!==m&&d.isPropagationStopped())break e;ph(d,U,ue),m=G}else for(w=0;w<u.length;w++){if(U=u[w],G=U.instance,ue=U.currentTarget,U=U.listener,G!==m&&d.isPropagationStopped())break e;ph(d,U,ue),m=G}}}if(Sn)throw n=cs,Sn=!1,cs=null,n}function Bt(n,i){var a=i[Iu];a===void 0&&(a=i[Iu]=new Set);var u=n+"__bubble";a.has(u)||(gh(i,n,2,!1),a.add(u))}function Ru(n,i,a){var u=0;i&&(u|=4),gh(a,n,u,i)}var Eo="_reactListening"+Math.random().toString(36).slice(2);function Sa(n){if(!n[Eo]){n[Eo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Av.has(a)||Ru(a,!1,n),Ru(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Eo]||(i[Eo]=!0,Ru("selectionchange",!1,i))}}function gh(n,i,a,u){switch(Bf(i)){case 1:var d=z0;break;case 4:d=H0;break;default:d=cu}a=d.bind(null,i,a,n),d=void 0,!ut||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),u?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function bu(n,i,a,u,d){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var w=u.tag;if(w===3||w===4){var U=u.stateNode.containerInfo;if(U===d||U.nodeType===8&&U.parentNode===d)break;if(w===4)for(w=u.return;w!==null;){var G=w.tag;if((G===3||G===4)&&(G=w.stateNode.containerInfo,G===d||G.nodeType===8&&G.parentNode===d))return;w=w.return}for(;U!==null;){if(w=kr(U),w===null)return;if(G=w.tag,G===5||G===6){u=m=w;continue e}U=U.parentNode}}u=u.return}nt(function(){var ue=m,Se=fe(a),we=[];e:{var ye=fh.get(n);if(ye!==void 0){var He=hu,qe=n;switch(n){case"keypress":if(vo(a)===0)break e;case"keydown":case"keyup":He=nv;break;case"focusin":qe="focus",He=gu;break;case"focusout":qe="blur",He=gu;break;case"beforeblur":case"afterblur":He=gu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=Gf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=W0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=sv;break;case lh:case uh:case ch:He=q0;break;case dh:He=ov;break;case"scroll":He=G0;break;case"wheel":He=uv;break;case"copy":case"cut":case"paste":He=$0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Wf}var $e=(i&4)!==0,en=!$e&&n==="scroll",ne=$e?ye!==null?ye+"Capture":null:ye;$e=[];for(var j=ue,oe;j!==null;){oe=j;var Re=oe.stateNode;if(oe.tag===5&&Re!==null&&(oe=Re,ne!==null&&(Re=me(j,ne),Re!=null&&$e.push(Ma(j,Re,oe)))),en)break;j=j.return}0<$e.length&&(ye=new He(ye,qe,null,a,Se),we.push({event:ye,listeners:$e}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",ye&&a!==Pe&&(qe=a.relatedTarget||a.fromElement)&&(kr(qe)||qe[Bi]))break e;if((He||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,He?(qe=a.relatedTarget||a.toElement,He=ue,qe=qe?kr(qe):null,qe!==null&&(en=Ei(qe),qe!==en||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(He=null,qe=ue),He!==qe)){if($e=Gf,Re="onMouseLeave",ne="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&($e=Wf,Re="onPointerLeave",ne="onPointerEnter",j="pointer"),en=He==null?ye:ys(He),oe=qe==null?ye:ys(qe),ye=new $e(Re,j+"leave",He,a,Se),ye.target=en,ye.relatedTarget=oe,Re=null,kr(Se)===ue&&($e=new $e(ne,j+"enter",qe,a,Se),$e.target=oe,$e.relatedTarget=en,Re=$e),en=Re,He&&qe)t:{for($e=He,ne=qe,j=0,oe=$e;oe;oe=xs(oe))j++;for(oe=0,Re=ne;Re;Re=xs(Re))oe++;for(;0<j-oe;)$e=xs($e),j--;for(;0<oe-j;)ne=xs(ne),oe--;for(;j--;){if($e===ne||ne!==null&&$e===ne.alternate)break t;$e=xs($e),ne=xs(ne)}$e=null}else $e=null;He!==null&&vh(we,ye,He,$e,!1),qe!==null&&en!==null&&vh(we,en,qe,$e,!0)}}e:{if(ye=ue?ys(ue):window,He=ye.nodeName&&ye.nodeName.toLowerCase(),He==="select"||He==="input"&&ye.type==="file")var Ze=gv;else if(Kf(ye))if(Qf)Ze=yv;else{Ze=xv;var it=vv}else(He=ye.nodeName)&&He.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ze=_v);if(Ze&&(Ze=Ze(n,ue))){Zf(we,Ze,a,Se);break e}it&&it(n,ye,ue),n==="focusout"&&(it=ye._wrapperState)&&it.controlled&&ye.type==="number"&&Cn(ye,"number",ye.value)}switch(it=ue?ys(ue):window,n){case"focusin":(Kf(it)||it.contentEditable==="true")&&(gs=it,Mu=ue,_a=null);break;case"focusout":_a=Mu=gs=null;break;case"mousedown":Eu=!0;break;case"contextmenu":case"mouseup":case"dragend":Eu=!1,ah(we,a,Se);break;case"selectionchange":if(Ev)break;case"keydown":case"keyup":ah(we,a,Se)}var rt;if(xu)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else ms?Yf(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Xf&&a.locale!=="ko"&&(ms||at!=="onCompositionStart"?at==="onCompositionEnd"&&ms&&(rt=zf()):(ur=Se,fu="value"in ur?ur.value:ur.textContent,ms=!0)),it=wo(ue,at),0<it.length&&(at=new Vf(at,n,null,a,Se),we.push({event:at,listeners:it}),rt?at.data=rt:(rt=$f(a),rt!==null&&(at.data=rt)))),(rt=dv?fv(n,a):hv(n,a))&&(ue=wo(ue,"onBeforeInput"),0<ue.length&&(Se=new Vf("onBeforeInput","beforeinput",null,a,Se),we.push({event:Se,listeners:ue}),Se.data=rt))}mh(we,i)})}function Ma(n,i,a){return{instance:n,listener:i,currentTarget:a}}function wo(n,i){for(var a=i+"Capture",u=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=me(n,a),m!=null&&u.unshift(Ma(n,m,d)),m=me(n,i),m!=null&&u.push(Ma(n,m,d))),n=n.return}return u}function xs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function vh(n,i,a,u,d){for(var m=i._reactName,w=[];a!==null&&a!==u;){var U=a,G=U.alternate,ue=U.stateNode;if(G!==null&&G===u)break;U.tag===5&&ue!==null&&(U=ue,d?(G=me(a,m),G!=null&&w.unshift(Ma(a,G,U))):d||(G=me(a,m),G!=null&&w.push(Ma(a,G,U)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Rv=/\r\n?/g,bv=/\u0000|\uFFFD/g;function xh(n){return(typeof n=="string"?n:""+n).replace(Rv,`
`).replace(bv,"")}function To(n,i,a){if(i=xh(i),xh(n)!==i&&a)throw Error(t(425))}function Ao(){}var Cu=null,Pu=null;function Nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lu=typeof setTimeout=="function"?setTimeout:void 0,Cv=typeof clearTimeout=="function"?clearTimeout:void 0,_h=typeof Promise=="function"?Promise:void 0,Pv=typeof queueMicrotask=="function"?queueMicrotask:typeof _h<"u"?function(n){return _h.resolve(null).then(n).catch(Nv)}:Lu;function Nv(n){setTimeout(function(){throw n})}function Du(n,i){var a=i,u=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(u===0){n.removeChild(d),fa(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=d}while(a);fa(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function yh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var _s=Math.random().toString(36).slice(2),Ri="__reactFiber$"+_s,Ea="__reactProps$"+_s,Bi="__reactContainer$"+_s,Iu="__reactEvents$"+_s,Lv="__reactListeners$"+_s,Dv="__reactHandles$"+_s;function kr(n){var i=n[Ri];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ri]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=yh(n);n!==null;){if(a=n[Ri])return a;n=yh(n)}return i}n=a,a=n.parentNode}return null}function wa(n){return n=n[Ri]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ys(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ro(n){return n[Ea]||null}var Fu=[],Ss=-1;function fr(n){return{current:n}}function zt(n){0>Ss||(n.current=Fu[Ss],Fu[Ss]=null,Ss--)}function Ut(n,i){Ss++,Fu[Ss]=n.current,n.current=i}var hr={},En=fr(hr),On=fr(!1),Br=hr;function Ms(n,i){var a=n.type.contextTypes;if(!a)return hr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function kn(n){return n=n.childContextTypes,n!=null}function bo(){zt(On),zt(En)}function Sh(n,i,a){if(En.current!==hr)throw Error(t(168));Ut(En,i),Ut(On,a)}function Mh(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var d in u)if(!(d in i))throw Error(t(108,Fe(n)||"Unknown",d));return Z({},a,u)}function Co(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,Br=En.current,Ut(En,n),Ut(On,On.current),!0}function Eh(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=Mh(n,i,Br),u.__reactInternalMemoizedMergedChildContext=n,zt(On),zt(En),Ut(En,n)):zt(On),Ut(On,a)}var zi=null,Po=!1,Uu=!1;function wh(n){zi===null?zi=[n]:zi.push(n)}function Iv(n){Po=!0,wh(n)}function pr(){if(!Uu&&zi!==null){Uu=!0;var n=0,i=Ke;try{var a=zi;for(Ke=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}zi=null,Po=!1}catch(d){throw zi!==null&&(zi=zi.slice(n+1)),aa(la,pr),d}finally{Ke=i,Uu=!1}}return null}var Es=[],ws=0,No=null,Lo=0,Jn=[],ei=0,zr=null,Hi=1,Gi="";function Hr(n,i){Es[ws++]=Lo,Es[ws++]=No,No=n,Lo=i}function Th(n,i,a){Jn[ei++]=Hi,Jn[ei++]=Gi,Jn[ei++]=zr,zr=n;var u=Hi;n=Gi;var d=32-Q(u)-1;u&=~(1<<d),a+=1;var m=32-Q(i)+d;if(30<m){var w=d-d%5;m=(u&(1<<w)-1).toString(32),u>>=w,d-=w,Hi=1<<32-Q(i)+d|a<<d|u,Gi=m+n}else Hi=1<<m|a<<d|u,Gi=n}function Ou(n){n.return!==null&&(Hr(n,1),Th(n,1,0))}function ku(n){for(;n===No;)No=Es[--ws],Es[ws]=null,Lo=Es[--ws],Es[ws]=null;for(;n===zr;)zr=Jn[--ei],Jn[ei]=null,Gi=Jn[--ei],Jn[ei]=null,Hi=Jn[--ei],Jn[ei]=null}var jn=null,qn=null,Vt=!1,ci=null;function Ah(n,i){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Rh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,qn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=zr!==null?{id:Hi,overflow:Gi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,jn=n,qn=null,!0):!1;default:return!1}}function Bu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function zu(n){if(Vt){var i=qn;if(i){var a=i;if(!Rh(n,i)){if(Bu(n))throw Error(t(418));i=dr(a.nextSibling);var u=jn;i&&Rh(n,i)?Ah(u,a):(n.flags=n.flags&-4097|2,Vt=!1,jn=n)}}else{if(Bu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,jn=n}}}function bh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function Do(n){if(n!==jn)return!1;if(!Vt)return bh(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Nu(n.type,n.memoizedProps)),i&&(i=qn)){if(Bu(n))throw Ch(),Error(t(418));for(;i;)Ah(n,i),i=dr(i.nextSibling)}if(bh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){qn=dr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}qn=null}}else qn=jn?dr(n.stateNode.nextSibling):null;return!0}function Ch(){for(var n=qn;n;)n=dr(n.nextSibling)}function Ts(){qn=jn=null,Vt=!1}function Hu(n){ci===null?ci=[n]:ci.push(n)}var Fv=L.ReactCurrentBatchConfig;function Ta(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var d=u,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(w){var U=d.refs;w===null?delete U[m]:U[m]=w},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Io(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Ph(n){var i=n._init;return i(n._payload)}function Nh(n){function i(ne,j){if(n){var oe=ne.deletions;oe===null?(ne.deletions=[j],ne.flags|=16):oe.push(j)}}function a(ne,j){if(!n)return null;for(;j!==null;)i(ne,j),j=j.sibling;return null}function u(ne,j){for(ne=new Map;j!==null;)j.key!==null?ne.set(j.key,j):ne.set(j.index,j),j=j.sibling;return ne}function d(ne,j){return ne=Mr(ne,j),ne.index=0,ne.sibling=null,ne}function m(ne,j,oe){return ne.index=oe,n?(oe=ne.alternate,oe!==null?(oe=oe.index,oe<j?(ne.flags|=2,j):oe):(ne.flags|=2,j)):(ne.flags|=1048576,j)}function w(ne){return n&&ne.alternate===null&&(ne.flags|=2),ne}function U(ne,j,oe,Re){return j===null||j.tag!==6?(j=Lc(oe,ne.mode,Re),j.return=ne,j):(j=d(j,oe),j.return=ne,j)}function G(ne,j,oe,Re){var Ze=oe.type;return Ze===y?Se(ne,j,oe.props.children,Re,oe.key):j!==null&&(j.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ce&&Ph(Ze)===j.type)?(Re=d(j,oe.props),Re.ref=Ta(ne,j,oe),Re.return=ne,Re):(Re=rl(oe.type,oe.key,oe.props,null,ne.mode,Re),Re.ref=Ta(ne,j,oe),Re.return=ne,Re)}function ue(ne,j,oe,Re){return j===null||j.tag!==4||j.stateNode.containerInfo!==oe.containerInfo||j.stateNode.implementation!==oe.implementation?(j=Dc(oe,ne.mode,Re),j.return=ne,j):(j=d(j,oe.children||[]),j.return=ne,j)}function Se(ne,j,oe,Re,Ze){return j===null||j.tag!==7?(j=$r(oe,ne.mode,Re,Ze),j.return=ne,j):(j=d(j,oe),j.return=ne,j)}function we(ne,j,oe){if(typeof j=="string"&&j!==""||typeof j=="number")return j=Lc(""+j,ne.mode,oe),j.return=ne,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case F:return oe=rl(j.type,j.key,j.props,null,ne.mode,oe),oe.ref=Ta(ne,null,j),oe.return=ne,oe;case D:return j=Dc(j,ne.mode,oe),j.return=ne,j;case ce:var Re=j._init;return we(ne,Re(j._payload),oe)}if(Xt(j)||q(j))return j=$r(j,ne.mode,oe,null),j.return=ne,j;Io(ne,j)}return null}function ye(ne,j,oe,Re){var Ze=j!==null?j.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return Ze!==null?null:U(ne,j,""+oe,Re);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case F:return oe.key===Ze?G(ne,j,oe,Re):null;case D:return oe.key===Ze?ue(ne,j,oe,Re):null;case ce:return Ze=oe._init,ye(ne,j,Ze(oe._payload),Re)}if(Xt(oe)||q(oe))return Ze!==null?null:Se(ne,j,oe,Re,null);Io(ne,oe)}return null}function He(ne,j,oe,Re,Ze){if(typeof Re=="string"&&Re!==""||typeof Re=="number")return ne=ne.get(oe)||null,U(j,ne,""+Re,Ze);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case F:return ne=ne.get(Re.key===null?oe:Re.key)||null,G(j,ne,Re,Ze);case D:return ne=ne.get(Re.key===null?oe:Re.key)||null,ue(j,ne,Re,Ze);case ce:var it=Re._init;return He(ne,j,oe,it(Re._payload),Ze)}if(Xt(Re)||q(Re))return ne=ne.get(oe)||null,Se(j,ne,Re,Ze,null);Io(j,Re)}return null}function qe(ne,j,oe,Re){for(var Ze=null,it=null,rt=j,at=j=0,gn=null;rt!==null&&at<oe.length;at++){rt.index>at?(gn=rt,rt=null):gn=rt.sibling;var Tt=ye(ne,rt,oe[at],Re);if(Tt===null){rt===null&&(rt=gn);break}n&&rt&&Tt.alternate===null&&i(ne,rt),j=m(Tt,j,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt,rt=gn}if(at===oe.length)return a(ne,rt),Vt&&Hr(ne,at),Ze;if(rt===null){for(;at<oe.length;at++)rt=we(ne,oe[at],Re),rt!==null&&(j=m(rt,j,at),it===null?Ze=rt:it.sibling=rt,it=rt);return Vt&&Hr(ne,at),Ze}for(rt=u(ne,rt);at<oe.length;at++)gn=He(rt,ne,at,oe[at],Re),gn!==null&&(n&&gn.alternate!==null&&rt.delete(gn.key===null?at:gn.key),j=m(gn,j,at),it===null?Ze=gn:it.sibling=gn,it=gn);return n&&rt.forEach(function(Er){return i(ne,Er)}),Vt&&Hr(ne,at),Ze}function $e(ne,j,oe,Re){var Ze=q(oe);if(typeof Ze!="function")throw Error(t(150));if(oe=Ze.call(oe),oe==null)throw Error(t(151));for(var it=Ze=null,rt=j,at=j=0,gn=null,Tt=oe.next();rt!==null&&!Tt.done;at++,Tt=oe.next()){rt.index>at?(gn=rt,rt=null):gn=rt.sibling;var Er=ye(ne,rt,Tt.value,Re);if(Er===null){rt===null&&(rt=gn);break}n&&rt&&Er.alternate===null&&i(ne,rt),j=m(Er,j,at),it===null?Ze=Er:it.sibling=Er,it=Er,rt=gn}if(Tt.done)return a(ne,rt),Vt&&Hr(ne,at),Ze;if(rt===null){for(;!Tt.done;at++,Tt=oe.next())Tt=we(ne,Tt.value,Re),Tt!==null&&(j=m(Tt,j,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt);return Vt&&Hr(ne,at),Ze}for(rt=u(ne,rt);!Tt.done;at++,Tt=oe.next())Tt=He(rt,ne,at,Tt.value,Re),Tt!==null&&(n&&Tt.alternate!==null&&rt.delete(Tt.key===null?at:Tt.key),j=m(Tt,j,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt);return n&&rt.forEach(function(px){return i(ne,px)}),Vt&&Hr(ne,at),Ze}function en(ne,j,oe,Re){if(typeof oe=="object"&&oe!==null&&oe.type===y&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case F:e:{for(var Ze=oe.key,it=j;it!==null;){if(it.key===Ze){if(Ze=oe.type,Ze===y){if(it.tag===7){a(ne,it.sibling),j=d(it,oe.props.children),j.return=ne,ne=j;break e}}else if(it.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ce&&Ph(Ze)===it.type){a(ne,it.sibling),j=d(it,oe.props),j.ref=Ta(ne,it,oe),j.return=ne,ne=j;break e}a(ne,it);break}else i(ne,it);it=it.sibling}oe.type===y?(j=$r(oe.props.children,ne.mode,Re,oe.key),j.return=ne,ne=j):(Re=rl(oe.type,oe.key,oe.props,null,ne.mode,Re),Re.ref=Ta(ne,j,oe),Re.return=ne,ne=Re)}return w(ne);case D:e:{for(it=oe.key;j!==null;){if(j.key===it)if(j.tag===4&&j.stateNode.containerInfo===oe.containerInfo&&j.stateNode.implementation===oe.implementation){a(ne,j.sibling),j=d(j,oe.children||[]),j.return=ne,ne=j;break e}else{a(ne,j);break}else i(ne,j);j=j.sibling}j=Dc(oe,ne.mode,Re),j.return=ne,ne=j}return w(ne);case ce:return it=oe._init,en(ne,j,it(oe._payload),Re)}if(Xt(oe))return qe(ne,j,oe,Re);if(q(oe))return $e(ne,j,oe,Re);Io(ne,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,j!==null&&j.tag===6?(a(ne,j.sibling),j=d(j,oe),j.return=ne,ne=j):(a(ne,j),j=Lc(oe,ne.mode,Re),j.return=ne,ne=j),w(ne)):a(ne,j)}return en}var As=Nh(!0),Lh=Nh(!1),Fo=fr(null),Uo=null,Rs=null,Gu=null;function Vu(){Gu=Rs=Uo=null}function Wu(n){var i=Fo.current;zt(Fo),n._currentValue=i}function Xu(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function bs(n,i){Uo=n,Gu=Rs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Bn=!0),n.firstContext=null)}function ti(n){var i=n._currentValue;if(Gu!==n)if(n={context:n,memoizedValue:i,next:null},Rs===null){if(Uo===null)throw Error(t(308));Rs=n,Uo.dependencies={lanes:0,firstContext:n}}else Rs=Rs.next=n;return i}var Gr=null;function ju(n){Gr===null?Gr=[n]:Gr.push(n)}function Dh(n,i,a,u){var d=i.interleaved;return d===null?(a.next=a,ju(i)):(a.next=d.next,d.next=a),i.interleaved=a,Vi(n,u)}function Vi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var mr=!1;function qu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ih(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function gr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Et&2)!==0){var d=u.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),u.pending=i,Vi(n,a)}return d=u.interleaved,d===null?(i.next=i,ju(u)):(i.next=d.next,d.next=i),u.interleaved=i,Vi(n,a)}function Oo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,on(n,a)}}function Fh(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=w:m=m.next=w,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:u.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ko(n,i,a,u){var d=n.updateQueue;mr=!1;var m=d.firstBaseUpdate,w=d.lastBaseUpdate,U=d.shared.pending;if(U!==null){d.shared.pending=null;var G=U,ue=G.next;G.next=null,w===null?m=ue:w.next=ue,w=G;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,U=Se.lastBaseUpdate,U!==w&&(U===null?Se.firstBaseUpdate=ue:U.next=ue,Se.lastBaseUpdate=G))}if(m!==null){var we=d.baseState;w=0,Se=ue=G=null,U=m;do{var ye=U.lane,He=U.eventTime;if((u&ye)===ye){Se!==null&&(Se=Se.next={eventTime:He,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var qe=n,$e=U;switch(ye=i,He=a,$e.tag){case 1:if(qe=$e.payload,typeof qe=="function"){we=qe.call(He,we,ye);break e}we=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=$e.payload,ye=typeof qe=="function"?qe.call(He,we,ye):qe,ye==null)break e;we=Z({},we,ye);break e;case 2:mr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ye=d.effects,ye===null?d.effects=[U]:ye.push(U))}else He={eventTime:He,lane:ye,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Se===null?(ue=Se=He,G=we):Se=Se.next=He,w|=ye;if(U=U.next,U===null){if(U=d.shared.pending,U===null)break;ye=U,U=ye.next,ye.next=null,d.lastBaseUpdate=ye,d.shared.pending=null}}while(!0);if(Se===null&&(G=we),d.baseState=G,d.firstBaseUpdate=ue,d.lastBaseUpdate=Se,i=d.shared.interleaved,i!==null){d=i;do w|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Xr|=w,n.lanes=w,n.memoizedState=we}}function Uh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],d=u.callback;if(d!==null){if(u.callback=null,u=a,typeof d!="function")throw Error(t(191,d));d.call(u)}}}var Aa={},bi=fr(Aa),Ra=fr(Aa),ba=fr(Aa);function Vr(n){if(n===Aa)throw Error(t(174));return n}function Yu(n,i){switch(Ut(ba,i),Ut(Ra,n),Ut(bi,Aa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Nt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Nt(i,n)}zt(bi),Ut(bi,i)}function Cs(){zt(bi),zt(Ra),zt(ba)}function Oh(n){Vr(ba.current);var i=Vr(bi.current),a=Nt(i,n.type);i!==a&&(Ut(Ra,n),Ut(bi,a))}function $u(n){Ra.current===n&&(zt(bi),zt(Ra))}var jt=fr(0);function Bo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ku=[];function Zu(){for(var n=0;n<Ku.length;n++)Ku[n]._workInProgressVersionPrimary=null;Ku.length=0}var zo=L.ReactCurrentDispatcher,Qu=L.ReactCurrentBatchConfig,Wr=0,qt=null,cn=null,pn=null,Ho=!1,Ca=!1,Pa=0,Uv=0;function wn(){throw Error(t(321))}function Ju(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ui(n[a],i[a]))return!1;return!0}function ec(n,i,a,u,d,m){if(Wr=m,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,zo.current=n===null||n.memoizedState===null?zv:Hv,n=a(u,d),Ca){m=0;do{if(Ca=!1,Pa=0,25<=m)throw Error(t(301));m+=1,pn=cn=null,i.updateQueue=null,zo.current=Gv,n=a(u,d)}while(Ca)}if(zo.current=Wo,i=cn!==null&&cn.next!==null,Wr=0,pn=cn=qt=null,Ho=!1,i)throw Error(t(300));return n}function tc(){var n=Pa!==0;return Pa=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?qt.memoizedState=pn=n:pn=pn.next=n,pn}function ni(){if(cn===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=cn.next;var i=pn===null?qt.memoizedState:pn.next;if(i!==null)pn=i,cn=n;else{if(n===null)throw Error(t(310));cn=n,n={memoizedState:cn.memoizedState,baseState:cn.baseState,baseQueue:cn.baseQueue,queue:cn.queue,next:null},pn===null?qt.memoizedState=pn=n:pn=pn.next=n}return pn}function Na(n,i){return typeof i=="function"?i(n):i}function nc(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=cn,d=u.baseQueue,m=a.pending;if(m!==null){if(d!==null){var w=d.next;d.next=m.next,m.next=w}u.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,u=u.baseState;var U=w=null,G=null,ue=m;do{var Se=ue.lane;if((Wr&Se)===Se)G!==null&&(G=G.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),u=ue.hasEagerState?ue.eagerState:n(u,ue.action);else{var we={lane:Se,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};G===null?(U=G=we,w=u):G=G.next=we,qt.lanes|=Se,Xr|=Se}ue=ue.next}while(ue!==null&&ue!==m);G===null?w=u:G.next=U,ui(u,i.memoizedState)||(Bn=!0),i.memoizedState=u,i.baseState=w,i.baseQueue=G,a.lastRenderedState=u}if(n=a.interleaved,n!==null){d=n;do m=d.lane,qt.lanes|=m,Xr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function ic(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do m=n(m,w.action),w=w.next;while(w!==d);ui(m,i.memoizedState)||(Bn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,u]}function kh(){}function Bh(n,i){var a=qt,u=ni(),d=i(),m=!ui(u.memoizedState,d);if(m&&(u.memoizedState=d,Bn=!0),u=u.queue,rc(Gh.bind(null,a,u,n),[n]),u.getSnapshot!==i||m||pn!==null&&pn.memoizedState.tag&1){if(a.flags|=2048,La(9,Hh.bind(null,a,u,d,i),void 0,null),mn===null)throw Error(t(349));(Wr&30)!==0||zh(a,i,d)}return d}function zh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Hh(n,i,a,u){i.value=a,i.getSnapshot=u,Vh(i)&&Wh(n)}function Gh(n,i,a){return a(function(){Vh(i)&&Wh(n)})}function Vh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ui(n,a)}catch{return!0}}function Wh(n){var i=Vi(n,1);i!==null&&pi(i,n,1,-1)}function Xh(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:n},i.queue=n,n=n.dispatch=Bv.bind(null,qt,n),[i.memoizedState,n]}function La(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function jh(){return ni().memoizedState}function Go(n,i,a,u){var d=Ci();qt.flags|=n,d.memoizedState=La(1|i,a,void 0,u===void 0?null:u)}function Vo(n,i,a,u){var d=ni();u=u===void 0?null:u;var m=void 0;if(cn!==null){var w=cn.memoizedState;if(m=w.destroy,u!==null&&Ju(u,w.deps)){d.memoizedState=La(i,a,m,u);return}}qt.flags|=n,d.memoizedState=La(1|i,a,m,u)}function qh(n,i){return Go(8390656,8,n,i)}function rc(n,i){return Vo(2048,8,n,i)}function Yh(n,i){return Vo(4,2,n,i)}function $h(n,i){return Vo(4,4,n,i)}function Kh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Zh(n,i,a){return a=a!=null?a.concat([n]):null,Vo(4,4,Kh.bind(null,i,n),a)}function sc(){}function Qh(n,i){var a=ni();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Ju(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function Jh(n,i){var a=ni();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Ju(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function ep(n,i,a){return(Wr&21)===0?(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=a):(ui(a,i)||(a=Ct(),qt.lanes|=a,Xr|=a,n.baseState=!0),i)}function Ov(n,i){var a=Ke;Ke=a!==0&&4>a?a:4,n(!0);var u=Qu.transition;Qu.transition={};try{n(!1),i()}finally{Ke=a,Qu.transition=u}}function tp(){return ni().memoizedState}function kv(n,i,a){var u=yr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},np(n))ip(i,a);else if(a=Dh(n,i,a,u),a!==null){var d=Dn();pi(a,n,u,d),rp(a,i,u)}}function Bv(n,i,a){var u=yr(n),d={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(np(n))ip(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var w=i.lastRenderedState,U=m(w,a);if(d.hasEagerState=!0,d.eagerState=U,ui(U,w)){var G=i.interleaved;G===null?(d.next=d,ju(i)):(d.next=G.next,G.next=d),i.interleaved=d;return}}catch{}finally{}a=Dh(n,i,d,u),a!==null&&(d=Dn(),pi(a,n,u,d),rp(a,i,u))}}function np(n){var i=n.alternate;return n===qt||i!==null&&i===qt}function ip(n,i){Ca=Ho=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function rp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,on(n,a)}}var Wo={readContext:ti,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},zv={readContext:ti,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ti,useEffect:qh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Go(4194308,4,Kh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Go(4194308,4,n,i)},useInsertionEffect:function(n,i){return Go(4,2,n,i)},useMemo:function(n,i){var a=Ci();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=Ci();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=kv.bind(null,qt,n),[u.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:Xh,useDebugValue:sc,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=Xh(!1),i=n[0];return n=Ov.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=qt,d=Ci();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),mn===null)throw Error(t(349));(Wr&30)!==0||zh(u,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,qh(Gh.bind(null,u,m,n),[n]),u.flags|=2048,La(9,Hh.bind(null,u,m,a,i),void 0,null),a},useId:function(){var n=Ci(),i=mn.identifierPrefix;if(Vt){var a=Gi,u=Hi;a=(u&~(1<<32-Q(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Pa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Uv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Hv={readContext:ti,useCallback:Qh,useContext:ti,useEffect:rc,useImperativeHandle:Zh,useInsertionEffect:Yh,useLayoutEffect:$h,useMemo:Jh,useReducer:nc,useRef:jh,useState:function(){return nc(Na)},useDebugValue:sc,useDeferredValue:function(n){var i=ni();return ep(i,cn.memoizedState,n)},useTransition:function(){var n=nc(Na)[0],i=ni().memoizedState;return[n,i]},useMutableSource:kh,useSyncExternalStore:Bh,useId:tp,unstable_isNewReconciler:!1},Gv={readContext:ti,useCallback:Qh,useContext:ti,useEffect:rc,useImperativeHandle:Zh,useInsertionEffect:Yh,useLayoutEffect:$h,useMemo:Jh,useReducer:ic,useRef:jh,useState:function(){return ic(Na)},useDebugValue:sc,useDeferredValue:function(n){var i=ni();return cn===null?i.memoizedState=n:ep(i,cn.memoizedState,n)},useTransition:function(){var n=ic(Na)[0],i=ni().memoizedState;return[n,i]},useMutableSource:kh,useSyncExternalStore:Bh,useId:tp,unstable_isNewReconciler:!1};function di(n,i){if(n&&n.defaultProps){i=Z({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function ac(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:Z({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Xo={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Dn(),d=yr(n),m=Wi(u,d);m.payload=i,a!=null&&(m.callback=a),i=gr(n,m,d),i!==null&&(pi(i,n,d,u),Oo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Dn(),d=yr(n),m=Wi(u,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=gr(n,m,d),i!==null&&(pi(i,n,d,u),Oo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Dn(),u=yr(n),d=Wi(a,u);d.tag=2,i!=null&&(d.callback=i),i=gr(n,d,u),i!==null&&(pi(i,n,u,a),Oo(i,n,u))}};function sp(n,i,a,u,d,m,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,w):i.prototype&&i.prototype.isPureReactComponent?!xa(a,u)||!xa(d,m):!0}function ap(n,i,a){var u=!1,d=hr,m=i.contextType;return typeof m=="object"&&m!==null?m=ti(m):(d=kn(i)?Br:En.current,u=i.contextTypes,m=(u=u!=null)?Ms(n,d):hr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Xo,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function op(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&Xo.enqueueReplaceState(i,i.state,null)}function oc(n,i,a,u){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},qu(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=ti(m):(m=kn(i)?Br:En.current,d.context=Ms(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(ac(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Xo.enqueueReplaceState(d,d.state,null),ko(n,a,d,u),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Ps(n,i){try{var a="",u=i;do a+=ge(u),u=u.return;while(u);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function lc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function uc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Vv=typeof WeakMap=="function"?WeakMap:Map;function lp(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){Qo||(Qo=!0,wc=u),uc(n,i)},a}function up(n,i,a){a=Wi(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var d=i.value;a.payload=function(){return u(d)},a.callback=function(){uc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){uc(n,i),typeof u!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function cp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new Vv;var d=new Set;u.set(i,d)}else d=u.get(i),d===void 0&&(d=new Set,u.set(i,d));d.has(a)||(d.add(a),n=ix.bind(null,n,i,a),i.then(n,n))}function dp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function fp(n,i,a,u,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,gr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Wv=L.ReactCurrentOwner,Bn=!1;function Ln(n,i,a,u){i.child=n===null?Lh(i,null,a,u):As(i,n.child,a,u)}function hp(n,i,a,u,d){a=a.render;var m=i.ref;return bs(i,d),u=ec(n,i,a,u,m,d),a=tc(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Vt&&a&&Ou(i),i.flags|=1,Ln(n,i,u,d),i.child)}function pp(n,i,a,u,d){if(n===null){var m=a.type;return typeof m=="function"&&!Nc(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,mp(n,i,m,u,d)):(n=rl(a.type,null,u,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var w=m.memoizedProps;if(a=a.compare,a=a!==null?a:xa,a(w,u)&&n.ref===i.ref)return Xi(n,i,d)}return i.flags|=1,n=Mr(m,u),n.ref=i.ref,n.return=i,i.child=n}function mp(n,i,a,u,d){if(n!==null){var m=n.memoizedProps;if(xa(m,u)&&n.ref===i.ref)if(Bn=!1,i.pendingProps=u=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Bn=!0);else return i.lanes=n.lanes,Xi(n,i,d)}return cc(n,i,a,u,d)}function gp(n,i,a){var u=i.pendingProps,d=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Ls,Yn),Yn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ut(Ls,Yn),Yn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:a,Ut(Ls,Yn),Yn|=u}else m!==null?(u=m.baseLanes|a,i.memoizedState=null):u=a,Ut(Ls,Yn),Yn|=u;return Ln(n,i,d,a),i.child}function vp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function cc(n,i,a,u,d){var m=kn(a)?Br:En.current;return m=Ms(i,m),bs(i,d),a=ec(n,i,a,u,m,d),u=tc(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Vt&&u&&Ou(i),i.flags|=1,Ln(n,i,a,d),i.child)}function xp(n,i,a,u,d){if(kn(a)){var m=!0;Co(i)}else m=!1;if(bs(i,d),i.stateNode===null)qo(n,i),ap(i,a,u),oc(i,a,u,d),u=!0;else if(n===null){var w=i.stateNode,U=i.memoizedProps;w.props=U;var G=w.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=ti(ue):(ue=kn(a)?Br:En.current,ue=Ms(i,ue));var Se=a.getDerivedStateFromProps,we=typeof Se=="function"||typeof w.getSnapshotBeforeUpdate=="function";we||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==u||G!==ue)&&op(i,w,u,ue),mr=!1;var ye=i.memoizedState;w.state=ye,ko(i,u,w,d),G=i.memoizedState,U!==u||ye!==G||On.current||mr?(typeof Se=="function"&&(ac(i,a,Se,u),G=i.memoizedState),(U=mr||sp(i,a,U,u,ye,G,ue))?(we||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=G),w.props=u,w.state=G,w.context=ue,u=U):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{w=i.stateNode,Ih(n,i),U=i.memoizedProps,ue=i.type===i.elementType?U:di(i.type,U),w.props=ue,we=i.pendingProps,ye=w.context,G=a.contextType,typeof G=="object"&&G!==null?G=ti(G):(G=kn(a)?Br:En.current,G=Ms(i,G));var He=a.getDerivedStateFromProps;(Se=typeof He=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==we||ye!==G)&&op(i,w,u,G),mr=!1,ye=i.memoizedState,w.state=ye,ko(i,u,w,d);var qe=i.memoizedState;U!==we||ye!==qe||On.current||mr?(typeof He=="function"&&(ac(i,a,He,u),qe=i.memoizedState),(ue=mr||sp(i,a,ue,u,ye,qe,G)||!1)?(Se||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(u,qe,G),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(u,qe,G)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=qe),w.props=u,w.state=qe,w.context=G,u=ue):(typeof w.componentDidUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),u=!1)}return dc(n,i,a,u,m,d)}function dc(n,i,a,u,d,m){vp(n,i);var w=(i.flags&128)!==0;if(!u&&!w)return d&&Eh(i,a,!1),Xi(n,i,m);u=i.stateNode,Wv.current=i;var U=w&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&w?(i.child=As(i,n.child,null,m),i.child=As(i,null,U,m)):Ln(n,i,U,m),i.memoizedState=u.state,d&&Eh(i,a,!0),i.child}function _p(n){var i=n.stateNode;i.pendingContext?Sh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Sh(n,i.context,!1),Yu(n,i.containerInfo)}function yp(n,i,a,u,d){return Ts(),Hu(d),i.flags|=256,Ln(n,i,a,u),i.child}var fc={dehydrated:null,treeContext:null,retryLane:0};function hc(n){return{baseLanes:n,cachePool:null,transitions:null}}function Sp(n,i,a){var u=i.pendingProps,d=jt.current,m=!1,w=(i.flags&128)!==0,U;if((U=w)||(U=n!==null&&n.memoizedState===null?!1:(d&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ut(jt,d&1),n===null)return zu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=u.children,n=u.fallback,m?(u=i.mode,m=i.child,w={mode:"hidden",children:w},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=w):m=sl(w,u,0,null),n=$r(n,u,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=hc(a),i.memoizedState=fc,n):pc(i,w));if(d=n.memoizedState,d!==null&&(U=d.dehydrated,U!==null))return Xv(n,i,w,u,U,d,a);if(m){m=u.fallback,w=i.mode,d=n.child,U=d.sibling;var G={mode:"hidden",children:u.children};return(w&1)===0&&i.child!==d?(u=i.child,u.childLanes=0,u.pendingProps=G,i.deletions=null):(u=Mr(d,G),u.subtreeFlags=d.subtreeFlags&14680064),U!==null?m=Mr(U,m):(m=$r(m,w,a,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,w=n.child.memoizedState,w=w===null?hc(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},m.memoizedState=w,m.childLanes=n.childLanes&~a,i.memoizedState=fc,u}return m=n.child,n=m.sibling,u=Mr(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function pc(n,i){return i=sl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function jo(n,i,a,u){return u!==null&&Hu(u),As(i,n.child,null,a),n=pc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Xv(n,i,a,u,d,m,w){if(a)return i.flags&256?(i.flags&=-257,u=lc(Error(t(422))),jo(n,i,w,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=u.fallback,d=i.mode,u=sl({mode:"visible",children:u.children},d,0,null),m=$r(m,d,w,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&As(i,n.child,null,w),i.child.memoizedState=hc(w),i.memoizedState=fc,m);if((i.mode&1)===0)return jo(n,i,w,null);if(d.data==="$!"){if(u=d.nextSibling&&d.nextSibling.dataset,u)var U=u.dgst;return u=U,m=Error(t(419)),u=lc(m,u,void 0),jo(n,i,w,u)}if(U=(w&n.childLanes)!==0,Bn||U){if(u=mn,u!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(u.suspendedLanes|w))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Vi(n,d),pi(u,n,d,-1))}return Pc(),u=lc(Error(t(421))),jo(n,i,w,u)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=rx.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,qn=dr(d.nextSibling),jn=i,Vt=!0,ci=null,n!==null&&(Jn[ei++]=Hi,Jn[ei++]=Gi,Jn[ei++]=zr,Hi=n.id,Gi=n.overflow,zr=i),i=pc(i,u.children),i.flags|=4096,i)}function Mp(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Xu(n.return,i,a)}function mc(n,i,a,u,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=a,m.tailMode=d)}function Ep(n,i,a){var u=i.pendingProps,d=u.revealOrder,m=u.tail;if(Ln(n,i,u.children,a),u=jt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Mp(n,a,i);else if(n.tag===19)Mp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ut(jt,u),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Bo(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),mc(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Bo(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}mc(i,!0,a,null,m);break;case"together":mc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function qo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Xr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function jv(n,i,a){switch(i.tag){case 3:_p(i),Ts();break;case 5:Oh(i);break;case 1:kn(i.type)&&Co(i);break;case 4:Yu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,d=i.memoizedProps.value;Ut(Fo,u._currentValue),u._currentValue=d;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ut(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Sp(n,i,a):(Ut(jt,jt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);Ut(jt,jt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Ep(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ut(jt,jt.current),u)break;return null;case 22:case 23:return i.lanes=0,gp(n,i,a)}return Xi(n,i,a)}var wp,gc,Tp,Ap;wp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},gc=function(){},Tp=function(n,i,a,u){var d=n.memoizedProps;if(d!==u){n=i.stateNode,Vr(bi.current);var m=null;switch(a){case"input":d=ft(n,d),u=ft(n,u),m=[];break;case"select":d=Z({},d,{value:void 0}),u=Z({},u,{value:void 0}),m=[];break;case"textarea":d=yn(n,d),u=yn(n,u),m=[];break;default:typeof d.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Ao)}pe(a,u);var w;a=null;for(ue in d)if(!u.hasOwnProperty(ue)&&d.hasOwnProperty(ue)&&d[ue]!=null)if(ue==="style"){var U=d[ue];for(w in U)U.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?m||(m=[]):(m=m||[]).push(ue,null));for(ue in u){var G=u[ue];if(U=d!=null?d[ue]:void 0,u.hasOwnProperty(ue)&&G!==U&&(G!=null||U!=null))if(ue==="style")if(U){for(w in U)!U.hasOwnProperty(w)||G&&G.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in G)G.hasOwnProperty(w)&&U[w]!==G[w]&&(a||(a={}),a[w]=G[w])}else a||(m||(m=[]),m.push(ue,a)),a=G;else ue==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,U=U?U.__html:void 0,G!=null&&U!==G&&(m=m||[]).push(ue,G)):ue==="children"?typeof G!="string"&&typeof G!="number"||(m=m||[]).push(ue,""+G):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(G!=null&&ue==="onScroll"&&Bt("scroll",n),m||U===G||(m=[])):(m=m||[]).push(ue,G))}a&&(m=m||[]).push("style",a);var ue=m;(i.updateQueue=ue)&&(i.flags|=4)}},Ap=function(n,i,a,u){a!==u&&(i.flags|=4)};function Da(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Tn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags&14680064,u|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags,u|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function qv(n,i,a){var u=i.pendingProps;switch(ku(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(i),null;case 1:return kn(i.type)&&bo(),Tn(i),null;case 3:return u=i.stateNode,Cs(),zt(On),zt(En),Zu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Do(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ci!==null&&(Rc(ci),ci=null))),gc(n,i),Tn(i),null;case 5:$u(i);var d=Vr(ba.current);if(a=i.type,n!==null&&i.stateNode!=null)Tp(n,i,a,u,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Tn(i),null}if(n=Vr(bi.current),Do(i)){u=i.stateNode,a=i.type;var m=i.memoizedProps;switch(u[Ri]=i,u[Ea]=m,n=(i.mode&1)!==0,a){case"dialog":Bt("cancel",u),Bt("close",u);break;case"iframe":case"object":case"embed":Bt("load",u);break;case"video":case"audio":for(d=0;d<ya.length;d++)Bt(ya[d],u);break;case"source":Bt("error",u);break;case"img":case"image":case"link":Bt("error",u),Bt("load",u);break;case"details":Bt("toggle",u);break;case"input":tn(u,m),Bt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},Bt("invalid",u);break;case"textarea":Pn(u,m),Bt("invalid",u)}pe(a,m),d=null;for(var w in m)if(m.hasOwnProperty(w)){var U=m[w];w==="children"?typeof U=="string"?u.textContent!==U&&(m.suppressHydrationWarning!==!0&&To(u.textContent,U,n),d=["children",U]):typeof U=="number"&&u.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&To(u.textContent,U,n),d=["children",""+U]):o.hasOwnProperty(w)&&U!=null&&w==="onScroll"&&Bt("scroll",u)}switch(a){case"input":et(u),Dt(u,m,!0);break;case"textarea":et(u),Nn(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=Ao)}u=d,i.updateQueue=u,u!==null&&(i.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=It(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=w.createElement(a,{is:u.is}):(n=w.createElement(a),a==="select"&&(w=n,u.multiple?w.multiple=!0:u.size&&(w.size=u.size))):n=w.createElementNS(n,a),n[Ri]=i,n[Ea]=u,wp(n,i,!1,!1),i.stateNode=n;e:{switch(w=be(a,u),a){case"dialog":Bt("cancel",n),Bt("close",n),d=u;break;case"iframe":case"object":case"embed":Bt("load",n),d=u;break;case"video":case"audio":for(d=0;d<ya.length;d++)Bt(ya[d],n);d=u;break;case"source":Bt("error",n),d=u;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),d=u;break;case"details":Bt("toggle",n),d=u;break;case"input":tn(n,u),d=ft(n,u),Bt("invalid",n);break;case"option":d=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},d=Z({},u,{value:void 0}),Bt("invalid",n);break;case"textarea":Pn(n,u),d=yn(n,u),Bt("invalid",n);break;default:d=u}pe(a,d),U=d;for(m in U)if(U.hasOwnProperty(m)){var G=U[m];m==="style"?ee(n,G):m==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Yt(n,G)):m==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&Je(n,G):typeof G=="number"&&Je(n,""+G):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?G!=null&&m==="onScroll"&&Bt("scroll",n):G!=null&&N(n,m,G,w))}switch(a){case"input":et(n),Dt(n,u,!1);break;case"textarea":et(n),Nn(n);break;case"option":u.value!=null&&n.setAttribute("value",""+xe(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?nn(n,!!u.multiple,m,!1):u.defaultValue!=null&&nn(n,!!u.multiple,u.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Ao)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Tn(i),null;case 6:if(n&&i.stateNode!=null)Ap(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Vr(ba.current),Vr(bi.current),Do(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ri]=i,(m=u.nodeValue!==a)&&(n=jn,n!==null))switch(n.tag){case 3:To(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&To(u.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ri]=i,i.stateNode=u}return Tn(i),null;case 13:if(zt(jt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ch(),Ts(),i.flags|=98560,m=!1;else if(m=Do(i),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ri]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Tn(i),m=!1}else ci!==null&&(Rc(ci),ci=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?dn===0&&(dn=3):Pc())),i.updateQueue!==null&&(i.flags|=4),Tn(i),null);case 4:return Cs(),gc(n,i),n===null&&Sa(i.stateNode.containerInfo),Tn(i),null;case 10:return Wu(i.type._context),Tn(i),null;case 17:return kn(i.type)&&bo(),Tn(i),null;case 19:if(zt(jt),m=i.memoizedState,m===null)return Tn(i),null;if(u=(i.flags&128)!==0,w=m.rendering,w===null)if(u)Da(m,!1);else{if(dn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Bo(n),w!==null){for(i.flags|=128,Da(m,!1),u=w.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)m=a,n=u,m.flags&=14680066,w=m.alternate,w===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=w.childLanes,m.lanes=w.lanes,m.child=w.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=w.memoizedProps,m.memoizedState=w.memoizedState,m.updateQueue=w.updateQueue,m.type=w.type,n=w.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ut(jt,jt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Gt()>Ds&&(i.flags|=128,u=!0,Da(m,!1),i.lanes=4194304)}else{if(!u)if(n=Bo(w),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Da(m,!0),m.tail===null&&m.tailMode==="hidden"&&!w.alternate&&!Vt)return Tn(i),null}else 2*Gt()-m.renderingStartTime>Ds&&a!==1073741824&&(i.flags|=128,u=!0,Da(m,!1),i.lanes=4194304);m.isBackwards?(w.sibling=i.child,i.child=w):(a=m.last,a!==null?a.sibling=w:i.child=w,m.last=w)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Gt(),i.sibling=null,a=jt.current,Ut(jt,u?a&1|2:a&1),i):(Tn(i),null);case 22:case 23:return Cc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Yn&1073741824)!==0&&(Tn(i),i.subtreeFlags&6&&(i.flags|=8192)):Tn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Yv(n,i){switch(ku(i),i.tag){case 1:return kn(i.type)&&bo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Cs(),zt(On),zt(En),Zu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return $u(i),null;case 13:if(zt(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ts()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return zt(jt),null;case 4:return Cs(),null;case 10:return Wu(i.type._context),null;case 22:case 23:return Cc(),null;case 24:return null;default:return null}}var Yo=!1,An=!1,$v=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Ns(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){Zt(n,i,u)}else a.current=null}function vc(n,i,a){try{a()}catch(u){Zt(n,i,u)}}var Rp=!1;function Kv(n,i){if(Cu=po,n=sh(),Su(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var d=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var w=0,U=-1,G=-1,ue=0,Se=0,we=n,ye=null;t:for(;;){for(var He;we!==a||d!==0&&we.nodeType!==3||(U=w+d),we!==m||u!==0&&we.nodeType!==3||(G=w+u),we.nodeType===3&&(w+=we.nodeValue.length),(He=we.firstChild)!==null;)ye=we,we=He;for(;;){if(we===n)break t;if(ye===a&&++ue===d&&(U=w),ye===m&&++Se===u&&(G=w),(He=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=He}a=U===-1||G===-1?null:{start:U,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pu={focusedElem:n,selectionRange:a},po=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var $e=qe.memoizedProps,en=qe.memoizedState,ne=i.stateNode,j=ne.getSnapshotBeforeUpdate(i.elementType===i.type?$e:di(i.type,$e),en);ne.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Re){Zt(i,i.return,Re)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return qe=Rp,Rp=!1,qe}function Ia(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var d=u=u.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&vc(i,a,m)}d=d.next}while(d!==u)}}function $o(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function xc(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function bp(n){var i=n.alternate;i!==null&&(n.alternate=null,bp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ri],delete i[Ea],delete i[Iu],delete i[Lv],delete i[Dv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Cp(n){return n.tag===5||n.tag===3||n.tag===4}function Pp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Cp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function _c(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ao));else if(u!==4&&(n=n.child,n!==null))for(_c(n,i,a),n=n.sibling;n!==null;)_c(n,i,a),n=n.sibling}function yc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(yc(n,i,a),n=n.sibling;n!==null;)yc(n,i,a),n=n.sibling}var vn=null,fi=!1;function vr(n,i,a){for(a=a.child;a!==null;)Np(n,i,a),a=a.sibling}function Np(n,i,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(H,a)}catch{}switch(a.tag){case 5:An||Ns(a,i);case 6:var u=vn,d=fi;vn=null,vr(n,i,a),vn=u,fi=d,vn!==null&&(fi?(n=vn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):vn.removeChild(a.stateNode));break;case 18:vn!==null&&(fi?(n=vn,a=a.stateNode,n.nodeType===8?Du(n.parentNode,a):n.nodeType===1&&Du(n,a),fa(n)):Du(vn,a.stateNode));break;case 4:u=vn,d=fi,vn=a.stateNode.containerInfo,fi=!0,vr(n,i,a),vn=u,fi=d;break;case 0:case 11:case 14:case 15:if(!An&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){d=u=u.next;do{var m=d,w=m.destroy;m=m.tag,w!==void 0&&((m&2)!==0||(m&4)!==0)&&vc(a,i,w),d=d.next}while(d!==u)}vr(n,i,a);break;case 1:if(!An&&(Ns(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(U){Zt(a,i,U)}vr(n,i,a);break;case 21:vr(n,i,a);break;case 22:a.mode&1?(An=(u=An)||a.memoizedState!==null,vr(n,i,a),An=u):vr(n,i,a);break;default:vr(n,i,a)}}function Lp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new $v),i.forEach(function(u){var d=sx.bind(null,n,u);a.has(u)||(a.add(u),u.then(d,d))})}}function hi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var d=a[u];try{var m=n,w=i,U=w;e:for(;U!==null;){switch(U.tag){case 5:vn=U.stateNode,fi=!1;break e;case 3:vn=U.stateNode.containerInfo,fi=!0;break e;case 4:vn=U.stateNode.containerInfo,fi=!0;break e}U=U.return}if(vn===null)throw Error(t(160));Np(m,w,d),vn=null,fi=!1;var G=d.alternate;G!==null&&(G.return=null),d.return=null}catch(ue){Zt(d,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Dp(i,n),i=i.sibling}function Dp(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Pi(n),u&4){try{Ia(3,n,n.return),$o(3,n)}catch($e){Zt(n,n.return,$e)}try{Ia(5,n,n.return)}catch($e){Zt(n,n.return,$e)}}break;case 1:hi(i,n),Pi(n),u&512&&a!==null&&Ns(a,a.return);break;case 5:if(hi(i,n),Pi(n),u&512&&a!==null&&Ns(a,a.return),n.flags&32){var d=n.stateNode;try{Je(d,"")}catch($e){Zt(n,n.return,$e)}}if(u&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,w=a!==null?a.memoizedProps:m,U=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&Ot(d,m),be(U,w);var ue=be(U,m);for(w=0;w<G.length;w+=2){var Se=G[w],we=G[w+1];Se==="style"?ee(d,we):Se==="dangerouslySetInnerHTML"?Yt(d,we):Se==="children"?Je(d,we):N(d,Se,we,ue)}switch(U){case"input":_n(d,m);break;case"textarea":X(d,m);break;case"select":var ye=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var He=m.value;He!=null?nn(d,!!m.multiple,He,!1):ye!==!!m.multiple&&(m.defaultValue!=null?nn(d,!!m.multiple,m.defaultValue,!0):nn(d,!!m.multiple,m.multiple?[]:"",!1))}d[Ea]=m}catch($e){Zt(n,n.return,$e)}}break;case 6:if(hi(i,n),Pi(n),u&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch($e){Zt(n,n.return,$e)}}break;case 3:if(hi(i,n),Pi(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{fa(i.containerInfo)}catch($e){Zt(n,n.return,$e)}break;case 4:hi(i,n),Pi(n);break;case 13:hi(i,n),Pi(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Ec=Gt())),u&4&&Lp(n);break;case 22:if(Se=a!==null&&a.memoizedState!==null,n.mode&1?(An=(ue=An)||Se,hi(i,n),An=ue):hi(i,n),Pi(n),u&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!Se&&(n.mode&1)!==0)for(Ve=n,Se=n.child;Se!==null;){for(we=Ve=Se;Ve!==null;){switch(ye=Ve,He=ye.child,ye.tag){case 0:case 11:case 14:case 15:Ia(4,ye,ye.return);break;case 1:Ns(ye,ye.return);var qe=ye.stateNode;if(typeof qe.componentWillUnmount=="function"){u=ye,a=ye.return;try{i=u,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch($e){Zt(u,a,$e)}}break;case 5:Ns(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Up(we);continue}}He!==null?(He.return=ye,Ve=He):Up(we)}Se=Se.sibling}e:for(Se=null,we=n;;){if(we.tag===5){if(Se===null){Se=we;try{d=we.stateNode,ue?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=we.stateNode,G=we.memoizedProps.style,w=G!=null&&G.hasOwnProperty("display")?G.display:null,U.style.display=T("display",w))}catch($e){Zt(n,n.return,$e)}}}else if(we.tag===6){if(Se===null)try{we.stateNode.nodeValue=ue?"":we.memoizedProps}catch($e){Zt(n,n.return,$e)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Se===we&&(Se=null),we=we.return}Se===we&&(Se=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:hi(i,n),Pi(n),u&4&&Lp(n);break;case 21:break;default:hi(i,n),Pi(n)}}function Pi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Cp(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var d=u.stateNode;u.flags&32&&(Je(d,""),u.flags&=-33);var m=Pp(n);yc(n,m,d);break;case 3:case 4:var w=u.stateNode.containerInfo,U=Pp(n);_c(n,U,w);break;default:throw Error(t(161))}}catch(G){Zt(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Zv(n,i,a){Ve=n,Ip(n)}function Ip(n,i,a){for(var u=(n.mode&1)!==0;Ve!==null;){var d=Ve,m=d.child;if(d.tag===22&&u){var w=d.memoizedState!==null||Yo;if(!w){var U=d.alternate,G=U!==null&&U.memoizedState!==null||An;U=Yo;var ue=An;if(Yo=w,(An=G)&&!ue)for(Ve=d;Ve!==null;)w=Ve,G=w.child,w.tag===22&&w.memoizedState!==null?Op(d):G!==null?(G.return=w,Ve=G):Op(d);for(;m!==null;)Ve=m,Ip(m),m=m.sibling;Ve=d,Yo=U,An=ue}Fp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Ve=m):Fp(n)}}function Fp(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:An||$o(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!An)if(a===null)u.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:di(i.type,a.memoizedProps);u.componentDidUpdate(d,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Uh(i,m,u);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Uh(i,w,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var Se=ue.memoizedState;if(Se!==null){var we=Se.dehydrated;we!==null&&fa(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}An||i.flags&512&&xc(i)}catch(ye){Zt(i,i.return,ye)}}if(i===n){Ve=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function Up(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function Op(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{$o(4,i)}catch(G){Zt(i,a,G)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var d=i.return;try{u.componentDidMount()}catch(G){Zt(i,d,G)}}var m=i.return;try{xc(i)}catch(G){Zt(i,m,G)}break;case 5:var w=i.return;try{xc(i)}catch(G){Zt(i,w,G)}}}catch(G){Zt(i,i.return,G)}if(i===n){Ve=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Ve=U;break}Ve=i.return}}var Qv=Math.ceil,Ko=L.ReactCurrentDispatcher,Sc=L.ReactCurrentOwner,ii=L.ReactCurrentBatchConfig,Et=0,mn=null,rn=null,xn=0,Yn=0,Ls=fr(0),dn=0,Fa=null,Xr=0,Zo=0,Mc=0,Ua=null,zn=null,Ec=0,Ds=1/0,ji=null,Qo=!1,wc=null,xr=null,Jo=!1,_r=null,el=0,Oa=0,Tc=null,tl=-1,nl=0;function Dn(){return(Et&6)!==0?Gt():tl!==-1?tl:tl=Gt()}function yr(n){return(n.mode&1)===0?1:(Et&2)!==0&&xn!==0?xn&-xn:Fv.transition!==null?(nl===0&&(nl=Ct()),nl):(n=Ke,n!==0||(n=window.event,n=n===void 0?16:Bf(n.type)),n)}function pi(n,i,a,u){if(50<Oa)throw Oa=0,Tc=null,Error(t(185));$t(n,a,u),((Et&2)===0||n!==mn)&&(n===mn&&((Et&2)===0&&(Zo|=a),dn===4&&Sr(n,xn)),Hn(n,u),a===1&&Et===0&&(i.mode&1)===0&&(Ds=Gt()+500,Po&&pr()))}function Hn(n,i){var a=n.callbackNode;ht(n,i);var u=dt(n,n===mn?xn:0);if(u===0)a!==null&&oa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&oa(a),i===1)n.tag===0?Iv(Bp.bind(null,n)):wh(Bp.bind(null,n)),Pv(function(){(Et&6)===0&&pr()}),a=null;else{switch(Ti(u)){case 1:a=la;break;case 4:a=co;break;case 16:a=fs;break;case 536870912:a=A;break;default:a=fs}a=qp(a,kp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function kp(n,i){if(tl=-1,nl=0,(Et&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Is()&&n.callbackNode!==a)return null;var u=dt(n,n===mn?xn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=il(n,u);else{i=u;var d=Et;Et|=2;var m=Hp();(mn!==n||xn!==i)&&(ji=null,Ds=Gt()+500,qr(n,i));do try{tx();break}catch(U){zp(n,U)}while(!0);Vu(),Ko.current=m,Et=d,rn!==null?i=0:(mn=null,xn=0,i=dn)}if(i!==0){if(i===2&&(d=Ft(n),d!==0&&(u=d,i=Ac(n,d))),i===1)throw a=Fa,qr(n,0),Sr(n,u),Hn(n,Gt()),a;if(i===6)Sr(n,u);else{if(d=n.current.alternate,(u&30)===0&&!Jv(d)&&(i=il(n,u),i===2&&(m=Ft(n),m!==0&&(u=m,i=Ac(n,m))),i===1))throw a=Fa,qr(n,0),Sr(n,u),Hn(n,Gt()),a;switch(n.finishedWork=d,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Yr(n,zn,ji);break;case 3:if(Sr(n,u),(u&130023424)===u&&(i=Ec+500-Gt(),10<i)){if(dt(n,0)!==0)break;if(d=n.suspendedLanes,(d&u)!==u){Dn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Lu(Yr.bind(null,n,zn,ji),i);break}Yr(n,zn,ji);break;case 4:if(Sr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,d=-1;0<u;){var w=31-Q(u);m=1<<w,w=i[w],w>d&&(d=w),u&=~m}if(u=d,u=Gt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Qv(u/1960))-u,10<u){n.timeoutHandle=Lu(Yr.bind(null,n,zn,ji),u);break}Yr(n,zn,ji);break;case 5:Yr(n,zn,ji);break;default:throw Error(t(329))}}}return Hn(n,Gt()),n.callbackNode===a?kp.bind(null,n):null}function Ac(n,i){var a=Ua;return n.current.memoizedState.isDehydrated&&(qr(n,i).flags|=256),n=il(n,i),n!==2&&(i=zn,zn=a,i!==null&&Rc(i)),n}function Rc(n){zn===null?zn=n:zn.push.apply(zn,n)}function Jv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var d=a[u],m=d.getSnapshot;d=d.value;try{if(!ui(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Sr(n,i){for(i&=~Mc,i&=~Zo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Q(i),u=1<<a;n[a]=-1,i&=~u}}function Bp(n){if((Et&6)!==0)throw Error(t(327));Is();var i=dt(n,0);if((i&1)===0)return Hn(n,Gt()),null;var a=il(n,i);if(n.tag!==0&&a===2){var u=Ft(n);u!==0&&(i=u,a=Ac(n,u))}if(a===1)throw a=Fa,qr(n,0),Sr(n,i),Hn(n,Gt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Yr(n,zn,ji),Hn(n,Gt()),null}function bc(n,i){var a=Et;Et|=1;try{return n(i)}finally{Et=a,Et===0&&(Ds=Gt()+500,Po&&pr())}}function jr(n){_r!==null&&_r.tag===0&&(Et&6)===0&&Is();var i=Et;Et|=1;var a=ii.transition,u=Ke;try{if(ii.transition=null,Ke=1,n)return n()}finally{Ke=u,ii.transition=a,Et=i,(Et&6)===0&&pr()}}function Cc(){Yn=Ls.current,zt(Ls)}function qr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Cv(a)),rn!==null)for(a=rn.return;a!==null;){var u=a;switch(ku(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&bo();break;case 3:Cs(),zt(On),zt(En),Zu();break;case 5:$u(u);break;case 4:Cs();break;case 13:zt(jt);break;case 19:zt(jt);break;case 10:Wu(u.type._context);break;case 22:case 23:Cc()}a=a.return}if(mn=n,rn=n=Mr(n.current,null),xn=Yn=i,dn=0,Fa=null,Mc=Zo=Xr=0,zn=Ua=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],u=a.interleaved,u!==null){a.interleaved=null;var d=u.next,m=a.pending;if(m!==null){var w=m.next;m.next=d,u.next=w}a.pending=u}Gr=null}return n}function zp(n,i){do{var a=rn;try{if(Vu(),zo.current=Wo,Ho){for(var u=qt.memoizedState;u!==null;){var d=u.queue;d!==null&&(d.pending=null),u=u.next}Ho=!1}if(Wr=0,pn=cn=qt=null,Ca=!1,Pa=0,Sc.current=null,a===null||a.return===null){dn=1,Fa=i,rn=null;break}e:{var m=n,w=a.return,U=a,G=i;if(i=xn,U.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ue=G,Se=U,we=Se.tag;if((Se.mode&1)===0&&(we===0||we===11||we===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var He=dp(w);if(He!==null){He.flags&=-257,fp(He,w,U,m,i),He.mode&1&&cp(m,ue,i),i=He,G=ue;var qe=i.updateQueue;if(qe===null){var $e=new Set;$e.add(G),i.updateQueue=$e}else qe.add(G);break e}else{if((i&1)===0){cp(m,ue,i),Pc();break e}G=Error(t(426))}}else if(Vt&&U.mode&1){var en=dp(w);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),fp(en,w,U,m,i),Hu(Ps(G,U));break e}}m=G=Ps(G,U),dn!==4&&(dn=2),Ua===null?Ua=[m]:Ua.push(m),m=w;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ne=lp(m,G,i);Fh(m,ne);break e;case 1:U=G;var j=m.type,oe=m.stateNode;if((m.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(xr===null||!xr.has(oe)))){m.flags|=65536,i&=-i,m.lanes|=i;var Re=up(m,U,i);Fh(m,Re);break e}}m=m.return}while(m!==null)}Vp(a)}catch(Ze){i=Ze,rn===a&&a!==null&&(rn=a=a.return);continue}break}while(!0)}function Hp(){var n=Ko.current;return Ko.current=Wo,n===null?Wo:n}function Pc(){(dn===0||dn===3||dn===2)&&(dn=4),mn===null||(Xr&268435455)===0&&(Zo&268435455)===0||Sr(mn,xn)}function il(n,i){var a=Et;Et|=2;var u=Hp();(mn!==n||xn!==i)&&(ji=null,qr(n,i));do try{ex();break}catch(d){zp(n,d)}while(!0);if(Vu(),Et=a,Ko.current=u,rn!==null)throw Error(t(261));return mn=null,xn=0,dn}function ex(){for(;rn!==null;)Gp(rn)}function tx(){for(;rn!==null&&!Or();)Gp(rn)}function Gp(n){var i=jp(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,i===null?Vp(n):rn=i,Sc.current=null}function Vp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=qv(a,i,Yn),a!==null){rn=a;return}}else{if(a=Yv(a,i),a!==null){a.flags&=32767,rn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,rn=null;return}}if(i=i.sibling,i!==null){rn=i;return}rn=i=n}while(i!==null);dn===0&&(dn=5)}function Yr(n,i,a){var u=Ke,d=ii.transition;try{ii.transition=null,Ke=1,nx(n,i,a,u)}finally{ii.transition=d,Ke=u}return null}function nx(n,i,a,u){do Is();while(_r!==null);if((Et&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(je(n,m),n===mn&&(rn=mn=null,xn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Jo||(Jo=!0,qp(fs,function(){return Is(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ii.transition,ii.transition=null;var w=Ke;Ke=1;var U=Et;Et|=4,Sc.current=null,Kv(n,a),Dp(a,n),Mv(Pu),po=!!Cu,Pu=Cu=null,n.current=a,Zv(a),uu(),Et=U,Ke=w,ii.transition=m}else n.current=a;if(Jo&&(Jo=!1,_r=n,el=d),m=n.pendingLanes,m===0&&(xr=null),te(a.stateNode),Hn(n,Gt()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],u(d.value,{componentStack:d.stack,digest:d.digest});if(Qo)throw Qo=!1,n=wc,wc=null,n;return(el&1)!==0&&n.tag!==0&&Is(),m=n.pendingLanes,(m&1)!==0?n===Tc?Oa++:(Oa=0,Tc=n):Oa=0,pr(),null}function Is(){if(_r!==null){var n=Ti(el),i=ii.transition,a=Ke;try{if(ii.transition=null,Ke=16>n?16:n,_r===null)var u=!1;else{if(n=_r,_r=null,el=0,(Et&6)!==0)throw Error(t(331));var d=Et;for(Et|=4,Ve=n.current;Ve!==null;){var m=Ve,w=m.child;if((Ve.flags&16)!==0){var U=m.deletions;if(U!==null){for(var G=0;G<U.length;G++){var ue=U[G];for(Ve=ue;Ve!==null;){var Se=Ve;switch(Se.tag){case 0:case 11:case 15:Ia(8,Se,m)}var we=Se.child;if(we!==null)we.return=Se,Ve=we;else for(;Ve!==null;){Se=Ve;var ye=Se.sibling,He=Se.return;if(bp(Se),Se===ue){Ve=null;break}if(ye!==null){ye.return=He,Ve=ye;break}Ve=He}}}var qe=m.alternate;if(qe!==null){var $e=qe.child;if($e!==null){qe.child=null;do{var en=$e.sibling;$e.sibling=null,$e=en}while($e!==null)}}Ve=m}}if((m.subtreeFlags&2064)!==0&&w!==null)w.return=m,Ve=w;else e:for(;Ve!==null;){if(m=Ve,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Ia(9,m,m.return)}var ne=m.sibling;if(ne!==null){ne.return=m.return,Ve=ne;break e}Ve=m.return}}var j=n.current;for(Ve=j;Ve!==null;){w=Ve;var oe=w.child;if((w.subtreeFlags&2064)!==0&&oe!==null)oe.return=w,Ve=oe;else e:for(w=j;Ve!==null;){if(U=Ve,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:$o(9,U)}}catch(Ze){Zt(U,U.return,Ze)}if(U===w){Ve=null;break e}var Re=U.sibling;if(Re!==null){Re.return=U.return,Ve=Re;break e}Ve=U.return}}if(Et=d,pr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(H,n)}catch{}u=!0}return u}finally{Ke=a,ii.transition=i}}return!1}function Wp(n,i,a){i=Ps(a,i),i=lp(n,i,1),n=gr(n,i,1),i=Dn(),n!==null&&($t(n,1,i),Hn(n,i))}function Zt(n,i,a){if(n.tag===3)Wp(n,n,a);else for(;i!==null;){if(i.tag===3){Wp(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(xr===null||!xr.has(u))){n=Ps(a,n),n=up(i,n,1),i=gr(i,n,1),n=Dn(),i!==null&&($t(i,1,n),Hn(i,n));break}}i=i.return}}function ix(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Dn(),n.pingedLanes|=n.suspendedLanes&a,mn===n&&(xn&a)===a&&(dn===4||dn===3&&(xn&130023424)===xn&&500>Gt()-Ec?qr(n,0):Mc|=a),Hn(n,i)}function Xp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qe,Qe<<=1,(Qe&130023424)===0&&(Qe=4194304)));var a=Dn();n=Vi(n,i),n!==null&&($t(n,i,a),Hn(n,a))}function rx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Xp(n,a)}function sx(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),Xp(n,a)}var jp;jp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)Bn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Bn=!1,jv(n,i,a);Bn=(n.flags&131072)!==0}else Bn=!1,Vt&&(i.flags&1048576)!==0&&Th(i,Lo,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;qo(n,i),n=i.pendingProps;var d=Ms(i,En.current);bs(i,a),d=ec(null,i,u,n,d,a);var m=tc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,kn(u)?(m=!0,Co(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,qu(i),d.updater=Xo,i.stateNode=d,d._reactInternals=i,oc(i,u,n,a),i=dc(null,i,u,!0,m,a)):(i.tag=0,Vt&&m&&Ou(i),Ln(null,i,d,a),i=i.child),i;case 16:u=i.elementType;e:{switch(qo(n,i),n=i.pendingProps,d=u._init,u=d(u._payload),i.type=u,d=i.tag=ox(u),n=di(u,n),d){case 0:i=cc(null,i,u,n,a);break e;case 1:i=xp(null,i,u,n,a);break e;case 11:i=hp(null,i,u,n,a);break e;case 14:i=pp(null,i,u,di(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),cc(n,i,u,d,a);case 1:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),xp(n,i,u,d,a);case 3:e:{if(_p(i),n===null)throw Error(t(387));u=i.pendingProps,m=i.memoizedState,d=m.element,Ih(n,i),ko(i,u,null,a);var w=i.memoizedState;if(u=w.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Ps(Error(t(423)),i),i=yp(n,i,u,a,d);break e}else if(u!==d){d=Ps(Error(t(424)),i),i=yp(n,i,u,a,d);break e}else for(qn=dr(i.stateNode.containerInfo.firstChild),jn=i,Vt=!0,ci=null,a=Lh(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ts(),u===d){i=Xi(n,i,a);break e}Ln(n,i,u,a)}i=i.child}return i;case 5:return Oh(i),n===null&&zu(i),u=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,w=d.children,Nu(u,d)?w=null:m!==null&&Nu(u,m)&&(i.flags|=32),vp(n,i),Ln(n,i,w,a),i.child;case 6:return n===null&&zu(i),null;case 13:return Sp(n,i,a);case 4:return Yu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=As(i,null,u,a):Ln(n,i,u,a),i.child;case 11:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),hp(n,i,u,d,a);case 7:return Ln(n,i,i.pendingProps,a),i.child;case 8:return Ln(n,i,i.pendingProps.children,a),i.child;case 12:return Ln(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,d=i.pendingProps,m=i.memoizedProps,w=d.value,Ut(Fo,u._currentValue),u._currentValue=w,m!==null)if(ui(m.value,w)){if(m.children===d.children&&!On.current){i=Xi(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){w=m.child;for(var G=U.firstContext;G!==null;){if(G.context===u){if(m.tag===1){G=Wi(-1,a&-a),G.tag=2;var ue=m.updateQueue;if(ue!==null){ue=ue.shared;var Se=ue.pending;Se===null?G.next=G:(G.next=Se.next,Se.next=G),ue.pending=G}}m.lanes|=a,G=m.alternate,G!==null&&(G.lanes|=a),Xu(m.return,a,i),U.lanes|=a;break}G=G.next}}else if(m.tag===10)w=m.type===i.type?null:m.child;else if(m.tag===18){if(w=m.return,w===null)throw Error(t(341));w.lanes|=a,U=w.alternate,U!==null&&(U.lanes|=a),Xu(w,a,i),w=m.sibling}else w=m.child;if(w!==null)w.return=m;else for(w=m;w!==null;){if(w===i){w=null;break}if(m=w.sibling,m!==null){m.return=w.return,w=m;break}w=w.return}m=w}Ln(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,u=i.pendingProps.children,bs(i,a),d=ti(d),u=u(d),i.flags|=1,Ln(n,i,u,a),i.child;case 14:return u=i.type,d=di(u,i.pendingProps),d=di(u.type,d),pp(n,i,u,d,a);case 15:return mp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),qo(n,i),i.tag=1,kn(u)?(n=!0,Co(i)):n=!1,bs(i,a),ap(i,u,d),oc(i,u,d,a),dc(null,i,u,!0,n,a);case 19:return Ep(n,i,a);case 22:return gp(n,i,a)}throw Error(t(156,i.tag))};function qp(n,i){return aa(n,i)}function ax(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(n,i,a,u){return new ax(n,i,a,u)}function Nc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ox(n){if(typeof n=="function")return Nc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===K)return 14}return 2}function Mr(n,i){var a=n.alternate;return a===null?(a=ri(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function rl(n,i,a,u,d,m){var w=2;if(u=n,typeof n=="function")Nc(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case y:return $r(a.children,d,m,i);case C:w=8,d|=8;break;case Y:return n=ri(12,a,i,d|2),n.elementType=Y,n.lanes=m,n;case V:return n=ri(13,a,i,d),n.elementType=V,n.lanes=m,n;case re:return n=ri(19,a,i,d),n.elementType=re,n.lanes=m,n;case z:return sl(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case k:w=10;break e;case $:w=9;break e;case ie:w=11;break e;case K:w=14;break e;case ce:w=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ri(w,a,i,d),i.elementType=n,i.type=u,i.lanes=m,i}function $r(n,i,a,u){return n=ri(7,n,u,i),n.lanes=a,n}function sl(n,i,a,u){return n=ri(22,n,u,i),n.elementType=z,n.lanes=a,n.stateNode={isHidden:!1},n}function Lc(n,i,a){return n=ri(6,n,null,i),n.lanes=a,n}function Dc(n,i,a){return i=ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function lx(n,i,a,u,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=At(0),this.expirationTimes=At(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=At(0),this.identifierPrefix=u,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Ic(n,i,a,u,d,m,w,U,G){return n=new lx(n,i,a,U,G),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ri(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},qu(m),n}function ux(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function Yp(n){if(!n)return hr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(kn(a))return Mh(n,a,i)}return i}function $p(n,i,a,u,d,m,w,U,G){return n=Ic(a,u,!0,n,d,m,w,U,G),n.context=Yp(null),a=n.current,u=Dn(),d=yr(a),m=Wi(u,d),m.callback=i??null,gr(a,m,d),n.current.lanes=d,$t(n,d,u),Hn(n,u),n}function al(n,i,a,u){var d=i.current,m=Dn(),w=yr(d);return a=Yp(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(m,w),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=gr(d,i,w),n!==null&&(pi(n,d,w,m),Oo(n,d,w)),w}function ol(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Kp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Fc(n,i){Kp(n,i),(n=n.alternate)&&Kp(n,i)}function cx(){return null}var Zp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Uc(n){this._internalRoot=n}ll.prototype.render=Uc.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));al(n,i,null,null)},ll.prototype.unmount=Uc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;jr(function(){al(null,n,null,null)}),i[Bi]=null}};function ll(n){this._internalRoot=n}ll.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ai();n={blockedOn:null,target:n,priority:i};for(var a=0;a<lr.length&&i!==0&&i<lr[a].priority;a++);lr.splice(a,0,n),a===0&&Of(n)}};function Oc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ul(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Qp(){}function dx(n,i,a,u,d){if(d){if(typeof u=="function"){var m=u;u=function(){var ue=ol(w);m.call(ue)}}var w=$p(i,u,n,0,null,!1,!1,"",Qp);return n._reactRootContainer=w,n[Bi]=w.current,Sa(n.nodeType===8?n.parentNode:n),jr(),w}for(;d=n.lastChild;)n.removeChild(d);if(typeof u=="function"){var U=u;u=function(){var ue=ol(G);U.call(ue)}}var G=Ic(n,0,!1,null,null,!1,!1,"",Qp);return n._reactRootContainer=G,n[Bi]=G.current,Sa(n.nodeType===8?n.parentNode:n),jr(function(){al(i,G,a,u)}),G}function cl(n,i,a,u,d){var m=a._reactRootContainer;if(m){var w=m;if(typeof d=="function"){var U=d;d=function(){var G=ol(w);U.call(G)}}al(i,w,n,d)}else w=dx(a,i,n,d,u);return ol(w)}ln=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tt(i.pendingLanes);a!==0&&(on(i,a|1),Hn(i,Gt()),(Et&6)===0&&(Ds=Gt()+500,pr()))}break;case 13:jr(function(){var u=Vi(n,1);if(u!==null){var d=Dn();pi(u,n,1,d)}}),Fc(n,1)}},ar=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var a=Dn();pi(i,n,134217728,a)}Fc(n,134217728)}},li=function(n){if(n.tag===13){var i=yr(n),a=Vi(n,i);if(a!==null){var u=Dn();pi(a,n,i,u)}Fc(n,i)}},Ai=function(){return Ke},_t=function(n,i){var a=Ke;try{return Ke=n,i()}finally{Ke=a}},he=function(n,i,a){switch(i){case"input":if(_n(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var d=Ro(u);if(!d)throw Error(t(90));wt(u),_n(u,d)}}}break;case"textarea":X(n,a);break;case"select":i=a.value,i!=null&&nn(n,!!a.multiple,i,!1)}},Te=bc,De=jr;var fx={usingClientEntryPoint:!1,Events:[wa,ys,Ro,de,ve,bc]},ka={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hx={bundleType:ka.bundleType,version:ka.version,rendererPackageName:ka.rendererPackageName,rendererConfig:ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=sa(n),n===null?null:n.stateNode},findFiberByHostInstance:ka.findFiberByHostInstance||cx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dl.isDisabled&&dl.supportsFiber)try{H=dl.inject(hx),ae=dl}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fx,Gn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oc(i))throw Error(t(200));return ux(n,i,null,a)},Gn.createRoot=function(n,i){if(!Oc(n))throw Error(t(299));var a=!1,u="",d=Zp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Ic(n,1,!1,null,null,a,!1,u,d),n[Bi]=i.current,Sa(n.nodeType===8?n.parentNode:n),new Uc(i)},Gn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=sa(i),n=n===null?null:n.stateNode,n},Gn.flushSync=function(n){return jr(n)},Gn.hydrate=function(n,i,a){if(!ul(i))throw Error(t(200));return cl(null,n,i,!0,a)},Gn.hydrateRoot=function(n,i,a){if(!Oc(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,d=!1,m="",w=Zp;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=$p(i,null,n,1,a??null,d,!1,m,w),n[Bi]=i.current,Sa(n),u)for(n=0;n<u.length;n++)a=u[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new ll(i)},Gn.render=function(n,i,a){if(!ul(i))throw Error(t(200));return cl(null,n,i,!1,a)},Gn.unmountComponentAtNode=function(n){if(!ul(n))throw Error(t(40));return n._reactRootContainer?(jr(function(){cl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Gn.unstable_batchedUpdates=bc,Gn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!ul(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cl(n,i,a,!1,u)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var am;function Ag(){if(am)return zc.exports;am=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),zc.exports=Mx(),zc.exports}var om;function Ex(){if(om)return fl;om=1;var s=Ag();return fl.createRoot=s.createRoot,fl.hydrateRoot=s.hydrateRoot,fl}var wx=Ex();const Tx=wg(wx);Ag();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ka(){return Ka=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},Ka.apply(null,arguments)}var Lr;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(Lr||(Lr={}));const lm="popstate";function Ax(s){s===void 0&&(s={});function e(o,l){let{pathname:c="/",search:h="",hash:f=""}=os(o.location.hash.substr(1));return!c.startsWith("/")&&!c.startsWith(".")&&(c="/"+c),yd("",{pathname:c,search:h,hash:f},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function t(o,l){let c=o.document.querySelector("base"),h="";if(c&&c.getAttribute("href")){let f=o.location.href,p=f.indexOf("#");h=p===-1?f:f.slice(0,p)}return h+"#"+(typeof l=="string"?l:Rg(l))}function r(o,l){mf(o.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(l)+")")}return bx(e,t,r,s)}function an(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function mf(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Rx(){return Math.random().toString(36).substr(2,8)}function um(s,e){return{usr:s.state,key:s.key,idx:e}}function yd(s,e,t,r){return t===void 0&&(t=null),Ka({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof e=="string"?os(e):e,{state:t,key:e&&e.key||r||Rx()})}function Rg(s){let{pathname:e="/",search:t="",hash:r=""}=s;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function os(s){let e={};if(s){let t=s.indexOf("#");t>=0&&(e.hash=s.substr(t),s=s.substr(0,t));let r=s.indexOf("?");r>=0&&(e.search=s.substr(r),s=s.substr(0,r)),s&&(e.pathname=s)}return e}function bx(s,e,t,r){r===void 0&&(r={});let{window:o=document.defaultView,v5Compat:l=!1}=r,c=o.history,h=Lr.Pop,f=null,p=g();p==null&&(p=0,c.replaceState(Ka({},c.state,{idx:p}),""));function g(){return(c.state||{idx:null}).idx}function _(){h=Lr.Pop;let v=g(),S=v==null?null:v-p;p=v,f&&f({action:h,location:R.location,delta:S})}function x(v,S){h=Lr.Push;let P=yd(R.location,v,S);t&&t(P,v),p=g()+1;let N=um(P,p),L=R.createHref(P);try{c.pushState(N,"",L)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;o.location.assign(L)}l&&f&&f({action:h,location:R.location,delta:1})}function M(v,S){h=Lr.Replace;let P=yd(R.location,v,S);t&&t(P,v),p=g();let N=um(P,p),L=R.createHref(P);c.replaceState(N,"",L),l&&f&&f({action:h,location:R.location,delta:0})}function E(v){let S=o.location.origin!=="null"?o.location.origin:o.location.href,P=typeof v=="string"?v:Rg(v);return P=P.replace(/ $/,"%20"),an(S,"No window.location.(origin|href) available to create URL for href: "+P),new URL(P,S)}let R={get action(){return h},get location(){return s(o,c)},listen(v){if(f)throw new Error("A history only accepts one active listener");return o.addEventListener(lm,_),f=v,()=>{o.removeEventListener(lm,_),f=null}},createHref(v){return e(o,v)},createURL:E,encodeLocation(v){let S=E(v);return{pathname:S.pathname,search:S.search,hash:S.hash}},push:x,replace:M,go(v){return c.go(v)}};return R}var cm;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(cm||(cm={}));function Cx(s,e,t){return t===void 0&&(t="/"),Px(s,e,t)}function Px(s,e,t,r){let o=typeof e=="string"?os(e):e,l=Pg(o.pathname||"/",t);if(l==null)return null;let c=bg(s);Nx(c);let h=null,f=Vx(l);for(let p=0;h==null&&p<c.length;++p)h=zx(c[p],f);return h}function bg(s,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let o=(l,c,h)=>{let f={relativePath:h===void 0?l.path||"":h,caseSensitive:l.caseSensitive===!0,childrenIndex:c,route:l};f.relativePath.startsWith("/")&&(an(f.relativePath.startsWith(r),'Absolute route path "'+f.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),f.relativePath=f.relativePath.slice(r.length));let p=ns([r,f.relativePath]),g=t.concat(f);l.children&&l.children.length>0&&(an(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+p+'".')),bg(l.children,e,g,p)),!(l.path==null&&!l.index)&&e.push({path:p,score:kx(p,l.index),routesMeta:g})};return s.forEach((l,c)=>{var h;if(l.path===""||!((h=l.path)!=null&&h.includes("?")))o(l,c);else for(let f of Cg(l.path))o(l,c,f)}),e}function Cg(s){let e=s.split("/");if(e.length===0)return[];let[t,...r]=e,o=t.endsWith("?"),l=t.replace(/\?$/,"");if(r.length===0)return o?[l,""]:[l];let c=Cg(r.join("/")),h=[];return h.push(...c.map(f=>f===""?l:[l,f].join("/"))),o&&h.push(...c),h.map(f=>s.startsWith("/")&&f===""?"/":f)}function Nx(s){s.sort((e,t)=>e.score!==t.score?t.score-e.score:Bx(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Lx=/^:[\w-]+$/,Dx=3,Ix=2,Fx=1,Ux=10,Ox=-2,dm=s=>s==="*";function kx(s,e){let t=s.split("/"),r=t.length;return t.some(dm)&&(r+=Ox),e&&(r+=Ix),t.filter(o=>!dm(o)).reduce((o,l)=>o+(Lx.test(l)?Dx:l===""?Fx:Ux),r)}function Bx(s,e){return s.length===e.length&&s.slice(0,-1).every((r,o)=>r===e[o])?s[s.length-1]-e[e.length-1]:0}function zx(s,e,t){let{routesMeta:r}=s,o={},l="/",c=[];for(let h=0;h<r.length;++h){let f=r[h],p=h===r.length-1,g=l==="/"?e:e.slice(l.length)||"/",_=Hx({path:f.relativePath,caseSensitive:f.caseSensitive,end:p},g),x=f.route;if(!_)return null;Object.assign(o,_.params),c.push({params:o,pathname:ns([l,_.pathname]),pathnameBase:jx(ns([l,_.pathnameBase])),route:x}),_.pathnameBase!=="/"&&(l=ns([l,_.pathnameBase]))}return c}function Hx(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[t,r]=Gx(s.path,s.caseSensitive,s.end),o=e.match(t);if(!o)return null;let l=o[0],c=l.replace(/(.)\/+$/,"$1"),h=o.slice(1);return{params:r.reduce((p,g,_)=>{let{paramName:x,isOptional:M}=g;if(x==="*"){let R=h[_]||"";c=l.slice(0,l.length-R.length).replace(/(.)\/+$/,"$1")}const E=h[_];return M&&!E?p[x]=void 0:p[x]=(E||"").replace(/%2F/g,"/"),p},{}),pathname:l,pathnameBase:c,pattern:s}}function Gx(s,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),mf(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let r=[],o="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,h,f)=>(r.push({paramName:h,isOptional:f!=null}),f?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(r.push({paramName:"*"}),o+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?o+="\\/*$":s!==""&&s!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,e?void 0:"i"),r]}function Vx(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return mf(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),s}}function Pg(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=s.charAt(t);return r&&r!=="/"?null:s.slice(t)||"/"}function Wx(s,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:o=""}=typeof s=="string"?os(s):s,l;return t?(t=Dg(t),t.startsWith("/")?l=fm(t.substring(1),"/"):l=fm(t,e)):l=e,{pathname:l,search:qx(r),hash:Yx(o)}}function fm(s,e){let t=e.replace(/\/+$/,"").split("/");return s.split("/").forEach(o=>{o===".."?t.length>1&&t.pop():o!=="."&&t.push(o)}),t.length>1?t.join("/"):"/"}function Vc(s,e,t,r){return"Cannot include a '"+s+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Xx(s){return s.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ng(s,e){let t=Xx(s);return e?t.map((r,o)=>o===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Lg(s,e,t,r){r===void 0&&(r=!1);let o;typeof s=="string"?o=os(s):(o=Ka({},s),an(!o.pathname||!o.pathname.includes("?"),Vc("?","pathname","search",o)),an(!o.pathname||!o.pathname.includes("#"),Vc("#","pathname","hash",o)),an(!o.search||!o.search.includes("#"),Vc("#","search","hash",o)));let l=s===""||o.pathname==="",c=l?"/":o.pathname,h;if(c==null)h=t;else{let _=e.length-1;if(!r&&c.startsWith("..")){let x=c.split("/");for(;x[0]==="..";)x.shift(),_-=1;o.pathname=x.join("/")}h=_>=0?e[_]:"/"}let f=Wx(o,h),p=c&&c!=="/"&&c.endsWith("/"),g=(l||c===".")&&t.endsWith("/");return!f.pathname.endsWith("/")&&(p||g)&&(f.pathname+="/"),f}const Dg=s=>s.replace(/\/\/+/g,"/"),ns=s=>Dg(s.join("/")),jx=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),qx=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,Yx=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s;function $x(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const Ig=["post","put","patch","delete"];new Set(Ig);const Kx=["get",...Ig];new Set(Kx);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Za(){return Za=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},Za.apply(null,arguments)}const gf=Me.createContext(null),Zx=Me.createContext(null),no=Me.createContext(null),nu=Me.createContext(null),ls=Me.createContext({outlet:null,matches:[],isDataRoute:!1}),Fg=Me.createContext(null);function io(){return Me.useContext(nu)!=null}function iu(){return io()||an(!1),Me.useContext(nu).location}function Ug(s){Me.useContext(no).static||Me.useLayoutEffect(s)}function Qx(){let{isDataRoute:s}=Me.useContext(ls);return s?d_():Jx()}function Jx(){io()||an(!1);let s=Me.useContext(gf),{basename:e,future:t,navigator:r}=Me.useContext(no),{matches:o}=Me.useContext(ls),{pathname:l}=iu(),c=JSON.stringify(Ng(o,t.v7_relativeSplatPath)),h=Me.useRef(!1);return Ug(()=>{h.current=!0}),Me.useCallback(function(p,g){if(g===void 0&&(g={}),!h.current)return;if(typeof p=="number"){r.go(p);return}let _=Lg(p,JSON.parse(c),l,g.relative==="path");s==null&&e!=="/"&&(_.pathname=_.pathname==="/"?e:ns([e,_.pathname])),(g.replace?r.replace:r.push)(_,g.state,g)},[e,r,c,l,s])}function e_(s,e){return t_(s,e)}function t_(s,e,t,r){io()||an(!1);let{navigator:o}=Me.useContext(no),{matches:l}=Me.useContext(ls),c=l[l.length-1],h=c?c.params:{};c&&c.pathname;let f=c?c.pathnameBase:"/";c&&c.route;let p=iu(),g;if(e){var _;let v=typeof e=="string"?os(e):e;f==="/"||(_=v.pathname)!=null&&_.startsWith(f)||an(!1),g=v}else g=p;let x=g.pathname||"/",M=x;if(f!=="/"){let v=f.replace(/^\//,"").split("/");M="/"+x.replace(/^\//,"").split("/").slice(v.length).join("/")}let E=Cx(s,{pathname:M}),R=a_(E&&E.map(v=>Object.assign({},v,{params:Object.assign({},h,v.params),pathname:ns([f,o.encodeLocation?o.encodeLocation(v.pathname).pathname:v.pathname]),pathnameBase:v.pathnameBase==="/"?f:ns([f,o.encodeLocation?o.encodeLocation(v.pathnameBase).pathname:v.pathnameBase])})),l,t,r);return e&&R?Me.createElement(nu.Provider,{value:{location:Za({pathname:"/",search:"",hash:"",state:null,key:"default"},g),navigationType:Lr.Pop}},R):R}function n_(){let s=c_(),e=$x(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),t=s instanceof Error?s.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return Me.createElement(Me.Fragment,null,Me.createElement("h2",null,"Unexpected Application Error!"),Me.createElement("h3",{style:{fontStyle:"italic"}},e),t?Me.createElement("pre",{style:o},t):null,null)}const i_=Me.createElement(n_,null);class r_ extends Me.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?Me.createElement(ls.Provider,{value:this.props.routeContext},Me.createElement(Fg.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function s_(s){let{routeContext:e,match:t,children:r}=s,o=Me.useContext(gf);return o&&o.static&&o.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=t.route.id),Me.createElement(ls.Provider,{value:e},r)}function a_(s,e,t,r){var o;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),s==null){var l;if(!t)return null;if(t.errors)s=t.matches;else if((l=r)!=null&&l.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)s=t.matches;else return null}let c=s,h=(o=t)==null?void 0:o.errors;if(h!=null){let g=c.findIndex(_=>_.route.id&&(h==null?void 0:h[_.route.id])!==void 0);g>=0||an(!1),c=c.slice(0,Math.min(c.length,g+1))}let f=!1,p=-1;if(t&&r&&r.v7_partialHydration)for(let g=0;g<c.length;g++){let _=c[g];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(p=g),_.route.id){let{loaderData:x,errors:M}=t,E=_.route.loader&&x[_.route.id]===void 0&&(!M||M[_.route.id]===void 0);if(_.route.lazy||E){f=!0,p>=0?c=c.slice(0,p+1):c=[c[0]];break}}}return c.reduceRight((g,_,x)=>{let M,E=!1,R=null,v=null;t&&(M=h&&_.route.id?h[_.route.id]:void 0,R=_.route.errorElement||i_,f&&(p<0&&x===0?(f_("route-fallback"),E=!0,v=null):p===x&&(E=!0,v=_.route.hydrateFallbackElement||null)));let S=e.concat(c.slice(0,x+1)),P=()=>{let N;return M?N=R:E?N=v:_.route.Component?N=Me.createElement(_.route.Component,null):_.route.element?N=_.route.element:N=g,Me.createElement(s_,{match:_,routeContext:{outlet:g,matches:S,isDataRoute:t!=null},children:N})};return t&&(_.route.ErrorBoundary||_.route.errorElement||x===0)?Me.createElement(r_,{location:t.location,revalidation:t.revalidation,component:R,error:M,children:P(),routeContext:{outlet:null,matches:S,isDataRoute:!0}}):P()},null)}var Og=(function(s){return s.UseBlocker="useBlocker",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s})(Og||{}),kg=(function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s})(kg||{});function o_(s){let e=Me.useContext(gf);return e||an(!1),e}function l_(s){let e=Me.useContext(Zx);return e||an(!1),e}function u_(s){let e=Me.useContext(ls);return e||an(!1),e}function Bg(s){let e=u_(),t=e.matches[e.matches.length-1];return t.route.id||an(!1),t.route.id}function c_(){var s;let e=Me.useContext(Fg),t=l_(),r=Bg();return e!==void 0?e:(s=t.errors)==null?void 0:s[r]}function d_(){let{router:s}=o_(Og.UseNavigateStable),e=Bg(kg.UseNavigateStable),t=Me.useRef(!1);return Ug(()=>{t.current=!0}),Me.useCallback(function(o,l){l===void 0&&(l={}),t.current&&(typeof o=="number"?s.navigate(o):s.navigate(o,Za({fromRouteId:e},l)))},[s,e])}const hm={};function f_(s,e,t){hm[s]||(hm[s]=!0)}function h_(s,e){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function p_(s){let{to:e,replace:t,state:r,relative:o}=s;io()||an(!1);let{future:l,static:c}=Me.useContext(no),{matches:h}=Me.useContext(ls),{pathname:f}=iu(),p=Qx(),g=Lg(e,Ng(h,l.v7_relativeSplatPath),f,o==="path"),_=JSON.stringify(g);return Me.useEffect(()=>p(JSON.parse(_),{replace:t,state:r,relative:o}),[p,_,o,t,r]),null}function Sd(s){an(!1)}function m_(s){let{basename:e="/",children:t=null,location:r,navigationType:o=Lr.Pop,navigator:l,static:c=!1,future:h}=s;io()&&an(!1);let f=e.replace(/^\/*/,"/"),p=Me.useMemo(()=>({basename:f,navigator:l,static:c,future:Za({v7_relativeSplatPath:!1},h)}),[f,h,l,c]);typeof r=="string"&&(r=os(r));let{pathname:g="/",search:_="",hash:x="",state:M=null,key:E="default"}=r,R=Me.useMemo(()=>{let v=Pg(g,f);return v==null?null:{location:{pathname:v,search:_,hash:x,state:M,key:E},navigationType:o}},[f,g,_,x,M,E,o]);return R==null?null:Me.createElement(no.Provider,{value:p},Me.createElement(nu.Provider,{children:t,value:R}))}function g_(s){let{children:e,location:t}=s;return e_(Md(e),t)}new Promise(()=>{});function Md(s,e){e===void 0&&(e=[]);let t=[];return Me.Children.forEach(s,(r,o)=>{if(!Me.isValidElement(r))return;let l=[...e,o];if(r.type===Me.Fragment){t.push.apply(t,Md(r.props.children,l));return}r.type!==Sd&&an(!1),!r.props.index||!r.props.children||an(!1);let c={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(c.children=Md(r.props.children,l)),t.push(c)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const v_="6";try{window.__reactRouterVersion=v_}catch{}const x_="startTransition",pm=_x[x_];function __(s){let{basename:e,children:t,future:r,window:o}=s,l=Me.useRef();l.current==null&&(l.current=Ax({window:o,v5Compat:!0}));let c=l.current,[h,f]=Me.useState({action:c.action,location:c.location}),{v7_startTransition:p}=r||{},g=Me.useCallback(_=>{p&&pm?pm(()=>f(_)):f(_)},[f,p]);return Me.useLayoutEffect(()=>c.listen(g),[c,g]),Me.useEffect(()=>h_(r),[r]),Me.createElement(m_,{basename:e,children:t,location:h.location,navigationType:h.action,navigator:c,future:r})}var mm;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(mm||(mm={}));var gm;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(gm||(gm={}));const y_=()=>{const{pathname:s}=iu();return Me.useEffect(()=>{window.scrollTo(0,0)},[s]),null};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vf="188",S_=0,vm=1,M_=2,zl=1,E_=2,ja=3,is=0,Wn=1,Ji=2,Ys=0,$a=1,xm=2,_m=3,ym=4,w_=5,qs=100,T_=101,A_=102,R_=103,b_=104,C_=200,P_=201,N_=202,L_=203,zg=204,Hg=205,D_=206,I_=207,F_=208,U_=209,O_=210,k_=211,B_=212,z_=213,H_=214,Ed=0,wd=1,Td=2,Qa=3,Ad=4,Rd=5,bd=6,Cd=7,Gg=0,G_=1,V_=2,nr=0,Vg=1,Wg=2,Xg=3,jg=4,qg=5,Yg=6,$g=7,Kg=300,Ir=301,rs=302,Hl=303,Gl=304,Pd=1e3,tr=1001,Nd=1002,Qt=1003,Wc=1004,Sm=1005,Vn=1006,W_=1007,Ks=1008,Zn=1009,Zg=1010,Qg=1011,Ja=1012,xf=1013,Oi=1014,_i=1015,ki=1016,_f=1017,yf=1018,Zs=1020,Jg=35902,e0=35899,t0=1021,n0=1022,Fi=1023,rr=1026,er=1027,i0=1028,Sf=1029,ss=1030,Mf=1031,Ef=1033,Vl=33776,Wl=33777,Xl=33778,jl=33779,Ld=35840,Dd=35841,Id=35842,Fd=35843,Ud=36196,Od=37492,kd=37496,Bd=37488,zd=37489,Yl=37490,Hd=37491,Gd=37808,Vd=37809,Wd=37810,Xd=37811,jd=37812,qd=37813,Yd=37814,$d=37815,Kd=37816,Zd=37817,Qd=37818,Jd=37819,ef=37820,tf=37821,nf=36492,rf=36494,sf=36495,af=36283,of=36284,$l=36285,lf=36286,X_=3200,uf=0,j_=1,Pr="",ai="srgb",Kl="srgb-linear",Zl="linear",Pt="srgb",Xc=7680,q_=519,Y_=512,$_=513,K_=514,r0=515,Z_=516,Q_=517,s0=518,a0=519,J_=35044,Mm="300 es",yi=2e3,eo=2001;function ey(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ql(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ty(){const s=Ql("canvas");return s.style.display="block",s}const Em={};function wm(...s){const e="THREE."+s.shift();console.log(e,...s)}function o0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function lt(...s){s=o0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Rt(...s){s=o0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Si(...s){const e=s.join(" ");e in Em||(Em[e]=!0,lt(...s))}function ny(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const iy={[Ed]:Ed,[Td]:bd,[Ad]:Ad,[Qa]:Rd,[wd]:wd,[bd]:Td,[Cd]:Cd,[Rd]:Qa};class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jc=Math.PI/180,cf=180/Math.PI;function ro(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]).toLowerCase()}function vt(s,e,t){return Math.max(e,Math.min(t,s))}function ry(s,e){return(s%e+e)%e}function qc(s,e,t){return(1-t)*s+t*e}function df(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sy(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ay(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Lf=class Lf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lf.prototype.isVector2=!0;let gt=Lf;class ea{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,h){let f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3],x=l[c+0],M=l[c+1],E=l[c+2],R=l[c+3];if(_!==R||f!==x||p!==M||g!==E){let v=f*x+p*M+g*E+_*R;v<0&&(x=-x,M=-M,E=-E,R=-R,v=-v);let S=1-h;if(v<.9995){const P=Math.acos(v),N=Math.sin(P);S=Math.sin(S*P)/N,h=Math.sin(h*P)/N,f=f*S+x*h,p=p*S+M*h,g=g*S+E*h,_=_*S+R*h}else{f=f*S+x*h,p=p*S+M*h,g=g*S+E*h,_=_*S+R*h;const P=1/Math.sqrt(f*f+p*p+g*g+_*_);f*=P,p*=P,g*=P,_*=P}}e[t]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,c){const h=r[o],f=r[o+1],p=r[o+2],g=r[o+3],_=l[c],x=l[c+1],M=l[c+2],E=l[c+3];return e[t]=h*E+g*_+f*M-p*x,e[t+1]=f*E+g*x+p*_-h*M,e[t+2]=p*E+g*M+h*x-f*_,e[t+3]=g*E-h*_-f*x-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,h=Math.cos,f=Math.sin,p=h(r/2),g=h(o/2),_=h(l/2),x=f(r/2),M=f(o/2),E=f(l/2);switch(c){case"XYZ":this._x=x*g*_+p*M*E,this._y=p*M*_-x*g*E,this._z=p*g*E+x*M*_,this._w=p*g*_-x*M*E;break;case"YXZ":this._x=x*g*_+p*M*E,this._y=p*M*_-x*g*E,this._z=p*g*E-x*M*_,this._w=p*g*_+x*M*E;break;case"ZXY":this._x=x*g*_-p*M*E,this._y=p*M*_+x*g*E,this._z=p*g*E+x*M*_,this._w=p*g*_-x*M*E;break;case"ZYX":this._x=x*g*_-p*M*E,this._y=p*M*_+x*g*E,this._z=p*g*E-x*M*_,this._w=p*g*_+x*M*E;break;case"YZX":this._x=x*g*_+p*M*E,this._y=p*M*_+x*g*E,this._z=p*g*E-x*M*_,this._w=p*g*_-x*M*E;break;case"XZY":this._x=x*g*_-p*M*E,this._y=p*M*_-x*g*E,this._z=p*g*E+x*M*_,this._w=p*g*_+x*M*E;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],h=t[5],f=t[9],p=t[2],g=t[6],_=t[10],x=r+h+_;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(g-f)*M,this._y=(l-p)*M,this._z=(c-o)*M}else if(r>h&&r>_){const M=2*Math.sqrt(1+r-h-_);this._w=(g-f)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+p)/M}else if(h>_){const M=2*Math.sqrt(1+h-r-_);this._w=(l-p)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(f+g)/M}else{const M=2*Math.sqrt(1+_-r-h);this._w=(c-o)/M,this._x=(l+p)/M,this._y=(f+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,h=t._x,f=t._y,p=t._z,g=t._w;return this._x=r*g+c*h+o*p-l*f,this._y=o*g+c*f+l*h-r*p,this._z=l*g+c*p+r*f-o*h,this._w=c*g-r*h-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,c=e._w,h=this.dot(e);h<0&&(r=-r,o=-o,l=-l,c=-c,h=-h);let f=1-t;if(h<.9995){const p=Math.acos(h),g=Math.sin(p);f=Math.sin(f*p)/g,t=Math.sin(t*p)/g,this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+c*t,this._onChangeCallback()}else this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Df=class Df{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,h=e.z,f=e.w,p=2*(c*o-h*r),g=2*(h*t-l*o),_=2*(l*r-c*t);return this.x=t+f*p+c*_-h*g,this.y=r+f*g+h*p-l*_,this.z=o+f*_+l*g-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*c-r*f,this.z=r*h-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Df.prototype.isVector3=!0;let le=Df;const Yc=new le,Tm=new ea,If=class If{constructor(e,t,r,o,l,c,h,f,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,h,f,p)}set(e,t,r,o,l,c,h,f,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=h,g[3]=t,g[4]=l,g[5]=f,g[6]=r,g[7]=c,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],h=r[3],f=r[6],p=r[1],g=r[4],_=r[7],x=r[2],M=r[5],E=r[8],R=o[0],v=o[3],S=o[6],P=o[1],N=o[4],L=o[7],F=o[2],D=o[5],y=o[8];return l[0]=c*R+h*P+f*F,l[3]=c*v+h*N+f*D,l[6]=c*S+h*L+f*y,l[1]=p*R+g*P+_*F,l[4]=p*v+g*N+_*D,l[7]=p*S+g*L+_*y,l[2]=x*R+M*P+E*F,l[5]=x*v+M*N+E*D,l[8]=x*S+M*L+E*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],p=e[7],g=e[8];return t*c*g-t*h*p-r*l*g+r*h*f+o*l*p-o*c*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],p=e[7],g=e[8],_=g*c-h*p,x=h*f-g*l,M=p*l-c*f,E=t*_+r*x+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=_*R,e[1]=(o*p-g*r)*R,e[2]=(h*r-o*c)*R,e[3]=x*R,e[4]=(g*t-o*f)*R,e[5]=(o*l-h*t)*R,e[6]=M*R,e[7]=(r*f-p*t)*R,e[8]=(c*t-r*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,h){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*c+p*h)+c+e,-o*p,o*f,-o*(-p*c+f*h)+h+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};If.prototype.isMatrix3=!0;let ct=If;const $c=new ct,Am=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rm=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oy(){const s={enabled:!0,workingColorSpace:Kl,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Pt&&(o.r=ir(o.r),o.g=ir(o.g),o.b=ir(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Pt&&(o.r=$s(o.r),o.g=$s(o.g),o.b=$s(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Pr?Zl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Kl]:{primaries:e,whitePoint:r,transfer:Zl,toXYZ:Am,fromXYZ:Rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:r,transfer:Pt,toXYZ:Am,fromXYZ:Rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),s}const yt=oy();function ir(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Fs;class ly{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Fs===void 0&&(Fs=Ql("canvas")),Fs.width=e.width,Fs.height=e.height;const o=Fs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Fs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ql("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=ir(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ir(t[r]/255)*255):t[r]=ir(t[r]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uy=0;class Tf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=ro(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,h=o.length;c<h;c++)o[c].isDataTexture?l.push(Kc(o[c].image)):l.push(Kc(o[c]))}else l=Kc(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Kc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ly.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let cy=0;const Zc=new le;class Fn extends us{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,r=tr,o=tr,l=Vn,c=Ks,h=Fi,f=Zn,p=Fn.DEFAULT_ANISOTROPY,g=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=ro(),this.name="",this.source=new Tf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=f,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pd:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pd:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Kg;Fn.DEFAULT_ANISOTROPY=1;const Ff=class Ff{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=vt(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],g=f[4],_=f[8],x=f[1],M=f[5],E=f[9],R=f[2],v=f[6],S=f[10];if(Math.abs(g-x)<.01&&Math.abs(_-R)<.01&&Math.abs(E-v)<.01){if(Math.abs(g+x)<.1&&Math.abs(_+R)<.1&&Math.abs(E+v)<.1&&Math.abs(p+M+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(p+1)/2,L=(M+1)/2,F=(S+1)/2,D=(g+x)/4,y=(_+R)/4,C=(E+v)/4;return N>L&&N>F?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=D/r,l=y/r):L>F?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=D/o,l=C/o):F<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(F),r=y/l,o=C/l),this.set(r,o,l,t),this}let P=Math.sqrt((v-E)*(v-E)+(_-R)*(_-R)+(x-g)*(x-g));return Math.abs(P)<.001&&(P=1),this.x=(v-E)/P,this.y=(_-R)/P,this.z=(x-g)/P,this.w=Math.acos((p+M+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;let Ht=Ff;class dy extends us{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Fn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++){const h=this.textures[l],f=h.images?h.images[0]:h.image;f.width=e,f.height=t,f.depth=r,h.isData3DTexture!==!0&&(h.isArrayTexture=f.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Tf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends dy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class l0 extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fy extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const tu=class tu{constructor(e,t,r,o,l,c,h,f,p,g,_,x,M,E,R,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,h,f,p,g,_,x,M,E,R,v)}set(e,t,r,o,l,c,h,f,p,g,_,x,M,E,R,v){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=c,S[9]=h,S[13]=f,S[2]=p,S[6]=g,S[10]=_,S[14]=x,S[3]=M,S[7]=E,S[11]=R,S[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tu().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Us.setFromMatrixColumn(e,0).length(),l=1/Us.setFromMatrixColumn(e,1).length(),c=1/Us.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),h=Math.sin(r),f=Math.cos(o),p=Math.sin(o),g=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const x=c*g,M=c*_,E=h*g,R=h*_;t[0]=f*g,t[4]=-f*_,t[8]=p,t[1]=M+E*p,t[5]=x-R*p,t[9]=-h*f,t[2]=R-x*p,t[6]=E+M*p,t[10]=c*f}else if(e.order==="YXZ"){const x=f*g,M=f*_,E=p*g,R=p*_;t[0]=x+R*h,t[4]=E*h-M,t[8]=c*p,t[1]=c*_,t[5]=c*g,t[9]=-h,t[2]=M*h-E,t[6]=R+x*h,t[10]=c*f}else if(e.order==="ZXY"){const x=f*g,M=f*_,E=p*g,R=p*_;t[0]=x-R*h,t[4]=-c*_,t[8]=E+M*h,t[1]=M+E*h,t[5]=c*g,t[9]=R-x*h,t[2]=-c*p,t[6]=h,t[10]=c*f}else if(e.order==="ZYX"){const x=c*g,M=c*_,E=h*g,R=h*_;t[0]=f*g,t[4]=E*p-M,t[8]=x*p+R,t[1]=f*_,t[5]=R*p+x,t[9]=M*p-E,t[2]=-p,t[6]=h*f,t[10]=c*f}else if(e.order==="YZX"){const x=c*f,M=c*p,E=h*f,R=h*p;t[0]=f*g,t[4]=R-x*_,t[8]=E*_+M,t[1]=_,t[5]=c*g,t[9]=-h*g,t[2]=-p*g,t[6]=M*_+E,t[10]=x-R*_}else if(e.order==="XZY"){const x=c*f,M=c*p,E=h*f,R=h*p;t[0]=f*g,t[4]=-_,t[8]=p*g,t[1]=x*_+R,t[5]=c*g,t[9]=M*_-E,t[2]=E*_-M,t[6]=h*g,t[10]=R*_+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hy,e,py)}lookAt(e,t,r){const o=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),wr.crossVectors(r,$n),wr.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),wr.crossVectors(r,$n)),wr.normalize(),hl.crossVectors($n,wr),o[0]=wr.x,o[4]=hl.x,o[8]=$n.x,o[1]=wr.y,o[5]=hl.y,o[9]=$n.y,o[2]=wr.z,o[6]=hl.z,o[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],h=r[4],f=r[8],p=r[12],g=r[1],_=r[5],x=r[9],M=r[13],E=r[2],R=r[6],v=r[10],S=r[14],P=r[3],N=r[7],L=r[11],F=r[15],D=o[0],y=o[4],C=o[8],Y=o[12],k=o[1],$=o[5],ie=o[9],V=o[13],re=o[2],K=o[6],ce=o[10],z=o[14],W=o[3],q=o[7],Z=o[11],O=o[15];return l[0]=c*D+h*k+f*re+p*W,l[4]=c*y+h*$+f*K+p*q,l[8]=c*C+h*ie+f*ce+p*Z,l[12]=c*Y+h*V+f*z+p*O,l[1]=g*D+_*k+x*re+M*W,l[5]=g*y+_*$+x*K+M*q,l[9]=g*C+_*ie+x*ce+M*Z,l[13]=g*Y+_*V+x*z+M*O,l[2]=E*D+R*k+v*re+S*W,l[6]=E*y+R*$+v*K+S*q,l[10]=E*C+R*ie+v*ce+S*Z,l[14]=E*Y+R*V+v*z+S*O,l[3]=P*D+N*k+L*re+F*W,l[7]=P*y+N*$+L*K+F*q,l[11]=P*C+N*ie+L*ce+F*Z,l[15]=P*Y+N*V+L*z+F*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],h=e[5],f=e[9],p=e[13],g=e[2],_=e[6],x=e[10],M=e[14],E=e[3],R=e[7],v=e[11],S=e[15],P=f*M-p*x,N=h*M-p*_,L=h*x-f*_,F=c*M-p*g,D=c*x-f*g,y=c*_-h*g;return t*(R*P-v*N+S*L)-r*(E*P-v*F+S*D)+o*(E*N-R*F+S*y)-l*(E*L-R*D+v*y)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],c=e[5],h=e[9],f=e[2],p=e[6],g=e[10];return t*(c*g-h*p)-r*(l*g-h*f)+o*(l*p-c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],p=e[7],g=e[8],_=e[9],x=e[10],M=e[11],E=e[12],R=e[13],v=e[14],S=e[15],P=t*h-r*c,N=t*f-o*c,L=t*p-l*c,F=r*f-o*h,D=r*p-l*h,y=o*p-l*f,C=g*R-_*E,Y=g*v-x*E,k=g*S-M*E,$=_*v-x*R,ie=_*S-M*R,V=x*S-M*v,re=P*V-N*ie+L*$+F*k-D*Y+y*C;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/re;return e[0]=(h*V-f*ie+p*$)*K,e[1]=(o*ie-r*V-l*$)*K,e[2]=(R*y-v*D+S*F)*K,e[3]=(x*D-_*y-M*F)*K,e[4]=(f*k-c*V-p*Y)*K,e[5]=(t*V-o*k+l*Y)*K,e[6]=(v*L-E*y-S*N)*K,e[7]=(g*y-x*L+M*N)*K,e[8]=(c*ie-h*k+p*C)*K,e[9]=(r*k-t*ie-l*C)*K,e[10]=(E*D-R*L+S*P)*K,e[11]=(_*L-g*D-M*P)*K,e[12]=(h*Y-c*$-f*C)*K,e[13]=(t*$-r*Y+o*C)*K,e[14]=(R*N-E*F-v*P)*K,e[15]=(g*F-_*N+x*P)*K,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,h=e.y,f=e.z,p=l*c,g=l*h;return this.set(p*c+r,p*h-o*f,p*f+o*h,0,p*h+o*f,g*h+r,g*f-o*c,0,p*f-o*h,g*f+o*c,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,h=t._z,f=t._w,p=l+l,g=c+c,_=h+h,x=l*p,M=l*g,E=l*_,R=c*g,v=c*_,S=h*_,P=f*p,N=f*g,L=f*_,F=r.x,D=r.y,y=r.z;return o[0]=(1-(R+S))*F,o[1]=(M+L)*F,o[2]=(E-N)*F,o[3]=0,o[4]=(M-L)*D,o[5]=(1-(x+S))*D,o[6]=(v+P)*D,o[7]=0,o[8]=(E+N)*y,o[9]=(v-P)*y,o[10]=(1-(x+R))*y,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Us.set(o[0],o[1],o[2]).length();const h=Us.set(o[4],o[5],o[6]).length(),f=Us.set(o[8],o[9],o[10]).length();l<0&&(c=-c),mi.copy(this);const p=1/c,g=1/h,_=1/f;return mi.elements[0]*=p,mi.elements[1]*=p,mi.elements[2]*=p,mi.elements[4]*=g,mi.elements[5]*=g,mi.elements[6]*=g,mi.elements[8]*=_,mi.elements[9]*=_,mi.elements[10]*=_,t.setFromRotationMatrix(mi),r.x=c,r.y=h,r.z=f,this}makePerspective(e,t,r,o,l,c,h=yi,f=!1){const p=this.elements,g=2*l/(t-e),_=2*l/(r-o),x=(t+e)/(t-e),M=(r+o)/(r-o);let E,R;if(f)E=l/(c-l),R=c*l/(c-l);else if(h===yi)E=-(c+l)/(c-l),R=-2*c*l/(c-l);else if(h===eo)E=-c/(c-l),R=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,c,h=yi,f=!1){const p=this.elements,g=2/(t-e),_=2/(r-o),x=-(t+e)/(t-e),M=-(r+o)/(r-o);let E,R;if(f)E=1/(c-l),R=c/(c-l);else if(h===yi)E=-2/(c-l),R=-(c+l)/(c-l);else if(h===eo)E=-1/(c-l),R=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=_,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};tu.prototype.isMatrix4=!0;let Wt=tu;const Us=new le,mi=new Wt,hy=new le(0,0,0),py=new le(1,1,1),wr=new le,hl=new le,$n=new le,bm=new Wt,Cm=new ea;class Fr{constructor(e=0,t=0,r=0,o=Fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],h=o[8],f=o[1],p=o[5],g=o[9],_=o[2],x=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(vt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-vt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fr.DEFAULT_ORDER="XYZ";let u0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},my=0;const Pm=new le,Os=new ea,qi=new Wt,pl=new le,za=new le,gy=new le,vy=new ea,Nm=new le(1,0,0),Lm=new le(0,1,0),Dm=new le(0,0,1),Im={type:"added"},xy={type:"removed"},ks={type:"childadded",child:null},Qc={type:"childremoved",child:null};let Jc=!0,ed=!0;class Qn extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new le,t=new Fr,r=new ea,o=new le(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ct}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=ed,this.matrixWorldNeedsUpdate=!1,this.layers=new u0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Nm,e)}rotateY(e){return this.rotateOnAxis(Lm,e)}rotateZ(e){return this.rotateOnAxis(Dm,e)}translateOnAxis(e,t){return Pm.copy(e).applyQuaternion(this.quaternion),this.position.add(Pm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nm,e)}translateY(e){return this.translateOnAxis(Lm,e)}translateZ(e){return this.translateOnAxis(Dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?pl.copy(e):pl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(za,pl,this.up):qi.lookAt(pl,za,this.up),this.quaternion.setFromRotationMatrix(qi),o&&(qi.extractRotation(o.matrixWorld),Os.setFromRotationMatrix(qi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Im),ks.child=e,this.dispatchEvent(ks),ks.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xy),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Im),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,gy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,vy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){const _=f[p];l(e.shapes,_)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,p=this.material.length;f<p;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=c(e.geometries),f=c(e.materials),p=c(e.textures),g=c(e.images),_=c(e.shapes),x=c(e.skeletons),M=c(e.animations),E=c(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function c(h){const f=[];for(const p in h){const g=h[p];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed=e}}Qn.DEFAULT_UP=new le(0,1,0);class qa extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _y={type:"move"};class td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const h=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const R of e.hand.values()){const v=t.getJointPose(R,r),S=this._getHandJoint(p,R);v!==null&&(S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=v.radius),S.visible=v!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=g.position.distanceTo(_.position),M=.02,E=.005;p.inputState.pinching&&x>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(_y)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new qa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function nd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=yt.workingColorSpace){return this.r=e,this.g=t,this.b=r,yt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=yt.workingColorSpace){if(e=ry(e,1),t=vt(t,0,1),r=vt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=nd(c,l,e+1/3),this.g=nd(c,l,e),this.b=nd(c,l,e-1/3)}return yt.colorSpaceToWorking(this,o),this}setStyle(e,t=ai){function r(l){l!==void 0&&parseFloat(l)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],h=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const r=c0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return yt.workingToColorSpace(bn.copy(this),e),Math.round(vt(bn.r*255,0,255))*65536+Math.round(vt(bn.g*255,0,255))*256+Math.round(vt(bn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(bn.copy(this),t);const r=bn.r,o=bn.g,l=bn.b,c=Math.max(r,o,l),h=Math.min(r,o,l);let f,p;const g=(h+c)/2;if(h===c)f=0,p=0;else{const _=c-h;switch(p=g<=.5?_/(c+h):_/(2-c-h),c){case r:f=(o-l)/_+(o<l?6:0);break;case o:f=(l-r)/_+2;break;case l:f=(r-o)/_+4;break}f/=6}return e.h=f,e.s=p,e.l=g,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=ai){yt.workingToColorSpace(bn.copy(this),e);const t=bn.r,r=bn.g,o=bn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Kr),gi.s===0&&(gi.h=Kr.h),Kr.s===0&&(Kr.h=gi.h);const r=qc(gi.h,Kr.h,t),o=qc(gi.s,Kr.s,t),l=qc(gi.l,Kr.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new xt;xt.NAMES=c0;class yy extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fr,this.environmentIntensity=1,this.environmentRotation=new Fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vi=new le,Yi=new le,id=new le,$i=new le,Bs=new le,zs=new le,Fm=new le,rd=new le,sd=new le,ad=new le,od=new Ht,ld=new Ht,ud=new Ht;class Nr{constructor(e=new le,t=new le,r=new le){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),vi.subVectors(e,t),o.cross(vi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){vi.subVectors(o,t),Yi.subVectors(r,t),id.subVectors(e,t);const c=vi.dot(vi),h=vi.dot(Yi),f=vi.dot(id),p=Yi.dot(Yi),g=Yi.dot(id),_=c*p-h*h;if(_===0)return l.set(0,0,0),null;const x=1/_,M=(p*f-h*g)*x,E=(c*g-h*f)*x;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,r,o,l,c,h,f){return this.getBarycoord(e,t,r,o,$i)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,$i.x),f.addScaledVector(c,$i.y),f.addScaledVector(h,$i.z),f)}static getInterpolatedAttribute(e,t,r,o,l,c){return od.setScalar(0),ld.setScalar(0),ud.setScalar(0),od.fromBufferAttribute(e,t),ld.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(od,l.x),c.addScaledVector(ld,l.y),c.addScaledVector(ud,l.z),c}static isFrontFacing(e,t,r,o){return vi.subVectors(r,t),Yi.subVectors(e,t),vi.cross(Yi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Nr.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Nr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,h;Bs.subVectors(o,r),zs.subVectors(l,r),rd.subVectors(e,r);const f=Bs.dot(rd),p=zs.dot(rd);if(f<=0&&p<=0)return t.copy(r);sd.subVectors(e,o);const g=Bs.dot(sd),_=zs.dot(sd);if(g>=0&&_<=g)return t.copy(o);const x=f*_-g*p;if(x<=0&&f>=0&&g<=0&&f-g>0)return c=f/(f-g),t.copy(r).addScaledVector(Bs,c);ad.subVectors(e,l);const M=Bs.dot(ad),E=zs.dot(ad);if(E>=0&&M<=E)return t.copy(l);const R=M*p-f*E;if(R<=0&&p>=0&&E<=0)return h=p/(p-E),t.copy(r).addScaledVector(zs,h);const v=g*E-M*_;if(v<=0&&_-g>=0&&M-E>=0)return Fm.subVectors(l,o),h=(_-g)/(_-g+(M-E)),t.copy(o).addScaledVector(Fm,h);const S=1/(v+R+x);return c=R*S,h=x*S,t.copy(r).addScaledVector(Bs,c).addScaledVector(zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class so{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,h=l.count;c<h;c++)e.isMesh===!0?e.getVertexPosition(c,xi):xi.fromBufferAttribute(l,c),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ml.copy(r.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ha),gl.subVectors(this.max,Ha),Hs.subVectors(e.a,Ha),Gs.subVectors(e.b,Ha),Vs.subVectors(e.c,Ha),!cd(Sy,Hs,Gs,Vs,gl)))return!1;Tr.subVectors(Gs,Hs),Ar.subVectors(Vs,Gs),Zr.subVectors(Hs,Vs);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Zr.z,Zr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Zr.z,0,-Zr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Zr.y,Zr.x,0];return cd(t,Hs,Gs,Vs,gl)?(vl.crossVectors(Tr,Ar),t=[vl.x,vl.y,vl.z],cd(t,Hs,Gs,Vs,gl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new le,new le,new le,new le,new le,new le,new le,new le],xi=new le,ml=new so,Hs=new le,Gs=new le,Vs=new le,Tr=new le,Ar=new le,Zr=new le,Ha=new le,gl=new le,vl=new le,Qr=new le,Sy=[1,0,0,0,1,0,0,0,1];function cd(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){Qr.fromArray(s,l);const h=o.x*Math.abs(Qr.x)+o.y*Math.abs(Qr.y)+o.z*Math.abs(Qr.z),f=e.dot(Qr),p=t.dot(Qr),g=r.dot(Qr);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>h)return!1}return!0}const sn=new le,xl=new gt;let My=0;class Dr extends us{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:My++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=J_,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ay(e,this.array)}}class d0 extends Dr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class f0 extends Dr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Un extends Dr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Ey=new so,Ga=new le,dd=new le;class ru{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Ey.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);const t=Ga.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ga,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(dd)),this.expandByPoint(Ga.copy(e.center).sub(dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wy=0;const si=new Wt,fd=new Qn,Ws=new le,Kn=new so,Va=new so,Ni=new le,_l=new le,yl=new le;class Mi extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?f0:d0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ct().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Un(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new so);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(_l.addVectors(this.boundingBox.min,Kn.min),yl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(_l),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ru);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const h=t[l];Va.setFromBufferAttribute(h),this.morphTargetsRelative?(_l.addVectors(Kn.min,Va.min),yl.addVectors(Kn.max,Va.max),Kn.expandByPoint(_l),Kn.expandByPoint(yl)):(Kn.expandByPoint(Va.min),Kn.expandByPoint(Va.max))}Kn.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)Ni.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Ni));if(t)for(let l=0,c=t.length;l<c;l++){const h=t[l],f=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)Ni.fromBufferAttribute(h,p),f&&(Ws.fromBufferAttribute(e,p),Ni.add(Ws)),o=Math.max(o,r.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new Dr(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const h=[],f=[],p=new Uint8Array(r.count);for(let Y=0;Y<r.count;Y++)h[Y]=new le,f[Y]=new le;const g=new le,_=new le,x=new le,M=new gt,E=new gt,R=new gt,v=new le,S=new le;function P(Y,k,$){p[Y]=p[k]=p[$]=1,g.fromBufferAttribute(r,Y),_.fromBufferAttribute(r,k),x.fromBufferAttribute(r,$),M.fromBufferAttribute(l,Y),E.fromBufferAttribute(l,k),R.fromBufferAttribute(l,$),_.sub(g),x.sub(g),E.sub(M),R.sub(M);const ie=1/(E.x*R.y-R.x*E.y);isFinite(ie)&&(v.copy(_).multiplyScalar(R.y).addScaledVector(x,-E.y).multiplyScalar(ie),S.copy(x).multiplyScalar(E.x).addScaledVector(_,-R.x).multiplyScalar(ie),h[Y].add(v),h[k].add(v),h[$].add(v),f[Y].add(S),f[k].add(S),f[$].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let Y=0,k=N.length;Y<k;++Y){const $=N[Y],ie=$.start,V=$.count;for(let re=ie,K=Math.min(e.count,ie+V);re<K;re+=3)P(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const L=new le,F=new le,D=new le,y=new le;function C(Y){D.fromBufferAttribute(o,Y),y.copy(D);const k=h[Y];L.copy(k),L.sub(D.multiplyScalar(D.dot(k))).normalize(),L.lengthSq()===0&&(Math.abs(y.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(y,L).normalize()),F.crossVectors(y,k);const ie=F.dot(f[Y])<0?-1:1;c.setXYZW(Y,L.x,L.y,L.z,ie)}for(let Y=0,k=r.count;Y<k;++Y)p[Y]&&C(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Dr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const o=new le,l=new le,c=new le,h=new le,f=new le,p=new le,g=new le,_=new le;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),R=e.getX(x+1),v=e.getX(x+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,v),g.subVectors(c,l),_.subVectors(o,l),g.cross(_),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,v),h.add(g),f.add(g),p.add(g),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(R,f.x,f.y,f.z),r.setXYZ(v,p.x,p.y,p.z)}else for(let x=0,M=t.count;x<M;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),c.fromBufferAttribute(t,x+2),g.subVectors(c,l),_.subVectors(o,l),g.cross(_),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(h,f){const p=h.array,g=h.itemSize,_=h.normalized,x=new p.constructor(f.length*g);let M=0,E=0;for(let R=0,v=f.length;R<v;R++){h.isInterleavedBufferAttribute?M=f[R]*h.data.stride+h.offset:M=f[R]*g;for(let S=0;S<g;S++)x[E++]=p[M++]}return new Dr(x,g,_)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mi,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],p=e(f,r);t.setAttribute(h,p)}const l=this.morphAttributes;for(const h in l){const f=[],p=l[h];for(let g=0,_=p.length;g<_;g++){const x=p[g],M=e(x,r);f.push(M)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let h=0,f=c.length;h<f;h++){const p=c[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],g=[];for(let _=0,x=p.length;_<x;_++){const M=p[_];g.push(M.toJSON(e.data))}g.length>0&&(o[f]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],_=l[p];for(let x=0,M=_.length;x<M;x++)g.push(_[x].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,g=c.length;p<g;p++){const _=c[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new le,Ty=new le,Ay=new ct;class br{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=hd.subVectors(r,t).cross(Ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(hd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Ay.getNormalMatrix(e),o=this.coplanarPoint(hd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ry=0;class ta extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=$a,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zg,this.blendDst=Hg,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const h in l){const f=l[h];delete f.metadata,c.push(f)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new br().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new gt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new le,pd=new le,Sl=new le,Ml=new le;class h0{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){pd.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(pd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Sl),h=Ml.dot(this.direction),f=-Ml.dot(Sl),p=Ml.lengthSq(),g=Math.abs(1-c*c);let _,x,M,E;if(g>0)if(_=c*f-h,x=c*h-f,E=l*g,_>=0)if(x>=-E)if(x<=E){const R=1/g;_*=R,x*=R,M=_*(_+c*x+2*h)+x*(c*_+x+2*f)+p}else x=l,_=Math.max(0,-(c*x+h)),M=-_*_+x*(x+2*f)+p;else x=-l,_=Math.max(0,-(c*x+h)),M=-_*_+x*(x+2*f)+p;else x<=-E?(_=Math.max(0,-(-c*l+h)),x=_>0?-l:Math.min(Math.max(-l,-f),l),M=-_*_+x*(x+2*f)+p):x<=E?(_=0,x=Math.min(Math.max(-l,-f),l),M=x*(x+2*f)+p):(_=Math.max(0,-(c*l+h)),x=_>0?l:Math.min(Math.max(-l,-f),l),M=-_*_+x*(x+2*f)+p);else x=c>0?-l:l,_=Math.max(0,-(c*x+h)),M=-_*_+x*(x+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(pd).addScaledVector(Sl,x),M}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const r=Zi.dot(this.direction),o=Zi.dot(Zi)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),h=r-c,f=r+c;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,h,f;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),g>=0?(l=(e.min.y-x.y)*g,c=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,c=(e.min.y-x.y)*g),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),_>=0?(h=(e.min.z-x.z)*_,f=(e.max.z-x.z)*_):(h=(e.max.z-x.z)*_,f=(e.min.z-x.z)*_),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,r,o,l){const c=this.origin,h=this.direction,f=h.x,p=h.y,g=h.z,_=e.x-c.x,x=e.y-c.y,M=e.z-c.z,E=t.x-c.x,R=t.y-c.y,v=t.z-c.z,S=r.x-c.x,P=r.y-c.y,N=r.z-c.z,L=Math.abs(f),F=Math.abs(p),D=Math.abs(g);let y,C,Y,k,$,ie,V,re,K,ce,z,W;if(L>=F&&L>=D?(Y=f,ie=_,K=E,W=S,f>=0?(y=p,C=g,k=x,$=M,V=R,re=v,ce=P,z=N):(y=g,C=p,k=M,$=x,V=v,re=R,ce=N,z=P)):F>=D?(Y=p,ie=x,K=R,W=P,p>=0?(y=g,C=f,k=M,$=_,V=v,re=E,ce=N,z=S):(y=f,C=g,k=_,$=M,V=E,re=v,ce=S,z=N)):(Y=g,ie=M,K=v,W=N,g>=0?(y=f,C=p,k=_,$=x,V=E,re=R,ce=S,z=P):(y=p,C=f,k=x,$=_,V=R,re=E,ce=P,z=S)),Y===0)return null;const q=y/Y,Z=C/Y,O=1/Y,J=k-q*ie,ke=$-Z*ie,se=V-q*K,ge=re-Z*K,Ee=ce-q*W,Fe=z-Z*W,xe=Ee*ge-Fe*se,Ge=J*Fe-ke*Ee,St=se*ke-ge*J;if(o){if(xe<0||Ge<0||St<0)return null}else if((xe<0||Ge<0||St<0)&&(xe>0||Ge>0||St>0))return null;const et=xe+Ge+St;if(et===0)return null;const wt=O*(xe*ie+Ge*K+St*W);return(et>0?wt<0:wt>0)?null:this.at(wt/et,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class by extends ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.combine=Gg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Um=new Wt,Jr=new h0,El=new ru,Om=new le,wl=new le,Tl=new le,Al=new le,km=new le,Bm=new le,zm=new le,Rl=new gt,bl=new gt,Cl=new gt,md=new Ht,Pl=new Ht,Hm=new le,Nl=new le;class sr extends Qn{constructor(e=new Mi,t=new by){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],c=o.morphAttributes[e],h=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const f=this.morphTargetInfluences;if(c&&f){Pl.setScalar(0);for(let p=0,g=c.length;p<g;p++){const _=f[p];_!==0&&(md.fromBufferAttribute(c[p],t),h?Pl.addScaledVector(md,_):Pl.addScaledVector(md.sub(r),_))}r.add(Pl)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),El.copy(r.boundingSphere),El.applyMatrix4(l),Jr.copy(e.ray).recast(e.near),!(El.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(El,Om)===null||Jr.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Um.copy(l).invert(),Jr.copy(e.ray).applyMatrix4(Um),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,h=l.index,f=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,_=l.attributes.normal,x=l.groups,M=l.drawRange;if(h!==null)if(Array.isArray(c))for(let E=0,R=x.length;E<R;E++){const v=x[E],S=c[v.materialIndex],P=Math.max(v.start,M.start),N=Math.min(h.count,Math.min(v.start+v.count,M.start+M.count));for(let L=P,F=N;L<F;L+=3){const D=h.getX(L),y=h.getX(L+1),C=h.getX(L+2);o=Ll(this,S,e,r,p,g,_,D,y,C),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let v=E,S=R;v<S;v+=3){const P=h.getX(v),N=h.getX(v+1),L=h.getX(v+2);o=Ll(this,c,e,r,p,g,_,P,N,L),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(c))for(let E=0,R=x.length;E<R;E++){const v=x[E],S=c[v.materialIndex],P=Math.max(v.start,M.start),N=Math.min(f.count,Math.min(v.start+v.count,M.start+M.count));for(let L=P,F=N;L<F;L+=3){const D=L,y=L+1,C=L+2;o=Ll(this,S,e,r,p,g,_,D,y,C),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),R=Math.min(f.count,M.start+M.count);for(let v=E,S=R;v<S;v+=3){const P=v,N=v+1,L=v+2;o=Ll(this,c,e,r,p,g,_,P,N,L),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}}}function Cy(s,e,t,r,o,l,c,h){let f;if(e.side===Wn?f=r.intersectTriangle(c,l,o,!0,h):f=r.intersectTriangle(o,l,c,e.side===is,h),f===null)return null;Nl.copy(h),Nl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Nl);return p<t.near||p>t.far?null:{distance:p,point:Nl.clone(),object:s}}function Ll(s,e,t,r,o,l,c,h,f,p){s.getVertexAttribute("position",h,wl),s.getVertexAttribute("position",f,Tl),s.getVertexAttribute("position",p,Al);const g=Cy(s,e,t,r,wl,Tl,Al,Hm);if(g){const _=new le;Nr.getBarycoord(Hm,wl,Tl,Al,_),o&&(s.getVertexAttribute("uv",h,Rl),s.getVertexAttribute("uv",f,bl),s.getVertexAttribute("uv",p,Cl),g.uv=new gt().addScaledVector(Rl,_.x).addScaledVector(bl,_.y).addScaledVector(Cl,_.z)),l&&(s.getVertexAttribute("uv1",h,Rl),s.getVertexAttribute("uv1",f,bl),s.getVertexAttribute("uv1",p,Cl),g.uv1=new gt().addScaledVector(Rl,_.x).addScaledVector(bl,_.y).addScaledVector(Cl,_.z)),c&&(s.getVertexAttribute("normal",h,km),s.getVertexAttribute("normal",f,Bm),s.getVertexAttribute("normal",p,zm),g.normal=new le().addScaledVector(km,_.x).addScaledVector(Bm,_.y).addScaledVector(zm,_.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:f,c:p,normal:new le,materialIndex:0};Nr.getNormal(wl,Tl,Al,x.normal),g.face=x,g.barycoord=_}return g}class Py extends Fn{constructor(e=null,t=1,r=1,o,l,c,h,f,p=Qt,g=Qt,_,x){super(null,c,h,f,p,g,o,l,_,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new ru,Ny=new gt(.5,.5),Dl=new le;class to{constructor(e=new br,t=new br,r=new br,o=new br,l=new br,c=new br){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=yi,r=!1){const o=this.planes,l=e.elements,c=l[0],h=l[1],f=l[2],p=l[3],g=l[4],_=l[5],x=l[6],M=l[7],E=l[8],R=l[9],v=l[10],S=l[11],P=l[12],N=l[13],L=l[14],F=l[15];if(o[0].setComponents(p-c,M-g,S-E,F-P).normalize(),o[1].setComponents(p+c,M+g,S+E,F+P).normalize(),o[2].setComponents(p+h,M+_,S+R,F+N).normalize(),o[3].setComponents(p-h,M-_,S-R,F-N).normalize(),r)o[4].setComponents(f,x,v,L).normalize(),o[5].setComponents(p-f,M-x,S-v,F-L).normalize();else if(o[4].setComponents(p-f,M-x,S-v,F-L).normalize(),t===yi)o[5].setComponents(p+f,M+x,S+v,F+L).normalize();else if(t===eo)o[5].setComponents(f,x,v,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=Ny.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Dl.x=o.normal.x>0?e.max.x:e.min.x,Dl.y=o.normal.y>0?e.max.y:e.min.y,Dl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gm=new Wt;class Af{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Gm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new to),r[o].setFromProjectionMatrix(Gm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new to),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Af().copy(this)}}class p0 extends ta{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vm=new Wt,ff=new h0,Il=new ru,Fl=new le;class Ly extends Qn{constructor(e=new Mi,t=new p0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Il.copy(r.boundingSphere),Il.applyMatrix4(o),Il.radius+=l,e.ray.intersectsSphere(Il)===!1)return;Vm.copy(o).invert(),ff.copy(e.ray).applyMatrix4(Vm);const h=l/o.getMaxScaleOnAxis(),f=h*h,p=r.index,_=r.attributes.position;if(p!==null){const x=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=x,R=M;E<R;E++){const v=p.getX(E);Fl.fromBufferAttribute(_,v),Wm(Fl,v,f,o,e,t,this)}}else{const x=Math.max(0,c.start),M=Math.min(_.count,c.start+c.count);for(let E=x,R=M;E<R;E++)Fl.fromBufferAttribute(_,E),Wm(Fl,E,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function Wm(s,e,t,r,o,l,c){const h=ff.distanceSqToPoint(s);if(h<t){const f=new le;ff.closestPointToPoint(s,f),f.applyMatrix4(r);const p=o.ray.origin.distanceTo(f);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(h),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class m0 extends Fn{constructor(e=[],t=Ir,r,o,l,c,h,f,p,g){super(e,t,r,o,l,c,h,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qs extends Fn{constructor(e,t,r=Oi,o,l,c,h=Qt,f=Qt,p,g=rr,_=1){if(g!==rr&&g!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:_};super(x,o,l,c,h,f,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class g0 extends Qs{constructor(e,t=Oi,r=Ir,o,l,c=Qt,h=Qt,f,p=rr){const g={width:e,height:e,depth:1},_=[g,g,g,g,g,g];super(e,e,t,r,o,l,c,h,f,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class v0 extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ao extends Mi{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const h=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const f=[],p=[],g=[],_=[];let x=0,M=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,o,c,2),E("x","z","y",1,-1,e,r,-t,o,c,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Un(p,3)),this.setAttribute("normal",new Un(g,3)),this.setAttribute("uv",new Un(_,2));function E(R,v,S,P,N,L,F,D,y,C,Y){const k=L/y,$=F/C,ie=L/2,V=F/2,re=D/2,K=y+1,ce=C+1;let z=0,W=0;const q=new le;for(let Z=0;Z<ce;Z++){const O=Z*$-V;for(let J=0;J<K;J++){const ke=J*k-ie;q[R]=ke*P,q[v]=O*N,q[S]=re,p.push(q.x,q.y,q.z),q[R]=0,q[v]=0,q[S]=D>0?1:-1,g.push(q.x,q.y,q.z),_.push(J/y),_.push(1-Z/C),z+=1}}for(let Z=0;Z<C;Z++)for(let O=0;O<y;O++){const J=x+O+K*Z,ke=x+O+K*(Z+1),se=x+(O+1)+K*(Z+1),ge=x+(O+1)+K*Z;f.push(J,ke,ge),f.push(ke,se,ge),W+=6}h.addGroup(M,W,Y),M+=W,x+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class su extends Mi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,h=Math.floor(r),f=Math.floor(o),p=h+1,g=f+1,_=e/h,x=t/f,M=[],E=[],R=[],v=[];for(let S=0;S<g;S++){const P=S*x-c;for(let N=0;N<p;N++){const L=N*_-l;E.push(L,-P,0),R.push(0,0,1),v.push(N/h),v.push(1-S/f)}}for(let S=0;S<f;S++)for(let P=0;P<h;P++){const N=P+p*S,L=P+p*(S+1),F=P+1+p*(S+1),D=P+1+p*S;M.push(N,L,D),M.push(L,F,D)}this.setIndex(M),this.setAttribute("position",new Un(E,3)),this.setAttribute("normal",new Un(R,3)),this.setAttribute("uv",new Un(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new su(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rf extends Mi{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(c+h,Math.PI);let p=0;const g=[],_=new le,x=new le,M=[],E=[],R=[],v=[];for(let S=0;S<=r;S++){const P=[],N=S/r,L=c+N*h,F=e*Math.cos(L),D=Math.sqrt(e*e-F*F);let y=0;S===0&&c===0?y=.5/t:S===r&&f===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){const Y=C/t,k=o+Y*l;_.x=-D*Math.cos(k),_.y=F,_.z=D*Math.sin(k),E.push(_.x,_.y,_.z),x.copy(_).normalize(),R.push(x.x,x.y,x.z),v.push(Y+y,1-N),P.push(p++)}g.push(P)}for(let S=0;S<r;S++)for(let P=0;P<t;P++){const N=g[S][P+1],L=g[S][P],F=g[S+1][P],D=g[S+1][P+1];(S!==0||c>0)&&M.push(N,L,D),(S!==r-1||f<Math.PI)&&M.push(L,F,D)}this.setIndex(M),this.setAttribute("position",new Un(E,3)),this.setAttribute("normal",new Un(R,3)),this.setAttribute("uv",new Un(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bf extends Mi{constructor(e=1,t=.4,r=64,o=8,l=2,c=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:r,radialSegments:o,p:l,q:c},r=Math.floor(r),o=Math.floor(o);const h=[],f=[],p=[],g=[],_=new le,x=new le,M=new le,E=new le,R=new le,v=new le,S=new le;for(let N=0;N<=r;++N){const L=N/r*l*Math.PI*2;P(L,l,c,e,M),P(L+.01,l,c,e,E),v.subVectors(E,M),S.addVectors(E,M),R.crossVectors(v,S),S.crossVectors(R,v),R.normalize(),S.normalize();for(let F=0;F<=o;++F){const D=F/o*Math.PI*2,y=-t*Math.cos(D),C=t*Math.sin(D);_.x=M.x+(y*S.x+C*R.x),_.y=M.y+(y*S.y+C*R.y),_.z=M.z+(y*S.z+C*R.z),f.push(_.x,_.y,_.z),x.subVectors(_,M).normalize(),p.push(x.x,x.y,x.z),g.push(N/r),g.push(F/o)}}for(let N=1;N<=r;N++)for(let L=1;L<=o;L++){const F=(o+1)*(N-1)+(L-1),D=(o+1)*N+(L-1),y=(o+1)*N+L,C=(o+1)*(N-1)+L;h.push(F,D,C),h.push(D,y,C)}this.setIndex(h),this.setAttribute("position",new Un(f,3)),this.setAttribute("normal",new Un(p,3)),this.setAttribute("uv",new Un(g,2));function P(N,L,F,D,y){const C=Math.cos(N),Y=Math.sin(N),k=F/L*N,$=Math.cos(k);y.x=D*(2+$)*.5*C,y.y=D*(2+$)*Y*.5,y.z=D*Math.sin(k)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Js(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Xm(o))o.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Xm(o[0])){const l=[];for(let c=0,h=o.length;c<h;c++)l[c]=o[c].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function In(s){const e={};for(let t=0;t<s.length;t++){const r=Js(s[t]);for(const o in r)e[o]=r[o]}return e}function Xm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Dy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function x0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Iy={clone:Js,merge:In};var Fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class as extends ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fy,this.fragmentShader=Uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Dy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new xt().setHex(o.value);break;case"v2":this.uniforms[r].value=new gt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new le().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Ht().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ct().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Oy extends as{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ky extends ta{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jm extends ky{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class By extends ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zy extends ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cf extends Qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const gd=new Wt,qm=new le,Ym=new le;class _0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(qm),Ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,c=o?o.z/l.x:1,h=o?o.w/l.y:1,f=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===eo||e.reversedDepth?t.set(.5*c,0,0,.5*c+f,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+f,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),t.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ul=new le,Ol=new ea,Li=new le;class y0 extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Ol,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Ul,Ol,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,Li.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Rr=new le,$m=new gt,Km=new gt;class oi extends y0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cf*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,$m,Km),t.subVectors(Km,$m)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jc*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/f,t-=c.offsetY*r/p,o*=c.width/f,r*=c.height/p}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hy extends _0{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}}class Zm extends Cf{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Hy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class S0 extends y0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,h-=g*this.view.offsetY,f=h-g*this.view.height}this.projectionMatrix.makeOrthographic(l,c,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gy extends _0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vy extends Cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new Gy}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wy extends Cf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Xs=-90,js=1;class Pf extends Qn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new oi(Xs,js,e,t);o.layers=this.layers,this.add(o);const l=new oi(Xs,js,e,t);l.layers=this.layers,this.add(l);const c=new oi(Xs,js,e,t);c.layers=this.layers,this.add(c);const h=new oi(Xs,js,e,t);h.layers=this.layers,this.add(h);const f=new oi(Xs,js,e,t);f.layers=this.layers,this.add(f);const p=new oi(Xs,js,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,h,f]=t;for(const p of t)this.remove(p);if(e===yi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===eo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,h,f,p,g]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,3,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=R,e.setRenderTarget(r,5,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(_,x,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Xy extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}let jy=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,lt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qm(s,e,t,r){const o=qy(r);switch(t){case t0:return s*e;case i0:return s*e/o.components*o.byteLength;case Sf:return s*e/o.components*o.byteLength;case ss:return s*e*2/o.components*o.byteLength;case Mf:return s*e*2/o.components*o.byteLength;case n0:return s*e*3/o.components*o.byteLength;case Fi:return s*e*4/o.components*o.byteLength;case Ef:return s*e*4/o.components*o.byteLength;case Vl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xl:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:case Fd:return Math.max(s,16)*Math.max(e,8)/4;case Ld:case Id:return Math.max(s,8)*Math.max(e,8)/2;case Ud:case Od:case Bd:case zd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kd:case Yl:case Hd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ef:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case tf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nf:case rf:case sf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case af:case of:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case lf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qy(s){switch(s){case Zn:case Zg:return{byteLength:1,components:1};case Ja:case Qg:case ki:return{byteLength:2,components:1};case _f:case yf:return{byteLength:2,components:4};case Oi:case xf:case _i:return{byteLength:4,components:1};case Jg:case e0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vf}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function M0(){let s=null,e=!1,t=null,r=null;function o(l,c){r=s.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Yy(s){const e=new WeakMap;function t(f,p){const g=f.array,_=f.usage,x=g.byteLength,M=s.createBuffer();s.bindBuffer(p,M),s.bufferData(p,g,_),f.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=s.HALF_FLOAT;else if(g instanceof Uint16Array)E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:x}}function r(f,p,g){const _=p.array,x=p.updateRanges;if(s.bindBuffer(g,f),x.length===0)s.bufferSubData(g,0,_);else{x.sort(o);let M=0;for(let E=1;E<x.length;E++){const R=x[M],v=x[E];v.start<=R.start+R.count+1?R.count=Math.max(R.count,v.start+v.count-R.start):(++M,x[M]=v)}x.length=M+1;for(let E=0,R=x.length;E<R;E++){const v=x[E];s.bufferSubData(g,v.start*_.BYTES_PER_ELEMENT,_,v.start,v.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f,p){return f.start-p.start}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function h(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=e.get(f);(!_||_.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=e.get(f);if(g===void 0)e.set(f,t(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,f,p),g.version=f.version}}return{get:l,remove:c,update:h}}var $y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ky=`#ifdef USE_ALPHAHASH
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
#endif`,Zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tS=`#ifdef USE_AOMAP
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
#endif`,nS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iS=`#ifdef USE_BATCHING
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
#endif`,rS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lS=`#ifdef USE_IRIDESCENCE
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
#endif`,uS=`#ifdef USE_BUMPMAP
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
#endif`,cS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xS=`#define PI 3.141592653589793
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
} // validated`,_S=`vec3 transformedNormal = objectNormal;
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
#endif`,yS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,SS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ES=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wS="gl_FragColor = linearToOutputTexel( gl_FragColor );",TS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AS=`#ifdef USE_ENVMAP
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
#endif`,RS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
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
#endif`,NS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FS=`#ifdef USE_GRADIENTMAP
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
}`,US=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zS=`#ifdef USE_ANISOTROPY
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
#endif`,HS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XS=`PhysicalMaterial material;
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
#endif`,jS=`uniform sampler2D dfgLUT;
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
}`,qS=`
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
#endif`,YS=`#if defined( RE_IndirectDiffuse )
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
#endif`,$S=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rM=`#if defined( USE_POINTS_UV )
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
#endif`,sM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lM=`#if defined( USE_MORPHCOLORS )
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
#endif`,uM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`#ifdef USE_MORPHTARGETS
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
#endif`,dM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vM=`#ifdef USE_NORMALMAP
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
#endif`,xM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DM=`float getShadowMask() {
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
}`,IM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FM=`#ifdef USE_SKINNING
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
#endif`,UM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OM=`#ifdef USE_SKINNING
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
#endif`,kM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GM=`#ifdef USE_TRANSMISSION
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
#endif`,VM=`#ifdef USE_TRANSMISSION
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
#endif`,WM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$M=`uniform sampler2D t2D;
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZM=`uniform float backgroundBlurriness;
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
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JM=`uniform samplerCube tCube;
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
}`,uE=`uniform vec3 diffuse;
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
}`,cE=`#define LAMBERT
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
}`,dE=`#define LAMBERT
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
}`,fE=`#define MATCAP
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
}`,xE=`#define STANDARD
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
}`,_E=`#define STANDARD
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
}`,EE=`uniform vec3 diffuse;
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
}`,wE=`#include <common>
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
}`,RE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:$y,alphahash_pars_fragment:Ky,alphamap_fragment:Zy,alphamap_pars_fragment:Qy,alphatest_fragment:Jy,alphatest_pars_fragment:eS,aomap_fragment:tS,aomap_pars_fragment:nS,batching_pars_vertex:iS,batching_vertex:rS,begin_vertex:sS,beginnormal_vertex:aS,bsdfs:oS,iridescence_fragment:lS,bumpmap_pars_fragment:uS,clipping_planes_fragment:cS,clipping_planes_pars_fragment:dS,clipping_planes_pars_vertex:fS,clipping_planes_vertex:hS,color_fragment:pS,color_pars_fragment:mS,color_pars_vertex:gS,color_vertex:vS,common:xS,defaultnormal_vertex:_S,displacementmap_pars_vertex:yS,displacementmap_vertex:SS,emissivemap_fragment:MS,emissivemap_pars_fragment:ES,colorspace_fragment:wS,colorspace_pars_fragment:TS,envmap_fragment:AS,envmap_common_pars_fragment:RS,envmap_pars_fragment:bS,envmap_pars_vertex:CS,envmap_physical_pars_fragment:zS,envmap_vertex:PS,fog_vertex:NS,fog_pars_vertex:LS,fog_fragment:DS,fog_pars_fragment:IS,gradientmap_pars_fragment:FS,lightmap_pars_fragment:US,lights_lambert_fragment:OS,lights_lambert_pars_fragment:kS,lights_pars_begin:BS,lights_toon_fragment:HS,lights_toon_pars_fragment:GS,lights_phong_fragment:VS,lights_phong_pars_fragment:WS,lights_physical_fragment:XS,lights_physical_pars_fragment:jS,lights_fragment_begin:qS,lights_fragment_maps:YS,lights_fragment_end:$S,lightprobes_pars_fragment:KS,logdepthbuf_fragment:ZS,logdepthbuf_pars_fragment:QS,logdepthbuf_pars_vertex:JS,logdepthbuf_vertex:eM,map_fragment:tM,map_pars_fragment:nM,map_particle_fragment:iM,map_particle_pars_fragment:rM,metalnessmap_fragment:sM,metalnessmap_pars_fragment:aM,morphinstance_vertex:oM,morphcolor_vertex:lM,morphnormal_vertex:uM,morphtarget_pars_vertex:cM,morphtarget_vertex:dM,normal_fragment_begin:fM,normal_fragment_maps:hM,normal_pars_fragment:pM,normal_pars_vertex:mM,normal_vertex:gM,normalmap_pars_fragment:vM,clearcoat_normal_fragment_begin:xM,clearcoat_normal_fragment_maps:_M,clearcoat_pars_fragment:yM,iridescence_pars_fragment:SM,opaque_fragment:MM,packing:EM,premultiplied_alpha_fragment:wM,project_vertex:TM,dithering_fragment:AM,dithering_pars_fragment:RM,roughnessmap_fragment:bM,roughnessmap_pars_fragment:CM,shadowmap_pars_fragment:PM,shadowmap_pars_vertex:NM,shadowmap_vertex:LM,shadowmask_pars_fragment:DM,skinbase_vertex:IM,skinning_pars_vertex:FM,skinning_vertex:UM,skinnormal_vertex:OM,specularmap_fragment:kM,specularmap_pars_fragment:BM,tonemapping_fragment:zM,tonemapping_pars_fragment:HM,transmission_fragment:GM,transmission_pars_fragment:VM,uv_pars_fragment:WM,uv_pars_vertex:XM,uv_vertex:jM,worldpos_vertex:qM,background_vert:YM,background_frag:$M,backgroundCube_vert:KM,backgroundCube_frag:ZM,cube_vert:QM,cube_frag:JM,depth_vert:eE,depth_frag:tE,distance_vert:nE,distance_frag:iE,equirect_vert:rE,equirect_frag:sE,linedashed_vert:aE,linedashed_frag:oE,meshbasic_vert:lE,meshbasic_frag:uE,meshlambert_vert:cE,meshlambert_frag:dE,meshmatcap_vert:fE,meshmatcap_frag:hE,meshnormal_vert:pE,meshnormal_frag:mE,meshphong_vert:gE,meshphong_frag:vE,meshphysical_vert:xE,meshphysical_frag:_E,meshtoon_vert:yE,meshtoon_frag:SE,points_vert:ME,points_frag:EE,shadow_vert:wE,shadow_frag:TE,sprite_vert:AE,sprite_frag:RE};class Nf extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new m0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ao(5,5,5),l=new as({name:"CubemapFromEquirect",uniforms:Js(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:Ys});l.uniforms.tEquirect.value=t;const c=new sr(o,l),h=t.minFilter;return t.minFilter===Ks&&(t.minFilter=Vn),new Pf(1,10,this).update(e,c),t.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class E0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pf(1,10,null),this._boxMesh=new sr(new ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Ir||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jm(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Jl(s,e,t){return new Nf(s,{minFilter:Ks,generateMipmaps:e,type:ki,colorSpace:Kl,depthBuffer:t})}function na(s,e,t){return new as({name:s,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Wn,blending:Ys,depthTest:!1,depthWrite:!1})}function Jm(s){return na(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eg(s){return na(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const bE=256,tg=256,CE=512;class PE{constructor(e){this._cubeMapGenerator=new E0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(df(6/l),16),bE),h=Math.min(2*c,tg),f=2/h,p=2/c,g=Math.max(Math.sqrt(Math.max(l*l-p*p/3-f*f/6,0)),.25*p);r!==null&&r.width!==c&&(r.dispose(),r=null),r===null&&(r=Jl(c,!1,!1),r.texture.minFilter=Vn);const _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=NE());const x=this._blurMaterial.uniforms;return x.envMap.value=_.texture,x.falloff.value=-.5/(g*g),x.level.value=Math.log2(_.width/h),x.sourceSize.value=h,x.radius.value=c>16?Math.ceil(4*g/f):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Ir||e.mapping===rs?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(df(o),tg),CE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function NE(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Be={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ii={basic:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:In([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:In([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new xt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:In([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:In([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:In([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:In([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:In([Be.common,Be.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:In([Be.lights,Be.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:In([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const kl={r:0,b:0,g:0},LE=new Wt,w0=new ct;w0.set(-1,0,0,0,1,0,0,0,1);function DE(s,e,t,r,o,l){const c=new xt(0);let h=o===!0?0:1,f,p,g=null,_=0,x=null,M=new WeakMap,E=null;function R(F){let D=F.isScene===!0?F.background:null;if(D&&D.isTexture){const y=D.mapping;(y===Ir||y===rs||y===Hl||y===Gl)&&F.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=v(F):D=e.get(D)}return D}function v(F){const D=F.background;let y=M.get(F);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},M.set(F,y));const C=F.backgroundBlurriness;if(y.texture!==D||y.version!==D.pmremVersion||y.blurriness!==C){const Y=D.image;if(!(Y&&(D.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;E===null&&(E=new PE(s)),y.renderTarget=E.fromTexture(D,C,y.renderTarget),y.texture!==D&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),D.addEventListener("dispose",y.onTextureDispose),y.texture=D),y.version=D.pmremVersion,y.blurriness=C}return y.renderTarget.texture}function S(F){let D=!1;const y=R(F);y===null?N(c,h):y&&y.isColor&&(N(y,1),D=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,l):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function P(F,D){const y=R(D);y&&y.isCubeTexture?(p===void 0&&(p=new sr(new ao(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:Js(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,Y,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=y,p.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(LE.makeRotationFromEuler(D.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(w0),p.material.toneMapped=yt.getTransfer(y.colorSpace)!==Pt,(g!==y||_!==y.version||x!==s.toneMapping)&&(p.material.needsUpdate=!0,g=y,_=y.version,x=s.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):y&&y.isTexture&&(f===void 0&&(f=new sr(new su(2,2),new as({name:"BackgroundMaterial",uniforms:Js(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=y,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.toneMapped=yt.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),f.material.uniforms.uvTransform.value.copy(y.matrix),(g!==y||_!==y.version||x!==s.toneMapping)&&(f.material.needsUpdate=!0,g=y,_=y.version,x=s.toneMapping),f.layers.enableAll(),F.unshift(f,f.geometry,f.material,0,0,null))}function N(F,D){F.getRGB(kl,x0(s)),t.buffers.color.setClear(kl.r,kl.g,kl.b,D,l)}function L(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),M=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return c},setClearColor:function(F,D=1){c.set(F),h=D,N(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(F){h=F,N(c,h)},render:S,addToRenderList:P,dispose:L}}function IE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,c=!1;function h($,ie,V,re,K){let ce=!1;const z=_($,re,V,ie);l!==z&&(l=z,p(l.object)),ce=M($,re,V,K),ce&&E($,re,V,K),K!==null&&e.update(K,s.ELEMENT_ARRAY_BUFFER),(ce||c)&&(c=!1,L($,ie,V,re),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function f(){return s.createVertexArray()}function p($){return s.bindVertexArray($)}function g($){return s.deleteVertexArray($)}function _($,ie,V,re){const K=re.wireframe===!0;let ce=r[ie.id];ce===void 0&&(ce={},r[ie.id]=ce);const z=$.isInstancedMesh===!0?$.id:0;let W=ce[z];W===void 0&&(W={},ce[z]=W);let q=W[V.id];q===void 0&&(q={},W[V.id]=q);let Z=q[K];return Z===void 0&&(Z=x(f()),q[K]=Z),Z}function x($){const ie=[],V=[],re=[];for(let K=0;K<t;K++)ie[K]=0,V[K]=0,re[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:V,attributeDivisors:re,object:$,attributes:{},index:null}}function M($,ie,V,re){const K=l.attributes,ce=ie.attributes;let z=0;const W=V.getAttributes();for(const q in W)if(W[q].location>=0){const O=K[q];let J=ce[q];if(J===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(J=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(J=$.instanceColor)),O===void 0||O.attribute!==J||J&&O.data!==J.data)return!0;z++}return l.attributesNum!==z||l.index!==re}function E($,ie,V,re){const K={},ce=ie.attributes;let z=0;const W=V.getAttributes();for(const q in W)if(W[q].location>=0){let O=ce[q];O===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(O=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(O=$.instanceColor));const J={};J.attribute=O,O&&O.data&&(J.data=O.data),K[q]=J,z++}l.attributes=K,l.attributesNum=z,l.index=re}function R(){const $=l.newAttributes;for(let ie=0,V=$.length;ie<V;ie++)$[ie]=0}function v($){S($,0)}function S($,ie){const V=l.newAttributes,re=l.enabledAttributes,K=l.attributeDivisors;V[$]=1,re[$]===0&&(s.enableVertexAttribArray($),re[$]=1),K[$]!==ie&&(s.vertexAttribDivisor($,ie),K[$]=ie)}function P(){const $=l.newAttributes,ie=l.enabledAttributes;for(let V=0,re=ie.length;V<re;V++)ie[V]!==$[V]&&(s.disableVertexAttribArray(V),ie[V]=0)}function N($,ie,V,re,K,ce,z){z===!0?s.vertexAttribIPointer($,ie,V,K,ce):s.vertexAttribPointer($,ie,V,re,K,ce)}function L($,ie,V,re){R();const K=re.attributes,ce=V.getAttributes(),z=ie.defaultAttributeValues;for(const W in ce){const q=ce[W];if(q.location>=0){let Z=K[W];if(Z===void 0&&(W==="instanceMatrix"&&$.instanceMatrix&&(Z=$.instanceMatrix),W==="instanceColor"&&$.instanceColor&&(Z=$.instanceColor)),Z!==void 0){const O=Z.normalized,J=Z.itemSize,ke=e.get(Z);if(ke===void 0)continue;const se=ke.buffer,ge=ke.type,Ee=ke.bytesPerElement,Fe=ge===s.INT||ge===s.UNSIGNED_INT||Z.gpuType===xf;if(Z.isInterleavedBufferAttribute){const xe=Z.data,Ge=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,St=Z.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let et=0;et<q.locationSize;et++)S(q.location+et,xe.meshPerAttribute);$.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let et=0;et<q.locationSize;et++)v(q.location+et);s.bindBuffer(s.ARRAY_BUFFER,se);for(let et=0;et<q.locationSize;et++)N(q.location+et,J/q.locationSize,ge,O,Ge*Ee,(St+J/q.locationSize*et)*Ee,Fe)}else{if(Z.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,Z.meshPerAttribute);$.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<q.locationSize;xe++)v(q.location+xe);s.bindBuffer(s.ARRAY_BUFFER,se);for(let xe=0;xe<q.locationSize;xe++)N(q.location+xe,J/q.locationSize,ge,O,J*Ee,J/q.locationSize*xe*Ee,Fe)}}else if(z!==void 0){const O=z[W];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(q.location,O);break;case 3:s.vertexAttrib3fv(q.location,O);break;case 4:s.vertexAttrib4fv(q.location,O);break;default:s.vertexAttrib1fv(q.location,O)}}}}P()}function F(){Y();for(const $ in r){const ie=r[$];for(const V in ie){const re=ie[V];for(const K in re){const ce=re[K];for(const z in ce)g(ce[z].object),delete ce[z];delete re[K]}}delete r[$]}}function D($){if(r[$.id]===void 0)return;const ie=r[$.id];for(const V in ie){const re=ie[V];for(const K in re){const ce=re[K];for(const z in ce)g(ce[z].object),delete ce[z];delete re[K]}}delete r[$.id]}function y($){for(const ie in r){const V=r[ie];for(const re in V){const K=V[re];if(K[$.id]===void 0)continue;const ce=K[$.id];for(const z in ce)g(ce[z].object),delete ce[z];delete K[$.id]}}}function C($){for(const ie in r){const V=r[ie],re=$.isInstancedMesh===!0?$.id:0,K=V[re];if(K!==void 0){for(const ce in K){const z=K[ce];for(const W in z)g(z[W].object),delete z[W];delete K[ce]}delete V[re],Object.keys(V).length===0&&delete r[ie]}}}function Y(){k(),c=!0,l!==o&&(l=o,p(l.object))}function k(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:k,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:R,enableAttribute:v,disableUnusedAttributes:P}}function FE(s,e,t){let r;function o(f){r=f}function l(f,p){s.drawArrays(r,f,p),t.update(p,r,1)}function c(f,p,g){g!==0&&(s.drawArraysInstanced(r,f,p,g),t.update(p,r,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,g);let x=0;for(let M=0;M<g;M++)x+=p[M];t.update(x,r,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function UE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(y){return!(y!==Fi&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const C=y===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Zn&&y!==_i&&!C&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function f(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=f(p);g!==p&&(lt("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),D=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:v,maxAttributes:S,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:L,maxSamples:F,samples:D}}function OE(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new br,h=new ct,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const M=_.length!==0||x||r!==0||o;return o=x,r=_.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,x){t=g(_,x,0)},this.setState=function(_,x,M){const E=_.clippingPlanes,R=_.clipIntersection,v=_.clipShadows,S=s.get(_);if(!o||E===null||E.length===0||l&&!v)l?g(null):p();else{const P=l?0:r,N=P*4;let L=S.clippingState||null;f.value=L,L=g(E,x,N,M);for(let F=0;F!==N;++F)L[F]=t[F];S.clippingState=L,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,x,M,E){const R=_!==null?_.length:0;let v=null;if(R!==0){if(v=f.value,E!==!0||v===null){const S=M+R*4,P=x.matrixWorldInverse;h.getNormalMatrix(P),(v===null||v.length<S)&&(v=new Float32Array(S));for(let N=0,L=M;N!==R;++N,L+=4)c.copy(_[N]).applyMatrix4(P,h),c.normal.toArray(v,L),v[L+3]=c.constant}f.value=v,f.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,v}}const ng=256,kE=3,BE=20,T0=256,A0=16,zE=3,HE=new le,GE=new xt;class eu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new E0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:h=HE}=l,f=this._renderer;this._setSize(c);const p=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const _=f.autoClear,x=f.autoClearColor,M=f.autoClearDepth,E=f.autoClearStencil,R=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,R===null&&(e.background=f.getClearColor(GE));const v=new Pf(r,o,g);return v.position.copy(h),v.update(f,e),f.autoClear=_,f.autoClearColor=x,f.autoClearDepth=M,f.autoClearStencil=E,e.background=R,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ng,df(e))}_fromTexture(e,t){e.mapping===Ir||e.mapping===rs?this._setSize(e.image.length===0?ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Jl(e,!1,!1),r=Math.log2(e)-kE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VE(),this._integrationMaterial=WE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/A0);for(let c=0;c<=r;c++){const h=eu.lodToRoughness(c,r);if(c>r-zE)l.roughness.value=h,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const f=h>0?Math.log2(t)+.5*Math.log2(6/(T0*Math.pow(h,4)))+.5:0;o.roughness.value=h,o.lodBias.value=f,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function VE(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T0}u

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
	`)}function WE(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A0}},`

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
	`)}function XE(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function jE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(x,M=!1){return x==null?null:M?c(x):l(x)}function l(x){if(x&&x.isTexture){const M=x.mapping;if(M===Hl||M===Gl)if(e.has(x)){const E=e.get(x).texture;return h(E,x.mapping)}else{const E=x.image;if(E&&E.height>0){const R=new Nf(E.height);return R.fromEquirectangularTexture(s,x),e.set(x,R),x.addEventListener("dispose",p),h(R.texture,x.mapping)}else return null}}return x}function c(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const M=x.mapping,E=M===Hl||M===Gl,R=M===Ir||M===rs;if(E||R){let v=t.get(x);const S=v!==void 0?v.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return r===null&&(r=new eu(s)),v=E?r.fromEquirectangular(x,v):r.fromCubemap(x,v),v.texture.pmremVersion=x.pmremVersion,t.set(x,v),v.texture;if(v!==void 0)return v.texture;{const P=x.image;return E&&P&&P.height>0||R&&P&&f(P)?(r===null&&(r=new eu(s)),v=E?r.fromEquirectangular(x):r.fromCubemap(x),v.texture.pmremVersion=x.pmremVersion,t.set(x,v),x.addEventListener("dispose",g),v.texture):null}}}return x}function h(x,M){return M===Hl?x.mapping=Ir:M===Gl&&(x.mapping=rs),x}function f(x){let M=0;const E=6;for(let R=0;R<E;R++)x[R]!==void 0&&M++;return M===E}function p(x){const M=x.target;M.removeEventListener("dispose",p);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function g(x){const M=x.target;M.removeEventListener("dispose",g);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function _(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:_}}function qE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Si("WebGLRenderer: "+r+" extension not supported."),o}}}function YE(s,e,t,r){const o={},l=new WeakMap,c=new FinalizationRegistry(E=>delete o[E]);function h(E){f(E.target)}function f(E){E.index!==null&&e.remove(E.index);for(const v in E.attributes)e.remove(E.attributes[v]);E.removeEventListener("dispose",h),delete o[E.id],c.unregister(E);const R=l.get(E);R&&(e.remove(R),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,R){return o[R.id]!==void 0||(R.addEventListener("dispose",h),o[R.id]=new WeakRef(R),c.register(R,R.id,R),t.memory.geometries++),R}function g(E){const R=E.attributes;for(const v in R)e.update(R[v],s.ARRAY_BUFFER)}function _(E){const R=E.index,v=E.attributes.position;let S=0;if(v===void 0)return;const P=R!==null?R.count:v.count-1,N=v.count>=65535?f0:d0,L=new N(Math.ceil(P/3)*6,1),F=L.array;if(R!==null){const y=R.array;S=R.version;for(let C=0,Y=0;C<P;C+=3){const k=y[C+0],$=y[C+1],ie=y[C+2];F[Y++]=k,F[Y++]=$,F[Y++]=$,F[Y++]=ie,F[Y++]=ie,F[Y++]=k}}else{S=v.version;for(let y=0,C=0;y<P;y+=3){const Y=y+0,k=y+1,$=y+2;F[C++]=Y,F[C++]=k,F[C++]=k,F[C++]=$,F[C++]=$,F[C++]=Y}}L.version=S;const D=l.get(E);D&&e.remove(D),l.set(E,L)}function x(E){const R=l.get(E);if(R){const v=E.index;v!==null&&R.version<v.version&&_(E)}else _(E);return l.get(E)}function M(){for(const E in o){const R=o[E].deref();R!==void 0&&f(R)}}return{get:p,update:g,getWireframeAttribute:x,dispose:M}}function $E(s,e,t){let r;function o(_){r=_}let l,c;function h(_){l=_.type,c=_.bytesPerElement}function f(_,x){s.drawElements(r,x,l,_*c),t.update(x,r,1)}function p(_,x,M){M!==0&&(s.drawElementsInstanced(r,x,l,_*c,M),t.update(x,r,M))}function g(_,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,_,0,M);let R=0;for(let v=0;v<M;v++)R+=x[v];t.update(R,r,1)}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=g}function KE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,h){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:Rt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function ZE(s,e,t){const r=new WeakMap,o=new Ht;function l(c,h,f){const p=c.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let x=r.get(h);if(x===void 0||x.count!==_){let k=function(){C.dispose(),r.delete(h),h.removeEventListener("dispose",k)};var M=k;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let L=0;E===!0&&(L=1),R===!0&&(L=2),v===!0&&(L=3);let F=h.attributes.position.count*L,D=1;F>e.maxTextureSize&&(D=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const y=new Float32Array(F*D*4*_),C=new l0(y,F,D,_);C.type=_i,C.needsUpdate=!0;const Y=L*4;for(let $=0;$<_;$++){const ie=S[$],V=P[$],re=N[$],K=F*D*4*$;for(let ce=0;ce<ie.count;ce++){const z=ce*Y;E===!0&&(o.fromBufferAttribute(ie,ce),y[K+z+0]=o.x,y[K+z+1]=o.y,y[K+z+2]=o.z,y[K+z+3]=0),R===!0&&(o.fromBufferAttribute(V,ce),y[K+z+4]=o.x,y[K+z+5]=o.y,y[K+z+6]=o.z,y[K+z+7]=0),v===!0&&(o.fromBufferAttribute(re,ce),y[K+z+8]=o.x,y[K+z+9]=o.y,y[K+z+10]=o.z,y[K+z+11]=re.itemSize===4?o.w:1)}}x={count:_,texture:C,size:new gt(F,D)},r.set(h,x),h.addEventListener("dispose",k)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let v=0;v<p.length;v++)E+=p[v];const R=h.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",R),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function QE(s,e,t,r,o){let l=new WeakMap;function c(p){const g=o.render.frame,_=p.geometry,x=e.get(p,_);if(l.get(x)!==g&&(e.update(x),l.set(x,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const M=p.skeleton;l.get(M)!==g&&(M.update(),l.set(M,g))}return x}function h(){l=new WeakMap}function f(p){const g=p.target;g.removeEventListener("dispose",f),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:c,dispose:h}}const JE={[Vg]:"LINEAR_TONE_MAPPING",[Wg]:"REINHARD_TONE_MAPPING",[Xg]:"CINEON_TONE_MAPPING",[jg]:"ACES_FILMIC_TONE_MAPPING",[Yg]:"AGX_TONE_MAPPING",[$g]:"NEUTRAL_TONE_MAPPING",[qg]:"CUSTOM_TONE_MAPPING"};function e1(s,e,t,r,o,l){const c=new Ui(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,f=null,p=null;const g=new Mi;g.setAttribute("position",new Un([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Un([0,2,0,0,2,0],2));const _=new Oy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new sr(g,_),M=new S0(-1,1,1,-1,0,1);let E=null,R=null,v=!1,S,P=null,N=[],L=!1,F=performance.now();this.setSize=function(D,y){c.setSize(D,y),h!==null&&h.setSize(D,y),f!==null&&f.setSize(D,y);for(let C=0;C<N.length;C++){const Y=N[C];Y.setSize&&Y.setSize(D,y)}},this.setEffects=function(D){N=D,L=N.length>0&&N[0].isRenderPass===!0;const y=c.width,C=c.height;N.length>0&&h===null&&(h=new Ui(y,C,{type:ki,depthBuffer:!1,stencilBuffer:!1}),f=new Ui(y,C,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const Y=o===!0&&N.some(k=>k.needsDepthTexture===!0);Y!==(c.depthTexture!==null)&&(Y===!0&&p===null&&(p=new Qs(y,C),l===!0&&(p.format=er,p.type=Zs)),c.dispose(),c.depthTexture=Y?p:null,c.resolveDepthBuffer=Y,c.storeMultisampledDepthBuffer=Y);for(let k=0;k<N.length;k++){const $=N[k];$.setSize&&$.setSize(y,C),Y&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(p)}},this.begin=function(D,y){if(v||D.toneMapping===nr&&N.length===0)return!1;if(P=y,y!==null){const C=y.width,Y=y.height;(c.width!==C||c.height!==Y)&&this.setSize(C,Y)}return L===!1&&D.setRenderTarget(c),S=D.toneMapping,D.toneMapping=nr,!0},this.hasRenderPass=function(){return L},this.end=function(D){D.toneMapping=S,v=!0;const y=performance.now(),C=(y-F)/1e3;F=y;let Y=c,k=h;for(let $=0;$<N.length;$++){const ie=N[$];ie.enabled!==!1&&(ie.render(D,k,Y,C),ie.needsSwap!==!1&&(Y=k,k=k===h?f:h))}if(E!==D.outputColorSpace||R!==D.toneMapping){E=D.outputColorSpace,R=D.toneMapping,_.defines={},yt.getTransfer(E)===Pt&&(_.defines.SRGB_TRANSFER="");const $=JE[R];$&&(_.defines[$]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=Y.texture,D.setRenderTarget(P),D.render(x,M),P=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){c.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),g.dispose(),_.dispose()}}const R0=new Fn,b0=new Qs(1,1),C0=new g0(1),P0=new l0,N0=new fy,L0=new m0,ig=[],rg=[],sg=new Float32Array(16),ag=new Float32Array(9),og=new Float32Array(4);function ia(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=ig[o];if(l===void 0&&(l=new Float32Array(o),ig[o]=l),e!==0){r.toArray(l,0);for(let c=1,h=0;c!==e;++c)h+=t,s[c].toArray(l,h)}return l}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function au(s,e){let t=rg[e];t===void 0&&(t=new Int32Array(e),rg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function t1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function n1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function i1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function r1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function s1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,r))return;og.set(r),s.uniformMatrix2fv(this.addr,!1,og),hn(t,r)}}function a1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,r))return;ag.set(r),s.uniformMatrix3fv(this.addr,!1,ag),hn(t,r)}}function o1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,r))return;sg.set(r),s.uniformMatrix4fv(this.addr,!1,sg),hn(t,r)}}function l1(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function u1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function c1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function d1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function f1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function h1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function p1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function m1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function ou(s){return s.version===0&&(s.compareFunction=a0,s.needsUpdate=!0),s}function g1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=ou(b0):l=R0,t.setTexture2D(e||l,o)}function v1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||N0,o)}function x1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=ou(C0):l=L0,t.setTextureCube(e||l,o)}function _1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||P0,o)}function y1(s){switch(s){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return r1;case 35674:return s1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return u1;case 35668:case 35672:return c1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return h1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return _1}}function S1(s,e){s.uniform1fv(this.addr,e)}function M1(s,e){const t=ia(e,this.size,2);s.uniform2fv(this.addr,t)}function E1(s,e){const t=ia(e,this.size,3);s.uniform3fv(this.addr,t)}function w1(s,e){const t=ia(e,this.size,4);s.uniform4fv(this.addr,t)}function T1(s,e){const t=ia(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function A1(s,e){const t=ia(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function R1(s,e){const t=ia(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function b1(s,e){s.uniform1iv(this.addr,e)}function C1(s,e){s.uniform2iv(this.addr,e)}function P1(s,e){s.uniform3iv(this.addr,e)}function N1(s,e){s.uniform4iv(this.addr,e)}function L1(s,e){s.uniform1uiv(this.addr,e)}function D1(s,e){s.uniform2uiv(this.addr,e)}function I1(s,e){s.uniform3uiv(this.addr,e)}function F1(s,e){s.uniform4uiv(this.addr,e)}function U1(s,e,t){const r=this.cache,o=e.length,l=au(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=ou(b0):c=R0;for(let h=0;h!==o;++h)t.setTexture2D(e[h]||c,l[h])}function O1(s,e,t){const r=this.cache,o=e.length,l=au(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||N0,l[c])}function k1(s,e,t){const r=this.cache,o=e.length,l=au(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=ou(C0):c=L0;for(let h=0;h!==o;++h)t.setTextureCube(e[h]||c,l[h])}function B1(s,e,t){const r=this.cache,o=e.length,l=au(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||P0,l[c])}function z1(s){switch(s){case 5126:return S1;case 35664:return M1;case 35665:return E1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return b1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return N1;case 5125:return L1;case 36294:return D1;case 36295:return I1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return B1}}class H1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}}class G1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z1(t.type)}}class V1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const vd=/(\w+)(\])?(\[|\.)?/g;function lg(s,e){s.seq.push(e),s.map[e.id]=e}function W1(s,e,t){const r=s.name,o=r.length;for(vd.lastIndex=0;;){const l=vd.exec(r),c=vd.lastIndex;let h=l[1];const f=l[2]==="]",p=l[3];if(f&&(h=h|0),p===void 0||p==="["&&c+2===o){lg(t,p===void 0?new H1(h,s,e):new G1(h,s,e));break}else{let _=t.map[h];_===void 0&&(_=new V1(h),lg(t,_)),t=_}}}class ql{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const h=e.getActiveUniform(t,c),f=e.getUniformLocation(t,h.name);W1(h,f,this)}const o=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function ug(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const X1=37297;let j1=0;function q1(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const h=c+1;r.push(`${h===e?">":" "} ${h}: ${t[c]}`)}return r.join(`
`)}const cg=new ct;function Y1(s){yt._getMatrix(cg,yt.workingColorSpace,s);const e=`mat3( ${cg.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(s)){case Zl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+q1(s.getShaderSource(e),h)}else return l}function $1(s,e){const t=Y1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const K1={[Vg]:"Linear",[Wg]:"Reinhard",[Xg]:"Cineon",[jg]:"ACESFilmic",[Yg]:"AgX",[$g]:"Neutral",[qg]:"Custom"};function Z1(s,e){const t=K1[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bl=new le;function Q1(){yt.getLuminanceCoefficients(Bl);const s=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function ew(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function tw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:h}}return t}function Ya(s){return s!==""}function fg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(s){return s.replace(nw,iw)}function iw(s,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}const rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(s){return s.replace(rw,sw)}function sw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function mg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const aw={[zl]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function ow(s){return aw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lw={[rs]:"ENVMAP_MODE_REFRACTION"};function uw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":lw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cw={[Gg]:"ENVMAP_BLENDING_MULTIPLY",[G_]:"ENVMAP_BLENDING_MIX",[V_]:"ENVMAP_BLENDING_ADD"};function dw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":cw[s.combine]||"ENVMAP_BLENDING_NONE"}function fw(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,h=t.fragmentShader;const f=ow(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=uw(t),_=dw(t),x=J1(t),M=ew(l),E=o.createProgram();let R,v,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ya).join(`
`),R.length>0&&(R+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ya).join(`
`),v.length>0&&(v+=`
`)):(R=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),v=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?pt.tonemapping_pars_fragment:"",t.toneMapping!==nr?Z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),Q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),c=hf(c),c=fg(c,t),c=hg(c,t),h=hf(h),h=fg(h,t),h=hg(h,t),c=pg(c),h=pg(h),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,R=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,v=["#define varying in",t.glslVersion===Mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=S+R+c,N=S+v+h,L=ug(o,o.VERTEX_SHADER,P),F=ug(o,o.FRAGMENT_SHADER,N);o.attachShader(E,L),o.attachShader(E,F),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function D(k){if(s.debug.checkShaderErrors){const $=o.getProgramInfoLog(E)||"",ie=o.getShaderInfoLog(L)||"",V=o.getShaderInfoLog(F)||"",re=$.trim(),K=ie.trim(),ce=V.trim();let z=!0,W=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,L,F);else{const q=dg(o,L,"vertex"),Z=dg(o,F,"fragment");Rt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+re+`
`+q+`
`+Z)}else re!==""?lt("WebGLProgram: Program Info Log:",re):(K===""||ce==="")&&(W=!1);W&&(k.diagnostics={runnable:z,programLog:re,vertexShader:{log:K,prefix:R},fragmentShader:{log:ce,prefix:v}})}o.deleteShader(L),o.deleteShader(F),y=new ql(o,E),C=tw(o,E)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=o.getProgramParameter(E,X1)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j1++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=L,this.fragmentShader=F,this}let hw=0;class pw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new mw(e),t.set(e,r)),r}}class mw{constructor(e){this.id=hw++,this.code=e,this.usedTimes=0}}function gw(s){return s===ss||s===Yl||s===$l}function vw(s,e,t,r,o,l){const c=new u0,h=new pw,f=new Set,p=[],g=new Map,_=r.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return f.add(y),y===0?"uv":`uv${y}`}function E(y,C,Y,k,$,ie){const V=k.fog,re=$.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,ce=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||K,ce),W=x[y.type];let q=r.precision;y.precision!==null&&(q=r.getMaxPrecision(y.precision),q!==y.precision&&lt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));const Z=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,O=Z!==void 0?Z.length:0;let J=0;re.morphAttributes.position!==void 0&&(J=1),re.morphAttributes.normal!==void 0&&(J=2),re.morphAttributes.color!==void 0&&(J=3);let ke,se,ge,Ee;if(W){const Ue=Ii[W];ke=Ue.vertexShader,se=Ue.fragmentShader}else{ke=y.vertexShader,se=y.fragmentShader;const Ue=h.getVertexShaderStage(y),ot=h.getFragmentShaderStage(y);h.update(y,Ue,ot),ge=Ue.id,Ee=ot.id}const Fe=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),Ge=$.isInstancedMesh===!0,St=$.isBatchedMesh===!0,et=!!y.map,wt=!!y.matcap,bt=!!z,ft=bt&&z.isPMREMTexture===!0,tn=!!y.aoMap,Ot=!!y.lightMap,_n=!!y.bumpMap&&y.wireframe===!1,Dt=!!y.normalMap,Cn=!!y.displacementMap,Xt=!!y.emissiveMap,nn=!!y.metalnessMap,yn=!!y.roughnessMap,Pn=y.anisotropy>0,X=y.clearcoat>0,Nn=y.diffuseRoughness>0,It=y.dispersion>0,Nt=y.retroreflectivity>0,Ce=y.iridescence>0,Yt=y.sheen>0,Je=y.transmission>0,st=Pn&&!!y.anisotropyMap,I=X&&!!y.clearcoatMap,T=X&&!!y.clearcoatNormalMap,ee=X&&!!y.clearcoatRoughnessMap,_e=Nn&&!!y.diffuseRoughnessMap,pe=Ce&&!!y.iridescenceMap,be=Ce&&!!y.iridescenceThicknessMap,Pe=Yt&&!!y.sheenColorMap,fe=Yt&&!!y.sheenRoughnessMap,he=!!y.specularMap,Ae=!!y.specularColorMap,ze=!!y.specularIntensityMap,B=Je&&!!y.transmissionMap,de=Je&&!!y.thicknessMap,ve=!!y.gradientMap,Te=!!y.alphaMap,De=y.alphaTest>0,Ie=!!y.alphaHash,nt=!!y.extensions;let me=nr;y.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(me=s.toneMapping);const ut=ft?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,We={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:ke,fragmentShader:se,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:St,batchingColor:St&&$._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&$.instanceColor!==null,instancingMorph:Ge&&$.morphTexture!==null,outputColorSpace:Fe===null?s.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:wt,envMap:bt,envMapMode:bt&&z.mapping,envMapPMREM:ft,envMapMaxLod:ft?ut.length-1:null,envMapSize:ft?ut[0].width:null,aoMap:tn,lightMap:Ot,bumpMap:_n,normalMap:Dt,displacementMap:Cn,emissiveMap:Xt,normalMapObjectSpace:Dt&&y.normalMapType===j_,normalMapTangentSpace:Dt&&y.normalMapType===uf,packedNormalMap:Dt&&y.normalMapType===uf&&gw(y.normalMap.format),metalnessMap:nn,roughnessMap:yn,anisotropy:Pn,anisotropyMap:st,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:Nn,diffuseRoughnessMap:_e,dispersion:It,retroreflection:Nt,iridescence:Ce,iridescenceMap:pe,iridescenceThicknessMap:be,sheen:Yt,sheenColorMap:Pe,sheenRoughnessMap:fe,specularMap:he,specularColorMap:Ae,specularIntensityMap:ze,transmission:Je,transmissionMap:B,thicknessMap:de,gradientMap:ve,opaque:y.transparent===!1&&y.blending===$a&&y.alphaToCoverage===!1,alphaMap:Te,alphaTest:De,alphaHash:Ie,combine:y.combine,mapUv:et&&M(y.map.channel),aoMapUv:tn&&M(y.aoMap.channel),lightMapUv:Ot&&M(y.lightMap.channel),bumpMapUv:_n&&M(y.bumpMap.channel),normalMapUv:Dt&&M(y.normalMap.channel),displacementMapUv:Cn&&M(y.displacementMap.channel),emissiveMapUv:Xt&&M(y.emissiveMap.channel),metalnessMapUv:nn&&M(y.metalnessMap.channel),roughnessMapUv:yn&&M(y.roughnessMap.channel),anisotropyMapUv:st&&M(y.anisotropyMap.channel),clearcoatMapUv:I&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&M(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&M(y.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:fe&&M(y.sheenRoughnessMap.channel),specularMapUv:he&&M(y.specularMap.channel),specularColorMapUv:Ae&&M(y.specularColorMap.channel),specularIntensityMapUv:ze&&M(y.specularIntensityMap.channel),transmissionMapUv:B&&M(y.transmissionMap.channel),thicknessMapUv:de&&M(y.thicknessMap.channel),alphaMapUv:Te&&M(y.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Dt||Pn),vertexNormals:!!re.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!re.attributes.uv&&(et||Te),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||re.attributes.normal===void 0&&Dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:xe,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:re.attributes.position!==void 0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:J,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:ie.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:Xt&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ji,flipSided:y.side===Wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return We.vertexUv1s=f.has(1),We.vertexUv2s=f.has(2),We.vertexUv3s=f.has(3),f.clear(),We}function R(y){const C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(const Y in y.defines)C.push(Y),C.push(y.defines[Y]);return y.isRawShaderMaterial===!1&&(v(C,y),S(C,y)),C.push(y.customProgramCacheKey),C.join()}function v(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function S(y,C){c.disableAll(),C.instancing&&c.enable(0),C.instancingColor&&c.enable(1),C.instancingMorph&&c.enable(2),C.matcap&&c.enable(3),C.envMap&&c.enable(4),C.normalMapObjectSpace&&c.enable(5),C.normalMapTangentSpace&&c.enable(6),C.clearcoat&&c.enable(7),C.iridescence&&c.enable(8),C.alphaTest&&c.enable(9),C.vertexColors&&c.enable(10),C.vertexAlphas&&c.enable(11),C.vertexUv1s&&c.enable(12),C.vertexUv2s&&c.enable(13),C.vertexUv3s&&c.enable(14),C.vertexTangents&&c.enable(15),C.anisotropy&&c.enable(16),C.alphaHash&&c.enable(17),C.batching&&c.enable(18),C.dispersion&&c.enable(19),C.retroreflection&&c.enable(24),C.diffuseRoughness&&c.enable(25),C.batchingColor&&c.enable(20),C.gradientMap&&c.enable(21),C.packedNormalMap&&c.enable(22),C.vertexNormals&&c.enable(23),y.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reversedDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),C.numLightProbeGrids>0&&c.enable(22),C.hasPositionAttribute&&c.enable(23),y.push(c.mask)}function P(y){const C=x[y.type];let Y;if(C){const k=Ii[C];Y=Iy.clone(k.uniforms)}else Y=y.uniforms;return Y}function N(y,C){let Y=g.get(C);return Y!==void 0?++Y.usedTimes:(Y=new fw(s,C,y,o),p.push(Y),g.set(C,Y)),Y}function L(y){if(--y.usedTimes===0){const C=p.indexOf(y);p[C]=p[p.length-1],p.pop(),g.delete(y.cacheKey),y.destroy()}}function F(y){h.remove(y)}function D(){h.dispose()}return{getParameters:E,getProgramCacheKey:R,getUniforms:P,acquireProgram:N,releaseProgram:L,releaseShaderCache:F,programs:p,dispose:D}}function xw(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let h=s.get(c);return h===void 0&&(h={},s.set(c,h)),h}function r(c){s.delete(c)}function o(c,h,f){s.get(c)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function _w(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function gg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(x){let M=0;return x.isInstancedMesh&&(M+=2),x.isSkinnedMesh&&(M+=1),M}function h(x,M,E,R,v,S){let P=s[e];return P===void 0?(P={id:x.id,object:x,geometry:M,material:E,materialVariant:c(x),groupOrder:R,renderOrder:x.renderOrder,z:v,group:S},s[e]=P):(P.id=x.id,P.object=x,P.geometry=M,P.material=E,P.materialVariant=c(x),P.groupOrder=R,P.renderOrder=x.renderOrder,P.z=v,P.group=S),e++,P}function f(x,M,E,R,v,S,P){P.reversedDepth===!0&&(v=-v);const N=h(x,M,E,R,v,S);E.transmission>0?r.push(N):E.transparent===!0?o.push(N):t.push(N)}function p(x,M,E,R,v,S){const P=h(x,M,E,R,v,S);E.transmission>0?r.unshift(P):E.transparent===!0?o.unshift(P):t.unshift(P)}function g(x,M){t.length>1&&t.sort(x||_w),r.length>1&&r.sort(M||gg),o.length>1&&o.sort(M||gg)}function _(){for(let x=e,M=s.length;x<M;x++){const E=s[x];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:p,finish:_,sort:g}}function yw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new vg,s.set(r,[c])):o>=l.length?(c=new vg,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function Sw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new xt};break;case"SpotLight":t={position:new le,direction:new le,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new le,halfWidth:new le,halfHeight:new le};break}return s[e.id]=t,t}}}function Mw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ew=0;function ww(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tw(s){const e=new Sw,t=Mw(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new le,l=new Wt,c=new Wt;function h(p){let g=0,_=0,x=0,M=0,E=0,R=0,v=0,S=0,P=0,N=0,L=0,F=0,D=0,y=0,C=0,Y=0;p.sort(ww);for(let $=0,ie=p.length;$<ie;$++){const V=p[$],re=V.color,K=V.intensity,ce=V.distance;let z=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ss?z=V.shadow.map.texture:z=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=re.r*K,_+=re.g*K,x+=re.b*K;else if(V.isSunLight){const W=e.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const q=V.shadow,Z=t.get(V);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[E]=Z,r.sunShadowMap[E]=z;const O=q.getViewportCount();for(let J=0;J<O;J++)r.sunShadowMatrix[R+J]=q.getMatrix(J),r.sunShadowCascade[R+J]=q._cascadeData[J];R+=O,E++}r.sun[M]=W,M++}else if(V.isDirectionalLight){const W=e.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const q=V.shadow,Z=t.get(V);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,r.directionalShadow[v]=Z,r.directionalShadowMap[v]=z,r.directionalShadowMatrix[v]=V.shadow.matrix,F++}r.directional[v]=W,v++}else if(V.isSpotLight){const W=e.get(V);W.position.setFromMatrixPosition(V.matrixWorld),W.color.copy(re).multiplyScalar(K),W.distance=ce,W.coneCos=Math.cos(V.angle),W.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),W.decay=V.decay,r.spot[P]=W;const q=V.shadow;if(V.map&&(r.spotLightMap[C]=V.map,C++,q.updateMatrices(V),V.castShadow&&Y++),r.spotLightMatrix[P]=q.matrix,V.castShadow){const Z=t.get(V);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,r.spotShadow[P]=Z,r.spotShadowMap[P]=z,y++}P++}else if(V.isRectAreaLight){const W=e.get(V);W.color.copy(re).multiplyScalar(K),W.halfWidth.set(V.width*.5,0,0),W.halfHeight.set(0,V.height*.5,0),r.rectArea[N]=W,N++}else if(V.isPointLight){const W=e.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),W.distance=V.distance,W.decay=V.decay,V.castShadow){const q=V.shadow,Z=t.get(V);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,r.pointShadow[S]=Z,r.pointShadowMap[S]=z,r.pointShadowMatrix[S]=V.shadow.matrix,D++}r.point[S]=W,S++}else if(V.isHemisphereLight){const W=e.get(V);W.skyColor.copy(V.color).multiplyScalar(K),W.groundColor.copy(V.groundColor).multiplyScalar(K),r.hemi[L]=W,L++}}N>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=x;const k=r.hash;(k.sunLength!==M||k.directionalLength!==v||k.pointLength!==S||k.spotLength!==P||k.rectAreaLength!==N||k.hemiLength!==L||k.numSunShadows!==E||k.numDirectionalShadows!==F||k.numPointShadows!==D||k.numSpotShadows!==y||k.numSpotMaps!==C)&&(r.sun.length=M,r.directional.length=v,r.spot.length=P,r.rectArea.length=N,r.point.length=S,r.hemi.length=L,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=R,r.sunShadowCascade.length=R,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=D,r.pointShadowMap.length=D,r.pointShadowMatrix.length=D,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+C-Y,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=Y,k.sunLength=M,k.directionalLength=v,k.pointLength=S,k.spotLength=P,k.rectAreaLength=N,k.hemiLength=L,k.numSunShadows=E,k.numDirectionalShadows=F,k.numPointShadows=D,k.numSpotShadows=y,k.numSpotMaps=C,r.version=Ew++)}function f(p,g){let _=0,x=0,M=0,E=0,R=0,v=0;const S=g.matrixWorldInverse;for(let P=0,N=p.length;P<N;P++){const L=p[P];if(L.isSunLight){const F=r.sun[_];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(S),_++}else if(L.isDirectionalLight){const F=r.directional[x];F.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(S),x++}else if(L.isSpotLight){const F=r.spot[E];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(S),F.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(S),E++}else if(L.isRectAreaLight){const F=r.rectArea[R];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(S),c.identity(),l.copy(L.matrixWorld),l.premultiply(S),c.extractRotation(l),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),F.halfWidth.applyMatrix4(c),F.halfHeight.applyMatrix4(c),R++}else if(L.isPointLight){const F=r.point[M];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(S),M++}else if(L.isHemisphereLight){const F=r.hemi[v];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(S),v++}}}return{setup:h,setupView:f,state:r}}function xg(s){const e=new Tw(s),t=[],r=[],o=[];function l(_){g.camera=_,t.length=0,r.length=0,o.length=0}function c(_){_.isLightProbeGrid?o.push(_):t.push(_)}function h(_){r.push(_)}function f(){e.setup(t),o.sort((_,x)=>_.priority-x.priority||_.id-x.id)}function p(_){e.setupView(t,_)}const g={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:f,setupLightsView:p,pushLight:c,pushShadow:h}}function Aw(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let h;return c===void 0?(h=new xg(s),e.set(o,[h])):l>=c.length?(h=new xg(s),c.push(h)):h=c[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}const Rw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bw=`uniform sampler2D shadow_pass;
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
}`,Cw=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],Pw=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],_g=new Wt,Wa=new le,xd=new le;function Nw(s,e,t){let r=new to;const o=new gt,l=new gt,c=new Ht,h=new By,f=new zy,p={},g=t.maxTextureSize,_={[is]:Wn,[Wn]:is,[Ji]:Ji},x=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Rw,fragmentShader:bw}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new Mi;E.setAttribute("position",new Dr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new sr(E,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let S=this.type;this.render=function(D,y,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;this.type===E_&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zl);const Y=s.getRenderTarget(),k=s.getActiveCubeFace(),$=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(Ys),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const V=S!==this.type;V&&y.traverse(function(re){re.material&&(Array.isArray(re.material)?re.material.forEach(K=>K.needsUpdate=!0):re.material.needsUpdate=!0)});for(let re=0,K=D.length;re<K;re++){const ce=D[re],z=ce.shadow;if(z===void 0){lt("WebGLShadowMap:",ce,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const W=z.getFrameExtents();o.multiply(W),l.copy(z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/W.x),o.x=l.x*W.x,z.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/W.y),o.y=l.y*W.y,z.mapSize.y=l.y));const q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ja){if(ce.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ui(o.x,o.y,{format:ss,type:ki,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),z.map.texture.name=ce.name+".shadowMap",z.map.depthTexture=new Qs(o.x,o.y,_i),z.map.depthTexture.name=ce.name+".shadowMapDepth",z.map.depthTexture.format=rr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Qt,z.map.depthTexture.magFilter=Qt}else ce.isPointLight?(z.map=new Nf(o.x),z.map.depthTexture=new g0(o.x,Oi)):(z.map=new Ui(o.x,o.y),z.map.depthTexture=new Qs(o.x,o.y,Oi)),z.map.depthTexture.name=ce.name+".shadowMap",z.map.depthTexture.format=rr,this.type===zl?(z.map.depthTexture.compareFunction=q?s0:r0,z.map.depthTexture.minFilter=Vn,z.map.depthTexture.magFilter=Vn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Qt,z.map.depthTexture.magFilter=Qt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==o.x||z.map.height!==o.y)&&z.map.setSize(o.x,o.y);const Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();ce.isPointLight!==!0&&z.updateMatrices(ce,C);const O=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:C.layers;for(let J=0;J<Z;J++){const ke=z.getCamera(J);if(ce.isPointLight){const se=z.camera,ge=z.matrix,Ee=ce.distance||se.far;Ee!==se.far&&(se.far=Ee,se.updateProjectionMatrix()),Wa.setFromMatrixPosition(ce.matrixWorld),se.position.copy(Wa),xd.copy(se.position),xd.add(Cw[J]),se.up.copy(Pw[J]),se.lookAt(xd),se.updateMatrixWorld(),ge.makeTranslation(-Wa.x,-Wa.y,-Wa.z),_g.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_g,se.coordinateSystem,se.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,J),s.clear();else{J===0&&(s.setRenderTarget(z.map),s.clear());const se=z.getViewport(J);c.set(l.x*se.x,l.y*se.y,l.x*se.z,l.y*se.w),ie.viewport(c)}r=z.getFrustum(J),L(y,C,ke,ce,O,this.type)}z.isPointLightShadow!==!0&&this.type===ja&&P(z,C),z.needsUpdate=!1}S=this.type,v.needsUpdate=!1,s.setRenderTarget(Y,k,$)};function P(D,y){const C=e.update(R);x.defines.VSM_SAMPLES!==D.blurSamples&&(x.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null?D.mapPass=new Ui(o.x,o.y,{format:ss,type:ki}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),x.uniforms.shadow_pass.value=D.map.depthTexture,x.uniforms.resolution.value.set(D.map.width,D.map.height),x.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(y,null,C,x,R,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value.set(D.map.width,D.map.height),M.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(y,null,C,M,R,null)}function N(D,y,C,Y){let k=null;const $=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if($!==void 0)k=$;else if(k=C.isPointLight===!0?f:h,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const ie=k.uuid,V=y.uuid;let re=p[ie];re===void 0&&(re={},p[ie]=re);let K=re[V];K===void 0&&(K=k.clone(),re[V]=K,y.addEventListener("dispose",F)),k=K}if(k.visible=y.visible,k.wireframe=y.wireframe,Y===ja?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:_[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,C.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const ie=s.properties.get(k);ie.light=C}return k}function L(D,y,C,Y,k,$){if(D.visible===!1)return;if(D.layers.test(k)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&$===ja)&&(!D.frustumCulled||D.intersectsFrustum(r))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);const re=e.update(D),K=D.material;if(Array.isArray(K)){const ce=re.groups;for(let z=0,W=ce.length;z<W;z++){const q=ce[z],Z=K[q.materialIndex];if(Z&&Z.visible){const O=N(D,Z,Y,$);D.onBeforeShadow(s,D,y,C,re,O,q),s.renderBufferDirect(C,null,re,O,D,q),D.onAfterShadow(s,D,y,C,re,O,q)}}}else if(K.visible){const ce=N(D,K,Y,$);D.onBeforeShadow(s,D,y,C,re,ce,null),s.renderBufferDirect(C,null,re,ce,D,null),D.onAfterShadow(s,D,y,C,re,ce,null)}}const V=D.children;for(let re=0,K=V.length;re<K;re++)L(V[re],y,C,Y,k,$)}function F(D){D.target.removeEventListener("dispose",F);for(const C in p){const Y=p[C],k=D.target.uuid;k in Y&&(Y[k].dispose(),delete Y[k])}}}function Lw(s,e){function t(){let B=!1;const de=new Ht;let ve=null;const Te=new Ht(0,0,0,0);return{setMask:function(De){ve!==De&&!B&&(s.colorMask(De,De,De,De),ve=De)},setLocked:function(De){B=De},setClear:function(De,Ie,nt,me,ut){ut===!0&&(De*=me,Ie*=me,nt*=me),de.set(De,Ie,nt,me),Te.equals(de)===!1&&(s.clearColor(De,Ie,nt,me),Te.copy(de))},reset:function(){B=!1,ve=null,Te.set(-1,0,0,0)}}}function r(){let B=!1,de=!1,ve=null,Te=null,De=null;return{setReversed:function(Ie){if(de!==Ie){const nt=e.get("EXT_clip_control");Ie?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),de=Ie;const me=De;De=null,this.setClear(me)}},getReversed:function(){return de},setTest:function(Ie){Ie?xe(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(Ie){ve!==Ie&&!B&&(s.depthMask(Ie),ve=Ie)},setFunc:function(Ie){if(de&&(Ie=iy[Ie]),Te!==Ie){switch(Ie){case Ed:s.depthFunc(s.NEVER);break;case wd:s.depthFunc(s.ALWAYS);break;case Td:s.depthFunc(s.LESS);break;case Qa:s.depthFunc(s.LEQUAL);break;case Ad:s.depthFunc(s.EQUAL);break;case Rd:s.depthFunc(s.GEQUAL);break;case bd:s.depthFunc(s.GREATER);break;case Cd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=Ie}},setLocked:function(Ie){B=Ie},setClear:function(Ie){De!==Ie&&(De=Ie,de&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){B=!1,ve=null,Te=null,De=null,de=!1}}}function o(){let B=!1,de=null,ve=null,Te=null,De=null,Ie=null,nt=null,me=null,ut=null;return{setTest:function(We){B||(We?xe(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(We){de!==We&&!B&&(s.stencilMask(We),de=We)},setFunc:function(We,Ue,ot){(ve!==We||Te!==Ue||De!==ot)&&(s.stencilFunc(We,Ue,ot),ve=We,Te=Ue,De=ot)},setOp:function(We,Ue,ot){(Ie!==We||nt!==Ue||me!==ot)&&(s.stencilOp(We,Ue,ot),Ie=We,nt=Ue,me=ot)},setLocked:function(We){B=We},setClear:function(We){ut!==We&&(s.clearStencil(We),ut=We)},reset:function(){B=!1,de=null,ve=null,Te=null,De=null,Ie=null,nt=null,me=null,ut=null}}}const l=new t,c=new r,h=new o;let f={};const p=new WeakMap;let g={},_={},x={},M=new WeakMap,E=[],R=null,v=!1,S=null,P=null,N=null,L=null,F=null,D=null,y=null,C=new xt(0,0,0),Y=0,k=!1,$=null,ie=null,V=null,re=null,K=null;const ce=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=W>=2);let Z=null,O={};const J=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),se=new Ht().fromArray(J),ge=new Ht().fromArray(ke);function Ee(B,de,ve,Te){const De=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(B,Ie),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ve;nt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(de+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Ie}const Fe={};Fe[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Fe[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Fe[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),xe(s.DEPTH_TEST),c.setFunc(Qa),Dt(!1),Cn(vm),xe(s.CULL_FACE),Ot(Ys);function xe(B){g[B]!==!0&&(s.enable(B),g[B]=!0)}function Ge(B){g[B]!==!1&&(s.disable(B),g[B]=!1)}function St(B,de){return B===s.FRAMEBUFFER?x[s.DRAW_FRAMEBUFFER]===de&&x[s.READ_FRAMEBUFFER]===de?!1:(s.bindFramebuffer(s.FRAMEBUFFER,de),x[s.DRAW_FRAMEBUFFER]=de,x[s.READ_FRAMEBUFFER]=de,!0):x[B]===de?!1:(s.bindFramebuffer(B,de),x[B]=de,!0)}function et(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),x[B]||null}function wt(B,de){let ve=E,Te=!1;if(B){ve=M.get(de),ve===void 0&&(ve=[],M.set(de,ve));const De=B.textures;if(ve.length!==De.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,nt=De.length;Ie<nt;Ie++)ve[Ie]=s.COLOR_ATTACHMENT0+Ie;ve.length=De.length,Te=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ve)}function bt(B){return R!==B?(s.useProgram(B),R=B,!0):!1}const ft={[qs]:s.FUNC_ADD,[T_]:s.FUNC_SUBTRACT,[A_]:s.FUNC_REVERSE_SUBTRACT};ft[R_]=s.MIN,ft[b_]=s.MAX;const tn={[C_]:s.ZERO,[P_]:s.ONE,[N_]:s.SRC_COLOR,[zg]:s.SRC_ALPHA,[O_]:s.SRC_ALPHA_SATURATE,[F_]:s.DST_COLOR,[D_]:s.DST_ALPHA,[L_]:s.ONE_MINUS_SRC_COLOR,[Hg]:s.ONE_MINUS_SRC_ALPHA,[U_]:s.ONE_MINUS_DST_COLOR,[I_]:s.ONE_MINUS_DST_ALPHA,[k_]:s.CONSTANT_COLOR,[B_]:s.ONE_MINUS_CONSTANT_COLOR,[z_]:s.CONSTANT_ALPHA,[H_]:s.ONE_MINUS_CONSTANT_ALPHA};function Ot(B,de,ve,Te,De,Ie,nt,me,ut,We){if(B===Ys){v===!0&&(Ge(s.BLEND),v=!1);return}if(v===!1&&(xe(s.BLEND),v=!0),B!==w_){if(B!==S||We!==k){if((P!==qs||F!==qs)&&(s.blendEquation(s.FUNC_ADD),P=qs,F=qs),We)switch(B){case $a:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xm:s.blendFunc(s.ONE,s.ONE);break;case _m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ym:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Rt("WebGLState: Invalid blending: ",B);break}else switch(B){case $a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _m:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ym:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",B);break}N=null,L=null,D=null,y=null,C.set(0,0,0),Y=0,S=B,k=We}return}De=De||de,Ie=Ie||ve,nt=nt||Te,(de!==P||De!==F)&&(s.blendEquationSeparate(ft[de],ft[De]),P=de,F=De),(ve!==N||Te!==L||Ie!==D||nt!==y)&&(s.blendFuncSeparate(tn[ve],tn[Te],tn[Ie],tn[nt]),N=ve,L=Te,D=Ie,y=nt),(me.equals(C)===!1||ut!==Y)&&(s.blendColor(me.r,me.g,me.b,ut),C.copy(me),Y=ut),S=B,k=!1}function _n(B,de){B.side===Ji?Ge(s.CULL_FACE):xe(s.CULL_FACE);let ve=B.side===Wn;de&&(ve=!ve),Dt(ve),B.blending===$a&&B.transparent===!1?Ot(Ys):Ot(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),c.setFunc(B.depthFunc),c.setTest(B.depthTest),c.setMask(B.depthWrite),l.setMask(B.colorWrite);const Te=B.stencilWrite;h.setTest(Te),Te&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),nn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(B){$!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),$=B)}function Cn(B){B!==S_?(xe(s.CULL_FACE),B!==ie&&(B===vm?s.cullFace(s.BACK):B===M_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),ie=B}function Xt(B){B!==V&&(z&&s.lineWidth(B),V=B)}function nn(B,de,ve){B?(xe(s.POLYGON_OFFSET_FILL),(re!==de||K!==ve)&&(re=de,K=ve,c.getReversed()&&(de=-de,ve=-ve),s.polygonOffset(de,ve))):Ge(s.POLYGON_OFFSET_FILL)}function yn(B){B?xe(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function Pn(B){B===void 0&&(B=s.TEXTURE0+ce-1),Z!==B&&(s.activeTexture(B),Z=B)}function X(B,de,ve){ve===void 0&&(Z===null?ve=s.TEXTURE0+ce-1:ve=Z);let Te=O[ve];Te===void 0&&(Te={type:void 0,texture:void 0},O[ve]=Te),(Te.type!==B||Te.texture!==de)&&(Z!==ve&&(s.activeTexture(ve),Z=ve),s.bindTexture(B,de||Fe[B]),Te.type=B,Te.texture=de)}function Nn(){const B=O[Z];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function It(){try{s.compressedTexImage2D(...arguments)}catch(B){Rt("WebGLState:",B)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(B){Rt("WebGLState:",B)}}function Ce(){try{s.texSubImage2D(...arguments)}catch(B){Rt("WebGLState:",B)}}function Yt(){try{s.texSubImage3D(...arguments)}catch(B){Rt("WebGLState:",B)}}function Je(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Rt("WebGLState:",B)}}function st(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Rt("WebGLState:",B)}}function I(){try{s.texStorage2D(...arguments)}catch(B){Rt("WebGLState:",B)}}function T(){try{s.texStorage3D(...arguments)}catch(B){Rt("WebGLState:",B)}}function ee(){try{s.texImage2D(...arguments)}catch(B){Rt("WebGLState:",B)}}function _e(){try{s.texImage3D(...arguments)}catch(B){Rt("WebGLState:",B)}}function pe(B){return _[B]!==void 0?_[B]:s.getParameter(B)}function be(B,de){_[B]!==de&&(s.pixelStorei(B,de),_[B]=de)}function Pe(B){se.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),se.copy(B))}function fe(B){ge.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function he(B,de){let ve=p.get(de);ve===void 0&&(ve=new WeakMap,p.set(de,ve));let Te=ve.get(B);Te===void 0&&(Te=s.getUniformBlockIndex(de,B.name),s.uniformBlockBinding(de,Te,Te),ve.set(B,Te))}function Ae(B,de,ve){const De=p.get(de).get(B);f[De]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,De,ve),f[De]=ve)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},_={},Z=null,O={},x={},f={},M=new WeakMap,E=[],R=null,v=!1,S=null,P=null,N=null,L=null,F=null,D=null,y=null,C=new xt(0,0,0),Y=0,k=!1,$=null,ie=null,V=null,re=null,K=null,se.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:xe,disable:Ge,bindFramebuffer:St,getBoundFramebuffer:et,drawBuffers:wt,useProgram:bt,setBlending:Ot,setMaterial:_n,setFlipSided:Dt,setCullFace:Cn,setLineWidth:Xt,setPolygonOffset:nn,setScissorTest:yn,activeTexture:Pn,bindTexture:X,unbindTexture:Nn,compressedTexImage2D:It,compressedTexImage3D:Nt,texImage2D:ee,texImage3D:_e,pixelStorei:be,getParameter:pe,updateUBOMapping:he,uniformBlockBinding:Ae,texStorage2D:I,texStorage3D:T,texSubImage2D:Ce,texSubImage3D:Yt,compressedTexSubImage2D:Je,compressedTexSubImage3D:st,scissor:Pe,viewport:fe,reset:ze}}function Dw(s,e,t,r,o,l,c){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,g=new WeakMap,_=new Set;let x;const M=new WeakMap,E=new Set,R=new FinalizationRegistry(I=>E.delete(I));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(I,T){return v?new OffscreenCanvas(I,T):Ql("canvas")}function P(I,T,ee){let _e=1;const pe=st(I);if((pe.width>ee||pe.height>ee)&&(_e=ee/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const be=Math.floor(_e*pe.width),Pe=Math.floor(_e*pe.height);x===void 0&&(x=S(be,Pe));const fe=T?S(be,Pe):x;return fe.width=be,fe.height=Pe,fe.getContext("2d").drawImage(I,0,0,be,Pe),lt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+be+"x"+Pe+")."),fe}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function N(I){return I.type===_i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function L(I){s.generateMipmap(I)}function F(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(I,T,ee,_e,pe,be=!1){if(I!==null){if(s[I]!==void 0)return s[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Pe;_e&&(Pe=e.get("EXT_texture_norm16"),Pe||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=T;if(T===s.RED&&(ee===s.FLOAT&&(fe=s.R32F),ee===s.HALF_FLOAT&&(fe=s.R16F),ee===s.UNSIGNED_BYTE&&(fe=s.R8),ee===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.R16_EXT),ee===s.SHORT&&Pe&&(fe=Pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.R8UI),ee===s.UNSIGNED_SHORT&&(fe=s.R16UI),ee===s.UNSIGNED_INT&&(fe=s.R32UI),ee===s.BYTE&&(fe=s.R8I),ee===s.SHORT&&(fe=s.R16I),ee===s.INT&&(fe=s.R32I)),T===s.RG&&(ee===s.FLOAT&&(fe=s.RG32F),ee===s.HALF_FLOAT&&(fe=s.RG16F),ee===s.UNSIGNED_BYTE&&(fe=s.RG8),ee===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.RG16_EXT),ee===s.SHORT&&Pe&&(fe=Pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RG16UI),ee===s.UNSIGNED_INT&&(fe=s.RG32UI),ee===s.BYTE&&(fe=s.RG8I),ee===s.SHORT&&(fe=s.RG16I),ee===s.INT&&(fe=s.RG32I)),T===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),ee===s.UNSIGNED_INT&&(fe=s.RGB32UI),ee===s.BYTE&&(fe=s.RGB8I),ee===s.SHORT&&(fe=s.RGB16I),ee===s.INT&&(fe=s.RGB32I)),T===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(fe=s.RGBA32UI),ee===s.BYTE&&(fe=s.RGBA8I),ee===s.SHORT&&(fe=s.RGBA16I),ee===s.INT&&(fe=s.RGBA32I)),T===s.RGB&&(ee===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGB16_EXT),ee===s.SHORT&&Pe&&(fe=Pe.RGB16_SNORM_EXT),ee===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),T===s.RGBA){const he=be?Zl:yt.getTransfer(pe);ee===s.FLOAT&&(fe=s.RGBA32F),ee===s.HALF_FLOAT&&(fe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(fe=he===Pt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGBA16_EXT),ee===s.SHORT&&Pe&&(fe=Pe.RGBA16_SNORM_EXT),ee===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(I,T){let ee;return I?T===null||T===Oi||T===Zs?ee=s.DEPTH24_STENCIL8:T===_i?ee=s.DEPTH32F_STENCIL8:T===Ja&&(ee=s.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===Zs?ee=s.DEPTH_COMPONENT24:T===_i?ee=s.DEPTH_COMPONENT32F:T===Ja&&(ee=s.DEPTH_COMPONENT16),ee}function C(I,T){return N(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qt&&I.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function Y(I){const T=new WeakRef(I);r.get(I).__ref=T,E.add(T),R.register(I,T,T)}function k(I){const T=r.get(I).__ref;T!==void 0&&(E.delete(T),R.unregister(T))}function $(I){V(I.target)}function ie(I){re(I.target)}function V(I){I.removeEventListener("dispose",$),k(I),ce(I),I.isVideoTexture&&g.delete(I),I.isHTMLTexture&&_.delete(I)}function re(I){I.removeEventListener("dispose",ie),k(I),W(I)}function K(){for(const I of E){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?re(T):V(T))}E.clear(),_.clear()}function ce(I){const T=r.get(I);if(T.__webglInit===void 0)return;const ee=I.source,_e=M.get(ee);if(_e){const pe=_e[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&z(I),Object.keys(_e).length===0&&M.delete(ee)}r.remove(I)}function z(I){const T=r.get(I);s.deleteTexture(T.__webglTexture);const ee=I.source,_e=M.get(ee);delete _e[T.__cacheKey],c.memory.textures--}function W(I){const T=r.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ee=I.depthTexture;if(ee&&ee.renderTarget===I&&V(ee),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let be=0;be<T.__webglFramebuffer[pe].length;be++)s.deleteFramebuffer(T.__webglFramebuffer[pe][be]);else s.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)s.deleteFramebuffer(T.__webglFramebuffer[pe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const _e=I.textures;for(let pe=0,be=_e.length;pe<be;pe++){const Pe=r.get(_e[pe]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),c.memory.textures--),r.remove(_e[pe])}r.remove(I)}let q=0;function Z(){q=0}function O(){return q}function J(I){q=I}function ke(){const I=q;return I>=o.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),q+=1,I}function se(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ge(I,T){const ee=r.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){const _e=I.image;if(_e===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(ee,I,T);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+T)}function Ee(I,T){const ee=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Ot(ee,I,T);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+T)}function Fe(I,T){const ee=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Ot(ee,I,T);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+T)}function xe(I,T){const ee=r.get(I);if(I.version>0&&ee.__version!==I.version){_n(ee,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+T)}const Ge={[Pd]:s.REPEAT,[tr]:s.CLAMP_TO_EDGE,[Nd]:s.MIRRORED_REPEAT},St={[Qt]:s.NEAREST,[Wc]:s.NEAREST_MIPMAP_NEAREST,[Sm]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[W_]:s.LINEAR_MIPMAP_NEAREST,[Ks]:s.LINEAR_MIPMAP_LINEAR},et={[Y_]:s.NEVER,[a0]:s.ALWAYS,[$_]:s.LESS,[r0]:s.LEQUAL,[K_]:s.EQUAL,[s0]:s.GEQUAL,[Z_]:s.GREATER,[Q_]:s.NOTEQUAL};function wt(I,T){let ee=T.magFilter,_e=T.minFilter;if(T.type===_i&&T.format!==rr&&T.format!==er&&e.has("OES_texture_float_linear")===!1&&((ee!==Qt||_e!==Qt&&_e!==Wc)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Qt,_e=_e!==Qt&&_e!==Vn&&T.mipmaps.length>0?Wc:Qt),s.texParameteri(I,s.TEXTURE_WRAP_S,Ge[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ge[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ge[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,St[ee]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,St[_e]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==Sm&&T.minFilter!==Ks||T.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function bt(I,T){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",$),Y(T));const _e=T.source;let pe=M.get(_e);pe===void 0&&(pe={},M.set(_e,pe));const be=se(T);if(be!==I.__cacheKey){pe[be]===void 0&&(pe[be]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),pe[be].usedTimes++;const Pe=pe[I.__cacheKey];Pe!==void 0&&(pe[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&z(T)),I.__cacheKey=be,I.__webglTexture=pe[be].texture}return ee}function ft(I,T,ee){return Math.floor(Math.floor(I/ee)/T)}function tn(I,T,ee,_e){const be=I.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,ee,_e,T.data);else{be.sort((ze,B)=>ze.start-B.start);let Pe=0;for(let ze=1;ze<be.length;ze++){const B=be[Pe],de=be[ze],ve=B.start+B.count,Te=ft(de.start,T.width,4),De=ft(B.start,T.width,4);de.start<=ve+1&&Te===De&&ft(de.start+de.count-1,T.width,4)===Te?B.count=Math.max(B.count,de.start+de.count-B.start):(++Pe,be[Pe]=de)}be.length=Pe+1;const fe=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),Ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ze=0,B=be.length;ze<B;ze++){const de=be[ze],ve=Math.floor(de.start/4),Te=Math.ceil(de.count/4),De=ve%T.width,Ie=Math.floor(ve/T.width),nt=Te,me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,De,Ie,nt,me,ee,_e,T.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function Ot(I,T,ee){let _e=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_e=s.TEXTURE_3D);const pe=bt(I,T),be=T.source;t.bindTexture(_e,I.__webglTexture,s.TEXTURE0+ee);const Pe=r.get(be);if(be.version!==Pe.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const me=yt.getPrimaries(yt.workingColorSpace),ut=T.colorSpace===Pr?null:yt.getPrimaries(T.colorSpace),We=T.colorSpace===Pr||me===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let he=P(T.image,!1,o.maxTextureSize);he=Je(T,he);const Ae=l.convert(T.format,T.colorSpace),ze=l.convert(T.type);let B=D(T.internalFormat,Ae,ze,T.normalized,T.colorSpace,T.isVideoTexture);wt(_e,T);let de;const ve=T.mipmaps,Te=T.isVideoTexture!==!0,De=Pe.__version===void 0||pe===!0,Ie=be.dataReady,nt=C(T,he);if(T.isDepthTexture)B=y(T.format===er,T.type),De&&(Te?t.texStorage2D(s.TEXTURE_2D,1,B,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,B,he.width,he.height,0,Ae,ze,null));else if(T.isDataTexture)if(ve.length>0){Te&&De&&t.texStorage2D(s.TEXTURE_2D,nt,B,ve[0].width,ve[0].height);for(let me=0,ut=ve.length;me<ut;me++)de=ve[me],Te?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,de.width,de.height,Ae,ze,de.data):t.texImage2D(s.TEXTURE_2D,me,B,de.width,de.height,0,Ae,ze,de.data);T.generateMipmaps=!1}else Te?(De&&t.texStorage2D(s.TEXTURE_2D,nt,B,he.width,he.height),Ie&&tn(T,he,Ae,ze)):t.texImage2D(s.TEXTURE_2D,0,B,he.width,he.height,0,Ae,ze,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,B,ve[0].width,ve[0].height,he.depth);for(let me=0,ut=ve.length;me<ut;me++)if(de=ve[me],T.format!==Fi)if(Ae!==null)if(Te){if(Ie)if(T.layerUpdates.size>0){const We=Qm(de.width,de.height,T.format,T.type);for(const Ue of T.layerUpdates){const ot=de.data.subarray(Ue*We/de.data.BYTES_PER_ELEMENT,(Ue+1)*We/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Ue,de.width,de.height,1,Ae,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,de.width,de.height,he.depth,Ae,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,B,de.width,de.height,he.depth,0,de.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,de.width,de.height,he.depth,Ae,ze,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,B,de.width,de.height,he.depth,0,Ae,ze,de.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(s.TEXTURE_2D,nt,B,ve[0].width,ve[0].height);for(let me=0,ut=ve.length;me<ut;me++)de=ve[me],T.format!==Fi?Ae!==null?Te?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,de.width,de.height,Ae,de.data):t.compressedTexImage2D(s.TEXTURE_2D,me,B,de.width,de.height,0,de.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,de.width,de.height,Ae,ze,de.data):t.texImage2D(s.TEXTURE_2D,me,B,de.width,de.height,0,Ae,ze,de.data)}else if(T.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,B,he.width,he.height,he.depth),Ie)if(T.layerUpdates.size>0){const me=Qm(he.width,he.height,T.format,T.type);for(const ut of T.layerUpdates){const We=he.data.subarray(ut*me/he.data.BYTES_PER_ELEMENT,(ut+1)*me/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,he.width,he.height,1,Ae,ze,We)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,ze,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,he.width,he.height,he.depth,0,Ae,ze,he.data);else if(T.isData3DTexture)Te?(De&&t.texStorage3D(s.TEXTURE_3D,nt,B,he.width,he.height,he.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,ze,he.data)):t.texImage3D(s.TEXTURE_3D,0,B,he.width,he.height,he.depth,0,Ae,ze,he.data);else if(T.isFramebufferTexture){if(De)if(Te)t.texStorage2D(s.TEXTURE_2D,nt,B,he.width,he.height);else{let me=he.width,ut=he.height;for(let We=0;We<nt;We++)t.texImage2D(s.TEXTURE_2D,We,B,me,ut,0,Ae,ze,null),me>>=1,ut>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const me=s.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==me){me.appendChild(he),_.add(T),me.onpaint=ot=>{const kt=ot.changedElements;for(const Sn of _)kt.includes(Sn.image)&&(Sn.needsUpdate=!0)},me.requestPaint();return}let ut;try{ut=me.getElementImageDefaultSize(he)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;me.requestPaint();return}const We=Math.ceil(ut.width),Ue=Math.ceil(ut.height);if(We===0||Ue===0)return;(De||I.__width!==We||I.__height!==Ue)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,We,Ue,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=We,I.__height=Ue),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,he,{width:We,height:Ue}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Te&&De){const me=st(ve[0]);t.texStorage2D(s.TEXTURE_2D,nt,B,me.width,me.height)}for(let me=0,ut=ve.length;me<ut;me++)de=ve[me],Te?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae,ze,de):t.texImage2D(s.TEXTURE_2D,me,B,Ae,ze,de);T.generateMipmaps=!1}else if(Te){if(De){const me=st(he);t.texStorage2D(s.TEXTURE_2D,nt,B,me.width,me.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,ze,he)}else t.texImage2D(s.TEXTURE_2D,0,B,Ae,ze,he);N(T)&&T.mipmapsAutoUpdate===!0&&L(_e),Pe.__version=be.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _n(I,T,ee){if(T.image.length!==6)return;const _e=bt(I,T),pe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ee);const be=r.get(pe);if(pe.version!==be.__version||_e===!0){t.activeTexture(s.TEXTURE0+ee);const Pe=yt.getPrimaries(yt.workingColorSpace),fe=T.colorSpace===Pr?null:yt.getPrimaries(T.colorSpace),he=T.colorSpace===Pr||Pe===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,ze=T.image[0]&&T.image[0].isDataTexture,B=[];for(let Ue=0;Ue<6;Ue++)!Ae&&!ze?B[Ue]=P(T.image[Ue],!0,o.maxCubemapSize):B[Ue]=ze?T.image[Ue].image:T.image[Ue],B[Ue]=Je(T,B[Ue]);const de=B[0],ve=l.convert(T.format,T.colorSpace),Te=l.convert(T.type);let De=D(T.internalFormat,ve,Te,T.normalized,T.colorSpace);const Ie=T.isVideoTexture!==!0,nt=be.__version===void 0||_e===!0,me=pe.dataReady;let ut=C(T,de);wt(s.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(De=y(T.format===er,T.type),nt)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,de.width,de.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,de.width,de.height,0,ve,Te,null)}else if(Ae){Ie&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,De,de.width,de.height);for(let Ue=0;Ue<6;Ue++){We=B[Ue].mipmaps;for(let ot=0;ot<We.length;ot++){const kt=We[ot];T.format!==Fi?ve!==null?Ie?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,0,0,kt.width,kt.height,ve,kt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,De,kt.width,kt.height,0,kt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,0,0,kt.width,kt.height,ve,Te,kt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,De,kt.width,kt.height,0,ve,Te,kt.data)}}}else{if(We=T.mipmaps,Ie&&nt){We.length>0&&ut++;const Ue=st(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,De,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ze){Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,B[Ue].width,B[Ue].height,ve,Te,B[Ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,B[Ue].width,B[Ue].height,0,ve,Te,B[Ue].data);for(let ot=0;ot<We.length;ot++){const Sn=We[ot].image[Ue].image;Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,0,0,Sn.width,Sn.height,ve,Te,Sn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,De,Sn.width,Sn.height,0,ve,Te,Sn.data)}}else{Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ve,Te,B[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,ve,Te,B[Ue]);for(let ot=0;ot<We.length;ot++){const kt=We[ot];Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,0,0,ve,Te,kt.image[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,De,ve,Te,kt.image[Ue])}}}N(T)&&T.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),be.__version=pe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Dt(I,T,ee,_e,pe,be){const Pe=l.convert(ee.format,ee.colorSpace),fe=l.convert(ee.type),he=D(ee.internalFormat,Pe,fe,ee.normalized,ee.colorSpace),Ae=r.get(T),ze=r.get(ee);if(ze.__renderTarget=T,!Ae.__hasExternalTextures){const B=Math.max(1,T.width>>be),de=Math.max(1,T.height>>be);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,be,he,B,de,T.depth,0,Pe,fe,null):t.texImage2D(pe,be,he,B,de,0,Pe,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Ce(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,pe,ze.__webglTexture,0,Nt(T)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,pe,ze.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Cn(I,T,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const _e=T.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,be=y(T.stencilBuffer,pe),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ce(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(T),be,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(T),be,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,be,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,I)}else{const _e=T.textures;for(let pe=0;pe<_e.length;pe++){const be=_e[pe],Pe=l.convert(be.format,be.colorSpace),fe=l.convert(be.type),he=D(be.internalFormat,Pe,fe,be.normalized,be.colorSpace);Ce(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(T),he,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(T),he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(I,T,ee){const _e=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=r.get(T.depthTexture);pe.__renderTarget=T;const be=_e?T.depthTexture.image[0]:T.depthTexture.image;(!pe.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),_e?xe(T.depthTexture,0):ge(T.depthTexture,0);const Pe=pe.__webglTexture,fe=Nt(T),he=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+ee:s.TEXTURE_2D,Ae=T.depthTexture.format===er?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===rr)Ce(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,he,Pe,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,he,Pe,0);else if(T.depthTexture.format===er)Ce(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,he,Pe,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,he,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(I){const T=r.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const _e=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_e){const pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=_e}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let _e=0;_e<6;_e++)Xt(T.__webglFramebuffer[_e],I,_e);else I.texture.mipmaps.length>0?Xt(T.__webglFramebuffer[0],I,0):Xt(T.__webglFramebuffer,I,0);else if(ee){T.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[_e]),T.__webglDepthbuffer[_e]===void 0)T.__webglDepthbuffer[_e]=s.createRenderbuffer(),Cn(T.__webglDepthbuffer[_e],I,!1);else{const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Cn(T.__webglDepthbuffer,I,!1);else{const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function yn(I,T,ee){const _e=r.get(I);T!==void 0&&Dt(_e.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&nn(I)}function Pn(I){const T=I.texture,ee=r.get(I),_e=r.get(T);I.addEventListener("dispose",ie),Y(I);const pe=I.textures,be=I.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=T.version,c.memory.textures++),be){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let he=0;he<T.mipmaps.length;he++)ee.__webglFramebuffer[fe][he]=s.createFramebuffer()}else ee.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let fe=0,he=pe.length;fe<he;fe++){const Ae=r.get(pe[fe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),c.memory.textures++)}if(I.samples>0&&Ce(I)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){const he=pe[fe];ee.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Ae=l.convert(he.format,he.colorSpace),ze=l.convert(he.type),B=D(he.internalFormat,Ae,ze,he.normalized,he.colorSpace,I.isXRRenderTarget===!0),de=Nt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,de,B,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),Cn(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),wt(s.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Dt(ee.__webglFramebuffer[fe][he],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else Dt(ee.__webglFramebuffer[fe],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);N(T)?L(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let fe=0,he=pe.length;fe<he;fe++){const Ae=pe[fe],ze=r.get(Ae);let B=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,ze.__webglTexture),wt(B,Ae),Dt(ee.__webglFramebuffer,I,Ae,s.COLOR_ATTACHMENT0+fe,B,0),N(Ae)&&L(B)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,_e.__webglTexture),wt(fe,T),T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Dt(ee.__webglFramebuffer[he],I,T,s.COLOR_ATTACHMENT0,fe,he);else Dt(ee.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,fe,0);N(T)?L(fe):T.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&nn(I)}function X(I){const T=I.textures;for(let ee=0,_e=T.length;ee<_e;ee++){const pe=T[ee];if(N(pe)&&pe.mipmapsAutoUpdate===!0){const be=F(I),Pe=r.get(pe).__webglTexture;t.bindTexture(be,Pe),L(be),t.unbindTexture()}}}const Nn=[];function It(I){if(I.samples>0){if(Ce(I)===!1){const T=I.textures,ee=I.width,_e=I.height;let pe=s.COLOR_BUFFER_BIT;const be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(I),fe=T.length>1;if(fe)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const ze=r.get(T[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,ee,_e,0,0,ee,_e,pe,s.NEAREST),f===!0&&(Nn.length=0,Nn.push(s.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Nn.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const ze=r.get(T[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&f){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Nt(I){return Math.min(o.maxSamples,I.samples)}function Ce(I){const T=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Yt(I){const T=c.render.frame;g.get(I)!==T&&(g.set(I,T),I.update())}function Je(I,T){const ee=I.colorSpace,_e=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==Kl&&ee!==Pr&&(yt.getTransfer(ee)===Pt?(_e!==Fi||pe!==Zn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",ee)),T}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=ke,this.resetTextureUnits=Z,this.getTextureUnits=O,this.setTextureUnits=J,this.setTexture2D=ge,this.setTexture2DArray=Ee,this.setTexture3D=Fe,this.setTextureCube=xe,this.rebindTextures=yn,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ce,this.dispose=K}function Iw(s,e){function t(r,o=Pr){let l;const c=yt.getTransfer(o);if(r===Zn)return s.UNSIGNED_BYTE;if(r===_f)return s.UNSIGNED_SHORT_4_4_4_4;if(r===yf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Jg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===e0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Zg)return s.BYTE;if(r===Qg)return s.SHORT;if(r===Ja)return s.UNSIGNED_SHORT;if(r===xf)return s.INT;if(r===Oi)return s.UNSIGNED_INT;if(r===_i)return s.FLOAT;if(r===ki)return s.HALF_FLOAT;if(r===t0)return s.ALPHA;if(r===n0)return s.RGB;if(r===Fi)return s.RGBA;if(r===rr)return s.DEPTH_COMPONENT;if(r===er)return s.DEPTH_STENCIL;if(r===i0)return s.RED;if(r===Sf)return s.RED_INTEGER;if(r===ss)return s.RG;if(r===Mf)return s.RG_INTEGER;if(r===Ef)return s.RGBA_INTEGER;if(r===Vl||r===Wl||r===Xl||r===jl)if(c===Pt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Vl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Vl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ld||r===Dd||r===Id||r===Fd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Ld)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Id)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Fd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ud||r===Od||r===kd||r===Bd||r===zd||r===Yl||r===Hd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Ud||r===Od)return c===Pt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===kd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Bd)return l.COMPRESSED_R11_EAC;if(r===zd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Yl)return l.COMPRESSED_RG11_EAC;if(r===Hd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Gd||r===Vd||r===Wd||r===Xd||r===jd||r===qd||r===Yd||r===$d||r===Kd||r===Zd||r===Qd||r===Jd||r===ef||r===tf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Gd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===jd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$d)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ef)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===tf)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nf||r===rf||r===sf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===nf)return c===Pt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===af||r===of||r===$l||r===lf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===af)return l.COMPRESSED_RED_RGTC1_EXT;if(r===of)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$l)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zs?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const Fw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uw=`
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

}`;class Ow{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new v0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new as({vertexShader:Fw,fragmentShader:Uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sr(new su(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kw extends us{constructor(e,t){super();const r=this;let o=null,l=1,c=null,h="local-floor",f=1,p=null,g=null,_=null,x=null,M=null,E=null;const R=typeof XRWebGLBinding<"u",v=new Ow,S={},P=t.getContextAttributes();let N=null,L=null;const F=[],D=[],y=new gt;let C=null,Y=null;const k=new oi;k.viewport=new Ht;const $=new oi;$.viewport=new Ht;const ie=[k,$],V=new Xy;let re=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=F[se];return ge===void 0&&(ge=new td,F[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=F[se];return ge===void 0&&(ge=new td,F[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=F[se];return ge===void 0&&(ge=new td,F[se]=ge),ge.getHandSpace()};function ce(se){const ge=D.indexOf(se.inputSource);if(ge===-1)return;const Ee=F[ge];Ee!==void 0&&(Ee.update(se.inputSource,se.frame,p||c),Ee.dispatchEvent({type:se.type,data:se.inputSource}))}function z(){o.removeEventListener("select",ce),o.removeEventListener("selectstart",ce),o.removeEventListener("selectend",ce),o.removeEventListener("squeeze",ce),o.removeEventListener("squeezestart",ce),o.removeEventListener("squeezeend",ce),o.removeEventListener("end",z),o.removeEventListener("inputsourceschange",W);for(let se=0;se<F.length;se++){const ge=D[se];ge!==null&&(D[se]=null,F[se].disconnect(ge))}re=null,K=null,v.reset();for(const se in S)delete S[se];if(e.setRenderTarget(N),M=null,x=null,_=null,o=null,L=null,ke.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(y.width,y.height,!1),Y!==null){const se=Y.camera;se.fov=Y.fov,se.zoom=Y.zoom,se.updateProjectionMatrix(),Y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){l=se,r.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){h=se,r.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(se){p=se},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(o,t)),_},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(se){if(o=se,o!==null){if(N=e.getRenderTarget(),o.addEventListener("select",ce),o.addEventListener("selectstart",ce),o.addEventListener("selectend",ce),o.addEventListener("squeeze",ce),o.addEventListener("squeezestart",ce),o.addEventListener("squeezeend",ce),o.addEventListener("end",z),o.addEventListener("inputsourceschange",W),P.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(y),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Fe=null,xe=null;P.depth&&(xe=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=P.stencil?er:rr,Fe=P.stencil?Zs:Oi);const Ge={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};_=this.getBinding(),x=_.createProjectionLayer(Ge),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new Ui(x.textureWidth,x.textureHeight,{format:Fi,type:Zn,depthTexture:new Qs(x.textureWidth,x.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const Ee={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Ui(M.framebufferWidth,M.framebufferHeight,{format:Fi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(f),p=null,c=await o.requestReferenceSpace(h),ke.setContext(o),ke.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(se){for(let ge=0;ge<se.removed.length;ge++){const Ee=se.removed[ge],Fe=D.indexOf(Ee);Fe>=0&&(D[Fe]=null,F[Fe].disconnect(Ee))}for(let ge=0;ge<se.added.length;ge++){const Ee=se.added[ge];let Fe=D.indexOf(Ee);if(Fe===-1){for(let Ge=0;Ge<F.length;Ge++)if(Ge>=D.length){D.push(Ee),Fe=Ge;break}else if(D[Ge]===null){D[Ge]=Ee,Fe=Ge;break}if(Fe===-1)break}const xe=F[Fe];xe&&xe.connect(Ee)}}function q(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(o===null)return;let ge=se.near,Ee=se.far;v.texture!==null&&(v.depthNear>0&&(ge=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),V.near=$.near=k.near=ge,V.far=$.far=k.far=Ee,(re!==V.near||K!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),re=V.near,K=V.far),V.layers.mask=se.layers.mask|6,k.layers.mask=V.layers.mask&-5,$.layers.mask=V.layers.mask&-3;const Fe=se.parent,xe=V.cameras;q(V,Fe);for(let Ge=0;Ge<xe.length;Ge++)q(xe[Ge],Fe);V.projectionMatrix.copy(k.projectionMatrix),V.projectionMatrixInverse.copy(k.projectionMatrixInverse),Y===null&&se.isPerspectiveCamera&&(Y={camera:se,fov:se.fov,zoom:se.zoom}),Z(se,V,Fe)};function Z(se,ge,Ee){Ee===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(Ee.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=cf*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(x===null&&M===null))return f},this.setFoveation=function(se){f=se,x!==null&&(x.fixedFoveation=se),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(se){return S[se]};let O=null;function J(se,ge){if(g=ge.getViewerPose(p||c),E=ge,g!==null){const Ee=g.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let Fe=!1;Ee.length!==V.cameras.length&&(V.cameras.length=0,Fe=!0);for(let et=0;et<Ee.length;et++){const wt=Ee[et];let bt=null;if(M!==null)bt=M.getViewport(wt);else{const tn=_.getViewSubImage(x,wt);bt=tn.viewport,et===0&&(e.setRenderTargetTextures(L,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(L))}let ft=ie[et];ft===void 0&&(ft=new oi,ft.layers.enable(et),ft.viewport=new Ht,ie[et]=ft),ft.matrix.fromArray(wt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(wt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(bt.x,bt.y,bt.width,bt.height),et===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Fe===!0&&V.cameras.push(ft)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){_=r.getBinding();const et=_.getDepthInformation(Ee[0]);et&&et.isValid&&et.texture&&v.init(et,o.renderState)}if(xe&&xe.includes("camera-access")&&R){e.state.unbindTexture(),_=r.getBinding();for(let et=0;et<Ee.length;et++){const wt=Ee[et].camera;if(wt){let bt=S[wt];bt||(bt=new v0,S[wt]=bt);const ft=_.getCameraImage(wt);bt.sourceTexture=ft}}}}for(let Ee=0;Ee<F.length;Ee++){const Fe=D[Ee],xe=F[Ee];Fe!==null&&xe!==void 0&&xe.update(Fe,ge,p||c)}O&&O(se,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),E=null}const ke=new M0;ke.setAnimationLoop(J),this.setAnimationLoop=function(se){O=se},this.dispose=function(){}}}const Bw=new Wt,D0=new ct;D0.set(-1,0,0,0,1,0,0,0,1);function zw(s,e){function t(v,S){v.matrixAutoUpdate===!0&&v.updateMatrix(),S.value.copy(v.matrix)}function r(v,S){S.color.getRGB(v.fogColor.value,x0(s)),S.isFog?(v.fogNear.value=S.near,v.fogFar.value=S.far):S.isFogExp2&&(v.fogDensity.value=S.density)}function o(v,S,P,N,L){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(v,S):S.isMeshLambertMaterial?(l(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(v,S),_(v,S)):S.isMeshPhongMaterial?(l(v,S),g(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(v,S),x(v,S),S.isMeshPhysicalMaterial&&M(v,S,L)):S.isMeshMatcapMaterial?(l(v,S),E(v,S)):S.isMeshDepthMaterial?l(v,S):S.isMeshDistanceMaterial?(l(v,S),R(v,S)):S.isMeshNormalMaterial?l(v,S):S.isLineBasicMaterial?(c(v,S),S.isLineDashedMaterial&&h(v,S)):S.isPointsMaterial?f(v,S,P,N):S.isSpriteMaterial?p(v,S):S.isShadowMaterial?(v.color.value.copy(S.color),v.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(v,S){v.opacity.value=S.opacity,S.color&&v.diffuse.value.copy(S.color),S.emissive&&v.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.bumpMap&&(v.bumpMap.value=S.bumpMap,t(S.bumpMap,v.bumpMapTransform),v.bumpScale.value=S.bumpScale,S.side===Wn&&(v.bumpScale.value*=-1)),S.normalMap&&(v.normalMap.value=S.normalMap,t(S.normalMap,v.normalMapTransform),v.normalScale.value.copy(S.normalScale),S.side===Wn&&v.normalScale.value.negate()),S.displacementMap&&(v.displacementMap.value=S.displacementMap,t(S.displacementMap,v.displacementMapTransform),v.displacementScale.value=S.displacementScale,v.displacementBias.value=S.displacementBias),S.emissiveMap&&(v.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,v.emissiveMapTransform)),S.specularMap&&(v.specularMap.value=S.specularMap,t(S.specularMap,v.specularMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest);const P=e.get(S),N=P.envMap,L=P.envMapRotation;N&&(v.envMap.value=N,v.envMapRotation.value.setFromMatrix4(Bw.makeRotationFromEuler(L)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(D0),v.reflectivity.value=S.reflectivity,v.ior.value=S.ior,v.refractionRatio.value=S.refractionRatio),S.lightMap&&(v.lightMap.value=S.lightMap,v.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,v.lightMapTransform)),S.aoMap&&(v.aoMap.value=S.aoMap,v.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,v.aoMapTransform))}function c(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform))}function h(v,S){v.dashSize.value=S.dashSize,v.totalSize.value=S.dashSize+S.gapSize,v.scale.value=S.scale}function f(v,S,P,N){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.size.value=S.size*P,v.scale.value=N*.5,S.map&&(v.map.value=S.map,t(S.map,v.uvTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function p(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.rotation.value=S.rotation,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function g(v,S){v.specular.value.copy(S.specular),v.shininess.value=Math.max(S.shininess,1e-4)}function _(v,S){S.gradientMap&&(v.gradientMap.value=S.gradientMap)}function x(v,S){v.metalness.value=S.metalness,S.metalnessMap&&(v.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,v.metalnessMapTransform)),v.roughness.value=S.roughness,S.roughnessMap&&(v.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,v.roughnessMapTransform)),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)}function M(v,S,P){v.ior.value=S.ior,S.diffuseRoughness>0&&(v.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),S.sheen>0&&(v.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),v.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(v.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,v.sheenColorMapTransform)),S.sheenRoughnessMap&&(v.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,v.sheenRoughnessMapTransform))),S.clearcoat>0&&(v.clearcoat.value=S.clearcoat,v.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(v.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,v.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(v.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Wn&&v.clearcoatNormalScale.value.negate())),S.dispersion>0&&(v.dispersion.value=S.dispersion),S.retroreflectivity>0&&(v.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(v.iridescence.value=S.iridescence,v.iridescenceIOR.value=S.iridescenceIOR,v.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(v.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,v.iridescenceMapTransform)),S.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),S.transmission>0&&(v.transmission.value=S.transmission,v.transmissionSamplerMap.value=P.texture,v.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(v.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,v.transmissionMapTransform)),v.thickness.value=S.thickness,S.thicknessMap&&(v.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=S.attenuationDistance,v.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(v.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(v.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=S.specularIntensity,v.specularColor.value.copy(S.specularColor),S.specularColorMap&&(v.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,v.specularColorMapTransform)),S.specularIntensityMap&&(v.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,S){S.matcap&&(v.matcap.value=S.matcap)}function R(v,S){const P=e.get(S).light;v.referencePosition.value.setFromMatrixPosition(P.matrixWorld),v.nearDistance.value=P.shadow.camera.near,v.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Hw(s,e,t,r){let o={},l={};function c(P,N){const L=N.program;r.uniformBlockBinding(P,L,o[P.id])}function h(P,N){let L=o[P.id];L===void 0&&(E(P),L=f(P),o[P.id]=L,P.addEventListener("dispose",v));const F=N.program;r.updateUBOMapping(P,F);const D=e.render.frame;l[P.id]!==D&&(p(P),l[P.id]=D)}function f(P){const N=s.createBuffer(),L=P.__size,F=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,L,F),s.bindBuffer(s.UNIFORM_BUFFER,null),N}function p(P){const N=o[P.id],L=P.uniforms,F=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let D=0,y=L.length;D<y;D++){const C=L[D];if(Array.isArray(C))for(let Y=0,k=C.length;Y<k;Y++)g(C[Y],D,Y,F);else g(C,D,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(P,N,L,F){if(x(P,N,L,F)===!0){const D=P.__offset,y=P.value;if(Array.isArray(y)){let C=0;for(let Y=0;Y<y.length;Y++){const k=y[Y],$=R(k,!0);_(k,P.__data,C),C+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,D,P.__data)}}function _(P,N,L){typeof P=="number"||typeof P=="boolean"?N[L]=P:P.isMatrix3?(N[L]=P.elements[0],N[L+1]=P.elements[1],N[L+2]=P.elements[2],N[L+3]=0,N[L+4]=P.elements[3],N[L+5]=P.elements[4],N[L+6]=P.elements[5],N[L+7]=0,N[L+8]=P.elements[6],N[L+9]=P.elements[7],N[L+10]=P.elements[8],N[L+11]=0):ArrayBuffer.isView(P)?N.set(P.subarray(0,N.length-L),L):P.toArray(N,L)}function x(P,N,L,F){const D=P.value,y=N+"_"+L;if(Array.isArray(D)){F[y]===void 0&&(F[y]=[]);const C=F[y];let Y=!1;for(let k=0;k<D.length;k++)M(D[k],C,k)===!0&&(Y=!0);return Y}return M(D,F,y)}function M(P,N,L){if(N[L]===void 0)return typeof P=="number"||typeof P=="boolean"?N[L]=P:ArrayBuffer.isView(P)?N[L]=P.slice():N[L]=P.clone(),!0;{const F=N[L];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return N[L]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(F.equals(P)===!1)return F.copy(P),!0}}return!1}function E(P){const N=P.uniforms;let L=0;const F=16;for(let y=0,C=N.length;y<C;y++){const Y=Array.isArray(N[y])?N[y]:[N[y]];for(let k=0,$=Y.length;k<$;k++){const ie=Y[k],V=Array.isArray(ie.value)?ie.value:[ie.value],re=Array.isArray(N[y])||Array.isArray(ie.value);let K=L;for(let z=0,W=V.length;z<W;z++){const q=V[z],Z=R(q,re),O=L%F,J=O%Z.boundary,ke=O+J;L+=J,ke!==0&&F-ke<Z.storage&&(L+=F-ke),z===0&&(K=L),L+=Z.storage}const ce=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new ce((L-K)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=K}}const D=L%F;return D>0&&(L+=F-D),P.__size=L,P.__cache={},this}function R(P,N){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=16,L.storage=48):P.isMatrix4?(L.boundary=16,L.storage=64):P.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(L.boundary=16,L.storage=P.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",P),N===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function v(P){const N=P.target;N.removeEventListener("dispose",v),s.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function S(){for(const P in o)s.deleteBuffer(o[P]);o={},l={}}return{bind:c,update:h,dispose:S}}const Gw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function Vw(){return Di===null&&(Di=new Py(Gw,16,16,ss,ki),Di.name="DFG_LUT",Di.minFilter=Vn,Di.magFilter=Vn,Di.wrapS=tr,Di.wrapT=tr,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class Ww{constructor(e={}){const{canvas:t=ty(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1,outputBufferType:M=Zn}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=c;const R=M,v=new Set([Ef,Mf,Sf]),S=new Set([Zn,Oi,Ja,Zs,_f,yf]),P=new Uint32Array(4),N=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]};let F=null,D=null;const y=[],C=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let $=!1,ie=null,V=null,re=null,K=null;this._outputColorSpace=ai;let ce=0,z=0,W=null,q=-1,Z=null;const O=new Ht,J=new Ht;let ke=null;const se=new xt(0);let ge=0,Ee=t.width,Fe=t.height,xe=1,Ge=null,St=null;const et=new Ht(0,0,Ee,Fe),wt=new Ht(0,0,Ee,Fe);let bt=!1;const ft=new to,tn=new Af;let Ot=!1,_n=!1;const Dt=new Wt,Cn=new le,Xt=new Ht,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yn=!1;function Pn(){return W===null?xe:1}let X=r;function Nn(A,H){return t.getContext(A,H)}let It,Nt,Ce,Yt,Je,st,I,T,ee,_e,pe,be,Pe,fe,he,Ae,ze,B,de,ve,Te,De,Ie;try{const A={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vf}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),X===null){const H="webgl2";if(X=Nn(H,A),X===null)throw Nn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Rt("WebGLRenderer: "+A.message),A}function nt(){It=new qE(X),It.init(),Te=new Iw(X,It),Nt=new UE(X,It,e,Te),Ce=new Lw(X,It),Nt.reversedDepthBuffer&&x&&Ce.buffers.depth.setReversed(!0),V=X.createFramebuffer(),re=X.createFramebuffer(),K=X.createFramebuffer(),Yt=new KE(X),Je=new xw,st=new Dw(X,It,Ce,Je,Nt,Te,Yt),I=new jE(k),T=new Yy(X),De=new IE(X,T),ee=new YE(X,T,Yt,De),_e=new QE(X,ee,T,De,Yt),B=new ZE(X,Nt,st),he=new OE(Je),pe=new vw(k,I,It,Nt,De,he),be=new zw(k,Je),Pe=new yw,fe=new Aw(It),ze=new DE(k,I,Ce,_e,E,f),Ae=new Nw(k,_e,Nt),Ie=new Hw(X,Yt,Nt,Ce),de=new FE(X,It,Yt),ve=new $E(X,It,Yt),Yt.programs=pe.programs,k.capabilities=Nt,k.extensions=It,k.properties=Je,k.renderLists=Pe,k.shadowMap=Ae,k.state=Ce,k.info=Yt}R!==Zn&&(Y=new e1(R,t.width,t.height,h,o,l));const me=new kw(k,X);this.xr=me,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=It.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=It.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A===void 0||A===xe||(xe=A,this.setSize(Ee,Fe,!1))},this.getSize=function(A){return A.set(Ee,Fe)},this.setSize=function(A,H,ae=!0){if(me.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=A,Fe=H,t.width=Math.floor(A*xe),t.height=Math.floor(H*xe),ae===!0&&(t.style.width=A+"px",t.style.height=H+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Ee*xe,Fe*xe).floor()},this.setDrawingBufferSize=function(A,H,ae){Ee=A,Fe=H,xe=ae,t.width=Math.floor(A*ae),t.height=Math.floor(H*ae),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(R===Zn){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,H,ae,te){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,H,ae,te),Ce.viewport(O.copy(et).multiplyScalar(Pn()).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,H,ae,te){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,H,ae,te),Ce.scissor(J.copy(wt).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(A){Ce.setScissorTest(bt=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ae=!0){let te=0;if(A){let Q=!1;if(W!==null){const Ne=W.texture.format;Q=v.has(Ne)}if(Q){const Ne=W.texture.type,Xe=S.has(Ne),Le=ze.getClearColor(),Oe=ze.getClearAlpha(),Qe=Le.r,tt=Le.g,dt=Le.b;Xe?(P[0]=Qe,P[1]=tt,P[2]=dt,P[3]=Oe,X.clearBufferuiv(X.COLOR,0,P)):(N[0]=Qe,N[1]=tt,N[2]=dt,N[3]=Oe,X.clearBufferiv(X.COLOR,0,N))}else te|=X.COLOR_BUFFER_BIT}H&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),ie=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Y!==null&&Y.dispose(),ze.dispose(),Pe.dispose(),fe.dispose(),st.dispose(),Je.dispose(),I.dispose(),_e.dispose(),ee.dispose(),De.dispose(),Ie.dispose(),pe.dispose(),me.dispose(),me.removeEventListener("sessionstart",oo),me.removeEventListener("sessionend",Ei),wi.stop()};function ut(A){A.preventDefault(),wm("WebGLRenderer: Context Lost."),$=!0}function We(){wm("WebGLRenderer: Context Restored."),$=!1;const A=Yt.autoReset,H=Ae.enabled,ae=Ae.autoUpdate,te=Ae.needsUpdate,Q=Ae.type;nt(),Yt.autoReset=A,Ae.enabled=H,Ae.autoUpdate=ae,Ae.needsUpdate=te,Ae.type=Q}function Ue(A){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){const H=A.target;H.removeEventListener("dispose",ot),kt(H)}function kt(A){Sn(A),Je.remove(A)}function Sn(A){const H=Je.get(A).programs;H!==void 0&&(H.forEach(function(ae){pe.releaseProgram(ae)}),(A.isShaderMaterial||A.isNodeMaterial)&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ae,te,Q,Ne){H===null&&(H=nn);const Xe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Le=la(A,H,ae,te,Q);Ce.setMaterial(te,Xe);let Oe=ae.index,Qe=1;if(te.wireframe===!0){if(Oe=ee.getWireframeAttribute(ae),Oe===void 0)return;Qe=2}const tt=ae.drawRange,dt=ae.attributes.position;let Ye=tt.start*Qe,ht=(tt.start+tt.count)*Qe;Ne!==null&&(Ye=Math.max(Ye,Ne.start*Qe),ht=Math.min(ht,(Ne.start+Ne.count)*Qe)),Oe!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,Oe.count)):dt!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,dt.count));const Ft=ht-Ye;if(Ft<0||Ft===1/0)return;De.setup(Q,te,Le,ae,Oe);let Ct,At=de;if(Oe!==null&&(Ct=T.get(Oe),At=ve,At.setIndex(Ct)),Q.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*Pn()),At.setMode(X.LINES)):At.setMode(X.TRIANGLES);else if(Q.isLine){let $t=te.linewidth;$t===void 0&&($t=1),Ce.setLineWidth($t*Pn()),Q.isLineSegments?At.setMode(X.LINES):Q.isLineLoop?At.setMode(X.LINE_LOOP):At.setMode(X.LINE_STRIP)}else Q.isPoints?At.setMode(X.POINTS):Q.isSprite&&At.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(It.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const $t=Q._multiDrawStarts,je=Q._multiDrawCounts,on=Q._multiDrawCount,Ke=Oe?T.get(Oe).bytesPerElement:1,Ti=Je.get(te).currentProgram.getUniforms();for(let ln=0;ln<on;ln++)Ti.setValue(X,"_gl_DrawID",ln),At.render($t[ln]/Ke,je[ln])}else if(Q.isInstancedMesh)At.renderInstances(Ye,Ft,Q.count);else if(ae.isInstancedBufferGeometry){const $t=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,je=Math.min(ae.instanceCount,$t);At.renderInstances(Ye,Ft,je)}else At.render(Ye,Ft)};function cs(A,H,ae,te){ie!==null&&A.isNodeMaterial&&ie.setObject(te,A),Ot===!0&&he.setState(A,ae,!1),A.transparent===!0&&A.side===Ji&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,Or(A,H,te),A.side=is,A.needsUpdate=!0,Or(A,H,te),A.side=Ji):Or(A,H,te)}this.compile=function(A,H,ae=null){ae===null&&(ae=A),ie!==null&&ie.renderStart(A,H,ae),D=fe.get(ae),D.init(H),C.push(D),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(D.pushLight(Q),Q.castShadow&&D.pushShadow(Q))}),A!==ae&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(D.pushLight(Q),Q.castShadow&&D.pushShadow(Q))}),D.setupLights(),ie!==null&&ie.updateLights(D.state.lightsArray),_n=this.localClippingEnabled,Ot=he.init(this.clippingPlanes,_n),Ot===!0&&he.setGlobalState(this.clippingPlanes,H),ie!==null&&Ae.render(D.state.shadowsArray,ae,H);const te=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ne=Q.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){const Le=Ne[Xe];cs(Le,ae,H,Q),te.add(Le)}else cs(Ne,ae,H,Q),te.add(Ne)}),D=C.pop(),ie!==null&&ie.renderEnd(),te},this.compileAsync=function(A,H,ae=null){const te=this.compile(A,H,ae);return new Promise(Q=>{function Ne(){if(te.forEach(function(Xe){const Oe=Je.get(Xe).currentProgram;(Oe===void 0||Oe.isReady())&&te.delete(Xe)}),te.size===0){Q(A);return}setTimeout(Ne,10)}It.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ra=null;function lu(A){ra&&ra(A)}function oo(){wi.stop()}function Ei(){wi.start()}const wi=new M0;wi.setAnimationLoop(lu),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){ra=A,me.setAnimationLoop(A),A===null?wi.stop():wi.start()},me.addEventListener("sessionstart",oo),me.addEventListener("sessionend",Ei),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;ie!==null&&ie.renderStart(A,H);const ae=me.enabled===!0&&me.isPresenting===!0,te=Y!==null&&(W===null||ae)&&Y.begin(k,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,H,W),D=fe.get(A,C.length),D.init(H),D.state.textureUnits=st.getTextureUnits(),C.push(D),Dt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?tn.setFromArrayCamera(H):ft.setFromProjectionMatrix(Dt,yi,H.reversedDepth),_n=this.localClippingEnabled,Ot=he.init(this.clippingPlanes,_n),F=Pe.get(A,y.length),F.init(),y.push(F),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){const Xe=k.xr.getDepthSensingMesh();Xe!==null&&ds(Xe,H,-1/0,k.sortObjects)}ds(A,H,0,k.sortObjects),F.finish(),ie!==null&&ie.updateLights(D.state.lightsArray),k.sortObjects===!0&&F.sort(Ge,St),yn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,yn&&ze.addToRenderList(F,A),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&he.beginShadows();const Q=D.state.shadowsArray;if(Ae.render(Q,A,H),Ot===!0&&he.endShadows(),(te&&Y.hasRenderPass())===!1){const Xe=F.opaque,Le=F.transmissive;if(D.setupLights(),H.isArrayCamera){const Oe=H.cameras;if(Le.length>0)for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const dt=Oe[Qe];sa(Xe,Le,A,dt)}yn&&ze.render(A);for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const dt=Oe[Qe];lo(F,A,dt,dt.viewport)}}else Le.length>0&&sa(Xe,Le,A,H),yn&&ze.render(A),lo(F,A,H)}W!==null&&z===0&&(st.updateMultisampleRenderTarget(W),st.updateRenderTargetMipmap(W)),te&&Y.end(k),A.isScene===!0&&A.onAfterRender(k,A,H),De.resetDefaultState(),q=-1,Z=null,C.pop(),C.length>0?(D=C[C.length-1],st.setTextureUnits(D.state.textureUnits),Ot===!0&&he.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,y.pop(),y.length>0?F=y[y.length-1]:F=null,ie!==null&&ie.renderEnd()};function ds(A,H,ae,te){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){const Xe=H.isArrayCamera?tn:ft;if(!A.frustumCulled||A.intersectsFrustum(Xe)){te&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Dt);const Le=_e.update(A),Oe=A.material;Oe.visible&&F.push(A,Le,Oe,ae,Xt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=H.isArrayCamera?tn:ft;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const Le=_e.update(A),Oe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Xt.copy(Le.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Dt)),Array.isArray(Oe)){const Qe=Le.groups;for(let tt=0,dt=Qe.length;tt<dt;tt++){const Ye=Qe[tt],ht=Oe[Ye.materialIndex];ht&&ht.visible&&F.push(A,Le,ht,ae,Xt.z,Ye,H)}}else Oe.visible&&F.push(A,Le,Oe,ae,Xt.z,null,H)}}}const Ne=A.children;for(let Xe=0,Le=Ne.length;Xe<Le;Xe++)ds(Ne[Xe],H,ae,te)}function lo(A,H,ae,te){const{opaque:Q,transmissive:Ne,transparent:Xe}=A;D.setupLightsView(ae),Ot===!0&&he.setGlobalState(k.clippingPlanes,ae),te&&Ce.viewport(O.copy(te)),Q.length>0&&Ur(Q,H,ae),Ne.length>0&&Ur(Ne,H,ae),Xe.length>0&&Ur(Xe,H,ae),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function sa(A,H,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[te.id]===void 0){const Ye=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[te.id]=new Ui(1,1,{generateMipmaps:!0,type:Ye?ki:Zn,minFilter:Ks,samples:Math.max(4,Nt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Ne=D.state.transmissionRenderTarget[te.id],Xe=te.viewport||O;Ne.setSize(Xe.z*k.transmissionResolutionScale,Xe.w*k.transmissionResolutionScale);const Le=k.getRenderTarget(),Oe=k.getActiveCubeFace(),Qe=k.getActiveMipmapLevel();k.setRenderTarget(Ne),k.getClearColor(se),ge=k.getClearAlpha(),ge<1&&k.setClearColor(16777215,.5),k.clear(),yn&&ze.render(ae);const tt=k.toneMapping;k.toneMapping=nr;const dt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),D.setupLightsView(te),Ot===!0&&he.setGlobalState(k.clippingPlanes,te),Ur(A,ae,te),st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ht=0,Ft=H.length;ht<Ft;ht++){const Ct=H[ht],{object:At,geometry:$t,material:je,group:on}=Ct;if(je.side===Ji&&At.layers.test(te.layers)){const Ke=je.side;je.side=Wn,je.needsUpdate=!0,aa(At,ae,te,$t,je,on),je.side=Ke,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne))}k.setRenderTarget(Le,Oe,Qe),k.setClearColor(se,ge),dt!==void 0&&(te.viewport=dt),k.toneMapping=tt}function Ur(A,H,ae){const te=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ne=A.length;Q<Ne;Q++){const Xe=A[Q],{object:Le,geometry:Oe,group:Qe}=Xe;let tt=Xe.material;tt.allowOverride===!0&&te!==null&&(tt=te),Le.layers.test(ae.layers)&&aa(Le,H,ae,Oe,tt,Qe)}}function aa(A,H,ae,te,Q,Ne){ie!==null&&Q.isNodeMaterial&&ie.setObject(A,Q),A.onBeforeRender(k,H,ae,te,Q,Ne),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(k,H,ae,te,A,Ne),Q.transparent===!0&&Q.side===Ji&&Q.forceSinglePass===!1?(Q.side=Wn,Q.needsUpdate=!0,k.renderBufferDirect(ae,H,te,Q,A,Ne),Q.side=is,Q.needsUpdate=!0,k.renderBufferDirect(ae,H,te,Q,A,Ne),Q.side=Ji):k.renderBufferDirect(ae,H,te,Q,A,Ne),A.onAfterRender(k,H,ae,te,Q,Ne)}function oa(A){let H=0;for(const ae of A)ae.texture!==null&&H++;return H}function Or(A,H,ae){H.isScene!==!0&&(H=nn);const te=Je.get(A),Q=D.state.lights,Ne=D.state.shadowsArray,Xe=Q.state.version,Le=pe.getParameters(A,Q.state,Ne,H,ae,D.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(Le);let Qe=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,te.fog=H.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=I.get(A.envMap||te.environment,tt),te.envMapRotation=te.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",ot),Qe=new Map,te.programs=Qe,te.programVariants=new Map);let dt=Qe.get(Oe);if(dt!==void 0){if(te.currentProgram===dt&&te.lightsStateVersion===Xe)return uo(A,Le),dt}else Le.uniforms=pe.getUniforms(A),ie!==null&&A.isNodeMaterial&&ie.build(A,ae,Le),A.onBeforeCompile(Le,k),dt=pe.acquireProgram(Le,Oe),Qe.set(Oe,dt),te.uniforms=Le.uniforms;const Ye=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=he.uniform),uo(A,Le),te.needsLights=fs(A),te.lightsStateVersion=Xe,te.needsLights&&(Ye.ambientLightColor.value=Q.state.ambient,Ye.sunLights.value=Q.state.sun,Ye.sunLightShadows.value=Q.state.sunShadow,Ye.directionalLights.value=Q.state.directional,Ye.directionalLightShadows.value=Q.state.directionalShadow,Ye.spotLights.value=Q.state.spot,Ye.spotLightShadows.value=Q.state.spotShadow,Ye.rectAreaLights.value=Q.state.rectArea,Ye.ltc_1.value=Q.state.rectAreaLTC1,Ye.ltc_2.value=Q.state.rectAreaLTC2,Ye.pointLights.value=Q.state.point,Ye.pointLightShadows.value=Q.state.pointShadow,Ye.hemisphereLights.value=Q.state.hemi,Ye.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ye.sunShadowCascade.value=Q.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Q.state.spotLightMatrix,Ye.spotLightMap.value=Q.state.spotLightMap,Ye.pointShadowMatrix.value=Q.state.pointShadowMatrix),te.numLightProbeGrids=oa(D.state.lightProbeGridArray),te.currentProgram=dt,te.uniformsList=null,dt}function uu(A,H,ae,te,Q){const Ne=Je.get(A),Xe=Ne.currentProgram.id+","+te+","+Q;let Le=Ne.programVariants.get(Xe);return Le===void 0?(Le=Or(A,H,ae),Ne.programVariants.set(Xe,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=te,Ne.toneMapping=Q),Le}function Gt(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=ql.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function uo(A,H){const ae=Je.get(A);ae.outputColorSpace=H.outputColorSpace,ae.batching=H.batching,ae.batchingColor=H.batchingColor,ae.instancing=H.instancing,ae.instancingColor=H.instancingColor,ae.instancingMorph=H.instancingMorph,ae.skinning=H.skinning,ae.morphTargets=H.morphTargets,ae.morphNormals=H.morphNormals,ae.morphColors=H.morphColors,ae.morphTargetsCount=H.morphTargetsCount,ae.numClippingPlanes=H.numClippingPlanes,ae.numIntersection=H.numClipIntersection,ae.vertexAlphas=H.vertexAlphas,ae.vertexTangents=H.vertexTangents,ae.toneMapping=H.toneMapping}function la(A,H,ae,te,Q){H.isScene!==!0&&(H=nn),st.resetTextureUnits();const Ne=H.fog,Xe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?H.environment:null,Le=W===null?k.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:yt.workingColorSpace,Oe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Qe=I.get(te.envMap||Xe,Oe),tt=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,dt=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!ae.morphAttributes.position,ht=!!ae.morphAttributes.normal,Ft=!!ae.morphAttributes.color;let Ct=nr;te.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ct=k.toneMapping);const At=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,$t=At!==void 0?At.length:0,je=Je.get(te),on=D.state.lights;if(Ot===!0&&(_n===!0||A!==Z)){const Mt=A===Z&&te.id===q;he.setState(te,A,Mt)}let Ke=!1,Ti=!1;te.version===je.__version?je.needsLights&&je.lightsStateVersion!==on.state.version||Q.isBatchedMesh&&je.batching===!1||!Q.isBatchedMesh&&je.batching===!0||Q.isBatchedMesh&&je.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&je.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&je.instancing===!1||!Q.isInstancedMesh&&je.instancing===!0||Q.isSkinnedMesh&&je.skinning===!1||!Q.isSkinnedMesh&&je.skinning===!0||Q.isInstancedMesh&&je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&je.instancingMorph===!1&&Q.morphTexture!==null||je.envMap!==Qe||te.fog===!0&&je.fog!==Ne||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==dt||je.morphTargets!==Ye||je.morphNormals!==ht||je.morphColors!==Ft||je.morphTargetsCount!==$t||je.numLightProbeGrids!==oa(D.state.lightProbeGridArray)?Ke=!0:(je.outputColorSpace!==Le||je.toneMapping!==Ct)&&(Ti=!0):(Ke=!0,je.__version=te.version);let ln=je.currentProgram;(Ke===!0||Ti===!0)&&(ln=Ti===!0?uu(te,H,Q,Le,Ct):Or(te,H,Q),ie&&te.isNodeMaterial&&ie.onUpdateProgram(te,ln,je));let ar=!1,li=!1,Ai=!1;const _t=ln.getUniforms(),Kt=je.uniforms;if(Ce.useProgram(ln.program)&&(ar=!0,li=!0,Ai=!0),te.id!==q&&(q=te.id,li=!0),ar||Z!==A){Ce.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(X,"projectionMatrix",A.projectionMatrix),_t.setValue(X,"viewMatrix",A.matrixWorldInverse);const Lt=_t.map.cameraPosition;Lt!==void 0&&Lt.setValue(X,Cn.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&_t.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&_t.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,li=!0,Ai=!0)}if(je.needsLights&&(on.state.sunShadowMap.length>0&&_t.setValue(X,"sunShadowMap",on.state.sunShadowMap,st),on.state.directionalShadowMap.length>0&&_t.setValue(X,"directionalShadowMap",on.state.directionalShadowMap,st),on.state.spotShadowMap.length>0&&_t.setValue(X,"spotShadowMap",on.state.spotShadowMap,st),on.state.pointShadowMap.length>0&&_t.setValue(X,"pointShadowMap",on.state.pointShadowMap,st)),Q.isSkinnedMesh){_t.setOptional(X,Q,"bindMatrix"),_t.setOptional(X,Q,"bindMatrixInverse");const Mt=Q.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),_t.setValue(X,"boneTexture",Mt.boneTexture,st))}Q.isBatchedMesh&&(_t.setOptional(X,Q,"batchingTexture"),_t.setValue(X,"batchingTexture",Q._matricesTexture,st),_t.setOptional(X,Q,"batchingIdTexture"),_t.setValue(X,"batchingIdTexture",Q._indirectTexture,st),_t.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_t.setValue(X,"batchingColorTexture",Q._colorsTexture,st));const Mn=ae.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&B.update(Q,ae,ln),(li||je.receiveShadow!==Q.receiveShadow)&&(je.receiveShadow=Q.receiveShadow,_t.setValue(X,"receiveShadow",Q.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&H.environment!==null&&(Kt.envMapIntensity.value=H.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Vw()),li){if(_t.setValue(X,"toneMappingExposure",k.toneMappingExposure),je.needsLights&&co(Kt,Ai),Ne&&te.fog===!0&&be.refreshFogUniforms(Kt,Ne),be.refreshMaterialUniforms(Kt,te,xe,Fe,D.state.transmissionRenderTarget[A.id]),je.needsLights&&je.numLightProbeGrids>0){const Mt=L;let Lt=0;for(const un of D.state.lightProbeGridArray)un.texture!==null&&(Mt.textures[Lt]=un.texture,Mt.min[Lt]=un.boundingBox.min,Mt.max[Lt]=un.boundingBox.max,Mt.resolution[Lt]=un.resolution,Mt.intensity[Lt]=un.intensity,Lt++);for(const un in Mt)Mt[un].length=Lt;Kt.probesSH.value=Mt.textures,Kt.probesMin.value=Mt.min,Kt.probesMax.value=Mt.max,Kt.probesResolution.value=Mt.resolution,Kt.probesIntensity.value=Mt.intensity}ql.upload(X,Gt(je),Kt,st)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ql.upload(X,Gt(je),Kt,st),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&_t.setValue(X,"center",Q.center),_t.setValue(X,"modelViewMatrix",Q.modelViewMatrix),_t.setValue(X,"normalMatrix",Q.normalMatrix),_t.setValue(X,"modelMatrix",Q.matrixWorld),te.uniformsGroups!==void 0){const Mt=te.uniformsGroups;for(let Lt=0,un=Mt.length;Lt<un;Lt++){const or=Mt[Lt];Ie.update(or,ln),Ie.bind(or,ln)}}return ln}function co(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function fs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,H,ae){const te=Je.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Je.get(A.texture).__webglTexture=H,Je.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const ae=Je.get(A);ae.__webglFramebuffer=H,ae.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ae=0){W=A,ce=H,z=ae;let te=null,Q=!1,Ne=!1;if(A){const Le=Je.get(A);if(Le.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(X.FRAMEBUFFER,Le.__webglFramebuffer),O.copy(A.viewport),J.copy(A.scissor),ke=A.scissorTest,Ce.viewport(O),Ce.scissor(J),Ce.setScissorTest(ke),q=-1;return}else if(Le.__webglFramebuffer===void 0)st.setupRenderTarget(A);else if(Le.__hasExternalTextures)st.rebindTextures(A,Je.get(A.texture).__webglTexture,Je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Le.__boundDepthTexture!==tt){if(tt!==null&&Je.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);const Qe=Je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[H])?te=Qe[H][ae]:te=Qe[H],Q=!0):A.samples>0&&st.useMultisampledRTT(A)===!1?te=Je.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?te=Qe[ae]:te=Qe,O.copy(A.viewport),J.copy(A.scissor),ke=A.scissorTest}else O.copy(et).multiplyScalar(xe).round(),J.copy(wt).multiplyScalar(xe).round(),ke=bt;if(ae!==0&&(te=V),Ce.bindFramebuffer(X.FRAMEBUFFER,te)&&Ce.drawBuffers(A,te),Ce.viewport(O),Ce.scissor(J),Ce.setScissorTest(ke),Q){const Le=Je.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,ae)}else if(Ne){const Le=H;for(let Oe=0;Oe<A.textures.length;Oe++){const Qe=Je.get(A.textures[Oe]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Oe,Qe.__webglTexture,ae,Le)}}else if(A!==null&&ae!==0){const Le=Je.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Le.__webglTexture,ae)}q=-1};function fo(A){const H=Je.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Nt.textureFormatReadable(A.format),H.__typeReadable=Nt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ae,te,Q,Ne,Xe,Le=0){if(!(A&&A.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){const Qe=Ce.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Oe);try{const tt=A.textures[Le],dt=tt.format,Ye=tt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Le);const ht=fo(tt);if(ht.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-te&&ae>=0&&ae<=A.height-Q&&X.readPixels(H,ae,te,Q,Te.convert(dt),Te.convert(Ye),Ne)}finally{Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,H,ae,te,Q,Ne,Xe,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(H>=0&&H<=A.width-te&&ae>=0&&ae<=A.height-Q){const Qe=Ce.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Oe);const tt=A.textures[Le],dt=tt.format,Ye=tt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Le);const ht=fo(tt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ft),X.bufferData(X.PIXEL_PACK_BUFFER,Ne.byteLength,X.STREAM_READ),X.readPixels(H,ae,te,Q,Te.convert(dt),Te.convert(Ye),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Qe);const Ct=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ny(X,Ct,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ft),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ne),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ft),X.deleteSync(Ct),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ae=0){const te=Math.pow(2,-ae),Q=Math.floor(A.image.width*te),Ne=Math.floor(A.image.height*te),Xe=H!==null?H.x:0,Le=H!==null?H.y:0;st.setTexture2D(A,0),Ce.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ae,0,0,Xe,Le,Q,Ne),Ce.unbindTexture()},this.copyTextureToTexture=function(A,H,ae=null,te=null,Q=0,Ne=0){let Xe,Le,Oe,Qe,tt,dt,Ye,ht,Ft;const Ct=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(ae!==null)Xe=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,Qe=ae.min.x,tt=ae.min.y,dt=ae.isBox3?ae.min.z:0;else{const _t=Math.pow(2,-Q);Xe=Math.floor(A.width*_t),Le=Math.floor(A.height*_t),A.isDataArrayTexture?Oe=Ct.depth:A.isData3DTexture?Oe=Math.floor(Ct.depth*_t):Oe=1,Qe=0,tt=0,dt=0}te!==null?(Ye=te.x,ht=te.y,Ft=te.z):(Ye=0,ht=0,Ft=0);const At=Te.convert(H.format),$t=Te.convert(H.type);let je;H.isData3DTexture?(st.setTexture3D(H,0),je=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(st.setTexture2DArray(H,0),je=X.TEXTURE_2D_ARRAY):(st.setTexture2D(H,0),je=X.TEXTURE_2D),Ce.activeTexture(X.TEXTURE0),Ce.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),Ce.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ce.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);const on=Ce.getParameter(X.UNPACK_ROW_LENGTH),Ke=Ce.getParameter(X.UNPACK_IMAGE_HEIGHT),Ti=Ce.getParameter(X.UNPACK_SKIP_PIXELS),ln=Ce.getParameter(X.UNPACK_SKIP_ROWS),ar=Ce.getParameter(X.UNPACK_SKIP_IMAGES);Ce.pixelStorei(X.UNPACK_ROW_LENGTH,Ct.width),Ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ct.height),Ce.pixelStorei(X.UNPACK_SKIP_PIXELS,Qe),Ce.pixelStorei(X.UNPACK_SKIP_ROWS,tt),Ce.pixelStorei(X.UNPACK_SKIP_IMAGES,dt);const li=A.isDataArrayTexture||A.isData3DTexture,Ai=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const _t=Je.get(A),Kt=Je.get(H),Mn=Je.get(_t.__renderTarget),Mt=Je.get(Kt.__renderTarget);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Lt=0;Lt<Oe;Lt++)li&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(A).__webglTexture,Q,dt+Lt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(H).__webglTexture,Ne,Ft+Lt)),X.blitFramebuffer(Qe,tt,Qe+Xe,tt+Le,Ye,ht,Ye+Xe,ht+Le,X.DEPTH_BUFFER_BIT,X.NEAREST);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Je.has(A)){const _t=Je.get(A),Kt=Je.get(H);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,re),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,K);for(let Mn=0;Mn<Oe;Mn++)li?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,_t.__webglTexture,Q,dt+Mn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_t.__webglTexture,Q),Ai?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Kt.__webglTexture,Ne,Ft+Mn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Kt.__webglTexture,Ne),Q!==0?X.blitFramebuffer(Qe,tt,Qe+Xe,tt+Le,Ye,ht,Ye+Xe,ht+Le,X.COLOR_BUFFER_BIT,X.NEAREST):Ai?X.copyTexSubImage3D(je,Ne,Ye,ht,Ft+Mn,Qe,tt,Xe,Le):X.copyTexSubImage2D(je,Ne,Ye,ht,Qe,tt,Xe,Le);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ai?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(je,Ne,Ye,ht,Ft,Xe,Le,Oe,At,$t,Ct.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(je,Ne,Ye,ht,Ft,Ct.width,Ct.height,Oe,At,Ct.data):X.texSubImage3D(je,Ne,Ye,ht,Ft,Xe,Le,Oe,At,$t,Ct):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ne,Ye,ht,Xe,Le,At,$t,Ct.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ne,Ye,ht,Ct.width,Ct.height,At,Ct.data):X.texSubImage2D(X.TEXTURE_2D,Ne,Ye,ht,Xe,Le,At,$t,Ct);Ce.pixelStorei(X.UNPACK_ROW_LENGTH,on),Ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke),Ce.pixelStorei(X.UNPACK_SKIP_PIXELS,Ti),Ce.pixelStorei(X.UNPACK_SKIP_ROWS,ln),Ce.pixelStorei(X.UNPACK_SKIP_IMAGES,ar),Ne===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(je),Ce.unbindTexture()},this.initRenderTarget=function(A){Je.get(A).__webglFramebuffer===void 0&&st.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?st.setTextureCube(A,0):A.isData3DTexture?st.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?st.setTexture2DArray(A,0):st.setTexture2D(A,0),Ce.unbindTexture()},this.resetState=function(){ce=0,z=0,W=null,Ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}const Xw=()=>{const s=Me.useRef(null);return Me.useEffect(()=>{var ce;const e=s.current;if(!e)return;const t=typeof window<"u"&&((ce=window.matchMedia)==null?void 0:ce.call(window,"(prefers-reduced-motion: reduce)").matches),r=e.clientWidth||window.innerWidth,o=e.clientHeight||680,l=new yy,c=new oi(42,r/o,.1,100);c.position.set(0,.2,6.4);const h=new Ww({antialias:!0,alpha:!0,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.setSize(r,o),e.innerHTML="",e.appendChild(h.domElement),l.add(new Wy(16775149,2.2));const f=new Vy(16777215,1.8);f.position.set(4,6,5),l.add(f);const p=new Zm(16486972,5.5,18);p.position.set(2.5,1.5,3.5),l.add(p);const g=new Zm(16622767,4,18);g.position.set(-3,-1,3),l.add(g);const _=new qa;_.position.set(2.1,0,0),l.add(_);const x=new bf(1.45,.36,180,32,2,3),M=new jm({color:16628340,emissive:16701354,emissiveIntensity:.22,roughness:.22,metalness:.05,clearcoat:1,clearcoatRoughness:.12,transparent:!0,opacity:.58}),E=new sr(x,M);_.add(E);const R=[{r:.42,x:-2.2,y:1.25,z:-.6,color:16347926,opacity:.35},{r:.26,x:1.9,y:-1.35,z:.4,color:16478597,opacity:.32},{r:.55,x:-4.2,y:-.8,z:-1.8,color:16628340,opacity:.3}],v=[],S=[];R.forEach((z,W)=>{const q=new Rf(z.r,32,32),Z=new jm({color:z.color,roughness:.18,clearcoat:.9,transparent:!0,opacity:z.opacity}),O=new sr(q,Z);O.position.set(z.x,z.y,z.z),O.userData={baseY:z.y,idx:W},_.add(O),v.push(O),S.push(q,Z)});const P=75,N=new Float32Array(P*3);for(let z=0;z<P;z++)N[z*3]=(Math.random()-.5)*12,N[z*3+1]=(Math.random()-.5)*6,N[z*3+2]=(Math.random()-.5)*4;const L=new Mi;L.setAttribute("position",new Dr(N,3));const F=new p0({color:15357964,size:.065,transparent:!0,opacity:.32}),D=new Ly(L,F);l.add(D);let y=0,C=0,Y=0;const k=()=>{y=Math.min(1,window.scrollY/Math.max(1,window.innerHeight*1.4))},$=z=>{C=z.clientX/window.innerWidth*2-1,Y=-(z.clientY/window.innerHeight)*2+1},ie=()=>{if(!e)return;const z=e.clientWidth||window.innerWidth,W=e.clientHeight||680;c.aspect=z/W,c.updateProjectionMatrix(),h.setSize(z,W)};window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("mousemove",$,{passive:!0}),window.addEventListener("resize",ie);const V=new jy;let re=0;const K=()=>{re=requestAnimationFrame(K);const z=V.getElapsedTime();t||(_.position.x=2-y*1.8+C*.25,_.position.y=Math.sin(z*.6)*.14-y*.6+Y*.18,E.rotation.y=z*.18+y*1.4,E.rotation.x=z*.11+Y*.2,v.forEach(W=>{const q=W.userData.idx||0;W.position.y=W.userData.baseY+Math.sin(z*.9+q*1.4)*.18}),D.rotation.y=z*.03+C*.08),h.render(l,c)};return K(),()=>{cancelAnimationFrame(re),window.removeEventListener("scroll",k),window.removeEventListener("mousemove",$),window.removeEventListener("resize",ie),x.dispose(),M.dispose(),S.forEach(z=>z.dispose()),L.dispose(),F.dispose(),h.dispose()}},[]),b.jsx("div",{ref:s,className:"absolute inset-0 pointer-events-none overflow-hidden","aria-hidden":"true"})},Xa=[{id:"lendloop",name:"LendLoop Approval & Tracking Portal",category:"business",sourceLabel:"Business Portals",plainBenefit:"Replaces messy Excel logs with tracked team approvals & reminders",description:"A clean online portal where staff or teams request, approve, and return shared tools or inventory—with automatic overdue reminders sent via email.",realOutcome:"Automated Approvals & Reminders",linkUrl:"https://github.com/axiomgridAI/lendloop",hasLiveTry:!0},{id:"leadpilot",name:"B2B RFQ & Mobile Booking Upgrades",category:"business",sourceLabel:"Websites & Lead Capture",plainBenefit:"Turns slow or broken company sites into fast RFQ desks",description:"Replaces slow landing pages, dead buttons, and broken contact forms with sub-1-second mobile pages routing quote requests straight to your sales WhatsApp and email.",realOutcome:"Sub-1-Second B2B Quote Flows",linkUrl:"https://axiomgridai.github.io/edit-showcase/previews/hiline-freight-rfq.html",hasLiveTry:!0},{id:"expenseiq",name:"ExpenseIQ & Docs-to-Excel Extractor",category:"automation",sourceLabel:"Document Automation",plainBenefit:"Eliminates manual typing from invoices, BOQs & bank PDFs",description:"Reads bank statements, supplier quotations, and multi-page PDF reports automatically, organizing line items into clean downloadable Excel sheets and executive summaries.",realOutcome:"PDFs to Clean Excel in Seconds",linkUrl:"https://github.com/Raghav-7/docs-summarizer",hasLiveTry:!0},{id:"geodatamate",name:"GeoDataMate Map File Workbench",category:"automation",sourceLabel:"Engineering & Property Tools",plainBenefit:"Inspects & converts property or survey map files in-browser",description:"Lets engineering, solar, telecom, and real estate teams view and convert map boundary files right inside their browser—with private files staying 100% on their own device.",realOutcome:"Zero-Upload Map File Checks",linkUrl:"https://github.com/axiomgridAI",hasLiveTry:!0},{id:"tokenboard",name:"Smart TV Queue, Attendance & Operations Displays",category:"business",sourceLabel:"Clinic, Canteen & Factory Tools",plainBenefit:"Turns any standard TV + phone into a live floor or token board",description:"Replaces costly proprietary hardware displays with a simple Wi-Fi connected controller for clinic patient queues, canteen order tokens, or factory floor status tracking.",realOutcome:"Works Over Local Shop Wi-Fi",linkUrl:"#contact",hasLiveTry:!0},{id:"homeshield",name:"InfraAudit & Compliance Readiness Suite",category:"automation",sourceLabel:"Operations & Security",plainBenefit:"Digital daily safety, permitting & office audit logs",description:"Replaces paper registers with simple mobile checklist verification, network isolation alerts, and clean audit-ready summary exports.",realOutcome:"Inspector-Ready Digital Logs",linkUrl:"https://github.com/axiomgridAI",hasLiveTry:!0}];/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),I0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=Me.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...h},f)=>Me.createElement("svg",{ref:f,...qw,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:I0("lucide",o),...h},[...c.map(([p,g])=>Me.createElement(p,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=(s,e)=>{const t=Me.forwardRef(({className:r,...o},l)=>Me.createElement(Yw,{ref:l,iconNode:e,className:I0(`lucide-${jw(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=Jt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=Jt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=Jt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ts=Jt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=Jt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=Jt("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=Jt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=Jt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=Jt("FileDown",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eT=Jt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=Jt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nT=Jt("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iT=Jt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rT=Jt("MessageSquareHeart",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8",key:"1blaws"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=Jt("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=Jt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aT=Jt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=Jt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=Jt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=Jt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=Jt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=Jt("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),cT=({slug:s,name:e,onRequestSimilar:t})=>{const[r,o]=Me.useState('{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"plot":"Chennai North 104","size":"4,520 sq ft"},"geometry":{"type":"Point","coordinates":[80.2707,13.0827]}}]}'),[l,c]=Me.useState(null),[h,f]=Me.useState('{"request":"#1042","item":"Studio Camera Kit","status":"Approved"}'),[p,g]=Me.useState(null),[_,x]=Me.useState("https://hilineshipping.in"),[M,E]=Me.useState(null),[R,v]=Me.useState("19/12/2026 | UPI-AWS CLOUD IN | INR 2,450.00 | Software Hosting"),[S,P]=Me.useState(null),[N,L]=Me.useState(!0),[F,D]=Me.useState(!0),[y,C]=Me.useState(!1),Y=()=>{var K,ce,z;try{const W=JSON.parse(r),q=Array.isArray(W.features)?W.features.length:0,Z=((z=(ce=(K=W.features)==null?void 0:K[0])==null?void 0:ce.properties)==null?void 0:z.plot)||"Site Location";c(`Ready to view on map · ${q} location pin verified (${Z}) — 100% processed privately on your device.`)}catch{c("Please check the map file formatting and try again.")}},k=async()=>{const K=new TextEncoder,ce=await crypto.subtle.importKey("raw",K.encode("axiomgrid-verified-demo"),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),z=await crypto.subtle.sign("HMAC",ce,K.encode(h)),W=Array.from(new Uint8Array(z)).map(q=>q.toString(16).padStart(2,"0")).join("");g(`Verified Approval Stamp: ${W.slice(0,24)}... (prevents unauthorized edits)`)},$=()=>{const K=_.startsWith("https://");E({score:K?78:42,notes:[K?"Secure connection (HTTPS) active":"Needs secure HTTPS upgrade","Mobile screen layout verified",'Recommendation: Add a 1-tap "Book Today" bar above the fold to capture urgent mobile visitors']})},ie=()=>{const K=R.split("|").map(ce=>ce.trim());P({date:K[0]||"19/12/2026",vendor:K[1]||"Vendor Entry",amount:K[2]||"INR 0.00",category:K[3]||"General Expense"})},V=s.toLowerCase(),re=(N?35:0)+(F?35:0)+(y?30:0);return b.jsxs("div",{className:"rounded-2xl border border-[#F2D5C4] bg-white p-6 sm:p-7 space-y-4 shadow-sm text-[#1F1D1B]",children:[b.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#F5E6DC]",children:[b.jsxs("div",{className:"flex items-center gap-2 text-[#EA580C] text-xs font-bold uppercase tracking-wider",children:[b.jsx(F0,{className:"w-4 h-4"}),b.jsxs("span",{children:["Interactive Preview · ",e]})]}),t?b.jsx("button",{type:"button",onClick:()=>t(e),className:"text-xs font-bold text-[#EA580C] hover:underline",children:"Want this for your business? Request Quote →"}):b.jsx("span",{className:"text-xs text-[#6B5E57]",children:"Safe browser preview · Instant results"})]}),V.includes("token")?b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[b.jsx(Eg,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Live Queue & Floor Token Display Preview"})]}),b.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Preview how a clinic reception or canteen counter calls the next customer token onto any lobby TV screen in one tap:"}),b.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#EED6C8] flex items-center justify-between flex-wrap gap-4",children:[b.jsxs("div",{children:[b.jsx("div",{className:"text-[11px] font-bold uppercase text-[#6B5E57]",children:"Now Serving on Lobby TV"}),b.jsxs("div",{className:"text-2xl font-extrabold text-[#EA580C]",children:["Token #",re+104]})]}),b.jsx("button",{type:"button",onClick:()=>C(!y),className:"px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Call Next Token →"})]})]}):V.includes("geo")?b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[b.jsx(tT,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Instant Private Map File Check"})]}),b.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Test how our map tool verifies property coordinates right inside your browser without uploading files to any server:"}),b.jsx("textarea",{value:r,onChange:K=>o(K.target.value),rows:2,className:"w-full rounded-xl bg-[#FFF9F5] border border-[#EED6C8] p-3 text-xs font-mono text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"}),b.jsx("button",{type:"button",onClick:Y,className:"px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Check Map File Now"}),l&&b.jsx("div",{className:"p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900",children:l})]}):V.includes("lend")?b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[b.jsx(U0,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Tamper-Proof Approval Workflow Preview"})]}),b.jsx("p",{className:"text-sm text-[#6B5E57]",children:"See how each equipment approval automatically stamps a secure verification code before triggering team reminders:"}),b.jsx("input",{value:h,onChange:K=>f(K.target.value),className:"w-full rounded-xl bg-[#FFF9F5] border border-[#EED6C8] p-3 text-xs font-mono text-[#1F1D1B]"}),b.jsx("button",{type:"button",onClick:k,className:"px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Test Secure Approval"}),p&&b.jsx("div",{className:"p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900",children:p})]}):V.includes("lead")?b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[b.jsx(uT,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Instant Website & Booking Check"})]}),b.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Enter any business website address to preview the mobile speed and appointment checks we run before pitching a client:"}),b.jsxs("div",{className:"flex flex-wrap gap-2",children:[b.jsx("input",{value:_,onChange:K=>x(K.target.value),className:"flex-1 min-w-[220px] rounded-xl bg-[#FFF9F5] border border-[#EED6C8] p-3 text-xs text-[#1F1D1B]"}),b.jsx("button",{type:"button",onClick:$,className:"px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Run Quick Check"})]}),M&&b.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#F2D5C4] text-xs space-y-1.5",children:[b.jsxs("div",{className:"font-bold text-[#EA580C]",children:["Website Readiness Score: ",M.score,"/100"]}),M.notes.map((K,ce)=>b.jsxs("div",{className:"flex items-center gap-1.5 text-[#3F3631]",children:[b.jsx(ts,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),b.jsx("span",{children:K})]},ce))]})]}):V.includes("expense")?b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[b.jsx(eT,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Instant Statement Line-to-Spreadsheet Parser"})]}),b.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Try extracting messy bank statement lines into clean structured columns ready for Excel or accounting:"}),b.jsx("input",{value:R,onChange:K=>v(K.target.value),className:"w-full rounded-xl bg-[#FFF9F5] border border-[#EED6C8] p-3 text-xs font-mono text-[#1F1D1B]"}),b.jsx("button",{type:"button",onClick:ie,className:"px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Extract Clean Row"}),S&&b.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs",children:[b.jsxs("div",{children:[b.jsx("strong",{children:"Date:"})," ",S.date]}),b.jsxs("div",{children:[b.jsx("strong",{children:"Vendor:"})," ",S.vendor]}),b.jsxs("div",{children:[b.jsx("strong",{children:"Amount:"})," ",S.amount]}),b.jsxs("div",{children:[b.jsx("strong",{children:"Category:"})," ",S.category]})]})]}):b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[b.jsx(Eg,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Operations & Security Readiness Scorecard"})]}),b.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Toggle live checklist controls to see how our operations dashboards score compliance & network health:"}),b.jsxs("div",{className:"flex flex-wrap gap-3 text-xs font-medium",children:[b.jsxs("label",{className:"inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFF9F5] border border-[#EED6C8] cursor-pointer",children:[b.jsx("input",{type:"checkbox",checked:N,onChange:K=>L(K.target.checked)}),b.jsx("span",{children:"Permitting Docs Verified (+35)"})]}),b.jsxs("label",{className:"inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFF9F5] border border-[#EED6C8] cursor-pointer",children:[b.jsx("input",{type:"checkbox",checked:F,onChange:K=>D(K.target.checked)}),b.jsx("span",{children:"IoT Network Isolated (+35)"})]}),b.jsxs("label",{className:"inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFF9F5] border border-[#EED6C8] cursor-pointer",children:[b.jsx("input",{type:"checkbox",checked:y,onChange:K=>C(K.target.checked)}),b.jsx("span",{children:"Daily Audit Digest Active (+30)"})]})]}),b.jsxs("div",{className:"p-3.5 rounded-xl bg-[#FFF9F5] border border-[#F2D5C4] text-xs font-bold text-[#EA580C]",children:["Live Readiness Score: ",re,"/100 (",re>=70?"Audit Ready":"Action Needed",")"]})]})]})},Cr="axiomgrid.ai@gmail.com",dT=`https://formsubmit.co/ajax/${Cr}`,fT=`https://formsubmit.co/${Cr}`,hT=({presetScope:s,presetMessage:e})=>{const[t,r]=Me.useState(""),[o,l]=Me.useState(""),[c,h]=Me.useState(""),[f,p]=Me.useState("B2B Website & RFQ Upgrade"),[g,_]=Me.useState("Rs. 3,999 – Rs. 7,500 (Introductory Pilot)"),[x,M]=Me.useState(""),[E,R]=Me.useState("idle"),[v,S]=Me.useState(""),[P,N]=Me.useState(!1);Me.useEffect(()=>{s&&p(s),e&&M(e)},[s,e]);const L=()=>`[Project Inquiry] ${f} — ${c||t||"New Client"}`,F=()=>[`Client Name: ${t||"N/A"}`,`Reply Email: ${o||"N/A"}`,`Company: ${c||"N/A"}`,`Requested Build: ${f}`,`Budget Range: ${g}`,"","Project Brief:",x||"(No additional notes provided)"].join(`
`),D=`mailto:${Cr}?subject=${encodeURIComponent(L())}&body=${encodeURIComponent(F())}`,y=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(Cr)}&su=${encodeURIComponent(L())}&body=${encodeURIComponent(F())}`,C=async k=>{k.preventDefault(),R("sending"),S("");const $=new AbortController,ie=window.setTimeout(()=>$.abort(),8e3);try{const V=await fetch(dT,{method:"POST",signal:$.signal,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:t,email:o,company:c,scope:f,budget:g,message:x,_subject:`[AxiomGrid Inquiry] ${f} — ${t}`,_template:"table"})});window.clearTimeout(ie);const re=await V.json().catch(()=>({}));V.ok&&(re.success==="true"||re.success===!0)?R("sent"):(R("error"),S(re.message||'Automated relay needs one-time activation or is blocked on localhost. Click "Send via Gmail Web" or "Activate & Send via Form" below.'))}catch{window.clearTimeout(ie),R("error"),S('Direct relay timed out or blocked from local/dev origin. Click "Send via Gmail Web" below to send immediately.')}},Y=async()=>{await navigator.clipboard.writeText(`To: ${Cr}
Subject: ${L()}

${F()}`),N(!0),setTimeout(()=>N(!1),2e3)};return E==="sent"?b.jsxs("div",{className:"p-8 rounded-2xl bg-white border border-[#F2D5C4] shadow-md space-y-4",children:[b.jsxs("div",{className:"inline-flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold uppercase",children:[b.jsx(ts,{className:"w-4 h-4"}),b.jsxs("span",{children:["Dispatched to ",Cr]})]}),b.jsx("h3",{className:"text-2xl font-extrabold text-[#1F1D1B]",children:"Inquiry Received"}),b.jsxs("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:["Your project brief was routed directly to ",b.jsx("strong",{children:Cr}),". We typically respond within 12 hours with a scoped practical plan and demo walkthrough."]}),b.jsx("button",{type:"button",onClick:()=>R("idle"),className:"px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#EED6C8] rounded-full hover:bg-[#EA580C] hover:text-white transition-colors",children:"Send Another Inquiry"})]}):b.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-white border border-[#F2D5C4] space-y-5 shadow-lg shadow-orange-950/5",children:[b.jsxs("form",{onSubmit:C,className:"space-y-5",children:[b.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2 border-b border-neutral-200 pb-4",children:[b.jsxs("div",{className:"flex items-center gap-2",children:[b.jsx(iT,{className:"w-4 h-4 text-[#EA580C]"}),b.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#1F1D1B]",children:["Gmail Inquiry Connector → ",Cr]})]}),b.jsx("span",{className:"text-[11px] font-mono text-[#6B5E57]",children:"Direct Inbox + Gmail Web Ready"})]}),b.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[b.jsxs("label",{className:"block space-y-1",children:[b.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Your Name *"}),b.jsx("input",{required:!0,value:t,onChange:k=>r(k.target.value),placeholder:"Alex Rivera",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),b.jsxs("label",{className:"block space-y-1",children:[b.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Work Email *"}),b.jsx("input",{required:!0,type:"email",value:o,onChange:k=>l(k.target.value),placeholder:"alex@company.com",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]})]}),b.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[b.jsxs("label",{className:"block space-y-1",children:[b.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Company / Team"}),b.jsx("input",{value:c,onChange:k=>h(k.target.value),placeholder:"Acme Ops",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),b.jsxs("label",{className:"block space-y-1",children:[b.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"What Do You Need?"}),b.jsxs("select",{value:f,onChange:k=>p(k.target.value),className:"w-full px-3 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]",children:[b.jsx("option",{children:"B2B Website & RFQ Upgrade"}),b.jsx("option",{children:"PDF-to-Excel & Workflow Automation"}),b.jsx("option",{children:"Smart TV Queue / Operations Display"}),b.jsx("option",{children:"Full-Stack Web / Portal Build"}),b.jsx("option",{children:"Private Map / Data Utility Tool"})]})]}),b.jsxs("label",{className:"block space-y-1",children:[b.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Budget Band"}),b.jsxs("select",{value:g,onChange:k=>_(k.target.value),className:"w-full px-3 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]",children:[b.jsx("option",{children:"Rs. 3,999 – Rs. 7,500 (Introductory Pilot)"}),b.jsx("option",{children:"Rs. 7,500 – Rs. 18,000 (Portal & Automation)"}),b.jsx("option",{children:"Rs. 18,000 – Rs. 45,000 (Full Custom System)"}),b.jsx("option",{children:"Custom Scope / Monthly Support"})]})]})]}),b.jsxs("label",{className:"block space-y-1",children:[b.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Project Details *"}),b.jsx("textarea",{required:!0,rows:4,value:x,onChange:k=>M(k.target.value),placeholder:"Tell us the workflow, timeline, or demo you'd like built...",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),E==="error"&&b.jsx("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2 text-xs text-amber-900",children:b.jsxs("div",{className:"flex items-start gap-2",children:[b.jsx($w,{className:"w-4 h-4 shrink-0 mt-0.5 text-amber-700"}),b.jsx("span",{children:v})]})}),b.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[b.jsxs("button",{type:"submit",disabled:E==="sending",className:"inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors disabled:opacity-60",children:[b.jsx(aT,{className:"w-4 h-4"}),b.jsx("span",{children:E==="sending"?"Sending (8s max)...":"Send Inquiry Now"})]}),b.jsxs("a",{href:y,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs font-bold transition-colors",children:[b.jsx(Jw,{className:"w-3.5 h-3.5"}),b.jsx("span",{children:"Send via Gmail Web"})]}),b.jsx("a",{href:D,className:"inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full border border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C] text-xs font-bold transition-colors",children:b.jsx("span",{children:"Mail App"})}),b.jsxs("button",{type:"button",onClick:Y,className:"inline-flex items-center gap-1.5 px-3 py-3 rounded-full text-xs font-semibold text-[#6B5E57] hover:text-[#1F1D1B]",children:[b.jsx(Qw,{className:"w-3.5 h-3.5"}),b.jsx("span",{children:P?"Copied Brief!":"Copy Brief"})]})]})]}),E==="error"&&b.jsxs("form",{action:fT,method:"POST",target:"_blank",className:"pt-2 border-t border-[#F5E6DC]",children:[b.jsx("input",{type:"hidden",name:"name",value:t}),b.jsx("input",{type:"hidden",name:"email",value:o}),b.jsx("input",{type:"hidden",name:"company",value:c}),b.jsx("input",{type:"hidden",name:"scope",value:f}),b.jsx("input",{type:"hidden",name:"budget",value:g}),b.jsx("input",{type:"hidden",name:"message",value:x}),b.jsx("input",{type:"hidden",name:"_subject",value:L()}),b.jsx("button",{type:"submit",className:"text-xs font-bold text-[#EA580C] hover:underline",children:"Activate Direct Form Relay (Opens formsubmit.co confirmation once) →"})]})]})},_d=[{id:"site",label:"My business website is slow, broken, or loses quote inquiries",demoId:"leadpilot",scope:"B2B Website & RFQ Upgrade",timeline:"48-hour live proof of concept · Introductory pilots from Rs. 3,999",reply:"I inspect your current website, show you a working mobile quote/WhatsApp prototype before you pay, and wire clean inquiry capture without broken plugins."},{id:"automation",label:"My team wastes hours copying PDFs, quotes & bills into Excel",demoId:"expenseiq",scope:"PDF-to-Excel & Workflow Automation",timeline:"3–7 days · Built around your exact files",reply:"I automate repetitive invoice, bill-of-lading, and statement PDF extraction into tidy Excel tables plus automated reminder emails for your team."},{id:"token",label:"We want a digital token, attendance, or operations TV dashboard",demoId:"tokenboard",scope:"Smart TV Queue / Operations Display",timeline:"1 week pilot · Works over office Wi-Fi",reply:"Turn any standard Android TV and phone into a live clinic queue, canteen order board, or factory status screen with zero costly custom hardware."},{id:"webapp",label:"I need a custom internal approval portal or private map tool",demoId:"lendloop",scope:"Full-Stack Web / Portal Build",timeline:"1–3 weeks · Milestone delivery",reply:"We build a clickable working internal portal you own 100%, with role-based approvals, audit history, and zero messy spreadsheet chaos."}],pT=[{step:"01 · Live Working Proof First",title:"Inspect Before Committing",detail:"For websites, booking portals, or automation tools, we build an interactive proof of concept tailored to your business workflow so you validate quality upfront."},{step:"02 · 100% Client Ownership",title:"Zero Vendor Lock-In",detail:"Every domain, codebase, and workflow runs cleanly under your accounts with plain-English handover notes—no bloated retainers or hidden traps."},{step:"03 · Built for Non-Tech Teams",title:"Web, Automation & Floor Displays",detail:"From sub-1s mobile inquiry portals to automated PDF-to-Excel reporting and Smart TV queue displays, we solve daily operational bottlenecks cleanly."}],Qi=({children:s,delay:e=0,className:t="",id:r})=>{const o=Me.useRef(null),[l,c]=Me.useState(!1);return Me.useEffect(()=>{const h=o.current;if(!h)return;const f=new IntersectionObserver(p=>{var g;(g=p[0])!=null&&g.isIntersecting&&(c(!0),f.disconnect())},{threshold:.1});return f.observe(h),()=>f.disconnect()},[]),b.jsx("div",{id:r,ref:o,style:{transitionDelay:`${e}ms`},className:`transition-all duration-700 ease-out ${l?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-7 scale-[0.98]"} ${t}`,children:s})},mT=()=>{const[s,e]=Me.useState("all"),[t,r]=Me.useState("lendloop"),[o,l]=Me.useState("site"),[c,h]=Me.useState(null),[f,p]=Me.useState(void 0),[g,_]=Me.useState(void 0),[x,M]=Me.useState(0);Me.useEffect(()=>{const N=()=>{const L=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);M(Math.round(window.scrollY/L*100))};return window.addEventListener("scroll",N,{passive:!0}),()=>window.removeEventListener("scroll",N)},[]);const E=s==="all"?Xa:Xa.filter(N=>N.category===s),R=Xa.find(N=>N.id===t)||Xa[0],v=N=>{var L;h(null),r(N),(L=document.getElementById("live-demo"))==null||L.scrollIntoView({behavior:"smooth"})},S=N=>{var L;h(null),p(N.toLowerCase().includes("token")||N.toLowerCase().includes("tv")?"Smart TV Queue / Operations Display":N.toLowerCase().includes("rfq")||N.toLowerCase().includes("lead")?"B2B Website & RFQ Upgrade":N.toLowerCase().includes("geo")?"Private Map / Data Utility Tool":N.toLowerCase().includes("expense")?"PDF-to-Excel & Workflow Automation":"Full-Stack Web / Portal Build"),_(`Hi AxiomGrid team — I saw "${N}" in your showcase and would like something similar for my business.`),(L=document.getElementById("contact"))==null||L.scrollIntoView({behavior:"smooth"})},P=N=>{var L;(L=document.getElementById(N))==null||L.scrollIntoView({behavior:"smooth"})};return b.jsxs("div",{className:"min-h-screen bg-[#FFF3EB] text-[#1F1D1B] font-sans selection:bg-[#EA580C] selection:text-white",children:[b.jsx("div",{className:"fixed top-0 left-0 right-0 h-1 z-50 bg-[#FCE2D2]",children:b.jsx("div",{className:"h-full bg-gradient-to-r from-[#EA580C] to-[#FB7185] transition-[width] duration-75",style:{width:`${x}%`}})}),b.jsx("header",{className:"sticky top-0 z-40 bg-[#FFF3EB]/85 backdrop-blur-md border-b border-[#F2D8C7]",children:b.jsxs("div",{className:"max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4",children:[b.jsxs("button",{type:"button",onClick:()=>P("top"),className:"flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-[#1F1D1B]",children:[b.jsx("span",{className:"w-8 h-8 rounded-xl bg-[#EA580C] text-white flex items-center justify-center shadow-sm",children:b.jsx(oT,{className:"w-4 h-4"})}),b.jsx("span",{children:"AxiomGrid AI Labs"})]}),b.jsxs("nav",{className:"hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4D46]",children:[b.jsx("button",{type:"button",onClick:()=>P("services"),className:"hover:text-[#EA580C] transition-colors",children:"What We Do"}),b.jsx("button",{type:"button",onClick:()=>P("showcase"),className:"hover:text-[#EA580C] transition-colors",children:"Our Work"}),b.jsx("button",{type:"button",onClick:()=>P("live-demo"),className:"hover:text-[#EA580C] transition-colors",children:"Try Live Demos"}),b.jsx("button",{type:"button",onClick:()=>P("process"),className:"hover:text-[#EA580C] transition-colors",children:"How We Work"})]}),b.jsxs("div",{className:"flex items-center gap-2.5",children:[b.jsxs("a",{href:"./AxiomGrid_Capability_Deck.pdf",target:"_blank",rel:"noreferrer",className:"hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EED6C8] hover:border-[#EA580C] text-xs font-bold text-[#1F1D1B] transition-colors",children:[b.jsx(Mg,{className:"w-3.5 h-3.5 text-[#EA580C]"}),b.jsx("span",{children:"Company PDF"})]}),b.jsx("button",{type:"button",onClick:()=>P("contact"),className:"px-4 py-2.5 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm",children:"Get a Free Demo"})]})]})}),b.jsxs("section",{id:"top",className:"relative overflow-hidden bg-[#FFF3EB]",children:[b.jsx(Xw,{}),b.jsx("div",{className:"relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28",children:b.jsxs("div",{className:"max-w-2xl space-y-6",children:[b.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur border border-[#F2D5C4] text-xs font-semibold text-[#C2410C] shadow-sm",children:[b.jsx("span",{className:"w-2 h-2 rounded-full bg-[#EA580C] animate-pulse"}),b.jsx("span",{children:"Hi, I'm Raghavendra · B2B Websites, Portals & Automation"})]}),b.jsx("h1",{className:"text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#1F1D1B]",children:"Smart Websites & Tools Built to Save Time and Win Clients."}),b.jsxs("p",{className:"text-lg sm:text-xl text-[#5A4D46] leading-relaxed",children:["I build fast business websites, instant RFQ portals, PDF-to-Excel extractors, and operations dashboards that cut manual work."," ",b.jsx("strong",{className:"text-[#1F1D1B]",children:"Inspect a working proof of concept before you commit."})]}),b.jsxs("div",{className:"flex flex-wrap items-center gap-3.5 pt-2",children:[b.jsxs("button",{type:"button",onClick:()=>P("contact"),className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all hover:-translate-y-0.5",children:[b.jsx("span",{children:"Request a Custom Preview"}),b.jsx(yg,{className:"w-4 h-4"})]}),b.jsxs("button",{type:"button",onClick:()=>P("showcase"),className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-[#EED6C8] text-[#1F1D1B] text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5",children:[b.jsx(F0,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Explore Real Examples"})]})]}),b.jsxs("div",{className:"pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6B5E57]",children:[b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx(ts,{className:"w-4 h-4 text-[#EA580C]"})," Working preview before payment"]}),b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx(ts,{className:"w-4 h-4 text-[#EA580C]"})," Plain-English handover & support"]}),b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx(ts,{className:"w-4 h-4 text-[#EA580C]"})," 100% transparent code & ownership"]})]})]})})]}),b.jsx("section",{id:"services",className:"bg-white border-y border-[#F2E4DA] py-20",children:b.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-16",children:[b.jsx(Qi,{className:"rounded-3xl bg-[#FFF9F5] border border-[#F2DFD3] p-6 sm:p-8 shadow-sm",children:b.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",children:[b.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[b.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:[b.jsx(Zw,{className:"w-4 h-4"}),b.jsx("span",{children:"Interactive Fit Finder · 30 Seconds"})]}),b.jsx("h2",{className:"text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1D1B]",children:"What are you trying to solve right now?"}),b.jsx("div",{className:"space-y-2",children:_d.map(N=>b.jsxs("button",{type:"button",onClick:()=>l(N.id),className:`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold border transition-all flex items-center justify-between gap-2 ${o===N.id?"bg-[#EA580C] border-[#EA580C] text-white shadow-sm":"bg-white border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C]"}`,children:[b.jsx("span",{children:N.label}),b.jsx(yg,{className:"w-4 h-4 shrink-0"})]},N.id))})]}),(()=>{const N=_d.find(L=>L.id===o)||_d[0];return b.jsxs("div",{className:"lg:col-span-6 rounded-2xl bg-white border border-[#F2D5C4] p-6 space-y-4 shadow-sm",children:[b.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:["Recommended Approach • ",N.timeline]}),b.jsx("h3",{className:"text-xl font-extrabold text-[#1F1D1B]",children:N.scope}),b.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:N.reply}),b.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[b.jsx("button",{type:"button",onClick:()=>v(N.demoId),className:"px-4 py-2.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Matching Demo"}),b.jsx("button",{type:"button",onClick:()=>{p(N.scope),_(`Hi Raghavendra — I selected "${N.label}" on your site and would like a preview/quote.`),P("contact")},className:"px-5 py-2.5 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs font-bold transition-colors",children:"Ask Me About This →"})]})]})})()]})}),b.jsxs("div",{children:[b.jsxs(Qi,{className:"max-w-2xl mb-10 space-y-2",children:[b.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:"What We Can Build For You"}),b.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight",children:"Simple, reliable solutions for everyday business bottlenecks."})]}),b.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[{id:"lendloop",icon:nT,title:"Fast Websites & Client Portals",text:"Replace slow websites or messy spreadsheets with clean mobile pages, instant appointment booking, and easy team dashboards."},{id:"expenseiq",icon:Kw,title:"Document & Reminder Automation",text:"Turn PDFs, bills, and bank statements into tidy spreadsheets automatically, and send timely WhatsApp or email reminders without manual follow-up."},{id:"tokenboard",icon:sT,title:"Smart Operations & Queue Displays",text:"Turn any Android TV or tablet into a live clinic token screen, canteen order board, or factory status display running over office Wi-Fi."}].map((N,L)=>b.jsx(Qi,{delay:L*100,children:b.jsxs("div",{onClick:()=>v(N.id),className:"cursor-pointer h-full rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] p-7 space-y-3 hover:shadow-md hover:border-[#EA580C]/50 transition-all",children:[b.jsx("div",{className:"w-11 h-11 rounded-xl bg-[#FFE8D9] text-[#EA580C] flex items-center justify-center",children:b.jsx(N.icon,{className:"w-5 h-5"})}),b.jsx("h3",{className:"text-xl font-bold text-[#1F1D1B]",children:N.title}),b.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:N.text}),b.jsx("div",{className:"pt-2 text-xs font-bold text-[#EA580C]",children:"Try Interactive Example →"})]})},N.title))})]})]})}),b.jsx("section",{id:"showcase",className:"bg-[#FFF3EB] py-20",children:b.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-10",children:[b.jsxs(Qi,{className:"flex flex-wrap items-end justify-between gap-4",children:[b.jsxs("div",{className:"max-w-xl space-y-2",children:[b.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:"Proven Examples (Company + Personal Portfolio)"}),b.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight",children:"Real tools we've already built and tested."})]}),b.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"all",label:"All Work"},{id:"business",label:"Portals, Websites & Displays"},{id:"automation",label:"PDF, Maps & Operations"}].map(N=>b.jsx("button",{type:"button",onClick:()=>e(N.id),className:`px-4 py-2 rounded-full text-xs font-bold transition-all ${s===N.id?"bg-[#EA580C] text-white shadow-sm":"bg-white text-[#5A4D46] border border-[#EED6C8] hover:border-[#EA580C]"}`,children:N.label},N.id))})]}),b.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:E.map((N,L)=>b.jsx(Qi,{delay:L%3*90,children:b.jsxs("article",{className:"h-full rounded-2xl bg-white border border-[#F2DFD3] p-6 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",children:[b.jsxs("div",{className:"space-y-3",children:[b.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-[#EA580C]",children:N.sourceLabel}),b.jsx("h3",{className:"text-xl font-extrabold text-[#1F1D1B]",children:N.name}),b.jsx("div",{className:"text-xs font-semibold text-[#9A3412] bg-[#FFF3EB] px-3 py-1.5 rounded-lg inline-block",children:N.plainBenefit}),b.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:N.description})]}),b.jsxs("div",{className:"pt-4 mt-5 border-t border-[#F7EAE1] flex items-center justify-between gap-2",children:[b.jsxs("span",{className:"text-xs font-semibold text-[#1F1D1B] flex items-center gap-1",children:[b.jsx(ts,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),N.realOutcome]}),b.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[b.jsx("button",{type:"button",onClick:()=>v(N.id),className:"px-3 py-1.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Preview"}),b.jsxs("button",{type:"button",onClick:()=>h(N),className:"text-xs font-bold text-[#5A4D46] hover:text-[#EA580C] inline-flex items-center gap-0.5",children:["Details ",b.jsx(Sg,{className:"w-3.5 h-3.5"})]})]})]})]})},N.id))})]})}),b.jsx("section",{id:"live-demo",className:"bg-white border-y border-[#F2E4DA] py-20",children:b.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-16",children:[b.jsxs(Qi,{className:"space-y-6",children:[b.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-4",children:[b.jsxs("div",{children:[b.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-1",children:"Interactive Sandbox"}),b.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"See how our tools work before we build yours"})]}),b.jsx("div",{className:"flex flex-wrap gap-2",children:Xa.map(N=>b.jsx("button",{type:"button",onClick:()=>r(N.id),className:`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${t===N.id?"bg-[#1F1D1B] text-white":"bg-[#FFF3EB] text-[#5A4D46] hover:bg-[#FFE4D1]"}`,children:N.name},N.id))})]}),b.jsx(cT,{slug:R.id,name:R.name,onRequestSimilar:S})]}),b.jsxs(Qi,{id:"process",className:"space-y-8 pt-4",children:[b.jsxs("div",{className:"max-w-2xl",children:[b.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-1",children:"Why Teams Work With Us"}),b.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"Reliable delivery, full ownership, and working proof first."})]}),b.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:pT.map(N=>b.jsxs("div",{className:"rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] p-6 flex flex-col justify-between space-y-3",children:[b.jsxs("div",{className:"flex items-center justify-between",children:[b.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#EA580C]",children:N.step}),b.jsx(U0,{className:"w-4 h-4 text-[#EA580C]"})]}),b.jsx("h3",{className:"text-lg font-extrabold text-[#1F1D1B]",children:N.title}),b.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:N.detail})]},N.step))})]})]})}),b.jsx("section",{id:"contact",className:"bg-[#FFE8D9] py-20",children:b.jsxs("div",{className:"max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start",children:[b.jsxs(Qi,{className:"lg:col-span-5 space-y-4",children:[b.jsxs("div",{className:"text-xs font-bold uppercase tracking-widest text-[#C2410C] flex items-center gap-1.5",children:[b.jsx(rT,{className:"w-4 h-4"}),b.jsx("span",{children:"Direct Founder Connection"})]}),b.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F1D1B]",children:"Talk directly with the builder—no sales middlemen."}),b.jsxs("p",{className:"text-base text-[#5A4D46] leading-relaxed",children:["Hi, I'm ",b.jsx("strong",{children:"Raghavendra V"})," (Founder, AxiomGrid AI Labs). Tell me what slows your website, workflow, or video pipeline down—I read every note personally at ",b.jsx("strong",{children:"axiomgrid.ai@gmail.com"})," and reply with a real working idea."]}),b.jsxs("div",{className:"pt-2 space-y-2 text-sm text-[#5A4D46]",children:[b.jsxs("div",{children:[b.jsx("strong",{children:"Email:"})," axiomgrid.ai@gmail.com"]}),b.jsxs("div",{children:[b.jsx("strong",{children:"Public Video Showcase:"})," axiomgridai.github.io/edit-showcase"]}),b.jsxs("div",{children:[b.jsx("strong",{children:"GitHub Portfolios:"})," axiomgridAI · Raghav-7"]})]}),b.jsx("div",{className:"pt-2",children:b.jsxs("a",{href:"./AxiomGrid_Capability_Deck.pdf",target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EED6C8] hover:border-[#EA580C] text-xs font-bold text-[#1F1D1B] transition-colors shadow-sm",children:[b.jsx(Mg,{className:"w-4 h-4 text-[#EA580C]"}),b.jsx("span",{children:"Download Company Capability Deck (PDF)"})]})})]}),b.jsx(Qi,{delay:100,className:"lg:col-span-7",children:b.jsx(hT,{presetScope:f,presetMessage:g})})]})}),b.jsx("footer",{className:"bg-white border-t border-[#F2E4DA] py-8",children:b.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B5E57]",children:[b.jsx("div",{children:"© 2026 AxiomGrid AI Labs · Built with React & Three.js"}),b.jsxs("div",{className:"flex flex-wrap items-center gap-5",children:[b.jsx("button",{type:"button",onClick:()=>P("services"),className:"hover:text-[#EA580C]",children:"Services"}),b.jsx("button",{type:"button",onClick:()=>P("showcase"),className:"hover:text-[#EA580C]",children:"Examples"}),b.jsx("a",{href:"./AxiomGrid_Capability_Deck.pdf",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"Capability PDF"}),b.jsx("a",{href:"https://github.com/axiomgridAI",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"AxiomGrid GitHub"}),b.jsx("a",{href:"https://github.com/Raghav-7",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"Founder GitHub"}),b.jsx("a",{href:"mailto:axiomgrid.ai@gmail.com",className:"hover:text-[#EA580C]",children:"axiomgrid.ai@gmail.com"})]})]})}),c&&b.jsx("div",{className:"fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4",onClick:()=>h(null),children:b.jsxs("div",{className:"bg-white border border-[#F2D5C4] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-5 relative",onClick:N=>N.stopPropagation(),children:[b.jsx("button",{type:"button",onClick:()=>h(null),"aria-label":"Close details",className:"absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FFF3EB] hover:bg-[#FFE4D1] flex items-center justify-center text-[#1F1D1B]",children:b.jsx(lT,{className:"w-4 h-4"})}),b.jsxs("div",{className:"space-y-2 pr-8",children:[b.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:c.sourceLabel}),b.jsx("h3",{className:"text-2xl font-extrabold text-[#1F1D1B]",children:c.name}),b.jsx("div",{className:"text-xs font-semibold text-[#9A3412] bg-[#FFF3EB] px-3 py-1.5 rounded-lg inline-block",children:c.plainBenefit})]}),b.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:c.description}),b.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3] text-xs space-y-1.5",children:[b.jsx("div",{className:"font-bold text-[#1F1D1B]",children:"Key Outcome:"}),b.jsxs("div",{className:"flex items-center gap-1.5 text-emerald-700 font-semibold",children:[b.jsx(ts,{className:"w-4 h-4 shrink-0"}),b.jsx("span",{children:c.realOutcome})]})]}),b.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[b.jsx("button",{type:"button",onClick:()=>v(c.id),className:"px-4 py-2.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Live Sandbox"}),b.jsx("button",{type:"button",onClick:()=>S(c.name),className:"px-5 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Build Similar for My Business"}),b.jsxs("a",{href:c.linkUrl,target:"_blank",rel:"noreferrer",className:"ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#5A4D46] hover:text-[#EA580C]",children:["External Link ",b.jsx(Sg,{className:"w-3.5 h-3.5"})]})]})]})})]})},gT=()=>b.jsxs(b.Fragment,{children:[b.jsx(y_,{}),b.jsxs(g_,{children:[b.jsx(Sd,{path:"/",element:b.jsx(mT,{})}),b.jsx(Sd,{path:"*",element:b.jsx(p_,{to:"/",replace:!0})})]})]});Tx.createRoot(document.getElementById("root")).render(b.jsx(Tg.StrictMode,{children:b.jsx(__,{children:b.jsx(gT,{})})}));
