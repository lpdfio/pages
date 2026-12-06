"use strict";(()=>{var Oe=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var d=(s,e,t,r)=>{for(var i=r>1?void 0:r?De(e,t):e,o=s.length-1,n;o>=0;o--)(n=s[o])&&(i=(r?n(e,t,i):n(i))||i);return r&&i&&Oe(e,t,i),i};var I=globalThis,q=I.ShadowRoot&&(I.ShadyCSS===void 0||I.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pe=Symbol(),ce=new WeakMap,B=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==pe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(q&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=ce.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&ce.set(t,e))}return e}toString(){return this.cssText}},he=s=>new B(typeof s=="string"?s:s+"",void 0,pe);var de=(s,e)=>{if(q)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),i=I.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=t.cssText,s.appendChild(r)}},Z=q?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return he(t)})(s):s;var{is:je,defineProperty:Fe,getOwnPropertyDescriptor:Ie,getOwnPropertyNames:Be,getOwnPropertySymbols:qe,getPrototypeOf:ze}=Object,z=globalThis,ue=z.trustedTypes,We=ue?ue.emptyScript:"",Ve=z.reactiveElementPolyfillSupport,N=(s,e)=>s,R={toAttribute(s,e){switch(e){case Boolean:s=s?We:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},W=(s,e)=>!je(s,e),me={attribute:!0,type:String,converter:R,reflect:!1,useDefault:!1,hasChanged:W};Symbol.metadata??=Symbol("metadata"),z.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=me){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&Fe(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){let{get:i,set:o}=Ie(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let p=i?.call(this);o?.call(this,n),this.requestUpdate(e,p,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??me}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let e=ze(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let t=this.properties,r=[...Be(t),...qe(t)];for(let i of r)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let i of r)t.unshift(Z(i))}else e!==void 0&&t.push(Z(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return de(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:R).toAttribute(t,r.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:R;this._$Em=i;let p=n.fromAttribute(t,o.type);this[i]=p??this._$Ej?.get(i)??p,this._$Em=null}}requestUpdate(e,t,r,i=!1,o){if(e!==void 0){let n=this.constructor;if(i===!1&&(o=this[e]),r??=n.getPropertyOptions(e),!((r.hasChanged??W)(o,t)||r.useDefault&&r.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:o},n){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),o!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:n}=o,p=this[i];n!==!0||this._$AL.has(i)||p===void 0||this.C(i,void 0,o,p)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[N("elementProperties")]=new Map,b[N("finalized")]=new Map,Ve?.({ReactiveElement:b}),(z.reactiveElementVersions??=[]).push("2.1.2");var se=globalThis,ge=s=>s,V=se.trustedTypes,fe=V?V.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ae="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,Ee="?"+A,Ke=`<${Ee}>`,x=document,H=()=>x.createComment(""),O=s=>s===null||typeof s!="object"&&typeof s!="function",ie=Array.isArray,Ge=s=>ie(s)||typeof s?.[Symbol.iterator]=="function",X=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ve=/-->/g,ye=/>/g,k=RegExp(`>|${X}(?:([^\\s"'>=/]+)(${X}*=${X}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$e=/'/g,be=/"/g,ke=/^(?:script|style|textarea|title)$/i,oe=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),l=oe(1),ft=oe(2),vt=oe(3),S=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),_e=new WeakMap,w=x.createTreeWalker(x,129);function we(s,e){if(!ie(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return fe!==void 0?fe.createHTML(e):e}var Je=(s,e)=>{let t=s.length-1,r=[],i,o=e===2?"<svg>":e===3?"<math>":"",n=U;for(let p=0;p<t;p++){let a=s[p],m,g,h=-1,$=0;for(;$<a.length&&(n.lastIndex=$,g=n.exec(a),g!==null);)$=n.lastIndex,n===U?g[1]==="!--"?n=ve:g[1]!==void 0?n=ye:g[2]!==void 0?(ke.test(g[2])&&(i=RegExp("</"+g[2],"g")),n=k):g[3]!==void 0&&(n=k):n===k?g[0]===">"?(n=i??U,h=-1):g[1]===void 0?h=-2:(h=n.lastIndex-g[2].length,m=g[1],n=g[3]===void 0?k:g[3]==='"'?be:$e):n===be||n===$e?n=k:n===ve||n===ye?n=U:(n=k,i=void 0);let _=n===k&&s[p+1].startsWith("/>")?" ":"";o+=n===U?a+Ke:h>=0?(r.push(m),a.slice(0,h)+Ae+a.slice(h)+A+_):a+A+(h===-2?p:_)}return[we(s,o+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},D=class s{constructor({strings:e,_$litType$:t},r){let i;this.parts=[];let o=0,n=0,p=e.length-1,a=this.parts,[m,g]=Je(e,t);if(this.el=s.createElement(m,r),w.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=w.nextNode())!==null&&a.length<p;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ae)){let $=g[n++],_=i.getAttribute(h).split(A),F=/([.?@])?(.*)/.exec($);a.push({type:1,index:o,name:F[2],strings:_,ctor:F[1]==="."?Y:F[1]==="?"?ee:F[1]==="@"?te:M}),i.removeAttribute(h)}else h.startsWith(A)&&(a.push({type:6,index:o}),i.removeAttribute(h));if(ke.test(i.tagName)){let h=i.textContent.split(A),$=h.length-1;if($>0){i.textContent=V?V.emptyScript:"";for(let _=0;_<$;_++)i.append(h[_],H()),w.nextNode(),a.push({type:2,index:++o});i.append(h[$],H())}}}else if(i.nodeType===8)if(i.data===Ee)a.push({type:2,index:o});else{let h=-1;for(;(h=i.data.indexOf(A,h+1))!==-1;)a.push({type:7,index:o}),h+=A.length-1}o++}}static createElement(e,t){let r=x.createElement("template");return r.innerHTML=e,r}};function L(s,e,t=s,r){if(e===S)return e;let i=r!==void 0?t._$Co?.[r]:t._$Cl,o=O(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(s),i._$AT(s,t,r)),r!==void 0?(t._$Co??=[])[r]=i:t._$Cl=i),i!==void 0&&(e=L(s,i._$AS(s,e.values),i,r)),e}var Q=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??x).importNode(t,!0);w.currentNode=i;let o=w.nextNode(),n=0,p=0,a=r[0];for(;a!==void 0;){if(n===a.index){let m;a.type===2?m=new j(o,o.nextSibling,this,e):a.type===1?m=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(m=new re(o,this,e)),this._$AV.push(m),a=r[++p]}n!==a?.index&&(o=w.nextNode(),n++)}return w.currentNode=x,i}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},j=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=L(this,e,t),O(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==S&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ge(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&O(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,i=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=D.createElement(we(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new Q(i,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=_e.get(e.strings);return t===void 0&&_e.set(e.strings,t=new D(e)),t}k(e){ie(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,i=0;for(let o of e)i===t.length?t.push(r=new s(this.O(H()),this.O(H()),this,this.options)):r=t[i],r._$AI(o),i++;i<t.length&&(this._$AR(r&&r._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=ge(e).nextSibling;ge(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},M=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,o){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=c}_$AI(e,t=this,r,i){let o=this.strings,n=!1;if(o===void 0)e=L(this,e,t,0),n=!O(e)||e!==this._$AH&&e!==S,n&&(this._$AH=e);else{let p=e,a,m;for(e=o[0],a=0;a<o.length-1;a++)m=L(this,p[r+a],t,a),m===S&&(m=this._$AH[a]),n||=!O(m)||m!==this._$AH[a],m===c?e=c:e!==c&&(e+=(m??"")+o[a+1]),this._$AH[a]=m}n&&!i&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Y=class extends M{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},ee=class extends M{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},te=class extends M{constructor(e,t,r,i,o){super(e,t,r,i,o),this.type=5}_$AI(e,t=this){if((e=L(this,e,t,0)??c)===S)return;let r=this._$AH,i=e===c&&r!==c||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==c&&(r===c||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},re=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){L(this,e)}};var Ze=se.litHtmlPolyfillSupport;Ze?.(D,j),(se.litHtmlVersions??=[]).push("3.3.2");var xe=(s,e,t)=>{let r=t?.renderBefore??e,i=r._$litPart$;if(i===void 0){let o=t?.renderBefore??null;r._$litPart$=i=new j(e.insertBefore(H(),o),o,void 0,t??{})}return i._$AI(s),i};var ne=globalThis,E=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=xe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};E._$litElement$=!0,E.finalized=!0,ne.litElementHydrateSupport?.({LitElement:E});var Xe=ne.litElementPolyfillSupport;Xe?.({LitElement:E});(ne.litElementVersions??=[]).push("4.2.2");var v=s=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(s,e)}):customElements.define(s,e)};var Qe={attribute:!0,type:String,converter:R,reflect:!1,hasChanged:W},Ye=(s=Qe,e,t)=>{let{kind:r,metadata:i}=t,o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),r==="setter"&&((s=Object.create(s)).wrapped=!0),o.set(t.name,s),r==="accessor"){let{name:n}=t;return{set(p){let a=e.get.call(this);e.set.call(this,p),this.requestUpdate(n,a,s,!0,p)},init(p){return p!==void 0&&this.C(n,void 0,s,p),p}}}if(r==="setter"){let{name:n}=t;return function(p){let a=this[n];e.call(this,p),this.requestUpdate(n,a,s,!0,p)}}throw Error("Unsupported decorator location: "+r)};function u(s){return(e,t)=>typeof t=="object"?Ye(s,e,t):((r,i,o)=>{let n=i.hasOwnProperty(o);return i.constructor.createProperty(o,r),n?Object.getOwnPropertyDescriptor(i,o):void 0})(s,e,t)}function Se(s){return u({...s,state:!0,attribute:!1})}var y=class extends E{createRenderRoot(){return this.hasAttribute("data-prerendered")&&(this.replaceChildren(),this.removeAttribute("data-prerendered")),this}};function Ce(){let s=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",s);try{localStorage.setItem("cs-theme",s);let e=/\.?codesense\.dev$/.test(window.location.hostname)?"; domain=.codesense.dev":"";document.cookie=`cs-theme=${s}; max-age=31536000; path=/${e}; SameSite=Lax`}catch{}}var et={lpdf:{slug:"lpdf",name:"Lpdf",mark:"/assets/images/lpdf-mark.svg",contactEmail:"license@lpdf.io",packages:{heading:"SDKs",rows:[{name:"JavaScript",href:"https://github.com/lpdfio/lpdf-js",registry:{label:"npm",url:"https://www.npmjs.com/package/@lpdfio/lpdf"}},{name:"Python",href:"https://github.com/lpdfio/lpdf-python",registry:{label:"PyPI",url:"https://pypi.org/project/lpdfio-lpdf/"}},{name:"Java",href:"https://github.com/lpdfio/lpdf-java",registry:{label:"Maven Central",url:"https://central.sonatype.com/artifact/io.lpdf/lpdf"}},{name:"C#",href:"https://github.com/lpdfio/lpdf-dotnet",registry:{label:"NuGet",url:"https://www.nuget.org/packages/Lpdfio.Lpdf"}},{name:"PHP",href:"https://github.com/lpdfio/lpdf-php",registry:{label:"Packagist",url:"https://packagist.org/packages/lpdfio/lpdf"}}]},tooling:{heading:"Tooling",links:[{label:"VS Code Marketplace",href:"https://marketplace.visualstudio.com/items?itemName=lpdfio.lpdf"},{label:"Open VSX",href:"https://open-vsx.org/extension/lpdfio/lpdf"}]},documentation:[{label:"Installation",href:"/docs/install/"},{label:"Layout model",href:"/docs/doc/layout/"},{label:"Layers",href:"/docs/doc/layer/"},{label:"Data binding",href:"/docs/data/binding/"},{label:"Markdown",href:"/docs/doc/markdown/"},{label:"PDF/A",href:"/docs/pdfa/"},{label:"PDF/UA",href:"/docs/pdfua/"},{label:"PDF/X",href:"/docs/pdfx/"},{label:"Factur-X / ZUGFeRD",href:"/docs/factur-x-zugferd/"},{label:"XML schema",href:"/docs/xml/schema/"},{label:"Releases",href:"https://github.com/lpdfio/lpdf/releases"}],licensing:[{label:"Pricing",href:"/pricing/"},{label:"License",href:"/license/"},{label:"Support",href:"/support/"}],legalLinks:[{label:"License",href:"/license/"},{label:"Support",href:"/support/"}]},authstack:{slug:"authstack",name:"AuthStack",mark:"/assets/images/authstack-mark.svg",contactEmail:"license@authstack.id",packages:{heading:"Packages",rows:[{name:"ASP.NET Core",href:"https://github.com/authstackid/authstack-dotnet"},{name:"Web components",href:"https://github.com/authstackid/authstack-ui"}]},documentation:[{label:"Quick start",href:"/docs/start/quick-start/"},{label:"Auth flow",href:"/docs/concepts/auth-flow/"},{label:"Backend setup",href:"/docs/backend/setup/"},{label:"Frontend setup",href:"/docs/frontend/setup/"},{label:"Web components",href:"/docs/frontend/components/"},{label:"Providers",href:"/docs/providers/"}],licensing:[{label:"Pricing",href:"/pricing"},{label:"License",href:"/license"}],legalLinks:[{label:"Pricing",href:"/pricing"},{label:"License",href:"/license"}]},conseal:{slug:"conseal",name:"Conseal",mark:"/assets/images/conseal-mark.svg",contactEmail:"license@conseal.dev",packages:{heading:"Packages",rows:[{name:"JavaScript",href:"https://github.com/consealdev/conseal-js",registry:{label:"npm",url:"https://www.npmjs.com/package/@consealdev/conseal"}},{name:"ASP.NET Core",href:"https://github.com/consealdev/conseal-dotnet",registry:{label:"NuGet",url:"https://www.nuget.org/packages/ConsealDev.Conseal"}}]},documentation:[{label:"Introduction",href:"/docs/start/introduction/"},{label:"Concepts",href:"/docs/concepts/keys/"},{label:"Threat model",href:"/docs/security/threat-model/"},{label:"API",href:"/docs/api/overview/"}],licensing:[{label:"License",href:"/license/"}],legalLinks:[]},relayout:{slug:"relayout",name:"Relayout",mark:"/assets/images/relayout-mark.svg",packages:{heading:"Package",rows:[{name:"Relayout",href:"https://github.com/relayoutui/relayout",registry:{label:"npm",url:"https://www.npmjs.com/package/@relayoutui/relayout"}}]},documentation:[{label:"Introduction",href:"/docs/introduction/"},{label:"Installation",href:"/docs/install/"},{label:"Layouts",href:"/docs/layouts/column/"},{label:"Utilities",href:"/docs/utilities/gap/"},{label:"Extras",href:"/docs/extras/border/"},{label:"Composition",href:"/docs/composition/"}],licensing:[{label:"MIT License",href:"https://github.com/relayoutui/relayout/blob/main/LICENSE"}],legalLinks:[]},paysignal:{slug:"paysignal",name:"PaySignal",home:"/pages/",mark:"/pages/assets/images/paysignal-mark.svg",packages:{heading:"Packages",rows:[{name:"ASP.NET Core",href:"https://github.com/paysignal/paysignal-dotnet"},{name:"Web components",href:"https://github.com/paysignal/paysignal-ui"}]},documentation:[{label:"Introduction",href:"/pages/docs/start/introduction/"},{label:"Signals",href:"/pages/docs/signals/overview/"},{label:"API",href:"/pages/docs/api/overview/"}],licensing:[{label:"MIT License",href:"https://github.com/paysignal/paysignal/blob/main/LICENSE"}],legalLinks:[]}};function G(s){return et[s]}function tt(s){let e=s.contactEmail?[{label:"Contact us",href:`mailto:${s.contactEmail}`}]:[];return[...s.licensing,...e]}function rt(s,e){return[{label:"Customer portal",href:s},{label:"Terms of Service",href:`${e}/terms/`},{label:"Privacy Policy",href:`${e}/privacy/`},{label:"Refund Policy",href:`${e}/refunds/`}]}function Pe(s,e,t){return[{heading:"Documentation",links:s.documentation},{heading:"Licensing",links:tt(s)},{heading:"Company",links:rt(e,t)}]}function ae(s){return!s.startsWith("/")}var st="cs-platform",it=[{id:"xml",label:"XML"},{id:"js",label:"JavaScript",github:"https://github.com/lpdfio/lpdf-js",registry:{label:"npm",url:"https://www.npmjs.com/package/@lpdfio/lpdf"}},{id:"python",label:"Python",github:"https://github.com/lpdfio/lpdf-python",registry:{label:"PyPI",url:"https://pypi.org/project/lpdfio-lpdf/"}},{id:"java",label:"Java",github:"https://github.com/lpdfio/lpdf-java",registry:{label:"Maven Central",url:"https://central.sonatype.com/artifact/io.lpdf/lpdf"}},{id:"dotnet",label:"C#",github:"https://github.com/lpdfio/lpdf-dotnet",registry:{label:"NuGet",url:"https://www.nuget.org/packages/Lpdfio.Lpdf"}},{id:"php",label:"PHP",github:"https://github.com/lpdfio/lpdf-php",registry:{label:"Packagist",url:"https://packagist.org/packages/lpdfio/lpdf"}}],ot=l`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,16.37a86.4,86.4,0,0,1,16,3V212.67a86.4,86.4,0,0,1-16,3Zm32,9.26a87.81,87.81,0,0,1,16,10.54V195.83a87.81,87.81,0,0,1-16,10.54ZM40,128a88.11,88.11,0,0,1,80-87.63V215.63A88.11,88.11,0,0,1,40,128Zm160,50.54V77.46a87.82,87.82,0,0,1,0,101.08Z"></path></svg>`,f=class extends y{constructor(){super(...arguments);this.variant="home";this.authenticated=!1;this.hasPage=!1;this.product="lpdf";this.platforms=it;this._platform=(()=>{try{return localStorage.getItem(st)??"js"}catch{return"js"}})();this._onPlatform=t=>{let r=t.detail;r!==this._platform&&(this._platform=r)}}firstUpdated(){if(this._markActiveLink(),this.variant==="docs"){let t=new URLSearchParams(window.location.search).get("sdk");t&&(this._platform=t)}}connectedCallback(){super.connectedCallback(),this.variant==="docs"&&window.addEventListener("cs-platform",this._onPlatform)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("cs-platform",this._onPlatform)}_markActiveLink(){let t=window.location.pathname.replace(/\/$/,"")||"/";this.querySelectorAll(".nav-links a").forEach(r=>{let i=(r.getAttribute("href")??"").replace(/\/$/,"")||"/";r.classList.toggle("active",i!==""&&i!=="/"&&t.startsWith(i))})}_handleThemeToggle(){Ce(),this.requestUpdate()}_setPlatform(t){this._platform=t,window.dispatchEvent(new CustomEvent("cs-platform",{detail:t}))}get _site(){return G(this.product)}_logo(t){return l`
            <a href="${t}" class="nav-logo">
                <img src="${this.logoMark??this._site?.mark??""}" alt="" class="nav-logo-mark" />
                <span class="nav-logo-word">${this.logoWord??this._site?.name??""}</span>
            </a>
        `}_themeBtn(){return l`
            <button class="theme-btn" @click=${this._handleThemeToggle} aria-label="Toggle theme">
                ${ot}
            </button>
        `}_sdkDropdown(){return l`
            <div class="nav-sdk-wrap">
                <select
                    class="nav-sdk-select"
                    .value=${this._platform}
                    @change=${t=>this._setPlatform(t.target.value)}>
                    ${this.platforms.map(t=>l`
                        <option value=${t.id} ?selected=${this._platform===t.id}>${t.label}</option>
                    `)}
                </select>
            </div>
        `}_renderDocsLinks(){if(!this.hasPage)return c;let t=this.platforms.find(r=>r.id===this._platform);return!t?.github||!t.registry?c:l`
            <a target="_blank" rel="noopener noreferrer" href=${t.registry.url} class="btn btn-secondary btn-sm">${t.registry.label}</a>
            <a target="_blank" rel="noopener noreferrer" href=${t.github} class="btn btn-secondary btn-sm">GitHub</a>
        `}render(){if(!this._site)return c;switch(this.variant){case"home":return this._renderHome();case"docs":return this._renderDocs();case"legal":return this._renderLegal();case"pricing":return this._renderPricing();case"checkout":return this._renderCheckout()}}_renderCheckout(){return l`
            <nav class="nav">
                <div class="nav-inner rl-row rl-justify-between rl-align-center">
                    <div class="rl-row rl-gap-2xl rl-align-center">
                        ${this._logo("/")}
                    </div>
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._themeBtn()}
                    </div>
                </div>
            </nav>
        `}_renderHome(){return l`
            <nav class="nav">
                <div class="nav-inner rl-row rl-justify-between rl-align-center">
                    <div class="rl-row rl-gap-2xl rl-align-center">
                        ${this._logo("/")}
                    </div>
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._themeBtn()}
                    </div>
                </div>
            </nav>
        `}_renderPricing(){return l`
            <nav class="nav">
                <div class="nav-inner rl-row rl-justify-between rl-align-center">
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._logo("/")}
                        <span class="nav-section-label">Pricing</span>
                    </div>
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._themeBtn()}
                    </div>
                </div>
            </nav>
        `}_renderDocs(){return l`
            <nav class="nav">
                <div class="nav-inner rl-row rl-justify-between rl-align-center">
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._logo("/")}
                        <div class="rl-row rl-gap-xl">
                            <span class="nav-section-label">Docs</span>
                            ${this.hasPage?this._sdkDropdown():c}
                        </div>
                    </div>
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._renderDocsLinks()}
                        ${this._themeBtn()}
                    </div>
                </div>
            </nav>
        `}_renderLegal(){return l`
            <nav class="nav">
                <div class="nav-inner rl-row rl-justify-between rl-align-center">
                    <div class="rl-row rl-gap-l rl-align-center">
                        ${this._logo("/")}
                        <span class="nav-section-label">Legal</span>
                    </div>
                    <div class="rl-row rl-gap-xl rl-align-center nav-links">
                        ${this._site?.legalLinks.map(t=>l`
                            <a href="${t.href}">${t.label}</a>
                        `)}
                        ${this._themeBtn()}
                    </div>
                </div>
            </nav>
        `}};d([u({reflect:!0})],f.prototype,"variant",2),d([u({type:Boolean,reflect:!0})],f.prototype,"authenticated",2),d([u({type:Boolean,attribute:"has-page",reflect:!0})],f.prototype,"hasPage",2),d([u()],f.prototype,"product",2),d([u({attribute:"logo-mark"})],f.prototype,"logoMark",2),d([u({attribute:"logo-word"})],f.prototype,"logoWord",2),d([u({type:Array})],f.prototype,"platforms",2),d([Se()],f.prototype,"_platform",2),f=d([v("site-nav")],f);var nt="__PORTAL_URL__",at="__CODESENSE_URL__",C=class extends y{constructor(){super(...arguments);this.product=""}render(){let t=G(this.product);return t?l`
            <footer>
                <!-- No .container: the columns run the full width inside the same gutter as the
                     header, so the footer's first column lines up under the header's logo. -->
                <div class="footer-columns">
                    <!-- fit-m, not fit-l: five tracks at the l minimum (200px) need 1096px, so the
                         last column wrapped below a 1160px viewport — on an iPad in landscape,
                         among others. The m minimum (150px) holds all five to about 910px, and
                         nothing in these columns is wider than that. "VS Code Marketplace", the
                         longest label, measures ~135px. -->
                    <div class="rl-grid rl-grid-fit-m rl-gap-xl">
                        ${this._brandColumn(t)}
                        <!-- Packages before Documentation: the quick start lives in that column, so it
                             is where a reader starts. Documentation is the reference you consult
                             once something already runs. -->
                        ${this._packageColumn(t)}
                        ${Pe(t,nt,at).map(r=>this._column(r.heading,r.links))}
                    </div>
                </div>
                <div class="footer-baseline">
                    <p class="footer-copy">© 2026 Codesense LLC</p>
                </div>
            </footer>
        `:c}_brandColumn(t){return l`
            <div class="rl-column">
                <a href="${t.home??"/"}" class="footer-logo">
                    <img src="${t.mark}" alt="" class="footer-logo-mark" />
                    <span class="footer-logo-word">${t.name}</span>
                </a>
            </div>
        `}_packageColumn(t){return l`
            <div class="rl-column rl-gap-xl">
                <div class="rl-column rl-gap-s">
                    <span class="footer-heading">${t.packages.heading}</span>
                    <div class="rl-column rl-gap-m">
                        ${t.packages.rows.map(r=>l`
                            <div class="rl-row rl-nowrap rl-gap-m rl-align-center">
                                ${ae(r.href)?l`<a href="${r.href}" class="footer-sdk" target="_blank" rel="noopener noreferrer">${r.name}</a>`:l`<a href="${r.href}" class="footer-sdk">${r.name}</a>`}
                                ${r.registry?l`
                                        <span class="footer-sdk-sep" aria-hidden="true">/</span>
                                        <span class="footer-links footer-sdk-links">
                                            <a href="${r.registry.url}" target="_blank" rel="noopener noreferrer">${r.registry.label}</a>
                                        </span>
                                    `:c}
                            </div>
                        `)}
                    </div>
                </div>
                ${t.tooling?this._column(t.tooling.heading,t.tooling.links):c}
            </div>
        `}_column(t,r){return l`
            <div class="rl-column rl-gap-s">
                <span class="footer-heading">${t}</span>
                <div class="rl-column rl-gap-m footer-links">
                    ${r.map(i=>ae(i.href)?l`<a href="${i.href}" target="_blank" rel="noopener noreferrer">${i.label}</a>`:l`<a href="${i.href}">${i.label}</a>`)}
                </div>
            </div>
        `}};d([u()],C.prototype,"product",2),C=d([v("product-footer")],C);var J=class extends C{constructor(){super(),this.product="lpdf"}};J=d([v("lpdf-footer")],J);function Le(){location.hash||(document.body.tabIndex=-1,document.body.focus({preventScroll:!0}))}function lt(s){let e=s.split(".")[0]??"";if(e==="pre"||e.endsWith("-pre"))return"pre";if(s.endsWith(".local")||e.endsWith("-local"))return"local"}function Me(){let s=lt(window.location.hostname);s&&(document.documentElement.dataset.stage=s)}try{let s=document.cookie.split("; ").find(r=>r.startsWith("cs-theme="))?.split("=")[1],e=localStorage.getItem("cs-theme"),t=s??e;if(t&&document.documentElement.setAttribute("data-theme",t),!s&&e){let r=/\.?codesense\.dev$/.test(window.location.hostname)?"; domain=.codesense.dev":"";document.cookie=`cs-theme=${e}; max-age=31536000; path=/${r}; SameSite=Lax`}}catch{}Me();Le();var T=class extends y{constructor(){super(...arguments);this.href="";this.label=""}render(){return l`
            <a href="${this.href}"
                class="tier-cta"
            >${this.label}</a>`}};d([u()],T.prototype,"href",2),d([u()],T.prototype,"label",2),T=d([v("checkout-link")],T);function Te(s,e,t){return s?e(s):t?.(s)}var Ne=[];var le={lpdf:{earlyAccess:!0,licenseCovers:"One license covers your whole organization: every product, server, environment, and developer.",tiers:{community:{id:"community",label:"Community",price:"Free",priceNote:"/ organization / year",topBadge:"No card needed",target:"For companies under $1M annual revenue, personal projects, and schools and non-profits under $10M. Commercial use included.",cta:"Start Free",ctaConfirm:"Get Free Community License",hasSystemName:!1,extras:["GitHub community support"]},professional:{id:"professional",label:"Professional",price:"$999",priceNote:"/ organization / year",target:"For companies with $1M\u2013$10M annual revenue. The same engine, SDKs and tooling, with the license production use needs at this size, and priority support.",cta:"Coming soon",ctaConfirm:"Checkout",ctaDisabled:!0,hasSystemName:!0,extras:["Priority email support","Annual license","Price locked while you renew"]},enterprise:{id:"enterprise",label:"Enterprise",price:"Quote",priceNote:"/ organization / year",target:"For companies above $10M annual revenue and government institutions, or anyone who prefers Enterprise terms. Dedicated support, with an SLA and contract terms set in a signed agreement.",cta:"Coming soon",ctaConfirm:"Checkout",ctaHref:"mailto:enterprise@lpdf.io?subject=Enterprise%20license",ctaDisabled:!0,hasSystemName:!0,extras:["Dedicated support & SLA","Custom invoicing & signed agreement","Group companies covered"]}}},authstack:{earlyAccess:!0,tiers:{community:{id:"community",label:"Community",price:"Free",priceNote:"/ production app / year",topBadge:"No card needed",target:"For individuals, open-source projects, non-profits, and companies under $1M annual revenue. Commercial use included.",cta:"Coming soon",ctaConfirm:"Get Free Community License",ctaDisabled:!0,hasSystemName:!1,extras:["The same library on every tier","Admin area included","Key renews free each year"]},professional:{id:"professional",label:"Professional",price:"$299",priceNote:"/ production app / year",target:"For companies with $1M\u2013$10M annual revenue. The same library as Community, adding a commercial license and email support.",cta:"Coming soon",ctaConfirm:"Checkout",ctaDisabled:!0,hasSystemName:!0,extras:["Email support, 3 business day target","Annual license, key valid one year"]},enterprise:{id:"enterprise",label:"Enterprise",price:"Quote",priceNote:"/ production app / year",target:"For companies above $10M annual revenue, or anyone who prefers Enterprise terms. Everything in Professional, plus contract and support terms for larger organizations.",cta:"Coming soon",ctaConfirm:"Checkout",ctaHref:"mailto:license@authstack.id?subject=Enterprise%20license",ctaDisabled:!0,hasSystemName:!0,extras:["Priority support","MSA and invoice billing on request","Subsidiary personnel covered","Keys locked to a major version, no expiry date"]}}}},Re=le.lpdf?.earlyAccess??!1;function Ue(s,e){return`/${e}/${s==="community"?"get":"buy"}/${s}`}var ct="__PORTAL_URL__",He=l`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0; margin-top:0.2em;"><polyline points="20 6 9 17 4 12"/></svg>`,P=class extends y{constructor(){super(...arguments);this.product="lpdf";this.tier="";this.showCta=!1}render(){let t=le[this.product]?.tiers[this.tier];return t?l`
            <div class="tier-card-wrap">
                ${t.topBadge?l`
                    <div class="tier-card__top-badge">
                        <span class="tier-top-pill tier-top-pill--${t.id}">${t.topBadge}</span>
                    </div>
                `:c}
                <div class="tier-card tier-card--${t.id}">
                    <span class="tier-label tier-label--${t.id}">${t.label}</span>

                    <div style="display:flex; flex-direction:column; gap:0.2rem;">
                        <span class="tier-price">${t.price.startsWith("$")?l`<span class="tier-currency">$</span>${t.price.slice(1)}`:t.price}</span>
                        <span style="font-size:0.8125rem; color:var(--text-muted);">${t.priceNote}</span>
                    </div>

                    <p style="margin:0; font-size:0.875rem; color:var(--text-muted); line-height:1.55;">${t.target}</p>

                    <hr style="border:none; border-top:1px solid var(--border); margin:0;">

                    <ul style="list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0.5rem; flex:1;">
                        ${Ne.map(r=>l`
                            <li style="display:flex; align-items:flex-start; gap:0.5rem; font-size:0.9rem; color:var(--text-muted);">
                                ${He}
                                <span>${r}</span>
                            </li>
                        `)}
                        ${t.extras.map(r=>l`
                            <li style="display:flex; align-items:flex-start; gap:0.5rem; font-size:0.9rem; color:var(--text-muted);">
                                ${He}
                                <span>${r}</span>
                            </li>
                        `)}
                    </ul>

                    ${Te(this.showCta,()=>t.ctaDisabled?l`<span class="tier-card__cta tier-card__cta--disabled">${t.cta}</span>`:l`<a href="${t.ctaHref??ct+Ue(t.id,this.product)}" class="tier-card__cta">${t.cta}</a>`)}
                </div>
            </div>
        `:c}};d([u()],P.prototype,"product",2),d([u()],P.prototype,"tier",2),d([u({type:Boolean,attribute:"show-cta"})],P.prototype,"showCta",2),P=d([v("tier-card")],P);Re||document.getElementById("early-access-note")?.remove();})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/when.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
