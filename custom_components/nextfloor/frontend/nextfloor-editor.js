/*! NextFloor, MIT licence. Includes three.js (MIT) and Lit (BSD-3-Clause); see LICENSE and THIRD_PARTY_NOTICES.md */
var M={ca:"a7d6c7709a8f",cs:"1160745001bf",da:"0885363eecd1",es:"87654f18164d",fi:"0444eb65994c",fr:"98918bd58b1b",hu:"257c8dc8bdd2",it:"08cb41281427",nb:"40ec3b090419",nl:"be5bad5f1651",pl:"4fee190c345b",pt:"6b0e0cd01ba9",ro:"8380d473d5d6",sk:"7b5560094dce",sl:"ac27b09825c2",sv:"863b232ae2e1",tr:"a51a5ef7e7c1","zh-tw":"db60f642f8ae",zh:"3aaaa9d0a813"};var ti=globalThis,ni=ti.ShadowRoot&&(ti.ShadyCSS===void 0||ti.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,sa=Symbol(),Su=new WeakMap,Pr=class{constructor(e,n,r){if(this._$cssResult$=!0,r!==sa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=n}get styleSheet(){let e=this.o,n=this.t;if(ni&&e===void 0){let r=n!==void 0&&n.length===1;r&&(e=Su.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Su.set(n,e))}return e}toString(){return this.cssText}},Mu=t=>new Pr(typeof t=="string"?t:t+"",void 0,sa),ce=(t,...e)=>{let n=t.length===1?t[0]:e.reduce((r,o,i)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[i+1],t[0]);return new Pr(n,t,sa)},Eu=(t,e)=>{if(ni)t.adoptedStyleSheets=e.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of e){let r=document.createElement("style"),o=ti.litNonce;o!==void 0&&r.setAttribute("nonce",o),r.textContent=n.cssText,t.appendChild(r)}},aa=ni?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let n="";for(let r of e.cssRules)n+=r.cssText;return Mu(n)})(t):t;var{is:Ay,defineProperty:Fy,getOwnPropertyDescriptor:zy,getOwnPropertyNames:Ty,getOwnPropertySymbols:Py,getPrototypeOf:Iy}=Object,ri=globalThis,Ru=ri.trustedTypes,Oy=Ru?Ru.emptyScript:"",Dy=ri.reactiveElementPolyfillSupport,Ir=(t,e)=>t,la={toAttribute(t,e){switch(e){case Boolean:t=t?Oy:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let n=t;switch(e){case Boolean:n=t!==null;break;case Number:n=t===null?null:Number(t);break;case Object:case Array:try{n=JSON.parse(t)}catch{n=null}}return n}},Fu=(t,e)=>!Ay(t,e),Au={attribute:!0,type:String,converter:la,reflect:!1,useDefault:!1,hasChanged:Fu};Symbol.metadata??=Symbol("metadata"),ri.litPropertyMetadata??=new WeakMap;var zt=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,n=Au){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(e,n),!n.noAccessor){let r=Symbol(),o=this.getPropertyDescriptor(e,r,n);o!==void 0&&Fy(this.prototype,e,o)}}static getPropertyDescriptor(e,n,r){let{get:o,set:i}=zy(this.prototype,e)??{get(){return this[n]},set(s){this[n]=s}};return{get:o,set(s){let a=o?.call(this);i?.call(this,s),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Au}static _$Ei(){if(this.hasOwnProperty(Ir("elementProperties")))return;let e=Iy(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ir("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ir("properties"))){let n=this.properties,r=[...Ty(n),...Py(n)];for(let o of r)this.createProperty(o,n[o])}let e=this[Symbol.metadata];if(e!==null){let n=litPropertyMetadata.get(e);if(n!==void 0)for(let[r,o]of n)this.elementProperties.set(r,o)}this._$Eh=new Map;for(let[n,r]of this.elementProperties){let o=this._$Eu(n,r);o!==void 0&&this._$Eh.set(o,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let n=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let o of r)n.unshift(aa(o))}else e!==void 0&&n.push(aa(e));return n}static _$Eu(e,n){let r=n.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,n=this.constructor.elementProperties;for(let r of n.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Eu(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,n,r){this._$AK(e,r)}_$ET(e,n){let r=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,r);if(o!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:la).toAttribute(n,r.type);this._$Em=e,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(e,n){let r=this.constructor,o=r._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let i=r.getPropertyOptions(o),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:la;this._$Em=o;let a=s.fromAttribute(n,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(e,n,r,o=!1,i){if(e!==void 0){let s=this.constructor;if(o===!1&&(i=this[e]),r??=s.getPropertyOptions(e),!((r.hasChanged??Fu)(i,n)||r.useDefault&&r.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,r))))return;this.C(e,n,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,n,{useDefault:r,reflect:o,wrapped:i},s){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??n??this[e]),i!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(n=void 0),this._$AL.set(e,n)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[o,i]of r){let{wrapped:s}=i,a=this[o];s!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let e=!1,n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(n)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(n)}willUpdate(e){}_$AE(e){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(e){}firstUpdated(e){}};zt.elementStyles=[],zt.shadowRootOptions={mode:"open"},zt[Ir("elementProperties")]=new Map,zt[Ir("finalized")]=new Map,Dy?.({ReactiveElement:zt}),(ri.reactiveElementVersions??=[]).push("2.1.2");var ua=globalThis,zu=t=>t,oi=ua.trustedTypes,Tu=oi?oi.createPolicy("lit-html",{createHTML:t=>t}):void 0,da="$lit$",Tt=`lit$${Math.random().toFixed(9).slice(2)}$`,ha="?"+Tt,Ly=`<${ha}>`,hn=document,Dr=()=>hn.createComment(""),Lr=t=>t===null||typeof t!="object"&&typeof t!="function",fa=Array.isArray,Hu=t=>fa(t)||typeof t?.[Symbol.iterator]=="function",ca=`[ 	
\f\r]`,Or=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pu=/-->/g,Iu=/>/g,un=RegExp(`>|${ca}(?:([^\\s"'>=/]+)(${ca}*=${ca}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ou=/'/g,Du=/"/g,Cu=/^(?:script|style|textarea|title)$/i,pa=t=>(e,...n)=>({_$litType$:t,strings:e,values:n}),g=pa(1),T=pa(2),tS=pa(3),Pt=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Lu=new WeakMap,dn=hn.createTreeWalker(hn,129);function Wu(t,e){if(!fa(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Tu!==void 0?Tu.createHTML(e):e}var Vu=(t,e)=>{let n=t.length-1,r=[],o,i=e===2?"<svg>":e===3?"<math>":"",s=Or;for(let a=0;a<n;a++){let c=t[a],l,u,d=-1,h=0;for(;h<c.length&&(s.lastIndex=h,u=s.exec(c),u!==null);)h=s.lastIndex,s===Or?u[1]==="!--"?s=Pu:u[1]!==void 0?s=Iu:u[2]!==void 0?(Cu.test(u[2])&&(o=RegExp("</"+u[2],"g")),s=un):u[3]!==void 0&&(s=un):s===un?u[0]===">"?(s=o??Or,d=-1):u[1]===void 0?d=-2:(d=s.lastIndex-u[2].length,l=u[1],s=u[3]===void 0?un:u[3]==='"'?Du:Ou):s===Du||s===Ou?s=un:s===Pu||s===Iu?s=Or:(s=un,o=void 0);let f=s===un&&t[a+1].startsWith("/>")?" ":"";i+=s===Or?c+Ly:d>=0?(r.push(l),c.slice(0,d)+da+c.slice(d)+Tt+f):c+Tt+(d===-2?a:f)}return[Wu(t,i+(t[n]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},Hr=class t{constructor({strings:e,_$litType$:n},r){let o;this.parts=[];let i=0,s=0,a=e.length-1,c=this.parts,[l,u]=Vu(e,n);if(this.el=t.createElement(l,r),dn.currentNode=this.el.content,n===2||n===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(o=dn.nextNode())!==null&&c.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let d of o.getAttributeNames())if(d.endsWith(da)){let h=u[s++],f=o.getAttribute(d).split(Tt),p=/([.?@])?(.*)/.exec(h);c.push({type:1,index:i,name:p[2],strings:f,ctor:p[1]==="."?si:p[1]==="?"?ai:p[1]==="@"?li:pn}),o.removeAttribute(d)}else d.startsWith(Tt)&&(c.push({type:6,index:i}),o.removeAttribute(d));if(Cu.test(o.tagName)){let d=o.textContent.split(Tt),h=d.length-1;if(h>0){o.textContent=oi?oi.emptyScript:"";for(let f=0;f<h;f++)o.append(d[f],Dr()),dn.nextNode(),c.push({type:2,index:++i});o.append(d[h],Dr())}}}else if(o.nodeType===8)if(o.data===ha)c.push({type:2,index:i});else{let d=-1;for(;(d=o.data.indexOf(Tt,d+1))!==-1;)c.push({type:7,index:i}),d+=Tt.length-1}i++}}static createElement(e,n){let r=hn.createElement("template");return r.innerHTML=e,r}};function fn(t,e,n=t,r){if(e===Pt)return e;let o=r!==void 0?n._$Co?.[r]:n._$Cl,i=Lr(e)?void 0:e._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(t),o._$AT(t,n,r)),r!==void 0?(n._$Co??=[])[r]=o:n._$Cl=o),o!==void 0&&(e=fn(t,o._$AS(t,e.values),o,r)),e}var ii=class{constructor(e,n){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:n},parts:r}=this._$AD,o=(e?.creationScope??hn).importNode(n,!0);dn.currentNode=o;let i=dn.nextNode(),s=0,a=0,c=r[0];for(;c!==void 0;){if(s===c.index){let l;c.type===2?l=new Nn(i,i.nextSibling,this,e):c.type===1?l=new c.ctor(i,c.name,c.strings,this,e):c.type===6&&(l=new ci(i,this,e)),this._$AV.push(l),c=r[++a]}s!==c?.index&&(i=dn.nextNode(),s++)}return dn.currentNode=hn,o}p(e){let n=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,n),n+=r.strings.length-2):r._$AI(e[n])),n++}},Nn=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,n,r,o){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=n,this._$AM=r,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,n=this._$AM;return n!==void 0&&e?.nodeType===11&&(e=n.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,n=this){e=fn(this,e,n),Lr(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==Pt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Hu(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&Lr(this._$AH)?this._$AA.nextSibling.data=e:this.T(hn.createTextNode(e)),this._$AH=e}$(e){let{values:n,_$litType$:r}=e,o=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=Hr.createElement(Wu(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===o)this._$AH.p(n);else{let i=new ii(o,this),s=i.u(this.options);i.p(n),this.T(s),this._$AH=i}}_$AC(e){let n=Lu.get(e.strings);return n===void 0&&Lu.set(e.strings,n=new Hr(e)),n}k(e){fa(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,o=0;for(let i of e)o===n.length?n.push(r=new t(this.O(Dr()),this.O(Dr()),this,this.options)):r=n[o],r._$AI(i),o++;o<n.length&&(this._$AR(r&&r._$AB.nextSibling,o),n.length=o)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let r=zu(e).nextSibling;zu(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},pn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,n,r,o,i){this.type=1,this._$AH=y,this._$AN=void 0,this.element=e,this.name=n,this._$AM=o,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=y}_$AI(e,n=this,r,o){let i=this.strings,s=!1;if(i===void 0)e=fn(this,e,n,0),s=!Lr(e)||e!==this._$AH&&e!==Pt,s&&(this._$AH=e);else{let a=e,c,l;for(e=i[0],c=0;c<i.length-1;c++)l=fn(this,a[r+c],n,c),l===Pt&&(l=this._$AH[c]),s||=!Lr(l)||l!==this._$AH[c],l===y?e=y:e!==y&&(e+=(l??"")+i[c+1]),this._$AH[c]=l}s&&!o&&this.j(e)}j(e){e===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},si=class extends pn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===y?void 0:e}},ai=class extends pn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==y)}},li=class extends pn{constructor(e,n,r,o,i){super(e,n,r,o,i),this.type=5}_$AI(e,n=this){if((e=fn(this,e,n,0)??y)===Pt)return;let r=this._$AH,o=e===y&&r!==y||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,i=e!==y&&(r===y||o);o&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ci=class{constructor(e,n,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=n,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){fn(this,e)}},Nu={M:da,P:Tt,A:ha,C:1,L:Vu,R:ii,D:Hu,V:fn,I:Nn,H:pn,N:ai,U:li,B:si,F:ci},Hy=ua.litHtmlPolyfillSupport;Hy?.(Hr,Nn),(ua.litHtmlVersions??=[]).push("3.3.3");var Bu=(t,e,n)=>{let r=n?.renderBefore??e,o=r._$litPart$;if(o===void 0){let i=n?.renderBefore??null;r._$litPart$=o=new Nn(e.insertBefore(Dr(),i),i,void 0,n??{})}return o._$AI(t),o};var ma=globalThis,oe=class extends zt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Bu(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Pt}};oe._$litElement$=!0,oe.finalized=!0,ma.litElementHydrateSupport?.({LitElement:oe});var Cy=ma.litElementPolyfillSupport;Cy?.({LitElement:oe});(ma.litElementVersions??=[]).push("4.2.2");var ht=(t,e,n={})=>t.callWS({type:`nextfloor/${e}`,...n});async function ui(t,e){return(await ht(t,"image/get",{image_id:e})).data}async function jt(t,e,n){await ht(t,"image/set",{image_id:e,data:n})}async function Ku(t){return(await ht(t,"history/list")).snapshots}async function Gu(t,e){return(await ht(t,"history/snapshot",e?{name:e}:{})).id}async function ju(t,e){return(await ht(t,"history/get",{snapshot_id:e})).building}async function Uu(t,e){await ht(t,"history/delete",{snapshot_id:e})}async function qu(t,e){return(await ht(t,"history/restore",{snapshot_id:e})).revision}var mn=(t,e)=>ht(t,"packs/import",{pack:e});async function Zu(t,e){await ht(t,"packs/remove",{pack_id:e})}var Yu=t=>ht(t,"backup/export"),Xu=(t,e,n)=>ht(t,"backup/import",{building:e,packs:n});var _a=t=>t.slice(0,t.indexOf(".")),Wy={light:"light",switch:"switch",input_boolean:"switch",valve:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",event:"sensor",scene:"scene",script:"script"},ee=t=>Wy[_a(t)]??null,ba=["light","cover","climate","media","switch","fan","lock","binary","sensor","scene","script"];var Ju=new Set(["light","switch","fan"]),Ut=t=>t!==null&&t!=="scene"&&t!=="script",qt=t=>!t||t.state==="unavailable"||t.state==="unknown"&&!t.entity_id.startsWith("event.");function G(t,e,n){let r=String(t?.states[e]?.attributes.friendly_name??t?.entities?.[e]?.name??e);if(!n||r.length<=n.length+1||!r.toLowerCase().startsWith(`${n.toLowerCase()} `))return r;let o=r.slice(n.length+1);return o[0].toUpperCase()+o.slice(1)}var di=t=>!!t&&t.entity_id.startsWith("sensor.")&&t.attributes.device_class==="enum";var Qu=t=>Math.min(1,Math.max(0,t));function Vy(t){let e=Qu((t-2200)/4300),n=[1,.66,.26],r=[.9,.95,1];return[0,1,2].map(o=>n[o]+(r[o]-n[o])*e)}function Ny(t){let e=t.rgb_color;return e&&!["color_temp","brightness","onoff"].includes(String(t.color_mode))?[e[0]/255,e[1]/255,e[2]/255]:typeof t.color_temp_kelvin=="number"?Vy(t.color_temp_kelvin):null}function ga(t,e){if(!t||t.state!=="on")return null;let n=e&&!["unavailable","unknown"].includes(e.state)?e.attributes:t.attributes,r=typeof n.brightness=="number"?.2+.8*Math.sqrt(Qu(n.brightness/255)):1;return{color:Ny(n)??[1,.71,.28],level:r}}function ed(t,e,n){let r=ga(t,n);if(r)return r;for(let o of e){let i=ga(o);if(i)return{color:i.color,level:i.level*.6}}return null}function hi(t,e,n=null){if(t==="light"&&n==="floor")return 1.95;if(t==="light"&&n==="table")return 1.25;if(t==="light"&&n==="wall")return 1.95;switch(t){case"light":return Math.max(.5,e-.25);case"cover":return Math.min(2,e-.3);case"climate":return .6;case"media":return .9;case"binary":case"sensor":return 1.4;default:return 1.05}}var od=[],fi=new Map,By=0,we=(t,e)=>`pack:${t}:${e}`,It=t=>t.startsWith("pack:");function ya(t){od=t,fi=new Map;for(let e of t)for(let n of e.items)fi.set(we(e.id,n.id),n);By+=1}var Wr=()=>od;var Ky={};function q(t){if(!It(t))return;let e=fi.get(t);if(e)return e;let[,n,...r]=t.split(":"),o=Ky[n];return o?fi.get(we(o,r.join(":"))):void 0}var Gy=.22;function td(t,e,n,r){let o=Math.min(Gy,n/3);if(r<=o*2.4||Math.abs(r-n)<1e-6)return e*(r/n)+(t-e)*(r/n);let i=e*(r/n),s=t-e;return s<=o?i+s:s>=n-o?i+r-(n-s):i+o+(s-o)*(r-2*o)/(n-2*o)}function Cr(t,e,n,r,o){return[td(t*r,n*r,r,o)/o,td(e*r,n*r,r,o)/o]}var nd=new WeakMap;function id(t,e,n,r){let[o,i,s]=t.size;if(t.vehicle||t.stretch||Math.abs(e-o)<1e-4&&Math.abs(n-i)<1e-4&&Math.abs(r-s)<1e-4)return t.parts;let a=`${e.toFixed(4)}|${n.toFixed(4)}|${r.toFixed(4)}`,c=nd.get(t),l=c?.get(a);if(l)return l;let u=t.parts.map(d=>{if(d.shape==="sweep")return d;let[h,f]=Cr(d.x-d.w/2,d.x+d.w/2,-.5,o,e),[p,_]=Cr(d.z-d.d/2,d.z+d.d/2,-.5,i,n),[m,b]=Cr(d.y,d.y+d.h,0,s,r);if(d.rot)return{...d,x:(h+f)/2,z:(p+_)/2,w:d.w*o/e,d:d.d*i/n,y:m,h:b-m};let v={...d,x:(h+f)/2,z:(p+_)/2,w:f-h,d:_-p,y:m,h:b-m};if(d.shape==="loft"){let[w,k,x,S]=[d.tx??d.x,d.tz??d.z,d.tw??d.w,d.td??d.d],[$,E]=Cr(w-x/2,w+x/2,-.5,o,e),[z,A]=Cr(k-S/2,k+S/2,-.5,i,n);Object.assign(v,{tx:($+E)/2,tz:(z+A)/2,tw:E-$,td:A-z})}return v});return c||nd.set(t,c=new Map),c.size>32&&c.clear(),c.set(a,u),u}var wa=t=>!!t?.parts.some(e=>e.move);var sd=t=>q(t)?.parts.find(e=>e.screen),rd=.06;function ad(t){let e=q(t);if(!e)return!1;let[n,r,o]=e.size;return e.parts.filter(i=>i.screen).some(i=>{let[s,a]=[i.w*n,i.d*r,i.h*o].sort((c,l)=>l-c);return a>=rd&&s>=rd})}function kt(t){return ft[t]??q(t)?.size??[.6,.6,.8]}function Zt(t){let e=q(t);return pd.has(t)||!!e?.electric||!!e?.light||!!e?.climate||!!e?.air}var ld=t=>!!q(t)?.parts.some(e=>e.picture),gn=t=>!!q(t)?.climate;function cd(t,e){return t.name[e.split("-")[0]]??t.name.en??Object.values(t.name)[0]??t.id}var jy={wohnen:"Living & Pets",kino:"Home Cinema & Gaming",kueche:"Kitchen Extras",bad:"Bathroom Extras",schlafen:"Bedroom & Kids",technik:"Office & Homelab",energie:"Energy & Building Services",garten:"Garden & Terrace (older)",fitness:"Fitness (older)",fahrzeuge:"Vehicles",ikea:"IKEA sizes",treppen:"Stairs & railings",ausbau:"Architecture & fit-out",werkstatt:"Garage & workshop",a_wohnzimmer:"Living room",a_schlafzimmer:"Bedroom",a_kueche:"Kitchen",a_bad:"Bathroom",a_kinderzimmer:"Kids' room",a_buero:"Office & gaming",a_fitness:"Fitness",a_haustiere:"Pets",a_garten:"Garden & patio",a_kino:"Home cinema & hi-fi",a_smart:"Smart home & tech",a_haustechnik:"Utility & building services",a_saison:"Season & decoration",a_smart2:"Smart home 2",a_haustechnik2:"Building services 2",a_wellness:"Wellness",a_garten2:"Garden 2",a_kueche2:"Kitchen 2",a_fahrzeuge2:"Vehicles 2",a_aussenkueche:"Outdoor kitchen & terrace",a_werkstatt2:"Workshop 2",a_japandi:"Japandi & Scandi",a_loft:"Loft & industrial",a_gruen:"Indoor greenery",a_musik:"Music & studio",a_bilder:"Pictures & frames"};function ud(t,e){if(e.split("-")[0]==="de")return t.name;let n=/^nextfloor\.(.+)$/.exec(t.id)?.[1];return n&&jy[n]||t.name}function Ze(t,e){return e.mount_y!=null?e.mount_y:qy(t,e)+(Uy(e)?0:pi(t,e.x,e.z))}var Uy=t=>t.type==="led_strip"||q(t.type)?.mount==="ceiling";function qy(t,e){if(e.type==="lamp_wall")return dd;if(e.type==="led_strip")return Math.max(0,xt(t,e.x,e.z)-.04-Math.max(.02,e.h));let n=q(e.type);if(!n)return hd(e);switch(n.mount){case"surface":return fd(t,e.x,e.z);case"wall":return n.wall_y??1;case"ceiling":return Math.max(0,mi(t,e)-e.h);default:return 0}}function va(t){if(t==="plant")return"plant";let e=q(t);return e?e.household?e.household:/monstera|plant|herb_garden|flower_pots|bonsai|ficus|cactus|kaktus/.test(e.id)?"plant":null:null}var gd=["turn","slide","top"],_d=["always","active","no_power","never"],bd=1.3,gi=(t,e=new Date().toISOString().slice(0,10))=>!!t.due&&t.due<=e;var yd=["gable","hip","halfhip","pyramid","mansard","pent","flat","parapet"],wd=["brick","round","wide","steel","clad"],ka=["navigate","more_info","service","fire_dom_event"],vd=["toggle","none",...ka];function _i(t,e,n){return t?e?!!n.lock_plan:!!t.locked:!1}var kd=["rain","snow","fog","clouds","lightning","sky"],xd=["rain","snow","clouds","lightning","sky"],$d=["lawn","terrace","path","driveway","pool","bed","wild","hedge","fence","pergola"],xa={lawn:.012,terrace:.12,path:.02,driveway:.02,pool:-.25,bed:.15,wild:.03,hedge:1.2,fence:1,pergola:2.2};function $a(t){return t==="hedge"||t==="fence"||t==="pergola"}var Sd=["x","-x","z","-z"];function Zy(t,e,n){let r=t.slope??0;if(!r||t.type==="pool")return 0;let o=t.slope_dir??"x",i=(l,u)=>o==="x"?l:o==="-x"?-l:o==="z"?u:-u,s=1/0,a=-1/0;for(let[l,u]of t.points){let d=i(l,u);s=Math.min(s,d),a=Math.max(a,d)}if(a-s<1e-6)return 0;let c=Math.min(1,Math.max(0,(i(e,n)-s)/(a-s)));return r*c}function Yy(t,e,n,r){return Md(t)+(e.offset??0)+xa[e.type]-Zy(e,n,r)}function Md(t){return t.elevation>.3?0:-.2}function Ed(t,e,n){let r=(t.outdoor??[]).filter(i=>!$a(i.type)&&i.type!=="pool"&&W([e,n],i.points)),o=[...r].reverse().find(i=>i.cut)??r[0];return o?Yy(t,o,e,n):Md(t)}var Rd=t=>t.cut??t.type==="pool",Yt=t=>t.type==="fence"&&t.points.length===2,Sa=15,Ad=["supply","return","hot","cold"],Fd=60,bi=t=>`pipe:${t}`,zd=30,Td={meter:null,grid:null,grid_invert:!1,solar:null,battery:null,battery_invert:!1,battery_soc:null,consumption:null,tariff:null},Pd=["wood","oak","herringbone","parquet","tiles","marble","terrazzo","carpet","stone","concrete","vinyl","laminate","cork_vinyl","linoleum","brick","decking"],Id=new Set(["wood","oak","herringbone","parquet","tiles","vinyl","laminate","decking"]),_n=["plaster","brick","concrete","wood_cladding","stone","tile","wallpaper","slate","logs"],Od=["auto","wood","oak","fabric","leather","metal","lacquer","marble","rattan"],Dd={type:"none",pitch:35,overhang:.4},yi="#d6cfc2",wi="#e8e3da",Ld={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...Dd}};function Xt(){return{version:1,floors:[],settings:{...Ld},energy:{...Td},presence:[]}}function Ye(t,e,n){return{id:t,name:e,elevation:n,height:2.5,cut_height:1.15,rooms:[],openings:[],furniture:[],placements:[],background:null,outdoor:[],walls:[],ha_floor:null}}var Xy=2.75;function Hd(t,e){if(e!=null&&Number.isFinite(e))return Math.round(e*Xy*100)/100;let n=t.reduce((r,o)=>!r||o.elevation>r.elevation?o:r,null);return n?Math.round((n.elevation+n.height+.25)*100)/100:0}function Cd(t,e,n){let r=t.rooms.flatMap(a=>a.points.map(c=>c[0])),o=t.rooms.flatMap(a=>a.points.map(c=>c[1])),i=r.length?Math.ceil(Math.max(...r))+1:0,s=o.length?Math.floor(Math.min(...o)):0;return e.map((a,c)=>{let l=i+c%3*4.5,u=s+Math.floor(c/3)*3.5;return{id:n(),name:a.name,area_id:a.area_id,points:[[l,u],[l+4,u],[l+4,u+3],[l,u+3]],floor_material:"wood"}})}function Wd(t,e,n,r){let o=t.rotation*Math.PI/180,i=Math.cos(o),s=Math.sin(o),[a,c]=e,l=t.x-a*(t.w/2)*i+c*(t.d/2)*s,u=t.z-a*(t.w/2)*s-c*(t.d/2)*i,d=n[0]-l,h=n[1]-u,f=b=>Math.max(.1,Math.round(b/r)*r),p=f((d*i+h*s)*a),_=f((-d*s+h*i)*c),m=b=>Math.round(b*1e3)/1e3;return{x:m(l+a*(p/2)*i-c*(_/2)*s),z:m(u+a*(p/2)*s+c*(_/2)*i),w:m(p),d:m(_)}}var vi=["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","ceiling_fan","lamp_floor","lamp_table","lamp_wall","led_strip","lamp_uplight","lamp_bollard","lamp_garden","radiator","sofa","armchair","stool","coffee_table","tv_board","tv_wall","sideboard","shelf","plant","rug","table","table_round","chair","bench","corner_bench","bar_stool","kitchen","kitchen_wall","kitchen_tall","island","worktop","sink","stove","dishwasher","fridge","bed","bunk_bed","nightstand","wardrobe","dresser","bathtub","shower","wc","washbasin","washer","dryer","desk","office_chair","tall_cabinet","coat_rack","stairs","robot_vacuum","inverter","home_battery","wallbox","meter","grid_point","parking","fridge_smart","stairwell","own_model"],Vd={lights:["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","ceiling_fan","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"],living:["sofa","armchair","stool","coffee_table","tv_board","tv_wall","sideboard","shelf","plant","rug","own_model"],dining:["table","table_round","chair","bench","corner_bench","bar_stool"],kitchen:["kitchen","kitchen_wall","kitchen_tall","island","worktop","sink","stove","dishwasher","fridge"],sleeping:["bed","bunk_bed","nightstand","wardrobe","dresser"],bath:["bathtub","shower","wc","washbasin","washer","dryer"],work:["desk","worktop","office_chair","tall_cabinet","coat_rack","radiator","stairs","robot_vacuum"],vehicles:["parking"]},Xe=["meter","inverter","home_battery","wallbox","grid_point"],Nd=new Set(["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","ceiling_fan","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]),dd=1.75;function ki(t){return Vr.has(t.type)||["stairwell","parking"].includes(t.type)?!1:q(t.type)?.mount!=="ceiling"}function ue(t){return Nd.has(t)||!!q(t)?.light}var Jy=new Set(["table","table_round","coffee_table","desk","nightstand","sideboard","dresser","kitchen","island","worktop","tv_board","dishwasher","washer","dryer"]);function Bd(t,e,n,r=0){let o=be(t.points),i=o.x1-o.x0-2*r,s=o.z1-o.z0-2*r,a=[];for(let c=0;c<e;c++)for(let l=0;l<n;l++){let u=[Math.round((o.x0+r+i/n*(l+.5))*1e3)/1e3,Math.round((o.z0+r+s/e*(c+.5))*1e3)/1e3];W(u,t.points)&&a.push(u)}return a}function Bn(t,e,n){let r=s=>Math.round(s*1e3)/1e3,[o,i]={right:[1,0],down:[0,1],left:[-1,0],up:[0,-1]}[n];return[r(t[0]+o*e),r(t[1]+i*e)]}function hd(t){switch(t.type){case"home_battery":return t.variant==="wall"?.5:0;case"kitchen_wall":return 1.45;case"tv_wall":return Math.max(0,1.3-t.h/2);case"radiator":return .12;case"inverter":return 1.1;case"wallbox":return 1;case"meter":return .4;default:return 0}}var Vr=new Set(["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","ceiling_fan"]);function Kd(t,e){return t.filter(n=>n.elevation<e.elevation).flatMap(n=>n.rooms.filter(r=>r.points.length>=3&&r.ceiling!=null&&r.ceiling>n.height+.005&&n.elevation+r.ceiling>e.elevation+.05)).map(n=>n.points)}var Ma=t=>t?.floor_offset&&Number.isFinite(t.floor_offset)?t.floor_offset:0;function pi(t,e,n){let r=t.rooms.find(o=>o.points.length>=3&&o.floor_offset&&W([e,n],o.points));return Ma(r)}function xt(t,e,n){let r=t.rooms.find(o=>o.points.length>=3&&W([e,n],o.points));return r?.ceiling!=null&&r.ceiling>0?r.ceiling:t.height}var mi=(t,e)=>e.ceiling_y!=null&&e.ceiling_y>0?e.ceiling_y:xt(t,e.x,e.z);function fd(t,e,n){let r=0;for(let o of t.furniture)!(Jy.has(o.type)||q(o.type)?.surface)||!W([e,n],Br(o))||(r=Math.max(r,o.h));return r}var pd=new Set([...Nd,"radiator","robot_vacuum","inverter","home_battery","wallbox","meter","tv_board","tv_wall","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]),ft={sofa:[2.2,.9,.82],armchair:[.85,.85,.8],table:[1.6,.9,.75],chair:[.46,.5,.9],bed:[1.6,2.05,.9],nightstand:[.45,.4,.5],wardrobe:[1.8,.6,2.1],shelf:[.9,.35,1.9],kitchen:[2.4,.62,.92],worktop:[1.2,.62,.91],inverter:[.5,.2,.65],home_battery:[.6,.25,1.1],wallbox:[.3,.15,.42],meter:[.55,.21,1.1],grid_point:[.4,.22,.6],fridge:[.6,.65,1.8],fridge_smart:[.91,.73,1.78],stairwell:[1,2.6,.02],own_model:[.5,.5,.5],stove:[.6,.62,.92],sink:[.9,.62,.92],bathtub:[1.7,.75,.58],shower:[.9,.9,2],wc:[.38,.6,.8],washbasin:[.6,.46,.85],desk:[1.4,.7,.75],tv_board:[1.8,.42,.5],plant:[.45,.45,1.1],rug:[2,1.4,.01],stairs:[1,3.2,2.75],stool:[.55,.55,.42],lamp_ceiling:[.4,.4,.08],lamp_downlight:[.1,.1,.02],lamp_spot:[.1,.1,.14],lamp_panel:[.6,.6,.03],lamp_uplight:[.35,.35,1.8],lamp_bollard:[.16,.16,.8],lamp_garden:[.12,.12,.3],radiator:[1,.1,.6],robot_vacuum:[.36,.5,.1],parking:[2.6,5.2,.02],lamp_pendant:[.4,.4,.8],ceiling_fan:[1.32,1.32,.32],lamp_floor:[.4,.4,1.7],lamp_table:[.28,.28,.45],lamp_wall:[.22,.12,.2],led_strip:[2,.04,.03],coffee_table:[1.1,.6,.42],tv_wall:[1.3,.08,.75],sideboard:[1.6,.45,.8],table_round:[1.1,1.1,.75],bench:[1.4,.45,.85],corner_bench:[2,1.6,.9],bar_stool:[.42,.42,.75],kitchen_wall:[.8,.35,.7],kitchen_tall:[.6,.62,2.1],island:[1.8,.9,.92],dishwasher:[.6,.62,.92],bunk_bed:[1,2.05,1.65],dresser:[1,.5,.9],washer:[.6,.6,.85],dryer:[.6,.6,.85],office_chair:[.65,.65,1.1],tall_cabinet:[.6,.6,2.1],coat_rack:[1,.35,1.9]},Ea=["interior","front","front_glass","sidelight","sidelights","glass","sliding","passage"],Ra=["standard","bars","glass_wall"],xi=new Set(["interior","front"]);function Aa(t){return t.apex!=null&&Number.isFinite(t.apex)?Math.min(1,Math.max(0,t.apex)):.5}function md(t){return t.split!=null&&Number.isFinite(t.split)?Math.min(.8,Math.max(.2,t.split)):.5}function Nr(t,e,n){return t*(e?md(n):1-md(n))}function pt(t,e){return t.type==="door"?t.style&&Ea.includes(t.style)?t.style:e?"front":"interior":t.style&&Ra.includes(t.style)?t.style:"standard"}function Gd(t,e,n,r){if(e!=="sidelight"&&e!=="sidelights")return null;let o=e==="sidelights",i=t-.04,s=Math.min(1.05,Math.max(.6,i-(o?.6:.3))),a=(i-s)/(o?2:1),c=r.sidelight_width??a,l=o?r.sidelight_width2??r.sidelight_width??a:0;c=Math.max(.1,c),l=o?Math.max(.1,l):0;let u=i-.5;if(c+l>u){let h=Math.max(0,u)/(c+l);c*=h,l*=h}return o?{panels:[[.02,.02+c],[t-.02-l,t-.02]],x0:.02+c,x1:t-.02-l}:(n?!!r.sidelight_hinge:!r.sidelight_hinge)?{panels:[[.02,.02+c]],x0:.02+c,x1:t-.02}:{panels:[[t-.02-c,t-.02]],x0:.02,x1:t-.02-c}}function Fa(t){return t==="front"||t==="front_glass"||t==="sidelight"||t==="sidelights"}var Kn={door:{type:"door",leaves:1,width:.9,sill:0,height:2.05,style:"interior"},front:{type:"door",leaves:1,width:1,sill:0,height:2.1,style:"front"},door_double:{type:"door",leaves:2,width:1.6,sill:0,height:2.05},window:{type:"window",leaves:1,width:1.2,sill:.9,height:1.3},window_double:{type:"window",leaves:2,width:1.6,sill:.9,height:1.3},terrace:{type:"window",leaves:1,width:1,sill:0,height:2.1},terrace_double:{type:"window",leaves:2,width:1.8,sill:0,height:2.1},lift_slide:{type:"window",leaves:1,width:2.4,sill:0,height:2.15,opens:"slide"},garage:{type:"garage",leaves:1,width:2.5,sill:0,height:2.1},glass_wall:{type:"window",leaves:1,width:2,sill:0,height:2.4,style:"glass_wall"}};function Gn(t){if(t.type==="garage")return"garage";if(t.type==="window"&&t.style==="glass_wall")return"glass_wall";if(t.type==="window"&&t.opens==="slide"&&t.sill<.1)return"lift_slide";let e=t.leaves===2;return t.type==="door"?!e&&t.style&&Fa(t.style)?"front":e?"door_double":"door":t.sill<.1?e?"terrace_double":"terrace":e?"window_double":"window"}function Ke(t){t.energy={...Td,...t.energy??{}},t.presence=t.presence??[],t.version=1,t.settings={...Ld,...t.settings,roof:{...Dd,...t.settings?.roof??{}}};for(let e of t.settings.roof.sections??[])Array.isArray(e.overhang_sides)&&(e.overhang_sides=null);t.floors.forEach((e,n)=>{let r=Ye(e.id,e.name??`Floor ${n+1}`,e.elevation??n*2.8);for(let o of Object.keys(r))e[o]===void 0&&(e[o]=r[o])});for(let e of t.floors){e.outdoor=e.outdoor??[],e.walls=e.walls??[],e.rooms=e.rooms.map(r=>({...r,name:r.name??"",area_id:r.area_id??null,floor_material:r.floor_material??"wood",panel:r.panel??[]})),e.ha_floor=e.ha_floor??null,e.placements=e.placements.map(r=>({...r,mount:r.mount??null,rotation:r.rotation??0})),e.furniture=e.furniture.map(r=>({...r,entity:r.entity??null,power:r.power??null}));let n=e.placements.filter(r=>r.entity_id.startsWith("light."));if(n.length){let r={ceiling:"lamp_ceiling",floor:"lamp_floor",table:"lamp_table",wall:"lamp_wall"};for(let o of n){let i=r[o.mount??"ceiling"],[s,a,c]=ft[i],l=`lamp_${o.entity_id.slice(6).replace(/[^A-Za-z0-9_\-.]/g,"_")}`.slice(0,54),u=l,d=1;for(;e.furniture.some(h=>h.id===u);)u=`${l}_${d++}`;e.furniture.push({id:u,type:i,x:o.x,z:o.z,rotation:0,w:s,d:a,h:c,variant:null,entity:o.entity_id,power:null,animations_enabled:o.animations_enabled,effect_animations:structuredClone(o.effect_animations)})}e.placements=e.placements.filter(o=>!o.entity_id.startsWith("light."))}e.openings=e.openings.map(r=>({...r,type:["door","window","garage"].includes(r.type)?r.type:"door",edge:Number.isInteger(r.edge)?r.edge:0,offset:Number.isFinite(r.offset)?r.offset:.5,width:Number.isFinite(r.width)&&r.width>0?r.width:r.type==="garage"?2.5:r.type==="window"?1.2:.9,height:Number.isFinite(r.height)&&r.height>0?r.height:r.type==="window"?1.3:r.type==="garage"?2.1:2.05,sill:Number.isFinite(r.sill)?r.sill:r.type==="window"?.9:0,hinge:r.hinge??"left",leaves:r.leaves??1,swing:r.swing??"in",style:r.style??null,cover:r.cover??null,contact:r.contact??null,contact2:r.contact2??null,tilt:r.tilt??null}))}return Qy(t),t}function Qy(t){let e=(o,i,s=new Set)=>{for(let a of o)(typeof a.id!="string"||!a.id||s.has(a.id))&&(a.id=C(i)),s.add(a.id)};e(t.floors,"floor");let n=new Set,r=new Set;for(let o of t.floors){for(let i of o.rooms)(typeof i.id!="string"||!i.id)&&(i.id=C("room"));for(let i of o.rooms){if(!r.has(i.id))continue;let s=`${i.id}_${o.id}`;for(let a=2;r.has(s)||o.rooms.some(c=>c.id===s);a++)s=`${i.id}_${o.id}_${a}`;for(let a of o.openings)a.room_id===i.id&&(a.room_id=s);i.id=s}for(let i of o.rooms)r.add(i.id);e(o.openings,"op",n),e(o.furniture,"furn"),e(o.outdoor,"out")}}function C(t){return`${t}_${Math.random().toString(36).slice(2,10)}`}function pe(t){let e=0;for(let n=0;n<t.length;n++){let[r,o]=t[n],[i,s]=t[(n+1)%t.length];e+=r*s-i*o}return e/2}function Te(t){return Math.abs(pe(t))}function Me(t){let e=pe(t);if(Math.abs(e)<1e-9){let o=t.length||1;return[t.reduce((i,s)=>i+s[0],0)/o,t.reduce((i,s)=>i+s[1],0)/o]}let n=0,r=0;for(let o=0;o<t.length;o++){let[i,s]=t[o],[a,c]=t[(o+1)%t.length],l=i*c-a*s;n+=(i+a)*l,r+=(s+c)*l}return[n/(6*e),r/(6*e)]}function Jt(t){if(t.length!==4)return!1;for(let e=0;e<4;e++){let[n,r]=t[e],[o,i]=t[(e+1)%4];if(Math.abs(n-o)>1e-6&&Math.abs(r-i)>1e-6)return!1}return!0}function be(t){let e=1/0,n=1/0,r=-1/0,o=-1/0;for(let[i,s]of t)e=Math.min(e,i),n=Math.min(n,s),r=Math.max(r,i),o=Math.max(o,s);return{x0:e,z0:n,x1:r,z1:o}}function Br(t){let e=t.rotation*Math.PI/180,n=Math.cos(e),r=Math.sin(e),o=t.w/2,i=t.d/2;return[[-o,-i],[o,-i],[o,i],[-o,i]].map(([s,a])=>[t.x+s*n-a*r,t.z+s*r+a*n])}function W(t,e){let n=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let[i,s]=e[r],[a,c]=e[o];s>t[1]!=c>t[1]&&t[0]<(a-i)*(t[1]-s)/(c-s)+i&&(n=!n)}return n}var $i={lamp_ceiling:"ceiling",lamp_downlight:"downlight",lamp_spot:"spot",lamp_panel:"panel",lamp_uplight:"uplight",lamp_bollard:"bollard",lamp_garden:"garden",lamp_pendant:"pendant",ceiling_fan:"fan",lamp_floor:"floor",lamp_table:"table",lamp_wall:"wall",led_strip:"strip"},jd=6;var za=t=>t.trim().replace(/^\/local\/www\//i,"/local/"),Ta=t=>/^(https:\/\/|\/local\/|\/hacsfiles\/)\S+\.m?js(\?\S*)?$/i.test(t.trim());var tw=globalThis,qd=tw.__nextfloorPluginStore??={plugins:new Map,listeners:new Set},Pa=qd.plugins,Ud=qd.listeners;var nw=5;function Zd(t,e){t.errors.length<nw&&t.errors.push(e instanceof Error?e.message:String(e))}function Si(t){return Ud.add(t),()=>Ud.delete(t)}var Ia=()=>[...Pa.values()].map(t=>t.status),Yd=()=>[...Pa.values()].flatMap(t=>Object.keys(t.plugin.lightAnimations??{}));function*Mi(t,e){for(let{plugin:n,status:r}of Pa.values())for(let o of n.devices??[]){let i=!1;try{i=o.match(t,e)}catch(s){Zd(r,s)}i&&(yield{device:o,status:r})}}function Ei(t,e){for(let{device:n}of Mi(t,e))return n.kind??"sensor";return null}function Xd(t,e){let n=t.states[e];if(!n)return null;let r=rw({hass:t,entityId:e,state:n})?.icon?.trim();return r&&/^mdi:[a-z0-9-]+$/i.test(r)?r:null}function rw(t,e){let n=null;for(let{device:r,status:o}of Mi(t.entityId,t.state))if(r.marker)try{let i=r.marker({...t,settings:Oa(r.settings,e?.[o.id])});if(!i)continue;n={...n??{}},typeof i.icon=="string"&&i.icon&&(n.icon=i.icon),typeof i.text=="string"&&(n.text=i.text.slice(0,60)),typeof i.active=="boolean"&&(n.active=i.active)}catch(i){Zd(o,i)}return n}function Ri(t,e){return t?typeof t=="string"?t:t[e]??t[e.split("-")[0]]??t.en??Object.values(t)[0]??"":""}function Jd(t,e){let n=[];for(let{device:r,status:o}of Mi(t,e))r.settings?.length&&n.push({pluginId:o.id,name:o.name,settings:r.settings});return n}function Oa(t,e){let n={};for(let r of t??[]){let o=e?.[r.key],i=r.type==="number"?typeof o=="number"&&Number.isFinite(o):r.type==="boolean"?typeof o=="boolean":r.type==="entity"?typeof o=="string"&&/^([a-z_]+\.\w+)?$/.test(o)&&(!r.domains?.length||o===""||r.domains.includes(o.split(".")[0])):typeof o=="string"&&(r.options??[]).some(([s])=>s===o);n[r.key]=i?o:r.default}return n}function Qd(t,e){for(let{device:n}of Mi(t,e))if(n.floorWedge)return!0;return!1}var ow=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure"]),iw=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx"]),sw=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),aw=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function Qt(t,e){let n=t.entities?.[e];return n&&(n.area_id||(n.device_id?t.devices?.[n.device_id]?.area_id:null))||null}var th=(t,e)=>{let n=t.entities?.[e];return!!(n?.hidden||n?.entity_category)},Je=(t,e)=>ee(e)??Ei(e,t.states[e]);function eh(t,e){let n=t.states[e];if(!n||th(t,e))return!1;if(Ei(e,n)!==null)return!0;let r=ee(e);if(!r)return!1;let o=n.attributes.device_class;return e.startsWith("event.")?!o||o==="button"||o==="doorbell":r==="sensor"?o?ow.has(o):iw.has(String(n.attributes.unit_of_measurement??"")):r==="binary"?o?sw.has(o):!!t.entities?.[e]?.area_id:!0}function lw(t,e){let n=t.states[e];return ee(e)!=="sensor"||!n?.attributes.unit_of_measurement||th(t,e)||aw.has(String(n.attributes.device_class??""))?!1:Number.isFinite(Number(n.state))||qt(n)}var Fi=(t,e)=>e.startsWith("sensor.")&&t.states[e]?.attributes.device_class==="power",Da=null;Si(()=>Da=null);function La(t,e){let n=t.get(e);return n||t.set(e,n=[]),n}function cw(t){let e=new Map,n=new Map,r=new Map,o=new Map,i=[],s=u=>{(eh(t,u)||lw(t,u))&&Ut(Je(t,u))&&i.push(u)};for(let[u,d]of Object.entries(t.entities??{})){let h=d.device_id;h&&d.area_id&&(o.get(h)??o.set(h,new Set).get(h)).add(d.area_id),h&&Fi(t,u)&&La(n,h).push(u),h&&!d.hidden&&!d.entity_category&&(r.get(h)??r.set(h,new Set).get(h)).add(_a(u));let f=Qt(t,u);f===null?s(u):eh(t,u)&&La(e,f).push(u)}if(t.entities)for(let u of Object.keys(t.states))t.entities[u]||s(u);let a=ba.indexOf("binary")-.5,c=u=>{let d=ee(u),h=d?ba.indexOf(d):a;return h>a&&Ei(u,t.states[u])!==null?a:h};i.sort((u,d)=>c(u)-c(d)||G(t,u).localeCompare(G(t,d)));for(let[u,d]of e){let h=t.areas?.[u]?.name;d.sort((f,p)=>c(f)-c(p)||G(t,f,h).localeCompare(G(t,p,h)))}let l=new Set;for(let[u,d]of o)d.size>1&&l.add(u);return{entities:t.entities,devices:t.devices,states:t.states,stateCount:Object.keys(t.states).length,byArea:e,powerByDevice:n,withoutArea:i,domainsByDevice:r,hubs:l}}function jn(t){let e=Da;return e&&e.entities===t.entities&&e.devices===t.devices&&(e.states===t.states||(e.states=t.states,Object.keys(t.states).length===e.stateCount))?e:Da=cw(t)}function Ee(t,e){let n=Ai(t,e.area_id);return e.sub_areas?.length?[...new Set([...n,...e.sub_areas.flatMap(r=>Ai(t,r))])]:n}function Ai(t,e){return!e||!t.entities?[]:jn(t).byArea.get(e)??[]}function nh(t,e){if(!t.entities)return[];let n=[];for(let[r,o]of jn(t).byArea){let i=o.filter(s=>Ut(Je(t,s)));r!==e&&i.length>0&&n.push({areaId:r,name:t.areas?.[r]?.name??r,ids:i})}return n.sort((r,o)=>r.name.localeCompare(o.name))}var rh=t=>t.entities?jn(t).withoutArea:[],Ha=(t,e)=>!!t.entities&&jn(t).hubs.has(e),zi=(t,e)=>t.entities?jn(t).powerByDevice.get(e)??[]:[];function Un(t,e){let n=new Map;for(let o of e)La(n,t.entities?.[o]?.device_id??`entity:${o}`).push(o);let r=new Map(e.map((o,i)=>[o,i]));return[...n.values()].map(o=>{let i=o.find(s=>!t.entities?.[s]?.name)??o[0];return{primary:i,others:o.filter(s=>s!==i)}}).sort((o,i)=>r.get(o.primary)-r.get(i.primary))}var Ti=(t,e)=>Un(t,e).map(n=>n.primary),Ca={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide"},uw=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),dw=["vorlauf","r(\xFC|ue)cklauf","flow","return","d(\xFC|ue)se","nozzle","hotend","extruder","druckbett","heatbed","(^|[^a-z])bed($|[^a-z])","chamber","cpu","gpu","chip","soc","akku","batter","wasser","water","kessel","boiler","au(\xDF|ss)en","outdoor","outside","abgas","exhaust","sole","brine","verdampfer","kondensat","verdichter","compressor","motor","k(\xFC|ue)hl","freezer","fridge","gefrier"],hw=new RegExp(`(${dw.join("|")})`,"i");function Wa(t,e){let n=t.entities?.[e]?.device_id,r=n&&!Ha(t,n)?jn(t).domainsByDevice.get(n):void 0;return r&&[...r].some(o=>uw.has(o))?!1:!hw.test(`${e} ${t.states[e]?.attributes.friendly_name??""}`)}function oh(t,e,n,r){let o=n.climate?.[r];if(o==="none")return[];if(o)return[o].flat().filter(l=>t.states[l]);let i=(e?.placements??[]).filter(l=>l.entity_id.startsWith("sensor.")),s=i.filter(l=>W([l.x,l.z],n.points)).map(l=>l.entity_id),a=new Set(i.filter(l=>!W([l.x,l.z],n.points)).map(l=>l.entity_id));return[...new Set([...Ee(t,n).filter(l=>!a.has(l)),...s])].filter(l=>l.startsWith("sensor.")&&t.states[l]?.attributes.device_class===Ca[r]&&Wa(t,l))}var fw=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),pw=new Set(["garage","gate"]),mw=new Set(["window","opening"]);function Kr(t,e,n=!1){let r=new Map;return t.forEach((o,i)=>{let s=n&&e.length===1?e[0]:e[i];s&&r.set(o.id,s)}),r}var ih=(t,e)=>t==="none"?null:t??e??null,qn=t=>t&&t!=="none"?t:null;function sh(t,e,n){let r=t.leaves===2;return{cover:ih(t.cover,e),contact:t.sensor==="handle"&&t.contact==null?null:ih(t.contact,n),tilt:t.tilt==="none"?null:t.tilt,contact2:r?qn(t.contact2):null,tilt2:r?qn(t.tilt2):null,position:qn(t.position),positionInverted:!!t.position_inverted,tiltAngle:qn(t.tilt_angle),tiltMax:t.tilt_max??null,tiltOffset:t.tilt_offset??null,tiltInvert:!!t.tilt_invert,shut:!!t.shut,angled:t.type==="door"&&!!t.open_angle,lock:t.type==="door"?qn(t.lock):null,cover2:t.type==="garage"?null:qn(t.cover2)}}function Gr(t,e){let n=new Map;for(let r of e){for(let o of r.rooms){let i=r.openings.filter(_=>_.room_id===o.id).sort((_,m)=>_.edge-m.edge||_.offset-m.offset);if(i.length===0)continue;let s=Ee(t,o),a=_=>t.states[_]?.attributes.device_class,c=_=>s.filter(m=>ee(m)==="binary"&&_(a(m)??"")),l=_=>i.filter(m=>m.type===_),u=Kr(l("window"),s.filter(_=>ee(_)==="cover"&&fw.has(a(_))),!0),d=Kr(l("window"),c(_=>mw.has(_))),h=Kr(l("door"),c(_=>_==="door")),f=Kr(l("garage"),s.filter(_=>ee(_)==="cover"&&pw.has(a(_)??""))),p=Kr(l("garage"),c(_=>_==="garage_door"));for(let _ of i){let m=_.type==="window"?u:_.type==="garage"?f:null,b=_.type==="window"?d:_.type==="garage"?p:h;n.set(_.id,sh(_,m?.get(_.id),b.get(_.id)))}}for(let o of r.openings)!n.has(o.id)&&!r.rooms.some(i=>i.id===o.room_id)&&n.set(o.id,sh(o,void 0,void 0))}return n}var gw=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function Va(t){if(!t||qt(t))return null;let e=t.attributes.window_state;for(let n of[typeof e=="string"?e:"",t.state]){let r=n.trim(),o=r&&gw.find(([i])=>i.test(r));if(o)return o[1]}return null}var ah=t=>typeof t=="string"&&!!t&&t!=="none";function Na(t){return[...new Set([t.floor_heating,...t.floor_heating_more??[]].filter(ah))]}function lh(t){let[e=null,...n]=[...new Set(t.filter(ah))];return{floor_heating:e,floor_heating_more:n.length?n.slice(0,12):void 0}}var ch=/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,uh=/(kühl|fridge|gefrier|freezer)/i,dh=/(spülmaschine|geschirrspül|dishwasher)/i,_w=/(kochfeld|herd|induktion|cooktop)/i,bw={robot_vacuum:/(saug|vacuum|robo|roomba|roborock|dreame|ecovacs|deebot)/i,tv_board:ch,tv_wall:ch,desk:/\b(pc|computer|rechner|desktop|monitor|workstation)/i,fridge:uh,fridge_smart:uh,stove:/(herd|kochfeld|cooktop|stove|induktion)/i,kitchen_tall:/(backofen|oven|ofen)/i,dishwasher:dh,washer:/(waschmaschine|washer|washing)/i,dryer:/(trockner|dryer)/i,kitchen:/(kaffee|coffee|wasserkocher|kettle)/i,island:_w,sink:dh,radiator:/(heiz|radiator|thermostat|climate|hk|trv)/i},hh={lamp_ceiling:/(decke|ceiling|haupt|main)/i,lamp_downlight:/(spot|strahler|downlight|einbau)/i,lamp_spot:/(spot|strahler)/i,lamp_panel:/(panel|decke|ceiling)/i,lamp_uplight:/(fluter|uplight|steh)/i,lamp_bollard:/(weg|garten|garden|path|poller|außen|aussen|outdoor)/i,lamp_garden:/(garten|garden|spot|außen|aussen|outdoor|baum|tree)/i,lamp_pendant:/(pendel|pendant|hänge|esstisch|dining)/i,ceiling_fan:/(ventilator|fan)/i,lamp_floor:/(steh|floor)/i,lamp_table:/(tisch|nacht|table|bedside|lese|reading)/i,lamp_wall:/(wand|wall)/i,led_strip:/(led|strip|streifen|leiste|band)/i},fh=new Set(["tv_board","tv_wall"]);var Zn=t=>fh.has(t)||!!sd(t),Pi=t=>!!q(t)?.electric&&/speaker|multiroom|soundbar/.test(t.split(":").pop()??t),Yn=t=>Zn(t)||t==="desk"||t==="fridge_smart",yw=t=>!!t&&t!=="none";function ww(t,e){if(Fi(t,e))return e;let n=t.entities?.[e]?.device_id;return n?zi(t,n).find(r=>r!==e)??null:null}var vw=(t,e,n)=>t.rooms.find(r=>r.points.length>=3&&W([e,n],r.points));function jr(t,e,n,r){return t.find(o=>e?.test(n(o)))??(r?t[0]??null:null)}function Pe(t,e){let n=new Map;for(let r of e){let o=new Set([...r.furniture.flatMap(i=>[i.entity,i.power,i.fan_entity,i.screen_device]),...r.placements.map(i=>i.entity_id)].filter(yw));for(let i of r.furniture){let s=i.type in hh,a=gn(i.type),c=s?hh[i.type]:bw[i.type];if(!c&&!a&&!Pi(i.type)&&i.entity==null&&i.power==null)continue;let l=vw(r,i.x,i.z),u=(l?Ti(t,Ee(t,l)):[]).filter(m=>!o.has(m)),d=m=>`${m} ${G(t,m)}`,h=m=>u.filter(b=>ee(b)===m),f=i.entity==="none"?null:i.entity??null;if(i.entity==null){if(i.type==="ceiling_fan"){let m=(l?Ee(t,l):[]).filter(v=>!o.has(v)),b=new Set(m.filter(v=>ee(v)==="fan").map(v=>t.entities?.[v]?.device_id).filter(Boolean));f=m.find(v=>ee(v)==="light"&&b.has(t.entities?.[v]?.device_id))??jr(h("light"),c,d,!1)}else if(s)f=jr(h("light"),c,d,!0);else if(i.type==="robot_vacuum"){let m=l?.area_id??null;f=Object.keys(t.entities??{}).find(b=>b.startsWith("vacuum.")&&!o.has(b)&&Qt(t,b)===m)??null}else if(i.type==="radiator"||a)f=jr(h("climate"),c,d,!0);else if(Zn(i.type)){let m=h("media");f=m.find(b=>t.states[b]?.attributes.device_class==="tv")??jr(m,c,d,fh.has(i.type))}else if(Pi(i.type)){let m=h("media").filter(b=>t.states[b]?.attributes.device_class!=="tv");f=jr(m,c,d,!1)??(m.length===1?m[0]:null)}else c&&(f=u.find(m=>["switch","media","fan"].includes(ee(m)??"")&&c.test(d(m)))??null);f&&o.add(f)}let p=i.power==="none"?null:i.power??null;i.power==null&&(p=f?ww(t,f):null,!p&&c&&l&&!s&&(p=Ee(t,l).find(m=>Fi(t,m)&&!o.has(m)&&c.test(d(m)))??null),p&&o.add(p));let _=null;if(i.type==="ceiling_fan"&&(_=i.fan_entity==="none"?null:i.fan_entity??null,i.fan_entity==null)){let m=(l?Ee(t,l):[]).filter(v=>ee(v)==="fan"&&!o.has(v)),b=f?t.entities?.[f]?.device_id:void 0;_=(b?m.find(v=>t.entities?.[v]?.device_id===b):void 0)??m[0]??null,_&&o.add(_)}(f||p||_)&&n.set(i.id,{entity:f,power:p,...i.type==="ceiling_fan"?{fan:_}:{}})}}return n}var ph=t=>t==="fridge"||t==="fridge_smart"||/(fridge|freezer|kuehl|gefrier|chest_freezer)/.test(t.slice(t.lastIndexOf(":")+1));function mh(t,e,n=[]){let r=[];for(let o of e){let i=(a,c)=>o.rooms.some(l=>l.points.length>=3&&W([a,c],l.points)),s=Pe(t,[o]);r.push(...o.placements.filter(a=>a.outside||!i(a.x,a.z)).map(a=>a.entity_id)),r.push(...o.furniture.filter(a=>!i(a.x,a.z)).flatMap(a=>[s.get(a.id)?.entity,s.get(a.id)?.power]));for(let a of o.outdoor??[])a.area_id&&r.push(...Ti(t,Ai(t,a.area_id))),r.push(a.pump_entity,a.temp_entity)}return[...new Set(r.filter(o=>!!o&&!!t.states[o]&&!n.includes(o)))]}function kw(t,e){return Math.min(...e.map((n,r)=>{let o=e[(r+1)%e.length],[i,s]=[o[0]-n[0],o[1]-n[1]],a=Math.min(1,Math.max(0,((t[0]-n[0])*i+(t[1]-n[1])*s)/(i*i+s*s||1)));return Math.hypot(t[0]-n[0]-i*a,t[1]-n[1]-s*a)}))}function _h(t,e,n=[]){let r=t.points;if(r.length<3||e.length===0)return[];let o=r.map(b=>b[0]),i=r.map(b=>b[1]),[s,a,c,l]=[Math.min(...o),Math.max(...o),Math.min(...i),Math.max(...i)],u=Math.min(a-s,l-c),d=Math.max(.1,Math.min(.25,u/8)),h=Math.min(.35,u/5),f=Math.min(.7,u/4),p=Me(r),_=[];for(let b=s+d/2;b<a;b+=d)for(let v=c+d/2;v<l;v+=d){let w=[b,v];if(!W(w,r))continue;let k=kw(w,r);k>=h&&_.push({at:w,wallDistance:k})}_.length===0&&_.push({at:p,wallDistance:0});let m=[...n];return e.map(b=>{let v=ee(b)==="light",w=_[0].at,k=-1/0;for(let{at:S,wallDistance:$}of _){let E=m.length?Math.min(...m.map(P=>Math.hypot(S[0]-P[0],S[1]-P[1]))):3,z=Math.hypot(S[0]-p[0],S[1]-p[1]),A=Math.min(E,3)*2;z<f&&!v&&(A-=10),A-=v?z*.35:$*1.2,A>k+1e-9&&(k=A,w=S)}let x=[Math.round(w[0]*100)/100,Math.round(w[1]*100)/100];return m.push(x),{entity_id:b,x:x[0],z:x[1],y:null,mount:null}})}var gh=/(^|_)(current_room|current_segment|aktueller_raum|current_area)($|_)/;function bh(t,e,n){if(n==="none")return null;if(n)return n;let r=e?t.entities?.[e]?.device_id:null;return!r||!t.entities?null:Object.values(t.entities).find(i=>i.device_id===r&&i.entity_id.startsWith("sensor.")&&(gh.test(i.translation_key??"")||gh.test(i.entity_id.split(".")[1])))?.entity_id??null}function Ba(t,e){let n=t[0]-e[0],r=t[1]-e[1];return n*n+r*r}function Ur(t,e){return Math.sqrt(Ba(t,e))}function xw(t,e,n){let r=n[0]-e[0],o=n[1]-e[1],i=r*r+o*o;if(i===0)return{t:0,proj:e,d:Ur(t,e)};let s=((t[0]-e[0])*r+(t[1]-e[1])*o)/i,a=[e[0]+s*r,e[1]+s*o];return{t:s,proj:a,d:Ur(t,a)}}function $w(t){return[Math.round(t[0]*1e3)/1e3,Math.round(t[1]*1e3)/1e3]}function Ii(t,e=.03){let n=e*e,r=.005,o=r*r,i=5,s=new Map,a=new Set,c=[],l=t.map(d=>({id:d.id,points:d.points.map(h=>[...h])})),u=new Map;for(let d=0,h=!0;d<i*2;d++){let f=!1;for(let p=0;p<l.length;p++){let _=l[p],m=!1;for(let b=0;b<_.points.length;b++){let v=_.points[b];if((u.get(`${p}:${b}`)??0)>=2)continue;let w=null;for(let k=0;k<l.length;k++)if(!(k===p||h&&k>p))for(let x of l[k].points){let S=Ba(v,x);S>o&&S<=n&&(!w||S<w.d*w.d)&&(w={anchor:l[k].id,target:x,d:Math.sqrt(S)})}if(!w)for(let k=0;k<l.length;k++){if(k===p||h&&k>p)continue;let x=l[k];for(let S=0;S<x.points.length;S++){let $=x.points[S],E=x.points[(S+1)%x.points.length],z=Ur($,E);if(z<=2*e)continue;let{t:A,proj:P,d:L}=xw(v,$,E),V=r/z;A>V&&A<1-V&&L>r&&L<=e&&(!w||L<w.d)&&(w={anchor:x.id,target:P,d:L})}}if(w){let k=$w(w.target);if(Ba(v,k)>1e-12){_.points[b]=k,u.set(`${p}:${b}`,(u.get(`${p}:${b}`)??0)+1),m=!0,f=!0;let x=`${w.anchor},${_.id}`;a.has(x)||(a.add(x),c.push([w.anchor,_.id]))}}}m&&s.set(_.id,_.points.map(b=>[...b]))}if(!f){if(!h)break;h=!1}}return{points:s,pairs:c}}function yh(t,e=.1){let n=[];for(let r=0;r<t.length;r++)for(let o=r+1;o<t.length;o++){let[i,s]=[t[r],t[o]];if(!i.roomLeft||!s.roomLeft||i.roomLeft===s.roomLeft)continue;let a=Ur(i.a,i.b),c=Ur(s.a,s.b);if(a<e||c<e)continue;let[l,u]=[(i.b[0]-i.a[0])/a,(i.b[1]-i.a[1])/a],[d,h]=[(s.b[0]-s.a[0])/c,(s.b[1]-s.a[1])/c];if(Math.abs(l*h-u*d)>.02)continue;let f=(s.a[0]-i.a[0])*l+(s.a[1]-i.a[1])*u,p=(s.b[0]-i.a[0])*l+(s.b[1]-i.a[1])*u;if(Math.min(a,Math.max(f,p))-Math.max(0,Math.min(f,p))<e)continue;let _=-(s.a[0]-i.a[0])*u+(s.a[1]-i.a[1])*l,m=l*d+u*h>0,[b,v]=m?[_-s.right,_+s.left]:[_-s.left,_+s.right];Math.min(i.left,v)-Math.max(-i.right,b)>.01&&n.push([i.roomLeft,s.roomLeft])}return n}var N=(t,e)=>[t[0]-e[0],t[1]-e[1]],Ge=(t,e)=>[t[0]+e[0],t[1]+e[1]],Ie=(t,e)=>[t[0]*e,t[1]*e],j=(t,e)=>t[0]*e[0]+t[1]*e[1],ye=(t,e)=>t[0]*e[1]-t[1]*e[0],ie=t=>Math.hypot(t[0],t[1]),xe=t=>{let e=ie(t)||1;return[t[0]/e,t[1]/e]},Ka=t=>[-t[1],t[0]],Ga=t=>[t[1],-t[0]];var Sw=.05,Mw=.2,Ew=.6,Rw=.6,wh=.05;function kh(t){let e=[];return t.forEach((n,r)=>{let o=n.points;if(o.length<3)return;let i=pe(o)>=0;o.forEach((s,a)=>{let c=o[(a+1)%o.length],l=ie(N(c,s));if(l<.05)return;let u=[(c[0]-s[0])/l,(c[1]-s[1])/l],d=i?[u[1],-u[0]]:[-u[1],u[0]];(u[1]<-1e-9||Math.abs(u[1])<=1e-9&&u[0]<0)&&(u=[-u[0],-u[1]]);let h=[-u[1],u[0]],[f,p]=[j(s,u),j(c,u)],_=o.map(m=>j(m,h));e.push({room:r,index:a,dir:u,normal:h,offset:j(s,h),outside:j(d,h)>0?1:-1,from:Math.min(f,p),to:Math.max(f,p),reach:[Math.min(..._),Math.max(..._)]})})}),e}function vh(t,e){return t.outside===1?t.reach[0]<e-wh:t.reach[1]>e+wh}function xh(t,e,n,r,o=Sw){if(t.room===e.room||Math.abs(ye(t.dir,e.dir))>o||t.outside===e.outside)return null;let i=(e.offset-t.offset)*t.outside;return i>n||i<-r||Math.abs(i)<1e-4||i<0&&(!vh(t,e.offset)||!vh(e,t.offset))||Math.min(t.to,e.to)-Math.max(t.from,e.from)<Mw?null:i}var ja=t=>Math.round(t*1e3)/1e3;function $h(t,e=.6,n=Rw){let r=kh(t),o=r.map((m,b)=>b),i=m=>o[m]===m?m:o[m]=i(o[m]),s=[],a=new Set,c=[];for(let m=0;m<r.length;m++)for(let b=m+1;b<r.length;b++){let v=xh(r[m],r[b],e,n);v!==null&&c.push([m,b,v])}c.sort((m,b)=>Math.abs(m[2])-Math.abs(b[2]));let l=new Map(r.map((m,b)=>[b,[b]])),u=(m,b)=>m.some(v=>b.some(w=>r[v].room===r[w].room&&Math.abs(r[v].offset-r[w].offset)>=.002));for(let[m,b,v]of c){let[w,k]=[i(m),i(b)];if(w!==k){if(u(l.get(w),l.get(k)))continue;o[w]=k,l.set(k,[...l.get(k),...l.get(w)]),l.delete(w)}s.push(ja(v)),a.add(m).add(b)}let d=new Map(r.map((m,b)=>[`${m.room}:${m.index}`,b]));for(let m=a.size>0;m;)m=!1,r.forEach((b,v)=>{let w=d.get(`${b.room}:${(b.index+1)%t[b.room].points.length}`);if(w===void 0||w===v)return;let k=r[w];!(Math.abs(ye(b.dir,k.dir))<1e-6&&Math.abs(b.offset-k.offset)<.002&&b.outside===k.outside)||a.has(v)===a.has(w)||(a.add(v).add(w),m=!0)});r.forEach((m,b)=>{let v=d.get(`${m.room}:${(m.index+1)%t[m.room].points.length}`);if(v===void 0||v===b||!a.has(b)||!a.has(v))return;let w=r[v];Math.abs(ye(m.dir,w.dir))<1e-6&&Math.abs(m.offset-w.offset)<.002&&m.outside===w.outside&&(o[i(b)]=i(v))});let h=()=>t.map(m=>({...m,points:m.points.map(b=>[b[0],b[1]])}));if(s.length===0)return{rooms:h(),gaps:s};let f=new Map;for(let m of a)f.set(i(m),[...f.get(i(m))??[],m]);let p=t.map(m=>m.points.map(()=>new Map));for(let[m,b]of f){let v=new Map(b.map(k=>[`${r[k].room}:${Math.round(r[k].offset*500)}`,r[k].offset])),w=[...v.values()].reduce((k,x)=>k+x,0)/v.size;for(let k of b){let x=r[k],S=[x.normal[0]*(w-x.offset),x.normal[1]*(w-x.offset)];p[x.room][x.index].set(m,S),p[x.room][(x.index+1)%t[x.room].points.length].set(m,S)}}return{rooms:t.map((m,b)=>({...m,points:m.points.map((v,w)=>{let k=[...p[b][w].values()].reduce((x,S)=>[x[0]+S[0],x[1]+S[1]],[v[0],v[1]]);return[ja(k[0]),ja(k[1])]})})),gaps:s}}function Sh(t){let e=t.filter(n=>n>.04).sort((n,r)=>n-r);return e.length===0?null:Math.min(.5,Math.max(.08,Math.round(e[Math.floor(e.length/2)]*100)/100))}function Mh(t,e=Ew,n=.01){let r=kh(t),o=[];for(let i=0;i<r.length;i++)for(let s=i+1;s<r.length;s++){let[a,c]=[r[i],r[s]],l=xh(a,c,e,0,.02);l===null||l<n||o.push({a:{room:a.room,edge:a.index},b:{room:c.room,edge:c.index},dir:a.dir,normal:a.normal,offsetA:a.offset,offsetB:c.offset,gap:l,from:Math.max(a.from,c.from),to:Math.min(a.to,c.to)})}return o.sort((i,s)=>i.gap-s.gap)}var Eh=[.06,.15,.3],Aw=.6,Fw=200,qr=(t,e)=>t[0]*e[1]-t[1]*e[0],Xn=(t,e)=>[t[0]-e[0],t[1]-e[1]];function zw(t){let e=0;for(let n=0;n<t.length;n++)e+=qr(t[n],t[(n+1)%t.length]);return e/2}function Tw(t,e,n,r,o){let i=[],s=Xn(e,t),a=Math.hypot(s[0],s[1]);if(a<1e-9)return i;let c=d=>{let h=((d[0]-t[0])*s[0]+(d[1]-t[1])*s[1])/(a*a),f=[t[0]+s[0]*h,t[1]+s[1]*h];return{t:h,dist:Math.hypot(d[0]-f[0],d[1]-f[1])}};for(let d of[n,r]){let{t:h,dist:f}=c(d);f<=o&&h*a>o&&(1-h)*a>o&&i.push(h)}let l=Xn(r,n),u=qr(s,l);if(Math.abs(u)>1e-9){let d=qr(Xn(n,t),l)/u,h=qr(Xn(n,t),s)/u;d*a>o&&(1-d)*a>o&&h>=0&&h<=1&&i.push(d)}return i}function Pw(t,e){let n=[],r=s=>{let a=n.findIndex(c=>Math.hypot(c[0]-s[0],c[1]-s[1])<=e);return a>=0?a:(n.push(s),n.length-1)},o=new Map,i=(s,a)=>{s!==a&&((o.get(s)??o.set(s,new Set).get(s)).add(a),(o.get(a)??o.set(a,new Set).get(a)).add(s))};t.forEach(([s,a],c)=>{let l=new Set([0,1]);t.forEach(([d,h],f)=>{if(c!==f)for(let p of Tw(s,a,d,h,e))l.add(Math.round(p*1e6)/1e6)});let u=[...l].sort((d,h)=>d-h).map(d=>[s[0]+(a[0]-s[0])*d,s[1]+(a[1]-s[1])*d]);for(let d=0;d+1<u.length;d++)i(r(u[d]),r(u[d+1]))});for(let s=!0;s;){s=!1;for(let[a,c]of o)if(c.size<2){for(let l of c)o.get(l)?.delete(a);o.delete(a),s=!0}}return{points:n,next:o}}function Iw(t){let e=(o,i)=>Math.atan2(t.points[i][1]-t.points[o][1],t.points[i][0]-t.points[o][0]),n=new Set,r=[];for(let[o,i]of t.next)for(let s of i){if(n.has(`${o}>${s}`))continue;let a=[],c=o,l=s,u=!0;for(;!n.has(`${c}>${l}`);){if(n.add(`${c}>${l}`),a.push(c),a.length>2e3){u=!1;break}let d=e(l,c),h=-1,f=1/0;for(let p of t.next.get(l)??[]){if(p===c&&(t.next.get(l)?.size??0)>1)continue;let _=d-e(l,p);for(;_<=1e-9;)_+=2*Math.PI;_<f&&(f=_,h=p)}if(h<0){u=!1;break}c=l,l=h}u&&a.length>=3&&r.push(a.map(d=>t.points[d]))}return r}function Ow(t){return t.filter((n,r)=>{let o=t[(r-1+t.length)%t.length],i=t[(r+1)%t.length];return Math.abs(qr(Xn(n,o),Xn(i,n)))>.001}).map(([n,r])=>[Math.round(n*1e3)/1e3,Math.round(r*1e3)/1e3])}function Dw(t){let e=t.map(r=>r[1]),n=(Math.min(...e)+Math.max(...e))/2;for(let r of[0,.13,-.13,.31,-.31]){let o=[];for(let a=0;a<t.length;a++){let[c,l]=t[a],[u,d]=t[(a+1)%t.length];l>n+r!=d>n+r&&o.push(c+(n+r-l)/(d-l)*(u-c))}o.sort((a,c)=>a-c);let i=null,s=0;for(let a=0;a+1<o.length;a+=2)o[a+1]-o[a]>s&&([s,i]=[o[a+1]-o[a],[(o[a]+o[a+1])/2,n+r]]);if(i&&W(i,t))return i}return null}function Ua(t){for(let e of Eh){let n=Ah(t,e,!1);if(n.length)return n}return[]}function Rh(t){for(let e of Eh){let n=Ah(t,e,!0);if(n.length)return n.length}return 0}function Ah(t,e,n){let r=[];for(let i of t.walls??[])r.push([i.a,i.b]);for(let i of t.rooms)i.points.forEach((s,a)=>r.push([s,i.points[(a+1)%i.points.length]]));if(!t.walls?.length)return[];let o=[];for(let i of Iw(Pw(r,e))){if(zw(i)<Aw)continue;let s=Ow(i);if(s.length<3||s.length>Fw)continue;let a=Dw(s);!a||t.rooms.some(l=>l.points.length>=3&&W(a,l.points))!==n||o.push(s)}return o}function Fh(t){let e=t.heightEnd!==void 0;return{...t,a:t.b,b:t.a,left:t.right,right:t.left,roomLeft:t.roomRight,roomRight:t.roomLeft,height:e?t.heightEnd:t.height,heightEnd:e?t.height:void 0,...t.bottom?{bottom:[t.bottom[1],t.bottom[0]]}:{}}}function Lw(t,e){let n=t.map(r=>({...r}));for(let r of e){let o=n.find(i=>i.room_id===r.room_id&&i.edge===r.edge&&(Math.abs(i.t1-r.t0)<1e-6||Math.abs(r.t1-i.t0)<1e-6));o?(o.t0=Math.min(o.t0,r.t0),o.t1=Math.max(o.t1,r.t1)):n.push({...r})}return n}function Hw(t,e,n){if(t.a===e.b)return!1;let r=xe(N(n[t.b],n[t.a])),o=xe(N(n[e.b],n[e.a]));return Math.abs(ye(r,o))>1e-6||j(r,o)<=0||t.free||e.free||t.heightEnd!==void 0||e.heightEnd!==void 0?!1:t.height===e.height&&t.exterior===e.exterior&&!!t.between==!!e.between&&t.roomLeft===e.roomLeft&&t.roomRight===e.roomRight&&Math.abs(t.left-e.left)<=1e-9&&Math.abs(t.right-e.right)<=1e-9}function zh(t,e,n=new Set){let r=t.slice();for(;;){let o=new Map;r.forEach((s,a)=>{for(let c of[s.a,s.b])o.set(c,[...o.get(c)??[],a])});let i=null;for(let[s,a]of o){if(a.length!==2||n.has(s))continue;let c=r[a[0]].b===s?r[a[0]]:Fh(r[a[0]]),l=r[a[1]].a===s?r[a[1]]:Fh(r[a[1]]);if(!Hw(c,l,e))continue;let u={...c,b:l.b,sources:Lw(c.sources,l.sources)};i=[...r.filter((d,h)=>h!==a[0]&&h!==a[1]),u];break}if(!i)return r;r=i}}function Th(t,e){let n=new Map;t.forEach((o,i)=>{let s=xe(N(e[o.b],e[o.a])),a=[[o.a,{key:`${i}:a`,d:s,left:o.left,right:o.right,angle:Math.atan2(s[1],s[0])}],[o.b,{key:`${i}:b`,d:Ie(s,-1),left:o.right,right:o.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[c,l]of a)n.set(c,[...n.get(c)??[],l])});let r=new Map;for(let[o,i]of n){let s=e[o];i.sort((c,l)=>c.angle-l.angle);for(let c of i)r.set(c.key,{left:Ge(s,Ie(Ka(c.d),c.left)),right:Ge(s,Ie(Ga(c.d),c.right))});if(i.length<2)continue;let a=4*Math.max(...i.map(c=>Math.max(c.left,c.right)))+1e-9;i.forEach((c,l)=>{let u=i[(l+1)%i.length],d=Ge(s,Ie(Ka(c.d),c.left)),h=Ge(s,Ie(Ga(u.d),u.right)),f=ye(c.d,u.d);if(Math.abs(f)<1e-4)return;let p=Ge(d,Ie(c.d,ye(N(h,d),u.d)/f));ie(N(p,s))>a||(r.get(c.key).left=p,r.get(u.key).right=p)})}return r}function Ph(t,e){let n=t.filter((r,o)=>ie(N(r,t[(o+1)%t.length]))>e);for(;;){if(n.length<=3)return n;let r=n.findIndex((o,i)=>{let s=n[(i+n.length-1)%n.length],a=n[(i+1)%n.length],[c,l]=[N(o,s),N(a,o)];return Math.abs(ye(xe(c),xe(l)))<1e-7&&j(c,l)>0});if(r===-1)return n;n=n.filter((o,i)=>i!==r)}}function Cw(t){let e=[];return{points:e,idOf(n){let r=e.findIndex(o=>Math.abs(o[0]-n[0])<=t&&Math.abs(o[1]-n[1])<=t);return r>=0?r:(e.push([n[0],n[1]]),e.length-1)}}}function Ww(t,e){let n=[];for(let r of t){let o=r.points;if(o.length<3||Math.abs(pe(o))<1e-6)continue;let i=pe(o)>0,s=o.map(a=>e.idOf(a));s.forEach((a,c)=>{let l=s[(c+1)%s.length];a!==l&&n.push(i?{u:a,v:l,room:r.id,edge:c,forward:!0}:{u:l,v:a,room:r.id,edge:c,forward:!1})})}return n}function Ih(t,e,n){let r=[];for(let o of t){let[i,s]=[e[o.u],e[o.v]],a=N(s,i),c=ie(a),l=Ie(a,1/c),u=e.map((h,f)=>({id:f,rel:N(h,i)})).filter(({id:h,rel:f})=>h!==o.u&&h!==o.v&&j(f,l)>n&&j(f,l)<c-n&&Math.abs(ye(l,f))<=n).map(({id:h,rel:f})=>({t:j(f,l),id:h})).sort((h,f)=>h.t-f.t),d=[{t:0,id:o.u},...u,{t:c,id:o.v}];for(let h=0;h+1<d.length;h++){let[f,p]=[d[h],d[h+1]];r.push({u:f.id,v:p.id,room:o.room,edge:o.edge,t0:o.forward?f.t:c-p.t,t1:o.forward?p.t:c-f.t,forward:o.forward})}}return r}var Oi=t=>({room_id:t.room,edge:t.edge,t0:t.t0,t1:t.t1});function Vw(t,e){let n=new Map(t.map(a=>[a.id,a])),r=new Map;for(let a of e){let c=`${a.room}:${a.edge}`;r.set(c,[...r.get(c)??[],a.t0].sort((l,u)=>l-u))}let o=a=>{let c=n.get(a.room)?.wall_heights?.[a.edge];return Array.isArray(c)?c[(r.get(`${a.room}:${a.edge}`)??[]).indexOf(a.t0)]??null:c},i=a=>{let c=n.get(a.room),[l,u]=[c?.wall_heights?.[a.edge],c?.wall_slopes?.[a.edge]];if(!c||typeof l!="number"||typeof u!="number"||l<=0||u<=0)return null;let[d,h]=[c.points[a.edge],c.points[(a.edge+1)%c.points.length]];return{from:l,to:u,length:Math.hypot(h[0]-d[0],h[1]-d[1])}},s=a=>{let c=i(a);if(!c||c.length<1e-9){let u=o(a);return typeof u=="number"&&u>0?[u,u]:[null,null]}let l=u=>c.from+(c.to-c.from)*u/c.length;return a.forward?[l(a.t0),l(a.t1)]:[l(a.t1),l(a.t0)]};return{heightsOf(a){let[c,l]=[1/0,1/0];for(let d of a){let[h,f]=s(d),[p,_]=d===a[0]?[h,f]:[f,h];p!==null&&(c=Math.min(c,p)),_!==null&&(l=Math.min(l,_))}let u=a.map(d=>n.get(d.room)?.ceiling);if(u.every(d=>typeof d=="number"&&d>0)){let d=Math.max(...u);c===1/0&&(c=d),l===1/0&&(l=d)}return{...c<1/0?{a:c}:{},...l<1/0?{b:l}:{}}},thicknessOf(a){let c=a.map(l=>{let u=n.get(l.room)?.wall_thickness?.[l.edge];return Array.isArray(u)?u[(r.get(`${l.room}:${l.edge}`)??[]).indexOf(l.t0)]:u}).filter(l=>typeof l=="number"&&l>0);return c.length?Math.max(...c):void 0},hasNoWall:a=>a.some(c=>o(c)===0)}}function Nw(t){let e=typeof t.bottom=="number"&&t.bottom>0?t.bottom:0,n=typeof t.bottom_end=="number"&&t.bottom_end>=0?t.bottom_end:e;return e>0||n>0?{bottom:[e,n]}:{}}function Za(t){let e=n=>Math.round(n*1e6)/1e6;return t.a===void 0||t.b===void 0?t.a!==void 0?{height:e(t.a)}:t.b!==void 0?{height:e(t.b)}:{}:Math.abs(t.a-t.b)<1e-6?{height:e(t.a)}:{height:e(t.a),heightEnd:e(t.b)}}function Bw(t,e,n,r,o){let i=new Map;for(let c of t){if(o.has(c))continue;let l=c.u<c.v?`${c.u}-${c.v}`:`${c.v}-${c.u}`;i.set(l,[...i.get(l)??[],c])}let s=[],a=[];for(let c of i.values()){let l=c[0],u=c.find(h=>h!==l&&h.u===l.v&&h.v===l.u&&h.room!==l.room);for(let h of c)h!==l&&h!==u&&h.room!==l.room&&r.push(`overlap:${l.room}:${h.room}`);let d=u?[l,u]:[l];if(e.hasNoWall(d)){u&&a.push([l.room,u.room]);continue}if(u){let h=e.thicknessOf(d)??n.interior;s.push({a:l.u,b:l.v,left:h/2,right:h/2,exterior:!1,roomLeft:l.room,roomRight:u.room,sources:d.map(Oi),...Za(e.heightsOf(d))})}else s.push({a:l.u,b:l.v,left:0,right:e.thicknessOf(d)??n.exterior,exterior:!0,roomLeft:l.room,roomRight:null,sources:[Oi(l)],...Za(e.heightsOf(d))})}return{drafts:s,open:a}}function Kw(t,e){let n=i=>xe(N(e[i.b],e[i.a])),r=t.filter(i=>!i.exterior&&!i.free),o=new Map;for(let i of r){if(o.has(i))continue;let s=[i];o.set(i,s);for(let a=0;a<s.length;a++){let c=s[a];for(let l of r){if(o.has(l))continue;(l.a===c.a||l.a===c.b||l.b===c.a||l.b===c.b)&&Math.abs(ye(n(c),n(l)))<1e-6&&(s.push(l),o.set(l,s))}}}for(let i of new Set(o.values())){let s=n(i[0]),a=new Map;for(let u of i)for(let d of[u.a,u.b])a.set(d,(a.get(d)??0)+1);let c=new Set;for(let[u,d]of a)if(d===1)for(let h of t){if(!h.exterior||h.free||h.a!==u&&h.b!==u)continue;let f=n(h);Math.abs(ye(s,f))>1e-6||c.add(j(s,f)>0?"left":"right")}if(c.size!==1)continue;let l=[...c][0];for(let u of i){let d=u.left+u.right,h=j(n(u),s)>0,f=l==="left"===h;[u.left,u.right]=f?[0,d]:[d,0]}}}var Gw=(t,e)=>{let n=i=>Math.round(i*100),[r,o]=t[0]<e[0]||t[0]===e[0]&&t[1]<=e[1]?[t,e]:[e,t];return`w_${n(r[0])}_${n(r[1])}_${n(o[0])}_${n(o[1])}`},qa=(t,e,n,r)=>{let[o,i]=[t.points[e],t.points[(e+1)%t.points.length]],s=xe(N(i,o)),a=(r-j(o,n))/j(s,n);return[o[0]+s[0]*a,o[1]+s[1]*a]};function Ya(t,e,n,r,o,i){return t.filter(s=>{if(s.room!==n.id||s.edge!==r)return!1;let[a,c]=[j(e[s.u],o.dir),j(e[s.v],o.dir)];return Math.min(a,c)>=o.from-i&&Math.max(a,c)<=o.to+i})}function jw(t,e,n,r,o){for(let s of o)for(let a of[s.from,s.to])for(let c of[s.a,s.b])e.idOf(qa(r[c.room],c.edge,s.dir,a));let i=Ih(t,e.points,n);for(let s=0;s<6&&o.length;s++){let a=e.points.length;for(let c of o){let[l,u]=[r[c.a.room],r[c.b.room]],d=(p,_)=>Ya(i,e.points,p,_,c,n).flatMap(m=>[j(e.points[m.u],c.dir),j(e.points[m.v],c.dir)]),[h,f]=[d(l,c.a.edge),d(u,c.b.edge)];for(let p of h)p>c.from+n&&p<c.to-n&&e.idOf(qa(u,c.b.edge,c.dir,p));for(let p of f)p>c.from+n&&p<c.to-n&&e.idOf(qa(l,c.a.edge,c.dir,p))}if(e.points.length===a)break;i=Ih(t,e.points,n)}return i}function Oh(t,e,n){let[r,o]=[t.points[e],t.points[(e+1)%t.points.length]];return Math.abs(ye(xe(N(o,r)),N(n,r)))}function Uw(t,e,n,r,o,i,s){let a=[],c=[];for(let l of t){let[u,d]=[e[l.a.room],e[l.b.room]],h=Ya(n,r,u,l.a.edge,l,i).filter(p=>!s.has(p)),f=Ya(n,r,d,l.b.edge,l,i).filter(p=>!s.has(p));for(let p of h){let _=[j(r[p.u],l.dir),j(r[p.v],l.dir)].sort((v,w)=>v-w),m=f.find(v=>{let w=[j(r[v.u],l.dir),j(r[v.v],l.dir)].sort((k,x)=>k-x);return!s.has(v)&&Math.abs(w[0]-_[0])<=i&&Math.abs(w[1]-_[1])<=i});if(!m)continue;if(s.add(p),s.add(m),o.hasNoWall([p,m])){c.push([p.room,m.room]);continue}let b=(Oh(d,l.b.edge,r[p.u])+Oh(d,l.b.edge,r[p.v]))/2;a.push({a:p.u,b:p.v,left:0,right:b,exterior:!1,between:!0,roomLeft:p.room,roomRight:m.room,sources:[Oi(p),Oi(m)],...Za(o.heightsOf([p,m]))})}}return{drafts:a,open:c}}function ve(t){return{exterior:t.wall_exterior,interior:t.wall_interior,...t.rooms_as_drawn?{asDrawn:!0}:{}}}function Di(t,e){return me(t.rooms,ve(e),t.walls??[]).walls}function me(t,e,n=[]){let r=e.eps??.005,o=[],i=Cw(r),s=Ww(t,i),a=n.filter(x=>Math.hypot(x.b[0]-x.a[0],x.b[1]-x.a[1])>.05),c=a.map(x=>[i.idOf(x.a),i.idOf(x.b)]),l=new Set;for(let x of t){let S=x.points;S.length<3||(x.wall_splits??[]).forEach(($,E)=>{if(!$||E>=S.length)return;let z=S[E],A=N(S[(E+1)%S.length],z),P=ie(A);for(let L of $)L>r&&L<P-r&&l.add(i.idOf(Ge(z,Ie(A,L/P))))})}let u=e.asDrawn?Mh(t):[],d=jw(s,i,r,t,u),h=Vw(t,d),f=new Set,p=u.length?Uw(u,t,d,i.points,h,r,f):{drafts:[],open:[]},{drafts:_,open:m}=Bw(d,h,e,o,f);Kw(_,i.points),_.push(...p.drafts),m.push(...p.open);let b=_;a.forEach((x,S)=>{let[$,E]=c[S];if($===E)return;let z=[(x.a[0]+x.b[0])/2,(x.a[1]+x.b[1])/2],A=t.find(L=>L.points.length>=3&&W(z,L.points))?.id??null,P=(x.thickness??e.interior)/2;b.push({free:x.id,a:$,b:E,left:P,right:P,exterior:!1,roomLeft:A,roomRight:A,sources:[],height:typeof x.height=="number"&&x.height>0?x.height:void 0,...typeof x.height=="number"&&x.height>0&&typeof x.height_end=="number"&&x.height_end>0&&Math.abs(x.height_end-x.height)>1e-6?{heightEnd:x.height_end}:{},...Nw(x)})});let v=zh(b,i.points,l),w=Th(v,i.points);return{walls:v.map((x,S)=>{let[$,E]=[i.points[x.a],i.points[x.b]],[z,A]=[w.get(`${S}:a`),w.get(`${S}:b`)],P=Ph([z.right,A.left,E,A.right,z.left,$],1e-6);return{id:Gw($,E),a:[$[0],$[1]],b:[E[0],E[1]],left:x.left,right:x.right,exterior:x.exterior,roomLeft:x.roomLeft,roomRight:x.roomRight,sources:x.sources,footprint:P,...x.free?{free:x.free}:{},...x.height!==void 0?{height:x.height}:{},...x.heightEnd!==void 0?{heightEnd:x.heightEnd}:{},...x.bottom?{bottom:x.bottom}:{},...x.between?{between:!0}:{}}}),warnings:[...new Set(o)],open:m}}function Qe(t,e,n){let r=t.points[e];return Ge(r,Ie(xe(N(t.points[(e+1)%t.points.length],r)),n))}function $e(t,e,n){if(t.wall){let o=n.find(a=>a.id===t.wall);if(!o||Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1])<.05)return null;let i=xe(N(o.b,o.a));return{room:{id:t.room_id,name:"",area_id:null,points:[o.a,o.b,Ge(o.a,[-i[1],i[0]])]},edge:0}}let r=e.find(o=>o.id===t.room_id);return r&&t.edge<r.points.length?{room:r,edge:t.edge}:null}var Dh=(t,e)=>j(N(e,t.a),xe(N(t.b,t.a)));function mt(t,e,n){if(!e.wall)return Yw(t,n.room,n.edge,e.offset);let r=t.find(o=>o.free===e.wall);return r?{wall:r,s:Dh(r,Qe(n.room,0,e.offset))}:null}function Li(t,e,n,r){let o=xe(N(e.b,e.a)),i=[-o[1],o[0]],s=Ge(e.a,Ie(o,n)),a=Ge(e.a,Ie(o,r)),c=[];for(let l of t){if(l===e)continue;let u=ie(N(l.b,l.a));if(u<.05)continue;let d=Ie(N(l.b,l.a),1/u);if(Math.abs(ye(o,d))>.01)continue;let h=j(N(l.a,e.a),i),p=j(o,d)>0?[h-l.right,h+l.left]:[h-l.left,h+l.right];if(p[0]>e.left+.02||p[1]<-e.right-.02)continue;let _=j(N(s,l.a),d),m=j(N(a,l.a),d),[b,v]=[Math.max(0,Math.min(_,m)),Math.min(u,Math.max(_,m))];v-b>.05&&c.push({wall:l,s0:b,s1:v,band:p})}return c}function qw(t,e,n=!0){let r=u=>ie(N(u.b,u.a)),o=xe(N(e.b,e.a)),i=[-o[1],o[0]],s=u=>j(N(u,e.a),o),a=t.filter(u=>u!==e&&!u.between&&u.exterior===e.exterior&&!!u.free==!!e.free&&r(u)>.05&&Math.abs(ye(o,xe(N(u.b,u.a))))<.01&&Math.abs(j(N(u.a,e.a),i))<.03),c=[{wall:e,from:0,dir:1}],l=new Set;for(let u of[1,-1]){let d=u>0?r(e):0;for(let h=0;h<16;h++){let f=a.find(b=>!l.has(b)&&[b.a,b.b].some(v=>Math.abs(s(v)-d)<.03)&&[b.a,b.b].some(v=>(s(v)-d)*u>.05));if(!f)break;let p=Ge(e.a,Ie(o,d));if(!n&&t.some(b=>b!==e&&b!==f&&!l.has(b)&&[b.a,b.b].some(v=>ie(N(v,p))<.03)))break;l.add(f);let[_,m]=[s(f.a),s(f.b)];c.push({wall:f,from:_,dir:m>=_?1:-1}),d=u>0?Math.max(_,m):Math.min(_,m)}}return c}var Zw=(t,e)=>t.type==="window"&&e.exterior;function Jn(t,e,n){let r=mt(t,e,n);if(!r)return null;let o=n.room.points,[i,s]=[o[n.edge],o[(n.edge+1)%o.length]],a=ie(N(s,i))||1,l=qw(t,r.wall,Zw(e,r.wall)).flatMap(v=>[v.from,v.from+v.dir*ie(N(v.wall.b,v.wall.a))]),[u,d]=[Math.min(...l),Math.max(...l)],h=Math.min(e.width,d-u)/2,f=e.wall?1:j(xe(N(s,i)),xe(N(r.wall.b,r.wall.a))),[p,_]=[e.offset+(u+h-r.s)*Math.sign(f),e.offset+(d-h-r.s)*Math.sign(f)].sort((v,w)=>v-w),m=Math.min(e.width,a)/2,b=v=>Math.round(v*1e3)/1e3;return[b(Math.max(0,Math.min(p,m))),b(Math.min(a,Math.max(_,a-m)))]}function Yw(t,e,n,r){for(let o of t)if(o.sources.some(s=>s.room_id===e.id&&s.edge===n&&r>=s.t0-1e-6&&r<=s.t1+1e-6))return{wall:o,s:Dh(o,Qe(e,n,r))};return null}function Lh(t,e){let n=t.points.map(f=>f[0]),r=t.points.map(f=>f[1]);if(t.points.length!==4||new Set(n.map(f=>f.toFixed(3))).size!==2||new Set(r.map(f=>f.toFixed(3))).size!==2)return null;let[o,i,s,a]=[Math.min(...n),Math.max(...n),Math.min(...r),Math.max(...r)],c=f=>Math.max(0,...e.filter(p=>!p.between&&(p.roomLeft===t.id||p.roomRight===t.id)&&f(p)).map(p=>p.roomLeft===t.id?p.left:p.right)),l=(f,p)=>Math.abs(f-p)<.001,u=(f,p,_)=>l(f.a[p],_)&&l(f.b[p],_),d=i-o-c(f=>u(f,0,o))-c(f=>u(f,0,i)),h=a-s-c(f=>u(f,1,s))-c(f=>u(f,1,a));return[Math.round(d*1e3)/1e3,Math.round(h*1e3)/1e3]}var Zr=.25,Hh=t=>Math.round(t*1e3)/1e3,Ch=(t,e,n)=>t.rooms.find(r=>r.points.length>=3&&W([e,n],r.points));function Ja(t,e,n,r,o){let i=Ch(t,e,n);if(!i)return[r,o];let s=(a,c)=>W([a,c],i.points);return s(r,o)?[r,o]:s(r,n)?[r,n]:s(e,o)?[e,o]:[e,n]}var Xa=(t,e)=>Math.abs((t-e+540)%360-180);function Hi(t,e,n,r=Zr){let o=Ci(t,e,n,r);return o&&{x:o.x,z:o.z,rotation:o.rotation}}function Ci(t,e,n,r=Zr,o=Di(t,n)){let i=Ch(t,e.x,e.z);if(!i)return null;let s=null;for(let a of o){if(a.bottom||a.roomLeft!==i.id&&a.roomRight!==i.id)continue;let c=ie(N(a.b,a.a));if(c<.3)continue;let l=[(a.b[0]-a.a[0])/c,(a.b[1]-a.a[1])/c],u=j(N([e.x,e.z],a.a),l);if(u<0||u>c)continue;let d=[-l[1],l[0]],h=j(N([e.x,e.z],a.a),d),f=a.roomLeft===i.id&&(a.roomRight!==i.id||h>=0),p=f?d:[-d[0],-d[1]],_=(f?h:-h)-(f?a.left:a.right),m=Math.atan2(-p[0],p[1])*180/Math.PI,v=[{rotation:m,extent:e.d/2},{rotation:m+90,extent:e.w/2},{rotation:m-90,extent:e.w/2}].reduce((k,x)=>Xa(e.rotation,x.rotation)<Xa(e.rotation,k.rotation)?x:k);if(Xa(e.rotation,v.rotation)>50)continue;let w=_-v.extent;Math.abs(w)>r||s&&Math.abs(w)>=Math.abs(s.gap)||(s={x:Hh(e.x-p[0]*w),z:Hh(e.z-p[1]*w),rotation:(Math.round(v.rotation)%360+360)%360,normal:p,gap:w})}return s&&{x:s.x,z:s.z,rotation:s.rotation,normal:s.normal}}var Xw=2,Jw=.3,Wh=Math.sin(.5*Math.PI/180),Qa=t=>Math.round(t*1e3)/1e3;function Vh(t){let e=Math.round(t.rotation/90);return Math.abs(t.rotation-e*90)>.5?null:Math.abs(e)%2===0?[t.w/2,t.d/2]:[t.d/2,t.w/2]}function el(t){let e=ie(t);return Math.abs(t[1])<=Wh*e?"x":Math.abs(t[0])<=Wh*e?"z":null}var Nh=(t,e)=>!Vr.has(e.type)&&Ze(t,e)-pi(t,e.x,e.z)<.05;function Qw(t,e){let n=[];for(let i of t){if(i.bottom)continue;let s=ie(N(i.b,i.a));if(s<1e-6)continue;let a=[-(i.b[1]-i.a[1])/s,(i.b[0]-i.a[0])/s];for(let[c,l,u]of[[1,i.left,i.roomLeft],[-1,i.right,i.roomRight]]){if(u!==e.id)continue;let d=[a[0]*c,a[1]*c],h=el(d);if(!h)continue;let f=h==="x"?0:1,p=i.footprint.filter(b=>Math.abs(j(N(b,i.a),d)-l)<1e-4);if(p.length<2)continue;let _=p.map(b=>b[1-f]),m=p.reduce((b,v)=>b+v[f],0)/p.length;n.push({across:h,at:m,lo:Math.min(..._),hi:Math.max(..._),looks:d[f]>0?1:-1})}}let r=i=>`${i.across}${i.looks}${Math.round(i.at*1e3)}`;n.sort((i,s)=>r(i).localeCompare(r(s))||i.lo-s.lo);let o=[];for(let i of n){let s=o.at(-1);s&&r(s)===r(i)&&i.lo<=s.hi+.01?s.hi=Math.max(s.hi,i.hi):o.push({...i})}return o}function Bh(t,e,n,r,o,i){let s=Di(t,i),a=(m,b)=>Qa(Math.round((m-b)/r)*r+b),c=()=>{let m={...e,x:a(n[0],0),z:a(n[1],0)},b=Ci(t,m,i,Zr,s);return{x:b?.x??m.x,z:b?.z??m.z,rotation:b?.rotation??e.rotation,guides:{}}},l=t.rooms.find(m=>m.points.length>=3&&W(n,m.points)),u=Ci(t,{...e,x:n[0],z:n[1]},i,Zr,s),d=u?.rotation??e.rotation,h=Vh({...e,rotation:d});if(!l||!h||!Nh(t,e)||u&&!el(u.normal))return c();let f=t.furniture.filter(m=>m.id!==e.id&&(!e.group||m.group!==e.group)&&W([m.x,m.z],l.points)&&Nh(t,m)).flatMap(m=>{let b=Vh(m);return b?[{c:[m.x,m.z],h:b}]:[]}).filter(m=>Math.max(Math.abs(m.c[0]-n[0])-m.h[0]-h[0],Math.abs(m.c[1]-n[1])-m.h[1]-h[1])<=Xw),p=Qw(s,l),_={x:0,z:0,rotation:d,guides:{}};for(let m of["x","z"]){let[b,v]=m==="x"?[0,1]:[1,0],[w,k,x,S]=[n[b],h[b],n[v],h[v]],$=[];for(let A of f){let[P,L]=[A.c[b]-A.h[b],A.c[b]+A.h[b]];Math.abs(x-A.c[v])<S+A.h[v]+o&&$.push({at:L+k,guide:L},{at:P-k,guide:P}),$.push({at:P+k,guide:P},{at:L-k,guide:L},{at:A.c[b],guide:A.c[b]})}for(let A of p)A.across===m?(w-A.at)*A.looks>0&&x+S>A.lo-o&&x-S<A.hi+o&&$.push({at:A.at+A.looks*k,guide:A.at}):Math.abs(x-A.at)-S<=Jw&&$.push({at:A.lo+k,guide:A.lo},{at:A.hi-k,guide:A.hi});let E=$.filter(A=>Math.abs(A.at-w)<=o);u&&el(u.normal)===m&&E.push({at:u[m]});let z=E.reduce((A,P)=>!A||Math.abs(P.at-w)<Math.abs(A.at-w)?P:A,null);_[m]=z?Qa(z.at):a(w,k),z?.guide!==void 0&&(_.guides[m]=Qa(z.guide))}return _}var Qn=Math.PI/180,gt=t=>Math.tan(Math.min(80,Math.max(0,t))*Qn);function Xr(t){return{x0:Math.min(t.x0,t.x1),x1:Math.max(t.x0,t.x1),z0:Math.min(t.z0,t.z1),z1:Math.max(t.z0,t.z1)}}function Kh(t){if(!t.rotation)return null;let e=t.rotation*Qn;return{cx:(t.x0+t.x1)/2,cz:(t.z0+t.z1)/2,c:Math.cos(e),sn:Math.sin(e)}}function Gh(t,e){let n=Kh(t);if(!n)return e;let[r,o]=[e[0]-n.cx,e[1]-n.cz];return[n.cx+r*n.c-o*n.sn,n.cz+r*n.sn+o*n.c]}function tl(t,e,n){let r=Kh(t);if(!r)return[e,n];let[o,i]=[e-r.cx,n-r.cz];return[r.cx+o*r.c+i*r.sn,r.cz-o*r.sn+i*r.c]}function Jr(t,e=0){let{x0:n,x1:r,z0:o,z1:i}=Xr(t);return[[n-e,o-e],[r+e,o-e],[r+e,i+e],[n-e,i+e]].map(s=>Gh(t,s))}function Re(t){let{x0:e,x1:n,z0:r,z1:o}=Xr(t),i=s=>Gh(t,s);return t.axis==="x"?{u0:e,u1:n,w:o-r,at:(s,a)=>i([s,t.flip?o-a:r+a])}:{u0:r,u1:o,w:n-e,at:(s,a)=>i([t.flip?n-a:e+a,s])}}function bn(t,e,n){let{x0:r,x1:o,z0:i,z1:s}=Xr(t),[a,c]=tl(t,e,n);return t.axis==="x"?[a,t.flip?s-c:c-i]:[c,t.flip?o-a:a-r]}var Yr=Math.tan(30*Qn);function Qr(t,e,n,r,o){let i=Math.min(t*.3,r>1e-6?2.4/r:t*.3),s=Math.min(t*.3,o>1e-6?2.4/o:t*.3),a=e+i*r,c=n+s*o,l=Math.min(t-s,Math.max(i,(c-a+Yr*(t-s+i))/(2*Yr))),u=a+(l-i)*Yr;return{vla:i,vlb:s,yla:a,ylb:c,vr:l,rh:u,y:h=>h<=i?e+h*r:h<=l?a+(h-i)*Yr:h<=t-s?c+(t-s-h)*Yr:n+(t-h)*o}}function Oe(t){let e=Re(t).w,[n,r]=[t.eave_a,t.eave_b],[o,i]=[gt(t.pitch_a),gt(t.pitch_b)];switch(t.shape){case"flat":case"parapet":return{vr:e/2,rh:n,y:()=>n};case"pent":return{vr:e,rh:n+e*o,y:s=>n+s*o};case"mansard":{let s=Qr(e,n,r,o,i);return{vr:s.vr,rh:s.rh,y:s.y}}default:{let s=o+i>1e-6?Math.min(e,Math.max(0,(r-n+e*i)/(o+i))):e/2;return{vr:s,rh:n+s*o,y:a=>a<=s?n+a*o:r+(e-a)*i}}}}var yn=t=>Oe(t).rh;var jh=([t,e])=>{let n=Math.hypot(t,e)||1;return[t/n,e/n]};function e0(t){return t.reduce((e,n,r)=>e+(n[0]*t[(r+1)%t.length][1]-t[(r+1)%t.length][0]*n[1]),0)/2}function Uh(t,e){let n=t.length;if(n<3||Math.abs(e)<1e-9)return t.map(([o,i])=>[o,i]);let r=e0(t)>=0?1:-1;return t.map((o,i)=>{let s=t[(i+n-1)%n],a=t[(i+1)%n],[c,l]=jh([o[0]-s[0],o[1]-s[1]]),[u,d]=jh([a[0]-o[0],a[1]-o[1]]),h=[l*r,-c*r],f=[d*r,-u*r],p=[h[0]+f[0],h[1]+f[1]],_=Math.hypot(p[0],p[1]);if(_<1e-6)return[o[0]+h[0]*e,o[1]+h[1]*e];let m=(p[0]*h[0]+p[1]*h[1])/_,b=Math.min(4,1/Math.max(.25,m));return[o[0]+p[0]/_*e*b,o[1]+p[1]/_*e*b]})}function en(t){let e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e),z0:Math.min(...n),x1:Math.max(...e),z1:Math.max(...n)}}function t0(t){let e=([i,s])=>`${Math.round(i*1e3)}:${Math.round(s*1e3)}`,n=new Map;for(let i of t)for(let s of[i.a,i.b])n.set(e(s),[...n.get(e(s))??[],i]);let r=new Set,o=null;for(let i of t){if(r.has(i))continue;r.add(i);let s=[i.a,i.b],a=i.b;for(;;){let l=(n.get(e(a))??[]).find(u=>!r.has(u));if(!l||(r.add(l),a=e(l.a)===e(a)?l.b:l.a,e(a)===e(s[0])))break;s.push(a)}s.length>=3&&e(a)===e(s[0])&&(!o||Math.abs(Te(s))>Math.abs(Te(o)))&&(o=s)}return o}function nl(t,e,n,r){let o=me(t,{exterior:n,interior:r},e).walls.filter(a=>a.exterior&&!a.free),i=o.length?t0(o.map(a=>({a:a.a,b:a.b}))):null;if(!i)return null;let s=i.filter((a,c)=>{let l=i[(c+i.length-1)%i.length],u=i[(c+1)%i.length];return Math.abs((a[0]-l[0])*(u[1]-a[1])-(a[1]-l[1])*(u[0]-a[0]))>1e-6});return s.length>=3?Uh(s,n):null}function Ot(t,e){let n=Re(t),r=Oe(t),o=n.w,[i,s]=[Math.max(0,e.a),Math.max(0,e.b)],a=n.u0-Math.max(0,e.u0),c=n.u1+Math.max(0,e.u1),l=(b,v)=>[b,v,r.y(v)],u=l(a,-i),d=l(c,-i),h=l(c,o+s),f=l(a,o+s),[p,_]=[gt(t.pitch_a),gt(t.pitch_b)],m=b=>[b,r.vr,r.rh];if(t.ends&&(t.shape==="gable"||t.shape==="hip"||t.shape==="halfhip")){let b=(n.u1-n.u0)/2,v=Math.min(b,Math.min(r.vr,o-r.vr)||o/2),w=Math.min(r.y(0),r.y(o)),k=w+(r.rh-w)*Math.min(.9,Math.max(.2,t.halfhip??.55)),x=p>1e-6?Math.min(r.vr,(k-t.eave_a)/p):r.vr,S=_>1e-6?Math.max(r.vr,o-(k-t.eave_b)/_):r.vr,$=Math.min(b-.1,(r.rh-k)/Math.max(.2,p)),E=[[0,r.y(0)],[r.vr,r.rh],[o,r.y(o)]],z=[[0,r.y(0)],[x,k],[S,k],[o,r.y(o)]],A=(B,_e,ze)=>{if(B==="hip")return{upA:[],upB:[],ridge:m(_e===a?n.u0+v*ze:n.u1-v*ze),profile:null};if(B==="halfhip"){let Vn=m(_e===a?n.u0+$:n.u1-$);return{upA:[[_e,x,k]],upB:[[_e,S,k]],ridge:Vn,profile:z}}return{upA:[],upB:[],ridge:m(_e),profile:E}},P=A(t.ends[0],a,1),L=A(t.ends[1],c,1),V=[[u,d,...L.upA,L.ridge,P.ridge,...[...P.upA].reverse()],[P.ridge,L.ridge,...[...L.upB].reverse(),h,f,...P.upB]],K=[[P.ridge,L.ridge]];for(let[B,_e,ze]of[[P,u,f],[L,d,h]])B.profile===null?(V.push(B===P?[f,u,B.ridge]:[d,h,B.ridge]),K.push([_e,B.ridge],[ze,B.ridge])):B.upA.length&&(V.push(B===P?[B.upB[0],B.upA[0],B.ridge]:[B.upA[0],B.upB[0],B.ridge]),K.push([B.upA[0],B.ridge],[B.upB[0],B.ridge]));let Z=B=>B.profile===null?[]:B.upA.length?[B.upA[0],B.upB[0]]:[B.ridge],Q=[u,d,...Z(L),h,f,...[...Z(P)].reverse()];return{faces:V,rim:Q,ridges:K,gable:E,endProfiles:[P.profile,L.profile]}}switch(t.shape){case"pent":return{faces:[[u,d,h,f]],rim:[u,d,h,f],ridges:[[h,f]],gable:[[0,r.y(0)],[o,r.y(o)]]};case"hip":case"pyramid":{let b=(n.u1-n.u0)/2,v=t.shape==="pyramid"?b:Math.min(b,Math.min(r.vr,o-r.vr)||o/2),w=m(n.u0+v),k=m(n.u1-v);return t.shape==="pyramid"?{faces:[[u,d,w],[d,h,w],[h,f,w],[f,u,w]],rim:[u,d,h,f],ridges:[[u,w],[f,w],[d,w],[h,w]],gable:null}:{faces:[[u,d,k,w],[w,k,h,f],[f,u,w],[d,h,k]],rim:[u,d,h,f],ridges:[[w,k],[u,w],[f,w],[d,k],[h,k]],gable:null}}case"halfhip":{let b=Math.min(r.y(0),r.y(o)),v=b+(r.rh-b)*Math.min(.9,Math.max(.2,t.halfhip??.55)),w=p>1e-6?Math.min(r.vr,(v-t.eave_a)/p):r.vr,k=_>1e-6?Math.max(r.vr,o-(v-t.eave_b)/_):r.vr,x=Math.min((n.u1-n.u0)/2-.1,(r.rh-v)/Math.max(.2,p)),S=m(n.u0+x),$=m(n.u1-x),E=[a,w,v],z=[a,k,v],A=[c,w,v],P=[c,k,v];return{faces:[[u,d,A,$,S,E],[S,$,P,h,f,z],[z,E,S],[A,P,$]],rim:[u,d,A,P,h,f,z,E],ridges:[[S,$],[E,S],[z,S],[A,$],[P,$]],gable:[[0,r.y(0)],[w,v],[k,v],[o,r.y(o)]]}}case"mansard":{let b=Qr(o,t.eave_a,t.eave_b,p,_),v=[a,b.vla,b.yla],w=[c,b.vla,b.yla],k=[a,o-b.vlb,b.ylb],x=[c,o-b.vlb,b.ylb],S=[a,b.vr,b.rh],$=[c,b.vr,b.rh];return{faces:[[u,d,w,v],[v,w,$,S],[S,$,x,k],[k,x,h,f]],rim:[u,d,w,$,x,h,f,k,S,v],ridges:[[S,$],[v,w],[k,x]],gable:[[0,r.y(0)],[b.vla,b.yla],[b.vr,b.rh],[o-b.vlb,b.ylb],[o,r.y(o)]]}}default:{let b=m(a),v=m(c);return{faces:[[u,d,v,b],[b,v,h,f]],rim:[u,d,v,h,f,b],ridges:[[b,v]],gable:[[0,r.y(0)],[r.vr,r.rh],[o,r.y(o)]]}}}}function wn(t,e,n){let r=null;for(let o of t.faces){if(!W([e,n],o.map(([h,f])=>[h,f])))continue;let[i,s]=o,a=o.slice(2).find(h=>Math.abs((s[0]-i[0])*(h[1]-i[1])-(s[1]-i[1])*(h[0]-i[0]))>1e-9);if(!a)continue;let c=[s[0]-i[0],s[2]-i[2],s[1]-i[1]],l=[a[0]-i[0],a[2]-i[2],a[1]-i[1]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]];if(Math.abs(u[1])<1e-9)continue;let d=i[2]-(u[0]*(e-i[0])+u[2]*(n-i[1]))/u[1];r=r===null?d:Math.min(r,d)}return r}function eo(t,e,n){let r=Re(e),o=t.floors.flatMap(d=>d.rooms.filter(h=>h.points.length>=3&&d.elevation+d.height>e.base+.05)),i=d=>d.some(h=>o.some(f=>W(h,f.points))),s=.35,a=[.15,.5,.85].map(d=>r.u0+(r.u1-r.u0)*d),c=[.15,.5,.85].map(d=>r.w*d),l=d=>d?0:n,u=(d,h)=>{let f=e.overhang_sides?.[d];return typeof f=="number"&&Number.isFinite(f)?Math.min(2,Math.max(0,f)):h};return{a:u("a",l(i(a.map(d=>r.at(d,-s))))),b:u("b",l(i(a.map(d=>r.at(d,r.w+s))))),u0:u("u0",l(i(c.map(d=>r.at(r.u0-s,d))))),u1:u("u1",l(i(c.map(d=>r.at(r.u1+s,d)))))}}var Wi=t=>Math.abs((t.x1-t.x0)*(t.z1-t.z0)),qh=t=>t.shape==="flat"||t.shape==="parapet",vn=t=>Math.round(t*100)/100;function er(t,e){let[n,r]=[(e.x0+e.x1)/2,(e.z0+e.z1)/2];return t.filter(i=>{if(i===e||i.dormer||i.open||qh(i)||Wi(i)<Wi(e)*1.5)return!1;let s=Xr(i);return n>=s.x0&&n<=s.x1&&r>=s.z0&&r<=s.z1}).reduce((i,s)=>i===null||Wi(s)<Wi(i)?s:i,null)}function rl(t,e,n,r){let o=Re(t),i=Oe(t),s=2,a=Math.max(o.u0+.3,Math.min(o.u1-s-.3,(r??(o.u0+o.u1)/2)-s/2)),[c,l]=e==="a"?[t.eave_a,t.pitch_a]:[t.eave_b,t.pitch_b],u=c+1.4,d=u+s/2*Math.tan(35*Qn),h=Math.max(.8,Math.min(o.w/2-.2,(d-c)/Math.max(.15,Math.tan(Math.min(80,l)*Qn)))),[f,p]=e==="a"?[0,h]:[o.w-h,o.w],_=o.at(a,f),m=o.at(a+s,p);return{id:n,x0:vn(Math.min(_[0],m[0])),z0:vn(Math.min(_[1],m[1])),x1:vn(Math.max(_[0],m[0])),z1:vn(Math.max(_[1],m[1])),shape:"gable",axis:t.axis==="x"?"z":"x",eave_a:vn(u),eave_b:vn(u),pitch_a:35,pitch_b:35,base:vn(i.y(e==="a"?0:o.w)),overhang:.15,dormer:!0}}function r0(t,e){let n=Ot(t,{u0:0,u1:0,a:0,b:0}),r=Oe(t);return o=>{let[i,s]=e.at(o,e.w/2),[a,c]=bn(t,i,s);return wn(n,a,c)??r.y(c)}}function to(t,e){if(qh(e))return e;let n=Re(e),r=Oe(e).rh,o=r0(t,n),i=o(n.u0)<=o(n.u1),[s,a]=i?[n.u0,n.u1]:[n.u1,n.u0],c=i?1:-1,l=a;for(let h=.5;h<Math.abs(a-s);h+=.05)if(o(s+c*h)>=r-.02){l=s+c*h;break}if(Math.abs(l-a)<.05)return e;let u={...e},d=a===n.u1;return e.axis==="x"?u[d?"x1":"x0"]=l:u[d?"z1":"z0"]=l,u}var ol=.14,Zh=t=>t.shape==="flat"||t.shape==="parapet";function il(t,e){return!t.open&&Math.min(t.base,t.eave_a,t.eave_b)<e-.05}function no(t,e,n){let r=Math.max(0,t.settings.roof.overhang??0),o=1e-6,i=[];for(let s of t.settings.roof.sections??[]){if(s.open)continue;let[a,c,l,u]=[Math.min(s.x0,s.x1),Math.max(s.x0,s.x1),Math.min(s.z0,s.z1),Math.max(s.z0,s.z1)],[d,h]=tl(s,e,n);if(d<a-o||d>c+o||h<l-o||h>u+o||s.points&&s.points.length>=3&&!W([e,n],s.points))continue;let[f,p]=bn(s,e,n),_=Math.max(0,s.overhang??r),m=Zh(s)?null:wn(Ot(s,{u0:_,u1:_,a:_,b:_}),f,p);i.push((m??Oe(s).y(p))-ol)}return i.length?Math.max(...i):null}function sl(t,e,n){let r=[],o=e+n+ol;for(let i of t.settings.roof.sections??[]){if(i.open||Zh(i)||i.shape==="mansard")continue;let s=Re(i),a=Oe(i),[c,l]=[gt(i.pitch_a),gt(i.pitch_b)],u=[];c>1e-6&&u.push((o-i.eave_a)/c),i.shape==="gable"&&l>1e-6&&u.push(s.w-(o-i.eave_b)/l);for(let d of u)d<=.01||d>=s.w-.01||i.shape==="gable"&&Math.abs(a.y(d)-o)>1e-6||r.push([s.at(s.u0,d),s.at(s.u1,d)])}return r}function al(t,e,n,r,o){let i=[];for(let a of[.2,.5,.8])for(let c of[.2,.5,.8])i.push([e+(r-e)*a,n+(o-n)*c]);let s=t.floors.filter(a=>a.rooms.some(c=>c.points.length>=3&&i.some(l=>W(l,c.points)))).map(a=>a.elevation+a.height);return s.length?Math.max(...s):null}function ll(t,e){let n=t.floors.filter(c=>c.rooms.length>0).sort((c,l)=>c.elevation-l.elevation),r=n.filter(c=>c.elevation<e.base-.05),{x0:o,z0:i,x1:s,z1:a}=e;if(o!==void 0&&i!==void 0&&s!==void 0&&a!==void 0){let c=[];for(let u of[.2,.5,.8])for(let d of[.2,.5,.8])c.push([o+(s-o)*u,i+(a-i)*d]);let l=r.findLast(u=>u.rooms.some(d=>d.points.length>=3&&c.some(h=>W(h,d.points))));if(l)return l}return r.at(-1)??n[0]}var Dt=t=>Math.round(t*1e3)/1e3;function ro(t,e=n=>`roof_${n+1}`){let n=t.settings.roof?.pitch??35,r=t.settings.wall_exterior,o=t.floors.filter(c=>c.rooms.some(l=>l.points.length>=3)).sort((c,l)=>l.elevation-c.elevation),i=[],s=[],a=(c,l)=>c.some(u=>W(l,u.points));for(let c of o){let l=c.rooms.filter(m=>m.points.length>=3),u=[...new Set(l.flatMap(m=>m.points.map(b=>Dt(b[0]))))].sort((m,b)=>m-b),d=[...new Set(l.flatMap(m=>m.points.map(b=>Dt(b[1]))))].sort((m,b)=>m-b),h=d.slice(0,-1).map((m,b)=>u.slice(0,-1).map((v,w)=>{let k=[(u[w]+u[w+1])/2,(d[b]+d[b+1])/2];return a(l,k)&&!a(s,k)})),f=h.map(m=>m.map(()=>!1)),p=(m,b)=>h[b][m]&&!f[b][m],_=(m,b,v,w)=>{let x=l.filter(S=>{for(let $=v;$<=w;$++)for(let E=m;E<=b;E++)if(h[$][E]&&W([(u[E]+u[E+1])/2,(d[$]+d[$+1])/2],S.points))return!0;return!1}).map(S=>typeof S.ceiling=="number"&&S.ceiling>0?S.ceiling:c.height);return c.elevation+(x.length?Math.max(...x):c.height)};for(let m=0;m<h.length;m++)for(let b=0;b<(h[m]?.length??0);b++){if(!p(b,m))continue;let v=b;for(;v+1<h[m].length&&p(v+1,m);)v++;let w=m;for(;w+1<h.length&&Array.from({length:v-b+1},(z,A)=>p(b+A,w+1)).every(Boolean);)w++;for(let z=m;z<=w;z++)for(let A=b;A<=v;A++)f[z][A]=!0;let[k,x]=[u[b]-r,u[v+1]+r],[S,$]=[d[m]-r,d[w+1]+r];if(Math.min(x-k,$-S)<.8)continue;let E=_(b,v,m,w);i.push({id:e(i.length),x0:Dt(k),z0:Dt(S),x1:Dt(x),z1:Dt($),shape:"gable",axis:x-k>=$-S?"x":"z",eave_a:Dt(E),eave_b:Dt(E),pitch_a:n,pitch_b:n,base:Dt(E),overhang:null})}s.push(...l)}return i}var Ae=Math.PI/180,et=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],kn=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],tr=t=>Math.hypot(t[0],t[1],t[2]),xn=t=>{let e=tr(t)||1;return[t[0]/e,t[1]/e,t[2]/e]},Yh=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],tt=t=>Math.round(t*100)/100,oo=([t,e],n)=>(Math.atan2(t,-e)/Ae-n+720)%360;var Jh=.25;function Qh(t,e,n,r,o,i,s){let a=o-n>=i-r,c=a?o-n:i-r;return{key:`${t}:top`,section:e,side:"top",flat:!0,o:[n,s,r],eu:a?[1,0,0]:[0,0,1],es:a?[0,0,1]:[1,0,0],n:[0,1,0],lu:c,ls:a?i-r:o-n,pitch:0,span:()=>[0,c],facing:a?[0,1]:[1,0]}}function ef(t,e){let n=xn(Yh(t,e));return n[1]<0?[-n[0],-n[1],-n[2]]:n}var tf=t=>{let e=xn([-t[0],0,-t[2]]);return[e[0],e[2]]};function Lt(t,e,n,r,o,i,s,a){let c=xn(et(o,r)),l=xn(et(i,r));return{key:t,section:e,side:n,flat:!1,o:r,eu:c,es:l,n:ef(c,l),lu:tr(et(o,r)),ls:tr(et(i,r)),pitch:s,span:a,facing:tf(l)}}function Xh(t,e,n,r,o,i){let s=tr(et(o,r));if(s<.3)return null;let a=xn(et(o,r)),c=et(i,r),l=c[0]*a[0]+c[1]*a[1]+c[2]*a[2],u=[c[0]-a[0]*l,c[1]-a[1]*l,c[2]-a[2]*l],d=tr(u);if(d<.3)return null;let h=xn(u),f=p=>{let _=Math.min(1,Math.max(0,p/d));return[l*_,s-(s-l)*_]};return{key:t,section:e,side:n,flat:!1,o:r,eu:a,es:h,n:ef(a,h),lu:s,ls:d,pitch:Math.atan2(h[1],Math.hypot(h[0],h[2]))/Ae,span:f,facing:tf(h)}}function o0(t,e){let n=Re(t),r=Oe(t),o=(v,w,k)=>{let[x,S]=n.at(v,w);return[x,k,S]},[i,s]=[Math.max(0,e.a),Math.max(0,e.b)],a=n.u0-Math.max(0,e.u0),c=n.u1+Math.max(0,e.u1),l=c-a,u=r.y(-i),d=r.y(n.w+s);if(t.shape==="flat"||t.shape==="parapet"){let[v,w]=[n.at(a,-i),n.at(c,n.w+s)];return[Qh(t.id,t.id,Math.min(v[0],w[0]),Math.min(v[1],w[1]),Math.max(v[0],w[0]),Math.max(v[1],w[1]),t.eave_a+Jh)]}if(t.shape==="pent")return[Lt(`${t.id}:a`,t.id,"a",o(a,-i,u),o(c,-i,u),o(a,n.w+s,d),t.pitch_a,()=>[0,l])];if(t.shape==="mansard")return s0(t,n,a,c,i,s);let h=t.shape==="hip"||t.shape==="pyramid",f=(n.u1-n.u0)/2,p=t.shape==="pyramid"?f:h?Math.min(f,Math.min(r.vr,n.w-r.vr)||n.w/2):0,_=h?n.u0+p-a:0,m=h?c-(n.u1-p):0,b=[];if(r.vr>.3){let v=Math.hypot(r.vr+i,r.rh-u);b.push(Lt(`${t.id}:a`,t.id,"a",o(a,-i,u),o(c,-i,u),o(a,r.vr,r.rh),t.pitch_a,w=>[_*(w/v),l-m*(w/v)]))}if(n.w-r.vr>.3){let v=Math.hypot(n.w+s-r.vr,r.rh-d);b.push(Lt(`${t.id}:b`,t.id,"b",o(c,n.w+s,d),o(a,n.w+s,d),o(c,r.vr,r.rh),t.pitch_b,w=>[m*(w/v),l-_*(w/v)]))}if(h){let v=Xh(`${t.id}:c`,t.id,"c",o(a,n.w+s,d),o(a,-i,u),o(n.u0+p,r.vr,r.rh)),w=Xh(`${t.id}:d`,t.id,"d",o(c,-i,u),o(c,n.w+s,d),o(n.u1-p,r.vr,r.rh));b.push(...[v,w].filter(k=>k!==null))}return b}function i0(t,e){if(!e.dormer||e.shape!=="gable"&&e.shape!=="flat")return[];let n=er(t,e);if(!n)return[];let r=to(n,e),o=Re(r),i=Oe(r),s=Ot(n,{u0:0,u1:0,a:0,b:0}),a=L=>{let[V,K]=o.at(L,o.w/2),[Z,Q]=bn(n,V,K);return wn(s,Z,Q)??Oe(n).y(Q)},c=a(o.u0)<=a(o.u1),l=c?o.u0:o.u1,[u,d]=[o.at(0,0),o.at(1,0)],[h,f]=[d[0]-u[0],d[1]-u[1]],p=Math.hypot(h,f)||1,_=c?[-h/p,0,-f/p]:[h/p,0,f/p],m=[-_[2],0,_[0]],[b,v]=[o.at(l,0),o.at(l,1)],w=(v[0]-b[0])*m[0]+(v[1]-b[1])*m[2]>0?0:o.w,k=Math.min(r.base,i.y(0)),x=i.y(0)-k,S=o.w,$=i.rh-k;if($<.3||S<.5)return[];let E=Math.abs(i.vr-w),[z,A]=o.at(l,w),P=L=>{if(L<=x||e.shape==="flat")return[0,S];let V=Math.min(1,Math.max(0,(L-x)/Math.max(.01,$-x)));return[E*V,S-(S-E)*V]};return[{key:`${e.id}:front`,section:e.id,side:"front",flat:!1,o:[z,k,A],eu:m,es:[0,1,0],n:_,lu:S,ls:$,pitch:90,span:P,facing:[_[0],_[2]]}]}function s0(t,e,n,r,o,i){let s=Qr(e.w,t.eave_a,t.eave_b,gt(t.pitch_a),gt(t.pitch_b)),a=(p,_)=>{let[m,b]=e.at(p,_);return[m,s.y(_),b]},c=r-n,l=()=>[0,c],u=(p,_)=>Math.atan2(p,_)/Ae,d=[],[h,f]=[e.w+i,e.w-s.vlb];return s.vla+o>.3&&d.push(Lt(`${t.id}:a`,t.id,"a",a(n,-o),a(r,-o),a(n,s.vla),t.pitch_a,l)),s.vr-s.vla>.3&&d.push(Lt(`${t.id}:au`,t.id,"a",a(n,s.vla),a(r,s.vla),a(n,s.vr),u(s.rh-s.yla,s.vr-s.vla),l)),s.vlb+i>.3&&d.push(Lt(`${t.id}:b`,t.id,"b",a(r,h),a(n,h),a(r,f),t.pitch_b,l)),f-s.vr>.3&&d.push(Lt(`${t.id}:bu`,t.id,"b",a(r,f),a(n,f),a(r,s.vr),u(s.rh-s.ylb,f-s.vr),l)),d}var Vi=t=>!!t&&!t.flat&&t.side!=="front";function io(t){return t.floors.filter(n=>n.rooms.some(r=>r.points.length>=3)).sort((n,r)=>r.elevation-n.elevation)[0]??null}function X(t){let e=t.settings.roof;if(!e||e.type==="none")return[];if(e.type==="custom"){let w=e.sections??[];return w.flatMap(k=>[...o0(k,eo(t,k,k.overhang??e.overhang)),...i0(w,k)])}let n=io(t);if(!n)return[];let r=n.rooms.flatMap(w=>w.points.map(k=>k[0])),o=n.rooms.flatMap(w=>w.points.map(k=>k[1])),i=t.settings.wall_exterior+e.overhang,[s,a]=[Math.min(...r)-i,Math.max(...r)+i],[c,l]=[Math.min(...o)-i,Math.max(...o)+i],u=n.elevation+n.height;if(e.type==="flat")return[Qh("main",null,s,c,a,l,u+Jh)];let d=a-s>=l-c,h=e.ridge==="short"?!d:d,f=(h?l-c:a-s)/2,p=f*Math.tan(e.pitch*Ae),_=(w,k,x)=>h?[w,u+x,(c+l)/2+k]:[(s+a)/2+k,u+x,w],[m,b]=h?[s,a]:[c,l],v=()=>[0,b-m];return[Lt("main:a",null,"a",_(m,-f,0),_(b,-f,0),_(m,0,p),e.pitch,v),Lt("main:b",null,"b",_(m,f,0),_(b,f,0),_(m,0,p),e.pitch,v)]}function nt(t,e){let n=[];for(let r of t.floors.filter(o=>!e||o.id===e)){let{walls:o}=me(r.rooms,ve(t.settings),r.walls??[]);for(let i of o){if(!i.exterior&&!i.free)continue;let[s,a]=[i.b[0]-i.a[0],i.b[1]-i.a[1]],c=Math.hypot(s,a);if(c<1.2)continue;let[l,u]=[a/c,-s/c],d=Math.min(r.height,i.height??r.height,i.heightEnd??1/0),h=(f,p,_,m)=>n.push({key:f,section:null,side:"top",flat:!1,o:p,eu:_,es:[0,1,0],n:m,lu:c,ls:d,pitch:90,span:()=>[0,c],facing:[m[0],m[2]],wall:{floorId:r.id}});h(`wall:${r.id}:${i.id}`,[i.a[0]+l*i.right,r.elevation,i.a[1]+u*i.right],[s/c,0,a/c],[l,0,u]),i.free&&h(`wall:${r.id}:${i.id}:back`,[i.b[0]-l*i.left,r.elevation,i.b[1]-u*i.left],[-s/c,0,-a/c],[-l,0,-u])}}return n}var je="ground";function Ni(t){let e=t.floors.filter(n=>n.rooms.some(r=>r.points.length>=3)).sort((n,r)=>n.elevation-r.elevation);return e.find(n=>n.elevation>-.5)??e[0]??t.floors[0]??null}function Bi(t,e){let n=(e.rotation??0)*Ae,r=[Math.cos(n),0,Math.sin(n)],o=[-Math.sin(n),0,Math.cos(n)],i=Ni(t),s=r[0]*e.u+o[0]*e.v,a=r[2]*e.u+o[2]*e.v,c=i?i.elevation+(e.base!=null?e.base:Ed(i,s,a)):e.base??0;return{key:je,section:null,side:"top",flat:!0,o:[0,c,0],eu:r,es:o,n:[0,1,0],lu:1e4,ls:1e4,pitch:0,span:()=>[-1e4,1e4],facing:[o[0],o[2]],unbounded:!0}}function De(t,e,n=X(t)){return e.face===je?Bi(t,e):e.face.startsWith("wall:")?nt(t,e.face.split(":")[1]).find(r=>r.key===e.face)??null:n.find(r=>r.key===e.face)??null}var Ki=1.13,ao=1.72,rt=.025,_t=.07;function $n(t){let e=t.module_w||Ki,n=t.module_h||ao;return t.portrait===!1?[n,e]:[e,n]}function lo(t){return t.layout?.length?t.layout.map(e=>Math.max(0,Math.min(60,Math.round(e)))):Array.from({length:Math.max(1,t.rows)},()=>Math.max(1,t.cols))}function cl(t,e){return t.flat?Math.min(45,Math.max(0,e.tilt??15))*Ae:t.wall?Math.min(90,Math.max(0,e.tilt??0))*Ae:Math.min(45,Math.max(0,e.tilt??0))*Ae}function co(t,e){let[,n]=$n(e),r=cl(t,e);return t.wall?n*Math.cos(r)+rt:!t.flat&&r<.001?n+rt:t.flat&&e.rack==="ew"?n*Math.cos(r)+.08:n*Math.cos(r)+Math.max(.3,2*n*Math.sin(r))}function $t(t,e){let[n,r]=$n(e),o=lo(e),i=Math.max(1,...o);return[i*n+(i-1)*rt,(o.length-1)*co(t,e)+r*Math.cos(cl(t,e))]}var a0=t=>t.flat&&!t.unbounded&&!t.wall;function nf(t,e){if(!a0(t)||!e.rotation)return null;let n=e.rotation*Ae,[r,o]=$t(t,e);return{cos:Math.cos(n),sin:Math.sin(n),u:e.u+r/2,s:e.v+o/2}}function ot(t,e,n=!1){let[r,o]=$n(e),i=cl(t,e),s=o*Math.cos(i),a=co(t,e),c=lo(e),l=Math.max(1,...c),u=new Set(e.skip??[]),d=nf(t,e),h=(m,b)=>d?[d.u+(m-d.u)*d.cos-(b-d.s)*d.sin,d.s+(m-d.u)*d.sin+(b-d.s)*d.cos]:[m,b],f=(m,b,v)=>{let[w,k]=h(m,b);return[0,1,2].map(x=>t.o[x]+t.eu[x]*w+t.es[x]*k+t.n[x]*v)},p=(m,b)=>{let[v,w]=h(m,b);if(t.unbounded)return!0;if(w<-1e-6||w>t.ls+1e-6)return!1;let[k,x]=t.span(w);return v>=k-1e-6&&v<=x+1e-6},_=[];return c.forEach((m,b)=>{let v=e.align==="right"?l-m:e.align==="center"?(l-m)/2:0;for(let w=0;w<m;w++){let k=`${b}:${w}`,x=u.has(k);if(x&&!n)continue;let S=e.u+(w+v)*(r+rt),$=S+r,E=e.v+b*a,z=E+(t.flat||t.wall||i>.001?s:o);if([[S,E],[$,E],[$,z],[S,z]].every(([A,P])=>p(A,P)))if(t.wall&&i>.001){let A=_t+o*Math.sin(i),[P,L]=e.flip?[A,_t]:[_t,A],V=[f(S,E,P),f($,E,P),f($,z,L),f(S,z,L)],K=e.flip?E:z;_.push({corners:V,posts:[S+.05,$-.05].map(Z=>[f(Z,K,0),f(Z,K,A)]),cell:k,skipped:x})}else if(!t.flat&&i>.001){let A=_t+o*Math.sin(i),P=[f(S,E,_t),f($,E,_t),f($,z,A),f(S,z,A)];_.push({corners:P,posts:[S+.05,$-.05].map(L=>[f(L,z,0),f(L,z,A)]),cell:k,skipped:x})}else if(!t.flat)_.push({corners:[f(S,E,_t),f($,E,_t),f($,z,_t),f(S,z,_t)],posts:[],cell:k,skipped:x});else{let P=.15+o*Math.sin(i),L=e.rack==="ew"&&b%2===1?!e.flip:!!e.flip,[V,K]=L?[z,E]:[E,z],Z=[f(S,V,.15),f($,V,.15),f($,K,P),f(S,K,P)],Q=[S+.05,$-.05].flatMap(B=>[[f(B,V,0),f(B,V,.15)],[f(B,K,0),f(B,K,P)]]);_.push({corners:Z,posts:Q,cell:k,skipped:x})}}}),_}function St(t,e){if(t.unbounded)return{u:e.u,v:e.v};let[n,r]=$t(t,e),o=nf(t,e);if(o){let[s,a]=[(n*Math.abs(o.cos)+r*Math.abs(o.sin))/2,(n*Math.abs(o.sin)+r*Math.abs(o.cos))/2],c=(d,h,f)=>Math.floor(Math.max(h,Math.min(d,f-h))*100+1e-6)/100,[l,u]=[e.u+n/2,e.v+r/2];return{u:Math.round((c(l,s,t.lu)-n/2)*100)/100,v:Math.round((c(u,a,t.ls)-r/2)*100)/100}}let i=s=>Math.floor(s*100+1e-6)/100;return{u:i(Math.min(Math.max(0,e.u),Math.max(0,t.lu-n))),v:i(Math.min(Math.max(0,e.v),Math.max(0,t.ls-r)))}}function uo(t,e){let[n,r]=$t(t,e),[o,i]=[e.u+n/2,e.v+r/2];return[t.o[0]+t.eu[0]*o+t.es[0]*i,t.o[2]+t.eu[2]*o+t.es[2]*i]}var Gi=.78,ho=1.18,Ht=t=>({id:t.id,face:t.face,u:t.u,v:t.v,rows:1,cols:1,portrait:!0,module_w:t.w||Gi,module_h:t.h||ho,tilt:0});function ul(t,e){let n=ot(t,Ht(e))[0];if(!n)return null;let r=t.flat?-.03:.05,o=i=>[i[0]-t.n[0]*r,i[1]-t.n[1]*r,i[2]-t.n[2]*r];return n.corners.map(o)}var so={brick:{w:.5,d:.5,h:1},round:{w:.4,d:.4,h:1},wide:{w:1,d:.5,h:1},steel:{w:.2,d:.2,h:1.2},clad:{w:.5,d:.5,h:1}};function Sn(t){let e=t.shape??"brick",n=so[e]??so.brick;return{shape:e,w:t.w||n.w,d:t.d||n.d,h:t.h||n.h}}function bt(t,e){let{w:n,d:r}=Sn(t),o=e&&!e.flat?Math.cos(e.pitch*Ae):1;return{id:t.id,face:t.face,u:t.u,v:t.v,rows:1,cols:1,portrait:!0,module_w:n,module_h:r/Math.max(.2,o),tilt:0}}function dl(t,e){let n=bt(e,t),[r,o]=[n.module_w,n.module_h],i=(u,d)=>[t.o[0]+t.eu[0]*u+t.es[0]*d,t.o[1]+t.eu[1]*u+t.es[1]*d,t.o[2]+t.eu[2]*u+t.es[2]*d],[s,a]=[i(e.u+r/2,e.v),i(e.u+r/2,e.v+o)],c=i(e.u+r/2,e.v+o/2),l=u=>{let d=Math.hypot(u[0],u[2])||1;return[u[0]/d,u[2]/d]};return{center:[c[0],c[2]],along:l(t.eu),across:l(t.es),low:Math.min(s[1],a[1]),high:Math.max(s[1],a[1])}}function hl(t,e){let[n]=$n(e);return tt((t.lu-(e.cols*n+(e.cols-1)*rt))/2)}var fo=.4;function nr(t,e){let n={id:e,face:t.key,u:0,v:0,rows:1,cols:1,portrait:!0,tilt:t.flat?15:null,flip:!1,entity:null,look:"black"},[r]=$n(n),[o,i]=t.span(t.ls/2);for(n.cols=Math.max(1,Math.floor((i-o-2*fo+rt)/(r+rt))),n.rows=Math.max(1,Math.min(4,Math.floor((t.ls-2*fo)/co(t,n))));n.cols>1&&ot(t,{...n,u:hl(t,n),v:fo}).length<n.rows*n.cols;)n.cols--;return n.u=hl(t,n),n.v=fo,n}function ji(t,e){let n={...e,face:t.key,tilt:t.flat?e.tilt??15:null,rotation:null,flip:!1};return n.u=hl(t,n),n.v=fo,{...n,...St(t,n)}}function fl(t,e,n){let r=t.settings.north??0,o=a=>a.lu*(1.3+Math.cos((oo(a.facing,r)-180)*Math.PI/180)),i=nt(t,n).sort((a,c)=>o(c)-o(a))[0];if(!i)return null;let s={...nr(i,e),portrait:!1,rows:1};return s.cols=Math.max(1,Math.floor((i.lu-.8+rt)/(ao+rt))),s.u=tt((i.lu-(s.cols*ao+(s.cols-1)*rt))/2),s.v=tt(Math.max(0,i.ls-Ki-.3)),s}function po(t,e){let n=t.floors.flatMap(i=>i.rooms.flatMap(s=>s.points)),r=n.length?Math.max(...n.map(i=>i[0]))+3:0,o=n.length?Math.min(...n.map(i=>i[1])):0;return{id:e,face:je,u:tt(r),v:tt(o),rows:2,cols:4,portrait:!0,tilt:25,flip:!0,rotation:(t.settings.north??0)||0,look:"black",entity:null}}function mo(t,e,n){let r=Bi(t,e),[o,i]=$t(r,e),[s,a]=[e.u+o/2,e.v+i/2],c=[r.eu[0]*s+r.es[0]*a,r.eu[2]*s+r.es[2]*a],l=n*Ae,u=c[0]*Math.cos(l)+c[1]*Math.sin(l)-o/2,d=c[0]*-Math.sin(l)+c[1]*Math.cos(l)-i/2;return{u:tt(u),v:tt(d),rotation:(Math.round(n)%360+360)%360}}function go(t,e){let[n,r]=t.span(t.ls/2);return{id:e,face:t.key,u:tt((n+r-Gi)/2),v:tt(Math.max(0,Math.min(t.ls-ho,t.ls*.45-ho/2))),w:null,h:null,cover:null,contact:null,tilt:null}}function _o(t,e){let n=so.brick,[r,o]=t.span(t.ls*.8),i=bt({id:e,face:t.key,u:0,v:0},t).module_h;return{id:e,face:t.key,u:tt((r+o-n.w)/2),v:tt(Math.max(0,Math.min(t.ls-i,t.ls*.8-i/2))),shape:"brick",w:null,d:null,h:null}}function rr(t,e){let[n,r]=[e[0]-t.o[0],e[1]-t.o[2]],[o,i,s,a]=[t.eu[0],t.eu[2],t.es[0],t.es[2]],c=o*a-i*s;if(Math.abs(c)<1e-9)return null;let l=(n*a-r*s)/c,u=(o*r-i*n)/c;if(u<0||u>t.ls)return null;let[d,h]=t.span(u);return l>=d&&l<=h?{u:l,s:u}:null}function pl(t,e){let n=null;for(let r of t){if(r.wall){let[s,a]=[e[0]-r.o[0],e[1]-r.o[2]],c=s*r.eu[0]+a*r.eu[2],l=s*r.n[0]+a*r.n[2],u=c>=0&&c<=r.lu;if(u&&l>=-.05&&l<=.35)return{face:r,u:c,s:Number.NaN};u&&l>.35&&l<=.8&&!n&&(n={face:r,u:c,s:Number.NaN,y:-1/0});continue}let o=rr(r,e);if(!o)continue;let i=r.o[1]+r.es[1]*o.s;(!n||i>n.y)&&(n={face:r,...o,y:i})}return n&&{face:n.face,u:n.u,s:n.s}}function Ui(t,e,n){let r=kn(n,t.n);if(Math.abs(r)<1e-6)return null;let o=kn(et(t.o,e),t.n)/r;if(o<=0)return null;let i=et([e[0]+n[0]*o,e[1]+n[1]*o,e[2]+n[2]*o],t.o);return{t:o,u:kn(i,t.eu),s:kn(i,t.es)}}function ml(t,e,n){if(t.unbounded)return!0;if(n<0||n>t.ls)return!1;let[r,o]=t.span(n);return e>=r&&e<=o}function gl(t,e,n,r){return ot(t,e).some(i=>{let s=i.corners.map(l=>{let u=et(l,t.o);return[kn(u,t.eu),kn(u,t.es)]}),a=s.map(l=>l[0]),c=s.map(l=>l[1]);return n>=Math.min(...a)-.05&&n<=Math.max(...a)+.05&&r>=Math.min(...c)-.05&&r<=Math.max(...c)+.05})}var l0=["n","ne","e","se","s","sw","w","nw"],_l=(t,e)=>l0[Math.round(oo(t.facing,e)/45)%8];function bo(t,e){let n=r=>{if(r.flat)return r.lu*r.ls*.8;let o=Math.cos((oo(r.facing,e)-180)*Math.PI/180);return r.lu*r.ls*(1.2+o)};return[...t].sort((r,o)=>n(o)-n(r))[0]??null}var af=["kitchen_row","kitchen_l","bath","bedroom","living","dining","office","kids","hall"],rf={kitchen_row:{rows:[["back","start",["fridge","kitchen_tall",["kitchen",[.9,.62,.92]],"sink","dishwasher","stove",["kitchen",[.6,.62,.92]]]],["back","start",[["kitchen_wall",[1.2,.35,.7]]]]],spots:[[["table",[1.2,.8,.75]],.5,.72,0],["lamp_pendant",.5,.72,0],["lamp_ceiling",.5,.3,0]]},kitchen_l:{rows:[["back","start",["fridge",["kitchen",[.9,.62,.92]],"sink","dishwasher","stove"]],["right","start",[["kitchen",[.9,.62,.92]],["kitchen",[.6,.62,.92]],"kitchen_tall"]],["back","start",[["kitchen_wall",[1.2,.35,.7]]]]],spots:[["table",.4,.68,0],["bar_stool",.72,.86,180],["lamp_ceiling",.5,.35,0]]},bath:{rows:[["back","center",["washbasin"]],["back","end",["wc"]],["front","start",["bathtub"]],["left","start",["washer"]]],spots:[["lamp_downlight",.5,.5,0]]},bedroom:{rows:[["back","center",["nightstand","bed","nightstand"]],["left","center",[["wardrobe",[2,.6,2.1]]]],["front","end",["dresser"]]],spots:[["lamp_ceiling",.5,.55,0]]},living:{rows:[["back","center",["tv_board"]],["right","start",["shelf"]]],spots:[["sofa",.5,.72,180],["coffee_table",.5,.52,0],[["rug",[2.2,1.6,.01]],.5,.55,0],["armchair",.14,.5,270],["lamp_floor",.86,.8,0],["plant",.9,.12,0],["lamp_ceiling",.5,.45,0]]},dining:{rows:[["back","center",["sideboard"]]],spots:[["table",.5,.55,0],["chair",.4,.35,0],["chair",.6,.35,0],["chair",.4,.75,180],["chair",.6,.75,180],["lamp_pendant",.5,.55,0]]},office:{rows:[["back","center",["desk"]],["left","center",["shelf","shelf"]]],spots:[["office_chair",.5,.38,180],["lamp_ceiling",.5,.55,0]]},kids:{rows:[["left","start",[["bed",[.9,2,.8]]]],["back","end",[["desk",[1.2,.6,.75]]]],["right","end",["shelf"]]],spots:[[["rug",[1.6,1.2,.01]],.55,.6,0],["lamp_ceiling",.5,.5,0]]},hall:{rows:[["left","start",["coat_rack"]]],spots:[["lamp_downlight",.5,.3,0],["lamp_downlight",.5,.7,0]]}},of=t=>typeof t=="string"?t:t[0],qi=t=>typeof t=="string"?ft[t]:t[1],or=.05,c0=.02,sf=t=>Math.round(t*1e3)/1e3;function u0(t,e,n,r){switch(e){case"back":return{x:t.x0+n,z:t.z0+r,turn:0};case"right":return{x:t.x1-r,z:t.z0+n,turn:90};case"front":return{x:t.x1-n,z:t.z1-r,turn:180};case"left":return{x:t.x0+r,z:t.z1-n,turn:270}}}function lf(t,e,n){let r=be(t.points),o=r.x1-r.x0,i=r.z1-r.z0,s=[],a=(c,l,u,d,[h,f,p])=>{s.push({id:n(),type:c,x:sf(l),z:sf(u),rotation:d,w:h,d:f,h:p,variant:null,entity:null,power:null})};for(let[c,l,u]of rf[e].rows){let d=c==="back"||c==="front"?o:i,h=0,f=[];for(let _ of u){if(h+qi(_)[0]>d-.1)break;f.push(_),h+=qi(_)[0]}let p=l==="start"?or:l==="end"?d-h-or:(d-h)/2;for(let _ of f){let m=qi(_),b=u0(r,c,p+m[0]/2,m[1]/2+c0);a(of(_),b.x,b.z,b.turn,m),p+=m[0]}}for(let[c,l,u,d]of rf[e].spots){let h=qi(c),f=(m,b,v)=>Math.min(v,Math.max(b,m)),p=f(r.x0+o*l,r.x0+h[0]/2+or,r.x1-h[0]/2-or),_=f(r.z0+i*u,r.z0+h[1]/2+or,r.z1-h[1]/2-or);a(of(c),p,_,d,h)}return s}var d0=30*Math.PI/180,cf=.05;function bl(t){let e=t.points.length;return t.points.map((n,r)=>{let o=t.points[(r+1)%e];return Math.hypot(o[0]-n[0],o[1]-n[1])})}function yo(t){return bl(t).reduce((e,n)=>e+n,0)}function h0(t,e){let n=bl(t),r=0;for(let o=0;o<e&&o<n.length;o++)r+=n[o];return r}function f0(t,e){let n=t.points.length,[r,o,i]=[t.points[e],t.points[(e+1)%n],t.points[(e+2)%n]],s=[o[0]-r[0],o[1]-r[1]],a=[i[0]-o[0],i[1]-o[1]],[c,l]=[Math.hypot(s[0],s[1]),Math.hypot(a[0],a[1])];return c<1e-9||l<1e-9?0:Math.acos(Math.max(-1,Math.min(1,(s[0]*a[0]+s[1]*a[1])/(c*l))))}function yl(t,e,n){let r=bl(t),o=r.length,i=r.reduce((f,p)=>f+p,0);if(o<3||!(i>0)||!(n>0))return null;let s=Math.min(n,i),a=(e%i+i)%i,c=0,l=0;for(;c<o-1&&a>=l+r[c];)l+=r[c],c++;let u=a-l,d=s,h=[];for(let f=0;f<=o&&d>1e-9;f++){let p=r[c]-u,_=Math.min(d,p);_>1e-9&&h.push({edge:c,t0:u,t1:u+_}),d-=_,u=0;let m=(c+1)%o;if(d>1e-9&&f0(t,c)>d0)break;c=m}for(;h.length>1&&h[0].t1-h[0].t0<cf;)h.shift();for(;h.length>1&&h[h.length-1].t1-h[h.length-1].t0<cf;)h.pop();return h.length?h.map(f=>({edge:f.edge,offset:(f.t0+f.t1)/2,width:f.t1-f.t0})):null}function ir(t,e){let n=e[0];return n?{from:h0(t,n.edge)+n.offset-n.width/2,width:e.reduce((r,o)=>r+o.width,0)}:null}function tn(t,e){return e.front?t.filter(n=>n.front===e.front):[e]}function wl(t,e){let n=t.points.length,r=1/0,o=0,i=0;for(let s=0;s<n;s++){let a=t.points[s],c=t.points[(s+1)%n],l=c[0]-a[0],u=c[1]-a[1],d=Math.hypot(l,u);if(d<1e-6)continue;let h=Math.max(0,Math.min(d,((e[0]-a[0])*l+(e[1]-a[1])*u)/d)),f=Math.hypot(e[0]-(a[0]+l*h/d),e[1]-(a[1]+u*h/d));f<r&&(r=f,o=i+h),i+=d}return o}function wo(t,e,n,r,o,i=()=>C("opening")){let s=yl(e,r,o);if(!s)return null;let a=tn(t,n),c=new Set(a.map(f=>f.id)),l=s.length>1?a[0].front??`front-${a[0].id}`:null,u=s.map((f,p)=>({...n,id:p===0?a[0].id:i(),edge:f.edge,offset:f.offset,width:f.width,front:l})),d=[],h=!1;for(let f of t){if(!c.has(f.id)){d.push(f);continue}h||(d.push(...u),h=!0)}return d}var xl=globalThis,vl=xl.__nextfloorBuiltin?.de??{},kl=xl.__nextfloorBuiltin?.en??{};xl.__nextfloorBuiltin??={de:vl,en:kl};var uf=()=>typeof M=="object"&&M||{},p0=globalThis,m0=p0.__nextfloorTexts??=new Map;function g0(t){let e=t.toLowerCase(),n=/^zh[-_](hant|tw|hk|mo)/.test(e)&&"zh-tw"in uf()?"zh-tw":e.split(/[-_]/)[0];return n!=="de"&&n!=="en"&&n in uf()?n:void 0}function df(t){let e=g0(t),n=e===void 0?void 0:m0.get(e);return n instanceof Promise?void 0:n}function Zi(t,e){return df(t)?.[e]}function Se(t,e,n={}){let r=t?.language??navigator.language,o=r.startsWith("de"),i=(o?void 0:df(r)?.[e])??(o?vl:kl)[e]??kl[e]??vl[e]??e;for(let[s,a]of Object.entries(n))i=i.replace(`{${s}}`,String(a));return i}function Y(t,e,n=2,r=0){return e.toLocaleString(t?.language??void 0,{minimumFractionDigits:r,maximumFractionDigits:n})}var Ce=ce`
  :host {
    --nf-text: var(--primary-text-color, #e1e1e1);
    --nf-muted: var(--secondary-text-color, #9b9b9b);
    --nf-accent: var(--primary-color, #03a9f4);
    --nf-accent-text: var(--text-primary-color, #ffffff);
    --nf-surface: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --nf-bg: var(--primary-background-color, #111111);
    --nf-bg2: var(--secondary-background-color, #1c1c1c);
    /* floating bars and cards over the 3D view: the card colour, a little see-through */
    --nf-chrome: color-mix(in srgb, var(--nf-surface) var(--nf-chrome-mix, 84%), transparent);
    --nf-chrome-solid: var(--nf-surface);
    --nf-line: var(--divider-color, rgba(255, 255, 255, 0.12));
    /* quiet fills for buttons and fields, and the tonal accent of an active control */
    --nf-fill: color-mix(in srgb, var(--nf-text) 7%, transparent);
    --nf-fill-strong: color-mix(in srgb, var(--nf-text) 13%, transparent);
    --nf-tonal: color-mix(in srgb, var(--nf-accent) 20%, transparent);
    --nf-soft: var(--info-color, #4a90e2);
    --nf-warm: var(--state-light-active-color, #ffa726);
    --nf-danger: var(--error-color, #db4437);
    --nf-good: var(--success-color, #43a047);
    --nf-radius: var(--ha-card-border-radius, 12px);
    --nf-shadow: var(--ha-card-box-shadow, 0 1px 2px rgba(0, 0, 0, 0.18), 0 6px 20px rgba(0, 0, 0, 0.2));
    --nf-font: var(--primary-font-family, Roboto, "Noto Sans", system-ui, -apple-system, "Segoe UI", sans-serif);
    --nf-title-font: var(--nf-font);
    font-family: var(--nf-font);
    color: var(--nf-text);
    -webkit-font-smoothing: antialiased;
  }
  h1,
  h2,
  h3 {
    text-wrap: balance;
  }
  p {
    text-wrap: pretty;
  }
  ::selection {
    background: color-mix(in srgb, var(--nf-accent) 32%, transparent);
  }
`,EE=ce`
  :host([readable]) {
    --secondary-text-color: var(--primary-text-color, #e1e1e1);
    --divider-color: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 40%, transparent);
    --nf-chrome-mix: 97%;
  }
  :host([readable]) nf-room-panel,
  :host([readable]) .nf-nav,
  :host([readable]) .nf-overlay {
    zoom: 1.2;
  }
`,it=ce`
  /* a group of switches: one rounded pill, the active one tinted with the accent */
  .nf-seg {
    display: inline-flex;
    padding: 4px;
    gap: 2px;
    border-radius: 999px;
    background: var(--nf-chrome);
    box-shadow: var(--nf-shadow);
    backdrop-filter: blur(10px);
  }
  .nf-seg button,
  .nf-chip {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--nf-muted);
    padding: 7px 14px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 36px;
    transition:
      background 0.15s,
      color 0.15s;
  }
@media (hover: hover) and (pointer: fine) {
    .nf-seg button:hover:not(:disabled),
    .nf-chip:hover {
      background: var(--nf-fill);
      color: var(--nf-text);
    }
  }
  /* on a small stage (a small window, a zoomed browser, a dashboard column) the switches at the bottom take less room */
  @container nf ((max-width: 1360px) or (max-height: 640px)) {
    :is(.nf-overlay, .nf-card-controls) .nf-seg {
      padding: 3px;
    }
    :is(.nf-overlay, .nf-card-controls) :is(.nf-seg button, .nf-chip) {
      font-size: 13px;
      padding: 5px 10px;
    }
  }
  .nf-time-slider {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
  }
  .nf-time-slider input {
    width: 160px;
    accent-color: var(--nf-accent);
  }
  .nf-seg button[aria-pressed="true"],
  .nf-chip[aria-pressed="true"] {
    background: color-mix(in srgb, var(--nf-accent) 24%, var(--nf-chrome-solid));
    color: var(--nf-accent);
    font-weight: 600;
  }
  .nf-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  /* a single pill, like the chips of the Mushroom cards */
  .nf-chip {
    background: var(--nf-chrome);
    color: var(--nf-text);
    box-shadow: var(--nf-shadow);
    backdrop-filter: blur(10px);
  }
  /* the 3D view runs at the low quality level (card, panel and room panel get the low attribute): no blur over the canvas, it is redone every frame */
  :host([low]) .nf-seg,
  :host([low]) .nf-chip {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--nf-accent);
    outline-offset: 2px;
  }
  /* the round icon badge every row and card starts with */
  .nf-ico {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--nf-tonal);
    color: var(--nf-accent);
    --mdc-icon-size: 20px;
  }
  .nf-ico.nf-warm {
    background: color-mix(in srgb, var(--nf-warm) 22%, transparent);
    color: var(--nf-warm);
  }
  .nf-ico.nf-off {
    background: var(--nf-fill);
    color: var(--nf-muted);
  }
  .nf-btn {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    border: none;
    background: var(--nf-fill);
    color: var(--nf-text);
    border-radius: var(--nf-radius);
    padding: 7px 14px;
    cursor: pointer;
    min-height: 36px;
    transition: background 0.15s;
  }
@media (hover: hover) and (pointer: fine) {
    .nf-btn:hover {
      background: var(--nf-fill-strong);
    }
  }
  .nf-btn.nf-danger {
    color: var(--nf-danger);
  }
  .nf-btn.nf-primary {
    background: var(--nf-accent);
    color: var(--nf-accent-text);
  }
@media (hover: hover) and (pointer: fine) {
    .nf-btn.nf-primary:hover {
      background: color-mix(in srgb, var(--nf-accent) 88%, var(--nf-text));
    }
  }
  .nf-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--nf-muted);
  }
  .nf-field input,
  .nf-field select,
  .nf-field textarea {
    font: inherit;
    font-size: 14px;
    color: var(--nf-text);
    background: var(--nf-fill);
    border: none;
    border-bottom: 1px solid var(--nf-line);
    border-radius: 10px 10px 4px 4px;
    padding: 8px 10px;
    min-width: 0;
  }
  .nf-field input:focus,
  .nf-field select:focus,
  .nf-field textarea:focus {
    border-bottom-color: var(--nf-accent);
  }
  .nf-field input[type="range"] {
    padding: 0;
    accent-color: var(--nf-accent);
  }
  .nf-field select option {
    background: var(--nf-chrome-solid);
    color: var(--nf-text);
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .nf-seg button,
    .nf-chip,
    .nf-btn {
      min-height: 40px;
    }
  }

  /* every pressable answers at once: it dips on press and springs back (no delay on touch, no grey tap flash) */
  .nf-seg button,
  .nf-chip,
  .nf-btn {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 0.15s ease, color 0.15s ease, transform 0.14s cubic-bezier(0.23, 1, 0.32, 1);
  }
  .nf-seg button:active:not(:disabled),
  .nf-chip:active,
  .nf-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  @media (pointer: coarse) {
    .nf-seg button,
    .nf-chip,
    .nf-btn {
      min-height: 40px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-seg button,
    .nf-chip,
    .nf-btn {
      transition: background-color 0.01ms, color 0.01ms;
    }
    .nf-seg button:active:not(:disabled),
    .nf-chip:active,
    .nf-btn:active:not(:disabled) {
      transform: none;
    }
  }
`;var ke=t=>/^(sensor|input_number|number)\./.test(t),vo=t=>/^(binary_sensor|input_boolean)\./.test(t),hf=t=>vo(t)||/^(switch|device_tracker)\./.test(t);function nn(t,e){if(!ke(e))return!1;let n=t?.states[e]?.attributes;return n?.device_class==="power"||n?.unit_of_measurement==="W"||n?.unit_of_measurement==="kW"}function _0(t,e){let n=t?.entities?.[e],r=n?.area_id??(n?.device_id?t?.devices?.[n.device_id]?.area_id:null);return r?t?.areas?.[r]?.name:void 0}function H(t,e){return Object.keys(t?.states??{}).filter(e).map(n=>{let r=_0(t,n);return{id:n,label:r?`${G(t,n)} \xB7 ${r}`:G(t,n)}}).sort((n,r)=>n.label.localeCompare(r.label))}var b0=["light.toggle","light.turn_on","light.turn_off","switch.toggle","switch.turn_on","switch.turn_off","homeassistant.toggle","scene.turn_on","script.turn_on","cover.toggle","cover.open_cover","cover.close_cover","lock.lock","lock.unlock","fan.toggle","media_player.media_play_pause","climate.set_temperature","vacuum.start"];function ff(t,e){let n=[],r=new Set,o=t?.services;if(o&&Object.keys(o).length>0){for(let[i,s]of Object.entries(o))if(!(!s||typeof s!="object"))for(let[a,c]of Object.entries(s)){let l=`${i}.${a}`;r.add(l);let u=c&&typeof c=="object"&&"name"in c&&typeof c.name=="string"?c.name:"";n.push({id:l,label:u?`${l} \xB7 ${u}`:l})}}else for(let i of b0)r.add(i),n.push({id:i,label:i});return e&&!r.has(e)&&n.unshift({id:e,label:e}),n.sort((i,s)=>i.id.localeCompare(s.id))}function Yi(t,e){return t.power&&t.power!=="none"?t.power:e.get(t.id)?.power??null}var Xi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Mn=t=>(...e)=>({_$litDirective$:t,values:e}),rn=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,n,r){this._$Ct=e,this._$AM=n,this._$Ci=r}_$AS(e,n){return this.update(e,n)}update(e,n){return this.render(...n)}};var ko=class extends rn{constructor(e){if(super(e),this.it=y,e.type!==Xi.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===y||e==null)return this._t=void 0,this.it=e;if(e===Pt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let n=[e];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};ko.directiveName="unsafeHTML",ko.resultType=1;var pf=Mn(ko);function y0(t,e,n,r){let o=Math.max(2,Math.round(Math.min(t,e)*.03)),i=Math.max(0,Math.min(t-1,Math.round(n)-o)),s=Math.max(0,Math.min(e-1,Math.round(r)-o));return{x:i,y:s,w:Math.max(1,Math.min(t,Math.round(n)+o)-i),h:Math.max(1,Math.min(e,Math.round(r)+o)-s)}}function w0(t){let e=t.width*t.height,n=r=>{let o=new Uint32Array(256);for(let s=0;s<e;s++)o[t.data[s*4+r]]++;let i=0;for(let s=0;s<256;s++)if((i+=o[s])*2>=e)return s;return 255};return"#"+[0,1,2].map(r=>n(r).toString(16).padStart(2,"0")).join("")}function v0(t,e,n,r,o=!1){let i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t];if(!i)return null;let s=Math.max(1,Math.min(n,r)*(o?.1:.01));return{x:Math.min(n-1,Math.max(0,e.x+i[0]*s)),y:Math.min(r-1,Math.max(0,e.y+i[1]*s))}}function k0(t,e){let n=o=>{o.stopImmediatePropagation(),o.type==="keydown"&&e?.(o)},r=["keydown","keypress","keyup"];for(let o of r)t.addEventListener(o,n,{capture:!0});return()=>{for(let o of r)t.removeEventListener(o,n,{capture:!0})}}function x0(){return new Promise(t=>{let e=document.createElement("input");e.type="file",e.accept="image/*",e.style.display="none";let n=r=>{e.remove(),t(r)};e.addEventListener("change",()=>n(e.files?.[0]??null),{once:!0}),e.addEventListener("cancel",()=>n(null),{once:!0}),document.body.append(e),e.click()})}function En(t,e,n=""){let r=document.createElement(t);return r.style.cssText=e,r.textContent=n,r}async function mf(t){let e=await x0();if(!e)return null;let n=URL.createObjectURL(e),r=new Image;r.src=n;let o=await r.decode().then(()=>!0,()=>!1),i=o?Math.min(1,1600/Math.max(r.naturalWidth,r.naturalHeight)):1,s=En("canvas","display:block;max-width:100%;max-height:60vh;margin:0 auto;border-radius:8px;cursor:crosshair;touch-action:none");s.width=o?Math.max(1,Math.round(r.naturalWidth*i)):1,s.height=o?Math.max(1,Math.round(r.naturalHeight*i)):1;let a=document.createElement("canvas");a.width=s.width,a.height=s.height;let c=a.getContext("2d",{willReadFrequently:!0});c.fillStyle="#fff",c.fillRect(0,0,a.width,a.height),o&&c.drawImage(r,0,0,a.width,a.height);let l=s.getContext("2d");URL.revokeObjectURL(n);let u=En("dialog","box-sizing:border-box;width:min(640px,94vw);max-height:92vh;overflow:auto;padding:16px;border:none;border-radius:16px;font:14px/1.4 system-ui,sans-serif;background:var(--card-background-color,#1c1c22);color:var(--primary-text-color,#fff)");u.setAttribute("aria-label",t.title);let d=(x,S)=>{let $=En("button",`font:inherit;font-weight:600;padding:10px 16px;border:none;border-radius:10px;cursor:pointer;${S?"background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)":"background:transparent;color:inherit"}`,x);return $.type="button",$},h=En("span","flex:1;height:44px;border-radius:10px;border:1px solid rgba(128,128,128,.5)"),f=d(t.use,!0),p=d(t.cancel,!1),_=En("div","display:flex;align-items:center;gap:10px;margin-top:12px");_.append(h,p,f),u.append(En("div","font-size:17px;font-weight:700",t.title),En("p","margin:4px 0 12px",o?t.hint:t.failed),...o?[s]:[],_),o||(f.hidden=h.hidden=!0),s.tabIndex=0,s.setAttribute("role","application");let m=null,b={x:0,y:0},v=(x,S)=>{b={x,y:S};let $=y0(a.width,a.height,x,S);m=w0(c.getImageData($.x,$.y,$.w,$.h)),l.drawImage(a,0,0),h.style.background=m,s.setAttribute("aria-label",`${t.hint} ${m}`);let E=Math.max(2,s.width/300);for(let[z,A]of[[E,"#000"],[0,"#fff"]])l.lineWidth=E,l.strokeStyle=A,l.strokeRect($.x-z,$.y-z,$.w+2*z,$.h+2*z)},w=x=>{let S=s.getBoundingClientRect();v((x.clientX-S.left)/S.width*s.width,(x.clientY-S.top)/S.height*s.height)};s.addEventListener("pointerdown",x=>{s.setPointerCapture(x.pointerId),w(x)}),s.addEventListener("pointermove",x=>{s.hasPointerCapture(x.pointerId)&&w(x)}),o&&v(s.width/2,s.height/2);let k=k0(window,x=>{if(document.activeElement!==s||x.ctrlKey||x.altKey||x.metaKey)return;let S=v0(x.key,b,s.width,s.height,x.shiftKey);S&&(x.preventDefault(),v(S.x,S.y))});return document.body.append(u),u.showModal(),new Promise(x=>{let S=null;f.addEventListener("click",()=>{S=m,u.close()}),p.addEventListener("click",()=>u.close()),u.addEventListener("close",()=>{k(),u.remove(),x(S)})})}function gf(t,e,n){let r=structuredClone(t);if("house"in e)r.settings[e.house]=n;else{let o=r.floors.find(i=>i.id===e.floor);if(!o)return null;if(!("room"in e))o.wall_paint_outside=n;else{let i=o.rooms.find(s=>s.id===e.room);if(!i)return null;i.wall_paint=n}}return r}var _f=40,$l=class extends oe{static properties={options:{attribute:!1},fixed:{attribute:!1},value:{attribute:!1},disabled:{type:Boolean},placeholder:{attribute:!1},_query:{state:!0},_open:{state:!0},_cursor:{state:!0}};blurTimer;constructor(){super(),this.options=[],this.fixed=[],this.value=null,this.disabled=!1,this.placeholder="",this._query="",this._open=!1,this._cursor=0}get current(){return[...this.fixed,...this.options].find(e=>e.id===this.value)}get hits(){let e=this._query.trim().toLowerCase(),n=e.split(/\s+/).filter(Boolean),r=s=>{let a=`${s.label} ${s.id}`.toLowerCase();return n.every(c=>a.includes(c))},o=this.fixed.filter(s=>!e||r(s)),i=e?this.options.filter(r):this.options;return[...o,...i.slice(0,_f)]}get leftOut(){let e=this._query.trim().toLowerCase(),n=e.split(/\s+/).filter(Boolean),r=e?this.options.filter(o=>n.every(i=>`${o.label} ${o.id}`.toLowerCase().includes(i))).length:this.options.length;return Math.max(0,r-_f)}choose(e){this.value=e,this._query="",this._open=!1,this.dispatchEvent(new CustomEvent("change",{detail:{value:e},bubbles:!0,composed:!0}))}onKey(e){let n=this.hits;e.key==="ArrowDown"?(this._open=!0,this._cursor=Math.min(n.length-1,this._cursor+1),e.preventDefault()):e.key==="ArrowUp"?(this._cursor=Math.max(0,this._cursor-1),e.preventDefault()):e.key==="Enter"?(this._open&&n[this._cursor]&&this.choose(n[this._cursor].id),e.preventDefault()):e.key==="Escape"&&(this._open=!1,this._query="")}render(){let e=this.current,n=this._open?this.hits:[];return g`<div class="wrap">
      <input
        type="text"
        role="combobox"
        aria-expanded=${this._open}
        ?disabled=${this.disabled}
        placeholder=${e?e.label:this.placeholder}
        .value=${this._open?this._query:e?.label??""}
        @focus=${()=>{clearTimeout(this.blurTimer),this._open=!0,this._query="",this._cursor=0}}
        @blur=${()=>{this.blurTimer=setTimeout(()=>this._open=!1,150)}}
        @input=${r=>{this._query=r.target.value,this._cursor=0,this._open=!0}}
        @keydown=${this.onKey}
      />
      ${this._open?g`<ul class="list" role="listbox">
            ${n.length?y:g`<li class="empty">–</li>`}
            ${n.map((r,o)=>g`<li
                role="option"
                aria-selected=${r.id===this.value}
                class="${o===this._cursor?"cursor":""} ${r.id===this.value?"chosen":""}"
                @mousedown=${i=>i.preventDefault()}
                @click=${()=>this.choose(r.id)}
              >
                <span>${r.label}</span>${r.id.includes(".")?g`<small>${r.id}</small>`:y}
              </li>`)}
            ${this.leftOut>0?g`<li class="empty">… +${this.leftOut} · ${this.placeholder}</li>`:y}
          </ul>`:y}
    </div>`}static styles=[Ce,ce`
      :host {
        display: block;
        position: relative;
      }
      input {
        width: 100%;
        box-sizing: border-box;
        font: inherit;
        color: var(--nf-text);
        /* a theme may make the card colour see-through (glass themes): the field and its list must not */
        background-color: var(--nf-bg, #1c1c1c);
        background-image: linear-gradient(var(--nf-chrome-solid), var(--nf-chrome-solid));
        border: 1px solid var(--nf-line);
        border-radius: 10px;
        padding: 8px 10px;
      }
      input::placeholder {
        color: var(--nf-text);
        opacity: 0.9;
      }
      input:focus::placeholder {
        color: var(--nf-muted);
      }
      input:focus {
        outline: 2px solid var(--nf-accent);
        outline-offset: -1px;
      }
      .list {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(100% + 4px);
        z-index: 20;
        margin: 0;
        padding: 4px;
        list-style: none;
        max-height: 280px;
        overflow-y: auto;
        background-color: var(--nf-bg, #1c1c1c);
        background-image: linear-gradient(var(--nf-chrome-solid), var(--nf-chrome-solid));
        border: 1px solid var(--nf-line);
        border-radius: 10px;
        box-shadow: var(--nf-shadow);
      }
      li {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 6px 8px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 14px;
      }
      li small {
        color: var(--nf-muted);
        font-size: 11px;
      }
      li.cursor,
      li:hover {
        background: color-mix(in srgb, var(--nf-accent) 18%, transparent);
      }
      li.chosen {
        color: var(--nf-accent);
      }
      li.empty {
        color: var(--nf-muted);
        cursor: default;
      }
    `]};customElements.get("nf-entity-picker")||customElements.define("nf-entity-picker",$l);var Ct=t=>t.target.value,Sl=t=>Number.parseFloat(t.replace(",",".")),se=t=>Math.round(t*1e3)/1e3,bf=t=>t.wide?"nf-field nf-wide":"nf-field";function F(t,e,n,r,o=.01,i){return g`<label class="nf-field"
    >${e}
    <input
      type="number"
      inputmode="decimal"
      step=${o}
      min=${i??y}
      .value=${String(se(n))}
      ?disabled=${!t.admin}
      @change=${s=>{let a=Sl(Ct(s));Number.isFinite(a)&&r(a)}}
    />
  </label>`}function U(t,e,n,r,o={}){return g`<label class=${bf(o)} title=${o.title??y}
    >${e}
    <input type="text" .value=${n} placeholder=${o.placeholder??y} maxlength=${o.maxlength??y} ?disabled=${!t.admin} @change=${i=>r(Ct(i).trim())} />
  </label>`}function D(t,e,n,r,o,i={}){return g`<label class=${bf(i)} title=${i.title??y}
    >${e}
    <select ?disabled=${!t.admin} @change=${s=>o(Ct(s))}>
      ${r.map(([s,a])=>g`<option value=${s} ?selected=${s===n}>${a}</option>`)}
    </select>
  </label>`}function O(t,e,n,r,o={}){return g`<label class="nf-check ${o.wide===!1?"":"nf-wide"}" title=${o.title??y}
    ><input type="checkbox" .checked=${n} ?disabled=${!t.admin} @change=${i=>r(i.target.checked)} />
    ${e}</label
  >`}function de(t,e,n,r,o,i){let s=async()=>{let a=await mf({title:e,hint:t.t("photo_color_hint"),use:t.t("photo_color_use"),cancel:t.t("cancel"),failed:t.t("photo_color_failed")}),c=a&&i&&t.admin?gf(t.doc,i,a):null;c&&t.replace(c)};return g`<label class="nf-field"
    >${e}
    <span class="nf-color-row"
      ><input type="color" .value=${n??r} ?disabled=${!t.admin} @change=${a=>o(a.target.value)} />
      ${i?g`<button type="button" class="nf-link" ?disabled=${!t.admin} @click=${s}>${t.t("photo_color")}</button>`:y}
      ${n?g`<button type="button" class="nf-link" ?disabled=${!t.admin} @click=${()=>o(null)}>${t.t("wall_paint_default")}</button>`:y}</span
    ></label
  >`}function I(t,e,n,r,o,i){let s=r===void 0?null:r?t.t("entity_auto",{name:G(t.hass,r)}):t.t("entity_auto_none"),a=[...s!==null?[{id:"__auto",label:s}]:[],{id:"none",label:t.t("entity_none")}];return g`<label class="nf-field nf-wide"
    >${e}
    <nf-entity-picker
      .options=${o}
      .fixed=${a}
      .value=${n??(s!==null?"__auto":"none")}
      .placeholder=${t.t("entity_search")}
      ?disabled=${!t.admin}
      @change=${l=>{l.stopPropagation(),i(l.detail.value==="__auto"?null:l.detail.value)}}
    ></nf-entity-picker>
  </label>`}function Ji(t,e,n,r){let o=ff(t.hass,n);return g`<label class="nf-field nf-wide"
    >${e}
    <nf-entity-picker
      .options=${o}
      .fixed=${[{id:"none",label:t.t("entity_none")}]}
      .value=${n??"none"}
      .placeholder=${t.t("service_search")}
      ?disabled=${!t.admin}
      @change=${i=>{i.stopPropagation(),r(i.detail.value==="none"?null:i.detail.value)}}
    ></nf-entity-picker>
  </label>`}var $0=new Set(["light","switch","cover","fan","climate","lock","media_player","vacuum","scene","script","input_boolean","button","input_button","number","input_number","select","input_select","humidifier","water_heater","valve","siren","camera"]);function Qi(t,e,n,r,o){let i=e?.split(".")[0]??"",s=$0.has(i)?p=>p.startsWith(`${i}.`):()=>!0,a=H(t.hass,s);a.length===0&&(a=H(t.hass,()=>!0));let c=typeof n?.entity_id=="string"?n.entity_id:null,l=(p,_)=>{let m={...n??{}};_==null||_===""||_==="none"?delete m[p]:m[p]=_,r(Object.keys(m).length?m:null)},u=e?.split(".")[1]??"",h=(i&&u?t.hass?.services?.[i]?.[u]:void 0)?.fields??{},f=(p,_,m,b)=>p in h?F(t,h[p]?.name||p,typeof n?.[p]=="number"?n[p]:_,v=>l(p,Math.min(m,Math.max(_,v))),b,_):y;return g`${I(t,t.t("service_target_entity"),c,void 0,a,p=>l("entity_id",p))}
    ${o&&o!=="none"&&!c&&t.admin?g`<div class="nf-actions nf-wide"><button type="button" class="nf-btn" @click=${()=>l("entity_id",o)}>↗ ${t.t("service_use_linked",{name:G(t.hass,o)})}</button></div>`:y}
    ${f("brightness_pct",0,100,5)} ${f("color_temp_kelvin",2e3,6500,100)} ${f("kelvin",2e3,6500,100)} ${f("transition",0,60,.5)} ${f("position",0,100,5)} ${f("temperature",5,35,.5)}`}function sr(t,e,n){return n?(n.includes(":")?n:`mdi:${n}`).replace(/[^a-z0-9:-]/gi,""):t.hass?Xd(t.hass,e):null}function Wt(t,e,n){let r=e?(e.includes(":")?e:`mdi:${e}`).replace(/[^a-z0-9:-]/gi,""):"";return g`<label class="nf-field nf-wide" title=${t.t("marker_icon_hint")}
    >${t.t("marker_icon")}
    <span class="nf-icon-row">
      <input type="text" placeholder="mdi:thermometer" .value=${e??""} ?disabled=${!t.admin} @change=${o=>n(Ct(o).trim().replace(/^mdi:/,"")||null)} />
      ${r?pf(`<ha-icon icon="${r}"></ha-icon>`):y}
    </span>
  </label>`}function ar(t,e,n){return g`<label class="nf-field nf-wide" title=${t.t("marker_show_hint")}
    >${t.t("marker_show")}
    <select ?disabled=${!t.admin} @change=${r=>n(Ct(r)||null)}>
      <option value="" ?selected=${!e}>${t.t("marker_show_auto")}</option>
      ${_d.map(r=>g`<option value=${r} ?selected=${r===e}>${t.t(`marker_show_${r}`)}</option>`)}
    </select>
  </label>`}function lr(t,e,n){let r=e??{},o=i=>s=>{let a={...r,[i]:Math.round(Math.max(-5,Math.min(5,s))*100)/100};n(a.x||a.z||a.y?a:null)};return g`<details class="nf-wide nf-pin-shift" ?open=${!!e}>
    <summary>${t.t("pin_shift")}</summary>
    <div class="nf-form">
      ${F(t,"\u2194 x",r.x??0,o("x"),.05)} ${F(t,"\u2195 z",r.z??0,o("z"),.05)} ${F(t,t.t("pin_shift_up"),r.y??0,o("y"),.05)}
      ${e?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>n(null)}>${t.t("height_auto")}</button>`:y}
      <p class="nf-sub nf-wide">${t.t("pin_shift_hint")}</p>
    </div>
  </details>`}var J=(...t)=>g`<div class="nf-actions">${t}</div>`,R=(t,e="")=>g`<p class="nf-sub ${e}">${t}</p>`;function es(t,e,n){return g`<label class="nf-field" title=${t.t("light_kelvin_hint")}
    >${t.t("light_kelvin")}
    <input
      type="number"
      min="2000"
      max="6500"
      step="100"
      placeholder=${t.t("light_kelvin_auto")}
      .value=${e?String(e):""}
      ?disabled=${!t.admin}
      @change=${r=>{let o=Number(Ct(r));n(Ct(r).trim()===""||Number.isNaN(o)?null:Math.min(6500,Math.max(2e3,Math.round(o))))}}
    />
  </label>`}function Rn(t,e,n,r={}){let o=r.lowest??10;return g`<label class="nf-field" title=${t.t(r.hint??"glow_scale_hint")}
    >${t.t(r.label??"glow_scale")}
    <input
      type="number"
      min=${o}
      max="150"
      step="5"
      .value=${String(Math.round((e??1)*100))}
      ?disabled=${!t.admin}
      @change=${i=>{let s=Number(Ct(i)),a=Math.min(150,Math.max(o,Ct(i).trim()===""||Number.isNaN(s)?100:s))/100;n(Math.abs(a-1)<.001?null:a)}}
    />
  </label>`}function yf(t,e,n){let r=t.find(c=>c.person===e),o="sensor"in n?n.sensor&&n.sensor!=="none"?n.sensor:null:r?.sensor??null,i="room"in n?n.room||null:r?.room??null,s=t.filter(c=>c.person!==e);if(!o&&!i)return s;let a=i?{person:e,sensor:o,room:i}:{person:e,sensor:o};return r?t.map(c=>c.person===e?a:c):[...s,a]}function wf(t,e){let n=e.slice(e.indexOf(".")+1),r=o=>o.id.includes(n)&&/(area|room|raum|bermuda|espresense)/.test(o.id);return[...t.filter(r),...t.filter(o=>!r(o))]}function vf(t){let e=t.target?`, target: { x: ${t.target.x}, y: ${t.target.y}, z: ${t.target.z} }`:"";return`start_view: { theta: ${t.theta}, phi: ${t.phi}, radius: ${t.radius}${e} }`}function kf(t){let e=t.trim();if(!e)return{ok:!0,value:null};try{let n=JSON.parse(e);return n&&typeof n=="object"&&!Array.isArray(n)?{ok:!0,value:n}:{ok:!1}}catch{return{ok:!1}}}function xo(t,e,n){let r=[...t],[o]=r.splice(e,1);return r.splice(Math.max(0,Math.min(r.length,e+n)),0,o),r}var Vt=(t,e)=>t.filter((n,r)=>r!==e),cr=(t,e,n)=>t.map((r,o)=>o===e?{...r,...n}:r),Mt=t=>t.length>0?t:void 0;var S0=["scene","script","automation","button","input_button","switch","input_boolean","light","fan","cover","lock"],M0=40,E0=20,R0=30,A0=["music","url","playlist","SPOTIFY","AMAZON_MUSIC","TUNEIN","APPLE_MUSIC"],Ml={navigate:"/lovelace/rollos",more_info:"cover.wohnzimmer",service:"script.turn_on",fire_dom_event:""},$o=(t,e,n,r=!1)=>g`<button class="nf-pin" title=${t} ?disabled=${r} @click=${n}>${e}</button>`;function F0(t){let e=t.doc.settings.favorites??[],n=a=>t.change(c=>c.settings.favorites=Mt(a)),r=t.doc.floors,o=t.doc.settings.favorite_floors??{},i=H(t.hass,a=>S0.includes(a.split(".")[0])&&!e.includes(a)),s=(a,c)=>g`<div class="nf-row nf-dev-row">
    <span class="nf-dev-name"><span>${G(t.hass,a)}</span></span>
    ${r.length>1?g`<select title=${t.t("favorite_floor")} .value=${o[a]??""} @change=${l=>{let u=l.target.value,d={...o};u?d[a]=u:delete d[a],t.change(h=>h.settings.favorite_floors=Object.keys(d).length?d:void 0)}}>
          <option value="">${t.t("favorite_all_floors")}</option>
          ${r.map(l=>g`<option value=${l.id} ?selected=${o[a]===l.id}>${l.name}</option>`)}
        </select>`:y}
    ${$o(t.t("move_up"),"\u2191",()=>n(xo(e,c,-1)),c===0)}
    ${$o(t.t("move_down"),"\u2193",()=>n(xo(e,c,1)),c===e.length-1)}
    ${$o(t.t("delete"),"\u2715",()=>n(Vt(e,c)))}
  </div>`;return g`<summary>${t.t("favorites")}${e.length>0?g` <span class="nf-lib-count">${e.length}</span>`:y}</summary>
    ${R(t.t("favorites_hint"))} ${e.map(s)}
    ${e.length<M0?g`<div class="nf-form">${I(t,t.t("favorites_add"),null,void 0,i,a=>a&&a!=="none"&&!e.includes(a)&&n([...e,a]))}</div>`:y}`}function z0(t,e){let n=t.doc.settings.outside_hidden??[],r=s=>t.change(a=>a.settings.outside_hidden=Mt(s)),o=new Set(t.hass?mh(t.hass,t.doc.floors):[]),i=H(t.hass,s=>!n.includes(s)&&o.has(s));return g`${e?T0(t,e):y}
    <h4>${t.t("outside_hidden")}${n.length>0?g` <span class="nf-lib-count">${n.length}</span>`:y}</h4>
    ${R(t.t("outside_hidden_hint"))}
    ${n.map((s,a)=>g`<div class="nf-row nf-dev-row"><span class="nf-dev-name"><span>${G(t.hass,s)}</span></span>${$o(t.t("delete"),"\u2715",()=>r(Vt(n,a)))}</div>`)}
    <div class="nf-form">${I(t,t.t("outside_hidden_add"),null,void 0,i,s=>s&&s!=="none"&&!n.includes(s)&&r([...n,s]))}</div>`}function T0(t,e){let n=t.doc.settings.outside_view??null,r=()=>{let o=e();o&&t.change(i=>i.settings.outside_view=o)};return g`${R(t.t("outside_view_hint"))}
    ${J(g`<button class="nf-btn" @click=${r}>${t.t("outside_view_set")}</button>`,n?g`<button class="nf-btn" @click=${()=>t.change(o=>o.settings.outside_view=null)}>${t.t("outside_view_reset")}</button>`:y)}`}function P0(t){let e=t.doc.settings.own_alerts??[],n=l=>t.change(u=>u.settings.own_alerts=Mt(l)),r=(l,u)=>n(cr(e,l,u)),o=[["",t.t("own_alert_house")],...t.doc.floors.flatMap(l=>l.rooms.map(u=>[u.id,`${u.name} \xB7 ${l.name}`]))],i=(l,u)=>g`<div class="nf-form nf-own-button">
    ${I(t,t.t("own_alert_entity"),l.entity||null,void 0,H(t.hass,()=>!0),d=>r(u,{entity:d&&d!=="none"?d:""}))}
    ${U(t,t.t("own_alert_state"),l.state??"",d=>r(u,{state:d||null}),{placeholder:t.hass?.states[l.entity]?.state??"on \xB7 <20 \xB7 >80"})}
    ${U(t,t.t("own_alert_text"),l.text,d=>r(u,{text:d||t.t("own_alert_new")}),{wide:!0,maxlength:120})}
    ${D(t,t.t("room"),l.room_id??"",o,d=>r(u,{room_id:d||null}),{wide:!0})}
    ${de(t,t.t("own_alert_color"),l.color??null,"#ffb547",d=>r(u,{color:d}))}
    ${D(t,t.t("own_alert_tap"),l.tap??"",[["",t.t("own_alert_tap_info")],["toggle",t.t("own_alert_tap_toggle")],["room",t.t("own_alert_tap_room")]],d=>r(u,{tap:d||null}))}
    <div class="nf-actions nf-wide"><button class="nf-btn nf-danger" @click=${()=>n(Vt(e,u))}>${t.t("delete")}</button></div>
  </div>`,s=t.doc.settings,a=[1,2,3,4,5,6,8,10,12].map(l=>[String(l),String(l)]),c=g`<div class="nf-form">
    ${D(t,t.t("alerts_max"),String(s.alerts_max??3),a,l=>t.change(u=>u.settings.alerts_max=Number(l)===3?void 0:Number(l)))}
    ${D(t,t.t("alerts_rows"),String(s.alerts_rows??1),[["1","1"],["2","2"]],l=>t.change(u=>u.settings.alerts_rows=l==="2"?2:void 0))}
    ${R(t.t("alerts_bar_hint"),"nf-wide")}
  </div>`;return g`<h4>⚠ ${t.t("own_alerts")}</h4>
    ${c} ${R(t.t("own_alerts_hint"))} ${e.map(i)}
    ${e.length<40?J(g`<button class="nf-btn" @click=${()=>n([...e,{id:C("alert"),entity:"",state:null,text:t.t("own_alert_new")}])}>+ ${t.t("own_alert_add")}</button>`):y}`}function I0(t){let e=t.doc.settings.circuits??[],n=a=>t.change(c=>c.settings.circuits=Mt(a)),r=(a,c)=>n(cr(e,a,c)),o=t.doc.floors.flatMap(a=>a.rooms.map(c=>({id:c.id,label:t.doc.floors.length>1?`${c.name} \xB7 ${a.name}`:c.name}))),i=a=>o.find(c=>c.id===a)?.label??a,s=(a,c)=>g`<div class="nf-form nf-own-button">
    ${U(t,t.t("circuit_name"),a.name,l=>r(c,{name:l||t.t("circuit_new")}),{wide:!0,maxlength:80})}
    <div class="nf-wide">${a.rooms.map(l=>g`<span class="nf-chip">${i(l)} <button class="nf-btn nf-field-btn" title=${t.t("delete")} @click=${()=>r(c,{rooms:a.rooms.filter(u=>u!==l)})}>✕</button></span>`)}</div>
    ${D(t,t.t("circuit_add_room"),"",[["","\u2013"],...o.filter(l=>!a.rooms.includes(l.id)).map(l=>[l.id,l.label])],l=>l&&r(c,{rooms:[...a.rooms,l]}),{wide:!0})}
    <div class="nf-actions nf-wide"><button class="nf-btn nf-danger" @click=${()=>n(Vt(e,c))}>${t.t("delete")}</button></div>
  </div>`;return g`<h4>🔌 ${t.t("circuits")}</h4>
    ${R(t.t("circuits_hint"))} ${e.map(s)}
    ${e.length<120?J(g`<button class="nf-btn" @click=${()=>n([...e,{id:C("circuit"),name:t.t("circuit_new"),rooms:[]}])}>+ ${t.t("circuit_add")}</button>`):y}`}function O0(t){let e=t.doc.settings.calendars??[],n=a=>t.change(c=>c.settings.calendars=Mt(a)),r=H(t.hass,a=>a.startsWith("calendar.")&&!e.includes(a)),o=(a,c)=>g`<div class="nf-row nf-dev-row">
    <span class="nf-dev-name"><span>${G(t.hass,a)}</span></span>
    ${$o(t.t("delete"),"\u2715",()=>n(Vt(e,c)))}
  </div>`,i=t.t,s=t.doc.settings.today_days??1;return g`<h4>📅 ${i("today_calendars")}</h4>
    ${R(i("today_calendars_hint"))} ${e.map(o)}
    ${e.length<12?g`<div class="nf-form">${I(t,i("favorites_add"),null,void 0,r,a=>a&&a!=="none"&&!e.includes(a)&&n([...e,a]))}</div>`:y}
    ${e.length?g`<div class="nf-form">
          ${D(t,i("today_days"),String(s),[1,2,3,5,7].map(a=>[String(a),i(a===1?"today_days_one":"today_days_n",{n:a})]),a=>t.change(c=>c.settings.today_days=Number(a)>1?Number(a):void 0))}
        </div>`:y}
    ${D0(t)}`}function D0(t){let e=t.t,n=t.doc.settings.forecast??null,r=o=>t.change(i=>i.settings.forecast=o??void 0);return g`<h4>🌦 ${e("forecast")}</h4>
    ${R(e("forecast_hint"))}
    <div class="nf-form">
      ${D(t,e("forecast_days"),n?String(n.days):"0",[0,3,5,7].map(o=>[String(o),o?e("today_days_n",{n:o}):e("forecast_off")]),o=>r(Number(o)>0?{days:Number(o),corner:n?.corner??"top_right"}:null))}
      ${n?D(t,e("forecast_corner"),n.corner,[["top_right",e("clock_top_right")],["top_left",e("clock_top_left")]],o=>r({...n,corner:o==="top_left"?"top_left":"top_right"})):y}
    </div>`}function L0(t){let e=t.doc.settings.media_presets??[],n=s=>t.change(a=>a.settings.media_presets=Mt(s)),r=(s,a)=>n(cr(e,s,a)),o=[...new Set(t.doc.floors.flatMap(s=>[...s.placements.map(a=>a.entity_id),...s.furniture.map(a=>a.entity??"")]).filter(s=>s.startsWith("media_player.")))],i=(s,a)=>g`<div class="nf-form nf-own-button">
    ${U(t,t.t("own_button_label"),s.label,c=>r(a,{label:c||"Radio"}),{maxlength:60})}
    ${U(t,t.t("preset_type"),s.type,c=>r(a,{type:c||"music"}),{title:t.t("preset_type_hint")})}
    ${U(t,t.t("preset_content"),s.content,c=>r(a,{content:c}),{wide:!0,title:t.t("preset_content_hint"),placeholder:"https://\u2026 \xB7 spotify:playlist:\u2026 \xB7 Rock Antenne"})}
    ${o.length>1?g`<div class="nf-sub nf-wide">${t.t("preset_speakers")}</div>
          ${o.map(c=>O(t,G(t.hass,c),!!s.speakers?.includes(c),l=>r(a,{speakers:Mt(l?[...s.speakers??[],c]:(s.speakers??[]).filter(u=>u!==c))}),{wide:!1}))}`:y}
    <div class="nf-actions nf-wide"><button class="nf-btn nf-danger" @click=${()=>n(Vt(e,a))}>${t.t("delete")}</button></div>
  </div>`;return g`<h4>${t.t("presets")}</h4>
    ${R(t.t("presets_hint"))}
    <datalist id="nf-preset-types">${A0.map(s=>g`<option value=${s}></option>`)}</datalist>
    ${e.map(i)}
    ${e.length<R0?J(g`<button class="nf-btn" @click=${()=>n([...e,{id:C("preset"),label:"Radio",type:"music",content:""}])}>+ ${t.t("preset_add")}</button>`):y}`}function El(t,e,n){let r=e.action==="fire_dom_event"?'{"browser_mod": {"service": "browser_mod.popup", "data": {"title": "Rollos", "content": {"type": "custom:my-cover-card"}}}}':'{"entity_id": "script.party"}',o=a=>{let c=a.target;c.setCustomValidity("");let l=kf(c.value);if(l.ok)return n(l.value);c.setCustomValidity(t.t("own_data_bad")),c.reportValidity()},i=Object.keys(e.data??{}).some(a=>a!=="entity_id"),s=g`<label class="nf-field nf-wide" title=${t.t("own_data_hint")}
    >${t.t("own_data")}
    <textarea rows="4" spellcheck="false" placeholder=${r} .value=${e.data?JSON.stringify(e.data,null,1):""} @change=${o}></textarea>
  </label>`;return e.action==="fire_dom_event"?s:g`<details class="nf-wide nf-pin-shift" ?open=${i}>
    <summary>${t.t("own_data")}</summary>
    ${s}
  </details>`}function H0(t){let e=t.doc.settings.buttons??[],n=s=>t.change(a=>a.settings.buttons=Mt(s)),r=(s,a)=>n(cr(e,s,a)),o=ka.map(s=>[s,t.t(`own_action_${s}`)]),i=(s,a)=>g`<div class="nf-form nf-own-button">
    ${U(t,t.t("own_button_label"),s.label,c=>r(a,{label:c||t.t("own_button_new")}),{maxlength:60})}
    ${D(t,t.t("own_button_action"),s.action,o,c=>r(a,{action:c}))} ${Wt(t,s.icon??null,c=>r(a,{icon:c}))}
    ${s.action==="service"?Ji(t,t.t("own_target_service"),s.target??null,c=>r(a,{target:c})):s.action==="more_info"?I(t,t.t("own_target_more_info"),s.target??null,void 0,H(t.hass,()=>!0),c=>r(a,{target:c&&c!=="none"?c:null})):s.action!=="fire_dom_event"?U(t,t.t(`own_target_${s.action}`),s.target??"",c=>r(a,{target:c||null}),{wide:!0,placeholder:Ml[s.action]}):y}
    ${s.action==="service"?Qi(t,s.target,s.data,c=>r(a,{data:c})):y}
    ${s.action==="service"||s.action==="fire_dom_event"?El(t,s,c=>r(a,{data:c})):y}
    ${I(t,t.t("own_button_state"),s.state_entity??null,void 0,H(t.hass,c=>/^(switch|light|input_boolean|binary_sensor|fan|cover|media_player|climate|lock|person|device_tracker)\./.test(c)),c=>r(a,{state_entity:c&&c!=="none"?c:null}))}
    <div class="nf-actions nf-wide">
      <button class="nf-btn" ?disabled=${a===0} @click=${()=>n(xo(e,a,-1))}>↑</button>
      <button class="nf-btn nf-danger" @click=${()=>n(Vt(e,a))}>${t.t("delete")}</button>
    </div>
  </div>`;return g`<h4>${t.t("own_buttons")}</h4>
    ${R(t.t("own_buttons_hint"))} ${e.map(i)}
    ${e.length<E0?J(g`<button class="nf-btn" @click=${()=>n([...e,{id:C("btn"),label:t.t("own_button_new"),action:"navigate",target:null}])}>+ ${t.t("own_button_add")}</button>`):y}`}function C0(t){let e=t.doc.settings.room_facts_off??[],n=["sun","comfort","air","circuits"].map(r=>O(t,t.t(`room_fact_${r}`),!e.includes(r),o=>t.change(i=>i.settings.room_facts_off=Mt(o?e.filter(s=>s!==r):[...e,r]))));return g`<h4>${t.t("room_facts")}</h4><div class="nf-form">${n}</div>`}function W0(t){let e=t.doc.settings.quick_controls??[],n=l=>t.change(u=>u.settings.quick_controls=l.length?l:null),r=(l,u)=>n(cr(e,l,u)),o=H(t.hass,l=>/^(light|switch|cover|climate|fan|scene|script|button|input_boolean|input_button|camera|alarm_control_panel|lock)\./.test(l)),i=t.doc.floors.flatMap(l=>l.rooms.filter(u=>u.area_id).map(u=>({id:u.area_id,name:t.doc.floors.length>1?`${l.name} \xB7 ${u.name}`:u.name}))),s=(l,u)=>{if(!u||!t.hass)return;let d=e[l],h=Object.keys(t.hass.states).filter(f=>{if(!/^(light|switch|cover|climate|fan)\./.test(f)||d.entities.includes(f))return!1;let p=t.hass?.entities?.[f],_=p?.device_id?t.hass?.devices?.[p.device_id]:void 0;return(p?.area_id??_?.area_id)===u});h.length&&r(l,{entities:[...d.entities,...h].slice(0,30)})},a=l=>{let u=e[l],d=Object.keys(t.hass?.states??{}).filter(h=>h.startsWith("camera.")&&!u.entities.includes(h));d.length&&r(l,{entities:[...u.entities,...d].slice(0,30)})},c=(l,u)=>g`<div class="nf-form nf-own-button">
    ${U(t,t.t("own_button_label"),l.label,d=>r(u,{label:d||t.t("quick_group_new")}),{maxlength:60})}
    ${Wt(t,l.icon??null,d=>r(u,{icon:d}))}
    ${l.entities.map(d=>g`<span class="nf-chip nf-wide">${G(t.hass,d)} <button class="nf-btn nf-field-btn" title=${t.t("delete")} @click=${()=>r(u,{entities:l.entities.filter(h=>h!==d)})}>✕</button></span>`)}
    ${l.entities.length<30?g`${I(t,t.t("quick_group_add_entity"),null,void 0,o.filter(d=>!l.entities.includes(d.id)),d=>d&&d!=="none"&&r(u,{entities:[...l.entities,d]}))}
        ${i.length?D(t,t.t("quick_group_from_room"),"",[["","\u2013"],...i.map(d=>[d.id,d.name])],d=>s(u,d),{wide:!0}):y}
        <div class="nf-actions nf-wide"><button class="nf-btn" @click=${()=>a(u)}>📷 ${t.t("quick_group_add_cameras")}</button></div>`:y}
    <div class="nf-actions nf-wide">
      <button class="nf-btn" ?disabled=${u===0} @click=${()=>n(xo(e,u,-1))}>↑</button>
      <button class="nf-btn nf-danger" @click=${()=>n(Vt(e,u))}>${t.t("delete")}</button>
    </div>
  </div>`;return g`<h4>${t.t("quick_controls")}</h4>
    ${R(t.t("quick_controls_hint"))} ${e.map(c)}
    ${e.length<12?J(g`<button class="nf-btn" @click=${()=>n([...e,{id:C("qd"),label:t.t("quick_group_new"),icon:"mdi:lightbulb-group",entities:[]}])}>+ ${t.t("quick_group_add")}</button>`):y}`}function xf(t){let e=t.t,n=t.doc.settings.tablet_ui??{},r=o=>t.change(i=>{let s={...i.settings.tablet_ui??{},...o};i.settings.tablet_ui=s});return g`<details class="nf-section" data-fold="tablet_ui" open>
    <summary>📱 ${e("tablet_ui_title")}</summary>
    ${R(e("tablet_ui_hint"))}
    <div class="nf-form">
      ${D(t,e("tablet_sidebar_pos"),n.sidebar??"off",[["right",e("tablet_side_right")],["left",e("tablet_side_left")],["off",e("tablet_side_off")]],o=>r({sidebar:o}))}
      ${D(t,e("tablet_sidebar_style"),n.sidebar_style??"card",[["card",e("tablet_style_card")],["clean",e("tablet_style_clean")],["minimal",e("tablet_style_minimal")]],o=>r({sidebar_style:o}))}
      ${D(t,e("tablet_clock_size"),n.clock_size??"normal",[["normal",e("tablet_size_normal")],["large",e("tablet_size_large")],["xl",e("tablet_size_xl")]],o=>r({clock_size:o}))}
      ${de(t,e("tablet_clock_color"),n.clock_color??null,"#f3f5f8",o=>r({clock_color:o}))}
      ${O(t,e("tablet_sidebar_clock"),n.sidebar_clock!==!1,o=>r({sidebar_clock:o}))}
      ${O(t,e("tablet_clock_seconds"),!!n.clock_seconds,o=>r({clock_seconds:o}))}
      ${O(t,e("tablet_sidebar_weather"),n.sidebar_weather!==!1,o=>r({sidebar_weather:o}))}
      ${O(t,e("tablet_sidebar_summary"),n.sidebar_summary!==!1,o=>r({sidebar_summary:o}))}
      ${O(t,e("tablet_sidebar_people"),n.sidebar_people!==!1,o=>r({sidebar_people:o}))}
      ${O(t,e("tablet_sidebar_energy"),n.sidebar_energy!==!1,o=>r({sidebar_energy:o}))}
      ${O(t,e("tablet_sidebar_media"),n.sidebar_media!==!1,o=>r({sidebar_media:o}))}
      ${D(t,e("tablet_dock_style"),n.dock_style??"pill",[["pill",e("tablet_dock_pill")],["clean",e("tablet_dock_clean")],["large",e("tablet_dock_large")]],o=>r({dock_style:o}))}
      ${O(t,e("tablet_show_quick_dock"),n.show_quick_dock!==!1,o=>r({show_quick_dock:o}))}
      ${O(t,e("tablet_show_nav_kiosk"),!!n.show_nav_in_kiosk,o=>r({show_nav_in_kiosk:o}))}
      ${O(t,e("tablet_show_central"),n.show_central!==!1,o=>r({show_central:o}))}
      ${O(t,e("tablet_show_walk"),n.show_walk!==!1,o=>r({show_walk:o}))}
      ${O(t,e("tablet_show_legend"),n.show_legend!==!1,o=>r({show_legend:o}))}
      ${O(t,e("tablet_sidebar_appliances"),n.sidebar_appliances!==!1,o=>r({sidebar_appliances:o}))}
      ${O(t,e("tablet_show_cam_bookmarks"),n.show_cam_bookmarks!==!1,o=>r({show_cam_bookmarks:o}))}
      ${t.hass?I(t,e("tablet_price_entity"),n.price_entity??null,void 0,H(t.hass,o=>o.startsWith("sensor.")),o=>r({price_entity:o==="none"?null:o})):y}
      ${t.hass?I(t,e("tablet_pip_camera"),n.pip_camera??null,void 0,H(t.hass,o=>o.startsWith("camera.")),o=>r({pip_camera:o==="none"?null:o})):y}
      ${t.hass?I(t,e("tablet_pip_trigger"),n.pip_trigger??null,void 0,H(t.hass,o=>/^(binary_sensor|button|input_button|event|input_boolean)\./.test(o)),o=>r({pip_trigger:o==="none"?null:o})):y}
      ${F(t,e("tablet_pip_duration"),n.pip_duration??20,o=>r({pip_duration:Math.max(5,Math.min(120,Math.round(o)))}),5,5)}
      ${F(t,e("tablet_screensaver"),n.screensaver_minutes??0,o=>r({screensaver_minutes:Math.max(0,Math.min(60,Math.round(o)))}),1,0)}
    </div>
  </details>`}function ts(t){return g`<details class="nf-section" data-fold="quick_controls"><summary>🎛️ ${t.t("quick_controls")}</summary>${W0(t)}</details>`}function ns(t){return g`<details class="nf-section">${F0(t)} ${H0(t)} ${P0(t)} ${I0(t)} ${O0(t)} ${L0(t)} ${C0(t)}</details>`}function $f(t,e){return g`<details class="nf-section" data-fold="outside_area">
    <summary>🌳 ${t.t("outside_area")}</summary>
    ${z0(t,e)}
  </details>`}function Sf(t,e){let n=t.doc.settings.start_view??null,r=()=>{let o=e();o&&t.change(i=>i.settings.start_view=o)};return g`<details class="nf-section" data-fold="start_view">
    <summary>${t.t("start_view")}</summary>
    ${R(t.t("start_view_hint"))}
    ${J(g`<button class="nf-btn nf-primary" @click=${r}>${t.t("start_view_set")}</button>`,n?g`<button class="nf-btn" @click=${()=>t.change(o=>o.settings.start_view=null)}>${t.t("start_view_reset")}</button>`:y)}
    ${n?g`${R(t.t("start_view_saved"))} ${R(t.t("start_view_card"))}<code class="nf-code">${vf(n)}</code>`:y}
  </details>`}function rs(t){let e=t.doc.presence.map(c=>c.person),n=[...new Set([...Object.keys(t.hass?.states??{}).filter(c=>c.startsWith("person.")).sort(),...e])],r=H(t.hass,ke),o=t.doc.floors.flatMap(c=>c.rooms.map(l=>({id:l.id,label:t.doc.floors.length>1?`${c.name} \xB7 ${l.name}`:l.name}))),i=(c,l)=>t.replace({...structuredClone(t.doc),presence:yf(t.doc.presence,c,l)}),s=c=>{let l=t.doc.presence.find(d=>d.person===c),u=!c.startsWith("person.");return g`${I(t,`${G(t.hass,c)} \xB7 ${t.t("presence_sensor")}`,l?.sensor??null,void 0,wf(r,c),d=>i(c,{sensor:d}))}
      <label class="nf-field">${t.t("presence_room")}
        <select ?disabled=${!t.admin} .value=${l?.room??""} @change=${d=>i(c,{room:d.target.value||null})}>
          <option value="">${t.t("presence_room_none")}</option>
          ${o.map(d=>g`<option value=${d.id} ?selected=${l?.room===d.id}>${d.label}</option>`)}
        </select>
      </label>
      ${u?g`<button class="nf-btn" ?disabled=${!t.admin} @click=${()=>t.replace({...structuredClone(t.doc),presence:t.doc.presence.filter(d=>d.person!==c)})}>${t.t("delete")}</button>`:y}`},a=H(t.hass,c=>hf(c)&&!n.includes(c));return g`<details class="nf-section" data-fold="presence">
    <summary>${t.t("presence")}</summary>
    <div class="nf-form">${O(t,t.t("presence_overview"),!!t.doc.settings.presence_overview,c=>t.change(l=>{l.settings.presence_overview=c}))}</div>
    ${R(t.t("presence_overview_hint"))}
    <div class="nf-form">${n.length>0?n.map(s):g`<p class="nf-sub nf-wide">${t.t("no_persons")}</p>`}</div>
    <div class="nf-form">${I(t,t.t("presence_add"),null,void 0,a,c=>c&&c!=="none"&&t.replace({...structuredClone(t.doc),presence:[...t.doc.presence,{person:c,sensor:null}]}))}</div>
    ${R(t.t("presence_hint"))}
  </details>`}function Mf(t,e){return g`<details class="nf-section" data-fold="ble">
    <summary>${t.t("ble")}</summary>
    ${R(t.t("ble_hint"))}
    <nf-ble-locate .host=${t} .doc=${e}></nf-ble-locate>
  </details>`}var{I:vR}=Nu;var Ef=t=>t.strings===void 0;var V0={},Rf=(t,e=V0)=>t._$AH=e;var So=(t,e)=>{let n=t._$AN;if(n===void 0)return!1;for(let r of n)r._$AO?.(e,!1),So(r,e);return!0},os=t=>{let e,n;do{if((e=t._$AM)===void 0)break;n=e._$AN,n.delete(t),t=e}while(n?.size===0)},Af=t=>{for(let e;e=t._$AM;t=e){let n=e._$AN;if(n===void 0)e._$AN=n=new Set;else if(n.has(t))break;n.add(t),K0(e)}};function N0(t){this._$AN!==void 0?(os(this),this._$AM=t,Af(this)):this._$AM=t}function B0(t,e=!1,n=0){let r=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(e)if(Array.isArray(r))for(let i=n;i<r.length;i++)So(r[i],!1),os(r[i]);else r!=null&&(So(r,!1),os(r));else So(this,t)}var K0=t=>{t.type==Xi.CHILD&&(t._$AP??=B0,t._$AQ??=N0)},is=class extends rn{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,n,r){super._$AT(e,n,r),Af(this),this.isConnected=e._$AU}_$AO(e,n=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),n&&(So(this,e),os(this))}setValue(e){if(Ef(this._$Ct))this._$Ct._$AI(e,this);else{let n=[...this._$Ct._$AH];n[this._$Ci]=e,this._$Ct._$AI(n,this,0)}}disconnected(){}reconnected(){}};var Rl=new WeakMap,Ff=Mn(class extends is{render(t){return y}update(t,[e]){let n=e!==this.G;return n&&this.rt(void 0),(n||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),y}rt(t){if(this.G!==void 0)if(this.isConnected||(t=void 0),typeof this.G=="function"){let e=this.ht??globalThis,n=Rl.get(e);n===void 0&&(n=new WeakMap,Rl.set(e,n)),n.get(this.G)!==void 0&&this.G.call(this.ht,void 0),n.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return typeof this.G=="function"?Rl.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var zf=t=>t.trim().toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40);function Tf(t){let e=t.t,n=t.doc.settings.card_templates??{},r=Object.keys(n),o=a=>t.change(c=>{c.settings.card_templates=Object.keys(a).length?a:void 0});t.loadCardEditor?.();let i=a=>{t.hass?.callService("nextfloor","reload_screens",a?{template:a}:{})},s=a=>{let c=zf(a.value);!c||c in n||r.length>=20||(a.value="",o({...n,[c]:{}}))};return g`<details class="nf-section" data-fold="card_templates">
    <summary>${e("card_templates")}${r.length?g` <span class="nf-lib-count">${r.length}</span>`:y}</summary>
    ${R(e("card_templates_hint"))}
    ${r.map(a=>g`<details class="nf-section">
        <summary>${a}</summary>
        <nextfloor-card-editor
          .hass=${t.hass}
          ${Ff(c=>c&&c.setConfig({type:"custom:nextfloor-card",...n[a]}))}
          @config-changed=${c=>{c.stopPropagation();let{type:l,template:u,...d}=c.detail.config;o({...n,[a]:d})}}
        ></nextfloor-card-editor>
        ${t.admin?g`<div class="nf-actions">
              <button class="nf-btn" @click=${()=>i(a)}>${e("template_reload")}</button>
              <button class="nf-btn nf-danger" @click=${()=>o(Object.fromEntries(Object.entries(n).filter(([c])=>c!==a)))}>${e("delete")}</button>
            </div>`:y}
        ${R(e("template_use",{name:a}))}
      </details>`)}
    ${t.admin?g`<div class="nf-form">
            <label class="nf-field nf-wide">${e("template_name")}<input type="text" maxlength="40" placeholder="kitchen_tablet" @keydown=${a=>a.key==="Enter"&&s(a.target)} /></label>
          </div>
          <div class="nf-actions">
            <button class="nf-btn" @click=${a=>s(a.target.closest("details")?.querySelector("input[type=text]")??document.createElement("input"))}>${e("template_add")}</button>
            <button class="nf-btn" @click=${()=>i()}>${e("template_reload_all")}</button>
          </div>`:y}
  </details>`}var ss=.05,G0=(t,e)=>t.length===e.length&&t.every((n,r)=>Math.abs(n[0]-e[r][0])<.001&&Math.abs(n[1]-e[r][1])<.001),An=t=>new Map(t.map(e=>[e.id,e]));function j0(t,e,n,r){let o=e.name,[i,s]=[An(t.rooms),An(e.rooms)];for(let f of e.rooms){let p=i.get(f.id);p?(p.name!==f.name&&n.push({kind:"room_renamed",floor:o,name:f.name,detail:p.name}),G0(p.points,f.points)||n.push({kind:"room_reshaped",floor:o,name:f.name,detail:Math.round((Te(f.points)-Te(p.points))*10)/10})):n.push({kind:"room_added",floor:o,name:f.name})}for(let f of t.rooms)s.has(f.id)||n.push({kind:"room_removed",floor:o,name:f.name});let[a,c]=[An(t.openings),An(e.openings)];for(let f of e.openings)a.has(f.id)||n.push({kind:"opening_added",floor:o,name:f.type,detail:r(f.room_id)});for(let f of t.openings)c.has(f.id)||n.push({kind:"opening_removed",floor:o,name:f.type,detail:r(f.room_id)});let[l,u]=[An(t.furniture),An(e.furniture)];for(let f of e.furniture){let p=l.get(f.id);p?(Math.hypot(f.x-p.x,f.z-p.z)>ss||Math.abs(f.rotation-p.rotation)>1||Math.abs(f.w-p.w)>ss||Math.abs(f.d-p.d)>ss)&&n.push({kind:"furniture_moved",floor:o,name:f.name||f.type}):n.push({kind:"furniture_added",floor:o,name:f.name||f.type})}for(let f of t.furniture)u.has(f.id)||n.push({kind:"furniture_removed",floor:o,name:f.name||f.type});let[d,h]=[new Map(t.placements.map(f=>[f.entity_id,f])),new Map(e.placements.map(f=>[f.entity_id,f]))];for(let f of e.placements){let p=d.get(f.entity_id);p?Math.hypot(f.x-p.x,f.z-p.z)>ss&&n.push({kind:"device_moved",floor:o,name:f.entity_id}):n.push({kind:"device_added",floor:o,name:f.entity_id})}for(let f of t.placements)h.has(f.entity_id)||n.push({kind:"device_removed",floor:o,name:f.entity_id})}function Pf(t,e){let n=[],r=An(t.floors),o=new Map([...t.floors,...e.floors].flatMap(a=>a.rooms.map(c=>[c.id,c.name]))),i=a=>o.get(a)??"";for(let a of e.floors){let c=r.get(a.id);c?j0(c,a,n,i):n.push({kind:"floor_added",floor:a.name,name:a.name})}let s=new Set(e.floors.map(a=>a.id));for(let a of t.floors)s.has(a.id)||n.push({kind:"floor_removed",floor:a.name,name:a.name});return n}var Fn=(t,e)=>t.getUint16(e,!0),Mo=(t,e)=>t.getUint32(e,!0);function If(t){let e=new DataView(t.buffer,t.byteOffset,t.byteLength),n=-1;for(let a=t.length-22;a>=Math.max(0,t.length-65557);a--)if(Mo(e,a)===101010256){n=a;break}if(n<0)throw new Error("not_zip");let r=Fn(e,n+10),o=Mo(e,n+16),i=[],s=new TextDecoder;for(let a=0;a<r;a++){if(Mo(e,o)!==33639248)throw new Error("not_zip");let c=Fn(e,o+10),l=Mo(e,o+20),u=Fn(e,o+28),d=Fn(e,o+30),h=Fn(e,o+32),f=Mo(e,o+42),p=s.decode(t.subarray(o+46,o+46+u)),_=f+30+Fn(e,f+26)+Fn(e,f+28);i.push({name:p,method:c,compressedSize:l,offset:_}),o+=46+u+d+h}return i}async function Of(t,e){let n=t.subarray(e.offset,e.offset+e.compressedSize);if(e.method===0)return n;if(e.method!==8)throw new Error("zip_method");let r=new Blob([n.slice()]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(r).arrayBuffer())}var U0={amp:"&",lt:"<",gt:">",quot:'"',apos:"'"},q0=t=>t.replace(/&(#x?[0-9a-f]+|\w+);/gi,(e,n)=>n[0]==="#"?String.fromCodePoint(Number.parseInt(n.slice(n[1]==="x"?2:1),n[1]==="x"?16:10)):U0[n]??e);function Z0(t){let e={};for(let n of t.matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))e[n[1]]=q0(n[2]??n[3]);return e}function Y0(t){let e=[],n=null;for(let r of t.matchAll(/<(\/?)(level|room|point|wall|doorOrWindow|pieceOfFurniture)\b([^>]*?)(\/?)>/g)){let[,o,i,s,a]=r;if(o){i==="room"&&(n=null);continue}let c=Z0(s);if(i==="point"){n&&n.points.push([Number(c.x)/100,Number(c.y)/100]);continue}let l={name:i,attrs:c,...i==="room"?{points:[]}:{}};e.push(l),i==="room"&&!a&&(n=l)}return e}var ae=(t,e,n)=>Number.isFinite(Number(t[e]))&&t[e]!==void 0?Number(t[e]):n,We=t=>Math.round(t*1e3)/1e3;function Df(t,e,n){let[r,o]=[n[0]-e[0],n[1]-e[1]],i=Math.hypot(r,o)||1e-9,s=Math.max(0,Math.min(i,((t[0]-e[0])*r+(t[1]-e[1])*o)/i)),a=[e[0]+r*s/i,e[1]+o*s/i];return{dist:Math.hypot(t[0]-a[0],t[1]-a[1]),along:s,length:i}}function X0(t){let e=`${t.name??""} ${t.catalogId??""}`.toLowerCase();return/garage|sectional|rolltor/.test(e)?"garage":/door|tür|tuer|porte|puerta|deur|haustür/.test(e)&&!/window|fenster/.test(e)?"door":"window"}function J0(t,e){let n=t.length,r=t.map((o,i)=>{let s=t[(i+1)%n],[a,c]=[s[0]-o[0],s[1]-o[1]],l=Math.hypot(a,c)||1e-9,u=[a/l,c/l],d=[(o[0]+s[0])/2,(o[1]+s[1])/2],h=[0,0];for(let f of e){let[p,_]=[f.b[0]-f.a[0],f.b[1]-f.a[1]],m=Math.hypot(p,_)||1e-9;if(Math.abs((u[0]*_-u[1]*p)/m)>.05)continue;let b=(f.a[0]-d[0])*-u[1]+(f.a[1]-d[1])*u[0],v=((d[0]-f.a[0])*p+(d[1]-f.a[1])*_)/m;if(!(Math.abs(b)>f.thickness/2+.06||v<-.05||v>m+.05)){h=[-u[1]*b,u[0]*b];break}}return{p:[o[0]+h[0],o[1]+h[1]],dir:u}});return r.map((o,i)=>{let s=r[(i-1+n)%n],a=s.dir[0]*o.dir[1]-s.dir[1]*o.dir[0];if(Math.abs(a)<1e-6)return o.p;let c=((o.p[0]-s.p[0])*o.dir[1]-(o.p[1]-s.p[1])*o.dir[0])/a;return[s.p[0]+s.dir[0]*c,s.p[1]+s.dir[1]*c]})}function Q0(t){let e=Xt(),n={floors:0,rooms:0,openings:0,walls:0,furniture:0},r=t.filter(c=>c.name==="level"),o=r.length?r.map(c=>c.attrs.id??""):[""],i=t.filter(c=>c.name==="wall"),s=i.length?Math.max(...i.map(c=>ae(c.attrs,"height",250)))/100:2.5;return(r.length?[...r].sort((c,l)=>ae(c.attrs,"elevation",0)-ae(l.attrs,"elevation",0)||ae(c.attrs,"elevationIndex",0)-ae(l.attrs,"elevationIndex",0)):[{name:"level",attrs:{id:""}}]).forEach((c,l)=>{let u=c.attrs.id??"",d=m=>r.length?(m.attrs.level??o[0])===u:!0,h=Ye(C("floor"),c.attrs.name||(l===0?"Erdgeschoss":`Etage ${l+1}`),We(ae(c.attrs,"elevation",0)/100));h.height=We(ae(c.attrs,"height",s*100)/100);let f=i.filter(d).map(m=>({a:[ae(m.attrs,"xStart",0)/100,ae(m.attrs,"yStart",0)/100],b:[ae(m.attrs,"xEnd",0)/100,ae(m.attrs,"yEnd",0)/100],thickness:ae(m.attrs,"thickness",10)/100})),p=t.filter(m=>m.name==="room"&&d(m)&&(m.points?.length??0)>=3).map((m,b)=>({id:C("room"),name:m.attrs.name||`Raum ${b+1}`,area_id:null,points:J0(m.points,f).map(([v,w])=>[We(v),We(w)]),floor_material:"wood",panel:[]}));h.rooms=p;for(let m of t.filter(b=>b.name==="doorOrWindow"&&d(b))){let b=[ae(m.attrs,"x",0)/100,ae(m.attrs,"y",0)/100],v=Math.max(.6,ae(m.attrs,"depth",30)/100+.3),w=null;for(let A of p)A.points.forEach((P,L)=>{let V=Df(b,P,A.points[(L+1)%A.points.length]);V.dist<=v&&(!w||V.dist<w.dist)&&(w={room:A,edge:L,...V})});if(!w)continue;let{room:k,edge:x,along:S,length:$}=w,E=X0(m.attrs),z=Math.min($,Math.max(.3,ae(m.attrs,"width",90)/100));h.openings.push({id:C("op"),room_id:k.id,edge:x,offset:We(Math.min($-z/2,Math.max(z/2,S))),width:We(z),type:E,sill:E==="window"?We(ae(m.attrs,"elevation",90)/100):0,height:We(ae(m.attrs,"height",E==="window"?130:205)/100),hinge:"left",leaves:z>1.4?2:1,swing:"in",cover:null,contact:null,contact2:null,tilt:null})}let _=[];for(let m of i.filter(d)){let b=[ae(m.attrs,"xStart",0)/100,ae(m.attrs,"yStart",0)/100],v=[ae(m.attrs,"xEnd",0)/100,ae(m.attrs,"yEnd",0)/100];if(Math.hypot(v[0]-b[0],v[1]-b[1])<.1)continue;let w=Math.max(.15,ae(m.attrs,"thickness",10)/100),k=z=>p.some(A=>A.points.some((P,L)=>Df(z,P,A.points[(L+1)%A.points.length]).dist<w)),x=Math.hypot(v[0]-b[0],v[1]-b[1]),S=Math.max(12,Math.ceil(x/.1)),$=z=>[b[0]+(v[0]-b[0])*z/S,b[1]+(v[1]-b[1])*z/S],E=Array.from({length:S+1},(z,A)=>!k($(A)));for(let z=0;z<=S;){if(!E[z]){z++;continue}let A=z;for(;A+1<=S&&E[A+1];)A++;let[P,L]=[$(Math.max(0,z-1)),$(Math.min(S,A+1))];Math.hypot(L[0]-P[0],L[1]-P[1])>=.3&&_.push({id:C("wall"),a:[We(P[0]),We(P[1])],b:[We(L[0]),We(L[1])],thickness:We(ae(m.attrs,"thickness",10)/100),height:m.attrs.height?We(ae(m.attrs,"height",250)/100):null}),z=A+1}}h.walls=_,n.rooms+=p.length,n.openings+=h.openings.length,n.walls+=_.length,(p.length||_.length)&&e.floors.push(h)}),n.floors=e.floors.length,n.furniture=t.filter(c=>c.name==="pieceOfFurniture").length,{building:Ke(e),report:n}}async function Lf(t){let e=If(t).find(o=>o.name==="Home.xml");if(!e)throw new Error("sh3d_no_xml");let n=new TextDecoder().decode(await Of(t,e)),r=Q0(Y0(n));if(r.report.rooms===0&&r.report.walls===0)throw new Error("sh3d_empty");return r}function ev(t){let e=t.split(/\r?\n/),n=[];for(let r=0;r+1<e.length;r+=2){let o=Number(e[r].trim());Number.isFinite(o)&&n.push([o,e[r+1].trim()])}return n}function tv(t){let e=t.findIndex(([r,o])=>r===9&&o==="$INSUNITS"),n=e>=0?Number(t[e+1]?.[1]):NaN;return{1:.0254,2:.3048,4:.001,5:.01,6:1}[n]??null}function nv(t){let e=ev(t),n=tv(e),r=e.findIndex(([s,a],c)=>s===2&&a==="ENTITIES"&&e[c-1]?.[1]==="SECTION"),o=[];if(r<0)return{shapes:o,unit:n};let i=r+1;for(;i<e.length&&!(e[i][0]===0&&e[i][1]==="ENDSEC");){let[s,a]=e[i];if(s!==0){i++;continue}let c=i+1;for(;c<e.length&&e[c][0]!==0;)c++;let l=e.slice(i+1,c);if(a==="LINE"){let u=h=>Number(l.find(([f])=>f===h)?.[1]??NaN),d=[[u(10),u(20)],[u(11),u(21)]];d.every(([h,f])=>Number.isFinite(h)&&Number.isFinite(f))&&o.push({points:d,closed:!1})}else if(a==="LWPOLYLINE"){let u=l.filter(([p])=>p===10).map(([,p])=>Number(p)),d=l.filter(([p])=>p===20).map(([,p])=>Number(p)),h=Number(l.find(([p])=>p===70)?.[1]??0),f=u.map((p,_)=>[p,d[_]]).filter(([p,_])=>Number.isFinite(p)&&Number.isFinite(_));f.length>=2&&o.push({points:f,closed:(h&1)===1})}i=c}return{shapes:o,unit:n}}var Hf=t=>Math.round(t*1e3)/1e3;function Cf(t){let{shapes:e,unit:n}=nv(t);if(!e.length)throw new Error("dxf_empty");let r=e.flatMap(f=>f.points),o=Math.max(Math.max(...r.map(f=>f[0]))-Math.min(...r.map(f=>f[0])),Math.max(...r.map(f=>f[1]))-Math.min(...r.map(f=>f[1]))),i=n??(o>2e3?.001:o>200?.01:1),s=Math.min(...r.map(f=>f[0])),a=Math.max(...r.map(f=>f[1])),c=([f,p])=>[Hf((f-s)*i),Hf((a-p)*i)],l=Ye(C("floor"),"Erdgeschoss",0),u=[],d=[];for(let f of e){let p=f.points.map(c);if(f.closed&&p.length>=3)u.push({id:C("room"),name:`Raum ${u.length+1}`,area_id:null,points:p,floor_material:"wood",panel:[]});else for(let _=0;_+1<p.length;_++)Math.hypot(p[_+1][0]-p[_][0],p[_+1][1]-p[_][1])>.05&&d.push({id:C("wall"),a:p[_],b:p[_+1]})}l.rooms=u,l.walls=d;let h=Xt();return h.floors=[l],{building:Ke(h),report:{floors:1,rooms:u.length,openings:0,walls:d.length,furniture:0}}}var st=t=>Math.round(t*100)/100;function rv(t,e){let n=t.category;return typeof n=="string"?n:n&&typeof n=="object"?Object.keys(n)[0]??e:e}function ov(t,e){let n=t,r=n?.transform,o=n?.dimensions;if(!n||!Array.isArray(r)||r.length<16||!Array.isArray(o)||o.length<3)return null;let i=a=>Number(a),s=Math.hypot(i(r[0]),i(r[2]));return![...r.slice(0,16),...o.slice(0,3)].every(a=>Number.isFinite(i(a)))||s<1e-6?null:{centre:[i(r[12]),i(r[13]),i(r[14])],dir:[i(r[0])/s,i(r[2])/s],size:[i(o[0]),i(o[1]),i(o[2])],kind:rv(n,e)}}var ur=(t,e,n)=>(Array.isArray(t[e])?t[e]:[]).map(r=>ov(r,n)).filter(r=>!!r);function iv(t){if(t.length<3)return null;let e=t.map(c=>{let l=c.size[0]/2;return[[c.centre[0]-c.dir[0]*l,c.centre[2]-c.dir[1]*l],[c.centre[0]+c.dir[0]*l,c.centre[2]+c.dir[1]*l]]}),n=(c,l)=>Math.hypot(c[0]-l[0],c[1]-l[1]),r=.4,o=new Set([0]),i=[e[0][0]],s=[0],a=e[0][1];for(;o.size<t.length;){let c=null;for(let d=0;d<t.length;d++)if(!o.has(d))for(let h of[!1,!0]){let f=n(a,e[d][h?1:0]);f<=r&&(!c||f<c.d)&&(c={i:d,flip:h,d:f})}if(!c)break;let[l,u]=c.flip?[e[c.i][1],e[c.i][0]]:[e[c.i][0],e[c.i][1]];i.push([(a[0]+l[0])/2,(a[1]+l[1])/2]),s.push(c.i),o.add(c.i),a=u}return o.size<t.length||n(a,i[0])>r?null:(i[0]=[(a[0]+i[0][0])/2,(a[1]+i[0][1])/2],{points:i,edgeWall:s})}function Wf(t){let e=[],n=[];for(let a of t){let c=a.size[0]/2;for(let l of[-1,1])e.push(a.centre[0]+l*a.dir[0]*c),n.push(a.centre[2]+l*a.dir[1]*c)}let[r,o,i,s]=[Math.min(...e),Math.max(...e),Math.min(...n),Math.max(...n)];return[[r,i],[o,i],[o,s],[r,s]]}function sv(t,e,n){let[r,o]=[n[0]-e[0],n[1]-e[1]],i=Math.hypot(r,o)||1e-9,s=Math.min(i,Math.max(0,((t[0]-e[0])*r+(t[1]-e[1])*o)/i));return{dist:Math.hypot(t[0]-(e[0]+r/i*s),t[1]-(e[1]+o/i*s)),along:s,length:i}}var av={sofa:"sofa",bed:"bed",table:"table",chair:"chair",bathtub:"bathtub",toilet:"wc",sink:"sink",refrigerator:"fridge",stove:"stove",oven:"stove",dishwasher:"dishwasher",washerDryer:"washer",storage:"tall_cabinet",television:"tv_board"};function Vf(t){let e=t;return!e||typeof e!="object"||"floors"in e||"settings"in e?!1:(Array.isArray(e.rooms)?e.rooms:[e]).some(r=>r&&Array.isArray(r.walls)&&ur(r,"walls","wall").length>0)}function Nf(t){let e=t,r=(Array.isArray(e.rooms)?e.rooms:[e]).filter(m=>m&&typeof m=="object").map(m=>({walls:ur(m,"walls","wall"),doors:[...ur(m,"doors","door"),...ur(m,"openings","opening")],windows:ur(m,"windows","window"),objects:ur(m,"objects","object")})).filter(m=>m.walls.length);if(!r.length)throw new Error("roomplan_empty");let o=r.flatMap(m=>m.walls),i=Math.min(...o.map(m=>m.centre[1]-m.size[1]/2)),s=r.map(m=>iv(m.walls)),a=r.flatMap((m,b)=>s[b]?.points??Wf(m.walls)),[c,l]=[Math.min(...a.map(m=>m[0]))-.5,Math.min(...a.map(m=>m[1]))-.5],u=([m,b])=>[st(m-c),st(b-l)],d=Ye(C("floor"),"Erdgeschoss",0);d.height=st(Math.max(2.2,Math.min(4,Math.max(...o.map(m=>m.size[1])))));let h=[],f=[];r.forEach((m,b)=>{let w=(s[b]?.points??Wf(m.walls)).map(u),k={id:C("room"),name:`Raum ${b+1}`,area_id:null,points:w,floor_material:"wood",panel:[]};h.push(k);for(let x of[...m.doors.map(S=>({v:S,window:!1})),...m.windows.map(S=>({v:S,window:!0}))]){let S=[x.v.centre[0]-c,x.v.centre[2]-l],$=null;if(w.forEach((P,L)=>{let V=sv(S,P,w[(L+1)%w.length]);V.dist<=.6&&(!$||V.dist<$.dist)&&($={edge:L,...V})}),!$)continue;let E=$,z=Math.min(E.length,Math.max(.3,x.v.size[0])),A=x.v.kind==="opening";d.openings.push({id:C("op"),room_id:k.id,edge:E.edge,offset:st(Math.min(E.length-z/2,Math.max(z/2,E.along))),width:st(z),type:x.window?"window":"door",sill:x.window?st(Math.max(0,x.v.centre[1]-x.v.size[1]/2-i)):0,height:st(x.v.size[1]),hinge:"left",leaves:z>1.4?2:1,swing:"in",...A?{style:"passage"}:{},cover:null,contact:null,contact2:null,tilt:null})}for(let x of m.objects){let S=av[x.kind];if(!S)continue;let[$,E,z]=[x.size[0],x.size[2],x.size[1]];$<.1||E<.1||f.push({id:C("f"),type:S,x:st(x.centre[0]-c),z:st(x.centre[2]-l),rotation:Math.round((Math.atan2(x.dir[1],x.dir[0])*180/Math.PI+360)%360),w:st($),d:st(E),h:st(z),variant:null,entity:null,power:null})}}),d.rooms=h,d.furniture=f;let p=Xt();p.floors=[d];let _=r.reduce((m,b)=>m+b.objects.length,0)-f.length;return{building:Ke(p),report:{floors:1,rooms:h.length,openings:d.openings.length,walls:0,furniture:_}}}var Eo=t=>typeof t=="object"&&t!==null&&!Array.isArray(t)&&"ref"in t;function lv(t){let e=0,n=()=>{for(;t[e]===" ";)e++;let o=t[e];if(o==="("){e++;let c=[];for(;e<t.length&&t[e]!==")";){for(c.push(n());t[e]===" ";)e++;t[e]===","&&e++}return e++,c}if(o==="'"){let c="";for(e++;e<t.length;)if(t[e]==="'"&&t[e+1]==="'")c+="'",e+=2;else if(t[e]==="'"){e++;break}else c+=t[e++];return cv(c)}if(o==="#"){let c=/^#(\d+)/.exec(t.slice(e));return e+=c[0].length,{ref:Number(c[1])}}if(o==="$"||o==="*")return e++,null;let i=/^[^,()]+/.exec(t.slice(e)),s=i?i[0].trim():"";if(e+=i?i[0].length:1,t[e]==="(")return n();let a=Number(s);return Number.isFinite(a)&&s!==""?a:s},r=[];for(;e<t.length;){for(r.push(n());t[e]===" ";)e++;if(t[e]===",")e++;else break}return r}function cv(t){return t.replace(/\\X2\\([0-9A-Fa-f]+)\\X0\\/g,(e,n)=>String.fromCharCode(...(n.match(/.{4}/g)??[]).map(r=>parseInt(r,16)))).replace(/\\S\\(.)/g,(e,n)=>String.fromCharCode(n.charCodeAt(0)+128))}function uv(t){let e=new Map,n=t.slice(Math.max(0,t.indexOf("DATA;")));for(let r of n.matchAll(/#(\d+)\s*=\s*([A-Z0-9_]+)\s*\(([\s\S]*?)\)\s*;(?=\s*(?:#|ENDSEC))/g))e.set(Number(r[1]),{type:r[2],args:lv(r[3])});return e}var Bf={x:0,y:0,z:0,c:1,s:0},Kf=(t,e)=>({x:t.x+t.c*e.x-t.s*e.y,y:t.y+t.s*e.x+t.c*e.y,z:t.z+e.z,c:t.c*e.c-t.s*e.s,s:t.s*e.c+t.c*e.s});function Gf(t){let e=uv(t);if(!e.size)throw new Error("ifc_empty");let n=$=>Eo($)?e.get($.ref):void 0,r=$=>typeof $=="number"?$:NaN,o=$=>(n($)?.args[0]??[]).map(E=>r(E)),i=[...e.values()].find($=>$.type==="IFCSIUNIT"&&$.args[1]===".LENGTHUNIT."),s=i?{".MILLI.":.001,".CENTI.":.01,".DECI.":.1}[String(i.args[2])]??1:1,a=$=>{let E=n($);if(!E)return Bf;let[z=0,A=0,P=0]=o(E.args[0]),L=n(E.type==="IFCAXIS2PLACEMENT3D"?E.args[2]:E.args[1]),[V=1,K=0]=(L?.args[0]??[]).map(Q=>r(Q)),Z=Math.hypot(V,K)||1;return{x:z||0,y:A||0,z:P||0,c:V/Z,s:K/Z}},c=($,E=0)=>{let z=n($);return!z||z.type!=="IFCLOCALPLACEMENT"||E>30?Bf:Kf(c(z.args[0],E+1),a(z.args[1]))},l=$=>{for(let E of n($)?.args[2]??[])for(let z of n(E)?.args[3]??[]){let A=n(z);if(A?.type!=="IFCEXTRUDEDAREASOLID")continue;let P=n(A.args[0]),L=Kf(a(A.args[1]),a(P?.args[2])),V=[];if(P?.type==="IFCRECTANGLEPROFILEDEF"){let[K,Z]=[r(P.args[3])/2,r(P.args[4])/2];V=[[-K,-Z],[K,-Z],[K,Z],[-K,Z]]}else if(P?.type==="IFCARBITRARYCLOSEDPROFILEDEF"){let K=n(P.args[2]);K?.type==="IFCPOLYLINE"&&(V=(K.args[0]??[]).map(Z=>o(Z)))}if(V=V.filter(K=>Number.isFinite(K[0])&&Number.isFinite(K[1])),V.length>3&&Math.hypot(V[0][0]-V[V.length-1][0],V[0][1]-V[V.length-1][1])<1e-6&&V.pop(),V.length>=3)return V.map(([K,Z])=>[L.x+L.c*K-L.s*Z,L.y+L.s*K+L.c*Z])}return null},u=new Map;for(let[,$]of e){if($.type==="IFCRELAGGREGATES"&&Eo($.args[4]))for(let E of $.args[5]??[])Eo(E)&&u.set(E.ref,$.args[4].ref);if($.type==="IFCRELCONTAINEDINSPATIALSTRUCTURE"&&Eo($.args[5]))for(let E of $.args[4]??[])Eo(E)&&u.set(E.ref,$.args[5].ref)}let d=[...e].filter(([,$])=>$.type==="IFCBUILDINGSTOREY").map(([$,E])=>({id:$,name:String(E.args[7]||E.args[2]||"")||null,elevation:r(E.args[9])*s}));d.sort(($,E)=>($.elevation||0)-(E.elevation||0));let h=[];for(let[$,E]of e){if(E.type!=="IFCSPACE")continue;let z=l(E.args[6]);if(!z)continue;let A=c(E.args[5]),P=z.map(([V,K])=>[(A.x+A.c*V-A.s*K)*s,(A.y+A.s*V+A.c*K)*s]),L=String(E.args[7]||E.args[2]||"")||`Raum ${h.length+1}`;h.push({storey:u.get($)??null,name:L,ring:P})}if(!h.length)throw new Error("ifc_empty");let f=[];for(let[$,E]of e){if(E.type!=="IFCDOOR"&&E.type!=="IFCWINDOW")continue;let[z,A]=[r(E.args[8])*s,r(E.args[9])*s];if(!(A>.2&&A<12&&z>.2&&z<8))continue;let P=c(E.args[5]),L=A/s/2;f.push({storey:u.get($)??null,window:E.type==="IFCWINDOW",at:[(P.x+P.c*L)*s,(P.y+P.s*L)*s],width:A,height:z,z:P.z*s})}let p=h.flatMap($=>$.ring),_=Math.min(...p.map($=>$[0])),m=Math.max(...p.map($=>$[1])),b=$=>Math.round($*1e3)/1e3,v=[],w=new Map;if(d.filter($=>h.some(E=>E.storey===$.id)).forEach(($,E)=>{let z=Ye(C("floor"),$.name??`Etage ${E+1}`,Number.isFinite($.elevation)?b($.elevation):E*2.8);v.push(z),w.set($.id,z)}),h.some($=>$.storey===null||!w.has($.storey))){let $=Ye(C("floor"),v.length?"Weitere R\xE4ume":"Erdgeschoss",v.length?v[v.length-1].elevation+2.8:0);v.push($),w.set(null,$)}v.forEach(($,E)=>{let z=v[E+1];z&&z.elevation-$.elevation>1.8&&($.height=b(z.elevation-$.elevation-.2))});for(let $ of h)w.get($.storey!==null&&w.has($.storey)?$.storey:null).rooms.push({id:C("room"),name:$.name,area_id:null,points:$.ring.map(([z,A])=>[b(z-_),b(m-A)]),floor_material:"wood",panel:[]});let x=0;for(let $ of f){let E=w.get($.storey!==null&&w.has($.storey)?$.storey:null);if(!E)continue;let z=[$.at[0]-_,m-$.at[1]],A=null;for(let V of E.rooms)V.points.forEach((K,Z)=>{let Q=V.points[(Z+1)%V.points.length],B=Math.hypot(Q[0]-K[0],Q[1]-K[1]);if(B<$.width)return;let _e=((z[0]-K[0])*(Q[0]-K[0])+(z[1]-K[1])*(Q[1]-K[1]))/B;if(_e<0||_e>B)return;let ze=Math.abs((z[0]-K[0])*(Q[1]-K[1])-(z[1]-K[1])*(Q[0]-K[0]))/B;ze<=.6&&(!A||ze<A.dist)&&(A={room:V.id,edge:Z,along:_e,length:B,dist:ze})});let P=A;if(!P)continue;let L=Math.max(0,b($.z-E.elevation));E.openings.push({id:C("op"),room_id:P.room,edge:P.edge,offset:b(Math.min(P.length-$.width/2,Math.max($.width/2,P.along))),width:b($.width),type:$.window?"window":"door",sill:$.window?L:0,height:b($.height),hinge:"left",leaves:$.width>1.4?2:1,swing:"in",cover:null,contact:null,contact2:null,tilt:null}),x++}let S=Xt();return S.floors=v,{building:Ke(S),report:{floors:v.length,rooms:h.length,openings:x,walls:0,furniture:0}}}var Uf="nextfloor",dv="alarm_control_panel|automation|binary_sensor|button|calendar|camera|climate|conversation|cover|date|datetime|device_tracker|event|fan|group|humidifier|image|input_boolean|input_button|input_datetime|input_number|input_select|input_text|lawn_mower|light|lock|media_player|notify|number|person|remote|scene|script|select|sensor|siren|stt|sun|switch|text|time|timer|todo|tts|update|vacuum|valve|water_heater|weather|zone",jf=new RegExp(`^(?:${dv})\\.[a-z0-9_]+$`),hv=/^[0-9a-f]{32}$/,fv=new Set(["area_id","ha_floor"]),pv=new Set(["sub_areas"]),mv=new Set(["tap","show_when","pictures","moods"]);function Al(t){if(typeof t=="string")return jf.test(t)||hv.test(t)?null:t;if(Array.isArray(t))return t.map(e=>Al(e)).filter(e=>e!==null);if(t&&typeof t=="object"){let e={};for(let[n,r]of Object.entries(t))jf.test(n)||mv.has(n)||(fv.has(n)||pv.has(n)?e[n]=null:e[n]=Al(r));return e}return t}var gv=["wall_exterior","wall_interior","wall_paint_outside","wall_paint_inside","door_color","roof_color","shutter_box","wall_material_outside","wall_material_inside","weather_animations","grid","north","roof","weather_effects","rain_warning","sun_patches","lock_plan","rooms_as_drawn","start_view","units","motion_markers_active","light_markers","room_double_tap"];function qf(t){let e=structuredClone(t),n={};for(let o of gv)e.settings?.[o]!==void 0&&(n[o]=e.settings[o]);let r=e.settings?.backdrop;r&&(r.color||r.dim!=null)&&(n.backdrop={color:r.color??null,dim:r.dim??null}),e.settings=n,e.energy={...e.energy,grid:null,solar:null,battery:null,battery_soc:null,tariff:null,consumption:null,gas:null,water:null},e.presence=[];for(let o of e.floors){o.background=null,o.placements=[],o.power_entity=null,o.ha_floor=null;for(let i of o.rooms)Object.assign(i,{area_id:null,sub_areas:null,panel:[],hidden:[],no_state:[]});o.furniture.forEach(i=>{Object.assign(i,{entity:null,power:null}),delete i.effect_animations,i.picture&&!(i.picture.startsWith("image:")||i.picture.startsWith("https://"))&&(i.picture=null)}),o.openings.forEach(i=>Object.assign(i,{cover:null,contact:null,tilt:null}))}return Al(e)}function Zf(t,e){return{format:Uf,version:1,exported_at:new Date().toISOString(),building:e?qf(t):structuredClone(t)}}var _v=t=>!!t&&(t.version===1||t.version===void 0)&&Array.isArray(t.floors)&&t.floors.every(e=>!!e&&typeof e=="object"),bv="https://therealmrbk.github.io/NextFloor/preview/?shared&noshowcase";function Yf(t,e,n,r,o=bv){let i=new Set(t.floors.flatMap(l=>l.furniture.map(u=>u.type)).filter(l=>l.startsWith("pack:")).map(l=>l.split(":")[1])),s={building:qf(t),packs:e.filter(l=>!l.builtin&&i.has(l.id))},a=JSON.stringify(s).replace(/</g,"\\u003c"),c=l=>l.replace(/[&<>"]/g,u=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[u]);return`<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${c(n)}</title>
<style>html,body{margin:0;height:100%;background:#111;color:#ddd;font-family:system-ui,sans-serif}iframe{border:0;width:100%;height:100%;display:block}noscript p{padding:2em}</style></head>
<body><iframe id="nf" src="${c(o)}" allow="fullscreen" title="${c(n)}"></iframe>
<noscript><p>${c(r)}</p></noscript>
<script id="nf-plan" type="application/json">${a}<\/script>
<script>
const data = JSON.parse(document.getElementById("nf-plan").textContent);
const frame = document.getElementById("nf");
addEventListener("message", (e) => {
  if (e.source === frame.contentWindow && e.data && e.data.type === "nextfloor-share-ready") frame.contentWindow.postMessage({ type: "nextfloor-share", building: data.building, packs: data.packs }, "*");
});
<\/script></body></html>
`}function Xf(t){let e;try{e=JSON.parse(t)}catch{throw new Error("not_json")}let n=e,r=n?.format===Uf?n.building:e;if(!_v(r))throw new Error("not_plan");return r.floors.forEach(o=>o.background=null),Ke(r)}var yv=t=>!/^https?:\/\//.test(t)&&!t.startsWith("camera:");function Jf(t){let e=new Set;for(let n of t.floors){n.background?.image_id&&e.add(n.background.image_id);let r=n.furniture.flatMap(o=>o.pictures??[]);for(let{image:o}of r)o&&yv(o)&&e.add(o)}return[...e]}function Qf(t,e,n="application/json"){let r=document.createElement("a"),o=URL.createObjectURL(new Blob([e],{type:n}));Object.assign(r,{href:o,download:t}),r.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}var wv={api:{listHistory:Ku,restoreSnapshot:qu,takeSnapshot:Gu,getSnapshot:ju,deleteSnapshot:Uu,fetchBackup:Yu,restoreBackup:Xu,fetchImage:ui,storeImage:jt},alert:t=>alert(t),confirm:t=>confirm(t),prompt:t=>prompt(t),download:Qf,today:()=>new Date().toISOString().slice(0,10)},vv=t=>String(t?.message??t),as=class{host;deps;history=null;busy=!1;compare=null;constructor(e,n=wv){this.host=e,this.deps=n}async loadHistory(){let{hass:e}=this.host;e&&(this.history=await this.deps.api.listHistory(e).catch(()=>[]),this.host.refresh())}timeOf(e){return new Date(e.saved_at*1e3).toLocaleString(this.host.hass?.language,{dateStyle:"short",timeStyle:"short"})}async restorePoint(e){let{hass:n,t:r}=this.host;!n||!this.deps.confirm(r("backup_restore_confirm",{time:this.timeOf(e)}))||(await this.deps.api.restoreSnapshot(n,e.id),this.host.say(r("backup_restored")),await this.loadHistory())}async saveVersion(){let{hass:e,t:n}=this.host,r=e?this.deps.prompt?.(n("version_name_prompt"))?.trim():null;!e||!r||(await this.deps.api.takeSnapshot(e,r.slice(0,60)),this.host.say(n("version_saved",{name:r})),await this.loadHistory())}async compareWith(e){let{hass:n}=this.host,r=this.deps.api.getSnapshot;if(!n||!r)return;if(this.compare?.snapshot.id===e.id)return this.compare=null,this.host.refresh();let o=Ke(await r(n,e.id));this.compare={snapshot:e,entries:Pf(o,this.host.doc)},this.host.refresh()}async deleteVersion(e){let{hass:n,t:r}=this.host,o=this.deps.api.deleteSnapshot;!n||!o||!this.deps.confirm(r("version_delete_confirm",{name:e.name??this.timeOf(e)}))||(await o(n,e.id),this.compare?.snapshot.id===e.id&&(this.compare=null),await this.loadHistory())}exportShareView(){let e=this.host.t,n=Yf(this.host.doc,Wr(),e("share_view_title"),e("share_view_needs_js"));this.deps.download(`nextfloor-${e("share_view_file")}-${this.deps.today()}.html`,n,"text/html"),this.host.say(e("share_view_done"))}exportPlan(e){let n=this.host.t(e?"export_name_template":"export_name_backup");this.deps.download(`nextfloor-${n}-${this.deps.today()}.json`,JSON.stringify(Zf(this.host.doc,e),null,2))}async importPlan(e){let{hass:n,t:r}=this.host;if(!e||!n)return;let o,i=r("backup_import_confirm");try{if(/\.sh3d$/i.test(e.name)){let s=await Lf(new Uint8Array(await e.arrayBuffer()));o=s.building,i=`${r("import_sh3d_found",{...s.report})}

${i}`}else if(/\.ifc$/i.test(e.name)){let s=Gf(await e.text());o=s.building,i=`${r("import_ifc_found",{floors:s.report.floors,rooms:s.report.rooms,openings:s.report.openings})}

${i}`}else if(/\.dxf$/i.test(e.name)){let s=Cf(await e.text());o=s.building,i=`${r("import_dxf_found",{rooms:s.report.rooms,walls:s.report.walls})}

${i}`}else{let s=await e.text(),a=null;try{a=JSON.parse(s)}catch{}if(Vf(a)){let c=Nf(a);o=c.building,i=`${r("import_roomplan_found",{rooms:c.report.rooms,openings:c.report.openings,skipped:c.report.furniture})}

${i}`}else o=Xf(s)}}catch(s){let a=s.message,c={not_json:"import_error_not_json",not_plan:"import_error_not_plan",not_zip:"import_error_sh3d",sh3d_no_xml:"import_error_sh3d",sh3d_empty:"import_error_sh3d_empty",dxf_empty:"import_error_dxf_empty",ifc_empty:"import_error_ifc_empty",roomplan_empty:"import_error_roomplan_empty"};this.deps.alert(c[a]?r(c[a]):r("backup_import_error",{error:a}));return}this.deps.confirm(i)&&(await this.deps.api.takeSnapshot(n).catch(()=>{}),this.host.adopt(o),this.host.say(r("backup_imported")))}async exportFull(){let{hass:e,t:n}=this.host;if(e){this.busy=!0,this.host.refresh();try{let r=await this.deps.api.fetchBackup(e),o={};for(let i of Jf(r.building))await this.deps.api.fetchImage(e,i).then(s=>o[i]=s,()=>{});this.deps.download(`nextfloor-${n("export_name_full")}-${this.deps.today()}.json`,JSON.stringify({...r,exported_at:new Date().toISOString(),images:o}))}catch(r){this.deps.alert(n("backup_import_error",{error:vv(r)}))}finally{this.busy=!1,this.host.refresh()}}}async importFull(e){let{hass:n,t:r}=this.host;if(!e||!n)return;let o;try{o=JSON.parse(await e.text())}catch{this.deps.alert(r("import_error_not_json"));return}if(o?.format!=="nextfloor-backup"||!o.building){this.deps.alert(r("backup_full_not_backup"));return}if(this.deps.confirm(r("backup_full_confirm"))){this.busy=!0,this.host.refresh();try{let i=await this.deps.api.restoreBackup(n,o.building,o.packs??[]),s=0;for(let[c,l]of Object.entries(o.images??{}))await this.deps.api.storeImage(n,c,l).then(()=>s++,()=>{});this.host.adopt(Ke(i.building)),this.host.packsChanged();let a=i.skipped.length>0?` ${r("backup_full_skipped",{packs:i.skipped.map(c=>c.id).join(", ")})}`:"";this.host.say(r("backup_full_restored",{packs:i.packs,pictures:s})+a)}catch(i){let{code:s,message:a}=i??{};this.deps.alert(r("backup_import_error",{error:a??s??String(i)}))}finally{this.busy=!1,this.host.refresh()}}}};function Le(t,e){if(!It(e))return Se(t,`furn_${e}`);let n=q(e);return n?at(n,e,t?.language??navigator.language):Se(t,"pack_missing_item")}function at(t,e,n){return t.name[n.split("-")[0]]??Zi(n,e)??cd(t,n)}function Ue(t,e){return Zi(e,`packname:${t.id}`)??ud(t,e)}function ep(t,e){return t.name[e.split("-")[0]]??Zi(e,`color:${t.id}`)??t.name.en??Object.values(t.name)[0]}var tp=(t,e,n="application/json,.json")=>g`<label class="nf-btn nf-upload"
  >${t}<input
    type="file"
    accept=${n}
    @change=${r=>{let o=r.target,i=o.files?.[0];o.value="",e(i)}}
  />
</label>`,kv={added:"\uFF0B",removed:"\u2212",renamed:"\u270E",reshaped:"\u2922",moved:"\u2194"};function xv(t,e){let n=t.t;if(!e.length)return g`<p class="nf-sub nf-diff">${n("version_same")}</p>`;let r=i=>i.kind.startsWith("furniture")?Le(t.hass,i.name)||i.name:i.kind.startsWith("device")?String(t.hass?.states[i.name]?.attributes.friendly_name??i.name):i.kind.startsWith("opening")?n(i.name==="door"?"opening_door":i.name==="garage"?"opening_garage":"opening_window"):i.name,o=[...new Set(e.map(i=>i.floor))];return g`<div class="nf-diff">
    ${R(n("version_diff_n",{n:e.length}))}
    ${o.map(i=>g`<h4 class="nf-check-floor">${i}</h4>
        <ul class="nf-diff-list">
          ${e.filter(s=>s.floor===i).map(s=>{let a=s.kind.slice(s.kind.indexOf("_")+1),c=typeof s.detail=="number"?`${s.detail>0?"+":""}${Y(t.hass,s.detail,1)}`:s.detail??"";return g`<li><span aria-hidden="true">${kv[a]??"\u2022"}</span> ${n(`diff_${s.kind}`,{name:r(s),detail:c})}</li>`})}
        </ul>`)}
  </div>`}function np(t,e){let n=t.t,r=e.history,o=r===null?R(n("loading")):r.length===0?R(n("backup_none")):g`<div class="nf-room-list">
            ${r.map(i=>g`<div class="nf-row nf-dev-row">
                  <span>${i.name?g`<b>📌 ${i.name}</b> · `:y}${e.timeOf(i)} <span class="nf-muted">· ${n("backup_summary",{rooms:i.rooms,furniture:i.furniture})}</span></span>
                  <span class="nf-version-actions">
                    <button class="nf-link" aria-pressed=${e.compare?.snapshot.id===i.id} @click=${()=>{e.compareWith(i)}}>${n("version_compare")}</button>
                    <button class="nf-link" @click=${()=>e.restorePoint(i)}>${n("backup_restore")}</button>
                    ${i.name?g`<button class="nf-link" title=${n("delete")} @click=${()=>{e.deleteVersion(i)}}>✕</button>`:y}
                  </span>
                </div>
                ${e.compare?.snapshot.id===i.id?xv(t,e.compare.entries):y}`)}
          </div>`;return g`<details class="nf-section" data-fold="backup" @toggle=${i=>i.target.open&&void e.loadHistory()}>
    <summary>${n("backup")}</summary>
    <h4 class="nf-lib-head">${n("backup_history")}</h4>
    ${J(g`<button class="nf-btn" title=${n("version_save_hint")} @click=${()=>{e.saveVersion()}}>📌 ${n("version_save")}</button>`)}
    ${o}
    <h4 class="nf-lib-head">${n("backup_file")}</h4>
    ${J(g`<button class="nf-btn" @click=${()=>e.exportPlan(!1)}>${n("backup_export")}</button>`,g`<button class="nf-btn" title=${n("backup_export_share_hint")} @click=${()=>e.exportPlan(!0)}>${n("backup_export_share")}</button>`,g`<button class="nf-btn" title=${n("share_view_hint")} @click=${()=>e.exportShareView()}>🔗 ${n("share_view")}</button>`,tp(n("backup_import"),i=>{e.importPlan(i)},"application/json,.json,.sh3d,.dxf,.ifc"))}
    ${R(n("backup_hint"))} ${R(n("import_other_hint"))}
    <h4 class="nf-lib-head">${n("backup_full")}</h4>
    ${J(g`<button class="nf-btn" ?disabled=${e.busy} @click=${()=>e.exportFull()}>${e.busy?"\u2026":n("backup_full_export")}</button>`,tp(n("backup_full_import"),i=>{e.importFull(i)}))}
    ${R(n("backup_full_hint"))}
  </details>`}function rp(t,e){return e&&t.states[e]?e:Object.keys(t.states).filter(n=>n.startsWith("weather.")).sort()[0]??null}var op=["body","wood","fabric","white","metal","dark"],ip={body:"#172238",wood:"#19233c",fabric:"#1a2644",white:"#1d2946",metal:"#2a3a60",dark:"#0b111f"};var $v=["neon","blueprint","day","own","real","nordic","warm_evening","minimal"],sp=["dark","light","lines","background","glass"],Sv={dark:"#2a2622",light:"#8c8378",lines:"#e0a060",background:"#1c1e22",glass:""},ap=t=>Sv[t]||"#9fc4e0";var HA=["auto",...$v];var zn=(t,e,n)=>Math.min(n,Math.max(e,t)),Mv=t=>(Math.round(t)%360+360)%360,Fl=(t,e)=>Mv(t+e);function lp(t,e,n){return n?[...new Set([...t,e])]:t.filter(r=>r!==e)}function cp(t,e,n){let r=t.t,o=s=>()=>n(Fl(e,s)),i=T`<svg class="nf-compass-dial" viewBox="-50 -50 100 100" role="img" aria-label=${r("compass_title")}>
    <circle r="46" class="nf-compass-ring" />
    <path d="M0 -50l3 6h-6z" class="nf-compass-up" />
    <g transform="rotate(${e})">
      <path d="M0 -38L8 0H-8z" class="nf-compass-n" />
      <path d="M0 38L8 0H-8z" class="nf-compass-s" />
      <text y="-27" class="nf-compass-label">${r("compass_n_short")}</text>
      <text y="36" class="nf-compass-label nf-compass-label-s">${r("compass_s_short")}</text>
    </g>
  </svg>`;return g`<div class="nf-compass nf-wide">
    ${i}
    <div class="nf-compass-side">
      <b>${r("compass_title")}</b>
      ${F(t,r("north"),e,s=>n(Fl(s,0)),1)}
      <div class="nf-actions">
        <button class="nf-btn" ?disabled=${!t.admin} title=${r("compass_swap_hint")} @click=${o(180)}>⇅ ${r("compass_swap")}</button>
        <button class="nf-btn" ?disabled=${!t.admin} @click=${o(-90)}>↺ 90°</button>
        <button class="nf-btn" ?disabled=${!t.admin} @click=${o(90)}>↻ 90°</button>
      </div>
      <span class="nf-sub">${r("compass_hint")}</span>
    </div>
  </div>`}var Ev="https://tile.openstreetmap.org/{z}/{x}/{y}.png";var Rv=40075016686e-3,zl=Math.PI/180,Ro=18,Ao=.5,Av=160;function Fv(t,e,n){let r=2**n,o=(e+180)/360*r,i=(1-Math.log(Math.tan(t*zl)+1/Math.cos(t*zl))/Math.PI)/2*r;return[o,i]}var zv=(t,e)=>Rv*Math.cos(t*zl)/2**e;function up(t,e,n,r=Av){let[o,i]=Fv(t,e,n),s=zv(t,n),a=r/s,c=2**n-1,l=[];for(let u=Math.floor(i-a);u<=Math.floor(i+a);u++)for(let d=Math.floor(o-a);d<=Math.floor(o+a);d++){if(u<0||u>c)continue;let h=(d%(c+1)+c+1)%(c+1);l.push({x:h,y:u,z:n,east:(d-o)*s,north:-(u-i)*s,size:s})}return l}function dp(t,e){return t.replace("{z}",String(e.z)).replace("{x}",String(e.x)).replace("{y}",String(e.y)).replace("{s}","abc"[(e.x+e.y)%3])}var hp=t=>t.url&&t.url.startsWith("https://")?t.url:Ev;var ls=t=>!!t&&t.on===!0&&Number.isFinite(t.lat)&&Number.isFinite(t.lon),fp=t=>({x:t.x??0,z:t.z??0,opacity:t.opacity??Ao,zoom:t.zoom??Ro});function Tv(t){let e=[],n=[];for(let o of t.floors){for(let i of o.rooms)for(let[s,a]of i.points)e.push(s),n.push(a);for(let i of o.outdoor??[])for(let[s,a]of i.points)e.push(s),n.push(a)}if(!e.length)return[0,0];let r=o=>Math.round((Math.min(...o)+Math.max(...o))/2*100)/100;return[r(e),r(n)]}function pp(t,e){let[n,r]=Tv(t);return{on:!0,lat:e?.lat??0,lon:e?.lon??0,x:n,z:r,opacity:Ao,zoom:Ro,url:null}}function mp(t,e,n){let r=o=>Math.round(o*100)/100;return{...t,x:r((t.x??0)+e),z:r((t.z??0)+n)}}function gp(t){let e=t.trim();return e===""?null:/^https:\/\/\S+$/.test(e)&&["{z}","{x}","{y}"].every(n=>e.includes(n))?e:void 0}var Pv=["15","16","17","18","19"],Iv=["1","5","20"],cs="5";function _p(t,e,n){let r=t.t,o=e.settings.map??null,i=t.hass?.config,s=ls(o),a=u=>{if(!u)return n(o?{...o,on:!1}:null);n(o?{...o,on:!0}:pp(e,{lat:i?.latitude,lon:i?.longitude}))},c=u=>o&&n({...o,...u}),l=(u,d)=>()=>o&&n(mp(o,u*Number(cs),d*Number(cs)));return g`<div class="nf-map-settings nf-wide">
    ${O(t,r("map_on"),s,a,{title:r("map_hint")})}
    ${o&&o.on?g`<div class="nf-form">
          ${F(t,r("map_lat"),o.lat,u=>c({lat:Math.max(-85,Math.min(85,u))}),1e-4)}
          ${F(t,r("map_lon"),o.lon,u=>c({lon:Math.max(-180,Math.min(180,u))}),1e-4)}
          ${i?.latitude!==void 0&&i.longitude!==void 0?g`<button class="nf-btn nf-wide" ?disabled=${!t.admin} @click=${()=>c({lat:i.latitude,lon:i.longitude})}>${r("map_use_ha")}</button>`:y}
          ${F(t,r("map_opacity"),Math.round((o.opacity??Ao)*100),u=>c({opacity:Math.max(5,Math.min(100,u))/100}),5,5)}
          ${D(t,r("map_zoom"),String(o.zoom??Ro),Pv.map(u=>[u,u==="15"?`${u} \xB7 ${r("map_zoom_coarse")}`:u==="19"?`${u} \xB7 ${r("map_zoom_fine")}`:u]),u=>c({zoom:Number(u)}))}
          <div class="nf-wide nf-map-move">
            <span class="nf-sub">${r("map_move")}</span>
            <div class="nf-map-arrows">
              <button class="nf-btn" ?disabled=${!t.admin} title=${r("map_move")} @click=${l(0,-1)}>▲</button>
              <button class="nf-btn" ?disabled=${!t.admin} title=${r("map_move")} @click=${l(-1,0)}>◀</button>
              <button class="nf-btn" ?disabled=${!t.admin} title=${r("map_move")} @click=${l(1,0)}>▶</button>
              <button class="nf-btn" ?disabled=${!t.admin} title=${r("map_move")} @click=${l(0,1)}>▼</button>
            </div>
            ${D(t,r("map_step"),cs,Iv.map(u=>[u,`${u} m`]),u=>cs=u,{wide:!1})}
          </div>
          ${U(t,r("map_url"),o.url??"",u=>{let d=gp(u);d!==void 0&&c({url:d})},{wide:!0,placeholder:"https://\u2026/{z}/{x}/{y}.png",maxlength:300})}
          ${R(r("map_hint"),"nf-wide")}
        </div>`:y}
  </div>`}var Ov=["none","flat","gable","custom"];function Dv(t,e,n){let r=t.t,o=!!e,i=s=>n({color:null,image:null,dim:.35,...e??{},...s});return g`<div class="nf-sub nf-wide">${r("backdrop")}</div>
    ${O(t,r("backdrop"),o,s=>n(s?{color:"#101828",image:null,dim:.35}:null))}
    ${o?g`<label class="nf-field"
            >${r("backdrop_color")}
            <input type="color" .value=${e?.color??"#101828"} ?disabled=${!t.admin} @change=${s=>i({color:s.target.value})}
          /></label>
          ${F(t,r("backdrop_dim"),Math.round((e?.dim??.35)*100),s=>i({dim:zn(s,0,80)/100}),5,0)}
          ${U(t,r("backdrop_image"),e?.image??"",s=>i({image:s||null}),{wide:!0,placeholder:"/local/hintergrund.jpg"})}
          ${R(r("backdrop_hint"),"nf-wide")}`:y}`}function Lv(t,e,n,r){let o=t.t,i=(a,c=n)=>Object.fromEntries(Object.entries(c).filter(([l,u])=>a.includes(l)&&u)),s=H(t.hass,a=>!e.includes(a)&&/^(sensor|binary_sensor|alarm_control_panel|weather|input_|counter|lock|climate|person|sun)\b/.test(a));return g`<div class="nf-sub nf-wide">${o("status_entities")}</div>
    ${e.length?e.map(a=>g`${U(t,`${o("status_name")} \xB7 ${G(t.hass,a)}`,n[a]??"",c=>r(e,i(e,{...n,[a]:c.slice(0,60)})),{placeholder:G(t.hass,a),maxlength:60})}
            ${t.admin?g`<div class="nf-actions" style="align-self:end"><button class="nf-btn nf-field-btn" title=${o("delete")} aria-label=${`${o("delete")}: ${G(t.hass,a)}`} @click=${()=>r(e.filter(c=>c!==a),i(e.filter(c=>c!==a)))}>×</button></div>`:y}`):y}
    ${e.length<12?I(t,o("status_add"),null,void 0,s,a=>a&&a!=="none"&&r([...e,a],n)):y}
    ${R(o("status_entities_hint"),"nf-wide")}`}function us(t,e){let n=t.t,r=t.doc.settings,o=l=>t.replace({...structuredClone(t.doc),settings:{...structuredClone(t.doc.settings),...l}}),i=l=>o({roof:{...r.roof,...l}}),s=Ov.map(l=>[l,n(`roof_${l}`)]),a=r.weather_effects??xd,c=r.roof.type==="gable";return g`<details class="nf-section" data-fold="settings">
    <summary>${n("settings")}</summary>
    <div class="nf-form">
      ${F(t,n("wall_exterior"),r.wall_exterior,l=>o({wall_exterior:zn(l,.02,1)}),.01,.02)}
      ${F(t,n("wall_interior"),r.wall_interior,l=>o({wall_interior:zn(l,.02,1)}),.01,.02)}
      ${O(t,n("rooms_as_drawn"),!!r.rooms_as_drawn,l=>o({rooms_as_drawn:l||void 0}),{title:n("rooms_as_drawn_hint")})}
      ${R(n("rooms_as_drawn_hint"),"nf-wide")}
      ${de(t,n("wall_paint_outside"),r.wall_paint_outside,yi,l=>o({wall_paint_outside:l}),{house:"wall_paint_outside"})}
      ${de(t,n("wall_paint_inside"),r.wall_paint_inside,wi,l=>o({wall_paint_inside:l}),{house:"wall_paint_inside"})}
      ${de(t,n("door_color"),r.door_color,"#ffffff",l=>o({door_color:l}))}
      ${D(t,n("shutter_box_all"),r.shutter_box??"outside",[["outside",n("shutter_box_outside")],["inside",n("shutter_box_inside")],["built_in",n("shutter_box_built_in")]],l=>o({shutter_box:l==="outside"?null:l}))}
      ${D(t,n("wall_material_outside"),r.wall_material_outside??"plaster",_n.map(l=>[l,n(`wmat_${l}`)]),l=>o({wall_material_outside:l==="plaster"?null:l}))}
      ${D(t,n("wall_material_inside"),r.wall_material_inside??"plaster",_n.map(l=>[l,n(`wmat_${l}`)]),l=>o({wall_material_inside:l==="plaster"?null:l}))}
      ${R(n("wall_paint_hint"),"nf-wide")}
      ${op.map(l=>de(t,n(`furn_color_${l}`),r.furniture_colors?.[l],ip[l],u=>{let d={...r.furniture_colors,[l]:u};u||delete d[l],o({furniture_colors:Object.keys(d).length?d:null})}))}
      ${R(n("furn_color_hint"),"nf-wide")}
      ${sp.map(l=>de(t,n(`own_look_${l}`),r.own_look?.[l],ap(l),u=>{let d={...r.own_look,[l]:u??void 0};u||delete d[l],o({own_look:Object.keys(d).length?d:null})}))}
      ${R(n("own_look_hint"),"nf-wide")}
      ${F(t,n("grid"),r.grid,l=>o({grid:zn(l,.01,1)}),.01,.01)}
      ${D(t,n("units"),r.units==="imperial"?"imperial":"metric",[["metric",n("units_metric")],["imperial",n("units_imperial")]],l=>o({units:l==="imperial"?"imperial":null}),{title:n("units_hint")})}
      ${cp(t,r.north,l=>o({north:l}))}
      ${_p(t,t.doc,l=>o({map:l}))}
      ${D(t,n("roof"),r.roof.type,s,l=>l==="custom"?e.useRoofSections():i({type:l}),{wide:!0})}
      ${c?D(t,n("roof_ridge"),r.roof.ridge==="short"?"short":"long",[["long",n("roof_ridge_long")],["short",n("roof_ridge_short")]],l=>i({ridge:l==="short"?"short":null}),{wide:!0}):y}
      ${c?F(t,n("roof_pitch"),r.roof.pitch,l=>i({pitch:zn(l,5,60)}),1,5):y}
      ${r.roof.type!=="none"?de(t,n("roof_color"),r.roof_color,"#6e7378",l=>o({roof_color:l})):y}
      ${r.roof.type!=="none"?F(t,n("roof_overhang"),r.roof.overhang,l=>i({overhang:zn(l,0,2)}),.05,0):y}
      ${t.hass?I(t,n("weather_entity"),r.weather_entity??null,rp(t.hass,null),H(t.hass,l=>l.startsWith("weather.")),l=>o({weather_entity:l})):y}
      ${O(t,n("weather_animations"),r.weather_animations!==!1,l=>o({weather_animations:l}),{title:n("weather_animations_hint")})}
      ${D(t,n("weather_preview"),r.weather_preview??"",[["",n("weather_preview_live")],["snowy",n("weather_preview_snow")],["rainy",n("weather_preview_rain")],["pouring",n("weather_preview_pour")],["lightning-rainy",n("weather_preview_storm")],["fog",n("weather_preview_fog")]],l=>o({weather_preview:l||null}),{wide:!0})}
      <div class="nf-sub nf-wide">${n("weather_effects")}</div>
      ${kd.map(l=>O(t,n(`weather_effect_${l}`),a.includes(l),u=>o({weather_effects:lp(a,l,u)}),{wide:!1}))}
      ${O(t,n("rain_warning"),r.rain_warning!==!1,l=>o({rain_warning:l}))}
      ${t.hass&&r.rain_warning!==!1?I(t,n("rain_sensor"),r.rain_sensor??null,void 0,H(t.hass,l=>/^(binary_sensor|sensor)\./.test(l)),l=>o({rain_sensor:l==="none"?null:l})):y}
      ${t.hass&&r.rain_warning!==!1&&r.rain_sensor&&r.rain_sensor!=="none"?O(t,n("rain_sensor_inverted"),!!r.rain_sensor_inverted,l=>o({rain_sensor_inverted:l||void 0}),{title:n("rain_sensor_inverted_hint")}):y}
      ${t.hass?I(t,n("outage_sensor"),r.outage_sensor??null,void 0,H(t.hass,l=>/^(binary_sensor|sensor)\./.test(l)),l=>o({outage_sensor:l==="none"?null:l})):y}
      ${R(n("outage_hint"),"nf-wide")}
      ${O(t,n("contact_warning"),!!r.contact_warning,l=>o({contact_warning:l||void 0}),{title:n("contact_warning_hint")})}
      ${O(t,n("night_lock_warning"),!!r.night_lock_warning,l=>o({night_lock_warning:l||void 0}),{title:n("night_lock_warning_hint")})}
      <div class="nf-sub nf-wide">🚨 ${n("alarm_ring_title")}</div>
      ${t.hass?I(t,n("alarm_ring_entity"),r.alarm_ring?.entity??null,void 0,H(t.hass,l=>/^(alarm_control_panel|input_boolean|binary_sensor|switch)\./.test(l)),l=>o({alarm_ring:{...r.alarm_ring??{},entity:l==="none"?null:l}})):y}
      ${D(t,n("alarm_ring_style"),r.alarm_ring?.style??"perimeter",[["perimeter",n("alarm_ring_perimeter")],["circle",n("alarm_ring_circle")]],l=>o({alarm_ring:{...r.alarm_ring??{},style:l}}))}
      ${O(t,n("alarm_ring_armed"),r.alarm_ring?.show_armed!==!1,l=>o({alarm_ring:{...r.alarm_ring??{},show_armed:l}}))}
      ${O(t,n("alarm_ring_disarmed"),r.alarm_ring?.show_disarmed!==!1,l=>o({alarm_ring:{...r.alarm_ring??{},show_disarmed:l}}))}
      ${t.hass?I(t,n("alarm_ring_helper"),r.alarm_ring?.enable_entity??null,void 0,H(t.hass,l=>/^(input_boolean|binary_sensor|switch)\./.test(l)),l=>o({alarm_ring:{...r.alarm_ring??{},enable_entity:l==="none"?null:l}})):y}
      ${U(t,n("alarm_ring_pin"),r.alarm_ring?.pin??"",l=>o({alarm_ring:{...r.alarm_ring??{},pin:l.replace(/\s+/g,"").slice(0,16)||null}}),{placeholder:"1234",title:n("alarm_ring_pin_hint")})}
      ${D(t,n("room_double_tap"),r.room_double_tap??"area",[["area",n("room_double_tap_area")],["plan",n("room_double_tap_plan")],["off",n("room_double_tap_off")]],l=>o({room_double_tap:l==="plan"||l==="off"?l:null}),{title:n("room_double_tap_hint")})}
      ${O(t,n("motion_markers_active"),!!r.motion_markers_active,l=>o({motion_markers_active:l||void 0}),{title:n("motion_markers_active_hint")})}
      ${D(t,n("light_markers"),r.light_markers??"standard",[["standard",n("light_markers_standard")],["compact",n("light_markers_compact")],["minimal",n("light_markers_minimal")]],l=>o({light_markers:l==="standard"?null:l}),{title:n("light_markers_hint")})}
      ${t.hass?Lv(t,r.status_entities??[],r.status_names??{},(l,u)=>o({status_entities:l.length?l:null,status_names:Object.keys(u).length?u:null})):y}
      ${t.hass?I(t,n("announce_tts"),r.announce_tts??null,void 0,H(t.hass,l=>l.startsWith("tts.")),l=>o({announce_tts:l==="none"?null:l})):y}
      ${F(t,n("announce_volume"),r.announce_volume??70,l=>o({announce_volume:Math.max(0,Math.min(100,Math.round(l)))}),5,0)}
      <label class="nf-field nf-wide"
        >${n("announce_phrases")}
        <textarea
          rows="4"
          ?disabled=${!t.admin}
          .value=${(r.announce_phrases??[]).join(`
`)}
          placeholder=${[1,2,3,4,5].map(l=>n(`announce_phrase_${l}`)).join(`
`)}
          @change=${l=>{let u=l.target.value.split(`
`).map(d=>d.trim().slice(0,200)).filter(Boolean).slice(0,30);o({announce_phrases:u.length?u:null})}}
        ></textarea>
      </label>
      ${R(n("announce_phrases_hint"),"nf-wide")}
      ${O(t,n("sun_patches"),r.sun_patches!==!1,l=>o({sun_patches:l}),{title:n("sun_patches_hint")})}
      ${O(t,n("sun_arc"),r.sun_arc===!0,l=>o({sun_arc:l}),{title:n("sun_arc_hint")})}
      ${Dv(t,r.backdrop??null,l=>o({backdrop:l}))}
    </div>
    ${R(`${n("north_hint")} ${n("weather_entity_hint")}`)}
  </details>`}var Fo=t=>t&&t!=="none"?t:null,zo=(t,e)=>{e&&!t.includes(e)&&t.push(e)},Tl=t=>new Map(t.floors.flatMap(e=>e.furniture.filter(n=>n.type==="meter").map(n=>[n.id,n])));function Tn(t,e){if(!t.energy.advanced||e.type!=="meter"||!e.parent_meter)return null;let n=Tl(t),r=new Set([e.id]);for(let o=n.get(e.parent_meter);o;o=n.get(o.parent_meter??"")){if(r.has(o.id))return null;r.add(o.id)}return n.has(e.parent_meter)?e.parent_meter:null}function dr(t){return new Set([...Tl(t).values()].filter(e=>Tn(t,e)).map(e=>e.id))}function To(t,e){return!t.energy.advanced||!e.parent_meter?null:dr(t).has(e.parent_meter)?e.parent_meter:null}function bp(t,e,n){if(n.type!=="meter"||n.id===e.id)return!1;let r=Tl(t),o=new Set;for(let i=n;i&&!o.has(i.id);i=r.get(i.parent_meter??"")){if(i.id===e.id)return!1;o.add(i.id)}return!0}function hs(t,e=n=>Fo(n.power)){let n={grid:null,gridExport:null,solar:[],battery:[],charge:[],batteries:[],soc:[]};for(let r of t.floors.flatMap(o=>o.furniture)){let o=e(r),i=r.type==="meter"?Tn(t,r):null;if(i)(n.subMeters??=[]).push({id:r.id,parent:i,power:o,invert:!!r.meter_invert,floors:r.meter_floors??[],solar:[],batteries:[]});else if(r.type==="meter")n.grid??=o,n.gridExport??=Fo(r.export);else if(r.type==="inverter")zo(n.solar,o);else if(r.type==="home_battery"){let s=Fo(r.charge);zo(n.battery,o),zo(n.charge,s),zo(n.soc,Fo(r.soc)),(o||s)&&n.batteries.push({power:o,charge:s})}}for(let r of n.subMeters?t.floors.flatMap(o=>o.furniture):[]){let o=r.type==="inverter"||r.type==="home_battery"?n.subMeters?.find(a=>a.id===To(t,r)):void 0,i=o?e(r):null;o&&r.type==="inverter"&&zo(o.solar,i);let s=Fo(r.charge);o&&r.type==="home_battery"&&(i||s)&&o.batteries.push({power:i,charge:s})}return n}function Hv(t){for(let e of t.floors){let n=e.furniture.find(r=>r.type==="meter"&&!Tn(t,r));if(n)return{floor_id:e.id,x:n.x,z:n.z}}return t.energy.meter}var Cv=/(phase|_l[123]\b|_[abc]$|today|daily|heute)/,Wv=/_?(energy|energie|total|today|daily|kwh|import|export|consumption|production)/g;function ds(t,e,n="power"){let r=e?t.entities?.[e]?.device_id:void 0;if(!e||!r)return null;let o=Object.keys(t.states).filter(a=>a.startsWith("sensor.")&&t.entities?.[a]?.device_id===r&&t.states[a]?.attributes.device_class===n);if(o.length<=1)return o[0]??null;let i=o.filter(a=>!Cv.test(a)),s=e.replace(/^sensor\./,"").replace(Wv,"");return i.find(a=>s&&a.includes(s))??i[0]??o[0]}function yp(t,e){let n={},r=(o,i)=>{i&&!n[o]&&(n[o]=i)};for(let o of e.energy_sources??[])if(o.type==="grid")r("grid",ds(t,o.flow_from?.[0]?.stat_energy_from??o.flow_to?.[0]?.stat_energy_to));else if(o.type==="solar")r("solar",ds(t,o.stat_energy_from));else if(o.type==="battery"){let i=o.stat_energy_from??o.stat_energy_to;r("battery",ds(t,i)),r("battery_soc",ds(t,i,"battery"))}return n}function Fe(t,e=!1){let n=t?Number(t.state):NaN;if(!Number.isFinite(n))return null;let r={kW:1e3,MW:1e6}[String(t.attributes.unit_of_measurement??"W")]??1;return e?-n*r:n*r}var Vv=(t,e)=>e.startsWith("sensor.")&&t.states[e]?.attributes.device_class==="power";function fs(t,e){if(Vv(t,e))return e;let n=t.entities?.[e]?.device_id;if(!n)return null;let r=Ha(t,n),o=r?Qt(t,e):null,i=zi(t,n).filter(s=>s!==e);return(r?i.find(s=>o!==null&&Qt(t,s)===o):i[0])??null}var wp=t=>{let e=t.filter(n=>n!==null);return e.length?e.reduce((n,r)=>n+r,0):null};function Nv(t,e,n){let r=e.grid??n.grid,o=r?Fe(t.states[r],e.grid_invert):null;if(!e.grid&&n.gridExport){let i=Math.max(0,Fe(t.states[n.gridExport])??0);return Math.max(0,o??0)-i}return o}function Bv(t,e,n){return e.solar?Fe(t.states[e.solar],!!e.solar_invert):n.solar.length?wp(n.solar.map(r=>Fe(t.states[r],!!e.solar_invert))):null}function Pl(t,e,n){return e.charge?(e.power?Math.max(0,Fe(t.states[e.power])??0):0)-Math.max(0,Fe(t.states[e.charge])??0):e.power?Fe(t.states[e.power],n):null}function Kv(t,e,n){return e.battery?Fe(t.states[e.battery],e.battery_invert):wp(n.batteries.map(r=>Pl(t,r,e.battery_invert)))}function Il(t,e,n,r=hs(e)){let o=e.energy,i=Nv(t,o,r),s=Bv(t,o,r),a=Kv(t,o,r),c=(o.battery_soc?[o.battery_soc]:r.soc).map(p=>Number(t.states[p]?.state)).filter(Number.isFinite),l=c.length?c.reduce((p,_)=>p+_,0)/c.length:null,u=o.tariff?t.states[o.tariff]:void 0,d=Number(u?.state),h=o.consumption?Fe(t.states[o.consumption]):null;h===null&&(i!==null||s!==null||a!==null)&&(h=(i??0)+Math.max(0,s??0)+(a??0)),h===null&&n.length>0&&(h=n.reduce((p,_)=>p+_.power,0));let f={grid:i,solar:s===null?null:Math.max(0,s),battery:a,soc:l,tariff:u&&Number.isFinite(d)?{value:d,unit:String(u.attributes.unit_of_measurement??"")}:null,consumption:h===null?null:Math.max(0,h)};return r.subMeters?{...f,...Gv(t,r,f.consumption,o.battery_invert,n,!!o.solar_invert)}:f}function Gv(t,e,n,r,o,i=!1){let s=e.subMeters??[],a=new Map;for(let f of s)for(let p of f.floors)a.has(p)||a.set(p,f.id);let c=new Set([e.grid,e.gridExport,...e.solar,...e.battery,...e.charge,...s.flatMap(f=>[f.power,...f.solar,...f.batteries.flatMap(p=>[p.power,p.charge])])]),l=f=>o.filter(p=>a.get(p.floorId)===f&&!c.has(p.powerEntity)).reduce((p,_)=>p+_.power,0),u=new Map(s.map(f=>[f.id,f.power?Fe(t.states[f.power],f.invert):null])),d=s.map(f=>{let p=u.get(f.id)??null,_=f.solar.reduce((w,k)=>w+Math.max(0,Fe(t.states[k],i)??0),0),m=f.batteries.reduce((w,k)=>w+(Pl(t,k,r)??0),0),b=s.filter(w=>w.parent===f.id).reduce((w,k)=>w+(u.get(k.id)??0),0),v=p===null?null:Math.max(0,p+_+m-b);return{id:f.id,parent:f.parent,power:p,solar:_,battery:m,use:v,unmetered:v===null?null:Math.max(0,v-l(f.id))}}),h=d.reduce((f,p)=>f+(p.use??0),0);return{subMeters:d,rest:n===null?null:Math.max(0,n-h)}}function jv(t,e,n){let r=t.b[0]-t.a[0],o=t.b[1]-t.a[1],i=Math.hypot(r,o)||1,s=Math.min(1,Math.max(0,((e.x-t.a[0])*r+(e.z-t.a[1])*o)/(i*i))),a=t.a[0]+r*s,c=t.a[1]+o*s,l=o/i*(a-n.x)+-r/i*(c-n.z)<0?-1:1;return{x:a,z:c,nx:l*o/i,nz:-l*r/i,distance:Math.hypot(e.x-a,e.z-c)}}function vp(t){let e=Hv(t),n=e?t.floors.find(l=>l.id===e.floor_id):void 0;if(!e||!n)return null;let r=ve(t.settings),o=me(n.rooms,r,n.walls??[]).walls.filter(l=>l.exterior),i=n.rooms.flatMap(l=>l.points);if(o.length===0||i.length===0)return null;let s={x:i.reduce((l,u)=>l+u[0],0)/i.length,z:i.reduce((l,u)=>l+u[1],0)/i.length},a=o.map(l=>jv(l,e,s)).reduce((l,u)=>u.distance<l.distance?u:l),c=r.exterior/2+3;return{floorId:n.id,x:a.x+a.nx*c,z:a.z+a.nz*c}}function kp(t,e){let n=t.floors.flatMap(p=>p.furniture.map(_=>({floor:p,item:_}))),r=p=>n.filter(_=>_.item.type===p),o=p=>!!Yi(p.item,e),i=p=>({kind:"device",...p}),[s,a,c,l,u]=[t.settings.roof.solar??[],r("meter"),r("inverter"),r("home_battery"),r("grid_point")],d=!!t.energy.grid||a.some(o),h=!!t.energy.solar||c.length>0&&c.every(o),f=!!t.energy.battery||l.every(p=>o(p)&&p.item.soc&&p.item.soc!=="none");return[s.length>0?{state:"ok",label:"chk_solar",target:{kind:"solar-field",id:s[0].id}}:{state:"todo",label:"chk_solar_add",target:{kind:"add-solar-field"}},a.length>0?{state:d?"ok":"todo",label:d?"chk_meter":"chk_meter_sensor",target:i(a[0])}:{state:"todo",label:"chk_meter_add",target:{kind:"add-device",type:"meter"}},c.length>0?{state:h?"ok":"todo",label:h?"chk_inverter":"chk_inverter_sensor",target:i(c.find(p=>!o(p))??c[0])}:{state:"todo",label:"chk_inverter_add",target:{kind:"add-device",type:"inverter"}},l.length>0?{state:f?"ok":"todo",label:f?"chk_battery":"chk_battery_sensor",target:i(l[0])}:{state:"opt",label:"chk_battery_opt",target:{kind:"add-device",type:"home_battery"}},u.length>0?{state:"ok",label:"chk_grid",target:i(u[0])}:{state:"opt",label:"chk_grid_opt",target:{kind:"add-device",type:"grid_point"}}]}function Uv(t,e){let n=Math.min(e.h,Math.max(.4,Math.min(1.4,e.h*.8)));return{id:e.id,floorId:t.id,x:e.x,z:e.z,y:Ze(t,e)+n}}function hr(t,e){return t.floors.flatMap(n=>n.furniture.filter(r=>r.type===e).map(r=>Uv(n,r)))}function qv(t){if(!t?.rooms.length)return null;let e=0,n=0,r=0;for(let o of t.rooms)for(let[i,s]of o.points)e+=i,n+=s,r++;return r?{floorId:t.id,x:e/r,z:n/r,y:1}:null}function Zv(t){let e=dr(t);return hr(t,"meter").find(n=>!e.has(n.id))??hr(t,"inverter")[0]??qv(Ni(t))}function Yv(t,e){let n=hr(t,"grid_point")[0];if(n)return n;let r=t.floors.find(a=>a.id===e.floorId);if(!r?.rooms.length)return null;let o=1/0,i=-1/0,s=-1/0;for(let a of r.rooms)for(let[c,l]of a.points)o=Math.min(o,c),i=Math.max(i,c),s=Math.max(s,l);return{floorId:e.floorId,x:Math.max(o,Math.min(i,e.x)),z:s+3,y:.2}}function Xv(t,e){let n=new Set((t.settings.roof.strings??[]).filter(r=>r.inverter&&(t.settings.roof.solar??[]).some(o=>o.string===r.id)).map(r=>r.inverter));return hr(t,"inverter").filter(r=>!e.has(r.id)&&n.has(r.id))}function xp(t){let e=[],n=Zv(t);if(!n)return e;let r=new Set(t.floors.flatMap(a=>a.furniture).filter(a=>To(t,a)).map(a=>a.id)),o=hr(t,"inverter").find(a=>!r.has(a.id));for(let a of t.settings.roof.solar??[])e.push({key:`solar:${a.id}`,kind:"solar",id:a.id});hr(t,"home_battery").some(a=>!r.has(a.id))&&e.push({key:"battery",kind:"battery",id:null});let i=a=>a.floorId!==n.floorId||a.x!==n.x||a.z!==n.z,s=Xv(t,r);if(s.length>1)for(let a of s)i(a)&&e.push({key:`inverter:${a.id}`,kind:"inverter",id:a.id});else o&&i(o)&&e.push({key:"inverter",kind:"inverter",id:null});Yv(t,n)&&e.push({key:"grid",kind:"grid",id:null});for(let a of t.floors.flatMap(c=>c.furniture))r.has(a.id)&&(a.type==="inverter"?e.push({key:`inverter:${a.id}`,kind:"inverter",id:a.id}):a.type==="home_battery"&&e.push({key:`battery:${a.id}`,kind:"battery",id:a.id}));for(let a of dr(t))e.push({key:`meter:${a}`,kind:"meter",id:a});return e}var Ol=(t,e)=>t.energy.routes?.find(n=>n.key===e&&n.points.length>0);var Jv={ok:"\u2713",todo:"\u25CB",opt:"\xB7"},$p=t=>t.hass?Pe(t.hass,t.doc.floors):new Map,Qv=Xe,Sp=(t,e)=>e.name||t.t(`furn_${e.type}`);function Mp(t,e){let n=kp(t.doc,$p(t)),r=n.filter(o=>o.state==="ok").length;return g`<section class="nf-checklist">
    <h3>☑ ${t.t("chk_title")} <span class="nf-sub">${r}/${n.length}</span></h3>
    ${R(t.t("chk_hint"))}
    ${n.map(o=>g`<button class="nf-chk nf-chk-${o.state}" ?disabled=${!t.admin&&o.state!=="ok"} @click=${()=>e.follow(o.target)}>
        <span>${Jv[o.state]}</span>${t.t(o.label)}
      </button>`)}
  </section>`}function Ep(t,e){let n=t.doc.floors.flatMap(r=>r.furniture.filter(o=>Qv.includes(o.type)).map(o=>({floor:r,item:o})));return g`<section>
    <h3>⚡ ${t.t("energy_devices")}</h3>
    ${R(t.t("energy_devices_hint"))}
    ${n.length>0?g`<div class="nf-room-list">
          ${n.map(({floor:r,item:o})=>g`<div class="nf-row">
              <button class="nf-dev-name" @click=${()=>e.openDevice(r,o)}><span>${Sp(t,o)} · ${r.name}</span></button>
            </div>`)}
        </div>`:y}
    <div class="nf-actions">
      ${Xe.map(r=>g`<button class="nf-btn" ?disabled=${!t.admin||!t.floor} @click=${()=>e.addDevice(r)}>+ ${t.t(`furn_${r}`)}</button>`)}
    </div>
  </section>`}var ps=(t,e,n)=>g`<p class="nf-sub nf-pack-error">${t.t(e)} <button class="nf-btn" ?disabled=${!t.admin} @click=${n}>${t.t("energy_sign_flip")}</button></p>`;function Rp(t,e){let{energy:n}=t.doc,r=(k,x)=>t.hass?.states[k]?.attributes[x],o=H(t.hass,k=>nn(t.hass,k)),i=H(t.hass,k=>ke(k)&&r(k,"device_class")==="battery"),s=H(t.hass,k=>ke(k)&&(r(k,"device_class")==="monetary"||/\/(kWh|MWh)$/.test(r(k,"unit_of_measurement")??""))),a=$p(t),c=hs(t.doc,k=>Yi(k,a)),l=k=>t.replace({...structuredClone(t.doc),energy:{...t.doc.energy,...k}}),u=H(t.hass,k=>ke(k)&&["gas","water","volume_flow_rate"].includes(r(k,"device_class")??"")),d=k=>x=>l({[k]:x==="none"?null:x}),h=t.hass?Il(t.hass,t.doc,[],c):null,f=!!h&&(h.solar??0)<20,p=f&&h.grid!==null&&h.grid<-50,_=f&&h.battery!==null&&h.battery<-50&&(h.grid??0)<=0,m=!!h&&!f&&h.battery!==null&&h.battery>50&&h.grid!==null&&h.grid<-50&&-h.grid>=h.battery*.8,v=(t.hass?(n.solar?[n.solar]:c.solar).map(k=>Fe(t.hass.states[k],!!n.solar_invert)??0).reduce((k,x)=>k+x,0):0)<-50,w=(k,x)=>O(t,t.t("energy_invert"),k,S=>l(x(S)));return g`<section>
    <h3>⚖ ${t.t("energy_balance")}</h3>
    ${R(t.t("energy_balance_hint"))}
    ${p?ps(t,"energy_sign_grid",()=>l({grid_invert:!n.grid_invert})):y}
    ${_?ps(t,"energy_sign_battery",()=>l({battery_invert:!n.battery_invert})):y}
    ${v?ps(t,"energy_sign_solar",()=>l({solar_invert:!n.solar_invert})):y}
    ${m?ps(t,"energy_sign_battery_day",()=>l({battery_invert:!n.battery_invert})):y}
    <div class="nf-form">
      ${I(t,t.t("energy_grid"),n.grid,c.grid,o,d("grid"))}
      ${w(n.grid_invert,k=>({grid_invert:k}))}
      ${I(t,t.t("energy_solar_sensor"),n.solar,c.solar[0]??null,o,d("solar"))}
      ${w(!!n.solar_invert,k=>({solar_invert:k}))}
      ${I(t,t.t("energy_battery_sensor"),n.battery,c.battery[0]??null,o,d("battery"))}
      ${w(n.battery_invert,k=>({battery_invert:k}))}
      ${I(t,t.t("energy_battery_soc"),n.battery_soc,c.soc[0]??null,i,d("battery_soc"))}
      ${I(t,t.t("energy_consumption_sensor"),n.consumption,null,o,d("consumption"))}
      ${I(t,t.t("energy_tariff_sensor"),n.tariff,void 0,s,d("tariff"))}
      ${I(t,t.t("energy_gas"),n.gas??null,void 0,u,d("gas"))}
      ${I(t,t.t("energy_water"),n.water??null,void 0,u,d("water"))}
      ${R(t.t("energy_meters_hint"),"nf-wide")}
      ${F(t,t.t("flow_min_w"),n.flow_min_w??Sa,k=>l({flow_min_w:Math.min(1e6,Math.max(0,k))}),1,0)}
    </div>
    <div class="nf-actions"><button class="nf-btn" ?disabled=${!t.admin||!t.hass} @click=${()=>e.importPrefs()}>${t.t("energy_import_prefs")}</button></div>
    ${e.note?R(e.note):y} ${R(t.t("energy_hint"))}
  </section>
  <section>
    <h3>⚙ ${t.t("energy_advanced")}</h3>
    ${R(t.t("energy_advanced_hint"))}
    <div class="nf-form">
      ${O(t,t.t("energy_advanced_on"),!!n.advanced,k=>l({advanced:k}))}
      ${n.advanced?O(t,t.t("energy_show_unmetered"),!!n.show_unmetered,k=>l({show_unmetered:k})):y}
    </div>
    ${n.advanced?R(t.t("energy_show_unmetered_hint")):y}
  </section>`}var Ap=t=>g`<section class="nf-teaser nf-teaser-on">
  <div class="nf-teaser-head"><b>⚡ ${t.t("feature_name_energy")}</b></div>
  ${R(t.t("feature_text_energy"))}
</section>`;function Fp(t){let e=(n,r,o)=>g`<a class="nf-btn" href="https://github.com/therealMRBK/NextFloor/${n}" target="_blank" rel="noopener">${r} ${t.t(o)}</a>`;return g`<section class="nf-help">
    <h3>${t.t("help_title")}</h3>
    ${R(t.t("help_hint"))}
    <div class="nf-actions">${e("issues/new/choose","\u{1F41E}","help_issue")}${e("discussions/categories/ideas","\u{1F4A1}","help_idea")}</div>
  </section>`}function ek(t,e){let n=t.t,r=t.doc.floors.flatMap(i=>i.furniture).find(i=>i.id===e.id),o=r?Sp(t,r):"";switch(e.kind){case"solar":{let i=t.doc.settings.roof.solar??[],s=i.findIndex(a=>a.id===e.id);return n("route_conn_solar",{name:i[s]?.name||`${n("solar_field")} ${s+1}`})}case"battery":return e.id?n("route_conn_device",{name:o}):n("route_conn_battery");case"inverter":return e.id?n("route_conn_device",{name:o}):n("route_conn_inverter");case"grid":return n("route_conn_grid");case"meter":return n("route_conn_meter",{name:o})}}function zp(t,e){let n=xp(t.doc);if(!n.length)return y;let r=t.t,o=e.draft;return g`<section>
    <h3>〰 ${r("energy_routes")}</h3>
    ${R(r("energy_routes_hint"))}
    <div class="nf-room-list">
      ${n.map(i=>{let s=Ol(t.doc,i.key),a=o?.key===i.key;return g`<div class="nf-row nf-route-row">
          <span class="nf-dev-name"><span>${ek(t,i)} · ${s?r("route_points",{n:s.points.length}):r("route_none")}</span></span>
          ${a?g`<p class="nf-sub nf-wide">${r("route_drawing",{n:o.points.length})}</p>
                <div class="nf-actions nf-wide">
                  <button class="nf-btn" ?disabled=${!o.points.length} @click=${()=>e.undoPoint()}>↶ ${r("route_undo")}</button>
                  <button class="nf-btn nf-primary" @click=${()=>e.finish()}>${r("route_done")}</button>
                  <button class="nf-btn" @click=${()=>e.cancel()}>${r("cancel")}</button>
                </div>`:g`<div class="nf-actions">
                <button class="nf-btn" ?disabled=${!t.admin||!!o} @click=${()=>e.start(i.key)}>✎ ${r(s?"route_redraw":"route_draw")}</button>
                ${s?g`<button class="nf-btn" ?disabled=${!t.admin||!!o} @click=${()=>e.clear(i.key)}>⨉</button>`:y}
              </div>
              ${s?O(t,r("route_cable"),!!s.cable,c=>e.setCable(i.key,c),{title:r("route_cable_hint")}):y}`}
        </div>`})}
    </div>
  </section>`}function Tp(t,e,n){let r=t.t,o=t.doc.energy.pipes??[],i=n.draft,s=H(t.hass,c=>/^(switch|climate|valve|binary_sensor|sensor|input_boolean|number)\./.test(c)),a=Ad.map(c=>[c,r(`pipe_kind_${c}`)]);return g`<section>
    <h3>🔥 ${r("pipes_title")}</h3>
    ${R(r("pipes_hint"))}
    ${R(r("pipes_branch_hint"))}
    <div class="nf-room-list">
      ${o.map(c=>{let l=bi(c.id),u=Ol(t.doc,l),d=i?.key===l;return g`<div class="nf-form nf-route-row">
          ${U(t,r("pipe_name"),c.name,h=>e.update(c.id,{name:h}),{maxlength:60})}
          ${D(t,r("pipe_kind"),c.kind,a,h=>e.update(c.id,{kind:h}))}
          ${I(t,r("pipe_entity"),c.entity??null,void 0,s,h=>e.update(c.id,{entity:h&&h!=="none"?h:null}))}
          ${d?g`<p class="nf-sub nf-wide">${r("route_drawing",{n:i.points.length})}</p>
                <div class="nf-actions nf-wide">
                  <button class="nf-btn" ?disabled=${!i.points.length} @click=${()=>n.undoPoint()}>↶ ${r("route_undo")}</button>
                  <button class="nf-btn nf-primary" @click=${()=>n.finish()}>${r("route_done")}</button>
                  <button class="nf-btn" @click=${()=>n.cancel()}>${r("cancel")}</button>
                </div>`:g`<div class="nf-actions nf-wide">
                <span class="nf-sub">${u?r("route_points",{n:u.points.length}):r("route_none")}</span>
                <button class="nf-btn" ?disabled=${!t.admin||!!i} @click=${()=>n.start(l)}>✎ ${r(u?"route_redraw":"route_draw")}</button>
                <button class="nf-btn nf-danger" ?disabled=${!t.admin||!!i} @click=${()=>e.remove(c.id)}>${r("delete")}</button>
              </div>`}
        </div>`})}
    </div>
    <div class="nf-actions"><button class="nf-btn" ?disabled=${!t.admin||o.length>=Fd||!!i} @click=${()=>e.add()}>+ ${r("pipe_add")}</button></div>
  </section>`}var lt=(t,e)=>e.map(n=>t.toScreen(n).join(",")).join(" ");function ms(t,e,n,r,o,i){let[[s,a],[c,l]]=[t.toScreen(e),t.toScreen(n)];if(Math.hypot(c-s,l-a)<=36)return y;let[u,d]=[(s+c)/2,(a+l)/2];return T`<g data-plus=${`${r}:${o}:${i}`} class="nf-mid"><circle cx=${u} cy=${d} r="14" class="nf-hit" /><circle cx=${u} cy=${d} r="6" /><path d="M${u-3} ${d}h6M${u} ${d-3}v6" /></g>`}var Pp=(t,e)=>T`<circle cx=${t} cy=${e} r="16" class="nf-hit" /><circle cx=${t} cy=${e} r="6" />`,tk=(t,e,n)=>T`<g class="nf-vertex" data-roof-vertex=${n}>${Pp(...t.toScreen(e))}</g>`,nk=(t,e,n)=>T`<g class="nf-vertex" data-roof-corner=${n}>${Pp(...t.toScreen(e))}</g>`;function rk(t,e,n,r){let{t:o,hass:i}=t.host,s=n.dormer?o("roof_dormer"):n.open?o("roof_open_short"):o(`roof_shape_${n.shape}`);return`${e.isFixed(n)?"\u{1F512} ":""}${r+1} \xB7 ${s} \xB7 ${Y(i,yn(n),1)} m`}function Dl(t,e){let n=t.host.doc.settings.roof,r=n.type==="custom"?n.sections??[]:[],o=t.host.admin,i=(s,a)=>{let c=s.id===e.sectionId,l=Re(s),u=(s.shape==="flat"||s.shape==="parapet")&&s.points&&s.points.length>=3?s.points:null,d=er(r,s),h=d?Re(to(d,s)):l,f=u??[h.at(h.u0,0),h.at(h.u1,0),h.at(h.u1,h.w),h.at(h.u0,h.w)],_=((s.shape==="flat"||s.shape==="parapet"?null:Ot(s,{u0:0,u1:0,a:0,b:0}))?.ridges??[]).map(([L,V])=>{let[K,Z]=t.toScreen(l.at(L[0],L[1])),[Q,B]=t.toScreen(l.at(V[0],V[1]));return T`<line x1=${K} y1=${Z} x2=${Q} y2=${B} />`}),[m,b]=t.toScreen(l.at((l.u0+l.u1)/2,l.w/2)),v=c&&o&&!e.isFixed(s),w=[[0,0],[1,0],[1,1],[0,1]],k=s.shape==="flat"||s.shape==="parapet",[x,S,$,E]=[Math.min(s.x0,s.x1),Math.max(s.x0,s.x1),Math.min(s.z0,s.z1),Math.max(s.z0,s.z1)],z=u??(s.rotation?Jr(s):[[x,$],[S,$],[S,E],[x,E]]),A=v&&k?z.map((L,V)=>ms(t,L,z[(V+1)%z.length],"roof",s.id,V)):y,P=v?T`${A}${u?u.map((L,V)=>tk(t,L,`${s.id}:${V}`)):w.map(([L,V])=>nk(t,[L?S:x,V?E:$],`${s.id}:${L}:${V}`))}`:y;return T`<g data-roof=${s.id} class=${`nf-roof-sec${c?" nf-roof-sel":""}`}>
        <polygon points=${lt(t,f)} />
        <g class="nf-roof-ridge">${_}</g>
        <text x=${m} y=${b-14}>${rk(t,e,s,a)}</text>
      </g>${P}`};return T`<g class="nf-roof-layer">${r.map(i)}</g>`}function ok(t,e,n,r,o){let i=r*Math.PI/180,[s,a]=t.toScreen(n),[c,l]=t.toScreen([n[0]+Math.sin(i)*o,n[1]-Math.cos(i)*o]);return T`<g class="nf-rotate" data-solar-turn=${e}>
    <line x1=${s} y1=${a} x2=${c} y2=${l} />
    <circle cx=${c} cy=${l} r="16" class="nf-hit" />
    <circle cx=${c} cy=${l} r="8" />
    <path d="M${c-4} ${l-1}a4 4 0 1 1 2 3.5" />
  </g>`}function Ip(t,e){let{doc:n,admin:r}=t.host,o=n.settings.roof.solar??[];if(o.length===0)return y;let i=X(n),s=a=>{let c=De(n,a,i);if(!c||c.wall&&c.wall.floorId!==t.floorId)return y;let l=a.id===e.solarId,u=y;if(l&&c.unbounded&&r&&!a.locked){let f=uo(c,a),p=Math.max(...ot(c,a,!0).flatMap(_=>_.corners.map(m=>Math.hypot(m[0]-f[0],m[2]-f[1]))));u=ok(t,a.id,f,a.rotation??0,.9+p*.5)}let d=f=>{let p;if(c.wall){let _=Math.max(.3,...f.corners.map(w=>(w[0]-c.o[0])*c.n[0]+(w[2]-c.o[2])*c.n[2])),[m,b]=[f.corners[0],f.corners[1]],v=w=>[w[0]+c.n[0]*_,w[2]+c.n[2]*_];p=[[m[0],m[2]],v(m),v(b),[b[0],b[2]]]}else p=f.corners.map(_=>[_[0],_[2]]);return T`<polygon data-cell=${f.cell} class=${f.skipped?"nf-solar-off":""} points=${lt(t,p)} />`},h=`nf-solar${l?" nf-solar-sel":""}${l&&e.picking?" nf-solar-pick":""}`;return T`<g data-solar=${a.id} class=${h}>${ot(c,a,l).map(d)}</g>${u}`};return T`<g class="nf-solar-layer">${o.map(s)}</g>`}function Op(t,e){let n=t.host.doc.settings.roof.windows??[];if(n.length===0)return y;let r=new Map(X(t.host.doc).map(i=>[i.key,i])),o=i=>{let s=r.get(i.face),a=s?ul(s,i):null;return a?T`<g data-roofwin=${i.id} class=${`nf-roofwin${i.open?" nf-roofwin-open":""}${i.id===e.windowId?" nf-roofwin-sel":""}`}><polygon points=${lt(t,a.map(c=>[c[0],c[2]]))} /></g>`:y};return T`<g class="nf-roofwin-layer">${n.map(o)}</g>`}var ik={inverter:"\u26A1",home_battery:"\u{1F50B}",wallbox:"\u{1F50C}",meter:"\u{1F4DF}",grid_point:"\u{1F3C1}"};function Dp(t,e,n){if(!e)return y;let r=e.furniture.filter(i=>Xe.includes(i.type)),o=i=>{let[s,a]=t.toScreen([i.x,i.z]),c=i.id===n,l=t.host.t(`furn_${i.type}`);return T`<g data-energy-device=${i.id} class=${`nf-energy-marker${c?" nf-energy-marker-sel":""}`}>
      <circle cx=${s} cy=${a} r="17" />
      <text x=${s} y=${a+6} class="nf-energy-icon">${ik[i.type]??"\u26A1"}</text>
      ${c?T`<text x=${s} y=${a+32} class="nf-energy-name">${l}</text>`:y}
      <title>${l}</title>
    </g>`};return T`<g class="nf-energy-markers">${r.map(o)}</g>`}function Lp(t,e){let{doc:n,hass:r}=t.host;if(!(n.settings.roof.sections??[]).some(s=>il(s,e.elevation+e.height)))return y;let i=[1.5,2].flatMap(s=>sl({settings:n.settings},e.elevation,s).map(([a,c])=>{let[l,u]=t.toScreen(a),[d,h]=t.toScreen(c);return T`<line class="nf-headroom" x1=${l} y1=${u} x2=${d} y2=${h} />
        <text class="nf-headroom-label" x=${(l+d)/2} y=${(u+h)/2-4}>${Y(r,s,1)} m</text>`}));return T`${i}`}function Hp(t,e,n,r){if(!e)return y;let o=(i,s)=>{let a=[];return i.forEach((c,l)=>{if(c.floor_id!==e.id)return;let[u,d]=t.toScreen([c.x,c.z]),h=i[l+1];if(h?.floor_id===e.id){let[p,_]=t.toScreen([h.x,h.z]);a.push(T`<line x1=${u} y1=${d} x2=${p} y2=${_} />`)}let f=h&&h.floor_id!==e.id||l>0&&i[l-1].floor_id!==e.id;a.push(T`<circle cx=${u} cy=${d} r=${f?7:4} class=${f?"nf-route-riser":""} />`),s&&a.push(T`<text x=${u+8} y=${d-8}>${l+1}</text>`)}),T`<g class=${`nf-route${s?" nf-route-drawing":""}`}>${a}</g>`};return T`<g class="nf-routes">${n.filter(i=>i.key!==r?.key).map(i=>o(i.points,!1))}${r?o(r.points,!0):y}</g>`}function Cp(t,e){let n=t.host.doc.settings.roof.chimneys??[];if(n.length===0)return y;let r=new Map(X(t.host.doc).map(i=>[i.key,i])),o=i=>{let s=r.get(i.face);if(!s)return y;let{shape:a,w:c,d:l}=Sn(i),{center:u,along:d,across:h}=dl(s,i),f=a==="round"||a==="steel"?Array.from({length:16},(p,_)=>[u[0]+Math.cos(_/16*2*Math.PI)*Math.min(c,l)/2,u[1]+Math.sin(_/16*2*Math.PI)*Math.min(c,l)/2]):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,_])=>[u[0]+d[0]*c*p/2+h[0]*l*_/2,u[1]+d[1]*c*p/2+h[1]*l*_/2]);return T`<g data-chimney=${i.id} class=${`nf-chimney${i.id===e.chimneyId?" nf-roofwin-sel":""}`}><polygon points=${lt(t,f)} /></g>`};return T`<g class="nf-roofwin-layer">${n.map(o)}</g>`}function sk(t,e,n){let[r,o]=[t+n/2,e-30];return T`<g class="nf-rotate" data-bg-rotate="1">
    <line x1=${r} y1=${e} x2=${r} y2=${o} />
    <circle cx=${r} cy=${o} r="16" class="nf-hit" />
    <circle cx=${r} cy=${o} r="8" />
    <path d="M${r-4} ${o-1}a4 4 0 1 1 2 3.5" />
  </g>`}function ak(t,e){let n=e.level?.length?e.level:e.ruler;if(!n?.length)return y;let r=n.map(o=>t.toScreen(o));return T`<g class="nf-bg-ruler">
    ${r.length===2?T`<line x1=${r[0][0]} y1=${r[0][1]} x2=${r[1][0]} y2=${r[1][1]} />`:y}
    ${r.map(([o,i])=>T`<circle cx=${o} cy=${i} r="6" />`)}
  </g>`}function Wp(t,e,n){let r=n?.background,o=e.picture(r?.image_id);if(!r||!o)return y;let[i,s]=t.toScreen([r.x,r.z]),a=r.width*t.scale,c=a*o.aspect,l=e.handlesShown;return T`<g transform="rotate(${r.rotation??0} ${i+a/2} ${s+c/2})">
    <image href=${o.url} x=${i} y=${s} width=${a} height=${c} opacity=${r.opacity} preserveAspectRatio="none" pointer-events=${l?"auto":"none"} data-bg="1" style=${l?"cursor:move":""} />
    ${l?T`<rect class="nf-bg-frame" x=${i} y=${s} width=${a} height=${c} />
        <circle class="nf-bg-handle" data-bg-handle="1" cx=${i+a} cy=${s+c} r="9" />
        ${sk(i,s,a)}`:y}
  </g>${ak(t,e)}`}var lk="strict-origin-when-cross-origin",Ll=new Map,Vp=new Map,gs=new Map;function ck(t){let e=Ll.get(t);return e||(e=fetch(t,{referrerPolicy:lk,mode:"cors",credentials:"omit"}).then(async n=>n.ok&&(n.headers.get("content-type")??"").startsWith("image/")?await n.blob():null).catch(()=>null).then(n=>(n||setTimeout(()=>Ll.delete(t),6e4),n)),Ll.set(t,e)),e}function Np(t,e){let n=Vp.get(t);if(n)return n;let r=gs.get(t);return r||(r=new Set,gs.set(t,r),ck(t).then(o=>{o&&Vp.set(t,URL.createObjectURL(o));let i=gs.get(t)??new Set;if(gs.delete(t),o)for(let s of i)s()})),r.add(e),null}function Bp(t,e){let n=e.map;if(!ls(n))return y;let r=fp(n),o=hp(n),[i,s]=t.toScreen([r.x,r.z]),a=t.scale;return T`<g class="nf-map" opacity=${r.opacity} pointer-events="none" transform="translate(${i} ${s}) rotate(${e.north??0})">
    ${up(n.lat,n.lon,r.zoom).map(c=>({tile:c,href:Np(dp(o,c),t.redraw)})).filter(c=>c.href).map(({tile:c,href:l})=>T`<image href=${l} x=${c.east*a} y=${-c.north*a} width=${c.size*a+.6} height=${c.size*a+.6} preserveAspectRatio="none" />`)}
  </g>`}var Hl=t=>Math.round(t*1e3)/1e3,Cl=(t,e)=>t.width*e,fr=(t,e)=>[t.x+t.width/2,t.z+Cl(t,e)/2];function Kp(t,e,n){let[r,o]=[t[0]-e[0],t[1]-e[1]];return[e[0]+r*Math.cos(n)-o*Math.sin(n),e[1]+r*Math.sin(n)+o*Math.cos(n)]}var Gp=t=>((t+180)%360+360)%360-180;function jp(t,e,n){return{x:Hl(t[0]-e/2),z:Hl(t[1]-n/2)}}function Up(t,e,n,r){if(Math.hypot(r[0]-n[0],r[1]-n[1])<.05)return null;let o=Math.atan2(r[1]-n[1],r[0]-n[0]),i=Math.round(o/(Math.PI/2))*(Math.PI/2)-o;if(Math.abs(i)<1e-4)return null;let s=Kp(fr(t,e),n,i),a=Math.round(Gp((t.rotation??0)+i*180/Math.PI)*100)/100;return{...t,rotation:a,...jp(s,t.width,Cl(t,e))}}function qp(t,e,n,r,o){let i=Math.hypot(r[0]-n[0],r[1]-n[1]);if(!(o>0)||i<1e-4)return null;let s=o/i,[a,c]=fr(t,e),l=[n[0]+s*(a-n[0]),n[1]+s*(c-n[1])],u=t.width*s;return{...t,width:Hl(u),...jp(l,u,Cl(t,e)*s)}}function Zp(t,e,n){let r=Kp(n,fr(t,e),-(t.rotation??0)*Math.PI/180);return[r[0]-t.x,r[1]-t.z]}function Yp(t,e,n,r){let o=t+(n-e)*180/Math.PI;return Gp(r?Math.round(o/15)*15:Math.round(o*10)/10)}var uk=2048;async function pr(t){let e=await createImageBitmap(t),n=Math.min(1,uk/Math.max(e.width,e.height)),r=document.createElement("canvas");return r.width=Math.round(e.width*n),r.height=Math.round(e.height*n),r.getContext("2d").drawImage(e,0,0,r.width,r.height),{data:r.toDataURL("image/jpeg",.85),aspect:r.height/r.width}}var _s=class{deps;editMode=!1;levelPoints=null;rulerPoints=null;rulerMetres=0;sectionOpen=!1;pictures={};loading=new Set;constructor(e){this.deps=e}get edit(){return this.editMode}set edit(e){this.editMode=e,this.deps.refresh()}get level(){return this.levelPoints}set level(e){this.levelPoints=e,this.deps.refresh()}get ruler(){return this.rulerPoints}set ruler(e){this.rulerPoints=e,this.deps.refresh()}get rulerLength(){return this.rulerMetres}set rulerLength(e){this.rulerMetres=e,this.deps.refresh()}get open(){return this.sectionOpen}set open(e){this.sectionOpen=e,this.deps.refresh()}get handlesShown(){let{host:e}=this.deps;return!!e.floor?.background&&e.admin&&this.deps.currentTool()==="select"&&this.editMode}picture(e){return e?this.pictures[e]:void 0}ensureLoaded(e){!this.pictures[e]&&!this.loading.has(e)&&this.load(e)}async load(e){let{host:n,api:r}=this.deps;if(n.hass){this.loading.add(e);try{let o=await r.fetchImage(n.hass,e),i=await this.aspectOf(o);this.pictures={...this.pictures,[e]:{url:o,aspect:i}},this.deps.refresh()}catch{}}}async aspectOf(e){let n=new Image;return n.src=e,await n.decode(),n.naturalHeight/n.naturalWidth}async upload(e){let{host:n,api:r}=this.deps;if(!e||!n.hass)return;let{data:o,aspect:i}=await this.deps.readPicture(e),s=C("img");await r.storeImage(n.hass,s,o),this.pictures={...this.pictures,[s]:{url:o,aspect:i}};let a=n.floor?.rooms??[],c=a.length>0?be(a.flatMap(u=>u.points)):null,l={image_id:s,x:c?c.x0:0,z:c?c.z0:0,width:c?Math.max(4,Math.round((c.x1-c.x0)*1e3)/1e3):12,opacity:.5};this.setBackground(l)}setBackground(e){this.deps.host.change((n,r)=>Object.assign(r,{background:e}))}toggleLevel(){this.levelPoints=this.levelPoints?null:[],this.rulerPoints=null,this.editMode=!1,this.deps.refresh()}toggleRuler(){this.rulerPoints=this.rulerPoints?null:[],this.levelPoints=null,this.editMode=!1,this.deps.refresh()}toggleEdit(){this.edit=!this.editMode,this.editMode&&this.deps.useSelectTool()}tapLevel(e){let n=[...this.levelPoints??[],e];if(n.length<2){this.level=n;return}this.level=null,this.straighten(n[0],n[1])}tapRuler(e){this.rulerPoints&&this.rulerPoints.length<2&&(this.ruler=[...this.rulerPoints,e])}straighten(e,n){let r=this.deps.host.floor?.background,o=this.picture(r?.image_id),i=r&&o?Up(r,o.aspect,e,n):null;i&&this.setBackground(i)}applyRuler(){let e=this.deps.host.floor?.background,n=this.picture(e?.image_id),r=this.rulerPoints;if(!e||!n||!r||r.length<2)return;let o=qp(e,n.aspect,r[0],r[1],this.rulerMetres);o&&(this.setBackground(o),this.rulerPoints=null,this.rulerMetres=0,this.deps.refresh())}};var Xp=.1,Wl=(t,e,n)=>g`<button class="nf-btn nf-wide ${t?"nf-primary":""}" aria-pressed=${t} @click=${n}>${e}</button>`;function dk(t,e){let n=e.ruler;if(!n)return y;if(n.length<2)return R(t.t(n.length>0?"bg_ruler_second":"bg_ruler_first"),"nf-wide");let r=Math.hypot(n[1][0]-n[0][0],n[1][1]-n[0][1]),o=()=>e.applyRuler();return g`${R(t.t("bg_ruler_length_hint",{m:Y(t.hass,r,2)}),"nf-wide")}
    <label class="nf-field"
      >${t.t("bg_ruler_length")}
      <input
        type="number"
        min="0.01"
        step="0.01"
        .value=${e.rulerLength?String(e.rulerLength):""}
        @input=${i=>e.rulerLength=Sl(i.target.value)||0}
        @keydown=${i=>i.key==="Enter"&&o()}
      />
    </label>
    <button class="nf-btn nf-primary" ?disabled=${!(e.rulerLength>0)} @click=${o}>${t.t("bg_ruler_apply")}</button>`}function hk(t,e){if(!t.admin)return y;let n=t.t,r=e.level;return g`${Wl(e.edit,n(e.edit?"background_edit_done":"background_edit"),()=>e.toggleEdit())}
    ${R(n(e.edit?"background_handles_hint":"background_fixed_hint"),"nf-wide")}
    ${Wl(!!r,`\u{1F4D0} ${n(r?"bg_level_cancel":"bg_level")}`,()=>e.toggleLevel())}
    ${r?R(n(r.length>0?"bg_level_second":"bg_level_first"),"nf-wide"):y}
    ${Wl(!!e.ruler,`\u{1F4CF} ${n(e.ruler?"bg_ruler_cancel":"bg_ruler")}`,()=>e.toggleRuler())}
    ${dk(t,e)}`}function Jp(t,e,n){let r=n.background,o=t.t,i=s=>r&&e.setBackground({...r,...s});return g`<details class="nf-section" ?open=${e.open} @toggle=${s=>e.open=s.target.open}>
    <summary>${o("background")}</summary>
    <div class="nf-form">
      <label class="nf-btn nf-wide nf-upload"
        >${o("background_upload")}<input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          @change=${s=>{let a=s.target,c=a.files?.[0];a.value="",e.upload(c)}}
        />
      </label>
      ${r?g`${F(t,o("x"),r.x,s=>i({x:s}))} ${F(t,o("z"),r.z,s=>i({z:s}))}
          ${F(t,o("background_width"),r.width,s=>i({width:Math.max(Xp,s)}),.01,Xp)}
          ${F(t,o("background_rotation"),r.rotation??0,s=>i({rotation:Math.round(s*10)/10}),.5)}
          ${hk(t,e)}
          <label class="nf-field"
            >${o("background_opacity")}
            <input type="range" min="0.05" max="1" step="0.05" .value=${String(se(r.opacity))} @change=${s=>i({opacity:Number.parseFloat(s.target.value)})} />
          </label>
          <button class="nf-btn nf-danger nf-wide" @click=${()=>e.setBackground(null)}>${o("background_remove")}</button>`:y}
    </div>
  </details>`}var tm=1e-4;function nm(t){return t.reduce((e,n,r)=>e+ye(n,t[(r+1)%t.length]),0)/2}var rm=t=>nm(t)>=0?[...t]:[...t].reverse();var fk=(t,e,n=tm)=>ie(N(t,e))<n,pk=t=>t.map((e,n)=>[e,t[(n+1)%t.length]]);function mk(t,e,n){let r=N(n,e),o=j(r,r),i=o?Math.max(0,Math.min(1,j(N(t,e),r)/o)):0;return ie(N(t,[e[0]+r[0]*i,e[1]+r[1]*i]))}function gk(t,e,n=.03){return t.every(r=>W(r,e)||pk(e).some(([o,i])=>mk(r,o,i)<=n))}function Qp(t){let e=rm(t);return e.every((n,r)=>ye(N(n,e[(r-1+e.length)%e.length]),N(e[(r+1)%e.length],n))>=-tm)}function em(t,e){let n=[...t],r=rm(e);for(let o=0;o<r.length&&n.length;o++){let i=r[o],s=r[(o+1)%r.length],a=l=>ye(N(s,i),N(l,i)),c=n;n=[],c.forEach((l,u)=>{let d=c[(u+1)%c.length],[h,f]=[a(l),a(d)];if(h>=0&&n.push(l),h>=0!=f>=0){let p=h/(h-f);n.push([l[0]+(d[0]-l[0])*p,l[1]+(d[1]-l[1])*p])}})}return n.filter((o,i)=>!fk(o,n[(i+1)%n.length]))}function om(t,e){if(gk(t,e))return[...t];let n=Qp(t)?em(e,t):Qp(e)?em(t,e):null;return n&&n.length>=3&&Math.abs(nm(n))>=.01?n:null}var Vl=["straight","quarter","l","half","u","spiral","three_quarter"],Nl=["solid","stringer","mono","cantilever"],Bl=["none","left","right","both"],Kl=["headroom","full","none"],Et={shape:"straight",turn:"right",build:"solid",risers:!0,steps:null,run_width:null,down:!1,rail:"none",opening:"headroom",landing_after:null},Gl={straight:[1,3.2],quarter:[2.2,2.6],l:[2.2,2.8],half:[2,2.6],u:[2.2,2.6],spiral:[1.6,1.6],three_quarter:[2.6,2.6]},lm=2,cm=40;var bs=(t,e)=>typeof e=="string"&&t.includes(e);function Oo(t){let e=t.stair??{},n=typeof e.steps=="number"&&Number.isFinite(e.steps)?Math.round(Math.min(cm,Math.max(lm,e.steps))):null,r=typeof e.run_width=="number"&&Number.isFinite(e.run_width)&&e.run_width>.2?e.run_width:null;return{shape:bs(Vl,e.shape)?e.shape:Et.shape,turn:e.turn==="left"?"left":"right",build:bs(Nl,e.build)?e.build:Et.build,risers:e.risers!==!1,steps:n,run_width:r,down:e.down===!0,rail:bs(Bl,e.rail)?e.rail:Et.rail,opening:bs(Kl,e.opening)?e.opening:Et.opening,landing_after:typeof e.landing_after=="number"&&Number.isFinite(e.landing_after)?Math.max(1,Math.round(e.landing_after)):null}}var Po=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n],im=(t,e)=>Math.abs(t[0]-e[0])<1e-6&&Math.abs(t[1]-e[1])<1e-6;function um(t){let e=[];for(let n of t)(!e.length||!im(e[e.length-1],n))&&e.push(n);for(;e.length>1&&im(e[0],e[e.length-1]);)e.pop();return e}function Io(t,e,n=!1){return{poly:um([...t,...[...e].reverse()]),landing:n,left:t,right:e}}function on(t,e,n,r,o){let i=[];for(let s=0;s<o;s++){let[a,c]=[s/o,(s+1)/o];i.push(Io([Po(t,n,a),Po(t,n,c)],[Po(e,r,a),Po(e,r,c)]))}return i}function sm(t,e){let n=e;for(let r=0;r+1<t.length;r++){let o=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1]);if(n<=o||r+2===t.length)return Po(t[r],t[r+1],o?Math.min(1,n/o):0);n-=o}return t[t.length-1]}function _k(t,e,n){let r=[sm(t,e)],o=0;for(let i=0;i+1<t.length;i++)o+=Math.hypot(t[i+1][0]-t[i][0],t[i+1][1]-t[i][1]),o>e+1e-6&&o<n-1e-6&&r.push(t[i+1]);return r.push(sm(t,n)),r}var bk=t=>t.reduce((e,n,r)=>r?e+Math.hypot(n[0]-t[r-1][0],n[1]-t[r-1][1]):e,0);function ys(t,e,n,r,o){let i=bk(t),s=[];for(let a=0;a<o;a++){let c=um([...a===0?[e]:[],n,...a===o-1?[r]:[]]);s.push(Io(_k(t,i*a/o,i*(a+1)/o),c.length?c:[n]))}return s}function ws(t,e,n){if(t<=0)return[0,0];if(e<=.001)return[0,t];if(n<=.001)return[t,0];let r=Math.min(t,Math.max(0,Math.round(t*e/(e+n))));return[r,t-r]}function yk(t,e,n,r){if(t<=0)return[0,0,0];let o=Math.max(1e-6,e+n+r),i=Math.min(t,Math.max(0,Math.round(t*e/o))),s=Math.min(t-i,Math.max(0,Math.round(t*n/o)));return[i,s,t-i-s]}function am(t,e){if(t.landing_after==null)return null;let n=Math.min(e-1,Math.max(1,Math.round(t.landing_after)))-1;return[n,e-1-n]}function wk(t,e,n,r){let[o,i,s,a]=[-e/2,e/2,-n/2,n/2];switch(t.shape){case"quarter":case"l":{let c=Math.min(t.run_width??Math.min(1,Math.min(e,n)/2),Math.min(e,n)-.05),l=[o+c,s+c],u=[[o,s+c],[o,s],[o+c,s]],d=t.shape==="l"?1:Math.min(r,r>=8?3:2),[h,f]=t.shape==="l"?am(t,r)??ws(r-d,n-c,e-c):ws(r-d,n-c,e-c),p=on([o,a],[o+c,a],[o,s+c],l,h),_=t.shape==="l"?[Io(u,[l],!0)]:ys(u,l,l,l,d),m=on([o+c,s],l,[i,s],[i,s+c],f);return{treads:[...p,..._,...m],flight:c,column:0}}case"half":case"u":{let c=Math.min(t.run_width??Math.min(1.1,(e-.1)/2),(e-.02)/2),l=s+c,u=[[o,l],[o,s],[i,s],[i,l]],[d,h]=[[o+c,l],[i-c,l]],f=t.shape==="u"?1:Math.min(r,r>=12?6:r>=8?4:2),[p,_]=t.shape==="u"?am(t,r)??ws(r-f,n-c,n-c):ws(r-f,n-c,n-c),m=on([o,a],[o+c,a],[o,l],d,p),b=t.shape==="u"?[Io(u,[d,h],!0)]:ys(u,d,[0,l],h,f),v=on([i,l],h,[i,a],[i-c,a],_);return{treads:[...m,...b,...v],flight:c,column:0}}case"three_quarter":{let c=Math.min(t.run_width??Math.min(1,Math.min(e,n)/3),(Math.min(e,n)-.05)/2),[l,u]=[[o+c,s+c],[i-c,s+c]],d=Math.min(Math.floor(r/3),r>=12?3:2),[h,f,p]=yk(r-2*d,n-c,e-2*c,n-c),_=on([o,a],[o+c,a],[o,s+c],l,h),m=ys([[o,s+c],[o,s],[o+c,s]],l,l,l,d),b=on([o+c,s],l,[i-c,s],u,f),v=ys([[i-c,s],[i,s],[i,s+c]],u,u,u,d),w=on([i,s+c],u,[i,a],[i-c,a],p);return{treads:[..._,...m,...b,...v,...w],flight:c,column:0}}case"spiral":{let c=Math.min(e,n)/2,l=Math.min(.08,c*.12),u=Math.min(.75,Math.max(.3,.22/(c*.6))),d=(f,p)=>[Math.cos(p)*f,Math.sin(p)*f],h=[];for(let f=0;f<r;f++){let[p,_]=[Math.PI+u*f,Math.PI+u*(f+1)],m=[0,.5,1].map(b=>d(c,p+(_-p)*b));h.push(Io(m,[d(l,p),d(l,_)]))}return{treads:h,flight:c-l,column:l}}default:return{treads:on([o,a],[i,a],[o,s],[i,s],r),flight:e,column:0}}}var vk=(t,e)=>t.steps??Math.min(cm,Math.max(lm,Math.round(Math.abs(e)/.18)));function Pn(t,e,n,r){let o=vk(t,r),i=Math.abs(r)/o,s=wk(t,Math.max(.3,e),Math.max(.3,n),o),a=l=>[-l[0],l[1]];return{treads:s.treads.map((l,u)=>{let d=t.down?-i*(u+1):i*(u+1);return t.turn==="right"?{...l,top:d}:{poly:l.poly.map(a).reverse(),top:d,landing:l.landing,left:l.right.map(a),right:l.left.map(a)}}),rise:i,steps:o,column:s.column,flight:s.flight}}function vs(t){let e=t.poly.reduce((n,r)=>[n[0]+r[0],n[1]+r[1]],[0,0]);return[e[0]/t.poly.length,e[1]/t.poly.length]}var sn=t=>Math.round(t*1e3)/1e3;function ks(t,e,n){return[Math.round((e[0]-t[0])/n)*n,Math.round((e[1]-t[1])/n)*n]}var In=(t,e)=>e?.01:t,On=(t,e,n=5)=>Math.hypot(t[0]-e[0],t[1]-e[1])>=n;function yt(t,e){let n=Math.atan2(t[1]-e[1],e[0]-t[0])*180/Math.PI;return Math.round((n%360+360)%360*100)/100}function Do(t,e,n){let r=n*Math.PI/180;return[sn(t[0]+e*Math.cos(r))+0,sn(t[1]-e*Math.sin(r))+0]}function dm(t,e,n,r){let o=Math.round(Math.hypot(e[0]-t[0],e[1]-t[1])/r)*r;return Do(t,o,Math.round(yt(t,e)/n)*n)}function hm(t,e,n){let r=t[t.length-1];return Do(r,e,t.length>1?yt(t[t.length-2],r)+n:n)}function fm(t,e){let n=t.length,[r,o,i]=[t[(e+n-1)%n],t[e],t[(e+1)%n]],s=pe(t)<0?yt(o,r)-yt(o,i):yt(o,i)-yt(o,r);return Math.round((s%360+360)%360*10)/10}function pm(t,e,n){let r=t.length,[o,i,s]=[t[(e+r-1)%r],t[e],t[(e+1)%r]],a=yt(i,o)+(pe(t)<0?-n:n),c=Do(i,Math.hypot(s[0]-i[0],s[1]-i[1]),a);return t.map((l,u)=>u===(e+1)%r?c:[l[0],l[1]])}var ct=(t,e)=>[sn(t[0]+e[0]),sn(t[1]+e[1])];function jl(t,e,n,r){return[sn(Math.round((t[0]+n[0]-e[0])/r)*r),sn(Math.round((t[1]+n[1]-e[1])/r)*r)]}function Ul(t,e,n){let r=Math.atan2(-(e[0]-t[0]),e[1]-t[1])*180/Math.PI;return(Math.round(r/n)*n%360+360)%360}function mm(t,e,n){let r=Math.atan2(e[0]-t[0],-(e[1]-t[1]))*180/Math.PI;return Math.round(r/n)*n}function gm(t,e,n,r=!1){let o=!r&&Jt([...t]),i=t[e],s=[sn(n[0]),sn(n[1])];return t.map((a,c)=>c===e?s:o?[Math.abs(a[0]-i[0])<1e-6?s[0]:a[0],Math.abs(a[1]-i[1])<1e-6?s[1]:a[1]]:[a[0],a[1]])}var te=t=>Math.round(t*1e3)/1e3,kk=(t,e)=>((t+e)%360+360)%360;function _m(t,e){return{id:C("wall"),a:[te(t[0]),te(t[1])],b:[te(e[0]),te(e[1])],thickness:null}}function xs(t,e,n,r){let o=Math.hypot(e[0]-t[0],e[1]-t[1]);if(r==="center"||o<1e-9)return[t,e];let i=(r==="left"?1:-1)*n/2/o,s=[(e[1]-t[1])*i,-(e[0]-t[0])*i];return[[t[0]+s[0],t[1]+s[1]],[e[0]+s[0],e[1]+s[1]]]}function Dn(t,e){return t.axis?xs(t.a,t.b,t.thickness??e,t.axis==="left"?"right":"left"):[t.a,t.b]}var $s=(t,e,n,r)=>xs(t,e,n.thickness??r,n.axis??"center");function bm(t,e){let n=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])||1,r=Math.max(.1,e)/n;return[te(t.a[0]+(t.b[0]-t.a[0])*r),te(t.a[1]+(t.b[1]-t.a[1])*r)]}var ym=(t,e)=>Do(t.a,Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]),e),wm=(t,e)=>({height:t>=e-.005?null:Math.max(.05,t)});function vm(t,e){return{id:C("hole"),type:"stairwell",x:te((t[0]+e[0])/2),z:te((t[1]+e[1])/2),w:te(e[0]-t[0]),d:te(e[1]-t[1]),h:.02,rotation:0,variant:null}}var ql=t=>({id:C("outdoor"),type:"lawn",points:t.map(([e,n])=>[te(e),te(n)])});function km(t,e,n){t.points.splice(e+1,0,[te(n[0]),te(n[1])])}function xm(t,e){return t.points.length<=3||e<0||e>=t.points.length?!1:(t.points.splice(e,1),!0)}var $m=(t,e)=>({...ql([t,e]),type:"fence"}),Sm=t=>({...t,id:C("outdoor"),points:t.points.map(([e,n])=>[te(e+.5),te(n+.5)])});function Zl(t,e,n,r){let[o,i,s]=kt(t),a=e.floors.filter(u=>u.elevation>n.elevation).sort((u,d)=>u.elevation-d.elevation)[0],c=t==="stairs"?te(a?a.elevation-n.elevation:n.height+.25):s,l={id:C("furniture"),type:t,x:te(r[0]),z:te(r[1]),rotation:0,w:o,d:i,h:c,variant:null};return t==="stairs"&&(l.stair={...Et}),l}var Yl=t=>({...structuredClone(t),id:C("furniture"),x:te(t.x+.3),z:te(t.z+.3)}),Xl=(t,e)=>kk(t,e);function Mm(t){let[e,n,r]=kt("parking");return{id:C("furniture"),type:"parking",x:t.x,z:t.z,rotation:t.rotation,w:Math.max(e,te(t.w+.5)),d:Math.max(n,te(t.d+.4)),h:r,variant:null,vehicle:t.type,...t.name?{name:t.name}:{}}}function Em(t,e){let[n,r,o]=kt(e);return{id:C("furniture"),type:e,x:t.x,z:t.z,rotation:t.rotation??0,w:n,d:r,h:o,variant:null,entity:t.entity_id,name:t.name??null,animations_enabled:t.animations_enabled,effect_animations:structuredClone(t.effect_animations),...t.locked?{locked:!0}:{}}}var Rm=(t,e)=>({entity_id:e,x:t.x,z:t.z,y:null,rotation:t.rotation,animations_enabled:t.animations_enabled,effect_animations:structuredClone(t.effect_animations),...t.name?{name:t.name}:{}});function Am(t,e){for(let n of t.floors)n.placements=n.placements.filter(r=>r.entity_id!==e),n.furniture=n.furniture.filter(r=>!(ue(r.type)&&r.entity===e))}function Jl(t,e,n,r){let o=new Set(r);for(let s of t.floors)s.placements=s.placements.filter(a=>!o.has(a.entity_id)),s.furniture=s.furniture.filter(a=>!(ue(a.type)&&a.entity&&o.has(a.entity)));let i=[...e.placements.map(s=>[s.x,s.z]),...e.furniture.filter(s=>ue(s.type)).map(s=>[s.x,s.z])];for(let s of _h(n,r,i)){if(!s.entity_id.startsWith("light.")){e.placements.push(s);continue}let[a,c,l]=ft.lamp_ceiling;e.furniture.push({id:C("furniture"),type:"lamp_ceiling",x:s.x,z:s.z,rotation:0,w:a,d:c,h:l,variant:null,entity:s.entity_id,power:null})}}function Fm(t){let[e,n]=Me(t.points);return[te(e),te(n)]}function zm(t,e,n,r,o){let i=Math.min(n,t)/2,s=r>0?Math.round(e/r)*r:e,[a,c]=o&&o[0]<=o[1]?o:[i,t-i];return te(Math.min(c,Math.max(a,s)))}function Tm(t,e){let n=Kn[e],r=Gn(t)===e?{}:{width:n.width},o=e==="window"&&t.shape==="triangle";return{type:n.type,leaves:n.leaves,sill:n.sill,height:n.height,style:n.style??null,opens:n.opens??null,shape:o?"triangle":null,apex:o?t.apex??null:null,...r}}function Pm(t,e,n){let r=be(t.points),{x0:o,z0:i,x1:s,z1:a}=r;return e==="x"?[o,s]=[n,n+(s-o)]:e==="z"?[i,a]=[n,n+(a-i)]:e==="w"?s=o+Math.max(.1,n):a=i+Math.max(.1,n),[[o,i],[s,i],[s,a],[o,a]].map(([c,l])=>[te(c),te(l)])}function Ql(t){return t.furniture.map((e,n)=>({item:e,index:n,base:Ze(t,e)})).sort((e,n)=>e.base-n.base||e.index-n.index).map(e=>e.item)}function Im(t,e){return Ql(t).filter(n=>{let r=n.rotation*Math.PI/180,[o,i]=[e[0]-n.x,e[1]-n.z];return Math.abs(o*Math.cos(r)+i*Math.sin(r))<=n.w/2&&Math.abs(-o*Math.sin(r)+i*Math.cos(r))<=n.d/2}).reverse()}function Om(t,e,n,r,o,i){return!e||t.length<2||!t.includes(e)?null:e===n||r||o!==null&&Math.hypot(i[0]-o[0],i[1]-o[1])<.1?xk(t,e):null}function xk(t,e){let n=e?t.indexOf(e):-1;return t[(n+1)%t.length]}function ec(t,e,n,r){let o=null;for(let i of t){let[s,a]=[n(i.a),n(i.b)],c=(a[0]-s[0])**2+(a[1]-s[1])**2,l=c<1e-9?0:Math.min(1,Math.max(0,((e[0]-s[0])*(a[0]-s[0])+(e[1]-s[1])*(a[1]-s[1]))/c)),u=Math.hypot(e[0]-(s[0]+(a[0]-s[0])*l),e[1]-(s[1]+(a[1]-s[1])*l));u<=r&&(!o||u<o.d)&&(o={id:i.id,d:u})}return o?.id??null}function Ss(t,e,n){if(!t.admin)return y;let r=n.edit?.key===e;return g`<button class="nf-btn" aria-pressed=${r} title=${t.t("arc_hint")} @click=${()=>n.setEdit(r?null:{key:e,bulge:.5,error:null})}>
    ◠ ${t.t("arc")}
  </button>`}function Ms(t,e,n){let r=n.edit;if(!t.admin||r?.key!==e)return y;let o=t.t;return g`<span class="nf-wide nf-split-row" title=${o("arc_bulge_hint")}
      >${F(t,o("arc_bulge"),r.bulge,i=>n.setEdit({...r,bulge:i,error:null}),.05)}
      <button class="nf-btn nf-primary" ?disabled=${Math.abs(r.bulge)<.01} @click=${()=>n.apply(r)}>${o("arc_apply")}</button></span
    >
    ${r.error?g`<p class="nf-sub nf-wide nf-notice">${r.error}</p>`:y}`}var Es=(t,e,n)=>Math.min(e,Math.max(t,se(n)));function tc(t,e,n){let r=t.t,o=l=>n.update(l),i=be(e.points),s=$d.map(l=>[l,r(`out_${l}`)]),a=Sd.map(l=>[l,r(`slope_${l.replace("-","n")}`)]),c=Yt(e);return g`<section>
    <div class="nf-h3row"><h3>${r(c?"tool_fence":"outdoor")}</h3>${n.lockButton}</div>
    <div class="nf-form">
      ${c?y:D(t,r("outdoor_type"),e.type,s,l=>o({type:l}),{wide:!0})}
      ${D(t,r("area"),e.area_id??"",[["",r("no_area")],...Object.values(t.hass?.areas??{}).sort((l,u)=>l.name.localeCompare(u.name)).map(l=>[l.area_id,l.name])],l=>o({area_id:l||null}),{wide:!0,title:r("outdoor_area_hint")})}
      ${e.type==="pool"||e.type==="wild"||e.type==="bed"?g`${I(t,r("pool_temp"),e.temp_entity??null,void 0,H(t.hass,l=>l.startsWith("sensor.")&&t.hass?.states[l]?.attributes.device_class==="temperature"),l=>o({temp_entity:l&&l!=="none"?l:null}))}
          ${I(t,r("pool_pump"),e.pump_entity??null,void 0,H(t.hass,l=>/^(switch|fan|valve|input_boolean|binary_sensor)\./.test(l)),l=>o({pump_entity:l&&l!=="none"?l:null}))}`:y}
      ${Jt(e.points)&&t.admin?R(r("outdoor_free_corner_hint")):y}
      ${Jt(e.points)?g`${F(t,r("x"),i.x0,l=>n.setRectangle("x",l))} ${F(t,r("z"),i.z0,l=>n.setRectangle("z",l))}
          ${F(t,r("width"),i.x1-i.x0,l=>n.setRectangle("w",l),.01,.1)} ${F(t,r("depth"),i.z1-i.z0,l=>n.setRectangle("d",l),.01,.1)}`:y}
      ${$a(e.type)?F(t,r("outdoor_height"),e.height??xa[e.type],l=>o({height:Es(.1,6,l)}),.05,.1):y}
      ${F(t,r("outdoor_offset"),e.offset??0,l=>o({offset:Es(-10,10,l)||null}),.05)}
      ${e.type!=="pool"?g`${F(t,r("outdoor_slope"),e.slope??0,l=>o({slope:Es(0,20,l)||null}),.05,0)}
          ${D(t,r("outdoor_slope_dir"),e.slope_dir??"x",a,l=>o({slope_dir:l}))}`:y}
      ${F(t,r("outdoor_opacity"),Math.round((e.opacity??1)*100),l=>o({opacity:l>=100||!(l>0)?null:Math.max(10,Math.min(95,l))/100}),5,10)}
      ${O(t,r("outdoor_outline"),e.outline!==!1,l=>o({outline:l?void 0:!1}),{title:r("outdoor_outline_hint")})}
      ${e.type==="fence"&&!c||e.type==="pergola"?O(t,r("outdoor_open"),!!e.open,l=>o({open:l||void 0}),{title:r("outdoor_open_hint")}):y}
      ${e.type==="terrace"&&(e.offset??0)>0?O(t,r("outdoor_plinth"),!!e.plinth,l=>o({plinth:l||void 0}),{title:r("outdoor_plinth_hint")}):y}
      ${e.type==="pergola"?O(t,r("outdoor_bracing"),!!e.bracing,l=>o({bracing:l||void 0})):y}
      ${c?y:O(t,r("outdoor_cut"),Rd(e),l=>o({cut:l===(e.type==="pool")?void 0:l}),{title:r("outdoor_cut_hint")})}
    </div>
    ${e.type==="fence"?$k(t,e,o):y}
    ${t.admin?g`<details class="nf-points" ?open=${!Jt(e.points)}>
            <summary>${r("points")} (${e.points.length})</summary>
            ${e.points.map((l,u)=>g`<div class="nf-point">
                <span class="nf-muted">${u+1}</span>
                ${F(t,r("x"),l[0],d=>o({points:e.points.map((h,f)=>f===u?[se(d),h[1]]:h)}))}
                ${F(t,r("z"),l[1],d=>o({points:e.points.map((h,f)=>f===u?[h[0],se(d)]:h)}))}
                <button class="nf-btn" title=${r("delete_point")} ?disabled=${e.points.length<=3} @click=${()=>n.removeCorner(u)}>×</button>
              </div>`)}
          </details>
          ${c?y:R(r("outdoor_corners_hint"))}`:y}
    ${e.slope?R(r("outdoor_slope_hint")):y} ${R(r(c?"hint_fence":"outdoor_hint"))}
    ${t.admin?g`<div class="nf-actions"><button class="nf-btn" @click=${()=>n.duplicate()}>${r("duplicate")}</button><button class="nf-btn nf-danger" @click=${()=>n.remove()}>${r("delete")}</button></div>`:y}
  </section>`}function $k(t,e,n){let r=t.t,o=e.gates??[],i=p=>n({gates:p.length?p:void 0}),s=Yt(e),a=e.points.map((p,_)=>[String(_),`${_+1} \u2192 ${(_+1)%e.points.length+1}`]),c=p=>{let[_,m]=[e.points[p],e.points[(p+1)%e.points.length]];return _&&m?Math.hypot(m[0]-_[0],m[1]-_[1]):0},l=(p,_)=>i(o.map((m,b)=>b===p?{...m,..._}:m)),u=H(t.hass,p=>/^(cover|switch|input_boolean|lock)\./.test(p)),d=H(t.hass,p=>p.startsWith("binary_sensor.")),h=[["single",r("gate_single")],["double",r("gate_double")],["sliding",r("gate_sliding")]],f=()=>{let _=c(0);i([...o,{id:C("gate"),edge:0,offset:se(_/2),width:Math.min(1.2,Math.max(.5,se(_*.4))),kind:"single"}])};return g`<h4 class="nf-lib-head">${r("fence_gates")}</h4>
    ${o.map((p,_)=>g`<div class="nf-form">
        ${s?y:D(t,r("gate_edge"),String(p.edge),a,m=>l(_,{edge:Number(m)}))}
        ${D(t,r("gate_kind"),p.kind,h,m=>l(_,{kind:m,width:m==="single"&&p.width>1.6?1:p.width}))}
        ${F(t,r("gate_offset"),p.offset,m=>l(_,{offset:Math.max(0,Math.min(c(p.edge),se(m)))}),.05,0)}
        ${F(t,r("gate_width"),p.width,m=>l(_,{width:Math.max(.3,Math.min(12,se(m)))}),.05,.3)}
        ${I(t,r("gate_entity"),p.entity??null,void 0,u,m=>l(_,{entity:m&&m!=="none"?m:null}))}
        ${I(t,r("gate_contact"),p.contact??null,void 0,d,m=>l(_,{contact:m&&m!=="none"?m:null}))}
        ${t.admin?g`<button class="nf-btn nf-danger nf-wide" @click=${()=>i(o.filter((m,b)=>b!==_))}>${r("delete")}</button>`:y}
      </div>`)}
    ${t.admin&&o.length<20?g`<button class="nf-btn" @click=${f}>${r("gate_add")}</button>`:y}
    ${R(r("fence_gates_hint"))}`}var Sk=[["up","\u2191"],["left","\u2190"],["right","\u2192"],["down","\u2193"]],Mk={ArrowRight:"right",ArrowLeft:"left",ArrowUp:"up",ArrowDown:"down"};function Dm(t,e,n){let r=t.t,{draft:o}=e,i=d=>Y(t.hass,d,2),[s,a]=[o[0],o[o.length-1]],c=s&&o.length>1?Math.hypot(a[0]-s[0],a[1]-s[1]):0,l=d=>{let h=Mk[d.key];h?(d.preventDefault(),n.step(h)):d.key==="Enter"&&n.close()},u=s?g`${R(r("measure_from",{x:i(s[0]),z:i(s[1])}))}
        <div class="nf-form">
          <label class="nf-field nf-wide"
            >${r("measure_length")}
            <input class="nf-measure-input" type="number" inputmode="decimal" step="0.01" min="0.05" .value=${String(e.length)} @input=${d=>n.setLength(Number.parseFloat(d.target.value.replace(",","."))||0)} @keydown=${l} />
          </label>
          <div class="nf-arrows nf-wide">${Sk.map(([d,h])=>g`<button class="nf-btn nf-arrow-${d}" title=${r(`dir_${d}`)} @click=${()=>n.step(d)}>${h}</button>`)}</div>
          <label class="nf-field"
            >${r(o.length>1?"measure_turn":"measure_heading")}
            <input class="nf-measure-turn" type="number" inputmode="decimal" step="1" .value=${String(e.turn)} @input=${d=>{let h=Number.parseFloat(d.target.value.replace(",","."));Number.isFinite(h)&&n.setTurn(h)}} @keydown=${d=>d.key==="Enter"&&n.stepTurn()} />
          </label>
          <button class="nf-btn nf-measure-add" @click=${()=>n.stepTurn()}>${r("measure_turn_add")}</button>
          ${R(r("measure_turn_hint"),"nf-wide")}
        </div>
        ${o.length>1?g`<ol class="nf-measure-list">${o.slice(1).map((d,h)=>g`<li>${i(Math.hypot(d[0]-o[h][0],d[1]-o[h][1]))} m</li>`)}</ol>`:y}
        <div class="nf-actions">
          <button class="nf-btn nf-primary" ?disabled=${o.length<3} @click=${()=>n.close()}>${r("measure_close")}</button>
          <button class="nf-btn" ?disabled=${o.length<2} @click=${()=>n.undo()}>${r("measure_undo")}</button>
        </div>
        ${o.length>=3?R(r("measure_gap",{gap:i(c)})):y}`:R(r("measure_start"));return g`<section>
    <h3>${r("measure")}</h3>
    ${u}
    <h4 class="nf-lib-head">${r("rect_by_size")}</h4>
    <div class="nf-form">
      ${F(t,r("width"),e.rectSize[0],d=>n.setRectSize([Math.max(.1,d),e.rectSize[1]]),.01,.1)}
      ${F(t,r("depth"),e.rectSize[1],d=>n.setRectSize([e.rectSize[0],Math.max(.1,d)]),.01,.1)}
      <button class="nf-btn nf-wide" @click=${()=>n.addRectangle()}>${r("rect_add")}</button>
    </div>
    ${R(r("measure_hint"))}
  </section>`}function nc(t,e,n){let r=t.t,o=t.floor?.height??2.5,i=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]);return g`<section>
    <div class="nf-h3row"><h3>${r("free_wall")}</h3>${n.lockButton}</div>
    <div class="nf-form">
      ${F(t,r("wall_length"),i,s=>n.update({b:bm(e,s)}),.01,.1)}
      ${F(t,r("wall_angle"),yt(e.a,e.b),s=>n.update({b:ym(e,s)}),1)}
      ${F(t,r("wall_thickness"),e.thickness??t.doc.settings.wall_interior,s=>n.update({thickness:Es(.02,1,s)}),.01,.02)}
      ${D(t,r("wall_side"),e.axis??"center",["center","left","right"].map(s=>[s,r(`wall_side_${s}`)]),s=>n.update({axis:s==="center"?null:s}),{title:r("wall_axis_hint")})}
      ${F(t,r("wall_height"),e.height??o,s=>n.update(wm(s,o)),.05,.05)}
      ${O(t,r("free_wall_slope"),e.height_end!=null,s=>n.update(s?{height:e.height??o,height_end:Math.max(.2,(e.height??o)/2)}:{height_end:null}),{title:r("free_wall_slope_hint")})}
      ${e.height_end!=null?F(t,r("free_wall_height_end"),e.height_end,s=>n.update({height_end:Math.max(.05,s)}),.05,.05):y}
      ${O(t,r("free_wall_hang"),e.bottom!=null,s=>n.update(s?{bottom:Math.round((e.height??o)*.6*20)/20,bottom_end:null}:{bottom:null,bottom_end:null}),{title:r("free_wall_hang_hint")})}
      ${e.bottom!=null?g`${F(t,r("free_wall_bottom"),e.bottom,s=>n.update({bottom:Math.max(0,s)}),.05,.05)}
          ${O(t,r("free_wall_bottom_slope"),e.bottom_end!=null,s=>n.update({bottom_end:s?Math.max(0,(e.bottom??0)-.5):null}))}
          ${e.bottom_end!=null?F(t,r("free_wall_bottom_end"),e.bottom_end,s=>n.update({bottom_end:Math.max(0,s)}),.05,.05):y}`:y}
    </div>
    ${t.admin?g`<div class="nf-actions">${Ss(t,`wall:${e.id}`,n.arc)}<button class="nf-btn" title=${r("wall_join_hint")} @click=${()=>n.join()}>${r("wall_join")}</button><button class="nf-btn nf-danger" @click=${()=>n.remove()}>${r("delete")}</button></div>`:y}
    ${n.note?R(n.note):y}
    <div class="nf-form">${Ms(t,`wall:${e.id}`,n.arc)}</div>
    ${R(r("free_wall_hint"))}
  </section>`}var He=t=>Math.round(t*1e3)/1e3,Ek=2.4;function Lm(t,e,n){let r=al(t,e[0],e[1],n[0],n[1]),o=r===null,i=Math.min(...t.floors.map(c=>c.elevation)),s=He(r??i+Ek),a=o?6:t.settings.roof.pitch||35;return{id:C("roof"),x0:He(e[0]),z0:He(e[1]),x1:He(n[0]),z1:He(n[1]),shape:o?"pent":"gable",axis:n[0]-e[0]>=n[1]-e[1]?"x":"z",eave_a:s,eave_b:s,pitch_a:a,pitch_b:a,base:s,overhang:o?.15:null,...o?{open:!0}:{}}}function Hm(t){let e=n=>He(n+1);return{...structuredClone(t),id:C("roof"),x0:e(t.x0),x1:e(t.x1),z0:e(t.z0),z1:e(t.z1)}}var Cm=(t,e)=>t.findIndex(n=>n.id===e)+1;function rc(t){return t.points&&t.points.length>=3?t.points.map(([e,n])=>[e,n]):t.rotation?Jr(t):[[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]]}function Wm(t,e,n){let r=rc(t);r.splice(e+1,0,[He(n[0]),He(n[1])]),t.points=r,Object.assign(t,en(r))}function Vm(t,e){return!t.points||t.points.length<=3||e<0||e>=t.points.length?!1:(t.points.splice(e,1),Object.assign(t,en(t.points)),!0)}function oc(t){let e=t.settings.roof,n=io(t);if(e.type!=="gable"&&e.type!=="flat"||(e.sections??[]).length||!n)return;let r=n.rooms.flatMap(m=>m.points.map(b=>b[0])),o=n.rooms.flatMap(m=>m.points.map(b=>b[1])),i=t.settings.wall_exterior,[s,a,c,l]=[Math.min(...r)-i,Math.max(...r)+i,Math.min(...o)-i,Math.max(...o)+i],u=n.elevation+n.height,d=e.type==="flat",h=a-s>=l-c,f=He(d?u:u+e.overhang*Math.tan(e.pitch*Ae)),p=X(t).find(m=>m.key==="main:b"),_=(m,b)=>{p&&(m.u=He(p.lu-m.u-b))};for(let m of e.windows??[])m.face==="main:b"&&_(m,$t(p,Ht(m))[0]);for(let m of e.chimneys??[])m.face==="main:b"&&_(m,$t(p,bt(m,p))[0]);for(let m of e.solar??[])if(m.face==="main:b"&&(_(m,$t(p,m)[0]),m.align==="right"?m.align="left":m.layout&&m.align!=="center"&&(m.align="right"),m.skip?.length)){let b=m.layout?.length?m.layout:Array.from({length:m.rows},()=>m.cols);m.skip=m.skip.map(v=>{let[w,k]=v.split(":").map(Number);return`${w}:${(b[w]??m.cols)-1-k}`})}e.type="custom",e.sections=[{id:"main",x0:He(s),z0:He(c),x1:He(a),z1:He(l),shape:d?"flat":"gable",axis:(e.ridge==="short"?!h:h)?"x":"z",eave_a:f,eave_b:f,pitch_a:e.pitch,pitch_b:e.pitch,base:He(u),overhang:null}]}var Rs=t=>Math.round(t*1e3)/1e3;function As(t,e,n){let r=a=>a.thickness??e,o=new Map,i=a=>{let c=o.get(a.id);return c||o.set(a.id,c={a:[a.a[0],a.a[1]],b:[a.b[0],a.b[1]]}),c};for(let a of t){let c=Math.hypot(a.b[0]-a.a[0],a.b[1]-a.a[1]);if(c<.05)continue;let l=[(a.b[0]-a.a[0])/c,(a.b[1]-a.a[1])/c];for(let u of["a","b"]){let d=a[u],h=u==="a"?[-l[0],-l[1]]:l,f=null;for(let p of t){if(p.id===a.id)continue;let _=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]);if(_<.05)continue;let m=[(p.b[0]-p.a[0])/_,(p.b[1]-p.a[1])/_],b=h[0]*m[1]-h[1]*m[0];if(Math.abs(b)<.3)continue;let[v,w]=[p.a[0]-d[0],p.a[1]-d[1]],k=(v*m[1]-w*m[0])/b,x=(v*h[1]-w*h[0])/b;if(Math.abs(k)>r(p)/2/Math.abs(b)+.12)continue;let S=r(a)/2/Math.abs(b)+.12;if(x<-S||x>_+S)continue;let $=x<S||x>_-S,E=[d[0]+h[0]*k,d[1]+h[1]*k],z=$?0:r(p)/2/Math.abs(b),A=[Rs(E[0]-h[0]*z),Rs(E[1]-h[1]*z)],P=Math.hypot(A[0]-d[0],A[1]-d[1]);(!f||P<f.off-1e-6||Math.abs(P-f.off)<=1e-6&&$&&!f.corner)&&(f={to:A,off:P,corner:$,partner:p.id})}!f||f.off<.0015||n&&a.id!==n&&!(f.corner&&f.partner===n)||(i(a)[u]=f.to)}}let s=[];for(let a of t){let c=o.get(a.id);if(!c||Math.hypot(c.b[0]-c.a[0],c.b[1]-c.a[1])<.1)continue;let l=Math.hypot(a.b[0]-a.a[0],a.b[1]-a.a[1]),u=((a.a[0]-c.a[0])*(a.b[0]-a.a[0])+(a.a[1]-c.a[1])*(a.b[1]-a.a[1]))/l;s.push({id:a.id,a:c.a,b:c.b,startMoved:Rs(u)})}return s}function Fs(t,e){for(let n of e){let r=(t.walls??[]).find(o=>o.id===n.id);if(r&&(r.a=n.a,r.b=n.b,n.startMoved))for(let o of t.openings)o.wall===n.id&&(o.offset=Math.max(0,Rs(o.offset+n.startMoved)))}return e.length}var Rk={light:"M8.5 17.5h7M9.5 20.5h5M12 2.5a6.5 6.5 0 0 0-3.5 12v1.5h7V14.5A6.5 6.5 0 0 0 12 2.5z",switch:"M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM12 7.5v9M9 12h6",fan:"M12 11.5c-1-3.5 0-7 2.5-7s2 4-2.5 7zm.5.5c3.5-1 7 0 7 2.5s-4 2-7-2.5zm-.5.5c1 3.5 0 7-2.5 7s-2-4 2.5-7zm-.5-.5c-3.5 1-7 0-7-2.5s4-2 7 2.5z",cover:"M3.5 3.5h17v3h-17zM6 6.5v12M18 6.5v12M8.5 9.5h7M8.5 12.5h7M8.5 15.5h7",climate:"M12 15V5.5a2.5 2.5 0 0 0-5 0V15a4.5 4.5 0 1 0 5 0zM9.5 9v7M15 5.5h5M15 9.5h4",media:"M3.5 5.5h17v11h-17zM8 20.5h8M12 16.5v4M10 8.5v5l4.5-2.5z",lock:"M5.5 10.5h13v9.5h-13zM8 10.5V7.5a4 4 0 0 1 8 0v3M12 14v3",sensor:"M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5v4.5l3.5 2",binary:"M5.5 20.5v-17h10v17M3.5 20.5h14M9 20.5v-13h4.5v13M12.5 14h.01",scene:"M5.5 18.5l8-8M14 3.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1zM18.5 12l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z",script:"M8.5 3.5h8.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7.5a2 2 0 0 1-2-2v-2h9M8.5 3.5a2 2 0 0 0-2 2v10M9.5 8.5h6M9.5 11.5h4"},an=t=>Rk[t];function zs(t,e){let n=new Set;for(let r of t?.placements??[])W([r.x,r.z],e.points)&&n.add(r.entity_id);for(let r of t?.furniture??[])ue(r.type)&&r.entity&&W([r.x,r.z],e.points)&&n.add(r.entity);return n}function Nm(t,e){let n=new Map;for(let r of t.floors){let o=[...r.placements.map(i=>[i.entity_id,i.x,i.z]),...r.furniture.filter(i=>ue(i.type)&&i.entity).map(i=>[i.entity,i.x,i.z])];for(let[i,s,a]of o){let c=r.rooms.find(l=>W([s,a],l.points));c&&c.id!==e.id&&n.set(i,c.name)}}return n}var Bm=(t,e)=>(t??[]).includes(e)?(t??[]).filter(n=>n!==e):[...t??[],e];function Ts(t,...e){let n=t.trim().toLowerCase();return!n||e.some(r=>(r??"").toLowerCase().includes(n))}function Km(t,e){return t.map(n=>({o:n,r:e(n.id)})).sort((n,r)=>n.r-r.r).map(({o:n})=>n)}function Gm(t,e){let n=e,r=0;return{taken:t.map(i=>{let s=i.ids.slice(0,Math.max(0,n));return n-=s.length,r+=i.ids.length-s.length,[...s]}),left:r}}var ic=50;function sc(t,e,n,r,o,i,s){let a=e.includes(n);return g`<button class="nf-pin ${a?"nf-pin-on":""}" aria-pressed=${a} title=${t.t(a?i[0]:i[1])} @click=${()=>s.patchRoom({[r]:Bm(e,n)})}>${a?o[0]:o[1]}</button>`}function Ak(t,e,n,r,o,i){let[s,a,c]=[e.hidden??[],e.no_state??[],e.panel??[]];return(l,u=!1,d=o)=>{let h=n.has(l),f=h?void 0:r.get(l),p=t.floor?.placements.find(w=>w.entity_id===l),_=!h&&!f&&!!p,m=h||_,b=s.includes(l),v=sr(t,l);return g`<div class="nf-row nf-dev-row ${u?"nf-dev-extra":""} ${b?"nf-dev-hidden":""}">
      <button class="nf-dev-name ${m?"":"nf-muted"}" ?disabled=${!m} @click=${()=>i.select(l)}>
        ${v?g`<ha-icon class="nf-dev-icon" style="--mdc-icon-size:16px" .icon=${v}></ha-icon>`:g`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${an((t.hass?Je(t.hass,l):ee(l))??"sensor")} /></svg>`}
        <span>${G(t.hass,l,d)}${f?g`<small class="nf-muted"> · ${t.t("devices_placed_in",{room:f})}</small>`:y}${_?g`<small class="nf-muted"> · ${t.t("devices_placed_outside")}${p?.locked?" \u{1F512}":""}</small>`:y}</span>
      </button>
      ${t.admin?sc(t,s,l,"hidden",["\u{1F648}","\u{1F441}"],["panel_unhide","panel_hide"],i):y}
      ${t.admin&&!b?sc(t,a,l,"no_state",["\u2205","Aa"],["panel_state_show","panel_state_hide"],i):y}
      ${t.admin&&!h?sc(t,c,l,"panel",["\u2605","\u2606"],["panel_unpin","panel_pin"],i):y}
      ${t.admin?h?g`<button class="nf-link" @click=${()=>i.remove(l)}>${t.t("devices_remove")}</button>`:g`<button class="nf-link" @click=${()=>(!p?.locked||i.confirm(t.t("devices_place_fixed_confirm")))&&i.place([l])}>${t.t("devices_place")}</button>`:y}
    </div>`}}function Fk(t,e,n,r,o){let{hass:i}=t;if(!i)return g``;let s=u=>u>0?R(t.t("devices_narrow",{n:u})):y,a=R(t.t("devices_none")),c=e.deviceQuery;if(o==="other"){let u=nh(i,n.area_id).map(p=>({...p,ids:p.ids.filter(_=>Ts(c,`${G(i,_,p.name)} ${_} ${p.name}`))})),{taken:d,left:h}=Gm(u,ic),f=u.map((p,_)=>d[_].length>0?g`<div class="nf-dev-area">${p.name}</div>${d[_].map(m=>r(m,!1,p.name))}`:y);return d.some(p=>p.length>0)?g`<div class="nf-room-list">${f}</div>${s(h)}`:a}let l=rh(i).filter(u=>Ts(c,`${G(i,u)} ${u} `));return l.length>0?g`<div class="nf-room-list">${l.slice(0,ic).map(u=>r(u))}</div>${s(l.length-Math.min(l.length,ic))}`:a}function zk(t,e,n,r,o,i,s){let{hass:a}=t,c=a?Ee(a,n).filter(b=>Ut(Je(a,b))):[];if(!n.area_id)return R(t.t("devices_none_area"));if(c.length===0)return R(t.t("devices_none"));let l=a?Un(a,c):[],u=l.map(b=>b.primary).filter(b=>!o.has(b)),d=e.deviceQuery,h=(t.floor?.placements??[]).filter(b=>ee(b.entity_id)==="light"&&(b.mount??"ceiling")==="ceiling"&&W([b.x,b.z],n.points)).length,f=g`<input class="nf-search" type="search" placeholder=${t.t("devices_search")} .value=${d} @input=${b=>e.deviceQuery=b.target.value} />`,p=b=>Ts(d,G(a,b,i),b),_=b=>{let v=b.others.filter(p),w=e.isUnfolded(b.primary)||!!d.trim()&&v.length>0;return!p(b.primary)&&v.length===0?y:g`${r(b.primary)}
      ${b.others.length>0?g`<button class="nf-more" @click=${()=>e.toggleUnfolded(b.primary)}>${w?t.t("devices_less"):t.t("devices_more",{n:b.others.length})}</button>`:y}
      ${w?(d.trim()?v:b.others).map(k=>r(k,!0)):y}`},m=()=>s.confirm(t.t("devices_place_all_confirm",{n:u.length}))&&s.place(u);return g`${t.admin&&h>=2?g`<button class="nf-btn nf-wide-btn" @click=${()=>s.spreadLights(n)}>${t.t("lights_spread")}</button>`:y}
    ${c.length>8?f:y}
    <div class="nf-room-list">${l.map(_)}</div>
    ${t.admin&&u.length>1?g`<button class="nf-link nf-place-all" @click=${m}>${t.t("devices_place_all_n",{n:u.length})}</button>`:y}
    ${R(t.t("devices_hint"))}`}function ac(t,e,n,r){let{hass:o}=t,i=n.area_id?o?.areas?.[n.area_id]?.name:void 0,s=zs(t.floor,n),a=Ak(t,n,s,Nm(t.doc,n),i,r),c=t.admin?e.deviceSource:"area",l=o?Un(o,Ee(o,n).filter(h=>Ut(Je(o,h)))).length:0,u=[["area",`${t.t("devices_src_area")}${l>0?` (${l})`:""}`],["other",t.t("devices_src_other")],["none",t.t("devices_src_none")]],d=g`<input class="nf-search" type="search" placeholder=${t.t("devices_search")} .value=${e.deviceQuery} @input=${h=>e.deviceQuery=h.target.value} />`;return g`<section>
    <h3>${t.t("devices")}</h3>
    ${R(t.t("devices_panel_hint"))}
    ${t.admin?g`<div class="nf-seg nf-dev-source">${u.map(([h,f])=>g`<button aria-pressed=${c===h} @click=${()=>e.deviceSource=h}>${f}</button>`)}</div>`:y}
    ${c!=="area"?g`${d}${Fk(t,e,n,a,c)}`:zk(t,e,n,a,s,i,r)}
  </section>`}function jm(t,e,n){let{hass:r}=t;if(!r)return y;let o=!!e.climate&&Object.values(e.climate).some(a=>a!=null),i=(a,c)=>{let l={...e.climate??{},[a]:c};n({climate:Object.values(l).every(u=>u==null)?null:l})},s=(a,c)=>{let l=oh(r,t.floor??null,{...e,climate:null},a),u=H(r,m=>ke(m)&&r.states[m]?.attributes.device_class===Ca[a]),d=Km(u,m=>(Qt(r,m)===e.area_id?0:1)+(Wa(r,m)?0:2)),h=[e.climate?.[a]??null].flat(),f=m=>{let b=m.filter(v=>!!v&&v!=="none");i(a,m[0]==="none"?"none":b.length>1?b:b[0]??null)},_=h[0]&&h[0]!=="none"?[...h,null]:h;return _.map((m,b)=>I(t,b?t.t("climate_more"):c,m,b?void 0:l[0]??null,d,v=>f(_.map((w,k)=>k===b?v:w))))};return g`<details class="nf-points" ?open=${o}>
    <summary>${t.t("climate")}</summary>
    <div class="nf-form">${s("temperature",t.t("climate_temperature"))} ${s("humidity",t.t("climate_humidity"))} ${s("co2",t.t("climate_co2"))}</div>
    ${R(t.t("climate_hint"))}
  </details>`}function Tk(t,e,n){return t.furniture.filter(r=>W([r.x,r.z],e.points)).sort((r,o)=>n(r).localeCompare(n(o),void 0,{numeric:!0})||r.id.localeCompare(o.id))}function Um(t,e){return e.name?.trim()||Le(t.hass,e.type)}var lc=t=>!!t.entity||!!t.state_entity;function Pk(t,e,n,r){let o=e.trim().toLowerCase();return t.filter(i=>(!o||r(i).toLowerCase().includes(o)||i.type.toLowerCase().includes(o))&&(n==="all"||(n==="linked"?lc(i):n==="unlinked"?!lc(i):ue(i.type))))}var Ik=6;function cc(t,e,n,r,o){if(!n)return y;let i=u=>Um(t,u),s=Tk(n,r,i);if(s.length===0)return y;let a=s.length>=Ik,c=a?Pk(s,e.objectQuery,e.objectFilter,i):s,l=[["all",t.t("room_objects_all")],["linked",t.t("room_objects_with")],["unlinked",t.t("room_objects_unlinked")],["lamps",t.t("room_objects_lamps")]];return g`<h3>${t.t("room_objects")} <span class="nf-muted">(${c.length===s.length?s.length:`${c.length}/${s.length}`})</span></h3>
    ${a?g`<div class="nf-objects-find">
          <input class="nf-search" type="search" .value=${e.objectQuery} placeholder=${t.t("room_objects_search")} aria-label=${t.t("room_objects_search")} @input=${u=>e.objectQuery=u.target.value} />
          <div class="nf-lib-chips" role="group" aria-label=${t.t("room_objects_filter")}>
            ${l.map(([u,d])=>g`<button class="nf-chip nf-lib-chip" aria-pressed=${e.objectFilter===u} @click=${()=>e.objectFilter=u}>${d}</button>`)}
          </div>
        </div>`:y}
    <div class="nf-room-list">
      ${c.map(u=>g`<div class="nf-row nf-dev-row">
          <button class="nf-dev-name" title=${u.id} @click=${()=>o.select(u.id)}>
            <span>${Um(t,u)}${u.name?.trim()?g`<small class="nf-muted"> · ${Le(t.hass,u.type)}</small>`:y}</span>
          </button>
          ${lc(u)?g`<span class="nf-muted" title=${t.t("room_objects_linked")} aria-label=${t.t("room_objects_linked")}>⚡</span>`:y}
          ${u.locked?g`<span class="nf-muted" aria-label=${t.t("room_objects_locked")} title=${t.t("room_objects_locked")}>🔒</span>`:y}
        </div>`)}
    </div>`}var uc="metric",Zm=t=>{uc=t==="imperial"?"imperial":"metric"},qm=.3048;function ge(t,e,n=2,r=uc){if(r==="metric")return`${Y(t,e,n)} m`;let o=e<0?"\u2212":"",i=Math.round(Math.abs(e)/.0254*2),s=Math.floor(i/24),a=i-s*24,c=`${Math.floor(a/2)}${a%2?"\xBD":""}`;return s?`${o}${s}\u2032 ${c}\u2033`:`${o}${c}\u2033`}function Ve(t,e,n=uc){return n==="metric"?`${Y(t,e,1)} m\xB2`:`${Y(t,e/(qm*qm),0)} ft\xB2`}var Ok=.15,Dk=(t,e)=>Math.abs((t-e+540)%360-180);function Lk(t,e,n,r){return t.rooms.some(o=>o.id!==e.id&&o.points.some((i,s)=>{let a=o.points[(s+1)%o.points.length];return Math.abs(j(N(i,n),r))<.02&&Math.abs(j(N(a,n),r))<.02}))}function hc(t,e,n,r){let o=e.points,[i,s]=[o[n],o[(n+1)%o.length]],a=ie(N(s,i)),c=pe(o)>=0?1:-1,l=[(s[0]-i[0])/a,(s[1]-i[1])/a],u=[-l[1]*c||0,l[0]*c||0],d=l[0]*u[1]-l[1]*u[0]>0,h=e.wall_heights?.[n],f=e.ceiling??t.height,p=typeof h=="number"?h:Array.isArray(h)?Math.max(...h.map(b=>b??f)):f,_=e.wall_slopes?.[n],m=typeof _=="number"&&typeof h=="number"?_:p;return{origin:d?i:s,along:d?l:[-l[0],-l[1]],normal:u,length:a,face:Lk(t,e,i,u)?r/2:0,heightLeft:d?p:m,heightRight:d?m:p}}function dc(t,e){let n=N(e,t.origin);return{u:j(n,t.along),depth:j(n,t.normal)-t.face}}function Hk(t,e){let n=t.rooms.find(s=>s.id===e.room_id);if(!n||e.wall)return null;let[r,o]=[n.points[e.edge],n.points[(e.edge+1)%n.points.length]];if(!r||!o)return null;let i=ie(N(o,r))||1;return[r[0]+(o[0]-r[0])*e.offset/i,r[1]+(o[1]-r[1])*e.offset/i]}var Ym=t=>q(t.type)?.mount==="wall"||t.type==="lamp_wall"||t.mount_y!=null;function Xm(t,e,n){let r=[];for(let i of t.openings){let s=Hk(t,i);if(!s)continue;let{u:a,depth:c}=dc(n,s);if(Math.abs(c+n.face)>.3||a<-.01||a>n.length+.01)continue;let[l,u]=[a-i.width/2,a+i.width/2],d=t.rooms.find(m=>m.id===i.room_id),[h,f]=[d.points[i.edge],d.points[(i.edge+1)%d.points.length]],p=j(n.along,N(f,h))>0,_=i.shape==="triangle"?p?l+Aa(i)*i.width:u-Aa(i)*i.width:void 0;r.push({id:i.id,kind:"opening",type:i.type,x0:l,x1:u,y0:i.sill,y1:i.sill+i.height,lifts:i.type==="window",..._!=null?{apex:_}:{}})}let o=Math.atan2(-n.normal[0],n.normal[1])*180/Math.PI;for(let i of t.furniture){if(!W([i.x,i.z],e.points)||Dk(i.rotation,o)>20)continue;let{u:s,depth:a}=dc(n,[i.x,i.z]);if(a-i.d/2>Ok||s<0||s>n.length)continue;let c=Ze(t,i);r.push({id:i.id,kind:"furniture",type:i.type,x0:s-i.w/2,x1:s+i.w/2,y0:c,y1:c+i.h,lifts:Ym(i)})}return r.sort((i,s)=>+(i.kind==="furniture")-+(s.kind==="furniture")||i.x0-s.x0)}var Lo=t=>Math.round(t*1e3)/1e3;function Jm(t,e,n,r){let o=dc(t,[e.x,e.z]).depth,i=Math.min(t.length-e.w/2,Math.max(e.w/2,n+e.w/2)),s=[t.origin[0]+t.along[0]*i+t.normal[0]*(o+t.face),t.origin[1]+t.along[1]*i+t.normal[1]*(o+t.face)];return{x:Lo(s[0]),z:Lo(s[1]),...r!==null&&Ym(e)?{mount_y:Lo(Math.max(0,r))}:{}}}function Qm(t,e,n,r,o,i){let[s]=[e.points[n.edge]],a=r+n.width/2,c=i?a:Math.min(t.length-n.width/2,Math.max(n.width/2,a)),l=ie(N(s,t.origin))<1e-6?c:t.length-c,u=i?Math.min(i[1],Math.max(i[0],l)):l;return{offset:Lo(u),...o!==null&&n.type==="window"?{sill:Lo(Math.max(0,o))}:{}}}var eg=.01,tg=t=>Math.round(t/eg)*eg,fc=class extends oe{static properties={host:{attribute:!1},doc:{attribute:!1},roomId:{},edge:{type:Number},_sel:{state:!0},_drag:{state:!0}};constructor(){super(),this._sel=null,this._drag=null}get room(){return this.host.floor?.rooms.find(e=>e.id===this.roomId)}frame(){let e=this.room;return e&&this.host.floor?hc(this.host.floor,e,this.edge,this.host.doc.settings.wall_interior):null}boxes(){let e=this.room,n=this.frame();return e&&n&&this.host.floor?Xm(this.host.floor,e,n):[]}offsetRange(e,n){let r=$e(n,e.rooms,e.walls??[]);return r?Jn(me(e.rooms,ve(this.host.doc.settings),e.walls??[]).walls,n,r):null}place(e,n,r){let o=this.room,i=this.frame();!o||!i||this.host.change((s,a)=>{if(e.kind==="furniture"){let c=a.furniture.find(l=>l.id===e.id);c&&Object.assign(c,Jm(i,c,n,e.lifts?r:null))}else{let c=a.openings.find(u=>u.id===e.id),l=a.rooms.find(u=>u.id===c?.room_id);c&&l&&Object.assign(c,Qm(l.id===o.id?i:hc(a,l,c.edge,this.host.doc.settings.wall_interior),l,c,n,e.lifts?r:null,this.offsetRange(a,c)))}})}toWall(e){let r=this.renderRoot.querySelector("svg").getScreenCTM()?.inverse();if(!r)return[0,0];let o=new DOMPoint(e.clientX,e.clientY).matrixTransform(r);return[o.x,-o.y]}down(e,n){if(this._sel=n.id,!this.host.admin)return;e.currentTarget.setPointerCapture(e.pointerId);let[r,o]=this.toWall(e);this._drag={id:n.id,x0:n.x0,y0:n.y0,startU:r,startY:o,fromX:n.x0,fromY:n.y0}}move(e,n){let r=this._drag;if(!r||r.id!==n.id)return;let[o,i]=this.toWall(e),s=this.frame(),a=n.x1-n.x0,c=Math.min((s?.length??0)-a,Math.max(0,tg(r.fromX+o-r.startU))),l=n.lifts?Math.max(0,tg(r.fromY+i-r.startY)):r.fromY;this._drag={...r,x0:c,y0:l}}up(e){let n=this._drag;this._drag=null,!(!n||n.id!==e.id||Math.abs(n.x0-n.fromX)<1e-6&&Math.abs(n.y0-n.fromY)<1e-6)&&this.place(e,n.x0,n.y0)}nameOf(e){if(e.kind==="furniture")return this.host.floor?.furniture.find(o=>o.id===e.id)?.name||Le(this.host.hass,e.type);let n=this.host.floor?.openings.find(r=>r.id===e.id);return n?this.host.t(`preset_${Gn(n)}`):e.type}updated(e){(e.has("edge")||e.has("roomId"))&&(this._sel=null)}render(){let e=this.host.t,n=this.room,r=this.frame();if(!n||!r)return y;let o=n.points.length,i=f=>ge(this.host.hass,f),s=this.boxes().map(f=>this._drag?.id===f.id?{...f,...f.apex!=null?{apex:f.apex+this._drag.x0-f.x0}:{},x1:this._drag.x0+(f.x1-f.x0),y1:this._drag.y0+(f.y1-f.y0),x0:this._drag.x0,y0:this._drag.y0}:f),a=Math.max(r.heightLeft,r.heightRight,...s.map(f=>f.y1)),c=.35,l=`${-c} ${-(a+c)} ${r.length+2*c} ${a+2*c+.25}`,u=s.find(f=>f.id===this._sel)??null,d=f=>{let p=Math.min(.14,Math.max(.07,(f.x1-f.x0)/7));return T`<text x=${(f.x0+f.x1)/2} y=${-(f.y0+f.y1)/2} font-size=${p} text-anchor="middle" dominant-baseline="middle">${this.nameOf(f)}</text>`},h=u?T`<g class="dim">
          <line x1="0" x2=${u.x0} y1=${-(u.y0+u.y1)/2} y2=${-(u.y0+u.y1)/2} />
          <text x=${u.x0/2} y=${-(u.y0+u.y1)/2-.06} text-anchor="middle" font-size="0.11">${i(u.x0)}</text>
          <line x1=${u.x1} x2=${r.length} y1=${-(u.y0+u.y1)/2} y2=${-(u.y0+u.y1)/2} />
          <text x=${(u.x1+r.length)/2} y=${-(u.y0+u.y1)/2-.06} text-anchor="middle" font-size="0.11">${i(r.length-u.x1)}</text>
          ${u.y0>.005?T`<line x1=${(u.x0+u.x1)/2} x2=${(u.x0+u.x1)/2} y1="0" y2=${-u.y0} /><text x=${(u.x0+u.x1)/2+.05} y=${-u.y0/2} font-size="0.11">${i(u.y0)}</text>`:y}
        </g>`:y;return g`<div class="backdrop" @click=${f=>f.target===f.currentTarget&&this.close()}>
      <div class="sheet" role="dialog" aria-label=${e("wall_view")}>
        <header>
          <b>${e("wall_view")} · ${n.name||e("room")} · ${e("wall_n",{a:this.edge+1,b:(this.edge+1)%o+1})}</b>
          <span class="muted">${i(r.length)}</span>
          <span class="grow"></span>
          <button aria-label=${e("wall_view_prev")} title=${e("wall_view_prev")} @click=${()=>this.edge=(this.edge-1+o)%o}>‹</button>
          <button aria-label=${e("wall_view_next")} title=${e("wall_view_next")} @click=${()=>this.edge=(this.edge+1)%o}>›</button>
          <button aria-label=${e("close")} @click=${()=>this.close()}>✕</button>
        </header>
        <svg viewBox=${l} preserveAspectRatio="xMidYMid meet" @pointerdown=${f=>f.target===f.currentTarget&&(this._sel=null)}>
          <polygon class="wall" points=${`0,0 ${r.length},0 ${r.length},${-r.heightRight} 0,${-r.heightLeft}`} />
          <line class="floor" x1=${-c} x2=${r.length+c} y1="0" y2="0" />
          ${s.map(f=>T`<g class="box ${f.kind} ${f.type} ${f.id===this._sel?"sel":""} ${this.host.admin?"movable":""}"
              @pointerdown=${p=>this.down(p,f)}
              @pointermove=${p=>this.move(p,f)}
              @pointerup=${()=>this.up(f)}
              @pointercancel=${()=>this._drag=null}>
              ${f.apex!=null?T`<polygon points=${`${f.x0},${-f.y0} ${f.x1},${-f.y0} ${f.apex},${-f.y1}`} />`:T`<rect x=${f.x0} y=${-f.y1} width=${Math.max(.01,f.x1-f.x0)} height=${Math.max(.01,f.y1-f.y0)} rx="0.02" />`}
              ${d(f)}
            </g>`)}
          ${h}
        </svg>
        <footer>
          ${u?g`<b>${this.nameOf(u)}</b>
                <label
                  >${e("wall_view_left")}
                  <input type="number" step="0.01" min="0" .value=${u.x0.toFixed(2)} ?disabled=${!this.host.admin} @change=${f=>this.place(u,Number(f.target.value),u.y0)}
                /></label>
                ${u.lifts?g`<label
                      >${e(u.kind==="opening"?"sill":"wall_view_height")}
                      <input type="number" step="0.01" min="0" .value=${u.y0.toFixed(2)} ?disabled=${!this.host.admin} @change=${f=>this.place(u,u.x0,Number(f.target.value))}
                    /></label>`:y}`:g`<span class="muted">${e("wall_view_hint")}</span>`}
        </footer>
      </div>
    </div>`}close(){this.dispatchEvent(new CustomEvent("close"))}static styles=ce`
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 30;
      display: grid;
      place-items: center;
      background: rgba(0, 0, 0, 0.45);
    }
    .sheet {
      width: min(1100px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      max-height: calc(100dvh - 32px);
      display: flex;
      flex-direction: column;
      border-radius: 20px;
      background: var(--nf-bg2, #1b2030);
      color: var(--nf-text, #e8eeff);
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      flex-wrap: wrap;
    }
    header button {
      min-width: 36px;
      height: 36px;
      border: 0;
      border-radius: 50%;
      background: rgba(127, 127, 127, 0.16);
      color: inherit;
      font: inherit;
      font-size: 18px;
      cursor: pointer;
    }
    .grow {
      flex: 1;
    }
    .muted {
      color: var(--nf-muted, #9aa5bd);
      font-size: 13px;
    }
    svg {
      width: 100%;
      height: min(60vh, 560px);
      touch-action: none;
      user-select: none;
    }
    .wall {
      fill: rgba(127, 140, 170, 0.12);
      stroke: var(--nf-accent, #37e0ff);
      stroke-width: 0.015;
    }
    .floor {
      stroke: var(--nf-muted, #9aa5bd);
      stroke-width: 0.02;
    }
    .box rect,
    .box polygon {
      fill: rgba(91, 124, 255, 0.28);
      stroke: #8aa2ff;
      stroke-width: 0.012;
    }
    .box.opening rect,
    .box.opening polygon {
      fill: rgba(10, 14, 24, 0.85);
      stroke: var(--nf-muted, #9aa5bd);
    }
    .box.window rect,
    .box.window polygon {
      fill: rgba(55, 224, 255, 0.16);
    }
    .box.sel rect,
    .box.sel polygon {
      stroke: var(--nf-accent, #37e0ff);
      stroke-width: 0.025;
    }
    .box.movable {
      cursor: grab;
    }
    .box text {
      fill: var(--nf-text, #e8eeff);
      pointer-events: none;
    }
    .dim line {
      stroke: var(--nf-accent, #37e0ff);
      stroke-width: 0.01;
      stroke-dasharray: 0.04 0.03;
    }
    .dim text {
      fill: var(--nf-accent, #37e0ff);
    }
    footer label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--nf-muted, #9aa5bd);
    }
    footer input {
      width: 80px;
      padding: 6px 8px;
      border-radius: 10px;
      border: 1px solid rgba(127, 127, 127, 0.35);
      background: rgba(0, 0, 0, 0.2);
      color: inherit;
      font: inherit;
    }
  `};customElements.get("nf-wall-view")||customElements.define("nf-wall-view",fc);function Ck(t,e){let n=new Set([...Object.keys(t),...Object.keys(e)]);if(n.size===0)return 1/0;let r=0;for(let o of n)r+=Math.min(Math.abs((t[o]??-100)-(e[o]??-100)),40)**2;return Math.sqrt(r/n.size)}function ng(t,e){if(Object.keys(e).length===0)return{room:null,distance:1/0,margin:0};let n=new Map;for(let s of t){let a=Ck(s.rssi,e);a<(n.get(s.room)??1/0)&&n.set(s.room,a)}let r=[...n].sort((s,a)=>s[1]-a[1]);if(r.length===0)return{room:null,distance:1/0,margin:0};let[o,i]=r[0];return i>18?{room:null,distance:i,margin:0}:{room:o,distance:i,margin:r.length>1?r[1][1]-i:18}}var Wk=t=>{let e=[...t].sort((r,o)=>r-o),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2};function Vk(t){let e={},n=new Set(t.flatMap(r=>Object.keys(r)));for(let r of n){let o=t.filter(i=>r in i).map(i=>i[r]);o.length*2>t.length&&(e[r]=Math.round(Wk(o)*10)/10)}return e}function rg(t,e,n=3){let r=e.filter(s=>Object.keys(s).length>0);if(r.length===0)return[];let o=Math.max(1,Math.min(n,Math.floor(r.length/3))),i=[];for(let s=0;s<o;s++){let a=r.slice(Math.floor(s*r.length/o),Math.floor((s+1)*r.length/o)),c=Vk(a);Object.keys(c).length>0&&i.push({room:t,rssi:c})}return i}var og=(t,e,n)=>[...t.filter(r=>r.room!==e),...n],ig=t=>Math.max(0,Math.min(1,(t+95)/50));var Nk=1500,mc=class extends oe{static properties={host:{attribute:!1},doc:{attribute:!1},_found:{state:!0},_pick:{state:!0},_name:{state:!0},_tag:{state:!0},_room:{state:!0},_scan:{state:!0},_samples:{state:!0},_error:{state:!0}};timer=0;recordStarted=0;constructor(){super(),this._found=null,this._pick="",this._name="",this._tag=null,this._room="",this._scan=null,this._samples=null,this._error=""}createRenderRoot(){return this}get tags(){return this.host.doc.settings.ble?.tags??[]}get rooms(){let e=this.host.doc.floors;return e.flatMap(n=>n.rooms.map(r=>({id:r.id,label:e.length>1?`${n.name} \xB7 ${r.name}`:r.name})))}connectedCallback(){super.connectedCallback(),this.loadDevices(),this._tag&&this.restartPolling()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.timer)}updated(e){e.has("_tag")&&this.restartPolling()}async loadDevices(){try{this._found=await this.host.hass.callWS({type:"nextfloor/ble/devices"})}catch(e){this._error=String(e?.message??e)}}restartPolling(){if(window.clearInterval(this.timer),this._scan=null,this._samples=null,!this._tag)return;let e=()=>{this.pollOnce()};e(),this.timer=window.setInterval(e,Nk)}async pollOnce(){let e=this.tags.find(n=>n.id===this._tag);if(!(!e||!this.host.hass))try{let n=await this.host.hass.callWS({type:"nextfloor/ble/scan",...e.entity?{entity:e.entity}:{address:e.address}});if(this._tag!==e.id)return;this._scan=n,this._error="",this._samples&&(this._samples=[...this._samples,Object.fromEntries(Object.entries(n.readings).map(([r,o])=>[r,o.rssi]))],Date.now()-this.recordStarted>=30*1e3&&this.finishRecording(e,n))}catch(n){this._error=String(n?.message??n)}}reading(){return Object.fromEntries(Object.entries(this._scan?.readings??{}).map(([e,n])=>[e,n.rssi]))}startRecording(){this._room&&(this.recordStarted=Date.now(),this._samples=[])}finishRecording(e,n){let r=this._samples??[];this._samples=null;let o=rg(this._room,r);if(o.length===0)return;let i=Object.fromEntries(Object.entries(n.readings).map(([s,a])=>[s,a.name]));this.update2(e.id,s=>{s.prints=og(s.prints,this._room,o),s.scanners={...s.scanners??{},...i}})}update2(e,n){this.host.change(r=>{let o=r.settings.ble?.tags.find(i=>i.id===e);o&&n(o)})}addTag(){let e=this._pick;if(!e)return;let n=e.startsWith("device_tracker."),r=this._found?.devices.find(s=>s.address===e),o=this._name.trim()||r?.name||this.host.hass?.states[e]?.attributes.friendly_name||e,i={id:C("ble"),name:String(o).slice(0,60),prints:[],...n?{entity:e}:{address:e}};this.host.change(s=>{s.settings.ble={tags:[...s.settings.ble?.tags??[],i]}}),this._tag=i.id,this._pick="",this._name=""}removeTag(e){this.host.change(n=>{let r=(n.settings.ble?.tags??[]).filter(o=>o.id!==e);n.settings.ble=r.length?{tags:r}:null}),this._tag===e&&(this._tag=null)}bars(e){let n=this.host.t,r=this._scan,o=Object.entries(r?.readings??{}).sort((i,s)=>s[1].rssi-i[1].rssi);return g`<div class="nf-ble-bars">
      ${o.length===0?g`<p class="nf-sub">${r&&!r.available?n("ble_unavailable"):r?.address===null&&e.entity?n("ble_no_address"):n("ble_none_heard")}</p>`:o.map(([i,s])=>g`<div class="nf-ble-row" title=${i}>
            <span class="nf-ble-name">${s.name}</span>
            <span class="nf-ble-track"><span class="nf-ble-fill" style="width:${Math.round(ig(s.rssi)*100)}%"></span></span>
            <span class="nf-ble-db">${Math.round(s.rssi)}</span>
          </div>`)}
      ${o.length===1?g`<p class="nf-sub">${n("ble_one_scanner")}</p>`:y}
    </div>`}learn(e){let n=this.host.t,r=this.rooms,o=ng(e.prints,this.reading()),i=l=>r.find(u=>u.id===l)?.label??null,s=l=>e.prints.filter(u=>u.room===l).length,a=this._samples!==null,c=a?Math.max(0,30-Math.round((Date.now()-this.recordStarted)/1e3)):0;return g`${this.bars(e)}
      <p class="nf-ble-now"><b>${n("ble_now")}:</b> ${o.room?i(o.room):n("ble_unknown")}</p>
      <div class="nf-form">
        <label class="nf-field nf-wide">${n("ble_learn_room")}
          <select ?disabled=${a} .value=${this._room} @change=${l=>this._room=l.target.value}>
            <option value="">–</option>
            ${r.map(l=>g`<option value=${l.id} ?selected=${this._room===l.id}>${l.label}${s(l.id)?` \u2713 ${s(l.id)}`:""}</option>`)}
          </select>
        </label>
      </div>
      <div class="nf-actions">
        <button class="nf-btn nf-primary" ?disabled=${!this._room||a||Object.keys(this._scan?.readings??{}).length===0} @click=${()=>this.startRecording()}>
          ${a?n("ble_recording",{s:c}):n("ble_record",{s:30})}
        </button>
        ${this._room&&s(this._room)?g`<button class="nf-btn" ?disabled=${a} @click=${()=>this.update2(e.id,l=>l.prints=l.prints.filter(u=>u.room!==this._room))}>${n("ble_forget_room")}</button>`:y}
      </div>
      <p class="nf-sub">${n("ble_learn_hint")}</p>`}render(){let e=this.host.t,n=this.tags,r=new Set(n.flatMap(c=>[c.address??"",c.entity??""])),o=Object.entries(this.host.hass?.states??{}).filter(([c,l])=>c.startsWith("device_tracker.")&&typeof l.attributes.current_address=="string"&&!r.has(c)).map(([c,l])=>[c,String(l.attributes.friendly_name??c)]),i=(this._found?.devices??[]).filter(c=>!r.has(c.address)),s=this._found?.scanners.length??0,a=n.find(c=>c.id===this._tag)??null;return g`
      ${this._found&&!this._found.available?g`<p class="nf-sub">${e("ble_unavailable")}</p>`:g`<p class="nf-sub">${e("ble_scanners",{n:s})}</p>`}
      ${this._error?g`<p class="nf-sub">${this._error}</p>`:y}
      ${n.map(c=>g`<div class="nf-row nf-dev-row">
          <span class="nf-dev-name"><span>${c.name}</span><small>${c.entity??c.address} · ${e("ble_spots",{n:c.prints.length})}</small></span>
          <button class="nf-btn" @click=${()=>this._tag=this._tag===c.id?null:c.id}>${this._tag===c.id?e("ble_close"):e("ble_learn")}</button>
          <button class="nf-btn" title=${e("delete")} @click=${()=>this.removeTag(c.id)}>✕</button>
        </div>`)}
      ${a?g`<div class="nf-ble-learn">${this.learn(a)}<p class="nf-sub">${e("ble_sensor_hint",{name:a.name})}</p></div>`:y}
      <div class="nf-form">
        <label class="nf-field nf-wide">${e("ble_add")}
          <select .value=${this._pick} @change=${c=>this._pick=c.target.value}>
            <option value="">–</option>
            ${o.length?g`<optgroup label=${e("ble_trackers")}>${o.map(([c,l])=>g`<option value=${c}>${l}</option>`)}</optgroup>`:y}
            <optgroup label=${e("ble_devices")}>${i.map(c=>g`<option value=${c.address}>${c.named?c.name:c.address} · ${c.address} · ${c.rssi} dBm</option>`)}</optgroup>
          </select>
        </label>
        <label class="nf-field nf-wide">${e("ble_name")}
          <input type="text" maxlength="60" .value=${this._name} @input=${c=>this._name=c.target.value} />
        </label>
      </div>
      <div class="nf-actions">
        <button class="nf-btn" @click=${()=>{this.loadDevices()}}>${e("ble_refresh")}</button>
        <button class="nf-btn nf-primary" ?disabled=${!this._pick||n.length>=10} @click=${()=>this.addTag()}>${e("ble_add_button")}</button>
      </div>`}};customElements.get("nf-ble-locate")||customElements.define("nf-ble-locate",mc);var Bk=new URL(import.meta.url),Kk=new URL("./nextfloor-3d.js?v=7e6cd18b4875",Bk).href,sg;function Rt(){return sg??=import(Kk),sg}var ag=["lights","seating","tables","storage","beds","kitchen","appliances","bath","media","office","tech","climate","energy","garden","plants","kids","fitness","pets","workshop","music","season","pictures","vehicles","building","decor"],Gk={sofa:"seating",armchair:"seating",stool:"seating",chair:"seating",bench:"seating",corner_bench:"seating",bar_stool:"seating",office_chair:"office",coffee_table:"tables",table:"tables",table_round:"tables",desk:"office",worktop:"kitchen",tv_board:"media",tv_wall:"media",sideboard:"storage",shelf:"storage",tall_cabinet:"storage",wardrobe:"storage",dresser:"storage",nightstand:"beds",coat_rack:"storage",plant:"plants",rug:"decor",own_model:"decor",kitchen:"kitchen",kitchen_wall:"kitchen",kitchen_tall:"kitchen",island:"kitchen",sink:"kitchen",stove:"kitchen",dishwasher:"appliances",fridge:"appliances",washer:"appliances",dryer:"appliances",robot_vacuum:"appliances",bed:"beds",bunk_bed:"beds",bathtub:"bath",shower:"bath",wc:"bath",washbasin:"bath",radiator:"climate",stairs:"building",parking:"vehicles",ceiling_fan:"lights"},jk=[[/xmas|advent|window_star|candle_arch|reindeer|pumpkin|easter|snowman|gift_pile|lights_outdoor/,"season"],[/^frame_|^canvas$|^poster$|picture_ledge/,"pictures"],[/piano|drum_kit|guitar|synth|mic_stand|vinyl|easel|studio_monitor|mixing_desk/,"music"],[/lamp|pendant|light_pillar|light_bars|mood_spot|ceiling_panel|garden_spots|wall_light|light_cove|niche_led|shelf_led|monitor_light|workshop_light|painting_light|cabinet_light|moon_light|torch|lantern|ceiling_fan_light/,"lights"],[/cat_|dog_|pet_|litter|scratch|hamster|rabbit|bird_cage|small_animal|aquarium|terrarium/,"pets"],[/stairs|steps|landing|rail_|column|pilaster|beam|chimney|glass_wall|sliding_wall|half_wall|platform|niche_shelf|window_seat|divider_slats|gallery/,"building"],[/tree|shrub|conifer|hedge|brush|monstera|plant|herb_garden|herb_planter|flower|raised_bed|greenhouse|ficus|cactus|bonsai|living_wall|vertical_garden/,"plants"],[/kids|toy|teepee|(^|_)play_|rocking_horse|ball_pit|house_bed|cot\b|^cot|crib|changing_table|baby|loft_bed|star_projector|moon_light/,"kids"],[/treadmill|fitness|power_rack|rowing|rower|spin_bike|dumbbell|punching|yoga|elliptical|gym|exercise|wall_bars|bike_trainer|kettlebell|weight_bench|massage_chair/,"fitness"],[/heat_pump|boiler|buffer_tank|manifold|ventilation|radiator|towel_heater|thermostat|air_purifier|humidifier|dehumidifier|tower_fan|ceiling_fan|hot_water|water_softener|water_pump|fireplace|wood_stove|patio_heater|sauna|oil_|expansion_vessel|water_tank|infrared|cold_bath/,"climate"],[/wallbox|inverter|battery|solar|meter|fuse_box|grid/,"energy"],[/workbench|tool_|compressor|drill|tyre|paint_cabinet|heavy_shelf|shelf_rack|garage_opener|workshop|bike_stand|bike_holder|bike_rack|lawn_mower|mower|welder|ev_bike_charger|tool_chest|parts_cabinet/,"workshop"],[/speaker|subwoofer|soundbar|receiver|turntable|record|game_console|multiroom|hifi|cinema|acoustic|bass_trap|popcorn|projector|projection|screen|display_|smart_display|media|tv|arcade|star_ceiling|av_/,"media"],[/desk|office|filing|whiteboard|monitor|bookcase|phone_booth|sim_cockpit|chair_gaming|gaming/,"office"],[/server|nas|router|wifi|access_point|network|printer|filament|tower_pc|smoke_detector|siren|baby_monitor|sunrise_clock|light_switch|socket|co_detector|presence_|water_leak|air_quality|doorbell/,"tech"],[/grill|lounge|lounger|parasol|pergola|hot_tub|fire_bowl|torch|lantern|play_tower|garden|trampoline|sprinkler|valve|rain_barrel|outdoor|hammock|(^|_)pool|swing|bin_box|^bin_|mailbox|rotary_line|kamado|pizza_oven|fire_pit|sandbox|wood_pile|bird_house|cistern|pond|water_feature|beach_chair/,"garden"],[/vanity_\d|vanity_double|double_vanity|basin|bath|shower|toilet|bidet|towel|mirror_cabinet|mirror_round|mirror_80|mirror_led|whirlpool|washer_under|laundry|urinal|wt_\d|handtuch|seife|wc/,"bath"],[/fridge|freezer|dishwasher|washer|dryer|microwave|coffee_machine|kettle|toaster|mixer|oven|steam|vacuum|ironing|drying_rack|trash|water_cooler|drip_tray|espresso|air_fryer|water_bar|thermo_cooker/,"appliances"],[/base_|drawer_|sink|hob|cooker|hood|pantry|kitchen|island|breakfast_bar|wall_\d|wall_glass|wall_corner|row_|spice|cabinet_light|trolley|bar_cart|utility_sink/,"kitchen"],[/bed|boxspring|futon|nightstand|canopy|mattress/,"beds"],[/sofa|chair|armchair|stool|bench|pouf|bean_bag|recliner|wingback|chaise|seat|ektorp|poang|cosy_corner|swing_bench|hanging_chair|nook|floor_cushion|tatami/,"seating"],[/table|dining|coffee_|side_round|lack_|^console$|bekant|alex/,"tables"],[/wardrobe|closet|clothes_rail|chest|dresser|shelf|cabinet|sideboard|lowboard|highboard|kallax|billy|ivar|pax|besta|cube_|coat_stand|shoe_bench|divider|display_cabinet|wall_unit|malm_chest|locker/,"storage"]];function Uk(t){if(t.vehicle)return"vehicles";if(t.climate)return"climate";if(!t.type.startsWith("pack:"))return t.lamp?"lights":Gk[t.type]??"decor";let e=jk.find(([n])=>n.test(t.id));return e?e[1]:t.lamp?"lights":"decor"}var lg=[[/k(u|ü)che|kitchen|kochen/,["kitchen","appliances","tables","seating","storage","plants","decor"]],[/wohn|living|lounge|salon/,["seating","tables","storage","media","plants","decor","climate","tech"]],[/\bess|dining/,["tables","seating","storage","plants","decor","media"]],[/schlaf|bed|gast|guest/,["beds","storage","seating","tables","decor","plants","climate","media"]],[/kind|kids|child|baby|spiel|play|nursery/,["kids","beds","storage","seating","tables","decor"]],[/bad|bath|wc|toilet|dusch|shower|sauna/,["bath","appliances","storage","climate","plants"]],[/b(u|ü)ro|office|arbeit|study|work/,["office","tech","storage","seating","tables","plants"]],[/kino|cinema|media|game|gaming|hifi/,["media","seating","tables","storage","office"]],[/fitness|gym|sport|training/,["fitness","media","storage","climate"]],[/garage|carport|stellplatz|parking/,["vehicles","workshop","energy","storage","garden"]],[/werkstatt|workshop|hobby|keller|cellar|basement|lager|storage/,["workshop","storage","appliances","energy","climate","fitness","tech"]],[/hauswirtschaft|hwr|utility|laundry|wasch|technik|heiz|boiler/,["appliances","climate","energy","storage","tech","bath"]],[/flur|diele|hall|entr|eingang|corridor|treppe|stair/,["storage","seating","decor","plants","building"]],[/garten|garden|terrass|terrace|balkon|balcony|patio|hof|yard|pool/,["garden","plants","seating","tables","pets","kids"]]];function gc(t){let e=(t??"").toLowerCase(),n=lg.find(([r])=>r.test(e));return n?new Set(["lights",...n[1]]):null}function _c(t){let e=(t??"").toLowerCase();return lg.find(([n])=>n.test(e))?.[1][0]??null}var cg=t=>t==="garden"||t==="plants"||t==="vehicles",ug=/_(\d+(?:x\d+)?)$/;function dg(t){let e=new Map;for(let n of t){let r=Uk(n),o=n.type.startsWith("pack:")&&!n.vehicle?n.id.replace(ug,""):n.id,i=`${n.source}:${o}`,s=e.get(i);s&&s.category===r?s.entries.push(n):e.set(s?`${i}:${n.id}`:i,{key:s?`${i}:${n.id}`:i,category:r,entries:[n]})}for(let n of e.values())n.entries.sort((r,o)=>r.size[0]-o.size[0]||r.size[1]-o.size[1]);return[...e.values()]}function hg(t,e){let n=o=>Math.round(o*100);return e.some(o=>o!==t&&n(o.size[0])===n(t.size[0]))?ug.exec(t.id)?.[1]??`${n(t.size[0])}\xD7${n(t.size[2])}`:`${n(t.size[0])}`}function fg(t,e,n=12){return[e,...t.filter(r=>r!==e)].slice(0,n)}var pg=t=>t.toLowerCase().normalize("NFD").replace(new RegExp("\\p{M}","gu"),""),mg=t=>pg(t).split(/\s+/).filter(Boolean),gg=(t,e)=>{let n=pg(e);return t.every(r=>n.includes(r))};function _g(){let e=navigator.deviceMemory??8,n=navigator.hardwareConcurrency||8;return e<=3||n<=4||/Silk|KF[A-Z]{2,4}\b/.test(navigator.userAgent)}var bg=112,qk="nextfloor-thumbs";function Zk(t){let e=2166136261;for(let n=0;n<t.length;n++)e=Math.imul(e^t.charCodeAt(n),16777619);return(e>>>0).toString(36)}function bc(t){let e=q(t);return`${t}|${e?Zk(JSON.stringify(e)):"b"}|${bg}`}function Yk(){return new Promise(t=>{try{let e=indexedDB.open(qk,1);e.onupgradeneeded=()=>e.result.createObjectStore("thumbs"),e.onsuccess=()=>t(e.result),e.onerror=()=>t(null)}catch{t(null)}})}var yc=class{enabled=!_g();memory=new Map;waiting=new Map;queue=[];db=null;running=!1;packs=[];cached(e){return this.memory.get(bc(e))}get(e){let n=bc(e),r=this.memory.get(n);return r?Promise.resolve(r):new Promise(o=>{let i=this.waiting.get(n);if(i)return void i.push(o);this.waiting.set(n,[o]),this.lookUp(e,n)})}settle(e,n){n&&this.memory.set(e,n);for(let r of this.waiting.get(e)??[])r(n);this.waiting.delete(e)}async lookUp(e,n){this.db??=Yk();let r=await this.db,o=r?await new Promise(i=>{try{let s=r.transaction("thumbs").objectStore("thumbs").get(n);s.onsuccess=()=>i(typeof s.result=="string"?s.result:null),s.onerror=()=>i(null)}catch{i(null)}}):null;if(o)return this.settle(n,o);this.queue.push(e),this.pump()}pump(){if(this.running)return;let e=this.queue.shift();if(!e)return;this.running=!0;let n=window.requestIdleCallback;(o=>n?n(o,{timeout:300}):setTimeout(o,16))(async()=>{let o=bc(e),i=null;try{let[s,a,c]=kt(e);i=(await Rt()).furniturePreview({type:e,w:s,d:a,h:c,variant:null,lamp:$i[e]??null},bg,[...this.packs]),this.keep(o,i)}catch{i=null}this.settle(o,i),this.running=!1,this.pump()})}async keep(e,n){let r=await this.db;try{r?.transaction("thumbs","readwrite").objectStore("thumbs").put(n,e)}catch{}}},ln=new yc,Ho=null,Xk=t=>{for(let e of t)e.isIntersecting&&e.target.visible()},wc=class extends oe{static properties={type:{},_url:{state:!0}};static styles=ce`
    :host {
      display: block;
      aspect-ratio: 4 / 3;
      border-radius: 10px;
      background: rgba(127, 127, 127, 0.08);
      overflow: hidden;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `;constructor(){super(),this.type="",this._url=null}connectedCallback(){super.connectedCallback(),ln.enabled&&(this._url=ln.cached(this.type)??null,!this._url&&(Ho??=new IntersectionObserver(Xk,{rootMargin:"120px"}),Ho.observe(this)))}disconnectedCallback(){super.disconnectedCallback(),Ho?.unobserve(this)}updated(e){e.has("type")&&e.get("type")!==void 0&&(this._url=ln.cached(this.type)??null,!this._url&&ln.enabled&&Ho?.observe(this))}visible(){Ho?.unobserve(this);let e=this.type;ln.get(e).then(n=>{this.type===e&&(this._url=n)})}render(){return this._url?g`<img src=${this._url} alt="" />`:y}};customElements.get("nf-thumb")||customElements.define("nf-thumb",wc);var yg="nextfloor.library2",Jk={language:"en"},Ps=class{onChange;text="";saved;shown=null;picked=new Map;constructor(e){this.onChange=e,this.saved={folded:{},favourites:[],recent:[],flags:["room"]};try{let n=localStorage.getItem(yg);n&&(this.saved={...this.saved,...JSON.parse(n)})}catch{}}store(e){this.saved={...this.saved,...e},this.onChange();try{localStorage.setItem(yg,JSON.stringify(this.saved))}catch{}}get query(){return this.text}set query(e){this.text=e,this.onChange()}isOpen(e,n){return this.saved.folded[e]??n}toggle(e,n){this.store({folded:{...this.saved.folded,[e]:!this.isOpen(e,n)}})}has(e){return this.saved.flags.includes(e)}flip(e){this.store({flags:this.has(e)?this.saved.flags.filter(n=>n!==e):[...this.saved.flags,e]})}get favourites(){return this.saved.favourites}isFavourite(e){return this.saved.favourites.includes(e)}toggleFavourite(e){this.store({favourites:this.isFavourite(e)?this.saved.favourites.filter(n=>n!==e):[e,...this.saved.favourites]})}get recent(){return this.saved.recent}used(e){this.store({recent:fg(this.saved.recent,e)})}pickedOf(e){let n=this.picked.get(e.key);return e.entries.find(r=>r.type===n)??e.entries[0]}pick(e,n){this.picked.set(e.key,n),this.onChange()}get preview(){return this.shown}hidePreview(){this.shown=null,this.onChange()}async showPreview(e,n,r){let o=n.getBoundingClientRect(),i={left:Math.max(8,o.left-196),top:Math.max(8,Math.min(window.innerHeight-200,o.top+o.height/2-95))};this.shown={type:e,url:null,...i},this.onChange();try{let[s,a,c]=kt(e),l=(await Rt()).furniturePreview({type:e,w:s,d:a,h:c,variant:null,lamp:$i[e]??null},180,[...r]);this.shown?.type===e&&(this.shown={type:e,url:l,...i})}catch{this.shown=null}this.onChange()}};function Qk(t,e){let n=t.hass?.language??"en",o=[...[...new Set(Object.values(Vd).flat())].map(a=>({type:a,source:"builtin",id:a,size:ft[a],lamp:ue(a),electric:Zt(a)})),...e.flatMap(a=>a.items.map(c=>({type:we(a.id,c.id),source:a.id,id:c.id,size:c.size,lamp:!!c.light,electric:!!c.electric,vehicle:!!c.vehicle,climate:!!c.climate})))],i=new Map(e.map(a=>[a.id,Ue(a,n)])),s=new Map(e.flatMap(a=>a.items.map(c=>[we(a.id,c.id),c])));return dg(o).map(a=>{let c=a.entries[0],l=s.get(c.type),u=l?at(l,c.type,n):t.t(`furn_${c.type}`),d=a.entries.length>1&&u.replace(/\s*\(?\d+([.,]\d+)?\s*(cm|x\s*\d+|×\s*\d+)?\)?\s*$/i,"").trim()||u,h=a.entries.map(f=>{let p=s.get(f.type);return p?[...Object.values(p.name),at(p,f.type,n)].join(" "):Se(Jk,`furn_${f.type}`)}).join(" ");return{card:a,label:d,search:`${h} ${t.t(`lib_cat_${a.category}`)}`,from:i.get(c.source)??"NextFloor"}})}var ex=(t,e)=>gg(e,`${t.label} ${t.search} ${t.from} ${t.card.entries.map(n=>n.id.replace(/_/g," ")).join(" ")}`),tx=t=>t.lamp?"light":t.electric?"switch":null;function nx(t,e,n,r){let o=t.t,i=e.pickedOf(n.card),[s,a]=i.size,c=tx(i),l=h=>{e.showPreview(i.type,h.currentTarget,r.packs)},u=()=>{e.used(i.type),r.add(i.type)},d=e.isFavourite(i.type);return g`<div class="nf-card">
    <button
      class="nf-card-main"
      title=${c?o(c==="light"?"lib_badge_light":"lib_badge_electric"):n.label}
      @click=${u}
      @mouseenter=${l}
      @focus=${l}
      @mouseleave=${()=>e.hidePreview()}
      @blur=${()=>e.hidePreview()}
    >
      ${ln.enabled?g`<nf-thumb .type=${i.type}></nf-thumb>`:y}
      <span class="nf-card-name"
        >${n.label}${c?g`<svg class="nf-lib-badge" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${an(c)} /></svg>`:y}</span
      >
      <span class="nf-card-meta">${Math.round(s*100)} × ${Math.round(a*100)} cm · ${n.from}</span>
    </button>
    <button class="nf-card-star" aria-pressed=${d} title=${o(d?"lib_fav_remove":"lib_fav_add")} @click=${()=>e.toggleFavourite(i.type)}>${d?"\u2605":"\u2606"}</button>
    ${n.card.entries.length>1?g`<div class="nf-card-sizes" role="group" aria-label=${o("lib_sizes")}>
          ${n.card.entries.map(h=>g`<button class="nf-size" aria-pressed=${h===i} @click=${()=>e.pick(n.card,h.type)}>${hg(h,n.card.entries)}</button>`)}
        </div>`:y}
  </div>`}function vg(t,e,n,r){return g`<div class="nf-cards">${n.map(o=>nx(t,e,o,r))}</div>`}function vc(t,e,n,r,o,i,s){if(o.length===0)return y;let a=e.isOpen(n,s);return g`<button class="nf-lib-head nf-lib-toggle" aria-expanded=${a} @click=${()=>e.toggle(n,s)}>
      <span class="nf-lib-caret">${a?"\u25BE":"\u25B8"}</span>${r} <span class="nf-lib-count">${o.length}</span>
    </button>
    ${a?vg(t,e,o,i):y}`}function wg(t,e){return t.flatMap(n=>{let r=e.find(o=>o.card.entries.some(i=>i.type===n));return r?[{...r,card:{...r.card,key:`one:${n}`,entries:r.card.entries.filter(o=>o.type===n)}}]:[]})}function rx(t){let e=_c(t),n=gc(t),r=o=>o===e?0:n?.has(o)?1:2;return[...ag].sort((o,i)=>r(o)-r(i))}function kg(t,e,n,r){let o=t.t;ln.packs=r.packs;let i=Qk(t,r.packs),s=mg(e.query),a=gc(n),c=!!a&&e.has("room")&&s.length===0,l=i.filter(h=>{let f=h.card.entries[0];return c&&!a.has(h.card.category)||e.has("linkable")&&!f.lamp&&!f.electric||e.has("lit")&&!f.lamp||e.has("outdoor")&&!cg(h.card.category)?!1:s.length===0||ex(h,s)}),u=(h,f)=>g`<button class="nf-chip nf-lib-chip" aria-pressed=${e.has(h)} @click=${()=>e.flip(h)}>${f}</button>`,d=s.length>0;return g`<section>
      <h3>${o("furniture_add")}</h3>
      <p class="nf-sub">${n?o("furniture_into",{room:n}):o("furniture_pick_room")}</p>
      <button class="nf-btn nf-lib-studio" title=${o("studio_hint")} @click=${()=>r.studio()}>🛠️ ${o("studio_new")}</button>
      <input
        class="nf-search"
        type="search"
        placeholder=${o("furniture_search")}
        .value=${e.query}
        @input=${h=>e.query=h.target.value}
        @keydown=${h=>h.key==="Escape"&&(e.query="")}
      />
      <div class="nf-lib-chips">
        ${a?u("room",o("lib_for_room",{room:n??""})):y} ${u("linkable",`\u26A1 ${o("lib_linkable")}`)} ${u("lit",`\u{1F4A1} ${o("lib_lit")}`)}
        ${u("outdoor",`\u{1F333} ${o("lib_outdoor")}`)}
      </div>
      ${d&&l.length===0?g`<p class="nf-sub">${o("furniture_search_none")}</p>`:y}
      ${d?vg(t,e,l,r):g`${vc(t,e,"favourites",`\u2605 ${o("lib_favourites")}`,wg(e.favourites,i),r,!0)}
          ${vc(t,e,"recent",`\u{1F558} ${o("lib_recent")}`,wg(e.recent.slice(0,6),i),r,!1)}
          ${rx(n).map(h=>vc(t,e,h,o(`lib_cat_${h}`),l.filter(f=>f.card.category===h),r,h===(_c(n)??"lights")))}
          ${c?g`<button class="nf-btn nf-lib-all" @click=${()=>e.flip("room")}>${o("lib_all_rooms")}</button>`:y}`}
    </section>`}function xg(t,e){return e?g`<div class="nf-preview" style="left:${e.left}px;top:${e.top}px" aria-hidden="true">
    ${e.url?g`<img src=${e.url} alt="" />`:g`<span class="nf-preview-wait"></span>`}
    <b>${Le(t.hass,e.type)}</b>
  </div>`:y}function kc(t,e,n,r=24){let o=Math.hypot(e[0]-t[0],e[1]-t[1]);if(o<1e-6||Math.abs(n)<1e-4)return[];let i=Math.max(-o*2,Math.min(o*2,n)),s=[(e[0]-t[0])/o,(e[1]-t[1])/o],a=[s[1],-s[0]],c=o*o/4/(2*Math.abs(i))+Math.abs(i)/2,l=2*Math.atan(2*Math.abs(i)/o),u=Math.max(2,Math.min(r,Math.ceil(2*l/Math.PI*180/11.25))),d=[a[0]*Math.sign(i),a[1]*Math.sign(i)],h=[(t[0]+e[0])/2,(t[1]+e[1])/2],f=[h[0]-d[0]*(c-Math.abs(i)),h[1]-d[1]*(c-Math.abs(i))],p=[];for(let _=1;_<u;_++){let m=-l+2*l*_/u;p.push([f[0]+c*(d[0]*Math.cos(m)+s[0]*Math.sin(m)),f[1]+c*(d[1]*Math.cos(m)+s[1]*Math.sin(m))])}return p}var xc=t=>t.reduce((e,n,r)=>r?e+Math.hypot(n[0]-t[r-1][0],n[1]-t[r-1][1]):e,0);function $c(t,e){let n=Math.max(0,e);for(let r=0;r+1<t.length;r++){let o=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1]);if(n<=o||r+2===t.length)return{piece:r,offset:Math.min(n,o)};n-=o}return{piece:0,offset:0}}var Ne=t=>Math.round(t*1e3)/1e3,Sc=t=>t.map(([e,n])=>[Ne(e),Ne(n)]);function Is(t,e){return{id:C("room"),name:e,area_id:null,points:Sc(t),floor_material:"wood"}}function $g(t){return{...structuredClone(t),id:C("room"),points:Sc(t.points.map(([e,n])=>[e+.5,n+.5]))}}function Sg(t,e){let n=t.rooms.find(r=>r.id===e);t.rooms=t.rooms.filter(r=>r.id!==e),t.openings=t.openings.filter(r=>r.room_id!==e||r.wall),n&&(t.placements=t.placements.filter(r=>!W([r.x,r.z],n.points)))}function Mg(t,e,n){let r=t.rooms.find(s=>s.id===e);if(!r||r.points.length<=3)return!1;let o=(n-1+r.points.length)%r.points.length;r.points.splice(n,1),r.wall_heights?.splice(n,1),r.wall_slopes?.splice(n,1),r.wall_thickness?.splice(n,1);let i=s=>s.room_id===e&&!s.wall;return t.openings=t.openings.filter(s=>!(i(s)&&(s.edge===n||s.edge===o))).map(s=>i(s)&&s.edge>n?{...s,edge:s.edge-1}:s),!0}function Eg(t,e,n){if(!Number.isFinite(n))return null;let r=be(t.points),{x0:o,z0:i,x1:s,z1:a}=r;return e==="x"?[o,s]=[n,n+(s-o)]:e==="z"?[i,a]=[n,n+(a-i)]:n>.05&&(e==="w"?s=o+n:a=i+n),Sc([[o,i],[s,i],[s,a],[o,a]])}function Rg(t,e,n,r){return!Number.isFinite(r)||e<0||e>=t.points.length?null:t.points.map((o,i)=>i===e?n===0?[Ne(r),o[1]]:[o[0],Ne(r)]:[o[0],o[1]])}var ox=/^(Raum|Room) \d+$/;function Mc(t,e,n){let r=e?n[e]:void 0,o=!t.name||ox.test(t.name)||Object.values(n).some(i=>i.name===t.name);return{area_id:e||null,...r&&o?{name:r.name}:{}}}function Ag(t,e){let n=e.filter(c=>ee(c.entity_id)==="light"&&(c.mount??"ceiling")==="ceiling"&&W([c.x,c.z],t.points));if(n.length<2)return[];let r=be(t.points),[o,i]=[r.x1-r.x0,r.z1-r.z0],s=Math.max(1,Math.round(Math.sqrt(n.length*o/Math.max(.1,i)))),a=Math.ceil(n.length/s);return n.map((c,l)=>{let u=Math.floor(l/s),d=u===a-1?n.length-s*(a-1):s,h=l-u*s;return{entityId:c.entity_id,x:Ne(r.x0+o/d*(h+.5)),z:Ne(r.z0+i/a*(u+.5))}})}function Ec(t,e,n,r){let o=t.rooms.find(u=>u.id===e);if(!o)return;let i=o.points[n],s=o.points[(n+1)%o.points.length];o.points.splice(n+1,0,r);let[a,c]=[o.wall_heights?.[n],o.wall_slopes?.[n]];if(typeof a=="number"&&typeof c=="number"&&o.wall_slopes){let u=Math.hypot(s[0]-i[0],s[1]-i[1]),d=Ne(a+(c-a)*Math.min(1,Math.hypot(r[0]-i[0],r[1]-i[1])/(u||1)));o.wall_slopes.splice(n,1,d,c),o.wall_heights.splice(n+1,0,d)}else o.wall_heights?.splice(n+1,0,o.wall_heights[n]??null),o.wall_slopes?.splice(n+1,0,null);o.wall_thickness?.splice(n+1,0,o.wall_thickness[n]??null);let l=Math.hypot(r[0]-i[0],r[1]-i[1]);for(let u of t.openings)u.room_id!==e||u.wall||(u.edge>n?u.edge+=1:u.edge===n&&u.offset>l&&(u.edge=n+1,u.offset=Ne(u.offset-l)))}var ix=22.5;function Fg(t,e,n){let r=Math.min(Math.abs(e),t*2),o=t*(1+8/3*(r/Math.max(1e-6,t))**2),i=4*Math.atan(2*r/Math.max(1e-6,t))*180/Math.PI,s=Math.max(2,Math.ceil(i/ix));if(n<=0)return 24;let a=Math.floor(o/(n+.1));return a>=s?a:0}function sx(t,e,n,r){let o=xc(n);t.forEach((i,s)=>{let{piece:a,offset:c}=$c(n,e[s]*o),l=Math.hypot(n[a+1][0]-n[a][0],n[a+1][1]-n[a][1]);i.edge=r+a,i.offset=Ne(l>i.width?Math.min(l-i.width/2,Math.max(i.width/2,c)):l/2)})}function zg(t,e,n,r){let o=t.rooms.find(v=>v.id===e);if(!o||n<0||n>=o.points.length||Math.abs(r)<.01)return!1;let i=o.points[n],s=o.points[(n+1)%o.points.length],a=Math.hypot(s[0]-i[0],s[1]-i[1]);if(a<.2)return!1;let[c,l]=[(s[0]-i[0])/a,(s[1]-i[1])/a],u=[(i[0]+s[0])/2+l*.02,(i[1]+s[1])/2-c*.02],h=W(u,o.points)?-r:r,f=(v,w)=>t.openings.filter(k=>k.room_id===v.id&&!k.wall&&k.edge===w),p=t.rooms.flatMap(v=>v.points.map((w,k)=>{let x=v.points[(k+1)%v.points.length],S=($,E)=>Math.abs($[0]-E[0])<.001&&Math.abs($[1]-E[1])<.001;return S(w,i)&&S(x,s)?[v,k,!1]:S(w,s)&&S(x,i)?[v,k,!0]:null}).filter(w=>!!w)),_=Math.max(0,...p.flatMap(([v,w])=>f(v,w).map(k=>k.width))),m=Fg(a,r,_);if(!m)return!1;let b=kc(i,s,h,m).map(([v,w])=>[Ne(v),Ne(w)]);if(!b.length)return!1;for(let[v,w,k]of p){let x=k?[...b].reverse():b,S=f(v,w),$=v.points[w],E=S.map(z=>Math.min(1,Math.max(0,z.offset/a)));for(let z of S)z.edge=-1;x.forEach((z,A)=>Ec(t,v.id,w+A,z)),v.wall_splits?.splice(w+1,0,...x.map(()=>null)),v.wall_splits?.[w]&&(v.wall_splits[w]=null),sx(S,E,[$,...x,v.points[(w+x.length+1)%v.points.length]],w)}return!0}function Tg(t,e,n){let r=t.walls??[],o=r.findIndex(p=>p.id===e);if(o<0||Math.abs(n)<.01)return[];let i=r[o],s=Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1]),a=t.openings.filter(p=>p.wall===e),c=Math.max(0,...a.map(p=>p.width)),l=Fg(s,n,c);if(!l)return[];let u=kc(i.a,i.b,n,l).map(([p,_])=>[Ne(p),Ne(_)]);if(!u.length)return[];let d=[i.a,...u,i.b],h=d.slice(1).map((p,_)=>({...i,id:_===0?i.id:C("wall"),a:d[_],b:p}));r.splice(o,1,...h),t.walls=r;let f=xc(d);for(let p of a){let{piece:_,offset:m}=$c(d,p.offset/s*f),b=Math.hypot(d[_+1][0]-d[_][0],d[_+1][1]-d[_][1]);p.wall=h[_].id,p.offset=Ne(b>p.width?Math.min(b-p.width/2,Math.max(p.width/2,m)):b/2)}return h.map(p=>p.id)}var At=t=>Math.round(t*1e3)/1e3;function Fc(t,e=t){let n=(l,u)=>l[0]*u[1]-l[1]*u[0],r=(l,u,d)=>{let h=[d[0]-u[0],d[1]-u[1]],f=[l[0]-u[0],l[1]-u[1]];return Math.abs(n(h,f))<1e-7&&f[0]*(l[0]-d[0])+f[1]*(l[1]-d[1])<=1e-7},o=(l,u,d,h)=>{let f=[u[0]-l[0],u[1]-l[1]],p=[h[0]-d[0],h[1]-d[1]],_=[d[0]-l[0],d[1]-l[1]],m=n(f,p);if(Math.abs(m)<1e-9){if(Math.abs(n(_,f))>=1e-7)return[];let w=f[0]*f[0]+f[1]*f[1];return w<1e-12?[]:[0,1,((d[0]-l[0])*f[0]+(d[1]-l[1])*f[1])/w,((h[0]-l[0])*f[0]+(h[1]-l[1])*f[1])/w].filter(k=>k>=0&&k<=1)}let b=n(_,p)/m,v=n(_,f)/m;return b>=0&&b<=1&&v>=0&&v<=1?[b]:[]},i=[],s=new Set(t.map(l=>l.wallId)),a=e.map(l=>({...l,bounds:{x0:Math.min(...l.footprint.map(([u])=>u)),x1:Math.max(...l.footprint.map(([u])=>u)),z0:Math.min(...l.footprint.map(([,u])=>u)),z1:Math.max(...l.footprint.map(([,u])=>u))}})),c=(l,u)=>l.x0<=u.x1+1e-7&&l.x1+1e-7>=u.x0&&l.z0<=u.z1+1e-7&&l.z1+1e-7>=u.z0;for(let l of t)l.footprint.forEach((u,d)=>{let h=l.footprint[(d+1)%l.footprint.length],f={x0:Math.min(u[0],h[0]),x1:Math.max(u[0],h[0]),z0:Math.min(u[1],h[1]),z1:Math.max(u[1],h[1])},p=a.filter(b=>b.wallId!==l.wallId&&c(f,b.bounds)),_=[0,1];for(let b of p)b.footprint.forEach((v,w)=>_.push(...o(u,h,v,b.footprint[(w+1)%b.footprint.length])));_.sort((b,v)=>b-v);let m=_.filter((b,v)=>v===0||Math.abs(b-_[v-1])>1e-7);for(let b=0;b<m.length-1;b++){let[v,w]=[m[b],m[b+1]];if(w-v<1e-7)continue;let k=[u[0]+(v+w)/2*(h[0]-u[0]),u[1]+(v+w)/2*(h[1]-u[1])];p.some(S=>{let $=[h[0]-u[0],h[1]-u[1]],E=S.footprint.flatMap((z,A)=>{let P=S.footprint[(A+1)%S.footprint.length];return r(k,z,P)?[{c:z,d:P}]:[]});return E.length?E.some(({c:z,d:A})=>!($[0]*(A[0]-z[0])+$[1]*(A[1]-z[1])>0)||s.has(S.wallId)&&l.wallId>S.wallId):W(k,S.footprint)})||i.push({wallId:l.wallId,a:[u[0]+v*(h[0]-u[0]),u[1]+v*(h[1]-u[1])],b:[u[0]+w*(h[0]-u[0]),u[1]+w*(h[1]-u[1])]})}});return i}var wt=(t,e)=>t[0]*e[1]-t[1]*e[0];function Hs(t,e,n){let r=[n[0]-e[0],n[1]-e[1]],o=[t[0]-e[0],t[1]-e[1]];return Math.abs(wt(r,o))<1e-7&&o[0]*(t[0]-n[0])+o[1]*(t[1]-n[1])<=1e-7}function Co(t,e){return W(t,e)&&!e.some((n,r)=>Hs(t,n,e[(r+1)%e.length]))}function Ft(t,e){return e.some(n=>Co(t,n)||n.some((r,o)=>Hs(t,r,n[(o+1)%n.length])))}function Ac(t,e){return e.filter(n=>Co(t,n)||n.some((r,o)=>Hs(t,r,n[(o+1)%n.length]))).length>1}function Ls(t,e,n){let r=[t.b[0]-t.a[0],t.b[1]-t.a[1]];return n.some(o=>o.some((i,s)=>{let a=o[(s+1)%o.length],c=[a[0]-i[0],a[1]-i[1]];return Hs(e,i,a)&&Math.abs(wt(r,c))<1e-7}))}function ax(t,e,n){let r=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]);if(r<1e-9)return[];let o=[(e.b[0]-e.a[0])/r,(e.b[1]-e.a[1])/r],i=[-o[1],o[0]],s=[];for(let l of t){let u=[];for(let h=0;h<l.footprint.length;h++){let f=l.footprint[h],p=l.footprint[(h+1)%l.footprint.length],_=(f[0]-e.a[0])*o[0]+(f[1]-e.a[1])*o[1],m=(p[0]-e.a[0])*o[0]+(p[1]-e.a[1])*o[1],b=(f[0]-e.a[0])*i[0]+(f[1]-e.a[1])*i[1],v=(p[0]-e.a[0])*i[0]+(p[1]-e.a[1])*i[1];if(Math.abs(m-_)<1e-9)Math.abs(n-_)<1e-7&&u.push(b,v);else{let w=(n-_)/(m-_);w>=-1e-7&&w<=1+1e-7&&u.push(b+Math.max(0,Math.min(1,w))*(v-b))}}u.sort((h,f)=>h-f);let d=u.filter((h,f)=>f===0||Math.abs(h-u[f-1])>1e-7);for(let h=0;h+1<d.length;h+=2)s.push([d[h],d[h+1]])}s.sort((l,u)=>l[0]-u[0]);let a=s.reduce((l,u)=>{let d=l[l.length-1];return d&&u[0]<=d[1]+1e-6?d[1]=Math.max(d[1],u[1]):l.push([...u]),l},[]),c=l=>[e.a[0]+o[0]*n+i[0]*l,e.a[1]+o[1]*n+i[1]*l];return a.filter(([l,u])=>u-l>1e-7).map(([l,u])=>[c(l),c(u)])}function Pg(t,e,n){let r=Qe(e.room,e.edge,t.offset-t.width/2),o=Qe(e.room,e.edge,t.offset+t.width/2),i=Math.hypot(o[0]-r[0],o[1]-r[1]),s=i>1e-9?[(o[0]-r[0])/i,(o[1]-r[1])/i]:[1,0],a=pe(e.room.points)>=0?1:-1,c=[-s[1]*a,s[0]*a],l=(u,d)=>[u[0]+c[0]*d,u[1]+c[1]*d];return[l(r,n[0]+.01),l(o,n[0]+.01),l(o,-n[1]-.01),l(r,-n[1]-.01)]}function lx(t,e,n){let r=[t.b[0]-t.a[0],t.b[1]-t.a[1]],o=[0,1];for(let a of e)if(!n.has(a.wallId))for(let c=0;c<a.footprint.length;c++){let l=a.footprint[c],u=a.footprint[(c+1)%a.footprint.length],d=[u[0]-l[0],u[1]-l[1]],h=[l[0]-t.a[0],l[1]-t.a[1]],f=wt(r,d);if(Math.abs(f)<1e-9)continue;let p=wt(h,d)/f,_=wt(h,r)/f;p>=0&&p<=1&&_>=0&&_<=1&&o.push(p)}o.sort((a,c)=>a-c);let i=o.filter((a,c)=>c===0||Math.abs(a-o[c-1])>1e-7),s=[];for(let a=0;a+1<i.length;a++){let[c,l]=[i[a],i[a+1]];if(l-c<1e-7)continue;let u=[t.a[0]+r[0]*(c+l)/2,t.a[1]+r[1]*(c+l)/2];e.some(d=>!n.has(d.wallId)&&W(u,d.footprint))||s.push({wallId:t.wallId,a:[t.a[0]+r[0]*c,t.a[1]+r[1]*c],b:[t.a[0]+r[0]*l,t.a[1]+r[1]*l]})}return s}function Og(t,e,n,r){let o=new Map,i=[],s=[];for(let u of r){if(!Number.isFinite(u.width)||u.width<=0)continue;let d=$e(u,t,e);if(!d)continue;let h=mt(n,u,d);if(!h){s.push(Pg(u,d,[.06,.06]));continue}let f=h.s-u.width/2,p=h.s+u.width/2,_=Li(n,h.wall,f,p),m=[.06,.06],b=h.wall.free||h.wall.roomLeft===d.room.id;m[0]=b?h.wall.left:h.wall.right,m[1]=b?h.wall.right:h.wall.left;for(let{band:k}of _){let[x,S]=b?[k[1],-k[0]]:[-k[0],k[1]];m[0]=Math.max(m[0],x),m[1]=Math.max(m[1],S)}s.push(Pg(u,d,m));let v=[h.wall,..._.map(k=>k.wall)],w=[...h.wall.free?[{wall:h.wall,s0:f,s1:p}]:[],..._.filter(k=>!!k.wall.free)];for(let k of w){let x=k.wall.free,S=o.get(x)??[];S.push([k.s0,k.s1]),o.set(x,S);let $=Math.hypot(k.wall.b[0]-k.wall.a[0],k.wall.b[1]-k.wall.a[1]);if($<1e-9)continue;let E=[(k.wall.b[0]-k.wall.a[0])/$,(k.wall.b[1]-k.wall.a[1])/$];for(let z of[f,p]){let A=[h.wall.a[0]+(h.wall.b[0]-h.wall.a[0])/Math.hypot(h.wall.b[0]-h.wall.a[0],h.wall.b[1]-h.wall.a[1])*z,h.wall.a[1]+(h.wall.b[1]-h.wall.a[1])/Math.hypot(h.wall.b[0]-h.wall.a[0],h.wall.b[1]-h.wall.a[1])*z],P=(A[0]-k.wall.a[0])*E[0]+(A[1]-k.wall.a[1])*E[1];if(P<=1e-7||P>=$-1e-7)continue;let L=new Set(v.map(V=>V.free??V.id));for(let[V,K]of ax(v,h.wall,z))i.push(...lx({wallId:x,a:V,b:K},n.map(Z=>({wallId:Z.free??Z.id,footprint:Z.footprint})),L))}}}let a=new Map;for(let[u,d]of o){let h=d.map(([f,p])=>[Math.min(f,p),Math.max(f,p)]).sort((f,p)=>f[0]-p[0]);a.set(u,h.reduce((f,p)=>{let _=f[f.length-1];return _&&p[0]<=_[1]+1e-7?_[1]=Math.max(_[1],p[1]):f.push([...p]),f},[]))}let c=new Map(e.map(u=>[u.id,u])),l=i.filter((u,d)=>{if(i.findIndex(m=>m.wallId===u.wallId&&ut(m.a,u.a)<1e-7&&ut(m.b,u.b)<1e-7)!==d)return!1;let h=c.get(u.wallId),f=h?Math.hypot(h.b[0]-h.a[0],h.b[1]-h.a[1]):0;if(!h||f<1e-9)return!0;let p=[(h.b[0]-h.a[0])/f,(h.b[1]-h.a[1])/f],_=((u.a[0]+u.b[0])/2-h.a[0])*p[0]+((u.a[1]+u.b[1])/2-h.a[1])*p[1];return _<=1e-7||_>=f-1e-7?!1:!(a.get(u.wallId)??[]).some(([m,b])=>_>m+1e-7&&_<b-1e-7)});return{spans:a,jambEdges:l,gapPolygons:s,wallAreas:n.map(u=>({wallId:u.free??u.id,footprint:u.footprint}))}}function cx(t,e,n=[]){if(!e.length)return[...t];let r=t.flatMap(i=>{let s=[i.b[0]-i.a[0],i.b[1]-i.a[1]],a=[0,1];for(let h of e)for(let f=0;f<h.length;f++){let p=h[f],_=h[(f+1)%h.length],m=[_[0]-p[0],_[1]-p[1]],b=[p[0]-i.a[0],p[1]-i.a[1]],v=wt(s,m);if(Math.abs(v)<1e-9)continue;let w=wt(b,m)/v,k=wt(b,s)/v;w>=0&&w<=1&&k>=0&&k<=1&&a.push(w)}a.sort((h,f)=>h-f);let c=a.filter((h,f)=>f===0||Math.abs(h-a[f-1])>1e-7),l=h=>[i.a[0]+s[0]*h,i.a[1]+s[1]*h],u=h=>Ft(h,e),d=[];for(let h=0;h+1<c.length;h++){let[f,p]=[c[h],c[h+1]];p-f<1e-7||u(l((f+p)/2))||d.push({wallId:i.wallId,a:l(f),b:l(p)})}return d}),o=[];for(let[i,s]of e.entries())for(let a=0;a<s.length;a++){let c=s[a],l=s[(a+1)%s.length],u=[l[0]-c[0],l[1]-c[1]],d=[0,1],h=p=>{for(let _=0;_<p.length;_++){let m=p[_],b=p[(_+1)%p.length],v=[b[0]-m[0],b[1]-m[1]],w=[m[0]-c[0],m[1]-c[1]],k=wt(u,v);if(Math.abs(k)<1e-9)continue;let x=wt(w,v)/k,S=wt(w,u)/k;x>=0&&x<=1&&S>=0&&S<=1&&d.push(x)}};for(let p of n)h(p.footprint);for(let[p,_]of e.entries())p!==i&&h(_);d.sort((p,_)=>p-_);let f=d.filter((p,_)=>_===0||Math.abs(p-d[_-1])>1e-7);for(let p=0;p+1<f.length;p++){let[_,m]=[f[p],f[p+1]];if(m-_<1e-7)continue;let b=[c[0]+u[0]*(_+m)/2,c[1]+u[1]*(_+m)/2];if(e.some((w,k)=>k!==i&&Ft(b,[w])))continue;let v=n.find(w=>Co(b,w.footprint));v&&o.push({wallId:v.wallId,a:[c[0]+u[0]*_,c[1]+u[1]*_],b:[c[0]+u[0]*m,c[1]+u[1]*m]})}}return[...r,...o]}function zc(t,e,n){return[...cx(t,n.gapPolygons,n.wallAreas),...n.jambEdges]}function Dg(t,e,n){let r=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]);if(r<1e-9)return!1;let o=[(e.b[0]-e.a[0])/r,(e.b[1]-e.a[1])/r],i=(t[0]-e.a[0])*o[0]+(t[1]-e.a[1])*o[1];return(n.spans.get(e.id)??[]).some(([s,a])=>i>Math.min(s,a)+1e-7&&i<Math.max(s,a)-1e-7)||n.gapPolygons.some(s=>Co(t,s))}var ut=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ux(t,e,n){let r=null,o=n;for(let i of t){let s=ut(i,e);s<o&&([r,o]=[{point:i,distance:s},s])}return r}function dx(t,e,n){let r=null,o=n.reach,i=(s,a,c)=>{let[l,u]=[a[0]-s[0],a[1]-s[1]],d=l*l+u*u;if(d<1e-9)return;let h=((e[0]-s[0])*l+(e[1]-s[1])*u)/d;if(h<=0||h>=1)return;let f=[s[0]+h*l,s[1]+h*u],p=ut(f,e),_=(m,b,v)=>Math.min(Math.max(m,Math.min(b,v)),Math.max(b,v));c&&Math.abs(u)<1e-9&&(f[0]=_(Math.round(f[0]/n.grid)*n.grid,s[0],a[0])),c&&Math.abs(l)<1e-9&&(f[1]=_(Math.round(f[1]/n.grid)*n.grid,s[1],a[1])),!Ft(f,n.wallGapPolygons??[])&&p<o&&([r,o]=[{point:f,distance:p},p])};for(let s of t)n.skip&&s.id===n.skip.roomId||s.points.forEach((a,c)=>{let l=s.points[(c+1)%s.points.length];i(a,l,!0)});return r}function Lg(t,e,n,r=[]){let o=null,i=n;for(let s of e){let{wallId:a,a:c,b:l}=s,[u,d]=[l[0]-c[0],l[1]-c[1]],h=u*u+d*d;if(h<1e-9)continue;let f=Math.max(0,Math.min(1,((t[0]-c[0])*u+(t[1]-c[1])*d)/h)),p=[c[0]+f*u,c[1]+f*d];if(Ac(p,r)||Ft(p,r)&&!Ls(s,p,r))continue;let _=ut(p,t);_<i&&([o,i]=[{point:p,distance:_,wallId:a,segment:s},_])}return o}function Ig(t,e,n,r){let[o,i,s,a]=[e[0]-t[0],e[1]-t[1],r[0]-n[0],r[1]-n[1]],c=o*a-i*s;if(Math.abs(c)<1e-9)return null;let l=n[0]-t[0],u=n[1]-t[1],d=(l*a-u*s)/c,h=(l*i-u*o)/c,f=1e-7;if(d<-f||d>1+f||h<-f||h>1+f)return null;let p=Math.max(0,Math.min(1,d));return[t[0]+p*o,t[1]+p*i]}function Os(t,e,n,r){let o=Math.max(Math.min(t[0],e[0])-n[0],n[0]-Math.max(t[0],e[0]),0),i=Math.max(Math.min(t[1],e[1])-n[1],n[1]-Math.max(t[1],e[1]),0);return o<=r&&i<=r}function hx(t,e){if(!e.wallEdges?.length||!e.walls?.length)return[];let n=e.wallEdges.filter(i=>Os(i.a,i.b,t,e.reach));if(!n.length)return[];let r=e.wallAreaEdges!==void 0?e.wallAreaEdges.map(({wallId:i,a:s,b:a})=>[i,s,a]).filter(([,i,s])=>Os(i,s,t,e.reach)):e.wallAreas?.length?e.wallAreas.filter(i=>!i.free).flatMap(i=>i.footprint.map((s,a)=>[i.wallId,s,i.footprint[(a+1)%i.footprint.length]])).filter(([,i,s])=>Os(i,s,t,e.reach)):e.rooms.flatMap(i=>i.points.map((s,a)=>["",s,i.points[(a+1)%i.points.length]])).filter(([,i,s])=>Os(i,s,t,e.reach)),o=[];return n.forEach((i,s)=>{for(let[a,c,l]of r){if(a&&a===i.wallId)continue;let u=Ig(i.a,i.b,c,l);u&&!Ac(u,e.wallGapPolygons??[])&&(!Ft(u,e.wallGapPolygons??[])||Ls(i,u,e.wallGapPolygons??[]))&&o.push({point:u,wallIds:[i.wallId],segments:[i]})}for(let a of n.slice(s+1)){let c=Ig(i.a,i.b,a.a,a.b);if(i.wallId===a.wallId&&c){let l=ut(c,t),u=Lg(t,[i,a],e.reach);if(l>=e.reach/2||Ft(c,e.wallGapPolygons??[])||u&&u.distance<l/4)continue}c&&!Ac(c,e.wallGapPolygons??[])&&(!Ft(c,e.wallGapPolygons??[])||Ls(i,c,e.wallGapPolygons??[])||Ls(a,c,e.wallGapPolygons??[]))&&o.push({point:c,wallIds:[i.wallId,a.wallId],segments:[i,a]})}}),o}function fx(t,e,n){let r=[At(Math.round(e[0]/n.grid)*n.grid),At(Math.round(e[1]/n.grid)*n.grid)],o={},[i,s]=[n.reach,n.reach];for(let a of t)Math.abs(a[0]-e[0])<i&&(i=Math.abs(a[0]-e[0]),r[0]=a[0],o.x=a[0]),Math.abs(a[1]-e[1])<s&&(s=Math.abs(a[1]-e[1]),r[1]=a[1],o.z=a[1]);return{point:r,guides:o}}function px(t){let e=[];for(let n of t.rooms){let r=n.points.length;n.points.forEach((o,i)=>{let s=n.points[(i+1)%r];t.skip&&n.id===t.skip.roomId&&(t.skip.index===void 0||t.skip.index===i||t.skip.index===(i+1)%r)||Math.abs(o[0]-s[0])>1e-6&&Math.abs(o[1]-s[1])>1e-6&&e.push([o,s])})}return e}function Rc([t,e],[n,r]){let[o,i]=[[e[0]-t[0],e[1]-t[1]],[r[0]-n[0],r[1]-n[1]]],s=o[0]*i[1]-o[1]*i[0];if(Math.abs(s)<1e-9)return null;let a=((n[0]-t[0])*i[1]-(n[1]-t[1])*i[0])/s;return[t[0]+a*o[0],t[1]+a*o[1]]}function Ds(t,[e,n]){let[r,o]=[n[0]-e[0],n[1]-e[1]],i=((t[0]-e[0])*r+(t[1]-e[1])*o)/(r*r+o*o);return[e[0]+i*r,e[1]+i*o]}function mx(t,e,n){let r=px(n).filter(l=>ut(Ds(e,l),e)<n.reach),o=[];r.forEach((l,u)=>{for(let d of r.slice(u+1))o.push({at:Rc(l,d),guides:{lines:[l,d]}});for(let d of t)Math.abs(d[0]-e[0])<n.reach&&o.push({at:Rc(l,[d,[d[0],d[1]+1]]),guides:{lines:[l],x:d[0]}}),Math.abs(d[1]-e[1])<n.reach&&o.push({at:Rc(l,[d,[d[0]+1,d[1]]]),guides:{lines:[l],z:d[1]}})});let i=null,s=n.reach;for(let{at:l,guides:u}of o){if(!l||ut(l,e)>=s)continue;s=ut(l,e);let d=[At(l[0]),At(l[1])];i={point:d,guides:{point:d,...u}}}if(i||!r.length)return i;let a=r.reduce((l,u)=>ut(Ds(e,l),e)<=ut(Ds(e,u),e)?l:u),c=Ds(e,a);return{point:[At(c[0]),At(c[1])],guides:{lines:[a]}}}function Hg(t,e){let n=e.wallEdges!==void 0,r=(e.wallGapPolygons??[]).some(p=>Co(t,p)),o=new Set((e.wallEdges??[]).map(p=>p.wallId)),i=(r?[]:hx(t,e)).reduce((p,_)=>{let m=ut(_.point,t);return m<e.reach&&(!p||m<p.distance)?{..._,distance:m}:p},null),s=[...e.rooms.flatMap(p=>p.points.filter((_,m)=>!(e.skip&&p.id===e.skip.roomId&&(e.skip.index===void 0||e.skip.index===m)))),...n?[]:(e.walls??[]).flatMap(p=>[p.a,p.b].filter((_,m)=>!(e.skipWall&&p.id===e.skipWall.id&&e.skipWall.end===(m?"b":"a"))))].filter(p=>!Ft(p,e.wallGapPolygons??[])),c=(e.wallAreas?.some(p=>W(t,p.footprint))??!1?[]:e.visibleWallEndpoints??(e.walls??[]).flatMap(p=>o.has(p.id)?[p.a,p.b].filter(_=>!(e.wallAreas??[]).some(m=>m.wallId!==p.id&&W(_,m.footprint))):[])).filter(p=>!Ft(p,e.wallGapPolygons??[])),l=n?[...s,...c]:s,u=ux(s,t,e.reach),d=Lg(t,r?e.wallJambEdges??[]:e.wallEdges??[],e.reach,e.wallGapPolygons??[]),h=dx(e.rooms,t,e);if(e.wallEdges?.length&&(i||d)){let p=u&&u.distance<1e-9?u:h&&h.distance<1e-9?h:u??h,_=!!u&&u.distance<1e-9,m=!!d&&!!i&&!i.segments.includes(d.segment)&&d.distance<i.distance,b=i?.wallIds.length===1&&!!d&&i.segments.includes(d.segment)&&!!h&&h.distance>1e-9&&(!u||i.distance<u.distance),v=!_&&(b||i&&(!p||i.distance<=p.distance)&&!m),w=!_&&!!d&&(!p||d.distance<p.distance||d.distance<1e-9&&p.distance<1e-9),k=v?i:w?d:p;if(k){let x=[At(k.point[0]),At(k.point[1])];return{point:x,guides:{point:x}}}}if(u)return{point:[u.point[0],u.point[1]],guides:{point:u.point}};if(h)return{point:[At(h.point[0]),At(h.point[1])],guides:{point:h.point}};let f=e.extend?mx(l,t,e):null;return f&&!Ft(f.point,e.wallGapPolygons??[])?f:fx(l,t,e)}function Wo(t,e){return Math.hypot(e[0]-t[0],e[1]-t[1])}function Cg(t,e,n){return n&&Wo(t,e)>=.01?{start:t,end:e}:{start:t,end:null}}function gx(t,[e,n]){let r=1e3/(Math.hypot(n[0]-e[0],n[1]-e[1])||1),[o,i]=[t.toScreen([e[0]-(n[0]-e[0])*r,e[1]-(n[1]-e[1])*r]),t.toScreen([e[0]+(n[0]-e[0])*r,e[1]+(n[1]-e[1])*r])];return T`<line class="nf-guide" x1=${o[0]} y1=${o[1]} x2=${i[0]} y2=${i[1]} />`}var Vo=(t,e)=>ge(t.host.hass,e),Wg=(t,e,n)=>`${Vo(t,Math.hypot(n[0]-e[0],n[1]-e[1]))} \xB7 ${Math.round(yt(e,n)*10)/10}\xB0`;function _x(t,e){let[n,r]=[t.toScreen(e.start),t.toScreen(e.end)];if(e.kind==="freewall")return T`<g pointer-events="none">
      <line class="nf-draft nf-draft-wall" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]} />
      <text class="nf-dim" x=${(n[0]+r[0])/2} y=${(n[1]+r[1])/2-10}>${Wg(t,e.start,e.end)}</text>
    </g>`;let[o,i]=[Math.abs(e.end[0]-e.start[0]),Math.abs(e.end[1]-e.start[1])];return T`<g pointer-events="none">
    <rect class="nf-draft" x=${Math.min(n[0],r[0])} y=${Math.min(n[1],r[1])} width=${Math.abs(r[0]-n[0])} height=${Math.abs(r[1]-n[1])} />
    <text class="nf-dim" x=${(n[0]+r[0])/2} y=${Math.min(n[1],r[1])-8}>${Vo(t,o)} × ${Vo(t,i)}</text>
  </g>`}function bx(t,e,n,r){let o=[...e,...n?[n]:[]].map(p=>t.toScreen(p)),i=e.length>=3,s=r?e.slice(1).map((p,_)=>{let[m,b]=[t.toScreen(e[_]),t.toScreen(p)];return T`<text class="nf-dim" x=${(m[0]+b[0])/2} y=${(m[1]+b[1])/2-6}>${Vo(t,Math.hypot(p[0]-e[_][0],p[1]-e[_][1]))}</text>`}):y,a=e[e.length-1],[c,l]=a&&n&&!r?[t.toScreen(a),t.toScreen(n)]:[null,null],u=c&&l?T`<text class="nf-dim" x=${(c[0]+l[0])/2} y=${(c[1]+l[1])/2-10}>${Wg(t,a,n)}</text>`:y,d=e.map((p,_)=>{let[m,b]=t.toScreen(p),v=_===0&&i;return T`<circle class=${v?"nf-draft-pt nf-draft-first":"nf-draft-pt"} cx=${m} cy=${b} r=${v?9:5} />`}),[h,f]=n?t.toScreen(n):[0,0];return T`<g pointer-events="none">
    ${o.length>1?T`<polyline class="nf-draft" points=${o.map(p=>p.join(",")).join(" ")} />`:y}
    ${s}${u}${d}
    ${n?T`<circle class="nf-cursor" cx=${h} cy=${f} r="4" />`:y}
  </g>`}function Vg(t,e,n){let r=e.x!==void 0?t.toScreen([e.x,0])[0]:null,o=e.z!==void 0?t.toScreen([0,e.z])[1]:null,[i,s]=e.point?t.toScreen(e.point):[0,0];return T`<g pointer-events="none">
    ${r!==null?T`<line class="nf-guide" x1=${r} y1="0" x2=${r} y2=${n.h} />`:y}
    ${o!==null?T`<line class="nf-guide" x1="0" y1=${o} x2=${n.w} y2=${o} />`:y}
    ${(e.lines??[]).map(a=>gx(t,a))}
    ${e.point?T`<circle class="nf-snap" cx=${i} cy=${s} r="9" />`:y}
  </g>`}function Ng(t,e,n,r,o){return e?_x(t,e):n!=="polygon"&&n!=="measure"?y:bx(t,r,o,n==="measure")}function Bg(t,e,n){if(!e)return y;let r=e.end??n,[o,i]=[t.toScreen(e.start),r?t.toScreen(r):null];return T`<g pointer-events="none">
    ${i?T`<line class="nf-ruler-line" x1=${o[0]} y1=${o[1]} x2=${i[0]} y2=${i[1]} />
      <circle class="nf-ruler-point" cx=${i[0]} cy=${i[1]} r="5" />
      <text class="nf-dim" text-anchor="middle" x=${(o[0]+i[0])/2} y=${(o[1]+i[1])/2-9}>${Vo(t,Wo(e.start,r))}</text>`:y}
    <circle class="nf-ruler-point" cx=${o[0]} cy=${o[1]} r="5" />
  </g>`}var he=(t,e,n,r,o="")=>T`<rect class=${o} x=${Math.min(t,n)} y=${Math.min(e,r)} width=${Math.abs(n-t)} height=${Math.abs(r-e)} />`,re=(t,e,n,r,o="")=>T`<line class=${o} x1=${t} y1=${e} x2=${n} y2=${r} />`,Gg=(t,e="")=>T`<polygon class=${e} points=${t.map(n=>n.join(",")).join(" ")} />`,le=(t,e,n,r="")=>T`<circle class=${r} cx=${t} cy=${e} r=${n} />`,Tc=(t,e,n,r,o="")=>T`<ellipse class=${o} cx=${t} cy=${e} rx=${n} ry=${r} />`;function Pc(t,e,n){let r=[];for(let o=1;o<n;o++){let i=-t/2+t/n*o;r.push(re(i,e/2,i,e/2-Math.min(.12,e*.3)))}return r}function Kg(t,e,n,r){let o=Math.min(.24,e*.28),i=r?Math.min(.2,t*.12):0,s=[he(-t/2,-e/2,t/2,-e/2+o,"nf-sym-fill")];r&&s.push(he(-t/2,-e/2,-t/2+i,e/2,"nf-sym-fill"),he(t/2-i,-e/2,t/2,e/2,"nf-sym-fill"));let a=t-2*i;for(let c=1;c<n;c++){let l=-t/2+i+a/n*c;s.push(re(l,-e/2+o,l,e/2-.02))}return s}function jg(t,e,n,r){if(t==="stairs"&&r?.stair)return yx(r,e,n);switch(t){case"sofa":return Kg(e,n,Math.max(1,Math.round((e-.4)/.62)),!0);case"armchair":return Kg(e,n,1,!0);case"bench":return[he(-e/2,-n/2,e/2,-n/2+.08,"nf-sym-fill")];case"corner_bench":{let o=Math.min(.5,n*.4);return[he(-e/2,-n/2,e/2,-n/2+.08,"nf-sym-fill"),he(-e/2,-n/2,-e/2+.08,n/2,"nf-sym-fill"),re(-e/2+o,-n/2+o,e/2,-n/2+o),re(-e/2+o,-n/2+o,-e/2+o,n/2)]}case"chair":return[he(-e/2,-n/2,e/2,-n/2+.06,"nf-sym-fill")];case"office_chair":return[le(0,.03,Math.min(e,n)*.36),he(-e*.35,-n/2+.02,e*.35,-n/2+.1,"nf-sym-fill")];case"bar_stool":case"table_round":return[le(0,0,Math.min(e,n)*.42)];case"stool":return[he(-e/2+.04,-n/2+.04,e/2-.04,n/2-.04)];case"table":case"coffee_table":case"desk":{let o=[he(-e/2+.05,-n/2+.05,e/2-.05,n/2-.05)];return t==="desk"&&o.push(re(-.3,-n/2+.1,.3,-n/2+.1,"nf-sym-strong")),o}case"bed":case"bunk_bed":{let o=e>1.2?2:1,i=(e-.2)/o,s=[he(-e/2,-n/2,e/2,-n/2+.07,"nf-sym-fill"),re(-e/2,-n/2+(n-.1)*.36,e/2,-n/2+(n-.1)*.36)];for(let a=0;a<o;a++)s.push(he(-e/2+.13+i*a,-n/2+.12,-e/2+.07+i*(a+1),-n/2+.12+Math.min(.4,n*.18)));return s}case"nightstand":case"wardrobe":case"dresser":case"sideboard":case"tall_cabinet":case"kitchen":case"kitchen_wall":case"kitchen_tall":case"shelf":return Pc(e,n,t==="nightstand"||t==="tall_cabinet"||t==="kitchen_tall"?1:Math.max(2,Math.round(e/.5)));case"coat_rack":return[he(-e/2,-n/2,e/2,-n/2+.03,"nf-sym-fill"),...Pc(e,n,Math.max(2,Math.round(e/.5)))];case"island":return[re(-e/2,n/2-.3,e/2,n/2-.3)];case"fridge":return[re(-e/2+.06,n/2-.04,e/2-.06,n/2-.04,"nf-sym-strong")];case"stove":{let o=Math.min(e,n)*.14;return[le(-e*.22,-n*.2,o),le(e*.22,-n*.2,o*.8),le(-e*.22,n*.2,o*.8),le(e*.22,n*.2,o)]}case"sink":{let o=Math.min(.5,e-.2);return[he(-o/2,-n/2+.1,o/2,n/2-.08),le(0,-n/2+.06,.025,"nf-sym-fill")]}case"dishwasher":return[re(-e/2+.08,n/2-.05,e/2-.08,n/2-.05,"nf-sym-strong")];case"washer":case"dryer":return[le(0,.05,Math.min(e,n)*.3),re(-e/2,-n/2+.1,e/2,-n/2+.1)];case"bathtub":return[he(-e/2+.07,-n/2+.07,e/2-.07,n/2-.07),le(-e/2+.14,0,.03,"nf-sym-fill")];case"shower":return[re(-e/2,-n/2,e/2,n/2),re(e/2,-n/2,-e/2,n/2),le(0,0,.04)];case"wc":return[he(-e/2,-n/2,e/2,-n/2+Math.min(.18,n*.3),"nf-sym-fill"),Tc(0,n*.1,e*.36,n*.3)];case"washbasin":return[Tc(0,.03,e*.34,n*.3)];case"tv_board":return[re(-Math.min(e*.4,.72),-n/2+.14,Math.min(e*.4,.72),-n/2+.14,"nf-sym-strong"),...Pc(e,n,Math.max(2,Math.round(e/.6)))];case"tv_wall":return[re(-e/2,0,e/2,0,"nf-sym-strong")];case"lamp_downlight":case"lamp_spot":return[le(0,0,Math.min(e,n)*.45,"nf-sym-fill"),le(0,0,Math.min(e,n)*1.4)];case"lamp_bollard":case"lamp_garden":return[le(0,0,Math.min(e,n)*.5,"nf-sym-fill"),le(0,0,Math.min(e,n)*1.6)];case"parking":return[he(-e/2+.08,-n/2+.08,e/2-.08,n/2-.08),re(-e*.15,n/2-.5,0,n/2-.22,"nf-sym-strong"),re(0,n/2-.22,e*.15,n/2-.5,"nf-sym-strong")];case"robot_vacuum":return[he(-e*.45,-n/2,e*.45,-n/2+n*.3,"nf-sym-fill"),le(0,n*.14,Math.min(e,n)*.47)];case"radiator":{let o=[],i=Math.max(3,Math.round(e/.1));for(let s=1;s<i;s++)o.push(re(-e/2+e/i*s,-n/2,-e/2+e/i*s,n/2));return o}case"lamp_panel":return[he(-e/2+.03,-n/2+.03,e/2-.03,n/2-.03,"nf-sym-fill")];case"lamp_uplight":case"lamp_ceiling":case"lamp_pendant":case"lamp_floor":case"lamp_table":{let o=Math.min(e,n)/2,i=[le(0,0,o*.9,"nf-sym-fill"),le(0,0,o*.3)];if(t==="lamp_ceiling"||t==="lamp_pendant")for(let s=0;s<8;s++){let a=s/8*Math.PI*2;i.push(re(Math.cos(a)*o*1.05,Math.sin(a)*o*1.05,Math.cos(a)*o*1.35,Math.sin(a)*o*1.35))}return i}case"ceiling_fan":{let o=Math.min(e,n)/2,i=[le(0,0,.11,"nf-sym-fill")];for(let s=0;s<5;s++){let a=s/5*Math.PI*2;i.push(re(Math.cos(a)*.12,Math.sin(a)*.12,Math.cos(a)*o*.97,Math.sin(a)*o*.97,"nf-sym-strong"))}return[...i,le(0,0,o)]}case"lamp_wall":return[he(-e/2,-n/2,e/2,-n/2+.03,"nf-sym-fill"),Tc(0,.01,e*.4,n*.4)];case"led_strip":return[re(-e/2,0,e/2,0,"nf-sym-strong")];case"plant":return[le(0,0,Math.min(e,n)*.46),le(0,0,Math.min(e,n)*.25)];case"rug":return[he(-e/2+.1,-n/2+.1,e/2-.1,n/2-.1)];case"stairs":{let o=Math.max(3,Math.round(n/.26)),i=[];for(let s=1;s<o;s++)i.push(re(-e/2,n/2-n/o*s,e/2,n/2-n/o*s));return i.push(re(0,n/2-.1,0,-n/2+.25,"nf-sym-strong"),re(-.15,-n/2+.45,0,-n/2+.25,"nf-sym-strong"),re(.15,-n/2+.45,0,-n/2+.25,"nf-sym-strong")),i}default:{let o=q(t);return o?wx(o,e,n):y}}}function yx(t,e,n){let r=Oo(t),o=Pn(r,e,n,t.h),i=r.down?"nf-sym-dash":"",s=o.treads.map(c=>Gg(c.poly,c.landing?`nf-sym-fill ${i}`:i));o.column>0&&s.push(le(0,0,o.column,"nf-sym-fill"));let a=o.treads.map(vs);for(let c=1;c<a.length;c++)s.push(re(a[c-1][0],a[c-1][1],a[c][0],a[c][1],"nf-sym-strong"));if(a.length&&s.unshift(le(a[0][0],a[0][1],.05,"nf-sym-fill")),a.length>=2){let[c,l]=[a[a.length-2],a[a.length-1]],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1,[d,h]=[(l[0]-c[0])/u,(l[1]-c[1])/u],f=Math.min(.2,o.flight*.3);for(let p of[-1,1])s.push(re(l[0],l[1],l[0]-d*f+h*f*.6*p,l[1]-h*f-d*f*.6*p,"nf-sym-strong"))}return s}function wx(t,e,n){return t.symbol?.length?t.symbol.map(r=>r.shape==="rect"?he((r.x-r.w/2)*e,(r.z-r.d/2)*n,(r.x+r.w/2)*e,(r.z+r.d/2)*n,r.fill?"nf-sym-fill":""):r.shape==="circle"?le(r.x*e,r.z*n,r.r*Math.min(e,n)):re(r.x1*e,r.z1*n,r.x2*e,r.z2*n)):id(t,e,n,t.size[2]).filter(r=>r.shape==="sweep"||r.w<.98||r.d<.98).map(r=>r.shape==="sweep"&&r.stations?.length?Gg([...r.stations.map(o=>[(r.x+o[3]/2)*e,o[0]*n]),...[...r.stations].reverse().map(o=>[(r.x-o[3]/2)*e,o[0]*n])]):r.shape==="cyl"&&(r.axis??"y")==="y"?le(r.x*e,r.z*n,Math.min(r.w*e,r.d*n)/2):he((r.x-r.w/2)*e,(r.z-r.d/2)*n,(r.x+r.w/2)*e,(r.z+r.d/2)*n))}var Ic=Math.PI/180,qg=(t,e,n,r)=>{let[o,i]=r,s=T`<path d="M${o-4} ${i-1}a4 4 0 1 1 2 3.5" />`,a=T`<line x1=${n[0]} y1=${n[1]} x2=${o} y2=${i} /><circle cx=${o} cy=${i} r="16" class="nf-hit" /><circle cx=${o} cy=${i} r="8" />${s}`;return t==="data-rotate"?T`<g class="nf-rotate" data-rotate=${e}>${a}</g>`:T`<g class="nf-rotate" data-aim=${e}>${a}</g>`};function vx(t,e){let n=e.rotation*Ic;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>{let[i,s]=t.toScreen([e.x+r*e.w*Math.cos(n)/2-o*e.d*Math.sin(n)/2,e.z+r*e.w*Math.sin(n)/2+o*e.d*Math.cos(n)/2]);return T`<g class="nf-resize" data-resize=${`${e.id}:${r}:${o}`}><circle cx=${i} cy=${s} r="14" class="nf-hit" /><rect x=${i-5} y=${s-5} width="10" height="10" rx="2" /></g>`})}var Ug=new WeakMap;function kx(t,e){let n=Ug.get(e);if(n&&n.states===t.states)return n.links;let r=Pe(t,[e]);return Ug.set(e,{states:t.states,links:r}),r}function xx(t,e,n){if(!t||!ue(n.type))return!1;let r=kx(t,e).get(n.id)?.entity;return!!ed(r?t.states[r]:void 0,(n.extra_lights??[]).map(o=>t.states[o]))}function Zg(t,e,n){let{host:r,scale:o}=t,i=s=>{let a=s.id===n,c=a&&r.admin&&!s.locked,[l,u]=t.toScreen([s.x,s.z]),d=s.rotation*Ic,h=Math.min(s.w,s.d)*o>44,f=xx(r.hass,e,s),p=Xe.includes(s.type),_=`nf-furn${a?" nf-furn-sel":""}${f?" nf-furn-lit":""}${p?" nf-energy-item":""}`,m=s.d/2+Math.max(.3,26/o),b=t.toScreen([s.x-Math.sin(d)*m,s.z+Math.cos(d)*m]),v=t.toScreen([s.x-Math.sin(d)*(s.d/2),s.z+Math.cos(d)*(s.d/2)]),[w,k]=t.toScreen([s.x+Math.sin(d)*(s.d/2+18/o),s.z-Math.cos(d)*(s.d/2+18/o)]);return T`<g data-furniture=${s.id} class=${_}>
        <g transform="translate(${l} ${u}) rotate(${s.rotation}) scale(${s.mirror?-o:o} ${o})">
          <rect class="nf-furn-body" x=${-s.w/2} y=${-s.d/2} width=${s.w} height=${s.d} />
          <g class="nf-furn-sym">${jg(s.type,s.w,s.d,s)}</g>
          <line class="nf-furn-front" x1=${-s.w/2} y1=${s.d/2} x2=${s.w/2} y2=${s.d/2} />
        </g>
        ${h?T`<text x=${l} y=${u+4}>${Le(r.hass,s.type)}</text>`:y}
      </g>
      ${c?vx(t,s):y}
      ${a?T`<text class="nf-dim" x=${w} y=${k+4}>${ge(r.hass,s.w)} × ${ge(r.hass,s.d)}</text>`:y}
      ${a&&s.locked?T`<text class="nf-lock" x=${b[0]} y=${b[1]+5}>🔒</text>`:y}
      ${c?qg("data-rotate",s.id,v,b):y}`};return T`<g>${Ql(e).map(i)}</g>`}function Yg(t,e,n){let{host:r}=t,o=i=>{let s=ee(i.entity_id)??(r.hass?Je(r.hass,i.entity_id):null);if(!s)return y;let[a,c]=t.toScreen([i.x,i.z]),l=r.hass?.states[i.entity_id]?.state==="on",u=i.entity_id===n,d=(i.rotation??0)*Ic,h=u&&r.admin&&!i.locked&&Qd(i.entity_id,r.hass?.states[i.entity_id]),f=[a-Math.sin(d)*46,c+Math.cos(d)*46],p=sr(r,i.entity_id,i.icon);return T`${h?qg("data-aim",i.entity_id,[a,c],f):y}<g data-device=${i.entity_id} class=${`nf-device${l?" nf-device-on":""}${u?" nf-device-sel":""}`} transform="translate(${a} ${c})">
        <title>${G(r.hass,i.entity_id)}</title>
        <circle r="18" class="nf-hit" /><circle r="12" />
        ${p?T`<foreignObject class="nf-device-icon" x="-8" y="-8" width="16" height="16"><ha-icon icon=${p}></ha-icon></foreignObject>`:T`<path d=${an(s)} transform="translate(-7.2 -7.2) scale(0.6)" />`}
      </g>
      ${u&&i.locked?T`<text class="nf-lock" x=${a+16} y=${c-12}>🔒</text>`:y}`};return T`<g>${e.placements.map(o)}</g>`}function Xg(t,e,n){return T`${(e.notes??[]).map(r=>{let[o,i]=t.toScreen([r.x,r.z]);return T`<g data-note=${r.id} class=${`nf-note${gi(r)?" nf-note-due":""}${r.id===n?" nf-note-sel":""}`} transform="translate(${o} ${i})">
      <title>${r.text}</title>
      <rect x="-11" y="-11" width="22" height="22" rx="4" /><text y="5" text-anchor="middle">✎</text>
    </g>`})}`}var No=(t,e,n=6)=>T`<circle cx=${t} cy=${e} r="16" class="nf-hit" /><circle cx=${t} cy=${e} r=${n} />`;function Jg(t,e){let{scale:n}=t,r=n>=90?.1:n>=30?.5:1,o=n>=20?1:5,i=t.toWorld(0,0),s=t.toWorld(e.w,e.h),a=[],c=(d,h)=>{for(let f=Math.ceil(i[0]/d)*d;f<=s[0];f+=d){let p=t.toScreen([f,0])[0];a.push(T`<line class=${h} x1=${p} y1="0" x2=${p} y2=${e.h} />`)}for(let f=Math.ceil(i[1]/d)*d;f<=s[1];f+=d){let p=t.toScreen([0,f])[1];a.push(T`<line class=${h} x1="0" y1=${p} x2=${e.w} y2=${p} />`)}};r<o&&c(r,"nf-grid-minor"),c(o,"nf-grid-major");let[l,u]=t.toScreen([0,0]);return a.push(T`<circle class="nf-origin" cx=${l} cy=${u} r="3" />`),T`<g pointer-events="none">${a}</g>`}function Qg(t){let e=t.host.doc.floors,n=e.findIndex(i=>i.id===t.floorId),r=n>0?e[n-1]:void 0;if(!r)return y;let o=Kd(e,e[n]);return T`<g pointer-events="none">${r.rooms.map(i=>T`<polygon class="nf-ghost" points=${lt(t,i.points)} />`)}${o.map(i=>T`<polygon class="nf-void" points=${lt(t,i)} />`)}</g>`}function e_(t,e){let n=t.host.floor?.height??2.5;return T`<g pointer-events="none">${e.map(r=>{let o=r.height!==void 0&&r.height<n-.01;return T`<polygon class=${`nf-wall${r.exterior?" nf-wall-ext":""}${o?" nf-wall-low":""}`} points=${lt(t,r.footprint)} />`})}</g>`}function t_(t,e,n){let r=o=>{let[i,s]=t.toScreen(Me(o.points)),a=be(o.points),c=Math.min(a.x1-a.x0,a.z1-a.z0)*t.scale>40;return T`<g data-outdoor=${o.id} class=${`nf-out nf-out-${o.type}${o.id===n?" nf-out-sel":""}`}>
      ${Yt(o)?T`<polyline class="nf-out-line" points=${lt(t,o.points)} />`:T`<polygon points=${lt(t,o.points)} />`}
      ${c?T`<text x=${i} y=${s+4}>${t.host.t(`out_${o.type}`)}</text>`:y}
    </g>`};return T`<g>${e.outdoor.map(r)}</g>`}function n_(t,e,n){let{host:r}=t;if(!e||!r.admin||n!=="select"||r.doc.settings.lock_plan)return y;let o=e.points;return Yt(e)?T`${o.map((i,s)=>T`<g class="nf-vertex" data-out-vertex=${`${e.id}:${s}`}>${No(...t.toScreen(i))}</g>`)}`:T`${o.map((i,s)=>ms(t,i,o[(s+1)%o.length],"out",e.id,s))}${o.map((i,s)=>T`<g class="nf-vertex" data-out-vertex=${`${e.id}:${s}`}>${No(...t.toScreen(i))}</g>`)}`}function r_(t,e,n,r){let o=e.rooms.find(s=>s.id===n),i=o&&r!==null&&r<o.points.length?[t.toScreen(o.points[r]),t.toScreen(o.points[(r+1)%o.points.length])]:null;return T`<g>${e.rooms.map(s=>T`<polygon data-room=${s.id} class=${s.id===n?"nf-room nf-room-sel":"nf-room"} points=${lt(t,s.points)} />`)}</g>
    ${i?T`<line class="nf-edge-hi" pointer-events="none" x1=${i[0][0]} y1=${i[0][1]} x2=${i[1][0]} y2=${i[1][1]} />`:y}
    <g pointer-events="none">${e.rooms.map(s=>{let[a,c]=t.toScreen(Me(s.points));return T`<text class="nf-room-name" x=${a} y=${c-2}>${s.name}</text>
        <text class="nf-room-area" x=${a} y=${c+14}>${Ve(t.host.hass,Te(s.points))}</text>`})}</g>`}function o_(t,e){let n=t.host.doc.energy?.meter;if(!n||n.floor_id!==e.id)return y;let[r,o]=t.toScreen([n.x,n.z]);return T`<g class="nf-meter" transform="translate(${r} ${o})" pointer-events="none">
    <rect x="-11" y="-11" width="22" height="22" rx="5" />
    <path d="M1.5 -7 L-4 1 H0 L-1.5 7 L4 -1 H0 Z" />
  </g>`}function i_(t,e,n,r,o=null){let{host:i}=t,s=a=>{let[c,l]=[t.toScreen(a.a),t.toScreen(a.b)],[u,d]=Dn(a,i.doc.settings.wall_interior).map(p=>t.toScreen(p)),h=a.id===n,f=(r==="select"||r==="furniture")&&i.admin&&!_i(a,!0,i.doc.settings);return T`<g data-free-wall=${a.id} class=${`nf-free-wall${f?" nf-wall-grab":""}${f&&a.id===o?" nf-free-wall-hover":""}${h?" nf-free-wall-sel":""}`}>
        <line class="nf-hit" x1=${c[0]} y1=${c[1]} x2=${l[0]} y2=${l[1]} />
        <line class="nf-free-wall-line" x1=${u[0]} y1=${u[1]} x2=${d[0]} y2=${d[1]} />
        ${f?T`<g class="nf-wall-ends"><g class="nf-vertex" data-wall-end=${`${a.id}:a`}>${No(u[0],u[1])}</g><g class="nf-vertex" data-wall-end=${`${a.id}:b`}>${No(d[0],d[1])}</g></g>`:y}
      </g>`};return T`<g>${(e.walls??[]).map(s)}</g>`}function s_(t,e){let n=e.points,r=(e.wall_splits??[]).flatMap((o,i)=>{if(!o||i>=n.length)return[];let[s,a]=[n[i],n[(i+1)%n.length]],c=Math.hypot(a[0]-s[0],a[1]-s[1])||1,[l,u]=[(a[0]-s[0])/c,(a[1]-s[1])/c];return o.map(d=>{let[h,f]=t.toScreen([s[0]+l*d,s[1]+u*d]);return T`<line class="nf-split-mark" x1=${h-u*7} y1=${f+l*7} x2=${h+u*7} y2=${f-l*7} />`})});return T`${r}`}function a_(t,e,n){let r=e.points,[o,i]=t.toScreen(Me(r)),s=(c,l,u)=>{let[[d,h],[f,p]]=[t.toScreen(c),t.toScreen(l)],[_,m]=[(d+f)/2,(h+p)/2],b=Math.hypot(f-d,p-h),[v,w]=[-(p-h),f-d],k=Math.hypot(v,w)||1;return[v,w]=[v/k,w/k],v*(_-o)+w*(m-i)<0&&([v,w]=[-v,-w]),T`${b>50?T`<text class="nf-dim" x=${_+v*16} y=${m+w*16+4}>${ge(t.host.hass,Math.hypot(l[0]-c[0],l[1]-c[1]))}</text>`:y}
      ${b>36?T`<g data-mid=${u} class="nf-mid"><circle cx=${_} cy=${m} r="14" class="nf-hit" /><circle cx=${_} cy=${m} r="6" /><path d="M${_-3} ${m}h6M${_} ${m-3}v6" /></g>`:y}`},a=(c,l)=>{let[u,d]=t.toScreen(c);return T`<g data-vertex=${l} class=${l===n?"nf-vertex nf-vertex-sel":"nf-vertex"}>${No(u,d)}</g><text class="nf-vertex-no" x=${u+9} y=${d-9}>${l+1}</text>`};return T`<g>${r.map((c,l)=>s(c,r[(l+1)%r.length],l))}${r.map(a)}</g>`}function l_(t,e){let n=e.rooms.flatMap(r=>{if(r.points.length<3)return[];let[o,i]=Me(r.points);return r.points.map((s,a)=>{let c=r.points[(a+1)%r.points.length],l=Math.hypot(c[0]-s[0],c[1]-s[1]);if(l<.4)return y;let u=[(s[0]+c[0])/2,(s[1]+c[1])/2],d=Math.hypot(o-u[0],i-u[1])||1,h=Math.min(.35,d/2),f=[u[0]+(o-u[0])/d*h,u[1]+(i-u[1])/d*h],[p,_]=t.toScreen(f),m=Math.atan2(c[1]-s[1],c[0]-s[0])*180/Math.PI;return m>90&&(m-=180),m<-90&&(m+=180),T`<text class="nf-dim" x=${p} y=${_} transform=${`rotate(${m.toFixed(1)} ${p} ${_})`} text-anchor="middle" dominant-baseline="middle">${ge(t.host.hass,l)}</text>`})});return T`<g pointer-events="none">${n}</g>`}function c_(t,e,n){let r=t.t;return g`<section>
    <h3>✎ ${r("note")}</h3>
    <div class="nf-form">
      <label class="nf-field nf-wide"
        >${r("note_text")}
        <textarea rows="4" maxlength="500" .value=${e.text} ?disabled=${!t.admin} placeholder=${r("note_placeholder")} @change=${o=>n.patch({text:o.target.value.trim()})}></textarea>
      </label>
      <label class="nf-field"
        >${r("note_due")}
        <input type="date" .value=${e.due??""} ?disabled=${!t.admin} @change=${o=>n.patch({due:o.target.value||null})} />
      </label>
      ${gi(e)?g`<p class="nf-sub nf-warn nf-wide">${r("note_is_due")}</p>`:R(r("note_due_hint"),"nf-wide")}
      ${F(t,r("note_repeat"),e.repeat_months??0,o=>n.patch({repeat_months:o>=1?Math.min(120,Math.round(o)):null}),1,0)}
      ${e.last_done?g`<p class="nf-sub nf-wide">${r("note_last_done",{d:e.last_done})}</p>`:y}
      ${R(r("note_repeat_hint"),"nf-wide")}
      ${F(t,r("x"),e.x,o=>n.patch({x:o}))} ${F(t,r("z"),e.z,o=>n.patch({z:o}))}
      ${F(t,r("note_height"),e.y??bd,o=>n.patch({y:Math.max(0,Math.min(20,Math.round(o*100)/100))}),.1,0)}
      ${R(r("note_height_hint"),"nf-wide")}
      ${$x(t,e,n)}
    </div>
    ${J(g`<button class="nf-btn nf-danger" ?disabled=${!t.admin} @click=${()=>n.remove()}>${r("delete")}</button>`)}
  </section>`}function $x(t,e,n){let r=t.t,o=!!e.photo?.startsWith("image:"),i=async s=>{let a=s.target,c=a.files?.[0];if(a.value="",!c||!t.hass)return;let{data:l}=await pr(c),u=C("img");await jt(t.hass,u,l),n.patch({photo:`image:${u}`})};return g`${t.admin?g`<label class="nf-btn nf-wide nf-upload">📷 ${r(o?"picture_replace":"note_photo_upload")}<input type="file" accept="image/*" hidden @change=${i} /></label>`:y}
    ${o?g`<p class="nf-sub nf-wide">${r("picture_stored")} <button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>n.patch({photo:null})}>${r("delete")}</button></p>`:U(t,r("picture_url"),e.photo??"",s=>n.patch({photo:s.trim()||null}),{wide:!0,placeholder:"/local/valve.jpg"})}
    ${R(r("note_photo_hint"),"nf-wide")}`}function u_(t,e,n){let r=t.t,o=!!e?.end;return g`<section>
    <h3>${r("tool_ruler")}</h3>
    ${o?y:g`<p class="nf-note">${r(e?"ruler_wait_end":"ruler_wait_start")}</p>`}
    ${o?g`<p class="nf-h3row"><strong>${r("ruler_length")}</strong><strong>${ge(t.hass,Wo(e.start,e.end))}</strong></p>`:y}
    <p class="nf-note">${r("ruler_hint")}</p>
    <button class="nf-btn" ?disabled=${!e} @click=${n}>${r("ruler_clear")}</button>
  </section>`}function Sx(t,e,n,r){let o=$e(e,n.rooms,n.walls??[]);if(!o)return null;let{room:i,edge:s}=o,a=mt(r,e,o),c=Qe(i,s,e.offset-e.width/2),l=Qe(i,s,e.offset+e.width/2),u=[(l[0]-c[0])/(e.width||1),(l[1]-c[1])/(e.width||1)],d=pe(i.points)>=0?1:-1,h=[-u[1]*d,u[0]*d],f=[.06,.06],p=[.06,.06];if(a){let _=a.wall.free||a.wall.roomLeft===i.id;f=_?[a.wall.left,a.wall.right]:[a.wall.right,a.wall.left],[p[0],p[1]]=f;for(let{band:m}of Li(r,a.wall,a.s-e.width/2,a.s+e.width/2)){let[b,v]=_?[m[1],-m[0]]:[-m[0],m[1]];p[0]=Math.max(p[0],b),p[1]=Math.max(p[1],v)}}return{room:i,edge:s,p0:c,p1:l,inward:h,direction:d,across:f,gap:p,exterior:a?.wall.exterior??!1,at:(_,m)=>t.toScreen([_[0]+h[0]*m,_[1]+h[1]*m])}}var Nt=(t,e,n="")=>T`<line class=${n} x1=${t[0]} y1=${t[1]} x2=${e[0]} y2=${e[1]} />`;function Mx(t,e){let n=t.across[0]-.04,r=t.across[0]+Math.min(2,e.height),[o,i,s,a]=[t.at(t.p0,n),t.at(t.p1,n),t.at(t.p0,r),t.at(t.p1,r)];return T`${Nt(o,i)}<path class="nf-open-track" d="M${o[0]} ${o[1]}L${s[0]} ${s[1]}M${i[0]} ${i[1]}L${a[0]} ${a[1]}" />`}function Ex(t,e,n){let r=n.swing==="out",o=r?-e.across[1]:e.across[0],i=(e.across[0]-e.across[1])/2,s=n.hinge==="left"==e.direction>0,a=pt(n,e.exterior),c=n.leaves===2,[l,u]=[e.p0,e.p1],d=[],h=Gd(n.width,a,s,n);if(h){let k=x=>x<=.02?e.p0:x>=n.width-.02?e.p1:Qe(e.room,e.edge,n.offset-n.width/2+x);[l,u]=[k(h.x0),k(h.x1)],d=h.panels.map(([x,S])=>[k(x),k(S)])}let f=Math.hypot(u[0]-l[0],u[1]-l[1]),p=Nr(f,s,n),_=f>0?p/f:.5,m=[l[0]+(u[0]-l[0])*_,l[1]+(u[1]-l[1])*_],b=d.map(([k,x])=>T`${Nt(e.at(k,i+.035),e.at(x,i+.035),"nf-open-pane")}${Nt(e.at(k,i-.035),e.at(x,i-.035),"nf-open-pane")}`),v=(k,x,S)=>{let[$,E]=e.at(k,o),[z,A]=e.at(x,o),P=e.at(k,o+(r?-S:S)),L=S*t.scale,V=(P[0]-$)*(A-E)-(P[1]-E)*(z-$)>0?1:0;return T`<path d="M${$} ${E}L${P[0]} ${P[1]}A${L} ${L} 0 0 ${V} ${z} ${A}" />`},w;return a==="passage"?w=Nt(e.at(e.p0,i),e.at(e.p1,i),"nf-open-passage"):a==="sliding"?w=Nt(e.at(l,o),e.at(u,o)):c?w=T`${v(l,m,p)}${v(u,m,f-p)}`:w=s?v(l,u,f):v(u,l,f),T`${b}${w}`}function Rx(t,e){let n=(t.across[0]-t.across[1])/2;if(e.opens==="slide"){let s=e.leaves===2?4:2,a=l=>[t.p0[0]+(t.p1[0]-t.p0[0])*l,t.p0[1]+(t.p1[1]-t.p0[1])*l],c=Array.from({length:s},(l,u)=>{let d=e.leaves===2?u===1||u===2?.035:-.035:u===0?.035:-.035;return Nt(t.at(a(Math.max(0,u/s-.03)),n+d),t.at(a(Math.min(1,(u+1)/s+.03)),n+d))});return T`${c}`}let r=Nr(1,e.hinge==="left"==t.direction>0,e),o=[t.p0[0]+(t.p1[0]-t.p0[0])*r,t.p0[1]+(t.p1[1]-t.p0[1])*r],i=e.leaves===2?Nt(t.at(o,t.across[0]),t.at(o,-t.across[1])):y;return T`${Nt(t.at(t.p0,n+.035),t.at(t.p1,n+.035))}${Nt(t.at(t.p0,n-.035),t.at(t.p1,n-.035))}${i}`}function d_(t,e,n,r){let o=e.openings.find(s=>s.id===r)?.front??null,i=s=>{let a=Sx(t,s,e,n);if(!a)return y;let c=[a.at(a.p0,a.gap[0]+.01),a.at(a.p1,a.gap[0]+.01),a.at(a.p1,-a.gap[1]-.01),a.at(a.p0,-a.gap[1]-.01)],l=s.type==="door"&&Fa(pt(s,a.exterior)),u=s.id===r||!!s.front&&s.front===o,d=`nf-open nf-open-${s.type}${l?" nf-open-front":""}${u?" nf-open-sel":""}`,h=s.type==="garage"?Mx(a,s):s.type==="door"?Ex(t,a,s):Rx(a,s);return T`<g data-opening=${s.id} class=${d}><polygon class="nf-open-gap" points=${c.map(f=>f.join(",")).join(" ")} />${h}</g>`};return T`<g>${e.openings.map(i)}</g>`}var h_=t=>Math.round(t*1e3)/1e3,f_=t=>Math.round(t*100)/100;function mr(t,e){let n=[...t??[]].slice(0,e);for(;n.length<e;)n.push(null);return n}var Cs=t=>t.every(e=>e===null);function Bo(t,e){let[n,r]=[t.points[e],t.points[(e+1)%t.points.length]];return Math.hypot(r[0]-n[0],r[1]-n[1])}function Oc(t,e,n){let r=mr(t.wall_heights,t.points.length);r[e]=n,t.wall_heights=Cs(r)?void 0:r,Ws(t,e,null)}function Ws(t,e,n){if(n===null&&!t.wall_slopes)return;let r=mr(t.wall_slopes,t.points.length);r[e]=n,t.wall_slopes=Cs(r)?void 0:r}function p_(t,e,n,r){let[o,i]=[n,r].map(a=>Math.min(30,Math.max(.05,h_(a)))),s=mr(t.wall_heights,t.points.length);s[e]=o,t.wall_heights=s,Ws(t,e,i)}function m_(t,e,n){let r=t.wall_heights?.[e];Ws(t,e,null),typeof r=="number"&&r>=n-.005&&Oc(t,e,null)}function g_(t,e,n,r,o){let i=mr(t.wall_heights,t.points.length),s=i[e],a=Array.isArray(s)?[...s]:new Array(o).fill(typeof s=="number"?s:null);for(;a.length<o;)a.push(null);a[n]=r,i[e]=a.every(c=>c===a[0])?a[0]:a,t.wall_heights=Cs(i)?void 0:i,Ws(t,e,null)}function __(t,e,n,r){let o=Bo(t,e),i=n===void 0?0:r[n],s=n===void 0?o:r[n+1]??o;if(s-i<.4)return!1;let a=f_((i+s)/2),c=mr(t.wall_splits,t.points.length);c[e]=[...c[e]??[],a].sort((u,d)=>u-d),t.wall_splits=c;let l=t.wall_heights?.[e];return Array.isArray(l)&&l.splice((n??0)+1,0,l[n??0]??null),!0}function b_(t,e,n,r,o){let i=Bo(t,e),s=o.filter(u=>Math.abs(u-n)>.001&&u>0),a=Math.max(.1,Math.min(i-.1,f_(r)));s.some(u=>Math.abs(u-a)<.1)&&(a=n);let c=t.wall_splits?.[e];if(!c)return;let l=c.findIndex(u=>Math.abs(u-n)<.001);l>=0&&(c[l]=a),c.sort((u,d)=>u-d)}function y_(t,e,n,r){let o=t.wall_splits;if(!o?.[e])return;let i=o[e].filter(a=>Math.abs(a-n)>.001);o[e]=i.length>0?i:null,o.every(a=>!a)&&(t.wall_splits=void 0);let s=t.wall_heights?.[e];Array.isArray(s)&&(s.splice(r,1),s.every(a=>a===s[0])&&(t.wall_heights[e]=s[0]??null))}function w_(t,e,n,r,o=1){let i=mr(t.wall_thickness,t.points.length);if(r===void 0||o<2)i[e]=n;else{let s=i[e],a=Array.isArray(s)?[...s]:new Array(o).fill(typeof s=="number"?s:null);for(;a.length<o;)a.push(null);a[r]=n,i[e]=a.every(c=>c===a[0])?a[0]:a}t.wall_thickness=Cs(i)?void 0:i}function v_(t,e){let n=Math.min(1.5,Math.max(.02,h_(t)));return Math.abs(n-e)<5e-4?null:n}var k_=.005,x_=(t,e)=>`room:${t.id}:${e}`;function $_(t,e,n){let r=t.t,o=e.ceiling??t.floor.height,i=e.points.length,{wall_exterior:s,wall_interior:a}=t.doc.settings,c=l=>{let u=e.wall_heights?.[l]??null,d=n.partsOf(e,l);return(d.length>1?d.map((f,p)=>p):[void 0]).map(f=>{let p=Array.isArray(u)?u[f??0]??null:u,_=e.wall_thickness?.[l]??null,m=Array.isArray(_)?_[f??0]??null:_,b=f===void 0?Bo(e,l):(d[f+1]??Bo(e,l))-d[f],v=P=>n.setHeight(e,l,f,P),w=n.isOuter(e,l)?s:a,k=`${r("wall_n",{a:l+1,b:(l+1)%i+1})}${f===void 0?"":` \xB7 ${r("wall_part",{n:f+1})}`}`,x=f!==void 0&&f>0&&(e.wall_splits?.[l]??[]).some(P=>Math.abs(P-d[f])<.001),S=e.wall_slopes?.[l],$=f===void 0&&typeof S=="number"&&typeof u=="number",E=p??o,z=()=>n.light(l),A=()=>n.light(null);return g`<div class="nf-edge-height${l===n.lit?" nf-edge-on":""}${p!==null?" nf-edge-low":""}" @mouseenter=${z} @mouseleave=${A} @focusin=${z} @focusout=${A}>
        <span><b>${k}</b><br /><span class="nf-muted">${ge(t.hass,b)}</span></span>
        ${p===0?g`<span class="nf-muted">${r("wall_none")}</span>`:$?g`<span class="nf-wide nf-split-row" title=${r("wall_slope_hint")}
                >${F(t,r("wall_slope_start"),u,P=>n.setSlope(e,l,P,S),.05,.05)}
                ${F(t,r("wall_slope_end"),S,P=>n.setSlope(e,l,u,P),.05,.05)}</span
              >`:F(t,r("wall_height"),E,P=>v(P>=o-k_?null:Math.max(.05,P)),.05,.05)}
        ${t.admin&&$?g`<button class="nf-btn" title=${r("wall_slope_off")} @click=${()=>n.clearSlope(e,l)}>▭</button>`:y}
        ${t.admin&&p!==null&&!$?g`<button class="nf-btn" title=${r("wall_height_full")} @click=${()=>v(null)}>↥</button>`:y}
        ${t.admin&&f===void 0&&p!==0&&!$?g`<button class="nf-btn" title=${r("wall_slope_hint")} @click=${()=>n.setSlope(e,l,E,E>=o-k_?E+1:o)}>∠ ${r("wall_slope")}</button>`:y}
        ${t.admin&&p!==0?g`<button class="nf-btn" title=${r("wall_none_hint")} @click=${()=>v(0)}>${r("wall_none")}</button>`:y}
        ${t.admin&&b>=.4?g`<button class="nf-btn" title=${r("wall_split_hint")} @click=${()=>n.cut(e,l,f)}>✂</button>`:y}
        ${f===void 0&&b>=.4?Ss(t,x_(e,l),n.arc):y}
        ${(f===void 0||f===0)&&p!==0?g`<button class="nf-btn" title=${r("wall_view_hint")} @click=${()=>n.openWall(e,l)}>▣ ${r("wall_view")}</button>`:y}
        ${p!==0?g`<span class="nf-wide nf-split-row" title=${r("wall_thickness_hint")}
              >${F(t,r("edge_thickness"),m??w,P=>n.setThickness(e,l,v_(P,w),f,d.length),.01,.02)}
              ${t.admin&&m!=null?g`<button class="nf-btn" title=${r("wall_thickness_reset")} @click=${()=>n.setThickness(e,l,null,f,d.length)}>↺</button>`:y}</span
            >`:y}
        ${f===void 0?Ms(t,x_(e,l),n.arc):y}
        ${x?g`<span class="nf-wide nf-split-row"
              >${F(t,r("wall_split_at"),d[f],P=>n.moveCut(e,l,d[f],P),.05,.1)}
              ${t.admin?g`<button class="nf-btn" title=${r("wall_join_hint")} @click=${()=>n.join(e,l,d[f],f)}>⨉</button>`:y}</span
            >`:y}
      </div>`})};return g`<div class="nf-edge-box">
    <h4>${r("wall_heights")}</h4>
    ${e.points.flatMap((l,u)=>c(u))} ${R(r("room_wall_hint"))}
  </div>`}function S_(t,e,n){let r=e.color_entity&&e.color_entity!=="none"?e.color_entity:n;return r?t.states[r]:void 0}var Dc=["none","rainbow","pulse","flicker"];function Vs(t,e,n,r){let o=e.effect_animations??{},i=Yd(),s=l=>Dc.includes(l)||i.includes(l),a=[...new Set([...Object.keys(o),...Array.isArray(n)?n.filter(l=>typeof l=="string"):[]])],c=(l,u,d,h=!1)=>{let f=Object.prototype.hasOwnProperty.call(o,l),p=Array.from(l).length,_=h&&f?"light_effect_exists":u!==""&&(p<1||p>255)?"light_effect_name_limit":u!==""&&!f&&Object.keys(o).length>=100?"light_effect_count_limit":void 0;if(d.setCustomValidity?.(_?t.t(_):""),_){let b=d.closest?.("details")?.querySelector("[data-effect-feedback]");return b&&(b.textContent=t.t(_)),d.reportValidity?.(),h||(d.value=f?o[l]:""),!1}let m={...o};return u===""?delete m[l]:Object.defineProperty(m,l,{value:u,enumerable:!0,configurable:!0,writable:!0}),r({effect_animations:m}),!0};return g`<details class="nf-wide">
    <summary>${t.t("light_effects")}</summary>
    <p class="nf-sub">${t.t("light_effects_hint")}</p>
    <label class="nf-check"><input type="checkbox" .checked=${e.animations_enabled!==!1} ?disabled=${!t.admin}
      @change=${l=>r({animations_enabled:l.target.checked})} />${t.t("light_effects_enabled")}</label>
    ${a.map(l=>g`<label class="nf-field nf-wide">${l}
      <select ?disabled=${!t.admin} @change=${u=>{let d=u.target;c(l,d.value,d)}}>
        <option value="" ?selected=${!Object.prototype.hasOwnProperty.call(o,l)}>${t.t("light_effect_unmapped")}</option>
        ${Object.prototype.hasOwnProperty.call(o,l)&&!s(o[l])?g`<option selected value=${o[l]}>${o[l]} (${t.t("light_effect_unmapped")})</option>`:y}
        ${Dc.map(u=>g`<option value=${u} ?selected=${Object.prototype.hasOwnProperty.call(o,l)&&o[l]===u}>${t.t(`light_animation_${u}`)}</option>`)}
        ${i.map(u=>g`<option value=${u} ?selected=${Object.prototype.hasOwnProperty.call(o,l)&&o[l]===u}>${u} (${t.t("plugin")})</option>`)}
      </select></label>`)}
    <label class="nf-field nf-wide">${t.t("light_effect_add")}<input type="text" ?disabled=${!t.admin} placeholder="Regenbogen"
      @input=${l=>l.target.setCustomValidity("")}
      @change=${l=>{let u=l.target;c(u.value,"none",u,!0)&&(u.value="")}} /></label>
    <p class="nf-sub" data-effect-feedback role="status" aria-live="polite">${t.t("light_effect_name_limit")} ${t.t("light_effect_count_limit")}</p>
  </details>`}function Ns(t,e,n,r){let o=t.t,i=[["",o("furn_on_effect_none")],["pulse",o("furn_on_effect_pulse")],["flicker",o("furn_on_effect_flicker")],["rainbow",o("furn_on_effect_rainbow")]];return g`${de(t,o("furn_on_color"),e.on_color??null,n,s=>r({on_color:s}))}
    ${D(t,o("furn_on_effect"),e.on_effect??"",i,s=>r({on_effect:s||null}))}`}var Ax=/speaker|sound|subwoofer|receiver|smart_|display|tv|media|turntable|projector|console/;function Fx(t,e,n){let r=ee(e),o=t.hass?.language??"en",i=[...vi.map(a=>({type:a,label:t.t(`furn_${a}`)})),...n.flatMap(a=>a.items.map(c=>({type:we(a.id,c.id),label:`${at(c,we(a.id,c.id),o)} \xB7 ${Ue(a,o)}`})))],s=a=>r==="light"?ue(a):r==="climate"?a==="radiator"||gn(a):e.startsWith("vacuum.")?a==="robot_vacuum"||It(a)&&a.endsWith(":robot_vacuum"):r==="media"?Yn(a)||Zt(a)&&Ax.test(a):Zt(a)&&!ue(a);return i.filter(a=>s(a.type)).sort((a,c)=>a.label.localeCompare(c.label))}function zx(t,e,n){if(!t.admin)return y;let r=Fx(t,e.entity_id,n.packs);return r.length===0?y:g`<label class="nf-field nf-wide" title=${t.t("as_furniture_hint")}
    >${t.t("as_furniture")}
    <select @change=${o=>o.target.value&&n.asFurniture(e,o.target.value)}>
      <option value="" selected>${t.t("as_furniture_pick")}</option>
      ${r.map(o=>g`<option value=${o.type}>${o.label}</option>`)}
    </select>
  </label>`}function Tx(t,e,n){let r=t.hass?.language??"en";return Jd(e.entity_id,t.hass?.states[e.entity_id]).map(({pluginId:o,name:i,settings:s})=>{let a=Oa(s,e.plugin?.[o]),c=(u,d)=>n({plugin:{...e.plugin??{},[o]:{...e.plugin?.[o]??{},[u]:d}}}),l=s.map(u=>{let d=Ri(u.label,r),h=u.hint?Ri(u.hint,r):void 0;if(u.type==="boolean")return O(t,d,a[u.key]===!0,p=>c(u.key,p),{title:h});if(u.type==="select"){let p=(u.options??[]).map(([_,m])=>[_,Ri(m,r)]);return D(t,d,String(a[u.key]),p,_=>c(u.key,_),{wide:!0,title:h})}if(u.type==="entity"){let p=H(t.hass,_=>!u.domains?.length||u.domains.includes(_.split(".")[0]));return I(t,d,String(a[u.key])||null,void 0,p,_=>c(u.key,_&&_!=="none"?_:""))}let f=p=>Math.min(u.max??1/0,Math.max(u.min??-1/0,p));return F(t,d,Number(a[u.key]),p=>c(u.key,f(p)),u.step??1,u.min)});return g`<h4 class="nf-lib-head nf-wide">🔌 ${i}</h4>${l}`})}function Lc(t,e,n){let r=t.t,o=ee(e.entity_id)??(t.hass?Je(t.hass,e.entity_id):null),i=o==="light",s=!!o&&!i&&(o!=="sensor"||di(t.hass?.states[e.entity_id])),a=e.mount??"ceiling",c=o?hi(o,t.floor?xt(t.floor,e.x,e.z):2.5,i?a:null):1,l=f=>n.update(f),u=sr(t,e.entity_id,e.icon),d=f=>l({mount:f,y:null}),h=["ceiling","floor","table","wall"].map(f=>[f,r(`lamp_${f}`)]);return g`<section>
    <div class="nf-h3row"><h3>${r("device")}</h3>${n.lockButton}</div>
    <p class="nf-dev-title">
      ${u?g`<ha-icon class="nf-dev-icon" .icon=${u}></ha-icon>`:g`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${o?an(o):""} /></svg>`}
      ${G(t.hass,e.entity_id)}
    </p>
    <div class="nf-form">
      ${i?g`${D(t,r("lamp_mount"),a,h,d,{wide:!0})}${Rn(t,e.glow_scale,f=>l({glow_scale:f}))}${es(t,e.light_kelvin,f=>l({light_kelvin:f}))}`:y}
      ${i?Vs(t,e,t.hass?.states[e.entity_id]?.attributes.effect_list,l):y}
      ${e.entity_id.startsWith("media_player.")?Rn(t,e.sound_rings,f=>l({sound_rings:f}),{label:"sound_rings",hint:"sound_rings_hint",lowest:0}):y}
      ${F(t,r("x"),e.x,f=>l({x:f}))} ${F(t,r("z"),e.z,f=>l({z:f}))}
      ${F(t,r("marker_height"),e.y??c,f=>l({y:Math.max(0,f)}),.05,0)}
      ${F(t,r("rotation"),e.rotation??0,f=>l({rotation:(f%360+360)%360}),1)}
      ${i?O(t,r("device_simple"),!!e.simple,f=>l({simple:f||void 0}),{title:r("device_simple_hint")}):y}
      ${o&&Ju.has(o)?O(t,r("device_confirm"),!!e.confirm,f=>l({confirm:f}),{title:r("device_confirm_hint")}):y}
      ${O(t,r("device_outside"),!!e.outside,f=>l({outside:f||void 0}),{title:r("device_outside_hint")})}
      ${ar(t,e.marker??null,f=>l({marker:f}))}
      ${s?g`${Ns(t,e,"#ffa726",l)}${R(r("device_on_hint"),"nf-wide")}`:y}
      ${lr(t,e.pin_offset,f=>l({pin_offset:f}))}
      ${U(t,r("device_name"),e.name??"",f=>l({name:f||null}),{wide:!0,maxlength:60,title:r("device_name_hint"),placeholder:G(t.hass,e.entity_id)})}
      ${e.name?O(t,r("show_name"),!!e.show_name,f=>l({show_name:f||void 0})):y}
      ${Wt(t,e.icon,f=>l({icon:f}))}
      ${Tx(t,e,l)}
    </div>
    ${t.admin?g`<div class="nf-actions">
          <button class="nf-btn" @click=${()=>n.centre()}>${r("device_centre")}</button>
          ${e.y!==null?g`<button class="nf-btn" @click=${()=>l({y:null})}>${r("height_auto")}</button>`:y}
          ${zx(t,e,n)}
          <button class="nf-btn nf-danger" @click=${()=>n.remove()}>${r("devices_remove")}</button>
        </div>`:y}
  </section>`}var M_=Mn(class extends rn{constructor(){super(...arguments),this.key=y}render(t,e){return this.key=t,e}update(t,[e,n]){return e!==this.key&&(Rf(t),this.key=e),n}});var Ln=t=>`/api/nextfloor/mesh/${encodeURIComponent(t)}`,E_="/api/nextfloor/meshes";function R_(t,e=Date.now()){return`own_${t.replace(/\.[^.]*$/,"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,24).replace(/_+$/,"")||"model"}_${e.toString(36).slice(-6)}`}function A_(t,e){if(Math.max(...t)>10)return null;let n=i=>Math.max(.05,Math.round(i*100)/100),[r,o]=e%2?[t[2],t[0]]:[t[0],t[2]];return[n(r),n(o),n(t[1])]}var gr=12*1024*1024;function F_(t,e){let n=new Map;for(let r of t)for(let o of r.items){if(!o.mesh)continue;let i=n.get(o.mesh)??[];n.set(o.mesh,[...i,`${at(o,we(r.id,o.id),e)} \xB7 ${Ue(r,e)}`])}return[...n].map(([r,o])=>({id:r,items:o})).sort((r,o)=>r.items[0].localeCompare(o.items[0]))}function _r(t){return t<1024*1024?`${Math.max(1,Math.round(t/1024))} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function Hc(t){return t===201||t===200||t===204?null:t===401||t===403?"forbidden":t===413?"too_large":t===400?"not_glb":t===404?"bad_id":"other"}var Px=40,Ix=(t=gr)=>Math.floor(t*.8/Px),Cc=[{key:"light",triangles:3e4},{key:"normal",triangles:8e4},{key:"fine",triangles:15e4}];function z_(t){return Math.min(Cc.find(e=>e.key===t).triangles,Ix())}var Wc=class extends oe{static properties={hass:{attribute:!1},packs:{attribute:!1},own:{attribute:!1},current:{attribute:!1},_ids:{state:!0},_present:{state:!0},_draft:{state:!0},_busy:{state:!0},_message:{state:!0}};checked=new Set;run=0;constructor(){super(),this._present={},this._draft=null,this._busy=!1,this._message=null,this.own=!1,this.current=null,this._ids=null}t(e,n){return Se(this.hass,e,n)}get slots(){return F_(this.packs??[],this.hass?.language??"en")}willUpdate(){if(this.own){this._ids===null&&this.hass?.fetchWithAuth&&(this._ids=[],this.hass.fetchWithAuth(E_).then(e=>e.ok?e.json():{meshes:[]}).then(e=>this._ids=e.meshes??[],()=>{}));return}for(let e of this.slots)this.checked.has(e.id)||!this.hass?.fetchWithAuth||(this.checked.add(e.id),this.askPresence(e.id))}async askPresence(e){let n=await this.hass.fetchWithAuth(Ln(e),{method:"HEAD"}).catch(()=>null),r=n&&n.status!==405?n.ok:await this.hass.fetchWithAuth(Ln(e)).then(o=>o.ok,()=>!1);this._present={...this._present,[e]:r?"yes":"no"}}async chooseLibraryModel(e){if(e){this._message=null,this._busy=!0;try{let n=await e.arrayBuffer(),o=await(await Rt()).inspectModel(n),i=e.name.replace(/\.[^.]+$/,"").trim()||"3D-Modell",s=i.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"").slice(0,24)||"item",a=Date.now().toString(36).slice(-6),c=`lib_${s}_${a}`.slice(0,48),l=[Math.max(.05,Math.round(o.size[0]*100)/100),Math.max(.05,Math.round(o.size[2]*100)/100),Math.max(.05,Math.round(o.size[1]*100)/100)];this._draft={slot:{id:c,items:[i]},isNewLibraryItem:!0,customName:i,customSize:l,fileName:e.name,data:n,info:o,turns:0,paint:o.paint,detail:"normal",colour:"#8b7355",result:null},await this.refresh()}catch(n){this._message={ok:!1,text:String(n?.message??n)}}finally{this._busy=!1}}}async choose(e,n){if(n){this._message=null,this._busy=!0;try{let r=await n.arrayBuffer(),i=await(await Rt()).inspectModel(r);this._draft={slot:e,fileName:n.name,data:r,info:i,turns:0,paint:i.paint,detail:"normal",colour:"#1d5bd6",result:null},await this.refresh()}catch(r){this._draft=null,this._message={ok:!1,text:this.readError(r)}}finally{this._busy=!1}}}readError(e){let r=`model_error_${e?.reason}`,o=this.t(r);return o===r?this.t("model_error_unreadable",{detail:String(e?.message??e)}):o}async refresh(){let e=this._draft;if(!e)return;let n=++this.run;this._busy=!0;try{let r=await Rt(),{glb:o,triangles:i}=await r.prepareModel(e.data,{turns:e.turns,paint:e.paint,maxTriangles:z_(e.detail)}),s=await r.previewModel(o,e.colour);n===this.run&&this._draft===e&&(this._draft={...e,result:{glb:o,triangles:i,picture:s}})}catch(r){n===this.run&&(this._message={ok:!1,text:this.readError(r)})}finally{n===this.run&&(this._busy=!1)}}change(e){this._draft&&(this._draft={...this._draft,...e},this.refresh())}turn(e){this._draft&&this.change({turns:(this._draft.turns+e+4)%4})}togglePaint(e,n){if(!this._draft)return;let r=this._draft.paint.filter(o=>o!==e);this.change({paint:n?[...r,e]:r})}async upload(){let e=this._draft;if(!(!e?.result||!this.hass?.fetchWithAuth)){if(e.result.glb.byteLength>gr){this._message={ok:!1,text:this.t("model_error_too_large",{max:_r(gr)})};return}this._busy=!0;try{let n=await this.hass.fetchWithAuth(Ln(e.slot.id),{method:"POST",body:e.result.glb}),r=Hc(n.status);if(r){this._message={ok:!1,text:this.t(`model_upload_${r}`,{max:_r(gr)})};return}if(this._present={...this._present,[e.slot.id]:"yes"},this.own&&(this._ids=[...new Set([...this._ids??[],e.slot.id])].sort(),this.picked3d(e.slot.id,A_(e.info.size,e.turns))),e.isNewLibraryItem){let o=(this.packs??[]).find(u=>u.id==="custom.library"),i=o?.items??[],s=(e.customName||e.slot.items[0]).slice(0,80),a=e.customSize??[1,1,1],c={id:e.slot.id,name:{en:s,sv:s,de:s},size:a,mesh:e.slot.id,parts:[{shape:"box",x:0,z:0,w:1,d:1,y:0,h:1,color:"body"}]},l={format:"nfpack",version:1,id:"custom.library",name:"Egna 3D-m\xF6bler",publisher:"Custom",release:Math.max(1,(o?.release??0)+1),items:[...i,c]};await mn(this.hass,JSON.stringify(l)),this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0}))}this._message={ok:!0,text:this.t("model_uploaded",{id:e.slot.id,size:_r(e.result.glb.byteLength)})},this._draft=null}catch(n){this._message={ok:!1,text:this.t("model_upload_other",{detail:String(n?.message??n)})}}finally{this._busy=!1}}}picked3d(e,n){this.dispatchEvent(new CustomEvent("model-picked",{detail:{id:e,size:n},bubbles:!0,composed:!0}))}chooseOwn(e){let n=e.target,r=n.files?.[0];n.value="",r&&this.choose({id:R_(r.name),items:[r.name.replace(/\.[^.]+$/,"")]},r)}renderOwn(){let e=[...new Set([...this._ids??[],...this.current?[this.current]:[]])];return g`<div class="nf-own">
      <label class="nf-field"
        >${this.t("furn_own_model_pick")}
        <select @change=${n=>this.picked3d(n.target.value||null,null)}>
          <option value="" ?selected=${!this.current}>${this.t("furn_own_model_none")}</option>
          ${e.map(n=>g`<option value=${n} ?selected=${n===this.current}>${n}</option>`)}
        </select>
      </label>
      <div class="nf-actions">
        <label class="nf-btn nf-primary"
          >🧊 ${this.t("furn_own_model_upload")}
          <input type="file" accept=".glb,.gltf,.dae,.obj,.stl,model/gltf-binary,model/gltf+json" hidden @change=${n=>this.chooseOwn(n)} />
        </label>
      </div>
      <small class="nf-sub">${this.t("furn_own_model_hint")}</small>
      ${this._draft?this.editor(this._draft):y}
      ${this._busy&&!this._draft?g`<p class="nf-sub">${this.t("loading")}</p>`:y}
      ${this._message?g`<p class="nf-sub ${this._message.ok?"nf-notice":"nf-pack-error"}">${this._message.text}</p>`:y}
    </div>`}async removeModel(e){if(!this.hass?.fetchWithAuth||!confirm(this.t("model_remove_confirm",{id:e.id})))return;let n=await this.hass.fetchWithAuth(Ln(e.id),{method:"DELETE"}),r=Hc(n.status);this._present={...this._present,[e.id]:r?this._present[e.id]:"no"},this._message=r?{ok:!1,text:this.t(`model_upload_${r}`,{max:_r(gr)})}:{ok:!0,text:this.t("model_removed",{id:e.id})}}row(e){let n=this._present[e.id]??"unknown",r=n==="yes"?this.t("model_present"):n==="no"?this.t("model_missing"):"\u2026";return g`<div class="nf-model">
      <div>
        <b>${e.items[0]}</b>${e.items.length>1?g` <span class="nf-sub">+${e.items.length-1}</span>`:y}
        <span class="nf-sub">${e.id}.glb · <span class="nf-model-${n}">${r}</span></span>
      </div>
      <div class="nf-model-actions">
        <label class="nf-btn nf-primary">
          ${this.t(n==="yes"?"model_replace":"model_add")}
          <input type="file" accept=".glb,.gltf,.dae,.obj,.stl,model/gltf-binary,model/gltf+json" hidden @change=${o=>this.picked(e,o)} />
        </label>
        ${n==="yes"?g`<button class="nf-btn nf-danger" @click=${()=>this.removeModel(e)}>${this.t("model_remove")}</button>`:y}
      </div>
    </div>`}picked(e,n){let r=n.target,o=r.files?.[0];r.value="",this.choose(e,o)}editor(e){let{info:n,result:r}=e,o=n.size.map(i=>i.toFixed(2)).join(" \xD7 ");return g`<section class="nf-model-edit">
      <h4>${e.slot.items[0]}</h4>
      <p class="nf-sub">${e.fileName} · ${this.t("model_info",{triangles:n.triangles.toLocaleString(this.hass?.language),size:o})}</p>
      <div class="nf-model-body">
        <div class="nf-model-picture">${r?g`<img src=${r.picture} alt="" />`:g`<span class="nf-sub">${this.t("loading")}</span>`}</div>
        <div class="nf-model-options">
          ${e.isNewLibraryItem?g`<label class="nf-field">${this.t("furn_name")}<input type="text" maxlength="60" .value=${e.customName??""} @input=${i=>this._draft={...e,customName:i.target.value}} /></label>`:y}
          <div class="nf-field">
            <span>${this.t("model_front")}</span>
            <div class="nf-actions">
              <button class="nf-btn" @click=${()=>this.turn(-1)}>↺ 90°</button>
              <button class="nf-btn" @click=${()=>this.turn(1)}>↻ 90°</button>
            </div>
            <small class="nf-sub">${this.t("model_front_hint")}</small>
          </div>
          <div class="nf-field">
            <span>${this.t("model_paint")}</span>
            ${n.materials.map(i=>g`<label class="nf-check"><input type="checkbox" .checked=${e.paint.includes(i.name)} @change=${s=>this.togglePaint(i.name,s.target.checked)} /> ${i.name}</label>`)}
            <label class="nf-check"><input type="color" .value=${e.colour} @change=${i=>this.change({colour:i.target.value})} /> ${this.t("model_paint_preview")}</label>
          </div>
          <div class="nf-field">
            <span>${this.t("model_detail")}</span>
            <div class="nf-seg">${Cc.map(i=>g`<button aria-pressed=${e.detail===i.key} @click=${()=>this.change({detail:i.key})}>${this.t(`model_detail_${i.key}`)}</button>`)}</div>
            ${r?g`<small class="nf-sub">${this.t("model_result",{triangles:r.triangles.toLocaleString(this.hass?.language),size:_r(r.glb.byteLength)})}</small>`:y}
          </div>
        </div>
      </div>
      <div class="nf-actions">
        <button class="nf-btn nf-primary" ?disabled=${!r||this._busy} @click=${()=>this.upload()}>${this.t("model_upload")}</button>
        <button class="nf-btn" @click=${()=>this._draft=null}>${this.t("cancel")}</button>
      </div>
    </section>`}render(){if(this.own)return this.hass?.user?.is_admin?this.renderOwn():y;let e=this.slots;return e.length===0||!(this.hass?.user?.is_admin??!1)?y:g`<section class="nf-ext-card">
      <h3>${this.t("models")}</h3>
      <p class="nf-sub">${this.t("models_hint")}</p>
      <div class="nf-model">
        <div>
          <b>➕ ${this.t("model_add_library")}</b>
          <span class="nf-sub">${this.t("model_add_library_hint")}</span>
        </div>
        <div class="nf-model-actions">
          <label class="nf-btn nf-primary">
            ${this.t("model_add_library_btn")}
            <input type="file" accept=".glb,.gltf,.dae,.obj,.stl,model/gltf-binary,model/gltf+json" hidden @change=${n=>{let r=n.target,o=r.files?.[0];r.value="",this.chooseLibraryModel(o)}} />
          </label>
        </div>
      </div>
      ${e.map(n=>this.row(n))}
      ${this._draft?this.editor(this._draft):y}
      ${this._busy&&!this._draft?g`<p class="nf-sub">${this.t("loading")}</p>`:y}
      ${this._message?g`<p class="nf-sub ${this._message.ok?"nf-notice":"nf-pack-error"}">${this._message.text}</p>`:y}
      <p class="nf-sub">${this.t("models_licence")}</p>
    </section>`}static styles=[Ce,it,ce`
      :host {
        display: block;
      }
      .nf-sub {
        color: var(--nf-soft);
      }
      .nf-model {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px 12px;
        padding: 8px 0;
        border-top: 1px solid var(--nf-line);
      }
      .nf-model > div:first-child {
        display: grid;
        gap: 2px;
      }
      .nf-model-actions {
        display: flex;
        gap: 8px;
      }
      .nf-model-yes {
        color: #41c46b;
      }
      .nf-model-no {
        color: var(--nf-muted);
      }
      .nf-model-edit {
        margin-top: 10px;
        padding: 12px;
        border: 1px solid var(--nf-line);
        border-radius: 12px;
      }
      .nf-model-body {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
      }
      .nf-model-picture {
        display: grid;
        place-items: center;
        width: 220px;
        height: 220px;
        border-radius: 12px;
        background: var(--nf-chrome-solid);
      }
      .nf-model-picture img {
        width: 220px;
        height: 220px;
      }
      .nf-model-options {
        display: grid;
        flex: 1;
        min-width: 220px;
        gap: 10px;
        align-content: start;
      }
      .nf-field {
        display: grid;
        gap: 4px;
      }
      .nf-own {
        display: grid;
        gap: 8px;
      }
    `]};customElements.get("nf-model-upload")||customElements.define("nf-model-upload",Wc);var T_=(t,e)=>{if(!e.startsWith("binary_sensor."))return!1;let n=t.entities?.[e]?.translation_key;return n?n==="in_game":e.endsWith("_in_game")};var Ko=t=>Number(t);function Bs(t){if(Array.isArray(t)){let[i,s]=[Ko(t[0]),Ko(t[1])];return Number.isFinite(i)&&Number.isFinite(s)?[i,s]:null}if(!t||typeof t!="object")return null;let{x:e,y:n}=t,[r,o]=[Ko(e),Ko(n)];return Number.isFinite(r)&&Number.isFinite(o)?[r,o]:null}function O_(t){return t?Bs(t.charger)??Bs(t.charger_position):null}function Ks(t){if(!t)return null;let e=t.map_x_mm!==void 0&&t.map_y_mm!==void 0?Bs({x:t.map_x_mm,y:t.map_y_mm}):null;return Bs(t.vacuum_position)??e}function Ox(t,e=[]){for(let[n,r]of Object.entries(t.states))if(!(!n.startsWith("camera.")||e.includes(n))&&(Ks(r.attributes)??O_(r.attributes)))return n;for(let[n,r]of Object.entries(t.states))if(n.startsWith("device_tracker.")&&!e.includes(n)&&Ks(r.attributes))return n;return null}var Go=(t,e,n=[])=>e||Ox(t,n);var Vc=(t,e)=>e?[t[0],-t[1]]:t;var D_=5e-4,L_=2,Dx=1.5;function Gs(t,e,n){let r=e?t.states[e]?.attributes:void 0;return{at:Ks(r),dock:O_(r)??n??null}}function H_(t,e,n){return!e||!Ks(t.states[e]?.attributes)?!1:(n?t.states[n]?.state:void 0)==="docked"||t.states[e]?.attributes?.vacuum_status==="docked"}function C_(t,e,n=!1){let r=Math.hypot(e.plan[0]-t.plan[0],e.plan[1]-t.plan[1]),o=Math.hypot(e.grid[0]-t.grid[0],e.grid[1]-t.grid[1]);if(!(o>1e-6)||!(r>=Dx))return{cal:null,reason:"close"};let i=r/o;return i>=D_&&i<=L_?{cal:{a:t.plan,ga:t.grid,b:e.plan,gb:e.grid,mirror:n}}:{cal:null,reason:"scale"}}function W_(t,e){let n=e?t.states[e]?.attributes?.rooms:void 0;if(!n||typeof n!="object")return[];let r=[];for(let o of Object.values(n)){if(!o||typeof o!="object")continue;let i=o,s=typeof i.name=="string"?i.name.trim():"",a=[i.x0,i.y0,i.x1,i.y1].map(Ko);!s||!a.every(Number.isFinite)||r.push({name:s,center:[(a[0]+a[2])/2,(a[1]+a[3])/2]})}return r}var P_=t=>t.toLocaleLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^\p{L}\p{N}]+/gu,"");function Lx(t){let e=t.length,[n,r]=t.reduce((f,p)=>[f[0]+p.seen[0]/e,f[1]+p.seen[1]/e],[0,0]),[o,i]=t.reduce((f,p)=>[f[0]+p.plan[0]/e,f[1]+p.plan[1]/e],[0,0]),[s,a,c]=[0,0,0];for(let f of t){let[p,_]=[f.seen[0]-n,f.seen[1]-r],[m,b]=[f.plan[0]-o,f.plan[1]-i];s+=p*m+_*b,a+=p*b-_*m,c+=p*p+_*_}if(!(c>1e-9))return null;let[l,u]=[s/c,a/c],d=f=>{let[p,_]=[f[0]-n,f[1]-r];return[o+l*p-u*_,i+u*p+l*_]},h=Math.sqrt(t.reduce((f,p)=>f+Math.hypot(d(p.seen)[0]-p.plan[0],d(p.seen)[1]-p.plan[1])**2,0)/e);return{map:d,scale:Math.hypot(l,u),rms:h}}function V_(t,e,n=!1){let r=new Map(e.map(_=>[P_(_.name),_])),o=[],i=new Set;for(let _ of t){let m=P_(_.name),b=r.get(m);if(!b||i.has(m)||_.points.length<3)continue;i.add(m);let v=_.points.map(k=>k[0]),w=_.points.map(k=>k[1]);o.push({name:_.name,plan:[(Math.min(...v)+Math.max(...v))/2,(Math.min(...w)+Math.max(...w))/2],grid:b.center})}let s=o.map(_=>_.name);if(o.length<2)return{cal:null,reason:"rooms",matched:s};let c=(o.length>=3?[!1,!0]:[n]).flatMap(_=>{let m=Lx(o.map(b=>({plan:b.plan,seen:Vc(b.grid,_)})));return m?[{mirror:_,...m}]:[]}).sort((_,m)=>_.rms-m.rms)[0];if(!c)return{cal:null,reason:"rooms",matched:s};if(!(c.scale>=D_&&c.scale<=L_))return{cal:null,reason:"scale",matched:s};let l=Math.max(...o.map(_=>Math.hypot(_.plan[0]-o[0].plan[0],_.plan[1]-o[0].plan[1])));if(!(c.rms<=Math.max(1,l/4)))return{cal:null,reason:"fit",matched:s};let[u,d,h]=[0,1,-1];for(let _=0;_<o.length;_++)for(let m=_+1;m<o.length;m++){let b=Math.hypot(o[_].grid[0]-o[m].grid[0],o[_].grid[1]-o[m].grid[1]);b>h&&([u,d,h]=[_,m,b])}let[f,p]=[o[u].grid,o[d].grid];return{cal:{a:c.map(Vc(f,c.mirror)),ga:f,b:c.map(Vc(p,c.mirror)),gb:p,mirror:c.mirror},matched:s,rms:c.rms}}function N_(t,e){let[n,r]=[(t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2],o=(e.turn??0)*Math.PI/180,[i,s,a]=[Math.cos(o),Math.sin(o),e.grow??1],[c,l]=e.move??[0,0],u=d=>{let[h,f]=[(d[0]-n)*a,(d[1]-r)*a];return[I_(n+h*i-f*s+c),I_(r+h*s+f*i+l)]};return{...t,a:u(t.a),b:u(t.b)}}var I_=t=>Math.round(t*1e3)/1e3;var Hx=/^(binary_sensor|switch|input_boolean|light|fan|person|device_tracker|sensor)\./,vt=t=>t==="none"?null:t;function Bc(t,e,n,r=!1){let o=t.t,i=H(t.hass,l=>Hx.test(l)),s=!!e.state_entity&&e.state_entity!=="none",a=s&&!!e.state_entity2&&e.state_entity2!=="none",c=[["left_right",o("furn_state_left_right")],["top_bottom",o("furn_state_top_bottom")]];return g`${I(t,o("furn_state_entity"),e.state_entity??null,void 0,i,l=>n.update({state_entity:vt(l)}))}
    ${s?I(t,o("furn_state_entity2"),e.state_entity2??null,void 0,i,l=>n.update({state_entity2:vt(l)})):y}
    ${a?D(t,o("furn_state_split"),e.state_split==="top_bottom"?"top_bottom":"left_right",c,l=>n.update({state_split:l})):y}
    ${s||r?Ns(t,e,"#ffb547",l=>n.update(l)):y}
    ${R(o(r&&!s?"furn_on_device_hint":"furn_state_hint"),"nf-wide")}`}function Cx(t,e){let r=Zn(t.type)&&(!It(t.type)||ad(t.type));if(ue(t.type))return{accept:i=>/^(light|switch|input_boolean)\./.test(i),label:"furn_entity_light"};if(t.type==="radiator"||gn(t.type))return{accept:i=>i.startsWith("climate."),label:"furn_entity_climate"};if(r)return{accept:i=>/^(media_player|switch|input_boolean|light)\./.test(i),label:"furn_entity_tv"};if(t.type==="robot_vacuum")return{accept:i=>i.startsWith("vacuum."),label:"furn_entity_vacuum"};if(/:(robot_mower|mower_dock)$/.test(t.type))return{accept:i=>i.startsWith("lawn_mower."),label:"furn_entity_mower"};if(/:(sprinkler|valve_box)$/.test(t.type))return{accept:i=>/^(valve|switch|input_boolean)\./.test(i),label:"furn_entity_water"};let o=!!q(t.type)?.air;return{accept:i=>o&&i.startsWith("light.")||/^(switch|media_player|fan|input_boolean|climate|vacuum|cover|valve)\./.test(i)||di(e?.states[i]),label:"furn_entity"}}function Nc(t,e,n){if(!t.hass)return null;let r=structuredClone(t.doc.floors);for(let o of r)for(let i of o.furniture)i.id===e.id&&(i[n==="fan"?"fan_entity":n]=null);return Pe(t.hass,r).get(e.id)?.[n]??null}var Wx=t=>t==="meter"?"energy_grid":t==="inverter"?"energy_solar_sensor":t==="home_battery"?"energy_battery_sensor":"furn_power",dt=(...t)=>g`<div class="nf-form nf-links">${t}</div>`,B_=t=>Math.max(-1e5,Math.min(1e5,t));async function K_(t,e,n){let r=t.hass?Go(t.hass,e,js(t)):null;if(!t.hass||!r)return{at:null,dock:null};let o=()=>{let s=t.hass?.states[r]?.attributes??{};return`${String(s.render_count??"")}|${JSON.stringify(s.vacuum_position??null)}`},i=o();try{await t.hass.fetchWithAuth?.(`/api/camera_proxy/${r}`)}catch{}for(let s=0;s<8&&o()===i;s++)await new Promise(a=>setTimeout(a,100));return Gs(t.hass,r,n)}function Vx(t,e,n){let r=t.t,o=l=>jo(t,e,N_(n,l)),i=(l,u,d)=>g`<button class="nf-btn" title=${u} aria-label=${u} ?disabled=${!t.admin} @click=${()=>o(d)}>${l}</button>`,[s,a,c]=[r("robot_cal_nudge_move"),r("robot_cal_nudge_turn"),r("robot_cal_nudge_grow")];return g`${R(r("robot_cal_nudge"),"nf-wide")}
    <div class="nf-wide" style="display:flex;flex-wrap:wrap;gap:6px">
      ${i("\u2190",s,{move:[-.1,0]})}${i("\u2192",s,{move:[.1,0]})}${i("\u2191",s,{move:[0,-.1]})}${i("\u2193",s,{move:[0,.1]})}
      ${i("\u27F2",a,{turn:-1})}${i("\u27F3",a,{turn:1})}${i("\u2212",c,{grow:.99})}${i("+",c,{grow:1.01})}
    </div>`}var js=t=>t.doc.floors.flatMap(e=>e.furniture.flatMap(n=>n.type==="robot_vacuum"&&n.map_camera?[n.map_camera]:[]));function jo(t,e,n){t.change(r=>{for(let o of r.floors)for(let i of o.furniture)i.id===e.id&&(i.vacuum_map=n)})}function Nx(t,e){let n=t.t,r=e.vacuum_map??t.doc.settings.vacuum_map??null,o=t.hass?Go(t.hass,e.map_camera,js(t)):null,i=t.hass?Gs(t.hass,o,e.map_dock):{at:null,dock:null},s=!!t.hass&&!Gs(t.hass,o).dock,a=!!t.hass&&H_(t.hass,o,Pe(t.hass,t.doc.floors).get(e.id)?.entity),c=b=>t.change(v=>{v.floors.forEach(w=>w.furniture.forEach(k=>k.id===e.id&&(k.map_dock=b&&[B_(b[0]),B_(b[1])])))}),l=()=>{K_(t,e.map_camera).then(b=>b.at&&c(b.at))},u=r?Math.hypot(r.gb[0]-r.ga[0],r.gb[1]-r.ga[1]):0,d=r&&u>0?Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1])/u:0,h=()=>{t.pickPoint(b=>{b&&K_(t,e.map_camera,e.map_dock).then(v=>{if(!v.at||!v.dock)return;let w={plan:[e.x,e.z],grid:v.dock},k=C_(w,{plan:b,grid:v.at},r?.mirror??!1);k.cal&&jo(t,e,k.cal)})})},f=t.hass?Go(t.hass,e.map_camera,js(t)):null,p=t.hass?W_(t.hass,f):[],_=t.doc.floors.find(b=>b.furniture.some(v=>v.id===e.id)),m=()=>{if(!_)return;let b=V_(_.rooms,p,r?.mirror??!1);if(b.cal){let v=b.cal;jo(t,e,v)}else alert(n(b.reason==="rooms"?"robot_cal_rooms_none":"robot_cal_rooms_bad",{n:b.matched.length}))};return dt(R(r?n("robot_cal_done",{m:d.toFixed(2)}):i.at&&i.dock?n("robot_cal_none"):n(i.at?"robot_cal_nodock":"robot_cal_need"),"nf-wide"),p.length>=2?g`<button class="nf-btn nf-wide" ?disabled=${!t.admin||!_} @click=${m}>${n("robot_cal_rooms",{n:p.length})}</button>`:y,s?g`${e.map_dock?g`<div class="nf-form">${F(t,n("robot_dock_x"),e.map_dock[0],b=>c([b,e.map_dock[1]]),1)}${F(t,n("robot_dock_y"),e.map_dock[1],b=>c([e.map_dock[0],b]),1)}</div>
              <button class="nf-btn nf-wide" ?disabled=${!t.admin} @click=${()=>c(null)}>${n("robot_dock_forget")}</button>`:g`<button class="nf-btn nf-wide" ?disabled=${!t.admin||!a||!i.at} @click=${l}>${n("robot_dock_take")}</button>
              <button class="nf-btn nf-wide" ?disabled=${!t.admin} @click=${()=>c(i.at?[...i.at]:[0,0])}>${n("robot_dock_type")}</button>`}
          ${R(n("robot_dock_hint"),"nf-wide")}`:y,g`<button class="nf-btn nf-wide" ?disabled=${!t.admin||!i.at||!i.dock} @click=${h}>${n("robot_cal_do")}</button>`,r?O(t,n("robot_cal_mirror"),!!r.mirror,b=>jo(t,e,{...r,mirror:b})):y,r?Vx(t,e,r):y,r?g`<button class="nf-btn nf-wide" ?disabled=${!t.admin} @click=${()=>e.vacuum_map?jo(t,e,null):t.change(b=>{b.settings.vacuum_map=null})}>${n("robot_cal_forget")}</button>`:y,R(n("robot_cal_hint"),"nf-wide"))}function Bx(t,e,n){let r=t.t,o=t.doc;if(!o.energy.advanced)return y;let i=dr(o),s=o.floors.flatMap(a=>a.furniture.filter(c=>i.has(c.id)).map(c=>[c.id,`${c.name||r("furn_meter")} \xB7 ${a.name}`]));return dt(D(t,r("meter_parent"),To(o,e)??"",[["",r("meter_main")],...s],a=>n.update({parent_meter:a||null}),{wide:!0}),R(r("meter_device_hint"),"nf-wide"))}function Kx(t,e,n){let r=t.t,o=t.doc;if(!o.energy.advanced)return y;let i=o.floors.flatMap(l=>l.furniture.filter(u=>bp(o,e,u)).map(u=>[u.id,`${u.name||r("furn_meter")} \xB7 ${l.name}`])),s=!!Tn(o,e),a=e.meter_floors??[],c=(l,u)=>n.update({meter_floors:u?[...a.filter(d=>d!==l),l]:a.filter(d=>d!==l)});return dt(D(t,r("meter_parent"),s?e.parent_meter:"",[["",r("meter_parent_none")],...i],l=>n.update({parent_meter:l||null}),{wide:!0}),s?O(t,r("energy_invert"),!!e.meter_invert,l=>n.update({meter_invert:l})):y,s?g`<div class="nf-sub nf-wide">${r("meter_floors")}</div>${o.floors.map(l=>O(t,l.name,a.includes(l.id),u=>c(l.id,u)))}`:y,R(r("meter_sub_hint"),"nf-wide"))}function G_(t,e,n,r){let o=t.t,i=n==="mail"?s=>/^(binary_sensor|sensor|input_boolean)\./.test(s):s=>/^(sensor|binary_sensor|calendar)\./.test(s);return g`<div class="nf-form nf-links">
    ${I(t,o(`care_entity_${n}`),e.care_entity??null,void 0,H(t.hass,i),s=>r.update({care_entity:vt(s)}))}
    ${n==="plant"?F(t,o("care_thirsty_below"),e.thirsty_below??20,s=>r.update({thirsty_below:Math.min(90,Math.max(1,Math.round(s)))}),1,1):y}
    ${R(o(`care_hint_${n}`),"nf-wide")}
  </div>`}function j_(t,e,n){let r=t.t;return g`<div class="nf-form nf-links">
    ${I(t,r("furn_cover_entity"),e.cover_entity??null,void 0,H(t.hass,o=>o.startsWith("cover.")),o=>n.update({cover_entity:vt(o)}))}
    ${O(t,r("furn_cover_inverted"),!!e.cover_inverted,o=>n.update({cover_inverted:o||void 0}),{title:r("furn_cover_inverted_hint")})}
    ${R(r("furn_cover_hint"),"nf-wide")}
  </div>`}function U_(t,e,n,r){let o=t.t,i=/socket/.test(e.type),s=H(t.hass,l=>/^(light|switch|input_boolean|fan)\./.test(l)),a=e.gang_entities??[],c=l=>u=>{let d=Array.from({length:n},(h,f)=>a[f]??null);d[l]=vt(u),r.update({gang_entities:d})};return g`<div class="nf-form nf-links">
    ${Array.from({length:n},(l,u)=>I(t,n===1?o(i?"gang_socket_one":"gang_switch_one"):o(i?"gang_socket":"gang_switch",{n:u+1}),a[u]??null,void 0,s,c(u)))}
    ${R(o(i?"gang_socket_hint":"gang_switch_hint"),"nf-wide")}
  </div>`}function Gx(t,e,n){let r=t.t,o=H(t.hass,i=>{let s=t.hass?.states[i]?.attributes;return i.startsWith("sensor.")&&(s?.device_class==="temperature"||s?.unit_of_measurement==="\xB0C"||s?.unit_of_measurement==="\xB0F")});return dt(I(t,r("fridge_temp"),e.temp_entity??null,void 0,o,i=>n.update({temp_entity:vt(i)})),I(t,r("freezer_temp"),e.temp_entity2??null,void 0,o,i=>n.update({temp_entity2:vt(i)})),R(r("fridge_temp_hint"),"nf-wide"))}function Kc(t,e,n){let r=t.t,o=H(t.hass,u=>{let d=t.hass?.states[u]?.attributes;return u.startsWith("sensor.")&&(d?.device_class==="temperature"||d?.unit_of_measurement==="\xB0C"||d?.unit_of_measurement==="\xB0F")}),i=e.temps??[],s=(u,d)=>{let h=[...i];h[u]={label:h[u]?.label??"",entity:h[u]?.entity??"",...d};let f=h.filter(p=>p.entity&&p.entity!=="none");n.update({temps:h.some(p=>p.entity===""&&p.label)?h:f.length?f:void 0})},a=u=>{let d=i.filter((h,f)=>f!==u);n.update({temps:d.length?d:void 0})},c=Math.min(jd,i.length+1),l=Array.from({length:c},(u,d)=>g`${U(t,r("temp_label",{n:d+1}),i[d]?.label??"",h=>s(d,{label:h}),{maxlength:40,placeholder:r("temp_label_example")})}
      ${I(t,r("temp_sensor",{n:d+1}),i[d]?.entity??null,void 0,o,h=>vt(h)?s(d,{entity:h}):a(d))}`);return dt(I(t,r("device_temp"),e.temp_entity??null,void 0,o,u=>n.update({temp_entity:vt(u)})),R(r("device_temp_hint"),"nf-wide"),g`${l}${R(r("device_temps_hint"),"nf-wide")}`)}function jx(t,e,n){let r=t.t,o=e.extra_lights??[],i=H(t.hass,c=>c.startsWith("light.")&&c!==e.entity&&c!==e.color_entity),s=c=>l=>{let u=[...o];l&&l!=="none"?u[c]=l:u.splice(c,1),n.update({extra_lights:u.filter(Boolean).length?u.filter(Boolean):void 0})},a=Math.min(4,o.length+1);return g`${Array.from({length:a},(c,l)=>I(t,r("lamp_extra_light",{n:l+2}),o[l]??null,void 0,i,s(l)))}${R(r("lamp_extra_hint"),"nf-wide")}`}function Ux(t,e,n){let{hass:r,t:o}=t,i=e.screen_sources??[],s=H(r,u=>u.startsWith("media_player.")||u.startsWith("remote.")),a=H(r,u=>!!r&&T_(r,u)),c=u=>d=>{let h=[...i];d&&d!=="none"?h[u]=d:h.splice(u,1),n.update({screen_sources:h.filter(Boolean).length?h.filter(Boolean):void 0})},l=Math.min(4,i.length+1);return g`${I(t,o("screen_device"),e.screen_device??null,void 0,s,u=>n.update({screen_device:vt(u)}))}${Array.from({length:l},(u,d)=>I(t,o("screen_source",{n:d+1}),i[d]??null,void 0,a,c(d)))}${R(o("screen_sources_hint"),"nf-wide")}`}function q_(t,e,n){let{hass:r}=t;if(!r)return y;let o=t.t,i=ue(e.type),s=Cx(e,r),a=H(r,b=>nn(r,b)),c=b=>v=>n.update({[b]:vt(v)}),l=b=>H(r,b),u=(t.doc.settings.roof.strings??[]).filter(b=>b.inverter===e.id).map(b=>b.name),d=!!e.entity&&e.entity!=="none",h=Nc(t,e,"entity"),f=Nc(t,e,"power"),p=d||!e.entity&&!!h||!!e.power&&e.power!=="none"||!e.power&&!!f,_=e.type==="fridge_smart"?l(b=>b.startsWith("binary_sensor.")):[],m=e.type==="ceiling_fan"?"fan_hint":i?e.type==="lamp_pendant"?"lamp_hint_pendant":"lamp_hint":Zn(e.type)?"furn_links_hint_tv":e.type==="robot_vacuum"?"robot_hint":"furn_links_hint";return g`${dt(e.type==="grid_point"?R(o("grid_point_hint"),"nf-wide"):I(t,o(s.label),e.entity??null,h,l(s.accept),b=>n.update({entity:b})),e.type==="ceiling_fan"?I(t,o("furn_fan_entity"),e.fan_entity??null,Nc(t,e,"fan"),l(b=>b.startsWith("fan.")),b=>n.update({fan_entity:b})):y,!i&&!Xe.includes(e.type)&&!Yn(e.type)?Bc(t,e,n,!gn(e.type)&&e.type!=="radiator"&&p):y,i&&d?g`${I(t,o("furn_color_entity"),e.color_entity??null,void 0,l(b=>b.startsWith("light.")&&b!==e.entity),c("color_entity"))}${R(o("furn_color_entity_hint"),"nf-wide")}`:y,i&&d?jx(t,e,n):y,i?Rn(t,e.glow_scale,b=>n.update({glow_scale:b})):y,i?es(t,e.light_kelvin,b=>n.update({light_kelvin:b})):y,i?Vs(t,e,S_(r,e,e.entity&&e.entity!=="none"?e.entity:h)?.attributes.effect_list,n.update):y,Yn(e.type)?Rn(t,e.ambilight,b=>n.update({ambilight:b}),{label:"ambilight",hint:"ambilight_hint",lowest:0}):y,Zn(e.type)||Pi(e.type)?Rn(t,e.sound_rings,b=>n.update({sound_rings:b}),{label:"sound_rings",hint:"sound_rings_hint",lowest:0}):y,Yn(e.type)?Ux(t,e,n):y,e.type==="grid_point"?y:I(t,o(Tn(t.doc,e)?"meter_sub_power":Wx(e.type)),e.power??null,f,a,b=>n.update({power:b})))}
    ${ph(e.type)?Gx(t,e,n):i||e.type==="grid_point"?y:Kc(t,e,n)}
    ${e.type==="meter"?Kx(t,e,n):y}
    ${e.type==="inverter"||e.type==="home_battery"?Bx(t,e,n):y}
    ${e.type==="meter"&&!Tn(t.doc,e)?dt(I(t,o("furn_export"),e.export??null,void 0,a,c("export")),R(o("furn_export_hint"),"nf-wide")):y}
    ${e.type==="inverter"&&(t.doc.settings.roof.solar??[]).length>0?R(u.length>0?o("inverter_strings",{names:u.join(", ")}):o("inverter_strings_none"),"nf-wide"):y}
    ${e.type==="home_battery"?dt(I(t,o("furn_soc"),e.soc??null,void 0,l(b=>ke(b)&&(r.states[b]?.attributes.device_class==="battery"||r.states[b]?.attributes.unit_of_measurement==="%")),c("soc")),I(t,o("furn_charge"),e.charge??null,void 0,a,c("charge")),R(o("furn_charge_hint"),"nf-wide")):y}
    ${e.type==="wallbox"?dt(I(t,o("furn_wallbox_status"),e.status??null,void 0,l(b=>vo(b)||ke(b)),c("status"))):y}
    ${!i||e.entity?g`${O(t,o("device_confirm"),!!e.confirm,b=>n.update({confirm:b}),{title:o("device_confirm_hint")})}
        <div class="nf-form">${ar(t,e.marker??null,b=>n.update({marker:b}))}${Wt(t,e.icon,b=>n.update({icon:b}))}${i?y:lr(t,e.pin_offset,b=>n.update({pin_offset:b}))}</div>`:y}
    ${e.type==="robot_vacuum"?dt(I(t,o("furn_robot_room"),e.room_sensor??null,bh(r,Pe(r,t.doc.floors).get(e.id)?.entity??null,null),l(ke),b=>n.update({room_sensor:b}))):y}
    ${e.type==="robot_vacuum"?dt(I(t,o("furn_robot_camera"),e.map_camera??null,Go(r,null,js(t)),l(b=>b.startsWith("camera.")||b.startsWith("device_tracker.")),b=>n.update({map_camera:b==="none"?null:b,map_dock:null})),R(o("furn_robot_camera_hint"),"nf-wide")):y}
    ${e.type==="robot_vacuum"&&d?Nx(t,e):y}
    ${e.type==="fridge_smart"?g`${dt(I(t,o("furn_door_left"),e.door_left??null,void 0,_,b=>n.update({door_left:b})),I(t,o("furn_door_right"),e.door_right??null,void 0,_,b=>n.update({door_right:b})))}
        ${R(o("fridge_hint"))}`:y}
    ${R(o(m))}`}var qx=/^(binary_sensor|device_tracker|input_boolean|switch|sensor)\./,Zx=/^(sensor|input_select|select|input_text)\./,Yx=/^(device_tracker|sensor|binary_sensor|lock|climate)\./,Xx=(t,e)=>t.flatMap(n=>n.items.filter(r=>r.vehicle).map(r=>({id:we(n.id,r.id),label:`${at(r,we(n.id,r.id),e)} \xB7 ${Ue(n,e)}`})));function Z_(t,e){return e.startsWith("device_tracker.")?t.hass?.states[e]?.attributes.source_type==="router"?2:0:1}function Y_(t,e,n,r){return g`<select ?disabled=${!t.admin} @change=${o=>r(o.target.value||null)}>
    <option value="" ?selected=${!n}>${t.t("parking_vehicle_none")}</option>
    ${e.map(o=>g`<option value=${o.id} ?selected=${o.id===n}>${o.label}</option>`)}
  </select>`}function Jx(t,e,n,r){let o=t.t,i=e.type_entity?t.hass?.states[e.type_entity]:void 0,s=Array.isArray(i?.attributes.options)?i.attributes.options:[],a=e.types??[],c=u=>r.update({types:u}),l=(u,d)=>c(a.map((h,f)=>f===u?{...h,...d}:h));return g`<div class="nf-wide">
    <div class="nf-sub">${o("parking_types")}</div>
    ${a.map((u,d)=>g`<div class="nf-parking-row">
        <input type="text" list="nf-parking-states" placeholder=${o("parking_type_state")} .value=${u.state} ?disabled=${!t.admin} @change=${h=>l(d,{state:h.target.value})} />
        ${Y_(t,n,u.vehicle,h=>l(d,{vehicle:h??""}))}
        <button class="nf-btn" ?disabled=${!t.admin} title=${o("delete")} @click=${()=>c(a.filter((h,f)=>f!==d))}>✕</button>
      </div>`)}
    <datalist id="nf-parking-states">${s.map(u=>g`<option value=${u}></option>`)}</datalist>
    ${t.admin?g`<button class="nf-btn" @click=${()=>c([...a,{state:s[a.length]??"",vehicle:n[0]?.id??""}])}>${o("parking_add_type")}</button>`:y}
  </div>`}function Qx(t,e,n){let r=t.hass;if(!r)return[];let o=new Set,i=new Set([t.doc.energy.grid,t.doc.energy.solar,t.doc.energy.battery].filter(l=>!!l)),s=[n.device,n.tracker,e.entity].map(l=>l?r.entities?.[l]?.device_id:null).find(Boolean),a=Pe(r,t.doc.floors);for(let l of t.doc.floors){for(let u of l.furniture){if(u.type==="parking"||["meter","inverter","home_battery"].includes(u.type))continue;let d=a.get(u.id)?.power;d&&!i.has(d)&&o.add(d)}for(let u of l.placements){let d=fs(r,u.entity_id);d&&!i.has(d)&&o.add(d)}}let c=H(r,l=>o.has(l)&&nn(r,l)&&(!s||r.entities?.[l]?.device_id!==s));return n.power_source&&!c.some(l=>l.id===n.power_source)&&c.unshift({id:n.power_source,label:G(r,n.power_source)}),c}function e1(t,e,n,r){let o=Qx(t,e,n);return g`<label class="nf-field nf-wide">${t.t("live_car_power_source")}
    <nf-entity-picker
      .options=${o}
      .fixed=${[{id:"__auto",label:t.t("live_car_source_nearest")}]}
      .value=${n.power_source??"__auto"}
      .placeholder=${t.t("entity_search")}
      ?disabled=${!t.admin}
      @change=${i=>{i.stopPropagation();let s={...n};i.detail.value==="__auto"?delete s.power_source:s.power_source=i.detail.value,r.update({car:s})}}
    ></nf-entity-picker>
  </label>`}function X_(t,e,n,r){let o=t.t,i=Xx(n,t.hass?.language??"en"),s=H(t.hass,p=>qx.test(p)).sort((p,_)=>Z_(t,p.id)-Z_(t,_.id)),a=H(t.hass,p=>Zx.test(p)),c=e.car??{},l=t.floor,u=l?.rooms.find(p=>p.points.length>=3&&W([e.x,e.z],p.points)),d=e.vehicle?q(e.vehicle):void 0,h=d?d.size[2]*(e.scale??1):0,f=!!u&&!!l&&h>l.height+1e-6;return g`<div class="nf-form nf-links">
      ${I(t,o("parking_entity"),e.entity??null,void 0,s,p=>r.update({entity:p==="none"?null:p}))}
      <label class="nf-field nf-wide">${o("parking_vehicle")} ${Y_(t,i,e.vehicle??null,p=>r.update({vehicle:p}))}</label>
      ${i.length>0?y:R(o("parking_no_pack"),"nf-wide")}
      ${F(t,o("parking_scale"),Math.round((e.scale??1)*100),p=>r.update({scale:Math.min(150,Math.max(30,p))/100}),5,30)}
      ${I(t,o("parking_type_entity"),e.type_entity??null,void 0,a,p=>r.update({type_entity:p==="none"?null:p}))}
      ${e.type_entity?Jx(t,e,i,r):y}
    </div>
    ${f?g`<p class="nf-sub nf-warn">${o("parking_too_tall",{car:Y(t.hass,h,2),room:Y(t.hass,l.height,2)})}</p>`:y}
    ${R(o("parking_hint"))}
    ${t.hass?g`${I(t,o("live_car_device"),c.device??null,null,H(t.hass,p=>Yx.test(p)),p=>r.update({car:{...c,device:p}}))}
        ${R(o("live_car_device_hint"),"nf-wide")}
        ${e1(t,e,c,r)}
        ${R(o("live_car_power_source_hint"),"nf-wide")}
        ${I(t,o("live_car_departure_entity"),c.departure??null,void 0,H(t.hass,p=>/^(sensor|input_datetime|time|datetime)\./.test(p)),p=>r.update({car:{...c,departure:p==="none"?null:p}}))}`:y}`}function J_(t,e){let r=Pn(t,e.w,e.d,e.h).treads.findIndex(o=>o.landing);return r>=0?r+1:1}function t1(t){let e=Pn(Oo(t),t.w,t.d,t.h),n=e.treads.map(vs),r=0;for(let i=1;i<n.length;i++)r+=Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]);let o=n.length>1?r/(n.length-1):0;return{rise:e.rise,going:o,measure:2*e.rise+o,steps:e.steps}}function n1(t){let[e,n]=Gl[t],r=Pn({...Et,shape:t},e,n,2.8),o=26/Math.max(e,n);return g`<svg viewBox="-14 -14 28 28" width="28" height="28" aria-hidden="true">
    ${r.treads.map(i=>T`<polygon points=${i.poly.map(([s,a])=>`${s*o},${a*o}`).join(" ")} fill=${i.landing?"currentColor":"none"} fill-opacity="0.25" stroke="currentColor" stroke-width="0.8" />`)}
  </svg>`}function Q_(t,e,n){let r=t.t,o=Oo(e),i=p=>n.update({stair:{...o,...p}}),s=o.shape!=="straight",a=p=>{let[_,m]=Gl[p];n.update({stair:{...o,shape:p,run_width:null},w:_,d:m})},c=t.floor?t.doc.floors.filter(p=>p.elevation<t.floor.elevation).sort((p,_)=>_.elevation-p.elevation)[0]:void 0,l=t.floor?t.doc.floors.filter(p=>p.elevation>t.floor.elevation).sort((p,_)=>p.elevation-_.elevation)[0]:void 0,u=p=>{let _=p?c&&t.floor?t.floor.elevation-c.elevation:null:l&&t.floor?l.elevation-t.floor.elevation:null;n.update({stair:{...o,down:p},..._?{h:Math.round(_*1e3)/1e3}:{}})},d=t1(e),h=p=>Y(t.hass,p*100,1),f=d.measure>=.59&&d.measure<=.65&&d.rise<=.21;return g`<div class="nf-form">
    <div class="nf-field nf-wide">
      <span>${r("stair_shape")}</span>
      <div class="nf-swatches nf-stair-shapes" role="radiogroup" aria-label=${r("stair_shape")}>
        ${Vl.map(p=>g`<button type="button" class="nf-btn nf-stair-shape" role="radio" aria-checked=${p===o.shape} title=${r(`stair_shape_${p}`)} ?disabled=${!t.admin} @click=${()=>a(p)}>
            ${n1(p)}<span>${r(`stair_shape_${p}`)}</span>
          </button>`)}
      </div>
    </div>
    ${s?D(t,r("stair_turn"),o.turn,[["left",r("stair_turn_left")],["right",r("stair_turn_right")]],p=>i({turn:p})):""}
    ${D(t,r("stair_build"),o.build,Nl.map(p=>[p,r(`stair_build_${p}`)]),p=>i({build:p}))}
    ${o.build!=="solid"?O(t,r("stair_risers"),o.risers,p=>i({risers:p}),{wide:!1}):""}
    ${F(t,r("stair_steps"),o.steps??d.steps,p=>i({steps:Math.round(Math.min(40,Math.max(2,p)))}),1,2)}
    ${o.steps!=null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>i({steps:null})}>${r("height_auto")}</button>`:""}
    ${s&&o.shape!=="spiral"?g`${F(t,r("stair_run_width"),o.run_width??Pn(o,e.w,e.d,e.h).flight,p=>i({run_width:Math.max(.4,p)}),.01,.4)}
        ${o.run_width!=null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>i({run_width:null})}>${r("height_auto")}</button>`:""}`:""}
    ${o.shape==="l"||o.shape==="u"?g`${F(t,r("stair_landing_after"),o.landing_after??J_(o,e),p=>i({landing_after:Math.round(Math.min(d.steps-1,Math.max(1,p)))}),1,1)}
        ${o.landing_after!=null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>i({landing_after:null})}>${r("height_auto")}</button>`:""}
        ${R(r("stair_landing_hint",{h:h((o.landing_after??J_(o,e))*Math.abs(e.h)/d.steps)}),"nf-wide")}`:""}
    ${D(t,r("stair_rail"),o.rail,Bl.map(p=>[p,r(`stair_rail_${p}`)]),p=>i({rail:p}))}
    ${O(t,r("stair_down"),o.down,u,{title:r("stair_down_hint")})}
    ${D(t,r("stair_opening"),o.opening,Kl.map(p=>[p,r(`stair_opening_${p}`)]),p=>i({opening:p}),{wide:!0,title:r("stair_opening_hint")})}
    <p class="nf-sub nf-wide ${f?"":"nf-pack-error"}">
      ${r("stair_measures",{steps:d.steps,rise:h(d.rise),going:h(d.going),measure:h(d.measure)})} ${f?"\u2713":`\u2013 ${r("stair_uncomfortable")}`}
    </p>
    ${R(r(o.down?"stair_down_note":o.opening==="headroom"?"stair_up_note":"stair_up_note_plain"),"nf-wide")}
  </div>`}var r1=new Set(["parking","stairwell","rug","grid_point"]),o1=new Set(["floor_opening","stairs","chimney"]),i1={inverter:{label:"furn_model",values:["","slim","hybrid"],text:t=>`inverter_${t||"std"}`},home_battery:{label:"furn_model",values:["","wall","cube"],text:t=>`battery_${t||"std"}`},lamp_pendant:{label:"pendant_shape",values:["","globe","cone","drum"],text:t=>`pendant_${t||"shade"}`},sofa:{label:"sofa_shape",values:["","l","u"],text:t=>`sofa_${t||"straight"}`}};function s1(t,e,n,r){let o=t.hass?.language??"en",i=n.some(s=>e.type.startsWith(`pack:${s.id}:`));return g`<label class="nf-field nf-wide"
    >${t.t("furniture_type")}
    <select ?disabled=${!t.admin} @change=${s=>r.update({type:s.target.value})}>
      ${vi.map(s=>g`<option value=${s} ?selected=${s===e.type}>${t.t(`furn_${s}`)}</option>`)}
      ${n.map(s=>g`<optgroup label=${Ue(s,t.hass?.language??"de")}>
          ${s.items.map(a=>g`<option value=${we(s.id,a.id)} ?selected=${we(s.id,a.id)===e.type}>${at(a,we(s.id,a.id),o)}</option>`)}
        </optgroup>`)}
      ${e.type.startsWith("pack:")&&!i?g`<option value=${e.type} selected>${Le(t.hass,e.type)}</option>`:y}
    </select>
  </label>`}function a1(t,e,n){let r=q(e.type==="parking"?e.vehicle??"":e.type)?.colors;if(!r?.length)return y;let o=t.hass?.language??"en",i=r.find(a=>a.id===e.variant)??r[0],s=a=>ep(a,o);return g`<div class="nf-form">
    <div class="nf-field nf-wide">
      <span>${t.t("paint_colour")}: ${s(i)}</span>
      <div class="nf-swatches" role="radiogroup" aria-label=${t.t("paint_colour")}>
        ${r.map((a,c)=>g`<button type="button" class="nf-swatch" role="radio" aria-checked=${a.id===i.id} title=${s(a)} style=${`--sw:${a.hex}`} ?disabled=${!t.admin} @click=${()=>n.update({variant:c===0?null:a.id})}></button>`)}
      </div>
    </div>
  </div>`}function l1(t,e,n){let r=i1[e.type];if(!r)return y;let o=r.values.map(i=>[i,t.t(r.text(i))]);return g`<div class="nf-form">${D(t,t.t(r.label),e.variant??"",o,i=>n.update({variant:i||null,...e.type==="sofa"&&i&&e.d<1.4?{d:1.7,w:Math.max(e.w,i==="u"?3:2.4)}:{}}),{wide:!0})}</div>`}function c1(t,e,n){let r=t.t(`furn_${e.type}`),o=r===`furn_${e.type}`?"":r;return g`<label class="nf-field nf-wide"
      >${t.t("furn_name")}
      <input type="text" maxlength="60" .value=${e.name??""} ?disabled=${!t.admin} placeholder=${o} @change=${i=>n.update({name:i.target.value.trim()||null})} />
    </label>
    ${e.name?O(t,t.t("show_name"),!!e.show_name,i=>n.update({show_name:i||void 0})):y}`}function u1(t,e,n){let r=t.t,o=s=>n.update(s),i=t.floor;return g`${F(t,r("x"),e.x,s=>o({x:s}))} ${F(t,r("z"),e.z,s=>o({z:s}))}
    ${F(t,r("width"),e.w,s=>o({w:Math.max(.05,s)}),.01,.05)} ${F(t,r("depth"),e.d,s=>o({d:Math.max(.05,s)}),.01,.05)}
    ${F(t,r("height_m"),e.h,s=>o({h:Math.max(.005,s)}),.01,0)}
    ${F(t,r("rotation"),e.rotation,s=>o({rotation:(s%360+360)%360}),1)}
    ${F(t,r("tilt_x"),e.tilt_x??0,s=>o({tilt_x:Math.max(-90,Math.min(90,Math.round(s)))||null}),1,-90)}
    ${F(t,r("tilt_z"),e.tilt_z??0,s=>o({tilt_z:Math.max(-90,Math.min(90,Math.round(s)))||null}),1,-90)}
    ${ue(e.type)?y:O(t,r("furn_mirror"),!!e.mirror,s=>o({mirror:s}),{wide:!1,title:r("furn_mirror_hint")})}
    ${e.type==="led_strip"?g`${F(t,r("strip_tilt"),e.tilt??0,s=>o({tilt:Math.max(-90,Math.min(90,Math.round(s)))}),5)}
        ${e.upright?y:F(t,r("strip_rise"),e.rise??0,s=>o({rise:Math.max(-80,Math.min(80,Math.round(s)))}),5)}
        ${O(t,r("strip_upright"),!!e.upright,s=>o({upright:s}),{wide:!1,title:r("strip_upright_hint")})}`:y}
    ${ki(e)&&i?g`${F(t,r("mount_height"),e.mount_y??Ze(i,e),s=>o({mount_y:Math.max(0,s)}),.01,0)}
        ${e.mount_y!=null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>o({mount_y:null})}>${r("height_auto")}</button>`:y}`:y}
    ${d1(e)&&i?g`${F(t,r("ceiling_here"),mi(i,e),s=>o({ceiling_y:Math.abs(s-xt(i,e.x,e.z))<.005?null:Math.max(.5,s)}),.01,.5)}
        ${e.ceiling_y!=null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>o({ceiling_y:null})}>${r("height_auto")}</button>`:y}
        ${eb(t,e)!==null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} title=${r("ceiling_slope_hint")} @click=${()=>o({ceiling_y:eb(t,e)})}>📐 ${r("ceiling_slope")}</button>`:y}
        ${R(r("ceiling_here_hint"),"nf-wide")}`:y}`}function eb(t,e){let n=t.floor;if(!n)return null;let r=no(t.doc,e.x,e.z);if(r===null)return null;let o=Math.round((r-n.elevation)*1e3)/1e3;return o>.5&&o<xt(n,e.x,e.z)-.02?o:null}var d1=t=>Vr.has(t.type)||q(t.type)?.mount==="ceiling";function h1(t,e,n){if(e.type==="stairs"&&e.stair)return y;if(e.type==="stairs")return g`${R(t.t("stairs_hint"))}${t.admin?g`<div class="nf-actions"><button class="nf-btn nf-primary" title=${t.t("stair_upgrade_hint")} @click=${()=>n.update({stair:{...Et}})}>${t.t("stair_upgrade")}</button></div>`:y}`;if(e.type!=="stairwell")return y;let r=t.floor&&!t.floor.rooms.some(o=>o.points.length>=3&&om(Br(e),o.points));return g`${R(t.t("stairwell_hint"))}${r?g`<p class="nf-sub nf-pack-error">${t.t("stairwell_outside")}</p>`:y}`}function f1(t,e,n){if(!t.admin)return y;let r=t.t,o=!!e.entity&&e.entity!=="none"&&e.type!=="parking",i=t.doc.floors.filter(s=>s.id!==t.floor?.id);return g`<div class="nf-actions">
    <button class="nf-btn" @click=${()=>n.rotate(-90)}>${r("rotate_left")}</button>
    <button class="nf-btn" @click=${()=>n.rotate(90)}>${r("rotate_right")}</button>
    ${o?g`<button class="nf-btn" title=${r("as_device_hint")} @click=${()=>n.toDevice(e)}>${r("as_device")}</button>`:y}
    <button class="nf-btn" @click=${()=>n.duplicate()}>${r("duplicate")}</button>
    <button class="nf-btn" title=${r("furn_task_hint")} @click=${()=>n.addTask()}>✎ ${r("furn_task")}</button>
    <button class="nf-btn nf-danger" @click=${()=>n.remove()}>${r("delete")}</button>
  </div>
  ${i.length?g`<div class="nf-form">${D(t,r("furn_to_floor"),"",[["","\u2013"],...i.map(s=>[s.id,s.name])],s=>s&&n.toFloor(s),{wide:!0,title:r("furn_to_floor_hint")})}</div>`:y}`}function Gc(t,e,n,r){let o=e[r]??null,i=r==="tap"?"furn_tap_default":r==="hold"?"furn_hold_default":"furn_double_default",s=[["",t.t(i)],...vd.filter(l=>l!=="toggle"||e.entity||o?.action==="toggle").map(l=>[l,t.t(`own_action_${l}`)])],a=l=>n.update({[r]:{action:o?.action??"navigate",target:o?.target??null,data:o?.data??null,...l}}),c=()=>!o||o.action==="fire_dom_event"||o.action==="toggle"||o.action==="none"?y:o.action==="service"?Ji(t,t.t("own_target_service"),o.target??null,l=>a({target:l})):o.action==="more_info"?I(t,t.t("own_target_more_info"),o.target??null,void 0,H(t.hass,()=>!0),l=>a({target:l&&l!=="none"?l:null})):U(t,t.t(`own_target_${o.action}`),o.target??"",l=>a({target:l||null}),{wide:!0,placeholder:Ml[o.action]});return[D(t,t.t(`furn_${r}`),o?.action??"",s,l=>l?a({action:l}):n.update({[r]:null}),{wide:!0,title:t.t(`furn_${r}_hint`)}),c(),o&&o.action==="service"?Qi(t,o.target,o.data,l=>a({data:l}),e.entity):y,o&&(o.action==="service"||o.action==="fire_dom_event")?El(t,o,l=>a({data:l})):y]}function p1(t,e,n){let r=e.tap??null,o=s=>{if(!s||s==="none")return;let a=s.split(".")[0],c=a==="scene"?"scene.turn_on":a==="script"?"script.turn_on":a==="light"?"light.toggle":"homeassistant.toggle",l=a==="light"?"lightbulb":a==="switch"||a==="input_boolean"?"power-socket-eu":"lightbulb-on";n.update({...a==="light"||a==="switch"||a==="input_boolean"?{entity:s}:{},tap:{action:"service",target:c,data:{entity_id:s}},icon:e.icon??l,marker:e.marker??"always"})},i=typeof r?.data?.entity_id=="string"?r.data.entity_id:null;return g`<div class="nf-form">
    ${I(t,t.t("furn_quick_control"),i,void 0,H(t.hass,s=>/^(light|switch|scene|script|input_boolean)\./.test(s)),o)}
    ${Gc(t,e,n,"tap")}
    ${Gc(t,e,n,"double_tap")}
    ${Gc(t,e,n,"hold")}
    ${r&&!Zt(e.type)&&!q(e.type)?.gangs?g`${ar(t,e.marker??null,s=>n.update({marker:s}))}${Wt(t,e.icon,s=>n.update({icon:s}))}${lr(t,e.pin_offset,s=>n.update({pin_offset:s}))}`:y}
  </div>`}function m1(t,e,n){let r=t.t,o=e.picture??"",i=o.startsWith("image:"),s=async c=>{let l=c.target,u=l.files?.[0];if(l.value="",!u||!t.hass)return;let{data:d}=await pr(u),h=C("img");await jt(t.hass,h,d),n.update({picture:`image:${h}`})},a=H(t.hass,c=>/^(image|camera|media_player)\./.test(c));return g`<div class="nf-form nf-links">
    ${t.admin?g`<label class="nf-btn nf-wide nf-upload">📷 ${r(i?"picture_replace":"picture_upload")}<input type="file" accept="image/*" hidden @change=${s} /></label>`:y}
    ${i?g`<p class="nf-sub nf-wide">${r("picture_stored")} <button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>n.update({picture:null})}>${r("delete")}</button></p>`:g`${U(t,r("picture_url"),/^[a-z_]+\.[a-z0-9_]+$/.test(o)?"":o,c=>n.update({picture:c||null}),{wide:!0,placeholder:"/local/holiday.jpg"})}
        ${I(t,r("picture_entity"),/^[a-z_]+\.[a-z0-9_]+$/.test(o)?o:null,void 0,a,c=>n.update({picture:c&&c!=="none"?c:null}))}`}
    ${F(t,r("picture_border"),e.picture_border??0,c=>n.update({picture_border:Math.max(0,Math.min(40,Math.round(c)))||null}),1,0)}
    ${D(t,r("picture_fit"),e.picture_fit??"cover",[["cover",r("picture_fit_cover")],["contain",r("picture_fit_contain")]],c=>n.update({picture_fit:c==="contain"?"contain":null}))}
    ${R(r("picture_hint"),"nf-wide")}
  </div>`}var g1=/^(input_boolean|input_select|switch|binary_sensor|sensor|calendar|schedule|sun|person|device_tracker|input_text|select)\./;function _1(t,e,n){let r=t.t,o=e.show_when??null,i=s=>n.update({show_when:{entity:o?.entity??"",state:o?.state??null,invert:o?.invert||void 0,...s}});return g`<div class="nf-form">
    ${I(t,r("furn_show_when"),o?.entity||null,void 0,H(t.hass,s=>g1.test(s)),s=>s&&s!=="none"?i({entity:s}):n.update({show_when:null}))}
    ${o?.entity?g`${U(t,r("furn_show_when_state"),o.state??"",s=>i({state:s||null}),{wide:!0,placeholder:t.hass?.states[o.entity]?.state??"on"})}
        ${O(t,r("furn_show_when_invert"),!!o.invert,s=>i({invert:s||void 0}))}`:y}
    ${R(r("furn_show_when_hint"),"nf-wide")}
  </div>`}function b1(t,e,n){let r=t.t,o=Od.map(a=>[a,r(`fmat_${a}`)]),i=[...new Set((t.floor?.furniture??[]).map(a=>a.group).filter(a=>!!a))].sort(),s=async a=>{let c=a.target,l=c.files?.[0];if(c.value="",!l||!t.hass?.fetchWithAuth)return;let u=`m_${e.id.replace(/[^a-z0-9_]/gi,"_").toLowerCase()}`.slice(0,48),d=await l.arrayBuffer(),h=await Rt(),{glb:f}=await h.prepareModel(d,{turns:0,paint:[],maxTriangles:15e3});(await t.hass.fetchWithAuth(Ln(u),{method:"POST",body:f})).ok&&n.update({mesh:u})};return g`<div class="nf-form">
    ${de(t,r("furn_color"),e.color,"#8b7355",a=>n.update({color:a}))}
    ${D(t,r("furn_material"),e.material??"auto",o,a=>n.update({material:a==="auto"?null:a}))}
    ${t.admin&&e.type==="own_model"?M_(e.id,g`<nf-model-upload
          class="nf-wide"
          .hass=${t.hass}
          .own=${!0}
          .current=${e.mesh??null}
          @model-picked=${a=>{let{id:c,size:l}=a.detail;n.update(l?{mesh:c,w:l[0],d:l[1],h:l[2]}:{mesh:c})}}
        ></nf-model-upload>`):t.admin?g`<div class="nf-actions nf-wide">
          <label class="nf-btn nf-upload" title=${r("furn_mesh_hint")}>🧊 ${r("furn_mesh_upload")}<input type="file" accept=".glb,.gltf,.dae,.obj,.stl" hidden @change=${s} /></label>
          ${e.mesh?g`<button class="nf-btn nf-danger" @click=${()=>n.update({mesh:null})}>${r("furn_mesh_remove")}</button>`:y}
        </div>`:y}
    <label class="nf-field nf-wide" title=${r("furn_group_hint")}
      >${r("furn_group")}
      <input type="text" list="nf-furn-groups" maxlength="64" .value=${e.group??""} placeholder=${r("furn_group_placeholder")} ?disabled=${!t.admin} @change=${a=>n.update({group:a.target.value.trim()||null})} />
    </label>
    <datalist id="nf-furn-groups">${i.map(a=>g`<option value=${a}></option>`)}</datalist>
    ${e.group&&t.admin?g`<div class="nf-actions nf-wide">
          ${n.rotateGroup?g`<button class="nf-btn" @click=${()=>n.rotateGroup(-90)}>↺ ${r("furn_group_rotate")}</button><button class="nf-btn" @click=${()=>n.rotateGroup(90)}>↻ ${r("furn_group_rotate")}</button>`:y}
          ${n.duplicateGroup?g`<button class="nf-btn" @click=${()=>n.duplicateGroup()}>⧉ ${r("furn_group_duplicate")}</button>`:y}
          <button class="nf-btn" @click=${()=>n.update({group:null})}>${r("furn_group_leave")}</button>
        </div>`:y}
  </div>`}function y1(t,e,n){let r=H(t.hass,o=>/^(sensor|number|input_number)\./.test(o));return g`<div class="nf-form">
    ${I(t,t.t("furn_height_entity"),e.height_entity??null,void 0,r,o=>n.update({height_entity:o==="none"?null:o}))}
    ${R(t.t("furn_height_entity_hint"),"nf-wide")}
  </div>`}function Uo(t,e,n){let r=q(e.type)?.gangs??0,o=r?U_(t,e,r,n):Zt(e.type)?q_(t,e,n):r1.has(e.type)?y:g`<div class="nf-form nf-links">${Bc(t,e,n)}</div>${o1.has(e.type)?y:Kc(t,e,n)}`;return g`<section>
    <div class="nf-h3row"><h3>${e.name||t.t("furniture")}</h3>${n.lockButton}</div>
    <div class="nf-form">${c1(t,e,n)} ${s1(t,e,n.packs,n)} ${u1(t,e,n)}</div>
    ${h1(t,e,n)} ${e.type==="stairs"&&e.stair?Q_(t,e,n):y} ${l1(t,e,n)} ${a1(t,e,n)} ${b1(t,e,n)}
    ${o} ${e.type==="desk"?y1(t,e,n):y} ${e.type.endsWith(":sprinkler")?g`<div class="nf-form">${F(t,t.t("spray_reach"),e.spray??3,i=>n.update({spray:Math.min(15,Math.max(.5,i))}),.5,.5)}${R(t.t("spray_hint"),"nf-wide")}</div>`:y}
    <div class="nf-form nf-links">
      ${I(t,t.t("furn_sensor_readout"),e.readout_entity??null,void 0,H(t.hass,i=>i.startsWith("sensor.")),i=>n.update({readout_entity:i==="none"?null:i}))}
    </div>
    ${ld(e.type)?m1(t,e,n):y}
    ${q(e.type)?.pet?g`<div class="nf-form nf-links">${I(t,t.t("pet_room_sensor"),e.room_sensor??null,void 0,H(t.hass,i=>/^(sensor|device_tracker|input_select|select)\./.test(i)),i=>n.update({room_sensor:i&&i!=="none"?i:null}))}${R(t.t("pet_room_hint"),"nf-wide")}</div>`:y}
    ${va(e.type)?G_(t,e,va(e.type),n):y} ${wa(q(e.type))?j_(t,e,n):y} ${e.type==="parking"?X_(t,e,n.packs,n):y}
    ${e.type.startsWith("pack:nextfloor.fahrzeuge:")&&t.admin?g`<section>${R(t.t("vehicle_to_spot_hint"))}<div class="nf-actions"><button class="nf-btn nf-primary" @click=${()=>n.toSpot(e)}>🅿 ${t.t("vehicle_to_spot")}</button></div></section>`:y}
    ${t.admin?p1(t,e,n):y} ${_1(t,e,n)} ${f1(t,e,n)}
  </section>`}var w1=new Set(["cover","switch","button","input_button","input_boolean","script"]),v1=["door","window","opening","garage_door"],k1=/griff|handle|fenster|window|drehgriff/i;function x1(t){let e=[null,15,30,45,60,90,120,180];return t&&!e.includes(t)&&e.push(t),e.sort((n,r)=>(n??0)-(r??0))}function $1(t){let{hass:e}=t,n=i=>e?.states[i],r=i=>n(i)?.attributes.device_class,o=i=>i.startsWith("binary_sensor.")&&v1.includes(r(i)??"");return{covers:H(e,i=>i.startsWith("cover.")),drives:H(e,i=>w1.has(i.slice(0,i.indexOf(".")))),positions:H(e,i=>/^(sensor|number|input_number)\./.test(i)&&Number.isFinite(Number(n(i)?.state))),contacts:H(e,i=>o(i)||ke(i)&&Va(n(i))!==null),plainContacts:H(e,o),handles:H(e,i=>i.startsWith("binary_sensor.")?typeof n(i)?.attributes.window_state=="string":ke(i)&&(Va(n(i))!==null||k1.test(`${i} ${G(e,i)}`))),numbers:H(e,ke),locks:H(e,i=>i.startsWith("lock."))}}function Uc(t,e,n){if(!t.hass)return null;let r=structuredClone(t.doc.floors);for(let o of r)for(let i of o.openings)i.id===e.id&&(i[n]=null);return Gr(t.hass,r).get(e.id)?.[n]??null}var Bt=t=>t==="none"?null:t;function S1(t,e,n){let r=e.type==="door"?Ea:Ra,o=pt({type:e.type,style:null},n.isExterior(e)),i=e.style&&r.includes(e.style)?e.style:"",s=[["",t.t("style_auto",{style:t.t(`style_${o}`)})],...r.map(a=>[a,t.t(`style_${a}`)])];return D(t,t.t("opening_style"),i,s,a=>n.update({style:a||null}),{wide:!0})}function jc(t,e,n,r,o){return g`<label class="nf-field"
    >${t.t(r)}
    <input
      type="number"
      step="0.05"
      min="0.1"
      max="3"
      placeholder=${t.t("sidelight_auto")}
      .value=${e[n]==null?"":String(e[n])}
      ?disabled=${!t.admin}
      @change=${i=>{let s=Number(i.target.value);o.update({[n]:Number.isFinite(s)&&s>0?Math.min(3,Math.max(.1,Math.round(s*100)/100)):null})}}
    />
  </label>`}function M1(t,e,n){if(e.type!=="door")return y;let r=pt(e,n.isExterior(e));return r==="sidelight"?g`${O(t,t.t("sidelight_hinge"),!!e.sidelight_hinge,o=>n.update({sidelight_hinge:o}),{wide:!1,title:t.t("sidelight_hinge_hint")})}
      ${jc(t,e,"sidelight_width","sidelight_width",n)}`:r==="sidelights"?g`${jc(t,e,"sidelight_width","sidelight_width_left",n)} ${jc(t,e,"sidelight_width2","sidelight_width_right",n)}`:y}function E1(t,e,n){return e.type!=="window"||pt(e,n.isExterior(e))!=="glass_wall"?y:g`<label class="nf-field"
      >${t.t("glass_panes")}
      <input
        type="number"
        step="1"
        min="0"
        max="40"
        placeholder=${t.t("glass_panes_auto")}
        .value=${e.panes==null?"":String(e.panes)}
        ?disabled=${!t.admin}
        @change=${r=>{let o=r.target.value.trim(),i=Number(o);n.update({panes:o===""||!Number.isFinite(i)?null:Math.min(40,Math.max(0,Math.round(i)))})}}
      />
    </label>
    ${R(t.t("glass_panes_hint"),"nf-wide")}
    ${O(t,t.t("glass_to_roof"),!!e.to_roof,r=>n.update({to_roof:r?!0:null}),{title:t.t("glass_to_roof_hint")})}
    ${R(t.t("glass_to_roof_hint"),"nf-wide")}`}function R1(t,e,n){let r=pt(e,n.isExterior(e)),o=e.type==="window"&&r!=="glass_wall"&&e.shape!=="triangle"||e.type==="door"&&r==="glass",i=e.type==="door"&&r!=="passage";if(!o&&!i)return y;let s=t.t;return g`${o?g`${F(t,s("leaf_rows"),e.rows??1,a=>n.update({rows:a>1?Math.min(8,Math.round(a)):null}),1,1)}
    ${F(t,s("leaf_transom"),e.transom??0,a=>n.update({transom:a>0?Math.min(.9,Math.max(.1,a)):null}),.05,0)}`:y}
    ${e.leaves===2&&e.opens!=="slide"?F(t,s("leaf_split"),e.split??.5,a=>n.update({split:Math.abs(a-.5)>.001?Math.min(.8,Math.max(.2,a)):null}),.05,.2):y}
    ${R(s("leaf_layout_hint"),"nf-wide")}`}function A1(t,e,n){if(e.type!=="window"||pt(e,n.isExterior(e))==="glass_wall")return y;let r=t.t,o=e.shape==="triangle";return g`${O(t,r("window_triangle"),o,i=>n.update({shape:i?"triangle":null}),{title:r("window_triangle_hint")})}
    ${o?F(t,r("window_apex"),e.apex??.5,i=>n.update({apex:Math.abs(i-.5)>.001?Math.min(1,Math.max(0,i)):null}),.05,0):y}`}function tb(t,e,n,r,o){let i=n===1,s=t.t,a=i?e.tilt:e.tilt2??null,c=i?e.contact:e.contact2,l=(i?e.sensor:e.sensor2)??(a&&a!=="none"?"contact_tilt":"contact"),u=["contact","handle","contact_tilt"].map(p=>[p,s(`sensor_kind_${p}`)]),d=p=>{let _=p==="contact_tilt"?{}:i?{tilt:null}:{tilt2:null};r.update({...i?{sensor:p}:{sensor2:p},..._})},h=p=>r.update(i?{contact:p}:{contact2:Bt(p)}),f=e.tilt_angle&&e.tilt_angle!=="none";return g`${D(t,s("sensor_kind"),l,u,d,{wide:!0})}
    ${l==="handle"?I(t,s("handle_entity"),c,void 0,o.handles,p=>h(p==="none"?i?"none":null:p)):I(t,s("contact_entity"),c,i?Uc(t,e,"contact"):void 0,o.plainContacts,h)}
    ${l==="contact_tilt"?I(t,s("tilt_entity"),a,void 0,o.contacts,p=>r.update(i?{tilt:Bt(p)}:{tilt2:Bt(p)})):y}
    ${i?g`${I(t,s("tilt_angle_entity"),e.tilt_angle??null,void 0,o.numbers,p=>r.update({tilt_angle:Bt(p)}))}
        ${f?g`${F(t,s("tilt_angle_max"),e.tilt_max??15,p=>r.update({tilt_max:Math.min(90,Math.max(1,p))}),1,1)}
            ${F(t,s("tilt_angle_offset"),e.tilt_offset??0,p=>r.update({tilt_offset:p}),.5)}
            ${O(t,s("tilt_angle_invert"),!!e.tilt_invert,p=>r.update({tilt_invert:p}))}`:y}`:y}`}function F1(t,e,n,r){let o=t.t,i=e.type==="window",s=Uc(t,e,"cover"),a=e.cover!=="none"&&(e.cover||s);return g`${I(t,o(i?"cover_entity":"door_cover"),e.cover,s,i?r.covers:r.drives,c=>n.update({cover:c}))}
    ${a?g`${I(t,o("cover_position_entity"),e.position??null,void 0,r.positions,c=>n.update({position:Bt(c)}))}
        ${e.position?O(t,o("cover_position_invert"),!!e.position_inverted,c=>n.update({position_inverted:c})):y}
        ${O(t,o("device_confirm"),!!e.confirm,c=>n.update({confirm:c}),{title:o("cover_confirm_hint")})}
        ${i?g`${D(t,o("blind_kind"),e.blind??"roller",[["roller",o("blind_roller")],["venetian",o("blind_venetian")],["inside",o("blind_inside")],["venetian_inside",o("blind_venetian_inside")]],c=>n.update({blind:c==="roller"?null:c}))}
            ${I(t,o("cover2_entity"),e.cover2??null,void 0,r.covers,c=>n.update({cover2:Bt(c)}))}`:y}
        ${e.type!=="garage"&&(e.blind??"roller")!=="inside"&&e.blind!=="venetian_inside"?D(t,o("shutter_box"),e.shutter_box??"",[["",o("shutter_box_house")],["outside",o("shutter_box_outside")],["inside",o("shutter_box_inside")],["built_in",o("shutter_box_built_in")]],c=>n.update({shutter_box:c||null})):y}
        ${!i&&e.type!=="garage"?I(t,o("cover2_entity"),e.cover2??null,void 0,r.covers,c=>n.update({cover2:Bt(c)})):y}
        ${F(t,o("cover_my"),e.my_position??0,c=>n.update({my_position:c>0?Math.min(100,Math.round(c)):null}),5,0)}
        ${R(o("blind_hint"),"nf-wide")}`:y}`}function z1(t,e,n,r){let o=t.t,i=e.leaves===2;return g`${I(t,o(i?"contact_main":"contact_entity"),e.contact,Uc(t,e,"contact"),r.contacts,s=>n.update({contact:s}))}
    ${i&&e.type!=="garage"?I(t,o("contact_second"),e.contact2,void 0,r.contacts,s=>n.update({contact2:Bt(s)})):y}
    ${e.type==="door"?O(t,o("door_shut"),!!e.shut,s=>n.update({shut:s}),{title:o("door_shut_hint")}):y}
    ${e.type==="door"&&e.style!=="sliding"&&e.style!=="passage"?D(t,o("door_angle"),String(e.open_angle??""),x1(e.open_angle).map(s=>[String(s??""),s?`${s}\xB0`:o("door_angle_default")]),s=>n.update({open_angle:s?Number(s):null}),{title:o("door_angle_hint")}):y}
    ${e.type==="door"?g`${I(t,o("opening_lock"),e.lock??null,void 0,r.locks,s=>n.update({lock:Bt(s)}))}${R(o("opening_lock_hint"),"nf-wide")}`:y}`}function qc(t,e,n){let r=t.t,o=$1(t),i=Gn(e),[s,a,c]=[e.type==="window",e.type==="garage",e.type==="door"],l=s&&e.shape==="triangle",u=p=>n.update(p),d=Object.keys(Kn).map(p=>g`<button class="nf-chip" aria-pressed=${p===i} @click=${()=>n.setPreset(e,p)}>${r(`preset_${p}`)}</button>`),h=[["left",r("hinge_left")],["right",r("hinge_right")]],f=[["",r("opening_mark_open")],["closed",r("opening_mark_closed")]];return g`<section>
    <div class="nf-h3row"><h3>${r(`preset_${i}`)}</h3>${n.lockButton}</div>
    ${t.admin?g`<div class="nf-presets" role="group" aria-label=${r("opening_type")}>${d}</div>`:y}
    ${t.admin&&!a&&!l?g`<div class="nf-actions">
          <button class="nf-btn" title=${r("flip_hinge_hint")} @click=${()=>u({hinge:e.hinge==="left"?"right":"left"})}>⇆ ${r(e.leaves===2?"flip_main_leaf":"flip_hinge")}</button>
          ${c?g`<button class="nf-btn" title=${r("flip_swing_hint")} @click=${()=>u({swing:e.swing==="out"?"in":"out"})}>⇅ ${r("flip_swing")}</button>`:y}
          ${s?g`<button class="nf-btn" aria-pressed=${e.swing==="out"} title=${r("flip_window_side_hint")} @click=${()=>u({swing:e.swing==="out"?"in":"out"})}>⇅ ${r("flip_window_side")}</button>`:y}
        </div>`:y}
    <div class="nf-form">
      ${F(t,r("width"),e.width,p=>u({width:Math.max(.3,p)}),.01,.3)}
      ${F(t,r("opening_position"),e.offset,p=>u({offset:Math.max(0,p)}),.01,0)}
      ${s||c&&!a?F(t,r("sill"),e.sill,p=>u({sill:Math.max(0,p)}),.01,0):y}
      ${F(t,r("opening_height"),e.height,p=>u({height:Math.max(.3,p)}),.01,.3)}
      ${a||l?y:S1(t,e,n)} ${M1(t,e,n)} ${E1(t,e,n)} ${R1(t,e,n)} ${A1(t,e,n)}
      ${c&&e.style!=="passage"?de(t,r("opening_color"),e.color,t.doc.settings.door_color??"#ffffff",p=>u({color:p})):y}
      ${s&&e.style!=="glass_wall"&&!l?D(t,r("window_opens"),e.opens??"turn",gd.map(p=>[p,r(`window_opens_${p}`)]),p=>u({opens:p==="turn"?null:p}),{wide:!0,title:r("window_opens_hint")}):y}
      ${D(t,r("opening_mark"),e.mark==="closed"?"closed":"",f,p=>u({mark:p==="closed"?"closed":null}),{wide:!0,title:r("opening_mark_hint")})}
      ${a||l?y:D(t,r(e.leaves===2?"main_leaf":"hinge"),e.hinge,h,p=>u({hinge:p}),{wide:!0})}
      ${s&&!l?D(t,r("sill_boards"),e.sill_boards??"auto",[["auto",r("sill_boards_auto")],["none",r("sill_boards_none")],["inside",r("sill_boards_inside")],["outside",r("sill_boards_outside")]],p=>u({sill_boards:p==="auto"?null:p}),{wide:!0}):y}
      ${s?O(t,r("opening_rain_warning"),e.rain_warning!==!1,p=>u({rain_warning:p?void 0:!1}),{wide:!0}):y}
      ${s&&n.isBelowGround?.(e)?O(t,r("opening_light_well"),e.light_well!==!1,p=>u({light_well:p?null:!1}),{wide:!0}):y}
      ${F1(t,e,n,o)}
      ${l?y:s?g`${e.leaves===2?g`<h4 class="nf-lib-head nf-wide">${r("leaf_main")}</h4>`:y}${tb(t,e,1,n,o)}
          ${e.leaves===2?g`<h4 class="nf-lib-head nf-wide">${r("leaf_second")}</h4>${tb(t,e,2,n,o)}`:y}`:z1(t,e,n,o)}
    </div>
    ${R(r(s?"opening_hint":a?"garage_hint":"door_hint"))}
    ${t.admin?g`<div class="nf-actions"><button class="nf-btn nf-danger" @click=${()=>n.remove()}>${r("delete")}</button></div>`:y}
  </section>`}function br(t){let e=t.roof.floorsTopDown();return e.length<2?y:g`<div class="nf-seg nf-dev-source">${e.map(n=>g`<button aria-pressed=${n.id===t.floorId} @click=${()=>t.setFloorId(n.id)}>${n.name}</button>`)}</div>`}function yr(t,e,n){return t.admin?g`<button class="nf-btn nf-fix" aria-pressed=${e} title=${t.t("fix_hint")} @click=${n}>${e?`\u{1F512} ${t.t("unfix")}`:`\u{1F513} ${t.t("fix")}`}</button>`:y}function wr(t,e,n,r){return g`<div class="nf-seg nf-dev-source">${e.map(([o,i])=>g`<button aria-pressed=${o===n} ?disabled=${!t.admin} @click=${()=>r(o)}>${i}</button>`)}</div>`}function Kt(t,e){let{t:n,doc:r,hass:o}=t,i=n(`compass_${_l(e,r.settings.north??0)}`);if(e.key===je)return n("solar_ground");if(e.wall){let c=r.floors.find(l=>l.id===e.wall.floorId);return`${n("solar_wall")} ${c?.name??""} \xB7 ${i} \xB7 ${Y(o,e.lu,1)} m`}let s=r.settings.roof.sections??[];if(e.side==="front")return`${n("solar_section",{n:s.findIndex(c=>c.id===e.section)+1})} \xB7 ${n("solar_front")} \xB7 ${i}`;let a=e.section?n("solar_section",{n:s.findIndex(c=>c.id===e.section)+1}):n("solar_main");return e.flat?`${a} \xB7 ${n("solar_flat")}`:`${a} \xB7 ${i} \xB7 ${Math.round(e.pitch)}\xB0`}var Zc=(t,e)=>g`<div class="nf-h3row"><h3>${t}</h3>${e}</div>`,Yc=(t,e)=>g`<button class="nf-btn nf-back" @click=${e}>‹ ${t}</button>`,Hn=(t,e)=>n=>Math.max(t,Math.min(e,se(n)));function T1(t,e){let{host:n,roof:r}=t,o=n.t,i=w=>r.patchSection(w),s=e.shape==="flat"||e.shape==="parapet",a=e.shape==="pent",c=e.axis==="x"?[o("roof_side_top"),o("roof_side_bottom")]:[o("roof_side_left"),o("roof_side_right")],[l,u]=e.flip?[c[1],c[0]]:c,d=!!n.doc.settings.lock_plan,h=(w,k,x,S=.05,$=0)=>F(n,w,k,E=>x(Math.max($,se(E))),S,$),f=[...n.doc.floors].filter(w=>w.rooms.length>0).sort((w,k)=>k.elevation-w.elevation),p=ll(n.doc,e)?.id,_=w=>{let k=n.doc.floors.find($=>$.id===w);if(!k)return;let x=se(k.elevation+k.height),S=x-e.base;i({base:x,eave_a:se(e.eave_a+S),eave_b:se(e.eave_b+S)})},m=d?g`<button class="nf-btn nf-fix" aria-pressed="true" title=${o("lock_plan_hint")} @click=${()=>t.toggleLockPlan()}>🔒 ${o("plan_locked")}</button>`:yr(n,!!e.locked,()=>i({locked:!e.locked})),b=yd.map(w=>[w,o(`roof_shape_${w}`)]),v=(w,k)=>g`<button class="nf-btn" title=${o("roof_dormer_hint")} @click=${()=>r.addDormer(w)}>+ ${o("roof_dormer")} ${k}</button>`;return g`${Yc(o("roof_sections"),()=>r.sectionId=null)}
    <section>
      ${br(t)}
      ${Zc(`${e.dormer?o("roof_dormer"):o("roof_section")} ${Cm(n.doc.settings.roof.sections??[],e.id)}`,n.admin?m:y)}
      ${D(n,o("roof_shape"),e.shape,b,w=>i({shape:w,...w==="gable"||w==="hip"||w==="halfhip"?{}:{ends:null}}),{wide:!0})}
      ${e.shape==="gable"||e.shape==="hip"||e.shape==="halfhip"?L1(n,e,i):y}
      ${s?y:wr(n,[["x",o("roof_axis_x")],["z",o("roof_axis_z")]],e.axis,w=>i({axis:w}))}
      ${O(n,o("roof_open"),!!e.open,w=>i({open:w}),{title:o("roof_open_hint")})}
      <div class="nf-form">
        ${s?h(o("roof_height"),e.eave_a,w=>i({eave_a:w,eave_b:w})):g`${h(`${o("roof_eave")} ${a?"":l}`,e.eave_a,w=>i({eave_a:w}))}
            ${a?y:h(`${o("roof_eave")} ${u}`,e.eave_b,w=>i({eave_b:w}))}
            ${h(`${o("roof_pitch_short")} ${a?"":l}`,e.pitch_a,w=>i({pitch_a:Math.min(75,w)}),1)}
            ${a?y:h(`${o("roof_pitch_short")} ${u}`,e.pitch_b,w=>i({pitch_b:Math.min(75,w)}),1)}`}
        ${h(o("roof_base"),e.base,w=>i({base:w}))}
        ${e.points?.length?y:F(n,o("roof_rotation"),e.rotation??0,w=>i({rotation:(Math.round(w)%360+540)%360-180||null}),1)}
        ${D(n,o("roof_on_floor"),p??"",f.map(w=>[w.id,w.name]),_,{title:o("roof_on_floor_hint")})}
        ${R(o("roof_base_hint"),"nf-wide")}
        ${h(o("roof_overhang"),e.overhang??n.doc.settings.roof.overhang,w=>i({overhang:Math.min(2,w)}))}
      </div>
      <details class="nf-section" ?open=${!!e.overhang_sides}>
        <summary>${o("roof_overhang_sides")}</summary>
        <div class="nf-form">
          ${["a","b","u0","u1"].map(w=>h(o(`roof_overhang_${w}`),eo(n.doc,e,e.overhang??n.doc.settings.roof.overhang)[w],k=>i({overhang_sides:{...e.overhang_sides??{},[w]:Math.min(2,Math.max(0,k))}})))}
          ${n.admin&&e.overhang_sides?g`<button class="nf-btn" @click=${()=>i({overhang_sides:null})}>${o("roof_overhang_auto")}</button>`:y}
        </div>
        ${R(o("roof_overhang_sides_hint"))}
      </details>
      ${s&&n.admin?g`${J(g`<button class="nf-btn" title=${o("roof_outline_hint")} @click=${()=>r.takeOutline()}>${o("roof_outline")}</button>`,e.points?g`<button class="nf-btn" @click=${()=>i({points:null})}>${o("roof_rect")}</button>`:y)}
          ${e.points?J(...e.points.map((w,k)=>g`<button class="nf-chip" title=${o("delete_point")} ?disabled=${(e.points?.length??0)<=3} @click=${()=>r.removeCorner(k)}>${k+1} ×</button>`)):y}
          ${R(o(e.points?"roof_points_hint":"roof_outline_hint"))}`:y}
      ${R(`${o("roof_ridge_height")}: ${ge(n.hass,yn(e))} \xB7 ${o("roof_section_hint")}`)}
      ${n.admin?J(s?y:g`<button class="nf-btn" title=${o("roof_swap_hint")} @click=${()=>i({flip:!e.flip})}>⇅ ${o("roof_swap")}</button>`,!s&&!e.dormer&&!e.open?g`${v("a",l)}${a?y:v("b",u)}`:y,g`<button class="nf-btn" @click=${()=>r.duplicateSection()}>${o("duplicate")}</button>`,g`<button class="nf-btn nf-danger" @click=${()=>r.removeSection()}>${o("delete")}</button>`):y}
    </section>`}function P1(t,e){let{host:n,roof:r}=t,o=n.t,i=X(n.doc),s=h=>r.patchWindow(h),a=H(n.hass,h=>h.startsWith("cover.")),c=H(n.hass,h=>vo(h)||ke(h)),l=(h,f,p,_)=>I(n,o(h),f??null,void 0,p,m=>s({[_]:m==="none"?null:m})),u=h=>{let f=i.find(p=>p.key===h);f&&s({...go(f,e.id),w:e.w,h:e.h,open:e.open&&Vi(f),cover:e.cover,contact:e.contact,tilt:e.tilt,window:e.window,name:e.name})},d=(n.doc.settings.roof.windows??[]).findIndex(h=>h.id===e.id)+1;return g`${Yc(o("roof_sections"),()=>r.windowId=null)}
    <section>
      ${Zc(`\u{1FA9F} ${o("roof_window")} ${d}`,yr(n,!!e.locked,()=>s({locked:!e.locked})))}
      <div class="nf-form">
        ${D(n,o("solar_face"),e.face,i.map(h=>[h.key,Kt(n,h)]),u,{wide:!0})}
        ${F(n,o("width"),e.w??.78,h=>s({w:Hn(.3,4)(h)}),.01,.3)}
        ${F(n,o("height_m"),e.h??1.18,h=>s({h:Hn(.3,4)(h)}),.01,.3)}
        ${F(n,o("solar_u"),e.u,h=>s({u:se(h)}),.05)} ${F(n,o("solar_v"),e.v,h=>s({v:se(h)}),.05)}
        ${Vi(i.find(h=>h.key===e.face))||e.open?O(n,o("roof_cutout"),!!e.open,h=>s(h?{open:!0,cover:null,contact:null,tilt:null,window:null}:{open:!1}),{wide:!0}):y}
        ${e.open?y:g`${l("cover_entity",e.cover,a,"cover")} ${l("contact_entity",e.contact,c,"contact")}
            ${l("roof_window_tilt",e.tilt,c,"tilt")} ${l("roof_window_motor",e.window,a,"window")}`}
        ${U(n,o("roof_window_name"),e.name??"",h=>s({name:h||null}),{wide:!0,maxlength:64})}
      </div>
      ${e.open?R(o("roof_cutout_hint")):g`${R(o("roof_window_motor_hint"))} ${R(o("roof_window_hint"))}`}
      ${n.admin?J(g`<button class="nf-btn nf-danger" @click=${()=>r.removeWindow()}>${o("delete")}</button>`):y}
    </section>`}function I1(t){let{host:e,roof:n}=t,r=e.doc.settings.roof.windows??[],o=new Map(X(e.doc).map(s=>[s.key,s])),i=s=>{n.windowId=s,n.sectionId=null};return g`<section>
    <h3>🪟 ${e.t("roof_windows")}</h3>
    ${R(e.t(o.size>0?"roof_windows_hint":"solar_no_roof"))}
    ${r.length>0?g`<div class="nf-room-list">
          ${r.map((s,a)=>{let c=o.get(s.face);return g`<div class="nf-row"><button class="nf-dev-name" @click=${()=>i(s.id)}><span>${e.t("roof_window")} ${a+1} · ${c?Kt(e,c):e.t("solar_face_gone")}</span></button></div>`})}
        </div>`:y}
    ${J(g`<button class="nf-btn" ?disabled=${!e.admin||o.size===0} @click=${()=>n.addWindow()}>+ ${e.t("roof_window")}</button>`)}
  </section>`}function O1(t,e){let{host:n,roof:r}=t,o=n.t,i=X(n.doc),s=d=>r.patchChimney(d),a=Sn(e),c=d=>{let h=i.find(f=>f.key===d);h&&s({..._o(h,e.id),shape:e.shape,w:e.w,d:e.d,h:e.h,name:e.name})},l=a.shape==="round"||a.shape==="steel",u=(n.doc.settings.roof.chimneys??[]).findIndex(d=>d.id===e.id)+1;return g`${Yc(o("roof_sections"),()=>r.chimneyId=null)}
    <section>
      ${Zc(`\u{1F9F1} ${o("chimney")} ${u}`,yr(n,!!e.locked,()=>s({locked:!e.locked})))}
      <div class="nf-form">
        ${D(n,o("chimney_shape"),a.shape,wd.map(d=>[d,o(`chimney_${d}`)]),d=>s({shape:d,w:null,d:null,h:null}),{wide:!0})}
        ${D(n,o("solar_face"),e.face,i.map(d=>[d.key,Kt(n,d)]),c,{wide:!0})}
        ${l?F(n,o("chimney_diameter"),a.w,d=>s({w:Hn(.1,3)(d),d:Hn(.1,3)(d)}),.01,.1):g`${F(n,o("width"),a.w,d=>s({w:Hn(.1,3)(d)}),.01,.1)} ${F(n,o("chimney_depth"),a.d,d=>s({d:Hn(.1,3)(d)}),.01,.1)}`}
        ${F(n,o("chimney_height"),a.h,d=>s({h:Hn(.2,5)(d)}),.05,.2)}
        ${F(n,o("solar_u"),e.u,d=>s({u:se(d)}),.05)} ${F(n,o("solar_v"),e.v,d=>s({v:se(d)}),.05)}
        ${U(n,o("roof_window_name"),e.name??"",d=>s({name:d||null}),{wide:!0,maxlength:64})}
      </div>
      ${R(o("chimney_hint"))}
      ${n.admin?J(g`<button class="nf-btn nf-danger" @click=${()=>r.removeChimney()}>${o("delete")}</button>`):y}
    </section>`}function D1(t){let{host:e,roof:n}=t,r=e.doc.settings.roof.chimneys??[],o=new Map(X(e.doc).map(s=>[s.key,s])),i=s=>{n.chimneyId=s,n.sectionId=null};return g`<section>
    <h3>🧱 ${e.t("chimneys")}</h3>
    ${o.size>0?y:R(e.t("solar_no_roof"))}
    ${r.length>0?g`<div class="nf-room-list">
          ${r.map((s,a)=>{let c=o.get(s.face);return g`<div class="nf-row"><button class="nf-dev-name" @click=${()=>i(s.id)}><span>${e.t("chimney")} ${a+1} · ${e.t(`chimney_${Sn(s).shape}`)} · ${c?Kt(e,c):e.t("solar_face_gone")}</span></button></div>`})}
        </div>`:y}
    ${J(g`<button class="nf-btn" ?disabled=${!e.admin||o.size===0} @click=${()=>n.addChimney()}>+ ${e.t("chimney")}</button>`)}
  </section>`}function L1(t,e,n){let r=t.t,o=e.shape,[i,s]=e.ends??[o,o],a=["gable","hip","halfhip"].map(u=>[u,r(`roof_shape_${u}`)]),c=u=>n({ends:u[0]===o&&u[1]===o?null:u}),l=i==="halfhip"||s==="halfhip";return g`<div class="nf-form">
    ${D(t,r("roof_end_start"),i,a,u=>c([u,s]))}
    ${D(t,r("roof_end_end"),s,a,u=>c([i,u]))}
    ${l?g`<label class="nf-field nf-wide" title=${r("roof_halfhip_hint")}
          >${r("roof_halfhip")} · ${Math.round((e.halfhip??.55)*100)} %
          <input type="range" min="20" max="90" step="5" .value=${String(Math.round((e.halfhip??.55)*100))} ?disabled=${!t.admin} @change=${u=>n({halfhip:Number(u.target.value)/100})} />
        </label>`:y}
  </div>`}function nb(t){let{host:e,roof:n}=t,r=e.doc.settings.roof,o=r.type==="custom";if(n.window)return P1(t,n.window);if(n.chimney)return O1(t,n.chimney);if(o&&n.section)return T1(t,n.section);let i=o?r.sections??[]:[],s=e.t,a=o?0:ro(e.doc).length,c=(l,u)=>`${u+1} \xB7 ${l.dormer?s("roof_dormer"):s(`roof_shape_${l.shape}`)} \xB7 ${Y(e.hass,Math.abs(l.x1-l.x0),1)} \xD7 ${Y(e.hass,Math.abs(l.z1-l.z0),1)} m \xB7 ${s("roof_ridge_height")} ${Y(e.hass,yn(l),1)} m`;return g`<section>
      ${br(t)}
      <h3>${s("roof_sections")}</h3>
      ${R(s("roof_sections_hint"))}
      ${o?g`<div class="nf-room-list">${i.map((l,u)=>g`<div class="nf-row"><button class="nf-dev-name" @click=${()=>n.sectionId=l.id}><span>${c(l,u)}</span></button></div>`)}</div>
          ${J(g`<button class="nf-btn" ?disabled=${!e.admin} @click=${()=>n.useSections(!0)}>${s("roof_sections_regen")}</button>`,g`<button class="nf-btn" ?disabled=${!e.admin} @click=${()=>e.change(l=>l.settings.roof.type="gable")}>${s("roof_sections_off")}</button>`)}`:g`${a>1?R(s("roof_parts_hint",{n:a})):y}${J(g`<button class="nf-btn nf-primary" ?disabled=${!e.admin} @click=${()=>n.useSections()}>${s("roof_sections_start")}</button>`)}`}
    </section>
    ${I1(t)} ${D1(t)}`}var Xc=40,rb=60;function Jc(t){let e=new Set((t.solar??[]).map(n=>n.string).filter(Boolean));t.strings=(t.strings??[]).filter(n=>e.has(n.id))}function ob(t,e,n,r){let o=t.solar?.find(i=>i.id===e);if(o){if(n==="new"){let i=t.strings??[],s={id:r.id,name:r.name(i.length+1),entity:o.entity??null,inverter:null};t.strings=[...i,s],o.string=s.id}else o.string=n;Jc(t)}}function ib(t,e){let n=new Set(t??[]);return n.delete(e)||n.add(e),n.size>0?[...n].sort():null}function sb(t){let e=t.split(/[,;\s]+/).map(r=>Number.parseInt(r,10)).filter(r=>Number.isFinite(r)&&r>=0);return e.length===0?null:e.length===1?{cols:Math.max(1,Math.min(rb,e[0])),layout:null,skip:null}:{layout:e.slice(0,Xc).map(r=>Math.min(rb,r)),rows:Math.min(Xc,e.length),cols:Math.max(1,...e),skip:null}}function ab(t,e){let n=Math.max(1,Math.min(Xc,Math.round(e))),r=t.layout;return r?.length?{rows:n,layout:Array.from({length:n},(o,i)=>r[i]??r[r.length-1])}:{rows:n}}var lb=t=>t.layout?.length?t.layout.join(", "):String(t.cols),H1=["portrait","look","name","string","entity","module_w","module_h","wp"];function C1(t){let e={};for(let n of H1)e[n]=t[n];return e}function cb(t,e,n){let r=C1(e);if(n===je)return{...po(t,e.id),...r,rows:e.rows,cols:e.cols};let o=X(t).find(s=>s.key===n);if(o)return ji(o,{...e,...r});let i=nt(t).find(s=>s.key===n);return i?ji(i,{...e,...r,rows:1}):null}var ub=400;function Qc(t,e){let n=t?ot(t,e).length:0;return{modules:n,kwp:n*(e.wp??ub)/1e3}}function db(t){let{host:e,roof:n}=t,r=e.t,o=e.doc.settings.roof.solar??[],i=e.doc.settings.roof.strings??[],s=X(e.doc),a=new Map(o.map(u=>[u.id,De(e.doc,u,s)])),c=(u,d)=>{let h=a.get(u.id),f=Qc(h,u),p=r("solar_summary",{n:f.modules,kwp:Y(e.hass,f.kwp,1)});return g`<div class="nf-row">
      <button class="nf-dev-name" @click=${()=>n.selectField(u.id)}>
        <span>${u.name||`${r("solar_field")} ${d+1}`} · ${h?Kt(e,h):r("solar_face_gone")} · ${p}</span>
      </button>
    </div>`},l=u=>{let d=o.filter(_=>_.string===u.id),h=d.map(_=>Qc(a.get(_.id),_)),f=h.reduce((_,m)=>_+m.modules,0),p=h.reduce((_,m)=>_+m.kwp,0);return g`<p class="nf-sub">🔗 <b>${u.name}</b> · ${r("solar_string_sum",{fields:d.length,n:f,kwp:Y(e.hass,p,1)})}</p>`};return g`<section>
    ${br(t)}
    <h3>☀ ${r("solar_fields")}</h3>
    ${R(r(s.length>0?"solar_hint":"solar_no_roof"))}
    ${o.length>0?g`<div class="nf-room-list">${o.map(c)}</div>`:y}
    ${J(g`<button class="nf-btn nf-primary" ?disabled=${!e.admin||s.length===0} @click=${()=>n.addField()}>+ ${r("solar_add")}</button>`,g`<button class="nf-btn" ?disabled=${!e.admin} @click=${()=>n.addGroundField()}>+ ${r("solar_add_ground")}</button>`,g`<button class="nf-btn" ?disabled=${!e.admin||!t.floorId} @click=${()=>n.addWallField()}>+ ${r("solar_add_wall")}</button>`)}
    ${i.length>0?g`<h4 class="nf-lib-head">${r("solar_strings")}</h4>${i.map(l)}`:y}
  </section>`}function W1(t,e){let{host:n,roof:r}=t,o=n.t,i=H(n.hass,h=>nn(n.hass,h)),s=n.doc.settings.roof.strings??[],a=s.find(h=>h.id===e.string),c=[["",o("solar_string_none")],...s.map(h=>[h.id,h.name]),["new",`+ ${o("solar_string_new")}`]],l=D(n,o("solar_string"),e.string??"",c,h=>r.setString(h===""?null:h),{wide:!0});if(!a)return g`${l}${I(n,o("solar_entity"),e.entity??null,void 0,i,h=>r.patchField({entity:h==="none"?null:h}))}`;let u=n.hass?Pe(n.hass,n.doc.floors):null,d=n.doc.floors.flatMap(h=>h.furniture.filter(f=>f.type==="inverter").map(f=>({item:f,floor:h}))).map(({item:h,floor:f},p)=>{let _=u?.get(h.id)?.entity,m=h.name?.trim()||(_?G(n.hass,_):"");return[h.id,`${m||`${o("furn_inverter")} ${p+1}`} \xB7 ${f.name}`]});return g`${l}
    ${U(n,o("solar_string_name"),a.name,h=>r.patchString({name:h||a.name}),{wide:!0})}
    ${I(n,o("solar_string_entity"),a.entity??null,void 0,i,h=>r.patchString({entity:h==="none"?null:h}))}
    ${D(n,o("solar_string_inverter"),a.inverter??"",[["",o(d.length>0?"solar_string_inverter_none":"solar_string_inverter_missing")],...d],h=>r.patchString({inverter:h||null}),{wide:!0})}`}function hb(t,e){let{host:n,roof:r}=t,o=n.t,i=x=>r.patchField(x),s=X(n.doc),a=De(n.doc,e,s),c=e.face===je,l=lo(e),u=Qc(a,e),d=l.reduce((x,S)=>x+S,0)-(e.skip?.length??0),h=(n.doc.settings.roof.solar??[]).findIndex(x=>x.id===e.id)+1,f=[...a?[]:[["",o("solar_face_gone")]],...s.map(x=>[x.key,Kt(n,x)]),[je,o("solar_ground")],...nt(n.doc).map(x=>[x.key,Kt(n,x)])],p=x=>{let S=cb(n.doc,e,x);S&&i(S)},_=(x,S,$=se)=>E=>Math.max(x,Math.min(S,$(E))),m=x=>i(mo(n.doc,e,x)),b=x=>i({rotation:(Math.round(x)%360+360)%360||null}),v=a?.wall?"solar_flip_wall":"solar_flip",w=(x,S,$)=>F(n,o(S),e[x]??$,E=>i({[x]:_(.3,3)(E)}),.01,.3),k=!!e.layout?.length&&new Set(e.layout).size>1;return g`<button class="nf-btn nf-back" @click=${()=>r.solarId=null}>‹ ${o("solar_fields")}</button>
    <section>
      ${br(t)}
      <div class="nf-h3row">
        <h3>☀ ${e.name||`${o("solar_field")} ${h}`}</h3>
        ${yr(n,!!e.locked,()=>i({locked:!e.locked}))}
      </div>
      <div class="nf-form">
        ${U(n,o("solar_name"),e.name??"",x=>i({name:x||null}),{wide:!0,placeholder:o("solar_name_hint")})}
        ${D(n,o("solar_face"),a?e.face:"",f,p,{wide:!0})}
        ${F(n,o("solar_rows"),l.length,x=>i(ab(e,x)),1,1)}
        <label class="nf-field" title=${o("solar_cols_hint")}
          >${o("solar_cols")}
          <input
            type="text"
            inputmode="numeric"
            ?disabled=${!n.admin}
            .value=${lb(e)}
            @change=${x=>{let S=sb(x.target.value);S&&i(S)}}
          />
        </label>
      </div>
      ${R(`${a&&!a.unbounded?`${o("solar_face_size",{w:Y(n.hass,a.lu,1),h:Y(n.hass,a.ls,1)})} \xB7 `:""}${o("solar_cols_hint")}`)}
      ${k?wr(n,["left","center","right"].map(x=>[x,o(`solar_align_${x}`)]),e.align??"left",x=>i({align:x})):y}
      ${wr(n,[[!0,o("solar_portrait")],[!1,o("solar_landscape")]],e.portrait!==!1,x=>i({portrait:x}))}
      ${wr(n,[["black",o("solar_look_black")],["blue",o("solar_look_blue")]],e.look==="blue"?"blue":"black",x=>i({look:x}))}
      <div class="nf-form">
        ${w("module_w","solar_module_w",1.13)} ${w("module_h","solar_module_h",1.72)}
        ${F(n,o("solar_wp"),e.wp??ub,x=>i({wp:_(50,1500,Math.round)(x)}),5,50)}
      </div>
      ${J(g`<button class="nf-btn" aria-pressed=${r.picking} ?disabled=${!n.admin} @click=${()=>r.picking=!r.picking}>${r.picking?"\u2713 ":""}${o("solar_pick")}</button>`,e.skip?.length?g`<button class="nf-btn" ?disabled=${!n.admin} @click=${()=>i({skip:null})}>${o("solar_pick_all")}</button>`:y)}
      ${r.picking?R(o("solar_pick_hint")):y}
      <div class="nf-form">
        ${c?g`${F(n,o("solar_base"),e.base??0,x=>i({base:x>.001?Math.min(60,se(x)):null}),.05,0)}
            ${F(n,o("solar_rotation"),e.rotation??0,m,5)}
            ${J(g`<button class="nf-chip" ?disabled=${!n.admin} @click=${()=>m((e.rotation??0)-15)}>↺ 15°</button>`,g`<button class="nf-chip" ?disabled=${!n.admin} @click=${()=>m((e.rotation??0)+15)}>↻ 15°</button>`)}`:g`${F(n,o("solar_u"),e.u,x=>i({u:se(x)}),.05)} ${F(n,o(a?.wall?"solar_v_wall":"solar_v"),e.v,x=>i({v:se(x)}),.05)}`}
        ${a?.flat&&!c?F(n,o("solar_rotation"),e.rotation??0,b,5):y}
        ${a?.wall?F(n,o("solar_tilt_wall"),e.tilt??0,x=>i({tilt:_(0,90,Math.round)(x)}),5,0):y}
        ${a?.flat?F(n,o("solar_tilt"),e.tilt??15,x=>i({tilt:_(0,45,Math.round)(x)}),1,0):y}
        ${a?.flat&&!a.unbounded?O(n,o("solar_rack_ew"),e.rack==="ew",x=>i({rack:x?"ew":null}),{title:o("solar_rack_ew_hint")}):y}
        ${a&&!a.flat&&!a.wall?F(n,o("solar_rack_tilt"),e.tilt??0,x=>i({tilt:_(0,45,Math.round)(x)||null}),1,0):y}
        ${a?.wall||a?.flat?O(n,o(v),!!e.flip,x=>i({flip:x})):y}
      </div>
      ${a?.flat&&!c?J(g`<button class="nf-chip" ?disabled=${!n.admin} @click=${()=>b((e.rotation??0)-90)}>↺ 90°</button>`,g`<button class="nf-chip" ?disabled=${!n.admin} @click=${()=>b((e.rotation??0)+90)}>↻ 90°</button>`):y}
      <p class="nf-sub">
        ${o("solar_summary",{n:u.modules,kwp:Y(n.hass,u.kwp,1)})}${u.modules<d?g` · <b>${o("solar_partial",{n:u.modules,total:d})}</b>`:y}
      </p>
      <h4 class="nf-lib-head">🔗 ${o("solar_string")}</h4>
      <div class="nf-form">${W1(t,e)}</div>
      ${R(o("solar_string_hint"))} ${R(o("solar_form_hint"))}
      ${n.admin?J(g`<button class="nf-btn" ?disabled=${!a} @click=${()=>a&&i({...nr(a,e.id),portrait:e.portrait})}>${o("solar_fit")}</button>`,g`<button class="nf-btn nf-danger" @click=${()=>r.removeField()}>${o("delete")}</button>`):y}
    </section>`}var fb=t=>Math.round(t*1e3)/1e3,Us=class{ctx;sectionSel=null;windowSel=null;chimneySel=null;fieldSel=null;pickMode=!1;constructor(e){this.ctx=e}get sectionId(){return this.sectionSel}set sectionId(e){this.sectionSel=e,this.ctx.refresh()}get windowId(){return this.windowSel}set windowId(e){this.windowSel=e,this.ctx.refresh()}get chimneyId(){return this.chimneySel}set chimneyId(e){this.chimneySel=e,e&&(this.windowSel=null),this.ctx.refresh()}get solarId(){return this.fieldSel}set solarId(e){this.fieldSel=e,this.ctx.refresh()}get picking(){return this.pickMode}set picking(e){this.pickMode=e,this.ctx.refresh()}get doc(){return this.ctx.host.doc}get settings(){return this.doc.settings.roof}get admin(){return this.ctx.host.admin}get section(){return this.sectionSel?this.settings.sections?.find(e=>e.id===this.sectionSel):void 0}get window(){return this.windowSel?this.settings.windows?.find(e=>e.id===this.windowSel):void 0}get chimney(){return this.chimneySel?this.settings.chimneys?.find(e=>e.id===this.chimneySel):void 0}get field(){return this.fieldSel?this.settings.solar?.find(e=>e.id===this.fieldSel):void 0}isFixed(e){return!!e&&(!!e.locked||!!this.doc.settings.lock_plan)}useSections(e=!1){if(!this.admin)return;let n=(this.settings.sections??[]).length>0;e&&n&&!this.ctx.confirm(this.ctx.host.t("roof_regen_confirm"))||(this.ctx.host.change(r=>{!n&&!e&&oc(r),r.settings.roof.type="custom",(e||!n&&!(r.settings.roof.sections??[]).length)&&(r.settings.roof.sections=ro(r,()=>C("roof")))}),this.sectionId=null)}addSection(e,n){if(!this.admin)return;let r=Lm(this.doc,e,n);this.ctx.host.change(o=>{oc(o),o.settings.roof.type="custom",o.settings.roof.sections=[...o.settings.roof.sections??[],r]}),this.sectionId=r.id}takeOutline(){let e=this.ctx.host.floor;if(!e||!this.sectionSel||!this.admin)return;let{wall_exterior:n,wall_interior:r}=this.doc.settings,o=nl(e.rooms,e.walls??[],n,r);if(!o)return;let i=o.map(([s,a])=>[fb(s),fb(a)]);this.patchSection({shape:"flat",points:i,...en(i)})}addDormer(e){let n=this.section;if(!n||!this.admin)return;let r=rl(n,e,C("roof"));this.ctx.host.change(o=>{o.settings.roof.sections=[...o.settings.roof.sections??[],r]}),this.sectionId=r.id}patchSection(e){let n=this.sectionSel;!n||!this.admin||this.ctx.host.change(r=>{let o=r.settings.roof.sections?.find(i=>i.id===n);o&&Object.assign(o,e)})}removeCorner(e){let n=this.sectionSel;!n||!this.admin||this.ctx.host.change(r=>{let o=r.settings.roof.sections?.find(i=>i.id===n);o&&Vm(o,e)})}removeSection(){let e=this.sectionSel;!e||!this.admin||(this.ctx.host.change(n=>n.settings.roof.sections=(n.settings.roof.sections??[]).filter(r=>r.id!==e)),this.sectionId=null)}removeSelected(){this.window?this.removeWindow():this.chimney?this.removeChimney():this.section&&this.removeSection()}duplicateSection(){let e=this.section;if(!e||!this.admin)return;let n=Hm(e);this.ctx.host.change(r=>r.settings.roof.sections=[...r.settings.roof.sections??[],n]),this.sectionId=n.id}addWindow(){if(!this.admin)return;let e=this.doc.settings.north??0,n=X(this.doc),o=(this.section?.dormer?n.find(s=>s.key===`${this.section.id}:front`):void 0)??bo(n.filter(s=>!s.flat&&s.side!=="front"),e)??n[0];if(!o)return;let i=go(o,C("rwin"));this.ctx.host.change(s=>s.settings.roof.windows=[...s.settings.roof.windows??[],i]),this.windowSel=i.id,this.sectionId=null}patchWindow(e){let n=this.windowSel;!n||!this.admin||this.ctx.host.change(r=>{let o=r.settings.roof.windows?.find(s=>s.id===n);if(!o)return;Object.assign(o,e);let i=X(r).find(s=>s.key===o.face);i&&Object.assign(o,St(i,Ht(o)))})}removeWindow(){let e=this.windowSel;!e||!this.admin||(this.ctx.host.change(n=>n.settings.roof.windows=(n.settings.roof.windows??[]).filter(r=>r.id!==e)),this.windowId=null)}addChimney(){if(!this.admin)return;let e=X(this.doc),n=e.find(o=>!o.flat)??e[0];if(!n)return;let r=_o(n,C("chim"));this.ctx.host.change(o=>o.settings.roof.chimneys=[...o.settings.roof.chimneys??[],r]),this.chimneySel=r.id,this.windowSel=null,this.sectionId=null}patchChimney(e){let n=this.chimneySel;!n||!this.admin||this.ctx.host.change(r=>{let o=r.settings.roof.chimneys?.find(s=>s.id===n);if(!o)return;Object.assign(o,e);let i=X(r).find(s=>s.key===o.face);i&&Object.assign(o,St(i,bt(o,i)))})}removeChimney(){let e=this.chimneySel;!e||!this.admin||(this.ctx.host.change(n=>n.settings.roof.chimneys=(n.settings.roof.chimneys??[]).filter(r=>r.id!==e)),this.chimneyId=null)}addField(){if(!this.admin)return;let e=X(this.doc),n=new Set((this.settings.solar??[]).map(i=>i.face)),r=this.doc.settings.north??0,o=bo(e.filter(i=>!n.has(i.key)),r)??bo(e,r);o&&(this.appendField(nr(o,C("pv"))),this.sectionSel=null)}addWallField(){let e=this.ctx.floorId()??this.doc.floors[0]?.id,n=this.admin&&e?fl(this.doc,C("pv"),e):null;n&&this.appendField(n)}addGroundField(){this.admin&&this.appendField(po(this.doc,C("pv")))}appendField(e){this.ctx.host.change(n=>n.settings.roof.solar=[...n.settings.roof.solar??[],e]),this.solarId=e.id}selectField(e){this.fieldSel=e,this.sectionSel=null;let n=this.settings.solar?.find(r=>r.id===e);n?.face.startsWith("wall:")&&this.ctx.setFloorId(n.face.split(":")[1]),this.ctx.refresh()}patchField(e){this.editField((n,r)=>{Object.assign(n,e);let o=De(r,n);o&&Object.assign(n,St(o,n))})}toggleCell(e){this.editField(n=>n.skip=ib(n.skip,e))}editField(e){let n=this.fieldSel;!n||!this.admin||this.ctx.host.change(r=>{let o=r.settings.roof.solar?.find(i=>i.id===n);o&&e(o,r)})}setString(e){let n=this.fieldSel;!n||!this.admin||this.ctx.host.change(r=>ob(r.settings.roof,n,e,{id:C("str"),name:o=>this.ctx.host.t("solar_string_n",{n:o})}))}patchString(e){let n=this.field?.string;!n||!this.admin||this.ctx.host.change(r=>{let o=r.settings.roof.strings?.find(i=>i.id===n);o&&Object.assign(o,e)})}removeField(){let e=this.fieldSel;!e||!this.admin||(this.ctx.host.change(n=>{n.settings.roof.solar=(n.settings.roof.solar??[]).filter(r=>r.id!==e),Jc(n.settings.roof)}),this.solarId=null)}floorsTopDown(){return[...this.doc.floors].sort((e,n)=>n.elevation-e.elevation)}};var pb=(t,e)=>t.floors.flatMap(n=>n.furniture).find(n=>n.type===e),V1=t=>!t||t==="none";async function mb(t){let e;try{e=await t.hass.callWS({type:"energy/get_prefs"})}catch{return{kind:"failed"}}let n=yp(t.hass,e),r=0,o=(i,s,a)=>{if(!a)return;let c=pb(t.doc(),i);!c&&t.canAdd()&&(t.addDevice(i),c=pb(t.doc(),i)),!(!c||!V1(c[s]))&&(t.setField(c.id,s,a),r++)};return o("meter","power",n.grid),o("inverter","power",n.solar),o("home_battery","power",n.battery),o("home_battery","soc",n.battery_soc),{kind:"done",filled:r}}var N1=/garage|carport/,B1=/hwr|hauswirt|technik|keller|abstell|utility|basement|boiler|heiz/,K1=/flur|diele|eingang|hall|entr|lobby/,gb=.25,vr=t=>Math.round(t*1e3)/1e3;function G1(t,e,n){let r=e.rooms.filter(u=>u.points.length>=3),o=u=>r.find(d=>u.test(n.roomLabel(d).toLowerCase())),i=r.find(u=>e.furniture.some(d=>d.type==="parking"&&W([d.x,d.z],u.points))),s=o(N1)??i,a=o(B1),c=t==="wallbox"?s:t==="meter"?a??o(K1)??s:a??s,l=[...r].sort((u,d)=>Math.abs(pe(d.points))-Math.abs(pe(u.points)))[0];return c??n.selected??l}function j1(t,e){let[n,r]=Me(t.points),o=t.points.some((s,a)=>!e.has(a)),i=null;return t.points.forEach((s,a)=>{if(o&&e.has(a))return;let c=t.points[(a+1)%t.points.length],l=Math.hypot(c[0]-s[0],c[1]-s[1]);if(i&&l<=i.length)return;let u=[(s[0]+c[0])/2,(s[1]+c[1])/2],d=[-(c[1]-s[1])/l+0,(c[0]-s[0])/l+0];(n-u[0])*d[0]+(r-u[1])*d[1]<0&&(d=[0-d[0],0-d[1]]),i={mid:u,inward:d,length:l}}),i}function _b(t,e,n,r){let[o,i,s]=kt(t),a={id:C("furniture"),type:t,rotation:0,w:o,d:i,h:s,variant:null};if(t==="grid_point"){let f=vp(e),[p,_]=f?[f.x,f.z]:r.fallback;return{...a,x:vr(p),z:vr(_)}}let c=G1(t,n,r),[l,u]=c?Me(c.points):r.fallback;if(c){let f=new Set(n.openings.filter(_=>_.room_id===c.id).map(_=>_.edge)),p=j1(c,f);p&&([l,u]=[p.mid[0]+p.inward[0]*(i/2+gb),p.mid[1]+p.inward[1]*(i/2+gb)])}let d={...a,x:vr(l),z:vr(u)},h=c?Hi({...n,furniture:[...n.furniture,d]},d,e.settings):null;return h?{...d,x:vr(h.x),z:vr(h.z),rotation:h.rotation}:d}var qs=class{limit;undoStack=[];redoStack=[];constructor(e=100){this.limit=e}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}record(e){this.undoStack.push(JSON.stringify(e)),this.undoStack.length>this.limit&&this.undoStack.shift(),this.redoStack=[]}undo(e){let n=this.undoStack.pop();return n===void 0?null:(this.redoStack.push(JSON.stringify(e)),JSON.parse(n))}redo(e){let n=this.redoStack.pop();return n===void 0?null:(this.undoStack.push(JSON.stringify(e)),JSON.parse(n))}};var eu=t=>Math.round(t*1e3)/1e3,kr="unmovable",Zs="no change";function bb(t,e,n,r,o=[]){let i=s=>[eu(s[0]+n),eu(s[1]+r)];switch(e.kind){case"device":return t.placements.some(s=>s.entity_id===e.id)?{apply(s){let a=s.placements.find(c=>c.entity_id===e.id);a&&([a.x,a.z]=i([a.x,a.z]))}}:kr;case"furniture":return{apply(s){let a=s.furniture.find(c=>c.id===e.id);a&&([a.x,a.z]=i([a.x,a.z]))}};case"wall":return{apply(s){let a=(s.walls??[]).find(c=>c.id===e.id);a&&([a.a,a.b]=[i(a.a),i(a.b)])}};case"outdoor":return{apply(s){let a=s.outdoor.find(c=>c.id===e.id);a&&(a.points=a.points.map(i))}};case"opening":{let s=t.openings.find(v=>v.id===e.id),a=s?$e(s,t.rooms,t.walls??[]):null;if(!s||!a)return kr;let c=a.room.points[a.edge],l=a.room.points[(a.edge+1)%a.room.points.length],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1,d=(n*(l[0]-c[0])+r*(l[1]-c[1]))/u;if(Math.abs(d)<1e-9)return Zs;let h=tn(t.openings,s),f=!s.wall&&h.length>1?ir(a.room,h):null;if(f){let v=Math.max(0,Math.min(yo(a.room)-f.width,f.from+d));return Math.abs(v-f.from)<1e-9?Zs:{apply(w){let k=w.openings.find(S=>S.id===e.id),x=k?wo(w.openings,a.room,k,v,f.width):null;x&&(w.openings=x)}}}let p=Math.min(s.width,u)/2,[_,m]=Jn(o,s,a)??[p,u-p],b=eu(Math.min(m,Math.max(_,s.offset+d)));return{apply(v){let w=v.openings.find(k=>k.id===e.id);w&&(w.offset=b)}}}case"room":{let s=t.rooms.find(c=>c.id===e.id);if(!s)return kr;let a=new Set(t.placements.filter(c=>W([c.x,c.z],s.points)).map(c=>c.entity_id));return{apply(c){let l=c.rooms.find(u=>u.id===e.id);if(l){if(e.corner!==null&&e.corner<l.points.length){l.points[e.corner]=i(l.points[e.corner]);return}l.points=l.points.map(i);for(let u of c.placements)a.has(u.entity_id)&&([u.x,u.z]=i([u.x,u.z]))}}}}}}var Xs=t=>Math.round(t*1e3)/1e3,Ys=t=>(t+90)%360;function yb(t,e,n){let r=o=>[o.x,o.z]=e([o.x,o.z]);for(let o of t.rooms)o.points=o.points.map(e),n&&o.floor_direction!=null&&(o.floor_direction=Ys(o.floor_direction));for(let o of t.furniture)r(o),n&&(o.rotation=Ys(o.rotation));for(let o of t.placements)r(o),n&&(o.rotation=Ys(o.rotation??0));for(let o of t.outdoor)o.points=o.points.map(e);for(let o of t.walls??[])[o.a,o.b]=[e(o.a),e(o.b)];t.background&&(r(t.background),n&&(t.background.rotation=Ys(t.background.rotation??0)))}function U1(t,e){for(let r of t.settings.roof.sections??[]){let o=[e([r.x0,r.z0]),e([r.x1,r.z0]),e([r.x1,r.z1]),e([r.x0,r.z1])],[i,s]=[o.map(a=>a[0]),o.map(a=>a[1])];[r.x0,r.x1,r.z0,r.z1]=[Math.min(...i),Math.max(...i),Math.min(...s),Math.max(...s)],r.points&&(r.points=r.points.map(e))}let n=t.energy.meter;n&&([n.x,n.z]=e([n.x,n.z]))}function wb(t,e,n,r){if(e.allFloors){for(let o of t.floors)yb(o,n,r);U1(t,n)}else{let o=t.floors.find(i=>i.id===e.floorId);o&&yb(o,n,r)}}function vb(t,e,n,r){wb(t,e,([o,i])=>[Xs(o+n),Xs(i+r)],!1)}function q1(t,e){let r=(e.allFloors?t.floors:t.floors.filter(s=>s.id===e.floorId)).flatMap(s=>s.rooms.flatMap(a=>a.points));if(r.length===0)return null;let[o,i]=[r.map(s=>s[0]),r.map(s=>s[1])];return[(Math.min(...o)+Math.max(...o))/2,(Math.min(...i)+Math.max(...i))/2]}function kb(t,e){let n=q1(t,e);if(!n)return!1;let[r,o]=n;return wb(t,e,([i,s])=>[Xs(r-(s-o)),Xs(o+(i-r))],!0),!0}var Js=class{onChange;ids={room:null,opening:null,furniture:null,device:null,outdoor:null,wall:null};cornerSel=null;edgeSel=null;constructor(e){this.onChange=e}set(e,n){this.ids[e]=n,this.onChange()}get room(){return this.ids.room}set room(e){this.set("room",e)}get opening(){return this.ids.opening}set opening(e){this.set("opening",e)}get furniture(){return this.ids.furniture}set furniture(e){this.set("furniture",e)}get device(){return this.ids.device}set device(e){this.set("device",e)}get outdoor(){return this.ids.outdoor}set outdoor(e){this.set("outdoor",e)}get wall(){return this.ids.wall}set wall(e){this.set("wall",e)}get corner(){return this.cornerSel}set corner(e){this.cornerSel=e,this.onChange()}get edge(){return this.edgeSel}set edge(e){this.edgeSel=e,this.onChange()}select(e,n,r){let o=this.ids.room,i={room:null,opening:null,furniture:null,device:null,outdoor:null,wall:null};i[e]=n,e==="room"?i.room=n:e!=="outdoor"&&e!=="wall"&&(i.room=o),e==="device"&&n&&(i.room=r.roomOfDevice(n)??i.room),e==="opening"&&n&&(i.room=r.roomOfOpening(n)??i.room),(e!=="room"||n!==o)&&(this.cornerSel=null),this.edgeSel=null,this.ids=i,this.onChange()}get target(){for(let e of["device","opening","furniture","wall","outdoor","room"]){let n=this.ids[e];if(n)return{kind:e,id:n}}return null}};var Qs=class{onChange;menuOpen=!1;packagesOpen=!1;draft=null;shiftXMetres=0;shiftZMetres=0;wholeHouse=!1;line=null;query="";source="area";unfolded=new Set;copyChoice=null;objectText="";objectKind="all";constructor(e){this.onChange=e}get objectQuery(){return this.objectText}set objectQuery(e){this.objectText=e,this.onChange()}get objectFilter(){return this.objectKind}set objectFilter(e){this.objectKind=e,this.onChange()}get floorMenu(){return this.menuOpen}set floorMenu(e){this.menuOpen=e,this.onChange()}get floorCopy(){return this.copyChoice}set floorCopy(e){this.copyChoice=e,this.onChange()}imageChoiceNow={furniture:!0,dimensions:!0,names:!0};get imageChoice(){return this.imageChoiceNow}set imageChoice(e){this.imageChoiceNow=e,this.onChange()}get packages(){return this.packagesOpen}set packages(e){this.packagesOpen=e,this.onChange()}get spots(){return this.draft}set spots(e){this.draft=e,this.onChange()}get shiftX(){return this.shiftXMetres}set shiftX(e){this.shiftXMetres=e,this.onChange()}get shiftZ(){return this.shiftZMetres}set shiftZ(e){this.shiftZMetres=e,this.onChange()}get shiftAll(){return this.wholeHouse}set shiftAll(e){this.wholeHouse=e,this.onChange()}get notice(){return this.line}set notice(e){this.line=e,this.onChange()}get deviceQuery(){return this.query}set deviceQuery(e){this.query=e,this.onChange()}get deviceSource(){return this.source}set deviceSource(e){this.source=e,this.query="",this.onChange()}isUnfolded(e){return this.unfolded.has(e)}toggleUnfolded(e){let n=new Set(this.unfolded);n.delete(e)||n.add(e),this.unfolded=n,this.onChange()}};var xb="nextfloor.sideFolds",tu=t=>t.getAttribute("data-fold")||null;function nu(t){try{let e=JSON.parse(t.getItem(xb)??"{}");return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}}function $b(t,e,n){try{t.setItem(xb,JSON.stringify({...nu(t),[e]:n}))}catch{}}function ru(){try{return localStorage}catch{return{getItem:()=>null,setItem:()=>{}}}}var Z1=/garage|carport|keller|cellar|basement|technik|heizung|heizraum|boiler|utility|werkstatt|schuppen|shed|dachboden|attic/i,qo=t=>t.living??!Z1.test(t.name),Y1=.1,Sb=t=>({x0:Math.min(...t.map(e=>e[0])),x1:Math.max(...t.map(e=>e[0])),z0:Math.min(...t.map(e=>e[1])),z1:Math.max(...t.map(e=>e[1]))});function ou(t,e,n,r,o=Y1){if(n.points.length<3)return{roomId:n.id,floor:0,living:0,low:0};let i=Sb(n.points),s=r.filter(p=>{let _=Sb(p.footprint);return _.x1>=i.x0&&_.x0<=i.x1&&_.z1>=i.z0&&_.z0<=i.z1}),a=e.elevation+(n.ceiling!=null&&n.ceiling>0?n.ceiling:e.height),c=(t.settings.roof?.sections??[]).some(p=>!p.open),l=Ma(n),u=0,d=0,h=0;for(let p=i.x0+o/2;p<i.x1;p+=o)for(let _=i.z0+o/2;_<i.z1;_+=o){if(!W([p,_],n.points)||s.some(v=>W([p,_],v.footprint)))continue;let m=c?no(t,p,_):null,b=Math.min(a,m??1/0)-e.elevation-l;b>=2?u++:b>=1?d++:h++}let f=o*o;return{roomId:n.id,floor:(u+d+h)*f,living:qo(n)?(u+d/2)*f:0,low:(d+h)*f}}var Mb=new WeakMap;function Cn(t,e){if(e.layer)return[];let n=Mb.get(e);if(n&&n.roof===t.settings.roof)return n.areas;let r=X1(t,e);return Mb.set(e,{roof:t.settings.roof,areas:r}),r}function X1(t,e){let n=me(e.rooms,ve(t.settings),e.walls??[]).walls;return e.rooms.map(r=>ou(t,e,r,n))}var xr=t=>t.reduce((e,n)=>({floor:e.floor+n.floor,living:e.living+n.living,low:e.low+n.low}),{floor:0,living:0,low:0});function Eb(t,e,n){let r=t.floors.length,o=e?.name??(r===0?n.first:n.next(r));return{...Ye(C("floor"),o,Hd(t.floors,e?.level)),ha_floor:e?.floor_id??null}}function iu(t,e){let n=t.findIndex(o=>o.elevation>e.elevation),r=n<0?t.length:n;return[...t.slice(0,r),e,...t.slice(r)]}function Rb(t,e,n){let r=t.findIndex(s=>s.id===e),o=r+n;if(r<0||o<0||o>=t.length)return[...t];let i=[...t];return[i[r],i[o]]=[i[o],i[r]],i}function Ab(t,e){let n=new Set(t.floors.map(r=>r.ha_floor));return Object.values(e??{}).filter(r=>!n.has(r.floor_id)).sort((r,o)=>(r.level??99)-(o.level??99)||r.name.localeCompare(o.name))}function $r(t,e,n){if(!e.ha_floor)return[];let r=new Set(t.floors.flatMap(o=>o.rooms.map(i=>i.area_id)));return Object.values(n??{}).filter(o=>o.floor_id===e.ha_floor&&!r.has(o.area_id)).sort((o,i)=>o.name.localeCompare(i.name))}function Fb(t,e,n){return Object.values(n??{}).filter(r=>r.floor_id===e.ha_floor||!t.floors.some(o=>o.ha_floor===r.floor_id))}function zb(t,e,n,r,o=C){let i=structuredClone(e),s=t.floors.reduce((u,d)=>Math.max(u,d.elevation+d.height),e.elevation+e.height),a=new Map,c=new Map;i.id=o("floor"),i.name=n,i.elevation=Math.round(s*1e3)/1e3,i.ha_floor=null,i.start_view=null,i.rooms=i.rooms.map(u=>{let d=o("room");return a.set(u.id,d),{...u,id:d,area_id:null}}),i.walls=(i.walls??[]).map(u=>{let d=o("wall");return c.set(u.id,d),{...u,id:d}}),i.openings=i.openings.filter(u=>a.has(u.room_id)).map(u=>({...u,id:o("opening"),room_id:a.get(u.room_id),wall:u.wall?c.get(u.wall)??null:u.wall}));let l=new Set(["meter","inverter","home_battery","wallbox","grid_point"]);return i.furniture=r.furniture?i.furniture.filter(u=>!l.has(u.type)).map(u=>t$({...u,id:o("furniture")})):[],i.placements=r.devices?i.placements:[],i.outdoor=r.outdoor?i.outdoor.map(u=>({...u,id:o("outdoor")})):[],i}var J1=["entity","power","fan_entity","room_sensor"],Q1=["door_left","map_camera","map_dock","door_right","soc","charge","export","status","temp_entity","temp_entity2","state_entity","state_entity2","screen_device","color_entity","care_entity","readout_entity","cover_entity","type_entity","parent_meter","car","tap"],e$=["gang_entities","pictures","types","meter_floors","show_when","extra_lights","screen_sources"];function t$(t){let e={...t};for(let n of J1)(n==="entity"||n==="power"||e[n]!=null)&&(e[n]="none");for(let n of Q1)e[n]!=null&&(e[n]=null);for(let n of e$)delete e[n];return e}function Tb(t,e,n,r){let o=t.floors.find(c=>c.id===e),i=t.floors.find(c=>c.id===r);if(!o||!i||o===i)return!1;let s=o.furniture.findIndex(c=>c.id===n);if(s<0)return!1;let[a]=o.furniture.splice(s,1);return i.furniture.push(a),!0}function n$(t,e,n,r){if(e.layer||!e.rooms.length)return y;let o=t.t,i=xr(Cn(t.doc,e)).living,s=xr(t.doc.floors.flatMap(a=>Cn(t.doc,a))).living;return g`<p class="nf-sub nf-wide" title=${o("living_area_hint")}>
      ${o(t.doc.floors.length>1?"living_area_floor_house":"living_area_floor",{floor:Ve(t.hass,i),house:Ve(t.hass,s)})}
    </p>
    <div class="nf-actions nf-wide"><button class="nf-btn" title=${o("print_plan_hint")} @click=${()=>n.print()}>🖨️ ${o("print_plan")}</button></div>
    ${r$(t,n,r)}`}function r$(t,e,n){let r=t.t,o=n.imageChoice,i=s=>n.imageChoice={...o,...s};return g`${O(t,r("image_furniture"),o.furniture,s=>i({furniture:s}))}
    ${O(t,r("image_dimensions"),o.dimensions,s=>i({dimensions:s}))}
    ${O(t,r("image_names"),o.names,s=>i({names:s}))}
    <div class="nf-actions nf-wide">
      <button class="nf-btn" title=${r("image_export_hint")} @click=${()=>e.exportImage(o,!1)}>🖼 ${r("image_export")}</button>
      ${t.doc.floors.length>1?g`<button class="nf-btn" @click=${()=>e.exportImage(o,!0)}>🖼 ${r("image_export_all")}</button>`:y}
    </div>`}function o$(t,e,n,r){let o=Ab(t.doc,t.hass?.floors),i=()=>o.length>0?e.floorMenu=!e.floorMenu:n.addFloor(null);return g`<div class="nf-floor-list">
      ${[...t.doc.floors].reverse().map(s=>g`<button class="nf-chip" aria-pressed=${s.id===r} @click=${()=>n.openFloor(s.id)}>${s.name}</button>`)}
      ${t.admin?g`<button class="nf-btn" aria-expanded=${e.floorMenu} @click=${i}>+ ${t.t("add_floor")}</button>`:y}
    </div>
    ${t.admin&&e.floorMenu?g`<div class="nf-floor-menu">
          ${R(t.t("floor_from_ha"))}
          ${o.map(s=>g`<button class="nf-btn" @click=${()=>n.addFloor(s)}>${s.name}${s.level!=null?g` <span class="nf-sub">· ${t.t("level",{n:s.level})}</span>`:y}</button>`)}
          <button class="nf-btn" @click=${()=>n.addFloor(null)}>${t.t("floor_empty")}</button>
        </div>`:y}`}function i$(t,e,n,r){let o=(i,s,a)=>g`<input type="number" step="0.05" .value=${String(s)} aria-label=${i} @change=${c=>a(Number(c.target.value)||0)} />`;return g`<div class="nf-field nf-wide nf-shift" title=${t.t("floor_shift_hint")}>
    <span>${t.t("floor_shift")}</span>
    ${o("X",e.shiftX,i=>e.shiftX=i)} ${o("Z",e.shiftZ,i=>e.shiftZ=i)}
    <button class="nf-btn" ?disabled=${!e.shiftX&&!e.shiftZ} @click=${()=>n.shift()}>${t.t("floor_shift_apply")}</button>
    <button class="nf-btn" title=${t.t("floor_turn_hint")} @click=${()=>n.turn()}>${t.t("floor_turn")}</button>
    <button class="nf-btn" title=${t.t("floor_start_view_hint")} @click=${()=>n.rememberView()}>${t.t("floor_start_view")}</button>
    ${r.start_view?g`<button class="nf-btn" title=${t.t("floor_start_view_reset")} @click=${()=>t.change((i,s)=>s.start_view=null)}>↺</button>`:y}
    <label class="nf-check nf-wide" title=${t.t("floor_shift_all_hint")}
      ><input type="checkbox" .checked=${e.shiftAll} @change=${i=>e.shiftAll=i.target.checked} />
      ${t.t("floor_shift_all")}</label
    >
  </div>`}function s$(t,e,n,r){let o=t.t,i=s=>e.floorCopy={...r,...s};return g`<div class="nf-form nf-wide nf-copy-floor">
    ${R(o("floor_copy_hint"),"nf-wide")}
    ${O(t,o("floor_copy_furniture"),r.furniture,s=>i({furniture:s}))}
    ${O(t,o("floor_copy_devices"),r.devices,s=>i({devices:s}),{title:o("floor_copy_devices_hint")})}
    ${O(t,o("floor_copy_outdoor"),r.outdoor,s=>i({outdoor:s}))}
    <div class="nf-actions nf-wide">
      <button class="nf-btn nf-primary" @click=${()=>n.duplicateFloor(r)}>${o("floor_copy_make")}</button>
      <button class="nf-btn" @click=${()=>e.floorCopy=null}>${o("cancel")}</button>
    </div>
  </div>`}function a$(t,e,n,r){let o=t.t,i=l=>t.change((u,d)=>Object.assign(d,l)),s=Fb(t.doc,r,t.hass?.floors),a=$r(t.doc,r,t.hass?.areas),c=[["",o("no_ha_floor")],...s.map(l=>[l.floor_id,l.name])];return g`<div class="nf-form">
    ${U(t,o("floor_name"),r.name,l=>i({name:l}),{wide:!0})}
    ${F(t,o("elevation"),r.elevation,l=>i({elevation:l}))}
    ${t.admin?i$(t,e,n,r):y}
    ${F(t,o("height"),r.height,l=>i({height:Math.max(1,l)}),.05,1)}
    ${Object.keys(t.hass?.floors??{}).length>0?D(t,o("ha_floor"),r.ha_floor??"",c,l=>i({ha_floor:l||null}),{wide:!0}):y}
    ${O(t,o("floor_layer"),!!r.layer,l=>i({layer:l||void 0}),{title:o("floor_layer_hint")})}
    ${I(t,o("floor_power"),r.power_entity??null,void 0,H(t.hass,l=>l.startsWith("sensor.")&&t.hass?.states[l]?.attributes.device_class==="power"),l=>i({power_entity:l&&l!=="none"?l:null}))}
    ${r.power_entity?R(o("floor_power_hint"),"nf-wide"):y}
    ${r.layer?y:de(t,o("wall_paint_floor"),r.wall_paint_outside,t.doc.settings.wall_paint_outside??yi,l=>i({wall_paint_outside:l}),{floor:r.id})}
    ${r.layer?y:D(t,o("wall_material_floor"),r.wall_material_outside??"",[["",o("wall_material_default")],..._n.map(l=>[l,o(`wmat_${l}`)])],l=>i({wall_material_outside:l||null}),{wide:!0})}
    ${n$(t,r,n,e)}
    ${t.admin&&a.length>0?g`<div class="nf-actions nf-wide"><button class="nf-btn nf-primary" title=${o("area_rooms_hint")} @click=${()=>n.addAreaRooms(r)}>${o("area_rooms",{n:a.length})}</button></div>`:y}
    ${t.admin?g`<div class="nf-actions nf-wide">
            <button class="nf-btn" @click=${()=>n.moveFloor(1)}>${o("move_up")}</button>
            <button class="nf-btn" @click=${()=>n.moveFloor(-1)}>${o("move_down")}</button>
            <button class="nf-btn" @click=${()=>e.floorCopy=e.floorCopy?null:{furniture:!0,devices:!1,outdoor:!1}}>${o("floor_copy")}</button>
            <button class="nf-btn nf-danger" @click=${()=>n.deleteFloor()}>${o("delete_floor")}</button>
          </div>
          ${e.floorCopy?s$(t,e,n,e.floorCopy):y}
          <div class="nf-actions nf-wide"><button class="nf-btn" title=${o("gaps_hint")} ?disabled=${r.rooms.length<2} @click=${()=>n.closeGaps()}>${o("gaps_close")}</button>
            <button class="nf-btn" title=${o("rooms_from_walls_hint")} ?disabled=${!r.walls?.length} @click=${()=>n.roomsFromWalls()}>${o("rooms_from_walls")}</button></div>
          ${e.notice?g`<p class="nf-sub nf-wide nf-notice">${e.notice}</p>`:y}`:y}
  </div>`}function Pb(t,e,n,r,o){return g`<section>
    <h3>${t.t("floors")}</h3>
    ${o$(t,e,n,o)} ${r?a$(t,e,n,r):y}
  </section>`}var Ib=["lamp_downlight","lamp_spot","lamp_panel","lamp_ceiling"];function Ob(t,e){let n=be(t.points);return{type:"lamp_downlight",rows:Math.max(1,Math.round((n.z1-n.z0)/1.2)),cols:Math.max(1,Math.round((n.x1-n.x0)/1.2)),entity:e[0]??null}}function ea(t,e){let[n,r,o]=ft[e.type];return Bd(t,e.rows,e.cols).map(([i,s])=>({id:C("furniture"),type:e.type,x:i,z:s,rotation:0,w:n,d:r,h:o,variant:null,entity:e.entity??"none",power:null}))}var su=t=>Math.max(1,Math.min(12,Math.round(t)));var l$=globalThis.__nfAnnounced??new Set;globalThis.__nfAnnounced=l$;var Db=/^(media_player|assist_satellite)\./;function c$(t,e){return e?Object.values(t.entities??{}).filter(n=>!n.hidden&&(n.area_id??(n.device_id?t.devices?.[n.device_id]?.area_id:null))===e).map(n=>n.entity_id):[]}function Lb(t,e){let n=t.states[e];return!n||n.state==="unavailable"?!1:e.startsWith("notify.")?t.entities?.[e]?.platform==="alexa_devices"&&e.endsWith("_announce"):n.state==="off"||n.state==="unknown"?!1:n.attributes.device_class!=="tv"}function Hb(t,e,n){if(n.announce_speaker==="none")return null;if(n.announce_speaker)return n.announce_speaker;if(e&&n.points.length>=3){let i=[...e.placements.filter(s=>Db.test(s.entity_id)).map(s=>({id:s.entity_id,x:s.x,z:s.z})),...e.furniture.filter(s=>s.entity&&Db.test(s.entity)).map(s=>({id:s.entity,x:s.x,z:s.z}))].find(s=>W([s.x,s.z],n.points)&&Lb(t,s.id));if(i)return i.id}let r=c$(t,n.area_id);for(let o of["assist_satellite.","notify.","media_player."]){let i=r.filter(s=>s.startsWith(o)&&Lb(t,s)).sort()[0];if(i)return i}return null}function Cb(t,e,n){return e.rooms.length===0?y:g`<section>
    <h3>${t.t("rooms")}</h3>
    <div class="nf-room-list">
      ${e.rooms.map(r=>g`<button class="nf-row" @click=${()=>n.select(r.id)}>
          <span>${r.name}</span><span class="nf-muted">${Ve(t.hass,Te(r.points))}</span>
        </button>`)}
    </div>
  </section>`}function d$(t,e,n,r){let o=e.spots,i=l=>e.spots={...o,...l},s=ea(n,o).length,a=H(t.hass,l=>/^(light|switch|input_boolean)\./.test(l)),c=Ib.map(l=>[l,t.t(`furn_${l}`)]);return g`<div class="nf-form nf-spot-form">
    ${D(t,t.t("spots_type"),o.type,c,l=>i({type:l}),{wide:!0})}
    ${F(t,t.t("spots_cols"),o.cols,l=>i({cols:su(l)}),1,1)}
    ${F(t,t.t("spots_rows"),o.rows,l=>i({rows:su(l)}),1,1)}
    ${I(t,t.t("furn_entity_light"),o.entity,void 0,a,l=>i({entity:l==="none"?null:l}))}
    <div class="nf-actions nf-wide">
      <button class="nf-btn nf-primary" ?disabled=${s===0} @click=${()=>r.placeSpots()}>${t.t("spots_add",{n:s})}</button>
      <button class="nf-btn" @click=${()=>e.spots=null}>${t.t("cancel")}</button>
    </div>
    ${R(t.t("spots_hint"),"nf-wide")}
  </div>`}function h$(t,e,n,r){return g`<details class="nf-points" ?open=${!n}>
    <summary>${t.t("points")} (${e.points.length})</summary>
    ${e.points.map((o,i)=>g`<div class="nf-point ${i===r.corner?"nf-point-sel":""}">
        <span class="nf-muted">${i+1}</span>
        ${F(t,t.t("x"),o[0],s=>r.setCorner(i,0,s))} ${F(t,t.t("z"),o[1],s=>r.setCorner(i,1,s))}
        ${t.admin?g`<button class="nf-btn" title=${t.t("delete_point")} ?disabled=${e.points.length<=3} @click=${()=>r.removeCorner(i)}>×</button>`:y}
      </div>
      ${i===r.corner?g`<div class="nf-point"><span></span>${F(t,t.t("corner_angle"),fm(e.points,i),s=>r.setCornerAngle(i,s),1)}</div>`:y}`)}
  </details>`}function f$(t,e,n){let r=t.floor,o=r?ou(t.doc,r,e,n):void 0;if(!o||o.floor<=0)return y;let i=t.t;return qo(e)?g`<p class="nf-sub nf-wide" title=${i("living_area_hint")}>
    ${o.low>.05?i("living_area_low",{living:Ve(t.hass,o.living),floor:Ve(t.hass,o.floor),low:Ve(t.hass,o.low)}):i("living_area",{living:Ve(t.hass,o.living)})}
  </p>`:g`<p class="nf-sub nf-wide">${i("living_area_none",{floor:Ve(t.hass,o.floor)})}</p>`}function p$(t,e,n,r){let o=t.t,i=s=>r.patch({ceiling:Math.abs(s-n.height)<.005?null:Math.min(20,Math.max(1,Math.round(s*1e3)/1e3))});return g`${F(t,o("room_ceiling"),e.ceiling??n.height,i,.01,1)}
    ${e.ceiling!=null?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>r.patch({ceiling:null})}>${o("height_auto")}</button>`:y}
    ${R(o("room_ceiling_tip"),"nf-wide")}
    ${e.ceiling!=null&&e.ceiling>n.height+.005?g`<p class="nf-sub nf-wide">${o("room_ceiling_through",{ceiling:Y(t.hass,e.ceiling,2),floor:Y(t.hass,n.height,2)})}</p>`:y}`}function m$(t,e,n,r){let o=t.t;if(!t.hass)return g``;let i=Hb(t.hass,n,{...e,announce_speaker:null}),s=H(t.hass,l=>/^(media_player|assist_satellite)\./.test(l)||l.startsWith("notify.")&&l.endsWith("_announce")),a=e.announce_quiet??null,c=(l,u)=>{if(!u)return r.patch({announce_quiet:null});r.patch({announce_quiet:{from:a?.from??"20:00",to:a?.to??"07:00",[l]:u}})};return g`${I(t,o("room_announce_speaker"),e.announce_speaker??null,i,s,l=>r.patch({announce_speaker:l}))}
    <div class="nf-field nf-wide nf-quiet-time">
      ${o("room_announce_quiet")}
      <span>
        <input type="time" .value=${a?.from??""} ?disabled=${!t.admin} aria-label=${`${o("room_announce_quiet")} 1`} @change=${l=>c("from",l.target.value)} />
        –
        <input type="time" .value=${a?.to??""} ?disabled=${!t.admin} aria-label=${`${o("room_announce_quiet")} 2`} @change=${l=>c("to",l.target.value)} />
        ${a?g`<button class="nf-btn nf-field-btn" ?disabled=${!t.admin} @click=${()=>r.patch({announce_quiet:null})}>×</button>`:y}
      </span>
    </div>
    ${R(o("room_announce_hint"),"nf-wide")}`}function g$(t,e,n){let r=t.t,o=H(t.hass,c=>/^(climate|switch|valve|binary_sensor|input_boolean)\./.test(c)),i=Na(e),s=i.length===0?[null]:i.length<=12?[...i,null]:i,a=c=>l=>n.patch(lh(s.map((u,d)=>d===c?l:u)));return g`${s.map((c,l)=>I(t,r(l?"floor_heating_more":"floor_heating"),c,void 0,o,a(l)))}
  ${i.length?R(r("floor_heating_hint"),"nf-wide"):y}`}function au(t,e,n,r){let o=t.t,i=Jt(n.points),s=be(n.points),a=Object.values(t.hass?.areas??{}).sort((p,_)=>p.name.localeCompare(_.name)),c=[["",o("no_area")],...a.map(p=>[p.area_id,p.name])],l=t.floor?me(t.floor.rooms,ve(t.doc.settings),t.floor.walls??[]).walls:[],u=t.floor?Lh(n,l):null,d=Pd.map(p=>[p,o(`mat_${p}`)]),h=[["",o("wall_material_default")],..._n.map(p=>[p,o(`wmat_${p}`)])],f=p=>g`<button class="nf-btn" @click=${()=>r.applyPackage(p)}><b>${o(`pkg_${p}`)}</b><span>${o(`pkg_${p}_desc`)}</span></button>`;return g`<section>
    <div class="nf-h3row"><h3>${o("room")}</h3>${r.lockButton}</div>
    <div class="nf-form">
      ${U(t,o("room_name"),n.name,p=>r.patch({name:p}),{wide:!0})}
      ${D(t,o("area"),n.area_id??"",c,p=>r.setArea(p),{wide:!0})}
      ${(n.sub_areas??[]).map(p=>g`<span class="nf-chip nf-wide">${t.hass?.areas?.[p]?.name??p} <button class="nf-btn nf-field-btn" ?disabled=${!t.admin} title=${o("delete")} @click=${()=>r.patch({sub_areas:(n.sub_areas??[]).filter(_=>_!==p).length?(n.sub_areas??[]).filter(_=>_!==p):null})}>✕</button></span>`)}
      ${n.area_id?D(t,o("sub_area_add"),"",c.filter(([p])=>p!==n.area_id&&!(n.sub_areas??[]).includes(p)),p=>p&&r.patch({sub_areas:[...n.sub_areas??[],p]}),{wide:!0,title:o("sub_area_hint")}):y}
      ${D(t,o("material"),n.floor_material,d,p=>r.patch({floor_material:p}),{wide:!0})}
      ${de(t,o("floor_color"),n.floor_color,"#8b6a4a",p=>r.patch({floor_color:p}))}
      ${D(t,o("floor_gloss"),n.floor_gloss??"",[["",o("floor_gloss_default")],["matte",o("floor_gloss_matte")],["glossy",o("floor_gloss_glossy")]],p=>r.patch({floor_gloss:p||null}))}
      ${Id.has(n.floor_material)?g`
        ${O(t,o("floor_direction_custom"),n.floor_direction!=null,p=>r.patch({floor_direction:p?0:null}))}
        ${n.floor_direction!=null?F(t,o("floor_direction_angle"),n.floor_direction,p=>r.patch({floor_direction:Math.round((p%360+360)%360*1e3)/1e3}),1):y}
      `:y}
      ${D(t,o("wall_material_room"),n.wall_material??"",h,p=>r.patch({wall_material:p||null}),{wide:!0})}
      ${de(t,o("wall_paint_room"),n.wall_paint,t.doc.settings.wall_paint_inside??wi,p=>r.patch({wall_paint:p}),{floor:t.floor?.id??"",room:n.id})}
      ${t.floor?p$(t,n,t.floor,r):y}
      ${F(t,o("room_floor_offset"),n.floor_offset??0,p=>r.patch({floor_offset:Math.abs(p)<.005?null:Math.max(-2,Math.min(2,Math.round(p*1e3)/1e3))}),.01)}
      ${R(o("room_floor_offset_hint"),"nf-wide")}
      ${I(t,o("room_clean"),n.clean_entity??null,void 0,H(t.hass,p=>/^(script|button|input_button)\./.test(p)),p=>r.patch({clean_entity:p&&p!=="none"?p:null}))}
      ${n.clean_entity?y:R(o("room_clean_hint"),"nf-wide")}
      ${g$(t,n,r)}
      ${m$(t,n,t.floor??null,r)}
      ${u?g`<p class="nf-sub nf-wide" title=${o("room_inner_hint")}>${o("room_inner",{w:ge(t.hass,u[0]),d:ge(t.hass,u[1])})}</p>`:y}
      ${f$(t,n,l)}
      ${O(t,o("room_living"),qo(n),p=>r.patch({living:p===qo({name:n.name,living:null})?null:p}),{title:o("living_area_hint")})}
      ${i?g`${F(t,o("x"),s.x0,p=>r.setRect("x",p))} ${F(t,o("z"),s.z0,p=>r.setRect("z",p))}
          ${F(t,o("width"),s.x1-s.x0,p=>r.setRect("w",p),.01,.05)}
          ${F(t,o("depth"),s.z1-s.z0,p=>r.setRect("d",p),.01,.05)}`:y}
    </div>
    <div class="nf-actions">
      <button class="nf-btn" title=${o("room_start_view_hint")} ?disabled=${!t.admin} @click=${()=>r.rememberView()}>${o("room_start_view")}</button>
      ${n.start_view?g`<button class="nf-btn" title=${o("room_start_view_reset")} ?disabled=${!t.admin} @click=${()=>r.patch({start_view:null})}>↺</button>`:y}
    </div>
    ${r.wallHeights} ${r.climate} ${h$(t,n,i,r)}
    ${t.admin?g`<div class="nf-actions">
          <button class="nf-btn nf-primary" @click=${()=>e.packages=!e.packages}>${o("pkg_open")}</button>
          <button class="nf-btn" @click=${()=>r.openSpots()}>${o("spots_place")}</button>
          <button class="nf-btn" @click=${()=>r.duplicate()}>${o("duplicate")}</button>
          <button class="nf-btn nf-danger" @click=${()=>r.remove()}>${o("delete")}</button>
        </div>`:y}
    ${e.spots?d$(t,e,n,r):y}
    ${e.packages?g`<div class="nf-packages">${af.map(f)}${R(o("pkg_hint"))}</div>`:y}
  </section>`}var Wb=ce`
  :host {
    display: block;
    height: 100%;
  }
  .nf-editor {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    height: 100%;
    min-height: 0;
  }
  .nf-editor:has(> .nf-side-strip) {
    grid-template-columns: minmax(0, 1fr) 52px;
  }
  .nf-side-strip {
    padding: 10px 6px;
    gap: 8px;
    align-items: center;
  }
  .nf-strip-btn {
    width: 40px;
    height: 40px;
    border: 1px solid var(--nf-line);
    border-radius: 12px;
    background: var(--nf-chrome);
    color: var(--nf-text);
    font-size: 18px;
    cursor: pointer;
  }
  .nf-strip-hot {
    border-color: var(--nf-accent);
    color: var(--nf-accent);
  }
  .nf-side-overlay {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(340px, 60%);
    z-index: 6;
    box-shadow: -12px 0 32px rgba(0, 0, 0, 0.45);
  }
  .nf-pin-row {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
  .nf-3d-size {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--nf-muted);
    font-size: 12px;
  }
  .nf-3d-size input {
    width: 58px;
    padding: 4px 6px;
    font: inherit;
    color: var(--nf-text);
    background: var(--nf-chrome-solid);
    border: 1px solid var(--nf-line);
    border-radius: 8px;
  }
  .nf-3d-select {
    font: inherit;
    color: var(--nf-text);
    background: var(--nf-chrome-solid);
    border: 1px solid var(--nf-line);
    border-radius: 999px;
    padding: 4px 10px;
  }
  .nf-editor.nf-narrow {
    grid-template-columns: 1fr;
    grid-template-rows: minmax(360px, 62vh) auto;
    height: auto;
  }
  .nf-main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    min-height: 0;
    min-width: 0;
  }
  /* a row of tools wider than the plan scrolls inside its pill instead of pushing the plan over the side bar (#67) */
  .nf-toolbar .nf-seg {
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .nf-toolbar .nf-seg > button {
    flex: none;
  }
  .nf-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    padding: 8px 10px;
    container-type: inline-size;
  }
  .nf-tool-group[hidden] {
    display: none;
  }
  .nf-tool-icon {
    margin-right: 5px;
  }
  /* a narrow plan: smaller pills so the toolbar stays at two rows; names stay visible on touch, with a mouse only the active tool keeps its name (icons + tooltip) */
  @container (max-width: 1100px) {
    .nf-toolbar {
      gap: 4px;
      padding: 6px 8px;
    }
    .nf-toolbar .nf-seg {
      padding: 2px;
      gap: 1px;
    }
    .nf-toolbar .nf-seg > button {
      font-size: 12px;
      padding: 4px 8px;
    }
    .nf-tool-icon {
      margin-right: 3px;
    }
  }
  /* very narrow and no mouse: the names carry the buttons, the icons go (two rows instead of four) */
  @media not ((hover: hover) and (pointer: fine)) {
    @container (max-width: 800px) {
      .nf-toolbar .nf-seg > button {
        padding: 4px 6px;
      }
      .nf-tool-icon {
        display: none;
      }
    }
  }
  @media (hover: hover) and (pointer: fine) {
    @container (max-width: 1100px) {
      .nf-tool-group > button:not([aria-pressed="true"]) .nf-tool-name {
        display: none;
      }
      .nf-tool-group > button:not([aria-pressed="true"]) .nf-tool-icon {
        margin-right: 0;
      }
    }
  }
  /* phones: the tools as one dropdown instead of a row of eleven buttons */
  .nf-tool-select {
    font: inherit;
    padding: 8px 10px;
    border-radius: 10px;
    border: 1px solid var(--nf-line);
    background: var(--nf-bg2);
    color: var(--nf-text);
  }
  .nf-warn {
    color: var(--nf-warm);
    font-size: 13px;
  }
  .nf-picture-group {
    display: grid;
    gap: 6px;
    margin: 6px 0 10px;
    padding: 8px;
    border: 1px solid var(--nf-line);
    border-radius: 10px;
  }
  .nf-picture-group > select {
    min-width: 0;
  }
  .nf-picture-row {
    display: grid;
    grid-template-columns: 1fr auto auto;
    gap: 6px;
    align-items: center;
    padding: 6px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--nf-line) 40%, transparent);
  }
  .nf-picture-row input[type="url"] {
    grid-column: 1 / -1;
    min-width: 0;
  }
  .nf-picture-row > .nf-sub,
  .nf-picture-row > .nf-picture-camera {
    grid-column: 1 / -1;
  }
  .nf-picture-row.nf-rule-hit {
    outline: 1px solid var(--nf-accent);
  }
  .nf-rule-now {
    grid-column: 1 / -1;
  }
  .nf-rule-hit {
    color: var(--nf-accent);
  }
  .nf-picture-reuse {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .nf-picture-reuse-btn {
    padding: 2px;
    border: 1px solid var(--nf-line);
    border-radius: 6px;
    background: var(--nf-chrome-solid);
    cursor: pointer;
  }
  .nf-picture-reuse-btn img {
    display: block;
    height: 28px;
    max-width: 60px;
    object-fit: contain;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-picture-reuse-btn:hover {
      border-color: var(--nf-accent);
    }
  }
  .nf-picture-thumb {
    max-height: 60px;
    max-width: 100%;
    border-radius: 6px;
    justify-self: start;
  }
  .nf-picture-pick {
    justify-self: start;
  }
  .nf-parking-row {
    display: flex;
    gap: 6px;
    align-items: center;
    margin: 4px 0;
  }
  .nf-parking-row input,
  .nf-parking-row select {
    flex: 1;
    min-width: 0;
  }
  .nf-stage-pair {
    display: flex;
    min-height: 0;
    min-width: 0;
  }
  .nf-stage-pair > .nf-canvas-wrap {
    flex: 1 1 var(--nf-split, 55%);
    min-width: 0;
  }
  .nf-split > .nf-canvas-wrap {
    flex: 0 0 var(--nf-split, 55%);
  }
  .nf-split-handle {
    flex: 0 0 8px;
    cursor: col-resize;
    background: var(--nf-line);
    touch-action: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-split-handle:hover {
      background: var(--nf-accent);
    }
  }
  .nf-editor-3d {
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-width: 240px;
    min-height: 0;
    border-left: 1px solid var(--nf-line);
    container-type: size;
    container-name: nf;
  }
  .nf-editor-3d nf-view3d {
    display: block;
    flex: 1 1 0;
    min-height: 0;
  }
  /* Keep the wall controls above the viewer's own status sensors, even when the controls wrap. */
  .nf-3d-walls {
    flex: 0 0 auto;
    align-self: flex-start;
    flex-wrap: wrap;
    max-width: calc(100% - 20px);
    box-sizing: border-box;
    margin: 10px 10px 0;
  }
  .nf-3d-bar {
    position: absolute;
    left: 50%;
    bottom: 12px;
    transform: translateX(-50%);
    z-index: 3;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    max-width: calc(100% - 24px);
    padding: 6px 8px 6px 14px;
    border-radius: 999px;
    background: var(--nf-chrome);
    box-shadow: var(--nf-shadow);
    font-size: 13px;
  }
  .nf-danger-chip {
    color: var(--nf-danger, #ff6b7a);
  }
  .nf-narrow .nf-stage-pair.nf-split {
    flex-direction: column;
  }
  .nf-narrow .nf-split > .nf-canvas-wrap {
    flex: 1 1 auto;
  }
  .nf-narrow .nf-editor-3d {
    flex: 0 0 42%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid var(--nf-line);
  }
  .nf-canvas-wrap {
    position: relative;
    min-height: 0;
    overflow: hidden;
    background: radial-gradient(ellipse at 50% 35%, var(--nf-bg2), var(--nf-bg) 75%);
  }
  svg.nf-plan {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    cursor: default;
  }
  svg.nf-tool-rect,
  svg.nf-tool-polygon {
    cursor: crosshair;
  }
  .nf-grid-minor {
    stroke: color-mix(in srgb, var(--nf-accent) 5%, transparent);
    stroke-width: 1;
  }
  .nf-grid-major {
    stroke: color-mix(in srgb, var(--nf-soft) 16%, transparent);
    stroke-width: 1;
  }
  .nf-origin {
    fill: color-mix(in srgb, var(--nf-soft) 50%, transparent);
  }
  .nf-ghost {
    fill: none;
    stroke: rgba(138, 155, 184, 0.35);
    stroke-dasharray: 4 4;
  }
  .nf-void {
    fill: rgba(138, 155, 184, 0.12);
    stroke: rgba(138, 155, 184, 0.55);
    stroke-dasharray: 2 3;
  }
  .nf-wall {
    fill: #1b2a47;
  }
  .nf-wall-ext {
    fill: #22345a;
  }
  .nf-room {
    fill: color-mix(in srgb, var(--nf-accent) 5%, transparent);
    stroke: color-mix(in srgb, var(--nf-accent) 75%, transparent);
    stroke-width: 1.5;
    stroke-linejoin: round;
    cursor: pointer;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-room:hover {
      fill: color-mix(in srgb, var(--nf-accent) 9%, transparent);
    }
  }
  .nf-room-sel {
    fill: color-mix(in srgb, var(--nf-accent) 14%, transparent);
    stroke: var(--nf-accent);
    stroke-width: 2.5;
  }
  .nf-room-name {
    fill: var(--nf-text);
    font: 600 13px var(--nf-title-font);
    text-anchor: middle;
  }
  .nf-room-area {
    fill: var(--nf-muted);
    font: 500 11.5px var(--nf-font);
    text-anchor: middle;
    font-variant-numeric: tabular-nums;
  }
  .nf-dim {
    fill: var(--nf-accent);
    font: 600 11.5px var(--nf-font);
    font-weight: var(--nf-dim-weight, 600);
    text-anchor: middle;
    font-variant-numeric: tabular-nums;
    paint-order: stroke;
    stroke: var(--nf-bg);
    stroke-width: var(--nf-dim-stroke, 3px);
  }
  .nf-vertex circle:not(.nf-hit) {
    fill: var(--nf-bg);
    stroke: var(--nf-accent);
    stroke-width: 2;
  }
  .nf-vertex-sel circle:not(.nf-hit) {
    fill: var(--nf-accent);
  }
  .nf-vertex,
  .nf-mid {
    cursor: grab;
  }
  .nf-hit {
    fill: transparent;
  }
  .nf-mid circle:not(.nf-hit) {
    fill: color-mix(in srgb, var(--nf-soft) 35%, transparent);
    stroke: var(--nf-soft);
  }
  .nf-mid path {
    stroke: var(--nf-text);
    stroke-width: 1.5;
  }
  .nf-draft {
    fill: rgba(255, 181, 71, 0.08);
    stroke: var(--nf-warm);
    stroke-width: 2;
    stroke-dasharray: 6 4;
  }
  polyline.nf-draft {
    fill: none;
  }
  .nf-draft-pt {
    fill: var(--nf-warm);
  }
  .nf-draft-first {
    fill: transparent;
    stroke: var(--nf-warm);
    stroke-width: 2;
  }
  .nf-cursor {
    fill: var(--nf-warm);
  }
  .nf-ruler-line {
    stroke: var(--nf-warm);
    stroke-width: 2.5;
    stroke-dasharray: 6 4;
  }
  .nf-ruler-point {
    fill: var(--nf-warm);
    stroke: var(--nf-bg);
    stroke-width: 2;
  }
  .nf-guide {
    stroke: rgba(255, 95, 210, 0.55);
    stroke-dasharray: 3 5;
  }
  .nf-snap {
    fill: none;
    stroke: #ff5fd2;
    stroke-width: 2;
  }
  .nf-dim {
    font: 600 10px var(--nf-font);
    font-weight: var(--nf-dim-weight, 600);
    fill: var(--nf-text);
    paint-order: stroke;
    stroke: var(--nf-bg);
    stroke-width: var(--nf-dim-stroke, 3px);
  }
  .nf-note rect {
    fill: #ffe58a;
    stroke: #8a6d00;
    stroke-width: 1;
  }
  .nf-note text {
    fill: #3a2e00;
    font: 700 13px var(--nf-font);
    pointer-events: none;
  }
  .nf-note-due rect {
    fill: #ffa726;
  }
  .nf-note-sel rect {
    stroke: var(--nf-accent, #03a9f4);
    stroke-width: 3;
  }
  .nf-note {
    cursor: pointer;
  }
  .nf-keys-open {
    position: absolute;
    right: 12px;
    bottom: 30px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1px solid var(--nf-line);
    background: var(--nf-chrome, rgba(20, 28, 48, 0.8));
    color: var(--nf-text);
    font: 700 15px var(--nf-font);
    cursor: pointer;
  }
  .nf-keys {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.35);
    z-index: 20;
  }
  .nf-keys-card {
    max-width: min(520px, 92%);
    max-height: 85%;
    overflow: auto;
    padding: 14px 18px;
    border-radius: 14px;
    background: var(--nf-surface, #1c1c1c);
    box-shadow: var(--nf-shadow);
  }
  .nf-keys dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 6px 14px;
    margin: 8px 0 0;
    font-size: 13px;
  }
  .nf-keys dt {
    white-space: nowrap;
  }
  .nf-keys dd {
    margin: 0;
    color: var(--nf-muted);
  }
  .nf-keys kbd {
    display: inline-block;
    padding: 1px 6px;
    border-radius: 6px;
    border: 1px solid var(--nf-line);
    font: 600 12px var(--nf-font);
  }
  .nf-tour {
    position: absolute;
    left: 16px;
    bottom: 36px;
    max-width: 340px;
    padding: 12px 16px;
    border-radius: 14px;
    background: var(--nf-surface, #1c1c1c);
    border: 1px solid var(--nf-accent, #03a9f4);
    box-shadow: var(--nf-shadow);
    z-index: 15;
  }
  .nf-tour h3 {
    margin: 2px 0 6px;
  }
  .nf-tour p {
    margin: 0 0 10px;
    font-size: 13px;
    line-height: 1.45;
  }
  .nf-tour-step {
    font-size: 11px;
    color: var(--nf-muted);
  }
  .nf-hint {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 8px;
    margin: 0;
    font-size: 12px;
    color: var(--nf-muted);
    pointer-events: none;
  }
  .nf-side {
    border-left: 1px solid var(--nf-line);
    background: var(--nf-chrome-solid);
    overflow-y: auto;
    padding: 8px 10px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
  }
  .nf-narrow .nf-side {
    border-left: none;
    border-top: 1px solid var(--nf-line);
  }
  h3,
  summary {
    margin: 0 0 8px;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--nf-muted);
    font-weight: 600;
  }
  summary {
    cursor: pointer;
    margin: 0;
  }
  details[open] > summary {
    margin-bottom: 8px;
  }
  .nf-floor-list,
  .nf-compass {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px;
    padding: 10px 12px;
    border: 1px solid var(--nf-line);
    border-radius: 12px;
  }
  .nf-compass-dial {
    width: 96px;
    height: 96px;
    flex: none;
  }
  .nf-compass-ring {
    fill: none;
    stroke: var(--nf-line);
    stroke-width: 1.5;
  }
  .nf-compass-up {
    fill: var(--nf-soft);
  }
  .nf-compass-n {
    fill: var(--nf-accent);
  }
  .nf-compass-s {
    fill: color-mix(in srgb, var(--nf-soft) 55%, transparent);
  }
  .nf-compass-label {
    fill: var(--nf-text);
    font-size: 12px;
    font-weight: 700;
    text-anchor: middle;
  }
  .nf-compass-label-s {
    fill: var(--nf-soft);
  }
  .nf-map-settings {
    display: grid;
    gap: 8px;
  }
  .nf-map-move {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .nf-map-arrows {
    display: flex;
    gap: 6px;
  }
  .nf-compass-side {
    display: grid;
    gap: 6px;
    flex: 1 1 200px;
  }
  .nf-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .nf-floor-list .nf-chip {
    box-shadow: none;
    border: 1px solid var(--nf-line);
  }
  .nf-version-actions {
    display: inline-flex;
    gap: 8px;
    white-space: nowrap;
  }
  .nf-diff {
    margin: 2px 0 10px 8px;
    padding-left: 8px;
    border-left: 2px solid color-mix(in srgb, var(--nf-soft, #8a9bb8) 35%, transparent);
  }
  .nf-diff-list {
    list-style: none;
    margin: 0;
    padding: 0;
    font-size: 0.9em;
    line-height: 1.5;
  }
  .nf-check-open {
    width: 100%;
    margin: 0 0 8px;
  }
  .nf-check-floor {
    margin: 10px 0 4px;
    font-size: 0.85em;
    color: var(--nf-muted, #8d9bbd);
  }
  .nf-check-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 6px;
  }
  .nf-check-list li {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 8px;
    align-items: center;
    padding: 6px 8px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--nf-soft, #8a9bb8) 10%, transparent);
  }
  .nf-check-names {
    grid-column: 1 / -1;
    font-size: 0.85em;
  }
  .nf-check-names ul {
    list-style: none;
    margin: 6px 0;
    padding: 0;
    display: grid;
    gap: 4px;
  }
  .nf-check-names li {
    display: flex;
    gap: 6px;
    align-items: center;
    padding: 2px 0;
    background: none;
  }
  .nf-check-all {
    margin: 6px 0 2px;
  }
  .nf-check-names .nf-check-name {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .nf-check-names .nf-check-ignore {
    flex: none;
    margin-left: auto;
  }
  .nf-check-names li small {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--nf-muted, #8d9bbd);
  }
  .nf-check-text {
    font-size: 0.9em;
    line-height: 1.3;
  }
  .nf-check-ok {
    font-size: 1em;
  }
  .nf-studio-view {
    display: block;
    width: 100%;
    max-height: 200px;
    margin: 6px 0 10px;
    background: color-mix(in srgb, var(--nf-soft, #8a9bb8) 10%, transparent);
    border-radius: 8px;
  }
  .nf-studio-glow {
    filter: drop-shadow(0 0 4px rgba(255, 214, 120, 0.8));
  }
  .nf-lib-studio {
    width: 100%;
    margin: 4px 0 8px;
  }
  .nf-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 10px;
  }
  .nf-wide {
    grid-column: 1 / -1;
  }
  .nf-room-list {
    display: grid;
    gap: 2px;
  }
  .nf-objects-find {
    display: grid;
    gap: 6px;
    margin-bottom: 6px;
  }
  .nf-row {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font: inherit;
    color: var(--nf-text);
    background: none;
    border: none;
    border-bottom: 1px solid var(--nf-line);
    padding: 9px 2px;
    cursor: pointer;
    text-align: left;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-row:hover {
      color: var(--nf-accent);
    }
  }
  .nf-check {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--nf-muted);
  }
  .nf-check input {
    accent-color: var(--nf-accent);
  }
  .nf-meter rect {
    fill: #2a2a10;
    stroke: #ffc633;
    stroke-width: 1.5;
  }
  .nf-meter path {
    fill: #ffc633;
  }
  .nf-packages {
    display: grid;
    gap: 6px;
    margin-top: 10px;
  }
  .nf-packages .nf-btn {
    display: grid;
    text-align: left;
    gap: 2px;
  }
  .nf-packages .nf-btn span {
    font-weight: 400;
    font-size: 12px;
    color: var(--nf-muted);
  }
  .nf-arrows {
    display: grid;
    grid-template-columns: repeat(3, 52px);
    grid-template-areas: ". up ." "left . right" ". down .";
    gap: 6px;
    justify-content: center;
  }
  .nf-arrows .nf-btn {
    font-size: 20px;
    padding: 6px 0;
  }
  .nf-arrow-up {
    grid-area: up;
  }
  .nf-arrow-left {
    grid-area: left;
  }
  .nf-arrow-right {
    grid-area: right;
  }
  .nf-arrow-down {
    grid-area: down;
  }
  .nf-measure-list {
    margin: 8px 0;
    padding-left: 22px;
    color: var(--nf-muted);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }
  .nf-library {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 6px;
    margin-top: 8px;
  }
  .nf-library .nf-btn {
    font-weight: 500;
    font-size: 13px;
  }
  /* the library cards: a picture, the name, size and source, a star, and size chips for a model in several sizes */
  .nf-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(86px, 1fr));
    gap: 8px;
    margin-top: 8px;
  }
  .nf-card {
    position: relative;
    display: flex;
    flex-direction: column;
    border-radius: 14px;
    background: var(--nf-chrome);
    box-shadow: 0 0 0 1px var(--nf-line);
  }
  .nf-card-main {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 6px 6px 8px;
    border: 0;
    border-radius: 14px;
    background: none;
    color: var(--nf-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .nf-card-main:hover,
  .nf-card-main:focus-visible {
    background: rgba(127, 127, 127, 0.1);
    outline: none;
  }
  .nf-card-name {
    font-size: 12px;
    font-weight: 500;
    line-height: 1.25;
    overflow-wrap: anywhere;
    hyphens: auto;
  }
  .nf-card-meta {
    font-size: 11px;
    color: var(--nf-muted);
    line-height: 1.25;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .nf-card-star {
    position: absolute;
    top: 3px;
    right: 3px;
    width: 24px;
    height: 24px;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.25);
    color: var(--nf-muted);
    font-size: 15px;
    line-height: 1;
    cursor: pointer;
  }
  .nf-card-star[aria-pressed="true"] {
    color: var(--nf-warm, #ffb547);
  }
  .nf-card-sizes {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 0 6px 8px;
  }
  .nf-size {
    min-width: 34px;
    padding: 3px 6px;
    border: 1px solid var(--nf-line);
    border-radius: 999px;
    background: none;
    color: var(--nf-muted);
    font: inherit;
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
  }
  .nf-size[aria-pressed="true"] {
    border-color: var(--nf-accent);
    color: var(--nf-accent);
  }
  .nf-lib-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
  }
  .nf-lib-chip {
    min-height: 30px;
    padding: 4px 10px;
    font-size: 12px;
    box-shadow: 0 0 0 1px var(--nf-line);
  }
  .nf-lib-chip[aria-pressed="true"] {
    color: var(--nf-accent);
    box-shadow: 0 0 0 1px var(--nf-accent);
  }
  .nf-lib-all {
    width: 100%;
    margin-top: 12px;
  }
  /* the background picture while it is edited: a dashed frame and a corner handle */
  .nf-bg-frame {
    fill: none;
    stroke: var(--nf-accent);
    stroke-width: 1.5;
    stroke-dasharray: 6 4;
    pointer-events: none;
  }
  .nf-bg-handle {
    fill: var(--nf-accent);
    stroke: #041018;
    stroke-width: 2;
    cursor: nwse-resize;
  }
  .nf-furn-body {
    fill: color-mix(in srgb, var(--nf-soft) 10%, transparent);
    stroke: color-mix(in srgb, var(--nf-soft) 55%, transparent);
    stroke-width: 1.2;
    vector-effect: non-scaling-stroke;
    cursor: grab;
  }
  .nf-furn-sym * {
    fill: none;
    stroke: rgba(150, 175, 255, 0.55);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
    pointer-events: none;
  }
  .nf-furn-sym .nf-sym-fill {
    fill: color-mix(in srgb, var(--nf-soft) 28%, transparent);
  }
  .nf-furn-sym .nf-sym-dash {
    stroke-dasharray: 6 4;
  }
  .nf-furn-sym .nf-sym-strong {
    stroke: var(--nf-accent);
    stroke-width: 2;
  }
  .nf-out polygon {
    fill: color-mix(in srgb, var(--nf-soft) 6%, transparent);
    stroke: color-mix(in srgb, var(--nf-soft) 40%, transparent);
    stroke-width: 1;
    stroke-dasharray: 4 3;
    cursor: grab;
  }
  .nf-out-lawn polygon,
  .nf-out-bed polygon,
  .nf-out-wild polygon,
  .nf-out-hedge polygon {
    fill: rgba(61, 224, 160, 0.1);
    stroke: rgba(61, 224, 160, 0.5);
  }
  .nf-out-pool polygon {
    fill: color-mix(in srgb, var(--nf-accent) 18%, transparent);
    stroke: var(--nf-accent);
  }
  .nf-out-terrace polygon {
    fill: rgba(150, 130, 255, 0.12);
  }
  .nf-out .nf-out-line {
    fill: none;
    stroke: color-mix(in srgb, var(--nf-soft) 70%, transparent);
    stroke-width: 3;
    stroke-dasharray: 8 3;
    cursor: grab;
  }
  .nf-out-sel .nf-out-line {
    stroke: var(--nf-accent);
  }
  .nf-wall-grab {
    cursor: grab;
  }
  .nf-vertex-no {
    fill: var(--nf-accent);
    font-size: 11px;
    font-weight: 700;
    pointer-events: none;
  }
  .nf-edge-box {
    margin: 12px 0;
    padding: 10px 12px;
    border: 1px solid color-mix(in srgb, var(--nf-accent) 45%, transparent);
    border-radius: 12px;
    background: color-mix(in srgb, var(--nf-accent) 6%, transparent);
  }
  .nf-edge-box h4 {
    margin: 0 0 4px;
    color: var(--nf-accent);
    font-size: 13px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  /* a wall row: name and length, the height, then the buttons (full height, no wall, cut) in one line;
     a split point gets a line of its own below */
  .nf-edge-height {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: end;
    padding: 4px 6px;
    margin: 0 -6px;
    border-radius: 8px;
  }
  .nf-edge-height > span:first-child {
    flex: 1 1 84px;
    min-width: 84px;
  }
  .nf-ble-bars {
    display: grid;
    gap: 6px;
    margin: 10px 0;
  }
  .nf-ble-row {
    display: grid;
    grid-template-columns: minmax(80px, 1fr) 2fr 36px;
    align-items: center;
    gap: 8px;
    font-size: 12px;
  }
  .nf-ble-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--nf-text);
  }
  .nf-ble-track {
    height: 8px;
    border-radius: 4px;
    background: rgba(127, 127, 127, 0.25);
    overflow: hidden;
  }
  .nf-ble-fill {
    display: block;
    height: 100%;
    border-radius: 4px;
    background: var(--nf-accent, #00e5ff);
    transition: width 0.4s ease-out;
  }
  .nf-ble-db {
    text-align: right;
    font-variant-numeric: tabular-nums;
    color: var(--nf-muted);
  }
  .nf-ble-now {
    margin: 4px 0 10px;
    color: var(--nf-text);
  }
  .nf-ble-learn {
    margin: 8px 0 14px;
    padding: 10px 12px;
    border: 1px solid var(--nf-border, rgba(127, 127, 127, 0.3));
    border-radius: 10px;
  }
  .nf-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .nf-chips .nf-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: default;
    color: var(--nf-text);
  }
  .nf-chip-x {
    border: 0;
    background: none;
    color: var(--nf-muted);
    font: inherit;
    font-size: 16px;
    line-height: 1;
    padding: 0 2px;
    cursor: pointer;
  }
  .nf-quiet-time > span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .nf-quiet-time input {
    flex: 1 1 0;
  }
  .nf-edge-height > .nf-field {
    flex: 1 1 90px;
    min-width: 0;
  }
  .nf-edge-height > .nf-muted {
    flex: 1 1 90px;
    align-self: center;
  }
  .nf-edge-height > .nf-btn {
    flex: 0 0 auto;
    white-space: nowrap;
    padding-left: 10px;
    padding-right: 10px;
  }
  .nf-edge-height > .nf-split-row {
    flex: 1 1 100%;
    display: flex;
    gap: 6px;
    align-items: end;
  }
  .nf-edge-height > .nf-split-row > .nf-field {
    flex: 1;
  }
  .nf-edge-on {
    background: color-mix(in srgb, var(--nf-accent) 14%, transparent);
  }
  .nf-edge-low b {
    color: var(--nf-accent);
  }
  .nf-wall-low {
    opacity: 0.55;
  }
  .nf-dev-source {
    display: flex;
    margin: 8px 0;
  }
  .nf-dev-source button {
    flex: 1 1 0;
    min-width: 0;
    padding: 6px 4px;
    font-size: 12px;
    line-height: 1.2;
    white-space: normal;
    text-align: center;
    border-radius: 10px;
  }
  .nf-place-all {
    margin: 10px 0 0;
  }
  .nf-roof-sec polygon {
    fill: color-mix(in srgb, #ffb547 10%, transparent);
    stroke: #ffb547;
    stroke-width: 2;
    stroke-dasharray: 8 6;
    cursor: move;
  }
  .nf-roof-sel polygon {
    fill: color-mix(in srgb, var(--nf-accent) 14%, transparent);
    stroke: var(--nf-accent);
    stroke-dasharray: none;
  }
  /* solar modules: dark blue panes with a light frame, so they do not look like a selected room */
  .nf-roofwin polygon {
    fill: color-mix(in srgb, #2b6b8f 70%, transparent);
    stroke: #e3e9f5;
    stroke-width: 2;
    cursor: move;
  }
  /* an open roof cut-out: no glass, a dashed edge on a light veil */
  .nf-roofwin-open polygon {
    fill: color-mix(in srgb, #e3e9f5 12%, transparent);
    stroke-dasharray: 6 4;
  }
  .nf-chimney polygon {
    fill: color-mix(in srgb, #7a4a4a 75%, transparent);
    stroke: #e3e9f5;
    stroke-width: 2;
    cursor: move;
  }
  .nf-roofwin-sel polygon {
    stroke: #ffd75a;
  }
  .nf-tool-energy .nf-roof-layer {
    opacity: 0.45;
  }
  .nf-tool-energy .nf-energy-item {
    pointer-events: auto;
  }
  .nf-swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 4px;
  }
  .nf-stair-shapes {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  .nf-stair-shape {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 6px 4px;
    font-size: 11px;
    line-height: 1.2;
    text-align: center;
  }
  .nf-stair-shape[aria-checked="true"] {
    border-color: var(--nf-accent);
    color: var(--nf-accent);
    box-shadow: 0 0 0 1px var(--nf-accent) inset;
  }
  .nf-swatch {
    width: 30px;
    height: 30px;
    padding: 0;
    border-radius: 50%;
    border: 2px solid var(--nf-line);
    background: var(--sw);
    cursor: pointer;
  }
  .nf-swatch[aria-checked="true"] {
    border-color: var(--nf-text);
    outline: 2px solid var(--nf-accent);
    outline-offset: 2px;
  }
  .nf-energy-marker {
    cursor: move;
  }
  .nf-checklist .nf-chk {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    margin: 2px 0;
    padding: 6px 8px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-checklist .nf-chk:hover {
      background: rgba(127, 127, 127, 0.12);
    }
  }
  .nf-checklist .nf-chk span {
    width: 18px;
    text-align: center;
    font-weight: 700;
  }
  .nf-chk-ok span {
    color: #59ff8c;
  }
  .nf-chk-todo span {
    color: #ffc633;
  }
  .nf-chk-opt {
    opacity: 0.75;
  }
  .nf-teaser-on {
    border-color: rgba(89, 255, 140, 0.5);
  }
  .nf-teaser {
    margin-top: 12px;
    padding: 12px;
    border-radius: 14px;
    border: 1px solid color-mix(in srgb, #ffd75a 45%, transparent);
    background: linear-gradient(160deg, color-mix(in srgb, #ffd75a 10%, transparent), transparent 60%);
  }
  .nf-teaser-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }
  .nf-teaser-soon {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--nf-chrome-solid);
    background: #ffd75a;
    border-radius: 999px;
    padding: 2px 8px;
    white-space: nowrap;
  }
  .nf-teaser img {
    display: block;
    width: 100%;
    border-radius: 10px;
    border: 1px solid color-mix(in srgb, var(--nf-accent) 40%, transparent);
  }
  .nf-teaser ul {
    margin: 8px 0 4px;
    padding-left: 18px;
    font-size: 13px;
  }
  /* the roof and energy tools say what can be moved there (everything else is locked) */
  .nf-tool-note {
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    max-width: calc(100% - 24px);
    padding: 5px 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--nf-chrome-solid) 85%, transparent);
    border: 1px solid color-mix(in srgb, #ffd75a 60%, transparent);
    color: #ffe7a3;
    font-size: 12px;
    text-align: center;
    pointer-events: none;
  }
  .nf-route line {
    stroke: var(--nf-warm);
    stroke-width: 2;
    stroke-dasharray: 6 4;
    opacity: 0.7;
  }
  .nf-route circle {
    fill: var(--nf-warm);
    opacity: 0.8;
  }
  .nf-route circle.nf-route-riser {
    fill: none;
    stroke: var(--nf-warm);
    stroke-width: 2;
  }
  .nf-route-drawing line {
    stroke: var(--nf-accent);
    stroke-dasharray: none;
    opacity: 1;
  }
  .nf-route-drawing circle {
    fill: var(--nf-accent);
    opacity: 1;
  }
  .nf-route-drawing circle.nf-route-riser {
    fill: none;
    stroke: var(--nf-accent);
  }
  .nf-route text {
    fill: var(--nf-text);
    font-size: 11px;
    pointer-events: none;
  }
  .nf-routes {
    pointer-events: none;
  }
  .nf-energy-marker circle {
    fill: color-mix(in srgb, var(--nf-chrome-solid) 80%, transparent);
    stroke: #ffd75a;
    stroke-width: 2;
  }
  .nf-energy-marker-sel circle {
    stroke: var(--nf-accent);
    stroke-width: 3;
    fill: color-mix(in srgb, var(--nf-accent) 25%, var(--nf-chrome-solid));
  }
  .nf-energy-marker text {
    text-anchor: middle;
    pointer-events: none;
  }
  .nf-energy-icon {
    font-size: 17px;
  }
  .nf-energy-name {
    font-size: 11px;
    font-weight: 700;
    fill: #ffd75a;
    paint-order: stroke;
    stroke: rgba(0, 0, 0, 0.65);
    stroke-width: 3px;
  }
  .nf-solar polygon {
    fill: color-mix(in srgb, #1b3a8f 75%, transparent);
    stroke: #9fb8ff;
    stroke-width: 1.5;
    cursor: move;
  }
  .nf-solar-sel polygon {
    fill: color-mix(in srgb, #1b3a8f 80%, transparent);
    stroke: #ffd75a;
    stroke-width: 2;
  }
  .nf-solar polygon.nf-solar-off {
    fill: transparent;
    stroke-dasharray: 4 4;
    stroke-width: 1.5;
  }
  .nf-solar-pick polygon {
    cursor: pointer;
  }
  .nf-roof-ridge line {
    stroke: #ffb547;
    stroke-width: 2.5;
    pointer-events: none;
  }
  .nf-roof-sel .nf-roof-ridge line {
    stroke: var(--nf-accent);
  }
  .nf-roof-sec text {
    fill: #ffd28a;
    font-size: 12px;
    font-weight: 700;
    text-anchor: middle;
    paint-order: stroke;
    stroke: rgba(0, 0, 0, 0.6);
    stroke-width: 3px;
    pointer-events: none;
  }
  .nf-tool-energy .nf-room,
  .nf-tool-energy [data-furniture],
  .nf-tool-energy [data-device],
  .nf-tool-energy [data-opening],
  .nf-tool-energy [data-free-wall],
  .nf-tool-energy [data-outdoor],
  .nf-tool-energy .nf-roof-layer,
  .nf-tool-roof .nf-room,
  .nf-tool-roof [data-furniture],
  .nf-tool-roof [data-device],
  .nf-tool-roof [data-opening],
  .nf-tool-roof [data-free-wall],
  .nf-tool-roof [data-outdoor] {
    pointer-events: none;
  }
  .nf-dev-area {
    margin: 10px 0 2px;
    color: var(--nf-muted);
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .nf-h3row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .nf-h3row h3 {
    margin-bottom: 0;
  }
  .nf-fix {
    min-height: 30px;
    padding: 4px 10px;
    font-size: 13px;
  }
  .nf-fix[aria-pressed="true"] {
    border-color: var(--nf-accent);
    color: var(--nf-accent);
  }
  .nf-lock {
    font-size: 13px;
    text-anchor: middle;
    pointer-events: none;
  }
  .nf-hint-fixed {
    color: var(--nf-accent);
  }
  .nf-ctx {
    position: absolute;
    z-index: 5;
    display: flex;
    flex-direction: column;
    min-width: 170px;
    padding: 4px;
    border: 1px solid var(--nf-line);
    border-radius: 10px;
    background: var(--nf-panel, #111a2e);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  }
  .nf-ctx button {
    padding: 8px 12px;
    border: none;
    border-radius: 7px;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-ctx button:hover:not(:disabled) {
      background: color-mix(in srgb, var(--nf-accent) 16%, transparent);
    }
  }
  .nf-ctx button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .nf-ctx-danger {
    color: var(--nf-danger, #ff6b7a) !important;
  }
  .nf-edge-hi {
    stroke: var(--nf-accent);
    stroke-width: 6;
    stroke-linecap: round;
    filter: drop-shadow(0 0 6px var(--nf-accent));
  }
  .nf-free-wall > .nf-hit {
    stroke: transparent;
    stroke-width: 18;
  }
  .nf-free-wall-line {
    stroke: transparent;
    stroke-width: 1;
  }
  .nf-tool-wall .nf-free-wall-sel .nf-free-wall-line,
  .nf-wall-dragging .nf-free-wall-sel .nf-free-wall-line,
  .nf-wall-grips-selected .nf-free-wall-sel.nf-wall-grab .nf-free-wall-line,
  :is(.nf-tool-select, .nf-tool-furniture) .nf-free-wall-sel:not(.nf-wall-grab) .nf-free-wall-line,
  .nf-free-wall-hover .nf-free-wall-line {
    stroke: var(--nf-accent);
    stroke-width: 2;
    stroke-dasharray: 6 4;
  }
  .nf-wall-ends {
    visibility: hidden;
  }
  :is(.nf-wall-dragging, .nf-wall-grips-selected) .nf-free-wall-sel .nf-wall-ends,
  .nf-free-wall-hover .nf-wall-ends {
    visibility: visible;
  }
  svg.nf-plan.nf-wall-dragging,
  svg.nf-plan.nf-wall-dragging * {
    cursor: grabbing;
  }
  .nf-draft-wall {
    stroke-width: 4;
  }
  .nf-open-passage {
    stroke-dasharray: 4 4;
  }
  .nf-out-sel polygon {
    stroke: var(--nf-accent);
    stroke-width: 2;
    stroke-dasharray: none;
  }
  .nf-out text {
    fill: var(--nf-muted);
    font-size: 11px;
    text-anchor: middle;
    pointer-events: none;
  }
  .nf-furn-lit .nf-furn-body {
    fill: rgba(255, 181, 71, 0.35);
    stroke: var(--nf-warm);
  }
  .nf-rotate {
    cursor: grab;
  }
  .nf-preview {
    position: fixed;
    z-index: 20;
    width: 180px;
    padding: 8px 8px 10px;
    border-radius: 16px;
    background: var(--nf-bg2);
    box-shadow: var(--nf-shadow), 0 0 0 1px var(--nf-line);
    text-align: center;
    pointer-events: none;
    animation: nf-pop 120ms ease-out;
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-preview {
      animation: none;
    }
  }
  @keyframes nf-pop {
    from {
      opacity: 0;
      transform: translateX(8px);
    }
  }
  .nf-preview img,
  .nf-preview-wait {
    display: block;
    width: 164px;
    height: 164px;
  }
  .nf-preview-wait {
    margin: 0 auto;
    border-radius: 12px;
    background: rgba(127, 127, 127, 0.1);
  }
  .nf-preview b {
    display: block;
    margin-top: 2px;
    font-size: 13px;
    color: #e8eeff;
  }
  .nf-lib-badge {
    margin-left: 4px;
    color: var(--nf-accent);
    vertical-align: -2px;
  }
  .nf-pin {
    border: 0;
    background: none;
    padding: 2px 6px;
    font-size: 17px;
    line-height: 1;
    color: var(--nf-muted);
    cursor: pointer;
  }
  .nf-pin-on {
    color: var(--nf-warm);
  }
  .nf-back {
    margin-bottom: 12px;
  }
  .nf-presets {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 10px;
  }
  .nf-resize {
    cursor: nwse-resize;
  }
  .nf-resize rect {
    fill: var(--nf-accent);
    stroke: var(--nf-chrome-solid);
    stroke-width: 1.5;
  }
  .nf-code {
    display: block;
    font: 12px/1.4 ui-monospace, Menlo, Consolas, monospace;
    padding: 6px 8px;
    border-radius: 8px;
    background: rgba(127, 127, 127, 0.12);
    user-select: all;
    word-break: break-all;
  }
  .nf-shift {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .nf-shift input {
    width: 5.5em;
  }
  .nf-shift > span {
    flex: 0 0 100%;
  }
  .nf-headroom {
    stroke: rgba(255, 214, 90, 0.55);
    stroke-width: 1;
    stroke-dasharray: 6 4;
    pointer-events: none;
  }
  .nf-headroom-label {
    font-size: 10px;
    fill: rgba(255, 214, 90, 0.75);
    text-anchor: middle;
    pointer-events: none;
  }
  .nf-split-mark {
    stroke: color-mix(in srgb, var(--nf-accent) 90%, transparent);
    stroke-width: 2;
    pointer-events: none;
  }
  .nf-floor-menu {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 8px 0;
    padding: 10px;
    border-radius: 12px;
    background: rgba(127, 127, 127, 0.1);
    max-width: 100%;
    box-sizing: border-box;
  }
  .nf-icon-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .nf-icon-row input {
    flex: 1;
    min-width: 0;
  }
  .nf-icon-row ha-icon {
    --mdc-icon-size: 22px;
    color: var(--nf-accent);
  }
  .nf-floor-menu .nf-btn {
    text-align: left;
    width: 100%;
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .nf-rotate line {
    stroke: var(--nf-accent);
    stroke-dasharray: 3 3;
  }
  .nf-rotate circle:not(.nf-hit) {
    fill: var(--nf-chrome-solid);
    stroke: var(--nf-accent);
    stroke-width: 2;
  }
  .nf-rotate path {
    fill: none;
    stroke: var(--nf-accent);
    stroke-width: 1.5;
    stroke-linecap: round;
  }
  .nf-lib-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 6px 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
    text-align: left;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-lib-toggle:hover {
      color: var(--nf-text);
    }
  }
  .nf-lib-caret {
    width: 12px;
    color: var(--nf-accent);
  }
  .nf-lib-count {
    margin-left: auto;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
    opacity: 0.7;
  }
  .nf-lib-head {
    margin: 10px 0 0;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--nf-muted);
  }
  .nf-furn-front {
    stroke: var(--nf-accent);
    stroke-width: 2.5;
    vector-effect: non-scaling-stroke;
    opacity: 0.8;
    pointer-events: none;
  }
  .nf-furn text {
    fill: var(--nf-muted);
    font-size: 11px;
    text-anchor: middle;
    pointer-events: none;
  }
  .nf-furn-sel .nf-furn-body {
    fill: color-mix(in srgb, var(--nf-accent) 16%, transparent);
    stroke: var(--nf-accent);
    stroke-width: 2;
  }
  .nf-open {
    cursor: grab;
  }
  .nf-open-gap {
    fill: var(--nf-chrome-solid);
    stroke: none;
  }
  .nf-open path,
  .nf-open line {
    fill: none;
    stroke-width: 1.6;
    stroke-linecap: round;
  }
  .nf-open-door path {
    stroke: var(--nf-warm);
    stroke-dasharray: 3 3;
  }
  .nf-open-front path,
  .nf-open-door line {
    stroke: var(--nf-warm);
    stroke-width: 3;
    stroke-dasharray: none;
  }
  .nf-open-door line.nf-open-pane {
    stroke: var(--nf-accent);
    stroke-width: 2;
  }
  .nf-open-garage line {
    stroke: var(--nf-warm);
    stroke-width: 3;
  }
  .nf-open-track {
    stroke: var(--nf-warm);
    stroke-dasharray: 4 4;
    opacity: 0.6;
  }
  .nf-open-window line {
    stroke: var(--nf-accent);
    stroke-width: 2;
  }
  .nf-open-sel .nf-open-gap {
    fill: color-mix(in srgb, var(--nf-accent) 25%, transparent);
  }
  .nf-open-sel path,
  .nf-open-sel line {
    stroke-width: 2.4;
  }
  .nf-bg-rotate {
    cursor: grab;
  }
  .nf-bg-ruler line {
    stroke: #ffb020;
    stroke-width: 2.5;
    stroke-dasharray: 6 4;
  }
  .nf-bg-ruler circle {
    fill: #ffb020;
    stroke: #1a1000;
    stroke-width: 1.5;
  }
  .nf-own-button {
    padding: 10px 0;
    border-top: 1px solid var(--nf-line);
  }
  .nf-own-button textarea {
    font: 12px/1.4 ui-monospace, monospace;
    width: 100%;
    box-sizing: border-box;
    padding: 6px 8px;
    color: var(--nf-text);
    background: color-mix(in srgb, var(--nf-text) 4%, transparent);
    border: 1px solid var(--nf-line);
    border-radius: 8px;
  }
  .nf-search {
    position: sticky;
    top: 0;
    z-index: 2;
    background-color: var(--nf-panel, #0d1424);
    width: 100%;
    box-sizing: border-box;
    font: inherit;
    font-size: 14px;
    color: var(--nf-text);
    background: color-mix(in srgb, var(--nf-text) 4%, transparent);
    border: 1px solid var(--nf-line);
    border-radius: 8px;
    padding: 7px 9px;
    margin: 2px 0 6px;
  }
  .nf-more {
    font: inherit;
    font-size: 12px;
    color: var(--nf-muted);
    background: none;
    border: none;
    text-align: left;
    padding: 2px 26px 8px;
    cursor: pointer;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-more:hover {
      color: var(--nf-accent);
    }
  }
  .nf-dev-hidden .nf-dev-name {
    opacity: 0.45;
    text-decoration: line-through;
  }
  .nf-dev-extra {
    padding-left: 18px;
    font-size: 13px;
  }
  .nf-dev-title {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 8px;
    font-weight: 600;
  }
  .nf-notice {
    color: var(--nf-accent);
  }
  .nf-device-sel circle:not(.nf-hit) {
    stroke: var(--nf-accent);
    stroke-width: 3;
  }
  .nf-dev-row {
    align-items: center;
    cursor: default;
  }
  @media (hover: hover) and (pointer: fine) {
    .nf-dev-row:hover {
      color: var(--nf-text);
    }
  }
  .nf-dev-name {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    padding: 0;
    text-align: left;
    cursor: pointer;
  }
  .nf-dev-name:disabled {
    cursor: default;
  }
  .nf-dev-name span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .nf-dev-name svg {
    flex: none;
  }
  .nf-color-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .nf-color-row input[type="color"] {
    width: 48px;
    height: 32px;
    padding: 0;
    border: none;
    background: none;
  }
  .nf-link {
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    color: var(--nf-accent);
    background: none;
    border: none;
    padding: 4px 2px;
    cursor: pointer;
    white-space: nowrap;
  }
  .nf-wide-btn {
    width: 100%;
    margin-bottom: 6px;
  }
  .nf-device {
    cursor: grab;
  }
  .nf-wedge path,
  .nf-wedge circle:not(.nf-hit) {
    fill: color-mix(in srgb, var(--nf-accent) 12%, transparent);
    stroke: color-mix(in srgb, var(--nf-accent) 45%, transparent);
    stroke-width: 1;
    pointer-events: none;
  }
  .nf-wedge-sel path,
  .nf-wedge-sel > circle {
    fill: color-mix(in srgb, var(--nf-accent) 20%, transparent);
    stroke: var(--nf-accent);
  }
  .nf-wedge .nf-rotate circle {
    pointer-events: auto;
  }
  .nf-device circle:not(.nf-hit) {
    fill: #111a2e;
    stroke: var(--nf-soft);
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
  }
  .nf-device path {
    fill: none;
    stroke: var(--nf-text);
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .nf-device-on circle:not(.nf-hit) {
    fill: var(--nf-warm);
    stroke: var(--nf-warm);
  }
  .nf-device-on path {
    stroke: #2a1a00;
  }
  .nf-device-icon {
    pointer-events: none;
    overflow: visible;
  }
  .nf-device-icon ha-icon {
    display: block;
    --mdc-icon-size: 16px;
    color: var(--nf-text);
  }
  .nf-device-on .nf-device-icon ha-icon {
    color: #2a1a00;
  }
  .nf-dev-icon {
    --mdc-icon-size: 18px;
    flex: none;
  }
  .nf-muted {
    color: var(--nf-muted);
    font-variant-numeric: tabular-nums;
  }
  .nf-points {
    margin: 12px 0;
  }
  .nf-point {
    display: grid;
    grid-template-columns: 18px 1fr 1fr auto;
    gap: 6px;
    align-items: end;
    padding: 4px 0;
  }
  .nf-point-sel .nf-muted {
    color: var(--nf-accent);
  }
  .nf-point .nf-btn {
    min-height: 34px;
    padding: 4px 10px;
  }
  .nf-upload {
    position: relative;
    text-align: center;
    overflow: hidden;
  }
  .nf-upload input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }
  .nf-sub {
    margin: 8px 0 0;
    font-size: 13px;
    color: var(--nf-muted);
  }
  .nf-note {
    margin: 0;
    font-size: 13px;
    color: var(--nf-warm);
  }
  .nf-strip-btn,
  .nf-picture-reuse-btn,
  .nf-keys-open,
  .nf-card-star,
  .nf-chip-x,
  .nf-swatch,
  .nf-lib-toggle,
  .nf-more {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .nf-strip-btn:active,
  .nf-picture-reuse-btn:active,
  .nf-keys-open:active,
  .nf-card-star:active,
  .nf-chip-x:active,
  .nf-swatch:active,
  .nf-lib-toggle:active,
  .nf-more:active {
    transform: scale(0.96);
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-strip-btn:active,
    .nf-picture-reuse-btn:active,
    .nf-keys-open:active,
    .nf-card-star:active,
    .nf-chip-x:active,
    .nf-swatch:active,
    .nf-lib-toggle:active,
    .nf-more:active {
      transform: none;
    }
  }
`;var Vb=["cabinet","shelf","lamp","device"],Wn="own_studio";var _$={cabinet:{w:120,d:45,h:80,doors:2,drawers:1,shelves:2,base:"plinth",handle:"bar",back:!0,lamp:"floor",display:!1,mount:"floor",body:"white",front:"wood"},shelf:{w:80,d:35,h:180,doors:0,drawers:0,shelves:4,base:"none",handle:"none",back:!0,lamp:"floor",display:!1,mount:"floor",body:"wood",front:"wood"},lamp:{w:40,d:40,h:160,doors:0,drawers:0,shelves:0,base:"none",handle:"none",back:!1,lamp:"floor",display:!1,mount:"floor",body:"metal",front:"white"},device:{w:60,d:60,h:85,doors:0,drawers:0,shelves:0,base:"none",handle:"none",back:!1,lamp:"floor",display:!0,mount:"floor",body:"white",front:"dark"}},lu=(t,e)=>({kind:t,name:e,..._$[t]}),Nb=(t,e)=>({...lu(e,t.name),body:t.body,front:t.front}),Sr=(t,e,n)=>Math.min(n,Math.max(e,Number.isFinite(t)?t:e)),Mr=t=>Math.round(t*1e4)/1e4;function cu(t){return{...t,name:t.name.trim().slice(0,60),w:Sr(Math.round(t.w),5,400),d:Sr(Math.round(t.d),2,200),h:Sr(Math.round(t.h),2,300),doors:Sr(Math.round(t.doors),0,6),drawers:Sr(Math.round(t.drawers),0,6),shelves:Sr(Math.round(t.shelves),0,12)}}function fe(t,e,n,r,o,i,s,a,c={}){let[l,u,d]=t,h=(k,x,S)=>{let $=Math.max(-S,k-x/2),E=Math.min(S,k+x/2);return E-$<1e-4?[Math.max(-S,Math.min(S,k)),.001*S*2]:[($+E)/2,E-$]},[f,p]=h(e,r,l/2),[_,m]=h(n,o,u/2),b=Math.max(0,Math.min(d*.999,i)),v=Math.max(d*.001,Math.min(d-b,s)),w=k=>Mr(Math.max(.001,Math.min(1,k)));return{shape:"box",x:Mr(f/l),z:Mr(_/u),w:w(p/l),d:w(m/u),y:Mr(b/d),h:w(v/d),color:a,...c}}function Bb(t,e,n){let[r,o,i]=t;if(e==="legs"){let s=Math.min(.1,i*.25),a=Math.min(.04,r/6,o/6);for(let[c,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.push(fe(t,c*(r/2-a),l*(o/2-a),a,a,0,s,"metal"));return s}if(e==="plinth"){let s=Math.min(.08,i*.2);return n.push(fe(t,0,-.02,r-.02,o-.04,0,s,"dark")),s}return 0}function b$(t,e){let[n,r,o]=e,i=[],s=Bb(e,t.base,i),a=t.doors+t.drawers>0,c=t.handle==="none"||!a?0:Math.min(.025,r*.08),l=a?Math.min(.02,r*.1):0,u=r-l-c,d=-r/2+u/2,h=o-s;if(!a){let v=Math.min(.018,n/10,h/10);i.push(fe(e,-n/2+v/2,0,v,r,s,h,t.body,{edges:!0})),i.push(fe(e,n/2-v/2,0,v,r,s,h,t.body,{edges:!0})),i.push(fe(e,0,-r/2+.005,n-2*v,.01,s,h,t.body));for(let w=0;w<=t.shelves+1;w++)i.push(fe(e,0,.005,n-2*v,r-.01,s+(h-v)*w/(t.shelves+1),v,t.front,{edges:"faint"}));return i}i.push(fe(e,0,d,n,u,s,h,t.body,{edges:!0}));let f=.004,p=-r/2+u+l/2,_=t.doors>0?Math.min(.18,Math.max(.08,(h-.3)/Math.max(1,t.drawers))):h/t.drawers,m=s+(t.drawers>0?_*t.drawers:0),b=(v,w,k)=>{if(t.handle==="none")return;let x=r/2-c/2;t.handle==="knob"?i.push(fe(e,v,x,.025,c,w-.0125,.025,"metal")):k?i.push(fe(e,v,x,.015,c,w-.08,.16,"metal")):i.push(fe(e,v,x,Math.min(.16,n*.4),c,w-.0075,.015,"metal"))};for(let v=0;v<t.drawers;v++){let w=s+_*v;i.push(fe(e,0,p,n-2*f,l,w+f,_-2*f,t.front,{edges:"faint"})),b(0,w+_*(t.drawers===1&&t.doors===0?.5:.7),!1)}if(t.doors>0){let v=n/t.doors,w=o-m;for(let k=0;k<t.doors;k++){let x=-n/2+v*(k+.5);i.push(fe(e,x,p,v-2*f,l,m+f,w-2*f,t.front,{edges:"faint"}));let S=t.doors===1||k%2===0?1:-1,$=m+w*(o>1.2?.45:.8);b(x+S*(v/2-.04),Math.min($,o-.1),!0)}}return i}function y$(t,e){let[n,r,o]=e,i=Math.min(.02,n/10,o/10),s=[fe(e,-n/2+i/2,0,i,r,0,o,t.body,{edges:!0}),fe(e,n/2-i/2,0,i,r,0,o,t.body,{edges:!0})];t.back&&s.push(fe(e,0,-r/2+.005,n-2*i,.01,0,o,t.body));let a=t.shelves+2;for(let c=0;c<a;c++)s.push(fe(e,0,t.back?.005:0,n-2*i,t.back?r-.01:r,(o-i)*c/(a-1),i,t.front,{edges:!0}));return s}function w$(t,e){let[n,r,o]=e,i=Math.min(n,r),s=(c,l,u,d,h,f,p={})=>({...fe(e,c,l,u,u,d,h,f,p),shape:"cyl"}),a=(c,l,u)=>({...fe(e,0,0,i,i,c,l,t.front,{glow:!0,edges:"faint"}),shape:"loft",tw:Mr(Math.min(1,i*u/n)),td:Mr(Math.min(1,i*u/r))});switch(t.lamp){case"pendant":{let c=Math.min(.3,o*.4);return[s(0,0,Math.min(.12,i),o-.03,.03,t.body),s(0,0,Math.min(.01,i/4),c,o-c-.03,"dark"),a(0,c,.35)]}case"wall":{let c=Math.min(.02,r*.2);return[fe(e,0,-r/2+c/2,Math.min(.1,n),c,o*.3,o*.4,t.body),fe(e,0,0,Math.min(.02,n),r-c,o*.45,Math.min(.02,o*.1),t.body),a(o*.15,o*.7,.7)]}default:{let c=Math.min(t.lamp==="table"?.25:.35,o*.4);return[s(0,0,i*.6,0,Math.min(.03,o*.05),t.body,{edges:!0}),s(0,0,Math.min(.03,i/6),.02,o-c-.02,t.body),a(o-c,c,.7)]}}}function v$(t,e){let[n,r,o]=e,i=[],s=t.mount==="floor"?Bb(e,t.base,i):0,a=t.display?Math.min(.01,r*.1):0;if(i.push(fe(e,0,-a/2,n,r-a,s,o-s,t.body,{edges:!0})),t.display){let c=Math.min(.02,n*.08,(o-s)*.08);i.push(fe(e,0,r/2-a/2,n-2*c,a,s+c,o-s-2*c,t.front,{screen:!0}))}return i}function ta(t,e,n){let r=cu(t),o=[r.w/100,r.d/100,r.h/100],i=r.name||e,s=n==="en"?{en:i}:{[n.slice(0,5)]:i,en:i},a={id:e,name:s,size:o,parts:[],recipe:r};switch(r.kind){case"cabinet":a.parts=b$(r,o),a.surface=!0;break;case"shelf":a.parts=y$(r,o);break;case"lamp":a.parts=w$(r,o),a.light=r.lamp,a.mount=r.lamp==="pendant"?"ceiling":r.lamp==="wall"?"wall":r.lamp==="table"?"surface":"floor",r.lamp==="wall"&&(a.wall_y=1.6);break;case"device":a.parts=v$(r,o),a.electric=!0,a.mount=r.mount,r.mount==="wall"&&(a.wall_y=1.2);break}return a}function Kb(t,e){let n=t.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,32)||"piece",r=/^[a-z0-9]/.test(n)?n:`p${n}`;if(!e.includes(r))return r;for(let o=2;;o++)if(!e.includes(`${r}_${o}`))return`${r}_${o}`}var Gb=["white","wood","body","metal","dark","glass","accent"],k$={white:"#dfe6f2",wood:"#8a6a4a",body:"#3a4a6a",metal:"#9aa7bf",dark:"#1e2638",glass:"#7fd0e8",accent:"#37e0ff",fabric:"#4b5d8c",cushion:"#6a7fb3"},Ub=t=>k$[t]??t;function x$(t){let e=ta(t,"preview","en"),[n,,r]=e.size,o=180/Math.max(n,r),[i,s]=[n*o,r*o],a=[...e.parts].sort((c,l)=>c.z+c.d/2-(l.z+l.d/2));return g`<svg class="nf-studio-view" viewBox="-4 -4 ${i+8} ${s+8}" role="img" aria-hidden="true">
    ${a.map(c=>{let l=c.w*i,u=c.h*s,d=(c.x+.5)*i-l/2,h=s-(c.y+c.h)*s,f=c.shape==="cyl"?Math.min(l,u)/2:c.shape==="loft"?3:1;return T`<rect x=${d} y=${h} width=${Math.max(.6,l)} height=${Math.max(.6,u)} rx=${f} fill=${c.screen?"#0b1020":Ub(c.color)} stroke="rgba(10,16,32,0.55)" stroke-width="0.8" class=${c.glow?"nf-studio-glow":""} />`})}
  </svg>`}function jb(t,e,n,r){let o=t.t,i=!Gb.includes(n),s=[...Gb.map(a=>[a,o(a==="body"?"studio_color_plan":`studio_color_${a}`)]),["own",o("studio_color_own")]];return g`${D(t,e,i?"own":n,s,a=>r(a==="own"?Ub(n):a))}
  ${i?de(t,o("studio_color_own"),n,"#8a6a4a",a=>r(a??"wood")):y}`}function qb(t,e,n){let r=t.t,o=e.recipe,i=l=>n.change(cu({...o,...l})),s=(l,u,d)=>F(t,r(l),u,h=>i({[d]:h}),1,1),a=(l,u,d)=>F(t,r(l),u,h=>i({[d]:h}),1,0),c=()=>{switch(o.kind){case"cabinet":return g`${a("studio_doors",o.doors,"doors")} ${a("studio_drawers",o.drawers,"drawers")}
          ${o.doors+o.drawers===0?a("studio_shelves",o.shelves,"shelves"):y}
          ${D(t,r("studio_handle"),o.handle,[["bar",r("studio_handle_bar")],["knob",r("studio_handle_knob")],["none",r("studio_handle_none")]],l=>i({handle:l}))}
          ${D(t,r("studio_base"),o.base,[["plinth",r("studio_base_plinth")],["legs",r("studio_base_legs")],["none",r("studio_base_none")]],l=>i({base:l}))}`;case"shelf":return g`${a("studio_shelves",o.shelves,"shelves")} ${O(t,r("studio_back"),o.back,l=>i({back:l}))}`;case"lamp":return D(t,r("studio_lamp"),o.lamp,[["floor",r("studio_lamp_floor")],["table",r("studio_lamp_table")],["pendant",r("studio_lamp_pendant")],["wall",r("studio_lamp_wall")]],l=>i({lamp:l}));case"device":return g`${O(t,r("studio_display"),o.display,l=>i({display:l}))}
          ${D(t,r("studio_mount"),o.mount,[["floor",r("studio_mount_floor")],["surface",r("studio_mount_surface")],["wall",r("studio_mount_wall")]],l=>i({mount:l}))}
          ${o.mount==="floor"?D(t,r("studio_base"),o.base,[["none",r("studio_base_none")],["legs",r("studio_base_legs")],["plinth",r("studio_base_plinth")]],l=>i({base:l})):y}`}};return g`<section class="nf-studio">
    <h3>🛠️ ${r(e.itemId?"studio_title_edit":"studio_title")}</h3>
    ${R(r("studio_hint"))}
    <div class="nf-lib-chips" role="group" aria-label=${r("studio_kind")}>
      ${Vb.map(l=>g`<button class="nf-chip" aria-pressed=${o.kind===l} ?disabled=${!!e.itemId&&o.kind!==l} @click=${()=>o.kind!==l&&n.change(Nb(o,l))}>${r(`studio_kind_${l}`)}</button>`)}
    </div>
    ${x$(o)}
    <div class="nf-form">
      ${U(t,r("studio_name"),o.name,l=>i({name:l}),{wide:!0,maxlength:60,placeholder:r(`studio_kind_${o.kind}`)})}
      ${s("studio_width",o.w,"w")} ${s("studio_depth",o.d,"d")} ${s("studio_height",o.h,"h")} ${c()}
      ${jb(t,r(o.kind==="lamp"?"studio_color_lamp_body":"studio_color_body"),o.body,l=>i({body:l}))}
      ${o.kind==="cabinet"||o.kind==="shelf"||o.kind==="lamp"||o.display?jb(t,r(o.kind==="lamp"?"studio_color_shade":o.kind==="device"?"studio_color_display":o.kind==="shelf"?"studio_color_boards":"studio_color_front"),o.front,l=>i({front:l})):y}
    </div>
    ${e.error?g`<p class="nf-sub nf-warn">${e.error}</p>`:y}
    ${J(g`<button class="nf-btn nf-primary" ?disabled=${e.busy||!t.admin} @click=${()=>n.save()}>${r(e.itemId?"studio_save":"studio_place")}</button>`,g`<button class="nf-btn" ?disabled=${e.busy} @click=${()=>n.close()}>${r("cancel")}</button>`)}
  </section>`}var $$={room_no_area:"\u{1F3F7}\uFE0F",areas_unplaced:"\u2795",devices_unplaced:"\u{1F4CD}",rooms_overlap:"\u29C9",rooms_nearly_touch:"\u21E5",walls_overlap:"\u25A5",opening_off_wall:"\u{1F6AA}",entity_missing:"\u2753",furniture_entity_missing:"\u2753",standby:"\u{1F50C}",battery_low:"\u{1FAAB}"};function S$(t,e){let n=e.kind==="room_no_area"&&e.vars.area?"check_room_no_area_named":`check_${e.kind}`;return t.t(n,e.vars)}function M$(t,e){let n=t.t;switch(e.fix.do){case"set_area":return n("check_fix_set_area",{area:String(e.vars.area)});case"add_area_rooms":return n("check_fix_add_rooms");case"place_devices":return n("check_fix_place",{n:e.fix.entityIds.length});case"remove_placements":return n("check_fix_remove",{n:e.fix.entityIds.length});case"align_rooms":return n("check_fix_align");default:return n("check_fix_show")}}function Zb(t,e,n){let r=t.t,o=t.doc.floors.filter(i=>e.some(s=>s.floorId===i.id));return g`<section class="nf-check-panel">
    <div class="nf-h3row"><h3>✓ ${r("check_title")}</h3><button class="nf-btn nf-field-btn" title=${r("close")} @click=${()=>n.close()}>✕</button></div>
    ${e.length===0?g`<p class="nf-sub nf-check-ok">✅ ${r("check_all_good")}</p>`:g`${R(r("check_hint",{n:e.length}))}
        ${o.map(i=>g`<h4 class="nf-check-floor">${i.name}</h4>
            <ul class="nf-check-list">
              ${e.filter(s=>s.floorId===i.id).map(s=>g`<li>
                    <span class="nf-check-icon" aria-hidden="true">${$$[s.kind]}</span><span class="nf-check-text">${S$(t,s)}</span>
                    <button class="nf-btn ${s.changes?"nf-primary":""}" ?disabled=${s.changes&&!t.admin} @click=${()=>n.fix(s)}>${M$(t,s)}</button>
                    ${s.entityIds?E$(t,s.entityIds,n):y}
                  </li>`)}
            </ul>`)}`}
    ${(t.doc.settings.check_ignore??[]).length>0?g`<p class="nf-sub"><button class="nf-btn" ?disabled=${!t.admin} @click=${()=>n.resetIgnored()}>${r("check_reset_ignored",{n:t.doc.settings.check_ignore.length})}</button></p>`:y}
  </section>`}function E$(t,e,n){let r=t.t;return g`<details class="nf-check-names">
    <summary>${r("check_show_devices",{n:e.length})}</summary>
    <p class="nf-check-all"><button class="nf-btn" ?disabled=${!t.admin} @click=${()=>n.ignore(e)}>${r("check_ignore_all",{n:e.length})}</button></p>
    <ul>
      ${e.map(o=>g`<li><span class="nf-check-name" title=${o}>${t.hass?G(t.hass,o):o}</span> <small>${o}</small>
        <button class="nf-btn nf-check-ignore" ?disabled=${!t.admin} @click=${()=>n.ignore([o])}>${r("check_fix_ignore")}</button></li>`)}
    </ul>
  </details>`}var Yb=(t,e)=>g`<button class="nf-btn nf-check-open" title=${t.t("check_open_hint")} @click=${e}>✓ ${t.t("check_open")}</button>`;function Xb(t,e){if(!e||!Number.isFinite(e.value))return null;let n=/^\s*([^/\s]+)\s*\/\s*kWh\s*$/i.exec(e.unit);if(!n)return null;let r=/^(ct|cent|cents|c)$/i.test(n[1]),o=r||/^eur$/i.test(n[1])?"\u20AC":n[1];return{value:Math.round(t*e.value*(r?1:100))/100,currency:o}}var Qb=20,Jb=new WeakMap;function R$(t){let e=t.entities??{},n=Jb.get(e);if(!n){n=new Map;for(let[r,o]of Object.entries(e))o.device_id&&r.startsWith("sensor.")&&t.states[r]?.attributes.device_class==="battery"&&!n.has(o.device_id)&&n.set(o.device_id,r);Jb.set(e,n)}return n}function A$(t,e){let n=t.entities?.[e]?.device_id,r=n?R$(t).get(n):void 0;if(r){let s=Number(t.states[r]?.state);if(Number.isFinite(s))return s}let o=t.states[e]?.attributes;if(!o||o.battery_level===void 0&&o.battery===void 0)return null;let i=Number(o.battery_level??o.battery);return Number.isFinite(i)?i:null}function F$(t){let e=[],n=r=>typeof r=="string"&&/^[a-z_]+\.[a-z0-9_]+$/.test(r);for(let r of t.placements)e.push({entity:r.entity_id,x:r.x,z:r.z,room:null});for(let r of t.furniture)for(let o of[r.entity,r.power])n(o)&&e.push({entity:o,x:r.x,z:r.z,room:null});for(let r of t.openings)for(let o of[r.contact,r.contact2,r.tilt,r.tilt2,r.cover,r.cover2,r.lock])n(o)&&e.push({entity:o,x:NaN,z:NaN,room:r.room_id});return e}var z$=(t,e,n)=>t.rooms.find(r=>r.points.length>=3&&W([e,n],r.points));function ey(t,e){let n=new Set,r=[];for(let o of e.floors)for(let i of F$(o)){let s=t.entities?.[i.entity]?.device_id??i.entity;if(n.has(s))continue;let a=A$(t,i.entity);a!==null&&(n.add(s),r.push({entity:i.entity,level:a,floorId:o.id,roomId:i.room??z$(o,i.x,i.z)?.id??null}))}return r.sort((o,i)=>o.level-i.level)}var Er=.08;function ty(t,e){let n=1/0;for(let r=0;r<e.length;r++){let o=e[r],i=e[(r+1)%e.length],[s,a]=[i[0]-o[0],i[1]-o[1]],c=s*s+a*a,l=c>0?Math.max(0,Math.min(1,((t[0]-o[0])*s+(t[1]-o[1])*a)/c)):0;n=Math.min(n,Math.hypot(t[0]-(o[0]+s*l),t[1]-(o[1]+a*l)))}return n}var ny=t=>({x0:Math.min(...t.map(e=>e[0])),x1:Math.max(...t.map(e=>e[0])),z0:Math.min(...t.map(e=>e[1])),z1:Math.max(...t.map(e=>e[1]))});function T$(t,e,n=.2){if(t.points.length<3||e.points.length<3)return!1;let[r,o]=[ny(t.points),ny(e.points)],i=Math.max(r.x0,o.x0)+Er,s=Math.min(r.x1,o.x1)-Er,a=Math.max(r.z0,o.z0)+Er,c=Math.min(r.z1,o.z1)-Er;if(s<=i||c<=a)return!1;for(let l=i;l<=s+1e-9;l+=Math.min(n,s-i||n))for(let u=a;u<=c+1e-9;u+=Math.min(n,c-a||n)){let d=[l,u];if(W(d,t.points)&&W(d,e.points)&&ty(d,t.points)>Er&&ty(d,e.points)>Er)return!0}return!1}function oy(t){let e=new Set(["id","type","variant","name","icon","picture","vehicle","room_id","wall"]),n=r=>typeof r=="string"&&/^[a-z_]+\.[a-z0-9_]+$/.test(r);return Object.entries(t).flatMap(([r,o])=>e.has(r)?[]:Array.isArray(o)?o.filter(n):n(o)?[o]:[])}var ry=t=>oy(t),P$=3,I$=new Set(["off","standby","idle"]);function O$(t,e,n,r){let o=e.energy.tariff,i=o?t.states[o]:void 0,s=i?{value:Number(i.state),unit:String(i.attributes.unit_of_measurement??"")}:null,a=new Set,c=(l,u)=>{if(!l||l==="none"||a.has(l))return;a.add(l);let d=t.states[l]?.state;if(!d||!I$.has(d)||l.startsWith("light."))return;let h=fs(t,l),f=h?Fe(t.states[h]):null;if(f===null||f<=P$)return;let p=Xb(f*24*365/1e3,s);r.push({kind:"standby",floorId:n.id,vars:{name:G(t,l),w:Math.round(f),cost:p?`${p.value.toFixed(0)} ${p.currency}`:`${Math.round(f*24*365/1e3)} kWh`},fix:u,changes:!1})};for(let l of n.furniture)c(l.entity,{do:"show_furniture",furnitureId:l.id});for(let l of n.placements){let u=n.rooms.find(d=>d.points.length>=3&&W([l.x,l.z],d.points));u&&c(l.entity_id,{do:"show_room",roomId:u.id})}}function iy(t,e){let n=[],r=e?.areas,o=new Set(t.settings.check_ignore??[]),i=new Set(t.floors.flatMap(s=>s.rooms.map(a=>a.area_id)).filter(s=>!!s));for(let s of t.floors){if(s.layer)continue;for(let h of s.rooms){if(h.area_id)continue;let f=Object.values(r??{}).find(p=>p.name.trim().toLowerCase()===h.name.trim().toLowerCase()&&!i.has(p.area_id));n.push(f?{kind:"room_no_area",floorId:s.id,vars:{room:h.name,area:f.name},fix:{do:"set_area",roomId:h.id,areaId:f.area_id},changes:!0}:{kind:"room_no_area",floorId:s.id,vars:{room:h.name,area:""},fix:{do:"show_room",roomId:h.id},changes:!1})}let a=$r(t,s,r);if(a.length&&n.push({kind:"areas_unplaced",floorId:s.id,vars:{n:a.length,names:a.map(h=>h.name).join(", ")},fix:{do:"add_area_rooms"},changes:!0}),e){let h=Pe(e,[s]),f=Gr(e,[s]);for(let p of s.rooms){if(!p.area_id)continue;let _=zs(s,p);for(let v of s.furniture)if(W([v.x,v.z],p.points))for(let w of ry(v))_.add(w);for(let v of s.openings)if(v.room_id===p.id){for(let w of oy(v))_.add(w);for(let w of Object.values(f.get(v.id)??{}))typeof w=="string"&&_.add(w)}for(let v of s.furniture){let w=h.get(v.id);if(w&&W([v.x,v.z],p.points))for(let k of[w.entity,w.power])typeof k=="string"&&_.add(k)}let m=Ee(e,p).filter(v=>Ut(Je(e,v))),b=Un(e,m).map(v=>v.primary).filter(v=>!_.has(v)&&!o.has(v));b.length&&n.push({kind:"devices_unplaced",floorId:s.id,vars:{room:p.name,n:b.length},fix:{do:"place_devices",roomId:p.id,entityIds:b},entityIds:b,changes:!0})}}for(let h=0;h<s.rooms.length;h++)for(let f=h+1;f<s.rooms.length;f++){let[p,_]=[s.rooms[h],s.rooms[f]];T$(p,_)&&n.push({kind:"rooms_overlap",floorId:s.id,vars:{a:p.name,b:_.name},fix:{do:"show_room",roomId:_.id},changes:!1})}let c=h=>s.rooms.find(f=>f.id===h)?.name??"",l=Ii(s.rooms).pairs;if(l.length){let h=[...new Set(l.flat().map(c))];n.push({kind:"rooms_nearly_touch",floorId:s.id,vars:{n:h.length,names:h.slice(0,4).join(", ")+(h.length>4?" \u2026":"")},fix:{do:"align_rooms"},changes:!0})}let u=me(s.rooms,ve(t.settings),s.walls??[]).walls,d=new Set(l.map(([h,f])=>[h,f].sort().join()));for(let[h,f]of yh(u))d.has([h,f].sort().join())||n.push({kind:"walls_overlap",floorId:s.id,vars:{a:c(h),b:c(f)},fix:{do:"show_room",roomId:f},changes:!1});if(s.openings.length)for(let h of s.openings){let f=$e(h,s.rooms,s.walls??[]);(!f||!mt(u,h,f))&&n.push({kind:"opening_off_wall",floorId:s.id,vars:{room:s.rooms.find(p=>p.id===h.room_id)?.name??""},fix:{do:"show_opening",openingId:h.id},changes:!1})}if(e&&O$(e,t,s,n),e&&Object.keys(e.states).length){let h=s.placements.map(f=>f.entity_id).filter(f=>!e.states[f]);h.length&&n.push({kind:"entity_missing",floorId:s.id,vars:{n:h.length,ids:h.slice(0,3).join(", ")},fix:{do:"remove_placements",entityIds:h},changes:!0});for(let f of s.furniture){let p=ry(f).filter(_=>_!=="none"&&!e.states[_]);p.length&&!(ue(f.type)&&!f.entity)&&n.push({kind:"furniture_entity_missing",floorId:s.id,vars:{id:p[0]},fix:{do:"show_furniture",furnitureId:f.id},changes:!1})}}}if(e)for(let s of ey(e,t)){if(s.level>=Qb)break;n.push({kind:"battery_low",floorId:s.floorId,vars:{name:G(e,s.entity),level:Math.round(s.level)},fix:s.roomId?{do:"show_room",roomId:s.roomId}:{do:"show_floor"},changes:!1})}return n}var ne=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gt=t=>t.map(([e,n])=>`${e.toFixed(3)},${n.toFixed(3)}`).join(" ");function uu(t,e,n,r,o={}){let i=me(e.rooms,ve(t.settings),e.walls??[]).walls,s=[...e.rooms.flatMap(w=>w.points),...i.flatMap(w=>w.footprint)];if(!s.length)return"";let[a,c]=[Math.min(...s.map(w=>w[0])),Math.max(...s.map(w=>w[0]))],[l,u]=[Math.min(...s.map(w=>w[1])),Math.max(...s.map(w=>w[1]))],d=1.2,h=[];for(let w of e.rooms)h.push(`<polygon points="${Gt(w.points)}" fill="#f4f4f4" stroke="none"/>`);for(let w of i)h.push(`<polygon points="${Gt(w.footprint)}" fill="#222" stroke="#222" stroke-width="0.01"/>`);for(let w of e.openings){let k=$e(w,e.rooms,e.walls??[]),x=k?mt(i,w,k):null;if(!x)continue;let{wall:S,s:$}=x,E=Math.hypot(S.b[0]-S.a[0],S.b[1]-S.a[1]);if(E<1e-6)continue;let z=[(S.b[0]-S.a[0])/E,(S.b[1]-S.a[1])/E],A=[-z[1],z[0]],P=(Q,B)=>[S.a[0]+z[0]*Q+A[0]*B,S.a[1]+z[1]*Q+A[1]*B],[L,V]=[$-w.width/2,$+w.width/2],[K,Z]=[S.left+.01,-(S.right+.01)];if(h.push(`<polygon points="${Gt([P(L,K),P(V,K),P(V,Z),P(L,Z)])}" fill="#fff"/>`),w.type==="garage"){let Q=(S.left-S.right)/2;h.push(`<polyline points="${Gt([P(L,Q),P(V,Q)])}" fill="none" stroke="#555" stroke-width="0.02" stroke-dasharray="0.12 0.08"/>`)}else if(w.type==="window"){let Q=(S.left-S.right)/2;h.push(`<polyline points="${Gt([P(L,Q),P(V,Q)])}" fill="none" stroke="#222" stroke-width="0.03"/>`),h.push(`<polyline points="${Gt([P(L,K-.01),P(V,K-.01)])}" fill="none" stroke="#222" stroke-width="0.015"/><polyline points="${Gt([P(L,Z+.01),P(V,Z+.01)])}" fill="none" stroke="#222" stroke-width="0.015"/>`)}else{let Q=k.room,B=Qe(Q,k.edge,w.offset-w.width/2),_e=Qe(Q,k.edge,w.offset+w.width/2),ze=Math.hypot(_e[0]-B[0],_e[1]-B[1])||1,Vn=[(_e[0]-B[0])/ze,(_e[1]-B[1])/ze],ra=pe(Q.points)>=0?1:-1,_u=[-Vn[1]*ra,Vn[0]*ra],bu=S.free||S.roomLeft===Q.id?[S.left,S.right]:[S.right,S.left],yu=w.swing==="out",wu=pt(w,S.exterior),Fr=yu?-bu[1]:bu[0],zr=(Tr,Jo)=>[Tr[0]+_u[0]*Jo,Tr[1]+_u[1]*Jo],Yo=(Tr,Jo,Qo)=>{let[oa,ia]=zr(Tr,Fr),[xu,$u]=zr(Jo,Fr),ei=zr(Tr,Fr+(yu?-Qo:Qo)),Ey=(ei[0]-oa)*($u-ia)-(ei[1]-ia)*(xu-oa)>0?1:0;return`<path d="M ${oa} ${ia} L ${ei[0]} ${ei[1]} A ${Qo} ${Qo} 0 0 ${Ey} ${xu} ${$u}" fill="none" stroke="#555" stroke-width="0.015"/>`},vu=w.hinge==="left"==ra>0,Xo=Nr(ze,vu,w),ku=[B[0]+Vn[0]*Xo,B[1]+Vn[1]*Xo];wu==="passage"||(wu==="sliding"?h.push(`<polyline points="${Gt([zr(B,Fr),zr(_e,Fr)])}" fill="none" stroke="#555" stroke-width="0.015"/>`):w.leaves===2?h.push(Yo(B,ku,Xo),Yo(_e,ku,ze-Xo)):h.push(vu?Yo(B,_e,ze):Yo(_e,B,ze)))}}if(o.furniture)for(let w of e.furniture)w.w<=0||w.d<=0||h.push(`<polygon points="${Gt(Br(w))}" fill="#e6e6e6" stroke="#8a8a8a" stroke-width="0.02"/>`);let f=new Map(n.map(w=>[w.roomId,w]));for(let w of o.names===!1?[]:e.rooms){if(w.points.length<3)continue;let[k,x]=Me(w.points),S=f.get(w.id);h.push(`<text x="${k}" y="${x-.08}" font-size="0.32" text-anchor="middle" font-weight="600">${ne(w.name)}</text>`),S&&h.push(`<text x="${k}" y="${x+.32}" font-size="0.24" text-anchor="middle" fill="#444">${ne(r.area(S.living>0?S.living:S.floor))}</text>`)}let p=(w,k,x,S,$,E)=>{let A=(w+x)/2,P=(k+S)/2,L=E?`M ${w-.15} ${k} L ${w+.15} ${k} M ${x-.15} ${S} L ${x+.15} ${S}`:`M ${w} ${k-.15} L ${w} ${k+.15} M ${x} ${S-.15} L ${x} ${S+.15}`,V=E?`<text x="${A-.25}" y="${P}" font-size="0.26" text-anchor="middle" transform="rotate(-90 ${A-.25} ${P})">${ne($)}</text>`:`<text x="${A}" y="${P+.4}" font-size="0.26" text-anchor="middle">${ne($)}</text>`;return`<path d="M ${w} ${k} L ${x} ${S} ${L}" stroke="#222" stroke-width="0.015" fill="none"/>${V}`};o.dimensions!==!1&&(h.push(p(a,u+.5,c,u+.5,r.length(c-a),!1)),h.push(p(a-.5,l,a-.5,u,r.length(u-l),!0))),o.dimensions!==!1&&h.push(`<path d="M ${c-1} ${l-.7} L ${c} ${l-.7}" stroke="#222" stroke-width="0.06"/><text x="${c-.5}" y="${l-.85}" font-size="0.22" text-anchor="middle">${ne(r.length(1))}</text>`);let _=o.dimensions===!1?.4:d,[m,b]=[c-a+2*_,u-l+2*_],v=`${a-_} ${l-_} ${m} ${b}`;if(o.px){let[w,k]=[Math.round(o.px),Math.round(o.px*b/m)];return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" width="${w}" height="${k}" font-family="system-ui, sans-serif"><rect x="${a-_}" y="${l-_}" width="${m}" height="${b}" fill="#fff"/>${h.join("")}</svg>`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" style="width:${(m*10).toFixed(1)}mm" font-family="system-ui, sans-serif">${h.join("")}</svg>`}function sy(t,e){let n=t.floors.filter(c=>!c.layer&&c.rooms.length),r=[],o=[],i=[];for(let c of[...n].sort((l,u)=>l.elevation-u.elevation)){let l=Cn(t,c);i.push(...l);let u=xr(l);r.push(`<section class="page"><h1>${ne(c.name)}</h1><div class="sub">${ne(e.living)}: ${ne(e.area(u.living))}</div>${uu(t,c,l,e)}</section>`),o.push(`<tr class="floor"><th colspan="4">${ne(c.name)}</th></tr>`);for(let d of l){let h=c.rooms.find(f=>f.id===d.roomId);o.push(`<tr><td>${ne(h.name)}</td><td>${ne(e.area(d.floor))}</td><td>${d.low>.05?ne(e.area(d.low)):""}</td><td><b>${ne(e.area(d.living))}</b></td></tr>`)}o.push(`<tr class="sum"><td>${ne(e.total)}</td><td>${ne(e.area(u.floor))}</td><td>${u.low>.05?ne(e.area(u.low)):""}</td><td><b>${ne(e.area(u.living))}</b></td></tr>`)}let s=xr(i),a=`<section class="page"><h1>${ne(e.living)}</h1><table><thead><tr><th>${ne(e.room)}</th><th>${ne(e.floorArea)}</th><th>${ne(e.low)}</th><th>${ne(e.living)}</th></tr></thead><tbody>${o.join("")}<tr class="grand"><td>${ne(e.total)}</td><td>${ne(e.area(s.floor))}</td><td>${s.low>.05?ne(e.area(s.low)):""}</td><td><b>${ne(e.area(s.living))}</b></td></tr></tbody></table><p class="note">${ne(e.note)}</p></section>`;return`<!doctype html><html><head><meta charset="utf-8"><title>${ne(e.title)}</title><style>
    body { font-family: system-ui, sans-serif; color: #111; margin: 0; background: #fff; }
    .page { page-break-after: always; padding: 12mm; }
    .page:last-child { page-break-after: auto; }
    h1 { font-size: 18pt; margin: 0 0 2mm; }
    .sub { color: #555; margin-bottom: 4mm; }
    svg { display: block; max-width: 100%; max-height: 240mm; height: auto; }
    table { border-collapse: collapse; width: 100%; font-size: 11pt; }
    th, td { text-align: left; padding: 1.5mm 2mm; border-bottom: 0.2mm solid #ccc; }
    td:not(:first-child), th:not(:first-child) { text-align: right; }
    tr.floor th { background: #eee; }
    tr.sum td { border-bottom: 0.4mm solid #888; }
    tr.grand td { font-size: 12pt; border-top: 0.6mm solid #222; }
    .note { color: #666; font-size: 9pt; margin-top: 4mm; }
    @media print { .page { padding: 0; } }
  </style></head><body>${r.join("")}${a}<script>window.addEventListener("load", () => setTimeout(() => window.print(), 300));<\/script></body></html>`}var du=2400;function ay(t,e,n,r){let o={...r,px:du};return uu(t,e,Cn(t,e),n,o)}function D$(t){let e=Number(/\swidth="(\d+)"/.exec(t)?.[1]),n=Number(/\sheight="(\d+)"/.exec(t)?.[1]);return[e||du,n||du]}async function ly(t){let[e,n]=D$(t),r=URL.createObjectURL(new Blob([t],{type:"image/svg+xml;charset=utf-8"}));try{let o=new Image;o.decoding="async",await new Promise((s,a)=>{o.onload=()=>s(),o.onerror=()=>a(new Error("the plan image could not be drawn")),o.src=r});let i=document.createElement("canvas");return i.width=e,i.height=n,i.getContext("2d").drawImage(o,0,0,e,n),await new Promise((s,a)=>i.toBlob(c=>c?s(c):a(new Error("no image")),"image/png"))}finally{URL.revokeObjectURL(r)}}var cy=t=>`${t.normalize("NFKD").replace(/[^\w]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase()||"floor"}.png`;function uy(t,e){let n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)}var dy="nextfloor.tour_done",L$=[["Ctrl Z","keys_undo"],["Ctrl Shift Z \xB7 Ctrl Y","keys_redo"],["Ctrl D","keys_duplicate"],["Entf / Delete","keys_delete"],["\u2190 \u2191 \u2192 \u2193","keys_nudge"],["Shift + \u2190\u2191\u2192\u2193","keys_nudge_10"],["Alt + \u2190\u2191\u2192\u2193","keys_nudge_1"],["R \xB7 Shift R","keys_rotate"],["L","keys_lock"],["Enter","keys_close_shape"],["Esc","keys_escape"],["Shift","keys_straight"],["?","keys_sheet"]],na=[["tour_1_title","tour_1"],["tour_2_title","tour_2"],["tour_3_title","tour_3"],["tour_4_title","tour_4"]];function hy(){try{return localStorage.getItem(dy)!=="1"}catch{return!1}}function fy(){try{localStorage.setItem(dy,"1")}catch{}}function py(t,e){return g`<div class="nf-keys" role="dialog" aria-label=${t("keys_title")} @click=${n=>n.target===n.currentTarget&&e()}>
    <div class="nf-keys-card">
      <div class="nf-h3row"><h3>⌨ ${t("keys_title")}</h3><button class="nf-btn nf-field-btn" aria-label=${t("close")} @click=${e}>✕</button></div>
      <dl>
        ${L$.map(([n,r])=>g`<dt>${n.split(" \xB7 ").map((o,i)=>g`${i?" \xB7 ":""}<kbd>${o}</kbd>`)}</dt><dd>${t(r)}</dd>`)}
      </dl>
    </div>
  </div>`}function H$(t){return{rect:t("tool_rect"),free:t("tool_polygon"),rooms:t("area_rooms",{n:"\u2026"}).replace(/\s*\(…\)\s*$/,""),opening:t("tool_opening"),furniture:t("tool_furniture"),split:t("split_3d"),check:t("check_open")}}function my(t,e,n){if(e===null||e>=na.length)return y;let[r,o]=na[e],i=e===na.length-1;return g`<div class="nf-tour" role="dialog" aria-label=${t("tour_title")}>
    <div class="nf-tour-step">${e+1} / ${na.length}</div>
    <h3>${t(r)}</h3>
    <p>${t(o,H$(t))}</p>
    <div class="nf-actions">
      ${e>0?g`<button class="nf-btn" @click=${()=>n(e-1)}>‹ ${t("tour_back")}</button>`:y}
      <button class="nf-btn nf-primary" @click=${()=>n(i?null:e+1)}>${t(i?"tour_done":"tour_next")}</button>
      ${i?y:g`<button class="nf-link" @click=${()=>n(null)}>${t("tour_skip")}</button>`}
    </div>
  </div>`}var cn="https://github.com/therealMRBK/NextFloor";var Rr="therealMRBK/NextFloor-Plugins",gy=`https://raw.githubusercontent.com/${Rr}/main/index.json`,C$=t=>/^https:\/\/raw\.githubusercontent\.com\/[\w.-]+\/[\w.-]+\/[0-9a-f]{40}\/[\w./-]+\.m?js$/.test(t),Be=(t,e)=>typeof t=="string"?t.trim().slice(0,e):"";function W$(t){let e=t?.plugins;if(!Array.isArray(e))return[];let n=new Set,r=[];for(let o of e){if(!o||typeof o!="object")continue;let i=Be(o.id,64),s=Be(o.url,300),a=Be(o.sha256,64).toLowerCase(),c=Be(o.name,60),l=Be(o.version,40),u=Be(o.homepage,200);!/^[\w.-]+$/.test(i)||n.has(i)||!c||!l||!C$(s)||!/^[0-9a-f]{64}$/.test(a)||(n.add(i),r.push({id:i,name:c,description:Be(o.description,300),author:Be(o.author,60),version:l,homepage:/^https:\/\//.test(u)?u:"",url:s,sha256:a}))}return r}async function _y(t=(...e)=>fetch(...e)){let e=await t(gy,{cache:"no-store"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return W$(await e.json())}function by(t,e){let n=(e??[]).find(r=>r.id===t.id);return n?n.sha256===t.sha256&&n.url===t.url?"installed":"update":"available"}function yy(t,e){let n=t??[],r={url:e.url,enabled:!0,id:e.id,version:e.version,sha256:e.sha256},o=n.findIndex(i=>i.id===e.id);return o<0?[...n,r]:n.map((i,s)=>s===o?{...r,enabled:i.enabled}:i)}var V$=(t,e)=>t===`https://raw.githubusercontent.com/${Rr}/main/packs/${e}.json`;function N$(t){let e=t?.packs;if(!Array.isArray(e))return[];let n=new Set,r=[];for(let o of e){if(!o||typeof o!="object")continue;let i=Be(o.id,40),s=Be(o.url,300),a=Be(o.sha256,64).toLowerCase(),c=Be(o.name,80);if(!/^[a-z0-9][a-z0-9_.-]{0,39}$/.test(i)||i.startsWith("nextfloor.")||n.has(i)||!c||!V$(s,i)||!/^[0-9a-f]{64}$/.test(a))continue;n.add(i);let l=(u,d)=>typeof u=="number"&&Number.isInteger(u)&&u>0?u:d;r.push({id:i,name:c,description:Be(o.description,400),author:Be(o.author,80),release:l(o.release,1),items:l(o.items,0),url:s,sha256:a})}return r.sort((o,i)=>o.name.localeCompare(i.name))}async function wy(t=(...e)=>fetch(...e)){let e=await t(gy,{cache:"no-store"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return N$(await e.json())}function vy(t,e){let n=e.find(r=>r.id===t.id);return n?(n.release??1)>=t.release?"installed":"update":"available"}var B$=t=>[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,"0")).join("");async function ky(t,e=(...n)=>fetch(...n)){let n=await e(t.url,{cache:"no-store"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let r=await n.arrayBuffer(),o=globalThis.crypto?.subtle;if(o&&B$(await o.digest("SHA-256",r))!==t.sha256)throw new Error("checksum mismatch: the file is not the one that was reviewed");return new TextDecoder().decode(r)}var K$="https://therealmrbk.github.io/NextFloor/builder/",hu=class extends oe{static properties={hass:{attribute:!1},packs:{attribute:!1},_msg:{state:!0},_busy:{state:!0},_store:{state:!0},_storeError:{state:!0}};constructor(){super(),this._msg=null,this._busy=!1,this._store=null,this._storeError=null}async loadStore(){this._store="loading",this._storeError=null;try{this._store=await wy()}catch(e){this._store=null,this._storeError=this.t("community_failed",{detail:e?.message??String(e)})}}async installStore(e){this._busy=!0,this._msg=null;try{let n=await mn(this.hass,await ky(e));this._msg={ok:!0,text:this.t("pack_imported",{name:n.name,publisher:n.publisher,n:n.items})},this.changed()}catch(n){this._msg={ok:!1,text:this.errorText(n)}}finally{this._busy=!1}}renderStore(){let e=this.packs??[],n=this._store;return g`<h4>${this.t("community_title")}</h4>
      <p class="nf-sub">
        ${this.t("community_intro")} <a href=${K$} target="_blank" rel="noopener">${this.t("community_builder")}</a> ·
        <a href=${`https://github.com/${Rr}#community-furniture`} target="_blank" rel="noopener">${this.t("community_how")}</a>
      </p>
      ${n===null?g`<div><button class="nf-btn" @click=${()=>{this.loadStore()}}>${this.t("community_load")}</button></div>`:n==="loading"?g`<p class="nf-sub">${this.t("loading")}</p>`:n.length?g`<ul>
                ${n.map(r=>{let o=vy(r,e);return g`<li>
                    <div class="nf-pack-main">
                      <strong>${r.name}</strong>
                      <span class="nf-detail">${r.id} · ${this.t("pack_by",{publisher:r.author,n:r.items})}</span>
                      ${r.description?g`<span class="nf-detail">${r.description}</span>`:y}
                    </div>
                    <button class="nf-btn ${o==="installed"?"":"nf-primary"}" ?disabled=${this._busy||o==="installed"} @click=${()=>{this.installStore(r)}}>
                      ${this.t(o==="installed"?"community_installed":o==="update"?"community_update":"community_install")}
                    </button>
                  </li>`})}
              </ul>`:g`<p class="nf-sub">${this.t("community_none")}</p>`}
      ${this._storeError?g`<p class="nf-error" role="alert">${this._storeError}</p>`:y}`}t(e,n){return Se(this.hass,e,n)}changed(){this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0}))}errorText(e){let{code:n,message:r}=e??{},o=r??String(e),i=`pack_error_${n}`,s=this.t(i,{detail:o});return s===i?this.t("pack_error_other",{detail:o}):s}async importTexts(e){if(!this.hass||!e.length)return 0;this._busy=!0;let n=[],r=[];for(let{label:i,text:s}of e)try{let a=await mn(this.hass,s);n.push(this.t("pack_imported",{name:a.name,publisher:a.publisher,n:a.items}))}catch(a){r.push(i?`${i}: ${this.errorText(a)}`:this.errorText(a))}this._busy=!1,n.length&&this.changed();let o=e.length>1?[this.t("packs_imported_n",{n:n.length,total:e.length})]:[];return this._msg={ok:r.length===0,text:[...o,...n,...r].join(" \xB7 ")},n.length}async importFiles(e){let n=e.target,r=[...n.files??[]];n.value="",await this.importTexts(await Promise.all(r.map(async o=>({label:o.name,text:await o.text()}))))}async importPasted(){let e=this.renderRoot.querySelector("textarea"),n=e?.value.trim()??"";if(!e||!n)return void(this._msg={ok:!1,text:this.t("pack_paste_empty")});try{JSON.parse(n)}catch(r){return void(this._msg={ok:!1,text:this.t("pack_paste_not_json",{detail:r instanceof Error?r.message:String(r)})})}await this.importTexts([{label:"",text:n}])>0&&(e.value="")}async deletePack(e){if(!(!this.hass||!confirm(this.t("pack_remove_confirm",{name:Ue(e,this.hass.language??"de")}))))try{await Zu(this.hass,e.id),this._msg=null,this.changed()}catch(n){this._msg={ok:!1,text:this.errorText(n)}}}render(){let e=(this.packs??[]).filter(o=>!o.builtin),n=(this.packs??[]).length-e.length,r=this.hass?.language??"de";return g`<section class="nf-packs">
      <h3>${this.t("packs_title")}</h3>
      <p class="nf-sub">${this.t("packs_intro",{n})} <a href="${cn}/blob/main/docs/packs.md" target="_blank" rel="noopener">${this.t("packs_docs")}</a></p>
      ${e.length?g`<ul>
            ${e.map(o=>g`<li>
                <div class="nf-pack-main">
                  <strong>${Ue(o,r)}</strong>
                  <span class="nf-detail">${o.id} · ${this.t("pack_by",{publisher:o.publisher,n:o.items.length})}</span>
                  ${o.description?g`<span class="nf-detail">${o.description}</span>`:y}
                </div>
                ${o.builtin?g`<span class="nf-tag" style="opacity:0.75;font-size:12px;padding:4px 8px;border:1px solid var(--nf-line);border-radius:6px">${this.t("pack_builtin_tag")}</span>`:g`<button class="nf-btn" ?disabled=${this._busy} @click=${()=>this.deletePack(o)}>${this.t("pack_remove")}</button>`}
              </li>`)}
          </ul>`:g`<p class="nf-sub">${this.t("packs_none")}</p>`}
      <label class="nf-btn nf-file">
        ${this.t("pack_import")}
        <input type="file" accept=".nfpack,.json,application/json" multiple hidden ?disabled=${this._busy} @change=${o=>this.importFiles(o)} />
      </label>
      <textarea rows="6" spellcheck="false" aria-label=${this.t("pack_paste")} placeholder=${'{ "format": "nfpack", "version": 1, "id": "myname.kitchen", \u2026 }'}></textarea>
      <div>
        <button class="nf-btn nf-primary" ?disabled=${this._busy} @click=${()=>this.importPasted()}>${this.t("pack_paste")}</button>
      </div>
      ${this._msg?g`<p class=${this._msg.ok?"nf-ok":"nf-error"} role=${this._msg.ok?"status":"alert"}>${this._msg.text}</p>`:y}
      ${this.hass?this.renderStore():y}
    </section>`}static styles=[Ce,it,ce`
      .nf-packs {
        display: grid;
        gap: 10px;
        padding: 16px;
        border: 1px solid var(--nf-line);
        border-radius: 12px;
      }
      h3 {
        margin: 0;
        font-size: 17px;
      }
      .nf-sub,
      .nf-ok,
      .nf-error {
        margin: 0;
        font-size: 13px;
      }
      .nf-sub {
        color: var(--nf-soft);
      }
      .nf-ok {
        color: var(--success-color, #2e7d32);
      }
      .nf-error {
        color: var(--error-color, #c62828);
        overflow-wrap: anywhere;
      }
      h4 {
        margin: 14px 0 0;
        font-size: 15px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 8px;
      }
      li {
        display: flex;
        gap: 10px;
        align-items: center;
      }
      .nf-pack-main {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 2px;
      }
      .nf-detail {
        font-size: 12px;
        color: var(--nf-soft);
        overflow-wrap: anywhere;
      }
      .nf-file {
        justify-self: start;
        cursor: pointer;
      }
      textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 110px;
        resize: vertical;
        padding: 8px 10px;
        border: 1px solid var(--nf-line);
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
      }
    `]};customElements.get("nf-pack-manager")||customElements.define("nf-pack-manager",hu);var nW=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);var G$=new Map;var xy=()=>[...G$.values()];var fu=class extends oe{static properties={hass:{attribute:!1},plugins:{attribute:!1},_error:{state:!0},_store:{state:!0},_storeError:{state:!0},_storeOpen:{state:!0}};stop=null;constructor(){super(),this._error="",this._storeError="",this._storeOpen=!1}connectedCallback(){super.connectedCallback(),this.stop=Si(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.stop?.()}t(e,n){return Se(this.hass,e,n)}emit(e){this.dispatchEvent(new CustomEvent("plugins-changed",{detail:e,bubbles:!0,composed:!0}))}add(e){let n=za(e.value),r=this.plugins??[];if(!Ta(n))return void(this._error=this.t("plugins_url_invalid"));if(r.some(o=>o.url===n))return void(this._error=this.t("plugins_exists"));if(r.length>=20)return void(this._error=this.t("plugins_limit"));this._error="",e.value="",this.emit([...r,{url:n,enabled:!0}])}async toggleStore(){if(this._storeOpen=!this._storeOpen,!(!this._storeOpen||this._store)){this._storeError="";try{this._store=await _y()}catch(e){this._storeError=this.t("store_failed",{error:e instanceof Error?e.message:String(e)})}}}install(e){let n=this.plugins??[],r=n.some(o=>o.id===e.id);if(!r&&n.length>=20)return void(this._error=this.t("plugins_limit"));if(!r&&n.some(o=>o.url===e.url))return void(this._error=this.t("plugins_exists"));window.confirm(this.t("store_confirm",{name:e.name,author:e.author||"?",url:e.url}))&&(this._error="",this.emit(yy(n,e)))}renderStore(){return g`<div class="nf-store">
      <button class="nf-btn" @click=${()=>this.toggleStore()}>${this._storeOpen?this.t("store_close"):this.t("store_open")}</button>
      ${this._storeOpen?g`<p class="nf-sub">${this.t("store_intro")} <a href="https://github.com/${Rr}" target="_blank" rel="noopener">${this.t("store_submit")}</a></p>
            ${this._storeError?g`<p class="nf-error" role="alert">${this._storeError}</p>`:y}
            ${!this._store&&!this._storeError?g`<p class="nf-sub">${this.t("plugins_loading")}</p>`:y}
            ${this._store&&!this._store.length?g`<p class="nf-sub">${this.t("store_empty")}</p>`:y}
            <ul>
              ${(this._store??[]).map(e=>{let n=by(e,this.plugins);return g`<li>
                  <div class="nf-plugin-main">
                    <span><strong>${e.name}</strong> <span class="nf-detail">${e.version}${e.author?` \xB7 ${e.author}`:""}</span></span>
                    ${e.description?g`<span class="nf-detail">${e.description}</span>`:y}
                    ${e.homepage?g`<a class="nf-detail" href=${e.homepage} target="_blank" rel="noopener">${e.homepage}</a>`:y}
                  </div>
                  ${n==="installed"?g`<span class="nf-state ok">${this.t("store_installed")}</span>`:g`<button class="nf-btn" @click=${()=>this.install(e)}>${n==="update"?this.t("store_update"):this.t("store_install")}</button>`}
                </li>`})}
            </ul>`:y}
    </div>`}stateOf(e){let n=xy().find(i=>i.url===e),r=Ia().filter(i=>i.source===e),o=[...n?.error?[n.error]:[],...r.flatMap(i=>i.errors)];if(n?.state==="error")return{label:this.t("plugins_error"),tone:"err",detail:o.join(" \xB7 ")};if(n?.state==="loading")return{label:this.t("plugins_loading"),tone:"warn",detail:""};if(n?.state==="loaded"&&!r.length)return{label:this.t("plugins_nothing_registered"),tone:"warn",detail:""};if(r.length){let i=r.map(s=>`${s.name}${s.version?` ${s.version}`:""}`).join(", ");return{label:this.t("plugins_loaded"),tone:o.length?"warn":"ok",detail:o.length?`${i} \xB7 ${o.join(" \xB7 ")}`:i}}return{label:this.t("plugins_reload_hint"),tone:"warn",detail:""}}render(){let e=this.plugins??[],n=Ia().filter(r=>!r.source);return g`<section class="nf-plugins">
      <h3>${this.t("plugins_title")}</h3>
      <p class="nf-sub">${this.t("plugins_intro")} <a href="${cn}/blob/main/docs/plugins.md" target="_blank" rel="noopener">${this.t("plugins_docs")}</a></p>
      <p class="nf-warn">⚠️ ${this.t("plugins_warning")}</p>
      ${e.length?g`<ul>
            ${e.map((r,o)=>{let i=r.enabled?this.stateOf(r.url):{label:this.t("plugins_off"),tone:"warn",detail:""};return g`<li>
                <label class="nf-check" title=${this.t("plugins_reload_hint")}>
                  <input type="checkbox" .checked=${r.enabled}
                    @change=${s=>this.emit(e.map((a,c)=>c===o?{...a,enabled:s.target.checked}:a))} />
                </label>
                <div class="nf-plugin-main">
                  <code>${r.id?`${r.id}${r.version?` ${r.version}`:""}`:r.url}</code>
                  <span class="nf-state ${i.tone}">${i.label}</span>
                  ${i.detail?g`<span class="nf-detail">${i.detail}</span>`:y}
                </div>
                <button class="nf-btn" @click=${()=>this.emit(e.filter((s,a)=>a!==o))}>${this.t("plugins_remove")}</button>
              </li>`})}
          </ul>`:g`<p class="nf-sub">${this.t("plugins_none")}</p>`}
      ${n.length?g`<p class="nf-sub">${this.t("plugins_from_dashboard")}: ${n.map(r=>`${r.name}${r.version?` ${r.version}`:""}`).join(", ")}</p>`:y}
      ${this.renderStore()}
      <div class="nf-add">
        <input type="text" placeholder="/local/nextfloor/my-plugin.js" aria-label=${this.t("plugins_add")}
          @keydown=${r=>r.key==="Enter"&&this.add(r.target)} />
        <button class="nf-btn" @click=${r=>this.add(r.target.previousElementSibling)}>${this.t("plugins_add")}</button>
      </div>
      ${this._error?g`<p class="nf-error" role="alert">${this._error}</p>`:y}
    </section>`}static styles=[Ce,it,ce`
      .nf-plugins {
        display: grid;
        gap: 10px;
        padding: 16px;
        border: 1px solid var(--nf-line);
        border-radius: 12px;
      }
      h3 {
        margin: 0;
        font-size: 17px;
      }
      .nf-sub,
      .nf-warn,
      .nf-error {
        margin: 0;
        font-size: 13px;
      }
      .nf-sub {
        color: var(--nf-soft);
      }
      .nf-warn {
        color: var(--warning-color, #b26b00);
      }
      .nf-error {
        color: var(--error-color, #c62828);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 8px;
      }
      li {
        display: flex;
        gap: 10px;
        align-items: center;
      }
      .nf-plugin-main {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 2px;
      }
      code {
        overflow-wrap: anywhere;
        font-size: 13px;
      }
      .nf-state {
        font-size: 12px;
      }
      .nf-state.ok {
        color: var(--success-color, #2e7d32);
      }
      .nf-state.warn {
        color: var(--nf-soft);
      }
      .nf-state.err {
        color: var(--error-color, #c62828);
      }
      .nf-detail {
        font-size: 12px;
        color: var(--nf-soft);
        overflow-wrap: anywhere;
      }
      .nf-store {
        display: grid;
        gap: 8px;
      }
      .nf-add {
        display: flex;
        gap: 8px;
      }
      .nf-add input {
        flex: 1;
        min-width: 0;
      }
    `]};customElements.get("nf-plugin-manager")||customElements.define("nf-plugin-manager",fu);var pu=class extends oe{static properties={hass:{attribute:!1},packs:{attribute:!1},plugins:{attribute:!1}};t(e,n){return Se(this.hass,e,n)}render(){return g`<div class="nf-ext">
      <header class="nf-ext-head">
        <h2>${this.t("ext_title")}</h2>
        <p class="nf-sub">${this.t("ext_intro")}</p>
        <div class="nf-ext-actions">
          <a class="nf-btn" href="${cn}/issues/new/choose" target="_blank" rel="noopener">🐞 ${this.t("help_issue")}</a>
          <a class="nf-btn" href="${cn}/discussions" target="_blank" rel="noopener">💡 ${this.t("help_idea")}</a>
          <a class="nf-btn" href="${cn}#readme" target="_blank" rel="noopener">📖 ${this.t("manual")}</a>
        </div>
      </header>
      <nf-pack-manager .hass=${this.hass} .packs=${this.packs}></nf-pack-manager>
      <nf-model-upload .hass=${this.hass} .packs=${this.packs}></nf-model-upload>
      <nf-plugin-manager .hass=${this.hass} .plugins=${this.plugins}></nf-plugin-manager>
    </div>`}static styles=[Ce,it,ce`
      :host {
        display: block;
        overflow: auto;
      }
      .nf-ext {
        max-width: 920px;
        margin: 0 auto;
        padding: 20px 16px 40px;
        display: grid;
        gap: 16px;
      }
      .nf-ext-head {
        display: grid;
        gap: 8px;
        justify-items: start;
      }
      .nf-ext-head a {
        text-decoration: none;
      }
      .nf-ext-actions,
      .nf-ext-links {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
      }
      .nf-ext-head h2 {
        margin: 0;
        font-size: 22px;
      }
      .nf-sub {
        color: var(--nf-soft);
        font-size: 13px;
      }
    `]};customElements.get("nf-extensions")||customElements.define("nf-extensions",pu);var mu=class extends oe{static properties={hass:{attribute:!1},building:{attribute:!1}};t=(e,n)=>Se(this.hass,e,n);emit(e){this.building=e,this.dispatchEvent(new CustomEvent("plan-changed",{detail:e,bubbles:!0,composed:!0}))}get host(){let e=this.building,n=e.floors[0]??null;return{doc:e,floor:n,hass:this.hass,admin:!0,t:this.t,change:r=>{let o=structuredClone(e);o.floors[0]&&r(o,o.floors[0]),this.emit(o)},replace:r=>this.emit(r),pickPoint:()=>{}}}render(){if(!this.building)return g``;let e=this.host;return g`<div class="nf-set">
      <header class="nf-set-head">
        <h2>⚙ ${this.t("settings")}</h2>
        <p class="nf-sub">${this.t("settings_page_intro")}</p>
      </header>
      <div class="nf-set-grid">
        <div class="nf-card">${xf(e)}</div>
        <div class="nf-card">${ts(e)}</div>
        <div class="nf-card">${us(e,{useRoofSections:()=>{}})}</div>
        <div class="nf-card">${ns(e)}</div>
        <div class="nf-card">${rs(e)}</div>
      </div>
    </div>`}static styles=[Ce,it,ce`
      :host {
        display: block;
        overflow: auto;
      }
      .nf-set {
        max-width: 960px;
        margin: 0 auto;
        padding: 20px 16px 48px;
        display: grid;
        gap: 16px;
      }
      .nf-set-head { display: grid; gap: 6px; }
      .nf-set-head h2 { margin: 0; font-size: 20px; }
      .nf-set-grid { display: grid; gap: 14px; }
      .nf-card {
        background: var(--nf-panel, rgba(255, 255, 255, 0.04));
        border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.12));
        border-radius: 14px;
        padding: 12px 16px;
      }
      .nf-section > summary {
        cursor: pointer;
        font-weight: 600;
        font-size: 15px;
        padding: 4px 0;
      }
      .nf-form {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 10px;
        margin-top: 10px;
      }
      .nf-field { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--nf-muted); }
      .nf-wide { grid-column: 1 / -1; }
      .nf-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
      .nf-own-button {
        padding: 10px;
        border-radius: 10px;
        border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.1));
        background: rgba(255, 255, 255, 0.02);
      }
      .nf-chip { display: inline-flex; align-items: center; gap: 6px; }
      .nf-compass { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
      .nf-compass-dial { width: 92px; height: 92px; flex: 0 0 auto; }
      .nf-compass-ring { fill: rgba(255, 255, 255, 0.04); stroke: var(--nf-line, rgba(255, 255, 255, 0.25)); stroke-width: 2; }
      .nf-compass-up { fill: var(--nf-accent, #40b8ff); }
      .nf-compass-n { fill: #e05a5a; }
      .nf-compass-s { fill: rgba(255, 255, 255, 0.28); }
      .nf-compass-label { font: 700 10px/1 sans-serif; fill: #fff; text-anchor: middle; }
      .nf-compass-label-s { opacity: 0.7; }
      .nf-compass-side { display: grid; gap: 6px; flex: 1; min-width: 180px; }
    `]};customElements.get("nf-settings")||customElements.define("nf-settings",mu);var Zo="handled",$y=[{id:"select",tools:["select"]},{id:"draw",tools:["rect","polygon","wall","ruler"]},{id:"place",tools:["opening","furniture","stairs"]},{id:"outdoor",tools:["outdoor","fence","hole"]},{id:"house",tools:["roof","energy"]}],U$={select:"\u2196",rect:"\u25AD",polygon:"\u2B21",measure:"\u{1F4CF}",ruler:"\u2194",wall:"\u25AC",opening:"\u{1F6AA}",furniture:"\u{1F6CB}",stairs:"\u{1FA9C}",outdoor:"\u{1F333}",fence:"\u{1F6A7}",hole:"\u25EF",roof:"\u{1F3E0}",energy:"\u26A1"},Sy=new Set(["vertex","room","device","opening","furniture","rotate","resize","wallmove","outdoor","roofmove","roofcorner","roofvertex","outvertex","solarmove","solarturn","bgmove","bgscale","bgrotate"]),Ar=10,qe=t=>Math.round(t*1e3)/1e3,My={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},gu=class extends oe{static properties={hass:{attribute:!1},building:{attribute:!1},narrow:{type:Boolean},packs:{attribute:!1},loadCardEditor:{attribute:!1},_doc:{state:!0},_doc3d:{state:!0},_split:{state:!0},_splitRatio:{state:!0},_wall3d:{state:!0},_solid3d:{state:!0},_sidePinned:{state:!0},_studio:{state:!0},_check:{state:!0},_keys:{state:!0},_note:{state:!0},_dims:{state:!0},_tour:{state:!0},_sideOpen:{state:!0},_floorId:{state:!0},_energyNote:{state:!0},_ctx:{state:!0},_fixedHint:{state:!0},_openingPreset:{state:!0},_measureLen:{state:!0},_measureTurn:{state:!0},_rectSize:{state:!0},_tool:{state:!0},_wallView:{state:!0},_draft:{state:!0},_cursor:{state:!0},_hoverWall:{state:!0},_wallGripSelection:{state:!0},_guides:{state:!0},_view:{state:!0},_size:{state:!0},_canUndo:{state:!0},_canRedo:{state:!0},_arcEdit:{state:!0},_routeDraft:{state:!0},_ruler:{state:!0},_rulerCursor:{state:!0}};doc3dTimer;tourChecked=!1;_pick=null;_pickTimer;fixedPan=!1;reframe3d=!1;pressTimer=0;pressStart=null;_rulerWallCache=null;history=new qs(100);lib=new Ps(()=>this.requestUpdate());side=new Qs(()=>this.requestUpdate());sel=new Js(()=>this.requestUpdate());host=this.makeHost();backup=this.makeBackup();roof=this.makeRoof();bg=this.makeBackground();settingsActions={useRoofSections:()=>{this.roof.useSections(),this._tool="roof"}};drag=null;pointers=new Map;pinch=null;fitted=!1;resizeObserver;constructor(){super(),this.narrow=!1,this._floorId=null,this._arcEdit=null,this._routeDraft=null,this._ruler=null,this._rulerCursor=null,this.roof.sectionId=null,this.roof.solarId=null,this.roof.picking=!1,this.roof.windowId=null,this.roof.chimneyId=null,this._energyNote=null,this._openingPreset="door";let e=!1;try{e=localStorage.getItem("nextfloor.editor3d")==="1"}catch{}this._split=e,this._splitRatio=.55;try{let r=Number(localStorage.getItem("nextfloor.editorSplit"));r>=20&&r<=80&&(this._splitRatio=r/100)}catch{}this._wall3d="cut",this._solid3d=!1,this._doc3d=this._doc,this._sideOpen=!1;let n=!0;try{n=localStorage.getItem("nextfloor.sidePinned")!=="0"}catch{}this._sidePinned=n,this._studio=null,this._check=!1,this._keys=!1,this._note=null,this._dims=(()=>{try{return localStorage.getItem("nextfloor.plan_dims")==="1"}catch{return!1}})(),this._tour=null,this._measureLen=3,this._measureTurn=90,this._rectSize=[4,3],this._tool="select",this._wallView=null,this._draft=[],this._cursor=null,this._hoverWall=null,this._wallGripSelection=null,this._guides={},this._view={scale:50,ox:40,oy:40},this._size={w:800,h:600},this._canUndo=!1,this._canRedo=!1}t(e,n){return Se(this.hass,e,n)}activateTool(e){e==="ruler"&&(this.cancelPick(),this.bg.level=null,this.bg.ruler=null,this.bg.edit=!1),this._tool=e,this._draft=[],this._cursor=null,this._hoverWall=null,this._guides={},this._ruler=null,this._rulerCursor=null,this._sideOpen=e!=="select"}measureState(){return{draft:this._draft,length:this._measureLen,turn:this._measureTurn,rectSize:this._rectSize}}measureActions(){return{setLength:e=>this._measureLen=e,step:e=>this.measureStep(e),setTurn:e=>this._measureTurn=e,stepTurn:()=>this.measureStep(null),close:()=>this.closeDraft(),undo:()=>this._draft=this._draft.slice(0,-1),setRectSize:e=>this._rectSize=e,addRectangle:()=>this.rectBySize()}}arcActions(){return{edit:this._arcEdit,setEdit:e=>this._arcEdit=e,apply:e=>{if(!this.isAdmin||Math.abs(e.bulge)<.01)return;let n=this._doc,r=structuredClone(n),o=r.floors.find(l=>l.id===this._floorId);if(!o)return;let[i,s,a]=e.key.split(":");if(!(i==="wall"?Tg(o,s,e.bulge).length>0:zg(o,s,Number(a),e.bulge))){this._arcEdit={...e,error:this.t("arc_too_wide")};return}this._arcEdit=null,this.setDoc(r,n)}}}_wallSide="center";freeWallActions(){return{update:e=>this.updateFreeWall(e),join:()=>this.joinFreeWalls(),note:this.side.notice,remove:()=>this.deleteFreeWall(),arc:this.arcActions(),lockButton:this.fixButton("wall",this.sel.wall??"")}}outdoorActions(){return{update:e=>this.updateOutdoor(e),setRectangle:(e,n)=>{let r=this.outdoorArea;r&&this.updateOutdoor({points:Pm(r,e,n)})},duplicate:()=>this.duplicateOutdoor(),remove:()=>this.deleteOutdoor(),removeCorner:e=>{let n=this.sel.outdoor;n&&this.change((r,o)=>{xm(o.outdoor.find(i=>i.id===n),e)})},lockButton:this.fixButton("outdoor",this.sel.outdoor??"")}}libraryActions(){return{add:e=>this.addFurniture(e),studio:()=>this.openStudio(null),packs:this.packs??[]}}openStudio(e){let n=e?q(e):void 0,r=n?.recipe&&e?.startsWith(`pack:${Wn}:`)?n.id:null;this._studio={recipe:r&&n?.recipe?{...n.recipe}:lu("cabinet",""),itemId:r,busy:!1,error:null},this._tool="furniture"}async saveStudio(){let e=this._studio;if(!e||!this.hass||!this.isAdmin)return;let n=this.hass.language??"en",r=Wr().find(u=>u.id===Wn),o=r?.items??[],i={...e.recipe,name:e.recipe.name||this.t(`studio_kind_${e.recipe.kind}`)},s=e.itemId??Kb(i.name,o.map(u=>u.id)),a=ta(i,s,n),c={id:Wn,name:r?.name??this.t("studio_pack_name"),publisher:r?.publisher??this.t("studio_pack_publisher"),release:(r?.release??0)+1,items:e.itemId?o.map(u=>u.id===s?a:u):[...o,a]};this._studio={...e,busy:!0,error:null};try{let{builtin:u,imported_at:d,...h}=c;await mn(this.hass,JSON.stringify({format:"nfpack",version:1,...h}))}catch(u){this._studio={...e,busy:!1,error:this.t("studio_error",{detail:u.message??String(u)})};return}ya([...Wr().filter(u=>u.id!==Wn),c]),this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0})),this._studio=null;let l=we(Wn,s);if(e.itemId){let[u,d,h]=a.size;this.change(f=>f.floors.forEach(p=>p.furniture.forEach(_=>_.type===l&&Object.assign(_,{w:u,d,h}))))}else this.addFurniture(l)}printTexts(){let e=n=>this.t(n);return{title:this.t("print_title"),room:e("print_room"),floorArea:e("print_floor_area"),living:e("print_living"),low:e("print_low"),total:e("print_total"),note:e("living_area_hint"),area:n=>Ve(this.hass,n),length:n=>ge(this.hass,n)}}async exportPlanImages(e,n){let r=(n?this._doc.floors:this.floor?[this.floor]:[]).filter(o=>!o.layer&&o.rooms.length);if(!r.length)return void(this.side.notice=this.t("image_export_empty"));try{for(let o of r)uy(await ly(ay(this._doc,o,this.printTexts(),e)),cy(o.name));this.side.notice=this.t("image_export_done",{n:r.length})}catch{this.side.notice=this.t("image_export_failed")}}printPlan(){let e=sy(this._doc,this.printTexts()),n=window.open("","_blank");if(!n)return void alert(this.t("print_blocked"));n.document.open(),n.document.write(e),n.document.close()}fixFinding(e){e.floorId!==this._floorId&&this.floorActions().openFloor(e.floorId);let n=o=>o.floors.find(i=>i.id===e.floorId),r=e.fix;switch(r.do){case"show_floor":return;case"show_room":return this.selectItem("room",r.roomId);case"show_opening":return this.selectItem("opening",r.openingId);case"show_furniture":return this.selectItem("furniture",r.furnitureId);case"set_area":return this.change(o=>{let i=n(o)?.rooms.find(s=>s.id===r.roomId);i&&Object.assign(i,Mc(i,r.areaId,this.hass?.areas??{}))});case"add_area_rooms":{let o=n(this._doc);o&&this.addAreaRooms(o);return}case"place_devices":return this.change(o=>{let i=n(o),s=i?.rooms.find(a=>a.id===r.roomId);i&&s&&Jl(o,i,s,r.entityIds)});case"align_rooms":return this.change(o=>{let i=n(o);if(!i)return;let{points:s}=Ii(i.rooms);for(let a of i.rooms)a.points=s.get(a.id)??a.points});case"remove_placements":return this.change(o=>{let i=n(o);i&&(i.placements=i.placements.filter(s=>!r.entityIds.includes(s.entity_id)))})}}ignoreDevices(e){this.change(n=>{n.settings.check_ignore=[...new Set([...n.settings.check_ignore??[],...e])]})}setDims(e){this._dims=e;try{localStorage.setItem("nextfloor.plan_dims",e?"1":"0")}catch{}}addNote(e){if(!this.isAdmin||!this.floor)return;let n=C("note");this.change((r,o)=>o.notes=[...o.notes??[],{id:n,x:Math.round(e[0]*100)/100,z:Math.round(e[1]*100)/100,text:""}]),this._note=n,this._sideOpen=!0}studioButton(){let e=this.furnitureItem?.type;return!e||!It(e)||!q(e)?.recipe||!e.startsWith(`pack:${Wn}:`)||!this.isAdmin?y:g`<button class="nf-btn nf-lib-studio" @click=${()=>this.openStudio(e)}>🛠️ ${this.t("studio_open")}</button>`}deviceActions(){return{update:e=>this.updateDevice(e),centre:()=>this.centreDevice(),remove:()=>{this.removeDevice(this.sel.device??""),this.sel.device=null},asFurniture:(e,n)=>this.deviceToFurniture(e,n),packs:this.packs??[],lockButton:this.fixButton("device",this.sel.device??"")}}deviceListActions(){return{select:e=>this.selectItem("device",e),place:e=>this.placeDevices(e),remove:e=>this.removeDevice(e),patchRoom:e=>this.updateRoom(e),spreadLights:e=>this.spreadCeilingLights(e),confirm:e=>confirm(e)}}furnitureToFloor(e){let[n,r]=[this._floorId,this.sel.furniture];if(!n||!r||!this.isAdmin)return;let o=structuredClone(this._doc);Tb(o,n,r,e)&&(this.setDoc(o),this._floorId=e,this.selectItem("furniture",r))}furnitureActions(){return{update:e=>this.updateFurniture(e),rotate:e=>this.rotateFurniture(e),duplicate:()=>this.duplicateFurniture(),rotateGroup:e=>this.rotateFurnitureGroup(e),duplicateGroup:()=>this.duplicateFurnitureGroup(),addTask:()=>this.addTaskToFurniture(),remove:()=>this.deleteFurniture(),toDevice:e=>this.furnitureToDevice(e),toSpot:e=>this.vehicleToSpot(e),toFloor:e=>this.furnitureToFloor(e),packs:this.packs??[],lockButton:this.fixButton("furniture",this.sel.furniture??"")}}openingActions(){return{update:e=>this.updateOpening(e),setPreset:(e,n)=>this.setOpeningPreset(e,n),remove:()=>this.deleteOpening(),isExterior:e=>this.openingIsExterior(e),isBelowGround:e=>e.type==="window"&&this.openingIsExterior(e)&&(this.floor?.elevation??0)+e.sill<-.22,lockButton:this.fixButton("opening",this.sel.opening??"")}}makeBackground(){let e=this;return new _s({host:this.host,refresh:()=>e.requestUpdate(),api:{fetchImage:ui,storeImage:jt},readPicture:pr,useSelectTool:()=>e._tool="select",currentTool:()=>e._tool})}makeRoof(){let e=this;return new Us({host:this.host,floorId:()=>e._floorId,setFloorId:n=>e._floorId=n,confirm:n=>confirm(n),refresh:()=>e.requestUpdate()})}redrawQueued=!1;redrawSoon=()=>{this.redrawQueued||(this.redrawQueued=!0,setTimeout(()=>{this.redrawQueued=!1,this.requestUpdate()},30))};canvasContext(){return{host:this.host,toScreen:e=>this.toScreen(e),toWorld:(e,n)=>this.toWorld(e,n),scale:this._view.scale,floorId:this._floorId,redraw:this.redrawSoon}}roofDeps(){return{host:this.host,roof:this.roof,floorId:this._floorId,setFloorId:e=>this._floorId=e,toggleLockPlan:()=>this.toggleLockPlan()}}makeBackup(){let e=this;return new as({get hass(){return e.hass},get doc(){return e._doc},t:(n,r)=>e.t(n,r),adopt:n=>{e.setDoc(n),e._floorId=n.floors[0]?.id??null,e.selectItem("room",null),e.fit()},say:n=>e.side.notice=n,refresh:()=>e.requestUpdate(),packsChanged:()=>e.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0}))})}makeHost(){let e=this;return{get hass(){return e.hass},get doc(){return e._doc},get floor(){return e.floor},get admin(){return e.isAdmin},t:(n,r)=>e.t(n,r),change:n=>e.change(n),replace:n=>e.setDoc(n),pickPoint:n=>e.pickPoint(n),get loadCardEditor(){return e.loadCardEditor}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),this.resizeObserver?.disconnect()}willUpdate(e){e.has("packs")&&ya(this.packs??[]),e.has("_doc")&&this._split&&this.queue3d(),e.has("_split")&&this._split&&(this._doc3d=this._doc),e.has("_tool")&&this.houseTool&&!this._split&&!this.narrow&&(this._split=!0),e.has("_tool")&&(this.houseTool||e.get("_tool")==="roof"||e.get("_tool")==="energy")&&(this.reframe3d=!0),e.has("building")&&this.building!==this._doc&&(!this.tourChecked&&this.building&&(this.tourChecked=!0,!this.building.floors.some(n=>n.rooms.length)&&hy()&&(this._tour=0)),this._doc=this.building,this._doc3d=this.building,this._doc.floors.some(n=>n.id===this._floorId)||(this._floorId=this._doc.floors[0]?.id??null),this.floor?.rooms.some(n=>n.id===this.sel.room)||(this.sel.room=null))}firstUpdated(){let e=this.renderRoot.querySelector(".nf-canvas-wrap");this.resizeObserver=new ResizeObserver(()=>{this._size={w:e.clientWidth,h:e.clientHeight},!this.fitted&&this._size.w>0&&(this.fitted=!0,this.fit())}),this.resizeObserver.observe(e)}queue3d(){clearTimeout(this.doc3dTimer),this.doc3dTimer=setTimeout(()=>this._doc3d=this._doc,150)}onSplitDown(e){let n=e.currentTarget.parentElement,r=e.currentTarget;r.setPointerCapture(e.pointerId);let o=n.getBoundingClientRect(),i=a=>{this._splitRatio=Math.min(.8,Math.max(.2,(a.clientX-o.left)/o.width))},s=()=>{r.removeEventListener("pointermove",i),r.removeEventListener("pointerup",s),r.removeEventListener("pointercancel",s);try{localStorage.setItem("nextfloor.editorSplit",String(Math.round(this._splitRatio*100)))}catch{}};r.addEventListener("pointermove",i),r.addEventListener("pointerup",s),r.addEventListener("pointercancel",s),e.preventDefault()}toggleSplit(){this._split=!this._split;try{localStorage.setItem("nextfloor.editor3d",this._split?"1":"0")}catch{}}onFurnitureMoved3d(e){let{id:n,x:r,z:o}=e.detail,i=this._doc.settings;this.change(s=>{for(let a of s.floors){let c=a.furniture.find(h=>h.id===n);if(!c)continue;let[l,u]=Ja(a,c.x,c.z,r,o);Object.assign(c,{x:l,z:u});let d=Hi(a,c,i);d&&Object.assign(c,d)}})}onDeviceMoved3d(e){let{id:n,x:r,z:o}=e.detail;this.change(i=>{for(let s of i.floors){let a=s.placements.find(u=>u.entity_id===n);if(!a)continue;let[c,l]=Ja(s,a.x,a.z,r,o);Object.assign(a,{x:c,z:l})}})}render3dBar(){if(!this.isAdmin)return y;let e=this.furnitureItem,n=this.device;if(e){let r=ki(e),o=(i,s,a=.05)=>g`<label class="nf-3d-size" title=${this.t(`size_${i}`)}
        >${s}
        <input
          type="number"
          inputmode="decimal"
          step="0.05"
          min=${a}
          .value=${String(Math.round(e[i]*100)/100)}
          @change=${c=>{let l=parseFloat(c.target.value.replace(",","."));Number.isFinite(l)&&l>=a&&this.updateFurniture({[i]:Math.round(l*1e3)/1e3})}}
        />
      </label>`;return g`<div class="nf-3d-bar">
        <span>${Le(this.hass,e.type)}</span>
        ${o("w",this.t("size_short_w"))} ${o("d",this.t("size_short_d"))} ${o("h",this.t("size_short_h"))}
        ${r?g`<label class="nf-3d-size" title=${this.t("mount_height")}
              >↕
              <input
                type="number"
                inputmode="decimal"
                step="0.05"
                min="0"
                .value=${String(Math.round((e.mount_y??Ze(this.floor,e))*100)/100)}
                @change=${i=>{let s=parseFloat(i.target.value.replace(",","."));Number.isFinite(s)&&s>=0&&this.updateFurniture({mount_y:Math.round(s*1e3)/1e3})}}
              />
            </label>`:y}
        <button class="nf-chip" @click=${()=>this.rotateFurniture(-45)}>↺ 45°</button>
        <button class="nf-chip" @click=${()=>this.rotateFurniture(45)}>↻ 45°</button>
        ${this.fixButton("furniture",e.id)}
        <button class="nf-chip nf-danger-chip" @click=${()=>this.deleteFurniture()}>${this.t("delete")}</button>
      </div>`}if(n){let r=ee(n.entity_id),o=r==="light",i=r?hi(r,this.floor?xt(this.floor,n.x,n.z):2.5,o?n.mount??"ceiling":null):1;return g`<div class="nf-3d-bar">
        <span>${G(this.hass,n.entity_id)}</span>
        ${o?g`<select class="nf-3d-select" title=${this.t("lamp_mount")} @change=${s=>this.updateDevice({mount:s.target.value,y:null})}>
              ${["ceiling","floor","table","wall"].map(s=>g`<option value=${s} ?selected=${s===(n.mount??"ceiling")}>${this.t(`lamp_${s}`)}</option>`)}
            </select>`:y}
        <label class="nf-3d-size" title=${this.t("marker_height")}
          >${this.t("size_short_h")}
          <input
            type="number"
            inputmode="decimal"
            step="0.05"
            min="0"
            .value=${String(Math.round((n.y??i)*100)/100)}
            @change=${s=>{let a=parseFloat(s.target.value.replace(",","."));Number.isFinite(a)&&a>=0&&this.updateDevice({y:Math.round(a*1e3)/1e3})}}
          />
        </label>
        <button class="nf-chip" @click=${()=>this.updateDevice({rotation:(((n.rotation??0)-45)%360+360)%360})}>↺ 45°</button>
        <button class="nf-chip" @click=${()=>this.updateDevice({rotation:((n.rotation??0)+45)%360%360})}>↻ 45°</button>
        ${this.fixButton("device",n.entity_id)}
        <button class="nf-chip nf-danger-chip" @click=${()=>this.deleteItem("device",n.entity_id)}>${this.t("delete")}</button>
      </div>`}return y}grab3d=null;surfaceGrabber={start:e=>this.grab3dStart(e),move:e=>this.grab3dMove(e),end:()=>{let e=this.grab3d;this.grab3d=null,e?.moved&&this.pushHistory(e.base)}};fittingField(e,n,r){if(r==="field")return e.settings.roof.solar?.find(i=>i.id===n);if(r==="win"){let i=e.settings.roof.windows?.find(s=>s.id===n);return i?Ht(i):void 0}let o=e.settings.roof.chimneys?.find(i=>i.id===n);return o?bt(o,X(e).find(i=>i.key===o.face)):void 0}grab3dStart(e){let n=this._doc,r=X(n),o=null,i=(a,c,l,u,d=!1,h=!1)=>{if(!l||d)return;let f=Ui(l,e.o,e.d);!f||!gl(l,u,f.u,f.s)||o&&o.t<=f.t||(o={id:a,win:c,chimney:h,t:f.t,du:f.u-u.u,ds:f.s-u.v})};if(this._tool==="energy")for(let a of n.settings.roof.solar??[])i(a.id,!1,De(n,a,r),a,!!a.locked);if(this._tool==="roof")for(let a of n.settings.roof.windows??[])i(a.id,!0,r.find(c=>c.key===a.face)??null,Ht(a),!!a.locked);if(this._tool==="roof")for(let a of n.settings.roof.chimneys??[]){let c=r.find(l=>l.key===a.face)??null;i(a.id,!1,c,bt(a,c),!!a.locked,!0)}if(!o)return!1;let s=o;return this.grab3d={id:s.id,win:s.win,chimney:s.chimney,du:s.du,ds:s.ds,base:n,moved:!1},s.chimney?this.roof.chimneyId=s.id:s.win?this.roof.windowId=s.id:this.roof.selectField(s.id),!0}grab3dMove(e){let n=this.grab3d;if(!n)return;let r=n.base,o=this.fittingField(r,n.id,n.win?"win":n.chimney?"chimney":"field");if(!o)return;let i=De(r,o),s=i?.unbounded?[i]:n.win||n.chimney?X(r):[...X(r),...nt(r)],a=null;for(let h of s){let f=Ui(h,e.o,e.d);f&&ml(h,f.u,f.s)&&(!a||f.t<a.t)&&(a={face:h,...f})}if(!a)return;let c=a.face,l=.05,u=h=>qe(Math.round(h/l)*l),d=St(c,{...o,face:c.key,u:u(a.u-n.du),v:u(a.s-n.ds),tilt:c.flat?o.tilt??15:o.tilt});n.moved=!0,this.change(h=>{if(n.win||n.chimney){let p=n.win?h.settings.roof.windows?.find(_=>_.id===n.id):h.settings.roof.chimneys?.find(_=>_.id===n.id);p&&Object.assign(p,{face:c.key,...d});return}let f=h.settings.roof.solar?.find(p=>p.id===n.id);f&&Object.assign(f,{face:c.key,...d},c.flat&&f.tilt==null?{tilt:15}:{})},n.base,!1)}get houseTool(){return this._tool==="roof"||this._tool==="energy"}render3d(){return g`<div class="nf-editor-3d">
      ${this.houseTool?y:g`<div class="nf-seg nf-3d-walls">
            <button aria-pressed=${this._wall3d==="auto"} @click=${()=>this._wall3d="auto"}>${this.t("walls_auto")}</button>
            <button aria-pressed=${this._wall3d==="cut"} @click=${()=>this._wall3d="cut"}>${this.t("walls_cut")}</button>
            <button aria-pressed=${this._wall3d==="slope"} title=${this.t("walls_slope_hint")} @click=${()=>this._wall3d="slope"}>${this.t("walls_slope")}</button>
            <button aria-pressed=${this._solid3d} title=${this.t("walls_solid_hint")} @click=${()=>this._solid3d=!this._solid3d}>${this.t("walls_solid")}</button>
          </div>`}
      ${this.render3dBar()}
      <nf-view3d
        .hass=${this.hass}
        .weather=${!1}
        .building=${this._doc3d}
        .floorId=${this.houseTool?null:this._floorId}
        .roomId=${null}
        .wallMode=${this.houseTool?"auto":this._wall3d}
        .solidWalls=${!this.houseTool&&this._solid3d}
        .explode=${!1}
        .keepRoof=${this._tool==="roof"||this._tool==="energy"}
        .markerMode=${"important"}
        .heatMode=${"none"}
        .theme=${"neon"}
        .packs=${this.packs}
        .showEnergy=${!1}
        .holograms=${this._tool==="energy"?!0:null}
        .flows=${!1}
        ?furnish=${this.isAdmin}
        .surfaceGrab=${this.isAdmin&&this.houseTool?this.surfaceGrabber:null}
        .furnishTypes=${this._tool==="energy"?Xe:this._tool==="roof"?[]:null}
        .selectedFurniture=${this.sel.furniture}
        .selectedDevice=${this.sel.device}
        .quality=${"auto"}
        .floorThumbs=${!1}
        .roomLabels=${!0}
        .floorStack=${this.houseTool?"stacked":"single"}
        .panelOpen=${!1}
        .alerts=${!1}
        .scenes=${!1}
        @furniture-select=${e=>{e.detail.id?this.selectFrom3d("furniture",e.detail.id):this.sel.furniture&&this.selectFrom3d("furniture",null)}}
        @furniture-move=${this.onFurnitureMoved3d}
        @device-select=${e=>{e.detail.id?this.selectFrom3d("device",e.detail.id):this.sel.device&&this.selectFrom3d("device",null)}}
        @device-move=${this.onDeviceMoved3d}
        @floor-tap=${e=>{e.detail.floorId&&(this._floorId=e.detail.floorId),this._sideOpen=!1}}
        @room-tap=${e=>{e.detail.floorId&&(this._floorId=e.detail.floorId),e.detail.roomId?this.selectFrom3d("room",e.detail.roomId):this._sideOpen=!1}}
      ></nf-view3d>
    </div>`}foldsSeen=new WeakSet;foldClicked=null;restoreFolds(){let e=null;for(let n of this.renderRoot.querySelectorAll(".nf-side details[data-fold]")){if(this.foldsSeen.has(n))continue;this.foldsSeen.add(n),e??=nu(ru());let r=tu(n);r&&r in e&&(n.open=e[r])}}onSideClick=e=>{let n=e.target.closest?.("summary");this.foldClicked=n?.parentElement instanceof HTMLDetailsElement?n.parentElement:null};onSideToggle=e=>{let n=e.target;if(!(n instanceof HTMLDetailsElement)||n!==this.foldClicked)return;this.foldClicked=null;let r=tu(n);r&&$b(ru(),r,n.open)};updated(){for(let n of this.renderRoot.querySelectorAll("select option[selected]"))n.selected||(n.selected=!0);this.restoreFolds(),this.reframe3d&&(this.reframe3d=!1,setTimeout(()=>this.renderRoot.querySelector("nf-view3d")?.resetView(),250));let e=this.floor?.background;if(e&&this.bg.ensureLoaded(e.image_id),this.furnitureItem?.pictures)for(let n of this.storedPictures())this.bg.ensureLoaded(n)}get floor(){return this._doc?.floors.find(e=>e.id===this._floorId)}get room(){return this.floor?.rooms.find(e=>e.id===this.sel.room)}get isAdmin(){return this.hass?.user?.is_admin??!0}setDoc(e,n=this._doc){n&&this.history.record(n),this._doc=e,this.syncHistoryButtons(),this.dispatchEvent(new CustomEvent("building-changed",{detail:{building:e},bubbles:!0,composed:!0}))}change(e,n=this._doc,r=!0){let o=structuredClone(n),i=o.floors.find(s=>s.id===this._floorId);!i&&this._floorId||(e(o,i),this.setDoc(o,r?n:null))}syncHistoryButtons(){this._canUndo=this.history.canUndo,this._canRedo=this.history.canRedo}undo(){let e=this.history.undo(this._doc);e&&this.restore(e)}redo(){let e=this.history.redo(this._doc);e&&this.restore(e)}restore(e){this._doc=e,e.floors.some(n=>n.id===this._floorId)||(this._floorId=e.floors[0]?.id??null),this.floor?.rooms.some(n=>n.id===this.sel.room)||(this.sel.room=null),this.sel.corner=null,this.syncHistoryButtons(),this.dispatchEvent(new CustomEvent("building-changed",{detail:{building:e},bubbles:!0,composed:!0}))}toScreen(e){let{scale:n,ox:r,oy:o}=this._view;return[e[0]*n+r,e[1]*n+o]}pickPoint(e){this._pick?.(null),this._pick=e,clearTimeout(this._pickTimer),this._pickTimer=window.setTimeout(()=>this.cancelPick(),6e4),this.requestUpdate()}cancelPick(){clearTimeout(this._pickTimer),this._pick&&(this._pick=null,this.requestUpdate())}toWorld(e,n){let{scale:r,ox:o,oy:i}=this._view;return[(e-o)/r,(n-i)/r]}localPoint(e){let n=this.renderRoot.querySelector("svg").getBoundingClientRect();return[e.clientX-n.left,e.clientY-n.top]}fit(){let e=this.floor?.rooms.flatMap(a=>a.points)??[],n=e.length?be(e):{x0:0,z0:0,x1:10,z1:8},r=1.5,o=n.x1-n.x0+2*r,i=n.z1-n.z0+2*r,s=Math.max(8,Math.min(400,Math.min(this._size.w/o,this._size.h/i)));this._view={scale:s,ox:this._size.w/2-(n.x0+n.x1)/2*s,oy:this._size.h/2-(n.z0+n.z1)/2*s}}showPoint(e,n){let r=Math.max(this._view.scale,70);this._view={scale:r,ox:this._size.w/2-e*r,oy:this._size.h/2-n*r}}zoomAt(e,n,r){let{scale:o,ox:i,oy:s}=this._view,a=Math.max(8,Math.min(600,o*e)),c=a/o;this._view={scale:a,ox:n-(n-i)*c,oy:r-(r-s)*c}}snap(e,n,r=!1,o=!1,i){if(this._guides={},r)return e;let s=this.floor?.walls??[],a=this._tool==="ruler",c=a?this.rulerWallEdges():void 0,l=a?this.rulerWallAreas():void 0,u=a?this._rulerWallCache?.jambEdges:void 0,d=a?this._rulerWallCache?.areaEdges:void 0,h=a?this._rulerWallCache?.gapPolygons:void 0,f=a?this.rulerWallEndpoints():void 0,p=Hg(e,{rooms:this.floor?.rooms??[],walls:s.map(_=>({id:_.id,...(([m,b])=>({a:m,b}))(Dn(_,this._doc.settings.wall_interior))})),wallEdges:c,wallJambEdges:u,wallAreas:l,wallAreaEdges:d,wallGapPolygons:h,visibleWallEndpoints:f,skipWall:i,grid:this._doc.settings.grid,reach:Ar/this._view.scale,skip:n,extend:o});return this._guides=p.guides,p.point}drawPoint(e,n,r,o){return!n||!o?this.snap(e,void 0,r,!0):(this._guides={},dm(n,e,15,r?.01:this._doc.settings.grid))}stepAt=null;stepPress=null;onPointerDown(e){if(this._wallGripSelection=null,this._pick){let[o,i]=this.localPoint(e),s=this._pick;this.cancelPick(),s(this.toWorld(o,i));return}this._ctx=null,this.stepPress=null;let n=e.target?.closest?.("[data-note]")?.getAttribute("data-note");if(n&&this._tool==="select"){this._note=n,this._sideOpen=!0;return}this._note&&(this._note=null),this._fixedHint=!1,this.fixedPan=!1,this._hoverWall=null;let r=this.drag?.kind==="wallmove";if(this.pointerDown(e),this.pointers.size!==1){r&&this.requestUpdate(),clearTimeout(this.pressTimer);return}if(this.guardFixed(this.localPoint(e)),(r||this.drag?.kind==="wallmove")&&this.requestUpdate(),clearTimeout(this.pressTimer),this.pressStart=null,e.pointerType==="touch"&&(this._tool==="select"||this._tool==="furniture")){let o=this.localPoint(e),i=e.target;this.pressStart=o,this.pressTimer=window.setTimeout(()=>{let s=this.drag;s&&"moved"in s&&s.moved||(this.drag=null,s?.kind==="wallmove"&&this.requestUpdate(),this.openContext(i,o))},550)}}notePress(e,n){this.stepPress={before:this.sel.furniture,id:e,local:n,lastStep:this.stepAt}}stepDown(e,n,r){let o=this.floor?Im(this.floor,n).map(s=>s.id):[],i=Om(o,e.before,e.id,r,e.lastStep,n);i&&(this.selectItem("furniture",i),this.stepAt=n)}guardFixed(e){let n=this.drag;if(!n)return;let r=null;n.kind==="vertex"||n.kind==="room"?r=["room",n.roomId]:n.kind==="device"||n.kind==="aim"?r=["device",n.entityId]:n.kind==="opening"?r=["opening",n.id]:n.kind==="furniture"||n.kind==="rotate"||n.kind==="resize"?r=["furniture",n.id]:n.kind==="wallmove"?r=["wall",n.id]:n.kind==="outdoor"&&(r=["outdoor",n.id]),!(!r||!this.isFixedItem(...r))&&("moved"in n&&n.moved&&"base"in n&&this.restoreLive(n.base),this.drag={kind:"pan",last:e},this.fixedPan=!0)}pointerDown(e){e.currentTarget.setPointerCapture(e.pointerId);let n=this.localPoint(e);if(this.pointers.set(e.pointerId,n),this.pointers.size===2){let i=this.drag;i&&Sy.has(i.kind)&&"moved"in i&&i.moved&&"base"in i&&this.restoreLive(i.base),this.drag=null,this.pinch=this.pinchState();return}if(this.pointers.size>2)return;if(e.button===1||e.button===2||!this.floor||e.button===0&&e.ctrlKey){this.drag={kind:"pan",last:n};return}let r={local:n,world:this.toWorld(...n),target:e.target,fine:e.altKey};if(this._tool==="ruler"){let i=!this._ruler||this._ruler.end!==null,s=i?this.snap(r.world,void 0,r.fine,!0):this._ruler.start;this.drag={kind:"ruler",initial:i,start:s,startScreen:n},i&&(this._ruler={start:s,end:null}),this._rulerCursor=i?null:this.snap(r.world,void 0,r.fine,!0);return}let o=this.pressRoute(r)??this.pressBackground(r)??this.pressWallTool(r)??this.pressRoofTools(r)??this.pressDrawingTool(r)??this.pressItem(r)??this.pressRoom(r);o!==Zo&&(this.drag=o)}pan(e){return{kind:"pan",last:e.local}}moves(e,n){return this.isAdmin?n:this.pan(e)}pressBackground(e){let{world:n,target:r}=e,o=this.floor?.background;if(this.bg.level&&this.isAdmin&&o)return this.bg.tapLevel(n),Zo;if(this.bg.handlesShown&&o&&r.closest("[data-bg-rotate]")){let s=fr(o,this.bg.picture(o.image_id)?.aspect??1);return{kind:"bgrotate",base:this._doc,moved:!1,start:Math.atan2(n[1]-s[1],n[0]-s[0]),rot:o.rotation??0}}if(this.bg.ruler&&this.bg.ruler.length<2&&this.isAdmin&&o)return this.bg.tapRuler(n),Zo;let i=!!r.closest("[data-bg-handle]")||!!r.closest("[data-bg]");if(o&&this.bg.handlesShown&&!this.bg.edit&&i)return this.pictureGesture(e,o);if(this.bg.edit&&this.isAdmin&&o){if(i)return this.pictureGesture(e,o);this.bg.edit=!1}}pictureGesture(e,n){return e.target.closest("[data-bg-handle]")?{kind:"bgscale",base:this._doc,moved:!1}:{kind:"bgmove",start:e.world,bx:n.x,bz:n.z,base:this._doc,moved:!1}}pressWallTool(e){if(this._tool!=="wall"&&this._tool!=="fence")return;let n=this.snap(e.world,void 0,e.fine,!0);return{kind:"freewall",start:n,end:n,fence:this._tool==="fence"}}pressRoofTools(e){if(this._tool!=="roof"&&this._tool!=="energy")return;let{local:n,world:r,target:o}=e,i=(v,w)=>o.closest(v)?.getAttribute(w)??null,s=this._tool==="energy",a=s?i("[data-energy-device]","data-energy-device"):null;if(a)return this.pressEnergyDevice(e,a);let c=s?i("[data-solar-turn]","data-solar-turn"):null;if(c&&this.isAdmin)return{kind:"solarturn",id:c,base:this._doc,moved:!1};let l=s?i("[data-solar]","data-solar"):null;if(l)return this.pressSolarField(e,l);let u=this._tool==="roof"?i("[data-roofwin]","data-roofwin"):null;if(u)return this.pressRoofWindow(e,u);let d=this._tool==="roof"?i("[data-chimney]","data-chimney"):null;if(d)return this.pressChimney(e,d);this._tool==="roof"&&(this.roof.windowId=null,this.roof.chimneyId=null);let h=s?i(".nf-energy-item","data-furniture"):null;if(h)return this.pressEnergyDevice(e,h);if(s)return this.selectItem("furniture",null),this.roof.solarId=null,this.pan(e);let f=i("[data-plus]","data-plus");if(f?.startsWith("roof:")&&this.isAdmin)return this.splitRoofEdgeGesture(...f.split(":").slice(1));let p=i("[data-roof-vertex]","data-roof-vertex"),_=i("[data-roof-corner]","data-roof-corner"),m=i("[data-roof]","data-roof");if(p&&this.isAdmin){let[v,w]=p.split(":");return{kind:"roofvertex",id:v,index:Number(w),base:this._doc,moved:!1}}if(_&&this.isAdmin){let[v,w,k]=_.split(":");return{kind:"roofcorner",id:v,corner:[w==="1"?1:0,k==="1"?1:0],base:this._doc,moved:!1}}if(m){let v=this.roof.isFixed(this._doc.settings.roof.sections?.find(w=>w.id===m));return v&&this.roof.sectionId===m&&(this._fixedHint=!0),this.roof.sectionId=m,this.isAdmin&&!v?{kind:"roofmove",id:m,start:r,startScreen:n,base:this._doc,moved:!1}:this.pan(e)}if(!this.isAdmin)return this.pan(e);this.roof.sectionId=null;let b=this.snap(r,void 0,e.fine);return{kind:"rect",start:b,end:b,roof:!0}}pressEnergyDevice(e,n){return this.roof.solarId=null,this.notePress(n,e.local),this.selectItem("furniture",n),this.moves(e,{kind:"furniture",id:n,start:e.world,startScreen:e.local,base:this._doc,moved:!1})}pressSolarField(e,n){let{local:r,world:o,target:i}=e,s=i.closest("[data-cell]")?.getAttribute("data-cell");if(this.roof.picking&&n===this.roof.solarId&&s&&this.isAdmin)return this.roof.toggleCell(s),this.pan(e);n!==this.roof.solarId&&(this.roof.picking=!1),this.roof.solarId=n,this.roof.sectionId=null;let a=this._doc.settings.roof.solar?.find(d=>d.id===n),c=a?De(this._doc,a)??void 0:void 0,l=c?this.faceHit(c,o):null,u=a&&l?{du:l.u-a.u,ds:Number.isNaN(l.s)?0:l.s-a.v}:null;return this.isAdmin&&!a?.locked?{kind:"solarmove",id:n,start:o,startScreen:r,base:this._doc,moved:!1,grab:u}:this.pan(e)}pressRoofWindow(e,n){this.roof.windowId=n,this.roof.sectionId=null;let r=this._doc.settings.roof.windows?.find(a=>a.id===n),o=r?X(this._doc).find(a=>a.key===r.face):void 0,i=o?rr(o,e.world):null,s=r&&i?{du:i.u-r.u,ds:i.s-r.v}:null;return this.isAdmin&&!r?.locked?{kind:"solarmove",id:n,start:e.world,startScreen:e.local,base:this._doc,moved:!1,grab:s,win:!0}:this.pan(e)}pressChimney(e,n){this.roof.chimneyId=n,this.roof.sectionId=null;let r=this._doc.settings.roof.chimneys?.find(a=>a.id===n),o=r?X(this._doc).find(a=>a.key===r.face):void 0,i=o?rr(o,e.world):null,s=r&&i?{du:i.u-r.u,ds:i.s-r.v}:null;return this.isAdmin&&!r?.locked?{kind:"solarmove",id:n,start:e.world,startScreen:e.local,base:this._doc,moved:!1,grab:s,chimney:!0}:this.pan(e)}pressDrawingTool(e){let n=this._tool;if(n==="rect"||n==="outdoor"||n==="hole"||n==="stairs"){let r=this.snap(e.world,void 0,e.fine);return{kind:"rect",start:r,end:r,outdoor:n==="outdoor",hole:n==="hole",stairs:n==="stairs"}}if(n==="polygon"||n==="measure")return{kind:"tap",startScreen:e.local,last:e.local,panning:!1};if(n==="opening")return this.placeOpening(this._openingPreset,e.local)?Zo:this.pan(e)}pressItem(e){let{local:n,world:r,target:o}=e,i=($,E)=>o.closest($)?.getAttribute(E)??null,s=this._doc,a=i("[data-device]","data-device");if(a&&this.isAdmin)return{kind:"device",entityId:a,start:r,startScreen:n,base:s,moved:!1};let c=i("[data-opening]","data-opening");if(c)return this.selectItem("opening",c),this.moves(e,{kind:"opening",id:c,startScreen:n,base:s,moved:!1});let l=i("[data-resize]","data-resize");if(l&&this.isAdmin){let[$,E,z]=l.split(":");return{kind:"resize",id:$,corner:[E==="1"?1:-1,z==="1"?1:-1],base:s,moved:!1}}let u=i("[data-rotate]","data-rotate");if(u&&this.isAdmin)return{kind:"rotate",id:u,base:s,moved:!1};let d=i("[data-aim]","data-aim");if(d&&this.isAdmin)return{kind:"aim",entityId:d,base:s,moved:!1};let h=o.closest("[data-vertex], [data-mid]")?null:i("[data-furniture]","data-furniture");if(h)return this.notePress(h,n),this.selectItem("furniture",h),this.moves(e,{kind:"furniture",id:h,start:r,startScreen:n,base:s,moved:!1});let f=i("[data-vertex]","data-vertex"),p=i("[data-mid]","data-mid");if(f!==null&&this.room&&this.isAdmin)return this.sel.corner=Number(f),{kind:"vertex",roomId:this.room.id,index:this.sel.corner,base:s,moved:!1};if(p!==null&&this.room&&this.isAdmin)return this.splitEdgeGesture(this.room,Number(p));let _=i("[data-wall-end]","data-wall-end");if(_&&this.isAdmin){let[$,E]=_.split(":");return this.selectItem("wall",$),{kind:"wallmove",id:$,end:E,start:r,startScreen:n,base:s,moved:!1}}let m=i("[data-free-wall]","data-free-wall");if(m)return this.selectItem("wall",m),this.moves(e,{kind:"wallmove",id:m,end:null,start:r,startScreen:n,base:s,moved:!1});let b=i("[data-plus]","data-plus");if(b?.startsWith("out:")&&this.isAdmin)return this.splitOutdoorEdgeGesture(...b.split(":").slice(1));let v=i("[data-out-vertex]","data-out-vertex");if(v&&this.isAdmin){let[$,E]=v.split(":");return{kind:"outvertex",id:$,index:Number(E),base:s,moved:!1}}let w=ec(this.floor?.walls??[],n,$=>this.toScreen($),9);if(w)return this.selectItem("wall",w),this.moves(e,{kind:"wallmove",id:w,end:null,start:r,startScreen:n,base:s,moved:!1});let k=(this.floor?.outdoor??[]).filter(Yt).map($=>({id:$.id,a:$.points[0],b:$.points[1]})),x=ec(k,n,$=>this.toScreen($),9);if(x)return this.selectItem("outdoor",x),this.moves(e,{kind:"outdoor",id:x,start:r,startScreen:n,base:s,moved:!1});let S=i("[data-outdoor]","data-outdoor");if(S&&!o.closest("[data-room]")&&!this.roomAt(r))return this.selectItem("outdoor",S),this.moves(e,{kind:"outdoor",id:S,start:r,startScreen:n,base:s,moved:!1})}splitEdgeGesture(e,n){let[r,o]=[e.points[n],e.points[(n+1)%e.points.length]],i=ct([(r[0]+o[0])/2,(r[1]+o[1])/2],[0,0]),s=this._doc;return this.change((a,c)=>Ec(c,e.id,n,i),s,!1),this.sel.corner=n+1,{kind:"vertex",roomId:e.id,index:n+1,base:s,moved:!0}}splitOutdoorEdgeGesture(e,n){let r=Number(n),o=this._doc,i=this.floorOf({base:o})?.outdoor.find(c=>c.id===e);if(!i)return;let[s,a]=[i.points[r],i.points[(r+1)%i.points.length]];return this.change((c,l)=>km(l.outdoor.find(u=>u.id===e),r,[(s[0]+a[0])/2,(s[1]+a[1])/2]),o,!1),{kind:"outvertex",id:e,index:r+1,base:o,moved:!0}}splitRoofEdgeGesture(e,n){let r=Number(n),o=this._doc;return this.change(i=>{let s=i.settings.roof.sections?.find(u=>u.id===e);if(!s)return;let a=rc(s),[c,l]=[a[r],a[(r+1)%a.length]];Wm(s,r,[(c[0]+l[0])/2,(c[1]+l[1])/2])},o,!1),{kind:"roofvertex",id:e,index:r+1,base:o,moved:!0}}pressRoom(e){let n=e.target.closest("[data-room]")?.getAttribute("data-room")??this.roomAt(e.world);return n?(n!==this.sel.room&&(this.sel.corner=null),this.selectItem("room",n),!this.isAdmin||this._tool==="furniture"?this.pan(e):{kind:"room",roomId:n,start:e.world,startScreen:e.local,base:this._doc,moved:!1}):(this.selectItem("room",null),this.pan(e))}onPointerMove(e){let n=this.localPoint(e),r=!this.drag&&!e.buttons&&e.pointerType!=="touch"?e.target.closest(".nf-free-wall.nf-wall-grab")?.getAttribute("data-free-wall")??null:null;if(r!==this._hoverWall&&(this._hoverWall=r),this.pressStart?On(n,this.pressStart,8)&&(clearTimeout(this.pressTimer),this.pressStart=null,this.fixedPan&&(this._fixedHint=!0)):this.fixedPan&&!this._fixedHint&&this.drag?.kind==="pan"&&(this._fixedHint=!0),this.pointers.has(e.pointerId)&&this.pointers.set(e.pointerId,n),this.pinch){this.pinchMove();return}let o=this.toWorld(...n),i=this.drag;if(!i){if(this._tool==="ruler"){let s=this.snap(o,void 0,e.altKey,!0);this._rulerCursor=this._ruler?.end===null?s:null}else this._tool==="polygon"||this._tool==="measure"?this._cursor=this.drawPoint(o,this._tool==="polygon"?this._draft.at(-1):void 0,e.altKey,e.shiftKey):this._tool!=="select"&&this._tool!=="furniture"&&this.floor&&(this._cursor=this.snap(o,void 0,e.altKey));return}this.moveDrag(i,{local:n,world:o,fine:e.altKey,straight:e.shiftKey})}pinchMove(){let e=this.pinchState();!e||!this.pinch||(this.zoomAt(e.dist/Math.max(1,this.pinch.dist),...e.mid),this._view={...this._view,ox:this._view.ox+e.mid[0]-this.pinch.mid[0],oy:this._view.oy+e.mid[1]-this.pinch.mid[1]},this.pinch=e)}panBy(e,n){this._view={...this._view,ox:this._view.ox+n[0]-e[0],oy:this._view.oy+n[1]-e[1]}}live(e,n){this.change(n,e.base,!1)}floorOf(e){return e.base.floors.find(n=>n.id===this._floorId)}moveDrag(e,n){let{local:r,world:o,fine:i,straight:s}=n,a=this._doc.settings.grid,c=l=>l.moved||On(r,l.startScreen);switch(e.kind){case"pan":this.panBy(e.last,r),e.last=r;return;case"tap":(e.panning||On(r,e.startScreen,6))&&(e.panning=!0,this.panBy(e.last,r)),e.last=r;return;case"ruler":this._rulerCursor=this.snap(o,void 0,i,!0);return;case"rect":e.end=this.snap(o,void 0,i),this.requestUpdate();return;case"freewall":e.end=this.drawPoint(o,e.start,i,n.straight),this.requestUpdate();return;case"wallmove":{if(!c(e))return;e.moved=!0;let l=(this.floorOf(e)?.walls??[]).find(d=>d.id===e.id);if(!l)return;let u;if(e.end){let d=this.snap(o,void 0,i,!1,{id:e.id,end:e.end}),h=this._doc.settings.wall_interior,[f,p]=Dn(l,h),[_,m]=e.end==="a"?$s(d,p,l,h):$s(f,d,l,h);u={a:_,b:m}}else{let d=ks(e.start,o,In(a,i));u={a:ct(l.a,d),b:ct(l.b,d)}}this.live(e,(d,h)=>Object.assign((h.walls??[]).find(f=>f.id===e.id),u));return}case"vertex":{let l=this.snap(o,{roomId:e.roomId,index:e.index},i,!0);e.moved=!0,this.live(e,(u,d)=>{d.rooms.find(h=>h.id===e.roomId).points[e.index]=l});return}case"room":{if(!c(e))return;e.moved=!0;let l=this.floorOf(e),u=l?.rooms.find(f=>f.id===e.roomId);if(!l||!u)return;let d=this.roomDelta(u,[o[0]-e.start[0],o[1]-e.start[1]],i),h=new Set(l.placements.filter(f=>W([f.x,f.z],u.points)).map(f=>f.entity_id));this.live(e,(f,p)=>{p.rooms.find(_=>_.id===e.roomId).points=u.points.map(_=>ct(_,d)),p.placements=l.placements.map(_=>{if(!h.has(_.entity_id))return _;let[m,b]=ct([_.x,_.z],d);return{..._,x:m,z:b}})});return}case"opening":{if(!c(e))return;e.moved=!0;let l=this.floorOf(e),u=l?.openings.find(_=>_.id===e.id),d=u&&l?$e(u,l.rooms,l.walls??[]):null;if(!u||!d)return;let h=l?tn(l.openings,u):[u],f=!u.wall&&h.length>1&&l?ir(d.room,h):null;if(f){let _=i?.01:this._doc.settings.grid,m=wl(d.room,o)-f.width/2,b=_>0?Math.round(m/_)*_:m,v=Math.max(0,Math.min(yo(d.room)-f.width,b));this.live(e,(w,k)=>{let x=k.openings.find($=>$.id===e.id),S=x?wo(k.openings,d.room,x,v,f.width,()=>C("opening")):null;S&&(k.openings=S)});return}let p=this.dropOffset(d.room,d.edge,o,u.width,i,u,e);this.live(e,(_,m)=>{m.openings.find(b=>b.id===e.id).offset=p});return}case"furniture":{if(!c(e))return;e.moved=!0;let l=this.floorOf(e),u=l?.furniture.find(h=>h.id===e.id);if(!l||!u)return;let d;if(i){let[h,f]=jl([u.x,u.z],e.start,o,In(a,i));d={x:h,z:f,rotation:u.rotation},this._guides={}}else{let h=[u.x+o[0]-e.start[0],u.z+o[1]-e.start[1]],f=Bh(l,u,h,a,Ar/this._view.scale,this._doc.settings);d={x:f.x,z:f.z,rotation:f.rotation},this._guides=f.guides}this.live(e,(h,f)=>{let p=f.furniture.find(b=>b.id===e.id);if(!p)return;let _=d.x-p.x,m=d.z-p.z;if(Object.assign(p,d),p.group&&!i)for(let b of f.furniture)b.id!==p.id&&b.group===p.group&&(b.x=Math.round((b.x+_)*1e3)/1e3,b.z=Math.round((b.z+m)*1e3)/1e3)});return}case"resize":{e.moved=!0;let l=this.floorOf(e)?.furniture.find(d=>d.id===e.id);if(!l)return;let u=Wd(l,e.corner,o,In(a,i));this.live(e,(d,h)=>{Object.assign(h.furniture.find(f=>f.id===e.id),u)});return}case"rotate":{e.moved=!0;let l=this.floorOf(e)?.furniture.find(d=>d.id===e.id);if(!l)return;let u=Ul([l.x,l.z],o,i?1:15);this.live(e,(d,h)=>{h.furniture.find(f=>f.id===e.id).rotation=u});return}case"aim":{e.moved=!0;let l=this.floorOf(e)?.placements.find(d=>d.entity_id===e.entityId);if(!l)return;let u={rotation:Ul([l.x,l.z],o,i?1:5)};this.live(e,(d,h)=>{Object.assign(h.placements.find(f=>f.entity_id===e.entityId),u)});return}case"device":{if(!c(e))return;e.moved=!0;let l=this.floorOf(e)?.placements.find(h=>h.entity_id===e.entityId);if(!l)return;let[u,d]=jl([l.x,l.z],e.start,o,In(a,i));this.live(e,(h,f)=>{Object.assign(f.placements.find(p=>p.entity_id===e.entityId),{x:u,z:d})});return}case"outdoor":{if(!c(e))return;e.moved=!0;let l=this.floorOf(e)?.outdoor.find(d=>d.id===e.id);if(!l)return;let u=ks(e.start,o,In(a,i));this.live(e,(d,h)=>{h.outdoor.find(f=>f.id===e.id).points=l.points.map(f=>ct(f,u))});return}case"outvertex":{e.moved=!0;let l=this.snap(o,void 0,i),u=this.floorOf(e)?.outdoor.find(d=>d.id===e.id);if(!u)return;this.live(e,(d,h)=>{let f=h.outdoor.find(p=>p.id===e.id);f&&(f.points=gm(u.points,e.index,l,s))});return}case"bgmove":e.moved=!0,this.live(e,(l,u)=>{u.background&&([u.background.x,u.background.z]=ct([e.bx,e.bz],[o[0]-e.start[0],o[1]-e.start[1]]))});return;case"bgrotate":{e.moved=!0;let l=this.floor?.background,u=l?this.bg.picture(l.image_id):void 0;if(!l||!u)return;let d=fr(l,u.aspect),h=Yp(e.rot,e.start,Math.atan2(o[1]-d[1],o[0]-d[0]),n.straight);this.live(e,(f,p)=>{p.background&&(p.background.rotation=h)});return}case"bgscale":{e.moved=!0;let l=this.floor?.background,u=l?this.bg.picture(l.image_id):void 0;if(!l||!u)return;let d=Math.max(.5,qe(Zp(l,u.aspect,o)[0]));this.live(e,(h,f)=>{f.background&&(f.background.width=d)});return}default:this.moveRoofDrag(e,n)}}moveRoofDrag(e,n){let{local:r,world:o,fine:i}=n,s=this._doc.settings.grid;switch(e.kind){case"roofmove":{if(!e.moved&&!On(r,e.startScreen))return;e.moved=!0;let a=ks(e.start,o,In(s,i)),c=e.base.settings.roof.sections?.find(l=>l.id===e.id);if(!c)return;this.live(e,l=>{let u=l.settings.roof.sections?.find(_=>_.id===e.id);if(!u)return;let[d,h]=ct([c.x0,c.z0],a),[f,p]=ct([c.x1,c.z1],a);Object.assign(u,{x0:d,x1:f,z0:h,z1:p}),c.points&&(u.points=c.points.map(_=>ct(_,a)))});return}case"roofvertex":{e.moved=!0;let a=this.snap(o,void 0,i);this.live(e,c=>{let l=c.settings.roof.sections?.find(u=>u.id===e.id);!l?.points||e.index>=l.points.length||(l.points[e.index]=ct(a,[0,0]),Object.assign(l,en(l.points)))});return}case"roofcorner":{e.moved=!0;let a=this.snap(o,void 0,i);this.live(e,c=>{let l=c.settings.roof.sections?.find(u=>u.id===e.id);l&&(l[e.corner[0]?"x1":"x0"]=qe(a[0]),l[e.corner[1]?"z1":"z0"]=qe(a[1]))});return}case"solarturn":{e.moved=!0;let a=e.base.settings.roof.solar?.find(u=>u.id===e.id),c=a?De(e.base,a):null;if(!a||!c)return;let l=mo(e.base,a,mm(uo(c,a),o,i?1:15));this.live(e,u=>{let d=u.settings.roof.solar?.find(h=>h.id===e.id);d&&Object.assign(d,l)});return}case"solarmove":this.moveSolar(e,n);return;default:return}}moveSolar(e,n){let{local:r,world:o,fine:i}=n;if(!e.moved&&!On(r,e.startScreen))return;e.moved=!0;let s=this.fittingField(e.base,e.id,e.win?"win":e.chimney?"chimney":"field"),a=e.win||e.chimney?X(e.base):[...X(e.base),...this._floorId?nt(e.base,this._floorId):[]],c=s?De(e.base,s,a):null;if(!s||!c)return;let l=i?.01:.05,u=m=>qe(Math.round(m/l)*l),d=c.unbounded?null:pl(a,o),h=c,f,p;if(d&&e.grab)h=d.face,f=u(d.u-e.grab.du),p=Number.isNaN(d.s)?d.face.key===s.face?s.v:Math.max(0,d.face.ls-1.5):u(d.s-e.grab.ds);else{let[m,b]=[o[0]-e.start[0],o[1]-e.start[1]],v=[c.es[0],c.es[2]];f=u(s.u+m*c.eu[0]+b*c.eu[2]),p=u(s.v+(m*v[0]+b*v[1])/(v[0]*v[0]+v[1]*v[1]||1))}let _=St(h,{...s,face:h.key,u:f,v:p,tilt:h.flat?s.tilt??15:s.tilt});this.live(e,m=>{if(e.win||e.chimney){let v=e.win?m.settings.roof.windows?.find(w=>w.id===e.id):m.settings.roof.chimneys?.find(w=>w.id===e.id);v&&Object.assign(v,{face:h.key,..._});return}let b=m.settings.roof.solar?.find(v=>v.id===e.id);b&&Object.assign(b,{face:h.key,..._},h.flat&&b.tilt==null?{tilt:15}:{})})}onPointerUp(e){if(clearTimeout(this.pressTimer),this.pressStart=null,this.fixedPan=!1,this.pointers.delete(e.pointerId),this.pinch){this.pointers.size<2&&(this.pinch=null);return}let n=this.drag;if(this.drag=null,n?.kind==="wallmove"&&this.requestUpdate(),!n||e.type==="pointercancel"){n&&Sy.has(n.kind)&&"moved"in n&&n.moved&&"base"in n&&this.restoreLive(n.base),n?.kind==="ruler"&&(n.initial&&(this._ruler=null),this._rulerCursor=null);return}let r=this.localPoint(e),o=this.stepPress;switch(this.stepPress=null,o&&(n.kind==="furniture"||n.kind==="pan")&&Math.hypot(r[0]-o.local[0],r[1]-o.local[1])<6&&this.stepDown(o,this.toWorld(r[0],r[1]),e.altKey),n.kind){case"freewall":{Math.hypot(n.end[0]-n.start[0],n.end[1]-n.start[1])>=.2&&(n.fence?this.addFenceLine(n.start,n.end):this.addFreeWall(n.start,n.end)),this._guides={};break}case"wallmove":if((e.pointerType==="touch"||!n.moved)&&(this._wallGripSelection=n.id),e.pointerType!=="touch"){let i=this.shadowRoot?.elementFromPoint(e.clientX,e.clientY);this._hoverWall=i?.closest(".nf-free-wall.nf-wall-grab")?.getAttribute("data-free-wall")??null}if(n.moved&&n.end&&!e.altKey){let i=As(this.floor?.walls??[],this._doc.settings.wall_interior,n.id);i.length&&this.change((s,a)=>{Fs(a,i)},this._doc,!1)}n.moved&&this.pushHistory(n.base),this._guides={};break;case"rect":{let[i,s]=n.start,[a,c]=n.end;if(Math.abs(a-i)>=.2&&Math.abs(c-s)>=.2){let l=[Math.min(i,a),Math.min(s,c)],u=[Math.max(i,a),Math.max(s,c)],d=[l,[u[0],l[1]],u,[l[0],u[1]]];n.outdoor?this.addOutdoor(d):n.hole?this.addHole(l,u):n.stairs?this.addStairs(l,u):n.roof?this.roof.addSection(l,u):this.addRoom(d)}else!n.outdoor&&!n.hole&&!n.stairs&&!n.roof&&this.roomFromWallsAt(this.toWorld(r[0],r[1]));this._guides={};break}case"tap":if(n.panning)break;this._tool==="measure"?this._draft=[this.snap(this.toWorld(...r),void 0,e.altKey,!0)]:this.addDraftPoint(this.drawPoint(this.toWorld(...r),this._draft.at(-1),e.altKey,e.shiftKey),r);break;case"ruler":{let i=this.snap(this.toWorld(...r),void 0,e.altKey,!0),s=On(r,n.startScreen,6);this._ruler=Cg(n.start,i,!n.initial||s),this._rulerCursor=null,this._guides={};break}case"furniture":n.moved&&this.pushHistory(n.base),this._guides={};break;case"opening":case"rotate":case"aim":case"resize":case"outdoor":case"solarmove":case"solarturn":case"roofmove":case"roofcorner":case"roofvertex":case"bgmove":case"bgscale":case"bgrotate":n.moved&&this.pushHistory(n.base);break;case"device":n.moved?this.pushHistory(n.base):this.selectItem("device",n.entityId);break;case"vertex":case"room":n.moved&&this.pushHistory(n.base),this._guides={};break;default:break}}onWheel(e){e.preventDefault();let[n,r]=this.localPoint(e);this.zoomAt(Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0015)),n,r)}pinchState(){let e=[...this.pointers.values()];if(e.length<2)return null;let[n,r]=e;return{dist:Math.hypot(n[0]-r[0],n[1]-r[1]),mid:[(n[0]+r[0])/2,(n[1]+r[1])/2]}}pushHistory(e){this.history.record(e),this.syncHistoryButtons()}restoreLive(e){this._doc=e,this.dispatchEvent(new CustomEvent("building-changed",{detail:{building:e},bubbles:!0,composed:!0}))}roomDelta(e,n,r){if(r)return n;let o=this._doc.settings.grid,i=[Math.round(n[0]/o)*o,Math.round(n[1]/o)*o],a=Ar/this._view.scale;this._guides={};for(let c of this.floor?.rooms??[])if(c.id!==e.id)for(let l of c.points)for(let u of e.points){let d=Math.hypot(u[0]+n[0]-l[0],u[1]+n[1]-l[1]);d<a&&(a=d,i=[l[0]-u[0],l[1]-u[1]],this._guides={point:l})}return i}roomAt(e){return(this.floor?.rooms??[]).filter(o=>W(e,o.points)).sort((o,i)=>Te(o.points)-Te(i.points))[0]?.id??null}addDraftPoint(e,n){let r=this._draft;if(r.length>=3){let[i,s]=this.toScreen(r[0]);if(Math.hypot(i-n[0],s-n[1])<14){this.closeDraft();return}}let o=r[r.length-1];o&&Math.hypot(o[0]-e[0],o[1]-e[1])<1e-6||(this._draft=[...r,e])}closeDraft(){this._draft.length>=3&&Te(this._draft)>.05&&this.addRoom(this._draft),this._draft=[],this._cursor=null,this._guides={}}measureStep(e){let n=this._draft[this._draft.length-1];if(!n||!(this._measureLen>0))return;let r=e?Bn(n,this._measureLen,e):hm(this._draft,this._measureLen,this._measureTurn),o=this._draft[0];if(this._draft.length>=3&&Math.hypot(r[0]-o[0],r[1]-o[1])<.01){this.closeDraft();return}this._draft=[...this._draft,r]}rectBySize(){let e=this._draft[0]??[0,0],[n,r]=this._rectSize;n>.1&&r>.1&&(this.addRoom([e,Bn(e,n,"right"),Bn(Bn(e,n,"right"),r,"down"),Bn(e,r,"down")]),this._draft=[])}get freeWall(){return this.sel.wall?(this.floor?.walls??[]).find(e=>e.id===this.sel.wall):void 0}updateFreeWall(e){let n=this.sel.wall;n&&this.change((r,o)=>{let i=(o.walls??[]).find(a=>a.id===n),s="thickness"in e&&i.axis?Dn(i,r.settings.wall_interior):null;Object.assign(i,e),s&&([i.a,i.b]=$s(s[0],s[1],i,r.settings.wall_interior))})}joinFreeWalls(){let e=As(this.floor?.walls??[],this._doc.settings.wall_interior);e.length&&this.change((n,r)=>{Fs(r,e)}),this.side.notice=this.t(e.length?"wall_joined":"wall_join_none",{n:e.length}),this.requestUpdate()}deleteFreeWall(){let e=this.sel.wall;!e||!this.isAdmin||!this.confirmFixedDelete("wall",e)||(this.change((n,r)=>{r.walls=(r.walls??[]).filter(o=>o.id!==e),r.openings=r.openings.filter(o=>o.wall!==e)}),this.sel.wall=null)}get outdoorArea(){return this.sel.outdoor?this.floor?.outdoor.find(e=>e.id===this.sel.outdoor):void 0}updateOutdoor(e){let n=this.sel.outdoor;this.change((r,o)=>Object.assign(o.outdoor.find(i=>i.id===n),e))}deleteOutdoor(){let e=this.sel.outdoor;!e||!this.isAdmin||!this.confirmFixedDelete("outdoor",e)||(this.change((n,r)=>r.outdoor=r.outdoor.filter(o=>o.id!==e)),this.sel.outdoor=null)}onKey=e=>{if(e.composedPath().some(o=>o instanceof HTMLInputElement||o instanceof HTMLSelectElement||o instanceof HTMLTextAreaElement)||!this.isConnected||!this.offsetParent)return;if(e.key==="Escape"&&this._pick){e.preventDefault(),this.cancelPick();return}let r=e.ctrlKey||e.metaKey;if(r&&e.key.toLowerCase()==="z")e.preventDefault(),e.shiftKey?this.redo():this.undo();else if(r&&e.key.toLowerCase()==="y")e.preventDefault(),this.redo();else if(r&&e.key.toLowerCase()==="d")e.preventDefault(),this.duplicateRoom();else if(e.key==="Delete"||e.key==="Backspace"&&(this._tool==="select"||this._tool==="furniture"||this._tool==="roof"))this._tool==="roof"?this.roof.removeSelected():this.sel.device?this.deleteItem("device",this.sel.device):this.sel.outdoor?this.deleteOutdoor():this.sel.wall?this._tool!=="ruler"&&this._tool!=="measure"&&this._tool!=="energy"&&this.deleteFreeWall():this.sel.opening?this.deleteOpening():this.sel.furniture?this.deleteFurniture():this.sel.corner!==null?this.deleteVertex(this.sel.corner):this.deleteRoom();else if(e.key.toLowerCase()==="l"&&!r&&this._tool==="roof"&&this.roof.section&&!this._doc.settings.lock_plan)this.roof.patchSection({locked:!this.roof.section.locked});else if(e.key.toLowerCase()==="l"&&!r&&(this.sel.furniture||this.sel.device)){let o=this.sel.target;this.toggleFixed(o.kind,o.id)}else if(Object.hasOwn(My,e.key)&&!r&&(this._tool==="select"||this._tool==="furniture")){let o=e.altKey?.01:e.shiftKey?.1:this._doc.settings.grid,[i,s]=My[e.key];this.nudgeSelection(i*o,s*o)&&e.preventDefault()}else if(e.key.toLowerCase()==="r"&&!r&&this.sel.furniture)this.rotateFurniture(e.shiftKey?-90:90);else if(e.key==="Backspace"&&this._tool==="polygon")this._draft=this._draft.slice(0,-1);else if(e.key==="Enter"&&this._tool==="polygon")this.closeDraft();else if(e.key==="?"&&!r)this._keys=!this._keys;else if(e.key==="Escape"){if(this._keys){this._keys=!1;return}if(this._ctx){this._ctx=null;return}if(this._tool==="ruler"&&this._ruler){this._ruler=null,this._rulerCursor=null,this._guides={};return}this._draft.length?this._draft=[]:this._tool!=="select"?this.activateTool("select"):this.selectItem("room",null),this._cursor=null}};deleteFloor(){let e=this.floor;if(!e||!confirm(this.t("delete_floor_confirm",{name:e.name})))return;let n=structuredClone(this._doc);n.floors=n.floors.filter(r=>r.id!==e.id),this.setDoc(n),this._floorId=n.floors[0]?.id??null,this.sel.room=null}faceHit(e,n){return e.wall?{u:(n[0]-e.o[0])*e.eu[0]+(n[1]-e.o[2])*e.eu[2],s:Number.NaN}:rr(e,n)}planLayers(e,n){let r=this.canvasContext(),o=this.room,i=!!o&&this.isAdmin&&this._tool==="select"&&!this.sel.opening&&!this.sel.furniture&&!this.isFixedItem("room",o.id),s=this.drag?.kind==="freewall"||this.drag?.kind==="rect"?this.drag:null,a=e?.background&&(this.bg.level||this.bg.ruler&&this.bg.ruler.length<2);return T`${Bp(r,this._doc.settings)} ${Wp(r,this.bg,e)} ${Jg(r,this._size)} ${Qg(r)} ${n?e_(r,n):y}
      ${e?T`${t_(r,e,this.sel.outdoor)} ${r_(r,e,this.sel.room,this.sel.edge)} ${Zg(r,e,this.sel.furniture)}
        ${i_(r,e,this.sel.wall,a?null:this._tool,this._hoverWall)} ${n?d_(r,e,n,this.sel.opening):y} ${o_(r,e)}
        ${this._tool==="select"?Yg(r,e,this.sel.device):y}
        ${this._tool==="select"?Xg(r,e,this._note):y}
        ${this._dims?l_(r,e):y}
        ${i?a_(r,o,this.sel.corner):y}
        ${n_(r,this.outdoorArea,this._tool)}
        ${o&&this._tool==="select"?s_(r,o):y}
        ${Lp(r,e)}`:y}
      ${this._tool==="roof"?T`${Dl(r,this.roof)}${Op(r,this.roof)}${Cp(r,this.roof)}`:this._tool==="energy"?T`${Dl(r,this.roof)}${Ip(r,this.roof)}${Hp(r,this.floor,this._doc.energy.routes??[],this._routeDraft)}${Dp(r,this.floor,this.sel.furniture)}`:y}
      ${Ng(r,s,this._tool,this._draft,this._cursor)} ${this._tool==="ruler"?Bg(r,this._ruler,this._rulerCursor):y} ${Vg(r,this._guides,this._size)}`}wallsOfFloor(){let e=this.floor;return e?me(e.rooms,ve(this._doc.settings),e.walls??[]).walls:[]}rulerWallEdges(){return this.rulerWallAreas(),this._rulerWallCache?.edges??[]}rulerWallEndpoints(){return this.rulerWallAreas(),this._rulerWallCache?.endpoints??[]}rulerWallAreas(){let e=this.floor;if(!e)return[];let n=this._rulerWallCache;if(n?.building===this._doc&&n.floorId===e.id)return n.areas;let r=this.wallsOfFloor(),o=r.map(d=>({wallId:d.free??d.id,footprint:d.footprint,free:!!d.free})),i=Og(e.rooms,e.walls??[],r,e.openings??[]),s=new Set(o.filter(d=>d.free).map(d=>d.wallId)),a=zc(Fc(o,o),e.walls??[],i).filter(d=>!s.has(d.wallId)),c=zc(Fc(o.filter(d=>d.free),o),e.walls??[],i),l=new Set(c.map(d=>d.wallId)),u=(e.walls??[]).filter(d=>l.has(d.id)).flatMap(d=>{let[h,f]=Dn(d,this._doc.settings.wall_interior);return[h,f].filter(p=>!Dg(p,d,i)&&!o.some(_=>_.wallId!==d.id&&W(p,_.footprint)))});return this._rulerWallCache={building:this._doc,floorId:e.id,areas:o,edges:c,jambEdges:i.jambEdges,areaEdges:a,gapPolygons:i.gapPolygons,endpoints:u},o}edgeParts(e,n){let r=this.wallsOfFloor().flatMap(o=>o.sources.filter(i=>i.room_id===e.id&&i.edge===n).map(i=>i.t0));return r.length>0?[...new Set(r)].sort((o,i)=>o-i):[0]}changeRoom(e,n){this.isAdmin&&this.change((r,o)=>{let i=o.rooms.find(s=>s.id===e.id);i&&n(i)})}edgeActions(){return{openWall:(e,n)=>this._wallView={roomId:e.id,edge:n},partsOf:(e,n)=>this.edgeParts(e,n),isOuter:(e,n)=>this.wallsOfFloor().some(r=>r.exterior&&r.sources.some(o=>o.room_id===e.id&&o.edge===n)),setHeight:(e,n,r,o)=>{if(r!==void 0){let s=this.edgeParts(e,n).length;this.changeRoom(e,a=>g_(a,n,r,o,s));return}let i=this.wallsOfFloor().filter(s=>s.sources.some(a=>a.room_id===e.id&&a.edge===n)).flatMap(s=>s.sources);i.some(s=>s.room_id===e.id&&s.edge===n)||i.push({room_id:e.id,edge:n,t0:0,t1:0}),this.isAdmin&&this.change((s,a)=>{for(let c of i){let l=a.rooms.find(u=>u.id===c.room_id);l&&Oc(l,c.edge,o)}})},setSlope:(e,n,r,o)=>this.changeRoom(e,i=>p_(i,n,r,o)),clearSlope:(e,n)=>this.changeRoom(e,r=>m_(r,n,this.floor?.height??2.5)),setThickness:(e,n,r,o,i)=>this.changeRoom(e,s=>w_(s,n,r,o,i)),arc:this.arcActions(),cut:(e,n,r)=>{let o=this.edgeParts(e,n);this.changeRoom(e,i=>__(i,n,r,o))},moveCut:(e,n,r,o)=>{let i=this.edgeParts(e,n);this.changeRoom(e,s=>b_(s,n,r,o,i))},join:(e,n,r,o)=>this.changeRoom(e,i=>y_(i,n,r,o)),lit:this.sel.edge,light:e=>this.sel.edge=e}}addFloor(e=null){let n=Eb(this._doc,e,{first:this.t("default_floor"),next:o=>this.t("new_floor",{n:o})}),r=structuredClone(this._doc);r.floors=iu(r.floors,n),this.setDoc(r),this._floorId=n.id,this.sel.room=null,this.side.floorMenu=!1,this.fit()}addAreaRooms(e){let n=$r(this._doc,e,this.hass?.areas);if(n.length===0)return;let r=Cd(e,n,()=>C("room"));this.change((o,i)=>i.rooms.push(...r)),this.fit()}duplicateFloor(e){let n=this.floor;if(!n||!this.isAdmin)return;let r=zb(this._doc,n,this.t("floor_copy_name",{name:n.name}),e),o=structuredClone(this._doc);o.floors=iu(o.floors,r),this.setDoc(o),this._floorId=r.id,this.sel.room=null,this.side.floorCopy=null,this.fit()}moveFloor(e){let n=this._floorId;if(!n)return;let r=Rb(this._doc.floors,n,e);if(r.every((i,s)=>i.id===this._doc.floors[s].id))return;let o=structuredClone(this._doc);o.floors=r.map(i=>o.floors.find(s=>s.id===i.id)),this.setDoc(o)}floorActions(){return{openFloor:e=>{this._floorId=e,this.sel.room=null,this.sel.corner=null,this._draft=[],this.fit()},print:()=>this.printPlan(),exportImage:(e,n)=>{this.exportPlanImages(e,n)},addFloor:e=>this.addFloor(e),moveFloor:e=>this.moveFloor(e),deleteFloor:()=>this.deleteFloor(),duplicateFloor:e=>this.duplicateFloor(e),addAreaRooms:e=>this.addAreaRooms(e),closeGaps:()=>this.closeFloorGaps(),roomsFromWalls:()=>this.roomsFromWalls(),shift:()=>this.shiftFloor(this.side.shiftX,this.side.shiftZ),turn:()=>this.turnFloor(),rememberView:()=>this.rememberFloorView()}}roomActions(e){return{select:n=>this.selectItem("room",n),patch:n=>this.updateRoom(n),setArea:n=>this.setArea(n),setRect:(n,r)=>this.setRect(n,r),setCorner:(n,r,o)=>this.setPoint(n,r,o),setCornerAngle:(n,r)=>r>0&&r<360&&this.updateRoom({points:pm(e.points,n,r)}),removeCorner:n=>this.deleteVertex(n),duplicate:()=>this.duplicateRoom(),remove:()=>this.deleteRoom(),rememberView:()=>this.rememberRoomView(),applyPackage:n=>this.applyPackage(e,n),openSpots:()=>{let n=this.hass?Ee(this.hass,e).filter(r=>r.startsWith("light.")):[];this.side.spots=Ob(e,n)},placeSpots:()=>this.placeSpots(e),lockButton:this.fixButton("room",e.id),wallHeights:$_(this.host,e,this.edgeActions()),climate:jm(this.host,e,n=>this.updateRoom(n)),corner:this.sel.corner}}applyPackage(e,n){if(!this.isAdmin)return;let r=lf(e,n,()=>C("furniture"));this.change((o,i)=>i.furniture.push(...r)),this.side.packages=!1,this.side.notice=this.t("pkg_done",{n:r.length})}placeSpots(e){let n=this.side.spots;if(!n||!this.isAdmin)return;let r=ea(e,n);this.change((o,i)=>i.furniture.push(...r)),this.side.spots=null,this.side.notice=this.t("spots_placed",{n:r.length})}viewCentre(){return this.toWorld(this._size.w/2,this._size.h/2)}addFreeWall(e,n){if(!this.floor)return;let[r,o]=xs(e,n,this._doc.settings.wall_interior,this._wallSide),i={..._m(r,o),...this._wallSide!=="center"?{axis:this._wallSide}:{}};this.change((s,a)=>{a.walls=[...a.walls??[],i],Fs(a,As(a.walls,this._doc.settings.wall_interior,i.id))}),this.selectItem("wall",i.id)}addHole(e,n){if(!this.floor)return;let r=vm(e,n);this.change((o,i)=>i.furniture.push(r)),this.selectItem("furniture",r.id),this._tool="select"}addStairs(e,n){let r=this.floor;if(!r)return;let[o,i]=[n[0]-e[0],n[1]-e[1]],s=Zl("stairs",this._doc,r,[(e[0]+n[0])/2,(e[1]+n[1])/2]),a=o>i*1.2;Object.assign(s,{w:Math.round((a?i:o)*1e3)/1e3,d:Math.round((a?o:i)*1e3)/1e3,rotation:a?90:0}),this.change((c,l)=>l.furniture.push(s)),this.selectItem("furniture",s.id),this._tool="select"}addOutdoor(e){if(!this.floor)return;let n=ql(e);this.change((r,o)=>o.outdoor.push(n)),this.selectItem("outdoor",n.id),this._tool="select"}addFenceLine(e,n){if(!this.floor)return;let r=$m(e,n);this.change((o,i)=>i.outdoor.push(r)),this.selectItem("outdoor",r.id)}duplicateOutdoor(){let e=this.outdoorArea;if(!e||!this.isAdmin)return;let n=Sm(e);this.change((r,o)=>o.outdoor.push(n)),this.selectItem("outdoor",n.id)}addRoom(e){if(!this.floor)return;let n=Is(e,this.t("new_room",{n:this.floor.rooms.length+1}));this.change((r,o)=>o.rooms.push(n)),this.sel.room=n.id,this.sel.corner=null,this._tool="select"}deleteRoom(){let e=this.sel.room;!e||!this.isAdmin||!this.confirmFixedDelete("room",e)||(this.change((n,r)=>Sg(r,e)),this.sel.room=null,this.sel.corner=null)}duplicateRoom(){let e=this.room;if(!e||!this.isAdmin)return;let n=$g(e);this.change((r,o)=>o.rooms.push(n)),this.sel.room=n.id}deleteVertex(e){let n=this.room;n&&(this.change((r,o)=>Mg(o,n.id,e)),this.sel.corner=null)}nudgeSelection(e,n){let r=this.floor;if(!r||!this.isAdmin)return!1;let o=this.sel.target;if(o&&this.isFixedItem(o.kind,o.id))return this._fixedHint=!0,!0;let i=o?o.kind==="room"?{kind:"room",id:o.id,corner:this.sel.corner}:{kind:o.kind,id:o.id}:null,s=i?bb(r,i,e,n,this.wallsOfFloor()):kr;return s===kr?!1:(s!==Zs&&this.change((a,c)=>s.apply(c)),!0)}addFurniture(e){let n=this.floor;if(!n||!this.isAdmin)return;let r=this.room,o=Zl(e,this._doc,n,r?Me(r.points):this.viewCentre());this.change((i,s)=>s.furniture.push(o)),this.selectItem("furniture",o.id),this.showPoint(o.x,o.z)}rotateFurniture(e){let n=this.furnitureItem;n&&this.isAdmin&&this.updateFurniture({rotation:Xl(n.rotation,e)})}addTaskToFurniture(){let e=this.furnitureItem;if(!e||!this.isAdmin)return;let n=C("note"),r=Math.max(.3,Math.min(20,Math.round((e.h??1)*100)/100)),o=(e.name??"").trim();this.change((i,s)=>s.notes=[...s.notes??[],{id:n,x:Math.round(e.x*100)/100,z:Math.round(e.z*100)/100,y:r,text:o?`${o}: `:"",repeat_months:12}]),this.selectItem("furniture",null),this._note=n,this._sideOpen=!0}duplicateFurniture(){let e=this.furnitureItem;if(!e||!this.isAdmin)return;let n=Yl(e);this.change((r,o)=>o.furniture.push(n)),this.selectItem("furniture",n.id)}rotateFurnitureGroup(e){let n=this.furnitureItem,r=this.floor;if(!n?.group||!r||!this.isAdmin)return;let o=r.furniture.filter(u=>u.group===n.group);if(!o.length)return;let i=o.reduce((u,d)=>u+d.x,0)/o.length,s=o.reduce((u,d)=>u+d.z,0)/o.length,a=e*Math.PI/180,[c,l]=[Math.cos(a),Math.sin(a)];this.change((u,d)=>{for(let h of d.furniture){if(h.group!==n.group)continue;let f=h.x-i,p=h.z-s;h.x=Math.round((i+f*c-p*l)*1e3)/1e3,h.z=Math.round((s+f*l+p*c)*1e3)/1e3,h.rotation=Xl(h.rotation,e)}})}duplicateFurnitureGroup(){let e=this.furnitureItem,n=this.floor;if(!e?.group||!n||!this.isAdmin)return;let r=n.furniture.filter(s=>s.group===e.group);if(!r.length)return;let o=`${e.group}-2`,i=null;this.change((s,a)=>{for(let c of r){let l={...Yl(c),group:o};a.furniture.push(l),c.id===e.id&&(i=l.id)}}),i&&this.selectItem("furniture",i)}vehicleToSpot(e){if(!this.isAdmin)return;let n=Mm(e);this.change((r,o)=>{o.furniture=o.furniture.filter(i=>i.id!==e.id),o.furniture.push(n)}),this.selectItem("furniture",n.id)}deviceToFurniture(e,n){if(!this.isAdmin)return;let r=Em(e,n);this.change((o,i)=>{i.placements=i.placements.filter(s=>s.entity_id!==e.entity_id),i.furniture.push(r)}),this.sel.device=null,this.selectItem("furniture",r.id)}furnitureToDevice(e){let n=e.entity;if(!this.isAdmin||!n||n==="none")return;let r=Rm(e,n);this.change((o,i)=>{i.furniture=i.furniture.filter(s=>s.id!==e.id),i.placements.some(s=>s.entity_id===n)||i.placements.push(r)}),this.sel.furniture=null,this.selectItem("device",n)}placeDevices(e){let n=this.room;!n||e.length===0||!this.isAdmin||this.change((r,o)=>Jl(r,o,n,e))}removeDevice(e){this.change(n=>Am(n,e))}centreDevice(){let e=this.device,n=e?this.floor?.rooms.find(i=>i.id===this.roomAt([e.x,e.z])):void 0;if(!e||!n)return;let[r,o]=Fm(n);this.updateDevice({x:r,z:o})}spreadCeilingLights(e){let n=this.floor;if(!n)return;let r=Ag(e,n.placements);r.length!==0&&this.change((o,i)=>{for(let s of r)Object.assign(i.placements.find(a=>a.entity_id===s.entityId),{x:s.x,z:s.z})})}shiftScope(){return{floorId:this._floorId,allFloors:this.side.shiftAll}}shiftFloor(e,n){!this.isAdmin||!e&&!n||(this.change(r=>vb(r,this.shiftScope(),e,n)),this.side.shiftX=0,this.side.shiftZ=0)}turnFloor(){!this.floor||!this.isAdmin||this.change(e=>kb(e,this.shiftScope()))}setArea(e){let n=this.room;n&&this.updateRoom(Mc(n,e,this.hass?.areas??{}))}setRect(e,n){let r=this.room,o=r?Eg(r,e,n):null;o&&this.updateRoom({points:o})}setPoint(e,n,r){let o=this.room,i=o?Rg(o,e,n,r):null;i&&this.updateRoom({points:i})}setOpeningPreset(e,n){this._openingPreset=n,this.updateOpening(Tm(e,n))}pressRoute(e){let n=this._routeDraft;if(!n||this._tool!=="energy"||!this._floorId||n.points.length>=zd)return;let r=n.key.startsWith("pipe:")&&!e.fine?this.onOtherPipe(e.world,n.key):null,[o,i]=(r??this.snap(e.world,void 0,e.fine)).map(s=>Math.round(s*1e3)/1e3);return this._routeDraft={...n,points:[...n.points,{floor_id:this._floorId,x:o,z:i}]},Zo}onOtherPipe(e,n){let r=Ar/this._view.scale,o=null,i=(s,a=0)=>{let c=Math.hypot(s[0]-e[0],s[1]-e[1])-a;c<=r&&(!o||c<o.d)&&(o={at:s,d:c})};for(let s of this._doc.energy.routes??[]){if(s.key===n||!s.key.startsWith("pipe:"))continue;let a=s.points.filter(c=>c.floor_id===this._floorId).map(c=>[c.x,c.z]);a.forEach(c=>i(c,r/3));for(let c=0;c+1<a.length;c++){let[l,u]=[a[c],a[c+1]],d=(u[0]-l[0])**2+(u[1]-l[1])**2;if(d<1e-9)continue;let h=Math.min(1,Math.max(0,((e[0]-l[0])*(u[0]-l[0])+(e[1]-l[1])*(u[1]-l[1]))/d));i([l[0]+(u[0]-l[0])*h,l[1]+(u[1]-l[1])*h])}}return o?.at??null}routeActions(){let e=n=>this.change(r=>{r.energy.routes=n(r.energy.routes??[]),r.energy.routes.length||delete r.energy.routes});return{draft:this._routeDraft,start:n=>this._routeDraft={key:n,points:[...this._doc.energy.routes?.find(r=>r.key===n)?.points??[]]},undoPoint:()=>this._routeDraft&&(this._routeDraft={...this._routeDraft,points:this._routeDraft.points.slice(0,-1)}),cancel:()=>this._routeDraft=null,finish:()=>{let n=this._routeDraft;this._routeDraft=null,!(!n||!this.isAdmin)&&e(r=>{let o=r.find(s=>s.key===n.key),i=r.filter(s=>s.key!==n.key);return n.points.length?[...i,{key:n.key,points:n.points,...o?.cable?{cable:!0}:{}}]:i})},clear:n=>this.isAdmin&&e(r=>r.filter(o=>o.key!==n)),setCable:(n,r)=>this.isAdmin&&e(o=>o.map(i=>i.key===n?{...i,cable:r}:i))}}pipeActions(){return{add:()=>this.isAdmin&&this.change(e=>{let n=e.energy.pipes??[];e.energy.pipes=[...n,{id:C("pipe"),name:`${this.t("pipe")} ${n.length+1}`,kind:n.length%2?"return":"supply",entity:null}]}),update:(e,n)=>this.isAdmin&&this.change(r=>{let o=r.energy.pipes?.find(i=>i.id===e);o&&Object.assign(o,n)}),remove:e=>this.isAdmin&&this.change(n=>{n.energy.pipes=(n.energy.pipes??[]).filter(r=>r.id!==e),n.energy.pipes.length||delete n.energy.pipes,n.energy.routes=(n.energy.routes??[]).filter(r=>r.key!==bi(e)),n.energy.routes.length||delete n.energy.routes})}}energyActions(){return{follow:e=>{e.kind==="solar-field"?this.roof.solarId=e.id:e.kind==="add-solar-field"?this.roof.addField():e.kind==="add-device"?this.addEnergyDevice(e.type):this.openEnergyDevice(e.floor,e.item)},addDevice:e=>{this.roof.solarId=null,this.addEnergyDevice(e)},openDevice:(e,n)=>this.openEnergyDevice(e,n),importPrefs:()=>{this.importEnergy()},note:this._energyNote}}openEnergyDevice(e,n){this._floorId=e.id,this.roof.solarId=null,this.selectItem("furniture",n.id),this.showPoint(n.x,n.z)}addEnergyDevice(e){let n=this.floor;if(!n||!this.isAdmin)return;let r=i=>i.area_id&&this.hass?.areas?.[i.area_id]?.name||"",o=_b(e,this._doc,n,{roomLabel:i=>`${i.name} ${r(i)} ${i.area_id??""}`,selected:this.room,fallback:this.toWorld(this._size.w/2,this._size.h/2)});this.change((i,s)=>s.furniture.push(o)),this.selectItem("furniture",o.id),this.showPoint(o.x,o.z)}async importEnergy(){if(!this.hass)return;let e=await mb({hass:this.hass,doc:()=>this._doc,canAdd:()=>!!this.floor,addDevice:n=>this.addEnergyDevice(n),setField:(n,r,o)=>this.change(i=>{let s=i.floors.flatMap(a=>a.furniture).find(a=>a.id===n);s&&(s[r]=o)})});if(e.kind==="failed"){this._energyNote=this.t("energy_import_failed");return}this.selectItem("furniture",null),this._energyNote=e.filled>0?this.t("energy_import_done",{n:e.filled}):this.t("energy_import_none")}renderEnergyPanel(){let e=this.roof.solarId?this._doc.settings.roof.solar?.find(o=>o.id===this.roof.solarId):void 0;if(e)return hb(this.roofDeps(),e);let n=this.sel.furniture?this.floor?.furniture.find(o=>o.id===this.sel.furniture&&Xe.includes(o.type)):void 0;if(n)return g`<button class="nf-btn nf-back" @click=${()=>this.selectItem("furniture",null)}>‹ ${this.t("tool_energy")}</button>
        ${Uo(this.host,n,this.furnitureActions())}`;let r=this.energyActions();return g`${Mp(this.host,r)}${db(this.roofDeps())}${Ep(this.host,r)}${zp(this.host,this.routeActions())}${Tp(this.host,this.pipeActions(),this.routeActions())}${Rp(this.host,r)}${Ap(this.host)}`}fixItem(e,n,r){if(e)switch(n){case"room":return e.rooms.find(o=>o.id===r);case"opening":return e.openings.find(o=>o.id===r);case"furniture":return e.furniture.find(o=>o.id===r);case"device":return e.placements.find(o=>o.entity_id===r);case"wall":return(e.walls??[]).find(o=>o.id===r);case"outdoor":return e.outdoor.find(o=>o.id===r)}}isFixedItem(e,n){return _i(this.fixItem(this.floor,e,n),e!=="furniture"&&e!=="device",this._doc.settings)}toggleFixed(e,n){if(!this.isAdmin||e!=="furniture"&&e!=="device")return;let r=!this.isFixedItem(e,n);this.change((o,i)=>{let s=this.fixItem(i,e,n);s&&(s.locked=r)})}toggleLockPlan(){this.isAdmin&&this.change(e=>e.settings.lock_plan=!e.settings.lock_plan)}confirmFixedDelete(e,n){return!this.isFixedItem(e,n)||confirm(this.t("fixed_delete_confirm"))}onContextMenu(e){e.preventDefault(),!(this._tool!=="select"&&this._tool!=="furniture")&&(this.drag?.kind==="wallmove"&&this.requestUpdate(),this.drag=null,this.openContext(e.target,this.localPoint(e)))}openContext(e,n){if(!this.isAdmin||!this.floor)return;let r=this.toWorld(...n),o=p=>e.closest(`[${p}]`)?.getAttribute(p)??null,i=null,s=o("data-device"),a=o("data-opening"),c=e.closest("[data-vertex], [data-mid]")?null:o("data-furniture"),l=o("data-free-wall"),u=o("data-outdoor"),d=o("data-room")??this.roomAt(r);if(s?i=["device",s]:a?i=["opening",a]:c?i=["furniture",c]:l?i=["wall",l]:u&&!d?i=["outdoor",u]:d&&(i=["room",d]),!i){this._ctx=null;return}let[h,f]=i;this.selectItem(h,f),(h==="opening"||h==="furniture")&&(this.sel.room=this.sel.room??d),this._ctx={x:n[0],y:n[1],kind:h,id:f,at:r}}deleteItem(e,n){if(e==="device"){if(!this.confirmFixedDelete(e,n))return;this.removeDevice(n),this.sel.device=null;return}e==="room"?this.deleteRoom():e==="opening"?this.deleteOpening():e==="furniture"?this.deleteFurniture():e==="wall"?this.deleteFreeWall():this.deleteOutdoor()}renderContext(){let e=this._ctx;if(!e)return y;let n=this.isFixedItem(e.kind,e.id),r=this.renderRoot.querySelector(".nf-canvas-wrap"),o=Math.max(4,Math.min(e.x,(r?.clientWidth??800)-190)),i=Math.max(4,Math.min(e.y,(r?.clientHeight??600)-190)),s=a=>()=>{this._ctx=null,a()};return g`<div class="nf-ctx" style=${`left:${o}px;top:${i}px`} @pointerdown=${a=>a.stopPropagation()} @contextmenu=${a=>a.preventDefault()}>
      ${e.kind==="furniture"||e.kind==="device"?g`<button title=${this.t("fix_hint")} @click=${s(()=>this.toggleFixed(e.kind,e.id))}>${n?`\u{1F513} ${this.t("unfix")}`:`\u{1F512} ${this.t("fix")}`}</button>`:g`<button title=${this.t("lock_plan_hint")} @click=${s(()=>this.toggleLockPlan())}>${this._doc.settings.lock_plan?`\u{1F513} ${this.t("plan_unlock")}`:`\u{1F512} ${this.t("plan_lock")}`}</button>`}
      ${e.kind==="room"?g`<button @click=${s(()=>this.duplicateRoom())}>⧉ ${this.t("duplicate")}</button>`:y}
      ${e.kind==="furniture"?g`<button @click=${s(()=>this.duplicateFurniture())}>⧉ ${this.t("duplicate")}</button>
            <button ?disabled=${n} @click=${s(()=>this.rotateFurniture(90))}>↻ ${this.t("ctx_rotate")}</button>
            <button ?disabled=${n} @click=${s(()=>this.mirrorFurniture())}>⇋ ${this.t("furn_mirror")}</button>`:y}
      ${e.at?g`<button @click=${s(()=>this.addNote(e.at))}>✎ ${this.t("note_add")}</button>`:y}
      <button class="nf-ctx-danger" @click=${s(()=>this.deleteItem(e.kind,e.id))}>✕ ${this.t("delete")}</button>
    </div>`}fixButton(e,n){if(!this.isAdmin)return y;if(e!=="furniture"&&e!=="device")return this._doc.settings.lock_plan?g`<button class="nf-btn nf-fix" aria-pressed="true" title=${this.t("lock_plan_hint")} @click=${()=>this.toggleLockPlan()}>
            🔒 ${this.t("plan_locked")}
          </button>`:y;let r=this.isFixedItem(e,n);return g`<button class="nf-btn nf-fix" aria-pressed=${r} title=${this.t("fix_hint")} @click=${()=>this.toggleFixed(e,n)}>
      ${r?`\u{1F512} ${this.t("unfix")}`:`\u{1F513} ${this.t("fix")}`}
    </button>`}dropOffset(e,n,r,o,i,s,a){let c=e.points[n],l=e.points[(n+1)%e.points.length],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1,d=((r[0]-c[0])*(l[0]-c[0])+(r[1]-c[1])*(l[1]-c[1]))/u,h=i?.01:this._doc.settings.grid,f=a?this._rangeOf.get(a)??null:null;return!f&&s&&(f=Jn(this.wallsOfFloor(),s,{room:e,edge:n}),f&&a&&this._rangeOf.set(a,f)),zm(u,d,o,h,f)}_rangeOf=new WeakMap;selectItem(e,n){this.stepAt=null,this.side.notice=null,n&&(this._sideOpen=!0),this.sel.select(e,n,{roomOfDevice:r=>{let o=this.floor?.placements.find(i=>i.entity_id===r);return(o&&this.roomAt([o.x,o.z]))??null},roomOfOpening:r=>this.floor?.openings.find(o=>o.id===r)?.room_id??null})}get opening(){let e=this.sel.opening?this.floor?.openings.find(o=>o.id===this.sel.opening):void 0;if(!e?.front||!this.floor)return e;let n=this.floor.rooms.find(o=>o.id===e.room_id),r=n?ir(n,tn(this.floor.openings,e)):null;return r?{...e,width:r.width}:e}get furnitureItem(){return this.sel.furniture?this.floor?.furniture.find(e=>e.id===this.sel.furniture):void 0}placeOpening(e,n){let r=this.floor;if(!r||!this.isAdmin)return!1;let o=null;for(let _ of r.walls??[]){let m=$e({room_id:"",edge:0,wall:_.id},r.rooms,r.walls??[]);if(!m)continue;let[b,v]=this.toScreen(_.a),[w,k]=this.toScreen(_.b),x=(w-b)**2+(k-v)**2||1,S=Math.min(1,Math.max(0,((n[0]-b)*(w-b)+(n[1]-v)*(k-v))/x)),$=Math.hypot(n[0]-b-(w-b)*S,n[1]-v-(k-v)*S),E=[(_.a[0]+_.b[0])/2,(_.a[1]+_.b[1])/2],z=r.rooms.find(A=>A.points.length>=3&&W(E,A.points));$<Ar*2.2&&(!o||$-1<o.d)&&(o={room:m.room,edge:0,d:$-1,wall:_.id,roomId:z?.id??_.id})}for(let _ of r.rooms)for(let m=0;m<_.points.length;m++){let[b,v]=this.toScreen(_.points[m]),[w,k]=this.toScreen(_.points[(m+1)%_.points.length]),x=(w-b)**2+(k-v)**2||1,S=Math.min(1,Math.max(0,((n[0]-b)*(w-b)+(n[1]-v)*(k-v))/x)),$=Math.hypot(n[0]-b-(w-b)*S,n[1]-v-(k-v)*S),E=$-(_.id===this.sel.room?.5:0);$<Ar*2.2&&(!o||E<o.d)&&(o={room:_,edge:m,d:E})}if(!o)return!1;let{room:i,edge:s,wall:a}=o,c=i.points[s],l=i.points[(s+1)%i.points.length],u=Math.hypot(l[0]-c[0],l[1]-c[1]),d=Kn[e],h=d.type;if(d.style==="glass_wall"&&!a){let _=wl(i,this.toWorld(...n)),m=yl(i,_-d.width/2,d.width);if(m&&m.length>1){let b=C("front"),v=m.map(w=>({id:C("opening"),room_id:o.roomId??i.id,edge:w.edge,offset:w.offset,width:w.width,front:b,type:h,sill:d.sill,height:d.height,hinge:"left",leaves:d.leaves,swing:"in",...xi.has(d.style)?{}:{style:d.style},...d.opens?{opens:d.opens}:{},cover:null,contact:null,contact2:null,tilt:null}));return this.change((w,k)=>k.openings.push(...v)),this._tool="select",this.selectItem("opening",v[0].id),!0}}let f=qe(Math.min(d.width,Math.max(.3,u-.1))),p={id:C("opening"),room_id:o.roomId??i.id,edge:s,...a?{wall:a}:{},offset:this.dropOffset(i,s,this.toWorld(...n),f,!1,{wall:a??null,offset:this.dropOffset(i,s,this.toWorld(...n),f,!1),width:f,type:h}),width:f,type:h,sill:d.sill,height:d.height,hinge:"left",leaves:d.leaves,swing:"in",...d.style&&!xi.has(d.style)?{style:d.style}:{},...d.opens?{opens:d.opens}:{},cover:null,contact:null,contact2:null,tilt:null};return this.change((_,m)=>m.openings.push(p)),this._tool="select",this.selectItem("opening",p.id),!0}updateOpening(e){let n=this.sel.opening;this.change((r,o)=>{let i=o.openings.find(u=>u.id===n);if(!i)return;let s=tn(o.openings,i),a=i.wall?null:o.rooms.find(u=>u.id===i.room_id),c=a&&i.type==="window"&&i.style==="glass_wall"&&(e.width!=null||e.offset!=null),l=c&&a?ir(a,s):null;if(c&&a&&l){let u=Math.max(.3,e.width??l.width),d=l.from;e.width!=null&&(d+=(l.width-u)/2),e.offset!=null&&(d+=e.offset-i.offset),d=Math.max(0,Math.min(yo(a)-u,d));let h=wo(o.openings,a,{...i,...e},d,u,()=>C("opening"));h&&(o.openings=h);return}for(let u of s)Object.assign(u,e)})}deleteOpening(){let e=this.sel.opening;!e||!this.isAdmin||!this.confirmFixedDelete("opening",e)||(this.change((n,r)=>{let o=r.openings.find(s=>s.id===e),i=new Set((o?tn(r.openings,o):[o]).map(s=>s?.id));r.openings=r.openings.filter(s=>!i.has(s.id))}),this.sel.opening=null)}updateFurniture(e){let n=this.sel.furniture;this.change((r,o)=>Object.assign(o.furniture.find(i=>i.id===n),e))}mirrorFurniture(){let e=this.furnitureItem;!e||!this.isAdmin||this.updateFurniture({mirror:!e.mirror})}deleteFurniture(){let e=this.sel.furniture;!e||!this.isAdmin||!this.confirmFixedDelete("furniture",e)||(this.change((n,r)=>r.furniture=r.furniture.filter(o=>o.id!==e)),this.sel.furniture=null)}get device(){return this.sel.device?this.floor?.placements.find(e=>e.entity_id===this.sel.device):void 0}updateDevice(e){let n=this.sel.device;this.change((r,o)=>Object.assign(o.placements.find(i=>i.entity_id===n),e))}closeFloorGaps(){let e=this.floor;if(!e||!this.isAdmin)return;if(this._doc.settings.rooms_as_drawn){this.side.notice=this.t("gaps_not_needed");return}let{rooms:n,gaps:r}=$h(e.rooms);if(!r.length){this.side.notice=this.t("gaps_none");return}let o=Sh(r);this.change((i,s)=>{s.rooms=n,o&&(i.settings.wall_interior=o)}),this.side.notice=o?this.t("gaps_closed_wall",{n:r.length,t:Y(this.hass,o,2)}):this.t("gaps_closed",{n:r.length})}roomsFromWalls(){let e=this.floor;if(!e||!this.isAdmin)return;let n=Ua(e);if(!n.length){this.side.notice=this.t(Rh(e)?"rooms_from_walls_covered":"rooms_from_walls_none");return}this.change((r,o)=>{for(let i of n){let s=Is(i,this.t("new_room",{n:o.rooms.length+1}));s.wall_heights=i.map(()=>0),o.rooms.push(s)}}),this.side.notice=this.t("rooms_from_walls_done",{n:n.length})}roomFromWallsAt(e){let n=this.floor;if(!n||!this.isAdmin||!n.walls?.length)return;let r=Ua(n).find(i=>W(e,i));if(!r)return;let o=Is(r,this.t("new_room",{n:n.rooms.length+1}));o.wall_heights=r.map(()=>0),this.change((i,s)=>s.rooms.push(o)),this.sel.room=o.id,this.sel.corner=null,this._tool="select"}updateFloor(e){this.change((n,r)=>Object.assign(r,e))}updateRoom(e){let n=this.sel.room;this.change((r,o)=>Object.assign(o.rooms.find(i=>i.id===n),e))}render(){Zm(this._doc.settings.units);let e=this.floor,n=e?me(e.rooms,ve(this._doc.settings),e.walls??[]):null;return g`
      ${xg(this.host,this.lib.preview)}
      ${this._wallView?g`<nf-wall-view .host=${this.host} .doc=${this._doc} .roomId=${this._wallView.roomId} .edge=${this._wallView.edge} @close=${()=>this._wallView=null}></nf-wall-view>`:y}
      <div class="nf-editor ${this.narrow?"nf-narrow":""}">
        <div class="nf-main">
          <div class="nf-toolbar">
            ${this.narrow?g`<select class="nf-tool-select" aria-label=${this.t("tool_select")} ?disabled=${!e} @change=${r=>{this.activateTool(r.target.value)}}>
                  ${$y.filter(r=>this.isAdmin||r.id==="select").map(r=>{let o=r.tools.map(i=>g`<option value=${i} ?selected=${this._tool===i}>${this.t(`tool_${i}`)}</option>`);return r.id==="select"?o:g`<optgroup label=${this.t(`toolgroup_${r.id}`)}>${o}</optgroup>`})}
                </select>`:y}
            ${$y.map(r=>g`<div class="nf-seg nf-tool-group" role="group" aria-label=${r.id==="select"?this.t("tool_select"):this.t(`toolgroup_${r.id}`)} ?hidden=${this.narrow}>
                ${r.tools.map(o=>g`<button
                    aria-pressed=${this._tool===o}
                    aria-label=${this.t(`tool_${o}`)}
                    title=${this.t(`tool_${o}`)}
                    ?disabled=${!e||!this.isAdmin&&o!=="select"}
                    @click=${()=>{this.activateTool(o)}}
                  >
                    <span class="nf-tool-icon" aria-hidden="true">${U$[o]}</span><span class="nf-tool-name">${this.t(`tool_${o}`)}</span>
                  </button>`)}
              </div>`)}
            <div class="nf-seg">
              <button ?disabled=${!this._canUndo} @click=${()=>this.undo()} title="Ctrl+Z">${this.t("undo")}</button>
              <button ?disabled=${!this._canRedo} @click=${()=>this.redo()} title="Ctrl+Y">${this.t("redo")}</button>
              <button @click=${()=>this.fit()}>${this.t("fit")}</button>
              <button aria-pressed=${this._split} title=${this.t("split_3d_hint")} @click=${()=>this.toggleSplit()}>${this.t("split_3d")}</button>
              ${this.isAdmin?g`<button aria-pressed=${!!this._doc.settings.lock_plan} title=${this.t("lock_plan_hint")} @click=${()=>this.toggleLockPlan()}>${this.t("lock_plan")}</button>`:y}
              <button aria-pressed=${this._dims} title=${this.t("plan_dims_hint")} @click=${()=>this.setDims(!this._dims)}>📏 ${this.t("plan_dims")}</button>
            </div>
            ${this._tool==="wall"?g`<label class="nf-wallside" title=${this.t("wall_side_hint")}>${this.t("wall_side")}
                  <select @change=${r=>this._wallSide=r.target.value}>
                    ${["center","left","right"].map(r=>g`<option value=${r} ?selected=${this._wallSide===r}>${this.t(`wall_side_${r}`)}</option>`)}
                  </select>
                </label>`:y}
            ${n?.warnings.length?g`<span class="nf-warn">${this.t("overlap_warning")}</span>`:y}
          </div>
          <div class="nf-stage-pair ${this._split?"nf-split":""}" style=${this._split&&!this.narrow?`--nf-split:${Math.round(this._splitRatio*100)}%`:""}>
          <div class="nf-canvas-wrap">
            ${this.houseTool?g`<div class="nf-tool-note">${this.t(this._tool==="energy"?"energy_only_note":"roof_only_note")}</div>`:y}
            <svg
              class="nf-plan nf-tool-${this._tool}${this.drag?.kind==="wallmove"?" nf-wall-dragging":""}${this._wallGripSelection!==null&&this._wallGripSelection===this.sel.wall?" nf-wall-grips-selected":""}"
              @pointerdown=${this.onPointerDown}
              @pointermove=${this.onPointerMove}
              @pointerup=${this.onPointerUp}
              @pointercancel=${this.onPointerUp}
              @pointerleave=${()=>{this._hoverWall=null,this.drag||(this._cursor=null,this._tool==="ruler"&&(this._rulerCursor=null,this._guides={}))}}
              @wheel=${this.onWheel}
              @contextmenu=${this.onContextMenu}
            >
              ${this.planLayers(e,n?.walls??null)}
            </svg>
            ${this.renderContext()}
            <p class="nf-hint ${this._fixedHint?"nf-hint-fixed":""}">${this._pick?this.t("robot_cal_doing"):e?this._fixedHint?this.t("fixed_drag_hint"):this.t(`hint_${this._tool}`):this.t("hint_empty")}</p>
            <button class="nf-keys-open" title=${this.t("keys_title")} aria-label=${this.t("keys_title")} @click=${()=>this._keys=!0}>?</button>
            ${this.isAdmin?my((r,o)=>this.t(r,o),this._tour,r=>{this._tour=r,r===null&&fy()}):y}
            ${this._keys?py(r=>this.t(r),()=>this._keys=!1):y}
          </div>
          ${this._split&&!this.narrow?g`<div class="nf-split-handle" title=${this.t("split_handle_hint")} @pointerdown=${this.onSplitDown}></div>`:y}
          ${this._split?this.render3d():y}
          </div>
        </div>
        ${this.renderAside(e)}
      </div>
    `}selectFrom3d(e,n){this.selectItem(e,n),this._sideOpen=!1}setSidePinned(e){this._sidePinned=e,this._sideOpen=!1;try{localStorage.setItem("nextfloor.sidePinned",e?"1":"0")}catch{}}renderAside(e){return this._split&&!this._sidePinned&&!this.narrow?this._sideOpen?g`<aside class="nf-side nf-side-strip"></aside>
      <aside class="nf-side nf-side-overlay" @click=${{handleEvent:this.onSideClick,capture:!0}} @toggle=${{handleEvent:this.onSideToggle,capture:!0}}>
        ${this.renderPinRow(!0)}
        ${this.safeSide(e)}
      </aside>`:g`<aside class="nf-side nf-side-strip">
        <button class="nf-strip-btn" title=${this.t("side_open")} @click=${()=>this._sideOpen=!0}>☰</button>
        ${this.sel.furniture||this.sel.device||this.sel.opening?g`<button class="nf-strip-btn nf-strip-hot" title=${this.t("side_details")} @click=${()=>this._sideOpen=!0}>⚙</button>`:y}
        <button class="nf-strip-btn" title=${this.t("tool_furniture")} @click=${()=>(this._tool="furniture",this._draft=[],this._sideOpen=!0)}>🛋</button>
        <button class="nf-strip-btn" title=${this.t("tool_opening")} @click=${()=>(this._tool="opening",this._draft=[],this._sideOpen=!0)}>🚪</button>
      </aside>`:g`<aside class="nf-side" @click=${{handleEvent:this.onSideClick,capture:!0}} @toggle=${{handleEvent:this.onSideToggle,capture:!0}}>${this.renderPinRow()}${this.safeSide(e)}</aside>`}safeSide(e){try{return this.renderSide(e)}catch(n){return console.error("NextFloor: the side bar could not be drawn",n),g`<button class="nf-btn nf-back" @click=${()=>this.selectItem("room",null)}>‹ ${this.t("back_to_floor")}</button>
        <p class="nf-note">${this.t("side_failed",{error:n instanceof Error?n.message:String(n)})}</p>`}}renderPinRow(e=!1){return!this._split||this.narrow?y:g`<div class="nf-pin-row">
      ${e?g`<button class="nf-btn" @click=${()=>this._sideOpen=!1}>${this.t("side_close")}</button>`:y}
      <button class="nf-btn" aria-pressed=${this._sidePinned} title=${this.t("side_pin_hint")} @click=${()=>this.setSidePinned(!this._sidePinned)}>
        📌 ${this.t(this._sidePinned?"side_pinned":"side_pin")}
      </button>
    </div>`}renderSide(e){let n=this.room,r=this.isAdmin;if(this._tool==="ruler")return u_(this.host,this._ruler,()=>{this._ruler=null,this._rulerCursor=null,this._guides={}});if(this._tool==="roof")return nb(this.roofDeps());if(this._tool==="energy")return this.renderEnergyPanel();if(this._tool==="furniture"&&e&&r)return this._studio?qb(this.host,this._studio,{change:s=>this._studio&&(this._studio={...this._studio,recipe:s,error:null}),save:()=>{this.saveStudio()},close:()=>this._studio=null}):g`${this.furnitureItem?g`${Uo(this.host,this.furnitureItem,this.furnitureActions())}${this.studioButton()}`:y} ${kg(this.host,this.lib,this.room?.name,this.libraryActions())}`;let o=this._tool==="measure"?null:this.furnitureItem?Uo(this.host,this.furnitureItem,this.furnitureActions()):this.opening?qc(this.host,this.opening,this.openingActions()):this.device?Lc(this.host,this.device,this.deviceActions()):this.outdoorArea?tc(this.host,this.outdoorArea,this.outdoorActions()):this.freeWall?nc(this.host,this.freeWall,this.freeWallActions()):null,i=this._note?e?.notes?.find(s=>s.id===this._note):void 0;return i?g`<button class="nf-btn nf-back" @click=${()=>this._note=null}>‹ ${this.t("back_to_floor")}</button>
        ${c_(this.host,i,{patch:s=>this.change((a,c)=>Object.assign(c.notes.find(l=>l.id===i.id),s)),remove:()=>{this.change((s,a)=>a.notes=(a.notes??[]).filter(c=>c.id!==i.id)),this._note=null}})}`:o?g`<button class="nf-btn nf-back" @click=${()=>this.selectItem("room",this.sel.room)}>‹ ${this.t(n?"back_to_room":"back_to_floor",{room:n?.name??""})}</button>
        ${o}`:n&&this._tool!=="measure"?g`<button class="nf-btn nf-back" @click=${()=>this.selectItem("room",null)}>‹ ${this.t("back_to_floor")}</button>
        ${au(this.host,this.side,n,this.roomActions(n))} ${ac(this.host,this.side,n,this.deviceListActions())} ${cc(this.host,this.side,e??null,n,{select:s=>this.selectItem("furniture",s)})}`:g`
      ${r?y:g`<p class="nf-note">${this.t("read_only")}</p>`}
      ${this._check?Zb(this.host,iy(this._doc,this.hass),{fix:s=>this.fixFinding(s),ignore:s=>this.ignoreDevices(s),resetIgnored:()=>this.change(s=>s.settings.check_ignore=null),close:()=>this._check=!1}):r?Yb(this.host,()=>this._check=!0):y}
      ${Pb(this.host,this.side,this.floorActions(),e,this._floorId)}
      ${this._tool==="measure"&&e?Dm(this.host,this.measureState(),this.measureActions()):this.freeWall?nc(this.host,this.freeWall,this.freeWallActions()):this.outdoorArea?tc(this.host,this.outdoorArea,this.outdoorActions()):this.opening?qc(this.host,this.opening,this.openingActions()):this.furnitureItem?Uo(this.host,this.furnitureItem,this.furnitureActions()):this.device?Lc(this.host,this.device,this.deviceActions()):n?g`${au(this.host,this.side,n,this.roomActions(n))} ${ac(this.host,this.side,n,this.deviceListActions())} ${cc(this.host,this.side,e??null,n,{select:s=>this.selectItem("furniture",s)})}`:e?Cb(this.host,e,{select:s=>this.selectItem("room",s)}):y}
      ${r?Sf(this.host,()=>this.paneView()):y} ${r?$f(this.host,()=>this.groundView()):y} ${r?ts(this.host):y} ${r?ns(this.host):y}
      ${Fp(this.host)}
      ${r&&!0?rs(this.host):y} ${r?Mf(this.host,this._doc):y} ${r?Tf(this.host):y}
      ${e&&r?Jp(this.host,this.bg,e):y} ${r?us(this.host,this.settingsActions):y}
      ${r?np(this.host,this.backup):y}
    `}openingIsExterior(e){let n=this.floor,r=n?$e(e,n.rooms,n.walls??[]):null;if(!n||!r)return!1;let o=me(n.rooms,ve(this._doc.settings),n.walls??[]);return mt(o.walls,e,r)?.wall.exterior??!1}groundView(){let e=this.paneView();if(!e)return alert(this.t("floor_start_view_need_pane")),null;let n=this.floor?.elevation??0;return e.target?{...e,target:{...e.target,y:qe(e.target.y+n)}}:e}paneView(){let n=this.renderRoot.querySelector("nf-view3d")?.currentView();if(!n)return null;let r=n.target;return{theta:qe(n.theta),phi:qe(n.phi),radius:qe(n.radius),...r?{target:{x:qe(r.x),y:qe(r.y),z:qe(r.z)}}:{}}}rememberFloorView(){let e=this.paneView();if(!e){alert(this.t("floor_start_view_need_pane"));return}this.updateFloor({start_view:e})}rememberRoomView(){let e=this.paneView();if(!e){alert(this.t("room_start_view_need_pane"));return}this.updateRoom({start_view:e})}storedPictures(){let e=[];for(let n of this._doc.floors)for(let r of n.furniture)for(let o of r.pictures??[])o.image&&!/^https?:\/\//.test(o.image)&&!o.image.startsWith("camera:")&&!e.includes(o.image)&&e.push(o.image);return e}static styles=[Ce,it,Wb]};customElements.get("nf-editor")||customElements.define("nf-editor",gu);export{gu as NfEditor};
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
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
lit-html/async-directive.js:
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

lit-html/directive-helpers.js:
lit-html/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
