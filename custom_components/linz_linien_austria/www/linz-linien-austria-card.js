/*! Linz Linien Austria Card — bundled by Rolldown. Edit sources in src/, then `npm run build`. */
var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n=globalThis,r=n.ShadowRoot&&(n.ShadyCSS===void 0||n.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,i=Symbol(),a=/* @__PURE__ */ new WeakMap,o=class{constructor(e,t,n){
/**
* @license
* Copyright 2019 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(r&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=a.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}},s=e=>new o(typeof e==`string`?e:e+``,void 0,i),c=(e,...t)=>new o(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,i),l=(e,t)=>{if(r)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let r of t){let t=document.createElement(`style`),i=n.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=r.cssText,e.appendChild(t)}},u=r?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return s(t)})(e):e,{is:d,defineProperty:f,getOwnPropertyDescriptor:p,getOwnPropertyNames:m,getOwnPropertySymbols:ee,getPrototypeOf:te}=Object,h=globalThis,ne=h.trustedTypes,re=ne?ne.emptyScript:``,ie=h.reactiveElementPolyfillSupport,g=(e,t)=>e,_={toAttribute(e,t){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
switch(t){case Boolean:e=e?re:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},v=(e,t)=>!d(e,t),ae={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=/* @__PURE__ */ new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ae){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&f(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=p(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ae}static _$Ei(){if(this.hasOwnProperty(g(`elementProperties`)))return;let e=te(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(g(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g(`properties`))){let e=this.properties,t=[...m(e),...ee(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(u(e))}else e!==void 0&&t.push(u(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return l(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?_:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?_:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??v)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:`open`},y[g(`elementProperties`)]=/* @__PURE__ */ new Map,y[g(`finalized`)]=/* @__PURE__ */ new Map,ie?.({ReactiveElement:y}),(h.reactiveElementVersions??=[]).push(`2.1.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var oe=globalThis,se=e=>e,b=oe.trustedTypes,ce=b?b.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,le=`$lit$`,x=`lit$${Math.random().toFixed(9).slice(2)}$`,ue=`?`+x,de=`<${ue}>`,S=document,C=()=>S.createComment(``),w=e=>e===null||typeof e!=`object`&&typeof e!=`function`,et=Array.isArray,tt=e=>et(e)||typeof e?.[Symbol.iterator]==`function`,nt=`[ 	
\f\r]`,T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,rt=/-->/g,it=/>/g,E=RegExp(`>|${nt}(?:([^\\s"'>=/]+)(${nt}*=${nt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),at=/'/g,ot=/"/g,st=/^(?:script|style|textarea|title)$/i,D=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),O=Symbol.for(`lit-noChange`),k=Symbol.for(`lit-nothing`),ct=/* @__PURE__ */ new WeakMap,A=S.createTreeWalker(S,129);function lt(e,t){if(!et(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ce===void 0?t:ce.createHTML(t)}var ut=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=T;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===T?c[1]===`!--`?o=rt:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=E):(st.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=E):o=it:o===E?c[0]===`>`?(o=i??T,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?E:c[3]===`"`?ot:at):o===ot||o===at?o=E:o===rt||o===it?o=T:(o=E,i=void 0);let d=o===E&&e[t+1].startsWith(`/>`)?` `:``;a+=o===T?n+de:l>=0?(r.push(s),n.slice(0,l)+le+n.slice(l)+x+d):n+x+(l===-2?t:d)}return[lt(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},dt=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ut(t,n);if(this.el=e.createElement(l,r),A.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=A.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(le)){let t=u[o++],n=i.getAttribute(e).split(x),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?tn:r[1]===`?`?nn:r[1]===`@`?rn:N}),i.removeAttribute(e)}else e.startsWith(x)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(st.test(i.tagName)){let e=i.textContent.split(x),t=e.length-1;if(t>0){i.textContent=b?b.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],C()),A.nextNode(),c.push({type:2,index:++a});i.append(e[t],C())}}}else if(i.nodeType===8){if(i.data===ue)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(x,e+1))!==-1;)c.push({type:7,index:a}),e+=x.length-1}}a++}}static createElement(e,t){let n=S.createElement(`template`);return n.innerHTML=e,n}};function j(e,t,n=e,r){if(t===O)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=w(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=j(e,i._$AS(e,t.values),i,r)),t}var en=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);A.currentNode=r;let i=A.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new M(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new an(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=A.nextNode(),a++)}return A.currentNode=S,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},M=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=j(this,e,t),w(e)?e===k||e==null||e===``?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==O&&this._(e):e._$litType$===void 0?e.nodeType===void 0?tt(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&w(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=dt.createElement(lt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new en(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ct.get(e.strings);return t===void 0&&ct.set(e.strings,t=new dt(e)),t}k(t){et(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(C()),this.O(C()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=se(e).nextSibling;se(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},N=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=k}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=j(this,e,t,0),(a=!w(e)||e!==this._$AH&&e!==O)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=j(this,r[n+o],t,o))===O&&(s=this._$AH[o]),a||=!w(s)||s!==this._$AH[o],s===k?e=k:e!==k&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},tn=class extends N{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}},nn=class extends N{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}},rn=class extends N{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=j(this,e,t,0)??k)===O)return;let n=this._$AH,r=e===k&&n!==k||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==k&&(n===k||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},an=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){j(this,e)}},on={M:le,P:x,A:ue,C:1,L:ut,R:en,D:tt,V:j,I:M,H:N,N:nn,U:rn,B:tn,F:an};(0,oe.litHtmlPolyfillSupport)?.(dt,M),(oe.litHtmlVersions??=[]).push(`3.3.3`);var sn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new M(t.insertBefore(C(),e),e,void 0,n??{})}return i._$AI(e),i},P=globalThis,F=class extends y{constructor(){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=sn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};F._$litElement$=!0,F.finalized=!0,P.litElementHydrateSupport?.({LitElement:F}),(0,P.litElementPolyfillSupport)?.({LitElement:F}),(P.litElementVersions??=[]).push(`4.2.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var cn=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},ln={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:v},un=(e=ln,t,n)=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */ new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function I(e){return(t,n)=>typeof n==`object`?un(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function L(e){return I({...e,state:!0,attribute:!1})}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var dn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},er=e=>(...t)=>({_$litDirective$:e,values:t}),tr=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},R=er(class extends tr{constructor(e){
/**
* @license
* Copyright 2018 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
if(super(e),e.type!==dn.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=/* @__PURE__ */ new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return O}}),{I:nr}=on,rr=e=>e,ir=()=>document.createComment(``),z=(e,t,n)=>{
/**
* @license
* Copyright 2020 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new nr(r.insertBefore(ir(),i),r.insertBefore(ir(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=rr(e).nextSibling;rr(r).insertBefore(e,i),e=t}}}return n},B=(e,t,n=e)=>(e._$AI(t,n),e),ar={},or=(e,t=ar)=>e._$AH=t,sr=e=>e._$AH,cr=e=>{e._$AR(),e._$AA.remove()},lr=(e,t,n)=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
let r=/* @__PURE__ */ new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},ur=er(class extends tr{constructor(e){if(super(e),e.type!==dn.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=sr(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=B(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=B(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=B(i[d],a[m]),z(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=B(i[f],a[p]),z(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=lr(o,p,m),u=lr(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=z(e,i[d]);B(t,a[p]),c[p]=t}else c[p]=B(n,a[p]),z(e,i[d],n),i[t]=null;p++}else cr(i[f]),f--}else cr(i[d]),d++;for(;p<=m;){let t=z(e,c[m+1]);B(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&cr(e)}return this.ut=o,or(e,c),O}}),dr=`important`,ei=` !`+dr,ti=er(class extends tr{constructor(e){
/**
* @license
* Copyright 2018 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
if(super(e),e.type!==dn.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(ei);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?dr:``):n[e]=r}}return O}}),ni=/* @__PURE__ */ t({card:()=>ii,common:()=>ri,default:()=>oi,editor:()=>ai}),ri={no_entity_picked:`Keine Entität ausgewählt. Visuellen Editor öffnen und einen Linz Linien Sensor wählen.`,entity_unavailable:`Entität nicht verfügbar: {entity}`},ii={loading:`Abfahrten werden geladen …`,no_departures:`Keine kommenden Abfahrten.`,no_matches_for_filter:`Keine kommenden Abfahrten passen zum Filter.`,unreachable:`Keine Verbindung zur LINZ AG LINIEN`,unreachable_detail:`Die Abfahrten erscheinen von selbst wieder, sobald die Verbindung funktioniert.`,platform:`Steig`,platform_short:`Steig`,platform_rail:`Gleis`,platform_rail_short:`Gleis`,open_in_maps:`In Google Maps öffnen`,next_departure_label:`Nächste Abfahrt`,and_separator:`und`,minutes:`Minuten`,minutes_short:`Min`,now:`Jetzt`,unknown:`—`,realtime:`Live`,at_time:`um {time}`,cancelled:`Entfällt`,alerts_summary:`{count} Verkehrshinweis(e)`,affected_lines:`Betroffene Linien`,attribution:`Datenquelle: LINZ AG LINIEN (data.linz.gv.at) · CC BY 4.0`,show_stops:`Folgehaltestellen der Linie {line} Richtung {direction} anzeigen`,hide_stops:`Folgehaltestellen der Linie {line} Richtung {direction} ausblenden`},ai={entity:`Sensor`,entity_helper:`Einen sensor.*_next_departure Sensor dieser Integration wählen.`,entity_missing:`Sensor {entity} existiert nicht mehr. Wähle oben einen anderen Sensor.`,name:`Titel`,name_helper:`Optionaler Überschreib-Titel für die Karte.`,hide_header:`Kopfzeile ausblenden`,hide_header_helper:`Blendet das Symbol, den Haltestellennamen, die Untertitelzeile und den Karten-Link aus. Hero und Abfahrtsliste bleiben sichtbar.`,show_hero:`Hauptbereich anzeigen`,show_hero_helper:`Großer Countdown zur nächsten Abfahrt.`,max_departures:`Max. Abfahrten`,max_departures_helper:`Begrenzt die Liste. Karten-Filter (Linien, Richtung, Fußweg) entfernen Zeilen VOR diesem Limit — 10 hier bedeutet also nicht zwingend 10 sichtbare Zeilen. Falls weniger als erwartet erscheinen, in der Integration die ‚Anzahl der Abfahrten' erhöhen (Einstellungen → Geräte & Dienste → Linz Linien Austria → Konfigurieren) — das ist der Pool, aus dem die Karte filtert. 0 zeigt nur den Nächste-Abfahrt-Block ohne Zeilen.`,lines:`Linien filtern`,lines_helper:`Leer (keine Chips ausgewählt) = alle Linien anzeigen. Chips antippen, um Linien ein- oder auszuschließen. Bei engem Filter an stark frequentierten Haltestellen (Hauptbahnhof) ggf. in der Integration die ‚Anzahl der Abfahrten' erhöhen, damit die Karte genügend Zeilen zum Filtern hat.`,lines_custom_placeholder:`Linie hinzufügen, die oben nicht angezeigt wird (Enter)`,show_platform:`Steig anzeigen`,show_platform_helper:`Steig in der Untertitelzeile (nächste Abfahrt) und am Ende jeder Zeile einblenden.`,show_absolute_time:`Abfahrtszeit anzeigen`,show_absolute_time_helper:`Zeigt zusätzlich zur Restzeit die tatsächliche Abfahrtszeit an — in der Zeile vor dem Countdown („15:44  4 Min“), im Nächste-Abfahrt-Block neben dem Ziel. Bei Echtzeitdaten ist das die prognostizierte, sonst die planmäßige Zeit, damit Uhrzeit und Countdown daneben dieselbe Fahrt beschreiben.`,direction:`Richtung`,direction_h:`Hinfahrt`,direction_r:`Rückfahrt`,direction_both:`Beide Richtungen`,direction_not_served:`{direction} — fährt hier nicht ab`,direction_only_to:`Fährt hier nur Richtung {destination}`,direction_one_way:`Hier fährt nur eine Richtung ab`,line:`Linie`,show_delay_colors:`Verspätungen farblich hervorheben`,show_delay_colors_helper:`Färbt die Minutenzahl rot, wenn eine Abfahrt verspätet ist, und blau, wenn sie zu früh kommt – ebenso die Zeiten der Folgehaltestellen. Ausgeschaltet erscheinen alle Zeiten in der Standardfarbe.`,show_alerts:`Verkehrsinfo anzeigen`,show_alerts_helper:`Aufklappbares Verkehrsinfo-Banner über der Abfahrtsliste anzeigen, wenn LINZ AG aktuelle Hinweise veröffentlicht.`,pulse_live:`Live-Indikator pulsiert`,pulse_live_helper:`Der grüne Punkt vor Echtzeit-Minutenangaben pulsiert dezent. Standard: aus. Bei aktivierter Systemeinstellung "Bewegung reduzieren" erscheint der Punkt unabhängig von diesem Schalter statisch.`,enable_animations:`CSS-Animationen`,enable_animations_helper:`Sanftes Einblenden beim Laden der Karte plus weichere Farbübergänge (Linienbadge bei wechselndem Verkehrsmittel, Hero-Akzent, Hover-Tönung, Verkehrsinfo-Banner). Standard: aus, ruhiger statischer Look. Die Systemeinstellung "Bewegung reduzieren" hat weiterhin Vorrang.`,section_per_line:`Fußweg, Richtung & Farbe pro Linie`,per_line_hint:`Fußweg: Abfahrten, deren Countdown unter dieser Minutenzahl liegt, werden ausgeblendet — sie sind ohnehin nicht erreichbar. Richtung: zeigt nur eine Fahrtrichtung dieser Linie; die Beschriftung nennt das jeweilige Ziel, Richtungen ohne Abfahrt an dieser Haltestelle sind ausgegraut. Farbe: überschreibt die Linienbadge-Tönung. Bei längerem Fußweg gegebenenfalls in der Integration die ‚Anzahl der Abfahrten' erhöhen.`,per_line_no_data:`Oben einen Sensor wählen, dann erscheinen hier die Linien.`,walk_time:`Fußweg`,walk_time_placeholder:`—`,minutes_short:`Min`,line_color:`Linienfarbe`,line_color_clear:`Standardfarbe wiederherstellen`},oi={common:ri,card:ii,editor:ai},si=/* @__PURE__ */ t({card:()=>li,common:()=>ci,default:()=>di,editor:()=>ui}),ci={no_entity_picked:`No entity selected. Open the visual editor and pick a Linz Linien sensor.`,entity_unavailable:`Entity not available: {entity}`},li={loading:`Loading departures…`,no_departures:`No upcoming departures.`,no_matches_for_filter:`No upcoming departures match the filter.`,unreachable:`Can't reach LINZ AG LINIEN`,unreachable_detail:`Departures come back on their own once the connection works again.`,platform:`Platform`,platform_short:`Pl.`,platform_rail:`Track`,platform_rail_short:`Tr.`,open_in_maps:`Open in Google Maps`,next_departure_label:`Next departure`,and_separator:`and`,minutes:`minutes`,minutes_short:`min`,now:`Now`,unknown:`—`,realtime:`Live`,at_time:`at {time}`,cancelled:`Cancelled`,alerts_summary:`{count} service notice(s)`,affected_lines:`Affected lines`,attribution:`Source: LINZ AG LINIEN (data.linz.gv.at) · CC BY 4.0`,show_stops:`Show remaining stops for line {line} to {direction}`,hide_stops:`Hide remaining stops for line {line} to {direction}`},ui={entity:`Sensor`,entity_helper:`Pick a sensor.*_next_departure produced by this integration.`,entity_missing:`Sensor {entity} no longer exists. Pick a different sensor in the entity selector above.`,name:`Title`,name_helper:`Optional override for the card heading.`,hide_header:`Hide header`,hide_header_helper:`Hides the icon tile, stop name, subtitle and maps link. Hero and departure list remain visible.`,show_hero:`Show hero block`,show_hero_helper:`Big countdown for the next departure.`,max_departures:`Max departures`,max_departures_helper:`Cap the rendered list. Card-side filters (lines, direction, walk time) trim rows BEFORE this cap, so setting it to 10 doesn't guarantee 10 rows. If you see fewer than expected, raise the integration's 'Departures to fetch' under Settings → Devices & Services → Linz Linien Austria → Configure — that's the pool the card filters from. Set 0 to render only the next-departure block above without any rows.`,lines:`Filter by lines`,lines_helper:`Empty (no chips selected) = show every line. Tap chips to toggle which lines to keep. Tight filters at busy stops (Hauptbahnhof) may need the integration's 'Departures to fetch' raised so the card has enough pre-filter rows to find matches.`,lines_custom_placeholder:`Add a line not shown above (press Enter)`,show_platform:`Show platform`,show_platform_helper:`Show the platform / bay (Steig) on the next-departure subtitle and at the trailing edge of each row.`,show_absolute_time:`Show departure time`,show_absolute_time_helper:`Adds the actual departure time as well as the countdown — before it on a row ("15:44  4 min"), beside the destination in the next-departure block. Uses the realtime prediction where the operator publishes one and the scheduled time otherwise, so the clock and the countdown beside it describe the same trip.`,direction:`Direction`,direction_h:`Outbound`,direction_r:`Inbound`,direction_both:`Both directions`,direction_not_served:`{direction} — doesn't run from this stop`,direction_only_to:`Only runs towards {destination} from here`,direction_one_way:`Only one direction runs from this stop`,line:`Line`,show_delay_colors:`Colour-code delays`,show_delay_colors_helper:`Turns the minute count red when a departure runs late and blue when it runs early, and tints the onward-stop times the same way. Switch off to show every time in the default colour.`,show_alerts:`Show traffic info`,show_alerts_helper:`Show the collapsible traffic-info banner above the departure list when LINZ AG has active service notices.`,pulse_live:`Pulse live indicator`,pulse_live_helper:`Animate the green dot in front of realtime-corrected minute counts. Defaults off. Users with the OS prefers-reduced-motion preference get a static dot regardless of this toggle.`,enable_animations:`CSS animations`,enable_animations_helper:`Add a one-shot card-mount fade-in plus longer-duration colour transitions (line badge recolour as the next departure changes mode-of-transport, hero accent shift, row hover tint, alerts banner fade). Defaults off for a calm static look. Honoured prefers-reduced-motion still wins.`,section_per_line:`Per-line walk time, direction & colour`,per_line_hint:"Walk time (Fußweg): drop a departure when its countdown is below this many minutes — you couldn't catch it anyway. Direction: show only one direction of travel for that line — each button names the destination it heads for, and directions that don't run from this stop are greyed out. Colour: override the line badge tint. Raise the integration's `Departures to fetch` if a long walk leaves too few rows visible.",per_line_no_data:`Pick an entity above to see its lines here.`,walk_time:`Walk time`,walk_time_placeholder:`—`,minutes_short:`min`,line_color:`Line colour`,line_color_clear:`Reset to default colour`},di={common:ci,card:li,editor:ui},ea={de:ni,en:si};function ta(e,t){let n=function(e,t){return e.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},t)}(e,t);return typeof n==`string`?n:void 0}var na=ea.en??{};function V(e,t,n){let r=ta(e,ea[(t.configLanguage||t.hassLanguage||`en`).replace(`-`,`_`).split(`_`)[0]===`de`?`de`:`en`]??na);if(r===void 0&&(r=ta(e,na)),r===void 0)return e;if(n)for(let[e,t]of Object.entries(n))r=r.replace(`{${e}}`,String(t));return r}var ra={0:`mdi:train`,1:`mdi:train`,2:`mdi:subway-variant`,3:`mdi:tram`,4:`mdi:tram`,5:`mdi:bus`,6:`mdi:bus-side`,7:`mdi:bus-clock`,8:`mdi:gondola`,9:`mdi:ferry`,10:`mdi:bus-multiple`,11:`mdi:dots-horizontal`},ia=`#f08000`,aa={0:`#455a64`,1:`#455a64`,2:`#1565c0`,5:`#6a1b9a`,6:`#6a1b9a`,7:`#6a1b9a`};function oa(e,t=`mdi:tram`){return e===void 0?t:ra[e]??t}function H(e){return e===void 0?null:aa[e]??null}function U(e){return H(e)??ia}var sa=.72,ca=.45,W=e=>Math.min(1,Math.max(0,e)),G=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,la=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;function ua(e){let t=e.trim();if(!t||t.includes(`var(`))return null;let n=/^#[0-9a-f]{3,8}$/i.test(t)?t.slice(1):``;if(!n){let e=``;try{let n=document.createElement(`span`).style;n.color=t,e=n.color.trim()}catch{return null}let n=/^rgba?\(([^)]+)\)$/.exec(e);if(!n?.[1])return null;let[r,i,a]=n[1].split(/[,\s/]+/).filter(Boolean).map(Number);return r===void 0||i===void 0||a===void 0||![r,i,a].every(Number.isFinite)?null:[G(r/255),G(i/255),G(a/255)]}if((n.length===3||n.length===4)&&(n=n.slice(0,3).replace(/./g,`$&$&`)),n.length!==6&&n.length!==8)return null;let r=Number.parseInt(n.slice(0,6),16);return Number.isFinite(r)?[G((r>>16&255)/255),G((r>>8&255)/255),G((r&255)/255)]:null}function da([e,t,n]){let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*r+.793617785*i-.0040720468*a,1.9779984951*r-2.428592205*i+.4505937099*a,.0259040371*r+.7827717662*i-.808675766*a]}function eo([e,t,n]){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[4.0767416621*r-3.3077115913*i+.2309699292*a,-1.2684380046*r+2.6097574011*i-.3413193965*a,-.0041960863*r-.7034186147*i+1.707614701*a]}var to=([e,t,n])=>`#`+[e,t,n].map(e=>Math.round(W(la(e))*255).toString(16).padStart(2,`0`)).join(``);function no(e,t){if(t===void 0)return null;let n=ua(e);if(!n)return null;let[r,i,a]=da(n),o=t===`dark`?Math.max(sa,r):Math.min(ca,r);if(o===r)return to(n);let s=Math.hypot(i,a),c=Math.atan2(a,i),l=eo([o,s*Math.cos(c),s*Math.sin(c)]);return to([W(l[0]),W(l[1]),W(l[2])])}function K(e){return typeof e.countdown_rt==`number`?e.countdown_rt:typeof e.countdown==`number`?e.countdown:null}function ro(e){let t=/* @__PURE__ */ new Map;if(e&&typeof e==`object`)for(let[n,r]of Object.entries(e)){let e=typeof r==`string`?r.trim().toUpperCase():``;(e===`H`||e===`R`)&&t.set(n.trim(),e)}return t}function io(e,t){let n=new Set((t.lines??[]).map(e=>e.trim()).filter(Boolean)),r=ro(t.line_directions),i=t.walk_times??{},a=n.size>0||r.size>0||Object.values(i).some(e=>typeof e==`number`&&e>0);return{filtered:e.filter(e=>{if(n.size>0&&!n.has(e.line))return!1;let t=r.get(e.line);if(t&&e.dir_code&&e.dir_code!==t)return!1;let a=i[e.line];if(typeof a==`number`&&a>0){let t=K(e);if(t===null||t<a)return!1}return!0}),anyFilterActive:a}}function ao(e,t){let n=new Set(t.map(e=>e.line).filter(Boolean));return e.filter(e=>{let t=e.affected_lines||[];return t.length===0||t.some(e=>n.has(e))})}function oo(e,t,n){var r;let i=typeof e==`number`&&typeof t==`number`?`${e},${t}`:n?encodeURIComponent(/Linz/i.test(n)?n:`${n}, Linz`):``;return i?typeof(r=`https://www.google.com/maps/search/?api=1&query=${i}`)==`string`&&/^https?:\/\//i.test(r)?r:``:null}var so=c`:host {
display: block;
}
:host([layout="grid"]),
:host([layout="panel"]) {
block-size: 100%;
}
:host([layout="grid"]) ha-card,
:host([layout="panel"]) ha-card {
block-size: 100%;
}
:host {
--linz-accent: #f08000;
--linz-accent-text: var(--primary-text-color);
--linz-rt:    var(--success-color, #2e7d32);
--linz-late:  var(--error-color,   #c62828);
--linz-early: var(--info-color,    #1565c0);
--linz-radius-md: var(--ha-border-radius-md, 8px);
--linz-pad-x:     var(--ha-space-4, 16px);
--linz-pad-y:     var(--ha-space-3, 12px);
--linz-row-gap:   var(--ha-space-3, 12px);
--linz-tile-size: 40px;
--linz-metric-size: 2.75rem;
}
ha-card.fixed-height {
display: flex;
flex-direction: column;
}
ha-card.fixed-height > * {
flex-shrink: 0;
}
ha-card.fixed-height > .departures {
flex: 1 1 auto;
min-block-size: 0;
overflow-y: auto;
}
ha-card {
overflow: hidden;
container-type: inline-size;
container-name: linzcard;
}
.head {
display: flex;
align-items: center;
gap: 12px;
padding: var(--linz-pad-y) var(--linz-pad-x) 0;
--header-color: var(--linz-accent);
--header-text: var(--linz-accent-text);
}
.icon-tile {
width: var(--linz-tile-size);
height: var(--linz-tile-size);
border-radius: var(--linz-radius-md);
background: color-mix(in srgb, var(--header-color) 18%, transparent);
color: var(--header-text);
display: inline-flex;
align-items: center;
justify-content: center;
flex-shrink: 0;
forced-color-adjust: none;
transition: background-color var(--ha-animation-duration-fast, 150ms) ease, color var(--ha-animation-duration-fast, 150ms) ease;
}
.icon-tile ha-icon {
--mdc-icon-size: 22px;
}
.title-block {
display: flex;
flex-direction: column;
min-width: 0;
flex: 1;
}
.title {
margin: 0;
font-size: var(--ha-font-size-m, 14px);
font-weight: 600;
color: var(--primary-text-color);
line-height: 1.2;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.subtitle {
margin: 2px 0 0;
font-size: 0.75rem;
color: var(--secondary-text-color);
line-height: 1.2;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.head-actions {
display: inline-flex;
align-items: center;
gap: 4px;
margin-left: auto;
}
.icon-action {
display: inline-flex;
align-items: center;
justify-content: center;
width: 40px;
height: 40px;
border-radius: 50%;
background: transparent;
color: var(--secondary-text-color);
text-decoration: none;
border: none;
cursor: pointer;
transition: background-color var(--ha-animation-duration-fast, 150ms) ease, color var(--ha-animation-duration-fast, 150ms) ease;
}
.icon-action:hover {
background: color-mix(
in srgb,
var(--primary-text-color) 8%,
transparent
);
color: var(--primary-text-color);
}
.icon-action:focus-visible {
outline: 2px solid var(--primary-color);
outline-offset: 2px;
}
.icon-action ha-icon {
--mdc-icon-size: 22px;
}
.hero {
display: grid;
grid-template-columns: auto 1fr;
column-gap: var(--ha-space-3, 12px);
--linz-hero-row-gap: 6px;
row-gap: 0;
align-items: center;
padding: var(--ha-space-3, 12px) var(--linz-pad-x);
margin: var(--ha-space-3, 12px) var(--linz-pad-x) 0;
border-radius: var(--ha-border-radius-lg, 12px);
--hero-color: var(--linz-accent);
--hero-text: var(--linz-accent-text);
background: color-mix(in srgb, var(--hero-color) 12%, transparent);
}
.hero > .hero-time {
grid-column: 1;
grid-row: 1;
align-self: center;
margin-block: calc(var(--linz-metric-size) / -2);
}
.hero > .hero-entry,
.hero > .hero-detail {
grid-column: 2;
min-width: 0;
}
.hero > .hero-entry ~ .hero-entry {
margin-top: var(--linz-hero-row-gap);
}
.hero-time {
display: flex;
align-items: baseline;
gap: 4px;
color: var(--hero-text);
}
.hero-min {
font-size: var(--linz-metric-size);
font-weight: var(--ha-font-weight-bold, 700);
font-variant-numeric: tabular-nums;
line-height: 1;
}
.hero-unit {
font-size: 1rem;
font-weight: 600;
color: var(--secondary-text-color);
}
.hero-dest-group {
display: flex;
align-items: baseline;
gap: 8px;
flex: 1 1 auto;
min-width: 0;
}
.hero-dest-group .hero-direction {
flex: 0 1 auto;
}
.hero-clock {
font-size: 0.8rem;
font-variant-numeric: tabular-nums;
color: var(--secondary-text-color);
white-space: nowrap;
}
.hero-entry {
display: flex;
flex-wrap: wrap;
align-items: center;
gap: 8px;
min-width: 0;
}
.hero-entry-expandable {
cursor: pointer;
user-select: none;
border-radius: 6px;
}
.hero-entry-expandable:focus-visible {
outline: 2px solid var(--primary-color, #03a9f4);
outline-offset: 2px;
}
.hero-chevron {
--mdc-icon-size: 20px;
margin-left: auto;
flex-shrink: 0;
color: var(--secondary-text-color);
transition: transform 0.24s ease;
}
.hero-entry-expandable.expanded .hero-chevron {
transform: rotate(180deg);
}
.hero-detail {
display: grid;
grid-template-rows: 0fr;
transition:
grid-template-rows 0.24s ease,
margin-top 0.24s ease;
}
.hero-detail-inner {
overflow: hidden;
min-height: 0;
}
.hero-detail.expanded {
grid-template-rows: 1fr;
margin-top: var(--linz-hero-row-gap);
}
.hero-hint {
flex-basis: 100%;
min-width: 0;
font-size: 0.75rem;
line-height: 1.3;
color: var(--linz-late);
overflow-wrap: anywhere;
}
.hero-direction {
font-weight: 500;
color: var(--primary-text-color);
overflow-wrap: anywhere;
flex: 1 1 auto;
min-width: 0;
}
.hero-platform {
font-size: 0.75rem;
font-weight: 500;
color: var(--primary-text-color);
font-variant-numeric: tabular-nums;
padding: 2px 8px;
border-radius: 999px;
background: color-mix(
in srgb,
var(--primary-text-color) 10%,
transparent
);
}
.hero-cancelled {
--hero-color: var(--linz-late);
--hero-text: var(--linz-late);
background: color-mix(in srgb, var(--linz-late) 12%, transparent);
}
.hero-cancelled .hero-min {
font-size: 1.25rem;
font-weight: var(--ha-font-weight-bold, 700);
text-transform: uppercase;
letter-spacing: 0.04em;
}
.hero-cancelled .line-badge,
.hero-cancelled .hero-direction {
text-decoration: line-through;
opacity: 0.7;
}
.rt-pill {
font-size: 0.6875rem;
font-weight: 600;
color: white;
background: var(--linz-rt);
padding: 2px 8px;
border-radius: 999px;
letter-spacing: 0.04em;
flex-shrink: 0;
}
.departures {
list-style: none;
margin: var(--ha-space-2, 8px) 0 0;
padding: 0 var(--linz-pad-x);
display: flex;
flex-direction: column;
}
.row {
display: grid;
grid-template-columns: max-content 1fr auto;
align-items: center;
gap: 8px;
padding: 6px 2px;
border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
border-radius: 6px;
}
.row-wrap {
list-style: none;
}
.row.row-expandable {
cursor: pointer;
user-select: none;
border-bottom: none;
}
.row.row-expandable:hover {
background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
}
.row.row-expandable:focus-visible {
outline: 2px solid var(--primary-color, #03a9f4);
outline-offset: -2px;
}
.row-tail {
display: inline-flex;
align-items: center;
gap: 8px;
min-width: 3.6em;
justify-content: flex-end;
}
.row-tail:has(.row-clock) {
min-width: 7.4em;
}
.row-tail:has(.row-clock) .row-time,
.row-tail:has(.row-clock) .row-clock {
align-self: baseline;
}
.row-wrap:not(:has(~ .row-wrap)) > .row {
border-bottom: none;
}
.row-main {
display: flex;
flex-direction: column;
justify-content: center;
min-width: 0;
gap: 1px;
}
.row-direction {
min-width: 0;
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;
color: var(--primary-text-color);
}
.row-hint {
min-width: 0;
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;
font-size: 0.68rem;
line-height: 1.25;
color: var(--linz-late);
}
.row-time {
font-variant-numeric: tabular-nums;
font-weight: 600;
color: var(--secondary-text-color);
white-space: nowrap;
}
.row-clock {
font-variant-numeric: tabular-nums;
font-size: 0.8rem;
color: var(--secondary-text-color);
white-space: nowrap;
}
.row-tail:has(.row-clock) .row-time {
min-width: 4.5em;
text-align: right;
}
.visually-hidden {
position: absolute;
width: 1px;
height: 1px;
margin: -1px;
padding: 0;
overflow: hidden;
clip-path: inset(50%);
white-space: nowrap;
border: 0;
}
.row-platform {
font-size: 0.7rem;
color: var(--secondary-text-color);
font-variant-numeric: tabular-nums;
white-space: nowrap;
padding: 1px 6px;
border-radius: 4px;
background: color-mix(
in srgb,
var(--secondary-text-color) 12%,
transparent
);
}
.row-chevron {
--mdc-icon-size: 20px;
flex-shrink: 0;
color: var(--secondary-text-color);
transition: transform 0.24s ease;
}
.row.row-expandable[aria-expanded="true"] .row-chevron {
transform: rotate(180deg);
}
.row-detail {
display: grid;
grid-template-rows: 0fr;
transition: grid-template-rows 0.24s ease;
list-style: none;
border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
}
.row-detail:last-child {
border-bottom: none;
}
.row-detail-inner {
overflow: hidden;
min-height: 0;
}
.row-detail.expanded {
grid-template-rows: 1fr;
}
.stops-ahead {
--stops-ahead-line: var(--linz-accent);
--stops-ahead-dot-size: 9px;
--stops-ahead-line-width: 2px;
--stops-ahead-indent: calc(3.06rem - 10px);
position: relative;
list-style: none;
margin: 2px 0 6px 0;
padding: 6px 0 6px var(--stops-ahead-indent);
display: flex;
flex-direction: column;
gap: 7px;
font-size: 0.78rem;
line-height: 1.3;
}
.stops-ahead::before {
content: "";
position: absolute;
left: calc(
var(--stops-ahead-indent) + var(--stops-ahead-dot-size) / 2 -
var(--stops-ahead-line-width) / 2
);
top: calc(6px + var(--stops-ahead-dot-size) / 2);
bottom: calc(6px + var(--stops-ahead-dot-size) / 2);
width: var(--stops-ahead-line-width);
background: var(--stops-ahead-line);
border-radius: 2px;
}
.stops-ahead-stop {
position: relative;
display: flex;
align-items: center;
gap: 8px;
padding-left: calc(var(--stops-ahead-dot-size) + 12px);
min-height: var(--stops-ahead-dot-size);
}
.stops-ahead-dot {
position: absolute;
left: 0;
top: 50%;
transform: translateY(-50%);
width: var(--stops-ahead-dot-size);
height: var(--stops-ahead-dot-size);
border-radius: 50%;
background: var(--stops-ahead-line);
z-index: 1;
forced-color-adjust: none;
}
.stops-ahead-name {
flex: 1 1 auto;
min-width: 0;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
color: var(--secondary-text-color);
}
.stops-ahead-time {
font-variant-numeric: tabular-nums;
white-space: nowrap;
color: var(--secondary-text-color);
}
.stops-ahead-time.late {
color: var(--linz-late);
}
.stops-ahead-time.early {
color: var(--linz-early);
}
.stops-ahead-stop.terminus .stops-ahead-name {
font-weight: 600;
color: var(--primary-text-color);
}
.stops-ahead-stop.terminus .stops-ahead-dot {
background: var(--card-background-color, var(--ha-card-background, #fff));
box-shadow: inset 0 0 0 var(--stops-ahead-line-width)
var(--stops-ahead-line);
}
.row-time.now {
color: var(--linz-accent-text);
}
.row-time.late {
color: var(--linz-late);
}
.row-time.early {
color: var(--linz-early);
}
.row-rt .row-time::before {
content: "•";
color: var(--linz-rt);
margin-right: 4px;
font-size: 1.1em;
line-height: 1;
vertical-align: middle;
display: inline-block;
transform-origin: center;
animation: linzLivePulse 2s ease-in-out infinite;
}
@keyframes linzLivePulse {
0%, 100% {
opacity: 0.55;
transform: scale(1);
}
50% {
opacity: 1;
transform: scale(1.18);
}
}
ha-card.no-pulse .row-rt .row-time::before {
animation: none;
opacity: 1;
transform: none;
}
ha-card.with-animations {
animation: linzCardEnter 0.4s ease-out;
}
@keyframes linzCardEnter {
from {
opacity: 0;
transform: translateY(6px);
}
to {
opacity: 1;
transform: translateY(0);
}
}
ha-card.with-animations .icon-tile,
ha-card.with-animations .hero,
ha-card.with-animations .hero-min,
ha-card.with-animations .hero-unit,
ha-card.with-animations .line-badge,
ha-card.with-animations .line-icon,
ha-card.with-animations .row-time {
transition: background-color var(--ha-animation-duration-fast, 150ms) ease, color var(--ha-animation-duration-fast, 150ms) ease,
box-shadow var(--ha-animation-duration-fast, 150ms) ease;
}
ha-card.with-animations .hero {
transition: background-color var(--ha-animation-duration-fast, 150ms) ease;
}
ha-card.with-animations .row {
transition: background-color var(--ha-animation-duration-fast, 150ms) ease;
}
ha-card.with-animations .row:hover {
background: color-mix(
in srgb,
var(--primary-text-color) 4%,
transparent
);
}
ha-card.with-animations .alerts {
animation: linzAlertsFadeIn 0.5s ease-out;
}
@keyframes linzAlertsFadeIn {
from {
opacity: 0;
transform: translateY(-4px);
}
to {
opacity: 1;
transform: translateY(0);
}
}
ha-card.with-animations .row {
animation: linzRowEnter 0.32s ease-out backwards;
}
@keyframes linzRowEnter {
from {
opacity: 0;
transform: translateX(-6px);
}
to {
opacity: 1;
transform: translateX(0);
}
}
ha-card.with-animations .hero-entry {
animation: linzHeroEntryEnter 0.42s ease-out backwards;
}
@keyframes linzHeroEntryEnter {
from {
opacity: 0;
transform: translateY(8px) scale(0.96);
}
to {
opacity: 1;
transform: translateY(0) scale(1);
}
}
.row-cancelled .line-badge,
.row-cancelled .row-direction {
text-decoration: line-through;
opacity: 0.7;
}
.row-cancelled .row-time {
color: var(--linz-late);
font-weight: var(--ha-font-weight-bold, 700);
text-transform: uppercase;
font-size: 0.75rem;
letter-spacing: 0.04em;
}
.row-cancelled .row-time::before {
content: none;
}
.alerts {
margin: 8px var(--linz-pad-x) 0;
background: color-mix(
in srgb,
var(--warning-color, #ff9800) 14%,
transparent
);
border-radius: var(--linz-radius-md);
forced-color-adjust: none;
}
.alerts details {
padding: 8px 12px;
}
.alerts-summary {
display: flex;
align-items: center;
gap: 8px;
cursor: pointer;
font-size: 0.85rem;
font-weight: 600;
color: var(--primary-text-color);
list-style: none;
min-height: 32px;
}
.alerts-summary::-webkit-details-marker {
display: none;
}
.alerts-summary::marker {
content: "";
}
.alerts-summary > span {
flex: 1;
min-width: 0;
}
.alerts-icon {
--mdc-icon-size: 18px;
color: var(--warning-color, #ff9800);
flex-shrink: 0;
}
.alerts-chevron {
margin-left: auto;
--mdc-icon-size: 20px;
color: var(--secondary-text-color);
transition: transform var(--ha-animation-duration-fast, 150ms) ease;
flex-shrink: 0;
}
.alerts details[open] .alerts-chevron,
details[open] > .alerts-summary .alerts-chevron {
transform: rotate(180deg);
}
.alerts-list {
list-style: none;
margin: 8px 0 0;
padding: 0;
display: flex;
flex-direction: column;
gap: 8px;
}
.alert {
background: var(--card-background-color, #fff);
border-radius: 8px;
padding: 8px 10px;
font-size: 0.8rem;
color: var(--primary-text-color);
}
.alert-high {
border-left: 3px solid var(--linz-late);
}
.alert-title {
font-weight: 600;
margin-bottom: 4px;
}
.alert-body {
color: var(--secondary-text-color);
white-space: pre-line;
overflow-wrap: anywhere;
margin-bottom: 4px;
}
.alert-lines {
color: var(--secondary-text-color);
font-size: 0.7rem;
}
.line-badge {
display: inline-flex;
align-items: center;
justify-content: center;
gap: 4px;
text-align: center;
font-weight: var(--ha-font-weight-bold, 700);
font-variant-numeric: tabular-nums;
color: #fff;
background: var(--linz-accent);
border-radius: 6px;
padding: 3px 6px;
box-sizing: border-box;
width: 3.6em;
font-size: 0.85rem;
box-shadow: inset 0 -2px 0 color-mix(in srgb, #000 18%, transparent);
forced-color-adjust: none;
flex-shrink: 0;
}
.line-icon {
--mdc-icon-size: 1rem;
color: inherit;
flex-shrink: 0;
}
.line-num {
font-size: 0.85rem;
}
.line-badge[data-mot="0"],
.line-badge[data-mot="1"] {
background: #455a64;
}
.line-badge[data-mot="2"] {
background: #1565c0;
}
.line-badge[data-mot="5"],
.line-badge[data-mot="6"],
.line-badge[data-mot="7"] {
background: #6a1b9a;
}
.alert-state {
padding: var(--ha-space-4, 16px);
}
.empty-state,
.empty {
padding: var(--ha-space-5, 20px) var(--ha-space-4, 16px);
text-align: center;
color: var(--secondary-text-color);
font-style: italic;
}
.empty-title {
color: var(--primary-text-color);
font-style: normal;
font-weight: 500;
}
.empty-detail {
margin-block-start: var(--ha-space-1, 4px);
font-size: 0.875em;
}
.foot {
display: flex;
align-items: center;
gap: 10px;
margin: 0 var(--linz-pad-x);
padding: 8px 0;
border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
font-size: 0.7rem;
color: var(--secondary-text-color);
}
.timestamp {
margin-left: auto;
overflow-wrap: anywhere;
}
@container linzcard (inline-size < 360px) {
.hero {
--linz-metric-size: 2.25rem;
grid-template-columns: auto 1fr;
padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
}
.row {
gap: 8px;
padding: 8px var(--ha-space-3, 12px);
}
.stops-ahead {
--stops-ahead-indent: 0px;
}
}
@media (prefers-reduced-motion: reduce) {
*,
*::before,
*::after {
animation-duration: 0.01ms !important;
animation-iteration-count: 1 !important;
transition-duration: 0.01ms !important;
scroll-behavior: auto !important;
}
}`,co=c`:host {
display: block;
}
.editor {
padding: var(--ha-space-4, 16px);
display: flex;
flex-direction: column;
gap: var(--ha-space-3, 12px);
}
.editor-section {
background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
border-radius: var(--ha-border-radius-lg, 12px);
padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px);
display: flex;
flex-direction: column;
gap: var(--ha-space-2, 8px);
}
.section-header {
font-size: var(--ha-font-size-xs, 10px);
font-weight: 600;
letter-spacing: 0.6px;
text-transform: uppercase;
color: var(--secondary-text-color);
}
.editor-hint {
font-size: 0.75rem;
color: var(--secondary-text-color);
line-height: 1.4;
}
.line-chip-grid {
display: flex;
flex-wrap: wrap;
gap: 6px;
}
.line-chip {
--chip-color: var(--linz-accent, #f08000);
display: inline-flex;
align-items: center;
gap: 4px;
padding: 4px 10px;
height: 28px;
border-radius: 999px;
border: 1.5px solid var(--chip-color);
background: transparent;
color: var(--primary-text-color);
font-weight: 600;
font-variant-numeric: tabular-nums;
font-size: 0.85rem;
cursor: pointer;
transition: background-color var(--ha-animation-duration-fast, 150ms) ease, color var(--ha-animation-duration-fast, 150ms) ease;
forced-color-adjust: none;
}
.line-chip ha-icon {
--mdc-icon-size: 16px;
color: var(--chip-color);
flex-shrink: 0;
transition: color var(--ha-animation-duration-fast, 150ms) ease;
}
.line-chip:hover {
background: color-mix(in srgb, var(--chip-color) 16%, transparent);
}
.line-chip.is-selected {
background: var(--chip-color);
color: #fff;
border-color: var(--chip-color);
}
.line-chip.is-selected ha-icon {
color: #fff;
}
.line-chip:focus-visible {
outline: 2px solid var(--primary-color);
outline-offset: 2px;
}
.line-chip-add {
display: flex;
gap: 6px;
}
.line-chip-input {
flex: 1;
box-sizing: border-box;
padding: 6px 10px;
border: 1px solid var(--divider-color);
border-radius: 6px;
background: var(--card-background-color, transparent);
color: var(--primary-text-color);
font-size: 0.85rem;
}
.line-chip-input:focus {
outline: 2px solid var(--primary-color);
outline-offset: 1px;
border-color: transparent;
}
.per-line-list {
display: flex;
flex-direction: column;
gap: 6px;
}
.per-line-row {
display: grid;
grid-template-columns: 3.6em auto auto 1fr 24px;
align-items: center;
gap: 10px;
min-height: 36px;
}
.per-line-badge {
display: inline-flex;
align-items: center;
justify-content: center;
background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
border-radius: 6px;
padding: 3px 8px;
font-weight: var(--ha-font-weight-bold, 700);
font-variant-numeric: tabular-nums;
color: var(--primary-text-color);
font-size: 0.85rem;
}
.per-line-walk-group {
display: inline-flex;
align-items: stretch;
border: 1px solid var(--divider-color);
border-radius: 4px;
overflow: hidden;
background: var(--card-background-color, transparent);
height: 28px;
}
.per-line-walk {
width: 3.5em;
box-sizing: border-box;
padding: 0 4px 0 8px;
border: none;
background: transparent;
color: var(--primary-text-color);
font-size: 0.85rem;
font-variant-numeric: tabular-nums;
text-align: right;
appearance: textfield;
-moz-appearance: textfield;
}
.per-line-walk::-webkit-outer-spin-button,
.per-line-walk::-webkit-inner-spin-button {
appearance: none;
margin: 0;
}
.per-line-walk:focus {
outline: none;
}
.per-line-walk-group:focus-within {
outline: 2px solid var(--primary-color);
outline-offset: 1px;
}
.per-line-walk-unit {
display: inline-flex;
align-items: center;
padding: 0 8px;
font-size: 0.7rem;
color: var(--secondary-text-color);
background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
border-left: 1px solid var(--divider-color);
}
.per-line-dirs {
display: inline-flex;
align-items: stretch;
height: 28px;
border: 1px solid var(--divider-color);
border-radius: 4px;
overflow: hidden;
background: var(--card-background-color, transparent);
}
.per-line-dir {
display: inline-flex;
align-items: center;
justify-content: center;
min-width: 26px;
padding: 0 6px;
border: 0;
border-left: 1px solid var(--divider-color);
background: transparent;
color: var(--secondary-text-color);
font: inherit;
font-size: 0.78rem;
font-weight: var(--ha-font-weight-bold, 700);
cursor: pointer;
transition:
background-color var(--ha-animation-duration-fast, 150ms) ease,
color var(--ha-animation-duration-fast, 150ms) ease;
}
.per-line-dir:first-child {
border-left: 0;
}
.per-line-dir ha-icon {
--mdc-icon-size: 16px;
}
.per-line-dir:hover {
background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
color: var(--primary-text-color);
}
.per-line-dir.is-active {
background: var(--primary-color);
color: var(--text-primary-color, #fff);
}
.per-line-dir:disabled {
cursor: not-allowed;
opacity: 0.38;
}
.per-line-dir:disabled:not(.is-active):hover {
background: transparent;
color: var(--secondary-text-color);
}
.per-line-dir:focus-visible {
outline: 2px solid var(--primary-color);
outline-offset: -2px;
}
.per-line-color-chip {
--swatch-color: var(--linz-accent, #f08000);
position: relative;
display: inline-flex;
height: 28px;
border-radius: 6px;
background: var(--swatch-color);
box-shadow: inset 0 0 0 1px
color-mix(in srgb, var(--primary-text-color) 24%, transparent);
cursor: pointer;
transition: transform var(--ha-animation-duration-fast, 150ms) ease;
box-sizing: border-box;
}
.per-line-color-chip:hover {
filter: brightness(1.06);
box-shadow: inset 0 0 0 1px
color-mix(in srgb, var(--primary-text-color) 45%, transparent);
}
.per-line-color-chip:active {
transform: translateY(1px);
}
.per-line-color-chip:focus-within {
outline: 2px solid var(--primary-color);
outline-offset: 2px;
}
.per-line-color-input {
position: absolute;
inset: 0;
width: 100%;
height: 100%;
opacity: 0;
border: 0;
padding: 0;
margin: 0;
cursor: pointer;
overflow: hidden;
}
.per-line-clear {
width: 24px;
height: 24px;
background: transparent;
border: none;
cursor: pointer;
color: var(--secondary-text-color);
font-size: 1.1rem;
line-height: 1;
padding: 0;
border-radius: 50%;
display: inline-flex;
align-items: center;
justify-content: center;
transition: background-color var(--ha-animation-duration-fast, 150ms) ease, color var(--ha-animation-duration-fast, 150ms) ease;
}
.per-line-clear.is-hidden {
visibility: hidden;
pointer-events: none;
}
.per-line-clear:hover {
color: var(--linz-late, #c62828);
background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
}
.per-line-clear:focus-visible {
outline: 2px solid var(--primary-color);
outline-offset: 2px;
}`,lo={hide_header:!1,show_hero:!0,show_platform:!1,show_absolute_time:!1,show_delay_colors:!0,show_alerts:!0,pulse_live:!1,enable_animations:!1},uo=e=>e==null||e===``;function es(e){let t={};for(let[n,r]of Object.entries(e))uo(r)||(t[n]=r);for(let[e,n]of Object.entries(lo))e in t||(t[e]=n);return t}function ts(e){let t=lo,n={};for(let[r,i]of Object.entries(e))uo(i)||r in t&&t[r]===i||(n[r]=i);let{type:r,...i}=n;return{type:r,...i}}var ns=`1.4.1`,rs=`rz-version-banner-r3`,is={en:{update:(e,t)=>`${e} ${t} is installed. Reload the page to finish the update.`,reload:`Reload`,reloading:`Reloading…`,stuck:`The old card is still in the cache. Clear the site data for Home Assistant in your browser, or reset the frontend cache in the app settings.`,hide:`Hide`},de:{update:(e,t)=>`${e} ${t} ist installiert. Lade die Seite neu, um das Update abzuschließen.`,reload:`Neu laden`,reloading:`Wird neu geladen…`,stuck:`Die alte Karte liegt noch im Cache. Lösche im Browser die Websitedaten für Home Assistant oder setze in den App-Einstellungen den Frontend-Cache zurück.`,hide:`Ausblenden`}},as=`M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z`,os=`M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z`,ss=/* @__PURE__ */ new Set,q=/* @__PURE__ */ new WeakMap,cs=/* @__PURE__ */ new WeakMap,ls=/* @__PURE__ */ new WeakMap,J=/* @__PURE__ */ new WeakMap,us=/* @__PURE__ */ new WeakSet,ds=/* @__PURE__ */ new Set,ec=/* @__PURE__ */ new Set,tc=/* @__PURE__ */ new Set,nc={},rc=`rz-version-banner:`,ic=5e3,ac=6e4,oc=13;function Y(e){for(let t of ss)t(e)}function sc(e,t){let n=e.get(t);return n||(n=/* @__PURE__ */ new Map,e.set(t,n)),n}async function cc(e,t,n){let r=e.callWS;if(typeof r!=`function`)return null;let i=t=>r.call(e,{type:t});try{let r=(await i(t))?.version;if(typeof r!=`string`||r===``)return null;let a=(n?e.config:await i(`get_config`))?.state;return typeof a==`string`&&a!==`RUNNING`?void 0:r}catch{}}function lc(e,t,n){let r=sc(cs,t),i=J.get(t)??0;if(r.get(n)===i||q.get(t)?.has(n))return;r.set(n,i);let a=ls.get(t)?.get(n)??0;cc(e,n,i===0&&a===0).then(e=>{(J.get(t)??0)===i&&(e===void 0?sc(ls,t).set(n,a+1):sc(q,t).set(n,e),e===void 0&&a<oc?setTimeout(()=>{r.get(n)===i&&(r.delete(n),Y({kind:`retry`,key:t,type:n}))},Math.min(ic*2**a,ac)):r.delete(n),Y({kind:`answer`,key:t,type:n}))})}function uc(e){if(us.has(e))return;us.add(e);let t=e.addEventListener;typeof t==`function`&&t.call(e,`ready`,()=>{J.set(e,(J.get(e)??0)+1),q.get(e)?.clear(),ls.get(e)?.clear(),Y({kind:`reconnect`,key:e})})}function dc(e,t){try{return window.sessionStorage.getItem(`${rc}${e}:${t}`)===`1`}catch{return!1}}function el(e,t){try{window.sessionStorage.setItem(`${rc}${e}:${t}`,`1`)}catch{}}function tl(e){try{let t=window.sessionStorage;for(let n=t.length-1;n>=0;--n){let r=t.key(n);r?.startsWith(rc)&&r.includes(`:${e}@`)&&t.removeItem(r)}}catch{}}async function nl(){let e=(async()=>{let e=globalThis.caches;if(!e)return;let t=await e.keys();await Promise.all(t.map(t=>e.delete(t)))})().catch(()=>void 0);await Promise.race([e,new Promise(e=>setTimeout(e,2e3))]),window.location.reload()}function rl(e,t){return e.localeCompare(t,`en`,{numeric:!0})>0}function il(e){return(e?.locale?.language??e?.language??``).toLowerCase().startsWith(`de`)?`de`:`en`}var al=class extends F{static{this.properties={domain:{attribute:!1},version:{attribute:!1},name:{attribute:!1},_answer:{state:!0},_busy:{state:!0},_lang:{state:!0}}}constructor(){super(),this._type=``,this._stage=null,this._id=``,this._speaks=``,this._onSignal=e=>{e.kind===`hide`?e.type===this._type&&this.requestUpdate():e.key===this._key&&(e.kind===`reconnect`?this._hass&&lc(this._hass,e.key,this._type):e.type===this._type&&(e.kind===`retry`?this._hass&&lc(this._hass,e.key,this._type):this._answer=q.get(e.key)?.get(e.type)??null))},this._onReload=()=>{!this._busy&&this._id&&(this._busy=!0,ec.add(this._id),el(`reload`,this._id),nl())},this._onHide=()=>{this._id&&(tc.add(this._id),el(`hide`,this._id),Y({kind:`hide`,type:this._type}))},this.domain=``,this.version=``,this.name=``,this._answer=null,this._busy=!1,this._lang=`en`}get hass(){return this._hass}set hass(e){this._hass=e;let t=il(e);t!==this._lang&&(this._lang=t),this._sync()}connectedCallback(){super.connectedCallback(),ss.add(this._onSignal),this._sync()}disconnectedCallback(){super.disconnectedCallback(),ss.delete(this._onSignal),this._key=void 0}_sync(){let e=this._hass;if(!e||!this.domain||!this.isConnected)return;let t=e.connection,n=typeof t==`object`&&t?t:nc,r=`${this.domain}/card_version`;if(n===this._key&&r===this._type)return;this._key=n,this._type=r,uc(n);let i=q.get(n)?.get(r);i===void 0?lc(e,n,r):this._answer=i}willUpdate(e){e.has(`domain`)&&this._sync();let t=this._answer;e.has(`_answer`)&&t===this.version&&tl(this._type),this._stage=this._computeStage(),this._id=this._stage&&t?`${this._type}@${t}`:``;let n=`${this._id}:${this._stage??``}`;this._id&&this._speaks!==n&&!ds.has(n)&&(ds.add(n),this._speaks=n),this.hidden=this._stage===null}_computeStage(){let e=this._answer;if(!e||!this._type||!rl(e,this.version))return null;let t=`${this._type}@${e}`;return tc.has(t)||dc(`hide`,t)?null:!ec.has(t)&&dc(`reload`,t)?`stuck`:`update`}render(){let e=this._answer;if(!this._stage||!e)return k;let t=is[this._lang],n=this._stage===`stuck`,r=t.reload;n?r=t.hide:this._busy&&(r=t.reloading);let i=this._speaks===`${this._id}:${this._stage}`?`alert`:k;return D`<div class=${n?`banner stuck`:`banner`} lang=${this._lang}>
      <div class="body">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d=${n?os:as}></path>
        </svg>
        <p class="message" role=${i}>${n?t.stuck:t.update(this.name,e)}</p>
      </div>
      <button
        class="action"
        type="button"
        aria-disabled=${this._busy?`true`:k}
        @click=${n?this._onHide:this._onReload}
      >${r}</button>
    </div>`}static{this.styles=c`:host {
display: block;
container: rz-version-banner / inline-size;
}
:host([hidden]) {
display: none;
}
.banner {
--rz-vb-tint: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
--rz-vb-mark: color-mix(
in srgb,
var(--warning-color, #ffa600) 50%,
var(--primary-text-color, #212121)
);
display: grid;
grid-template-columns: var(--rz-vb-columns, minmax(0, 1fr) auto);
align-items: center;
gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
margin: var(--rz-vb-margin, var(--ha-space-2, 8px));
padding: var(--rz-vb-padding, var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-3, 12px));
border: 1px solid transparent;
border-radius: max(4px, calc(var(--ha-card-border-radius, 12px) - var(--ha-space-2, 8px)));
background-color: var(--card-background-color, #fff);
background-image: linear-gradient(var(--rz-vb-tint), var(--rz-vb-tint));
color: var(--primary-text-color, #212121);
font-size: var(--ha-font-size-m, 14px);
line-height: 1.43;
}
.body {
display: flex;
align-items: flex-start;
gap: var(--ha-space-3, 12px);
min-inline-size: 0;
}
.icon {
flex: none;
inline-size: 24px;
block-size: 24px;
margin-block: -2px;
display: var(--rz-vb-icon, block);
color: var(--rz-vb-mark);
fill: currentColor;
}
.message {
margin: 0;
min-inline-size: 0;
overflow-wrap: break-word;
hyphens: var(--rz-vb-hyphens, manual);
text-wrap: pretty;
}
.action {
justify-self: var(--rz-vb-action-align, end);
min-block-size: 40px;
margin-inline-start: var(--rz-vb-action-indent, 0);
padding: var(--rz-vb-action-padding, 0 var(--ha-space-4, 16px));
border: 1px solid currentColor;
border-radius: var(--ha-border-radius-pill, 9999px);
background: transparent;
color: inherit;
font: inherit;
font-weight: var(--ha-font-weight-medium, 500);
white-space: var(--rz-vb-action-wrap, nowrap);
cursor: pointer;
-webkit-tap-highlight-color: transparent;
}
.action:hover {
background: color-mix(in srgb, currentColor 8%, transparent);
}
.action:active {
background: color-mix(in srgb, currentColor 16%, transparent);
}
.action[aria-disabled="true"] {
cursor: progress;
}
.action:focus-visible {
outline: 2px solid currentColor;
outline-offset: 2px;
}
@container rz-version-banner (inline-size < 400px) {
.stuck {
--rz-vb-columns: minmax(0, 1fr);
--rz-vb-action-align: start;
--rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
}
}
@container rz-version-banner (inline-size < 340px) {
.banner {
--rz-vb-columns: minmax(0, 1fr);
--rz-vb-action-align: start;
--rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
}
}
@container rz-version-banner (inline-size < 180px) {
.banner {
--rz-vb-margin: var(--ha-space-1, 4px);
--rz-vb-padding: var(--ha-space-2, 8px);
--rz-vb-icon: none;
--rz-vb-hyphens: auto;
--rz-vb-action-align: stretch;
--rz-vb-action-indent: 0px;
--rz-vb-action-padding: 0 var(--ha-space-2, 8px);
--rz-vb-action-wrap: normal;
}
}
@media (forced-colors: active) {
.icon {
color: CanvasText;
}
}`}};customElements.get(rs)||customElements.define(rs,al);function ol(e,t){return t.preview||!e?k:D`<rz-version-banner-r3
    .hass=${e}
    .domain=${t.domain}
    .version=${t.version}
    .name=${t.name}
  ></rz-version-banner-r3>`}function X(e,t,n){e.dispatchEvent(new CustomEvent(t,{detail:n,bubbles:!0,composed:!0}))}function Z(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var Q=class extends F{constructor(...e){super(...e),this._config={type:`linz-linien-austria-card`},this._computeLabel=e=>{let t=`ui.panel.lovelace.editor.card.generic.${e.name}`,n=this.hass?.localize?.(t);if(n)return n;let r=`editor.${e.name}`,i=V(r,{hassLanguage:this.hass?.language});return i===r?e.name:i},this._computeHelper=e=>{let t=`editor.${e.name}_helper`,n=V(t,{hassLanguage:this.hass?.language});return n===t?void 0:n},this._onFormChanged=e=>{let t=ts(e.detail.value);this._config=t,X(this,`config-changed`,{config:t})},this._onWalkTimeChange=(e,t)=>{let n=t.target.value.trim();if(n===``){this._patchRecord(`walk_times`,e,void 0);return}let r=Number(n);!Number.isFinite(r)||r<=0?this._patchRecord(`walk_times`,e,void 0):this._patchRecord(`walk_times`,e,Math.round(r))},this._onLineColorChange=(e,t)=>{let n=t.target;this._patchRecord(`line_colors`,e,n.value)},this._onLineColorClear=e=>{this._patchRecord(`line_colors`,e,void 0)}}setConfig(e){this._config={...e}}_t(e,t){return V(e,{hassLanguage:this.hass?.language},t)}_allKnownLines(){let e=/* @__PURE__ */ new Set,t=this._config.entity;if(t&&this.hass){let n=this.hass.states[t],r=n?.attributes?.lines_at_stop;if(Array.isArray(r))for(let t of r)typeof t==`string`&&t&&e.add(t);let i=n?.attributes?.departures;if(Array.isArray(i))for(let t of i)t.line&&e.add(t.line)}for(let t of this._config.lines??[])t&&e.add(t);return this._sortLines(Array.from(e))}_availableLines(){let e=(this._config.lines??[]).map(e=>e.trim()).filter(Boolean);return e.length>0?this._sortLines(e):this._allKnownLines()}_lineDestinations(){let e=/* @__PURE__ */ new Map,t=this._config.entity,n=t?this.hass?.states[t]?.attributes:void 0,r=n?.line_destinations;if(r&&typeof r==`object`&&!Array.isArray(r)){for(let[t,n]of Object.entries(r)){if(!n||typeof n!=`object`)continue;let r={};typeof n.H==`string`&&(r.H=n.H.trim()),typeof n.R==`string`&&(r.R=n.R.trim()),e.set(t,r)}return{destinations:e,fromRoster:!0}}let i=n?.departures;if(Array.isArray(i))for(let t of i){let n=t.dir_code;if(n!==`H`&&n!==`R`)continue;let r=(t.direction??``).trim();if(!r||!t.line)continue;let i=e.get(t.line)??{};i[n]===void 0&&(i[n]=r,e.set(t.line,i))}return{destinations:e,fromRoster:!1}}_onLineDirectionChange(e,t){let n={...this._config.line_directions};t===null?delete n[e]:n[e]=t;let r={...this._config};Object.keys(n).length>0?r.line_directions=n:delete r.line_directions,this._config=r,X(this,`config-changed`,{config:r})}_sortLines(e){let t=Array.from(new Set(e));return t.sort((e,t)=>{let n=parseInt(e,10),r=parseInt(t,10);return!Number.isNaN(n)&&!Number.isNaN(r)&&n!==r?n-r:e.localeCompare(t,void 0,{numeric:!0})}),t}_motForLine(e){let t=this._config.entity;if(!t||!this.hass)return;let n=this.hass.states[t]?.attributes?.departures;if(Array.isArray(n)){for(let t of n)if(t.line===e&&typeof t.mot==`number`)return t.mot}}_defaultColorForLine(e){return U(this._motForLine(e))}_iconForLine(e){return oa(this._motForLine(e))}_toggleLine(e){let t=new Set(this._config.lines??[]);t.has(e)?t.delete(e):t.add(e);let n={...this._config};t.size===0?delete n.lines:n.lines=this._sortLines(Array.from(t)),this._config=n,X(this,`config-changed`,{config:n})}_onCustomLineSubmit(e){let t=e.value.trim();if(!t)return;let n=new Set(this._config.lines??[]);n.add(t);let r={...this._config,lines:this._sortLines(Array.from(n))};e.value=``,this._config=r,X(this,`config-changed`,{config:r})}_renderLinesFilter(){let e=this._allKnownLines(),t=new Set(this._config.lines??[]);return D`
      <div class="editor-section">
        <div class="section-header">${this._t(`editor.lines`)}</div>
        <div class="editor-hint">${this._t(`editor.lines_helper`)}</div>
        ${e.length===0?D`<div class="editor-hint">
              ${this._t(`editor.per_line_no_data`)}
            </div>`:D`<div class="line-chip-grid">
              ${e.map(e=>{let n=this._defaultColorForLine(e),r=this._iconForLine(e),i=t.has(e);return D`
                  <button
                    type="button"
                    class=${`line-chip${i?` is-selected`:``}`}
                    style=${`--chip-color: ${n};`}
                    aria-pressed=${i?`true`:`false`}
                    aria-label="${this._t(`editor.lines`)}: ${e}"
                    @click=${()=>this._toggleLine(e)}
                  >
                    <ha-icon icon=${r} aria-hidden="true"></ha-icon>
                    <span>${e}</span>
                  </button>
                `})}
            </div>`}
        <div class="line-chip-add">
          <input
            class="line-chip-input"
            type="text"
            inputmode="text"
            placeholder=${this._t(`editor.lines_custom_placeholder`)}
            aria-label=${this._t(`editor.lines_custom_placeholder`)}
            @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),this._onCustomLineSubmit(e.currentTarget))}}
          />
        </div>
      </div>
    `}_schema(){return[{name:`entity`,required:!0,selector:{entity:{filter:{domain:`sensor`,integration:`linz_linien_austria`}}}},{name:`name`,selector:{text:{}}},{name:`hide_header`,selector:{boolean:{}}},{name:`show_hero`,selector:{boolean:{}}},{name:`show_platform`,selector:{boolean:{}}},{name:`show_absolute_time`,selector:{boolean:{}}},{name:`show_delay_colors`,selector:{boolean:{}}},{name:`show_alerts`,selector:{boolean:{}}},{name:`pulse_live`,selector:{boolean:{}}},{name:`enable_animations`,selector:{boolean:{}}},{name:`max_departures`,selector:{number:{min:0,max:30,step:1,mode:`box`}}}]}_patchRecord(e,t,n){let r={...this._config[e]};n==null||n===``?delete r[t]:r[t]=n;let i={...this._config};Object.keys(r).length===0?delete i[e]:i[e]=r,this._config=i,X(this,`config-changed`,{config:i})}_renderPerLineSection(){let e=this._availableLines();if(e.length===0)return D`<div class="editor-hint">
        ${this._t(`editor.per_line_no_data`)}
      </div>`;let t=this._config.walk_times??{},n=this._config.line_colors??{},r=this._config.line_directions??{},{destinations:i,fromRoster:a}=this._lineDestinations();return D`
      <div class="editor-section">
        <div class="section-header">${this._t(`editor.section_per_line`)}</div>
        <div class="editor-hint">${this._t(`editor.per_line_hint`)}</div>
        <div class="per-line-list">
          ${e.map(e=>{let o=t[e],s=n[e]??``,c=this._defaultColorForLine(e),l=s||c,u=r[e],d=i.get(e),f=e=>!a||d===void 0||e in d,p=f(`H`)&&f(`R`),m=(t,n)=>{let r=(u??null)===t,i,a;if(t===null){let e=this._t(`editor.direction_both`),t=d?.H||d?.R;i=p?d?.H&&d?.R?`${e}: ${d.H} ↔ ${d.R}`:e:t?this._t(`editor.direction_only_to`,{destination:t}):this._t(`editor.direction_one_way`),a=!p&&r}else{let e=this._t(t===`H`?`editor.direction_h`:`editor.direction_r`),n=d?.[t];i=f(t)?n?`${e} → ${n}`:e:this._t(`editor.direction_not_served`,{direction:e}),a=!f(t)&&!r}return D`<button
                type="button"
                class=${`per-line-dir${r?` is-active`:``}`}
                aria-pressed=${r}
                ?disabled=${a}
                title=${i}
                aria-label="${i} — ${this._t(`editor.line`)} ${e}"
                @click=${()=>this._onLineDirectionChange(e,t)}
              >
                ${n}
              </button>`};return D`
              <div class="per-line-row">
                <span class="per-line-badge">${e}</span>
                <label class="per-line-walk-group">
                  <input
                    class="per-line-walk"
                    type="number"
                    min="0"
                    max="60"
                    step="1"
                    inputmode="numeric"
                    .value=${o===void 0?``:String(o)}
                    placeholder=${this._t(`editor.walk_time_placeholder`)}
                    aria-label="${this._t(`editor.walk_time`)}: ${e}"
                    @change=${t=>this._onWalkTimeChange(e,t)}
                  />
                  <span class="per-line-walk-unit">
                    ${this._t(`editor.minutes_short`)}
                  </span>
                </label>
                <div
                  class="per-line-dirs"
                  role="group"
                  aria-label="${this._t(`editor.direction`)}: ${e}"
                >
                  ${m(`H`,`H`)}${m(`R`,`R`)}${m(null,D`<ha-icon
                      icon="mdi:arrow-left-right"
                      aria-hidden="true"
                    ></ha-icon>`)}
                </div>
                <label
                  class="per-line-color-chip"
                  style=${`--swatch-color: ${l};`}
                  title="${this._t(`editor.line_color`)}: ${e}"
                >
                  <input
                    class="per-line-color-input"
                    type="color"
                    .value=${l}
                    aria-label="${this._t(`editor.line_color`)}: ${e}"
                    title="${this._t(`editor.line_color`)}: ${e}"
                    @input=${t=>this._onLineColorChange(e,t)}
                    @change=${t=>this._onLineColorChange(e,t)}
                  />
                </label>
                <button
                  class=${`per-line-clear${s?``:` is-hidden`}`}
                  type="button"
                  title=${this._t(`editor.line_color_clear`)}
                  aria-label="${this._t(`editor.line_color_clear`)}: ${e}"
                  ?disabled=${!s}
                  @click=${()=>this._onLineColorClear(e)}
                >
                  ×
                </button>
              </div>
            `})}
        </div>
      </div>
    `}render(){let e=this._config.entity,t=typeof e==`string`&&e.length>0&&!this.hass?.states?.[e];return D`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${es(this._config)}
          .schema=${this._schema()}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._onFormChanged}
        ></ha-form>
        ${t?D`<ha-alert alert-type="warning">
              ${this._t(`editor.entity_missing`,{entity:e})}
            </ha-alert>`:k}
        ${this._renderLinesFilter()}
        ${this._renderPerLineSection()}
      </div>
    `}static{this.styles=co}};Z([I({attribute:!1})],Q.prototype,`hass`,void 0),Z([L()],Q.prototype,`_config`,void 0),Q=Z([cn(`linz-linien-austria-card-editor`)],Q),window.customCards=window.customCards||[],window.customCards.push({type:`linz-linien-austria-card`,name:`Linz Linien Austria`,description:`Live LINZ AG LINIEN departure monitor.`,preview:!0,documentationURL:`https://github.com/rolandzeiner/linz-linien-austria`,getEntitySuggestion:(e,t)=>!t.startsWith(`sensor.`)||e?.entities?.[t]?.platform!==`linz_linien_austria`?null:{config:{type:`custom:linz-linien-austria-card`,entity:t}}});var $=class extends F{constructor(...e){super(...e),this.preview=!1,this._expandedStops=/* @__PURE__ */ new Set}static getConfigElement(){return document.createElement(`linz-linien-austria-card-editor`)}static getStubConfig(e,t=[]){if(!e)return{};let n=t=>e.states[t]?.attributes.departures,r=Object.keys(e.states).filter(t=>t.startsWith(`sensor.`)&&typeof e.states[t]?.attributes.stop_id==`string`&&Array.isArray(n(t))),i=r.filter(e=>t.includes(e)),a=i.length>0?i:r,o=a.find(e=>n(e).length>0)??a[0];return o?{entity:o}:{}}setConfig(e){if(!e||typeof e!=`object`)throw Error(`Invalid configuration / Ungültige Konfiguration`);this.config=es(e)}_t(e,t){return V(e,{configLanguage:this.config?.language,hassLanguage:this.hass?.language},t)}shouldUpdate(e){if(!this.config)return!1;if(e.has(`config`)||e.has(`layout`)||e.has(`preview`))return!0;let t=e.get(`hass`);return!t||t.language!==this.hass.language?!0:this.config.entity?t.states[this.config.entity]!==this.hass.states[this.config.entity]:!1}getCardSize(){let e=this.config.entity?this.hass?.states[this.config.entity]:void 0,{filtered:t}=io(e?.attributes.departures??[],this.config),n=this.config.show_hero?this._computeHeroGroup(t).length:0,r=typeof this.config.max_departures==`number`?Math.max(0,this.config.max_departures):1/0,i=Math.max(1,Math.min(r,t.length-n)),a=this.config.show_alerts&&ao(e?.attributes.alerts??[],t).length>0,o=30+(this.config.hide_header?0:52)+(a?56:0)+(n>0?66:0)+(r===0?0:8+43*i);return Math.ceil(o/50)}getGridOptions(){return{columns:12,rows:`auto`,min_columns:6,min_rows:5}}get _fixedHeight(){return this.layout===`grid`&&typeof(this.config.grid_options?.rows??this.getGridOptions().rows)==`number`}_versionBanner(){return ol(this.hass,{domain:`linz_linien_austria`,version:ns,name:`Linz Linien Austria`,preview:this.preview})}render(){if(!this.hass)return D`<ha-card><div class="card-content">…</div></ha-card>`;if(!this.config.entity)return D`<ha-card>
        ${this._versionBanner()}
        <div class="card-content empty-state" role="status">
          ${this._t(`common.no_entity_picked`)}
        </div>
      </ha-card>`;let e=this.hass.states[this.config.entity];if(!e)return D`<ha-card>
        ${this._versionBanner()}
        <div class="card-content alert-state">
          <ha-alert alert-type="warning">
            ${this._t(`common.entity_unavailable`,{entity:this.config.entity})}
          </ha-alert>
        </div>
      </ha-card>`;let t=this.config.name||e.attributes.stop_name||e.attributes.friendly_name||``,n=e.attributes.departures??[],{filtered:r,anyFilterActive:i}=io(n,this.config),a=typeof this.config.max_departures==`number`?Math.max(0,this.config.max_departures):1/0,o=this._computeHeroGroup(r),s=this.config.show_hero?new Set(o):/* @__PURE__ */ new Set,c=r.filter(e=>!s.has(e)),l=a===0?[]:c.slice(0,a),u=ao(e.attributes.alerts??[],r),d=!!this.config.pulse_live,f=!!this.config.enable_animations;return D`
      <ha-card
        class=${R({"no-pulse":!d,"with-animations":f,"fixed-height":this._fixedHeight})}
      >
        ${this._versionBanner()}
        ${this.config.hide_header?k:this._renderHeader(t,oo(e.attributes.latitude,e.attributes.longitude,e.attributes.stop_name||t),o[0])}
        ${this.config.show_alerts&&u.length>0?this._renderAlerts(u):k}
        ${this.config.show_hero&&o.length>0?this._renderHero(o):k}
        ${e.state===`unavailable`?D`<div class="empty" role="status" aria-live="polite">
              <div class="empty-title">${this._t(`card.unreachable`)}</div>
              <div class="empty-detail">${this._t(`card.unreachable_detail`)}</div>
            </div>`:a===0||l.length===0&&s.size>0?k:this._renderList(l,this._emptyKey(e.state,e.attributes.stop_id,i&&n.length>0))}
        <div class="foot">
          <span class="timestamp">${this._t(`card.attribution`)}</span>
        </div>
      </ha-card>
    `}_renderHeader(e,t,n){let r=this._t(`card.open_in_maps`),i=oa(n?.mot),a=this._userLineColor(n?.line)??H(n?.mot),o=this._accentText(this._userLineColor(n?.line)??U(n?.mot)),s=(a?`--header-color: ${a};`:``)+(o?`--header-text: ${o};`:``),c=n?.direction||``,l=this.config.show_platform?this._platformText(n):``,u=c?D`<span lang="de">${c}</span>${l?` · ${this._platformLabel(n,!0)} ${l}`:``}`:l?`${this._platformLabel(n,!0)} ${l}`:``;return D`<header class="head" style=${s}>
              <span class="icon-tile" aria-hidden="true">
                <ha-icon icon=${i}></ha-icon>
              </span>
              <div class="title-block">
                <h3 class="title" lang=${this.config.name?k:`de`}>${e}</h3>
                ${u?D`<p class="subtitle">${u}</p>`:k}
              </div>
              ${t?D`<div class="head-actions">
                    <a
                      class="icon-action"
                      href=${t}
                      target="_blank"
                      rel="noopener noreferrer"
                      title=${r}
                      aria-label="${r}: ${e}"
                      @click=${e=>e.stopPropagation()}
                    >
                      <ha-icon
                        icon="mdi:map-marker"
                        aria-hidden="true"
                      ></ha-icon>
                    </a>
                  </div>`:k}
            </header>`}_emptyKey(e,t,n){return e===`unknown`&&t==null?`card.loading`:n?`card.no_matches_for_filter`:`card.no_departures`}_renderList(e,t){return D`<ul class="departures" role="list">
                ${e.length===0?D`<li class="empty">
                      ${this._t(t)}
                    </li>`:ur(e,e=>this._depKey(e),e=>this._renderRow(e))}
              </ul>`}_isHighPriority(e){return typeof e==`string`&&/high/i.test(e)}_renderAlerts(e){let t=[...e];t.sort((e,t)=>+!this._isHighPriority(e.priority)-!this._isHighPriority(t.priority));let n=this._t(`card.alerts_summary`,{count:t.length});return D`
      <section class="alerts" role="region" aria-label=${n}>
        <details>
          <summary class="alerts-summary">
            <ha-icon
              class="alerts-icon"
              icon="mdi:alert-outline"
              aria-hidden="true"
            ></ha-icon>
            <span>${n}</span>
            <ha-icon
              class="alerts-chevron"
              icon="mdi:chevron-down"
              aria-hidden="true"
            ></ha-icon>
          </summary>
          <ul class="alerts-list" role="list">
            ${t.map(e=>D`
                <li
                  class=${R({alert:!0,"alert-high":this._isHighPriority(e.priority)})}
                >
                  <div class="alert-title" lang="de">${e.title}</div>
                  ${e.description?D`<div class="alert-body" lang="de">${e.description}</div>`:k}
                  ${e.affected_lines.length?D`<div class="alert-lines">
                        ${this._t(`card.affected_lines`)}:
                        ${e.affected_lines.join(`, `)}
                      </div>`:k}
                </li>
              `)}
          </ul>
        </details>
      </section>
    `}_computeHeroGroup(e){if(e.length===0)return[];let t=e.filter(e=>!e.is_cancelled);if(t.length===0){let t=e[0];return t?[t]:[]}let n=1/0;for(let e of t){let t=K(e)??1/0;t<n&&(n=t)}if(!Number.isFinite(n)){let e=t[0];return e?[e]:[]}return n<=0?t.filter(e=>(K(e)??1/0)<=0):t.filter(e=>(K(e)??1/0)===n)}_renderHero(e){let t=e[0],n=K(t),r=t.is_cancelled?this._t(`card.cancelled`):n===null?`—`:n<=0?this._t(`card.now`):`${n}`,i=e=>this.config.show_absolute_time&&!e.is_cancelled?this._clockTimeFor(e):null,a=e.map(e=>{let t=`${e.mot_name?`${e.mot_name} `:``}${e.line} ${e.direction}`,n=i(e);return n?`${t} ${this._t(`card.at_time`,{time:n})}`:t}),o=t.is_cancelled?this._t(`card.cancelled`):n===null?this._t(`card.unknown`):n<=0?this._t(`card.now`):`${n} ${this._t(`card.minutes`)}`,s=` ${this._t(`card.and_separator`)} `,c=`${this._t(`card.next_departure_label`)}: ${a.join(s)}, ${o}${t.is_realtime&&!t.is_cancelled?`, ${this._t(`card.realtime`)}`:``}`,l=t.is_cancelled?null:this._userLineColor(t.line)??H(t.mot),u=t.is_cancelled?null:this._accentText(this._userLineColor(t.line)??U(t.mot)),d=(l?`--hero-color: ${l};`:``)+(u?`--hero-text: ${u};`:``);return D`
      <section
        class=${R({hero:!0,"hero-cancelled":!!t.is_cancelled,"hero-multi":e.length>1})}
        aria-label=${c}
        style=${d}
      >
        <div class="hero-time">
          <span class="hero-min" aria-live="polite">${r}</span>
          ${!t.is_cancelled&&n!==null&&n>0?D`<span class="hero-unit"
                >${this._t(`card.minutes_short`)}</span
              >`:k}
        </div>
        ${e.map(e=>D`${this._renderHeroEntry(e,i(e))}${this._renderHeroStops(e)}`)}
      </section>
    `}_renderHeroEntry(e,t=null){let n=this.config.show_platform?this._platformText(e):``,r=e.is_cancelled?``:(e.delay_hint??``).trim(),i=(e.is_cancelled?[]:e.stops_ahead??[]).length>0,a=this._depKey(e),o=this._expandedStops.has(a),s=`hero-stops-${this._slugify(a)}`,c=`${e.mot_name?`${e.mot_name} `:``}${e.line} ${e.direction}`,l=i?`${c}. ${this._t(o?`card.hide_stops`:`card.show_stops`,{line:e.line,direction:e.direction})}`:c;return D`
      <div
        class=${R({"hero-entry":!0,"hero-entry-expandable":i,expanded:o})}
        role=${i?`button`:k}
        tabindex=${i?`0`:k}
        aria-expanded=${i?o?`true`:`false`:k}
        aria-controls=${i?s:k}
        aria-label=${i?l:k}
        @click=${()=>i&&this._toggleStops(a)}
        @keydown=${e=>this._onExpanderKeydown(e,i,()=>this._toggleStops(a))}
      >
        ${this._renderLineBadge(e)}
        ${t?D`<span class="hero-dest-group">
              <span class="hero-direction" lang="de">${e.direction||``}</span>
              <span class="hero-clock" aria-hidden="true">${t}</span>
            </span>`:D`<span class="hero-direction" lang="de">${e.direction||``}</span>`}
        ${!e.is_cancelled&&n?D`<span class="hero-platform"
              >${this._platformLabel(e,!0)} ${n}</span
            >`:k}
        ${e.is_realtime&&!e.is_cancelled?D`<span class="rt-pill" title=${this._t(`card.realtime`)}>
              ${this._t(`card.realtime`)}
            </span>`:k}
        ${i?D`<ha-icon
              class="hero-chevron"
              icon="mdi:chevron-down"
              aria-hidden="true"
            ></ha-icon>`:k}
        ${r?D`<span class="hero-hint">${r}</span>`:k}
      </div>
    `}_renderHeroStops(e){let t=e.is_cancelled?[]:e.stops_ahead??[];if(t.length===0)return k;let n=this._depKey(e),r=this._expandedStops.has(n),i=`hero-stops-${this._slugify(n)}`,a=`${e.mot_name?`${e.mot_name} `:``}${e.line} ${e.direction}`;return D`
      <div class=${R({"hero-detail":!0,expanded:r})}>
        <div
          class="hero-detail-inner"
          id=${i}
          role="region"
          aria-label=${a}
          aria-hidden=${r?`false`:`true`}
        >
          ${this._renderStopsAheadTrail(t,e)}
        </div>
      </div>
    `}_renderRow(e){let t=K(e),n=!!this.config.show_delay_colors,r=n&&typeof e.delay_minutes==`number`&&e.delay_minutes>0,i=n&&typeof e.delay_minutes==`number`&&e.delay_minutes<0,a=t===null?`—`:t<=0?this._t(`card.now`):`${t} ${this._t(`card.minutes_short`)}`,o=this.config.show_absolute_time&&!e.is_cancelled?this._clockTimeFor(e):null,s=e.is_cancelled?``:(e.delay_hint??``).trim(),c=e.is_cancelled?[]:e.stops_ahead??[],l=this._depKey(e),u=this._expandedStops.has(l),d=`stops-${this._slugify(l)}`,f=c.length>0,p=t!==null&&t<=0&&!e.is_cancelled,m=p?this._accentText(this._userLineColor(e.line)??U(e.mot)):null,ee=`${e.mot_name?`${e.mot_name} `:``}${e.line} ${e.direction} ${e.is_cancelled?this._t(`card.cancelled`):a}${o?`, ${this._t(`card.at_time`,{time:o})}`:``}${e.is_realtime?` ${this._t(`card.realtime`)}`:``}${s?`. ${s}`:``}`,te=f?`${ee}. ${this._t(u?`card.hide_stops`:`card.show_stops`,{line:e.line,direction:e.direction})}`:ee,h=D`
      <li class="row-wrap">
      <div
        class=${R({row:!0,"row-rt":!!e.is_realtime,"row-cancelled":!!e.is_cancelled,"row-expandable":f})}
        role=${f?`button`:k}
        tabindex=${f?`0`:k}
        aria-expanded=${f?u?`true`:`false`:k}
        aria-controls=${f?d:k}
        aria-label=${te}
        style=${m?`--linz-accent-text: ${m};`:k}
        @click=${()=>f&&this._toggleStops(l)}
        @keydown=${e=>this._onExpanderKeydown(e,f,()=>this._toggleStops(l))}
      >
        ${this._renderLineBadge(e)}
        <span class="row-main">
          <span class="row-direction" lang="de">${e.direction||``}</span>
          ${s?D`<span class="row-hint" title=${s}>${s}</span>`:k}
        </span>
        <span class="row-tail">
          ${this.config.show_platform&&!e.is_cancelled&&this._platformText(e)?D`<span
                class="row-platform"
                aria-label="${this._platformLabel(e,!1)} ${this._platformText(e)}"
                title="${this._platformLabel(e,!1)} ${this._platformText(e)}"
                >${this._platformLabel(e,!0)}
                ${this._platformText(e)}</span
              >`:k}
          ${o?D`<span class="row-clock" aria-hidden="true"
                >${o}</span
              >`:k}
          <span
            class=${R({"row-time":!0,late:r&&!e.is_cancelled,early:i&&!e.is_cancelled,now:p})}
          >
            ${e.is_cancelled?this._t(`card.cancelled`):a}
          </span>
          ${o&&!f?D`<span class="visually-hidden"
                >${this._t(`card.at_time`,{time:o})}</span
              >`:k}
          ${f?D`<ha-icon
                class="row-chevron"
                icon="mdi:chevron-down"
                aria-hidden="true"
              ></ha-icon>`:k}
        </span>
      </div>
      </li>
    `;return c.length===0?h:[h,this._renderStopsAheadPanel(c,d,u,e)]}_onExpanderKeydown(e,t,n){t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n())}_toggleStops(e){let t=new Set(this._expandedStops);t.delete(e)||t.add(e),this._expandedStops=t}_slugify(e){return e.replace(/[^a-zA-Z0-9_-]+/g,`-`)}_renderStopsAheadPanel(e,t,n,r){let i=`${r.mot_name?`${r.mot_name} `:``}${r.line} ${r.direction}`;return D`
      <li class=${R({"row-detail":!0,expanded:n})}>
        <div
          class="row-detail-inner"
          id=${t}
          role="region"
          aria-label=${i}
          aria-hidden=${n?`false`:`true`}
        >
          ${this._renderStopsAheadTrail(e,r)}
        </div>
      </li>
    `}_renderStopsAheadTrail(e,t){return D`
      <ol
        class="stops-ahead"
        style=${ti({"--stops-ahead-line":this._userLineColor(t.line)??H(t.mot)??`var(--linz-accent)`})}
      >
        ${e.map((t,n)=>{let r=t.delay_minutes;return D`<li
            class=${R({"stops-ahead-stop":!0,terminus:n===e.length-1})}
          >
            <span class="stops-ahead-dot" aria-hidden="true"></span>
            <span class="stops-ahead-name" lang="de">${t.name}</span>
            <span
              class=${R({"stops-ahead-time":!0,late:!!this.config.show_delay_colors&&typeof r==`number`&&r>0,early:!!this.config.show_delay_colors&&typeof r==`number`&&r<0})}
              >${this._clockTime(t.arrival)}</span
            >
          </li>`})}
      </ol>
    `}_clockTime(e){return!e||e.length<16?``:e.slice(11,16)}_renderLineBadge(e){let t=oa(e.mot,`mdi:bus`),n=this._userLineColor(e.line),r=n?`background: ${n};`:``;return D`
      <span
        class="line-badge"
        data-mot=${e.mot??``}
        style=${r}
      >
        <ha-icon
          class="line-icon"
          icon=${t}
          aria-hidden="true"
        ></ha-icon>
        <span class="line-num">${e.line||`—`}</span>
      </span>
    `}_userLineColor(e){if(!e)return null;let t=this.config.line_colors??{};return t[e]??t[e.toUpperCase()]??null}_colorScheme(){if(this.hass?.themes?.darkMode===!0)return`dark`;if(this.hass?.themes?.darkMode===!1)return`light`}_accentText(e){let t=this._colorScheme();return t===void 0?null:no(e,t)??`var(--primary-text-color)`}_depKey(e){return[e.line??``,e.direction??``,e.platform??``,e.scheduled??``].join(`|`)}_platformText(e){if(!e)return``;let t=(e.platform??``).trim();return!t||t===`0`?``:t}_isRailMot(e){return e===0||e===1}_platformLabel(e,t){let n=this._isRailMot(e?.mot)?t?`card.platform_rail_short`:`card.platform_rail`:t?`card.platform_short`:`card.platform`;return this._t(n)}_clockTimeFor(e){let t=typeof e.countdown_rt==`number`&&e.realtime!==void 0;return this._clockTime(t?e.realtime:e.scheduled)||null}static{this.styles=so}};Z([I({attribute:!1})],$.prototype,`hass`,void 0),Z([I({reflect:!0})],$.prototype,`layout`,void 0),Z([I({type:Boolean})],$.prototype,`preview`,void 0),Z([L()],$.prototype,`config`,void 0),Z([L()],$.prototype,`_expandedStops`,void 0),$=Z([cn(`linz-linien-austria-card`)],$);export{$ as LinzLinienAustriaCard};