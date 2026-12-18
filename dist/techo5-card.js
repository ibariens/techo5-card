/*!
MIT License

Copyright (c) 2026 Yuri Gelfand
Copyright (c) 2026 TECHO5 Card contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
if (!customElements.get('techo5-card')) {
"use strict";(()=>{var hr=Object.defineProperty;var pr=Object.getOwnPropertyDescriptor;var h=(s,i,e,t)=>{for(var r=t>1?void 0:t?pr(i,e):i,n=s.length-1,a;n>=0;n--)(a=s[n])&&(r=(t?a(i,e,r):a(r))||r);return t&&r&&hr(i,e,r),r};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ee=globalThis,Oe=Ee.ShadowRoot&&(Ee.ShadyCSS===void 0||Ee.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Mt=Symbol(),Tt=new WeakMap,Pe=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==Mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(Oe&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=Tt.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&Tt.set(e,i))}return i}toString(){return this.cssText}},x=s=>new Pe(typeof s=="string"?s:s+"",void 0,Mt);var Ht=(s,i)=>{if(Oe)s.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),r=Ee.litNonce;r!==void 0&&t.setAttribute("nonce",r),t.textContent=e.cssText,s.appendChild(t)}},tt=Oe?s=>s:s=>s instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return x(e)})(s):s;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:ur,defineProperty:fr,getOwnPropertyDescriptor:mr,getOwnPropertyNames:gr,getOwnPropertySymbols:yr,getPrototypeOf:br}=Object,Re=globalThis,Et=Re.trustedTypes,vr=Et?Et.emptyScript:"",xr=Re.reactiveElementPolyfillSupport,fe=(s,i)=>s,me={toAttribute(s,i){switch(i){case Boolean:s=s?vr:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,i){let e=s;switch(i){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Ie=(s,i)=>!ur(s,i),Pt={attribute:!0,type:String,converter:me,reflect:!1,useDefault:!1,hasChanged:Ie};Symbol.metadata??=Symbol("metadata"),Re.litPropertyMetadata??=new WeakMap;var W=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=Pt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),r=this.getPropertyDescriptor(i,t,e);r!==void 0&&fr(this.prototype,i,r)}}static getPropertyDescriptor(i,e,t){let{get:r,set:n}=mr(this.prototype,i)??{get(){return this[e]},set(a){this[e]=a}};return{get:r,set(a){let o=r?.call(this);n?.call(this,a),this.requestUpdate(i,o,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Pt}static _$Ei(){if(this.hasOwnProperty(fe("elementProperties")))return;let i=br(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(fe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fe("properties"))){let e=this.properties,t=[...gr(e),...yr(e)];for(let r of t)this.createProperty(r,e[r])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let r=this._$Eu(e,t);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let r of t)e.unshift(tt(r))}else i!==void 0&&e.push(tt(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ht(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,t);if(r!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:me).toAttribute(e,t.type);this._$Em=i,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(i,e){let t=this.constructor,r=t._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let n=t.getPropertyOptions(r),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:me;this._$Em=r;let o=a.fromAttribute(e,n.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(i,e,t,r=!1,n){if(i!==void 0){let a=this.constructor;if(r===!1&&(n=this[i]),t??=a.getPropertyOptions(i),!((t.hasChanged??Ie)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(i)&&!this.hasAttribute(a._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:r,wrapped:n},a){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,a??e??this[i]),n!==!0||a!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[r,n]of t){let{wrapped:a}=n,o=this[r];a!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,n,o)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};W.elementStyles=[],W.shadowRootOptions={mode:"open"},W[fe("elementProperties")]=new Map,W[fe("finalized")]=new Map,xr?.({ReactiveElement:W}),(Re.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ct=globalThis,Ot=s=>s,ze=ct.trustedTypes,Rt=ze?ze.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ut="$lit$",G=`lit$${Math.random().toFixed(9).slice(2)}$`,Ft="?"+G,wr=`<${Ft}>`,J=document,ye=()=>J.createComment(""),be=s=>s===null||typeof s!="object"&&typeof s!="function",lt=Array.isArray,_r=s=>lt(s)||typeof s?.[Symbol.iterator]=="function",it=`[ 	
\f\r]`,ge=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,It=/-->/g,zt=/>/g,X=RegExp(`>|${it}(?:([^\\s"'>=/]+)(${it}*=${it}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Nt=/'/g,Dt=/"/g,Wt=/^(?:script|style|textarea|title)$/i,dt=s=>(i,...e)=>({_$litType$:s,strings:i,values:e}),l=dt(1),b=dt(2),Vs=dt(3),j=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Bt=new WeakMap,Q=J.createTreeWalker(J,129);function jt(s,i){if(!lt(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Rt!==void 0?Rt.createHTML(i):i}var $r=(s,i)=>{let e=s.length-1,t=[],r,n=i===2?"<svg>":i===3?"<math>":"",a=ge;for(let o=0;o<e;o++){let c=s[o],d,u,f=-1,m=0;for(;m<c.length&&(a.lastIndex=m,u=a.exec(c),u!==null);)m=a.lastIndex,a===ge?u[1]==="!--"?a=It:u[1]!==void 0?a=zt:u[2]!==void 0?(Wt.test(u[2])&&(r=RegExp("</"+u[2],"g")),a=X):u[3]!==void 0&&(a=X):a===X?u[0]===">"?(a=r??ge,f=-1):u[1]===void 0?f=-2:(f=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?X:u[3]==='"'?Dt:Nt):a===Dt||a===Nt?a=X:a===It||a===zt?a=ge:(a=X,r=void 0);let y=a===X&&s[o+1].startsWith("/>")?" ":"";n+=a===ge?c+wr:f>=0?(t.push(d),c.slice(0,f)+Ut+c.slice(f)+G+y):c+G+(f===-2?o:y)}return[jt(s,n+(s[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},ve=class s{constructor({strings:i,_$litType$:e},t){let r;this.parts=[];let n=0,a=0,o=i.length-1,c=this.parts,[d,u]=$r(i,e);if(this.el=s.createElement(d,t),Q.currentNode=this.el.content,e===2||e===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(r=Q.nextNode())!==null&&c.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let f of r.getAttributeNames())if(f.endsWith(Ut)){let m=u[a++],y=r.getAttribute(f).split(G),_=/([.?@])?(.*)/.exec(m);c.push({type:1,index:n,name:_[2],strings:y,ctor:_[1]==="."?st:_[1]==="?"?nt:_[1]==="@"?at:ae}),r.removeAttribute(f)}else f.startsWith(G)&&(c.push({type:6,index:n}),r.removeAttribute(f));if(Wt.test(r.tagName)){let f=r.textContent.split(G),m=f.length-1;if(m>0){r.textContent=ze?ze.emptyScript:"";for(let y=0;y<m;y++)r.append(f[y],ye()),Q.nextNode(),c.push({type:2,index:++n});r.append(f[m],ye())}}}else if(r.nodeType===8)if(r.data===Ft)c.push({type:2,index:n});else{let f=-1;for(;(f=r.data.indexOf(G,f+1))!==-1;)c.push({type:7,index:n}),f+=G.length-1}n++}}static createElement(i,e){let t=J.createElement("template");return t.innerHTML=i,t}};function ne(s,i,e=s,t){if(i===j)return i;let r=t!==void 0?e._$Co?.[t]:e._$Cl,n=be(i)?void 0:i._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(s),r._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=r:e._$Cl=r),r!==void 0&&(i=ne(s,r._$AS(s,i.values),r,t)),i}var rt=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,r=(i?.creationScope??J).importNode(e,!0);Q.currentNode=r;let n=Q.nextNode(),a=0,o=0,c=t[0];for(;c!==void 0;){if(a===c.index){let d;c.type===2?d=new xe(n,n.nextSibling,this,i):c.type===1?d=new c.ctor(n,c.name,c.strings,this,i):c.type===6&&(d=new ot(n,this,i)),this._$AV.push(d),c=t[++o]}a!==c?.index&&(n=Q.nextNode(),a++)}return Q.currentNode=J,r}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},xe=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,r){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=ne(this,i,e),be(i)?i===p||i==null||i===""?(this._$AH!==p&&this._$AR(),this._$AH=p):i!==this._$AH&&i!==j&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):_r(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==p&&be(this._$AH)?this._$AA.nextSibling.data=i:this.T(J.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,r=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=ve.createElement(jt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===r)this._$AH.p(e);else{let n=new rt(r,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(i){let e=Bt.get(i.strings);return e===void 0&&Bt.set(i.strings,e=new ve(i)),e}k(i){lt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,r=0;for(let n of i)r===e.length?e.push(t=new s(this.O(ye()),this.O(ye()),this,this.options)):t=e[r],t._$AI(n),r++;r<e.length&&(this._$AR(t&&t._$AB.nextSibling,r),e.length=r)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=Ot(i).nextSibling;Ot(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},ae=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,r,n){this.type=1,this._$AH=p,this._$AN=void 0,this.element=i,this.name=e,this._$AM=r,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(i,e=this,t,r){let n=this.strings,a=!1;if(n===void 0)i=ne(this,i,e,0),a=!be(i)||i!==this._$AH&&i!==j,a&&(this._$AH=i);else{let o=i,c,d;for(i=n[0],c=0;c<n.length-1;c++)d=ne(this,o[t+c],e,c),d===j&&(d=this._$AH[c]),a||=!be(d)||d!==this._$AH[c],d===p?i=p:i!==p&&(i+=(d??"")+n[c+1]),this._$AH[c]=d}a&&!r&&this.j(i)}j(i){i===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},st=class extends ae{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===p?void 0:i}},nt=class extends ae{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==p)}},at=class extends ae{constructor(i,e,t,r,n){super(i,e,t,r,n),this.type=5}_$AI(i,e=this){if((i=ne(this,i,e,0)??p)===j)return;let t=this._$AH,r=i===p&&t!==p||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,n=i!==p&&(t===p||r);r&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},ot=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){ne(this,i)}};var kr=ct.litHtmlPolyfillSupport;kr?.(ve,xe),(ct.litHtmlVersions??=[]).push("3.3.3");var qt=(s,i,e)=>{let t=e?.renderBefore??i,r=t._$litPart$;if(r===void 0){let n=e?.renderBefore??null;t._$litPart$=r=new xe(i.insertBefore(ye(),n),n,void 0,e??{})}return r._$AI(s),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ht=globalThis,w=class extends W{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=qt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};w._$litElement$=!0,w.finalized=!0,ht.litElementHydrateSupport?.({LitElement:w});var Sr=ht.litElementPolyfillSupport;Sr?.({LitElement:w});(ht.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $=s=>(i,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(s,i)}):customElements.define(s,i)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ar={attribute:!0,type:String,converter:me,reflect:!1,hasChanged:Ie},Cr=(s=Ar,i,e)=>{let{kind:t,metadata:r}=e,n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),t==="setter"&&((s=Object.create(s)).wrapped=!0),n.set(e.name,s),t==="accessor"){let{name:a}=e;return{set(o){let c=i.get.call(this);i.set.call(this,o),this.requestUpdate(a,c,s,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,s,o),o}}}if(t==="setter"){let{name:a}=e;return function(o){let c=this[a];i.call(this,o),this.requestUpdate(a,c,s,!0,o)}}throw Error("Unsupported decorator location: "+t)};function g(s){return(i,e)=>typeof e=="object"?Cr(s,i,e):((t,r,n)=>{let a=r.hasOwnProperty(n);return r.constructor.createProperty(n,t),a?Object.getOwnPropertyDescriptor(r,n):void 0})(s,i,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function v(s){return g({...s,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var we=12,Vt=2.2,N=100,O=100,Gt=500;function Kt(s,i){let e=Array.from({length:we},(t,r)=>{let n=-90+360/we*r+Vt/2,a=-90+360/we*(r+1)-Vt/2;return Hr(93,82,n,a)});return b`
    <svg viewBox="0 0 200 200" role="img" aria-label="Echo Dot">
      <defs>
        <radialGradient id="top" cx="38%" cy="30%" r="78%">
          <stop offset="0%" stop-color="var(--el-top-high)"></stop>
          <stop offset="100%" stop-color="var(--el-top)"></stop>
        </radialGradient>
        <filter id="blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4"></feGaussianBlur>
        </filter>
      </defs>

      ${s.body?Mr():Yt()}

      <circle cx=${N} cy=${O} r="97" fill="var(--el-shell)"></circle>
      <circle cx=${N} cy=${O} r="97" fill="none" stroke="var(--el-edge)" stroke-width="1"></circle>

      <g class="halo" filter="url(#blur)" style="opacity:${s.glow}">
        ${e.map((t,r)=>b`<path d=${t} style="fill:${s.segments[r].opacity?s.segments[r].fill:"transparent"}"></path>`)}
      </g>

      ${e.map((t,r)=>b`<path
          class="segment"
          data-picked=${String(s.picked===r)}
          data-divisible=${String(s.divisible)}
          d=${t}
          style="fill:${s.segments[r].fill};opacity:${s.segments[r].opacity}"
          @click=${s.divisible?()=>i.segment(r):i.ring}
        ></path>`)}

      <circle cx=${N} cy=${O} r="79" fill="url(#top)"></circle>
      <circle cx=${N} cy=${O} r="79" fill="none" stroke="var(--el-edge)" stroke-width="1"></circle>

      ${s.lux?b`<text
            class="lux"
            x=${N}
            y=${O+5}
            text-anchor="middle"
            style="--lit:${s.lux.lit}"
          >${Math.round(s.lux.value)}<tspan class="unit" dx="3.5">lx</tspan></text>`:""}


      ${pt(N,O-46,b`<path d="M-4.5 0h9M0 -4.5v9"></path>`,"Volume up",()=>i.volume(1))}
      <g
        class="btn"
        data-lit=${String(s.holding)}
        transform="translate(${N+46} ${O})"
        role="button"
        tabindex="0"
        aria-label=${s.holding?"Wake the second assistant":"Wake"}
        @pointerdown=${()=>i.action("down")}
        @pointerup=${()=>i.action("up")}
        @pointerleave=${()=>i.action("cancel")}
        @pointercancel=${()=>i.action("cancel")}
      >
        <circle class="face" cx="0" cy="0" r="13"></circle>
        <g class="glyph"><circle cx="0" cy="0" r="4.5"></circle></g>
      </g>
      ${pt(N,O+46,b`<path d="M-4.5 0h9"></path>`,"Volume down",()=>i.volume(-1))}
      ${pt(N-46,O,Tr(s.muted),s.muted?"Microphone muted":"Microphone live",i.mute,s.muted)}
    </svg>
  `}function pt(s,i,e,t,r,n=!1){return b`<g class="btn" data-lit=${String(n)} transform="translate(${s} ${i})"
    role="button" tabindex="0" aria-label=${t} @click=${r}>
    <circle class="face" cx="0" cy="0" r="13"></circle>
    <g class="glyph">${e}</g>
  </g>`}function Tr(s){return b`
    <path d="M-2.6 -5.2a2.6 2.6 0 0 1 5.2 0v4a2.6 2.6 0 0 1-5.2 0z"></path>
    <path d="M-4.6 -0.6a4.6 4.6 0 0 0 9.2 0"></path>
    <path d="M0 3.8v2.6"></path>
    ${s?b`<path d="M-6.4 6.4L6.4 -6.4"></path>`:Yt()}
  `}function Yt(){return b``}var ee=O+70,De=16;function Mr(){let s=`M3 ${O}V${ee}A97 ${De} 0 0 0 197 ${ee}V${O}Z`,i=`M3 ${ee-10}A97 ${De} 0 0 0 197 ${ee-10}V${ee}A97 ${De} 0 0 1 3 ${ee}Z`;return b`
    <defs>
      <linearGradient id="cloth" x1="0" x2="1">
        <stop offset="0%" stop-color="var(--el-cloth-dark)"></stop>
        <stop offset="38%" stop-color="var(--el-cloth)"></stop>
        <stop offset="62%" stop-color="var(--el-cloth)"></stop>
        <stop offset="100%" stop-color="var(--el-cloth-dark)"></stop>
      </linearGradient>
      <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.7" fill="var(--el-weave)"></circle>
        <circle cx="3" cy="3" r="0.7" fill="var(--el-weave)"></circle>
      </pattern>
    </defs>
    <ellipse cx=${N} cy=${ee+6} rx="92" ry=${De} fill="var(--el-cast)"></ellipse>
    <path d=${s} fill="url(#cloth)"></path>
    <path d=${s} fill="url(#weave)"></path>
    <path d=${i} fill="var(--el-foot)"></path>
  `}function Hr(s,i,e,t){let r=(y,_)=>{let k=_*Math.PI/180;return[(N+y*Math.cos(k)).toFixed(2),(O+y*Math.sin(k)).toFixed(2)]},[n,a]=r(s,e),[o,c]=r(s,t),[d,u]=r(i,t),[f,m]=r(i,e);return`M${n} ${a}A${s} ${s} 0 0 1 ${o} ${c}L${d} ${u}A${i} ${i} 0 0 0 ${f} ${m}Z`}var Lt=s=>(s||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),ut=Symbol("source entities"),Zt=Symbol("techo5 configuration"),oe=s=>s[Zt];function R(s,i){let e=new Set;for(;i&&!e.has(i);){e.add(i);let t=s.devices?.[i],r=t?.parent_device_id||t?.via_device_id;if(!r||!s.devices?.[r])break;i=r}return i||""}function ft(s){let i=s.services?.esphome||{};return new Set(Object.keys(i).flatMap(e=>{let t=e.match(/^(.+)_(?:announce_house|intercom_call|phone_hangup|phone_answer)$/);return t?[t[1]]:[]}))}function _e(s,i){return Object.values(s.entities||{}).filter(e=>e.device_id&&R(s,e.device_id)===i&&!e.hidden)}function Xt(s){return s.flatMap(i=>{let e=i.entity_id,t=e.match(/^(?:button|media_player|sensor|assist_satellite)\.(.+?)_(?:stop_alarm_or_timer|speaker|phone|assist_satellite|last_heard|cancel_request)$/);return t?[t[1]]:e.startsWith("assist_satellite.")?[e.split(".")[1]]:[]})}function K(s,i){let e=oe(i)?.node;if(e)return e;let t=ft(s);if(!t.size)return"";let r=_e(s,i.id),n=[...new Set(Xt(r).filter(o=>t.has(o)))],a=Lt(i.name);return n.length===1?n[0]:t.has(a)&&(!n.length||n.includes(a))?a:""}function Be(s,i){return oe(i)?.name||i.name||""}function Qt(s){return oe(s)?.phone}function Jt(s){return oe(s)?.entity}function ei(s){let i=new Set;for(let e of Object.values(s.devices||{}))(/techo5/i.test(e.manufacturer||"")||/techo5/i.test(e.model||""))&&i.add(R(s,e.id));return i}function ti(s,i,e){if(i.disabled_by||R(s,i.id)!==i.id)return!1;if(oe(i)||e.has(i.id))return!0;if(!/echo (dot|input|pop)|biscuit|donut|cannoli|brownie|churro|cupcake|radar/i.test(i.model||"")&&(i.manufacturer||!i.name))return!1;let t=K(s,i);return!!t&&!!s.services?.esphome?.[t+"_announce_house"]&&_e(s,i.id).some(r=>r.entity_id.startsWith("assist_satellite.")||r.entity_id.endsWith("_stop_alarm_or_timer"))}function $e(s,i){if(!i.speakers?.length&&!i.node&&!i.entity)return s;let e={...s.devices},t={...s.entities},r=Object.create(s);Object.defineProperties(r,{devices:{value:e},entities:{value:t},[ut]:{value:s.entities}});for(let n of i.speakers||[{node:i.node||"",name:"",entity:i.entity,device_id:i.device_id}]){let a=n.entity||"",o=R(s,n.device_id||s.entities?.[a]?.device_id||s.entities?.[n.phone||""]?.device_id);if(!o&&n.node){let m=Object.values(s.devices||{}).filter(y=>R(s,y.id)===y.id&&(Lt(y.name)===n.node||Xt(_e(s,y.id)).includes(n.node)));m.length===1&&(o=m[0].id)}if(n.device_id&&!s.devices?.[o])continue;let c=n.node||(o&&s.devices[o]?K(s,s.devices[o]):"");if(!o&&!c&&!s.states?.[a])continue;o||="techo5:"+(c||a);let d=e[o],u=n.name||d?.name||c||a,f={...n,node:c,name:u,entity:a.startsWith("assist_satellite.")?a:void 0};e[o]={...d,id:o,name:u,manufacturer:"TECHO5",[Zt]:f};for(let m of Object.keys(s.states||{}))s.entities?.[m]?.device_id||(m===a||m===n.phone||c&&m.split(".")[1]?.startsWith(c+"_"))&&(t[m]={...t[m],entity_id:m,device_id:o})}return r}function ke(s,i){if(i.device_id)return R(s,i.device_id);if(i.entity)return R(s,s.entities?.[i.entity]?.device_id)||"unknown";let e=i.default_speaker||i.node||i.speakers?.[0]?.node;return e?Object.values(s.devices||{}).find(t=>oe(t)?.node===e)?.id||"unknown":""}var ri=new Map;function te(s,...i){let e=new Map;for(let t of i){let[r,...n]=t.split(" ");for(let a of[r,...n])e.set(a,r)}ri.set(s,e)}te("light","ring led_ring light_ring","segment led_ring_segment ring_segment","screen");te("switch","mic_mute microphone_mute","microphone_leveling","microphone_cancel_echo microphone_echo_cancellation","microphone_denoise microphone_noise_reduction","microphone_end_of_speech end_of_speech_on_the_device","microphone_preroll_with_sound microphone_pre_roll_with_wake_sound","speaker_eq","louder_speech","clearer_speech","sendspin","airplay","dlna","spotify_connect","duck_on_near_miss duck_after_a_near_miss","bluetooth_pairing","bluetooth_proxy","update_automatically install_updates_automatically","intercom_drop_in allow_drop_in","intercom_do_not_disturb","send_voice_text","screen_auto_brightness");te("binary_sensor","headphones","microphone_muted","camera_covered");te("number","microphone_gain","microphone_sensitivity room_sensitivity","stop_word_sensitivity","microphone_end_of_speech_pause end_of_speech_pause","wake_threshold wake_word_threshold wake_word_sensitivity","wake_playing_threshold wake_word_threshold_playing","max_listen max_listening_time","max_think max_thinking_time","follow_up follow_up_time","follow_ups follow_ups_in_a_row","reply_buffer","keep_recordings recordings_kept","volume_main volume","volume_voice voice_volume","volume_alerts ring_volume","call_volume","night_volume","media_duck_level music_ducking","bass","treble","speaker_gain","metrics_interval","sendspin_delay");te("select","wake_word","pipeline assistant voice_assistant assist_pipeline","vad_sensitivity finished_speaking_detection","wake_effect wake_word_effect","wake_tone wake_word_tone","follow_up_tone","thinking_effect","replying_effect","reply_delivery","microphone_mixing","microphone_echo_canceller","mute_led_brightness","ring_muted ring_while_muted","failure_effect ring_on_failure","room_reaction ring_follows_the_room","voice_resampling","noise_layer white_noise_layer","media_on_turn music_during_a_turn","audio_output","quiet_hours","sleep_timer","update_channel","alarm_sound","theme screen_theme","clock_format screen_clock_format","clock_face clock_style screen_clock_style","clock_position screen_clock_position","clock_color screen_date_color date_color","screen_font");te("button","wake_assistant wake","cancel_request","test_playback","purge_cache","check_for_updates","restart","alarm_stop stop_alarm_or_timer","alarm_snooze snooze_alarm","phone_answer answer_call","phone_hangup hang_up","next_track","previous_track");te("sensor","lux illuminance","hardware_color","hardware_board","room_level","room_floor","last_wake_word","last_heard","last_reply","last_wake_score","wake_word_load","sendspin_title now_playing_title","sendspin_artist now_playing_artist","phone_peer phone_call","phone","house_word","ip_address","wifi_signal wi_fi_signal","wifi_sent wi_fi_sent","wifi_received wi_fi_received","ble_advertisements","cpu_temperature","radio_temperature","cpu_cores","cpu_cores_online","cpu_usage","load_average","memory_available","free_space","cached_data","last_boot","update_status","update_outcome","next_alarm","timers");var Er=new Set(["wake_assistant","wake_threshold","wake_playing_threshold","wake_effect","wake_tone","thinking_effect","replying_effect","reply_delivery","reply_buffer","max_listen","max_think","follow_up","follow_ups","follow_up_tone","keep_recordings"]);function ii(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function Pr(s,i){for(;;){let e=s.get(i);if(e)return e;let t=i.indexOf("_");if(t<0)return;i=i.slice(t+1)}}function mt(s,i,e){let t=i;if(t.platform&&t.platform!=="esphome")return null;let[r,n]=i.entity_id.split(".");if(!n)return null;if(r==="assist_satellite")return{name:"assist_satellite",slot:0};if(r==="media_player")return{name:"speaker",slot:0};if(r==="update")return{name:"firmware",slot:0};if(r==="camera")return{name:"camera",slot:0};let a=ri.get(r);if(!a)return null;let o=t.device_id?s.devices?.[t.device_id]:void 0,c=s.states?.[i.entity_id]?.attributes?.friendly_name,d=[t.unique_id,e,t.original_name,n,c],u=0;for(let f of d){if(!f)continue;let m=f.replace(/^(?:[a-f0-9]{2}:){5}[a-f0-9]{2}[-/]/i,""),y=/^(\d+)\/[^/]+\/(.+)$/.exec(m);y&&(y[1]==="4"||y[1]==="5")&&(u=Number(y[1])-3);let _=ii(y?y[2]:m),k=/^(.*)_(\d+)$/.exec(_),C=Pr(a,k?.[1]??_);if(!C)continue;let F=Number(k?.[2])||0;if(C==="segment"||C==="noise_layer"){let I=C==="segment"?12:2;if(F>0&&F<=I)return{name:C,slot:F};continue}if(Er.has(C)){let I=[o?.name,n,c].filter(Boolean).join(" "),P=/(?:^|_)assistant_([12])(?:_|$)/.exec(ii(I));return{name:C,slot:u||Number(P?.[1])||F||1}}if(C==="wake_word"||C==="pipeline"){let I=/(?:^|_)(?:assistant|pipeline|wake_word)_2$/.test(n);return{name:C,slot:F===2||!y&&!t.unique_id&&I?2:0}}return{name:C,slot:0}}return null}function si(s){let i=(s??"").toLowerCase(),e=/\b(biscuit|donut|brownie|cannoli|churro|cupcake|radar|cronos|athena|checkers|crown|rook)\b/.exec(i);return e?e[1]:/echo\s+2(?:nd)?\b/.test(i)?"radar":/echo\s+show\s+5\b/.test(i)?"cronos":/echo\s+show\s+8\b/.test(i)?"athena":""}var Ue="techo5-keys",gt=new WeakMap;function yt(s){let i=s.connection;if(!i||!s.user?.is_admin||!s.callWS)return null;let e=s[ut]||s.entities,t=gt.get(i);if(t&&t.display===e)return t.known;let r={display:e,known:t?.known||new Map};return gt.set(i,r),s.callWS({type:"config/entity_registry/list"}).then(n=>{if(!Array.isArray(n)||gt.get(i)!==r)return;let a=new Map;for(let o of n){if(!o.device_id||o.platform!=="esphome")continue;let c=mt(s,o,o.unique_id);c&&a.set(o.entity_id,{entityId:o.entity_id,deviceId:o.device_id,...c,disabled:!!o.disabled_by})}r.known=a,window.dispatchEvent(new Event(Ue))}).catch(()=>{}),r.known}function ni(s,i){let e=yt(s);return i.map(t=>{let r=e?.get(t.entity_id),n=r&&r.deviceId===t.device_id?r:mt(s,t);return{...t,name:n?.name||"",slot:n?.slot||0}})}function Fe(s){let i=new Map;for(let e of s){let t=i.get(e.name);t?t.push(e):i.set(e.name,[e])}for(let e of i.values())e.sort((t,r)=>t.slot-r.slot);return i}var Se=12;function ie(s){if(!s)return[];let i=ei(s);return Object.values(s.devices??{}).filter(e=>ti(s,e,i)).sort((e,t)=>q(e).localeCompare(q(t)))}function q(s){return s?.name_by_user||s?.name||""}function D(s,i){if(!s||(i=i?R(s,i):ie(s)[0]?.id,!i))return null;let e=s.devices?.[i];if(!e)return null;let t=ni(s,_e(s,i)),r=Fe(t),n=c=>r.get(c)?.[0]?.entity_id,a=new Array(Se).fill(void 0);for(let c of r.get("segment")??[]){let d=c.slot-1;d>=0&&d<Se&&(a[d]=c.entity_id)}let o=n("hardware_board");return{device:e,entities:t,by:r,board:si(e.model)||o&&s.states?.[o]?.state||"",satellite:Jt(e)||n("assist_satellite"),player:n("speaker"),update:n("firmware"),ring:n("ring"),segments:a,mute:n("mic_mute")??n("microphone_muted")}}function ai(s){return(s.by.get("wake_assistant")??[]).map(i=>i.entity_id)}function Ae(s,i){let e=i?s?.states?.[i]:void 0;return!e||e.state!=="on"?null:{rgb:e.attributes.rgb_color??[255,255,255],level:(e.attributes.brightness??255)/255}}function Ce(s,i){return!!i&&s?.states?.[i]?.state==="on"}function oi(s,i){return(i?s?.states?.[i]?.state:void 0)??"unavailable"}var We=`.sheet{transition:width .2s ease}.head{display:flex;align-items:center;gap:14px;margin-bottom:16px}.crest{width:44px;height:44px;flex:0 0 auto;display:grid;place-items:center;border-radius:14px;background:color-mix(in srgb,var(--primary-color) 16%,transparent)}.crest ha-icon{--mdc-icon-size: 24px;color:var(--primary-color);display:flex}.titles{flex:1 1 auto;min-width:0}.crown{display:flex;align-items:center;gap:12px;flex:0 0 auto}.crown ha-control-switch{width:52px;--control-switch-thickness: 30px;--control-switch-border-radius: 15px}.crown ha-control-switch.warn{--control-switch-on-color: var(--error-color, #db4437)}.crown .lamp{max-width:168px;--control-select-thickness: 30px;--control-select-border-radius: 15px}.crown ha-icon-button{color:var(--primary-color)}.crown.picture{margin-left:auto;padding:0;border:none;background:none;cursor:pointer}.crown.picture img{display:block;width:160px;aspect-ratio:16 / 9;object-fit:cover;border-radius:8px;background:var(--secondary-background-color)}.title{display:flex;align-items:center;gap:8px;font-size:1.25rem;font-weight:500;color:var(--primary-text-color);line-height:1.2}.explained{position:relative}.explained>:not(techo5-bubble){padding-right:21px}.explained>techo5-bubble.corner{position:absolute;top:1px;right:0;z-index:3}.subtitle{font-size:.8rem;color:var(--secondary-text-color)}.hero{margin-bottom:16px}.groups{columns:2 300px;column-gap:24px}.group{break-inside:avoid;overflow:hidden;margin-bottom:14px}.section{display:flex;align-items:center;gap:8px;margin:0 0 8px 2px;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.09em;color:var(--secondary-text-color)}.section:before{content:"";width:3px;height:12px;border-radius:2px;background:var(--primary-color);opacity:.6}.tile{display:flex;flex-direction:column;gap:9px;padding:10px 14px;margin-bottom:5px;border-radius:14px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.top{display:flex;align-items:center;gap:12px}.icon{width:32px;height:32px;flex:0 0 auto;display:grid;place-items:center;border-radius:10px;background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);transition:background .2s ease}.icon ha-icon{--mdc-icon-size: 19px;color:var(--secondary-text-color);display:flex;transition:color .2s ease}.tile[data-active=true] .icon{background:color-mix(in srgb,var(--primary-color) 20%,transparent)}.tile[data-active=true] .icon ha-icon{color:var(--primary-color)}.tile[data-alert=true] .icon{background:color-mix(in srgb,var(--error-color, #db4437) 20%,transparent)}.tile[data-alert=true] .icon ha-icon{color:var(--error-color, #db4437)}.named{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:7px}.name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--primary-text-color)}.trail{flex:0 0 auto;display:flex;align-items:center;gap:6px}.trail ha-control-switch{width:44px;--control-switch-thickness: 26px;--control-switch-border-radius: 13px}ha-control-select{--control-select-thickness: 34px;white-space:nowrap}.trail ha-control-select-menu{min-width:0;max-width:210px;--control-select-menu-height: 34px}ha-control-slider{--control-slider-thickness: 34px}.reading{background:none;border:none;padding:0;font:inherit;font-size:1.15rem;font-weight:500;font-variant-numeric:tabular-nums;color:var(--primary-text-color);cursor:pointer}.reading:hover{color:var(--primary-color)}.unit{font-size:.78rem;color:var(--secondary-text-color)}.reading.version{max-width:18ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.85rem;font-weight:400}.offer{display:flex;align-items:center;gap:10px}.note{flex:1 1 auto;min-width:0;font-size:.78rem;color:var(--secondary-text-color);word-break:break-all}.lines{padding:0;border:none;background:none;font:inherit;font-size:.82rem;font-variant-numeric:tabular-nums;color:var(--primary-text-color);text-align:left;cursor:pointer;line-height:1.5;overflow-wrap:anywhere}.lines:hover{color:var(--primary-color)}.empty{color:var(--secondary-text-color)}
`;var ci=`ha-dialog{--ha-dialog-width-md: 460px}.sheet{line-height:1.4;overflow-wrap:anywhere}.controls{display:flex;justify-content:center;gap:18px;margin-top:20px;flex-wrap:wrap}.round{display:flex;align-items:center;gap:8px;min-width:56px;height:56px;padding:0 18px;justify-content:center;border:none;border-radius:28px;cursor:pointer;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}.round ha-icon{--mdc-icon-size: 26px;display:flex}.round.go{color:var(--text-primary-color, #fff);background:var(--success-color, #43a047)}.round.stop{color:var(--text-primary-color, #fff);background:var(--error-color, #db4437)}.round.primary{background:var(--primary-color, #03a9f4);color:var(--text-primary-color, #fff)}.round:disabled{opacity:.48;cursor:default}#close,.tile .round{height:42px;min-width:42px}#close{padding:0}.tile .round{align-self:flex-end;max-width:100%}#close ha-icon,.tile .round ha-icon{--mdc-icon-size: 20px}textarea,select{box-sizing:border-box;width:100%;min-height:42px;padding:9px 11px;font:inherit;font-size:16px;color:var(--primary-text-color);background:var(--card-background-color, var(--primary-background-color));border:1px solid var(--divider-color);border-radius:10px;resize:vertical}textarea:focus-visible,select:focus-visible,button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}[data-error=true]{color:var(--error-color, #db4437)}
`;var ce=s=>["ringing","calling","in call"].includes(s),M=class extends w{constructor(){super(...arguments);this.deviceId="";this.name="";this.message="";this.destination="";this.notice="";this.failed=!1;this.cooldown=0;this.dialing=!1}disconnectedCallback(){clearInterval(this.countdown),clearTimeout(this.timeout),super.disconnectedCallback()}phase(e){let t=Qt(e)||D(this.hass,e.id)?.by.get("phone")?.[0]?.entity_id;return(t&&this.hass.states[t]?.state||"").toLowerCase().replace(/_/g," ")}supports(e,t){let r=this.hass.services?.esphome;return!!e&&!!r&&Object.prototype.hasOwnProperty.call(r,e+"_"+t)}phoneButton(e){if(e!=="phone_answer"&&e!=="phone_hangup")return;let t=D(this.hass,this.deviceId)?.by.get(e)?.[0]?.entity_id;return t&&this.hass.states[t]?.state!=="unavailable"?t:void 0}peers(e){return ie(this.hass).filter(t=>t.id!==e.id)}canCall(e){if(!e||ce(this.phase(e)))return!1;let t=Be(this.hass,e)?.trim().toLowerCase();if(!t)return!1;let r=D(this.hass,e.id)?.satellite;return r&&this.hass.states[r]?.state==="unavailable"?!1:ie(this.hass).filter(n=>Be(this.hass,n)?.trim().toLowerCase()===t).length===1}willUpdate(e){e.has("deviceId")&&(this.destination=this.message=this.notice="",this.dialing=!1,this.cooldown=0,clearTimeout(this.timeout),clearInterval(this.countdown));let t=this.hass&&D(this.hass,this.deviceId)?.device;if(!t)return;ce(this.phase(t))&&(this.dialing=!1,clearTimeout(this.timeout));let r=this.peers(t);this.destination||(this.destination=r.find(n=>this.canCall(n))?.id||r[0]?.id||"")}recorded(){let e=Date.now()+15e3;this.cooldown=15,this.countdown=window.setInterval(()=>{this.cooldown=Math.max(0,Math.ceil((e-Date.now())/1e3)),this.cooldown||(clearInterval(this.countdown),this.failed||(this.notice=""))},1e3)}async send(e){if(this.busy)return;let t=D(this.hass,this.deviceId);if(!t)return;let r=this.deviceId,n=K(this.hass,t.device),a=this.phase(t.device),o=this.peers(t.device).find(d=>d.id===this.destination),c=this.message.trim();if(e==="phone_answer"){if(a!=="ringing")return}else if(e==="phone_hangup"){if(!ce(a)&&!this.dialing)return}else if(ce(a)||this.cooldown||this.dialing)return;this.busy=e,this.failed=!1,this.notice="";try{if(e==="announce"){if(!t.satellite||!c)return;await this.hass.callService("assist_satellite","announce",{message:c},{entity_id:t.satellite})}else if(this.supports(n,e)){if(e==="intercom_call"&&!this.canCall(o))return;let d=e==="announce_house"?{text:""}:e==="intercom_call"&&o?{device:Be(this.hass,o)}:{};await this.hass.callService("esphome",n+"_"+e,d)}else{let d=this.phoneButton(e);if(!d)return;await this.hass.callService("button","press",{entity_id:d})}if(!this.isConnected||r!==this.deviceId)return;e==="announce"?(this.message="",this.notice="Announcement sent to "+this.name+"."):e==="announce_house"?this.recorded():e==="intercom_call"&&!ce(this.phase(t.device))?(this.dialing=!0,this.timeout=window.setTimeout(()=>{this.dialing=!1,this.notice="No call status received. Check the Echo or enable its Phone sensor."},3e4)):e==="phone_hangup"&&(this.dialing=!1,clearTimeout(this.timeout))}catch(d){if(r!==this.deviceId)return;this.failed=!0,this.notice=d?.message||"The Echo could not complete this action."}finally{this.busy=void 0}}close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}render(){let e=this.hass&&D(this.hass,this.deviceId);if(!e)return p;let t=K(this.hass,e.device),r=this.peers(e.device),n=r.find(P=>P.id===this.destination),a=this.phase(e.device),o=e.by.get("phone_peer")?.[0]?.entity_id,c=o&&this.hass.states[o]?.state,d=a==="ringing",u=ce(a)||this.dialing,f=d?"Incoming call":a==="in call"?"In call":a==="calling"?"Calling\u2026":this.dialing?"Call requested":"Messages and intercom",m=!!this.busy||this.cooldown>0,y=e.satellite&&this.hass.states[e.satellite],_=y&&y.attributes.supported_features,k=y&&y.state!=="unavailable"&&this.hass.services?.assist_satellite?.announce&&(typeof _!="number"||(_&1)!==0),C=this.supports(t,"announce_house"),F=this.supports(t,"intercom_call"),I=this.canCall(n);return l`
      <ha-dialog open hideActions width="medium" @closed=${this.close}>
        <div class="sheet">
          <div class="head">
            <div class="crest"><ha-icon icon="mdi:phone"></ha-icon></div>
            <div class="titles">
              <div class="title">${this.name}</div>
              <div class="subtitle">${f}${u&&c&&!["unknown","unavailable"].includes(c)?" \xB7 "+c:""}</div>
            </div>
            <button type="button" class="round" id="close" aria-label="Close" @click=${this.close}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          ${u?l`
            <div class="controls">
              ${d?l`
                <button class="round go" id="answer" ?disabled=${!!this.busy||!this.supports(t,"phone_answer")&&!this.phoneButton("phone_answer")}
                  @click=${()=>this.send("phone_answer")}>
                  <ha-icon icon="mdi:phone"></ha-icon>Answer
                </button>`:p}
              <button class="round stop" id="hangup" ?disabled=${!!this.busy||!this.supports(t,"phone_hangup")&&!this.phoneButton("phone_hangup")}
                @click=${()=>this.send("phone_hangup")}>
                <ha-icon icon="mdi:phone-hangup"></ha-icon>${d?"Decline":"Hang up"}
              </button>
            </div>
            <p class="subtitle">Audio stays on the Echos. Closing this window leaves the call active.</p>
          `:l`
            <section class="group">
              <label class="section" for="message">Message</label>
              <div class="tile">
                <textarea id="message" rows="2" .value=${this.message} ?disabled=${!!this.busy||!k}
                  placeholder="What should this Echo say?"
                  @input=${P=>{this.message=P.target.value,this.notice=""}}></textarea>
                ${k?p:l`<div class="subtitle">Check this Echo’s Assist satellite.</div>`}
                <button id="announce" class="round primary" ?disabled=${m||!k||!this.message.trim()}
                  @click=${()=>this.send("announce")}>
                  <ha-icon icon="mdi:bullhorn-outline"></ha-icon>Announce
                </button>
              </div>
            </section>
            <section class="group">
              <div class="section">Broadcast</div>
              <div class="tile">
                <div class="subtitle">${C?l`Speak into ${this.name} after the tone. The other Echos will play your recording when you stop speaking or after 15 seconds.`:"Check the ESPHome action prefix in the card editor and the announce_house action in Developer Tools."}</div>
                <button id="broadcast" class="round primary" ?disabled=${m||!C}
                  @click=${()=>this.send("announce_house")}>
                  <ha-icon icon="mdi:microphone"></ha-icon>${this.cooldown?"Record again in "+this.cooldown+"s":"Start recording"}
                </button>
              </div>
            </section>
            <section class="group">
              <label class="section" for="destination">Intercom</label>
              <div class="tile">
                <select id="destination" ?disabled=${!!this.busy||!r.length}
                  @change=${P=>{this.destination=P.target.value,this.notice=""}}>
                  ${n?p:l`<option value="" selected>Select another Echo</option>`}
                  ${r.map(P=>l`<option value=${P.id} ?selected=${P.id===this.destination}>${q(P)}</option>`)}
                </select>
                ${F?r.length?n&&!I?l`<div class="subtitle">Check that the other Echo is available and has a unique device name.</div>`:p:l`<div class="subtitle">Add a second TECHO5 speaker to call another room.</div>`:l`<div class="subtitle">Intercom is unavailable on this Echo.</div>`}
                <button id="call" class="round go" ?disabled=${m||!F||!I}
                  @click=${()=>this.send("intercom_call")}>
                  <ha-icon icon="mdi:phone"></ha-icon>Call
                </button>
              </div>
            </section>
          `}
          <div class="subtitle" role="status" data-error=${String(this.failed)}>${this.notice}</div>
        </div>
      </ha-dialog>
    `}};M.styles=[x(We),x(ci)],h([g({attribute:!1})],M.prototype,"hass",2),h([g()],M.prototype,"deviceId",2),h([g()],M.prototype,"name",2),h([v()],M.prototype,"message",2),h([v()],M.prototype,"destination",2),h([v()],M.prototype,"busy",2),h([v()],M.prototype,"notice",2),h([v()],M.prototype,"failed",2),h([v()],M.prototype,"cooldown",2),h([v()],M.prototype,"dialing",2),M=h([$("techo5-call")],M);var li=`:host{display:block}ha-card{padding:16px}.frame{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;gap:12px;align-items:center}text.lux{fill:color-mix(in srgb,var(--el-warm) calc(var(--lit) * 100%),var(--el-read));filter:drop-shadow(0 0 calc(var(--lit) * 5px) color-mix(in srgb,var(--el-warm) calc(var(--lit) * 65%),transparent));font-family:var(--ha-font-family-body, inherit);font-size:15px;font-weight:500;letter-spacing:-.3px;pointer-events:none}text.lux .unit{font-size:9px;font-weight:400;fill:var(--el-glyph)}.art{grid-area:1 / 1;min-width:0;width:100%;max-width:240px;height:240px;margin:0 auto;--el-shell: #4a4d52;--el-top: #3c3f44;--el-top-high: #5a5e64;--el-edge: rgba(255, 255, 255, .13);--el-ring-off: rgba(255, 255, 255, .1);--el-glyph: rgba(255, 255, 255, .62);--el-btn: rgba(255, 255, 255, .07);--el-read: rgba(255, 255, 255, .78);--el-warm: #ffc061;--el-cloth: #55595f;--el-cloth-dark: #36393d;--el-weave: rgba(255, 255, 255, .08);--el-foot: rgba(42, 44, 48, .55);--el-cast: rgba(0, 0, 0, .18)}.art[data-shell=black]{--el-shell: #24262a;--el-top: #191b1e;--el-top-high: #2e3237;--el-edge: rgba(255, 255, 255, .09);--el-ring-off: rgba(255, 255, 255, .07);--el-glyph: rgba(255, 255, 255, .55);--el-btn: rgba(255, 255, 255, .05);--el-read: rgba(255, 255, 255, .72);--el-warm: #ffc061;--el-cloth: #2b2d31;--el-cloth-dark: #141518;--el-weave: rgba(255, 255, 255, .06);--el-foot: rgba(13, 14, 16, .55)}.art[data-shell=white]{--el-shell: #e7e4dd;--el-top: #f2f0ea;--el-top-high: #ffffff;--el-edge: rgba(0, 0, 0, .1);--el-ring-off: rgba(0, 0, 0, .09);--el-glyph: rgba(0, 0, 0, .45);--el-btn: rgba(0, 0, 0, .04);--el-read: rgba(0, 0, 0, .72);--el-warm: #e07b00;--el-cloth: #dedad2;--el-cloth-dark: #bdb8ae;--el-weave: rgba(0, 0, 0, .07);--el-foot: rgba(169, 164, 155, .55)}.art[data-shell=charcoal]{--el-shell: #2b2d31;--el-glass: #08090b;--el-edge: rgba(255, 255, 255, .1);--el-glyph: rgba(255, 255, 255, .58);--el-btn: #3a3d42;--el-lens: #1b222c;--el-shutter: #5b5e63}.frame[data-shape=panel] .art svg{display:block;width:100%;height:auto}.frame[data-shape=show] .side,.frame[data-shape=panel] .side{display:grid;grid-template-columns:repeat(2,40px);align-content:center}.screen{cursor:pointer}.screen text{font-family:var(--ha-font-family-body, inherit);pointer-events:none}.screen .clock{font-weight:500;font-variant-numeric:tabular-nums;letter-spacing:-.5px}.screen .line{font-size:6.5px}.bar{fill:#38a0ff;opacity:0;transition:opacity .3s ease}.art[data-activity=listening] .bar,.art[data-activity=processing] .bar,.art[data-activity=responding] .bar{opacity:1}.art[data-activity=processing] .bar{animation:breathe 1.2s ease-in-out infinite}.bar[data-muted=true]{fill:var(--error-color, #db4437);opacity:1;animation:none}.lens{cursor:pointer}.lens circle:not(.hit),.lens rect{fill:var(--el-lens);stroke:#ffffff1f;stroke-width:.5}.lens[data-covered=true] circle:not(.hit),.lens[data-covered=true] rect{fill:var(--el-shutter)}.key .glyph path{stroke-width:1.1}svg{width:100%;height:100%;display:block}.segment{transition:fill .4s ease,opacity .4s ease}.segment[data-divisible=true]{cursor:pointer}.segment[data-picked=true]{stroke:var(--primary-text-color);stroke-width:2}.plain{padding:7px 12px;border:1px solid color-mix(in srgb,var(--primary-color) 45%,transparent);border-radius:10px;background:color-mix(in srgb,var(--primary-color) 12%,transparent);color:var(--primary-color);font:inherit;font-size:.82rem;cursor:pointer;white-space:nowrap}.plain:hover{background:color-mix(in srgb,var(--primary-color) 20%,transparent)}.plain.quiet{border-color:var(--divider-color);background:none;color:var(--secondary-text-color)}.plain.quiet:hover{background:var(--secondary-background-color)}.palette{flex-direction:column;align-items:stretch;gap:10px}.palette .top{display:flex;align-items:center;justify-content:space-between;gap:12px}.palette .name{white-space:nowrap}.palette .swatches{display:grid;grid-template-columns:repeat(auto-fit,minmax(24px,1fr));gap:6px}.palette .swatch{aspect-ratio:1;min-width:0;padding:0;border:2px solid transparent;border-radius:8px;cursor:pointer}.palette .swatch:hover{border-color:var(--primary-text-color)}.palette .sq{width:30px;height:30px;border-radius:8px}.palette .sq ha-icon{--mdc-icon-size: 18px}.halo{transition:opacity .4s ease}.art[data-activity=listening] .halo{animation:breathe 2s ease-in-out infinite}@keyframes breathe{0%,to{opacity:.35}50%{opacity:.8}}.hit{cursor:pointer;pointer-events:stroke}.btn{cursor:pointer}.face{fill:var(--el-btn)}.btn .glyph path{stroke:var(--el-glyph);stroke-width:1.6;fill:none;stroke-linecap:round}.btn .glyph circle{fill:var(--el-glyph)}.btn:hover .face{fill:var(--el-edge)}.btn[data-lit=true] .glyph path{stroke:var(--error-color, #db4437)}.btn[data-lit=true] .face{fill:color-mix(in srgb,var(--error-color, #db4437) 22%,transparent)}.side{grid-area:1 / 2;display:flex;flex-direction:column;gap:8px}.foot{grid-area:2 / 1 / 3 / 3;display:flex;align-items:stretch;justify-content:space-between;gap:12px;border-top:1px solid var(--divider-color);padding-top:12px}.label{display:flex;flex-direction:column;justify-content:center;min-width:0}.name{font-size:1.05rem;font-weight:500;color:var(--primary-text-color)}.status{font-size:.8rem;color:var(--secondary-text-color)}.tail{display:flex;gap:8px;padding-left:12px;border-left:1px solid var(--divider-color)}.sq{position:relative;width:40px;height:40px;flex:0 0 auto;display:grid;place-items:center;padding:0;border:1px solid var(--divider-color);border-radius:10px;background:none;cursor:pointer;color:inherit}.sq:hover{background:var(--secondary-background-color)}.sq ha-icon{--mdc-icon-size: 22px;color:var(--secondary-text-color);display:flex}.badge{position:absolute;right:3px;bottom:1px;font-size:.62rem;line-height:1;color:var(--secondary-text-color)}.missing{color:var(--secondary-text-color)}
`;var di=`:host{display:flex;gap:18px;align-items:center;padding:14px;border-radius:14px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.dial{width:190px;flex:0 0 auto;touch-action:none}svg{width:100%;height:auto;display:block}.arc-bed{fill:none;stroke:color-mix(in srgb,var(--primary-text-color) 10%,transparent);stroke-width:9;stroke-linecap:round}.arc-live{fill:none;stroke:var(--primary-color);stroke-width:9;stroke-linecap:round;transition:stroke-dasharray .5s ease,stroke .3s ease}.arc-live[data-over=true]{stroke:var(--success-color, #43a047)}.notch{stroke:var(--primary-text-color);stroke-width:3;stroke-linecap:round;cursor:grab}.capsule{fill:color-mix(in srgb,var(--primary-text-color) 14%,transparent);transition:fill .3s ease}.capsule[data-on=true]{fill:var(--primary-color)}.beam{fill:color-mix(in srgb,var(--primary-color) 16%,transparent);stroke:color-mix(in srgb,var(--primary-color) 40%,transparent)}.spoke{stroke:color-mix(in srgb,var(--primary-color) 35%,transparent);stroke-width:1.2}.slash{stroke:var(--error-color, #db4437);stroke-width:3;stroke-linecap:round}.side{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:10px}.reading{display:flex;align-items:baseline;gap:6px}.now{font-size:1.9rem;font-weight:500;font-variant-numeric:tabular-nums;color:var(--primary-text-color);line-height:1}.unit{font-size:.8rem;color:var(--secondary-text-color)}.now.cut{color:var(--error-color, #db4437)}.caption{margin-left:auto;padding:4px 10px;border-radius:10px;font-size:.75rem;background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);color:var(--secondary-text-color)}.caption[data-over=true]{background:color-mix(in srgb,var(--success-color, #43a047) 18%,transparent);color:var(--success-color, #43a047)}.modes{display:flex;flex-direction:column;gap:6px}.mode{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid transparent;border-radius:12px;background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);color:var(--secondary-text-color);font:inherit;font-size:.85rem;cursor:pointer;text-align:left}.mode:hover{background:color-mix(in srgb,var(--primary-text-color) 11%,transparent)}.mode[data-on=true]{border-color:color-mix(in srgb,var(--primary-color) 45%,transparent);background:color-mix(in srgb,var(--primary-color) 15%,transparent);color:var(--primary-color)}.mode svg{width:26px;flex:0 0 auto}.gate{font-size:.78rem;color:var(--secondary-text-color)}.gate b{color:var(--primary-text-color);font-weight:500;font-variant-numeric:tabular-nums}
`;var hi=26,je=135,qe=270,S=100,A=100,Y=84,Ve=38,z=class extends w{constructor(){super(...arguments);this.level="";this.floor="";this.gate="";this.mode="";this.muted=!1;this.held=null;this.grab=e=>{let t=e.currentTarget;t.setPointerCapture(e.pointerId);let r=this.hass.states[this.gate]?.attributes??{},n=r.min??0,a=r.max??20,o=r.step??1,c=this.number(this.floor)??0,d=this.number(this.level)??0,u=Math.max(c+hi,d+3),f=_=>{let k=t.getBoundingClientRect(),C=_.clientX-k.left-k.width/2,F=_.clientY-k.top-k.height/2,I=Math.atan2(F,C)*180/Math.PI-je;for(;I<0;)I+=360;let P=bt(Math.min(I,qe)/qe);return Math.max(n,Math.min(a,Math.round(P*(u-c)/o)*o))},m=_=>{this.held=f(_)},y=_=>{t.removeEventListener("pointermove",m),t.removeEventListener("pointerup",y),t.removeEventListener("pointercancel",y);let k=f(_);this.held=null,this.hass.callService("number","set_value",{entity_id:this.gate,value:k})};t.addEventListener("pointermove",m),t.addEventListener("pointerup",y),t.addEventListener("pointercancel",y),this.held=f(e)}}render(){let e=this.number(this.level),t=this.number(this.floor),r=this.held??this.number(this.gate);if(e===null||t===null||r===null)return p;let n=this.hass.states[this.mode],a=pi(n?.state),o=Math.max(t+hi,e+3),c=bt((e-t)/(o-t)),d=bt(r/(o-t)),u=e>=t+r&&!this.muted;return l`
      <div class="dial" @pointerdown=${this.grab}>
        <svg viewBox="0 0 200 200" role="img" aria-label="Microphone array">
          <path class="arc-bed" d=${ui()} pathLength="100"></path>
          ${this.muted?p:b`<path
                class="arc-live"
                data-over=${String(u)}
                d=${ui()}
                pathLength="100"
                stroke-dasharray=${`${c*100} 100`}
              ></path>`}
          ${this.muted?p:Fr(d)} ${a==="beam"?Ur():p}
          ${a==="sum"?Br():p} ${Nr(a,this.muted)}
          ${this.muted?b`<path class="slash" d="M${S-30} ${A+30}L${S+30} ${A-30}"></path>`:p}
        </svg>
      </div>

      <div class="side">
        <div class="reading">
          ${this.muted?l`<span class="now cut">Cut</span>`:l`<span class="now">${e.toFixed(1)}</span><span class="unit">dB</span>
                <span class="caption" data-over=${String(u)}>
                  ${u?"Over the gate":"Quiet"}
                </span>`}
        </div>

        <div class="modes">
          ${(n?.attributes.options??[]).map(f=>l`<button
              class="mode"
              data-on=${String(f===n?.state)}
              @click=${()=>this.hass.callService("select","select_option",{entity_id:this.mode,option:f})}
            >
              <svg viewBox="0 0 40 40">${Dr(pi(f))}</svg>
              <span>${f}</span>
            </button>`)}
        </div>

        <div class="gate">Gate <b>${r} dB</b> over a floor of <b>${t.toFixed(0)} dB</b></div>
      </div>
    `}number(e){let t=Number(this.hass?.states?.[e]?.state);return Number.isFinite(t)?t:null}};z.styles=x(di),h([g({attribute:!1})],z.prototype,"hass",2),h([g()],z.prototype,"level",2),h([g()],z.prototype,"floor",2),h([g()],z.prototype,"gate",2),h([g()],z.prototype,"mode",2),h([g({type:Boolean})],z.prototype,"muted",2),h([v()],z.prototype,"held",2),z=h([$("techo5-array")],z);function pi(s){let i=(s??"").toLowerCase();return i.includes("center")||i.includes("centre")?"one":i.includes("beam")?"beam":"sum"}function Nr(s,i){return[[S,A],...Array.from({length:6},(t,r)=>{let n=(-90+r*60)*Math.PI/180;return[S+Ve*Math.cos(n),A+Ve*Math.sin(n)]})].map(([t,r],n)=>b`<circle class="capsule" data-on=${String(!i&&(s!=="one"||n===0))}
      cx=${t.toFixed(1)} cy=${r.toFixed(1)} r=${n===0?7:5.5}></circle>`)}function Dr(s){let i=[[20,20],...Array.from({length:6},(e,t)=>{let r=(-90+t*60)*Math.PI/180;return[20+12*Math.cos(r),20+12*Math.sin(r)]})];return b`
    ${s==="beam"?b`<path class="beam" d="M20 20C9 11 13 1 20 1C27 1 31 11 20 20Z"></path>`:p}
    ${i.map(([e,t],r)=>b`<circle class="capsule" data-on=${String(s!=="one"||r===0)}
          cx=${e.toFixed(1)} cy=${t.toFixed(1)} r=${r===0?3.4:2.6}></circle>`)}`}function Br(){return Array.from({length:6},(s,i)=>{let e=(-90+i*60)*Math.PI/180;return b`<line class="spoke" x1=${S} y1=${A}
      x2=${(S+Ve*Math.cos(e)).toFixed(1)} y2=${(A+Ve*Math.sin(e)).toFixed(1)}></line>`})}function Ur(){return b`<path class="beam" d="M${S} ${A}C${S-34} ${A-30} ${S-24} ${A-66} ${S} ${A-66}C${S+24} ${A-66} ${S+34} ${A-30} ${S} ${A}Z"></path>`}function ui(){let s=je*Math.PI/180,i=(je+qe)*Math.PI/180;return`M${(S+Y*Math.cos(s)).toFixed(2)} ${(A+Y*Math.sin(s)).toFixed(2)}
    A${Y} ${Y} 0 1 1 ${(S+Y*Math.cos(i)).toFixed(2)} ${(A+Y*Math.sin(i)).toFixed(2)}`}function Fr(s){let i=(je+s*qe)*Math.PI/180,e=Y-8,t=Y+8;return b`<line class="notch"
    x1=${(S+e*Math.cos(i)).toFixed(1)} y1=${(A+e*Math.sin(i)).toFixed(1)}
    x2=${(S+t*Math.cos(i)).toFixed(1)} y2=${(A+t*Math.sin(i)).toFixed(1)}></line>`}function bt(s){return Math.max(0,Math.min(1,s))}var fi=`:host{display:inline-flex;flex:0 0 auto;vertical-align:middle}button{width:15px;height:15px;display:grid;place-items:center;padding:0;border:1px solid color-mix(in srgb,var(--primary-text-color) 26%,transparent);border-radius:50%;background:none;color:var(--secondary-text-color);font:inherit;font-size:9px;font-weight:700;line-height:1;cursor:help;opacity:.65}button:hover{opacity:1;color:var(--primary-color);border-color:var(--primary-color)}ha-tooltip{--max-width: min(300px, 70vw);--ha-tooltip-font-size: .79rem;--ha-tooltip-font-weight: 400;--ha-tooltip-line-height: 1.45;--ha-tooltip-padding: 11px 13px;--ha-tooltip-border-radius: 11px}
`;var jr=0,le=class extends w{constructor(){super(...arguments);this.text="";this.anchor=`ask-${++jr}`}render(){return this.text?l`
      <button id=${this.anchor} aria-label="What this does" @click=${this.swallow}>?</button>
      <ha-tooltip for=${this.anchor} trigger="click" placement="top">${this.text}</ha-tooltip>
    `:p}swallow(e){e.stopPropagation(),e.preventDefault()}};le.styles=x(fi),h([g()],le.prototype,"text",2),le=h([$("techo5-bubble")],le);var Ge=`.pills{display:flex;flex-wrap:wrap;gap:5px}.pill{padding:6px 11px;border:1px solid transparent;border-radius:10px;background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);color:var(--secondary-text-color);font:inherit;font-size:.8rem;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pill:hover{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent)}.pill[data-on=true]{border-color:color-mix(in srgb,var(--primary-color) 45%,transparent);background:color-mix(in srgb,var(--primary-color) 15%,transparent);color:var(--primary-color)}.pill:disabled{opacity:.4;cursor:default}
`;var mi=`:host{display:block;padding:14px;border-radius:14px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.dim{display:flex;align-items:center;gap:12px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid color-mix(in srgb,var(--primary-text-color) 10%,transparent);font-size:.85rem;color:var(--secondary-text-color)}.dim b{font-variant-numeric:tabular-nums;color:var(--primary-text-color);font-weight:500}.dim ha-control-slider{flex:1 1 auto;min-width:0;--control-slider-thickness: 28px}.hue{display:flex;align-items:center;gap:12px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid color-mix(in srgb,var(--primary-text-color) 10%,transparent);font-size:.85rem;color:var(--secondary-text-color)}.swatches{display:flex;flex-wrap:wrap;gap:6px}.swatch{width:24px;height:24px;padding:0;border:2px solid transparent;border-radius:50%;cursor:pointer}.swatch[data-on=true]{border-color:var(--primary-text-color)}.when{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;margin-bottom:12px}.situation{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid transparent;border-radius:12px;background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);color:var(--secondary-text-color);font:inherit;cursor:pointer;text-align:left;min-width:0}.situation:hover{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent)}.situation[data-on=true]{border-color:color-mix(in srgb,var(--primary-color) 45%,transparent);background:color-mix(in srgb,var(--primary-color) 14%,transparent)}.situation ha-icon{--mdc-icon-size: 19px;flex:0 0 auto;display:flex}.situation .text{min-width:0}.situation .label{font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}.situation .shows{font-size:.88rem;color:var(--primary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.situation[data-on=true] .shows{color:var(--primary-color)}.caption{margin-bottom:8px;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.09em;color:var(--secondary-text-color)}.pills{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}
`;var Ke=[["White",[255,255,255]],["Warm",[255,190,120]],["Red",[255,40,40]],["Orange",[255,130,20]],["Yellow",[250,230,60]],["Green",[60,220,90]],["Teal",[40,220,200]],["Blue",[60,140,255]],["Violet",[150,90,255]],["Pink",[255,90,200]]];function Gr(s,i){return Array.isArray(s)&&i.every((e,t)=>s[t]===e)}var B=class extends w{constructor(){super(...arguments);this.light="";this.muted="";this.failure="";this.room="";this.target="rest"}render(){let e=this.hass.states[this.light];if(!e)return p;let t=this.situations(),r=t.find(a=>a.key===this.target)??t[0],n=e.attributes.brightness??255;return l`
      <div class="dim">
        <span>Brightness</span>
        <ha-control-slider
          min="1"
          max="255"
          .value=${n}
          .disabled=${e.state!=="on"}
          @value-changed=${a=>this.hass.callService("light","turn_on",{entity_id:this.light,brightness:a.detail.value})}
        ></ha-control-slider>
        <b>${Math.round(n/255*100)}%</b>
      </div>

      <div class="hue">
        <span>Color</span>
        <div class="swatches">
          ${Ke.map(([a,o])=>l`<button
              class="swatch"
              title=${a}
              aria-label=${a}
              data-on=${String(Gr(e.attributes.rgb_color,o))}
              style=${`background:rgb(${o.join(",")})`}
              @click=${()=>this.hass.callService("light","turn_on",{entity_id:this.light,rgb_color:o})}
            ></button>`)}
        </div>
      </div>

      <div class="when">
        ${t.map(a=>l`<button
            class="situation"
            data-on=${String(a.key===r.key)}
            @click=${()=>this.target=a.key}
          >
            <ha-icon .icon=${a.icon}></ha-icon>
            <div class="text">
              <div class="label">${a.label}</div>
              <div class="shows">${this.showing(a)||"\u2014"}</div>
            </div>
          </button>`)}
      </div>

      <div class="caption">${r.label} shows</div>
      <div class="pills">
        ${this.options(r).map(a=>l`<button
            class="pill"
            data-on=${String(a===this.showing(r))}
            @click=${()=>this.choose(r,a)}
          >
            ${a}
          </button>`)}
      </div>
    `}situations(){return[{key:"rest",label:"At rest",icon:"mdi:record-circle-outline"},{key:"muted",label:"Muted",icon:"mdi:microphone-off",entity:this.muted},{key:"failure",label:"On failure",icon:"mdi:alert-circle-outline",entity:this.failure},{key:"room",label:"Follows the room",icon:"mdi:motion-sensor",entity:this.room}].filter(t=>t.key==="rest"||t.entity&&this.hass.states[t.entity])}showing(e){if(e.entity)return this.hass.states[e.entity]?.state??"";let t=this.hass.states[this.light];return t?.state!=="on"?"":t.attributes.effect??""}options(e){return(e.entity?this.hass.states[e.entity]?.attributes.options:this.hass.states[this.light]?.attributes.effect_list)??[]}choose(e,t){if(!e.entity){this.hass.callService("light","turn_on",{entity_id:this.light,effect:t});return}this.hass.callService("select","select_option",{entity_id:e.entity,option:t})}};B.styles=[x(Ge),x(mi)],h([g({attribute:!1})],B.prototype,"hass",2),h([g()],B.prototype,"light",2),h([g()],B.prototype,"muted",2),h([g()],B.prototype,"failure",2),h([g()],B.prototype,"room",2),h([v()],B.prototype,"target",2),B=h([$("techo5-appearance")],B);var Kr={mic_mute:"Cuts the microphones in hardware. The device cannot hear anything at all while this is on, including its wake word \u2014 it is a switch on the power to the capsules, not a software mute.",microphone_gain:"How much the capsules are amplified before anything else happens. Raise it in a large or quiet room; lower it if speech close to the device clips and comes out distorted.",microphone_mixing:"How the seven capsules are combined into the one channel the speech engine hears. Beamforming favours whichever direction someone is talking from and rejects the rest of the room; averaging treats every direction equally and is steadier when several people talk.",microphone_leveling:"Evens out loud and quiet talkers so a whisper across the room and a shout beside it arrive at similar volume. Helps transcription, and costs a little dynamic range.",microphone_cancel_echo:"Subtracts what the speaker is playing from what the microphones hear, so the device can be interrupted while it is talking and does not answer its own reply.",microphone_noise_reduction:"Takes the steady part of the room \u2014 a fan, traffic, air conditioning \u2014 out of what the microphones heard. Try turning it on in a room with background noise.",microphone_sensitivity:"How much louder than the room's background noise a sound has to be before the light ring and the on-screen listening animation react to it. Raise it if they react to the room itself; lower it if they miss quiet sounds.",room_level:"The loudest the room got since the last report, in decibels below full scale.",room_floor:"The room's background noise, which the device learns as it listens. It follows the room, so a fridge switching on raises it.",mute_led_brightness:"How bright the red ring is while the microphones are cut. Dim is enough to see in a dark room without lighting it up.",mute_sound:"What the device plays when the microphones are cut or restored. Mute tones fall for muting and rise for unmuting, so the two are told apart without looking; None mutes silently.",stop_word_sensitivity:"How sure the device has to be before it takes an interruption as the word stop. Lower it if saying stop over a reply does not land.",ring:"The whole ring, as one light. Turning it off leaves the device working normally and silent about it.",segment:"One of the twelve segments, addressable on its own. They ship switched off in Home Assistant because twelve extra lights in every list is rarely what anyone wants \u2014 enable one and it can be coloured individually from the card.",ring_muted:"What the ring does while the microphones are cut. Something visible is worth choosing: a muted device that looks identical to a listening one is how people end up talking to a device that cannot hear them.",failure_effect:"What the ring does when a turn fails \u2014 no network, no pipeline, nothing understood. Distinct from the normal colours on purpose.",room_reaction:"Lets the ring track how loud the room is while the device is listening, so somebody can see that it is hearing them before it answers.",headphones:"Sends audio out of the jack instead of the speaker. The speaker goes quiet while this is on.",noise_layer:"Plays a generated sound the device makes itself \u2014 rain, a fan, a brook. Nothing is streamed and nothing is stored: it is synthesised as it plays, so it never loops or runs out. Two layers can overlap, so rain over a fan is one choice in each.",media_duck_level:"How far the volume drops while the device is listening or talking. Far enough that the microphones are not fighting the music, not so far that the room goes silent.",cast_receiver:"Lets phones and browsers cast to the device.",youtube_sponsorblock:"SponsorBlock categories to skip in YouTube videos, separated by commas.",backlight:"How bright the screen is.",screen_mode:"Sets the brightness from the room's light.",drawer_edge:"Which edge of the screen the dock sits on.",idle_after:"How long the screen waits with nobody using it before the idle screen comes up.",poster_every:"How often the next photo comes up.",rtsp:"Serves the camera as an RTSP stream on the network.",camera_keyframe:"Seconds between full frames.",camera_banding:"Set to your mains frequency if lights flicker in the picture.",bluetooth_speaker:"Lets phones pair with the device and play through it.",voice_resampling:"How the reply's audio is resampled to what the speaker wants. Better quality costs a little more work on a device that has four small cores.",wake_word:"What this assistant listens for. The list is what the device has on disk plus whatever Home Assistant is offering from its custom_wake_words directory.",wake_threshold:"How sure the device has to be before it decides it heard its wake word. Lower it if it misses you; raise it if the television sets it off.",follow_up:"Keeps listening for a moment after a reply, so a second question needs no second wake word.",max_listen:"How long the device will wait for someone to finish talking before giving up on the turn.",max_think:"How long to wait for Home Assistant's pipeline to answer. Generous is usually right \u2014 a slow answer beats a turn that dies just before it arrives.",wake_effect:"What the ring does at this point in a turn. Cosmetic, but it is how somebody knows the device heard them.",thinking_effect:"What the ring does while Home Assistant works on the answer. Default leaves it as the ring effect, played backwards.",replying_effect:"What the ring does while the answer plays. Default leaves it as the ring effect, played backwards.",wake_tone:"A short sound at this point in a turn. Some people want the confirmation; some find it grating.",reply_buffer:"How much of a reply to collect before starting to play it. More is steadier on a poor network, at the cost of answering a beat later.",reply_delivery:"Whether a reply starts playing as it arrives or once all of it has. Streaming is faster to start and stutters on a bad connection.",update_channel:"Which releases this device is offered. Stable only, or the ones that are still being tried out.",check_for_updates:"Looks now rather than waiting for the next scheduled check. Nothing is installed by pressing it.",bluetooth_proxy:"Forwards nearby Bluetooth advertisements to Home Assistant, so this device extends Bluetooth coverage into its room. It costs some radio time it would otherwise spend on wifi.",metrics_interval:"How often the device reports its own temperature, memory and load. Often enough to be useful; every report is work the device does instead of listening.",purge_cache:"Deletes what Android's runtime has cached. It comes back on its own, so this buys disk space for a while rather than permanently.",test_playback:"Plays a short sound, which is the quickest way to find out whether the speaker, the volume and the output route are all what you think they are.",remote_adb:"Opens Android's debugging port over the network. Off by default, and worth leaving off: it is an unauthenticated way onto the device for anything on the same network.",verify_certificates:"Checks the certificates of the servers the device talks to. Turn it off only for a Home Assistant with a self-signed certificate, and back on once it has one the device trusts.",vad_sensitivity:"How readily the device decides somebody has stopped talking. Tighter ends a turn sooner and can cut you off mid-sentence.",wifi_signal:"How strong the connection to the access point is. Above about -70 dBm is comfortable; below -80 dBm is where audio starts arriving late.",cpu_temperature:"The chip's own temperature. These run warm by design \u2014 it is a sustained climb rather than a number that matters.",load_average:"How much work is queued across the cores. Listening for a wake word is continuous work, so this is never zero.",memory_available:"How much memory is free. Wake models and the audio path are what use it.",free_space:"Disk left. Wake models and saved recordings are what fill it.",update_status:"What the last self-update did. Worth reading when a device is on an older version than the rest."},Yr={array:"The seven capsules and what the room sounds like to them. The arc is how loud the room is right now; the notch is how far above the room's own noise floor something has to be before the device treats it as speech. Drag the notch, then talk from where you normally would and watch whether the arc crosses it.",appearance:"Ring controls, current brighness and color, active and conditional effects.",noise:"Sounds the device generates itself, mixed live rather than played from a file, so nothing loops. Two layers overlap \u2014 pick rain in one and a fan in the other.",volume:"The speaker's volume, in the same thirty steps the buttons on the device move it through, so this dial and the device agree.",history:"What the device has been hearing. Rows rebuilt from Home Assistant's recorder show what was said; rows the device itself reported also show where the time went and can be played back."},Lr={microphone:"The seven microphones and how the room sounds to them. Everything here changes what the device hears before a word of it reaches Home Assistant, so it is the first place to look when it mishears or does not wake at all.",ring:"The twelve-segment light. None of it changes what the device does \u2014 it changes what somebody in the room can tell about it, which is why the muted and failed colours are worth setting.",playback:"The speaker: what comes out of it, how loud, and what happens to music when somebody talks to the device.",screen:"How the screen looks: brightness, theme, the clock, and what it shows when nobody is using it. Tap the screen on the card to open this.",poster:"Photos from an Immich server. Fill in the server and API key, then pick albums or tags.",camera:"The camera's picture and stream. Tap the picture for the live view.",assistant:"One wake word and the turn that follows it. A device can run more than one, each with its own word, sensitivity and timings, which is how one device answers to two names.",device:"The device itself rather than anything it hears or says: which releases it takes, what else it does for the network, and the housekeeping.",diagnostics:"What the device reports about itself. Nothing here is a setting \u2014 it is the evidence, and it is what to read before changing anything else.",activity:"The last few turns: what woke the device, what it heard, and what it said back. Rows the device itself reported also show where the time went, and can be played back or saved."};function gi(s){return Kr[s]}function yi(s){return Yr[s]}function bi(s){return Lr[s]??""}var vt="esphome.techo5_voice",xi="turn_audio",wi="recordings",_i="logs";var Zr=[{key:"listen_ms",label:"Listen"},{key:"think_ms",label:"Think"},{key:"speak_ms",label:"Reply"}];function Ye(s){return Zr.map(({key:i,label:e})=>({key:i,label:e,ms:Number(s[i]??0)})).filter(i=>i.ms>0)}function xt(s){return Ye(s).reduce((i,e)=>i+e.ms,0)}function $i(s){let i=s;if(!i||i.version!=="1"||!i.wake_word)return null;let e={version:1,device:i.device_id??"",id:i.id??"",slot:vi(i.slot)??1,wake_word:i.wake_word,outcome:i.outcome??"completed"};i.heard&&(e.heard=i.heard),i.reply&&(e.reply=i.reply),i.speaker&&(e.speaker=i.speaker),i.speaker_person&&(e.speaker_person=i.speaker_person);for(let t of["listen_ms","think_ms","speak_ms","audio_seconds","speaker_score"]){let r=vi(i[t]);r!==void 0&&(e[t]=r)}return e}function vi(s){if(s===void 0||s==="")return;let i=Number(s);return Number.isFinite(i)?i:void 0}var ki=`.speaker{display:inline-flex;align-items:center;gap:.35em;margin-right:.5em;font-weight:500;vertical-align:middle}.speaker.unknown{font-weight:400;color:var(--secondary-text-color)}.speaker .face{width:1.5em;height:1.5em;border-radius:50%;object-fit:cover;flex:none}.speaker .initials{display:inline-flex;align-items:center;justify-content:center;font-size:.7em;width:2.1em;height:2.1em;color:var(--text-primary-color, #fff);background:var(--primary-color)}
`;var Si="Unknown",Ai=x(ki);function Ci(s,i){if(!i?.speaker)return p;let e=i.speaker_score!==void 0?`Voice match ${i.speaker_score.toFixed(2)}`:"";if(i.speaker===Si)return l`<span class="speaker unknown" title=${e}>${Si}</span>`;let t=i.speaker_person?s.states[i.speaker_person]?.attributes?.entity_picture:void 0;return l`<span class="speaker" title=${e}>
    ${t?l`<img class="face" src=${t} alt="" />`:l`<span class="face initials">${Qr(i.speaker)}</span>`}
    <span class="name">${i.speaker}</span>
  </span>`}function Qr(s){return s.split(/\s+/).filter(Boolean).slice(0,2).map(i=>i[0].toUpperCase()).join("")}function Jr(s,i){let e=s?.data;if(!e||!i.has(e.device_id)||String(e.version)!=="1")return null;let t;switch(e.ended){case"answered":t="completed";break;case"no_speech":case"canceled":t="cancelled";break;case"error":t=e.error==="timeout"?"timeout":"failed";break;default:return null}let r=$i({...e,version:"1",outcome:t,speak_ms:e.reply_ms,wake_word:e.wake_word||e.trigger?.replace(/_/g," ")||"Voice"}),n=s.time_fired?Date.parse(s.time_fired):Date.now();return r&&Number.isFinite(n)?{at:n,turn:r}:null}function Ti(s){return(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function es(s,i){let e=new Map,t=s.entities??{},r=Object.values(s.devices??{});for(let n of new Set([...Object.keys(t),...Object.keys(s.states??{})])){if(!n.startsWith("sensor."))continue;let a=t[n],o=R(s,a?.device_id);if(o){if(!i.has(o))continue;let c=[a?.original_name,a?.name,n.slice(7),s.states?.[n]?.attributes?.friendly_name];for(let d of c){let u=Ti(d).match(/(?:^|_)last_(heard|reply|wake_word)$/);if(u){e.set(n,{device:o,field:u[1]});break}}}else if(!a){let c=n.match(/^sensor\.(.+)_last_(heard|reply|wake_word)$/);if(!c)continue;let d=r.filter(u=>Ti(u.name)===c[1]);d.length===1&&i.has(d[0].id)&&e.set(n,{device:d[0].id,field:c[2]})}}return e}function ts(s,i,e,t){let r=[];for(let[c,d]of i)for(let u of s[c]??[]){let f=(u.lc??u.lu)*1e3,m=u.s?.trim();!(f>=e&&f<t)||!m||m==="unknown"||m==="unavailable"||r.push({...d,at:f,value:m})}let n=new Map,a=new Map,o=[];for(let c of r.sort((d,u)=>d.at-u.at)){let{device:d,field:u,at:f,value:m}=c;if(u==="wake_word"){n.set(d,c),a.delete(d);continue}let y=a.get(d);if(a.delete(d),u==="reply"&&y&&f-y.at<=3e4){y.turn.reply=m;continue}let _=n.get(d);n.delete(d);let k={at:f,turn:{version:1,id:"",device:d,slot:1,outcome:"completed",wake_word:_&&f-_.at<=3e4?_.value:"Voice",[u]:m}};o.push(k),u==="heard"&&a.set(d,k)}return o}async function Mi(s,i,e,t){let r=new Set(e.length?e:Object.keys(s.devices??{}));r.delete("");let n=es(s,r),a=Date.now(),o=!1,c=m=>{if(o)return;let y=Jr(m,r);y&&y.at>=i.getTime()&&t([y])},u=(async()=>{let m=s.connection;return m?.subscribeEvents?m.subscribeEvents(c,vt):m?.subscribeMessage?.(c,{type:"subscribe_events",event_type:vt})})().catch(()=>{});return(async()=>{if(!n.size||!s.callWS)return[];let m=await s.callWS({type:"history/history_during_period",start_time:i.toISOString(),end_time:new Date(a).toISOString(),entity_ids:[...n.keys()],include_start_time_state:!1,minimal_response:!0,no_attributes:!0});return ts(m,n,i.getTime(),a)})().catch(()=>[]).then(m=>{o||t(m)}),()=>{o=!0,u.then(m=>m?.()).catch(()=>{})}}var Hi=`:host{display:block}.caption{display:flex;align-items:baseline;gap:8px;margin-bottom:8px;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.09em;color:var(--secondary-text-color)}.caption span{margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400;font-size:.75rem}.turns{display:flex;flex-direction:column;gap:4px;max-height:300px;overflow:auto;mask-image:linear-gradient(to bottom,black calc(100% - 16px),transparent)}.turn{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;padding:9px 12px;border-radius:12px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.when{font-size:.78rem;font-variant-numeric:tabular-nums;color:var(--secondary-text-color);white-space:nowrap}.wake{font-size:.78rem;color:var(--primary-color)}.right{grid-column:3;grid-row:1;display:flex;align-items:center;gap:8px}.outcome{font-size:.72rem;color:var(--secondary-text-color);white-space:nowrap}.outcome[data-bad=true]{color:var(--error-color, #db4437)}.said,.said-back,.bar{grid-column:2 / span 2}.said{font-size:.85rem;color:var(--primary-text-color)}.said-back{font-size:.85rem;color:var(--secondary-text-color)}.said-back:before{content:"\\21b3  ";opacity:.6}.bar{display:flex;height:20px;margin-top:6px;border-radius:5px;overflow:hidden;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent)}.slice{min-width:2px;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:.68rem;font-variant-numeric:tabular-nums;color:var(--text-primary-color, #fff);white-space:nowrap}.slice[data-phase=listen_ms]{background:color-mix(in srgb,var(--primary-color) 55%,transparent)}.slice[data-phase=think_ms]{background:color-mix(in srgb,var(--primary-text-color) 30%,transparent)}.slice[data-phase=speak_ms]{background:var(--success-color, #43a047)}.legend{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:10px;font-size:.7rem;color:var(--secondary-text-color)}.key{display:flex;align-items:center;gap:5px}.dot{width:9px;height:9px;border-radius:2px}.none{padding:10px 0;font-size:.82rem;color:var(--secondary-text-color)}.loading{display:flex;justify-content:center;padding:32px 0}
`;var _t=new Map;function Pi(s){return _t.get(s)}var rs=6e4,ss=6e3,Ei=new Map,wt=new Map;function Oi(s,i){let e=Ei.get(i);if(e&&Date.now()-e.at<rs)return Promise.resolve(e.ids);let t=wt.get(i);if(t)return t;let r=as(ns(s,i),ss).catch(()=>new Set).then(n=>(Ei.set(i,{at:Date.now(),ids:n}),n)).finally(()=>wt.delete(i));return wt.set(i,r),r}async function ns(s,i){let t=(await s.callService("esphome",i,{},void 0,!0,!0))?.response;return t?.version===1&&Array.isArray(t.ids)?new Set(t.ids):new Set}function as(s,i){return new Promise((e,t)=>{let r=setTimeout(()=>t(new Error("timeout")),i);s.then(n=>{clearTimeout(r),e(n)},n=>{clearTimeout(r),t(n)})})}function Te(s,i,e){let r=`${i.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}_${e}`;return s?.services?.esphome?.[r]?r:void 0}async function Ri(s,i,e){let t=_t.get(e);if(t)return t;let r=[],n="audio/wav",a=1;for(let c=0;c<Math.min(a,64);c++){let d=await os(s,i,e,c);if(!d)return null;a=d.pages||1,n=d.mime||n,r.push(cs(d.data))}let o=URL.createObjectURL(new Blob(r,{type:n}));return _t.set(e,o),o}async function os(s,i,e,t){try{let n=(await s.callService("esphome",i,{id:e,page:t},void 0,!0,!0))?.response;return n?.version===1&&typeof n.data=="string"?n:null}catch{return null}}function cs(s){let i=atob(s),e=new Uint8Array(i.length);for(let t=0;t<i.length;t++)e[t]=i.charCodeAt(t);return e}var Ii=`:host{display:flex;gap:6px;flex:0 0 auto}button{flex:0 0 auto;width:28px;height:28px;display:grid;place-items:center;padding:0;border:1px solid color-mix(in srgb,var(--primary-color) 40%,transparent);border-radius:50%;background:color-mix(in srgb,var(--primary-color) 12%,transparent);cursor:pointer}button.keep{border-color:color-mix(in srgb,var(--primary-text-color) 18%,transparent);background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}button ha-icon{--mdc-icon-size: 16px;color:var(--primary-color);display:flex}button.keep ha-icon{color:var(--secondary-text-color)}.gone{display:flex;opacity:.4}.gone ha-icon{--mdc-icon-size: 16px;color:var(--secondary-text-color);display:flex}
`;var de=null,ds=5*6e4,H=class extends w{constructor(){super(...arguments);this.device="";this.turn="";this.filename="recording.wav";this.at=0;this.busy=!1;this.playing=!1;this.gone=!1;this.play=async()=>{if(this.playing){de?.audio.pause();return}let e=await this.fetch();if(!e)return;de?.stop();let t=new Audio(e),r=()=>{this.playing=!1,de?.audio===t&&(de=null)};t.addEventListener("ended",r),t.addEventListener("pause",r),de={audio:t,stop:()=>t.pause()},this.playing=!0,t.play().catch(r)};this.save=async()=>{let e=await this.fetch();if(!e)return;let t=document.createElement("a");t.href=e,t.download=this.filename,t.click()}}disconnectedCallback(){super.disconnectedCallback(),this.playing&&de?.audio.pause()}updated(){if(!this.hass||!this.turn||this.checkedTurn===this.turn)return;if(this.checkedTurn=this.turn,this.present=void 0,this.gone=!1,this.at&&Date.now()-this.at<ds){this.present=!0;return}let e=this.device?Te(this.hass,this.device,wi):void 0;e&&Oi(this.hass,e).then(t=>{this.checkedTurn===this.turn&&(this.present=t.has(this.turn))})}render(){return!this.turn||!this.action()||this.present!==!0?p:this.gone?l`<span class="gone" title="The device no longer has this recording">
        <ha-icon icon="mdi:playlist-remove"></ha-icon>
      </span>`:l`
      <button
        aria-label=${this.playing?"Stop the recording":"Play the recording"}
        @click=${this.play}
      >
        <ha-icon
          .icon=${this.busy?"mdi:timer-outline":this.playing?"mdi:pause":"mdi:play"}
        ></ha-icon>
      </button>
      <button class="keep" aria-label="Save the recording" @click=${this.save}>
        <ha-icon icon="mdi:tray-arrow-down"></ha-icon>
      </button>
    `}action(){return this.device?Te(this.hass,this.device,xi):void 0}async fetch(){let e=Pi(this.turn);if(e)return e;let t=this.action();if(!t)return null;this.busy=!0;try{let r=await Ri(this.hass,t,this.turn);return this.gone=!r,r||this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:"That recording is no longer on the device."},bubbles:!0,composed:!0})),r}finally{this.busy=!1}}};H.styles=x(Ii),h([g({attribute:!1})],H.prototype,"hass",2),h([g()],H.prototype,"device",2),h([g()],H.prototype,"turn",2),h([g()],H.prototype,"filename",2),h([g({type:Number})],H.prototype,"at",2),h([v()],H.prototype,"busy",2),h([v()],H.prototype,"playing",2),h([v()],H.prototype,"present",2),h([v()],H.prototype,"gone",2),H=h([$("techo5-recording")],H);var hs=14,U=class extends w{constructor(){super(...arguments);this.device="";this.deviceId="";this.live=[];this.asked=!1;this.loading=!0}updated(){this.asked||!this.hass||!this.deviceId||(this.asked=!0,this.listen())}disconnectedCallback(){super.disconnectedCallback(),this.stop?.()}render(){let e=this.merged(),t=e.some(r=>r.turn&&Ye(r.turn).length>0);return l`
      <div class="caption">
        Recent turns
        ${e.length?l`<span>${e.length===1?"1 turn":`${e.length} turns`}</span>`:p}
      </div>
      ${t?l`<div class="legend">
            ${[["listen_ms","Listen"],["think_ms","Think"],["speak_ms","Reply"]].map(([r,n])=>l`<span class="key"
                ><span class="dot slice" data-phase=${r}></span>${n}</span
              >`)}
          </div>`:p}
      ${e.length?l`<div class="turns">${e.map(r=>this.row(r,this.scale(e)))}</div>`:this.loading?l`<div class="loading"><ha-spinner size="medium"></ha-spinner></div>`:l`<div class="none">No recent activity found.</div>`}
    `}scale(e){return Math.max(1,...e.map(t=>t.turn?xt(t.turn):0))}row(e,t){let r=e.turn,n=r?Ye(r):[],a=r?xt(r):0;return l`<div class="turn">
      <div class="when">${ps(e.at)}</div>
      <div class="wake">${e.wake}</div>
      <div class="right">
        ${r?l`<div class="outcome" data-bad=${String(r.outcome!=="completed")}>
              ${r.outcome==="completed"?`${(a/1e3).toFixed(1)}s`:r.outcome}
            </div>`:p}
        ${r?.audio_seconds?l`<techo5-recording
              .hass=${this.hass}
              .device=${this.device}
              .turn=${r.id}
              .at=${e.at}
              .filename=${us(e)}
            ></techo5-recording>`:p}
      </div>
      ${e.heard||r?.speaker?l`<div class="said">${Ci(this.hass,r)}${e.heard??""}</div>`:p}
      ${e.reply?l`<div class="said-back">${e.reply}</div>`:p}
      ${n.length?l`<div class="bar">
            ${n.map(o=>l`<div
                class="slice"
                data-phase=${o.key}
                title=${`${o.label} ${o.ms} ms`}
                style=${`flex:0 0 ${o.ms/t*100}%`}
              >
                ${(o.ms/1e3).toFixed(1)}s
              </div>`)}
          </div>`:p}
    </div>`}merged(){return[...this.live].sort((e,t)=>t.at-e.at)}async listen(){let e=new Date(Date.now()-hs*864e5),t=this.deviceId?[this.deviceId]:[];try{this.stop=await Mi(this.hass,e,t,r=>{this.loading=!1,r.length&&(this.live=[...r.map(({at:n,turn:a})=>({at:n,wake:a.wake_word,heard:a.heard,reply:a.reply,turn:a.id?a:void 0})),...this.live])}),this.isConnected||this.stop?.()}catch{this.loading=!1}}};U.styles=[x(Hi),Ai],h([g({attribute:!1})],U.prototype,"hass",2),h([g()],U.prototype,"device",2),h([g()],U.prototype,"deviceId",2),h([v()],U.prototype,"live",2),h([v()],U.prototype,"asked",2),h([v()],U.prototype,"loading",2),U=h([$("techo5-history")],U);function ps(s){return new Date(s).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}function us(s){let i=new Date(s.at).toISOString().replace(/[:.]/g,"-").slice(0,19),e=s.wake.toLowerCase().replace(/[^a-z0-9]+/g,"-");return`${i}-${e}.wav`}var zi=`:host{display:flex;flex:0 0 auto;align-self:center}button{flex:0 0 auto;display:flex;align-items:center;gap:8px;height:34px;padding:0 14px;border:1px solid color-mix(in srgb,var(--primary-text-color) 18%,transparent);border-radius:999px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);color:var(--primary-text-color);font:inherit;font-size:.9em;white-space:nowrap;cursor:pointer}button[disabled]{cursor:default;opacity:.6}button ha-icon{--mdc-icon-size: 18px;color:var(--secondary-text-color);display:flex}button.failed{border-color:color-mix(in srgb,var(--error-color, #db4437) 50%,transparent)}button.failed ha-icon{color:var(--error-color, #db4437)}
`;var ms=64,V=class extends w{constructor(){super(...arguments);this.device="";this.busy=!1;this.failed=!1;this.save=async()=>{let e=this.action();if(e){this.busy=!0,this.failed=!1;try{let t=await this.read(e);if(!t){this.failed=!0;return}ys(`${this.device}_logs_${gs()}.txt`,t.join(`
`)+`
`)}finally{this.busy=!1}}}}render(){return this.action()?l`
      <button
        ?disabled=${this.busy}
        class=${this.failed?"failed":""}
        title=${this.failed?"Could not read the logs":"Diagnostic logs"}
        aria-label=${this.failed?"Could not read the logs":"Download diagnostic logs"}
        @click=${this.save}
      >
        <ha-icon
          .icon=${this.busy?"mdi:timer-outline":"mdi:tray-arrow-down"}
        ></ha-icon>
        <span>${this.failed?"Could not read the logs":"Diagnostic logs"}</span>
      </button>
    `:p}action(){return this.device?Te(this.hass,this.device,_i):void 0}async read(e){let t=[],r=1;for(let n=0;n<Math.min(r,ms);n++){let a=await this.call(e,n);if(!a)return null;r=a.pages||1,t.push(...a.lines??[])}return t}async call(e,t){try{let n=(await this.hass.callService("esphome",e,{page:t},void 0,!0,!0))?.response;return n?.version===1&&Array.isArray(n.lines)?n:null}catch{return null}}};V.styles=x(zi),h([g({attribute:!1})],V.prototype,"hass",2),h([g()],V.prototype,"device",2),h([v()],V.prototype,"busy",2),h([v()],V.prototype,"failed",2),V=h([$("techo5-logs")],V);function gs(){return new Date().toISOString().replace(/\.\d+Z$/,"").replace(/:/g,"-")}function ys(s,i){let e=URL.createObjectURL(new Blob([i],{type:"text/plain"})),t=document.createElement("a");t.href=e,t.download=s,t.click(),URL.revokeObjectURL(e)}var Ni=`:host{display:block;padding:14px;border-radius:14px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.caption{display:flex;align-items:baseline;gap:8px;margin-bottom:10px;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.09em;color:var(--secondary-text-color)}.caption span{margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400;font-size:.75rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:6px}.sound{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border:1px solid transparent;border-radius:12px;background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);color:var(--secondary-text-color);font:inherit;font-size:.75rem;cursor:pointer}.sound:hover{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent)}.sound[data-on=true]{border-color:color-mix(in srgb,var(--primary-color) 45%,transparent);background:color-mix(in srgb,var(--primary-color) 15%,transparent);color:var(--primary-color)}.sound ha-icon{--mdc-icon-size: 22px;display:flex}.layer{position:absolute;top:4px;right:6px;font-size:.62rem;line-height:1}
`;var Di=`:host{display:flex;gap:18px;align-items:center;padding:14px;border-radius:14px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.dial{width:150px;flex:0 0 auto;touch-action:none}svg{width:100%;height:auto;display:block}.bed{fill:none;stroke:color-mix(in srgb,var(--primary-text-color) 10%,transparent);stroke-width:10;stroke-linecap:round}.live{fill:none;stroke:var(--primary-color);stroke-width:10;stroke-linecap:round;transition:stroke-dasharray .25s ease}.live[data-muted=true]{stroke:color-mix(in srgb,var(--primary-text-color) 20%,transparent)}.step{fill:var(--primary-text-color);font-size:26px;font-weight:500;text-anchor:middle}.of{fill:var(--secondary-text-color);font-size:10px;text-anchor:middle;text-transform:uppercase;letter-spacing:.1em}.side{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:12px}.state{font-size:1.05rem;color:var(--primary-text-color)}.badges{display:flex;flex-wrap:wrap;gap:6px}.badge{display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);font-size:.78rem;color:var(--secondary-text-color)}.badge ha-icon{--mdc-icon-size: 16px;display:flex}.badge[data-on=true]{background:color-mix(in srgb,var(--primary-color) 16%,transparent);color:var(--primary-color)}
`;var $t=135,kt=270,Le=100,Ze=100,he=78,xs={White:"mdi:grain",Pink:"mdi:blur",Brown:"mdi:waveform",Rain:"mdi:weather-pouring",Ocean:"mdi:waves",Brook:"mdi:water",Wind:"mdi:weather-windy",Fire:"mdi:fireplace",Crickets:"mdi:bug-outline",Fan:"mdi:fan",Cabin:"mdi:airplane"},pe="None",L=class extends w{constructor(){super(...arguments);this.player="";this.jack="";this.grab=e=>{let t=e.currentTarget;t.setPointerCapture(e.pointerId);let r=c=>{let d=t.getBoundingClientRect(),u=c.clientX-d.left-d.width/2,f=c.clientY-d.top-d.height/2,m=Math.atan2(f,u)*180/Math.PI-$t;for(;m<0;)m+=360;let y=Math.max(0,Math.min(1,Math.min(m,kt)/kt));return Math.round(y*30)/30},n=c=>this.hass.callService("media_player","volume_set",{entity_id:this.player,volume_level:r(c)}),a=c=>n(c),o=c=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerup",o),t.removeEventListener("pointercancel",o),n(c)};t.addEventListener("pointermove",a),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),n(e)}}render(){let e=this.hass.states[this.player];if(!e)return p;let t=Number(e.attributes.volume_level??0),r=e.attributes.is_volume_muted===!0,n=this.jack?this.hass.states[this.jack]?.state==="on":!1;return l`
      <div class="dial" @pointerdown=${this.grab}>
        <svg viewBox="0 0 200 200" role="img" aria-label="Volume">
          <path class="bed" d=${Bi()} pathLength="100"></path>
          ${t>0?b`<path class="live" data-muted=${String(r)} d=${Bi()} pathLength="100"
                stroke-dasharray=${`${t*100} 100`}></path>`:p}
          <text class="step" x=${Le} y=${Ze+4}>${Math.round(t*30)}</text>
          <text class="of" x=${Le} y=${Ze+20}>of 30</text>
        </svg>
      </div>

      <div class="side">
        <div class="state">${ws(e.state)}</div>
        <div class="badges">
          <div class="badge" data-on=${String(r)}>
            <ha-icon .icon=${r?"mdi:volume-off":"mdi:volume-high"}></ha-icon>
            ${r?"Muted":`${Math.round(t*100)}%`}
          </div>
          ${this.jack?l`<div class="badge" data-on=${String(n)}>
                <ha-icon icon="mdi:headphones"></ha-icon>
                ${n?"Headphones":"Speaker"}
              </div>`:p}
        </div>
      </div>
    `}};L.styles=x(Di),h([g({attribute:!1})],L.prototype,"hass",2),h([g()],L.prototype,"player",2),h([g()],L.prototype,"jack",2),L=h([$("techo5-volume")],L);var Z=class extends w{constructor(){super(...arguments);this.layers=[];this.busy=!1}render(){let e=this.layers.map(a=>this.hass.states[a]?.state??pe),t=(this.hass.states[this.layers[0]]?.attributes.options??[]).filter(a=>a!==pe),r=e.every(a=>a!==pe),n=a=>e.indexOf(a);return l`
      <div class="caption">
        Generated sound
        <span>${r?"Both layers in use":`${e.filter(a=>a!==pe).length} of 2`}</span>
      </div>
      <div class="grid">
        ${t.map(a=>{let o=n(a);return l`<button
            class="sound"
            data-on=${String(o>=0)}
            ?disabled=${this.busy}
            @click=${()=>this.pick(a,o,e)}
          >
            <ha-icon .icon=${xs[a]??"mdi:music-note"}></ha-icon>
            ${a}
            ${o>=0&&this.layers.length>1?l`<span class="layer">${o+1}</span>`:p}
          </button>`})}
      </div>
    `}async pick(e,t,r){let n=r.findIndex(o=>o===pe),a=t>=0?t:n>=0?n:this.layers.length-1;if(!(a<0)){this.busy=!0;try{await this.hass.callService("select","select_option",{entity_id:this.layers[a],option:t>=0?pe:e})}finally{this.busy=!1}}}};Z.styles=x(Ni),h([g({attribute:!1})],Z.prototype,"hass",2),h([g({attribute:!1})],Z.prototype,"layers",2),h([v()],Z.prototype,"busy",2),Z=h([$("techo5-noise")],Z);function ws(s){return s==="playing"?"Playing":s==="paused"?"Paused":s==="unavailable"?"Unavailable":"Idle"}function Bi(){let s=$t*Math.PI/180,i=($t+kt)*Math.PI/180;return`M${(Le+he*Math.cos(s)).toFixed(2)} ${(Ze+he*Math.sin(s)).toFixed(2)}
    A${he} ${he} 0 1 1 ${(Le+he*Math.cos(i)).toFixed(2)} ${(Ze+he*Math.sin(i)).toFixed(2)}`}var T=class extends w{constructor(){super(...arguments);this.heading="";this.subtitle="";this.icon="";this.sections=[];this.widgets=[];this.device="";this.deviceId="";this.help=!0;this.about="";this.held={}}render(){let e=this.sections.map(a=>({...a,rows:a.rows.filter(o=>this.hass.states?.[o.entityId])})).filter(a=>a.rows.length),n=`--ha-dialog-width-md:${e.reduce((a,o)=>a+o.rows.length,0)>3||this.widgets.some(a=>a.place!=="header")?820:460}px`;return l`
      <ha-dialog open hideActions style=${n} @closed=${this.dismiss}>
        <div class="sheet">
          <div class="head">
            <div class="crest"><ha-icon .icon=${this.icon}></ha-icon></div>
            <div class="titles">
              <div class="title">
                ${this.heading}
                ${this.help&&this.about?l`<techo5-bubble .text=${this.about}></techo5-bubble>`:p}
              </div>
              ${this.subtitle?l`<div class="subtitle">${this.subtitle}</div>`:p}
            </div>
            ${this.widgets.filter(a=>a.place==="header").map(a=>this.widget(a))}
          </div>
          ${this.widgets.filter(a=>a.place!=="header").map(a=>this.explained(a))}
          <div class="groups">
            ${e.length?e.map(a=>this.group(a)):this.widgets.length?p:l`<div class="empty">Nothing to show here.</div>`}
          </div>
        </div>
      </ha-dialog>
    `}widget({widget:e,roles:t,lists:r}){let n=a=>a?.[0]??"";switch(e){case"appearance":return l`<techo5-appearance
          class="hero"
          .hass=${this.hass}
          .light=${t.light}
          .muted=${n(r.muted)}
          .failure=${n(r.failure)}
          .room=${n(r.room)}
        ></techo5-appearance>`;case"array":return l`<techo5-array
          class="hero"
          .hass=${this.hass}
          .level=${t.level}
          .floor=${t.floor}
          .gate=${t.gate}
          .mode=${t.mode}
          .muted=${this.muted}
        ></techo5-array>`;case"logs":return l`<techo5-logs
          .hass=${this.hass}
          .device=${this.device}
        ></techo5-logs>`;case"history":return l`<techo5-history
          class="hero"
          .hass=${this.hass}
          .device=${this.device}
          .deviceId=${this.deviceId}
        ></techo5-history>`;case"volume":return l`<techo5-volume
          class="hero"
          .hass=${this.hass}
          .player=${t.player}
          .jack=${n(r.jack)}
        ></techo5-volume>`;case"noise":return l`<techo5-noise
          class="hero"
          .hass=${this.hass}
          .layers=${r.layers??[]}
        ></techo5-noise>`;case"player":return this.crownPlayer(t.player);case"power":return this.crownPower(t.light);case"mute":return this.crownMute(t.mute,t.lamp);case"camera":return this.crownCamera(t.camera)}}crownCamera(e){let t=this.hass.states[e]?.attributes.entity_picture;if(typeof t!="string")return l``;let r=`${t}${t.includes("?")?"&":"?"}t=${Math.floor(Date.now()/1e4)}`;return l`<button class="crown picture" @click=${()=>this.moreInfo(e)}>
      <img src=${r} alt="Camera" />
    </button>`}crownPlayer(e){let t=this.hass.states[e],r=t?.state==="playing",n=t?.attributes.is_volume_muted!==!0;return l`<div class="crown">
      <ha-icon-button
        .label=${r?"Pause":"Play"}
        @click=${()=>this.hass.callService("media_player",r?"media_pause":"media_play",{entity_id:e})}
      >
        <ha-icon .icon=${r?"mdi:pause":"mdi:play"}></ha-icon>
      </ha-icon-button>
      ${this.crownSwitch(n,"Sound",a=>this.hass.callService("media_player","volume_mute",{entity_id:e,is_volume_muted:!a}))}
    </div>`}crownPower(e){return l`<div class="crown">
      ${this.crownSwitch(this.hass.states[e]?.state==="on","Ring",t=>this.hass.callService("light",t?"turn_on":"turn_off",{entity_id:e}))}
    </div>`}crownMute(e,t){let r=this.hass.states[t];return l`<div class="crown">
      ${r?l`<ha-control-select
            class="lamp"
            .options=${(r.attributes.options??[]).map(n=>({value:n,label:n}))}
            .value=${r.state}
            label="Mute indicator"
            @value-changed=${n=>this.hass.callService("select","select_option",{entity_id:t,option:n.detail.value})}
          ></ha-control-select>`:p}
      ${this.crownSwitch(this.hass.states[e]?.state==="on","Microphone mute",n=>this.hass.callService("switch",n?"turn_on":"turn_off",{entity_id:e}),"warn")}
    </div>`}crownSwitch(e,t,r,n=""){return l`<ha-control-switch
      class=${n}
      .checked=${e}
      .label=${t}
      @change=${a=>r(a.target.checked)}
    ></ha-control-switch>`}get muted(){let e=this.widgets.find(t=>t.roles.mute)?.roles.mute;return!!e&&this.hass.states[e]?.state==="on"}explained(e){let t=this.help?yi(e.widget):void 0;return t?l`<div class="explained">
      ${this.widget(e)}
      <techo5-bubble class="corner" .text=${t}></techo5-bubble>
    </div>`:this.widget(e)}group(e){return l`<section class="group">
      ${e.title?l`<div class="section">${e.title}</div>`:p}
      ${e.rows.map(t=>this.row(t))}
    </section>`}row(e){if(!this.hass.states?.[e.entityId])return p;switch(e.entityId.split(".")[0]){case"switch":return this.toggle(e,"switch");case"light":return this.toggle(e,"light");case"number":return this.slider(e);case"select":return this.options(e);case"button":return this.press(e);case"update":return this.version(e);default:return this.reading(e)}}version(e){let t=this.hass.states[e.entityId],r=t.attributes.installed_version,n=t.attributes.latest_version,a=t.state==="on"&&n&&n!==r;return t.attributes.in_progress?this.tile(e,!0,{trail:l`<ha-spinner size="tiny"></ha-spinner>`,under:l`<div class="note">Installing ${String(n)}</div>`}):this.tile(e,!1,{trail:l`<button class="reading version" @click=${()=>this.moreInfo(e.entityId)}>
        ${r?String(r):t.state}
      </button>`,under:a?l`<div class="offer">
            <div class="note">New: ${String(n)}</div>
            <ha-button
              size="small"
              @click=${()=>this.hass.callService("update","install",{entity_id:e.entityId})}
            >
              Update
            </ha-button>
          </div>`:void 0})}toggle(e,t){let{entityId:r,label:n}=e,a=this.hass.states[r].state;return this.tile(e,a==="on",{trail:l`<ha-control-switch
        .checked=${a==="on"}
        .disabled=${a==="unavailable"}
        .label=${n}
        @change=${o=>this.hass.callService(t,o.target.checked?"turn_on":"turn_off",{entity_id:r})}
      ></ha-control-switch>`})}slider(e){let{entityId:t}=e,r=this.hass.states[t],n=r.attributes,a=n.min??0,o=n.max??100,c=this.held[t]??Number(r.state);return this.tile(e,!1,{trail:l`<span class="reading">${Number.isNaN(c)?"\u2014":c}</span>
        ${n.unit_of_measurement?l`<span class="unit">${n.unit_of_measurement}</span>`:p}`,under:l`<ha-control-slider
        .value=${c}
        .min=${a}
        .max=${o}
        .step=${n.step??1}
        .unit=${n.unit_of_measurement??""}
        .disabled=${r.state==="unavailable"}
        @slider-moved=${d=>{this.held={...this.held,[t]:d.detail.value}}}
        @value-changed=${d=>{let{[t]:u,...f}=this.held;this.held=f,this.hass.callService("number","set_value",{entity_id:t,value:d.detail.value})}}
      ></ha-control-slider>`})}options(e){let{entityId:t}=e,r=this.hass.states[t],n=r.attributes.options??[],a=n.map(d=>({value:d,label:d})),o=d=>{d&&d!==r.state&&this.hass.callService("select","select_option",{entity_id:t,option:d})},c=r.state==="unavailable";return this.tile(e,!1,{trail:n.length===2?l`<div class="pills">
              ${n.map(d=>l`<button
                  class="pill"
                  data-on=${String(d===r.state)}
                  ?disabled=${c}
                  @click=${()=>o(d)}
                >
                  ${d}
                </button>`)}
            </div>`:l`<ha-control-select-menu
              .options=${a}
              .value=${r.state}
              .disabled=${c}
              .label=${e.label}
              hide-label
              show-arrow
              @wa-select=${d=>o(d.detail.item?.value)}
            ></ha-control-select-menu>`})}press(e){let t=e.reading?this.hass.states[e.reading]:void 0,r=l`<ha-button
      size="small"
      @click=${()=>this.hass.callService("button","press",{entity_id:e.entityId})}
    >
      Run
    </ha-button>`;return t?this.tile(e,!1,{trail:l`<span class="reading">${t.state}</span>
        ${t.attributes.unit_of_measurement?l`<span class="unit">${t.attributes.unit_of_measurement}</span>`:p}`,under:r}):this.tile(e,!1,{trail:r})}reading(e){let t=this.hass.states[e.entityId],r=t.attributes.unit_of_measurement,n=t.state.split(", ").filter(o=>o.length);if(n.length>1)return this.tile(e,!1,{under:l`<button class="lines" @click=${()=>this.moreInfo(e.entityId)}>
          ${n.map(o=>l`<div>${o}</div>`)}
        </button>`});let a=t.attributes.mode==="password"&&t.state?"\u2022\u2022\u2022\u2022\u2022\u2022":t.state;return this.tile(e,!1,{trail:l`<button
          class=${a.length>12?"reading version":"reading"}
          title=${a}
          @click=${()=>this.moreInfo(e.entityId)}
        >
          ${a}
        </button>
        ${r?l`<span class="unit">${r}</span>`:p}`})}tile({entityId:e,label:t,name:r},n,a){let o=this.hass.states[e].attributes.icon,c=n&&o?.includes("mic")&&o.includes("off"),d=this.help?gi(r):void 0;return l`<div class="tile" data-active=${String(n&&!c)} data-alert=${String(!!c)}>
      <div class="top">
        <div class="icon"><ha-icon .icon=${o??"mdi:tune"}></ha-icon></div>
        <div class="named">
          <div class="name">${t}</div>
          ${d?l`<techo5-bubble .text=${d}></techo5-bubble>`:p}
        </div>
        ${a.trail?l`<div class="trail">${a.trail}</div>`:p}
      </div>
      ${a.under??p}
    </div>`}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}dismiss(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}};T.styles=[x(Ge),x(We)],h([g({attribute:!1})],T.prototype,"hass",2),h([g()],T.prototype,"heading",2),h([g()],T.prototype,"subtitle",2),h([g()],T.prototype,"icon",2),h([g({attribute:!1})],T.prototype,"sections",2),h([g({attribute:!1})],T.prototype,"widgets",2),h([g()],T.prototype,"device",2),h([g()],T.prototype,"deviceId",2),h([g({type:Boolean})],T.prototype,"help",2),h([g()],T.prototype,"about",2),h([v()],T.prototype,"held",2),T=h([$("techo5-dialog")],T);var Xe={ring:[{title:null,rows:[["ring","Ring"]]},{title:"Segments",rows:[["segment","Segment"]]}],microphone:[{title:null,rows:[["mic_mute","Mute"],["microphone_muted","Muted"]]},{title:"Capture",rows:[["microphone_gain","Gain"],["microphone_mixing","Mixing"],["microphone_leveling","Leveling"],["microphone_cancel_echo","Echo cancellation"],["microphone_echo_canceller","Echo canceller"],["microphone_denoise","Noise reduction"]]},{title:"The room",rows:[["microphone_sensitivity","Sensitivity"],["room_level","Room level"],["room_floor","Room floor"],["stop_word_sensitivity","Stop word"],["vad_sensitivity","End of speech"],["microphone_end_of_speech","Detect end of speech"],["microphone_end_of_speech_pause","Pause"]]},{title:"Indicator",rows:[["mute_led_brightness","Mute light"],["mute_sound","Mute sound"]]}],playback:[{title:null,rows:[["headphones","Headphones"]]},{title:"Volume",rows:[["volume_main","Main"],["volume_media","Music"],["volume_voice","Voice"],["volume_alerts","Alerts"],["call_volume","Calls"],["night_volume","Night volume"],["quiet_hours","Quiet hours"],["volume_feedback","Beeps"],["bass","Bass"],["treble","Treble"],["speaker_gain","Gain"],["audio_output","Output"],["speaker_eq","Equalizer"]]},{title:"Generated sound",rows:[["noise_layer","Layer"]]},{title:"During a turn",rows:[["media_on_turn","Music"],["media_duck_level","Ducking"],["duck_on_near_miss","Duck after a near miss"]]},{title:"Voice",rows:[["voice_resampling","Resampling"]]},{title:"Cast",rows:[["cast_receiver","Cast receiver"],["cast_youtube_lounge","YouTube lounge"],["youtube_sponsorblock","SponsorBlock categories"],["cast_credentials","Credentials"],["cast_credentials_expire","Credentials expire"],["cast_oracle","Credential server"]]}],screen:[{title:null,rows:[["backlight","Brightness"],["screen_mode","Automatic brightness"],["screen_brightness","Brightness now"],["ambient_light","Room light"],["presence_wake","Wake on presence"]]},{title:"Look",rows:[["theme","Theme"],["screen_style","Style"],["screen_size","Size"],["screen_font","Font"],["drawer_edge","Dock side"],["privacy_marks","Privacy marks"]]},{title:"Clock",rows:[["clock_face","Face"],["clock_format","Format"],["clock_size","Size"],["clock_position","Position"],["clock_color","Color"],["clock_date","Date"]]},{title:"Visual",rows:[["visual","Visual"],["visual_label","Label"]]},{title:"When idle",rows:[["idle_after","Idle after"],["idle_face","Clock face"],["idle_size","Clock size"],["idle_position","Vertical position"],["idle_align","Horizontal position"],["idle_visual","Visual"],["idle_visual_1_source","Visual 1 listens to"],["idle_visual_2_source","Visual 2 listens to"]]}],poster:[{title:null,rows:[["poster","Posters"],["poster_showing","Showing"],["poster_every","Changes"],["poster_next","Next poster"]]},{title:"Immich",rows:[["photos_immich_enabled","Immich"],["photos_immich_server","Server"],["photos_immich_key","API key"],["photos_immich_albums","Albums"],["photos_immich_tags","Tags"]]},{title:"Google Photos",rows:[["photos_google_enabled","Google Photos"]]}],camera:[{title:null,rows:[["camera_covered","Shutter closed"],["rtsp","RTSP server"],["camera_main_on","Main stream"],["camera_sub_on","Sub stream"]]},{title:"Stream",rows:[["camera_main_size","Resolution"],["camera_sub_size","Sub stream resolution"],["camera_quality","Quality"],["camera_framerate","Frame rate"],["camera_framerate_auto","Automatic frame rate"],["camera_keyframe","Keyframe interval"]]},{title:"Picture",rows:[["camera_brightness","Brightness"],["camera_contrast","Contrast"],["camera_saturation","Saturation"],["camera_sharpness","Sharpness"],["camera_noise","Noise reduction"],["camera_hue","Hue"],["camera_ev","Exposure"],["camera_iso","ISO"],["camera_whitebalance","White balance"],["camera_scene","Scene"],["camera_effect","Effect"],["camera_banding","Anti-banding"],["camera_reset","Reset"]]}],assistant:[{title:null,rows:[["wake_word","Wake word"],["pipeline","Pipeline"],["wake_threshold","Wake sensitivity"],["wake_playing_threshold","While playing"],["wake_assistant","Wake"]]},{title:"Timing",rows:[["max_listen","Max listen"],["max_think","Max think"],["follow_up","Follow up"],["follow_ups","Follow ups in a row"],["follow_up_tone","Follow up tone"]]},{title:"Feedback",rows:[["wake_effect","Listening effect"],["thinking_effect","Thinking effect"],["replying_effect","Replying effect"],["wake_tone","Chime"]]},{title:"Reply",rows:[["reply_buffer","Buffer"],["reply_delivery","Delivery"]]},{title:"Recordings",rows:[["keep_recordings","Recordings kept"]]}],device:[{title:null,rows:[["firmware","Firmware"],["update_channel","Update channel"],["check_for_updates","Check for updates"]]},{title:"Intercom",rows:[["intercom_do_not_disturb","Do not disturb"],["intercom_drop_in","Allow Drop In"]]},{title:"Bluetooth",rows:[["bluetooth_proxy","Proxy enabled"],["bluetooth_speaker","Speaker"]]},{title:"Maintenance",rows:[["metrics_interval","Metrics interval"],["purge_cache","Purge cache","cached_data"],["test_playback","Test playback"],["remote_adb","Remote adb"],["verify_certificates","Verify certificates"],["network_via_home","Download through Home Assistant"]]}],diagnostics:[{title:"Network",rows:[["ip_address","IP address"],["wifi_signal","Signal"],["wifi_sent","Sent"],["wifi_received","Received"],["ble_advertisements","Bluetooth advertisements"]]},{title:"Hardware",rows:[["cpu_temperature","CPU"],["radio_temperature","Radio"],["cpu_cores","Cores"],["cpu_cores_online","Cores online"],["load_average","Load"],["memory_available","Memory"],["free_space","Disk"]]},{title:"Updates",rows:[["update_status","Update status"],["update_outcome","Last update"]]}]},_s={ring:[{widget:"power",place:"header",roles:{light:"ring"}},{widget:"appearance",roles:{light:"ring"},lists:{segments:"segment",muted:"ring_muted",failure:"failure_effect",room:"room_reaction"}}],playback:[{widget:"player",place:"header",roles:{player:"speaker"}},{widget:"volume",roles:{player:"speaker"},lists:{jack:"headphones"}},{widget:"noise",roles:{first:"noise_layer"},lists:{layers:"noise_layer"}}],activity:[{widget:"history",roles:{}}],camera:[{widget:"camera",place:"header",roles:{camera:"camera"}}],microphone:[{widget:"mute",place:"header",roles:{mute:"mic_mute",lamp:"mute_led_brightness"}},{widget:"array",roles:{level:"room_level",floor:"room_floor",gate:"microphone_sensitivity",mode:"microphone_mixing"}}]},$s=[["ring",["ring"]],["microphone",["mic_mute","microphone_gain","microphone_muted","microphone_sensitivity"]],["playback",["speaker"]],["screen",["theme"]],["poster",["poster"]],["camera",["camera"]]];function Ui(s){let i=$s.filter(([,t])=>t.some(r=>s.by.has(r))).map(([t])=>({kind:t,slot:0})),e=new Set(["wake_threshold","wake_assistant","wake_word","pipeline"].flatMap(t=>(s.by.get(t)||[]).map(r=>r.slot||1)));for(let t of[...e].sort())i.push({kind:"assistant",slot:t});return i}function Fi(s,i,e=0,t=e){let r=[],n=new Set,a=o=>ks.has(o)?e:t;for(let o of _s[s]??[]){let c={};for(let[u,f]of Object.entries(o.roles)){let m=Me(i.by,f,a(f))[0];m&&(c[u]=m.entity_id)}if(Object.keys(c).length!==Object.keys(o.roles).length)continue;let d={};for(let[u,f]of Object.entries(o.lists??{}))d[u]=Me(i.by,f,a(f)).map(m=>m.entity_id);r.push({widget:o.widget,place:o.place??"body",roles:c,lists:d}),[...Object.values(c),...Object.values(d).flat()].forEach(u=>n.add(u))}return{widgets:r,sections:Vi(Xe[s]??[],i.by,a,n)}}var ks=new Set(["wake_word","pipeline"]);function Wi(s,i){return Me(s.by,"wake_word",i)[0]?.entity_id}var Ss=new Set(["switch","select","number","button","text","time","update"]);function ji(s){return Gi(Xe.device??[],s.entities.filter(i=>Ss.has(i.entity_id.split(".")[0])),new Set,i=>i.entity_category!=="diagnostic")}function qi(s){let i=s.entities.filter(e=>!["last_heard","last_reply","last_wake_word","house_word"].includes(e.name)&&(e.entity_category==="diagnostic"||/^(sensor|binary_sensor)\./.test(e.entity_id)));return{widgets:[{widget:"logs",place:"header",roles:{},lists:{}}],sections:Gi(Xe.diagnostics??[],i,new Set)}}function Me(s,i,e){let t=s.get(i)??[];return e?t.filter(r=>(r.slot||1)===e):t}function Vi(s,i,e,t){let r=[];for(let n of s){let a=[];for(let[o,c,d]of n.rows){let u=Me(i,o,e(o));for(let f of u)t.has(f.entity_id)||a.push({entityId:f.entity_id,name:o,label:u.length>1?`${c} ${f.slot}`:c,reading:d?Me(i,d,e(d))[0]?.entity_id:void 0})}a.length&&r.push({title:n.title,rows:a})}return r}var As=new Set(Object.values(Xe).flatMap(s=>(s??[]).flatMap(i=>i.rows.flatMap(([e,,t])=>t?[e,t]:[e]))));function Gi(s,i,e,t=()=>!0){let r=Vi(s,Fe(i),()=>0,e),n=new Set(r.flatMap(o=>o.rows.flatMap(c=>[c.entityId,c.reading??""]))),a=i.filter(o=>!n.has(o.entity_id)&&!e.has(o.entity_id)&&!As.has(o.name)&&t(o));return a.length?[...r,{title:r.length?"More":null,rows:a.map(o=>({entityId:o.entity_id,name:o.name,label:o.name?o.name.replaceAll("_"," "):o.entity_id.split(".")[1].replaceAll("_"," ")})).sort((o,c)=>o.label.localeCompare(c.label))}]:r}function Ki(s,i){let e=new Array(Se).fill(void 0),t=yt(s);if(!t)return e;let r=new Set(i.entities.map(n=>n.device_id));for(let n of t.values())!n.disabled||n.name!=="segment"||!r.has(n.deviceId)&&R(s,n.deviceId)!==i.device.id||n.slot>=1&&n.slot<=Se&&(e[n.slot-1]=n.entityId);return e}async function Yi(s,i){await s.callWS({type:"config/entity_registry/update",entity_id:i,disabled_by:null})}var Li=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
<rect x="28" y="44" width="264" height="142" rx="12" fill="#9a9da2"/>
<rect x="33" y="49" width="58" height="132" rx="9" fill="#7d8086"/>
<rect x="96" y="49" width="191" height="132" rx="7" fill="#111214"/>
<rect x="104" y="61" width="175" height="108" rx="2" fill="#24303d"/>
<circle cx="191" cy="55" r="2.4" fill="#3a3f47"/>
</svg>
`;var Zi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
<rect x="4" y="4" width="312" height="182" rx="14" fill="#f2f2f0" stroke="#c4c5c3" stroke-width="2"/>
<rect x="10" y="10" width="72" height="170" rx="10" fill="#c8c9c7"/>
<circle cx="46" cy="164" r="3" fill="#a7a8a6"/>
<rect x="88" y="10" width="222" height="170" rx="8" fill="#111214"/>
<rect x="98" y="24" width="202" height="142" rx="2" fill="#24303d"/>
<circle cx="199" cy="17" r="2.6" fill="#3a3f47"/>
</svg>
`;var Xi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
<rect x="82" y="30" width="14" height="8" rx="3" fill="#7d8085"/>
<rect x="224" y="30" width="14" height="8" rx="3" fill="#7d8085"/>
<rect x="66" y="34" width="188" height="128" rx="18" fill="#9a9da2"/>
<rect x="74" y="42" width="172" height="112" rx="11" fill="#141518"/>
<rect x="85" y="53" width="150" height="90" rx="2" fill="#24303d"/>
<circle cx="160" cy="47.5" r="1.8" fill="#3a3f47"/>
</svg>
`;var Qi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
<rect x="64" y="8" width="192" height="178" rx="14" fill="#f2f2f0" stroke="#c4c5c3" stroke-width="2"/>
<rect x="72" y="16" width="176" height="108" rx="9" fill="#111214"/>
<rect x="80" y="24" width="160" height="92" rx="2" fill="#24303d"/>
<circle cx="160" cy="20" r="2.2" fill="#3a3f47"/>
<rect x="72" y="130" width="176" height="50" rx="7" fill="#c6c7c8"/>
<circle cx="76" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="80" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="84" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="88" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="92" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="96" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="100" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="104" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="108" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="112" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="116" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="120" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="124" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="128" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="132" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="136" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="140" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="144" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="148" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="152" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="156" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="160" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="164" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="168" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="172" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="176" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="180" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="184" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="188" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="192" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="196" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="200" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="204" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="208" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="212" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="216" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="220" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="224" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="228" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="232" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="236" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="240" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="244" cy="136" r="0.9" fill="#d9dadb"/>
<circle cx="78" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="82" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="86" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="90" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="94" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="98" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="102" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="106" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="110" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="114" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="118" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="122" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="126" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="130" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="134" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="138" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="142" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="146" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="150" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="154" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="158" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="162" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="166" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="170" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="174" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="178" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="182" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="186" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="190" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="194" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="198" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="202" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="206" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="210" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="214" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="218" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="222" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="226" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="230" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="234" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="238" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="242" cy="140" r="0.9" fill="#d9dadb"/>
<circle cx="76" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="80" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="84" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="88" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="92" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="96" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="100" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="104" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="108" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="112" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="116" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="120" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="124" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="128" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="132" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="136" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="140" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="144" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="148" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="152" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="156" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="160" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="164" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="168" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="172" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="176" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="180" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="184" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="188" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="192" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="196" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="200" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="204" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="208" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="212" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="216" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="220" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="224" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="228" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="232" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="236" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="240" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="244" cy="144" r="0.9" fill="#d9dadb"/>
<circle cx="78" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="82" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="86" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="90" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="94" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="98" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="102" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="106" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="110" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="114" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="118" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="122" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="126" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="130" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="134" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="138" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="142" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="146" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="150" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="154" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="158" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="162" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="166" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="170" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="174" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="178" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="182" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="186" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="190" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="194" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="198" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="202" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="206" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="210" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="214" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="218" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="222" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="226" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="230" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="234" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="238" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="242" cy="148" r="0.9" fill="#d9dadb"/>
<circle cx="76" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="80" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="84" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="88" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="92" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="96" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="100" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="104" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="108" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="112" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="116" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="120" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="124" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="128" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="132" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="136" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="140" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="144" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="148" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="152" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="156" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="160" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="164" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="168" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="172" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="176" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="180" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="184" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="188" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="192" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="196" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="200" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="204" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="208" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="212" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="216" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="220" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="224" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="228" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="232" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="236" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="240" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="244" cy="152" r="0.9" fill="#d9dadb"/>
<circle cx="78" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="82" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="86" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="90" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="94" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="98" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="102" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="106" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="110" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="114" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="118" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="122" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="126" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="130" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="134" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="138" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="142" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="146" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="150" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="154" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="158" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="162" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="166" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="170" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="174" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="178" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="182" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="186" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="190" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="194" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="198" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="202" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="206" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="210" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="214" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="218" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="222" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="226" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="230" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="234" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="238" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="242" cy="156" r="0.9" fill="#d9dadb"/>
<circle cx="76" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="80" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="84" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="88" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="92" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="96" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="100" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="104" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="108" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="112" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="116" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="120" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="124" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="128" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="132" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="136" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="140" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="144" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="148" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="152" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="156" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="160" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="164" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="168" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="172" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="176" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="180" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="184" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="188" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="192" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="196" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="200" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="204" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="208" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="212" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="216" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="220" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="224" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="228" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="232" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="236" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="240" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="244" cy="160" r="0.9" fill="#d9dadb"/>
<circle cx="78" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="82" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="86" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="90" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="94" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="98" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="102" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="106" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="110" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="114" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="118" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="122" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="126" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="130" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="134" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="138" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="142" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="146" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="150" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="154" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="158" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="162" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="166" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="170" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="174" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="178" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="182" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="186" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="190" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="194" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="198" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="202" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="206" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="210" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="214" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="218" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="222" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="226" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="230" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="234" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="238" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="242" cy="164" r="0.9" fill="#d9dadb"/>
<circle cx="76" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="80" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="84" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="88" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="92" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="96" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="100" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="104" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="108" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="112" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="116" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="120" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="124" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="128" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="132" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="136" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="140" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="144" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="148" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="152" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="156" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="160" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="164" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="168" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="172" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="176" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="180" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="184" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="188" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="192" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="196" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="200" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="204" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="208" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="212" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="216" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="220" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="224" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="228" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="232" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="236" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="240" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="244" cy="168" r="0.9" fill="#d9dadb"/>
<circle cx="78" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="82" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="86" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="90" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="94" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="98" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="102" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="106" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="110" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="114" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="118" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="122" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="126" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="130" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="134" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="138" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="142" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="146" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="150" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="154" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="158" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="162" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="166" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="170" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="174" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="178" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="182" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="186" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="190" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="194" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="198" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="202" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="206" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="210" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="214" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="218" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="222" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="226" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="230" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="234" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="238" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="242" cy="172" r="0.9" fill="#d9dadb"/>
<circle cx="76" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="80" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="84" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="88" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="92" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="96" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="100" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="104" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="108" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="112" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="116" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="120" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="124" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="128" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="132" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="136" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="140" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="144" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="148" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="152" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="156" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="160" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="164" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="168" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="172" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="176" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="180" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="184" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="188" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="192" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="196" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="200" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="204" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="208" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="212" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="216" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="220" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="224" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="228" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="232" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="236" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="240" cy="176" r="0.9" fill="#d9dadb"/>
<circle cx="244" cy="176" r="0.9" fill="#d9dadb"/>
<rect x="241" y="140" width="2" height="22" rx="1" fill="#a9aaab"/>
</svg>
`;var Ji=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
<defs>
<clipPath id="l"><rect x="0" y="0" width="84" height="190"/></clipPath>
<clipPath id="r"><rect x="236" y="0" width="84" height="190"/></clipPath>
</defs>
<ellipse cx="160" cy="110" rx="154" ry="72" fill="#26272b"/>
<ellipse cx="160" cy="110" rx="146" ry="64" fill="#3a3b40" clip-path="url(#l)"/>
<ellipse cx="160" cy="110" rx="146" ry="64" fill="#3a3b40" clip-path="url(#r)"/>
<rect x="88" y="50" width="144" height="120" rx="8" fill="#0c0d0f"/>
<rect x="96" y="62" width="128" height="80" rx="2" fill="#24303d"/>
<circle cx="160" cy="56" r="2.4" fill="#3a3f47"/>
<rect x="152" y="152" width="16" height="5" rx="1" fill="#b9bcc2"/>
</svg>
`;var er=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
<rect x="28" y="44" width="264" height="142" rx="12" fill="#2b2d31"/>
<rect x="33" y="49" width="58" height="132" rx="9" fill="#1f2125"/>
<rect x="96" y="49" width="191" height="132" rx="7" fill="#0b0c0e"/>
<rect x="104" y="61" width="175" height="108" rx="2" fill="#24303d"/>
<circle cx="191" cy="55" r="2.4" fill="#3a3f47"/>
</svg>
`;var tr={athena:{shape:"show",lens:"wide",width:360},biscuit:{shape:"dot"},radar:{shape:"dot",body:!0},checkers:{shape:"show",lens:"round",width:300},cronos:{shape:"show",lens:"square",width:300},crown:{shape:"show",lens:"round",width:360},amber:{shape:"panel",picture:Li,width:340,screen:{x:104,y:61,w:175,h:108}},blueberry:{shape:"panel",picture:Zi,width:380,screen:{x:98,y:24,w:202,h:142}},cube:{shape:"panel",picture:Xi,width:300,screen:{x:85,y:53,w:150,h:90}},ivy:{shape:"panel",picture:Qi,width:320,screen:{x:80,y:24,w:160,h:92}},opal:{shape:"panel",picture:Ji,width:340,screen:{x:96,y:62,w:128,h:80}},penghu:{shape:"panel",picture:er,width:380,screen:{x:104,y:61,w:175,h:108}}};function Qe(s){return tr[s]??tr.biscuit}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ir={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},et=s=>(...i)=>({_$litDirective$:s,values:i}),Je=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,e,t){this._$Ct=i,this._$AM=e,this._$Ci=t}_$AS(i,e){return this.update(i,e)}update(i,e){return this.render(...e)}};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var re=class extends Je{constructor(i){if(super(i),this.it=p,i.type!==ir.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(i){if(i===p||i==null)return this._t=void 0,this.it=i;if(i===j)return i;if(typeof i!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(i===this.it)return this._t;this.it=i;let e=[i];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};re.directiveName="unsafeHTML",re.resultType=1;var Yo=et(re);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var He=class extends re{};He.directiveName="unsafeSVG",He.resultType=2;var rr=et(He);var At={Midnight:{background:"#0b0e14",text:"#e6edf3",muted:"#8b97a8",accent:"#4c9aff"},Nocturne:{background:"#11131a",text:"#e8e6e3",muted:"#9a97a3",accent:"#c8a2ff"},Slate:{background:"#14171c",text:"#dfe4ea",muted:"#8a929e",accent:"#5ec8c8"},Ember:{background:"#14100e",text:"#f3e7dd",muted:"#a8948a",accent:"#ff8c42"},Forest:{background:"#0e1512",text:"#dfeae2",muted:"#85998c",accent:"#5fbf8f"},Ocean:{background:"#081620",text:"#dceaf2",muted:"#7d9aa8",accent:"#36b6d6"},Plum:{background:"#150f1a",text:"#ece4f5",muted:"#9b8fae",accent:"#d86fd8"},Carbon:{background:"#000000",text:"#f2f2f2",muted:"#8c8c8c",accent:"#ffffff"},Paper:{background:"#f7f5f1",text:"#22252a",muted:"#6d7480",accent:"#2f6fdb"},Linen:{background:"#f3ece2",text:"#2b2622",muted:"#7b6f63",accent:"#b5652f"},Mist:{background:"#eef2f5",text:"#1f2933",muted:"#66737f",accent:"#2b93b6"},Bloom:{background:"#faf0f3",text:"#2e2329",muted:"#7d6a73",accent:"#d1547d"}},nr="Paper",ar={Amber:"#f2a63b",Red:"#e5544b",Green:"#4caf78",Cyan:"#35b8c4",Blue:"#4f8ef7",Violet:"#9a7bf0",Pink:"#e86aa6"},sr={Nano:9,Micro:12,Mini:15,Small:19,Medium:25,Large:33},Ct={x:27,y:33,w:186,h:93};function or(s,i){let e=s.picture.match(/viewBox="([^"]+)"/)?.[1]??"0 0 320 190",t=s.picture.replace(/^[\s\S]*?<svg[^>]*>/,"").replace(/<\/svg>\s*$/,"");return b`
    <svg viewBox=${e} role="img" aria-label="Display">
      ${rr(t)}
      ${lr(s.screen,s.box,s.muted,i)}
    </svg>
  `}function cr(s,i){let{screen:e}=s;return b`
    <svg viewBox="0 0 240 150" role="img" aria-label="Echo Show">
      ${St(140,b`<path d="M-3 0h6"></path>`,"Volume down",()=>i.volume(-1))}
      ${St(166,b`<path d="M-3 0h6M0 -3v6"></path>`,"Volume up",()=>i.volume(1))}
      ${St(192,b`<path d="M-1.6 -2.6a1.6 1.6 0 0 1 3.2 0v1.8a1.6 1.6 0 0 1-3.2 0z"></path>
          <path d="M-2.8 -0.6a2.8 2.8 0 0 0 5.6 0"></path>`,s.muted?"Microphone muted":"Microphone live",i.mute,s.muted)}

      <rect x="4" y="14" width="232" height="130" rx="16" fill="var(--el-shell)"></rect>
      <rect x="4" y="14" width="232" height="130" rx="16" fill="none" stroke="var(--el-edge)"></rect>
      <rect x="11" y="21" width="218" height="116" rx="10" fill="var(--el-glass)"></rect>

      ${lr(e,Ct,s.muted,i.screen)}

      ${Rs(s.lens,s.covered,i.camera)}
    </svg>
  `}function lr(s,i,e,t){let r=i.h/Ct.h;return b`<g class="screen" role="button" tabindex="0" aria-label="Screen" @click=${t}>
    <rect x=${i.x} y=${i.y} width=${i.w} height=${i.h} rx="2" fill=${s.palette.background}></rect>
    ${Os(s,i,r)}
    <rect
      x=${i.x}
      y=${i.y}
      width=${i.w}
      height=${i.h}
      rx="2"
      fill="#000"
      style="opacity:${(1-s.lit)*.7}"
    ></rect>
    <rect
      class="bar"
      data-muted=${String(e)}
      x=${i.x}
      y=${i.y+i.h-3*r}
      width=${i.w}
      height=${3*r}
    ></rect>
  </g>`}function Os(s,i,e){let t=(sr[s.size]??sr.Medium)*e,r=s.date?t*.42:0,n=t*.8+r,a=i.x+i.w/2,o;s.place==="Top"?o=i.y+8*e:s.place==="Bottom"?o=i.y+i.h-12*e-n:o=i.y+(i.h-n)/2;let c=s.place==="Bottom"?i.y+12*e:i.y+i.h-9*e,d=Math.round(44*i.w/(Ct.w*e));return b`
    <text
      class="clock"
      x=${a}
      y=${o+t*.8}
      text-anchor="middle"
      style="font-size:${t}px;fill:${s.ink}"
    >${s.time}</text>
    ${s.date?b`<text
          class="date"
          x=${a}
          y=${o+n}
          text-anchor="middle"
          style="font-size:${t*.3}px;fill:${s.palette.muted}"
        >${s.date}</text>`:""}
    ${s.line?b`<text
          class="line"
          x=${a}
          y=${c}
          text-anchor="middle"
          style="font-size:${6.5*e}px;fill:${s.palette.muted}"
        >${Is(s.line,d)}</text>`:""}
  `}function Rs(s,i,e){let t={round:b`<circle cx="0" cy="0" r="3.4"></circle>`,square:b`<rect x="-3.2" y="-3.2" width="6.4" height="6.4" rx="0.8"></rect>`,wide:b`<rect x="-6" y="-2.8" width="12" height="5.6" rx="1.2"></rect>`}[s];return b`<g
    class="lens"
    data-covered=${String(i)}
    transform="translate(203 27)"
    role="button"
    tabindex="0"
    aria-label=${i?"Camera covered":"Camera"}
    @click=${e}
  >
    <circle class="hit" cx="0" cy="0" r="8" fill="transparent"></circle>
    ${t}
  </g>`}function St(s,i,e,t,r=!1){return b`<g class="btn key" data-lit=${String(r)} transform="translate(${s} 12)"
    role="button" tabindex="0" aria-label=${e} @click=${t}>
    <rect class="hit" x="-13" y="-12" width="26" height="18" fill="transparent"></rect>
    <rect class="face" x="-11" y="-5" width="22" height="9" rx="4.5"></rect>
    <g class="glyph" transform="translate(0 -0.5)">${i}</g>
  </g>`}function Is(s,i){return s.length>i?`${s.slice(0,i-1)}\u2026`:s}var zs={device_id:"Device",node:"ESPHome action prefix",shell:"Shell",help:"Explain each setting"},se={ring:"mdi:record-circle-outline",microphone:"mdi:microphone",playback:"mdi:speaker",screen:"mdi:monitor",poster:"mdi:image-multiple",camera:"mdi:camera",assistant:"mdi:account-voice",device:"mdi:cog-outline",diagnostics:"mdi:stethoscope",activity:"mdi:timeline-text-outline",follow:"mdi:backup-restore",close:"mdi:check"},dr={idle:"Idle",listening:"Listening",processing:"Thinking",responding:"Speaking",playing:"Playing",unavailable:"Unavailable",unknown:"Unknown"},Ns=2500;function Ds(s){let i=Math.log10(Math.max(s,1))/Math.log10(Ns);return Math.min(1,Math.max(0,i))}var E=class extends w{constructor(){super(...arguments);this.opened=null;this.running=[];this.asked="";this.picked=null;this.holding=!1;this.timer=0;this.offering=null;this.now=new Date;this.clock=0;this.calling=!1;this.again=()=>this.requestUpdate()}static getConfigElement(){return document.createElement("techo5-card-editor")}static getStubConfig(e){return{device_id:ie(e)[0]?.id??""}}setConfig(e){if(e.node&&!/^[a-z0-9_]+$/.test(e.node))throw new Error("Copy the ESPHome prefix without the action name.");if(e.speakers&&(!Array.isArray(e.speakers)||e.speakers.some(t=>!t?.name||!t.node||!/^[a-z0-9_]+$/.test(t.node))))throw new Error("Check the name and node of each speaker.");clearTimeout(this.timer),this.holding=!1,this.opened=null,this.calling=!1,this.picked=this.offering=null,this.config={...e}}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),window.addEventListener(Ue,this.again),this.clock=window.setInterval(()=>this.now=new Date,15e3)}disconnectedCallback(){window.removeEventListener(Ue,this.again),clearInterval(this.clock),clearTimeout(this.timer),super.disconnectedCallback()}willUpdate(){if(this.opened?.kind!=="assistant"||!this.hass||!this.config)return;let e=$e(this.hass,this.config),t=D(e,ke(e,this.config));if(!t?.satellite)return;let r=(t.by.get("wake_word")??[]).map(a=>this.hass.states[a.entity_id]?.state),n=[t.satellite,...r].join(`
`);n!==this.asked&&(this.asked=n,this.ask(t.satellite))}async ask(e){try{let t=await this.hass.callWS({type:"assist_satellite/get_configuration",entity_id:e}),r=new Map(t.available_wake_words.map(n=>[n.id,n.wake_word]));this.running=t.active_wake_words.map(n=>r.get(n)??n)}catch{this.running=[]}}slotOf(e,t){let r=Wi(e,t),n=r?this.hass.states[r]?.state:void 0,a=n?this.running.indexOf(n):-1;return a<0?t:a+1}doing(e){let t=oi(this.hass,e.satellite);if(t!=="idle"&&e.satellite)return t;let r=e.player?this.hass?.states?.[e.player]?.state:void 0;return r==="playing"?"playing":e.satellite?t:r??t}shellFor(e){if(Qe(e.board).shape!=="dot")return"charcoal";let t=this.config?.shell;if(t&&t!=="auto")return t;let r=e.by.get("hardware_color")?.[0]?.entity_id,n=r?this.hass.states[r]?.state:void 0;return n==="black"||n==="white"?n:"grey"}lux(e){let t=e.by.get("lux")?.[0]?.entity_id,r=t?Number(this.hass.states[t]?.state):NaN;return Number.isNaN(r)?null:{value:r,lit:Ds(r)}}render(){if(!this.hass||!this.config)return p;let e=$e(this.hass,this.config),t=D(e,ke(e,this.config));if(!t)return l`<ha-card><div class="missing">Choose a TECHO5 device in the card editor or set entity to its Assist satellite.</div></ha-card>`;let r=this.doing(t),n=Qe(t.board);return l`
      <ha-card>
        <div class="frame" data-shape=${n.shape}>
          <div
            class="art"
            data-shell=${this.shellFor(t)}
            data-activity=${r}
            style=${n.shape==="dot"?"":`max-width:${n.width}px`}
          >
            ${n.shape==="panel"?this.panel(t,r,n.picture,n.screen):n.shape==="show"?this.show(t,r,n.lens):Kt({segments:this.segments(t),glow:this.glow(t),muted:Ce(this.hass,t.mute),holding:this.holding,picked:this.picked,divisible:[...t.segments,...this.switchedOff(t)].some(Boolean),lux:this.lux(t),body:n.body===!0},{ring:()=>this.open({kind:"ring",slot:0}),segment:a=>this.tapped(t,a),action:a=>this.pressed(t,a),mute:()=>this.toggle("switch",t.mute),volume:a=>this.volume(t,a)})}
          </div>

          <div class="side">${this.side(t)}</div>

          ${this.offering!==null?this.offer(t,this.offering):this.picked===null?this.foot(t,r):this.palette(t)}
        </div>
      </ha-card>

      ${this.popup(t,e)}
      ${this.calling?l`<techo5-call
            .hass=${e}
            .deviceId=${t.device.id}
            .name=${q(t.device)}
            @closed=${()=>this.calling=!1}
          ></techo5-call>`:p}
    `}show(e,t,r){let n=e.by.has("camera");return cr({lens:r,screen:this.screen(e,t),muted:Ce(this.hass,e.mute),covered:Ce(this.hass,this.entity(e,"camera_covered"))},{screen:()=>this.open({kind:"screen",slot:0}),camera:()=>n?this.open({kind:"camera",slot:0}):void 0,mute:()=>this.toggle("switch",e.mute),volume:a=>this.volume(e,a)})}panel(e,t,r,n){return or({picture:r,box:n,screen:this.screen(e,t),muted:Ce(this.hass,e.mute)},()=>this.open({kind:"screen",slot:0}))}entity(e,t){return e.by.get(t)?.[0]?.entity_id}value(e,t){let r=this.entity(e,t);return r?this.hass.states[r]?.state:void 0}screen(e,t){let r=At[this.value(e,"theme")??""]??At[nr],n=Number(this.value(e,"screen_brightness")??this.value(e,"backlight")),a=this.hass.config?.time_zone,c=new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"2-digit",hour12:this.value(e,"clock_format")==="12 hour",timeZone:a}).formatToParts(this.now).filter(u=>u.type==="hour"||u.type==="minute"||u.type==="literal").map(u=>u.value).join("").trim(),d=this.value(e,"clock_date")==="on"?new Intl.DateTimeFormat(void 0,{weekday:"short",month:"short",day:"numeric",timeZone:a}).format(this.now):null;return{palette:r,ink:ar[this.value(e,"clock_color")??""]??r.text,lit:Number.isNaN(n)?1:.15+.85*Math.min(1,Math.max(0,n/100)),time:c,date:d,size:this.value(e,"clock_size")??"",place:this.value(e,"clock_position")??"",line:this.playing(e,t)}}playing(e,t){if(t!=="idle"&&t!=="playing")return dr[t]??t;let r=e.player?this.hass.states[e.player]:void 0,n=r?.attributes.media_title??this.value(e,"sendspin_title"),a=r?.attributes.media_artist??this.value(e,"sendspin_artist");return t!=="playing"||!n?"":a?`${n} \xB7 ${a}`:String(n)}foot(e,t){return l`<div class="foot">
      <div class="label">
        <div class="name">${q(e.device)}</div>
        <div class="status">${dr[t]??t}</div>
      </div>
      <div class="tail">
        ${this.square("mdi:phone","Call",()=>this.calling=!0)}
        ${this.square(se.activity,"Activity",()=>this.open({kind:"activity",slot:0}))}
        ${this.square(se.device,"Settings",()=>this.open({kind:"device",slot:0}))}
        ${this.square(se.diagnostics,"Diagnostics",()=>this.open({kind:"diagnostics",slot:0}))}
      </div>
    </div>`}tapped(e,t){if(e.segments[t]){this.picked=this.picked===t?null:t;return}if(this.switchedOff(e)[t]){this.offering=t;return}this.open({kind:"ring",slot:0})}switchedOff(e){return Ki(this.hass,e)}offer(e,t){let r=this.switchedOff(e),n=async a=>{for(let o of a)o&&await Yi(this.hass,o);this.offering=null,this.picked=t};return l`<div class="foot">
      <div class="label">
        <div class="name">Segment ${t+1} disabled</div>
      </div>
      <div class="tail">
        <button class="plain" @click=${()=>n([r[t]])}>Enable</button>
        <button class="plain" @click=${()=>n(r)}>Enable all</button>
        <button class="plain quiet" @click=${()=>this.offering=null}>Cancel</button>
      </div>
    </div>`}palette(e){let t=e.segments[this.picked];return l`<div class="foot palette">
      <div class="top">
        <div class="name">Segment ${this.picked+1}</div>
        <div class="tail">
          ${this.square(se.follow,"Follow the ring",()=>{this.hass.callService("light","turn_off",{entity_id:t}),this.picked=null})}
          ${this.square(se.close,"Done",()=>this.picked=null)}
        </div>
      </div>
      <div class="swatches">
        ${Ke.map(([r,n])=>l`<button
            class="swatch"
            title=${r}
            aria-label=${r}
            style=${`background:rgb(${n.join(",")})`}
            @click=${()=>this.hass.callService("light","turn_on",{entity_id:t,rgb_color:n})}
          ></button>`)}
      </div>
    </div>`}segments(e){let t=Ae(this.hass,e.ring);return Array.from({length:we},(r,n)=>{let a=Ae(this.hass,e.segments[n])??t;return{fill:a?`rgb(${a.rgb.join(",")})`:"var(--el-ring-off)",opacity:a?.25+.75*a.level:1}})}glow(e){return Ae(this.hass,e.ring)||e.segments.some(r=>Ae(this.hass,r))?.55:0}side(e){let t=Ui(e),r=t.filter(n=>n.kind==="assistant").length>1;return t.map(({kind:n,slot:a})=>this.square(se[n],this.titled(n,a),()=>this.open({kind:n,slot:a}),r&&n==="assistant"?a:null))}titled(e,t){let r={ring:"Ring",microphone:"Microphone",playback:"Playback",screen:"Screen",poster:"Posters",camera:"Camera",assistant:"Assistant",device:"Settings",diagnostics:"Diagnostics",activity:"Activity"}[e];return t?`${r} ${t}`:r}square(e,t,r,n=null){return l`<button class="sq" title=${t} aria-label=${t} @click=${r}>
      <ha-icon .icon=${e}></ha-icon>
      ${n?l`<span class="badge">${n}</span>`:p}
    </button>`}popup(e,t){if(!this.opened)return p;let{kind:r,slot:n}=this.opened,a,o=[];if(r==="device")a=ji(e);else if(r==="diagnostics")({widgets:o,sections:a}=qi(e));else{let c=r==="assistant"&&n?this.slotOf(e,n):n;({widgets:o,sections:a}=Fi(r,e,n,c))}return l`<techo5-dialog
      .hass=${t}
      .heading=${this.titled(r,n)}
      .subtitle=${q(e.device)}
      .icon=${se[r]}
      .sections=${a}
      .widgets=${o}
      .device=${K(t,e.device)||e.device.name||""}
      .deviceId=${e.device.id}
      .help=${this.config.help!==!1}
      .about=${bi(r)}
      @closed=${()=>this.opened=null}
    ></techo5-dialog>`}open(e){this.asked="",this.opened=e}pressed(e,t){if(t==="down"){this.holding=!1,this.timer=window.setTimeout(()=>this.holding=!0,Gt);return}clearTimeout(this.timer);let r=this.holding;if(this.holding=!1,t==="cancel")return;let n=ai(e),a=n[r&&n.length>1?1:0];a?this.hass.callService("button","press",{entity_id:a}):e.satellite&&this.hass.services?.assist_satellite?.start_conversation&&Number(this.hass.states[e.satellite]?.attributes?.supported_features)&2?this.hass.callService("assist_satellite","start_conversation",{start_message:"How can I help?"},{entity_id:e.satellite}):this.moreInfo(e.satellite)}toggle(e,t){t?.startsWith(`${e}.`)?this.hass.callService(e,"toggle",{entity_id:t}):t?this.moreInfo(t):this.open({kind:"microphone",slot:0})}volume(e,t){if(!e.player){this.open({kind:"playback",slot:0});return}let r=this.hass.states[e.player]?.attributes;if(r&&typeof r.supported_features=="number"&&r.supported_features&4&&!(r.supported_features&1024)&&typeof r.volume_level=="number"){this.hass.callService("media_player","volume_set",{entity_id:e.player,volume_level:Math.min(1,Math.max(0,r.volume_level+t/30))});return}this.hass.callService("media_player",t>0?"volume_up":"volume_down",{entity_id:e.player})}moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}};E.styles=x(li),h([g({attribute:!1})],E.prototype,"hass",2),h([v()],E.prototype,"config",2),h([v()],E.prototype,"opened",2),h([v()],E.prototype,"running",2),h([v()],E.prototype,"picked",2),h([v()],E.prototype,"holding",2),h([v()],E.prototype,"offering",2),h([v()],E.prototype,"now",2),h([v()],E.prototype,"calling",2),E=h([$("techo5-card")],E);var ue=class extends w{setConfig(i){this.config={...i}}render(){if(!this.hass||!this.config)return p;let i=$e(this.hass,this.config),e=D(i,ke(i,this.config)),t=[...ft(i)].sort(),r=!this.config.speakers?.length&&(this.config.node||e&&t.length&&!K(i,e.device)),n=[{name:"device_id",required:!0,selector:{select:{mode:"dropdown",options:ie(i).map(a=>({value:a.id,label:q(a)}))}}},...r?[{name:"node",selector:{select:{mode:"dropdown",options:t.map(a=>({value:a,label:a}))}}}]:[],{name:"shell",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (from device)"},{value:"black",label:"Black"},{value:"white",label:"White"},{value:"grey",label:"Grey"}]}}},{name:"help",selector:{boolean:{}}}].filter(a=>a.name!=="shell"||!e||Qe(e.board).shape==="dot");return l`<ha-form
      .hass=${i}
      .data=${{help:!0,shell:"auto",device_id:e?.device.id,...this.config}}
      .schema=${n}
      .computeLabel=${a=>zs[a.name]??a.name}
      @value-changed=${a=>this.emit(a.detail.value)}
    ></ha-form>`}emit(i){let e=ke($e(this.hass,this.config),this.config),t={...this.config,...i};i.device_id&&e&&i.device_id!==e?(delete t.entity,delete t.node):this.config.node&&!i.node&&i.device_id&&delete t.node,this.config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0}))}};h([g({attribute:!1})],ue.prototype,"hass",2),h([v()],ue.prototype,"config",2),ue=h([$("techo5-card-editor")],ue);window.customCards??=[];window.customCards.some(s=>s.type==="techo5-card")||window.customCards.push({type:"techo5-card",name:"TECHO5 Card",description:"Select a TECHO5 Echo to control its microphone, speaker, light ring and intercom.",preview:!0,documentationURL:"https://github.com/ibariens/techo5-card"});})();
}
