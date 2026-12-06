/*! NextFloor, MIT licence. Includes three.js (MIT) and Lit (BSD-3-Clause); see LICENSE and THIRD_PARTY_NOTICES.md */
var k={ca:"6e08c894e522",cs:"8090e281e934",da:"0fe66a82bf2a",es:"ffa52abfeac5",fi:"9a17bc084f56",fr:"e4524f89d564",hu:"27ba348531dc",it:"a76cd7e13db0",nb:"c5ea24fb9ef6",nl:"824ac8027654",pl:"63162a47eab5",pt:"b5519898238b",ro:"e3cb5f449f0f",sk:"320611594db0",sl:"8071691ceda3",sv:"227ecd9afe17",tr:"7c83ce1c3372","zh-tw":"2aab5ac671a2",zh:"02ee0d4331e9"};Array.prototype.at||Object.defineProperty(Array.prototype,"at",{configurable:!0,writable:!0,value:function(e){let t=Math.trunc(e)||0;return this[t<0?this.length+t:t]}});typeof globalThis.structuredClone!="function"&&(globalThis.structuredClone=i=>i===void 0?i:JSON.parse(JSON.stringify(i)));var sr=globalThis,ar=sr.ShadowRoot&&(sr.ShadyCSS===void 0||sr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ko=Symbol(),ql=new WeakMap,ni=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Ko)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ar&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ql.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ql.set(t,e))}return e}toString(){return this.cssText}},Kl=i=>new ni(typeof i=="string"?i:i+"",void 0,Ko),fe=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((n,r,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[o+1],i[0]);return new ni(t,i,Ko)},Xl=(i,e)=>{if(ar)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),r=sr.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=t.cssText,i.appendChild(n)}},Xo=ar?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return Kl(t)})(i):i;var{is:hm,defineProperty:fm,getOwnPropertyDescriptor:pm,getOwnPropertyNames:mm,getOwnPropertySymbols:gm,getPrototypeOf:_m}=Object,lr=globalThis,Yl=lr.trustedTypes,bm=Yl?Yl.emptyScript:"",ym=lr.reactiveElementPolyfillSupport,ii=(i,e)=>i,Yo={toAttribute(i,e){switch(e){case Boolean:i=i?bm:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},jl=(i,e)=>!hm(i,e),Zl={attribute:!0,type:String,converter:Yo,reflect:!1,useDefault:!1,hasChanged:jl};Symbol.metadata??=Symbol("metadata"),lr.litPropertyMetadata??=new WeakMap;var ut=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Zl){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&fm(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:o}=pm(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:r,set(s){let a=r?.call(this);o?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Zl}static _$Ei(){if(this.hasOwnProperty(ii("elementProperties")))return;let e=_m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ii("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ii("properties"))){let t=this.properties,n=[...mm(t),...gm(t)];for(let r of n)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,r]of t)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let r=this._$Eu(t,n);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)t.unshift(Xo(r))}else e!==void 0&&t.push(Xo(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Xl(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:Yo).toAttribute(t,n.type);this._$Em=e,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let o=n.getPropertyOptions(r),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Yo;this._$Em=r;let a=s.fromAttribute(t,o.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,o){if(e!==void 0){let s=this.constructor;if(r===!1&&(o=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??jl)(o,t)||n.useDefault&&n.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:o},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),o!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,o]of n){let{wrapped:s}=o,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,o,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ut.elementStyles=[],ut.shadowRootOptions={mode:"open"},ut[ii("elementProperties")]=new Map,ut[ii("finalized")]=new Map,ym?.({ReactiveElement:ut}),(lr.reactiveElementVersions??=[]).push("2.1.2");var ns=globalThis,Jl=i=>i,cr=ns.trustedTypes,Ql=cr?cr.createPolicy("lit-html",{createHTML:i=>i}):void 0,oc="$lit$",Rt=`lit$${Math.random().toFixed(9).slice(2)}$`,sc="?"+Rt,vm=`<${sc}>`,Xt=document,oi=()=>Xt.createComment(""),si=i=>i===null||typeof i!="object"&&typeof i!="function",is=Array.isArray,xm=i=>is(i)||typeof i?.[Symbol.iterator]=="function",Zo=`[ 	
\f\r]`,ri=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ec=/-->/g,tc=/>/g,qt=RegExp(`>|${Zo}(?:([^\\s"'>=/]+)(${Zo}*=${Zo}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),nc=/'/g,ic=/"/g,ac=/^(?:script|style|textarea|title)$/i,rs=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),m=rs(1),be=rs(2),RS=rs(3),dt=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),rc=new WeakMap,Kt=Xt.createTreeWalker(Xt,129);function lc(i,e){if(!is(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ql!==void 0?Ql.createHTML(e):e}var wm=(i,e)=>{let t=i.length-1,n=[],r,o=e===2?"<svg>":e===3?"<math>":"",s=ri;for(let a=0;a<t;a++){let l=i[a],c,u,d=-1,p=0;for(;p<l.length&&(s.lastIndex=p,u=s.exec(l),u!==null);)p=s.lastIndex,s===ri?u[1]==="!--"?s=ec:u[1]!==void 0?s=tc:u[2]!==void 0?(ac.test(u[2])&&(r=RegExp("</"+u[2],"g")),s=qt):u[3]!==void 0&&(s=qt):s===qt?u[0]===">"?(s=r??ri,d=-1):u[1]===void 0?d=-2:(d=s.lastIndex-u[2].length,c=u[1],s=u[3]===void 0?qt:u[3]==='"'?ic:nc):s===ic||s===nc?s=qt:s===ec||s===tc?s=ri:(s=qt,r=void 0);let f=s===qt&&i[a+1].startsWith("/>")?" ":"";o+=s===ri?l+vm:d>=0?(n.push(c),l.slice(0,d)+oc+l.slice(d)+Rt+f):l+Rt+(d===-2?a:f)}return[lc(i,o+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},ai=class i{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let o=0,s=0,a=e.length-1,l=this.parts,[c,u]=wm(e,t);if(this.el=i.createElement(c,n),Kt.currentNode=this.el.content,t===2||t===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=Kt.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(oc)){let p=u[s++],f=r.getAttribute(d).split(Rt),h=/([.?@])?(.*)/.exec(p);l.push({type:1,index:o,name:h[2],strings:f,ctor:h[1]==="."?Jo:h[1]==="?"?Qo:h[1]==="@"?es:vn}),r.removeAttribute(d)}else d.startsWith(Rt)&&(l.push({type:6,index:o}),r.removeAttribute(d));if(ac.test(r.tagName)){let d=r.textContent.split(Rt),p=d.length-1;if(p>0){r.textContent=cr?cr.emptyScript:"";for(let f=0;f<p;f++)r.append(d[f],oi()),Kt.nextNode(),l.push({type:2,index:++o});r.append(d[p],oi())}}}else if(r.nodeType===8)if(r.data===sc)l.push({type:2,index:o});else{let d=-1;for(;(d=r.data.indexOf(Rt,d+1))!==-1;)l.push({type:7,index:o}),d+=Rt.length-1}o++}}static createElement(e,t){let n=Xt.createElement("template");return n.innerHTML=e,n}};function yn(i,e,t=i,n){if(e===dt)return e;let r=n!==void 0?t._$Co?.[n]:t._$Cl,o=si(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(i),r._$AT(i,t,n)),n!==void 0?(t._$Co??=[])[n]=r:t._$Cl=r),r!==void 0&&(e=yn(i,r._$AS(i,e.values),r,n)),e}var jo=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Xt).importNode(t,!0);Kt.currentNode=r;let o=Kt.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new li(o,o.nextSibling,this,e):l.type===1?c=new l.ctor(o,l.name,l.strings,this,e):l.type===6&&(c=new ts(o,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(o=Kt.nextNode(),s++)}return Kt.currentNode=Xt,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},li=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=yn(this,e,t),si(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==dt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):xm(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&si(this._$AH)?this._$AA.nextSibling.data=e:this.T(Xt.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=ai.createElement(lc(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let o=new jo(r,this),s=o.u(this.options);o.p(t),this.T(s),this._$AH=o}}_$AC(e){let t=rc.get(e.strings);return t===void 0&&rc.set(e.strings,t=new ai(e)),t}k(e){is(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,r=0;for(let o of e)r===t.length?t.push(n=new i(this.O(oi()),this.O(oi()),this,this.options)):n=t[r],n._$AI(o),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=Jl(e).nextSibling;Jl(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},vn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,o){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=b}_$AI(e,t=this,n,r){let o=this.strings,s=!1;if(o===void 0)e=yn(this,e,t,0),s=!si(e)||e!==this._$AH&&e!==dt,s&&(this._$AH=e);else{let a=e,l,c;for(e=o[0],l=0;l<o.length-1;l++)c=yn(this,a[n+l],t,l),c===dt&&(c=this._$AH[l]),s||=!si(c)||c!==this._$AH[l],c===b?e=b:e!==b&&(e+=(c??"")+o[l+1]),this._$AH[l]=c}s&&!r&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Jo=class extends vn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},Qo=class extends vn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},es=class extends vn{constructor(e,t,n,r,o){super(e,t,n,r,o),this.type=5}_$AI(e,t=this){if((e=yn(this,e,t,0)??b)===dt)return;let n=this._$AH,r=e===b&&n!==b||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,o=e!==b&&(n===b||r);r&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ts=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){yn(this,e)}};var Sm=ns.litHtmlPolyfillSupport;Sm?.(ai,li),(ns.litHtmlVersions??=[]).push("3.3.3");var cc=(i,e,t)=>{let n=t?.renderBefore??e,r=n._$litPart$;if(r===void 0){let o=t?.renderBefore??null;n._$litPart$=r=new li(e.insertBefore(oi(),o),o,void 0,t??{})}return r._$AI(i),r};var os=globalThis,Ae=class extends ut{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=cc(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return dt}};Ae._$litElement$=!0,Ae.finalized=!0,os.litElementHydrateSupport?.({LitElement:Ae});var Mm=os.litElementPolyfillSupport;Mm?.({LitElement:Ae});(os.litElementVersions??=[]).push("4.2.2");var Yt=Math.PI/180;function Zt(i,e,t){let n=i.getTime()/864e5-10957.5,r=(357.529+.98560028*n)*Yt,s=(280.459+.98564736*n+1.915*Math.sin(r)+.02*Math.sin(2*r))*Yt,a=(23.439-36e-8*n)*Yt,l=Math.atan2(Math.cos(a)*Math.sin(s),Math.cos(s)),c=Math.asin(Math.sin(a)*Math.sin(s)),d=(((18.697374558+24.06570982441908*n)%24+24)%24*15+t)*Yt-l,p=e*Yt,f=Math.asin(Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(d)),h=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(p)-Math.tan(c)*Math.cos(p))/Yt+180;return{elevation:f/Yt,azimuth:(h%360+360)%360}}function ss(i,e){let t=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(new Date(i)).map(n=>[n.type,Number(n.value)]));return Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute,t.second)}function xn(i,e,t=new Date){let[n,r]=[Math.floor(i),Math.round(i%1*60)];if(e)try{let s=new Date(ss(t.getTime(),e)),a=Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate(),n,r),l=a-(ss(a,e)-a);return l=a-(ss(l,e)-l),new Date(l)}catch{}let o=new Date(t);return o.setHours(n,r,0,0),o}var uc;function ur(){let i=new URL("./nextfloor-card-editor.js?v=8662aa82c7c3",new URL(import.meta.url)).href;return uc??=import(i),uc}var ci=(i,e,t={})=>i.callWS({type:`nextfloor/${e}`,...t}),dc=i=>ci(i,"building/get");async function hc(i,e){return(await ci(i,"building/save",{building:e})).revision}function fc(i,e){return i.connection.subscribeMessage(t=>e(t.revision),{type:"nextfloor/building/subscribe"})}async function pc(i,e){return(await ci(i,"image/get",{image_id:e})).data}async function mc(i,e){await ci(i,"note/done",{note_id:e})}async function gc(i){return(await ci(i,"packs/list")).packs}var km=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function _c(i){let e=i instanceof Uint8Array?i:new Uint8Array(i),t=e.length*8,n=new Uint8Array(e.length+9+63>>6<<6);n.set(e),n[e.length]=128;let r=new DataView(n.buffer);r.setUint32(n.length-8,Math.floor(t/4294967296)),r.setUint32(n.length-4,t>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),s=new Uint32Array(64),a=(l,c)=>l>>>c|l<<32-c;for(let l=0;l<n.length;l+=64){for(let y=0;y<16;y++)s[y]=r.getUint32(l+y*4);for(let y=16;y<64;y++){let w=a(s[y-15],7)^a(s[y-15],18)^s[y-15]>>>3,S=a(s[y-2],17)^a(s[y-2],19)^s[y-2]>>>10;s[y]=s[y-16]+w+s[y-7]+S>>>0}let[c,u,d,p,f,h,_,g]=o;for(let y=0;y<64;y++){let w=g+(a(f,6)^a(f,11)^a(f,25))+(f&h^~f&_)+km[y]+s[y]>>>0,S=(a(c,2)^a(c,13)^a(c,22))+(c&u^c&d^u&d)>>>0;[g,_,h,f,p,d,u,c]=[_,h,f,p+w>>>0,d,u,c,w+S>>>0]}o[0]+=c,o[1]+=u,o[2]+=d,o[3]+=p,o[4]+=f,o[5]+=h,o[6]+=_,o[7]+=g}return[...o].map(l=>l.toString(16).padStart(8,"0")).join("")}var bc=i=>i.trim().replace(/^\/local\/www\//i,"/local/"),yc=i=>/^(https:\/\/|\/local\/|\/hacsfiles\/)\S+\.m?js(\?\S*)?$/i.test(i.trim());var Am=globalThis,vc=Am.__nextfloorPluginStore??={plugins:new Map,listeners:new Set},fr=vc.plugins,as=vc.listeners,Em=new Set(["none","rainbow","pulse","flicker"]),Tm=5;function wn(i,e){i.errors.length<Tm&&i.errors.push(e instanceof Error?e.message:String(e))}function Rm(){for(let i of as)i()}function Sn(i){return as.add(i),()=>as.delete(i)}function ls(i,e=""){if(!i||typeof i!="object")throw new Error("register() needs a plugin object");if(typeof i.id!="string"||!/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(i.id))throw new Error("plugin id must be 1\u201364 letters, digits, '.', '_' or '-'");if(i.apiVersion!==1)throw new Error(`plugin "${i.id}" wants API ${String(i.apiVersion)}, NextFloor offers ${1}`);for(let t of Object.keys(i.lightAnimations??{})){if(Em.has(t))throw new Error(`plugin "${i.id}": light animation "${t}" is built in`);if(typeof i.lightAnimations?.[t]!="function")throw new Error(`plugin "${i.id}": light animation "${t}" is not a function`)}for(let t of i.devices??[]){if(typeof t?.match!="function")throw new Error(`plugin "${i.id}": every device extension needs match()`);for(let n of["floorWedge","tap","watch"])if(t[n]!==void 0&&typeof t[n]!="function")throw new Error(`plugin "${i.id}": ${n} must be a function`);for(let n of t.settings??[]){if(!n||typeof n.key!="string"||!/^\w{1,32}$/.test(n.key))throw new Error(`plugin "${i.id}": a setting needs a key of 1\u201332 letters, digits or "_"`);if(!["number","select","boolean","entity"].includes(n.type))throw new Error(`plugin "${i.id}": setting "${n.key}" has an unknown type`)}}for(let t of i.roomSections??[])if(typeof t?.render!="function"||typeof t.id!="string")throw new Error(`plugin "${i.id}": every room section needs id and render()`);fr.set(i.id,{plugin:i,status:{id:i.id,name:i.name||i.id,version:i.version||"",source:e,errors:[]}}),Rm()}function Cm(i){for(let{plugin:e,status:t}of fr.values()){let n=e.lightAnimations?.[i];if(n)return{fn:n,status:t}}return null}var xc=i=>Cm(i)!==null;function*ui(i,e){for(let{plugin:t,status:n}of fr.values())for(let r of t.devices??[]){let o=!1;try{o=r.match(i,e)}catch(s){wn(n,s)}o&&(yield{device:r,status:n})}}function Mn(i,e){for(let{device:t}of ui(i,e))return t.kind??"sensor";return null}function wc(i,e){let t=null;for(let{device:n,status:r}of ui(i.entityId,i.state))if(n.marker)try{let o=n.marker({...i,settings:pr(n.settings,e?.[r.id])});if(!o)continue;t={...t??{}},typeof o.icon=="string"&&o.icon&&(t.icon=o.icon),typeof o.text=="string"&&(t.text=o.text.slice(0,60)),typeof o.active=="boolean"&&(t.active=o.active)}catch(o){wn(r,o)}return t}function Sc(i,e){let t=[];for(let{device:n,status:r}of ui(i.entityId,i.state))if(n.watch)try{let o=n.watch({...i,settings:pr(n.settings,e?.[r.id])});Array.isArray(o)&&t.push(...o.filter(s=>typeof s=="string").slice(0,20))}catch(o){wn(r,o)}return t}function pr(i,e){let t={};for(let n of i??[]){let r=e?.[n.key],o=n.type==="number"?typeof r=="number"&&Number.isFinite(r):n.type==="boolean"?typeof r=="boolean":n.type==="entity"?typeof r=="string"&&/^([a-z_]+\.\w+)?$/.test(r)&&(!n.domains?.length||r===""||n.domains.includes(r.split(".")[0])):typeof r=="string"&&(n.options??[]).some(([s])=>s===r);t[n.key]=o?r:n.default}return t}var Pm=i=>{let e=typeof i=="string"?/^#([0-9a-f]{6})$/i.exec(i.trim()):null;if(!e)return null;let t=Number.parseInt(e[1],16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},dr=(i,e,t,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(n,Math.max(t,i)):e;function Mc(i,e,t){for(let{device:n,status:r}of ui(i.entityId,i.state))if(n.floorWedge)try{let o=n.floorWedge({...i,placement:e,settings:pr(n.settings,t?.[r.id])});if(!o)continue;let s=dr(o.reach,0,0,30);if(s<=0)continue;return{angle:dr(o.angle,90,1,360),reach:s,near:dr(o.near,0,0,s),color:Pm(o.color)??[.04,.22,.28],opacity:dr(o.opacity,.6,0,1),through:o.tapThrough===!0}}catch(o){wn(r,o)}return null}function kc(i,e,t,n){for(let{device:r,status:o}of ui(i.entityId,i.state))if(r.tap)try{if(r.tap({...i,...n,placement:e,settings:pr(r.settings,t?.[o.id])})===!0)return!0}catch(s){wn(o,s)}return!1}function Ac(i){let e=[];for(let{plugin:t,status:n}of fr.values())for(let r of t.roomSections??[])try{let o=r.render(i);if(o==null||o===""||typeof o!="string"&&!(o instanceof Node))continue;e.push({key:`${t.id}/${r.id}`,title:n.name,content:o})}catch(o){wn(n,o)}return e}var cs=new Map,us="";function ds(){let i=globalThis;if(i.NextFloor)return;i.NextFloor={apiVersion:1,register:t=>ls(t,us)};let e=i.__nextfloorPlugins??[];i.__nextfloorPlugins=[];for(let t of e)try{ls(t)}catch(n){console.warn("NextFloor: plugin rejected",n)}}var Im=i=>[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,"0")).join("");async function Dm(i,e=(...t)=>fetch(...t)){if(!i.sha256)return{url:i.url};let t=globalThis.crypto?.subtle,n=await e(i.url,{cache:"no-store"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let r=await n.arrayBuffer();if((t?Im(await t.digest("SHA-256",r)):_c(r))!==i.sha256.toLowerCase())throw new Error("checksum mismatch: the file is not the one that was reviewed");let s=URL.createObjectURL(new Blob([r],{type:"text/javascript"}));return{url:s,revoke:()=>URL.revokeObjectURL(s)}}async function hs(i,e=n=>import(n),t){ds();for(let n of i??[]){if(!n.enabled||cs.has(n.url))continue;if(!yc(n.url)){cs.set(n.url,{url:n.url,state:"error",error:"not allowed: use /local/\u2026, /hacsfiles/\u2026 or https://\u2026"});continue}let r={url:n.url,state:"loading"};cs.set(n.url,r);let o;try{o=await Dm({...n,url:bc(n.url)},t),us=n.url,await e(o.url),r.state="loaded"}catch(s){r.state="error",r.error=s instanceof Error?s.message:String(s),console.warn(`NextFloor: plugin ${n.url} failed to load`,s)}finally{us="",o?.revoke?.()}}}var Ec=[],mr=new Map,Tc=0,Rc=(i,e)=>`pack:${i}:${e}`,fs=i=>i.startsWith("pack:");function Cc(i){Ec=i,mr=new Map;for(let e of i)for(let t of e.items)mr.set(Rc(e.id,t.id),t);Tc+=1}var ps=()=>Ec,gr=()=>Tc,Fm={};function re(i){if(!fs(i))return;let e=mr.get(i);if(e)return e;let[,t,...n]=i.split(":"),r=Fm[t];return r?mr.get(Rc(r,n.join(":"))):void 0}var _r=i=>!!i?.parts.some(e=>e.move);function Pc(i,e){if(e===null)return Math.min(1,Math.max(0,i.cover_rest??1));let t=Math.min(1,Math.max(0,e/100));return i.cover==="extends"?t:1-t}var Ic=i=>re(i)?.parts.find(e=>e.screen);var Dc=i=>!!re(i)?.climate;function Fc(i,e){return i.name[e.split("-")[0]]??i.name.en??Object.values(i.name)[0]??i.id}function Se(i,e){return e.mount_y!=null?e.mount_y:Nm(i,e)+(Lm(e)?0:vr(i,e.x,e.z))}var Lm=i=>i.type==="led_strip"||re(i.type)?.mount==="ceiling";function Nm(i,e){if(e.type==="lamp_wall")return Lc;if(e.type==="led_strip")return Math.max(0,Ze(i,e.x,e.z)-.04-Math.max(.02,e.h));let t=re(e.type);if(!t)return yr(e);switch(t.mount){case"surface":return wr(i,e.x,e.z);case"wall":return t.wall_y??1;case"ceiling":return Math.max(0,xr(i,e)-e.h);default:return 0}}function br(i){if(i==="plant")return"plant";let e=re(i);return e?e.household?e.household:/monstera|plant|herb_garden|flower_pots|bonsai|ficus|cactus|kaktus/.test(e.id)?"plant":null:null}var zc={lawn:.012,terrace:.12,path:.02,driveway:.02,pool:-.25,bed:.15,wild:.03,hedge:1.2,fence:1,pergola:2.2};function Bc(i){return i==="hedge"||i==="fence"||i==="pergola"}function Uc(i,e,t){let n=i.slope??0;if(!n||i.type==="pool")return 0;let r=i.slope_dir??"x",o=(c,u)=>r==="x"?c:r==="-x"?-c:r==="z"?u:-u,s=1/0,a=-1/0;for(let[c,u]of i.points){let d=o(c,u);s=Math.min(s,d),a=Math.max(a,d)}if(a-s<1e-6)return 0;let l=Math.min(1,Math.max(0,(o(e,t)-s)/(a-s)));return n*l}function Sr(i,e,t,n){return di(i)+(e.offset??0)+zc[e.type]-Uc(e,t,n)}function di(i){return i.elevation>.3?0:-.2}function hi(i,e,t){let n=(i.outdoor??[]).filter(o=>!Bc(o.type)&&o.type!=="pool"&&$([e,t],o.points)),r=[...n].reverse().find(o=>o.cut)??n[0];return r?Sr(i,r,e,t):di(i)}var ms=i=>`pipe:${i}`;var zm={meter:null,grid:null,grid_invert:!1,solar:null,battery:null,battery_invert:!1,battery_soc:null,consumption:null,tariff:null};var Hc={type:"none",pitch:35,overhang:.4};var Bm={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...Hc}};function Um(i,e,t){return{id:i,name:e,elevation:t,height:2.5,cut_height:1.15,rooms:[],openings:[],furniture:[],placements:[],background:null,outdoor:[],walls:[],ha_floor:null}}var $c=new Set(["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","ceiling_fan","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]),Lc=1.75;function Vc(i){return Vm.has(i.type)||["stairwell","parking"].includes(i.type)?!1:re(i.type)?.mount!=="ceiling"}function fi(i){return $c.has(i)||!!re(i)?.light}var Hm=new Set(["nas","router","server_rack","tower_pc","inverter","wallbox","home_battery","pellet_boiler","game_console","mower_robot","treadmill","bike_trainer","wine_fridge","display_cabinet"]);function Mr(i){let e=i.split(":").slice(2).join(":");return Hm.has(e)&&!!re(i)}var $m=new Set(["table","table_round","coffee_table","desk","nightstand","sideboard","dresser","kitchen","island","worktop","tv_board","dishwasher","washer","dryer"]);function yr(i){switch(i.type){case"home_battery":return i.variant==="wall"?.5:0;case"kitchen_wall":return 1.45;case"tv_wall":return Math.max(0,1.3-i.h/2);case"radiator":return .12;case"inverter":return 1.1;case"wallbox":return 1;case"meter":return .4;default:return 0}}var Vm=new Set(["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","ceiling_fan"]);function Wc(i,e){return i.filter(t=>t.elevation<e.elevation).flatMap(t=>t.rooms.filter(n=>n.points.length>=3&&n.ceiling!=null&&n.ceiling>t.height+.005&&t.elevation+n.ceiling>e.elevation+.05)).map(t=>t.points)}var pi=i=>i?.floor_offset&&Number.isFinite(i.floor_offset)?i.floor_offset:0;function vr(i,e,t){let n=i.rooms.find(r=>r.points.length>=3&&r.floor_offset&&$([e,t],r.points));return pi(n)}function Ze(i,e,t){let n=i.rooms.find(r=>r.points.length>=3&&$([e,t],r.points));return n?.ceiling!=null&&n.ceiling>0?n.ceiling:i.height}var xr=(i,e)=>e.ceiling_y!=null&&e.ceiling_y>0?e.ceiling_y:Ze(i,e.x,e.z);function wr(i,e,t){let n=0;for(let r of i.furniture)!($m.has(r.type)||re(r.type)?.surface)||!$([e,t],jt(r))||(n=Math.max(n,r.h));return n}var Om=new Set([...$c,"radiator","robot_vacuum","inverter","home_battery","wallbox","meter","tv_board","tv_wall","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]),Nc={sofa:[2.2,.9,.82],armchair:[.85,.85,.8],table:[1.6,.9,.75],chair:[.46,.5,.9],bed:[1.6,2.05,.9],nightstand:[.45,.4,.5],wardrobe:[1.8,.6,2.1],shelf:[.9,.35,1.9],kitchen:[2.4,.62,.92],worktop:[1.2,.62,.91],inverter:[.5,.2,.65],home_battery:[.6,.25,1.1],wallbox:[.3,.15,.42],meter:[.55,.21,1.1],grid_point:[.4,.22,.6],fridge:[.6,.65,1.8],fridge_smart:[.91,.73,1.78],stairwell:[1,2.6,.02],stove:[.6,.62,.92],sink:[.9,.62,.92],bathtub:[1.7,.75,.58],shower:[.9,.9,2],wc:[.38,.6,.8],washbasin:[.6,.46,.85],desk:[1.4,.7,.75],tv_board:[1.8,.42,.5],plant:[.45,.45,1.1],rug:[2,1.4,.01],stairs:[1,3.2,2.75],stool:[.55,.55,.42],lamp_ceiling:[.4,.4,.08],lamp_downlight:[.1,.1,.02],lamp_spot:[.1,.1,.14],lamp_panel:[.6,.6,.03],lamp_uplight:[.35,.35,1.8],lamp_bollard:[.16,.16,.8],lamp_garden:[.12,.12,.3],radiator:[1,.1,.6],robot_vacuum:[.36,.5,.1],parking:[2.6,5.2,.02],lamp_pendant:[.4,.4,.8],ceiling_fan:[1.32,1.32,.32],lamp_floor:[.4,.4,1.7],lamp_table:[.28,.28,.45],lamp_wall:[.22,.12,.2],led_strip:[2,.04,.03],coffee_table:[1.1,.6,.42],tv_wall:[1.3,.08,.75],sideboard:[1.6,.45,.8],table_round:[1.1,1.1,.75],bench:[1.4,.45,.85],corner_bench:[2,1.6,.9],bar_stool:[.42,.42,.75],kitchen_wall:[.8,.35,.7],kitchen_tall:[.6,.62,2.1],island:[1.8,.9,.92],dishwasher:[.6,.62,.92],bunk_bed:[1,2.05,1.65],dresser:[1,.5,.9],washer:[.6,.6,.85],dryer:[.6,.6,.85],office_chair:[.65,.65,1.1],tall_cabinet:[.6,.6,2.1],coat_rack:[1,.35,1.9]};function gs(i){i.energy={...zm,...i.energy??{}},i.presence=i.presence??[],i.version=1,i.settings={...Bm,...i.settings,roof:{...Hc,...i.settings?.roof??{}}};for(let e of i.settings.roof.sections??[])Array.isArray(e.overhang_sides)&&(e.overhang_sides=null);i.floors.forEach((e,t)=>{let n=Um(e.id,e.name??`Floor ${t+1}`,e.elevation??t*2.8);for(let r of Object.keys(n))e[r]===void 0&&(e[r]=n[r])});for(let e of i.floors){e.outdoor=e.outdoor??[],e.walls=e.walls??[],e.rooms=e.rooms.map(n=>({...n,name:n.name??"",area_id:n.area_id??null,floor_material:n.floor_material??"wood",panel:n.panel??[]})),e.ha_floor=e.ha_floor??null,e.placements=e.placements.map(n=>({...n,mount:n.mount??null,rotation:n.rotation??0})),e.furniture=e.furniture.map(n=>({...n,entity:n.entity??null,power:n.power??null}));let t=e.placements.filter(n=>n.entity_id.startsWith("light."));if(t.length){let n={ceiling:"lamp_ceiling",floor:"lamp_floor",table:"lamp_table",wall:"lamp_wall"};for(let r of t){let o=n[r.mount??"ceiling"],[s,a,l]=Nc[o],c=`lamp_${r.entity_id.slice(6).replace(/[^A-Za-z0-9_\-.]/g,"_")}`.slice(0,54),u=c,d=1;for(;e.furniture.some(p=>p.id===u);)u=`${c}_${d++}`;e.furniture.push({id:u,type:o,x:r.x,z:r.z,rotation:0,w:s,d:a,h:l,variant:null,entity:r.entity_id,power:null,animations_enabled:r.animations_enabled,effect_animations:structuredClone(r.effect_animations)})}e.placements=e.placements.filter(r=>!r.entity_id.startsWith("light."))}e.openings=e.openings.map(n=>({...n,type:["door","window","garage"].includes(n.type)?n.type:"door",edge:Number.isInteger(n.edge)?n.edge:0,offset:Number.isFinite(n.offset)?n.offset:.5,width:Number.isFinite(n.width)&&n.width>0?n.width:n.type==="garage"?2.5:n.type==="window"?1.2:.9,height:Number.isFinite(n.height)&&n.height>0?n.height:n.type==="window"?1.3:n.type==="garage"?2.1:2.05,sill:Number.isFinite(n.sill)?n.sill:n.type==="window"?.9:0,hinge:n.hinge??"left",leaves:n.leaves??1,swing:n.swing??"in",style:n.style??null,cover:n.cover??null,contact:n.contact??null,contact2:n.contact2??null,tilt:n.tilt??null}))}return Wm(i),i}function Wm(i){let e=(r,o,s=new Set)=>{for(let a of r)(typeof a.id!="string"||!a.id||s.has(a.id))&&(a.id=Oc(o)),s.add(a.id)};e(i.floors,"floor");let t=new Set,n=new Set;for(let r of i.floors){for(let o of r.rooms)(typeof o.id!="string"||!o.id)&&(o.id=Oc("room"));for(let o of r.rooms){if(!n.has(o.id))continue;let s=`${o.id}_${r.id}`;for(let a=2;n.has(s)||r.rooms.some(l=>l.id===s);a++)s=`${o.id}_${r.id}_${a}`;for(let a of r.openings)a.room_id===o.id&&(a.room_id=s);o.id=s}for(let o of r.rooms)n.add(o.id);e(r.openings,"op",t),e(r.furniture,"furn"),e(r.outdoor,"out")}}function Oc(i){return`${i}_${Math.random().toString(36).slice(2,10)}`}function Ct(i){let e=0;for(let t=0;t<i.length;t++){let[n,r]=i[t],[o,s]=i[(t+1)%i.length];e+=n*s-o*r}return e/2}function kn(i){return Math.abs(Ct(i))}function Pt(i){let e=Ct(i);if(Math.abs(e)<1e-9){let r=i.length||1;return[i.reduce((o,s)=>o+s[0],0)/r,i.reduce((o,s)=>o+s[1],0)/r]}let t=0,n=0;for(let r=0;r<i.length;r++){let[o,s]=i[r],[a,l]=i[(r+1)%i.length],c=o*l-a*s;t+=(o+a)*c,n+=(s+l)*c}return[t/(6*e),n/(6*e)]}function jt(i){let e=i.rotation*Math.PI/180,t=Math.cos(e),n=Math.sin(e),r=i.w/2,o=i.d/2;return[[-r,-o],[r,-o],[r,o],[-r,o]].map(([s,a])=>[i.x+s*t-a*n,i.z+s*n+a*t])}function $(i,e){let t=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let[o,s]=e[n],[a,l]=e[r];s>i[1]!=l>i[1]&&i[0]<(a-o)*(i[1]-s)/(l-s)+o&&(t=!t)}return t}var Gc={lamp_ceiling:"ceiling",lamp_downlight:"downlight",lamp_spot:"spot",lamp_panel:"panel",lamp_uplight:"uplight",lamp_bollard:"bollard",lamp_garden:"garden",lamp_pendant:"pendant",ceiling_fan:"fan",lamp_floor:"floor",lamp_table:"table",lamp_wall:"wall",led_strip:"strip"};var Gm=700,bs="nextfloor.unsaved",An="0.36.1";function qm(){try{let i=localStorage.getItem(bs);return i?JSON.parse(i):null}catch{return null}}function _s(i){try{i?localStorage.setItem(bs,JSON.stringify(i)):localStorage.removeItem(bs)}catch{}}var qc=i=>i&&typeof i=="object"&&"message"in i?String(i.message):String(i);function Km(i,e){let t=o=>o.split(/[.-]/).map(s=>Number.parseInt(s,10)||0),[n,r]=[t(i),t(e)];for(let o=0;o<Math.max(n.length,r.length);o++){let s=(n[o]??0)-(r[o]??0);if(s!==0)return s}return 0}var En=class{building=null;error=null;saveState="idle";saveError=null;backendVersion=null;draft=null;packs=[];host;stopPlugins=null;hass=null;connected=!1;revision=-1;connection=null;retryTimer;starting=null;onReady=()=>{this.start()};ownRevisions=new Set;stopListening=null;timer;waiting=null;inFlight=null;constructor(e){this.host=e,e.addController(this)}setHass(e){let t=this.hass===null,n=this.hass?.connection!==e.connection;this.hass=e,this.connected&&(this.watchConnection(),(t||n)&&this.start())}hostConnected(){this.connected=!0,this.stopPlugins=Sn(()=>this.host.requestUpdate()),this.watchConnection(),this.hass&&this.start()}hostDisconnected(){this.connected=!1,clearTimeout(this.retryTimer),this.retryTimer=void 0,this.connection?.removeEventListener?.("ready",this.onReady),this.connection=null,this.stopPlugins?.(),this.stopPlugins=null,this.flush(),this.stopListening?.().catch(()=>{}),this.stopListening=null}edit(e){this.building=e,hs(e.settings.plugins),this.waiting=e,clearTimeout(this.timer),this.timer=setTimeout(()=>{this.flush()},Gm),this.host.requestUpdate()}get frontendVersion(){return An}get versionGap(){let e=this.backendVersion;return!e||An==="dev"||e===An?null:Km(e,An)>0?"frontend":"backend"}get needsRestart(){return this.saveError&&/extra keys not allowed/i.test(this.saveError)?!0:!!this.backendVersion&&An!=="dev"&&this.backendVersion!==An}restoreDraft(){let e=this.draft;this.draft=null,e&&this.edit(gs(e.building))}discardDraft(){this.draft=null,_s(null),this.host.requestUpdate()}async flush(){clearTimeout(this.timer),this.inFlight&&await this.inFlight;let e=this.waiting,t=this.hass;!e||!t||(this.waiting=null,this.saveState="saving",this.host.requestUpdate(),this.inFlight=this.send(t,e),await this.inFlight,this.inFlight=null)}async send(e,t){try{let n=await hc(e,t);this.ownRevisions.add(n),this.revision=n,this.saveState=this.waiting?"saving":"saved",this.saveError=null,_s(null)}catch(n){this.saveState="error",this.saveError=qc(n),_s({building:t,savedAt:Date.now()})}this.host.requestUpdate()}watchConnection(){let e=this.hass?.connection??null;e!==this.connection&&(this.connection?.removeEventListener?.("ready",this.onReady),this.connection&&(this.stopListening?.().catch(()=>{}),this.stopListening=null),this.connection=e,e?.addEventListener?.("ready",this.onReady))}retry(){!this.connected||this.retryTimer!==void 0||(this.retryTimer=setTimeout(()=>{this.retryTimer=void 0,this.start()},5e3),this.retryTimer.unref?.())}start(){return this.starting?this.starting:(this.starting=this.connect().finally(()=>{this.starting=null}),this.starting)}async connect(){let e=this.hass;if(!(!e||!this.connected)){if(clearTimeout(this.retryTimer),this.retryTimer=void 0,this.waiting||this.inFlight){this.retry();return}if(await Promise.all([this.reloadPacks(),this.reload()]),!!this.connected){if(e.connection!==this.hass?.connection){this.retry();return}if(this.error&&this.retry(),!this.stopListening)try{let t=await fc(e,n=>{let r=this.ownRevisions.has(n)||n===this.revision,o=this.waiting!==null||this.inFlight!==null;!r&&!o&&this.reload()});!this.connected||e.connection!==this.hass?.connection?t().catch(()=>{}):this.stopListening=t}catch{this.retry()}}}}async reloadPacks(){if(this.hass){try{this.packs=await gc(this.hass)}catch{this.packs=[]}Cc(this.packs),this.host.requestUpdate()}}async reload(){let e=this.hass;if(e){try{let t=await dc(e);if(!this.connected||this.hass?.connection!==e.connection||this.waiting||this.inFlight)return;this.building=gs(t.building),hs(this.building.settings.plugins),this.backendVersion=t.version??null,this.revision=t.revision,this.error=null,this.draft===null&&!this.waiting&&(this.draft=qm())}catch(t){this.error=qc(t)}this.host.requestUpdate()}}};var ys=i=>i.slice(0,i.indexOf(".")),Xm={light:"light",switch:"switch",input_boolean:"switch",valve:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",event:"sensor",scene:"scene",script:"script"},V=i=>Xm[ys(i)]??null,vs=["light","cover","climate","media","switch","fan","lock","binary","sensor","scene","script"];function Kc(i,e=!1){if(e||i.startsWith("lamp:"))return"light";if(i.startsWith("tap:"))return"tap";if(i.startsWith("gang:"))return"switch";if(i==="grid")return"sensor";let t=V(i);return t&&t!=="scene"&&t!=="script"?t:"other"}var Xc=new Set(["light","switch","fan"]),Yc=i=>i!==null&&i!=="scene"&&i!=="script",q=i=>!i||i.state==="unavailable"||i.state==="unknown"&&!i.entity_id.startsWith("event."),Ym=new Set(["motion","occupancy","presence","moving"]),Zc=(i,e)=>e.startsWith("binary_sensor.")&&Ym.has(String(i?.states[e]?.attributes.device_class??"")),mi=i=>!!i&&i.entity_id.startsWith("cover.")&&i.state==="unknown"&&i.attributes.assumed_state===!0,kr=(i,e)=>i.filter(t=>(!q(t)||mi(t))&&!e?.has(t.entity_id)).map(t=>t.entity_id);function G(i,e,t){let n=String(i?.states[e]?.attributes.friendly_name??i?.entities?.[e]?.name??e);if(!t||n.length<=t.length+1||!n.toLowerCase().startsWith(`${t.toLowerCase()} `))return n;let r=n.slice(t.length+1);return r[0].toUpperCase()+r.slice(1)}var Zm=new Set(["running","printing","prepare","preparing","slicing","heating","busy","working","active","washing","rinsing","spinning","drying","cleaning","in_progress","in progress","on"]),Ar=i=>!!i&&i.entity_id.startsWith("sensor.")&&i.attributes.device_class==="enum";function pe(i){if(!i)return!1;if(i.entity_id.startsWith("vacuum."))return["cleaning","returning"].includes(i.state);if(i.entity_id.startsWith("valve."))return i.state==="open"||i.state==="opening";let e=V(i.entity_id);return e==="light"||e==="switch"||e==="fan"||e==="binary"?i.state==="on":e==="cover"?i.state==="open"||i.state==="opening":e==="climate"?["heating","cooling"].includes(String(i.attributes.hvac_action)):e==="media"?i.state==="playing":e==="lock"?i.state==="unlocked"||i.state==="open":e==="sensor"?Ar(i)&&Zm.has(i.state.toLowerCase()):!1}var jc=i=>Math.min(1,Math.max(0,i));function jm(i){let e=jc((i-2200)/4300),t=[1,.66,.26],n=[.78,.9,1];return[0,1,2].map(r=>t[r]+(n[r]-t[r])*e)}function rt(i,e){if(!i||i.state!=="on")return null;let t=e&&!["unavailable","unknown"].includes(e.state)?e.attributes:i.attributes,n=typeof t.brightness=="number"?.2+.8*Math.sqrt(jc(t.brightness/255)):1,r=t.rgb_color;return r&&!["color_temp","brightness","onoff"].includes(String(t.color_mode))?{color:[r[0]/255,r[1]/255,r[2]/255],level:n}:typeof t.color_temp_kelvin=="number"?{color:jm(t.color_temp_kelvin),level:n}:{color:[1,.71,.28],level:n}}function gi(i){if(!i)return!1;let e=i.entity_id.split(".")[0];return e==="sensor"?!1:e==="binary_sensor"?i.attributes.device_class==="light":!0}function Jc(i,e,t){let n=rt(i,t);if(n)return n;for(let r of e){let o=rt(r);if(o)return{color:o.color,level:o.level*.6}}return null}function Tn(i,e,t=null){if(i==="light"&&t==="floor")return 1.95;if(i==="light"&&t==="table")return 1.25;if(i==="light"&&t==="wall")return 1.95;switch(i){case"light":return Math.max(.5,e-.25);case"cover":return Math.min(2,e-.3);case"climate":return .6;case"media":return .9;case"binary":case"sensor":return 1.4;default:return 1.05}}var Me=i=>i.config?.unit_system?.temperature==="\xB0F"?"\xB0F":"\xB0C";function Er(i,e){return e==="\xB0F"?(i-32)*5/9:e==="K"?i-273.15:i}var ze=(i,e)=>Me(i)==="\xB0F"?e*9/5+32:e;var Jm=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure"]),Qm=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx"]),eg=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),tg=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function It(i,e){let t=i.entities?.[e];return t&&(t.area_id||(t.device_id?i.devices?.[t.device_id]?.area_id:null))||null}var eu=(i,e)=>{let t=i.entities?.[e];return!!(t?.hidden||t?.entity_category)},ng=(i,e)=>V(e)??Mn(e,i.states[e]);function Qc(i,e){let t=i.states[e];if(!t||eu(i,e))return!1;if(Mn(e,t)!==null)return!0;let n=V(e);if(!n)return!1;let r=t.attributes.device_class;return e.startsWith("event.")?!r||r==="button"||r==="doorbell":n==="sensor"?r?Jm.has(r):Qm.has(String(t.attributes.unit_of_measurement??"")):n==="binary"?r?eg.has(r):!!i.entities?.[e]?.area_id:!0}function ig(i,e){let t=i.states[e];return V(e)!=="sensor"||!t?.attributes.unit_of_measurement||eu(i,e)||tg.has(String(t.attributes.device_class??""))?!1:Number.isFinite(Number(t.state))||q(t)}var Rr=(i,e)=>e.startsWith("sensor.")&&i.states[e]?.attributes.device_class==="power",xs=null;Sn(()=>xs=null);function ws(i,e){let t=i.get(e);return t||i.set(e,t=[]),t}function rg(i){let e=new Map,t=new Map,n=new Map,r=new Map,o=[],s=u=>{(Qc(i,u)||ig(i,u))&&Yc(ng(i,u))&&o.push(u)};for(let[u,d]of Object.entries(i.entities??{})){let p=d.device_id;p&&d.area_id&&(r.get(p)??r.set(p,new Set).get(p)).add(d.area_id),p&&Rr(i,u)&&ws(t,p).push(u),p&&!d.hidden&&!d.entity_category&&(n.get(p)??n.set(p,new Set).get(p)).add(ys(u));let f=It(i,u);f===null?s(u):Qc(i,u)&&ws(e,f).push(u)}if(i.entities)for(let u of Object.keys(i.states))i.entities[u]||s(u);let a=vs.indexOf("binary")-.5,l=u=>{let d=V(u),p=d?vs.indexOf(d):a;return p>a&&Mn(u,i.states[u])!==null?a:p};o.sort((u,d)=>l(u)-l(d)||G(i,u).localeCompare(G(i,d)));for(let[u,d]of e){let p=i.areas?.[u]?.name;d.sort((f,h)=>l(f)-l(h)||G(i,f,p).localeCompare(G(i,h,p)))}let c=new Set;for(let[u,d]of r)d.size>1&&c.add(u);return{entities:i.entities,devices:i.devices,states:i.states,stateCount:Object.keys(i.states).length,byArea:e,powerByDevice:t,withoutArea:o,domainsByDevice:n,hubs:c}}function Cr(i){let e=xs;return e&&e.entities===i.entities&&e.devices===i.devices&&(e.states===i.states||(e.states=i.states,Object.keys(i.states).length===e.stateCount))?e:xs=rg(i)}function oe(i,e){let t=Tr(i,e.area_id);return e.sub_areas?.length?[...new Set([...t,...e.sub_areas.flatMap(n=>Tr(i,n))])]:t}function Tr(i,e){return!e||!i.entities?[]:Cr(i).byArea.get(e)??[]}var Ss=(i,e)=>!!i.entities&&Cr(i).hubs.has(e),Pr=(i,e)=>i.entities?Cr(i).powerByDevice.get(e)??[]:[];function Ms(i,e){let t=new Map;for(let r of e)ws(t,i.entities?.[r]?.device_id??`entity:${r}`).push(r);let n=new Map(e.map((r,o)=>[r,o]));return[...t.values()].map(r=>{let o=r.find(s=>!i.entities?.[s]?.name)??r[0];return{primary:o,others:r.filter(s=>s!==o)}}).sort((r,o)=>n.get(r.primary)-n.get(o.primary))}var Jt=(i,e)=>Ms(i,e).map(t=>t.primary),og={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide"},sg=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),ag=["vorlauf","r(\xFC|ue)cklauf","flow","return","d(\xFC|ue)se","nozzle","hotend","extruder","druckbett","heatbed","(^|[^a-z])bed($|[^a-z])","chamber","cpu","gpu","chip","soc","akku","batter","wasser","water","kessel","boiler","au(\xDF|ss)en","outdoor","outside","abgas","exhaust","sole","brine","verdampfer","kondensat","verdichter","compressor","motor","k(\xFC|ue)hl","freezer","fridge","gefrier"],lg=new RegExp(`(${ag.join("|")})`,"i");function cg(i,e){let t=i.entities?.[e]?.device_id,n=t&&!Ss(i,t)?Cr(i).domainsByDevice.get(t):void 0;return n&&[...n].some(r=>sg.has(r))?!1:!lg.test(`${e} ${i.states[e]?.attributes.friendly_name??""}`)}function Ir(i,e,t,n){let r=t.climate?.[n];if(r==="none")return[];if(r)return[r].flat().filter(c=>i.states[c]);let o=(e?.placements??[]).filter(c=>c.entity_id.startsWith("sensor.")),s=o.filter(c=>$([c.x,c.z],t.points)).map(c=>c.entity_id),a=new Set(o.filter(c=>!$([c.x,c.z],t.points)).map(c=>c.entity_id));return[...new Set([...oe(i,t).filter(c=>!a.has(c)),...s])].filter(c=>c.startsWith("sensor.")&&i.states[c]?.attributes.device_class===og[n]&&cg(i,c))}function _e(i,e,t,n){let r=Ir(i,e,t,n).map(a=>{let l=Number(i.states[a]?.state);return n==="temperature"?Er(l,i.states[a]?.attributes.unit_of_measurement):l}).filter(Number.isFinite);if(r.length)return r.reduce((a,l)=>a+l,0)/r.length;if(n==="co2"||t.climate?.[n]==="none")return null;let o=n==="temperature"?"current_temperature":"current_humidity",s=oe(i,t).filter(a=>a.startsWith("climate.")).map(a=>i.states[a]?.attributes[o]).filter(a=>typeof a=="number"&&Number.isFinite(a));return s.length?s.reduce((a,l)=>a+l,0)/s.length:null}var ug=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),dg=new Set(["garage","gate"]),hg=new Set(["window","opening"]);function _i(i,e,t=!1){let n=new Map;return i.forEach((r,o)=>{let s=t&&e.length===1?e[0]:e[o];s&&n.set(r.id,s)}),n}var tu=(i,e)=>i==="none"?null:i??e??null,Rn=i=>i&&i!=="none"?i:null;function nu(i,e,t){let n=i.leaves===2;return{cover:tu(i.cover,e),contact:i.sensor==="handle"&&i.contact==null?null:tu(i.contact,t),tilt:i.tilt==="none"?null:i.tilt,contact2:n?Rn(i.contact2):null,tilt2:n?Rn(i.tilt2):null,position:Rn(i.position),positionInverted:!!i.position_inverted,tiltAngle:Rn(i.tilt_angle),tiltMax:i.tilt_max??null,tiltOffset:i.tilt_offset??null,tiltInvert:!!i.tilt_invert,shut:!!i.shut,angled:i.type==="door"&&!!i.open_angle,lock:i.type==="door"?Rn(i.lock):null,cover2:i.type==="garage"?null:Rn(i.cover2)}}function bi(i,e){let t=new Map;for(let n of e){for(let r of n.rooms){let o=n.openings.filter(_=>_.room_id===r.id).sort((_,g)=>_.edge-g.edge||_.offset-g.offset);if(o.length===0)continue;let s=oe(i,r),a=_=>i.states[_]?.attributes.device_class,l=_=>s.filter(g=>V(g)==="binary"&&_(a(g)??"")),c=_=>o.filter(g=>g.type===_),u=_i(c("window"),s.filter(_=>V(_)==="cover"&&ug.has(a(_))),!0),d=_i(c("window"),l(_=>hg.has(_))),p=_i(c("door"),l(_=>_==="door")),f=_i(c("garage"),s.filter(_=>V(_)==="cover"&&dg.has(a(_)??""))),h=_i(c("garage"),l(_=>_==="garage_door"));for(let _ of o){let g=_.type==="window"?u:_.type==="garage"?f:null,y=_.type==="window"?d:_.type==="garage"?h:p;t.set(_.id,nu(_,g?.get(_.id),y.get(_.id)))}}for(let r of n.openings)!t.has(r.id)&&!n.rooms.some(o=>o.id===r.room_id)&&t.set(r.id,nu(r,void 0,void 0))}return t}var fg=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function Dr(i,e){let t=new Map(i);for(let n of e)for(let r of n.openings){if(!r.front||t.has(r.front))continue;let o=i.get(r.id);o!==void 0&&t.set(r.front,o)}return t}function pg(i){if(!i||q(i))return null;let e=i.attributes.window_state;for(let t of[typeof e=="string"?e:"",i.state]){let n=t.trim(),r=n&&fg.find(([o])=>o.test(n));if(r)return r[1]}return null}var mg=.5;function ru(i,e){let t=e?i.states[e]:void 0,n=t&&!q(t)?Number(t.state):NaN;if(!Number.isFinite(n))return null;let r=t.attributes.unit_of_measurement==="%"||n>1;return Math.min(1,Math.max(0,r?n/100:n))}function gg(i,e){let t=e?i.states[e]:void 0;if(!t||q(t))return e?0:null;let n=t.attributes.current_position;return typeof n=="number"?1-Math.min(100,Math.max(0,n))/100:t.state==="closed"?1:t.state==="opening"||t.state==="closing"?.5:0}function iu(i,e){let t=e?i.states[e]?.attributes.current_tilt_position:void 0;return typeof t=="number"?Math.min(100,Math.max(0,t))/100:null}var ou=i=>!!i&&!i.startsWith("cover.");function _g(i,e){let t=ru(i,e.position);if(t!==null)return e.positionInverted?t:1-t;if(ou(e.cover))return null;let n=e.cover?i.states[e.cover]:void 0;if(n&&!q(n)){let r=n.attributes.current_position;return typeof r=="number"?1-Math.min(100,Math.max(0,r))/100:n.state==="closed"?1:n.state==="opening"||n.state==="closing"?.5:0}return e.cover?0:null}function ks(i,e){let t=e?i.states[e]?.state:void 0;return t==="unlocked"||t==="open"||t==="opening"}function ht(i,e,t="window"){let n=d=>!!d&&i.states[d]?.state==="on",r=d=>!!d&&!!i.states[d]&&!q(i.states[d]),o=d=>d?pg(i.states[d]):null,s=_g(i,e);if(t==="door"){let d=o(e.contact);return{open:d===null?e.shut?0:e.angled?1:mg:d==="closed"?0:1,open2:o(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:s,sensed:d!==null||s!==null,unlocked:ks(i,e.lock),assumed:d===null}}if(t==="garage"){let d=s!==null||r(e.contact),p=ru(i,e.position)!==null||r(e.cover)&&!ou(e.cover),f=r(e.contact)?n(e.contact)?0:1:null;return{open:0,open2:0,tilt:0,tilt2:0,cover:(p?s:f??s)??1,sensed:d}}let a=n(e.tilt2)||o(e.tilt2)==="tilted"||o(e.contact2)==="tilted",l=n(e.tilt)||o(e.tilt)==="tilted"||o(e.contact)==="tilted",c=l?1:0,u=e.tiltAngle?Number(i.states[e.tiltAngle]?.state):NaN;if(Number.isFinite(u)){let d=(u-(e.tiltOffset??0))*(e.tiltInvert?-1:1);c=Math.min(1,Math.max(0,d/(e.tiltMax||15))),c<.08&&(c=0),l=c>0}return{open:o(e.contact)==="open"&&!l?1:0,open2:o(e.contact2)==="open"&&!a?1:0,tilt:c,tilt2:a?1:0,cover:s,sensed:r(e.contact)||r(e.tilt)||Number.isFinite(u),...e.cover2?{cover2:gg(i,e.cover2)}:{},...iu(i,e.cover)!==null?{slats:iu(i,e.cover)}:{}}}var su=/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,au=/(kühl|fridge|gefrier|freezer)/i,lu=/(spülmaschine|geschirrspül|dishwasher)/i,bg=/(kochfeld|herd|induktion|cooktop)/i,yg={robot_vacuum:/(saug|vacuum|robo|roomba|roborock|dreame|ecovacs|deebot)/i,tv_board:su,tv_wall:su,desk:/\b(pc|computer|rechner|desktop|monitor|workstation)/i,fridge:au,fridge_smart:au,stove:/(herd|kochfeld|cooktop|stove|induktion)/i,kitchen_tall:/(backofen|oven|ofen)/i,dishwasher:lu,washer:/(waschmaschine|washer|washing)/i,dryer:/(trockner|dryer)/i,kitchen:/(kaffee|coffee|wasserkocher|kettle)/i,island:bg,sink:lu,radiator:/(heiz|radiator|thermostat|climate|hk|trv)/i},cu={lamp_ceiling:/(decke|ceiling|haupt|main)/i,lamp_downlight:/(spot|strahler|downlight|einbau)/i,lamp_spot:/(spot|strahler)/i,lamp_panel:/(panel|decke|ceiling)/i,lamp_uplight:/(fluter|uplight|steh)/i,lamp_bollard:/(weg|garten|garden|path|poller|außen|aussen|outdoor)/i,lamp_garden:/(garten|garden|spot|außen|aussen|outdoor|baum|tree)/i,lamp_pendant:/(pendel|pendant|hänge|esstisch|dining)/i,ceiling_fan:/(ventilator|fan)/i,lamp_floor:/(steh|floor)/i,lamp_table:/(tisch|nacht|table|bedside|lese|reading)/i,lamp_wall:/(wand|wall)/i,led_strip:/(led|strip|streifen|leiste|band)/i},du=new Set(["tv_board","tv_wall"]);var hu=i=>du.has(i)||!!Ic(i),uu=i=>!!re(i)?.electric&&/speaker|multiroom|soundbar/.test(i.split(":").pop()??i),vi=i=>hu(i)||i==="desk"||i==="fridge_smart",Cn=i=>!!i&&i!=="none";function vg(i,e){if(Rr(i,e))return e;let t=i.entities?.[e]?.device_id;return t?Pr(i,t).find(n=>n!==e)??null:null}var xg=(i,e,t)=>i.rooms.find(n=>n.points.length>=3&&$([e,t],n.points));function yi(i,e,t,n){return i.find(r=>e?.test(t(r)))??(n?i[0]??null:null)}function Qt(i,e){let t=new Map;for(let n of e){let r=new Set([...n.furniture.flatMap(o=>[o.entity,o.power,o.fan_entity,o.screen_device]),...n.placements.map(o=>o.entity_id)].filter(Cn));for(let o of n.furniture){let s=o.type in cu,a=Dc(o.type),l=s?cu[o.type]:yg[o.type];if(!l&&!a&&!uu(o.type)&&o.entity==null&&o.power==null)continue;let c=xg(n,o.x,o.z),u=(c?Jt(i,oe(i,c)):[]).filter(g=>!r.has(g)),d=g=>`${g} ${G(i,g)}`,p=g=>u.filter(y=>V(y)===g),f=o.entity==="none"?null:o.entity??null;if(o.entity==null){if(o.type==="ceiling_fan"){let g=(c?oe(i,c):[]).filter(w=>!r.has(w)),y=new Set(g.filter(w=>V(w)==="fan").map(w=>i.entities?.[w]?.device_id).filter(Boolean));f=g.find(w=>V(w)==="light"&&y.has(i.entities?.[w]?.device_id))??yi(p("light"),l,d,!1)}else if(s)f=yi(p("light"),l,d,!0);else if(o.type==="robot_vacuum"){let g=c?.area_id??null;f=Object.keys(i.entities??{}).find(y=>y.startsWith("vacuum.")&&!r.has(y)&&It(i,y)===g)??null}else if(o.type==="radiator"||a)f=yi(p("climate"),l,d,!0);else if(hu(o.type)){let g=p("media");f=g.find(y=>i.states[y]?.attributes.device_class==="tv")??yi(g,l,d,du.has(o.type))}else if(uu(o.type)){let g=p("media").filter(y=>i.states[y]?.attributes.device_class!=="tv");f=yi(g,l,d,!1)??(g.length===1?g[0]:null)}else l&&(f=u.find(g=>["switch","media","fan"].includes(V(g)??"")&&l.test(d(g)))??null);f&&r.add(f)}let h=o.power==="none"?null:o.power??null;o.power==null&&(h=f?vg(i,f):null,!h&&l&&c&&!s&&(h=oe(i,c).find(g=>Rr(i,g)&&!r.has(g)&&l.test(d(g)))??null),h&&r.add(h));let _=null;if(o.type==="ceiling_fan"&&(_=o.fan_entity==="none"?null:o.fan_entity??null,o.fan_entity==null)){let g=(c?oe(i,c):[]).filter(w=>V(w)==="fan"&&!r.has(w)),y=f?i.entities?.[f]?.device_id:void 0;_=(y?g.find(w=>i.entities?.[w]?.device_id===y):void 0)??g[0]??null,_&&r.add(_)}(f||h||_)&&t.set(o.id,{entity:f,power:h,...o.type==="ceiling_fan"?{fan:_}:{}})}}return t}function en(i,e){let t=new Set,n=Qt(i,e),r=e.some(o=>o.openings.some(s=>s.confirm))?bi(i,e):null;for(let o of e){for(let s of o.placements)s.confirm&&t.add(s.entity_id);for(let s of o.openings){let a=s.confirm?r?.get(s.id)?.cover:null;Cn(a)&&t.add(a)}for(let s of o.furniture){let a=s.confirm?n.get(s.id)?.entity:null;Cn(a)&&t.add(a)}}return t}var Fr=i=>i==="fridge"||i==="fridge_smart"||/(fridge|freezer|kuehl|gefrier|chest_freezer)/.test(i.slice(i.lastIndexOf(":")+1)),wg=8,Sg=-12;function fu(i,e,t){let n=a=>{if(!Cn(a))return null;let l=i.states[a],c=l?Number(l.state):NaN;return Number.isFinite(c)?l.attributes.unit_of_measurement==="\xB0F"?(c-32)*5/9:c:null},r=n(e.temp_entity),o=n(e.temp_entity2);return r===null&&o===null?null:{text:[r,o].filter(a=>a!==null).map(t).join(" \xB7 "),warm:r!==null&&r>wg||o!==null&&o>Sg}}var pu=60;function As(i,e){if(!Cn(e))return null;let t=i.states[e],n=t?Number(t.state):NaN;return Number.isFinite(n)?t.attributes.unit_of_measurement==="\xB0F"?(n-32)*5/9:n:null}function mu(i,e){return(e.temps??[]).flatMap(t=>{let n=As(i,t.entity);return n===null?[]:[{label:t.label.trim(),celsius:n,entity:t.entity}]})}function gu(i,e){let t=r=>Cn(r)&&["on","open"].includes(i.states[r]?.state??""),n=new Map;for(let r of e.flatMap(o=>o.furniture))r.type==="fridge_smart"&&n.set(r.id,{left:t(r.door_left),right:t(r.door_right)});return n}function _u(i,e,t){let n=(u,d)=>$([u,d],t.points),r=Qt(i,[e]),o=bi(i,[e]),s=new Set(t.hidden??[]),a=[...e.placements.filter(u=>!u.outside&&n(u.x,u.z)).map(u=>u.entity_id),...e.furniture.filter(u=>n(u.x,u.z)).flatMap(u=>[r.get(u.id)?.entity,r.get(u.id)?.power]),...e.openings.filter(u=>u.room_id===t.id).flatMap(u=>{let d=o.get(u.id);return d?[d.cover,d.contact,d.tilt,d.contact2]:[]}),...t.panel??[]],l=[...new Set(a.filter(u=>!!u&&!!i.states[u]))].filter(u=>!s.has(u)),c=new Set(l);return{shown:l,more:oe(i,t).filter(u=>!c.has(u)&&!s.has(u))}}function xi(i,e,t=[]){let n=[];for(let r of e){let o=(a,l)=>r.rooms.some(c=>c.points.length>=3&&$([a,l],c.points)),s=Qt(i,[r]);n.push(...r.placements.filter(a=>a.outside||!o(a.x,a.z)).map(a=>a.entity_id)),n.push(...r.furniture.filter(a=>!o(a.x,a.z)).flatMap(a=>[s.get(a.id)?.entity,s.get(a.id)?.power]));for(let a of r.outdoor??[])a.area_id&&n.push(...Jt(i,Tr(i,a.area_id))),n.push(a.pump_entity,a.temp_entity)}return[...new Set(n.filter(r=>!!r&&!!i.states[r]&&!t.includes(r)))]}var Mg={soc:/(^|_)(soc|state_of_charge|battery_level|battery|ladestand|ladezustand|akku)($|_)/,range:/(^|_)(range|reichweite|remaining_range)($|_)/,charging:/(charging|charge_power|ladeleistung|laden|charger_power|lade)/,plugged:/(plug|cable|connected|stecker|kabel|angeschlossen)/,lock:/(lock|verriegel|schloss)/,climate:/(climat|preheat|precondition|hvac|heiz|klima|standheizung)/,tracker:/./},kg=/^k?W$/,ft=i=>i&&i!=="none"?i:null;function Ag(i,e){let t=e.car??{},n=ft(t.device)??ft(e.entity),r=n?i.entities?.[n]?.device_id:null,o=r&&i.entities?Object.values(i.entities).filter(p=>p.device_id===r).map(p=>p.entity_id):[],s=(p,f)=>String(i.states[p]?.attributes[f]??""),a=p=>`${p} ${s(p,"friendly_name")} ${i.entities?.[p]?.translation_key??""}`.toLowerCase().replace(/[\s-]+/g,"_"),l=(p,f,h=()=>!0)=>o.find(_=>f.includes(_.split(".")[0])&&Mg[p].test(a(_))&&h(_))??null,c=(p,f)=>o.find(h=>h.startsWith(`${p}.`)&&s(h,"device_class")===f)??null,u=p=>o.find(f=>f.startsWith(`${p}.`))??null,d=p=>s(p,"unit_of_measurement");return{soc:ft(t.soc)??c("sensor","battery")??l("soc",["sensor"],p=>d(p)==="%"),range:ft(t.range)??l("range",["sensor"],p=>/km|mi/.test(d(p)))??l("range",["sensor"]),charging:ft(t.charging)??l("charging",["sensor"],p=>kg.test(d(p)))??l("charging",["binary_sensor","switch"]),plugged:ft(t.plugged)??c("binary_sensor","plug")??l("plugged",["binary_sensor"]),lock:ft(t.lock)??u("lock")??l("lock",["binary_sensor"]),climate:ft(t.climate)??u("climate")??l("climate",["switch","binary_sensor"]),tracker:ft(t.tracker)??u("device_tracker")}}function bu(i,e){return e.flatMap(n=>n.furniture).filter(n=>n.type==="parking"&&n.car).flatMap(n=>Object.values(Ag(i,n))).filter(n=>!!n)}var yu=/(^|_)(current_room|current_segment|aktueller_raum|current_area)($|_)/;function Lr(i,e,t){if(t==="none")return null;if(t)return t;let n=e?i.entities?.[e]?.device_id:null;return!n||!i.entities?null:Object.values(i.entities).find(o=>o.device_id===n&&o.entity_id.startsWith("sensor.")&&(yu.test(o.translation_key??"")||yu.test(o.entity_id.split(".")[1])))?.entity_id??null}function vu(i){return i.toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").normalize("NFD").replace(/[^a-z0-9]/g,"")}function Es(i,e,t,n){let r=n?i.states[n]?.state:t?i.states[t]?.attributes.current_room:void 0;if(typeof r!="string"||["","unknown","unavailable"].includes(r))return null;let o=vu(r);if(!o)return null;let s=l=>[l.name,l.area_id??"",l.area_id&&i.areas?.[l.area_id]?.name||""].map(vu).filter(Boolean);return e.find(l=>s(l).includes(o))??e.find(l=>s(l).some(c=>c.length>=3&&(c.includes(o)||o.includes(c))))??null}var Eg=new Set(["garage","gate","door"]);function Ts(i,e){let t=new Set,n=new Set,r=o=>{if(!o||o==="none"||!i.states[o])return;let s=V(o);s==="light"&&t.add(o),s==="cover"&&!Eg.has(String(i.states[o].attributes.device_class??""))&&n.add(o)};for(let o of e.rooms){let s=new Set(o.hidden??[]);Jt(i,oe(i,o)).filter(a=>!s.has(a)).forEach(r)}return e.placements.forEach(o=>r(o.entity_id)),e.furniture.forEach(o=>r(o.entity)),{lights:[...t],covers:[...n]}}function wu(i){let e=i.split(".")[0];switch(e){case"scene":case"script":return[e,"turn_on"];case"automation":return[e,"trigger"];case"button":case"input_button":return[e,"press"];default:return["homeassistant","toggle"]}}var xu=/^(light|switch|fan|input_boolean|media_player)\./;function Pn(i,e,t){let n=new Set;t&&xu.test(t)&&n.add(t);let r=e?i.states[e]?.attributes?.entity_id:void 0;if(Array.isArray(r))for(let o of r)typeof o=="string"&&xu.test(o)&&n.add(o);return[...n].filter(o=>i.states[o]?.state==="on")}function Rs(i,e,t,n){let r=t.target?.trim()??"",o=(s,a)=>e.dispatchEvent(new CustomEvent(s,{detail:a,bubbles:!0,composed:!0}));switch(t.action){case"navigate":if(!r)return;history.pushState(null,"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return;case"more_info":r&&o("hass-more-info",{entityId:r});return;case"service":{if(!r.includes("."))return;let[s,a]=r.split(".",2);if(s==="scene"&&a==="turn_on"){let l=typeof t.data?.entity_id=="string"?t.data.entity_id:null,c=Pn(i,l,n);if(c.length){i.callService("homeassistant","turn_off",{entity_id:c});return}}i.callService(s,a,t.data??{});return}case"fire_dom_event":o("ll-custom",t.data??{});return}}function Su(i,e){let t=e.data?.entity_id,n=e.state_entity||(e.action==="more_info"?e.target:null)||(e.action==="service"&&typeof t=="string"?t:null),r=n?i?.states[n]:void 0;return!!r&&["on","open","playing","home","heat","cool","unlocked"].includes(r.state)}var Tg=[.25,.9,.45],Rg=[1,.82,.55];function Cg(i,e){let t=i.states[e],n=Number(t?.attributes.current_power_w??t?.attributes.power??NaN);return Number.isFinite(n)?n:null}function Mu(i,e,t){let n=[];return e.forEach((r,o)=>{if(!r||r==="none")return;let s=i.states[r];if(!s||q(s))return;if(V(r)==="light"){let c=rt(s);c&&n.push({gang:o,color:c.color,level:c.level});return}if(!pe(s)&&s.state!=="on")return;let a=t?Cg(i,r):null,l=a===null?.8:Math.min(1,.45+Math.sqrt(Math.max(0,a))/40);n.push({gang:o,color:t?Tg:Rg,level:l})}),n}var Cs=(i,e)=>(i??[]).slice(0,e).filter(t=>!!t&&t!=="none");var Pg=864e5,Ps=i=>{let e=new Date(i);return e.setHours(0,0,0,0),e.getTime()};function Ig(i,e){let t=/(\d{4})-(\d{2})-(\d{2})/.exec(i);if(t)return new Date(Number(t[1]),Number(t[2])-1,Number(t[3])).getTime();if(t=/(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})?/.exec(i),t){let n=t[3]?t[3].length===2?2e3+Number(t[3]):Number(t[3]):new Date(e).getFullYear(),r=new Date(n,Number(t[2])-1,Number(t[1])).getTime();return!t[3]&&r<Ps(e)&&(r=new Date(n+1,Number(t[2])-1,Number(t[1])).getTime()),r}return t=/(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(i),t?new Date(Number(t[3]),Number(t[1])-1,Number(t[2])).getTime():null}function Nr(i,e=Date.now()){if(!i||q(i))return null;let t=Number(i.attributes.daysTo);if(i.attributes.daysTo!==void 0&&Number.isFinite(t))return Math.max(0,Math.round(t));let n=String(i.state).trim();if(/^-?\d+(\.\d+)?$/.test(n))return Math.max(0,Math.round(Number(n)));let r=n.toLowerCase();if(/\b(heute|today)\b/.test(r))return 0;if(r.includes("\xFCbermorgen")||r.includes("uebermorgen"))return 2;if(/\b(morgen|tomorrow)\b/.test(r))return 1;let o=Ig(n,e)??(i.attributes.device_class==="timestamp"||i.attributes.device_class==="date"?Date.parse(n):null);if(o!==null&&Number.isFinite(o))return Math.max(0,Math.round((Ps(o)-Ps(e))/Pg));let s=/(\d+)\s*(tag|tage|tagen|day|days)\b/i.exec(n);return s?Number(s[1]):null}function ku(i){return!i||q(i)?!1:i.state==="on"||/^(post|mail|yes|ja|true|voll|full|detected)$/i.test(i.state.trim())}function Au(i,e=20){if(!i||q(i))return null;let t=Number(i.state);return Number.isFinite(t)?{moisture:t,thirsty:t<e}:i.entity_id.startsWith("binary_sensor.")?{moisture:NaN,thirsty:i.state==="on"}:null}var Dg=/remain|rest|verbleib|time_left|timeleft|finish|end_time|fertig|programmende|program_end|done_at/i;function wi(i,e,t=Date.now()){for(let n of e){if(!n.startsWith("sensor.")||!Dg.test(`${n} ${i.states[n]?.attributes.friendly_name??""}`))continue;let r=i.states[n];if(!r||q(r))continue;let o=r.attributes;if(o.device_class==="timestamp"){let c=Date.parse(r.state);if(Number.isFinite(c)&&c>t)return Math.ceil((c-t)/6e4);continue}let s=/^(\d+):(\d{2})(?::(\d{2}))?$/.exec(r.state.trim());if(s){let c=s[3]!==void 0?Number(s[1])*60+Number(s[2])+Number(s[3])/60:Number(s[1])*60+Number(s[2]);if(c>0)return Math.ceil(c);continue}let a=Number(r.state);if(!Number.isFinite(a)||a<=0)continue;let l=String(o.unit_of_measurement??"min").toLowerCase();return Math.ceil(l==="h"?a*60:l==="s"?a/60:a)}return null}function pt(i,e){let t=e?i.entities?.[e]?.device_id:null;return t&&i.entities?Object.values(i.entities).filter(n=>n.device_id===t).map(n=>n.entity_id):[]}var Or=i=>i<60?`${i} min`:`${Math.floor(i/60)} h ${String(i%60).padStart(2,"0")} min`;function Fg(i,e){let t=e?i.states[e]:void 0;if(!t||q(t))return null;let n=t.attributes.current_position;return typeof n=="number"?Math.min(100,Math.max(0,n)):t.state==="open"?100:t.state==="closed"?0:t.state==="opening"||t.state==="closing"?50:null}function Eu(i,e){let t=new Map;for(let n of e.floors.flatMap(r=>r.furniture)){let r=re(n.type);if(!r||!_r(r))continue;let o=n.cover_entity?Fg(i,n.cover_entity):null;t.set(n.id,Pc(r,o!==null&&n.cover_inverted?100-o:o))}return t}var Lg={view:"3D",editor:"Editor",all_floors:"Alle Etagen",outside_area:"Au\xDFen",outside_area_hint:"Alle Ger\xE4te drau\xDFen auf einen Blick: im Garten, au\xDFerhalb der R\xE4ume, und was zu Au\xDFen geh\xF6rt (etwa die Wetterstation auf dem Dach).",device_outside:"Geh\xF6rt zu Au\xDFen",device_outside_hint:"Das Ger\xE4t z\xE4hlt nicht zum Raum darunter (eine Wetterstation auf dem Dach) und steht im Au\xDFen-Panel.",no_building:"Noch kein Grundriss vorhanden.",no_building_admin:"Noch kein Grundriss vorhanden. Im Editor zeichnest du deine erste Etage.",no_rooms_admin:"Die Etagen sind angelegt, aber es gibt noch keinen Raum. W\xE4nde allein reichen nicht: Zeichne im Editor mit \u201ERechteck\u201C oder \u201EFreie Form\u201C mindestens einen Raum.",open_editor:"Editor \xF6ffnen",loading:"L\xE4dt \u2026",load_error:"Laden fehlgeschlagen",saving:"Speichert \u2026",saved:"Gespeichert",save_error:"Speichern fehlgeschlagen",save_failed_detail:"Speichern fehlgeschlagen: {error}. Deine \xC4nderungen bleiben in diesem Browser erhalten.",needs_restart:"Eine neue Version von NextFloor ({frontend}) ist installiert, aber Home Assistant l\xE4uft noch mit {version}. Bitte Home Assistant neu starten \u2013 bis dahin kann das Speichern fehlschlagen.",needs_reload:"Diese Seite zeigt noch NextFloor {frontend}, Home Assistant hat schon {backend}. Bitte die Seite neu laden; in der Companion-App: Einstellungen \u2192 Companion-App \u2192 Frontend-Cache zur\xFCcksetzen.",reload_page:"Neu laden",needs_restart_old:"Eine neue Version von NextFloor ist installiert, aber Home Assistant l\xE4uft noch mit einer \xE4lteren. Bitte Home Assistant neu starten \u2013 bis dahin schl\xE4gt das Speichern fehl.",draft_found:"Nicht gespeicherte \xC4nderungen vom {time} gefunden.",draft_restore:"\xDCbernehmen und speichern",draft_discard:"Verwerfen",walls_auto:"W\xE4nde hoch",walls_cut:"Schnitt",walls_slope:"Schr\xE4g",walls_slope_hint:"W\xE4nde schr\xE4g abgeschnitten: vorne halbhoch, hinten voll \u2013 wie ein Puppenhaus, dreht mit der Kamera",walls_solid:"Massiv",walls_solid_hint:"Massive W\xE4nde in ihren Farben statt Glas (Farben: Editor \u2192 Einstellungen, pro Raum im Raum)",wall_paint_outside:"Wandfarbe au\xDFen",wall_paint_inside:"Wandfarbe innen",furn_color_body:"M\xF6belfarbe Korpus",furn_color_wood:"M\xF6belfarbe Holz",furn_color_fabric:"M\xF6belfarbe Stoff",furn_color_white:"M\xF6belfarbe Wei\xDF",furn_color_metal:"M\xF6belfarbe Metall",furn_color_dark:"M\xF6belfarbe Dunkel",furn_color_hint:"Die M\xF6bel sind aus wenigen Materialien gebaut, auch die aus dem M\xF6belbauer und den Paketen. Hier bekommt jedes Material eine Farbe f\xFCr das ganze Haus; eine Karte kann eigene Farben setzen. Am st\xE4rksten sieht man sie im Look Neon, Tag und Blaupause f\xE4rben sie nur leicht.",wall_paint_room:"Wandfarbe innen (dieser Raum)",wall_paint_floor:"Wandfarbe au\xDFen (diese Etage)",wall_paint_hint:"Gilt in der 3D-Ansicht \u201EMassiv\u201C.",wall_paint_default:"Standard",card_solid_walls:"Massive W\xE4nde (in ihren Farben)",reset_view:"\xDCbersicht",back:"Zur\xFCck",floor:"Etage",floors:"Etagen",add_floor:"Etage hinzuf\xFCgen",floor_from_ha:"Etagen aus Home Assistant:",floor_empty:"Leere Etage",level:"Ebene {n}",ha_floor:"Etage in Home Assistant",floor_layer:"Ebene (ein- und ausblendbar)",floor_power:"Etagen-Z\xE4hler (Leistung)",floor_power_hint:"Ein Leistungssensor nur f\xFCr diese Etage (ein Unterz\xE4hler, eine Wohnung). Sein Wert steht auf dem Etagen-Schild und in der Ansicht dieser Etage auf der Haus-Karte, mit seinem Anteil am Verbrauch des Hauses.",floor_power_share:"{n} % vom Haus",living_area:"Wohnfl\xE4che {living}",room_living:"Z\xE4hlt zur Wohnfl\xE4che",living_area_none:"Keine Wohnfl\xE4che \xB7 Grundfl\xE4che {floor}",living_area_low:"Wohnfl\xE4che {living} (Grundfl\xE4che {floor}, davon {low} unter 2 m H\xF6he)",living_area_hint:"Gerechnet wie die Wohnfl\xE4chenverordnung: die Fl\xE4che innerhalb der W\xE4nde, voll ab 2 m lichter H\xF6he, zur H\xE4lfte zwischen 1 und 2 m (unter Schr\xE4gen), unter 1 m gar nicht. Ein Richtwert, kein Aufma\xDF.",living_area_floor:"Wohnfl\xE4che: {floor}",living_area_floor_house:"Wohnfl\xE4che dieser Etage: {floor} \xB7 ganzes Haus: {house}",print_plan:"Plan drucken / PDF",print_plan_hint:"Jede Etage als sauberer Plan mit Ma\xDFen und Fl\xE4chen, dazu eine Fl\xE4chentabelle \u2013 zum Drucken oder im Druckdialog als PDF speichern.",image_export:"Als Bild speichern (PNG)",image_export_all:"Alle Etagen als Bilder",image_export_hint:"Ein sauberer 2D-Grundriss von oben als PNG (wei\xDFer Hintergrund, 2400 px), z. B. f\xFCr Bluetooth-Tracker-Karten oder Dokumente. W\xE4hle darunter, was er zeigt.",image_furniture:"Mit M\xF6beln (Umrisse)",image_dimensions:"Mit Ma\xDFen",image_names:"Mit Raumnamen und Fl\xE4che",image_export_done:"{n} Bild(er) gespeichert.",image_export_empty:"Diese Etage hat keine R\xE4ume zum Exportieren.",image_export_failed:"Das Bild konnte nicht erstellt werden.",print_title:"Grundriss",print_room:"Raum",print_floor_area:"Grundfl\xE4che",print_living:"Wohnfl\xE4che",print_low:"unter 2 m",print_total:"Summe",print_blocked:"Das Druckfenster wurde blockiert \u2013 bitte Pop-ups f\xFCr Home Assistant erlauben.",check_open:"Plan pr\xFCfen",note:"Notiz",note_add:"Notiz hier",note_text:"Text",note_placeholder:"z. B. \u201EFilter wechseln\u201C oder \u201ESicherung 12\u201C",note_due:"F\xE4llig am",note_height:"H\xF6he \xFCber dem Boden (m)",note_height_hint:"Wo der Pin in der 3D-Ansicht schwebt: 1,3 m ist Augenh\xF6he, mehr f\xFCr etwas unter der Decke (ein Absperrventil, eine Klappe).",note_photo_upload:"Foto hinzuf\xFCgen",note_photo_hint:"Das Foto erscheint, wenn man die Notiz in der 3D-Ansicht antippt, z. B. wie das Ventil aussieht.",note_due_hint:"Ab diesem Tag wird der Pin orange.",note_repeat:"Wiederholen alle \u2026 Monate (0 = einmalig)",note_repeat_hint:"F\xFCr wiederkehrende Aufgaben (Filter wechseln, K\xFChlschrank reinigen): Nach \u201EErledigt\u201C in der 3D-Ansicht ist die Notiz nach so vielen Monaten wieder f\xE4llig. Jeder darf \u201EErledigt\u201C dr\xFCcken.",note_done:"Erledigt",note_last_done:"Zuletzt erledigt: {d}",note_is_due:"Diese Notiz ist f\xE4llig.",keys_title:"Tasten im Editor",keys_undo:"R\xFCckg\xE4ngig",keys_redo:"Wiederholen",keys_duplicate:"Raum verdoppeln",keys_delete:"Auswahl l\xF6schen",keys_nudge:"Auswahl um einen Rasterschritt verschieben",keys_nudge_10:"\u2026 um 10 cm",keys_nudge_1:"\u2026 um 1 cm",keys_rotate:"M\xF6bel um 90\xB0 drehen (Shift: zur\xFCck)",keys_lock:"M\xF6bel, Ger\xE4t oder Dachteil festsetzen / l\xF6sen",keys_close_shape:"Freie Form schlie\xDFen",keys_escape:"Abbrechen, Werkzeug verlassen, Auswahl aufheben",keys_straight:"Beim Zeichnen: gerade Linien",keys_sheet:"Diese \xDCbersicht",tour_title:"Erste Schritte",tour_1_title:"R\xE4ume zeichnen",tour_1:"Mit \u201E{rect}\u201C oder \u201E{free}\u201C zeichnest du die R\xE4ume; die W\xE4nde entstehen von selbst. Ordne jedem Raum seinen Home-Assistant-Bereich zu \u2013 dann findet NextFloor seine Ger\xE4te. Hast du schon Bereiche, legt \u201E{rooms}\u201C im Etagenformular sie auf einmal an.",tour_2_title:"T\xFCren und Fenster",tour_2:"\u201E{opening}\u201C setzt sie auf eine Wand. Verkn\xFCpfe ihren Kontakt oder Rollladen \u2013 in 3D gehen sie dann mit auf und zu, und offene Fenster melden sich.",tour_3_title:"M\xF6bel und Ger\xE4te",tour_3:"\u201E{furniture}\u201C \xF6ffnet die Bibliothek \u2013 oder baue eigene St\xFCcke in der \u{1F6E0}\uFE0F M\xF6bel-Werkstatt. W\xE4hlst du einen Raum, stehen darunter die Ger\xE4te seines Bereichs zum Platzieren bereit; Lampen leuchten dann in der Farbe ihres Lichts.",tour_4_title:"Ansehen und pr\xFCfen",tour_4:"\u201E{split}\u201C zeigt dein Haus beim Zeichnen; oben wechselst du in die 3D-Ansicht. \u201E{check}\u201C listet, was noch fehlt \u2013 und mit ? siehst du jederzeit die Tasten.",tour_next:"Weiter",tour_back:"Zur\xFCck",tour_done:"Los geht's",tour_skip:"\xDCberspringen",check_open_hint:"Listet, was im Plan fehlt oder schief ist, mit einer L\xF6sung per Tipp.",check_title:"Plan-Pr\xFCfung",check_all_good:"Alles in Ordnung \u2013 nichts gefunden.",check_hint:"{n} Punkte gefunden. Blaue Kn\xF6pfe \xE4ndern den Plan (R\xFCckg\xE4ngig geht wie immer), die anderen zeigen die Stelle.",check_room_no_area:"\u201E{room}\u201C hat keinen Home-Assistant-Bereich: seine Ger\xE4te werden nicht gefunden.",check_room_no_area_named:"\u201E{room}\u201C hat keinen Bereich \u2013 der freie Bereich \u201E{area}\u201C hei\xDFt genauso.",check_areas_unplaced:"{n} Bereiche dieser Etage haben noch keinen Raum: {names}",check_devices_unplaced:"\u201E{room}\u201C: {n} Ger\xE4te des Bereichs stehen noch nicht im Plan.",check_rooms_overlap:"\u201E{a}\u201C und \u201E{b}\u201C liegen \xFCbereinander.",check_opening_off_wall:"Eine T\xFCr oder ein Fenster in \u201E{room}\u201C sitzt auf keiner Wand.",check_entity_missing:"{n} Ger\xE4te-Pins zeigen auf Entit\xE4ten, die Home Assistant nicht mehr kennt ({ids}).",check_furniture_entity_missing:"Ein M\xF6bel ist mit {id} verkn\xFCpft \u2013 die Entit\xE4t gibt es nicht mehr.",check_battery_low:"Batterie schwach: {name} ({level} %)",battery_low_n:"Batterie schwach: {names}",check_standby:"{name} zieht {w} W, obwohl aus \u2013 etwa {cost} im Jahr.",check_fix_show:"Zeigen",check_fix_ignore:"Ignorieren",check_show_devices:"{n} Ger\xE4te ansehen",check_ignore_all:"Alle {n} ignorieren",check_reset_ignored:"{n} ignorierte Ger\xE4te wieder pr\xFCfen",check_fix_set_area:"\u201E{area}\u201C zuordnen",check_fix_add_rooms:"R\xE4ume anlegen",check_fix_place:"{n} setzen",check_fix_remove:"{n} entfernen",floor_layer_hint:"Diese Etage ist kein Geschoss, sondern eine Ebene \u2013 z. B. alle B\xE4ume oder die Deko. Die 3D-Ansicht zeigt oben ein Auge, mit dem du sie auf jedem Ger\xE4t ein- und ausblendest.",no_ha_floor:"\u2013 keine \u2013",area_rooms:"R\xE4ume aus HA-Bereichen anlegen ({n})",area_rooms_hint:"Legt f\xFCr jeden Bereich dieser Etage einen Raum an (4 \xD7 3 m) \u2013 danach an die richtige Stelle ziehen und die Ecken anpassen",floor_name:"Name",elevation:"H\xF6he \xFCber Boden (m)",floor_shift:"Etage verschieben (m)",floor_shift_apply:"Verschieben",floor_shift_hint:"Verschiebt alle R\xE4ume, M\xF6bel, Ger\xE4te, Au\xDFenfl\xE4chen, freien W\xE4nde und das Hintergrundbild dieser Etage um X und Z. Dachfl\xE4chen bleiben liegen.",height:"Raumh\xF6he (m)",cut_height:"Schnitth\xF6he (m)",delete_floor:"Etage l\xF6schen",floor_copy:"Etage duplizieren",floor_copy_hint:"Die Kopie kommt oben aufs Haus, mit allen R\xE4umen, W\xE4nden, T\xFCren und Fenstern. R\xE4ume und Etage verlieren ihre Verkn\xFCpfung mit Home Assistant, M\xF6bel ihre Entit\xE4ten; Energieger\xE4te bleiben auf der alten Etage.",floor_copy_furniture:"M\xF6bel mitnehmen",floor_copy_devices:"Ger\xE4te-Pins mitnehmen",floor_copy_devices_hint:"Dieselbe Entit\xE4t steht dann auf beiden Etagen.",floor_copy_outdoor:"Au\xDFenfl\xE4chen mitnehmen",floor_copy_make:"Kopie anlegen",floor_copy_name:"{name} (Kopie)",furn_to_floor:"Auf Etage verschieben",furn_to_floor_hint:"Das M\xF6bel wandert an dieselbe Stelle auf der gew\xE4hlten Etage.",delete_floor_confirm:"Etage \u201E{name}\u201C mit allen R\xE4umen l\xF6schen?",move_up:"Nach oben",move_down:"Nach unten",default_floor:"Erdgeschoss",new_floor:"Etage {n}",tool_select:"Ausw\xE4hlen",tool_rect:"Rechteck",tool_polygon:"Freie Form",undo:"R\xFCckg\xE4ngig",redo:"Wiederholen",fit:"Alles zeigen",room:"Raum",rooms:"R\xE4ume",room_name:"Name",room_objects_with:"Mit Entit\xE4t",room_objects_unlinked:"Ohne Entit\xE4t",room_objects_lamps:"Lampen",room_objects_all:"Alle",room_objects_search:"Objekte suchen",room_objects_filter:"Objekte filtern",area:"Bereich",no_area:"Kein Bereich",sub_area_add:"+ Bereich im Raum",sub_area_hint:"Ein Teil des Raums mit eigenem Home-Assistant-Bereich, aber ohne eigene W\xE4nde \u2013 eine Leseecke, ein Regal, eine K\xFCchenzeile im Wohnraum. Seine Ger\xE4te und Sensoren geh\xF6ren zu diesem Raum.",material:"Boden",x:"X (m)",z:"Y (m)",width:"Breite (m)",depth:"Tiefe (m)",points:"Eckpunkte",delete_point:"Punkt l\xF6schen",duplicate:"Duplizieren",furn_task:"Aufgabe",furn_task_hint:"Legt eine wiederkehrende Notiz an diesem Ger\xE4t an (Filter wechseln, reinigen, pr\xFCfen): in der 3D-Ansicht mit \u201EErledigt\u201C-Knopf.",delete:"L\xF6schen",new_room:"Raum {n}",settings:"Einstellungen",pendant_shape:"Form",pendant_shade:"Schirm",paint_colour:"Lackfarbe",pendant_globe:"Kugel",pendant_cone:"Kegel",pendant_drum:"Trommel",sofa_shape:"Form",sofa_straight:"Gerade",sofa_l:"L-Form (Spiegeln: andere Seite)",sofa_u:"U-Form",pkg_open:"Einrichten \u2026",pkg_hint:"Die M\xF6bel kommen an die W\xE4nde des Raums; Leuchten verbinden sich mit den Lichtern des Bereichs. Danach einzeln anpassen \u2013 Strg+Z nimmt alles zur\xFCck.",pkg_done:"{n} M\xF6bel gesetzt \u2013 Strg+Z nimmt es zur\xFCck.",pkg_kitchen_row:"K\xFCchenzeile",pkg_kitchen_row_desc:"Zeile an der R\xFCckwand mit K\xFChlschrank, Backofen, Sp\xFCle, Sp\xFClmaschine und Herd, Oberschrank, Esstisch mit Pendelleuchte",pkg_kitchen_l:"K\xFCche in L-Form",pkg_kitchen_l_desc:"Zeile hinten und links, Kochinsel mit Barhockern",pkg_bath:"Bad",pkg_bath_desc:"Waschtisch, WC, Badewanne, Waschmaschine, Einbauspot",pkg_bedroom:"Schlafzimmer",pkg_bedroom_desc:"Doppelbett mit zwei Nachttischen, Schrank, Kommode, Deckenleuchte",pkg_living:"Wohnzimmer",pkg_living_desc:"TV-Board, Sofa, Couchtisch, Teppich, Sessel, Regal, Stehlampe, Pflanze",pkg_dining:"Esszimmer",pkg_dining_desc:"Esstisch mit vier St\xFChlen, Sideboard, Pendelleuchte",pkg_office:"B\xFCro",pkg_office_desc:"Schreibtisch mit B\xFCrostuhl, zwei Regale, Deckenleuchte",pkg_kids:"Kinderzimmer",pkg_kids_desc:"Einzelbett, Schreibtisch, Regal, Teppich",pkg_hall:"Flur",pkg_hall_desc:"Garderobe, zwei Einbauspots",spots_place:"Spots setzen",spots_type:"Leuchte",spots_cols:"Spalten (links\u2013rechts)",spots_rows:"Reihen (vorne\u2013hinten)",spots_add:"{n} Leuchten setzen",spots_placed:"{n} Leuchten gesetzt.",spots_hint:"Alle Leuchten folgen dem gew\xE4hlten Licht (z. B. Spots an einem Dimmer). Einzeln verschieben und ein anderes Licht w\xE4hlen geht danach wie bei jedem M\xF6bel.",cancel:"Abbrechen",backup:"Sicherung",backup_history:"Wiederherstellungspunkte",share_view:"Ansicht teilen",share_view_hint:"Speichert das Haus als kleine Datei, die in jedem Browser ohne Home Assistant aufgeht (\xFCber die Online-Demo von NextFloor) \u2013 zum Zeigen f\xFCr Familie oder Planer. Ohne Ger\xE4te und Entit\xE4ten, wie eine Vorlage.",share_view_title:"Unser Haus in NextFloor",share_view_needs_js:"Diese Seite braucht JavaScript und eine Internetverbindung.",share_view_file:"ansicht",share_view_done:"Ansicht gespeichert \u2013 die Datei im Browser \xF6ffnen oder weitergeben.",version_save:"Stand speichern \u2026",version_save_hint:"H\xE4lt den Plan unter einem Namen fest (\u201Evor dem Umbau\u201C). Benannte St\xE4nde bleiben, wenn die automatischen Wiederherstellungspunkte gehen.",version_name_prompt:"Name f\xFCr diesen Stand (z. B. \u201Evor dem Umbau\u201C):",version_saved:"Stand \u201E{name}\u201C gespeichert.",version_compare:"Vergleichen",version_delete_confirm:"\u201E{name}\u201C l\xF6schen?",version_same:"Kein Unterschied zum Plan.",version_diff_n:"{n} Unterschiede zum Plan, wie er jetzt ist:",diff_floor_added:"Etage \u201E{name}\u201C neu",diff_floor_removed:"Etage \u201E{name}\u201C entfernt",diff_room_added:"Raum \u201E{name}\u201C neu",diff_room_removed:"Raum \u201E{name}\u201C entfernt",diff_room_renamed:"\u201E{detail}\u201C hei\xDFt jetzt \u201E{name}\u201C",diff_room_reshaped:"\u201E{name}\u201C umgeformt ({detail} m\xB2)",diff_opening_added:"{name} neu ({detail})",diff_opening_removed:"{name} entfernt ({detail})",diff_furniture_added:"{name} neu",diff_furniture_removed:"{name} entfernt",diff_furniture_moved:"{name} verschoben oder ge\xE4ndert",diff_device_added:"Ger\xE4t {name} gesetzt",diff_device_removed:"Ger\xE4t {name} entfernt",diff_device_moved:"Ger\xE4t {name} verschoben",backup_none:"Noch keine. Beim Bearbeiten entsteht h\xF6chstens alle 10 Minuten ein Punkt.",backup_summary:"{rooms} R\xE4ume, {furniture} M\xF6bel",backup_restore:"Wiederherstellen",backup_restore_confirm:"Den Stand vom {time} wiederherstellen? Der jetzige Stand bleibt als Wiederherstellungspunkt erhalten.",backup_restored:"Wiederhergestellt.",backup_file:"Datei",backup_export:"Exportieren",backup_export_share:"Als Vorlage teilen",backup_export_share_hint:"Ohne Bereiche, Ger\xE4te, Sensoren und Bilder \u2013 zum Weitergeben an andere.",backup_import:"Importieren \u2026",backup_import_confirm:"Den ganzen Grundriss durch die Datei ersetzen? Der jetzige Stand bleibt als Wiederherstellungspunkt erhalten.",backup_import_error:"Die Datei ist kein NextFloor-Plan ({error}).",backup_imported:"Importiert.",backup_hint:"Hintergrundbilder sind nicht in der Datei enthalten.",backup_full:"Komplett-Backup",backup_full_export:"Alles sichern (Plan, Bilder, Packs)",backup_full_import:"Komplett-Backup wiederherstellen \u2026",backup_full_hint:"Eine Datei mit dem Plan, allen Hintergrund- und Bildschirmbildern und den installierten Packs. Beim Wiederherstellen wird jedes Pack erneut gepr\xFCft; der Lizenzschl\xFCssel ist nicht enthalten.",backup_full_confirm:"Plan, Bilder und Packs durch das Backup ersetzen? Der aktuelle Stand bleibt als Wiederherstellungspunkt erhalten.",backup_full_not_backup:"Das ist kein Komplett-Backup von NextFloor.",backup_full_restored:"Backup wiederhergestellt: {packs} Packs, {pictures} Bilder.",backup_full_skipped:"\xDCbersprungen (nicht lesbar): {packs}.",export_name_full:"komplett",device_confirm:"Vor dem Schalten nachfragen",device_confirm_hint:"Beim Antippen in 3D, im Schnellmen\xFC und im Raumfenster erscheint erst eine R\xFCckfrage. Doppeltipp auf den Raum l\xE4sst dieses Ger\xE4t aus.",cover_confirm_hint:"Auf, Zu und Positionen fragen im Schnellmen\xFC und im Raumfenster erst nach, und Wischen \xFCber das Symbol bewegt den Rollladen nicht mehr (es dreht dann die Ansicht). Stopp fragt nie.",blind_kind:"Art des Behangs",blind_roller:"Rollladen au\xDFen",blind_venetian:"Raffstore mit Lamellen",blind_inside:"Rollo innen",blind_venetian_inside:"Jalousie innen (Lamellen)",cover2_entity:"Zweiter Rollladen (rechte H\xE4lfte)",cover_my:"Lieblingsposition \u201EMy\u201C (%, 0 = keine)",cover_my_go:"Zur Lieblingsposition ({p} %)",blind_hint:"Ein Raffstore dreht seine Lamellen in 3D mit der Lamellenstellung des Rollladens; ein Rollo innen h\xE4ngt hinter dem Glas. Ein breites Fenster kann f\xFCr seine rechte H\xE4lfte einen zweiten Rollladen haben. Die Lieblingsposition erscheint als \u201EMy\u201C im Schnellmen\xFC: ein Rollladen mit Positionen f\xE4hrt dorthin, ein Somfy-RTS-Motor ohne R\xFCckmeldung f\xE4hrt mit Stopp in seine eigene My-Stellung.",confirm_switch:"{name} wirklich schalten?",lock_confirm_unlock:"{name} wirklich aufschlie\xDFen?",gang_switch_one:"Schaltet",furn_cover_entity:"Bewegt sich mit",furn_cover_hint:"Vorhang, Leinwand, Markise oder Tor folgen dieser Cover-Entit\xE4t (Rollladen, Vorhang, Markise, Tor) und fahren mit ihr. Ein Tipp \xF6ffnet ihr Men\xFC (auf, Stopp, zu).",furn_cover_inverted:"Laufrichtung umkehren",furn_cover_inverted_hint:"F\xFCr eine Markise oder einen Vorhang, die im Plan genau andersherum fahren als in Wirklichkeit: ausgefahren zeigt dann eingefahren und umgekehrt.",gang_switch:"Taste {n} schaltet",gang_socket_one:"Steckdose an",gang_socket:"Steckdose {n} an",gang_switch_hint:"Eine Taste leuchtet, solange ihr Licht an ist (in seiner Farbe). Ein Tipp schaltet; bei mehreren Tasten fragt ein kleines Men\xFC, welche. Dieselbe Entit\xE4t darf an mehreren Schaltern sitzen.",gang_socket_hint:"Eine Steckdose leuchtet gr\xFCn, solange ihr Schalter an ist \u2013 heller, je mehr sie zieht. Ein Tipp schaltet; bei mehreren fragt ein kleines Men\xFC, welche.",lock_confirm_lock:"{name} abschlie\xDFen?",opening_lock:"Smart Lock",opening_lock_hint:"Ein Tipp auf die T\xFCr schlie\xDFt ab oder auf (immer mit R\xFCckfrage). Solange sie aufgeschlossen ist, leuchtet ihre Kante.",split_handle_hint:"Ziehen: Breite von Plan und 3D-Ansicht",wall_exterior:"Au\xDFenwand (m)",wall_interior:"Innenwand (m)",grid:"Raster (m)",units:"Ma\xDFe anzeigen in",units_metric:"Meter",units_imperial:"Fu\xDF und Zoll",units_hint:"Wie L\xE4ngen und Fl\xE4chen im Plan, in den Formularen und in der Wandansicht stehen. Eingaben bleiben in Metern.",background:"Vorlage (Grundriss-Bild)",background_upload:"Bild w\xE4hlen \u2026",background_width:"Breite im Plan (m)",background_opacity:"Deckkraft",background_rotation:"Drehung (\xB0)",background_edit:"Verschieben, skalieren und drehen",background_edit_done:"Fertig",background_edit_hint:"Solange der Modus an ist: Bild ziehen verschiebt es, der Griff unten rechts zieht es gr\xF6\xDFer oder kleiner. Erst das Bild an den Ma\xDFstab anpassen, dann drehen.",background_remove:"Vorlage entfernen",hint_select:"Raum antippen zum Ausw\xE4hlen \xB7 Ecken ziehen \xB7 \u201E+\u201C auf einer Kante f\xFCgt einen Punkt ein \xB7 Pfeiltasten verschieben \xB7 Alt beim Ziehen: ohne Einrasten \xB7 Entf l\xF6scht \xB7 Strg+Z",hint_rect:"Ziehen, um ein Rechteck zu zeichnen",hint_polygon:"Punkte setzen \xB7 auf den ersten Punkt tippen oder Enter schlie\xDFt \xB7 Esc bricht ab",hint_empty:"Lege zuerst eine Etage an.",area_m2:"{a} m\xB2",overlap_warning:"R\xE4ume \xFCberlappen sich \u2013 die W\xE4nde dort sind unvollst\xE4ndig. Meist hilft \u201EL\xFCcken schlie\xDFen\u201C in den Etageneinstellungen.",read_only:"Nur Administratoren k\xF6nnen den Grundriss bearbeiten.",side_failed:"Dieses Formular lie\xDF sich nicht anzeigen ({error}). Der Grundriss bleibt bedienbar. Bitte melde den Text in einem GitHub-Issue.",mat_wood:"Holz",mat_oak:"Eiche",mat_tiles:"Fliesen",mat_carpet:"Teppich",mat_stone:"Stein",mat_concrete:"Beton",mat_herringbone:"Fischgr\xE4tparkett",mat_marble:"Marmor",mat_terrazzo:"Terrazzo",mat_vinyl:"Vinyl / Laminat",mat_brick:"Klinker / Ziegel",mat_decking:"Holzdielen (Terrasse)",mat_cork_vinyl:"Kork-Vinylboden",mat_laminate:"Laminat",mat_linoleum:"Linoleum",mat_parquet:"Klassisches Parkett",wall_material_default:"Standard",wall_material_room:"Wandmaterial (dieser Raum)",wall_material_floor:"Wandmaterial au\xDFen (Geschoss)",wall_material_outside:"Wandmaterial au\xDFen",wall_material_inside:"Wandmaterial innen",wmat_plaster:"Putz",wmat_brick:"Ziegel / Klinker",wmat_concrete:"Sichtbeton",wmat_wood_cladding:"Holzverkleidung",wmat_stone:"Naturstein",wmat_tile:"Wandfliesen",wmat_wallpaper:"Tapete",wmat_slate:"Schiefer",service_search:"Dienst suchen\u2026",service_target_entity:"Ziel-Entit\xE4t",service_use_linked:"Verkn\xFCpfte verwenden: {name}",furn_color:"M\xF6belfarbe",furn_material:"M\xF6beltextur / Material",fmat_auto:"Automatisch",fmat_wood:"Holz (Nussbaum)",fmat_oak:"Eiche (hell)",fmat_fabric:"Stoff / Polster",fmat_leather:"Leder",fmat_metal:"Metall (geb\xFCrstet)",fmat_lacquer:"Lack (gl\xE4nzend)",fmat_marble:"Marmor",fmat_rattan:"Rattan / Geflecht",furn_group:"M\xF6belgruppe",furn_group_hint:"M\xF6bel mit demselben Gruppennamen werden gemeinsam verschoben, gedreht und dupliziert.",furn_group_placeholder:"z. B. Esstisch-Set",furn_group_rotate:"Gruppe",furn_group_duplicate:"Gruppe duplizieren",furn_group_leave:"Aus Gruppe l\xF6sen",weather_animations:"Wetteranimationen drau\xDFen anzeigen",weather_animations_hint:"Zeigt Regen, Schnee, Wolken und Wind animiert \xFCber dem Grundst\xFCck.",quick_controls:"Schnellreglage (Tablet-Leiste)",quick_controls_hint:"Touch-Buttons unten im Bild, die jeweils ein Popup mit Licht-Dimmer, Farbe, Rollladen oder Szenen \xF6ffnen.",quick_group_new:"Lichter",quick_group_add:"Schnellbutton hinzuf\xFCgen",quick_group_add_entity:"Entit\xE4t zum Popup hinzuf\xFCgen",quick_group_from_room:"Alle Ger\xE4te aus Raum hinzuf\xFCgen",quick_group_add_cameras:"Alle Kameras hinzuf\xFCgen",furn_mesh_upload:"3D-Modell hochladen (.dae/.glb)",furn_mesh_remove:"3D-Modell entfernen",furn_mesh_hint:"L\xE4dt ein eigenes 3D-Modell (z. B. Collada .dae aus SketchUp 3D Warehouse, .glb, .obj, .stl) direkt f\xFCr dieses M\xF6belst\xFCck hoch.",auto_day:"Auto-Tag-Thema",auto_night:"Auto-Nacht-Thema",settings_page_intro:"Haus-Einstellungen, Tablet-Schnellreglage, Favoriten und Anwesenheit an einem Ort.",model_add_library:"Neues 3D-M\xF6belst\xFCck in die Bibliothek hochladen",model_add_library_hint:"SketchUp 3D Warehouse (.dae), .glb, .gltf, .obj oder .stl \u2013 erscheint direkt in der M\xF6belbibliothek.",model_add_library_btn:"Modell in Bibliothek laden \u2026",tablet_ui_title:"Tablet, Seitenleiste & Kiosk-Modus",tablet_ui_hint:"Passe an, welche Uhren, Wetterinfos und Schnellbuttons sichtbar bleiben \u2013 auch wenn die oberen Men\xFCs ausgeblendet sind.",tablet_sidebar_pos:"Seitenleiste neben dem Grundriss",tablet_side_right:"Rechts",tablet_side_left:"Links",tablet_side_off:"Aus",tablet_sidebar_clock:"Uhrzeit & Datum in Seitenleiste",tablet_sidebar_weather:"Au\xDFenwetter & Temperatur",tablet_sidebar_summary:"Hausstatus (Lichter, Fenster, Alarm)",tablet_show_quick_dock:"Schnellbuttons unten immer anzeigen (auch im Kiosk-Modus)",tablet_show_nav_kiosk:"Etagen-/Raum-Leiste auch ohne oberes Men\xFC anzeigen",tablet_show_central:"Sternmen\xFC, Suche & Szenen anzeigen",tablet_show_walk:"Geh-Modus & Sperrbutton anzeigen",tablet_show_legend:"Legende & Energieleiste anzeigen",tablet_sidebar_appliances:"Waschmaschine / Sp\xFClmaschine anzeigen",tablet_price:"Strompreis",tablet_price_entity:"Strompreis-Sensor (Nordpool / Tibber)",tablet_pip_camera:"Kamera f\xFCr Auto-Popup (T\xFCrklingel/Bewegung)",tablet_pip_trigger:"Ausl\xF6ser f\xFCr Kamera-Popup",tablet_pip_duration:"Kamera-Popup Dauer (Sek.)",tablet_screensaver:"Bildschirmschoner nach (Min., 0 = aus)",tablet_show_cam_bookmarks:"Kamera-Lesezeichen anzeigen",appliance_done:"Fertig",cam_bookmark_add:"Aktuelle 3D-Ansicht speichern",cam_bookmark_prompt:"Name f\xFCr diese 3D-Ansicht:",tablet_lights_on:"Lichter an",tablet_openings:"Offen",tablet_indoor:"Innen",weather_preview:"Wetteranimation testen / simulieren",weather_preview_live:"Live (echtes Wetter)",weather_preview_snow:"Test: Schnee",weather_preview_rain:"Test: Regen",weather_preview_pour:"Test: Starkregen",weather_preview_storm:"Test: Gewitter & Regen",weather_preview_fog:"Test: Nebel",tablet_sidebar_style:"Stil der Seitenleiste",tablet_style_card:"Karte (mit Hintergrund)",tablet_style_clean:"Clean (ohne Rahmen/Hintergrund)",tablet_style_minimal:"Minimal (Akzentlinie)",tablet_clock_size:"Schriftgr\xF6\xDFe der Uhr",tablet_size_normal:"Normal (32 px)",tablet_size_large:"Gro\xDF (46 px)",tablet_size_xl:"Sehr gro\xDF (62 px)",tablet_clock_color:"Uhrfarbe",tablet_clock_seconds:"Sekunden anzeigen",tablet_sidebar_people:"Personen zu Hause anzeigen",tablet_sidebar_energy:"Strom / Solar / Batterie anzeigen",tablet_dock_style:"Stil der Schnellbuttons",tablet_dock_pill:"Standard-Buttons",tablet_dock_clean:"Clean (transparent)",tablet_dock_large:"Gro\xDF (Touch)",tablet_power:"Netz",tablet_solar:"Solar",tablet_battery:"Batterie",tablet_sidebar_media:"Aktuelle Medienwiedergabe anzeigen",alarm_ring_title:"Alarm-Leuchtlinie ums Haus",alarm_ring_entity:"Alarmanlage / Helfer",alarm_ring_style:"Form der Leuchtlinie",alarm_ring_perimeter:"Au\xDFenw\xE4nde (Umriss)",alarm_ring_circle:"Kreis ums Haus",alarm_ring_armed:"Rot leuchten wenn scharf",alarm_ring_disarmed:"Gr\xFCn leuchten wenn unscharf",alarm_ring_helper:"Ein-/Aus-Helfer (optional)",alarm_ring_pin:"PIN-Code f\xFCr eigenes Alarm-Keypad",alarm_ring_pin_hint:"Optionaler PIN-Code f\xFCr eigene Helfer-Alarme (input_boolean/switch). Bei alarm_control_panel wird der Code an Home Assistant gesendet.",alarm_arm_away:"Abwesend scharf",alarm_arm_home:"Zuhause scharf",alarm_disarm:"Unscharf schalten",alarm_wrong_pin:"Falscher PIN-Code",furn_quick_control:"Licht / Steckdose / Szene direkt zuweisen",card_name:"NextFloor",card_description:"Deine Wohnung in 3D (Neon).",stats:"{calls} Draw-Calls \xB7 {tris} Dreiecke",stats_fps:"{fps} B/s (langsamstes Bild {ms} ms)",stats_idle:"Ruhe (0 B/s)",stats_busy_floors:"Etagen",stats_busy_openings:"T\xFCren/Fenster",stats_busy_flash:"Blitz",stats_busy_roof:"Dach",stats_busy_flow:"Stromfluss",stats_busy_effect:"Farbeffekt",stats_busy_robot:"Roboter",stats_busy_orbit:"Kamerafahrt",stats_busy_tint:"Raumfarbe",stats_low:"Stufe Tablet, Pixeldichte {r}",stats_full:"volle Stufe, Pixeldichte {r}",floors_apart:"Auseinander",floors_stacked:"Gestapelt",roof_keep:"Dach bleibt",roof_keep_hint:"Das Dach bleibt beim Heranzoomen auf dem Haus, statt sich zu heben und auszublenden",floor_rooms_one:"1 Raum",floor_rooms:"{n} R\xE4ume",quality:"Qualit\xE4t",quality_auto:"Auto",quality_low:"Tablet",quality_high:"Hoch",state_on:"An",state_off:"Aus",state_open:"Offen",state_closed:"Zu",state_opening:"\xD6ffnet",state_closing:"Schlie\xDFt",state_playing:"Spielt",state_paused:"Pause",state_idle:"Bereit",state_locked:"Verriegelt",state_unlocked:"Entriegelt",state_detected:"Erkannt",state_clear:"Frei",state_unavailable:"Nicht verf\xFCgbar",state_heat:"Heizen",state_cool:"K\xFChlen",state_auto:"Automatik",state_heat_cool:"Heizen/K\xFChlen",state_dry:"Entfeuchten",state_fan_only:"L\xFCften",devices:"Ger\xE4te",devices_none_area:"Verkn\xFCpfe den Raum mit einem Bereich, dann erscheinen dessen Ger\xE4te hier.",devices_none:"Im Bereich gibt es keine passenden Ger\xE4te.",devices_place_all_n:"Alle {n} platzieren \u2026",devices_place_all_confirm:"{n} Ger\xE4te auf einmal in den Raum setzen? (Strg+Z bzw. \u201ER\xFCckg\xE4ngig\u201C nimmt alle in einem Schritt zur\xFCck.)",devices_src_area:"Dieser Bereich",devices_src_other:"Andere Bereiche",devices_src_none:"Ohne Bereich",panel_hide:"Im Raumfenster ausblenden",panel_unhide:"Im Raumfenster wieder zeigen",panel_state_hide:"Zustand im Raumfenster ausblenden (z. B. ein Rollladen, der nur \u201Eunbekannt\u201C meldet)",panel_state_show:"Zustand im Raumfenster wieder zeigen",devices_place:"Platzieren",room_objects:"Objekte in diesem Raum",room_objects_linked:"Mit einer Entit\xE4t verkn\xFCpft",room_objects_locked:"Fixiert",devices_remove:"Entfernen",devices_hint:"Platzierte Ger\xE4te erscheinen in 3D. Im Plan lassen sie sich verschieben.",panel_lights:"Licht",panel_covers:"Rolll\xE4den",panel_climate:"Heizung",panel_media:"Medien",panel_switches:"Schalter",panel_sensors:"Sensoren",panel_scenes:"Szenen & Skripte",panel_announce:"\u{1F4E2} Durchsage",announce_placeholder:"Eigene Nachricht \u2026",announce_send:"Sagen",announce_sent:"Gesagt: \u201E{message}\u201C",announce_failed:"Durchsage fehlgeschlagen: {error}",announce_phrase_1:"Essen ist fertig!",announce_phrase_2:"Zeit f\xFCrs Bett!",announce_phrase_3:"Bitte runterkommen!",announce_phrase_4:"Wir fahren gleich los!",announce_phrase_5:"Der Hund muss raus!",state_recording:"Nimmt auf",state_streaming:"Streamt",panel_all_off:"Alle aus",readable:"Gut lesbar",view_only:"Nur ansehen",card_view_only:"Nur ansehen (nichts schalten)",view_only_hint:"Zeigt alles, schaltet aber nichts: Tippen, Regler und Schalter von NextFloor senden nichts an Home Assistant. Gut f\xFCr Wandtablets, die man aus Versehen ber\xFChrt. Das Detailfenster von Home Assistant bleibt bedienbar.",readable_hint:"Kr\xE4ftigere Kontraste und gr\xF6\xDFere Schrift \u2013 f\xFCr Wandtablets und alle, die so besser lesen.",plain:"Nur Grundriss",plain_hint:"Zeigt nur W\xE4nde, T\xFCren, Fenster und Treppen, ohne M\xF6bel. Ger\xE4te und ihre Pins bleiben.",right_back:"Rechtsklick = zur\xFCck",right_back_hint:"Ein kurzer Rechtsklick in der 3D-Ansicht geht einen Schritt zur\xFCck: vom Raum zur Etage, von der Etage zum Haus (wie ein Doppeltipp auf leere Fl\xE4che). Ziehen mit der rechten Taste verschiebt weiter die Ansicht.",stl:"3D-Druck (STL)",stl_hint:"Speichert das Haus als STL-Datei (W\xE4nde, B\xF6den, M\xF6bel und Au\xDFenfl\xE4chen aller Etagen) zum 3D-Drucken, im Ma\xDFstab 1:100 (ein Meter wird zu 10 mm). Fenster, Licht und Dach fehlen; ein Slicer repariert die Datei bei Bedarf.",card_plain:"Nur Grundriss",card_rooms:"Nur diese R\xE4ume",card_rooms_hint:"Die Karte zeigt nur die angehakten R\xE4ume mit ihren M\xF6beln, Ger\xE4ten, T\xFCren und Fenstern (zum Beispiel f\xFCr ein Tablet in der K\xFCche). Nichts angehakt: der ganze Plan.",card_templates:"Kartenvorlagen",card_templates_hint:"Eine Dashboard-Karte einmal hier einrichten (mit den Einstellungen der Karte) und auf jedem Tablet nur noch den Namen angeben: `template: k\xFCche_tablet`. \xC4nderungen hier erreichen alle Karten mit dieser Vorlage; was auf der Karte selbst steht, gilt vor der Vorlage.",template_name:"Neue Vorlage (Name)",template_add:"Vorlage anlegen",template_reload:"Bildschirme mit dieser Vorlage neu laden",template_reload_all:"Alle Bildschirme neu laden",template_use:"Auf der Dashboard-Karte: `template: {name}`",card_template:"Kartenvorlage",card_template_none:"keine (nur diese Karte)",card_readable:"Gut lesbar",all_off_n:"Alles aus ({n})",all_off_hint:"Schaltet Lichter, Schalter, Ventilatoren und Medien des Raums aus; zehn Sekunden lang l\xE4sst es sich r\xFCckg\xE4ngig machen.",all_off_done:"Alles aus.",all_off_undo:"R\xFCckg\xE4ngig",all_off_floor:"Alles aus im {floor} ({n} Ger\xE4te), zehn Sekunden lang r\xFCckg\xE4ngig zu machen",mood_save:"Stimmung speichern",mood_save_hint:"Speichert, wie die Lampen des Raums gerade leuchten, als Stimmung \u2013 ein Tipp darauf stellt sie sp\xE4ter wieder her, \u201E\u2192\u201C \xFCbertr\xE4gt sie auf einen anderen Raum.",mood_new:"Stimmung",mood_set:"Stimmung einstellen",mood_carry:"Auf einen anderen Raum \xFCbertragen",panel_all_on:"Alle an",view_options:"Ansicht: Qualit\xE4t, Look, Symbole, FPS",panel_all_open:"Alle auf",panel_all_close:"Alle zu",central:"Zentral: alle Lichter, Rolll\xE4den und Favoriten",central_house:"Ganzes Haus",central_lights:"Lichter",central_covers:"Rolll\xE4den",central_on:"An",central_off:"Aus",central_open:"Auf",central_close:"Zu",central_sure:"Sicher?",central_favorites:"Favoriten",central_no_favorites:"Noch keine Favoriten. Im Editor unter \u201EFavoriten\u201C legst du Szenen, Skripte und Schalter fest.",card_central:"Stern mit Zentral-Men\xFC",card_central_hint:"Alle Lichter und Rolll\xE4den der Etage oder des Hauses und die Favoriten aus dem Editor.",favorites:"Favoriten",favorites_hint:"Szenen, Skripte, Automationen, Tasten und Schalter f\xFCr das Zentral-Men\xFC (Stern) der 3D-Ansicht \u2013 Party, Anwesenheitssimulation, Verschattung, Bew\xE4sserung.",favorites_add:"Favorit hinzuf\xFCgen",favorite_floor:"Auf welcher Etage dieser Favorit erscheint",favorite_all_floors:"Alle Etagen",outside_hidden:"Drau\xDFen: Ger\xE4te ausblenden",outside_hidden_hint:"Ger\xE4te, die das Fenster \u201EDrau\xDFen\u201C nicht zeigen soll (sie bleiben im Plan).",outside_hidden_add:"Ger\xE4t ausblenden",outside_view_hint:"Ansicht f\xFCr \u201EDrau\xDFen\u201C: Dreh die 3D-Vorschau auf den Garten und \xFCbernimm sie. Beim \xD6ffnen von \u201EDrau\xDFen\u201C fliegt die Kamera dorthin.",outside_view_set:"Diese Ansicht f\xFCr Drau\xDFen",outside_view_reset:"Ansicht f\xFCr Drau\xDFen zur\xFCcksetzen",room_facts:"Raumfenster: angezeigte Angaben",room_fact_sun:"Sonnenstunden",room_fact_comfort:"Komfort",room_fact_air:"L\xFCftungshinweis",room_fact_circuits:"Stromkreise",background_handles_hint:"Das Bild hat jetzt Griffe wie ein M\xF6bel: ziehen verschiebt es, die Ecke unten rechts skaliert, der runde Griff oben dreht (mit Umschalt in 15\xB0-Schritten). Passt es, \u201EFertig\u201C tippen \u2013 dann liegt es fest.",background_fixed_hint:"Das Bild liegt fest, du kannst dar\xFCber zeichnen. Zum Anpassen \u201EVerschieben, skalieren und drehen\u201C tippen.",bg_level:"Gerade ausrichten",bg_level_cancel:"Ausrichten abbrechen",bg_level_first:"Tippe auf den Anfang einer Wand im Bild, die gerade (waagerecht oder senkrecht) sein soll.",bg_level_second:"Jetzt auf das Ende dieser Wand tippen \u2013 das Bild dreht sich passend.",bg_ruler:"Ma\xDFstab mit Lineal",bg_ruler_cancel:"Lineal abbrechen",bg_ruler_first:"Tippe im Bild auf den Anfang einer Strecke, deren L\xE4nge du kennst \u2013 etwa eine bema\xDFte Wand.",bg_ruler_second:"Jetzt auf das Ende der Strecke tippen.",bg_ruler_length_hint:"Im Plan gemessen: {m} m. Gib die echte L\xE4nge ein, das Bild wird passend skaliert.",bg_ruler_length:"Echte L\xE4nge (m)",bg_ruler_apply:"Ma\xDFstab \xFCbernehmen",thumbs_fold:"Etagenbilder zu Kn\xF6pfen einklappen",thumbs_show:"Etagenbilder wieder zeigen",room_start_view:"Ansicht als Start des Raums",room_start_view_hint:"Tippst du den Raum in 3D an, fliegt die Kamera genau so hin, wie die 3D-Ansicht rechts gerade steht \u2013 Blickwinkel, Zoom und Bildausschnitt. Erst 3D daneben einschalten, den Raum drehen und heranzoomen, dann tippen.",room_start_view_reset:"Startansicht des Raums entfernen (wieder von oben)",room_start_view_need_pane:"Schalte zuerst \u201E3D daneben\u201C ein und dreh und zoom den Raum so, wie er sich \xF6ffnen soll.",floor_start_view:"Ansicht als Start der Etage",floor_start_view_hint:"Diese Etage \xF6ffnet sich in 3D so, wie die 3D-Ansicht rechts gerade steht \u2013 etwa das Erdgeschoss von vorn und das Obergeschoss von hinten. Erst 3D daneben einschalten, drehen, dann tippen.",floor_start_view_reset:"Startansicht der Etage entfernen (wieder wie das Haus)",floor_start_view_need_pane:"Schalte zuerst \u201E3D daneben\u201C ein und dreh die Etage so, wie sie sich \xF6ffnen soll.",ambilight:"Leuchten hinter dem Fernseher (%)",ambilight_hint:"Wie kr\xE4ftig es hinter dem Fernseher leuchtet, solange er l\xE4uft. 0 schaltet es aus (zum Beispiel wenn du LED-Streifen am Fernseher hast), 100 ist die Standardst\xE4rke.",sound_rings:"Klangringe (%)",sound_rings_hint:"Wie gro\xDF die Ringe um den Lautsprecher werden, solange er spielt. 0 schaltet sie aus, Bild und Leuchten bleiben; 100 ist die Standardgr\xF6\xDFe. Die Gr\xF6\xDFe folgt au\xDFerdem der Lautst\xE4rke des Lautsprechers: leiser hei\xDFt kleiner.",screen_device:"Ger\xE4t am Bildschirm (optional)",screen_source:"Spielkonto {n} (optional)",screen_sources_hint:"F\xFCr eine Spielekonsole am Bildschirm: Das Ger\xE4t ist die Konsole, solange sie aus ist, bleibt der Bildschirm dunkel. Ein Spielkonto ist sein Sensor \u201EIm Spiel\u201C (Xbox-Integration), Spiel und Bild findet NextFloor dann selbst. Es zeigt das erste Konto, das gerade spielt. Ob die Konsole an ist, meldet der Xbox-Dienst von Microsoft; nach dem vollst\xE4ndigen Herunterfahren (Energiesparmodus oder Stecker gezogen) kann er noch \u201Ean\u201C melden, dann zeigt der Bildschirm wom\xF6glich ein Spiel von einer anderen Konsole.",glow_scale:"Leuchtst\xE4rke in 3D (%)",light_effects:"Effektanimationen in 3D",light_effects_hint:"Nur exakte HA-Effektnamen zuordnen. Ohne Zuordnung bleibt die HA-Farbe statisch. \xC4ndert nichts in Home Assistant.",light_effects_enabled:"Animationen f\xFCr diese Leuchte erlauben",light_effect_unmapped:"Nicht zugeordnet (statisch)",light_effect_add:"Exakten Effektnamen hinzuf\xFCgen",light_effect_name_limit:"Der exakte Effektname muss 1 bis 255 Zeichen lang sein. Er wird nicht gek\xFCrzt.",light_effect_count_limit:"Maximal 100 Zuordnungen. Entferne zuerst einen vorhandenen Eintrag.",light_effect_exists:"Dieser Effektname ist bereits zugeordnet. Die vorhandene Zuordnung bleibt erhalten.",light_animation_none:"Statisch",light_animation_rainbow:"Regenbogen (ersetzt Farbe)",light_animation_pulse:"Pulsieren (Intensit\xE4t)",light_animation_flicker:"Flackern (Intensit\xE4t)",glow_scale_hint:"Wie kr\xE4ftig die Leuchte in 3D leuchtet: unter 100 % d\xE4mpft helle LED-Streifen, damit der Raum nicht \xFCberstrahlt; \xFCber 100 % l\xE4sst eine schwache Lampe st\xE4rker leuchten. Schaltet nichts in Home Assistant.",vehicle_to_spot:"In Stellplatz umwandeln",vehicle_to_spot_hint:"Ein Fahrzeug als einfaches M\xF6bel steht immer da. Als Stellplatz erscheint es nur, wenn ein Sensor das Auto meldet, und dort verkn\xFCpfst du auch das Auto-Ger\xE4t (Ladestand, Reichweite, Schloss, Klima).",as_furniture:"Als M\xF6bel darstellen",as_furniture_hint:"Ersetzt den Pin durch ein M\xF6bel an derselben Stelle, das mit diesem Ger\xE4t verkn\xFCpft ist \u2013 etwa ein Lautsprecher f\xFCr einen Media Player oder eine Leuchte f\xFCr ein Licht. Strg+Z nimmt es zur\xFCck.",as_furniture_pick:"M\xF6bel w\xE4hlen \u2026",as_device:"Wieder als Ger\xE4te-Pin",as_device_hint:"Ersetzt das M\xF6bel durch den einfachen Pin seines Ger\xE4ts an derselben Stelle.",presets:"Sender und Playlists (Klang)",presets_hint:"Erscheinen im Schnellmen\xFC jedes Lautsprechers unter \u201EAbspielen\u201C, neben den Quellen des Players. F\xFCr einen Echo (Alexa Media Player): Art SPOTIFY, AMAZON_MUSIC oder TUNEIN und als Inhalt, was du sagen w\xFCrdest (\u201ERock Antenne\u201C). F\xFCr Sonos, Music Assistant und andere: Art music oder url mit einer Stream-Adresse oder einer URI.",preset_type:"Art",preset_type_hint:"media_content_type von play_media, z. B. music, url, playlist, SPOTIFY, AMAZON_MUSIC, TUNEIN",preset_content:"Inhalt",preset_content_hint:"media_content_id: Stream-URL, URI (spotify:playlist:\u2026) oder bei Alexa ein Suchbegriff",preset_speakers:"Nur auf diesen Lautsprechern (keiner = auf allen)",media_play:"Abspielen",media_pause:"Pause",media_previous:"Zur\xFCck",media_next:"Weiter",media_volume:"Lautst\xE4rke",media_sources:"Quellen",preset_add:"Sender oder Playlist",own_buttons:"Eigene Kn\xF6pfe",own_buttons_hint:"Erscheinen im Zentral-Men\xFC (Stern) unter den Favoriten: eine Dashboard-Seite \xF6ffnen, die Details einer Entit\xE4t zeigen, einen Dienst aufrufen oder ein browser_mod-Popup mit deiner eigenen Karte \xF6ffnen.",own_alerts:"Eigene Warnungen",circuits:"Sicherungskasten",circuits_hint:"Die Stromkreise mit den R\xE4umen, die an ihnen h\xE4ngen. Das Raum-Panel nennt sie, und die Suche findet sie (\u201EF12\u201C).",circuit_name:"Name",circuit_new:"Neuer Stromkreis",circuit_add:"Stromkreis hinzuf\xFCgen",circuit_add_room:"Raum hinzuf\xFCgen",own_alerts_hint:"Eine Zeile in der Warnleiste der 3D-Ansicht, solange eine Entit\xE4t in einem Zustand ist \u2013 \u201EWassertank leer\u201C vom Saugroboter, \u201ESp\xFClmaschine fertig\u201C. Mehrere Zust\xE4nde mit Komma; bei Zahlen <20 oder >80.",alerts_max:"Warnungen gleichzeitig",alerts_rows:"Zeilen der Warnleiste",alerts_bar_hint:"Gilt f\xFCr alle Warnungen der 3D-Ansicht. Weitere Warnungen zeigt \u201E+N\u201C, ein Tipp darauf klappt alle aus; mit zwei Zeilen brechen sie in eine zweite Zeile um.",own_alert_entity:"Wenn \u2026",own_alert_state:"\u2026 im Zustand ist (leer = an)",own_alert_text:"\u2026 dann diese Warnung",own_alert_color:"Farbe",own_alert_tap:"Antippen",own_alert_tap_info:"\xF6ffnet die Details",own_alert_tap_toggle:"schaltet die Entit\xE4t",own_alert_tap_room:"springt in den Raum",own_alert_house:"Ganzes Haus",own_alert_new:"Neue Warnung",own_alert_add:"Warnung hinzuf\xFCgen",today:"Heute",tomorrow:"Morgen",today_days:"Tage auf der Karte \u201EHeute\u201C",today_days_one:"Nur heute",today_days_n:"{n} Tage",forecast:"Wettervorhersage",forecast_hint:"Eine kleine Karte mit den n\xE4chsten Tagen der Wetter-Entit\xE4t (Einstellungen): Wetter, H\xF6chst- und Tiefstwert, Regen. Sie steht in einer oberen Ecke der 3D-Ansicht, oben rechts unter der Karte \u201EHeute\u201C.",forecast_days:"Vorhersage",forecast_off:"Aus",forecast_corner:"Ecke",today_none:"Heute steht nichts an.",today_calendars:"Kalender f\xFCr \u201EHeute\u201C",today_calendars_hint:"Die Termine dieser Kalender stehen oben rechts in der 3D-Ansicht auf der Karte \u201EHeute\u201C, zusammen mit den M\xFClltonnen, die heute oder morgen abgeholt werden. Ein Tipp auf den Titel klappt die Karte ein.",own_button_state:"Leuchtet, solange \u2026 an ist (optional)",own_button_label:"Beschriftung",own_button_action:"Aktion",own_button_new:"Neuer Knopf",own_button_add:"Eigener Knopf",own_action_navigate:"Seite \xF6ffnen",own_action_more_info:"Details einer Entit\xE4t",own_action_service:"Dienst aufrufen",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Pfad",own_target_more_info:"Entit\xE4t",own_target_service:"Dienst (domain.service)",own_data:"Daten (JSON)",own_data_hint:'F\xFCr einen Dienst seine Daten, f\xFCr fire-dom-event der Inhalt des Ereignisses, z. B. {"browser_mod": {"service": "browser_mod.popup", "data": {\u2026}}}.',own_data_bad:"Kein g\xFCltiges JSON-Objekt.",panel_no_area:"Dieser Raum ist mit keinem Bereich verkn\xFCpft. Im Editor kannst du ihn verkn\xFCpfen.",panel_empty:"F\xFCr diesen Raum sind keine Ger\xE4te im Grundriss. Im Editor lassen sich Ger\xE4te platzieren oder mit \u2606 f\xFCrs Raumfenster ausw\xE4hlen.",close:"Schlie\xDFen",panel_fold:"Einklappen (Raum bleibt sichtbar)",panel_unfold:"Wieder aufklappen",brightness:"Helligkeit",color_temp:"Farbtemperatur",color_pick:"Farbe w\xE4hlen",color:"Farbe",position:"Position",cover_open:"Auf",cover_stop:"Stopp",cover_tilt:"Lamellen",cover_tilt_open:"Lamellen auf",cover_tilt_close:"Lamellen zu",cover_close:"Zu",target_temp:"Soll",current_temp:"Ist",temp_down:"K\xE4lter",temp_up:"W\xE4rmer",volume:"Lautst\xE4rke",play_pause:"Wiedergabe/Pause",previous:"Zur\xFCck",next:"Weiter",run:"Ausf\xFChren",details:"Details",hold_hint:"Antippen schaltet \xB7 lange dr\xFCcken \xF6ffnet Details",tool_opening:"T\xFCr & Fenster",tool_furniture:"M\xF6bel",qm_off:"Aus",find:"Suchen",find_placeholder:"Wo ist \u2026? Ger\xE4t oder Raum",find_none:"Nichts gefunden",swipe_off:"Aus",panel_pin:"Im Raumfenster zeigen",panel_unpin:"Nicht im Raumfenster zeigen",devices_panel_hint:"Das Raumfenster zeigt die Ger\xE4te im Grundriss. \u2606 nimmt ein Ger\xE4t zus\xE4tzlich ins Raumfenster auf, ohne es zu platzieren.",card_section_view:"Ansicht",card_size:"Gr\xF6\xDFe",card_size_fixed:"Feste H\xF6he",card_size_fill:"Bildschirm f\xFCllen",card_fill_hint:"Am besten in einer Dashboard-Ansicht vom Typ \u201EPanel (1 Karte)\u201C \u2013 dann nimmt die Karte den ganzen Platz ein.",card_controls:"Schalter in der Karte",card_floor_thumbs:"Etagen als Mini-Ansichten",card_floor_thumbs_hint:"Kleine Bilder der Etagen am Rand \u2013 antippen wechselt die Etage",card_floor_thumbs_hint_start:"Die gew\xE4hlte Etage ist dann die Start-Etage \u2013 mit den Bildern am Rand wechselt man zu den anderen",card_floor_thumbs_folded:"Mini-Ansichten eingeklappt starten",card_floor_thumbs_folded_hint:"Nur kleine Etagen-Kn\xF6pfe am Rand \u2013 der Pfeil klappt die Bilder trotzdem auf",card_room_names:"Raumnamen anzeigen",card_device_names:"Ger\xE4tenamen anzeigen",card_section_kiosk:"Wandtablet (Kiosk)",card_section_features:"Funktionen",card_weather_plan:"wie im Plan eingestellt",card_pro_hint:"Bewegungsspur und Kamerawand geh\xF6ren zum Kameras: Die Spur zeigt die letzte halbe Stunde, die Wand alle Kameras des Plans.",card_idle_return:"Zur\xFCck zur Startansicht nach",card_idle_off:"Nie",card_idle_min:"{n} min ohne Bedienung",card_idle_hint:"Nach der Wartezeit schlie\xDFt die Karte den Raum und zeigt wieder die Startansicht.",card_night:"Nachtdimmung",card_night_off:"Aus",card_night_sun:"Nach Sonnenstand",card_night_time:"Zeitraum",card_night_range:"Zeitraum (z. B. 22:00-06:00)",card_idle_orbit:"Kamerafahrt als Bildschirmschoner",card_idle_orbit_hint:"Nach der R\xFCckkehr dreht sich die Ansicht langsam, bis jemand das Tablet ber\xFChrt",card_dashboard:"Knopf zu einem Dashboard (Pfad)",card_dashboard_label:"Beschriftung des Knopfs",card_dashboard_hint:"Ein Knopf oben rechts in der Karte \xF6ffnet das Dashboard oder die Ansicht mit diesem Pfad, z. B. /lovelace/home oder /dashboard-haus/0. Ohne Beschriftung zeigt er \u2302.",card_alerts:"Warnungen anzeigen",card_alerts_hint:"Rauch, Gas, CO, Wasser, Alarmanlage und offene Fenster bei Regen: der Raum pulsiert, oben erscheint ein Hinweis",card_alert_jump:"Bei neuer Warnung zum Raum springen",card_alert_jump_hint:"Die Ansicht wechselt selbst zur Etage und zum Raum der Warnung",card_scenes:"Szenen-Kn\xF6pfe im Raum",card_scenes_hint:"Szenen und Skripte des Bereichs als Kn\xF6pfe unter der 3D-Ansicht, wenn ein Raum gew\xE4hlt ist",card_sensor_bar:"Eigene Sensoren oben",card_sensor_bar_hint:"Die im Editor gew\xE4hlten Sensoren (Einstellungen) oben links auf der Karte",card_central_open:"Sternmen\xFC offen und gro\xDF",card_central_open_hint:"Favoriten und eigene Kn\xF6pfe stehen von Anfang an offen, eine Nummer gr\xF6\xDFer",card_keep_camera:"Kamera beim Etagenwechsel behalten",card_keep_camera_hint:"Gleiche Seite, H\xF6he und Entfernung auf jeder Etage, auch nach \u201EAlle Etagen\u201C",card_today:"Karte \u201EHeute\u201C",card_today_hint:"Termine von heute und f\xE4llige M\xFClltonnen oben rechts",card_announcements:"Durchsagen",card_announcements_hint:"Durchsagen (Aktion \u201ENextFloor: Durchsage\u201C) erscheinen gro\xDF auf der Karte, mit Gong und gesprochen",weather_short:"Wetter",time_of_day:"Tageszeit",time_of_day_hint:"Zeigt Sonne, Licht, Schatten und Look zu einer anderen Uhrzeit von heute. Noch einmal tippen zeigt wieder das Jetzt.",menu_open:"Men\xFC offen",menu_open_hint:"Das Sternmen\xFC mit Favoriten und eigenen Kn\xF6pfen steht auf diesem Ger\xE4t von Anfang an offen, eine Nummer gr\xF6\xDFer \u2013 f\xFCr ein Wandtablet, das vor allem Szenen schaltet.",keep_camera:"Kamera behalten",keep_camera_hint:"Beim Wechsel der Etage bleibt die Kamera auf derselben Seite, H\xF6he und Entfernung, statt die neue Etage von der Startseite aus einzupassen.",view_zoom:"Zoom",view_zoom_hint:"Wie nah die eingepassten Ansichten kommen \u2013 auf kleinen Tablets wirkt das Haus gr\xF6\xDFer.",weather_entity:"Wetter-Entit\xE4t",weather_effects:"Wetter-Effekte in 3D",card_weather_density:"Regen- und Schneemenge",card_weather_density_hint:"Weniger Tropfen und Flocken als das Wetter meldet; Wolken, Nebel und Blitze bleiben",weather_effect_rain:"Regen",weather_effect_snow:"Schnee",weather_effect_fog:"Nebel (graut die Szene ein)",weather_effect_clouds:"Wolken dunkeln Himmel und Sonne ab",weather_effect_lightning:"Blitze bei Gewitter",weather_effect_sky:"Sonne und Mond am Himmel",rain_warning:"Warnung: Fenster offen bei Regen",sun_patches:"Sonnenlicht und Schatten",sun_patches_hint:"Mit eingestellter Nordrichtung f\xE4llt das Sonnenlicht aus sun.sun als helle Flecken durch die Fenster auf den Boden, und das Haus wirft seinen Schatten auf das Grundst\xFCck. Ohne Haken bleiben Boden und Grundst\xFCck ohne Sonnenflecken und Schatten.",sun_arc:"Sonnenbogen und Kompass",sun_arc_hint:"Zeichnet den Weg der Sonne von heute als Bogen \xFCber das Grundst\xFCck, mit einem Ring und den Himmelsrichtungen am Boden (Norden rot). Braucht die Position deines Zuhauses in Home Assistant.",weather_entity_hint:"Welche Wetter-Entit\xE4t den Himmel ums Haus steuert. \u201EAutomatisch\u201C nimmt die erste gefundene.",weather_hint:"Wetter am Haus: Regen und Schnee fallen mit dem echten Wind, Wolken ziehen mit Schatten \xFCbers Grundst\xFCck, Blitze, Nebel, Sonne und Mond",card_weather:"Wetter drau\xDFen",card_weather_hint:"Regen, Schnee, Hagel, Wolken mit Schatten, Blitze und Nebel aus der ersten Wetter-Entit\xE4t (weather_entity w\xE4hlt eine andere); auf Stufe Tablet weniger Teilchen",alerts:"Warnungen",alert_smoke:"Rauch: {name}",alert_gas:"Gas: {name}",alert_co:"Kohlenmonoxid: {name}",alert_water:"Wasser: {name}",alert_alarm:"Alarm ausgel\xF6st",alert_alarm_by:"Alarm ausgel\xF6st durch {cause}",alert_alarm_pending:"Alarm wird ausgel\xF6st",alert_window_rain:"Fenster offen bei Regen: {name}",alert_power_outage:"Stromausfall: {name}",alert_contact_lost:"Kontakt antwortet nicht: {name}",rain_sensor:"Regensensor (eigene Wetterstation)",rain_sensor_inverted:"Regensensor umkehren",rain_sensor_inverted_hint:"F\xFCr Sensoren, die bei Regen \u201Eaus\u201C (oder 0) melden und bei Trockenheit \u201Eein\u201C.",outage_sensor:"Sensor f\xFCr Stromausfall",outage_hint:"Ein Bin\xE4rsensor der Klasse Strom, der aus ist, ein anderer Bin\xE4rsensor, der an ist, ein Status wie \u201Eoff_grid\u201C oder \u201Ebackup\u201C oder eine Spannung unter 50 V l\xF6sen eine Warnung f\xFCrs ganze Haus aus.",contact_warning:"Warnen, wenn ein T\xFCr- oder Fensterkontakt nicht erreichbar ist",contact_warning_hint:"Ist ein Kontakt 10 Minuten lang \u201Enicht verf\xFCgbar\u201C (leere Batterie, au\xDFer Funkreichweite), sieht das Fenster in 3D geschlossen aus, obwohl es keiner wei\xDF. Dann nennt ein Hinweis den Kontakt. Ein Neustart von Home Assistant warnt nicht.",night_lock_warning:"Nachts warnen, wenn eine T\xFCr nicht abgeschlossen ist",night_lock_warning_hint:"Zwischen 22 und 6 Uhr nennt ein Hinweis die T\xFCrschl\xF6sser des Plans, die offen stehen.",alert_unlocked_night:"Nicht abgeschlossen: {name}",motion_markers_active:"Bewegungsmelder nur zeigen, wenn sie etwas erkennen",motion_markers_active_hint:"Gilt f\xFCr Bewegungs-, Anwesenheits- und Pr\xE4senzmelder. Ein Melder, dessen Symbol auf immer zeigen steht, bleibt sichtbar.",room_double_tap:"Doppeltipp auf einen Raum",room_double_tap_hint:"Ein Doppeltipp auf einen Raum schaltet seine Lichter aus, wenn eins an ist, sonst alle an. Ger\xE4te mit \u201EErst fragen\u201C bleiben immer au\xDFen vor.",room_double_tap_area:"Lampen im Plan und alle Lichter des Bereichs",room_double_tap_plan:"Nur Lampen im Plan",room_double_tap_off:"Nichts schalten",card_room_double_tap_auto:"Wie im Plan eingestellt",status_entities:"Eigene Sensoren oben in der 3D-Ansicht",status_add:"Sensor hinzuf\xFCgen",status_name:"Anzeigename",status_entities_hint:"Zum Beispiel Au\xDFentemperatur, Alarmanlage oder Luftqualit\xE4t: Sie stehen oben links mit Name und Wert, auch in einem ge\xF6ffneten Raum. Antippen \xF6ffnet die Details. Bis zu 12.",announce_tts:"Text-zu-Sprache f\xFCr Durchsagen",announce_phrases:"S\xE4tze f\xFCr Durchsagen (einer pro Zeile)",announce_volume:"Durchsage-Lautst\xE4rke (%)",announce_phrases_hint:"Leer: die mitgelieferten S\xE4tze. Durchsagen gibt es auch als Aktion \u201ENextFloor: Durchsage\u201C f\xFCr Automationen \u2013 auf den Lautsprechern der R\xE4ume und auf jedem offenen NextFloor-Bildschirm.",opening_rain_warning:"Bei Regen warnen",opening_light_well:"Lichtschacht davor",sill_boards:"Fensterbank",sill_boards_auto:"Automatisch",sill_boards_none:"Keine",sill_boards_inside:"Nur innen",sill_boards_outside:"Nur au\xDFen",room_names_short:"Raumnamen",device_names_short:"Ger\xE4tenamen",floor_stack_short_dim:"Abgedunkelt",floor_stack_short_stacked:"Gestapelt",floor_stack_short_single:"Einzeln",size_short_w:"B",size_short_d:"T",size_short_h:"H",import_error_not_json:"Die Datei ist kein JSON.",import_error_not_plan:"Die Datei ist kein NextFloor-Plan.",import_other_hint:"Aus Sweet Home 3D: die .sh3d-Datei hier importieren. Etagen, R\xE4ume, T\xFCren, Fenster und freie W\xE4nde werden \xFCbernommen, M\xF6bel nicht.",import_sh3d_found:"Sweet Home 3D: {floors} Etagen, {rooms} R\xE4ume, {openings} T\xFCren und Fenster, {walls} freie W\xE4nde ({furniture} M\xF6bel werden nicht \xFCbernommen).",import_dxf_found:"DXF: {rooms} R\xE4ume (geschlossene Polylinien) und {walls} freie W\xE4nde (Linien) auf einer Etage.",import_ifc_found:"In der IFC-Datei: {floors} Etagen, {rooms} R\xE4ume und {openings} T\xFCren und Fenster (die W\xE4nde zeichnet NextFloor aus den R\xE4umen).",import_roomplan_found:"Raumscan (RoomPlan): {rooms} R\xE4ume, {openings} T\xFCren und Fenster; {skipped} Objekte wurden nicht \xFCbernommen (M\xF6bel stellst du selbst).",import_error_roomplan_empty:"Im Raumscan sind keine W\xE4nde.",import_error_ifc_empty:"In der IFC-Datei sind keine R\xE4ume (IfcSpace) mit Grundriss.",import_error_dxf_empty:"In der DXF-Datei sind keine Linien oder Polylinien.",import_error_sh3d:"Das ist keine Sweet-Home-3D-Datei, die sich lesen l\xE4sst (es braucht Sweet Home 3D 5.3 oder neuer).",import_error_sh3d_empty:"In der Sweet-Home-3D-Datei sind keine R\xE4ume oder W\xE4nde.",export_name_template:"vorlage",export_name_backup:"sicherung",card_floor_stack:"Etagen darunter",floor_stack_dim:"Abgedunkelt",floor_stack_stacked:"Gestapelt (ganzes Haus bis hier)",floor_stack_single:"Ausgeblendet (nur diese Etage)",card_control_walls:"W\xE4nde hoch/Schnitt",card_control_floors:"Etagen auseinander",card_control_temperature:"Temperatur",card_control_humidity:"Feuchte",card_control_co2:"CO\u2082",card_controls_hint:"W\xE4nde hoch/Schnitt, Etagen auseinander und Temperatur, Feuchte, CO\u2082 zum Umschalten",controls_hide:"Bedienelemente ausblenden \u2013 nur die 3D-Ansicht bleibt",nav_wrap:"Leiste umbrechen: alle Etagen und R\xE4ume auf mehreren Zeilen",bars_unfold:"Schalter",nav_row:"Leiste in einer Zeile (seitlich scrollen)",controls_show:"Bedienelemente wieder einblenden",card_controls_hidden:"Mit ausgeblendeten Bedienelementen starten",card_controls_hidden_hint:"Nur die 3D-Ansicht; ein Auge unten links holt Leisten, Werte und Schalter zur\xFCck",card_controls_hide_after:"Bedienelemente ausblenden nach",card_hide_after_s:"{n} s ohne Ber\xFChrung",card_fullscreen_button:"Vollbild-Taste",card_fullscreen_button_hint:"Blendet das Dashboard drumherum aus (z. B. am Wandtablet)",fullscreen:"Vollbild",fullscreen_exit:"Vollbild beenden",card_section_show:"Anzeigen",card_floor:"Etage",card_floor_house:"Ganzes Haus (Etage antippen zum \xD6ffnen)",card_height:"H\xF6he (Pixel)",card_walls:"W\xE4nde",card_quality_hint:"\u201ETablet\u201C ist die sparsamste Stufe \u2013 ideal f\xFCr Fire-Tablets und andere Wandtablets.",card_flows_switch:"Schalter in der Karte",card_flows_on:"Immer an",card_flows_off:"Immer aus",holos:"Karten",holos_hint:"Die Live-Karten \xFCber dem Haus (Energiebilanz, Auto, Medien) ein- oder ausblenden",card_energy:"Energiewerte oben anzeigen",card_room_panel:"Raum-Details beim Antippen",card_room_buttons:"Raum-Kn\xF6pfe",card_room_buttons_hint:"Eine Reihe mit einem Knopf je Raum oben in der Karte \u2013 antippen \xF6ffnet den Raum, wie das Antippen im Modell",card_room_panel_hint:"Lichter und Rolll\xE4den des Raums in einem Seitenfenster",card_explode:"Etagen in der Hausansicht auseinanderziehen",card_roof_fade:"Dach beim Heranzoomen ausblenden",card_roof_fade_hint:"Aus: Das Dach bleibt auf dem Haus, auch wenn die Kamera nah herankommt.",card_stats:"Leistungsanzeige (Bilder pro Sekunde)",card_stats_hint:"Zum Pr\xFCfen, wie fl\xFCssig die Karte auf dem Ger\xE4t l\xE4uft",packs:"M\xF6bel-Packs",lib_badge_light:"Leuchte: l\xE4sst sich mit einem Licht verkn\xFCpfen und in 3D schalten",lib_badge_electric:"Elektrisch: l\xE4sst sich mit Entit\xE4t und Leistungssensor verkn\xFCpfen (schalten, Bild, Verbrauch)",lib_badge_hint:"M\xF6bel mit Symbol lassen sich mit Entit\xE4ten verkn\xFCpfen: Leuchten schalten, Bildschirme zeigen Bilder, Ger\xE4te ihren Verbrauch.",care_bin_today:"Heute Abholung",care_bin_tomorrow:"Morgen Abholung",care_bin_days:"In {n} Tagen",care_mail_yes:"Post ist da",care_mail_no:"Leer",care_plant_thirsty:"Durst",care_plant_ok:"Gut versorgt",care_time_left:"Noch {time}",care_entity_bin:"Abholtermin (Sensor)",care_entity_mail:"Post-Sensor",care_entity_plant:"Bodenfeuchte (Sensor)",care_thirsty_below:"Durst unter (%)",care_hint_bin:"Ein Sensor mit dem n\xE4chsten Abholtermin: Tage, ein Datum, \u201Eheute\u201C/\u201Emorgen\u201C oder die Integration Waste Collection Schedule. Am Tag davor und am Abholtag leuchtet die Tonne.",care_hint_mail:"Ein Sensor, der meldet, dass Post im Kasten ist (z. B. ein Kontakt an der Klappe). Dann leuchtet der Briefkasten.",care_hint_plant:"Ein Feuchtesensor in der Erde. Darunter leuchtet die Pflanze und meldet Durst.",lib_cat_lights:"Leuchten",lib_cat_seating:"Sitzen",lib_cat_tables:"Tische",lib_cat_storage:"Schr\xE4nke & Regale",lib_cat_beds:"Betten",lib_cat_kitchen:"K\xFCche",lib_cat_appliances:"Haushaltsger\xE4te",lib_cat_bath:"Bad",lib_cat_media:"TV & Audio",lib_cat_office:"B\xFCro",lib_cat_tech:"Technik",lib_cat_climate:"Heizung & Klima",lib_cat_energy:"Energie",lib_cat_garden:"Garten & Terrasse",lib_cat_plants:"Pflanzen",lib_cat_kids:"Kinder",lib_cat_fitness:"Fitness",lib_cat_pets:"Haustiere",lib_cat_workshop:"Werkstatt & Garage",lib_cat_music:"Musik & Atelier",lib_cat_season:"Saison & Deko",lib_cat_pictures:"Bilder & Rahmen",lib_cat_vehicles:"Fahrzeuge",lib_cat_building:"Treppen & Bauteile",lib_cat_decor:"Deko & Sonstiges",lib_favourites:"Favoriten",lib_recent:"Zuletzt benutzt",lib_for_room:"Passend zu {room}",lib_all_rooms:"Alle R\xE4ume zeigen",lib_linkable:"verkn\xFCpfbar",lib_lit:"leuchtet",lib_outdoor:"drau\xDFen",lib_fav_add:"Zu den Favoriten",lib_fav_remove:"Aus den Favoriten nehmen",lib_sizes:"Gr\xF6\xDFen",feature_name_energy:"Energiefluss",ext_tab:"Erweiterungen",ext_title:"Erweiterungen",models:"Eigene 3D-Modelle",models_hint:"F\xFCr manche Fahrzeuge kann NextFloor ein echtes 3D-Modell zeigen, wenn du eins besitzt. W\xE4hle die Datei (.glb) hier aus: NextFloor dreht sie richtig herum, macht sie leichter, markiert den Lack und legt sie auf deinem Home Assistant ab. Ohne Modell sieht das Fahrzeug aus wie bisher.",models_licence:"Die Dateien geh\xF6ren dir und bleiben auf deinem Home Assistant. NextFloor liefert keine Modelle mit; bitte pr\xFCfe, dass die Lizenz deines Modells die Nutzung in deiner Installation erlaubt.",model_add:"Modell hochladen \u2026",model_replace:"Modell ersetzen \u2026",model_remove:"Entfernen",model_present:"vorhanden",model_missing:"noch keins",model_remove_confirm:"Das Modell \u201E{id}\u201C von Home Assistant l\xF6schen?",model_removed:"Modell \u201E{id}\u201C gel\xF6scht.",model_uploaded:"Modell \u201E{id}\u201C hochgeladen ({size}). Lade das Panel neu, damit es erscheint.",model_upload:"Auf Home Assistant ablegen",model_info:"{triangles} Dreiecke, {size} m",model_front:"Vorderseite",model_front_hint:"Drehe das Modell, bis die Front zum Betrachter zeigt (schr\xE4g nach unten links in der Vorschau).",model_paint:"Lack (die Farbe, die du im Editor w\xE4hlst)",model_paint_preview:"Farbe in der Vorschau",model_detail:"Detailgrad",model_detail_light:"Leicht (Tablet)",model_detail_normal:"Normal",model_detail_fine:"Fein",model_result:"Ergebnis: {triangles} Dreiecke, {size}",model_error_not_glb:"Das ist keine .glb-Datei (bin\xE4res glTF). Exportiere das Modell als \u201EglTF binary\u201C.",model_error_compressed:"Die Datei ist komprimiert (Draco, Meshopt oder KTX). Exportiere sie ohne Kompression.",model_error_empty:"In der Datei ist nichts Dreidimensionales zu finden.",model_error_unreadable:"Die Datei l\xE4sst sich nicht lesen: {detail}",model_error_too_large:"Die Datei ist gr\xF6\xDFer als {max}. W\xE4hle einen geringeren Detailgrad.",model_upload_forbidden:"Nur Administratoren d\xFCrfen Modelle hochladen.",model_upload_too_large:"Home Assistant nimmt keine Dateien \xFCber {max} an. W\xE4hle einen geringeren Detailgrad.",model_upload_not_glb:"Home Assistant hat die Datei abgelehnt (kein bin\xE4res glTF).",model_upload_bad_id:"Die Modell-Kennung ist ung\xFCltig.",model_upload_other:"Das Hochladen hat nicht geklappt: {detail}",ext_intro:"Hier importierst du eigene M\xF6bel-Packs, l\xE4dst eigene 3D-Modelle hoch und bindest Plugins ein.",plugin:"Plugin",plugins_title:"Plugins",plugins_intro:"Plugins erweitern NextFloor um eigene Licht-Animationen, Ger\xE4te und Karten im Raum-Panel. Trag die Adresse eines Plugins ein (eine .js-Datei in /config/www, also /local/\u2026, aus HACS /hacsfiles/\u2026 oder https://\u2026).",plugins_docs:"Wie man ein Plugin schreibt",plugins_warning:"Plugins laufen mit denselben Rechten wie NextFloor in deinem Browser. Nimm nur Plugins, deren Quelle du vertraust.",plugins_off:"ausgeschaltet",plugins_error:"Fehler",plugins_loading:"wird geladen \u2026",plugins_nothing_registered:"geladen, hat aber nichts angemeldet",plugins_loaded:"aktiv",plugins_reload_hint:"Wirkt nach dem Neuladen der Seite",plugins_remove:"Entfernen",plugins_none:"Noch keine Plugins eingetragen.",plugins_from_dashboard:"\xDCber eine Dashboard-Ressource angemeldet",plugins_add:"Hinzuf\xFCgen",plugins_url_invalid:"Bitte eine .js-Adresse unter /local/\u2026, /hacsfiles/\u2026 oder https://\u2026 angeben.",plugins_exists:"Dieses Plugin ist schon eingetragen.",plugins_limit:"H\xF6chstens 20 Plugins.",packs_title:"M\xF6bel-Packs",packs_intro:"Eigene M\xF6bel als Pack (JSON) importieren: als Datei oder unten einf\xFCgen. {n} Packs sind mitgeliefert und immer da.",packs_docs:"Pack-Format",packs_none:"Noch keine eigenen Packs importiert.",community_title:"Community-M\xF6bel",community_intro:"M\xF6bel, die andere mit dem M\xF6bel-Baukasten gebaut und geteilt haben \u2013 gepr\xFCft und kostenlos. Bau deine eigenen:",community_builder:"M\xF6bel-Baukasten \xF6ffnen",community_how:"So teilst du deine",community_load:"Community-M\xF6bel laden",community_none:"Noch keine Community-M\xF6bel \u2013 sei die oder der Erste!",community_install:"Installieren",community_update:"Aktualisieren",community_installed:"Installiert",community_failed:"Die Community-M\xF6bel lie\xDFen sich nicht laden: {detail}",pack_import:"Pack-Dateien importieren \u2026",pack_paste:"JSON importieren",pack_paste_empty:"F\xFCge zuerst das JSON eines Packs ein.",pack_paste_not_json:"Das ist kein g\xFCltiges JSON: {detail}",pack_imported:"\u201E{name}\u201C von {publisher} importiert \u2013 {n} M\xF6bel",packs_imported_n:"{n} von {total} Packs importiert",pack_by:"von {publisher} \xB7 {n} M\xF6bel",pack_remove:"Entfernen",pack_builtin_tag:"Integriert",pack_remove_confirm:"Pack \u201E{name}\u201C entfernen? M\xF6bel daraus bleiben als einfache K\xE4sten im Plan.",pack_error_not_a_pack:'Das ist kein M\xF6bel-Pack (es fehlt "format": "nfpack").',pack_error_builtin:"Ein mitgeliefertes Pack hat schon diese ID.",pack_error_invalid_content:"Das Pack enth\xE4lt ung\xFCltige M\xF6bel: {detail}",pack_error_too_large:"Das Pack ist zu gro\xDF (h\xF6chstens 1 MB).",pack_error_needs_update:"Dieses Pack braucht eine neuere Version von NextFloor. Bitte zuerst aktualisieren (HACS \u203A NextFloor \u203A \u22EE \u203A \u201EInformationen aktualisieren\u201C \u203A \u201EHerunterladen\u201C), Home Assistant neu starten und dann noch einmal importieren.",pack_error_other:"Import fehlgeschlagen: {detail}",store_open:"Plugin-Store \xF6ffnen",store_close:"Plugin-Store schlie\xDFen",store_intro:"Gepr\xFCfte Plugins aus der Community. Jedes wird vor der Aufnahme angesehen und danach nicht mehr ver\xE4ndert.",store_submit:"Eigenes Plugin einreichen",store_empty:"Noch keine Plugins im Store.",store_failed:"Der Store lie\xDF sich nicht laden ({error}).",store_install:"Installieren",store_installed:"installiert",store_update:"Aktualisieren",store_confirm:`\u201E{name}\u201C von {author} installieren?

Ein Plugin l\xE4uft mit denselben Rechten wie NextFloor in deinem Browser. Die Datei wurde gepr\xFCft, ihr Inhalt ist festgelegt:
{url}`,manual:"Anleitung",manual_more:"Mehr erfahren",feature_text_energy:"Energieteilchen fliegen in B\xF6gen von den Solarfeldern zum Wechselrichter, zwischen Haus, Akku, Netz und Verbrauchern \u2013 schneller und dichter, je mehr Strom flie\xDFt. Die Module funkeln mit ihrer Produktion, eine Glaskarte \xFCber dem Dach zeigt die Bilanz und wie autark das Haus gerade ist.",live_autarky:"autark",live_fold:"Karte verkleinern",live_unfold:"Karte aufklappen",live_day_hint:"Die letzten 24 Stunden: Solar (Fl\xE4che) und Verbrauch (Linie)",live_week_hint:"Die letzten 7 Tage: Sonne {solar} kWh, Verbrauch {use} kWh (gelb: Sonne, hell: Verbrauch)",live_days:"Tage",live_car_away:"Unterwegs",live_car_charging:"L\xE4dt",live_car_plugged:"Eingesteckt",live_car_lock:"Verriegeln",live_car_unlock:"Entriegeln",live_car_unlock_confirm:"{name} wirklich entriegeln?",live_car_climate:"Klimatisierung",live_car_charge:"Laden starten/stoppen",live_media_prev:"Zur\xFCck",live_media_playpause:"Abspielen/Pause",live_media_next:"Weiter",live_media_volume:"Lautst\xE4rke",live_game_since:"seit {time}",live_game_achievements:"Erfolge und Gamerscore in diesem Spiel",live_car_device:"Auto (eine Entit\xE4t des Autos)",live_car_device_hint:"Ladestand, Reichweite, Laden, Stecker, Schloss und Klima findet NextFloor selbst am Ger\xE4t des Autos. Ohne Angabe nimmt es den Anwesenheitssensor des Stellplatzes.",live_car_departure_entity:"Abfahrtszeit (optional)",live_car_departure:"Abfahrt {time}",live_car_open:"Offen: {parts}",printer_printing:"druckt",printer_done:"fertig",printer_paused:"pausiert",printer_error:"Fehler",printer_idle:"bereit",printer_done_at:"fertig um {time}",printer_layer:"Schicht",printer_nozzle:"D\xFCse",printer_bed:"Bett",heatpump_heating:"heizt",heatpump_water:"macht Warmwasser",heatpump_cooling:"k\xFChlt",heatpump_defrost:"taut ab",heatpump_idle:"in Ruhe",heatpump_flow_return:"Vor- \u2192 R\xFCcklauf",heatpump_heat:"W\xE4rme",heatpump_power:"Strom",heatpump_outside:"au\xDFen",pack_missing_item:"M\xF6bel aus entferntem Pack",back_to_room:"Zur\xFCck zu {room}",back_to_floor:"Zur\xFCck zur Etage",hint_furniture:"Raum antippen, dann rechts ein M\xF6belst\xFCck w\xE4hlen \xB7 M\xF6bel ziehen (Alt: ohne Einrasten), an den Ecken die Gr\xF6\xDFe \xE4ndern",furniture_into:"Neue M\xF6bel kommen in die Mitte von \u201E{room}\u201C.",furniture_pick_room:"Tipp: Erst einen Raum antippen \u2013 dann landen neue M\xF6bel in seiner Mitte.",flows:"Stromfluss",flows_hint:"Energieb\xF6gen zwischen Solarfeldern, Wechselrichter, Akku, Netz und Verbrauchern ein- oder ausblenden",chk_title:"Einrichtung",chk_hint:"Was der Energiefluss braucht. Antippen springt an die Stelle.",chk_solar:"Solarfeld angelegt",chk_solar_add:"Ein Solarfeld aufs Dach legen",chk_meter:"Stromz\xE4hler mit Netzsensor",chk_meter_sensor:"Stromz\xE4hler: Netzsensor (W) fehlt",chk_meter_add:"Stromz\xE4hler anlegen",chk_inverter:"Wechselrichter mit Leistungssensor",chk_inverter_sensor:"Wechselrichter: Leistungssensor fehlt",chk_inverter_add:"Wechselrichter anlegen",chk_battery:"Stromspeicher mit Leistung und Ladestand",chk_battery_sensor:"Stromspeicher: Leistung oder Ladestand fehlt",chk_battery_opt:"Stromspeicher (optional)",chk_grid:"Netzanschluss gesetzt",chk_grid_opt:"Netzanschluss (optional, sonst automatisch)",energy_sign_grid:"Das Haus zeigt Einspeisung, obwohl die Sonne nichts liefert. Der Netzsensor hat wahrscheinlich das umgekehrte Vorzeichen.",energy_sign_battery:"Der Speicher l\xE4dt ohne Sonne und ohne Netzbezug. Sein Sensor hat wahrscheinlich das umgekehrte Vorzeichen.",energy_sign_flip:"Vorzeichen umkehren",help_title:"Hilfe und R\xFCckmeldung",help_hint:"Fehler bitte als Issue auf GitHub, W\xFCnsche als Diskussion \u2013 so geht nichts verloren, und alle sehen den Stand.",help_issue:"Problem melden",help_idea:"Idee vorschlagen",furn_name:"Name (optional)",furn_mirror:"Spiegeln",furn_mirror_hint:"Links und rechts vertauschen \u2013 das L-Sofa andersherum, der Schrank mit der T\xFCr auf der anderen Seite, die K\xFCchenzeile gespiegelt.",hint_opening:"Auf eine Wand tippen, um eine T\xFCr oder ein Fenster einzusetzen \u2013 die Art w\xE4hlst du danach rechts",preset_door:"T\xFCr",preset_door_double:"Doppelt\xFCr",preset_window:"Fenster",preset_window_double:"Fenster 2-fl\xFCgelig",preset_terrace:"Terrassent\xFCr",preset_terrace_double:"Terrassent\xFCr 2-fl\xFCgelig",preset_lift_slide:"Hebe-Schiebet\xFCr",preset_garage:"Garagentor",preset_front:"Haust\xFCr",opening_style:"Stil",sidelight_auto:"automatisch",sidelight_hinge:"Seitenteil an der Anschlagseite",sidelight_hinge_hint:"Das Seitenteil sitzt sonst gegen\xFCber dem Anschlag; mit Haken neben den B\xE4ndern.",sidelight_width:"Breite Seitenteil (m)",sidelight_width_left:"Seitenteil links (m)",sidelight_width_right:"Seitenteil rechts (m)",style_auto:"Automatisch ({style})",style_interior:"Zimmert\xFCr",style_front:"Haust\xFCr",style_front_glass:"Haust\xFCr mit Glasausschnitt",style_sidelight:"Haust\xFCr mit Seitenteil",style_sidelights:"Haust\xFCr mit 2 Seitenteilen",style_glass:"Glast\xFCr",style_sliding:"Schiebet\xFCr",style_passage:"Durchbruch (ohne T\xFCr)",style_standard:"Standard",style_bars:"Mit Sprossen",style_glass_wall:"Glaswand (feststehend)",preset_glass_wall:"Glaswand",glass_panes:"Glasfelder",glass_panes_auto:"automatisch (ca. 0,9 m)",glass_panes_hint:"0 = ein einziges Glas ohne Teilung, leer = Teilung etwa alle 0,9 m",flip_hinge:"Anschlag wechseln",flip_main_leaf:"Hauptfl\xFCgel wechseln",flip_hinge_hint:"Scharniere auf die andere Seite",flip_swing:"\xD6ffnungsrichtung umdrehen",flip_swing_hint:"Die T\xFCr schwenkt in den Raum oder zur anderen Seite",flip_window_side:"Innen/Au\xDFen tauschen",flip_window_side_hint:"Das Fenster \xF6ffnet zur anderen Seite der Wand, Rollo und Fensterbank wechseln mit",main_leaf:"Hauptfl\xFCgel (vom Raum aus)",contact_main:"Kontakt Hauptfl\xFCgel",contact_second:"Kontakt zweiter Fl\xFCgel",tool_outdoor:"Au\xDFen",tool_measure:"Nach Ma\xDF",hint_measure:"Startpunkt antippen, dann rechts die Wandl\xE4ngen mit Richtung eingeben",measure:"Raum nach Ma\xDF",measure_start:"Tippe im Plan auf den Startpunkt, z. B. eine Raumecke.",measure_from:"Start bei {x} / {z} m \u2013 antippen verschiebt den Start.",measure_length:"L\xE4nge der n\xE4chsten Wand (m)",measure_close:"Raum schlie\xDFen",measure_undo:"Letzte Wand weg",measure_gap:"L\xFCcke zum Start: {gap} m (wird beim Schlie\xDFen verbunden)",measure_hint:"Tipp: L\xE4nge eintippen und Pfeiltaste dr\xFCcken. Mit gemessenen Innenma\xDFen danach \u201EL\xFCcken schlie\xDFen\u201C.",rect_by_size:"Rechteck nach Ma\xDF",rect_add:"Rechteck anlegen",dir_up:"Nach oben",dir_down:"Nach unten",dir_left:"Nach links",dir_right:"Nach rechts",hint_outdoor:"Ziehen, um eine Au\xDFenfl\xE4che (Rasen, Terrasse, Pool \u2026) aufzuziehen",outdoor:"Au\xDFenfl\xE4che",outdoor_type:"Art",outdoor_height:"H\xF6he (m)",outdoor_offset:"H\xF6henversatz (m, \u2212 = tiefer)",outdoor_free_corner_hint:"Tipp: Beim Ziehen einer Ecke die Umschalttaste halten, dann bewegt sich nur diese Ecke und aus dem Rechteck wird eine freie Form.",outdoor_opacity:"Deckkraft (%)",outdoor_opacity_hint:"100 = undurchsichtig. Weniger macht die Fl\xE4che durchsichtig, etwa eine Einfahrt \xFCber dem Keller; der Umriss bleibt.",outdoor_outline:"Umrisslinie zeigen",outdoor_outline_hint:"Ohne Haken zeichnet die Fl\xE4che keine Leuchtlinie an ihrem Rand \u2013 f\xFCr gro\xDFe Grundst\xFCcke aus mehreren Rasenfl\xE4chen.",outdoor_corners_hint:"Ecken: ein + auf einer Kante f\xFCgt eine Ecke hinzu, Ziehen formt die Fl\xE4che, \xD7 entfernt eine Ecke.",outdoor_hint:"Au\xDFenleuchten (Wegleuchte, Garten-Spot, Wandleuchte au\xDFen) beleuchten alle Au\xDFenfl\xE4chen und die Fassade.",out_lawn:"Rasen",out_terrace:"Terrasse",out_path:"Weg",out_driveway:"Einfahrt",out_pool:"Pool",out_bed:"Beet",out_hedge:"Hecke",out_fence:"Zaun",out_wild:"Wildfl\xE4che",out_pergola:"Pergola / Rahmen",outdoor_open:"Offen (letzte Kante weglassen)",outdoor_open_hint:"Die Kante vom letzten zum ersten Punkt wird nicht gezeichnet \u2013 ein Zaun oder eine Pergola, die ans Haus lehnt.",fence_gates:"Tore im Zaun",gate_add:"+ Tor im Zaun",gate_edge:"Zaunseite",gate_kind:"Art",gate_single:"Gartentor",gate_double:"Doppeltor",gate_sliding:"Schiebetor",gate_offset:"Mitte ab Zaunanfang (m)",gate_width:"Breite (m)",gate_entity:"Antrieb oder Schalter",gate_contact:"Kontakt (an = offen)",fence_gates_hint:"Ein Tor ist eine L\xFCcke im Zaun mit Torpfosten und Fl\xFCgel. Mit einem Antrieb (Cover, Schalter, Hilfsschalter, Schloss) und/oder Kontakt geht es in 3D auf: Garten- und Doppeltor schwingen nach innen, ein Schiebetor f\xE4hrt hinter den Zaun.",outdoor_bracing:"X-Verstrebung",outdoor_cut:"Aus Fl\xE4chen ausschneiden",outdoor_cut_hint:"Jede Fl\xE4che, in der diese ganz liegt, bekommt hier ein Loch \u2013 ein Pool in der Terrasse, ein Teich oder eine Wildfl\xE4che im Rasen. Die Reihenfolge beim Zeichnen spielt keine Rolle. Ein Pool schneidet sich von selbst aus.",outdoor_area_hint:"Der Home-Assistant-Bereich dieser Fl\xE4che (Garten, Terrasse, Pool): seine Ger\xE4te und Sensoren stehen unter Drau\xDFen, und ein Pin auf der Fl\xE4che \xF6ffnet es.",pool_temp:"Wassertemperatur (optional)",pool_pump:"Pumpe / Filter (optional)",pool_pump_on:"Pumpe l\xE4uft",outdoor_slope:"Gef\xE4lle (m)",outdoor_slope_hint:"H\xF6henunterschied von der hohen zur tiefen Kante; die hohe Kante liegt auf dem H\xF6henversatz. Leuchten auf der Fl\xE4che folgen.",outdoor_slope_dir:"F\xE4llt nach",slope_x:"rechts (+X)",slope_nx:"links (\u2212X)",slope_z:"unten (+Z)",slope_nz:"oben (\u2212Z)",north:"Nordrichtung (\xB0 im Uhrzeigersinn von oben)",north_hint:"Die Nordrichtung braucht der Sonnenstand (Licht durch die Fenster).",map_on:"Echte Karte unter dem Plan anzeigen",map_lat:"Breitengrad",map_lon:"L\xE4ngengrad",map_use_ha:"Standort von Home Assistant \xFCbernehmen",map_opacity:"Sichtbarkeit (%)",map_zoom:"Detailstufe",map_zoom_coarse:"grob",map_zoom_fine:"fein",map_move:"Karte unter dem Plan verschieben",map_step:"Schritt",map_url:"Eigene Kachel-Adresse (leer = OpenStreetMap)",map_hint:"Dein Browser l\xE4dt die Kartenkacheln direkt vom Kartenserver (standardm\xE4\xDFig OpenStreetMap, bitte deren Nutzungsbedingungen beachten); solange die Karte aus ist, wird nichts geladen. Der Plan liegt auf der Karte, wie der Kompass es sagt \u2013 drehe den Kompass oder verschiebe die Karte, bis das Haus passt.",compass_title:"Kompass",compass_n_short:"N",compass_s_short:"S",compass_swap:"Nord \u2194 S\xFCd tauschen",compass_swap_hint:"Dreht den Kompass um 180\xB0. Zeichnung, Dachfl\xE4chen und Solarfelder bleiben, wie sie sind.",compass_hint:"Stimmt der Kompass nicht mit der Wirklichkeit \xFCberein, drehst du ihn hier \u2013 nichts muss neu gezeichnet werden. Sonnenlicht, Wind und die Himmelsrichtungen der Dachfl\xE4chen richten sich danach.",roof:"Dach",roof_none:"Kein Dach",roof_flat:"Flachdach",roof_gable:"Satteldach",roof_custom:"Dachfl\xE4chen (frei)",roof_sections:"Dachfl\xE4chen",roof_sections_hint:"Jede Dachfl\xE4che deckt ein Rechteck des Hauses ab, etwa das Wohnhaus, die Scheune oder einen Anbau \u2013 jede mit eigener Form, Firstrichtung, Traufh\xF6he und Neigung. Eine neue Fl\xE4che ziehst du im Plan auf; antippen w\xE4hlt sie aus, ziehen verschiebt sie, die Ecken \xE4ndern die Gr\xF6\xDFe.",roof_sections_start:"Dachfl\xE4chen aus den R\xE4umen erzeugen",roof_sections_regen:"Neu aus den R\xE4umen erzeugen",roof_sections_off:"Zur\xFCck zu einem Dach",roof_regen_confirm:"Alle Dachfl\xE4chen durch einen neuen Vorschlag aus den R\xE4umen ersetzen?",roof_section:"Dachfl\xE4che",roof_section_hint:"H\xF6hen z\xE4hlen vom Boden. Eine Seite mit tieferer Traufe zieht weiter herunter (Abschleppdach); Pultd\xE4cher steigen von der ersten Seite an.",roof_shape_gable:"Sattel",roof_shape_hip:"Walm",roof_shape_pent:"Pult",roof_shape_flat:"Flach",roof_shape_halfhip:"Kr\xFCppelwalm",roof_shape_pyramid:"Zelt",roof_shape_mansard:"Mansard",roof_shape_parapet:"Attika",roof_shape:"Form",roof_end_start:"Ende am Firstanfang",roof_end_end:"Ende am Firstende",roof_halfhip:"Kr\xFCppelwalm beginnt bei",roof_halfhip_hint:"Wie weit oben am Giebel die Walmfl\xE4che beginnt, als Anteil der Giebelh\xF6he: niedrig = ein gro\xDFer Walm, hoch = nur die Spitze ist abgewalmt.",roof_axis_x:"First \u2194",roof_axis_z:"First \u2195",roof_eave:"Traufe (m)",roof_pitch_short:"Neigung (\xB0)",roof_height:"H\xF6he (m)",roof_base:"Wandoberkante (m)",roof_rotation:"Drehung (\xB0)",roof_on_floor:"Sitzt auf Etage",roof_on_floor_hint:"Setzt den Abschnitt auf die Wandoberkante dieser Etage; Grundh\xF6he und Traufen wandern mit. In der 3D-Ansicht geh\xF6rt das Dach zu dieser Etage.",roof_base_hint:"Liegt sie unter der Deckenh\xF6he des Geschosses darunter, enden dessen W\xE4nde an der Dachunterseite: Kniestock an der Traufe, Giebel bis zum First, Innenw\xE4nde an der Schr\xE4ge. Im Grundriss zeigen gestrichelte Linien, wo 1,5 m und 2 m Kopfh\xF6he bleiben.",roof_ridge_height:"Firsth\xF6he",roof_side_top:"oben",roof_side_bottom:"unten",roof_side_left:"links",roof_side_right:"rechts",roof_swap:"Seiten tauschen",roof_open:"\xDCberdachung (Pfosten statt W\xE4nde, durchsichtig)",roof_open_short:"\xDCberdachung",roof_dormer:"Gaube",roof_dormer_hint:"Eine Gaube auf dieser Dachseite: 2 m breit, Front an der Traufwand, Traufe 1,4 m \xFCber der Dachtraufe, Satteldach. Danach verschieben, Breite und H\xF6hen \xE4ndern wie bei jeder Dachfl\xE4che; die Hauptfl\xE4che \xF6ffnet sich darunter, die Wand des Dachgeschosses steigt bis zur Gaube \u2013 dort passt ein Fenster.",roof_outline:"Umriss des Geschosses \xFCbernehmen",roof_outline_hint:"Ein Flachdach als freie Form: \xFCbernimmt den Umriss der R\xE4ume des angezeigten Geschosses (auch L- oder Z-f\xF6rmig) als eine Fl\xE4che ohne Kanten. Die Ecken lassen sich danach ziehen.",roof_points_hint:"Freie Form: Ziehe die Ecken im Plan, ein + auf einer Kante f\xFCgt eine Ecke hinzu, \xD7 entfernt eine. Zur\xFCck zum Rechteck l\xF6scht die Form.",roof_rect:"Zur\xFCck zum Rechteck",roof_open_hint:"F\xFCr Terrassendach oder Carport: Statt W\xE4nden tragen Pfosten und Balken das Dach, die Fl\xE4che ist durchsichtig. Wo die \xDCberdachung an die Hauswand st\xF6\xDFt, liegt sie auf der Wand auf.",roof_swap_hint:"Dreht das Dach um: Die beiden Seiten tauschen Traufe und Neigung, ein Pultdach steigt in die andere Richtung.",roof_pitch:"Dachneigung (\xB0)",roof_overhang:"Dach\xFCberstand (m)",roof_overhang_sides:"\xDCberstand je Seite",roof_overhang_a:"\xDCberstand Traufe A (m)",roof_overhang_b:"\xDCberstand Traufe B (m)",roof_overhang_u0:"\xDCberstand Giebel vorn (m)",roof_overhang_u1:"\xDCberstand Giebel hinten (m)",roof_overhang_auto:"Wieder automatisch",roof_overhang_sides_hint:"Ohne eigene Werte ist der \xDCberstand automatisch: \xFCberall gleich, au\xDFer wo der Dachteil ans Haus st\xF6\xDFt (dort keiner).",roof_ridge:"First",roof_ridge_long:"Entlang der langen Seite",roof_ridge_short:"Entlang der kurzen Seite (z. B. Reihenhaus)",device:"Ger\xE4t",lamp_mount:"Lampe",lamp_ceiling:"Deckenleuchte",lamp_floor:"Stehlampe",lamp_table:"Tischlampe",lamp_wall:"Wandleuchte",marker_height:"H\xF6he des Symbols (m)",height_auto:"H\xF6he automatisch",device_centre:"In Raummitte",lights_spread:"Deckenlampen gleichm\xE4\xDFig verteilen",devices_search:"Ger\xE4te suchen \u2026",devices_more:"+{n} weitere",devices_less:"weniger",panel_more:"Weitere Ger\xE4te des Bereichs ({n})",panel_less:"Weniger anzeigen",gaps_close:"L\xFCcken schlie\xDFen",gaps_hint:"R\xE4ume mit bis zu 60 cm Abstand oder \xDCberlappung an einer gemeinsamen Wand zusammenf\xFChren; ein Abstand wird die Innenwandst\xE4rke.",rooms_as_drawn:"R\xE4ume wie gezeichnet",rooms_as_drawn_hint:"Die R\xE4ume bleiben genau so, wie du sie gezeichnet hast (an den Innenkanten). Zwischen zwei R\xE4umen mit Abstand f\xFCllt eine Wand die L\xFCcke, statt dass jeder Raum eine eigene Au\xDFenwand hineinwachsen l\xE4sst. T\xFCren und Fenster sitzen dann in der Wand dazwischen; ihre Dicke ist der Abstand. \u201EL\xFCcken schlie\xDFen\u201C wird daf\xFCr nicht gebraucht.",gaps_not_needed:"Mit \u201ER\xE4ume wie gezeichnet\u201C (Einstellungen) f\xFCllen W\xE4nde die L\xFCcken, die R\xE4ume bleiben, wo sie sind.",gaps_none:"Keine L\xFCcken zwischen R\xE4umen gefunden.",rooms_from_walls:"R\xE4ume aus W\xE4nden",rooms_from_walls_hint:"Macht aus jedem Bereich, den die gezeichneten W\xE4nde umschlie\xDFen, einen Raum zum Benennen. Bestehende R\xE4ume bleiben. Einzeln geht es auch: mit dem Rechteck-Werkzeug in einen umschlossenen Bereich tippen.",rooms_from_walls_none:"Keine geschlossenen Bereiche ohne Raum gefunden. Die W\xE4nde m\xFCssen sich ber\xFChren und rundum schlie\xDFen.",rooms_from_walls_covered:"Die W\xE4nde schlie\xDFen Bereiche, die aber schon in einem bestehenden Raum liegen (z. B. dem Haus-Umriss als Raum). L\xF6sche diesen Raum oder zeichne den Umriss mit dem Wandwerkzeug.",wall_side:"Wand liegt",wall_side_hint:"Wo die neue Wand zur gezogenen Linie liegt: mittig auf ihr, oder links bzw. rechts davon (die Linie ist dann die Au\xDFenkante der Wand, in Zugrichtung gesehen).",wall_side_center:"mittig",wall_side_left:"links der Linie",wall_side_right:"rechts der Linie",rooms_from_walls_done:"{n} R\xE4ume aus den W\xE4nden angelegt. Jetzt nur noch benennen.",gaps_closed:"{n} Stellen geschlossen.",gaps_closed_wall:"{n} Stellen geschlossen, Innenwand jetzt {t} m.",fps:"FPS",fps_title:"Leistungsanzeige (Bilder pro Sekunde)",hint_garage:"Auf eine Wand tippen, um ein Garagentor einzusetzen",opening_garage:"Garagentor",garage_hint:"Das Tor folgt einem Garagen-Cover (Position oder offen/zu) oder einem Garagentor-Kontakt aus dem Bereich des Raums.",door_hint:"Mit T\xFCrkontakt schwenkt das T\xFCrblatt auf, ohne Sensor steht es halb offen.",hint_door:"Auf eine Wand tippen, um eine T\xFCr einzusetzen",hint_window:"Auf eine Wand tippen, um ein Fenster einzusetzen",opening_door:"T\xFCr",opening_window:"Fenster",opening_type:"Art",opening_position:"Mitte ab Ecke (m)",sill:"Br\xFCstung (m)",opening_height:"H\xF6he (m)",hinge:"Anschlag (vom Raum aus)",hinge_left:"Links",hinge_right:"Rechts",cover_entity:"Rollladen",door_cover:"Antrieb (T\xFCr oder Tor mit Motor)",cover_position_entity:"Positions-Sensor (live)",cover_position_invert:"Sensor z\xE4hlt umgekehrt (0 = offen)",contact_entity:"Kontakt",sensor_kind:"Sensor-Art",sensor_kind_contact:"Fensterkontakt (offen/zu)",sensor_kind_handle:"Griff-Sensor (offen/gekippt/zu)",sensor_kind_contact_tilt:"Kontakt + Kipp-Sensor",handle_entity:"Griff-Sensor",handle_main:"Griff-Sensor Hauptfl\xFCgel",leaf_main:"Hauptfl\xFCgel",leaf_second:"Zweiter Fl\xFCgel",tilt_entity:"Kipp-Sensor",tilt_angle_entity:"Kippwinkel-Sensor (\xB0, optional)",tilt_angle_max:"Winkel f\xFCr \u201Eganz gekippt\u201C (\xB0)",tilt_angle_offset:"Offset: Winkel bei geschlossenem Fenster (\xB0)",tilt_angle_invert:"Winkel z\xE4hlt andersherum",door_shut:"Ohne Sensor geschlossen zeigen",door_shut_hint:"Eine T\xFCr ohne Kontakt steht in 3D halb offen, damit man sie als T\xFCr erkennt. Mit Haken wird sie geschlossen gezeichnet \u2013 Haust\xFCr, Carport, Nebent\xFCr.",door_angle:"\xD6ffnungswinkel",door_angle_default:"Standard",door_angle_hint:"Wie weit das T\xFCrblatt aufgeht. Mit Sensor \xF6ffnet es so weit, sobald er \u201Eoffen\u201C meldet; ohne Sensor steht es so weit offen (statt halb). Standard bleibt wie bisher.",entity_auto:"Automatisch ({name})",entity_auto_none:"Automatisch (keiner gefunden)",entity_none:"Keiner",entity_search:"Tippen zum Suchen \u2026",opening_hint:"Sensor-Art: Fensterkontakt (meldet offen/zu), Griff-Sensor (meldet offen, gekippt und zu \u2013 z. B. Homematic-Fenstergriff) oder Kontakt + Kipp-Sensor (ein zweiter Sensor, der nur \u201Egekippt\u201C meldet). Automatisch nimmt Rolll\xE4den und Kontakte aus dem Bereich des Raums. Positions-Sensor: eine Entit\xE4t, die die Rollladen-Position auch w\xE4hrend der Fahrt meldet (z. B. Homematic \u201ELevel\u201C, 0\u2013100 % oder 0\u20131, offen = hoch) \u2013 dann f\xE4hrt der Rollladen in 3D live.",furniture:"M\xF6bel",furniture_add:"M\xF6bel hinzuf\xFCgen",studio_new:"Eigenes M\xF6bel bauen",studio_title:"M\xF6bel-Werkstatt",studio_title_edit:"M\xF6bel-Werkstatt: \xE4ndern",studio_hint:"W\xE4hle eine Vorlage, stell Ma\xDFe und Fronten ein und setz das M\xF6bel in den Plan. Es landet im Pack \u201EEigene M\xF6bel\u201C und l\xE4sst sich sp\xE4ter hier wieder \xE4ndern.",studio_kind:"Vorlage",studio_kind_cabinet:"Schrank",studio_kind_shelf:"Regal",studio_kind_lamp:"Lampe",studio_kind_device:"Ger\xE4t",studio_name:"Name",studio_width:"Breite (cm)",studio_depth:"Tiefe (cm)",studio_height:"H\xF6he (cm)",studio_doors:"T\xFCren",studio_drawers:"Schubladen",studio_shelves:"B\xF6den",studio_handle:"Griffe",studio_handle_bar:"Stangengriff",studio_handle_knob:"Knopf",studio_handle_none:"Grifflos",studio_base:"Unterbau",studio_base_plinth:"Sockel",studio_base_legs:"F\xFC\xDFe",studio_base_none:"Ohne",studio_back:"R\xFCckwand",studio_lamp:"Art",studio_lamp_floor:"Stehlampe",studio_lamp_table:"Tischlampe",studio_lamp_pendant:"Pendelleuchte",studio_lamp_wall:"Wandleuchte",studio_display:"Display vorne (zeigt den Mediaplayer)",studio_mount:"Steht",studio_mount_floor:"Auf dem Boden",studio_mount_surface:"Auf einem M\xF6bel",studio_mount_wall:"An der Wand",studio_color_body:"Korpus",studio_color_lamp_body:"Fu\xDF und Gestell",studio_color_front:"Fronten",studio_color_boards:"B\xF6den",studio_color_shade:"Schirm",studio_color_display:"Rahmen des Displays",studio_color_white:"Wei\xDF",studio_color_wood:"Holz",studio_color_metal:"Metall",studio_color_dark:"Dunkel",studio_color_glass:"Glas",studio_color_accent:"Akzent",studio_color_own:"Eigene Farbe",studio_color_plan:"Farbe des Plans",studio_place:"In den Plan setzen",studio_save:"\xC4nderung speichern",studio_open:"In der Werkstatt \xE4ndern",studio_error:"Speichern ging nicht: {detail}",studio_pack_name:"Eigene M\xF6bel",studio_pack_publisher:"M\xF6bel-Werkstatt",furniture_search:"M\xF6bel suchen \u2026",furniture_search_none:"Nichts gefunden. Versuch ein anderes Wort \u2013 deutsch oder englisch.",furniture_type:"M\xF6belst\xFCck",rotation:"Drehung (\xB0)",tilt_x:"Neigung vorn/hinten (\xB0)",tilt_z:"Neigung seitlich (\xB0)",strip_tilt:"Neigung um die L\xE4nge (\xB0)",strip_upright:"Senkrecht",strip_rise:"Steigung entlang der L\xE4nge (\xB0)",strip_upright_hint:"Der Streifen steht hochkant: Seine L\xE4nge l\xE4uft von der H\xF6he \xFCber Boden nach oben \u2013 am T\xFCrrahmen, als Lichts\xE4ule. Die Neigung legt einen liegenden Streifen an die Schr\xE4ge (90\xB0 = Fl\xE4che zeigt zur Seite).",rotate_left:"\u21BA 90\xB0",rotate_right:"\u21BB 90\xB0",height_m:"H\xF6he (m)",furn_sofa:"Sofa",furn_armchair:"Sessel",furn_table:"Tisch",furn_chair:"Stuhl",furn_bed:"Bett",furn_nightstand:"Nachttisch",furn_wardrobe:"Schrank",furn_shelf:"Regal",furn_kitchen:"K\xFCchenzeile",furn_worktop:"Arbeitsplatte",furn_fridge:"K\xFChlschrank",furn_fridge_smart:"Smart-K\xFChlschrank (Side-by-Side)",furn_door_left:"T\xFCrsensor links (Gefrierseite)",furn_door_right:"T\xFCrsensor rechts (K\xFChlseite)",fridge_hint:"Meldet ein T\xFCrsensor \u201Eoffen\u201C, schwingt die T\xFCr in 3D auf.",furn_stove:"Herd",furn_sink:"Sp\xFCle",furn_bathtub:"Badewanne",furn_shower:"Dusche",furn_wc:"WC",furn_washbasin:"Waschtisch",furn_desk:"Schreibtisch",furn_tv_board:"TV-Board",furn_plant:"Pflanze",furn_rug:"Teppich",furn_stairs:"Treppe",furn_stairwell:"Boden\xF6ffnung",stairwell_hint:"Ein Loch im Boden dieser Etage, zum Beispiel \xFCber dem Treppenaufgang oder f\xFCr eine Galerie; von oben sieht man hindurch. Reicht sie \xFCber mehrere R\xE4ume, wird sie in jedem davon ausgeschnitten; mehrere \xD6ffnungen d\xFCrfen sich \xFCberlappen (zum Beispiel f\xFCr eine L-Form). Eine Treppe auf der Etage darunter, die bis hier hinauf reicht, \xF6ffnet den Boden auch von selbst.",tool_hole:"Boden\xF6ffnung",tool_stairs:"Treppe",hint_stairs:"Ziehen, wo die Treppe stehen soll \u2013 sie l\xE4uft entlang der langen Seite; Form, Drehrichtung und Bauart stellst du danach rechts ein",tool_roof:"Dach",tool_energy:"Energie",tool_wall:"Wand",hint_wall:"Ziehen, um eine einzelne Wand zu zeichnen (Raumteiler, halbe Wand) \xB7 Umschalt h\xE4lt sie gerade \xB7 Alt ohne Fangen",free_wall:"Wand",wall_length:"L\xE4nge (m)",wall_thickness:"Wandst\xE4rke (m)",wall_height:"H\xF6he (m)",wall_height_full:"Volle Raumh\xF6he",wall_slope:"Schr\xE4g",wall_slope_start:"H\xF6he am Anfang (m)",wall_slope_end:"H\xF6he am Ende (m)",wall_slope_hint:"Schr\xE4ge Wand: die Oberkante l\xE4uft gerade von der H\xF6he am Anfang der Wand (Ecke mit der kleineren Nummer) zur H\xF6he am Ende. Beide H\xF6hen d\xFCrfen \xFCber der Geschossh\xF6he liegen, zum Beispiel f\xFCr ein Pultdach-Zimmer mit hohen Oberlichtern.",wall_slope_off:"Wieder eine ebene Wand",wall_none:"Keine Wand",wall_none_hint:"Diese Wand ganz weglassen: f\xFCr offene Grundrisse, bei denen R\xE4ume baulich ein Raum sind, in Home Assistant aber getrennt.",edge_thickness:"Dicke (m)",wall_thickness_hint:"Dicke dieser Wand, z. B. 0,365 an einer dicken Au\xDFenwand oder 0,115 an einer leichten Trennwand. Eine Wand zwischen zwei R\xE4umen nimmt die dickere Angabe.",wall_thickness_reset:"Dicke wie im Haus eingestellt",wall_heights:"Wandh\xF6hen",wall_n:"Wand {a}\u2013{b}",wall_view:"Wandansicht",wall_view_hint:"Die Wand von vorne: T\xFCren, Fenster und M\xF6bel an ihr ziehen oder ihren Abstand eintippen.",wall_view_prev:"Vorige Wand",wall_view_next:"N\xE4chste Wand",wall_view_left:"Abstand links (m)",wall_view_height:"H\xF6he \xFCber Boden (m)",wall_part:"Teil {n}",wall_split_hint:"Wand hier teilen: Das Teilst\xFCck bekommt eine eigene H\xF6he, z. B. 2,5 m neben 1,7 m in einer Flucht",wall_split_at:"Teilpunkt ab Ecke (m)",wall_join_hint:"Verbindet die freien W\xE4nde dieser Etage, deren Enden sich treffen sollen: Zwei Enden nah beieinander bekommen eine gemeinsame Ecke, ein Ende an der Seite einer anderen Wand endet an deren Kante. Beim Zeichnen und beim Ziehen eines Endes passiert das von selbst.",wall_exterior_short:"Au\xDFenwand",room_wall_hint:"Eine niedrigere H\xF6he macht aus der Wand eine Br\xFCstung oder Theke. Teilen sich zwei R\xE4ume die Wand, gilt die niedrigere Einstellung. Fenster und T\xFCren darin enden an der Wandh\xF6he.",free_wall_hint:"Eine frei stehende Wand, zum Beispiel ein Raumteiler. Trifft sie auf eine Raumwand, wird die Ecke verschnitten. Die Endpunkte ziehst du an den Griffen, die ganze Wand verschiebst du an der Linie.",free_wall_slope:"\u25E2 Schr\xE4g",free_wall_slope_hint:"Die Wand wird von einem Ende zum anderen h\xF6her oder niedriger: oben die H\xF6he am Anfang, hier die am Ende.",free_wall_height_end:"H\xF6he am Ende (m)",free_wall_hang:"H\xE4ngt in der Luft",free_wall_hang_hint:"Die Wand steht nicht auf dem Boden, sondern beginnt erst ab ihrer Unterkante, z. B. das Wandst\xFCck unter einer Dachschr\xE4ge zwischen Schr\xE4ge und Decke. Mit schr\xE4ger Unterkante folgt sie der Dachneigung.",free_wall_bottom:"Unterkante \xFCber dem Boden (m)",free_wall_bottom_slope:"Schr\xE4ge Unterkante",free_wall_bottom_end:"Unterkante am Ende (m)",arc:"Bogen",arc_hint:"Biegt die Wand zu einem Bogen. Ein Nachbarraum an dieser Wand biegt sich mit, T\xFCren und Fenster wandern mit; R\xFCckg\xE4ngig nimmt den Bogen zur\xFCck.",arc_bulge:"W\xF6lbung (m)",arc_bulge_hint:"Wie weit sich die Wand in der Mitte w\xF6lbt: positiv nach au\xDFen, negativ in den Raum.",arc_apply:"Biegen",arc_too_wide:"Eine T\xFCr oder ein Fenster in dieser Wand ist f\xFCr diesen Bogen zu breit. Mach den Bogen flacher oder die \xD6ffnung schmaler.",stairwell_outside:"Diese \xD6ffnung liegt in keinem Raum und wird deshalb nicht ausgeschnitten. Ziehe sie in einen Raum.",hint_hole:"Ziehen, um eine Boden\xF6ffnung aufzuziehen (Treppenaufgang, Galerie)",hint_roof:"Dachfl\xE4che aufziehen \xB7 antippen w\xE4hlt aus \xB7 ziehen verschiebt \xB7 Ecken \xE4ndern die Gr\xF6\xDFe",hint_energy:"Solarfeld antippen w\xE4hlt aus \xB7 ziehen verschiebt, auch auf eine andere Dachfl\xE4che \xB7 neue Felder rechts mit + Solarfeld",furn_parking:"Stellplatz",furn_group_vehicles:"Stellpl\xE4tze",parking_entity:"Sensor \u201EAuto anwesend\u201C",parking_vehicle:"Fahrzeug",parking_vehicle_none:"Keins",parking_no_pack:"Kein Fahrzeug-Pack importiert \u2013 Fahrzeuge kommen aus dem Pack \u201EFahrzeuge\u201C (Erweiterungen \u2192 M\xF6bel-Packs).",parking_scale:"Gr\xF6\xDFe (%)",parking_type_entity:"Fahrzeugtyp-Sensor (optional)",parking_types:"Zustand \u2192 Fahrzeug",parking_type_state:"Zustand (z. B. van)",parking_add_type:"+ Zuordnung",parking_hint:"Ohne Sensor steht das Fahrzeug immer da. Mit Sensor erscheint es, sobald der Sensor \u201Ean\u201C, \u201Ehome\u201C oder \u201Eanwesend\u201C meldet. Ein Fahrzeugtyp-Sensor (z. B. aus einer KI-Kameraauswertung) w\xE4hlt das Modell: Passt sein Zustand zu einer Zuordnung \u2013 auch als Wort im Text \u2013, wird dieses Fahrzeug gezeigt, sonst das Standard-Fahrzeug.",parking_too_tall:"Das Fahrzeug ({car} m) ist h\xF6her als der Raum ({room} m).",furn_lamp_ceiling:"Deckenleuchte",furn_lamp_downlight:"Einbauspot",furn_lamp_spot:"Aufbau-Spot",furn_lamp_panel:"LED-Panel",furn_lamp_uplight:"Deckenfluter",furn_lamp_bollard:"Wegleuchte",furn_lamp_garden:"Garten-Spot",furn_radiator:"Heizk\xF6rper",furn_robot_vacuum:"Saugroboter",furn_entity_vacuum:"Saugroboter",furn_entity_mower:"M\xE4hroboter",pet_room_sensor:"Raum-Sensor des Tiers (optional)",pet_room_hint:"Ein Sensor, der den Raum nennt, in dem das Tier gerade ist \u2013 Bermuda oder ESPresense mit einem Anh\xE4nger am Halsband: in 3D l\xE4uft es dann in diesem Raum herum.",furn_entity_water:"Ventil oder Schalter",device_temp:"Ger\xE4tetemperatur",device_temp_hint:"Ein Temperatursensor des Ger\xE4ts (Wechselrichter, Akku, PC \u2026): sein Wert steht am Pin in der 3D-Ansicht, ab 60 \xB0C ist der Pin hervorgehoben.",temp_label:"Bezeichnung Temperatur {n}",temp_label_example:"z. B. Vorlauf",temp_sensor:"Sensor Temperatur {n}",device_temps_hint:"Weitere benannte Temperaturen am Pin, z. B. Kessel, Vorlauf und R\xFCcklauf einer Heizung oder Soll und Ist eines Speichers (bis zu 6). Ein leerer Sensor entfernt die Zeile.",fridge_temp:"Temperatur K\xFChlteil",freezer_temp:"Temperatur Gefrierteil",fridge_temp_hint:"Der Pin zeigt die Temperaturen. \xDCber 8 \xB0C im K\xFChlteil oder \u221212 \xB0C im Gefrierteil leuchtet er als Warnung.",spray_reach:"Reichweite des Wassers (m)",spray_hint:"Solange das Ventil offen oder der Schalter an ist, spritzt der Sprenger Wasser in B\xF6gen um sich herum.",furn_robot_room:"Aktueller Raum (Sensor)",robot_cal_none:"Noch nicht kalibriert \u2013 ohne Bezug zur Karte bleibt die Fahrspur erfunden.",robot_cal_done:"Kalibriert: eine Rasterzelle misst {m} m.",robot_cal_do:"Von der jetzigen Position des Roboters kalibrieren",robot_cal_doing:"Tippe in den Plan, wo der Roboter gerade steht.",robot_cal_need:"Die Karte des Roboters meldet gerade keine Position \u2013 l\xE4uft die Integration?",robot_cal_hint:"Die Station ist der Anker: der Plan wei\xDF, wo sie steht, die Kamera wei\xDF, wo Roboter und Station in ihrem Raster liegen. Kennt die Karte R\xE4ume mit denselben Namen wie der Plan, reicht der Knopf \u201EAus den R\xE4umen kalibrieren\u201C. Sonst: Stell den Roboter mindestens 1,5 m entfernt ab \u2013 Reinigung pausieren \u2013 und tippe ihn im Plan an. Kommen die R\xE4ume spiegelverkehrt heraus, setze den Haken.",robot_cal_mirror:"Die Karte des Roboters ist gespiegelt (R\xE4ume kommen verkehrt heraus)",robot_cal_forget:"Kalibrierung entfernen",robot_cal_nudge:"Von Hand nachr\xFCcken: Pfeile schieben die Karte um 10 cm, \u27F2 \u27F3 drehen um 1\xB0, \u2212 + \xE4ndern die Gr\xF6\xDFe um 1 %.",robot_cal_nudge_move:"Karte verschieben",robot_cal_nudge_turn:"Karte drehen",robot_cal_nudge_grow:"Karte gr\xF6\xDFer oder kleiner",robot_cal_rooms:"Aus den R\xE4umen kalibrieren (die Karte kennt {n} R\xE4ume)",robot_cal_rooms_none:"Zu wenige R\xE4ume hei\xDFen im Plan so wie auf der Karte des Roboters ({n} gefunden, mindestens 2 n\xF6tig). Benenne die R\xE4ume gleich \u2013 oder kalibriere \xFCber die Position des Roboters.",robot_cal_rooms_bad:"Die gleichnamigen R\xE4ume liegen im Plan anders als auf der Karte des Roboters \u2013 ist ein Raum vertauscht? Kalibriere sonst \xFCber die Position des Roboters.",robot_hint:"Saugt der Roboter in Home Assistant, f\xE4hrt er in 3D in Bahnen durch den Raum, den er meldet (Sensor \u201EAktueller Raum\u201C, zugeordnet \xFCber den Raum- oder Bereichsnamen), sonst durch den Raum seiner Station. Ist die Karte des Roboters unten kalibriert, zeigt die Spur stattdessen, wo er wirklich gefahren ist; ohne sie sind die Bahnen erfunden. Zur\xFCck f\xE4hrt er zur Station.",furn_lamp_pendant:"Pendelleuchte",furn_ceiling_fan:"Deckenventilator",furn_fan_entity:"Ventilator",fan_hint:"Die Leuchte ist das Licht des Ventilators (leer lassen, wenn er keins hat). Der Ventilator wird im Raum gefunden oder hier gew\xE4hlt: In 3D drehen sich die Fl\xFCgel so schnell wie er l\xE4uft, sein Symbol schaltet ihn, Wischen hoch/runter \xE4ndert die Stufe, lange dr\xFCcken \xF6ffnet das Schnellmen\xFC. Die H\xF6he ist, wie weit er von der Decke h\xE4ngt (mehr = l\xE4ngere Stange).",room_ceiling:"Deckenh\xF6he",room_ceiling_tip:"Niedriger als das Stockwerk (ein Bad unter der Treppe) oder h\xF6her (ein Wohnzimmer offen bis unters Dach): Deckenleuchten, Ventilatoren, LED-Streifen und Ger\xE4te an der Decke h\xE4ngen dann hier, und die W\xE4nde des Raums sind so hoch.",room_ceiling_through:"Die Decke ({ceiling} m) liegt \xFCber der Etagenh\xF6he ({floor} m): Der Raum reicht in die Etage dar\xFCber, seine W\xE4nde wachsen mit, und die Etage dar\xFCber bleibt \xFCber ihm offen (Luftraum). Im Editor der oberen Etage ist die Fl\xE4che schraffiert.",room_floor_offset:"Bodenh\xF6he (m)",room_floor_offset_hint:"Liegt der Boden dieses Raums tiefer oder h\xF6her als die Etage (ein abgesenkter Eingang: \u22120,39), wandern Boden, W\xE4nde, T\xFCren und Fenster und was im Raum steht mit; die Decke bleibt. Die Stufen stellst du als Treppe dazu.",room_inner:"Innenma\xDF {w} \xD7 {d}",room_inner_hint:"Von Wand zu Wand gemessen: Innenw\xE4nde nehmen die H\xE4lfte ihrer Dicke, Au\xDFenw\xE4nde stehen au\xDFerhalb des Umrisses.",floor_heating:"Fu\xDFbodenheizung (optional)",floor_heating_hint:"Solange der Thermostat heizt (oder das Ventil offen, der Schalter an ist), gl\xFCht der Boden des Raums in 3D warm.",room_announce_speaker:"Lautsprecher f\xFCr Durchsagen",room_announce_quiet:"Ruhezeit f\xFCr Durchsagen",room_announce_hint:"Ohne Wahl spricht der Lautsprecher, der im Raum steht, sonst ein Sprachassistent, ein Echo oder ein Lautsprecher des Bereichs (nie ein Fernseher). In der Ruhezeit lassen Durchsagen an mehrere R\xE4ume diesen Raum aus; eine Durchsage nur f\xFCr ihn kommt trotzdem an.",ceiling_here:"Decke hier",ceiling_here_hint:"H\xF6he der Decke genau an dieser Stelle, z. B. bei einer Dachschr\xE4ge. Leer = Decke des Raums.",ceiling_slope:"An die Dachschr\xE4ge",ceiling_slope_hint:"Die Decke liegt hier unter der Dachschr\xE4ge: die Leuchte h\xE4ngt an deren Unterseite, genau \xFCber ihrem Platz.",furn_lamp_floor:"Stehlampe",furn_lamp_table:"Tischlampe",furn_lamp_wall:"Wandleuchte",furn_led_strip:"LED-Streifen",furn_group_lights:"Leuchten",furn_entity_light:"Licht oder Schalter",furn_color_entity:"Farbe und Helligkeit von (optional)",furn_color_entity_hint:"F\xFCr Lampen, die ein Relais (Shelly, Schaltaktor) ein- und ausschaltet, w\xE4hrend die Leuchte selbst Farbe und Helligkeit kennt: An/Aus kommt vom Schalter oben, Farbe und Helligkeit von dieser Entit\xE4t.",lamp_extra_light:"Leuchtmittel {n} (optional)",lamp_extra_hint:"Eine Leuchte mit mehreren Lichtern \u2013 Hauptlicht, Nachtlicht, Lichtring: Ist das Hauptlicht aus, leuchtet sie in 3D mit dem n\xE4chsten Licht, das an ist, etwas schw\xE4cher. Die Lichter schaltest du im Raumfenster einzeln.",furn_entity_climate:"Heizung (Thermostat)",lamp_hint:"Antippen in 3D schaltet die Leuchte, lange dr\xFCcken \xF6ffnet das Schnellmen\xFC. Auch Schalter (z. B. ein Relais f\xFCrs Deckenlicht) sind m\xF6glich \u2013 die Leuchte strahlt dann, solange er an ist. Tischlampen stehen automatisch auf dem M\xF6bel darunter.",lamp_hint_pendant:"H\xF6he = Abh\xE4ngung unter der Decke. Antippen in 3D schaltet, lange dr\xFCcken \xF6ffnet die Details.",theme:"Look",version_hint:"Installierte Version von NextFloor \u2013 Oberfl\xE4che; die Integration in Home Assistant meldet {backend}",accent:"Akzentfarbe",accent_hint:"Eigene Akzentfarbe: Linien und Leuchtkanten im Neon-Look, Kn\xF6pfe und Pins \u2013 \u21BA setzt das Neon-Cyan zur\xFCck",accent_reset:"Zur\xFCck zu Cyan",furn_colors_card:"M\xF6belfarben dieser Karte",furn_color_house:"Farbe des Hauses",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_real:"Realistisch",theme_nordic:"Nordisch (Tageslicht)",theme_warm_evening:"Warmer Abend",theme_minimal:"Minimalistisch",theme_day:"Tag",theme_own:"Eigener",own_look_card:"Farben des eigenen Looks dieser Karte",own_look_dark:"Eigener Look: Fl\xE4chen dunkel",own_look_light:"Eigener Look: Fl\xE4chen hell",own_look_lines:"Eigener Look: Linien",own_look_background:"Eigener Look: Hintergrund",own_look_hint:"Der Look \u201EEigener\u201C arbeitet wie Blaupause und Tag, aber mit deinen Farben: W\xE4nde, B\xF6den und M\xF6bel laufen von \u201EFl\xE4chen dunkel\u201C bis \u201EFl\xE4chen hell\u201C, Kanten in der Linienfarbe. Signalfarben (Lampen, Alarme, Heatmap) bleiben. Auf hellem Hintergrund leuchten die Linien nicht. Eine Karte kann eigene Farben setzen.",theme_auto:"Auto",clock:"Uhr",clock_none:"Keine",clock_top_left:"Oben links",clock_top_right:"Oben rechts",clock_bottom_left:"Unten links",clock_bottom_right:"Unten rechts",glass_walls:"Glasw\xE4nde",glass_walls_hint:"Wie deckend die W\xE4nde sind, durch die man in die R\xE4ume schaut: links fast unsichtbar, rechts undurchsichtig. Gilt f\xFCr diesen Bildschirm.",screen_name:"Name dieses Bildschirms",screen_name_hint:"Durchsagen erscheinen auf jedem offenen NextFloor-Bildschirm. Mit einem Namen (z. B. \u201EFlur\u201C) kann eine Durchsage auch nur an diesen Bildschirm gehen. Ohne Haken bleibt dieser Bildschirm still.",announce_on:"Durchsagen auf diesem Bildschirm an",announce_muted:"Durchsagen auf diesem Bildschirm stumm",lock3d_on:"3D sperren (Drehen, Zoomen und Verschieben aus, Tippen geht weiter)",lock3d_off:"3D entsperren",walk:"Durchs Haus gehen",travel:"Zeitreise: die letzten 24 Stunden oder 7 Tage abspielen",travel_play:"Abspielen",travel_pause:"Anhalten",travel_loading:"Lade Verlauf \u2026",travel_failed:"Der Verlauf lie\xDF sich nicht laden.",travel_speed:"Tempo",travel_speed_min:"1 Min./s",travel_speed_10min:"10 Min./s",travel_speed_hour:"1 Std./s",travel_days:"Tage",travel_live:"Live",card_travel_button:"Taste f\xFCr die Zeitreise",walk_stop:"Gehen beenden",walk_hint:"Ziehen: umsehen \xB7 W A S D / Pfeile oder Stick: gehen \xB7 Mausrad: Schritt",card_walk_button:"Taste zum Durchgehen",card_lock_button:"Taste f\xFCr die 3D-Sperre",backdrop:"Eigener Hintergrund",backdrop_color:"Farbe",backdrop_image:"Bild (/local/\u2026 oder https://\u2026)",backdrop_dim:"Abdunkeln",backdrop_hint:"Statt des Himmels des Looks steht das Haus vor einer eigenen Farbe oder einem Bild. Ein Bild in /config/www ist unter /local/\u2026 erreichbar.",furnish:"Einrichten",split_3d:"3D daneben",plan_dims:"Ma\xDFe",plan_dims_hint:"Schreibt an jede Raumkante ihre L\xE4nge.",mount_height:"H\xF6he \xFCber Boden (m)",side_open:"Seitenleiste \xF6ffnen",side_close:"Schlie\xDFen",side_details:"Details zur Auswahl",side_pin:"Anheften",side_pinned:"Angeheftet",side_pin_hint:"Angeheftet bleibt die Seitenleiste immer offen; sonst klappt sie neben der 3D-Ansicht zu, solange nichts ausgew\xE4hlt ist",split_3d_hint:"Live-3D neben dem Plan: M\xF6bel und Ger\xE4te dort ziehen und drehen \u2013 mit R\xFCckg\xE4ngig, gespeichert wird mit dem Plan",size_w:"Breite (m)",size_d:"Tiefe (m)",size_h:"H\xF6he (m)",furnish_hint:"M\xF6bel, Leuchten und Ger\xE4te mit dem Finger ziehen \xB7 M\xF6bel rasten an W\xE4nden ein \xB7 antippen zum Drehen, f\xFCr H\xF6he und Montage",done:"Fertig",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Feuchte",heat_short_co2:"CO\u2082",heat_short_mould:"Schimmel",heat_short_power:"Strom",heat_short_comfort:"Komfort",heat_short_sun:"Sonne",heat_short_wifi:"WLAN",heat_short_values:"Werte",heat_temperature:"Temperatur",heat_humidity:"Luftfeuchtigkeit",heat_co2:"CO\u2082",heat_mould:"Schimmel",heat_power:"Stromverbrauch",heat_comfort:"Wohlf\xFChlwert",heat_sun:"Sonne heute",room_sun_hours:"{h} h Sonne heute ({facing})",open_since:"offen seit {time}",presence_now:"jemand da",presence_last:"zuletzt vor {time}",comfort_n:"Komfort {n}",empty_lights_hint:"{n} Licht an, seit {min} min niemand da.",empty_lights_off:"Licht aus",open_heating_hint:"{n} Fenster offen, w\xE4hrend die Heizung l\xE4uft.",open_heating_off:"Heizung aus",room_clean:"Reinigung (Skript oder Knopf)",room_clean_hint:"Ein Skript oder Knopf, der den Saugroboter in diesen Raum schickt (z. B. die Raumreinigung deiner Roboter-Integration). Das Raum-Panel zeigt dann \u201E\u{1F9F9} Saugen\u201C.",room_clean_run:"Saugen",room_clean_run_hint:"Schickt den Saugroboter in diesen Raum.",shade_hint:"Sonne auf {n} Fenstern bei {temp} \u2013 Rolll\xE4den senken?",shade_close:"Senken",room_sun_year:"Sonne \xFCbers Jahr",room_sun_year_hint:"Die Sonnenstunden durch die Au\xDFenfenster des Raums am 15. jedes Monats.",room_energy:"heute {today} \xB7 Monat {month}",room_energy_hint:"Aus der Statistik der Leistungssensoren der Ger\xE4te im Raum; die Kosten f\xFCr den Monat mit dem Tarif des Hauses.",heat_summer:"Sommer",heat_winter:"Winter",air_co2:"l\xFCften (CO\u2082)",air_humidity:"l\xFCften (feucht)",air_mould:"Schimmelgefahr \u2013 l\xFCften",room_curve_hint:"Die Temperatur des Raums in den letzten 24 Stunden",heat_values:"Werte am Raumnamen",heat_wifi:"WLAN",wifi_aps:"{n} Access Points \xB7 {clients} Ger\xE4te",wifi_network:"Netzwerk: {online} online \xB7 {offline} offline",wifi_none:"Stelle Access Points oder Router aus den Packs (Smart Home 2) auf und verkn\xFCpfe sie mit einer Entit\xE4t ihres Ger\xE4ts.",wifi_clients:"{n} Ger\xE4te",heat_none_found:"Keine passenden Sensoren in den Bereichen der R\xE4ume.",markers:"Symbole",markers_none:"Keine",markers_important:"Wichtige",markers_all:"Alle",furn_stool:"Hocker",furn_coffee_table:"Couchtisch",furn_tv_wall:"Fernseher (Wand)",furn_sideboard:"Sideboard",furn_table_round:"Runder Tisch",furn_bench:"Sitzbank",furn_corner_bench:"Eckbank",furn_bar_stool:"Barhocker",furn_kitchen_wall:"Oberschrank",furn_kitchen_tall:"Hochschrank mit Backofen",furn_island:"Kochinsel",furn_dishwasher:"Sp\xFClmaschine",furn_bunk_bed:"Etagenbett",furn_dresser:"Kommode",furn_washer:"Waschmaschine",furn_dryer:"Trockner",furn_office_chair:"B\xFCrostuhl",furn_tall_cabinet:"Hochschrank",furn_coat_rack:"Garderobe",furn_group_living:"Wohnen",furn_group_dining:"Essen",furn_group_kitchen:"K\xFCche",furn_group_sleeping:"Schlafen",furn_group_bath:"Bad & Hauswirtschaft",furn_group_work:"Arbeiten & Sonstiges",furn_group_energy:"Energie & Solar",energy_devices:"Ger\xE4te",wallbox_charging:"l\xE4dt",wallbox_plugged:"angesteckt",furn_soc:"Ladestand (%)",furn_export:"Einspeiseleistung (W, separater Sensor, optional)",furn_export_hint:"Meldet dein Z\xE4hler Bezug und Einspeisung in zwei Sensoren (z. B. Growatt, Tibber Pulse), nimm oben den Bezugs-Sensor als Leistung und hier den Einspeise-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",meter_parent:"H\xE4ngt an Z\xE4hler",meter_parent_none:"keinem (Hauptz\xE4hler)",meter_main:"Hauptz\xE4hler",meter_unmetered:"{w} ungemessen",meter_device_hint:"Steht das Ger\xE4t hinter einem Zwischenz\xE4hler (z. B. Balkonkraftwerk in einer Wohnung), z\xE4hlt seine Leistung zu dieser Wohnung. Der Zwischenz\xE4hler muss daf\xFCr in beide Richtungen messen (\u2212 = R\xFCckspeisung); z\xE4hlt er nur Bezug, f\xE4llt der Verbrauch der Wohnung bei \xDCberschuss zu hoch aus.",meter_sub_power:"Leistung des Zweigs (W, + = Bezug, \u2212 = R\xFCckspeisung)",meter_floors:"Versorgt die Etagen",meter_sub_hint:"Ein Zwischenz\xE4hler misst seinen Zweig, z. B. eine Wohnung. Ger\xE4te auf den angehakten Etagen h\xE4ngen in 3D an ihm statt am Hauptz\xE4hler; was der Hauptz\xE4hler dar\xFCber hinaus z\xE4hlt, steht als \u201EAllgemein (Rest)\u201C in der Bilanz.",furn_charge:"Ladeleistung (W, separater Sensor, optional)",furn_charge_hint:"Meldet dein Speicher Laden und Entladen in zwei Sensoren (z. B. Anker Solix), nimm oben den Entlade-Sensor als Leistung und hier den Lade-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_wallbox_status:"Status (l\xE4dt, angesteckt)",energy_only_note:"\u26A1 Energie: Hier lassen sich nur Solarfelder und Energieger\xE4te verschieben, R\xE4ume und M\xF6bel sind gesperrt.",roof_only_note:"\u{1F3E0} Dach: Hier lassen sich nur Dachfl\xE4chen und Dachfenster verschieben, R\xE4ume und M\xF6bel sind gesperrt.",energy_devices_hint:"Stromz\xE4hler, Wechselrichter, Stromspeicher, Wallbox und Netzanschluss werden hier angelegt: auf der oben gew\xE4hlten Etage, im Grundriss verschiebbar. Mit Leistungssensor zeigen sie ihre Watt; der Z\xE4hler bekommt den Netzsensor, beim Strang w\xE4hlst du den Wechselrichter. Mehrere Wechselrichter und Speicher (etwa eine Balkonanlage dazu) gehen auch: Jeder bekommt seinen eigenen Sensor.",energy_routes:"Kabelwege",energy_routes_hint:"Wo ein Kabel wirklich l\xE4uft: Der Fluss folgt dann deinen Punkten statt eines Bogens quer durchs Haus. Ohne Weg bleibt es beim Bogen. Verbraucher behalten ihren Bogen.",pipes_title:"Heizungs- und Wasserrohre",pipes_hint:"Zeichne Rohre in den Plan: rot f\xFCr den Vorlauf, blau f\xFCr den R\xFCcklauf, orange f\xFCr Warm-, hellblau f\xFCr Kaltwasser. Mit einem Ger\xE4t verkn\xFCpft (Pumpe, Heizkreis, Ventil) flie\xDFen in der 3D-Ansicht Partikel durch das Rohr, solange es l\xE4uft. Der Fluss zeigt sich, wenn die Energie-Animation an ist.",pipe:"Rohr",pipe_add:"Rohr hinzuf\xFCgen",pipe_name:"Name",pipe_kind:"Was flie\xDFt hier",pipe_kind_supply:"Vorlauf (rot)",pipe_kind_return:"R\xFCcklauf (blau)",pipe_kind_hot:"Warmwasser (orange)",pipe_kind_cold:"Kaltwasser (hellblau)",pipe_entity:"Flie\xDFt, solange aktiv (Pumpe, Heizkreis, Ventil)",route_conn_solar:"{name} \u2192 Wechselrichter",route_conn_battery:"Batterie \u2194 Haus",route_conn_inverter:"Wechselrichter \u2192 Haus",route_conn_grid:"Netz \u2194 Haus",route_conn_meter:"{name} \u2194 \xFCbergeordneter Z\xE4hler",route_conn_device:"{name} \u2194 Unterz\xE4hler",route_points:"{n} Punkte",route_none:"direkter Bogen",route_draw:"Weg zeichnen",route_redraw:"Neu zeichnen",route_drawing:"Tippe im Plan die Punkte an, durch die das Kabel l\xE4uft, vom einen Ende zum anderen; wechsle dazwischen das Geschoss, wo es durch die Decke geht. {n} Punkte.",route_undo:"Letzter Punkt",route_done:"Fertig",route_cable:"Als Kabel zeigen",route_cable_hint:"Zeichnet den Weg als sichtbares Kabel, nicht nur als feine Linie unter den Teilchen.",solar_fields:"Solarfelder",solar_hint:"Module aufs Dach legen: Sie liegen in der Neigung der Dachfl\xE4che, auf einem Flachdach stehen sie aufgest\xE4ndert. Im Grundriss l\xE4sst sich ein Feld mit der Maus verschieben.",solar_no_roof:"F\xFCr Solarfelder braucht das Haus ein Dach: unter Einstellungen ein Sattel- oder Flachdach, oder Dachabschnitte hier im Dach-Werkzeug.",solar_face_gone:"Dachfl\xE4che fehlt",solar_summary:"{n} Module \xB7 {kwp} kWp",solar_add:"Solarfeld",solar_field:"Solarfeld",solar_face:"Dachfl\xE4che",solar_rows:"Reihen",solar_cols:"Module pro Reihe",solar_portrait:"Hochformat",solar_landscape:"Querformat",solar_u:"Abstand vom Rand (m)",solar_v:"Abstand von der Traufe (m)",solar_tilt:"Neigung der Aufst\xE4nderung (\xB0)",solar_rack_ew:"Ost-West-Aufst\xE4nderung",solar_rack_ew_hint:"Jede zweite Reihe zeigt in die andere Richtung, die Paare stehen R\xFCcken an R\xFCcken \u2013 flach und dicht wie auf vielen Flachd\xE4chern.",solar_rack_tilt:"Aufst\xE4nderung (\xB0 zus\xE4tzlich)",solar_flip:"In die andere Richtung neigen",solar_partial:"nur {n} von {total} passen auf die Fl\xE4che",solar_form_hint:"Module, die \xFCber die Dachfl\xE4che hinausragen w\xFCrden, fallen weg. \u201EFl\xE4che f\xFCllen\u201C legt so viele Module aufs Dach, wie passen. kWp gerechnet mit 400 W je Modul.",solar_fit:"Fl\xE4che f\xFCllen",roof_windows:"Dachfenster",roof_window:"Dachfenster",chimneys:"Schornsteine",chimney:"Schornstein",chimney_shape:"Form",chimney_brick:"Gemauert",chimney_round:"Rund",chimney_wide:"Breit, zwei Z\xFCge",chimney_steel:"Edelstahlrohr",chimney_diameter:"Durchmesser (m)",chimney_depth:"Tiefe (m)",chimney_height:"H\xF6he \xFCber dem Dach (m)",chimney_hint:"Die H\xF6he z\xE4hlt ab der oberen Seite, wo der Schornstein aus dem Dach kommt. Im Grundriss und in der 3D-Ansicht l\xE4sst er sich verschieben, auch auf eine andere Dachfl\xE4che.",roof_windows_hint:"Dachfenster liegen in der Dachfl\xE4che, mit Rollladen und Kontakt wie normale Fenster. Im Grundriss lassen sie sich verschieben, auch auf eine andere Dachfl\xE4che.",roof_window_tilt:"Kippkontakt",roof_window_name:"Name (optional)",roof_window_motor:"Fenstermotor (Cover, optional)",roof_window_motor_hint:"Ein Fenstermotor (Velux, Roto, Fakro) meldet seine Position als Cover: Der Fl\xFCgel \xF6ffnet in 3D so weit, wie der Motor steht. Ein Kontakt oder Kippkontakt geht weiterhin ohne Motor.",roof_window_hint:"Offen klappt der Fl\xFCgel oben angeschlagen nach au\xDFen, gekippt ein St\xFCck, und der Rahmen leuchtet warm; der Rollladen f\xE4hrt von oben \xFCber die Scheibe. In einer Dachfl\xE4che schneidet das Fenster ein Loch in die Schr\xE4ge, so sieht das Dachgeschoss hinaus.",solar_ground:"Frei aufgest\xE4ndert (Garten, Garagendach \u2026)",solar_add_ground:"Frei aufgest\xE4ndert",solar_base:"H\xF6he der Aufstellfl\xE4che (m, 0 = Boden)",solar_add_wall:"An der Wand",solar_wall:"Wand",solar_v_wall:"H\xF6he \xFCber dem Boden (m)",solar_tilt_wall:"Neigung von der Wand (\xB0, 90 = Vordach)",solar_flip_wall:"Unten abstehend statt oben",solar_rotation:"Drehung (\xB0)",solar_name:"Name",solar_name_hint:"z. B. Strang 1 S\xFCd",solar_module_w:"Modulbreite (m)",solar_module_h:"Modulh\xF6he (m)",solar_wp:"Modulleistung (Wp)",solar_string:"Strang",solar_strings:"Str\xE4nge",solar_string_none:"Kein Strang",solar_string_new:"Neuer Strang",solar_string_n:"Strang {n}",solar_string_name:"Name des Strangs",solar_string_entity:"PV-Leistung des Strangs",solar_string_inverter:"Wechselrichter",solar_string_inverter_none:"Kein Wechselrichter gew\xE4hlt",inverter_strings:"Str\xE4nge an diesem Wechselrichter: {names}",inverter_strings_none:"Noch kein Strang an diesem Wechselrichter \u2013 zuordnen beim Solarfeld unter Strang \u203A Wechselrichter.",solar_string_inverter_missing:"Noch kein Wechselrichter im Plan (unten bei Ger\xE4te anlegen)",solar_string_hint:"Felder im selben Strang geh\xF6ren zusammen, auch auf verschiedenen D\xE4chern (z. B. 5 Module auf dem Haus und 5 auf der Garage). Sensor und Wechselrichter gelten f\xFCr den ganzen Strang.",solar_string_sum:"{fields} Felder \xB7 {n} Module \xB7 {kwp} kWp",solar_face_size:"Dachfl\xE4che {w} \xD7 {h} m (entlang der Traufe \xD7 die Schr\xE4ge hoch)",solar_cols_hint:"Eine Zahl f\xFCr gleich lange Reihen, oder eine Liste f\xFCr Reihen eigener L\xE4nge: \u201E4, 4, 3\u201C (von der Traufe aus).",solar_align_left:"Links",solar_align_center:"Mitte",solar_align_right:"Rechts",solar_look_black:"Full Black",solar_look_blue:"Blau",solar_pick:"Module einzeln an/aus",solar_pick_all:"Alle wieder an",solar_pick_hint:"Tippe im Grundriss auf ein Modul, um es wegzunehmen oder wieder dazuzunehmen. Weggenommene sind gestrichelt.",solar_entity:"PV-Leistung dieses Feldes (z. B. sein Strang)",solar_main:"Hauptdach",solar_section:"Abschnitt {n}",solar_flat:"Flachdach",compass_n:"Nord",compass_ne:"Nordost",compass_e:"Ost",compass_se:"S\xFCdost",compass_s:"S\xFCd",compass_sw:"S\xFCdwest",compass_w:"West",compass_nw:"Nordwest",furn_meter:"Stromz\xE4hler",furn_grid_point:"Netzanschluss",grid_point_hint:"Hier steht der Netzanschluss: der \xDCbergabepunkt zum Stromanbieter, zum Beispiel am Ende der Einfahrt. Im Grundriss verschiebbar.",furn_model:"Modell",inverter_std:"Standard (Wandger\xE4t mit Display)",inverter_slim:"Schmal und hoch (Lichtleiste)",inverter_hybrid:"Hybrid (Rund-Display, L\xFCfter)",battery_std:"Turm (gestapelte Module)",battery_wall:"Wandspeicher (flach, h\xE4ngend)",battery_cube:"Kompakt (Balkonspeicher)",furn_inverter:"Wechselrichter",furn_home_battery:"Stromspeicher",furn_wallbox:"Wallbox",furn_entity:"Ger\xE4t (Schalter, Steckdose \u2026)",furn_state_entity:"Zustand von (optional)",furn_state_entity2:"Zweiter Zustand (andere H\xE4lfte)",furn_tap:"Antippen des M\xF6bels",furn_tap_default:"Wie \xFCblich",furn_tap_hint:"Eine eigene Aktion wie bei den eigenen Kn\xF6pfen des Sternmen\xFCs, z. B. ein browser_mod-Popup mit deiner Karte.",furn_show_when:"Nur zeigen, solange \u2026",furn_show_when_state:"\u2026 im Zustand (leer = an)",furn_show_when_invert:"Umgekehrt: zeigen, solange es nicht so ist",furn_show_when_hint:"Saison-Deko, die nur im Dezember steht: ein Helfer (input_boolean), ein Kalender oder ein Sensor entscheidet, ob das M\xF6bel in 3D erscheint. Mehrere Zust\xE4nde mit Komma trennen. Im Editor bleibt es immer sichtbar.",picture_upload:"Foto hochladen",picture_replace:"Anderes Foto hochladen",picture_stored:"Ein eigenes Foto ist gespeichert.",picture_url:"\u2026 oder Bild-Adresse",picture_entity:"\u2026 oder Bild einer Entit\xE4t",picture_border:"Passepartout (%)",picture_fit:"Foto",picture_fit_cover:"f\xFCllt den Rahmen",picture_fit_contain:"ganz zu sehen",picture_hint:"Dein Foto im Rahmen, in 3D und auf dem Wandtablet. Hochgeladene Fotos werden verkleinert mit dem Plan gespeichert; eine Bild-Entit\xE4t (z. B. Foto des Tages) oder eine Kamera zeigt ihr aktuelles Bild.",furn_state_split:"H\xE4lften",furn_on_color:"Farbe, wenn an",furn_on_effect:"Effekt, wenn an",furn_on_effect_none:"Gleichm\xE4\xDFig",furn_on_effect_pulse:"Pulsieren",furn_on_effect_flicker:"Flackern",furn_on_effect_rainbow:"Regenbogen",furn_height_entity:"H\xF6he aus",furn_height_entity_hint:"H\xF6henverstellbarer Schreibtisch: ein Sensor oder eine Zahl mit der aktuellen H\xF6he (cm, mm oder m nach seiner Einheit). Die Platte steht in 3D auf dieser H\xF6he.",solar_front:"Gaubenfront",card_sun_shadows:"Sonnenschatten und Himmelslicht (realistisch)",sun_shadows_short:"Schatten",sun_shadows_hint:"Sonnenschatten und Himmelslicht im realistischen Look; aus spart auf Tablets viel Rechenarbeit",furn_state_left_right:"Links / rechts",furn_state_top_bottom:"Unten / oben (Hochbett)",furn_state_hint:"Das M\xF6bel leuchtet, solange die Entit\xE4t an, belegt oder zu Hause meldet \u2013 ein Bett mit Belegungsmatte, ein Sessel, die Sauna. Zwei Entit\xE4ten beleuchten die H\xE4lften: links und rechts, beim Hochbett unten und oben.",furn_entity_tv:"Fernseher (Media-Player oder Steckdose)",fix:"Fixieren",unfix:"L\xF6sen",fix_hint:"Fixiert: l\xE4sst sich nicht mehr versehentlich verschieben (Taste L, Rechtsklick oder langes Dr\xFCcken)",fixed_drag_hint:"\u{1F512} Fixiert \u2013 zum Verschieben erst l\xF6sen (Schloss im Formular, Rechtsklick oder Taste L)",fixed_delete_confirm:"Dieses Element ist fixiert. Trotzdem l\xF6schen?",lock_plan:"\u{1F512} Grundriss",lock_plan_hint:"Grundriss sperren: R\xE4ume, W\xE4nde, T\xFCren, Fenster und Au\xDFenfl\xE4chen lassen sich nicht mehr versehentlich verschieben. M\xF6bel und Ger\xE4te bleiben frei.",start_view:"Startansicht",start_view_hint:"Mit dieser Ansicht \xF6ffnen 3D-Ansicht, Karte und Kiosk das Haus, zum Beispiel von der Gartenseite. Drehe, zoome und verschiebe das Haus in der 3D-Ansicht rechts, bis es passt, und merke sie dir dann.",start_view_card:"Soll eine Karte eine andere Ansicht haben: diese Zeile in ihre YAML-Konfiguration \xFCbernehmen.",start_view_set:"Aktuelle 3D-Ansicht als Start merken",start_view_reset:"Standard",start_view_saved:"Eine eigene Startansicht ist gespeichert.",ctx_rotate:"Drehen 90\xB0",devices_placed_in:"in {room}",devices_placed_outside:"au\xDFerhalb der R\xE4ume",devices_place_fixed_confirm:"Dieses Ger\xE4t ist fixiert. Trotzdem hierher verschieben?",devices_narrow:"{n} weitere \u2013 Suche eingrenzen",climate:"Raumklima",climate_temperature:"Temperatur",climate_humidity:"Luftfeuchte",climate_co2:"CO\u2082",climate_hint:"Diese Sensoren gelten f\xFCr die Heatmap und das Raumfenster. \u201EAutomatisch\u201C nimmt die Sensoren des Bereichs und die im Raum platzierten, aber keine Ger\xE4tetemperaturen (3D-Drucker, W\xE4rmepumpe, Vorlauf \u2026).",climate_more:"\u2026 und noch ein Sensor (Mittelwert)",plan_locked:"Grundriss gesperrt",plan_lock:"Grundriss sperren",plan_unlock:"Grundriss entsperren",opening_mark:"Markieren in 3D",opening_mark_open:"Wenn offen",opening_mark_closed:"Wenn geschlossen (z. B. WC)",opening_mark_hint:"Ein markiertes Fenster oder eine markierte T\xFCr leuchtet warm. \u201EWenn geschlossen\u201C braucht einen Kontakt; ohne Sensor wird nichts markiert.",window_opens:"\xD6ffnet",window_opens_turn:"Dreh-Kipp (nach innen)",window_opens_slide:"Schiebend (Schiebefenster, Hebe-Schiebet\xFCr)",window_opens_top:"Klappfenster (unten nach au\xDFen)",window_opens_hint:"Schiebend: Der Fl\xFCgel auf der Seite des Scharniers gleitet vor den festen; zweifl\xFCgelig gleiten die beiden mittleren nach au\xDFen. Klappfenster \xF6ffnen mit dem Kontakt oder einem Kippsensor.",marker_show:"Symbol in 3D",marker_show_hint:"Automatisch folgt dem Schalter Keine / Wichtige / Alle in der 3D-Ansicht. Immer zeigen und Ausblenden gelten unabh\xE4ngig davon (au\xDFer bei Keine).",pin_shift:"Pin verschieben",pin_shift_up:"\u2191 H\xF6he",pin_shift_hint:"Stehen Ger\xE4te dicht beieinander, schiebst du den Pin hier ein St\xFCck zur Seite oder nach oben (in Metern); das Ger\xE4t selbst bleibt, wo es ist.",marker_show_auto:"Automatisch",marker_show_always:"Immer zeigen",marker_show_no_power:"Ohne Watt",marker_show_active:"Nur wenn aktiv",marker_show_never:"Ausblenden",marker_icon:"Eigenes Symbol (Home-Assistant-Icon)",device_name:"Eigener Name (optional)",show_name:"Name unter dem Symbol in 3D zeigen",card_marker_names:"Eigene Namen an den Symbolen",card_marker_names_hint:"Jedes Ger\xE4t mit eigenem Namen zeigt ihn klein unter seinem Symbol \u2013 drei Thermometer im Garten bleiben unterscheidbar.",card_tap_in_room:"Ger\xE4te nur im ge\xF6ffneten Raum schalten",card_tap_in_room_hint:"In der Haus- und Stockwerksansicht \xF6ffnet ein Antippen das Stockwerk oder den Raum, auch auf einem Ger\xE4t oder seinem Symbol. Im ge\xF6ffneten Raum schaltet es das Ger\xE4t. Langes Dr\xFCcken \xF6ffnet immer sein Men\xFC oder seine Details.",card_markers_outside:"Symbole au\xDFerhalb des ge\xF6ffneten Raums w\xE4hlen",card_markers_outside_hint:"Im Haus, auf dem Stockwerk und in den anderen R\xE4umen nur die angehakten Arten; im ge\xF6ffneten Raum alle wie oben eingestellt. \u201EImmer\u201C und \u201ENie\u201C am Ger\xE4t gehen vor.",marker_kind_light:"Lichter",marker_kind_cover:"Rolll\xE4den",marker_kind_climate:"Heizung",marker_kind_media:"Medien",marker_kind_switch:"Schalter",marker_kind_fan:"Ventilatoren",marker_kind_lock:"Schl\xF6sser",marker_kind_binary:"Kontakte und Melder",marker_kind_sensor:"Sensoren",marker_kind_tap:"M\xF6bel mit Aktion",marker_kind_other:"Sonstige",device_name_hint:"Ein Name f\xFCr den Plan und das Raumfenster, z. B. \u201EDekolicht Kochinsel\u201C \u2013 die Entit\xE4t in Home Assistant bleibt, wie sie ist.",device_simple:"Im Raumfenster nur schalten",device_simple_hint:"Der Raumdialog zeigt f\xFCr diese Lampe nur den Schalter, ohne Helligkeit, Farbtemperatur und Farben.",floor_turn:"90\xB0 drehen",floor_shift_all:"Alle Etagen mitnehmen (ganzes Haus)",floor_shift_all_hint:"Verschieben und Drehen wirken auf alle Etagen samt Dachfl\xE4chen, Au\xDFenfl\xE4chen, Energieger\xE4ten und Z\xE4hler \u2013 das ganze Haus wandert als Ganzes.",floor_turn_hint:"Dreht alles auf der Etage um 90\xB0 im Uhrzeigersinn um die Mitte der R\xE4ume \u2013 wenn eine Etage verdreht gezeichnet wurde. Dreimal = 270\xB0.",marker_icon_hint:"Name eines Icons wie bei Home Assistant, z. B. mdi:thermometer oder mdi:water-alert; auch Icons eigener Sets wie local:mein-icon (Custom-Icons-Integration). Leer = Symbol nach Ger\xE4teart.",furn_power:"Leistungssensor (W)",furn_links_hint:"Mit Leistungssensor zeigt das M\xF6bel seine Watt und nimmt am Energiefluss teil.",furn_links_hint_tv:"Der Bildschirm leuchtet, solange der Fernseher an ist, in der Farbe der App (Netflix, YouTube \u2026); das Schild zeigt App oder Titel.",stairs_hint:"Die Treppe steigt nach hinten an (weg von der markierten Vorderkante) und \xF6ffnet die Decke der Etage dar\xFCber.",stair_shape:"Form",stair_shape_straight:"Gerade",stair_shape_quarter:"Viertelgewendelt",stair_shape_l:"L mit Podest",stair_shape_half:"Halbgewendelt",stair_shape_u:"U mit Podest",stair_shape_spiral:"Wendeltreppe",stair_shape_three_quarter:"Dreiviertelgewendelt",stair_turn:"Laufrichtung (beim Hinaufgehen)",stair_turn_left:"Links herum",stair_turn_right:"Rechts herum",stair_build:"Bauart",stair_build_solid:"Massiv (Beton)",stair_build_stringer:"Wangentreppe",stair_build_mono:"Holmtreppe (Mittelholm)",stair_build_cantilever:"Kragarm (schwebend)",stair_risers:"Setzstufen",stair_steps:"Steigungen",stair_run_width:"Laufbreite (m)",stair_landing_after:"Stufen bis zum Podest",stair_landing_hint:"Das Podest liegt {h} cm \xFCber dem Boden; der Rest der Stufen kommt danach.",stair_rail:"Gel\xE4nder",stair_rail_none:"Keins",stair_rail_left:"Links",stair_rail_right:"Rechts",stair_rail_both:"Beidseitig",stair_down:"F\xFChrt nach unten",stair_down_hint:"Die Treppe beginnt auf dieser Etage und f\xFChrt hinunter, zum Beispiel in einen Keller, der nicht gezeichnet sein muss. Sie \xF6ffnet den Boden dieser Etage.",stair_measures:"{steps} Steigungen \xE0 {rise} cm \xB7 Auftritt {going} cm \xB7 Schrittma\xDF {measure} cm",stair_uncomfortable:"unbequem (Schrittma\xDF 59\u201365 cm, Steigung h\xF6chstens 21 cm)",stair_up_note:"Die Treppe beginnt an der markierten Vorderkante. Die Decke der Etage dar\xFCber \xF6ffnet sich nur dort, wo \xFCber den Stufen keine 2,2 m Kopfh\xF6he bleiben.",stair_down_note:"Man betritt die Treppe an der markierten Vorderkante und geht hinunter. Im Plan ist sie gestrichelt; der Boden dieser Etage \xF6ffnet sich \xFCber den Stufen.",stair_opening:"Decken\xF6ffnung",stair_opening_headroom:"Nach Kopfh\xF6he (nur wo n\xF6tig)",stair_opening_full:"\xDCber der ganzen Treppe",stair_opening_none:"Keine (Luke, geschlossener Schacht)",stair_opening_hint:"Wie weit die Treppe den Boden \xF6ffnet, den sie erreicht: die Etage dar\xFCber, oder bei einer Treppe nach unten die eigene. Nach Kopfh\xF6he \xF6ffnet nur \xFCber den Stufen, \xFCber denen keine 2,2 m bleiben.",stair_up_note_plain:"Die Treppe beginnt an der markierten Vorderkante und steigt nach hinten an.",stair_upgrade:"Form einstellen",stair_upgrade_hint:"Macht daraus eine Treppe mit Form (gewendelt, L, U, Wendel), Bauart, Gel\xE4nder und Stufenzahl.",floor_lights:"{n} Licht an",floor_open:"{n} offen",floor_persons:"{n} Pers.",energy_consumption:"Verbrauch",energy_grid_import:"Netzbezug",energy_grid_export:"Einspeisung",energy_solar:"Solar",energy_battery:"Akku",energy_tariff:"Tarif",energy:"Energie",energy_meter:"Z\xE4hlerplatz",energy_grid:"Netz (W, + = Bezug)",energy_solar_sensor:"Solar-Erzeugung (W)",energy_battery_sensor:"Akku-Leistung (W, + = Entladen)",energy_battery_soc:"Akku-Ladestand (%)",energy_tariff_sensor:"Tarif (z. B. \u20AC/kWh)",energy_gas:"Gasz\xE4hler (optional)",energy_water:"Wasserz\xE4hler (optional)",energy_meters_hint:"Gas und Wasser stehen bei der Hausbilanz \u2013 in der Energieleiste und auf der Hauskarte: ein Sensor mit dem Durchfluss jetzt (m\xB3/h, l/min) oder dem Z\xE4hlerstand von heute.",energy_gas_short:"Gas",energy_water_short:"Wasser",energy_invert:"Vorzeichen umkehren",energy_hint:"Verbraucher sind platzierte Ger\xE4te mit Leistungssensor (W) \u2013 der Sensor selbst oder einer vom selben Ger\xE4t.",energy_balance:"Energiebilanz",energy_balance_hint:"Netz, Solar und Akku kommen von den Ger\xE4ten im Plan: Stromz\xE4hler, Wechselrichter und Stromspeicher. Hier kannst du andere Sensoren w\xE4hlen, Vorzeichen umkehren und den Hausverbrauch angeben.",energy_rest:"Allgemein (Rest)",energy_advanced:"Erweiterter Energiemodus",energy_advanced_on:"Zwischenz\xE4hler nutzen",energy_show_unmetered:"Ungemessenen Verbrauch am Zwischenz\xE4hler zeigen",energy_show_unmetered_hint:"Das Schild eines Zwischenz\xE4hlers zeigt dann den Verbrauch seiner Etagen und wie viel davon kein platziertes Ger\xE4t misst, z. B. \u201E500 W \xB7 450 W ungemessen\u201C. Sonst zeigt es den Z\xE4hlerwert.",energy_advanced_hint:"F\xFCr Zwischenz\xE4hler, z. B. je Wohnung hinter einem Hauptz\xE4hler: Ein Stromz\xE4hler kann dann an einem anderen h\xE4ngen und eigene Etagen versorgen. Aus = der erste Z\xE4hler ist der Netzanschluss, weitere sind Verbraucher.",energy_consumption_sensor:"Hausverbrauch (W, sonst aus der Bilanz)",energy_import_prefs:"Aus dem Energie-Dashboard \xFCbernehmen",energy_import_done:"{n} Sensoren \xFCbernommen \u2013 bitte die Vorzeichen pr\xFCfen.",energy_import_none:"Im Energie-Dashboard sind keine passenden Leistungssensoren (W) zu finden \u2013 bitte von Hand w\xE4hlen.",energy_import_failed:"Das Energie-Dashboard von Home Assistant ist nicht eingerichtet.",tool_meter:"Z\xE4hler",hint_meter:"Auf die Stelle des Z\xE4hlers tippen",presence:"Anwesenheit",ble:"Bluetooth-Ortung",ble_hint:"Orte einen Bluetooth-Tag (Schl\xFCsselanh\xE4nger, Uhr, Handy) raumgenau: Du l\xE4ufst mit ihm durch die R\xE4ume und nimmst jeden Raum auf. NextFloor vergleicht danach, wie stark ihn die Bluetooth-Scanner von Home Assistant (ESPHome-Proxys, Shelly-Ger\xE4te mit eingeschaltetem Bluetooth, Adapter am Server) h\xF6ren. Je Tag entsteht ein Sensor mit dem Raumnamen als Zustand.",ble_unavailable:"Die Bluetooth-Integration von Home Assistant l\xE4uft nicht. Ohne sie gibt es keine Scanner.",ble_scanners:"{n} Bluetooth-Scanner in Home Assistant. Je mehr Scanner in verschiedenen R\xE4umen, desto genauer.",ble_add:"Tag oder Ger\xE4t hinzuf\xFCgen",ble_trackers:"Handys und Uhren (Private BLE Device)",ble_devices:"Gefundene Bluetooth-Ger\xE4te",ble_name:"Name (optional)",ble_refresh:"Liste neu laden",ble_add_button:"Hinzuf\xFCgen",ble_learn:"R\xE4ume lernen",ble_close:"Schlie\xDFen",ble_spots:"{n} Aufnahmen",ble_now:"Jetzt",ble_unknown:"unbekannt",ble_none_heard:"Kein Scanner h\xF6rt den Tag gerade. Halte ihn nah an einen Scanner und warte kurz; ein Tag sendet nur alle paar Sekunden.",ble_no_address:"Dieses Handy oder diese Uhr hat gerade keine bekannte Adresse. Pr\xFCfe in Home Assistant die Integration \u201EPrivate BLE Device\u201C.",ble_one_scanner:"Nur ein Scanner h\xF6rt den Tag. Zum Unterscheiden von R\xE4umen braucht es mindestens zwei, besser drei oder mehr.",ble_learn_room:"Raum aufnehmen",ble_record:"Aufnehmen ({s} s)",ble_recording:"Nimmt auf \u2026 noch {s} s",ble_forget_room:"Raum vergessen",ble_learn_hint:"W\xE4hle den Raum, dr\xFCcke Aufnehmen und geh mit dem Tag in der Hand langsam durch den ganzen Raum, auch in die Ecken. Aufnehmen erneut ersetzt den Raum. Lerne alle R\xE4ume, in denen du den Tag orten willst.",ble_sensor_hint:"Der Sensor \u201E{name}\u201C (Ger\xE4t NextFloor) zeigt den Raum. Unter Anwesenheit kannst du ihn als Raum-Sensor einer Person w\xE4hlen.",presence_hint:"Raumsensor je Person (z. B. ESPresense, Bermuda): sein Zustand nennt den Raum oder Bereich.",presence_sensor:"Raumsensor",presence_overview:"Personen in der Gesamt\xFCbersicht anzeigen",presence_overview_hint:"Zeigt die Personenbilder auch bei allen Etagen. In einzelnen Etagen bleiben sie wie bisher sichtbar.",presence_room:"Standardraum",presence_room_none:"\u2013 keiner \u2013",presence_add:"Weitere Entit\xE4t (Hilfsschalter, Tracker)",no_persons:"In Home Assistant gibt es keine Personen.",energy_battery_charging:"Akku l\xE4dt",energy_battery_discharging:"Akku entl\xE4dt",energy_sign_battery_day:"Der Akku entl\xE4dt sich, w\xE4hrend fast genauso viel eingespeist wird. Sein Sensor hat wahrscheinlich das umgekehrte Vorzeichen (er l\xE4dt in Wahrheit).",wall_axis_hint:"Wo die gezeichnete Linie der Wand liegt: in ihrer Mitte oder an einer ihrer Kanten. Linie und Griffe im Plan sitzen dort; die Wand selbst bleibt beim Umstellen, wo sie ist.",wall_join:"Ecken schlie\xDFen",wall_joined:"{n} W\xE4nde an ihren Ecken verbunden.",wall_join_none:"Keine offenen Ecken gefunden: Alle Wandenden, die sich treffen sollen, sitzen schon.",own_look_glass:"Eigener Look: Glas",pipes_branch_hint:"Abzweige: Zeichne den Strang (z. B. vom Keller bis ins Obergeschoss) als ein Rohr und jeden Abzweig zu einem Heizk\xF6rper als eigenes Rohr. Ein Punkt nahe an einem anderen Rohr rastet darauf ein, so sitzt der Abzweig genau auf dem Strang. Jeder Abzweig kann ein eigenes Ger\xE4t haben (das Thermostat seines Heizk\xF6rpers).",energy_sign_solar:"Die Solarleistung ist negativ. Der Sensor z\xE4hlt die Erzeugung wahrscheinlich mit umgekehrtem Vorzeichen.",roof_parts_hint:"Dein Plan hat {n} Teile, die ein eigenes Dach brauchen (ein Anbau, ein tieferer Teil, ein Nebengeb\xE4ude wie Garage oder Schuppen). Das einfache Dach deckt nur das oberste Geschoss. Mit Dachabschnitten bekommt jeder Teil sein Dach in seiner H\xF6he; darauf lassen sich auch Solarfelder legen."},Ng={view:"3D",editor:"Editor",all_floors:"All floors",outside_area:"Outside",outside_area_hint:"All devices outside at a glance: in the garden, outside the rooms, and what belongs to Outside (a weather station on the roof, say).",device_outside:"Belongs to Outside",device_outside_hint:"The device does not count for the room under it (a weather station on the roof) and is listed in the Outside panel.",no_building:"No floor plan yet.",no_building_admin:"No floor plan yet. Draw your first floor in the editor.",no_rooms_admin:"The floors exist, but there is no room yet. Walls alone are not enough: draw at least one room in the editor with \u201CRectangle\u201D or \u201CFree form\u201D.",open_editor:"Open editor",loading:"Loading \u2026",load_error:"Loading failed",saving:"Saving \u2026",saved:"Saved",save_error:"Saving failed",save_failed_detail:"Saving failed: {error}. Your changes are kept in this browser.",needs_restart:"A new version of NextFloor ({frontend}) is installed, but Home Assistant still runs {version}. Please restart Home Assistant \u2013 until then saving may fail.",needs_reload:"This page still shows NextFloor {frontend}, Home Assistant already has {backend}. Please reload the page; in the companion app: Settings \u2192 Companion app \u2192 Reset frontend cache.",reload_page:"Reload",needs_restart_old:"A new version of NextFloor is installed, but Home Assistant still runs an older one. Please restart Home Assistant \u2013 until then saving fails.",draft_found:"Unsaved changes from {time} found.",draft_restore:"Restore and save",draft_discard:"Discard",walls_auto:"Tall walls",walls_cut:"Cut",walls_slope:"Sloped",walls_slope_hint:"Walls cut on a slope: half height in front, full height at the back \u2013 like a doll's house, turns with the camera",walls_solid:"Solid",walls_solid_hint:"Solid walls in their colours instead of glass (colours: editor \u2192 settings, per room in the room)",wall_paint_outside:"Wall colour outside",wall_paint_inside:"Wall colour inside",furn_color_body:"Furniture colour body",furn_color_wood:"Furniture colour wood",furn_color_fabric:"Furniture colour fabric",furn_color_white:"Furniture colour white",furn_color_metal:"Furniture colour metal",furn_color_dark:"Furniture colour dark",furn_color_hint:"Furniture is built from a few materials, the pieces from the furniture builder and the packs too. Here each material gets a colour for the whole house; a card can set its own. They show most in the Neon look; Day and Blueprint only tint with them.",wall_paint_room:"Wall colour inside (this room)",wall_paint_floor:"Wall colour outside (this floor)",wall_paint_hint:"Used in the 3D view \u201CSolid\u201D.",wall_paint_default:"Default",card_solid_walls:"Solid walls (in their colours)",reset_view:"Overview",back:"Back",floor:"Floor",floors:"Floors",add_floor:"Add floor",floor_from_ha:"Floors from Home Assistant:",floor_empty:"Empty floor",level:"Level {n}",ha_floor:"Floor in Home Assistant",floor_layer:"Layer (can be shown and hidden)",floor_power:"Floor meter (power)",floor_power_hint:"A power sensor for this floor alone (a sub-meter, a flat). Its value shows on the floor label and, in this floor's view, on the house card with its share of the house's use.",floor_power_share:"{n} % of the house",living_area:"Living area {living}",room_living:"Counts as living area",living_area_none:"No living area \xB7 floor {floor}",living_area_low:"Living area {living} (floor {floor}, of which {low} below 2 m)",living_area_hint:"Counted like the German Wohnfl\xE4chenverordnung: the floor inside the walls, in full from 2 m clear height, half between 1 and 2 m (under slopes), not at all below 1 m. A guide value, not a survey.",living_area_floor:"Living area: {floor}",living_area_floor_house:"Living area of this floor: {floor} \xB7 whole house: {house}",print_plan:"Print plan / PDF",print_plan_hint:"Every floor as a clean plan with measurements and areas, and a table of the areas \u2013 to print, or save as PDF from the print dialog.",image_export:"Save as picture (PNG)",image_export_all:"All floors as pictures",image_export_hint:"A clean 2D plan from above as PNG (white background, 2400 px), e.g. for Bluetooth tracker maps or documents. Choose below what it shows.",image_furniture:"With furniture (outlines)",image_dimensions:"With measurements",image_names:"With room names and area",image_export_done:"{n} picture(s) saved.",image_export_empty:"This floor has no rooms to export.",image_export_failed:"The picture could not be created.",print_title:"Floor plan",print_room:"Room",print_floor_area:"Floor area",print_living:"Living area",print_low:"below 2 m",print_total:"Total",print_blocked:"The print window was blocked \u2013 please allow pop-ups for Home Assistant.",check_open:"Check the plan",note:"Note",note_add:"Note here",note_text:"Text",note_placeholder:'e.g. "change the filter" or "fuse 12"',note_due:"Due on",note_height:"Height above the floor (m)",note_height_hint:"Where the pin floats in the 3D view: 1.3 m is eye level, higher for something under the ceiling (a shutoff valve, a hatch).",note_photo_upload:"Add a photo",note_photo_hint:"The photo shows when the note is tapped in the 3D view, e.g. what the valve looks like.",note_due_hint:"From that day on the pin turns orange.",note_repeat:"Repeat every \u2026 months (0 = once)",note_repeat_hint:'For recurring tasks (change a filter, clean the fridge): after "Done" in the 3D view the note is due again after this many months. Anyone may press "Done".',note_done:"Done",note_last_done:"Last done: {d}",note_is_due:"This note is due.",keys_title:"Editor keys",keys_undo:"Undo",keys_redo:"Redo",keys_duplicate:"Duplicate the room",keys_delete:"Delete the selection",keys_nudge:"Move the selection one grid step",keys_nudge_10:"\u2026 by 10 cm",keys_nudge_1:"\u2026 by 1 cm",keys_rotate:"Turn furniture by 90\xB0 (Shift: back)",keys_lock:"Fix or free furniture, a device or a roof section",keys_close_shape:"Close the free shape",keys_escape:"Cancel, leave the tool, clear the selection",keys_straight:"While drawing: straight lines",keys_sheet:"This sheet",tour_title:"First steps",tour_1_title:"Draw the rooms",tour_1:'Draw the rooms with "{rect}" or "{free}"; the walls come by themselves. Give each room its Home Assistant area \u2013 then NextFloor finds its devices. With areas already set up, "{rooms}" in the floor form adds them all at once.',tour_2_title:"Doors and windows",tour_2:'"{opening}" puts them on a wall. Link their contact or blind \u2013 in 3D they then open and close with it, and open windows tell you.',tour_3_title:"Furniture and devices",tour_3:'"{furniture}" opens the library \u2013 or build your own pieces in the \u{1F6E0}\uFE0F furniture studio. Select a room and the devices of its area are listed below, ready to place; lamps then shine in the colour of their light.',tour_4_title:"Look and check",tour_4:'"{split}" shows your house while you draw; at the top you switch to the 3D view. "{check}" lists what is still missing \u2013 and ? shows the keys at any time.',tour_next:"Next",tour_back:"Back",tour_done:"Let's go",tour_skip:"Skip",check_open_hint:"Lists what is missing or off in the plan, with a fix in one tap.",check_title:"Plan check",check_all_good:"All good \u2013 nothing found.",check_hint:"{n} points found. Blue buttons change the plan (undo works as always), the others show the place.",check_room_no_area:'"{room}" has no Home Assistant area: its devices are not found.',check_room_no_area_named:'"{room}" has no area \u2013 the free area "{area}" has the same name.',check_areas_unplaced:"{n} areas of this floor have no room yet: {names}",check_devices_unplaced:'"{room}": {n} devices of the area are not in the plan yet.',check_rooms_overlap:'"{a}" and "{b}" overlap.',check_opening_off_wall:'A door or window in "{room}" is not on a wall.',check_entity_missing:"{n} device pins point to entities Home Assistant no longer knows ({ids}).",check_furniture_entity_missing:"A piece of furniture is linked to {id} \u2013 that entity no longer exists.",check_battery_low:"Battery low: {name} ({level} %)",battery_low_n:"Battery low: {names}",check_standby:"{name} draws {w} W while off \u2013 about {cost} a year.",check_fix_show:"Show",check_fix_ignore:"Ignore",check_show_devices:"Look at the {n} devices",check_ignore_all:"Ignore all {n}",check_reset_ignored:"Check the {n} ignored devices again",check_fix_set_area:'Link "{area}"',check_fix_add_rooms:"Add the rooms",check_fix_place:"Place {n}",check_fix_remove:"Remove {n}",floor_layer_hint:"This floor is no storey but a layer \u2013 all the trees or the decoration, say. The 3D view shows an eye at the top that shows or hides it on each device.",no_ha_floor:"\u2013 none \u2013",area_rooms:"Add rooms from HA areas ({n})",area_rooms_hint:"Adds a room (4 \xD7 3 m) for each area of this floor \u2013 then drag it into place and adjust the corners",floor_name:"Name",elevation:"Elevation (m)",floor_shift:"Shift the floor (m)",floor_shift_apply:"Shift",floor_shift_hint:"Moves every room, furniture item, device, outdoor area, free wall and the background image of this floor by X and Z. Roof sections stay.",height:"Ceiling height (m)",cut_height:"Cut height (m)",delete_floor:"Delete floor",floor_copy:"Duplicate floor",floor_copy_hint:"The copy goes on top of the house with all rooms, walls, doors and windows. Rooms and the floor lose their link to Home Assistant, furniture its entities; energy devices stay on the old floor.",floor_copy_furniture:"Take the furniture along",floor_copy_devices:"Take the device pins along",floor_copy_devices_hint:"The same entity then shows on both floors.",floor_copy_outdoor:"Take the outdoor areas along",floor_copy_make:"Make the copy",floor_copy_name:"{name} (copy)",furn_to_floor:"Move to floor",furn_to_floor_hint:"The item moves to the same spot on the chosen floor.",delete_floor_confirm:"Delete floor \u201C{name}\u201D with all its rooms?",move_up:"Move up",move_down:"Move down",default_floor:"Ground floor",new_floor:"Floor {n}",tool_select:"Select",tool_rect:"Rectangle",tool_polygon:"Free shape",undo:"Undo",redo:"Redo",fit:"Show all",room:"Room",rooms:"Rooms",room_name:"Name",room_objects_with:"With an entity",room_objects_unlinked:"Without an entity",room_objects_lamps:"Lamps",room_objects_all:"All",room_objects_search:"Search objects",room_objects_filter:"Filter objects",area:"Area",no_area:"No area",sub_area_add:"+ Area within the room",sub_area_hint:"A part of the room with a Home Assistant area of its own but no walls \u2013 a reading corner, a shelf, a kitchenette in the living room. Its devices and sensors belong to this room.",material:"Floor",x:"X (m)",z:"Y (m)",width:"Width (m)",depth:"Depth (m)",points:"Corners",delete_point:"Delete corner",duplicate:"Duplicate",furn_task:"Task",furn_task_hint:'Adds a recurring note at this piece (change a filter, clean, check): in the 3D view with a "Done" button.',delete:"Delete",new_room:"Room {n}",settings:"Settings",pendant_shape:"Shape",pendant_shade:"Shade",paint_colour:"Paint colour",pendant_globe:"Globe",pendant_cone:"Cone",pendant_drum:"Drum",sofa_shape:"Shape",sofa_straight:"Straight",sofa_l:"L-shaped (mirror: other side)",sofa_u:"U-shaped",pkg_open:"Furnish \u2026",pkg_hint:"Furniture goes against the room's walls; lamps link to the area's lights. Adjust single items afterwards \u2013 Ctrl+Z takes it all back.",pkg_done:"{n} items placed \u2013 Ctrl+Z takes it back.",pkg_kitchen_row:"Kitchen row",pkg_kitchen_row_desc:"Row on the back wall with fridge, oven, sink, dishwasher and stove, wall cabinet, dining table with pendant",pkg_kitchen_l:"L-shaped kitchen",pkg_kitchen_l_desc:"Rows at the back and left, kitchen island with bar stools",pkg_bath:"Bathroom",pkg_bath_desc:"Washbasin, WC, bathtub, washing machine, downlight",pkg_bedroom:"Bedroom",pkg_bedroom_desc:"Double bed with two nightstands, wardrobe, chest of drawers, ceiling light",pkg_living:"Living room",pkg_living_desc:"TV board, sofa, coffee table, rug, armchair, shelf, floor lamp, plant",pkg_dining:"Dining room",pkg_dining_desc:"Table with four chairs, sideboard, pendant",pkg_office:"Office",pkg_office_desc:"Desk with office chair, two shelves, ceiling light",pkg_kids:"Kids' room",pkg_kids_desc:"Single bed, desk, shelf, rug",pkg_hall:"Hall",pkg_hall_desc:"Coat rack, two downlights",spots_place:"Place spots",spots_type:"Lamp",spots_cols:"Columns (left\u2013right)",spots_rows:"Rows (front\u2013back)",spots_add:"Place {n} lamps",spots_placed:"{n} lamps placed.",spots_hint:"All lamps follow the chosen light (e.g. spots on one dimmer). Afterwards each can be moved and linked to another light like any furniture.",cancel:"Cancel",backup:"Backup",backup_history:"Restore points",share_view:"Share a view",share_view_hint:"Saves the house as a small file that opens in any browser without Home Assistant (through NextFloor's online demo) \u2013 to show it to family or a planner. Without devices and entities, like a template.",share_view_title:"Our home in NextFloor",share_view_needs_js:"This page needs JavaScript and an internet connection.",share_view_file:"view",share_view_done:"View saved \u2013 open the file in a browser or pass it on.",version_save:"Save this state \u2026",version_save_hint:'Keeps the plan under a name ("before the renovation"). Named states stay when the automatic restore points go.',version_name_prompt:'Name for this state (e.g. "before the renovation"):',version_saved:'State "{name}" saved.',version_compare:"Compare",version_delete_confirm:'Delete "{name}"?',version_same:"No difference to the plan.",version_diff_n:"{n} differences to the plan as it is now:",diff_floor_added:'Floor "{name}" added',diff_floor_removed:'Floor "{name}" removed',diff_room_added:'Room "{name}" added',diff_room_removed:'Room "{name}" removed',diff_room_renamed:'"{detail}" is now called "{name}"',diff_room_reshaped:'"{name}" reshaped ({detail} m\xB2)',diff_opening_added:"{name} added ({detail})",diff_opening_removed:"{name} removed ({detail})",diff_furniture_added:"{name} added",diff_furniture_removed:"{name} removed",diff_furniture_moved:"{name} moved or changed",diff_device_added:"Device {name} placed",diff_device_removed:"Device {name} removed",diff_device_moved:"Device {name} moved",backup_none:"None yet. While editing, a restore point is kept at most every 10 minutes.",backup_summary:"{rooms} rooms, {furniture} items",backup_restore:"Restore",backup_restore_confirm:"Restore the state of {time}? The current state is kept as a restore point.",backup_restored:"Restored.",backup_file:"File",backup_export:"Export",backup_export_share:"Share as template",backup_export_share_hint:"Without areas, devices, sensors and images \u2013 for passing on to others.",backup_import:"Import \u2026",backup_import_confirm:"Replace the whole plan with the file? The current state is kept as a restore point.",backup_import_error:"The file is no NextFloor plan ({error}).",backup_imported:"Imported.",backup_hint:"Background images are not part of the file.",backup_full:"Full backup",backup_full_export:"Back up everything (plan, pictures, packs)",backup_full_import:"Restore a full backup \u2026",backup_full_hint:"One file with the plan, every background and screen picture and the installed packs. On restore every pack is checked again; the licence key is not included.",backup_full_confirm:"Replace the plan, the pictures and the packs with the backup? The current state stays as a restore point.",backup_full_not_backup:"This is not a full NextFloor backup.",backup_full_restored:"Backup restored: {packs} packs, {pictures} pictures.",backup_full_skipped:"Skipped (could not be read): {packs}.",export_name_full:"full",device_confirm:"Ask before switching",device_confirm_hint:"A tap in 3D, the quick menu and the room panel ask first. A double tap on the room leaves this device out.",cover_confirm_hint:"Open, close and positions ask first in the quick menu and the room panel, and a swipe on the marker no longer moves the blind (it turns the view instead). Stop never asks.",blind_kind:"Kind of blind",blind_roller:"Roller shutter outside",blind_venetian:"Venetian blind with slats",blind_inside:"Roller blind inside",blind_venetian_inside:"Venetian blind inside (slats)",cover2_entity:"Second blind (right half)",cover_my:'Favourite position "My" (%, 0 = none)',cover_my_go:"To the favourite position ({p} %)",blind_hint:`A venetian blind turns its slats in 3D with the cover's tilt; a roller blind inside hangs behind the glass. A wide window can have a second blind for its right half. The favourite position shows as "My" in the quick menu: a blind with positions moves there, a Somfy RTS motor without feedback goes to its own My on stop.`,confirm_switch:"Really switch {name}?",lock_confirm_unlock:"Really unlock {name}?",gang_switch_one:"Switches",furn_cover_entity:"Moves with",furn_cover_hint:"The curtain, screen, awning or gate follows this cover entity (blind, curtain, awning, gate) and travels with it. A tap opens its menu (up, stop, down).",furn_cover_inverted:"Reverse the direction",furn_cover_inverted_hint:"For an awning or curtain that moves the opposite way in the plan than in reality: out then shows in, and the other way round.",gang_switch:"Button {n} switches",gang_socket_one:"Socket powered by",gang_socket:"Socket {n} powered by",gang_switch_hint:"A button glows while its light is on (in its colour). A tap switches it; with several buttons a small menu asks which. The same entity may sit on several switches.",gang_socket_hint:"A socket glows green while its switch is on \u2013 brighter the more it draws. A tap switches it; with several, a small menu asks which.",lock_confirm_lock:"Lock {name}?",opening_lock:"Smart lock",opening_lock_hint:"A tap on the door locks or unlocks it (always asking first). While it is unlocked, its edge glows.",split_handle_hint:"Drag: width of the plan and the 3D view",wall_exterior:"Exterior wall (m)",wall_interior:"Interior wall (m)",grid:"Grid (m)",units:"Show lengths in",units_metric:"Metres",units_imperial:"Feet and inches",units_hint:"How lengths and areas appear in the plan, the forms and the wall view. Inputs stay in metres.",background:"Template (floor plan image)",background_upload:"Choose image \u2026",background_width:"Width in plan (m)",background_opacity:"Opacity",background_rotation:"Rotation (\xB0)",background_edit:"Move, scale and turn",background_edit_done:"Done",background_edit_hint:"While the mode is on: dragging the picture moves it, the handle at the bottom right scales it. Fit the picture to the scale first, then turn it.",background_remove:"Remove template",hint_select:"Tap a room to select \xB7 drag corners \xB7 \u201C+\u201D on an edge inserts a corner \xB7 arrow keys nudge \xB7 Alt while dragging: no snapping \xB7 Del deletes \xB7 Ctrl+Z",hint_rect:"Drag to draw a rectangle",hint_polygon:"Place corners \xB7 tap the first corner or press Enter to close \xB7 Esc cancels",hint_empty:"Add a floor first.",area_m2:"{a} m\xB2",overlap_warning:'Rooms overlap \u2013 walls there are incomplete. "Close gaps" in the floor settings usually fixes it.',read_only:"Only administrators can edit the floor plan.",side_failed:"This form could not be shown ({error}). The plan stays usable. Please report the text in a GitHub issue.",mat_wood:"Wood",mat_oak:"Oak",mat_tiles:"Tiles",mat_carpet:"Carpet",mat_stone:"Stone",mat_concrete:"Concrete",mat_herringbone:"Herringbone",mat_marble:"Marble",mat_terrazzo:"Terrazzo",mat_vinyl:"Vinyl / Laminate",mat_brick:"Brick / Clinker",mat_decking:"Wood decking",mat_cork_vinyl:"Cork vinyl",mat_laminate:"Laminate",mat_linoleum:"Linoleum",mat_parquet:"Classic parquet",wall_material_default:"Default",wall_material_room:"Wall material (this room)",wall_material_floor:"Wall material outside (floor)",wall_material_outside:"Wall material outside",wall_material_inside:"Wall material inside",wmat_plaster:"Plaster",wmat_brick:"Brick",wmat_concrete:"Concrete",wmat_wood_cladding:"Wood cladding",wmat_stone:"Natural stone",wmat_tile:"Wall tiles",wmat_wallpaper:"Wallpaper",wmat_slate:"Slate",service_search:"Search service\u2026",service_target_entity:"Target entity",service_use_linked:"Use linked: {name}",furn_color:"Furniture colour",furn_material:"Furniture texture / material",fmat_auto:"Automatic",fmat_wood:"Wood (walnut)",fmat_oak:"Light oak",fmat_fabric:"Fabric / upholstery",fmat_leather:"Leather",fmat_metal:"Brushed metal",fmat_lacquer:"Gloss lacquer",fmat_marble:"Marble",fmat_rattan:"Rattan / wicker",furn_group:"Furniture group",furn_group_hint:"Pieces sharing a group name move, rotate and duplicate together.",furn_group_placeholder:"e.g. Dining set",furn_group_rotate:"Group",furn_group_duplicate:"Duplicate group",furn_group_leave:"Ungroup",weather_animations:"Show outdoor weather animations",weather_animations_hint:"Displays animated rain, snow, clouds and wind outside the house.",quick_controls:"Tablet quick-control dock",quick_controls_hint:"Touch-friendly dock buttons outside the 3D model, each opening a popup for lights, colours, covers or scenes.",quick_group_new:"Lights",quick_group_add:"Add quick button",quick_group_add_entity:"Add entity to popup",quick_group_from_room:"Fill from room",quick_group_add_cameras:"Add all cameras",furn_mesh_upload:"Upload 3D model (.dae/.glb)",furn_mesh_remove:"Remove 3D model",furn_mesh_hint:"Upload a custom 3D model (e.g. Collada .dae from SketchUp 3D Warehouse, .glb, .obj, .stl) directly for this item.",auto_day:"Auto day look",auto_night:"Auto night look",settings_page_intro:"House settings, tablet quick-control dock, favourites and presence in one place.",model_add_library:"Add new 3D furniture to library",model_add_library_hint:"SketchUp 3D Warehouse (.dae), .glb, .gltf, .obj or .stl \u2014 appears directly in the furniture library.",model_add_library_btn:"Upload to library \u2026",tablet_ui_title:"Tablet, Side Panel & Kiosk Mode",tablet_ui_hint:"Customize which clock, weather, status widgets and quick buttons stay visible \u2014 even when top menus are hidden.",tablet_sidebar_pos:"Side info panel",tablet_side_right:"Right",tablet_side_left:"Left",tablet_side_off:"Off",tablet_sidebar_clock:"Clock & date in side panel",tablet_sidebar_weather:"Outdoor weather & temperature",tablet_sidebar_summary:"House summary (lights, openings, alarm)",tablet_show_quick_dock:"Keep bottom quick-control buttons visible (even in kiosk mode)",tablet_show_nav_kiosk:"Keep floor/room bar visible when top menus are hidden",tablet_show_central:"Show star menu, search & scenes",tablet_show_walk:"Show walk mode & lock buttons",tablet_show_legend:"Show legend & energy bar",tablet_sidebar_appliances:"Show washer / dishwasher timers",tablet_price:"Electricity price",tablet_price_entity:"Electricity price sensor (Nordpool / Tibber)",tablet_pip_camera:"Auto-popup camera (doorbell / motion)",tablet_pip_trigger:"Camera popup trigger",tablet_pip_duration:"Camera popup duration (sec)",tablet_screensaver:"Screensaver after (min, 0 = off)",tablet_show_cam_bookmarks:"Show 3D camera bookmarks",appliance_done:"Done",cam_bookmark_add:"Save current 3D view",cam_bookmark_prompt:"Name for this 3D view:",tablet_lights_on:"Lights on",tablet_openings:"Open",tablet_indoor:"Indoor",weather_preview:"Test / simulate weather animation",weather_preview_live:"Live (real weather)",weather_preview_snow:"Test: Snow",weather_preview_rain:"Test: Rain",weather_preview_pour:"Test: Heavy rain",weather_preview_storm:"Test: Thunderstorm & rain",weather_preview_fog:"Test: Fog",tablet_sidebar_style:"Side panel style",tablet_style_card:"Card (with box)",tablet_style_clean:"Clean (no background/box)",tablet_style_minimal:"Minimal (accent line)",tablet_clock_size:"Clock font size",tablet_size_normal:"Normal (32 px)",tablet_size_large:"Large (46 px)",tablet_size_xl:"Extra large (62 px)",tablet_clock_color:"Clock colour",tablet_clock_seconds:"Show seconds",tablet_sidebar_people:"Show people at home",tablet_sidebar_energy:"Show power / solar / battery",tablet_dock_style:"Quick-button dock style",tablet_dock_pill:"Standard pills",tablet_dock_clean:"Clean (transparent)",tablet_dock_large:"Large (touch)",tablet_power:"Power",tablet_solar:"Solar",tablet_battery:"Battery",tablet_sidebar_media:"Show Now Playing media card",alarm_ring_title:"Alarm Perimeter Glow",alarm_ring_entity:"Alarm panel / helper",alarm_ring_style:"Glow shape",alarm_ring_perimeter:"Exterior walls (perimeter)",alarm_ring_circle:"Circle around house",alarm_ring_armed:"Red glow when armed",alarm_ring_disarmed:"Green glow when disarmed",alarm_ring_helper:"Enable/disable helper (optional)",alarm_ring_pin:"PIN code for DIY alarm keypad",alarm_ring_pin_hint:"Optional PIN for DIY helper alarms (input_boolean/switch). Real alarm_control_panel entities verify the code in Home Assistant.",alarm_arm_away:"Arm away",alarm_arm_home:"Arm home",alarm_disarm:"Disarm",alarm_wrong_pin:"Incorrect PIN",furn_quick_control:"Quick-link light / outlet / scene",card_name:"NextFloor",card_description:"Your home in 3D (neon).",stats:"{calls} draw calls \xB7 {tris} triangles",stats_fps:"{fps} fps (slowest frame {ms} ms)",stats_idle:"At rest (0 fps)",stats_busy_floors:"floors",stats_busy_openings:"doors/windows",stats_busy_flash:"flash",stats_busy_roof:"roof",stats_busy_flow:"power flow",stats_busy_effect:"colour effect",stats_busy_robot:"robot",stats_busy_orbit:"camera turn",stats_busy_tint:"room tint",stats_low:"tablet level, pixel ratio {r}",stats_full:"full level, pixel ratio {r}",floors_apart:"Apart",floors_stacked:"Stacked",roof_keep:"Roof stays",roof_keep_hint:"The roof stays on the house while zooming in instead of lifting and fading out",floor_rooms_one:"1 room",floor_rooms:"{n} rooms",quality:"Quality",quality_auto:"Auto",quality_low:"Tablet",quality_high:"High",state_on:"On",state_off:"Off",state_open:"Open",state_closed:"Closed",state_opening:"Opening",state_closing:"Closing",state_playing:"Playing",state_paused:"Paused",state_idle:"Idle",state_locked:"Locked",state_unlocked:"Unlocked",state_detected:"Detected",state_clear:"Clear",state_unavailable:"Unavailable",state_heat:"Heat",state_cool:"Cool",state_auto:"Auto",state_heat_cool:"Heat/cool",state_dry:"Dry",state_fan_only:"Fan",devices:"Devices",devices_none_area:"Link the room to an area and its devices appear here.",devices_none:"The area has no suitable devices.",devices_place_all_n:"Place all {n} \u2026",devices_place_all_confirm:"Put {n} devices into the room at once? (Ctrl+Z or \u201CUndo\u201D takes them all back in one step.)",devices_src_area:"This area",devices_src_other:"Other areas",devices_src_none:"No area",panel_hide:"Hide from the room panel",panel_unhide:"Show in the room panel again",panel_state_hide:'Hide the state in the room panel (e.g. a cover that only reports "unknown")',panel_state_show:"Show the state in the room panel again",devices_place:"Place",room_objects:"Objects in this room",room_objects_linked:"Linked to an entity",room_objects_locked:"Locked",devices_remove:"Remove",devices_hint:"Placed devices appear in 3D. Drag them in the plan to move them.",panel_lights:"Lights",panel_covers:"Covers",panel_climate:"Heating",panel_media:"Media",panel_switches:"Switches",panel_sensors:"Sensors",panel_scenes:"Scenes & scripts",panel_announce:"\u{1F4E2} Announcement",announce_placeholder:"Your own message \u2026",announce_send:"Say it",announce_sent:'Said: "{message}"',announce_failed:"Announcement failed: {error}",announce_phrase_1:"Dinner is ready!",announce_phrase_2:"Time for bed!",announce_phrase_3:"Please come down!",announce_phrase_4:"We are leaving soon!",announce_phrase_5:"The dog needs to go out!",state_recording:"Recording",state_streaming:"Streaming",panel_all_off:"All off",readable:"Easy to read",view_only:"View only",card_view_only:"View only (switch nothing)",view_only_hint:"Shows everything but switches nothing: taps, sliders and switches in NextFloor send nothing to Home Assistant. Good for wall tablets that get touched by accident. Home Assistant's own details dialog stays usable.",readable_hint:"Stronger contrast and larger text \u2013 for wall tablets and anyone who reads better that way.",plain:"Floor plan only",plain_hint:"Shows only walls, doors, windows and stairs, without furniture. Devices and their pins stay.",right_back:"Right click = back",right_back_hint:"A short right click in the 3D view goes one step back: from the room to the floor, from the floor to the house (like a double tap on empty space). Dragging with the right button still pans the view.",stl:"3D print (STL)",stl_hint:"Saves the house as an STL file (walls, floors, furniture and outdoor areas of every floor) for 3D printing, at 1:100 (one metre becomes 10 mm). Windows, lights and the roof are not in it; a slicer repairs the file if needed.",card_plain:"Floor plan only",card_rooms:"Only these rooms",card_rooms_hint:"The card shows only the ticked rooms with their furniture, devices, doors and windows (for a tablet in the kitchen, say). Nothing ticked: the whole plan.",card_templates:"Card templates",card_templates_hint:"Set up a dashboard card once here (with the card's own settings) and give just its name on each tablet: `template: kitchen_tablet`. Changes here reach every card that uses the template; what stands on the card itself wins over the template.",template_name:"New template (name)",template_add:"Create template",template_reload:"Reload screens with this template",template_reload_all:"Reload all screens",template_use:"On the dashboard card: `template: {name}`",card_template:"Card template",card_template_none:"none (this card only)",card_readable:"Easy to read",all_off_n:"Everything off ({n})",all_off_hint:"Switches off the room's lights, switches, fans and media; it can be undone for ten seconds.",all_off_done:"Everything off.",all_off_undo:"Undo",all_off_floor:"Everything off on {floor} ({n} devices), undo for ten seconds",mood_save:"Save mood",mood_save_hint:`Keeps how the room's lamps shine right now as a mood \u2013 a tap on it sets them again later, "\u2192" carries it to another room.`,mood_new:"Mood",mood_set:"Set this mood",mood_carry:"Carry over to another room",panel_all_on:"All on",view_options:"View: quality, look, markers, FPS",panel_all_open:"All up",panel_all_close:"All down",central:"Central: all lights, blinds and favourites",central_house:"Whole house",central_lights:"Lights",central_covers:"Blinds",central_on:"On",central_off:"Off",central_open:"Up",central_close:"Down",central_sure:"Sure?",central_favorites:"Favourites",central_no_favorites:'No favourites yet. Set scenes, scripts and switches in the editor under "Favourites".',card_central:"Star with the central menu",card_central_hint:"All lights and blinds of the floor or the house and the favourites from the editor.",favorites:"Favourites",favorites_hint:"Scenes, scripts, automations, buttons and switches for the central menu (star) of the 3D view \u2013 party, presence simulation, shading, watering.",favorites_add:"Add a favourite",favorite_floor:"Which floor this favourite shows on",favorite_all_floors:"All floors",outside_hidden:"Outside: hide devices",outside_hidden_hint:"Devices the Outside panel should not show (they stay in the plan).",outside_hidden_add:"Hide a device",outside_view_hint:"View for Outside: turn the 3D preview to the garden and use it. Opening Outside then flies the camera there.",outside_view_set:"Use this view for Outside",outside_view_reset:"Reset the Outside view",room_facts:"Room panel: facts shown",room_fact_sun:"Sun hours",room_fact_comfort:"Comfort",room_fact_air:"Airing hint",room_fact_circuits:"Circuits",background_handles_hint:'The picture now has handles like a piece of furniture: drag moves it, the lower right corner scales it, the round handle on top turns it (Shift for 15\xB0 steps). When it fits, tap "Done" \u2013 then it stays put.',background_fixed_hint:'The picture stays put, you can draw over it. To adjust it, tap "Move, scale and turn".',bg_level:"Straighten",bg_level_cancel:"Cancel straightening",bg_level_first:"Tap the start of a wall in the picture that should run straight (horizontal or vertical).",bg_level_second:"Now tap the end of that wall \u2013 the picture turns to fit.",bg_ruler:"Scale with a ruler",bg_ruler_cancel:"Cancel the ruler",bg_ruler_first:"Tap the start of a stretch of known length in the picture \u2013 e.g. a dimensioned wall.",bg_ruler_second:"Now tap the end of the stretch.",bg_ruler_length_hint:"Measured in the plan: {m} m. Enter the real length and the picture is scaled to fit.",bg_ruler_length:"Real length (m)",bg_ruler_apply:"Apply the scale",thumbs_fold:"Fold the floor pictures into buttons",thumbs_show:"Show the floor pictures again",room_start_view:"View as this room's start",room_start_view_hint:"When you tap the room in 3D, the camera flies to exactly the view the 3D pane on the right shows now \u2013 angle, zoom and framing. Turn on 3D beside first, turn and zoom in on the room, then tap.",room_start_view_reset:"Remove the room's start view (from above again)",room_start_view_need_pane:'Turn on "3D beside" first, then turn and zoom the room the way it should open.',floor_start_view:"View as this floor's start",floor_start_view_hint:"This floor opens in 3D the way the 3D pane on the right stands right now \u2013 e.g. the ground floor from the front and the upper floor from the back. Turn on 3D beside first, turn it, then tap.",floor_start_view_reset:"Remove the floor's start view (like the house again)",floor_start_view_need_pane:'Turn on "3D beside" first and turn the floor the way it should open.',ambilight:"Glow behind the TV (%)",ambilight_hint:"How strongly it glows behind the TV while it plays. 0 switches it off (for example if you have LED strips on the TV), 100 is the usual strength.",sound_rings:"Sound rings (%)",sound_rings_hint:"How large the rings around the speaker grow while it plays. 0 switches them off, the picture and the glow stay; 100 is the usual size. The size also follows the speaker's volume: quieter means smaller.",screen_device:"Device on this screen (optional)",screen_source:"Game account {n} (optional)",screen_sources_hint:"For a games console on this screen: the device is the console, and the screen stays dark while it is off. A game account is its In game sensor (Xbox integration), and NextFloor finds the game and its artwork by itself. The first account that is playing shows. The console's on or off comes from Microsoft's Xbox service, which can still say on after a full shutdown (energy-saving mode or unplugged); the screen may then show a game played on another console.",glow_scale:"Glow in 3D (%)",light_effects:"Effect animations in 3D",light_effects_hint:"Map exact HA effect names only. Unmapped effects keep the static HA colour. Changes nothing in Home Assistant.",light_effects_enabled:"Allow animations for this lamp",light_effect_unmapped:"Unmapped (static)",light_effect_add:"Add exact effect name",light_effect_name_limit:"The exact effect name must contain 1 to 255 characters. It will not be shortened.",light_effect_count_limit:"At most 100 mappings. Remove an existing entry first.",light_effect_exists:"This effect name is already mapped. Its existing mapping is preserved.",light_animation_none:"Static",light_animation_rainbow:"Rainbow (replaces colour)",light_animation_pulse:"Pulse (intensity)",light_animation_flicker:"Flicker (intensity)",glow_scale_hint:"How strongly the lamp glows in 3D: below 100 % tones down bright LED strips so the room does not burn out; above 100 % makes a weak lamp glow more. Switches nothing in Home Assistant.",vehicle_to_spot:"Turn into a parking spot",vehicle_to_spot_hint:"A vehicle as plain furniture always stands there. As a parking spot it appears only while a sensor reports the car, and that is where the car device is linked (charge, range, lock, climate).",as_furniture:"Show as furniture",as_furniture_hint:"Replaces the pin by a furniture item in the same place, linked to this device \u2013 a speaker for a media player, a lamp for a light. Ctrl+Z takes it back.",as_furniture_pick:"Pick furniture \u2026",as_device:"Back to a device pin",as_device_hint:"Replaces the furniture by the plain pin of its device in the same place.",presets:"Stations and playlists (Sound)",presets_hint:`Shown in every speaker's quick menu under "Play", next to the player's sources. For an Echo (Alexa Media Player): type SPOTIFY, AMAZON_MUSIC or TUNEIN and as content what you would say ("Rock Antenne"). For Sonos, Music Assistant and others: type music or url with a stream address or a URI.`,preset_type:"Type",preset_type_hint:"media_content_type of play_media, e.g. music, url, playlist, SPOTIFY, AMAZON_MUSIC, TUNEIN",preset_content:"Content",preset_content_hint:"media_content_id: stream URL, URI (spotify:playlist:\u2026) or, for Alexa, a search phrase",preset_speakers:"Only on these speakers (none = on all)",media_play:"Play",media_pause:"Pause",media_previous:"Previous",media_next:"Next",media_volume:"Volume",media_sources:"Sources",preset_add:"Station or playlist",own_buttons:"Own buttons",own_buttons_hint:"Shown in the central menu (star) below the favourites: open a dashboard path, show an entity's details, call a service, or open a browser_mod popup with your own card.",own_alerts:"Own warnings",circuits:"Fuse box",circuits_hint:'The circuits with the rooms they feed. The room panel names them, and the search finds them ("F12").',circuit_name:"Name",circuit_new:"New circuit",circuit_add:"Add a circuit",circuit_add_room:"Add a room",own_alerts_hint:'A line in the warning bar of the 3D view while an entity is in a state \u2013 "Water tank empty" from the robot vacuum, "Dishwasher done". Several states with commas; for numbers <20 or >80.',alerts_max:"Warnings at once",alerts_rows:"Rows of the warning bar",alerts_bar_hint:'Applies to all warnings of the 3D view. More warnings show as "+N", a tap on it unfolds them all; with two rows they wrap into a second row.',own_alert_entity:"When \u2026",own_alert_state:"\u2026 is in state (empty = on)",own_alert_text:"\u2026 then this warning",own_alert_color:"Colour",own_alert_tap:"A tap",own_alert_tap_info:"opens the details",own_alert_tap_toggle:"switches the entity",own_alert_tap_room:"jumps to the room",own_alert_house:"Whole house",own_alert_new:"New warning",own_alert_add:"Add a warning",today:"Today",tomorrow:"Tomorrow",today_days:'Days on the "Today" card',today_days_one:"Today only",today_days_n:"{n} days",forecast:"Weather forecast",forecast_hint:'A small card with the next days of the weather entity (settings): the weather, high and low, and rain. It sits in a top corner of the 3D view, top right below the "Today" card.',forecast_days:"Forecast",forecast_off:"Off",forecast_corner:"Corner",today_none:"Nothing on today.",today_calendars:'Calendars for "Today"',today_calendars_hint:'The appointments of these calendars show top right in the 3D view on the "Today" card, with the bins collected today or tomorrow. A tap on its title folds the card.',own_button_state:"Lights up while \u2026 is on (optional)",own_button_label:"Label",own_button_action:"Action",own_button_new:"New button",own_button_add:"Own button",own_action_navigate:"Open a path",own_action_more_info:"Entity details",own_action_service:"Call a service",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Path",own_target_more_info:"Entity",own_target_service:"Service (domain.service)",own_data:"Data (JSON)",own_data_hint:`For a service its data, for fire-dom-event the event's content, e.g. {"browser_mod": {"service": "browser_mod.popup", "data": {\u2026}}}.`,own_data_bad:"Not a valid JSON object.",panel_no_area:"This room is not linked to an area. You can link it in the editor.",panel_empty:"No devices of this room are in the plan. In the editor, place devices or pick them for the room panel with \u2606.",close:"Close",panel_fold:"Fold away (the room stays in view)",panel_unfold:"Open again",brightness:"Brightness",color_temp:"Colour temperature",color_pick:"Pick colour",color:"Colour",position:"Position",cover_open:"Open",cover_stop:"Stop",cover_tilt:"Slats",cover_tilt_open:"Slats open",cover_tilt_close:"Slats closed",cover_close:"Close",target_temp:"Target",current_temp:"Current",temp_down:"Cooler",temp_up:"Warmer",volume:"Volume",play_pause:"Play/pause",previous:"Previous",next:"Next",run:"Run",details:"Details",hold_hint:"Tap toggles \xB7 long press opens details",tool_opening:"Doors & windows",tool_furniture:"Furniture",qm_off:"Off",find:"Search",find_placeholder:"Where is \u2026? Device or room",find_none:"Nothing found",swipe_off:"Off",panel_pin:"Show in the room panel",panel_unpin:"Don't show in the room panel",devices_panel_hint:"The room panel shows the devices in the plan. \u2606 adds a device to the room panel without placing it.",card_section_view:"View",card_size:"Size",card_size_fixed:"Fixed height",card_size_fill:"Fill the screen",card_fill_hint:"Works best in a dashboard view of the type \u201CPanel (single card)\u201D \u2013 the card then takes all the space.",card_controls:"Switches in the card",card_floor_thumbs:"Floors as miniatures",card_floor_thumbs_hint:"Small pictures of the floors at the side \u2013 tap one to switch",card_floor_thumbs_hint_start:"The chosen floor is then where the card starts \u2013 the pictures at the side switch to the others",card_floor_thumbs_folded:"Start with the miniatures folded",card_floor_thumbs_folded_hint:"Only small floor buttons at the side \u2013 the arrow still opens the pictures",card_room_names:"Show room names",card_device_names:"Show device names",card_section_kiosk:"Wall tablet (kiosk)",card_section_features:"Features",card_weather_plan:"as set in the plan",card_pro_hint:"Motion trail and camera wall belong to the cameras: the trail shows the last half hour, the wall every camera of the plan.",card_idle_return:"Back to the start view after",card_idle_off:"Never",card_idle_min:"{n} min without a touch",card_idle_hint:"After the wait the card closes the room and shows the start view again.",card_night:"Night dimming",card_night_off:"Off",card_night_sun:"By the sun",card_night_time:"Time range",card_night_range:"Time range (e.g. 22:00-06:00)",card_idle_orbit:"Camera turn as screensaver",card_idle_orbit_hint:"After the return the view turns slowly until someone touches the tablet",card_dashboard:"Button to a dashboard (path)",card_dashboard_label:"Label of the button",card_dashboard_hint:"A button at the top right of the card opens the dashboard or view with this path, e.g. /lovelace/home or /dashboard-house/0. Without a label it shows \u2302.",card_alerts:"Show warnings",card_alerts_hint:"Smoke, gas, CO, water, alarm panel and windows open in the rain: the room pulses, a note appears at the top",card_alert_jump:"Jump to the room of a new warning",card_alert_jump_hint:"The view switches to the floor and room of the warning by itself",card_scenes:"Scene buttons in the room",card_scenes_hint:"Scenes and scripts of the area as buttons under the 3D view while a room is selected",card_sensor_bar:"Own sensors at the top",card_sensor_bar_hint:"The sensors chosen in the editor (Settings) at the top left of the card",card_central_open:"Star menu open and large",card_central_open_hint:"Favourites and own buttons stand open from the start, a size larger",card_keep_camera:"Keep the camera when switching floors",card_keep_camera_hint:'The same side, height and distance on every floor, also after "All floors"',card_today:'"Today" card',card_today_hint:"Today's appointments and the bins due, top right",card_announcements:"Announcements",card_announcements_hint:'Announcements (action "NextFloor: Announcement") show big on the card, with a chime, and are spoken',weather_short:"Weather",time_of_day:"Time of day",time_of_day_hint:"Shows sun, light, shadows and look at another time of today. Tap again to go back to now.",menu_open:"Menu open",menu_open_hint:"The star menu with favourites and own buttons stands open from the start on this device, a size larger \u2013 for a wall tablet that mostly runs scenes.",keep_camera:"Keep camera",keep_camera_hint:"Switching floors keeps the camera on the same side, height and distance instead of fitting the new floor from the start side.",view_zoom:"Zoom",view_zoom_hint:"How close the fitted views come \u2013 on small tablets the house looks larger.",weather_entity:"Weather entity",weather_effects:"Weather effects in 3D",card_weather_density:"Amount of rain and snow",card_weather_density_hint:"Fewer drops and flakes than the weather reports; clouds, fog and lightning stay",rain_warning:"Warning: window open while it rains",sun_patches:"Sunlight and shadows",sun_patches_hint:"With north set, the sunlight from sun.sun falls through the windows as bright patches on the floor, and the house throws its shadow on the plot. Untick it to keep floor and plot free of sun patches and shadows.",sun_arc:"Sun arc and compass",sun_arc_hint:"Draws today's path of the sun as an arc over the plot, with a ring and the compass points on the ground (north in red). Needs your home's location in Home Assistant.",weather_effect_rain:"Rain",weather_effect_snow:"Snow",weather_effect_fog:"Fog (greys the scene)",weather_effect_clouds:"Clouds dim the sky and the sun",weather_effect_lightning:"Lightning in storms",weather_effect_sky:"Sun and moon in the sky",weather_entity_hint:"Which weather entity drives the sky around the house. Automatic uses the first one found.",weather_hint:"Weather at the house: rain and snow fall with the real wind, clouds drift over the plot with their shadows, lightning, fog, sun and moon",card_weather:"Weather outside",card_weather_hint:"Rain, snow, hail, clouds with shadows, lightning and fog from the first weather entity (weather_entity picks another); fewer particles on the tablet level",alerts:"Warnings",alert_smoke:"Smoke: {name}",alert_gas:"Gas: {name}",alert_co:"Carbon monoxide: {name}",alert_water:"Water: {name}",alert_alarm:"Alarm triggered",alert_alarm_by:"Alarm set off by {cause}",alert_alarm_pending:"Alarm pending",alert_window_rain:"Window open in the rain: {name}",alert_power_outage:"Power outage: {name}",alert_contact_lost:"Contact not answering: {name}",rain_sensor:"Rain sensor (own weather station)",rain_sensor_inverted:"Invert rain sensor",rain_sensor_inverted_hint:"For sensors that read off (or 0) when it rains and on when it is dry.",outage_sensor:"Power outage sensor",outage_hint:'A binary sensor of class power that is off, another binary sensor that is on, a state like "off_grid" or "backup", or a voltage below 50 V raise a warning for the whole house.',contact_warning:"Warn when a door or window contact is unavailable",contact_warning_hint:"When a contact has been unavailable for 10 minutes (empty battery, out of radio reach), the window looks shut in 3D although nobody knows. A note then names the contact. A restart of Home Assistant does not warn.",night_lock_warning:"Warn at night when a door is not locked",night_lock_warning_hint:"Between 10 pm and 6 am a note names the plan's door locks that stand unlocked.",alert_unlocked_night:"Not locked: {name}",motion_markers_active:"Show motion sensors only while they detect something",motion_markers_active_hint:"Applies to motion, occupancy and presence sensors. A sensor whose marker is set to always show stays visible.",room_double_tap:"Double tap on a room",room_double_tap_hint:"A double tap on a room turns its lights off when one is on, otherwise all on. Devices set to ask first always stay out.",room_double_tap_area:"Lamps in the plan and every light of the area",room_double_tap_plan:"Only lamps in the plan",room_double_tap_off:"Switch nothing",card_room_double_tap_auto:"As set in the plan",status_entities:"Own sensors at the top of the 3D view",status_add:"Add a sensor",status_name:"Shown name",status_entities_hint:"For example the outside temperature, the alarm or the air quality: they show at the top left with name and value, in an opened room too. A tap opens their details. Up to 12.",announce_tts:"Text-to-speech for announcements",announce_phrases:"Sentences for announcements (one per line)",announce_volume:"Announcement volume (%)",announce_phrases_hint:`Empty: the sentences that come with NextFloor. Announcements also exist as the action "NextFloor: Announcement" for automations \u2013 on the rooms' speakers and on every open NextFloor screen.`,opening_rain_warning:"Warn when it rains",opening_light_well:"Light well in front",sill_boards:"Sill and board",sill_boards_auto:"Automatic",sill_boards_none:"None",sill_boards_inside:"Inside only",sill_boards_outside:"Outside only",room_names_short:"Room names",device_names_short:"Device names",floor_stack_short_dim:"Dimmed",floor_stack_short_stacked:"Stacked",floor_stack_short_single:"Alone",size_short_w:"W",size_short_d:"D",size_short_h:"H",import_error_not_json:"The file is no JSON.",import_error_not_plan:"The file is no NextFloor plan.",import_other_hint:"From Sweet Home 3D: import the .sh3d file here. Floors, rooms, doors, windows and free walls come over, furniture does not.",import_sh3d_found:"Sweet Home 3D: {floors} floors, {rooms} rooms, {openings} doors and windows, {walls} free walls ({furniture} pieces of furniture are not taken over).",import_dxf_found:"DXF: {rooms} rooms (closed polylines) and {walls} free walls (lines) on one floor.",import_ifc_found:"In the IFC file: {floors} floors, {rooms} rooms and {openings} doors and windows (NextFloor draws the walls from the rooms).",import_roomplan_found:"Room scan (RoomPlan): {rooms} rooms, {openings} doors and windows; {skipped} objects were not taken over (you place furniture yourself).",import_error_roomplan_empty:"The room scan has no walls.",import_error_ifc_empty:"The IFC file has no spaces (IfcSpace) with a footprint.",import_error_dxf_empty:"The DXF file has no lines or polylines.",import_error_sh3d:"This is not a Sweet Home 3D file that can be read (it needs Sweet Home 3D 5.3 or newer).",import_error_sh3d_empty:"The Sweet Home 3D file has no rooms or walls.",export_name_template:"template",export_name_backup:"backup",card_floor_stack:"Floors below",floor_stack_dim:"Dimmed",floor_stack_stacked:"Stacked (the house up to here)",floor_stack_single:"Hidden (only this floor)",card_control_walls:"Tall walls/cut",card_control_floors:"Floors apart",card_control_temperature:"Temperature",card_control_humidity:"Humidity",card_control_co2:"CO\u2082",card_controls_hint:"Tall walls/cut, floors apart and temperature, humidity, CO\u2082 to switch",controls_hide:"Hide the controls \u2013 only the 3D view remains",nav_wrap:"Wrap the bar: every floor and room on several lines",bars_unfold:"Switches",nav_row:"Bar in one line (scrolls sideways)",controls_show:"Show the controls again",card_controls_hidden:"Start with the controls hidden",card_controls_hidden_hint:"Only the 3D view; an eye at the bottom left brings bars, values and switches back",card_controls_hide_after:"Hide the controls after",card_hide_after_s:"{n} s without a touch",card_fullscreen_button:"Full screen button",card_fullscreen_button_hint:"Hides the dashboard around the card (e.g. on a wall tablet)",fullscreen:"Full screen",fullscreen_exit:"Exit full screen",card_section_show:"Show",card_floor:"Floor",card_floor_house:"Whole house (tap a floor to open it)",card_height:"Height (pixels)",card_walls:"Walls",card_quality_hint:"\u201CTablet\u201D is the lightest setting \u2013 ideal for Fire tablets and other wall tablets.",card_flows_switch:"Switch in the card",card_flows_on:"Always on",card_flows_off:"Always off",holos:"Cards",holos_hint:"Show or hide the live cards over the house (energy balance, car, media)",card_energy:"Show energy values at the top",card_room_panel:"Room details on tap",card_room_buttons:"Room buttons",card_room_buttons_hint:"A row with one button per room at the top of the card \u2013 tap one to open the room, like tapping it in the model",card_room_panel_hint:"The room's lights and blinds in a side panel",card_explode:"Pull floors apart in the house view",card_roof_fade:"Fade the roof out while zooming in",card_roof_fade_hint:"Off: the roof stays on the house even when the camera comes close.",card_stats:"Performance display (frames per second)",card_stats_hint:"To check how smoothly the card runs on the device",packs:"Furniture packs",lib_badge_light:"Lamp: links to a light and switches in 3D",lib_badge_electric:"Electric: links to an entity and a power sensor (switching, pictures, consumption)",lib_badge_hint:"Items with a symbol link to entities: lamps switch, screens show pictures, appliances show their consumption.",care_bin_today:"Collected today",care_bin_tomorrow:"Collected tomorrow",care_bin_days:"In {n} days",care_mail_yes:"Post is in",care_mail_no:"Empty",care_plant_thirsty:"Thirsty",care_plant_ok:"Well watered",care_time_left:"{time} left",care_entity_bin:"Pickup date (sensor)",care_entity_mail:"Post sensor",care_entity_plant:"Soil moisture (sensor)",care_thirsty_below:"Thirsty below (%)",care_hint_bin:'A sensor with the next pickup: days, a date, "today"/"tomorrow" or the Waste Collection Schedule integration. The bin glows the day before and on the day.',care_hint_mail:"A sensor that reports post in the box (a contact on the flap, say). The mailbox glows then.",care_hint_plant:"A moisture sensor in the soil. Below the threshold the plant glows and says it is thirsty.",lib_cat_lights:"Lights",lib_cat_seating:"Seating",lib_cat_tables:"Tables",lib_cat_storage:"Cabinets & shelves",lib_cat_beds:"Beds",lib_cat_kitchen:"Kitchen",lib_cat_appliances:"Appliances",lib_cat_bath:"Bathroom",lib_cat_media:"TV & audio",lib_cat_office:"Office",lib_cat_tech:"Tech",lib_cat_climate:"Heating & climate",lib_cat_energy:"Energy",lib_cat_garden:"Garden & terrace",lib_cat_plants:"Plants",lib_cat_kids:"Kids",lib_cat_fitness:"Fitness",lib_cat_pets:"Pets",lib_cat_workshop:"Workshop & garage",lib_cat_music:"Music & studio",lib_cat_season:"Season & decoration",lib_cat_pictures:"Pictures & frames",lib_cat_vehicles:"Vehicles",lib_cat_building:"Stairs & building parts",lib_cat_decor:"Decoration & more",lib_favourites:"Favourites",lib_recent:"Recently used",lib_for_room:"Fits {room}",lib_all_rooms:"Show all rooms",lib_linkable:"linkable",lib_lit:"lit",lib_outdoor:"outdoor",lib_fav_add:"Add to favourites",lib_fav_remove:"Remove from favourites",lib_sizes:"Sizes",feature_name_energy:"Energy flow",ext_tab:"Extensions",ext_title:"Extensions",models:"Your own 3D models",models_hint:"For some vehicles NextFloor can show a real 3D model if you own one. Choose the file (.glb) here: NextFloor turns it the right way round, makes it lighter, marks the paint and stores it on your Home Assistant. Without a model the vehicle looks as it did before.",models_licence:"The files are yours and stay on your Home Assistant. NextFloor ships no models; please make sure your model's licence lets you use it in your own installation.",model_add:"Add a model \u2026",model_replace:"Replace the model \u2026",model_remove:"Remove",model_present:"in place",model_missing:"none yet",model_remove_confirm:"Delete the model \u201C{id}\u201D from Home Assistant?",model_removed:"Model \u201C{id}\u201D deleted.",model_uploaded:"Model \u201C{id}\u201D stored ({size}). Reload the panel to see it.",model_upload:"Store on Home Assistant",model_info:"{triangles} triangles, {size} m",model_front:"Front",model_front_hint:"Turn the model until its front faces the viewer (towards the lower left in the picture).",model_paint:"Paint (the colour you pick in the editor)",model_paint_preview:"Colour in the preview",model_detail:"Level of detail",model_detail_light:"Light (tablet)",model_detail_normal:"Normal",model_detail_fine:"Fine",model_result:"Result: {triangles} triangles, {size}",model_error_not_glb:"This is not a .glb file (binary glTF). Export the model as \u201CglTF binary\u201D.",model_error_compressed:"The file is compressed (Draco, Meshopt or KTX). Export it without compression.",model_error_empty:"The file contains nothing three-dimensional.",model_error_unreadable:"The file cannot be read: {detail}",model_error_too_large:"The file is larger than {max}. Choose a lower level of detail.",model_upload_forbidden:"Only administrators may upload models.",model_upload_too_large:"Home Assistant accepts no files over {max}. Choose a lower level of detail.",model_upload_not_glb:"Home Assistant refused the file (not a binary glTF).",model_upload_bad_id:"The model id is not valid.",model_upload_other:"Uploading did not work: {detail}",ext_intro:"Import your own furniture packs, upload your own 3D models and add plugins here.",plugin:"plugin",plugins_title:"Plugins",plugins_intro:"Plugins add your own light animations, devices and cards in the room panel. Enter a plugin's address (a .js file in /config/www, i.e. /local/\u2026, from HACS /hacsfiles/\u2026, or https://\u2026).",plugins_docs:"How to write a plugin",plugins_warning:"Plugins run with the same rights as NextFloor in your browser. Only use plugins from sources you trust.",plugins_off:"off",plugins_error:"error",plugins_loading:"loading \u2026",plugins_nothing_registered:"loaded, but registered nothing",plugins_loaded:"active",plugins_reload_hint:"Takes effect after reloading the page",plugins_remove:"Remove",plugins_none:"No plugins yet.",plugins_from_dashboard:"Registered by a dashboard resource",plugins_add:"Add",plugins_url_invalid:"Enter a .js address under /local/\u2026, /hacsfiles/\u2026 or https://\u2026.",plugins_exists:"This plugin is already in the list.",plugins_limit:"At most 20 plugins.",packs_title:"Furniture packs",packs_intro:"Import your own furniture as a pack (JSON): as a file or pasted below. {n} packs come with NextFloor and are always there.",packs_docs:"Pack format",packs_none:"No packs of your own yet.",community_title:"Community furniture",community_intro:"Furniture others built with the furniture builder and shared \u2013 checked and free. Build your own:",community_builder:"Open the furniture builder",community_how:"How to share yours",community_load:"Load community furniture",community_none:"No community furniture yet \u2013 be the first!",community_install:"Install",community_update:"Update",community_installed:"Installed",community_failed:"The community furniture could not be loaded: {detail}",pack_import:"Import pack files \u2026",pack_paste:"Import JSON",pack_paste_empty:"Paste a pack's JSON first.",pack_paste_not_json:"This is not valid JSON: {detail}",pack_imported:"Imported \u201C{name}\u201D by {publisher} \u2013 {n} items",packs_imported_n:"{n} of {total} packs imported",pack_by:"by {publisher} \xB7 {n} items",pack_remove:"Remove",pack_builtin_tag:"Built-in",pack_remove_confirm:"Remove the pack \u201C{name}\u201D? Its furniture stays in the plan as plain boxes.",pack_error_not_a_pack:'This is not a furniture pack ("format": "nfpack" is missing).',pack_error_builtin:"A pack that comes with NextFloor already has this id.",pack_error_invalid_content:"The pack contains invalid furniture: {detail}",pack_error_too_large:"The pack is too large (1 MB at most).",pack_error_needs_update:'This pack needs a newer version of NextFloor. Please update first (HACS \u203A NextFloor \u203A \u22EE \u203A "Update information" \u203A "Download"), restart Home Assistant, then import again.',pack_error_other:"Import failed: {detail}",store_open:"Open plugin store",store_close:"Close plugin store",store_intro:"Reviewed plugins from the community. Each one is looked at before it is added and does not change afterwards.",store_submit:"Submit your own plugin",store_empty:"No plugins in the store yet.",store_failed:"The store could not be loaded ({error}).",store_install:"Install",store_installed:"installed",store_update:"Update",store_confirm:`Install \u201C{name}\u201D by {author}?

A plugin runs with the same rights as NextFloor in your browser. The file has been reviewed and its content is fixed:
{url}`,manual:"Manual",manual_more:"Learn more",feature_text_energy:"Energy particles fly in arcs from the solar fields to the inverter, between house, battery, grid and consumers \u2013 faster and denser the more power flows. The modules sparkle with their production, a glass card over the roof shows the balance and how self-sufficient the house is right now.",live_autarky:"self-sufficient",live_fold:"Make the card small",live_unfold:"Open the card",live_day_hint:"The last 24 hours: solar (area) and consumption (line)",live_week_hint:"The last 7 days: sun {solar} kWh, use {use} kWh (yellow: sun, light: use)",live_days:"days",live_car_away:"On the road",live_car_charging:"Charging",live_car_plugged:"Plugged in",live_car_lock:"Lock",live_car_unlock:"Unlock",live_car_unlock_confirm:"Really unlock {name}?",live_car_climate:"Climate",live_car_charge:"Start/stop charging",live_media_prev:"Previous",live_media_playpause:"Play/pause",live_media_next:"Next",live_media_volume:"Volume",live_game_since:"since {time}",live_game_achievements:"Achievements and Gamerscore in this game",live_car_device:"Car (any entity of the car)",live_car_device_hint:"Charge, range, charging, plug, lock and climate are found by NextFloor on the car's device. Without one it takes the spot's presence sensor.",live_car_departure_entity:"Departure time (optional)",live_car_departure:"Departs {time}",live_car_open:"Open: {parts}",printer_printing:"printing",printer_done:"done",printer_paused:"paused",printer_error:"error",printer_idle:"idle",printer_done_at:"done at {time}",printer_layer:"Layer",printer_nozzle:"Nozzle",printer_bed:"Bed",heatpump_heating:"heating",heatpump_water:"making hot water",heatpump_cooling:"cooling",heatpump_defrost:"defrosting",heatpump_idle:"resting",heatpump_flow_return:"Flow \u2192 return",heatpump_heat:"Heat",heatpump_power:"Power",heatpump_outside:"outside",pack_missing_item:"Furniture of a removed pack",back_to_room:"Back to {room}",back_to_floor:"Back to the floor",hint_furniture:"Tap a room, then pick an item on the right \xB7 drag items (Alt: no snapping), resize them by their corners",furniture_into:"New items go into the middle of \u201C{room}\u201D.",furniture_pick_room:"Tip: tap a room first \u2013 new items then land in its middle.",flows:"Power flow",flows_hint:"Show or hide the energy arcs between solar fields, inverter, battery, grid and consumers",chk_title:"Setup",chk_hint:"What the energy flow needs. Tap a row to jump there.",chk_solar:"Solar field in place",chk_solar_add:"Put a solar field on the roof",chk_meter:"Meter with grid sensor",chk_meter_sensor:"Meter: grid sensor (W) missing",chk_meter_add:"Add the meter",chk_inverter:"Inverter with power sensor",chk_inverter_sensor:"Inverter: power sensor missing",chk_inverter_add:"Add an inverter",chk_battery:"Home battery with power and charge",chk_battery_sensor:"Home battery: power or charge missing",chk_battery_opt:"Home battery (optional)",chk_grid:"Grid connection set",chk_grid_opt:"Grid connection (optional, else automatic)",energy_sign_grid:"The house shows export while the sun produces nothing. The grid sensor probably has its sign reversed.",energy_sign_battery:"The battery charges with no sun and no grid draw. Its sensor probably has its sign reversed.",energy_sign_flip:"Flip the sign",help_title:"Help and feedback",help_hint:"Please report problems as a GitHub issue and wishes as a discussion \u2013 nothing gets lost, and everyone sees the state.",help_issue:"Report a problem",help_idea:"Propose an idea",furn_name:"Name (optional)",furn_mirror:"Mirror",furn_mirror_hint:"Swap left and right \u2013 the L-sofa the other way round, the cabinet with its door on the other side, the kitchen run mirrored.",hint_opening:"Tap a wall to add a door or window \u2013 choose its kind on the right afterwards",preset_door:"Door",preset_door_double:"Double door",preset_window:"Window",preset_window_double:"Double window",preset_terrace:"Terrace door",preset_terrace_double:"French doors",preset_lift_slide:"Lift-and-slide door",preset_garage:"Garage door",preset_front:"Front door",opening_style:"Style",sidelight_auto:"automatic",sidelight_hinge:"Sidelight on the hinge side",sidelight_hinge_hint:"The sidelight sits opposite the hinge otherwise; ticked, it sits next to the hinges.",sidelight_width:"Sidelight width (m)",sidelight_width_left:"Left sidelight (m)",sidelight_width_right:"Right sidelight (m)",style_auto:"Automatic ({style})",style_interior:"Room door",style_front:"Front door",style_front_glass:"Front door with glass",style_sidelight:"Front door with sidelight",style_sidelights:"Front door with two sidelights",style_glass:"Glass door",style_sliding:"Sliding door",style_passage:"Opening (no door)",style_standard:"Standard",style_bars:"With glazing bars",style_glass_wall:"Glass wall (fixed)",preset_glass_wall:"Glass wall",glass_panes:"Panes",glass_panes_auto:"automatic (about 0.9 m)",glass_panes_hint:"0 = one single pane without mullions, empty = about every 0.9 m",flip_hinge:"Swap hinge side",flip_main_leaf:"Swap main leaf",flip_hinge_hint:"Hinges to the other side",flip_swing:"Reverse opening direction",flip_swing_hint:"The door swings into the room or to the other side",flip_window_side:"Swap inside/outside",flip_window_side_hint:"The window opens to the other side of the wall; blind and sill move with it",main_leaf:"Main leaf (seen from the room)",contact_main:"Contact main leaf",contact_second:"Contact second leaf",tool_outdoor:"Outdoor",tool_measure:"By measure",hint_measure:"Tap the starting point, then type the wall lengths with their direction on the right",measure:"Room by measure",measure_start:"Tap the starting point in the plan, e.g. a room corner.",measure_from:"Start at {x} / {z} m \u2013 tapping moves the start.",measure_length:"Length of the next wall (m)",measure_close:"Close room",measure_undo:"Remove last wall",measure_gap:"Gap to the start: {gap} m (joined when closing)",measure_hint:"Tip: type a length and press an arrow key. With measured inside dimensions, use \u201CClose gaps\u201D afterwards.",rect_by_size:"Rectangle by size",rect_add:"Add rectangle",dir_up:"Up",dir_down:"Down",dir_left:"Left",dir_right:"Right",hint_outdoor:"Drag to draw an outdoor area (lawn, terrace, pool \u2026)",outdoor:"Outdoor area",outdoor_type:"Type",outdoor_height:"Height (m)",outdoor_offset:"Height offset (m, \u2212 = lower)",outdoor_free_corner_hint:"Tip: hold Shift while dragging a corner to move only that corner, turning the rectangle into a free shape.",outdoor_opacity:"Opacity (%)",outdoor_opacity_hint:"100 = solid. Less makes the area see-through, such as a driveway above a cellar; the outline stays.",outdoor_outline:"Show the outline",outdoor_outline_hint:"Unticked, the area draws no glowing line along its edge \u2013 for large plots made of several lawns.",outdoor_corners_hint:"Corners: a + on an edge adds a corner, dragging shapes the area, \xD7 removes a corner.",outdoor_hint:"Outdoor lights (path light, garden spot, outdoor wall light) light all outdoor areas and the facade.",out_lawn:"Lawn",out_terrace:"Terrace",out_path:"Path",out_driveway:"Driveway",out_pool:"Pool",out_bed:"Flower bed",out_hedge:"Hedge",out_fence:"Fence",out_wild:"Wild patch",out_pergola:"Pergola / frame",outdoor_open:"Open (leave out the last edge)",outdoor_open_hint:"The edge from the last point back to the first is not drawn \u2013 a fence or pergola leaning against the house.",fence_gates:"Gates in the fence",gate_add:"+ Gate in the fence",gate_edge:"Fence side",gate_kind:"Kind",gate_single:"Garden gate",gate_double:"Double gate",gate_sliding:"Sliding gate",gate_offset:"Middle from the start (m)",gate_width:"Width (m)",gate_entity:"Motor or switch",gate_contact:"Contact (on = open)",fence_gates_hint:"A gate is a gap in the fence with gate posts and a leaf. With a motor (cover, switch, input_boolean, lock) and/or a contact it opens in 3D: garden and double gates swing inwards, a sliding gate runs along the fence.",outdoor_bracing:"X-bracing",outdoor_cut:"Cut out of surrounding areas",outdoor_cut_hint:"Every area that contains this one whole gets a hole here \u2013 a pool in the terrace, a pond or a wild patch in the lawn. The drawing order does not matter. A pool cuts itself out on its own.",outdoor_area_hint:"The Home Assistant area of this surface (garden, terrace, pool): its devices and sensors are listed under Outside, and a pin on the surface opens it.",pool_temp:"Water temperature (optional)",pool_pump:"Pump / filter (optional)",pool_pump_on:"pump on",outdoor_slope:"Slope (m)",outdoor_slope_hint:"Height difference from the high edge to the low edge; the high edge sits at the height offset. Lamps on the area follow.",outdoor_slope_dir:"Falls towards",slope_x:"right (+X)",slope_nx:"left (\u2212X)",slope_z:"down (+Z)",slope_nz:"up (\u2212Z)",north:"North (\xB0 clockwise from up)",north_hint:"North is needed for the sun (light through the windows).",map_on:"Show a real map under the plan",map_lat:"Latitude",map_lon:"Longitude",map_use_ha:"Use Home Assistant's location",map_opacity:"Visibility (%)",map_zoom:"Detail level",map_zoom_coarse:"coarse",map_zoom_fine:"fine",map_move:"Move the map under the plan",map_step:"Step",map_url:"Own tile address (empty = OpenStreetMap)",map_hint:"Your browser loads the map tiles straight from the map server (OpenStreetMap by default, please mind their usage policy); nothing is loaded while the map is off. The plan lies on the map as the compass says \u2013 turn the compass or move the map until the house fits.",compass_title:"Compass",compass_n_short:"N",compass_s_short:"S",compass_swap:"Swap north \u2194 south",compass_swap_hint:"Turns the compass by 180\xB0. The drawing, roof faces and solar fields stay as they are.",compass_hint:"If the compass does not match reality, turn it here \u2013 nothing has to be redrawn. Sunlight, wind and the compass directions of roof faces follow it.",roof:"Roof",roof_none:"No roof",roof_flat:"Flat roof",roof_gable:"Gable roof",roof_custom:"Roof sections (custom)",roof_sections:"Roof sections",roof_sections_hint:"Each roof section covers a rectangle of the house, e.g. the house, the barn or an extension \u2013 each with its own shape, ridge direction, eave height and pitch. Drag in the plan to draw a new one; tap selects it, dragging moves it, the corners resize it.",roof_sections_start:"Create roof sections from the rooms",roof_sections_regen:"Create again from the rooms",roof_sections_off:"Back to one roof",roof_regen_confirm:"Replace all roof sections with a new proposal from the rooms?",roof_section:"Roof section",roof_section_hint:"Heights count from the ground. A side with a lower eave reaches further down (catslide); pent roofs rise from the first side.",roof_shape_gable:"Gable",roof_shape_hip:"Hip",roof_shape_pent:"Pent",roof_shape_flat:"Flat",roof_shape_halfhip:"Half-hip",roof_shape_pyramid:"Pyramid",roof_shape_mansard:"Mansard",roof_shape_parapet:"Parapet",roof_shape:"Shape",roof_end_start:"End at the ridge start",roof_end_end:"End at the ridge end",roof_halfhip:"Half-hip starts at",roof_halfhip_hint:"How high up the gable the hipped part starts, as a share of the gable's height: low = a large hip, high = only the tip is hipped.",roof_axis_x:"Ridge \u2194",roof_axis_z:"Ridge \u2195",roof_eave:"Eave (m)",roof_pitch_short:"Pitch (\xB0)",roof_height:"Height (m)",roof_base:"Top of walls (m)",roof_rotation:"Turn (\xB0)",roof_on_floor:"Sits on floor",roof_on_floor_hint:"Puts the section on this floor's wall tops; base and eaves move along. In the 3D view the roof belongs to this floor.",roof_base_hint:"Below the ceiling height of the floor underneath, that floor's walls end under the roof: knee walls at the eaves, gables up to the ridge, inner walls cut by the slope. Dashed lines in the plan show where 1.5 m and 2 m of headroom remain.",roof_ridge_height:"Ridge height",roof_side_top:"top",roof_side_bottom:"bottom",roof_side_left:"left",roof_side_right:"right",roof_swap:"Swap sides",roof_open:"Canopy (posts instead of walls, see-through)",roof_open_short:"Canopy",roof_dormer:"Dormer",roof_dormer_hint:"A dormer on this side of the roof: 2 m wide, its front at the eave wall, eaves 1.4 m above the roof's eave, gable roof. Then move it and change its width and heights like any section; the main slope opens under it and the attic wall rises up to the dormer \u2013 a window fits there.",roof_outline:"Take the floor's outline",roof_outline_hint:"A flat roof as a free shape: takes the outline of the shown floor's rooms (L- or Z-shaped too) as one surface without seams. The corners can be dragged afterwards.",roof_points_hint:"Free shape: drag the corners in the plan, a + on an edge adds a corner, \xD7 removes one. Back to the rectangle drops the shape.",roof_rect:"Back to the rectangle",roof_open_hint:"For a terrace roof or a carport: posts and beams carry the roof instead of walls, and it is see-through. Where the canopy meets the house wall, it rests on the wall.",roof_swap_hint:"Turns the roof round: the two sides swap eave and pitch, a pent roof rises the other way.",roof_pitch:"Roof pitch (\xB0)",roof_overhang:"Roof overhang (m)",roof_overhang_sides:"Overhang per side",roof_overhang_a:"Overhang eave A (m)",roof_overhang_b:"Overhang eave B (m)",roof_overhang_u0:"Overhang gable start (m)",roof_overhang_u1:"Overhang gable end (m)",roof_overhang_auto:"Back to automatic",roof_overhang_sides_hint:"Without values of your own the overhang is automatic: the same everywhere, except where the roof part meets the house (none there).",roof_ridge:"Ridge",roof_ridge_long:"Along the long side",roof_ridge_short:"Along the short side (e.g. terraced house)",device:"Device",lamp_mount:"Lamp",lamp_ceiling:"Ceiling light",lamp_floor:"Floor lamp",lamp_table:"Table lamp",lamp_wall:"Wall light",marker_height:"Marker height (m)",height_auto:"Automatic height",device_centre:"To room centre",lights_spread:"Spread ceiling lights evenly",devices_search:"Search devices \u2026",devices_more:"+{n} more",devices_less:"less",panel_more:"More devices of the area ({n})",panel_less:"Show less",gaps_close:"Close gaps",gaps_hint:"Join rooms up to 60 cm apart or overlapping at one shared wall; a gap becomes the interior wall thickness.",rooms_as_drawn:"Rooms as drawn",rooms_as_drawn_hint:'Rooms stay exactly as you drew them (by their inner faces). Where two rooms have a gap between them, one wall fills the gap instead of each room growing its own exterior wall into it. Doors and windows then sit in the wall between, and its thickness is the gap. "Close gaps" is not needed for this.',gaps_not_needed:'With "Rooms as drawn" (Settings) walls fill the gaps and the rooms stay where they are.',gaps_none:"No gaps between rooms found.",rooms_from_walls:"Rooms from walls",rooms_from_walls_hint:"Makes a room to name out of every area the drawn walls enclose. Rooms already there stay. One at a time works too: tap inside an enclosed area with the rectangle tool.",rooms_from_walls_none:"No closed areas without a room found. The walls must touch and close all the way round.",rooms_from_walls_covered:"The walls close areas, but they already lie inside an existing room (e.g. the house outline drawn as a room). Delete that room or draw the outline with the wall tool.",wall_side:"Wall sits",wall_side_hint:"Where the new wall lies in relation to the line you drag: centred on it, or to its left or right (the line is then the wall's face, seen in the direction you draw).",wall_side_center:"centred",wall_side_left:"left of line",wall_side_right:"right of line",rooms_from_walls_done:"{n} rooms made from the walls. Now just name them.",gaps_closed:"{n} places closed.",gaps_closed_wall:"{n} places closed, interior wall now {t} m.",fps:"FPS",fps_title:"Performance display (frames per second)",hint_garage:"Tap a wall to add a garage door",opening_garage:"Garage door",garage_hint:"The door follows a garage cover (position or open/closed) or a garage door contact of the room's area.",door_hint:"With a door contact the leaf swings open; without a sensor it stands half open.",hint_door:"Tap a wall to add a door",hint_window:"Tap a wall to add a window",opening_door:"Door",opening_window:"Window",opening_type:"Type",opening_position:"Centre from corner (m)",sill:"Sill height (m)",opening_height:"Height (m)",hinge:"Hinge (seen from the room)",hinge_left:"Left",hinge_right:"Right",cover_entity:"Blind",door_cover:"Drive (motorised door or gate)",cover_position_entity:"Position sensor (live)",cover_position_invert:"Sensor counts the other way round (0 = open)",contact_entity:"Contact",sensor_kind:"Sensor type",sensor_kind_contact:"Window contact (open/closed)",sensor_kind_handle:"Handle sensor (open/tilted/closed)",sensor_kind_contact_tilt:"Contact + tilt sensor",handle_entity:"Handle sensor",handle_main:"Handle sensor main leaf",leaf_main:"Main leaf",leaf_second:"Second leaf",tilt_entity:"Tilt sensor",tilt_angle_entity:"Tilt angle sensor (\xB0, optional)",tilt_angle_max:"Angle that counts as fully tilted (\xB0)",tilt_angle_offset:"Offset: angle reported while closed (\xB0)",tilt_angle_invert:"The angle counts the other way round",door_shut:"Show closed without a sensor",door_shut_hint:"A door without a contact stands half open in 3D so it reads as a door. Ticked, it is drawn closed \u2013 front door, carport, side door.",door_angle:"Opening angle",door_angle_default:"Default",door_angle_hint:"How far the leaf opens. With a sensor it opens that far once it reports open; without one it stands that far open (instead of half). Default stays as before.",entity_auto:"Automatic ({name})",entity_auto_none:"Automatic (none found)",entity_none:"None",entity_search:"Type to search \u2026",opening_hint:`Sensor type: window contact (reports open/closed), handle sensor (reports open, tilted and closed \u2013 e.g. a Homematic window handle) or contact + tilt sensor (a second sensor that only reports tilted). Automatic uses the blinds and contacts of the room's area. Position sensor: an entity reporting the blind's position while it moves (e.g. a Homematic "level", 0\u2013100 % or 0\u20131, open = high) \u2013 the blind then moves live in 3D.`,furniture:"Furniture",furniture_add:"Add furniture",studio_new:"Build your own piece",studio_title:"Furniture studio",studio_title_edit:"Furniture studio: change",studio_hint:'Pick a template, set its measurements and fronts and put the piece into the plan. It goes into the "Own furniture" pack and can be changed here again later.',studio_kind:"Template",studio_kind_cabinet:"Cabinet",studio_kind_shelf:"Shelf",studio_kind_lamp:"Lamp",studio_kind_device:"Device",studio_name:"Name",studio_width:"Width (cm)",studio_depth:"Depth (cm)",studio_height:"Height (cm)",studio_doors:"Doors",studio_drawers:"Drawers",studio_shelves:"Shelves",studio_handle:"Handles",studio_handle_bar:"Bar",studio_handle_knob:"Knob",studio_handle_none:"None",studio_base:"Base",studio_base_plinth:"Plinth",studio_base_legs:"Legs",studio_base_none:"None",studio_back:"Back panel",studio_lamp:"Kind",studio_lamp_floor:"Floor lamp",studio_lamp_table:"Table lamp",studio_lamp_pendant:"Pendant",studio_lamp_wall:"Wall light",studio_display:"Display on the front (shows the media player)",studio_mount:"Stands",studio_mount_floor:"On the floor",studio_mount_surface:"On furniture",studio_mount_wall:"On the wall",studio_color_body:"Body",studio_color_lamp_body:"Base and frame",studio_color_front:"Fronts",studio_color_boards:"Boards",studio_color_shade:"Shade",studio_color_display:"Display frame",studio_color_white:"White",studio_color_wood:"Wood",studio_color_metal:"Metal",studio_color_dark:"Dark",studio_color_glass:"Glass",studio_color_accent:"Accent",studio_color_own:"Own colour",studio_color_plan:"Colour of the plan",studio_place:"Put into the plan",studio_save:"Save the change",studio_open:"Change in the studio",studio_error:"Could not save: {detail}",studio_pack_name:"Own furniture",studio_pack_publisher:"Furniture studio",furniture_search:"Search furniture \u2026",furniture_search_none:"Nothing found. Try another word \u2013 English or German.",furniture_type:"Item",rotation:"Rotation (\xB0)",tilt_x:"Tilt front/back (\xB0)",tilt_z:"Tilt sideways (\xB0)",strip_tilt:"Tilt about its length (\xB0)",strip_upright:"Upright",strip_rise:"Rise along its length (\xB0)",strip_upright_hint:"The strip stands on end: its length runs up from the height above the floor \u2013 along a door frame, as a light column. The tilt lays a lying strip against a slope (90\xB0 = its face points sideways).",rotate_left:"\u21BA 90\xB0",rotate_right:"\u21BB 90\xB0",height_m:"Height (m)",furn_sofa:"Sofa",furn_armchair:"Armchair",furn_table:"Table",furn_chair:"Chair",furn_bed:"Bed",furn_nightstand:"Nightstand",furn_wardrobe:"Wardrobe",furn_shelf:"Shelf",furn_kitchen:"Kitchen unit",furn_worktop:"Worktop",furn_fridge:"Fridge",furn_fridge_smart:"Smart fridge (side by side)",furn_door_left:"Door sensor left (freezer side)",furn_door_right:"Door sensor right (fridge side)",fridge_hint:"While a door sensor reports open, the door swings open in 3D.",furn_stove:"Stove",furn_sink:"Sink",furn_bathtub:"Bathtub",furn_shower:"Shower",furn_wc:"WC",furn_washbasin:"Washbasin",furn_desk:"Desk",furn_tv_board:"TV board",furn_plant:"Plant",furn_rug:"Rug",furn_stairs:"Stairs",furn_stairwell:"Floor opening",stairwell_hint:"A hole in this floor, for example above the staircase or for a gallery; from above you look through it. If it reaches over several rooms, it is cut in each of them; several openings may overlap (for an L shape, for example). Stairs on the floor below that reach up here open the floor by themselves as well.",tool_hole:"Floor opening",tool_stairs:"Stairs",hint_stairs:"Drag where the stair should stand \u2013 it runs along the long side; set shape, turn and build on the right afterwards",tool_roof:"Roof",tool_energy:"Energy",tool_wall:"Wall",hint_wall:"Drag to draw a single wall (partition, half wall) \xB7 Shift keeps it straight \xB7 Alt without snapping",free_wall:"Wall",wall_length:"Length (m)",wall_thickness:"Wall thickness (m)",wall_height:"Height (m)",wall_height_full:"Full room height",wall_slope:"Sloping",wall_slope_start:"Height at the start (m)",wall_slope_end:"Height at the end (m)",wall_slope_hint:"Sloping wall: the top runs straight from the height at the start of the wall (the corner with the lower number) to the height at its end. Both may be above the floor height, for example for a lean-to room with high clerestory windows.",wall_slope_off:"Back to a level wall",wall_none:"No wall",wall_none_hint:"Leave this wall out altogether: for open floor plans whose rooms are one space but separate in Home Assistant.",edge_thickness:"Thickness (m)",wall_thickness_hint:"Thickness of this wall, e.g. 0.365 on a thick outer wall or 0.115 on a light partition. A wall between two rooms takes the thicker setting.",wall_thickness_reset:"Thickness as set for the house",wall_heights:"Wall heights",wall_n:"Wall {a}\u2013{b}",wall_view:"Wall view",wall_view_hint:"The wall from the front: drag its doors, windows and furniture or type their distance.",wall_view_prev:"Previous wall",wall_view_next:"Next wall",wall_view_left:"From the left (m)",wall_view_height:"Above the floor (m)",wall_part:"part {n}",wall_split_hint:"Split the wall here: the part gets a height of its own, e.g. 2.5 m next to 1.7 m in line",wall_split_at:"Split point from corner (m)",wall_join_hint:"Joins the free walls of this floor whose ends are meant to meet: two ends close together get a shared corner, an end at the side of another wall stops at its face. This happens by itself when you draw a wall or drag an end.",wall_exterior_short:"exterior wall",room_wall_hint:"A lower height turns the wall into a parapet or a counter. If two rooms share the wall, the lower setting applies. Windows and doors in it end at the wall height.",free_wall_hint:"A free-standing wall, e.g. a partition. Where it meets a room wall, the corner is mitred. Drag the handles to move its ends, drag the line to move the whole wall.",free_wall_slope:"\u25E2 Sloping",free_wall_slope_hint:"The wall gets higher or lower from one end to the other: the height above is at its start, the one here at its end.",free_wall_height_end:"Height at the end (m)",free_wall_hang:"Hangs in the air",free_wall_hang_hint:"The wall does not stand on the floor but starts at its bottom edge, e.g. the piece of wall under a sloped roof between the slope and the ceiling. With a sloping bottom edge it follows the roof pitch.",free_wall_bottom:"Bottom edge above the floor (m)",free_wall_bottom_slope:"Sloping bottom edge",free_wall_bottom_end:"Bottom edge at the end (m)",arc:"Arc",arc_hint:"Bends the wall into an arc. A room sharing the wall bends along, doors and windows move with it; Undo takes the arc back.",arc_bulge:"Bulge (m)",arc_bulge_hint:"How far the middle of the wall bulges: positive outwards, negative into the room.",arc_apply:"Bend",arc_too_wide:"A door or window in this wall is too wide for this curve. Make the curve flatter or the opening narrower.",stairwell_outside:"This opening lies in no room and is therefore not cut. Move it into a room.",hint_hole:"Drag to draw a floor opening (stairwell, gallery)",hint_roof:"Drag to draw a roof section \xB7 tap selects \xB7 drag moves \xB7 corners resize",hint_energy:"Tap a solar field to select it \xB7 drag to move it, also onto another roof face \xB7 new fields with + Solar field on the right",furn_parking:"Parking spot",furn_group_vehicles:"Parking",parking_entity:'Sensor "car present"',parking_vehicle:"Vehicle",parking_vehicle_none:"None",parking_no_pack:'No vehicle pack imported \u2013 vehicles come from the "Vehicles" pack (Extensions \u2192 Furniture packs).',parking_scale:"Size (%)",parking_type_entity:"Vehicle type sensor (optional)",parking_types:"State \u2192 vehicle",parking_type_state:"State (e.g. van)",parking_add_type:"+ Mapping",parking_hint:'Without a sensor the vehicle always stands there. With one it appears as soon as the sensor reports "on", "home" or "present". A vehicle type sensor (e.g. from an AI camera analysis) picks the model: when its state matches a mapping \u2013 also as a word in the text \u2013 that vehicle is shown, otherwise the default one.',parking_too_tall:"The vehicle ({car} m) is taller than the room ({room} m).",furn_lamp_ceiling:"Ceiling light",furn_lamp_downlight:"Downlight",furn_lamp_spot:"Surface spot",furn_lamp_panel:"LED panel",furn_lamp_uplight:"Floor uplight",furn_lamp_bollard:"Path light",furn_lamp_garden:"Garden spot",furn_radiator:"Radiator",furn_robot_vacuum:"Robot vacuum",furn_entity_vacuum:"Robot vacuum",furn_entity_mower:"Robot mower",pet_room_sensor:"The pet's room sensor (optional)",pet_room_hint:"A sensor naming the room the pet is in \u2013 Bermuda or ESPresense with a tag on its collar: in 3D it then roams that room.",furn_entity_water:"Valve or switch",device_temp:"Device temperature",device_temp_hint:"A temperature sensor of the device (inverter, battery, PC \u2026): its value shows on the pin in the 3D view, from 60 \xB0C the pin is highlighted.",temp_label:"Name of temperature {n}",temp_label_example:"e.g. Flow",temp_sensor:"Sensor of temperature {n}",device_temps_hint:"More named temperatures on the pin, e.g. a boiler's flow and return or a tank's target and actual (up to 6). Clearing a sensor removes the row.",fridge_temp:"Fridge temperature",freezer_temp:"Freezer temperature",fridge_temp_hint:"The pin shows the temperatures. Above 8 \xB0C in the fridge or \u221212 \xB0C in the freezer it lights up as a warning.",spray_reach:"Reach of the water (m)",spray_hint:"While the valve is open or the switch is on, the sprinkler throws water in arcs around it.",furn_robot_room:"Current room (sensor)",robot_cal_none:"Not calibrated yet \u2014 with nothing tying the robot's grid to the plan, the lanes stay invented.",robot_cal_done:"Calibrated: one map cell measures {m} m.",robot_cal_do:"Calibrate from where the robot is now",robot_cal_doing:"Tap the plan where the robot is right now.",robot_cal_need:"The robot's map is not reporting a position \u2014 is the integration running?",robot_cal_hint:"The dock is the anchor: the plan knows where it stands, the camera knows where the robot and its dock lie in their grid. If the map names its rooms like the plan does, \u201CCalibrate from the rooms\u201D is all it takes. Otherwise: stop the robot at least 1.5 m away \u2014 pause the clean \u2014 and tap it on the plan. If the rooms come out flipped, set the tick.",robot_cal_mirror:"The robot's map is mirrored (rooms come out flipped)",robot_cal_forget:"Remove the calibration",robot_cal_nudge:"Fine-tune by hand: the arrows move the map by 10 cm, \u27F2 \u27F3 turn it by 1\xB0, \u2212 + change its size by 1 %.",robot_cal_nudge_move:"Move the map",robot_cal_nudge_turn:"Turn the map",robot_cal_nudge_grow:"Make the map larger or smaller",robot_cal_rooms:"Calibrate from the rooms (the map knows {n} rooms)",robot_cal_rooms_none:"Too few rooms have the same name in the plan as on the robot's map ({n} found, at least 2 needed). Name them alike \u2014 or calibrate from the robot's position.",robot_cal_rooms_bad:"The rooms with matching names lie differently in the plan than on the robot's map \u2014 is a room mixed up? Otherwise calibrate from the robot's position.",robot_hint:"While the robot cleans in Home Assistant it drives lanes in 3D through the room it reports (a \u201Ccurrent room\u201D sensor, matched by room or area name), else through the room of its dock. With the robot's own map calibrated below, the track shows where it has really driven instead; without it the lanes are a guess. It drives back to the dock when it returns.",furn_lamp_pendant:"Pendant light",furn_ceiling_fan:"Ceiling fan",furn_fan_entity:"Fan",fan_hint:"The light is the fan's light kit (leave it empty if it has none). The fan is found in the room or chosen here: in 3D the blades turn as fast as it runs, its icon switches it, swiping up/down changes the speed, a long press opens the quick menu. The height is how far it hangs from the ceiling (more = a longer downrod).",room_ceiling:"Ceiling height",room_ceiling_tip:"Lower than the floor (a bathroom under the stairs) or higher (a living room open up to the roof): ceiling lights, fans, LED strips and ceiling devices hang from here, and the room's walls are this high.",room_ceiling_through:"The ceiling ({ceiling} m) is above the floor height ({floor} m): the room reaches into the floor above, its walls rise with it, and the floor above stays open over it. The editor of the upper floor shows the area hatched.",room_floor_offset:"Floor level (m)",room_floor_offset_hint:"When this room's floor lies lower or higher than the floor (a sunken entrance: \u22120.39), its floor, walls, doors and windows and what stands in it move with it; its ceiling stays. Add the steps as a stair.",room_inner:"Inside {w} \xD7 {d}",room_inner_hint:"Measured from wall to wall: inner walls take half their thickness, outer walls stand outside the outline.",floor_heating:"Underfloor heating (optional)",floor_heating_hint:"While the thermostat heats (or the valve is open, the switch on), the room's floor glows warm in 3D.",room_announce_speaker:"Speaker for announcements",room_announce_quiet:"Quiet time for announcements",room_announce_hint:"Without a choice, the speaker placed in the room talks, else a voice assistant, an Echo or a speaker of its area (never a TV). During the quiet time, announcements to several rooms leave this room out; one meant only for it still gets through.",ceiling_here:"Ceiling here",ceiling_here_hint:"Height of the ceiling right at this spot, e.g. in a sloping ceiling. Empty = the room's ceiling.",ceiling_slope:"Up to the roof slope",ceiling_slope_hint:"The ceiling here lies under the roof slope: the lamp hangs from its underside, right above where it stands.",furn_lamp_floor:"Floor lamp",furn_lamp_table:"Table lamp",furn_lamp_wall:"Wall light",furn_led_strip:"LED strip",furn_group_lights:"Lights",furn_entity_light:"Light or switch",furn_color_entity:"Colour and brightness from (optional)",furn_color_entity_hint:"For lights that a relay (Shelly, switch actuator) turns on and off while the bulb itself knows its colour and brightness: on/off comes from the switch above, colour and brightness from this entity.",lamp_extra_light:"Bulb {n} (optional)",lamp_extra_hint:"A fixture with several lights \u2013 main light, night light, ambient ring: while the main light is off it glows in 3D with the next light that is on, a little dimmer. Switch the lights one by one in the room panel.",furn_entity_climate:"Heating (thermostat)",lamp_hint:"Tap the lamp in 3D to switch it, long press for the quick menu. Switches work too (e.g. a relay for the ceiling light) \u2013 the lamp shines while it is on. Table lamps stand on the furniture below them.",lamp_hint_pendant:"Height = drop below the ceiling. Tap in 3D to switch, long press for details.",theme:"Look",version_hint:"Installed version of NextFloor \u2013 the frontend; the integration in Home Assistant reports {backend}",accent:"Accent colour",accent_hint:"An accent colour of your own: lines and glowing edges in the neon look, buttons and pins \u2013 \u21BA brings the neon cyan back",accent_reset:"Back to cyan",furn_colors_card:"Furniture colours of this card",furn_color_house:"House colour",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_real:"Realistic",theme_nordic:"Nordic (Daylight)",theme_warm_evening:"Warm Evening",theme_minimal:"Minimalist Studio",theme_day:"Day",theme_own:"Own",own_look_card:"Own look colours of this card",own_look_dark:"Own look: surfaces dark",own_look_light:"Own look: surfaces light",own_look_lines:"Own look: lines",own_look_background:"Own look: background",own_look_hint:"The look \u201COwn\u201D works like Blueprint and Day, but with your colours: walls, floors and furniture run from \u201Csurfaces dark\u201D to \u201Csurfaces light\u201D, edges take the line colour. Signal colours (lamps, alerts, heat map) stay. On a light background the lines do not glow. A card can set its own colours.",theme_auto:"Auto",clock:"Clock",clock_none:"None",clock_top_left:"Top left",clock_top_right:"Top right",clock_bottom_left:"Bottom left",clock_bottom_right:"Bottom right",glass_walls:"Glass walls",glass_walls_hint:"How opaque the walls you look through into the rooms are: left almost invisible, right opaque. For this screen.",screen_name:"Name of this screen",screen_name_hint:'Announcements show on every open NextFloor screen. With a name (e.g. "Hallway"), an announcement can go to this screen only. Unticked, this screen stays silent.',announce_on:"Announcements on this screen are on",announce_muted:"Announcements on this screen are muted",lock3d_on:"Lock 3D (no turning, zooming or panning; taps still work)",lock3d_off:"Unlock 3D",walk:"Walk through the house",travel:"Time travel: replay the last 24 hours or 7 days",travel_play:"Play",travel_pause:"Pause",travel_loading:"Loading history \u2026",travel_failed:"The history could not be loaded.",travel_speed:"Speed",travel_speed_min:"1 min/s",travel_speed_10min:"10 min/s",travel_speed_hour:"1 h/s",travel_days:"days",travel_live:"Live",card_travel_button:"Button for time travel",walk_stop:"Stop walking",walk_hint:"Drag: look around \xB7 W A S D / arrows or stick: walk \xB7 wheel: step",card_walk_button:"Button to walk through",card_lock_button:"Button for the 3D lock",backdrop:"Own background",backdrop_color:"Colour",backdrop_image:"Picture (/local/\u2026 or https://\u2026)",backdrop_dim:"Dim",backdrop_hint:"Instead of the look's sky the house stands in front of a colour or a picture of your own. A picture in /config/www is reachable at /local/\u2026.",furnish:"Furnish",split_3d:"3D beside",plan_dims:"Measurements",plan_dims_hint:"Labels every room edge with its length.",mount_height:"Height above the floor (m)",side_open:"Open the sidebar",side_close:"Close",side_details:"Details of the selection",side_pin:"Pin",side_pinned:"Pinned",side_pin_hint:"Pinned, the sidebar stays open; otherwise it folds away beside the 3D view while nothing is selected",split_3d_hint:"Live 3D next to the plan: drag and turn furniture and devices there \u2013 with undo, saved with the plan",size_w:"Width (m)",size_d:"Depth (m)",size_h:"Height (m)",furnish_hint:"Drag furniture, lamps and devices \xB7 furniture snaps to walls \xB7 tap one to turn it, set its height and mount",done:"Done",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Humidity",heat_short_co2:"CO\u2082",heat_short_mould:"Mould",heat_short_power:"Power",heat_short_comfort:"Comfort",heat_short_sun:"Sun",heat_short_wifi:"Wi-Fi",heat_short_values:"Values",heat_temperature:"Temperature",heat_humidity:"Humidity",heat_co2:"CO\u2082",heat_mould:"Mould",heat_power:"Power use",heat_comfort:"Comfort score",heat_sun:"Sun today",room_sun_hours:"{h} h of sun today ({facing})",open_since:"open for {time}",presence_now:"someone here",presence_last:"last seen {time} ago",comfort_n:"Comfort {n}",empty_lights_hint:"{n} lights on, nobody here for {min} min.",empty_lights_off:"Lights off",open_heating_hint:"{n} windows open while the heating runs.",open_heating_off:"Heating off",room_clean:"Cleaning (script or button)",room_clean_hint:`A script or button that sends the robot vacuum to this room (e.g. your robot integration's room cleaning). The room panel then shows "\u{1F9F9} Clean".`,room_clean_run:"Clean",room_clean_run_hint:"Sends the robot vacuum to this room.",shade_hint:"Sun on {n} windows at {temp} \u2013 lower the blinds?",shade_close:"Lower",room_sun_year:"Sun over the year",room_sun_year_hint:"The hours of sun through the room's outside windows on the 15th of every month.",room_energy:"today {today} \xB7 month {month}",room_energy_hint:"From the statistics of the power sensors of the room's devices; the month's cost at the house's tariff.",heat_summer:"summer",heat_winter:"winter",air_co2:"air it (CO\u2082)",air_humidity:"air it (damp)",air_mould:"risk of mould \u2013 air it",room_curve_hint:"The room's temperature over the last 24 hours",heat_values:"Values at the room names",heat_wifi:"Wi-Fi",wifi_aps:"{n} access points \xB7 {clients} devices",wifi_network:"Network: {online} online \xB7 {offline} offline",wifi_none:"Place access points or routers from the packs (Smart home 2) and link them to an entity of their device.",wifi_clients:"{n} devices",heat_none_found:"No matching sensors in the rooms' areas.",markers:"Markers",markers_none:"None",markers_important:"Important",markers_all:"All",furn_stool:"Stool",furn_coffee_table:"Coffee table",furn_tv_wall:"TV (wall)",furn_sideboard:"Sideboard",furn_table_round:"Round table",furn_bench:"Bench",furn_corner_bench:"Corner bench",furn_bar_stool:"Bar stool",furn_kitchen_wall:"Wall cabinet",furn_kitchen_tall:"Tall unit with oven",furn_island:"Kitchen island",furn_dishwasher:"Dishwasher",furn_bunk_bed:"Bunk bed",furn_dresser:"Chest of drawers",furn_washer:"Washing machine",furn_dryer:"Dryer",furn_office_chair:"Office chair",furn_tall_cabinet:"Tall cabinet",furn_coat_rack:"Coat rack",furn_group_living:"Living",furn_group_dining:"Dining",furn_group_energy:"Energy & solar",energy_devices:"Devices",wallbox_charging:"charging",wallbox_plugged:"plugged in",furn_soc:"State of charge (%)",furn_export:"Export power (W, separate sensor, optional)",furn_export_hint:"If your meter reports import and export in two sensors (e.g. Growatt, Tibber Pulse), take the import sensor as power above and the export sensor here. A signed sensor does not need this.",meter_parent:"Hangs off meter",meter_parent_none:"none (main meter)",meter_main:"Main meter",meter_unmetered:"{w} unmetered",meter_device_hint:"If the device sits behind a sub-meter (e.g. a balcony plant in a flat), its power counts towards that flat. The sub-meter has to measure both ways for this (\u2212 = feeding back); if it only counts import, the flat's consumption comes out too high while there is a surplus.",meter_sub_power:"Power of the branch (W, + = drawn, \u2212 = fed back)",meter_floors:"Feeds the floors",meter_sub_hint:"A sub-meter measures its branch, e.g. a flat. Devices on the ticked floors hang off it in 3D instead of the main meter; what the main meter counts beyond that shows as \u201CCommon (rest)\u201D in the balance.",furn_charge:"Charging power (W, separate sensor, optional)",furn_charge_hint:"If your battery reports charging and discharging in two sensors (e.g. Anker Solix), take the discharging sensor as power above and the charging sensor here. A signed sensor does not need this.",furn_wallbox_status:"Status (charging, plugged in)",energy_only_note:"\u26A1 Energy: only solar fields and energy devices can be moved here; rooms and furniture are locked.",roof_only_note:"\u{1F3E0} Roof: only roof sections and roof windows can be moved here; rooms and furniture are locked.",energy_devices_hint:"Meter, inverters, home batteries, wallboxes and the grid connection are added here: on the floor chosen above, movable in the plan. With a power sensor they show their watts; the meter takes the grid sensor, a string picks its inverter. Several inverters and batteries (say a balcony plant on top) work too: each gets its own sensor.",energy_routes:"Cable routes",energy_routes_hint:"Where a cable really runs: the flow then follows your points instead of an arc through the house. Without a route it keeps the arc. Consumers keep their arc.",pipes_title:"Heating and water pipes",pipes_hint:"Draw pipes in the plan: red for the supply, blue for the return, orange for hot and light blue for cold water. Linked to a device (a pump, a heating circuit, a valve), particles flow through the pipe in the 3D view while it runs. The flow shows when the energy animation is on.",pipe:"Pipe",pipe_add:"Add a pipe",pipe_name:"Name",pipe_kind:"What flows here",pipe_kind_supply:"Supply (red)",pipe_kind_return:"Return (blue)",pipe_kind_hot:"Hot water (orange)",pipe_kind_cold:"Cold water (light blue)",pipe_entity:"Flows while active (pump, heating circuit, valve)",route_conn_solar:"{name} \u2192 inverter",route_conn_battery:"Battery \u2194 house",route_conn_inverter:"Inverter \u2192 house",route_conn_grid:"Grid \u2194 house",route_conn_meter:"{name} \u2194 parent meter",route_conn_device:"{name} \u2194 sub-meter",route_points:"{n} points",route_none:"direct arc",route_draw:"Draw route",route_redraw:"Redraw",route_drawing:"Tap the points the cable runs through on the plan, from one end to the other; switch floors in between where it goes through a ceiling. {n} points.",route_undo:"Last point",route_done:"Done",route_cable:"Show as cable",route_cable_hint:"Draws the route as a visible cable, not just as the faint line under the particles.",solar_fields:"Solar fields",solar_hint:"Put modules on the roof: they lie in the slope of the roof face; on a flat roof they stand on frames. Drag a field in the plan to move it.",solar_no_roof:"Solar fields need a roof: a gable or flat roof under Settings, or roof sections here in the Roof tool.",solar_face_gone:"roof face missing",solar_summary:"{n} modules \xB7 {kwp} kWp",solar_add:"Solar field",solar_field:"Solar field",solar_face:"Roof face",solar_rows:"Rows",solar_cols:"Modules per row",solar_portrait:"Portrait",solar_landscape:"Landscape",solar_u:"Distance from the edge (m)",solar_v:"Distance from the eave (m)",solar_tilt:"Tilt of the frames (\xB0)",solar_rack_ew:"East-west racks",solar_rack_ew_hint:"Every second row faces the other way, the pairs stand back to back \u2013 low and close, as on many flat roofs.",solar_rack_tilt:"Rack (\xB0 more tilt)",solar_flip:"Lean the other way",solar_partial:"only {n} of {total} fit on the face",solar_form_hint:"Modules that would reach beyond the roof face are left out. \u201CFill face\u201D puts as many modules on the roof as fit. kWp counted with 400 W per module.",solar_fit:"Fill face",roof_windows:"Roof windows",roof_window:"Roof window",chimneys:"Chimneys",chimney:"Chimney",chimney_shape:"Shape",chimney_brick:"Brick",chimney_round:"Round",chimney_wide:"Wide, two flues",chimney_steel:"Steel flue pipe",chimney_diameter:"Diameter (m)",chimney_depth:"Depth (m)",chimney_height:"Height above the roof (m)",chimney_hint:"The height counts from the upper side, where the chimney leaves the roof. Drag it in the plan or in the 3D view, also onto another roof face.",roof_windows_hint:"Roof windows lie in the roof face, with a blind and contacts like windows. Drag them in the plan, also onto another roof face.",roof_window_tilt:"Tilt contact",roof_window_name:"Name (optional)",roof_window_motor:"Window motor (cover, optional)",roof_window_motor_hint:"A window motor (Velux, Roto, Fakro) reports its position as a cover: the sash opens in 3D as far as the motor stands. A contact or tilt contact still works without a motor.",roof_window_hint:"Open, the sash swings out, hinged at the top; tilted, a little; and the frame glows warm; the blind comes down over the glass from the top. In a roof section the window cuts a hole into the slope, so the attic looks out through it.",solar_ground:"Free-standing (garden, garage roof \u2026)",solar_add_ground:"Free-standing",solar_base:"Height of the surface (m, 0 = ground)",solar_add_wall:"On a wall",solar_wall:"Wall",solar_v_wall:"Height above the floor (m)",solar_tilt_wall:"Tilt away from the wall (\xB0, 90 = canopy)",solar_flip_wall:"Standing off at the bottom instead of the top",solar_rotation:"Rotation (\xB0)",solar_name:"Name",solar_name_hint:"e.g. string 1 south",solar_module_w:"Module width (m)",solar_module_h:"Module height (m)",solar_wp:"Module power (Wp)",solar_string:"String",solar_strings:"Strings",solar_string_none:"No string",solar_string_new:"New string",solar_string_n:"String {n}",solar_string_name:"Name of the string",solar_string_entity:"PV power of the string",solar_string_inverter:"Inverter",solar_string_inverter_none:"No inverter chosen",inverter_strings:"Strings on this inverter: {names}",inverter_strings_none:"No string on this inverter yet \u2013 assign it at a solar field under String \u203A Inverter.",solar_string_inverter_missing:"No inverter in the plan yet (add one below under Devices)",solar_string_hint:"Fields in the same string belong together, also on different roofs (e.g. 5 modules on the house and 5 on the garage). Sensor and inverter count for the whole string.",solar_string_sum:"{fields} fields \xB7 {n} modules \xB7 {kwp} kWp",solar_face_size:"Roof face {w} \xD7 {h} m (along the eave \xD7 up the slope)",solar_cols_hint:"One number for rows of equal length, or a list for rows of their own: \u201C4, 4, 3\u201D (from the eave).",solar_align_left:"Left",solar_align_center:"Centre",solar_align_right:"Right",solar_look_black:"Full black",solar_look_blue:"Blue",solar_pick:"Modules on/off one by one",solar_pick_all:"All on again",solar_pick_hint:"Tap a module in the plan to take it away or put it back. Removed ones are dashed.",solar_entity:"PV power of this field (e.g. its string)",solar_main:"Main roof",solar_section:"Section {n}",solar_flat:"flat roof",compass_n:"north",compass_ne:"north-east",compass_e:"east",compass_se:"south-east",compass_s:"south",compass_sw:"south-west",compass_w:"west",compass_nw:"north-west",furn_meter:"Electricity meter",furn_grid_point:"Grid connection",grid_point_hint:"The grid connection stands here: the handover point to the utility, e.g. at the end of the driveway. Movable in the plan.",furn_model:"Model",inverter_std:"Standard (wall unit with display)",inverter_slim:"Slim and tall (light strip)",inverter_hybrid:"Hybrid (round dial, fans)",battery_std:"Tower (stacked modules)",battery_wall:"Wall battery (flat, hanging)",battery_cube:"Compact (balcony battery)",furn_inverter:"Solar inverter",furn_home_battery:"Home battery",furn_wallbox:"Wallbox",furn_group_kitchen:"Kitchen",furn_group_sleeping:"Sleeping",furn_group_bath:"Bath & laundry",furn_group_work:"Work & other",furn_entity:"Device (switch, plug \u2026)",furn_state_entity:"State from (optional)",furn_state_entity2:"Second state (the other half)",furn_tap:"Tapping the item",furn_tap_default:"As usual",furn_tap_hint:"An own action like the star menu's own buttons, e.g. a browser_mod popup with your card.",furn_show_when:"Only show while \u2026",furn_show_when_state:"\u2026 is in state (empty = on)",furn_show_when_invert:"The other way round: show while it is not",furn_show_when_hint:"Seasonal decoration that only stands in December: a helper (input_boolean), a calendar or a sensor decides whether the piece shows in 3D. Separate several states with commas. The editor always shows it.",picture_upload:"Upload a photo",picture_replace:"Upload another photo",picture_stored:"An own photo is stored.",picture_url:"\u2026 or picture address",picture_entity:"\u2026 or an entity's picture",picture_border:"Mat (%)",picture_fit:"Photo",picture_fit_cover:"fills the frame",picture_fit_contain:"shown whole",picture_hint:"Your photo in the frame, in 3D and on the wall tablet. Uploaded photos are stored with the plan in a smaller size; an image entity (a photo of the day) or a camera shows its current picture.",furn_state_split:"Halves",furn_on_color:"Colour while on",furn_on_effect:"Effect while on",furn_on_effect_none:"Steady",furn_on_effect_pulse:"Pulse",furn_on_effect_flicker:"Flicker",furn_on_effect_rainbow:"Rainbow",furn_height_entity:"Height from",furn_height_entity_hint:"Sit/stand desk: a sensor or number with its current height (cm, mm or m by its unit). The top is drawn at that height in 3D.",solar_front:"dormer front",card_sun_shadows:"Sun shadows and sky light (realistic)",sun_shadows_short:"Shadows",sun_shadows_hint:"Sun shadows and sky light in the realistic look; off saves a lot of work on tablets",furn_state_left_right:"Left / right",furn_state_top_bottom:"Bottom / top (bunk bed)",furn_state_hint:"The item glows while the entity reports on, occupied or home \u2013 a bed with an occupancy mat, an armchair, the sauna. Two entities light the halves: left and right, bottom and top for a bunk bed.",furn_entity_tv:"TV (media player or smart plug)",fix:"Fix",unfix:"Release",fix_hint:"Fixed: cannot be moved by accident any more (key L, right-click or long press)",fixed_drag_hint:"\u{1F512} Fixed \u2013 release it first to move it (lock in the form, right-click or key L)",fixed_delete_confirm:"This item is fixed. Delete it anyway?",lock_plan:"\u{1F512} Floor plan",lock_plan_hint:"Lock the floor plan: rooms, walls, doors, windows and outdoor areas cannot be moved by accident. Furniture and devices stay free.",start_view:"Start view",start_view_hint:"The 3D view, the card and the kiosk open the house with this view, e.g. from the garden side. Turn, zoom and move the house in the 3D pane on the right until it fits, then remember it.",start_view_card:"If a card should open with a different view, put this line into its YAML configuration.",start_view_set:"Remember the current 3D view as the start",start_view_reset:"Default",start_view_saved:"An own start view is saved.",ctx_rotate:"Turn 90\xB0",devices_placed_in:"in {room}",devices_placed_outside:"outside the rooms",devices_place_fixed_confirm:"This device is fixed. Move it here anyway?",devices_narrow:"{n} more \u2013 narrow the search",climate:"Room climate",climate_temperature:"Temperature",climate_humidity:"Humidity",climate_co2:"CO\u2082",climate_hint:"These sensors count for the heatmap and the room panel. \u201CAutomatic\u201D takes the sensors of the area and the ones placed in the room, but no device temperatures (3D printer, heat pump, flow \u2026).",climate_more:"\u2026 and another sensor (averaged)",plan_locked:"Floor plan locked",plan_lock:"Lock floor plan",plan_unlock:"Unlock floor plan",opening_mark:"Highlight in 3D",opening_mark_open:"When open",opening_mark_closed:"When closed (e.g. WC)",opening_mark_hint:"A highlighted window or door glows warm. \u201CWhen closed\u201D needs a contact; without a sensor nothing is highlighted.",window_opens:"Opens",window_opens_turn:"Turn and tilt (inwards)",window_opens_slide:"Sliding (sliding window, lift-and-slide door)",window_opens_top:"Top-hung (bottom swings out)",window_opens_hint:"Sliding: the pane on the hinge side slides in front of the fixed one; with two leaves the middle two slide outwards. Top-hung windows open with their contact or a tilt sensor.",marker_show:"Marker in 3D",marker_show_hint:"Automatic follows the None / Important / All switch of the 3D view. Always show and Hide apply regardless (except with None).",pin_shift:"Move the pin",pin_shift_up:"\u2191 up",pin_shift_hint:"When devices stand close together, push the pin a little aside or up here (in metres); the device itself stays where it is.",marker_show_auto:"Automatic",marker_show_always:"Always show",marker_show_no_power:"Without watts",marker_show_active:"Only while active",marker_show_never:"Hide",marker_icon:"Own symbol (Home Assistant icon)",device_name:"Own name (optional)",show_name:"Show the name under the marker in 3D",card_marker_names:"Own names at the markers",card_marker_names_hint:"Every device with an own name shows it small under its marker \u2013 three thermometers in the garden stay apart.",card_tap_in_room:"Switch devices only in the opened room",card_tap_in_room_hint:"In the house and floor views a tap opens the floor or room, even on a device or its marker. In the opened room it switches the device. A long press always opens its menu or details.",card_markers_outside:"Choose the markers outside the opened room",card_markers_outside_hint:`In the house, on the floor and in the other rooms only the ticked kinds; in the opened room all, as set above. A device's own "always" and "never" come first.`,marker_kind_light:"Lights",marker_kind_cover:"Blinds",marker_kind_climate:"Heating",marker_kind_media:"Media",marker_kind_switch:"Switches",marker_kind_fan:"Fans",marker_kind_lock:"Locks",marker_kind_binary:"Contacts and detectors",marker_kind_sensor:"Sensors",marker_kind_tap:"Furniture with an action",marker_kind_other:"Other",device_name_hint:'A name for the plan and the room panel only, e.g. "Island accent light" \u2013 the entity in Home Assistant stays as it is.',device_simple:"Switch only in the room panel",device_simple_hint:"The room panel shows only the switch for this lamp, without brightness, colour temperature and colours.",floor_turn:"Turn 90\xB0",floor_shift_all:"Take every floor along (whole house)",floor_shift_all_hint:"Shift and turn act on every floor with the roof sections, outdoor areas, energy devices and meter \u2013 the whole house moves as one.",floor_turn_hint:"Turns everything on the floor by 90\xB0 clockwise about the middle of its rooms \u2013 when a floor was drawn the wrong way round. Three times = 270\xB0.",marker_icon_hint:"The name of an icon as in Home Assistant, e.g. mdi:thermometer or mdi:water-alert; icons of your own sets such as local:my-icon (Custom Icons integration) work too. Empty = the symbol of the device kind.",furn_power:"Power sensor (W)",furn_links_hint:"With a power sensor the item shows its watts and takes part in the energy flow.",furn_links_hint_tv:"The screen glows while the TV is on, in the colour of the app (Netflix, YouTube \u2026); the label shows the app or title.",stairs_hint:"The stair rises towards the back (away from the marked front edge) and opens the ceiling of the floor above.",stair_shape:"Shape",stair_shape_straight:"Straight",stair_shape_quarter:"Quarter turn (winders)",stair_shape_l:"L with landing",stair_shape_half:"Half turn (winders)",stair_shape_u:"U with landing",stair_shape_spiral:"Spiral",stair_shape_three_quarter:"Three-quarter turn",stair_turn:"Turns (walking up)",stair_turn_left:"To the left",stair_turn_right:"To the right",stair_build:"Build",stair_build_solid:"Solid (concrete)",stair_build_stringer:"On stringers",stair_build_mono:"Mono stringer (spine)",stair_build_cantilever:"Cantilevered (floating)",stair_risers:"Closed risers",stair_steps:"Risers",stair_run_width:"Flight width (m)",stair_landing_after:"Risers up to the landing",stair_landing_hint:"The landing lies {h} cm above the floor; the other risers come after it.",stair_rail:"Railing",stair_rail_none:"None",stair_rail_left:"Left",stair_rail_right:"Right",stair_rail_both:"Both sides",stair_down:"Leads down",stair_down_hint:"The stair starts on this floor and leads down, for example into a cellar that need not be drawn. It opens the floor of this level.",stair_measures:"{steps} risers of {rise} cm \xB7 going {going} cm \xB7 step measure {measure} cm",stair_uncomfortable:"uncomfortable (step measure 59\u201365 cm, rise at most 21 cm)",stair_up_note:"The stair starts at the marked front edge. The floor above opens only where less than 2.2 m of headroom is left above the steps.",stair_down_note:"You step onto the stair at the marked front edge and walk down. The plan draws it dashed; this floor opens above the steps.",stair_opening:"Floor opening",stair_opening_headroom:"By headroom (only where needed)",stair_opening_full:"Over the whole stair",stair_opening_none:"None (hatch, closed stairwell)",stair_opening_hint:"How much of the floor the stair reaches it opens: the floor above, or its own floor for a stair going down. By headroom opens only above the steps that lack 2.2 m.",stair_up_note_plain:"The stair starts at the marked front edge and rises towards the back.",stair_upgrade:"Set the shape",stair_upgrade_hint:"Turns this into a stair with a shape (winding, L, U, spiral), build, railing and number of steps.",floor_lights:"{n} lights on",floor_open:"{n} open",floor_persons:"{n} people",energy_consumption:"Consumption",energy_grid_import:"Grid import",energy_grid_export:"Export",energy_solar:"Solar",energy_battery:"Battery",energy_tariff:"Tariff",energy:"Energy",energy_meter:"Meter",energy_grid:"Grid (W, + = import)",energy_solar_sensor:"Solar production (W)",energy_battery_sensor:"Battery power (W, + = discharging)",energy_battery_soc:"Battery charge (%)",energy_tariff_sensor:"Tariff (e.g. \u20AC/kWh)",energy_gas:"Gas meter (optional)",energy_water:"Water meter (optional)",energy_meters_hint:"Gas and water show with the house's balance \u2013 in the energy bar and on the house card: a sensor with the flow now (m\xB3/h, l/min) or today's reading.",energy_gas_short:"Gas",energy_water_short:"Water",energy_invert:"Invert sign",energy_hint:"Consumers are placed devices with a power sensor (W) \u2013 the sensor itself or one of the same device.",energy_balance:"Energy balance",energy_balance_hint:"Grid, solar and battery come from the devices in the plan: meter, inverter and home battery. Here you can choose other sensors, flip signs and set the house consumption.",energy_rest:"Common (rest)",energy_advanced:"Advanced energy mode",energy_advanced_on:"Use sub-meters",energy_show_unmetered:"Show unmetered use at sub-meters",energy_show_unmetered_hint:"A sub-meter's label then shows what its floors use and how much of it no placed device measures, e.g. \u201C500 W \xB7 450 W unmetered\u201D. Otherwise it shows the meter's reading.",energy_advanced_hint:"For sub-meters, e.g. one per flat behind a main meter: a meter can then hang off another one and feed its own floors. Off = the first meter is the grid connection, further ones are consumers.",energy_consumption_sensor:"House consumption (W, else from the balance)",energy_import_prefs:"Take over from the energy dashboard",energy_import_done:"{n} sensors taken over \u2013 please check the signs.",energy_import_none:"No matching power sensors (W) were found in the energy dashboard \u2013 please choose them by hand.",energy_import_failed:"Home Assistant's energy dashboard is not set up.",tool_meter:"Meter",hint_meter:"Tap the spot of the meter",presence:"Presence",ble:"Bluetooth locating",ble_hint:"Locate a Bluetooth tag (key fob, watch, phone) by room: walk through the rooms with it and record each room. NextFloor then compares how strongly Home Assistant's Bluetooth scanners (ESPHome proxies, Shelly devices with Bluetooth switched on, adapters on the server) hear it. Every tag gets a sensor whose state is the room name.",ble_unavailable:"Home Assistant's Bluetooth integration is not running. Without it there are no scanners.",ble_scanners:"{n} Bluetooth scanners in Home Assistant. The more scanners in different rooms, the more exact.",ble_add:"Add a tag or device",ble_trackers:"Phones and watches (Private BLE Device)",ble_devices:"Bluetooth devices found",ble_name:"Name (optional)",ble_refresh:"Reload the list",ble_add_button:"Add",ble_learn:"Learn rooms",ble_close:"Close",ble_spots:"{n} recordings",ble_now:"Now",ble_unknown:"unknown",ble_none_heard:"No scanner hears the tag right now. Hold it near a scanner and wait a moment; a tag only sends every few seconds.",ble_no_address:"This phone or watch has no known address right now. Check Home Assistant's Private BLE Device integration.",ble_one_scanner:"Only one scanner hears the tag. Telling rooms apart takes at least two, better three or more.",ble_learn_room:"Record a room",ble_record:"Record ({s} s)",ble_recording:"Recording \u2026 {s} s left",ble_forget_room:"Forget the room",ble_learn_hint:"Pick the room, press Record and walk slowly through the whole room with the tag in your hand, into the corners too. Recording again replaces the room. Learn every room you want to locate the tag in.",ble_sensor_hint:`The sensor "{name}" (device NextFloor) shows the room. Under Presence you can pick it as a person's room sensor.`,presence_hint:"Room sensor per person (e.g. ESPresense, Bermuda): its state names the room or area.",presence_sensor:"Room sensor",presence_overview:"Show people in the whole-house overview",presence_overview_hint:"Show person avatars when viewing all floors. Individual floor views keep showing them as before.",presence_room:"Default room",presence_room_none:"\u2013 none \u2013",presence_add:"Another entity (helper switch, tracker)",no_persons:"There are no people in Home Assistant.",energy_battery_charging:"Battery charging",energy_battery_discharging:"Battery discharging",energy_sign_battery_day:"The battery discharges while about as much is fed into the grid. Its sensor probably has its sign reversed (it is really charging).",wall_axis_hint:"Where the wall's drawn line sits: in its middle or on one of its faces. The line and the grips in the plan sit there; the wall itself stays where it is when you change this.",wall_join:"Close corners",wall_joined:"{n} walls joined at their corners.",wall_join_none:"No open corners found: all wall ends that are meant to meet already do.",own_look_glass:"Own look: glass",pipes_branch_hint:"Branches: draw the main run (say from the cellar to the top floor) as one pipe and each branch to a radiator as a pipe of its own. A point close to another pipe lands on it, so the branch sits exactly on the main run. Each branch can have a device of its own (its radiator's thermostat).",energy_sign_solar:"The solar power is negative. The sensor probably counts production with its sign reversed.",roof_parts_hint:"Your plan has {n} parts that need a roof of their own (an annexe, a lower part, an outbuilding such as a garage or a shed). The simple roof only covers the top floor. With roof sections each part gets its roof at its own height; solar fields can go on those too."},Ls=globalThis,Is=globalThis.__NF_SHARED_TEXTS__?Ls.__nextfloorBuiltin?.de??{}:Lg,Ds=globalThis.__NF_SHARED_TEXTS__?Ls.__nextfloorBuiltin?.en??{}:Ng;Ls.__nextfloorBuiltin??={de:Is,en:Ds};var Fs=()=>typeof k=="object"&&k||{},Og=globalThis,zr=Og.__nextfloorTexts??=new Map;function Tu(i){let e=i.toLowerCase(),t=/^zh[-_](hant|tw|hk|mo)/.test(e)&&"zh-tw"in Fs()?"zh-tw":e.split(/[-_]/)[0];return t!=="de"&&t!=="en"&&t in Fs()?t:void 0}function Ru(i){let e=Tu(i),t=e===void 0?void 0:zr.get(e);return t instanceof Promise?void 0:t}function Br(i,e){let t=Tu(i?.language??navigator.language);if(t===void 0)return!1;let n=zr.get(t);return n===void 0&&(n=fetch(new URL(`./lang/${t}.json?v=${Fs()[t]}`,import.meta.url)).then(r=>r.ok?r.json():{}).catch(()=>({})).then(r=>{zr.set(t,r&&typeof r=="object"?r:{})}),zr.set(t,n)),n instanceof Promise?(n.then(()=>e.requestUpdate()),!0):!1}function Cu(i,e){return Ru(i)?.[e]}function E(i,e,t={}){let n=i?.language??navigator.language,r=n.startsWith("de"),o=(r?void 0:Ru(n)?.[e])??(r?Is:Ds)[e]??Ds[e]??Is[e]??e;for(let[s,a]of Object.entries(t))o=o.replace(`{${s}}`,String(a));return o}function X(i,e,t=2){return e.toLocaleString(i?.language??void 0,{maximumFractionDigits:t})}var Pu={light:"M8.5 17.5h7M9.5 20.5h5M12 2.5a6.5 6.5 0 0 0-3.5 12v1.5h7V14.5A6.5 6.5 0 0 0 12 2.5z",switch:"M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM12 7.5v9M9 12h6",fan:"M12 11.5c-1-3.5 0-7 2.5-7s2 4-2.5 7zm.5.5c3.5-1 7 0 7 2.5s-4 2-7-2.5zm-.5.5c1 3.5 0 7-2.5 7s-2-4 2.5-7zm-.5-.5c-3.5 1-7 0-7-2.5s4-2 7 2.5z",cover:"M3.5 3.5h17v3h-17zM6 6.5v12M18 6.5v12M8.5 9.5h7M8.5 12.5h7M8.5 15.5h7",climate:"M12 15V5.5a2.5 2.5 0 0 0-5 0V15a4.5 4.5 0 1 0 5 0zM9.5 9v7M15 5.5h5M15 9.5h4",media:"M3.5 5.5h17v11h-17zM8 20.5h8M12 16.5v4M10 8.5v5l4.5-2.5z",lock:"M5.5 10.5h13v9.5h-13zM8 10.5V7.5a4 4 0 0 1 8 0v3M12 14v3",sensor:"M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5v4.5l3.5 2",binary:"M5.5 20.5v-17h10v17M3.5 20.5h14M9 20.5v-13h4.5v13M12.5 14h.01",scene:"M5.5 18.5l8-8M14 3.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1zM18.5 12l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z",script:"M8.5 3.5h8.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7.5a2 2 0 0 1-2-2v-2h9M8.5 3.5a2 2 0 0 0-2 2v10M9.5 8.5h6M9.5 11.5h4"},Ur=i=>Pu[i];function ot(i){let e=o=>o.replace(/[^a-z0-9_-]/gi,""),[t,...n]=i.trim().split(":");return`<ha-icon icon="${n.length?`${e(t)}:${e(n.join(""))}`:`mdi:${e(t)}`}" style="--mdc-icon-size:18px"></ha-icon>`}function In(i){return`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Pu[i]}"/></svg>`}function Iu(i,e,t){let n=e.color_entity&&e.color_entity!=="none"?e.color_entity:t;return n?i.states[n]:void 0}function Hr(i,e){if(i.animations_enabled===!1||e?.state!=="on")return;let t=e.attributes.effect;if(typeof t!="string"||!i.effect_animations||!Object.prototype.hasOwnProperty.call(i.effect_animations,t))return;let n=i.effect_animations[t];return n==="rainbow"||n==="pulse"||n==="flicker"||xc(n)?n:void 0}var Dt=(i,e)=>E(i,e),zg=(i,e)=>Dt(i,e?"state_on":"state_off");function $r(i,e){let t=`state_${e}`,n=E(i,t);return n===t?e:n}var Bg=new Set(["door","window","opening","garage_door"]),Ug=new Set(["playing","paused","on","idle"]);function Hg(i,e){if(e.state!=="on")return Dt(i,"state_off");let t=e.attributes.brightness;return typeof t=="number"?`${Math.round(t/255*100)} %`:Dt(i,"state_on")}function Du(i,e){let t=e.attributes.current_position,n=e.state==="opening"||e.state==="closing";return typeof t=="number"&&!n?`${t} %`:$r(i,e.state)}var $g={heating:"\u{1F525}",cooling:"\u2744\uFE0F"};function Vg(i,e){let t=i?Me(i):"\xB0C",n=e.attributes.current_temperature,r=typeof n=="number"?`${X(i,n,1)} ${t}`:null;if(e.state==="off")return r?`${r} \xB7 ${Dt(i,"state_off")}`:Dt(i,"state_off");let o=e.attributes.temperature,s=r&&typeof o=="number"?` \u2192 ${X(i,o,o%1?1:0)} ${t}`:"",a=$g[String(e.attributes.hvac_action)];return r?`${r}${s}${a?` ${a}`:""}`:$r(i,e.state)}function Wg(i,e){let t=[e.attributes.app_name,e.attributes.media_title,e.attributes.source].find(n=>typeof n=="string"&&n!=="");return Ug.has(e.state)&&t?t:$r(i,e.state)}function Gg(i,e){let t=e.state==="on";return Bg.has(String(e.attributes.device_class))?Dt(i,t?"state_open":"state_closed"):Dt(i,t?"state_detected":"state_clear")}function qg(i,e,t=new Date){let n=new Date(e.state);if(Number.isNaN(n.getTime()))return"\u2013";let r=i?.language??navigator.language,s=n.toDateString()===t.toDateString()?{hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"};return new Intl.DateTimeFormat(r,s).format(n)}function Kg(i,e){if(e.entity_id.startsWith("event."))return qg(i,e);let t=Number(e.state);if(!Number.isFinite(t))return e.state;let n=i?.entities?.[e.entity_id]?.display_precision??1,r=e.attributes.unit_of_measurement;return`${X(i,t,n)}${typeof r=="string"&&r?` ${r}`:""}`}function ye(i,e){if(!e||q(e))return Dt(i,"state_unavailable");switch(V(e.entity_id)){case"light":return Hg(i,e);case"switch":case"fan":return e.entity_id.startsWith("valve.")?Du(i,e):zg(i,e.state==="on");case"cover":return Du(i,e);case"climate":return Vg(i,e);case"media":return Wg(i,e);case"lock":return $r(i,e.state);case"binary":return Gg(i,e);case"sensor":return Kg(i,e);default:return""}}var Xg=(i,e,t)=>i.rooms.find(n=>n.points.length>=3&&$([e,t],n.points))??null;function Ns(i,e){return!i||e==null||e===1?i:{...i,level:Math.min(1.5,Math.max(.02,i.level*e))}}function Yg(i,e,t){let n=i.states[t.entity_id],r=V(t.entity_id)??Mn(t.entity_id,n);if(!r||!n)return null;let o=t.outside?null:Xg(e,t.x,t.z),s=o?.area_id?i.areas?.[o.area_id]?.name:void 0,a={id:t.entity_id,floorId:e.id,roomId:o?.id??null,x:t.x,z:t.z,y:t.y??Tn(r,Ze(e,t.x,t.z),t.mount??null)+(r==="light"&&(t.mount??"ceiling")==="ceiling"?0:vr(e,t.x,t.z)),lamp:r==="light"?t.mount??"ceiling":null,ceiling:Ze(e,t.x,t.z),rotation:t.rotation??0,icon:t.icon?ot(t.icon):In(r),name:t.name||G(i,t.entity_id,s),ownName:t.name||void 0,showName:!!t.show_name,text:ye(i,n),active:pe(n),unavailable:q(n),glow:r==="light"?Ns(rt(n),t.glow_scale):null,effect:r==="light"?Hr(t,n):void 0,show:t.marker??void 0,fixed:!!t.locked};return a.wedge=Mc({hass:i,entityId:t.entity_id,state:n},{floorId:e.id,roomId:a.roomId,x:a.x,z:a.z,y:a.y,rotation:a.rotation??0},t.plugin??void 0),Os(i,a,n,!!t.icon,t.plugin??void 0)}function Os(i,e,t,n,r){let o=wc({hass:i,entityId:e.id,state:t},r);if(!o)return e;let s=o.icon&&!n?o.icon.trimStart().startsWith("<svg")?o.icon:ot(o.icon):e.icon;return{...e,icon:s,text:o.text??e.text,active:o.active??e.active}}function Fu(i,e){return e.floors.flatMap(t=>t.placements.map(n=>Yg(i,t,n)).filter(n=>n!==null))}var Lu=i=>i.floors.flatMap(e=>e.placements.map(t=>t.entity_id));function Ce(i,e){i.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function Nu(i,e){return i.callService(e.split(".")[0],"toggle",{entity_id:e})}function Bu(i,e,t=!1){if(t)return!1;if(!Array.isArray(i.screens)||!i.screens.length)return!0;let n=(e??"").trim().toLocaleLowerCase();return!!n&&i.screens.some(r=>r.trim().toLocaleLowerCase()===n)}var Dn=globalThis.__nfAnnounced??new Set;globalThis.__nfAnnounced=Dn;function Uu(i){let e=`${i.time}|${i.message}`;return Dn.has(e)?!1:(Dn.add(e),Dn.size>50&&Dn.delete(Dn.values().next().value),!0)}var Hu=i=>Math.min(3e4,Math.max(6e3,i.split(/\s+/).length*600+2e3));function Zg(){try{let i=globalThis.AudioContext??globalThis.webkitAudioContext;if(!i)return Promise.resolve();let e=new i,t=(n,r)=>{let o=e.createOscillator(),s=e.createGain();o.type="sine",o.frequency.value=n,s.gain.setValueAtTime(1e-4,e.currentTime+r),s.gain.exponentialRampToValueAtTime(.25,e.currentTime+r+.03),s.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+r+.9),o.connect(s).connect(e.destination),o.start(e.currentTime+r),o.stop(e.currentTime+r+1)};return t(880,0),t(660,.35),new Promise(n=>setTimeout(()=>{e.close().catch(()=>{}),n()},1400))}catch{return Promise.resolve()}}function jg(i,e,t){let n=globalThis.speechSynthesis,r=globalThis.SpeechSynthesisUtterance;if(!n||!r)return;let o=new r(e);o.lang=i.language||"en",typeof t=="number"&&(o.volume=Math.max(0,Math.min(1,t))),n.cancel(),n.speak(o)}async function $u(i,e){await Zg();let t=typeof e.volume=="number"?Math.max(0,Math.min(1,e.volume)):null;if(e.audio)try{let n=e.audio.startsWith("/")&&i.hassUrl?i.hassUrl(e.audio):e.audio,r=new Audio(n);t!==null&&(r.volume=t),await r.play();return}catch{}jg(i,e.message,t)}function Vu(i,e){return i.connection.subscribeMessage(e,{type:"nextfloor/announcements/subscribe"}).then(t=>()=>{t().catch(()=>{})},()=>()=>{})}var Ou=/^(media_player|assist_satellite)\./;function Jg(i,e){return e?Object.values(i.entities??{}).filter(t=>!t.hidden&&(t.area_id??(t.device_id?i.devices?.[t.device_id]?.area_id:null))===e).map(t=>t.entity_id):[]}function zu(i,e){let t=i.states[e];return!t||t.state==="unavailable"?!1:e.startsWith("notify.")?i.entities?.[e]?.platform==="alexa_devices"&&e.endsWith("_announce"):t.state==="off"||t.state==="unknown"?!1:t.attributes.device_class!=="tv"}function Qg(i,e,t){if(t.announce_speaker==="none")return null;if(t.announce_speaker)return t.announce_speaker;if(e&&t.points.length>=3){let o=[...e.placements.filter(s=>Ou.test(s.entity_id)).map(s=>({id:s.entity_id,x:s.x,z:s.z})),...e.furniture.filter(s=>s.entity&&Ou.test(s.entity)).map(s=>({id:s.entity,x:s.x,z:s.z}))].find(s=>$([s.x,s.z],t.points)&&zu(i,s.id));if(o)return o.id}let n=Jg(i,t.area_id);for(let r of["assist_satellite.","notify.","media_player."]){let o=n.filter(s=>s.startsWith(r)&&zu(i,s)).sort()[0];if(o)return o}return null}var Wu=(i,e,t)=>Qg(i,e,t)!==null,Gu=i=>!!i?.services?.nextfloor?.announce;var Y=(i,e)=>[i[0]-e[0],i[1]-e[1]],st=(i,e)=>[i[0]+e[0],i[1]+e[1]],je=(i,e)=>[i[0]*e,i[1]*e],ne=(i,e)=>i[0]*e[0]+i[1]*e[1],ve=(i,e)=>i[0]*e[1]-i[1]*e[0],Le=i=>Math.hypot(i[0],i[1]),Be=i=>{let e=Le(i)||1;return[i[0]/e,i[1]/e]},zs=i=>[-i[1],i[0]],Bs=i=>[i[1],-i[0]];var e_=.05,t_=.2,n_=.6;var qu=.05;function i_(i){let e=[];return i.forEach((t,n)=>{let r=t.points;if(r.length<3)return;let o=Ct(r)>=0;r.forEach((s,a)=>{let l=r[(a+1)%r.length],c=Le(Y(l,s));if(c<.05)return;let u=[(l[0]-s[0])/c,(l[1]-s[1])/c],d=o?[u[1],-u[0]]:[-u[1],u[0]];(u[1]<-1e-9||Math.abs(u[1])<=1e-9&&u[0]<0)&&(u=[-u[0],-u[1]]);let p=[-u[1],u[0]],[f,h]=[ne(s,u),ne(l,u)],_=r.map(g=>ne(g,p));e.push({room:n,index:a,dir:u,normal:p,offset:ne(s,p),outside:ne(d,p)>0?1:-1,from:Math.min(f,h),to:Math.max(f,h),reach:[Math.min(..._),Math.max(..._)]})})}),e}function Ku(i,e){return i.outside===1?i.reach[0]<e-qu:i.reach[1]>e+qu}function r_(i,e,t,n,r=e_){if(i.room===e.room||Math.abs(ve(i.dir,e.dir))>r||i.outside===e.outside)return null;let o=(e.offset-i.offset)*i.outside;return o>t||o<-n||Math.abs(o)<1e-4||o<0&&(!Ku(i,e.offset)||!Ku(e,i.offset))||Math.min(i.to,e.to)-Math.max(i.from,e.from)<t_?null:o}function Xu(i,e=n_,t=.01){let n=i_(i),r=[];for(let o=0;o<n.length;o++)for(let s=o+1;s<n.length;s++){let[a,l]=[n[o],n[s]],c=r_(a,l,e,0,.02);c===null||c<t||r.push({a:{room:a.room,edge:a.index},b:{room:l.room,edge:l.index},dir:a.dir,normal:a.normal,offsetA:a.offset,offsetB:l.offset,gap:c,from:Math.max(a.from,l.from),to:Math.min(a.to,l.to)})}return r.sort((o,s)=>o.gap-s.gap)}function Yu(i){let e=i.heightEnd!==void 0;return{...i,a:i.b,b:i.a,left:i.right,right:i.left,roomLeft:i.roomRight,roomRight:i.roomLeft,height:e?i.heightEnd:i.height,heightEnd:e?i.height:void 0,...i.bottom?{bottom:[i.bottom[1],i.bottom[0]]}:{}}}function o_(i,e){let t=i.map(n=>({...n}));for(let n of e){let r=t.find(o=>o.room_id===n.room_id&&o.edge===n.edge&&(Math.abs(o.t1-n.t0)<1e-6||Math.abs(n.t1-o.t0)<1e-6));r?(r.t0=Math.min(r.t0,n.t0),r.t1=Math.max(r.t1,n.t1)):t.push({...n})}return t}function s_(i,e,t){if(i.a===e.b)return!1;let n=Be(Y(t[i.b],t[i.a])),r=Be(Y(t[e.b],t[e.a]));return Math.abs(ve(n,r))>1e-6||ne(n,r)<=0||i.free||e.free||i.heightEnd!==void 0||e.heightEnd!==void 0?!1:i.height===e.height&&i.exterior===e.exterior&&!!i.between==!!e.between&&i.roomLeft===e.roomLeft&&i.roomRight===e.roomRight&&Math.abs(i.left-e.left)<=1e-9&&Math.abs(i.right-e.right)<=1e-9}function Zu(i,e,t=new Set){let n=i.slice();for(;;){let r=new Map;n.forEach((s,a)=>{for(let l of[s.a,s.b])r.set(l,[...r.get(l)??[],a])});let o=null;for(let[s,a]of r){if(a.length!==2||t.has(s))continue;let l=n[a[0]].b===s?n[a[0]]:Yu(n[a[0]]),c=n[a[1]].a===s?n[a[1]]:Yu(n[a[1]]);if(!s_(l,c,e))continue;let u={...l,b:c.b,sources:o_(l.sources,c.sources)};o=[...n.filter((d,p)=>p!==a[0]&&p!==a[1]),u];break}if(!o)return n;n=o}}function ju(i,e){let t=new Map;i.forEach((r,o)=>{let s=Be(Y(e[r.b],e[r.a])),a=[[r.a,{key:`${o}:a`,d:s,left:r.left,right:r.right,angle:Math.atan2(s[1],s[0])}],[r.b,{key:`${o}:b`,d:je(s,-1),left:r.right,right:r.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[l,c]of a)t.set(l,[...t.get(l)??[],c])});let n=new Map;for(let[r,o]of t){let s=e[r];o.sort((l,c)=>l.angle-c.angle);for(let l of o)n.set(l.key,{left:st(s,je(zs(l.d),l.left)),right:st(s,je(Bs(l.d),l.right))});if(o.length<2)continue;let a=4*Math.max(...o.map(l=>Math.max(l.left,l.right)))+1e-9;o.forEach((l,c)=>{let u=o[(c+1)%o.length],d=st(s,je(zs(l.d),l.left)),p=st(s,je(Bs(u.d),u.right)),f=ve(l.d,u.d);if(Math.abs(f)<1e-4)return;let h=st(d,je(l.d,ve(Y(p,d),u.d)/f));Le(Y(h,s))>a||(n.get(l.key).left=h,n.get(u.key).right=h)})}return n}function Ju(i,e){let t=i.filter((n,r)=>Le(Y(n,i[(r+1)%i.length]))>e);for(;;){if(t.length<=3)return t;let n=t.findIndex((r,o)=>{let s=t[(o+t.length-1)%t.length],a=t[(o+1)%t.length],[l,c]=[Y(r,s),Y(a,r)];return Math.abs(ve(Be(l),Be(c)))<1e-7&&ne(l,c)>0});if(n===-1)return t;t=t.filter((r,o)=>o!==n)}}function a_(i){let e=[];return{points:e,idOf(t){let n=e.findIndex(r=>Math.abs(r[0]-t[0])<=i&&Math.abs(r[1]-t[1])<=i);return n>=0?n:(e.push([t[0],t[1]]),e.length-1)}}}function l_(i,e){let t=[];for(let n of i){let r=n.points;if(r.length<3||Math.abs(Ct(r))<1e-6)continue;let o=Ct(r)>0,s=r.map(a=>e.idOf(a));s.forEach((a,l)=>{let c=s[(l+1)%s.length];a!==c&&t.push(o?{u:a,v:c,room:n.id,edge:l,forward:!0}:{u:c,v:a,room:n.id,edge:l,forward:!1})})}return t}function Qu(i,e,t){let n=[];for(let r of i){let[o,s]=[e[r.u],e[r.v]],a=Y(s,o),l=Le(a),c=je(a,1/l),u=e.map((p,f)=>({id:f,rel:Y(p,o)})).filter(({id:p,rel:f})=>p!==r.u&&p!==r.v&&ne(f,c)>t&&ne(f,c)<l-t&&Math.abs(ve(c,f))<=t).map(({id:p,rel:f})=>({t:ne(f,c),id:p})).sort((p,f)=>p.t-f.t),d=[{t:0,id:r.u},...u,{t:l,id:r.v}];for(let p=0;p+1<d.length;p++){let[f,h]=[d[p],d[p+1]];n.push({u:f.id,v:h.id,room:r.room,edge:r.edge,t0:r.forward?f.t:l-h.t,t1:r.forward?h.t:l-f.t,forward:r.forward})}}return n}var Vr=i=>({room_id:i.room,edge:i.edge,t0:i.t0,t1:i.t1});function c_(i,e){let t=new Map(i.map(a=>[a.id,a])),n=new Map;for(let a of e){let l=`${a.room}:${a.edge}`;n.set(l,[...n.get(l)??[],a.t0].sort((c,u)=>c-u))}let r=a=>{let l=t.get(a.room)?.wall_heights?.[a.edge];return Array.isArray(l)?l[(n.get(`${a.room}:${a.edge}`)??[]).indexOf(a.t0)]??null:l},o=a=>{let l=t.get(a.room),[c,u]=[l?.wall_heights?.[a.edge],l?.wall_slopes?.[a.edge]];if(!l||typeof c!="number"||typeof u!="number"||c<=0||u<=0)return null;let[d,p]=[l.points[a.edge],l.points[(a.edge+1)%l.points.length]];return{from:c,to:u,length:Math.hypot(p[0]-d[0],p[1]-d[1])}},s=a=>{let l=o(a);if(!l||l.length<1e-9){let u=r(a);return typeof u=="number"&&u>0?[u,u]:[null,null]}let c=u=>l.from+(l.to-l.from)*u/l.length;return a.forward?[c(a.t0),c(a.t1)]:[c(a.t1),c(a.t0)]};return{heightsOf(a){let[l,c]=[1/0,1/0];for(let d of a){let[p,f]=s(d),[h,_]=d===a[0]?[p,f]:[f,p];h!==null&&(l=Math.min(l,h)),_!==null&&(c=Math.min(c,_))}let u=a.map(d=>t.get(d.room)?.ceiling);if(u.every(d=>typeof d=="number"&&d>0)){let d=Math.max(...u);l===1/0&&(l=d),c===1/0&&(c=d)}return{...l<1/0?{a:l}:{},...c<1/0?{b:c}:{}}},thicknessOf(a){let l=a.map(c=>{let u=t.get(c.room)?.wall_thickness?.[c.edge];return Array.isArray(u)?u[(n.get(`${c.room}:${c.edge}`)??[]).indexOf(c.t0)]:u}).filter(c=>typeof c=="number"&&c>0);return l.length?Math.max(...l):void 0},hasNoWall:a=>a.some(l=>r(l)===0)}}function u_(i){let e=typeof i.bottom=="number"&&i.bottom>0?i.bottom:0,t=typeof i.bottom_end=="number"&&i.bottom_end>=0?i.bottom_end:e;return e>0||t>0?{bottom:[e,t]}:{}}function Hs(i){let e=t=>Math.round(t*1e6)/1e6;return i.a===void 0||i.b===void 0?i.a!==void 0?{height:e(i.a)}:i.b!==void 0?{height:e(i.b)}:{}:Math.abs(i.a-i.b)<1e-6?{height:e(i.a)}:{height:e(i.a),heightEnd:e(i.b)}}function d_(i,e,t,n,r){let o=new Map;for(let l of i){if(r.has(l))continue;let c=l.u<l.v?`${l.u}-${l.v}`:`${l.v}-${l.u}`;o.set(c,[...o.get(c)??[],l])}let s=[],a=[];for(let l of o.values()){let c=l[0],u=l.find(p=>p!==c&&p.u===c.v&&p.v===c.u&&p.room!==c.room);for(let p of l)p!==c&&p!==u&&p.room!==c.room&&n.push(`overlap:${c.room}:${p.room}`);let d=u?[c,u]:[c];if(e.hasNoWall(d)){u&&a.push([c.room,u.room]);continue}if(u){let p=e.thicknessOf(d)??t.interior;s.push({a:c.u,b:c.v,left:p/2,right:p/2,exterior:!1,roomLeft:c.room,roomRight:u.room,sources:d.map(Vr),...Hs(e.heightsOf(d))})}else s.push({a:c.u,b:c.v,left:0,right:e.thicknessOf(d)??t.exterior,exterior:!0,roomLeft:c.room,roomRight:null,sources:[Vr(c)],...Hs(e.heightsOf(d))})}return{drafts:s,open:a}}function h_(i,e){let t=o=>Be(Y(e[o.b],e[o.a])),n=i.filter(o=>!o.exterior&&!o.free),r=new Map;for(let o of n){if(r.has(o))continue;let s=[o];r.set(o,s);for(let a=0;a<s.length;a++){let l=s[a];for(let c of n){if(r.has(c))continue;(c.a===l.a||c.a===l.b||c.b===l.a||c.b===l.b)&&Math.abs(ve(t(l),t(c)))<1e-6&&(s.push(c),r.set(c,s))}}}for(let o of new Set(r.values())){let s=t(o[0]),a=new Map;for(let u of o)for(let d of[u.a,u.b])a.set(d,(a.get(d)??0)+1);let l=new Set;for(let[u,d]of a)if(d===1)for(let p of i){if(!p.exterior||p.free||p.a!==u&&p.b!==u)continue;let f=t(p);Math.abs(ve(s,f))>1e-6||l.add(ne(s,f)>0?"left":"right")}if(l.size!==1)continue;let c=[...l][0];for(let u of o){let d=u.left+u.right,p=ne(t(u),s)>0,f=c==="left"===p;[u.left,u.right]=f?[0,d]:[d,0]}}}var f_=(i,e)=>{let t=o=>Math.round(o*100),[n,r]=i[0]<e[0]||i[0]===e[0]&&i[1]<=e[1]?[i,e]:[e,i];return`w_${t(n[0])}_${t(n[1])}_${t(r[0])}_${t(r[1])}`},Us=(i,e,t,n)=>{let[r,o]=[i.points[e],i.points[(e+1)%i.points.length]],s=Be(Y(o,r)),a=(n-ne(r,t))/ne(s,t);return[r[0]+s[0]*a,r[1]+s[1]*a]};function $s(i,e,t,n,r,o){return i.filter(s=>{if(s.room!==t.id||s.edge!==n)return!1;let[a,l]=[ne(e[s.u],r.dir),ne(e[s.v],r.dir)];return Math.min(a,l)>=r.from-o&&Math.max(a,l)<=r.to+o})}function p_(i,e,t,n,r){for(let s of r)for(let a of[s.from,s.to])for(let l of[s.a,s.b])e.idOf(Us(n[l.room],l.edge,s.dir,a));let o=Qu(i,e.points,t);for(let s=0;s<6&&r.length;s++){let a=e.points.length;for(let l of r){let[c,u]=[n[l.a.room],n[l.b.room]],d=(h,_)=>$s(o,e.points,h,_,l,t).flatMap(g=>[ne(e.points[g.u],l.dir),ne(e.points[g.v],l.dir)]),[p,f]=[d(c,l.a.edge),d(u,l.b.edge)];for(let h of p)h>l.from+t&&h<l.to-t&&e.idOf(Us(u,l.b.edge,l.dir,h));for(let h of f)h>l.from+t&&h<l.to-t&&e.idOf(Us(c,l.a.edge,l.dir,h))}if(e.points.length===a)break;o=Qu(i,e.points,t)}return o}function ed(i,e,t){let[n,r]=[i.points[e],i.points[(e+1)%i.points.length]];return Math.abs(ve(Be(Y(r,n)),Y(t,n)))}function m_(i,e,t,n,r,o,s){let a=[],l=[];for(let c of i){let[u,d]=[e[c.a.room],e[c.b.room]],p=$s(t,n,u,c.a.edge,c,o).filter(h=>!s.has(h)),f=$s(t,n,d,c.b.edge,c,o).filter(h=>!s.has(h));for(let h of p){let _=[ne(n[h.u],c.dir),ne(n[h.v],c.dir)].sort((w,S)=>w-S),g=f.find(w=>{let S=[ne(n[w.u],c.dir),ne(n[w.v],c.dir)].sort((x,v)=>x-v);return!s.has(w)&&Math.abs(S[0]-_[0])<=o&&Math.abs(S[1]-_[1])<=o});if(!g)continue;if(s.add(h),s.add(g),r.hasNoWall([h,g])){l.push([h.room,g.room]);continue}let y=(ed(d,c.b.edge,n[h.u])+ed(d,c.b.edge,n[h.v]))/2;a.push({a:h.u,b:h.v,left:0,right:y,exterior:!1,between:!0,roomLeft:h.room,roomRight:g.room,sources:[Vr(h),Vr(g)],...Hs(r.heightsOf([h,g]))})}}return{drafts:a,open:l}}function Fn(i){return{exterior:i.wall_exterior,interior:i.wall_interior,...i.rooms_as_drawn?{asDrawn:!0}:{}}}function td(i,e){return Ft(i.rooms,Fn(e),i.walls??[]).walls}function Ft(i,e,t=[]){let n=e.eps??.005,r=[],o=a_(n),s=l_(i,o),a=t.filter(v=>Math.hypot(v.b[0]-v.a[0],v.b[1]-v.a[1])>.05),l=a.map(v=>[o.idOf(v.a),o.idOf(v.b)]),c=new Set;for(let v of i){let T=v.points;T.length<3||(v.wall_splits??[]).forEach((C,D)=>{if(!C||D>=T.length)return;let R=T[D],L=Y(T[(D+1)%T.length],R),M=Le(L);for(let F of C)F>n&&F<M-n&&c.add(o.idOf(st(R,je(L,F/M))))})}let u=e.asDrawn?Xu(i):[],d=p_(s,o,n,i,u),p=c_(i,d),f=new Set,h=u.length?m_(u,i,d,o.points,p,n,f):{drafts:[],open:[]},{drafts:_,open:g}=d_(d,p,e,r,f);h_(_,o.points),_.push(...h.drafts),g.push(...h.open);let y=_;a.forEach((v,T)=>{let[C,D]=l[T];if(C===D)return;let R=[(v.a[0]+v.b[0])/2,(v.a[1]+v.b[1])/2],L=i.find(F=>F.points.length>=3&&$(R,F.points))?.id??null,M=(v.thickness??e.interior)/2;y.push({free:v.id,a:C,b:D,left:M,right:M,exterior:!1,roomLeft:L,roomRight:L,sources:[],height:typeof v.height=="number"&&v.height>0?v.height:void 0,...typeof v.height=="number"&&v.height>0&&typeof v.height_end=="number"&&v.height_end>0&&Math.abs(v.height_end-v.height)>1e-6?{heightEnd:v.height_end}:{},...u_(v)})});let w=Zu(y,o.points,c),S=ju(w,o.points);return{walls:w.map((v,T)=>{let[C,D]=[o.points[v.a],o.points[v.b]],[R,L]=[S.get(`${T}:a`),S.get(`${T}:b`)],M=Ju([R.right,L.left,D,L.right,R.left,C],1e-6);return{id:f_(C,D),a:[C[0],C[1]],b:[D[0],D[1]],left:v.left,right:v.right,exterior:v.exterior,roomLeft:v.roomLeft,roomRight:v.roomRight,sources:v.sources,footprint:M,...v.free?{free:v.free}:{},...v.height!==void 0?{height:v.height}:{},...v.heightEnd!==void 0?{heightEnd:v.heightEnd}:{},...v.bottom?{bottom:v.bottom}:{},...v.between?{between:!0}:{}}}),warnings:[...new Set(r)],open:g}}function nd(i,e,t){let n=i.points[e];return st(n,je(Be(Y(i.points[(e+1)%i.points.length],n)),t))}function Vs(i,e,t){if(i.wall){let r=t.find(a=>a.id===i.wall);if(!r||Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1])<.05)return null;let o=Be(Y(r.b,r.a));return{room:{id:i.room_id,name:"",area_id:null,points:[r.a,r.b,st(r.a,[-o[1],o[0]])]},edge:0}}let n=e.find(r=>r.id===i.room_id);return n&&i.edge<n.points.length?{room:n,edge:i.edge}:null}var id=(i,e)=>ne(Y(e,i.a),Be(Y(i.b,i.a)));function Ws(i,e,t){if(!e.wall)return g_(i,t.room,t.edge,e.offset);let n=i.find(r=>r.free===e.wall);return n?{wall:n,s:id(n,nd(t.room,0,e.offset))}:null}function g_(i,e,t,n){for(let r of i)if(r.sources.some(s=>s.room_id===e.id&&s.edge===t&&n>=s.t0-1e-6&&n<=s.t1+1e-6))return{wall:r,s:id(r,nd(e,t,n))};return null}var Si=i=>i&&i!=="none"?i:null,Mi=(i,e)=>{e&&!i.includes(e)&&i.push(e)},rd=i=>new Map(i.floors.flatMap(e=>e.furniture.filter(t=>t.type==="meter").map(t=>[t.id,t])));function od(i,e){if(!i.energy.advanced||e.type!=="meter"||!e.parent_meter)return null;let t=rd(i),n=new Set([e.id]);for(let r=t.get(e.parent_meter);r;r=t.get(r.parent_meter??"")){if(n.has(r.id))return null;n.add(r.id)}return t.has(e.parent_meter)?e.parent_meter:null}function ki(i){return new Set([...rd(i).values()].filter(e=>od(i,e)).map(e=>e.id))}function Wr(i,e){return!i.energy.advanced||!e.parent_meter?null:ki(i).has(e.parent_meter)?e.parent_meter:null}function sd(i,e,t){let n=i.energy.show_unmetered?e.subMeters?.find(r=>r.id===t):void 0;return!n||n.use===null?null:{use:n.use,unmetered:n.unmetered!==null&&n.unmetered<n.use?n.unmetered:null}}function mt(i,e=t=>Si(t.power)){let t={grid:null,gridExport:null,solar:[],battery:[],charge:[],batteries:[],soc:[]};for(let n of i.floors.flatMap(r=>r.furniture)){let r=e(n),o=n.type==="meter"?od(i,n):null;if(o)(t.subMeters??=[]).push({id:n.id,parent:o,power:r,invert:!!n.meter_invert,floors:n.meter_floors??[],solar:[],batteries:[]});else if(n.type==="meter")t.grid??=r,t.gridExport??=Si(n.export);else if(n.type==="inverter")Mi(t.solar,r);else if(n.type==="home_battery"){let s=Si(n.charge);Mi(t.battery,r),Mi(t.charge,s),Mi(t.soc,Si(n.soc)),(r||s)&&t.batteries.push({power:r,charge:s})}}for(let n of t.subMeters?i.floors.flatMap(r=>r.furniture):[]){let r=n.type==="inverter"||n.type==="home_battery"?t.subMeters?.find(a=>a.id===Wr(i,n)):void 0,o=r?e(n):null;r&&n.type==="inverter"&&Mi(r.solar,o);let s=Si(n.charge);r&&n.type==="home_battery"&&(o||s)&&r.batteries.push({power:o,charge:s})}return t}function ce(i,e=!1){let t=i?Number(i.state):NaN;if(!Number.isFinite(t))return null;let n={kW:1e3,MW:1e6}[String(i.attributes.unit_of_measurement??"W")]??1;return e?-t*n:t*n}var __=(i,e)=>e.startsWith("sensor.")&&i.states[e]?.attributes.device_class==="power";function gt(i,e){if(__(i,e))return e;let t=i.entities?.[e]?.device_id;if(!t)return null;let n=Ss(i,t),r=n?It(i,e):null,o=Pr(i,t).filter(s=>s!==e);return(n?o.find(s=>r!==null&&It(i,s)===r):o[0])??null}function Ai(i,e){let{grid:t,solar:n,battery:r}=e.energy,o=new Set([t,n,r].filter(a=>!!a)),s=[];for(let a of e.floors)for(let l of a.placements){let c=gt(i,l.entity_id);!c||o.has(c)||(o.add(c),s.push({id:l.entity_id,powerEntity:c,floorId:a.id,x:l.x,z:l.z,power:Math.max(0,ce(i.states[c])??0)}))}return s}var ad=i=>{let e=i.filter(t=>t!==null);return e.length?e.reduce((t,n)=>t+n,0):null};function b_(i,e,t){let n=e.grid??t.grid,r=n?ce(i.states[n],e.grid_invert):null;if(!e.grid&&t.gridExport){let o=Math.max(0,ce(i.states[t.gridExport])??0);return Math.max(0,r??0)-o}return r}function y_(i,e,t){return e.solar?ce(i.states[e.solar],!!e.solar_invert):t.solar.length?ad(t.solar.map(n=>ce(i.states[n],!!e.solar_invert))):null}function Gr(i,e,t){return e.charge?(e.power?Math.max(0,ce(i.states[e.power])??0):0)-Math.max(0,ce(i.states[e.charge])??0):e.power?ce(i.states[e.power],t):null}function v_(i,e,t){return e.battery?ce(i.states[e.battery],e.battery_invert):ad(t.batteries.map(n=>Gr(i,n,e.battery_invert)))}function Ei(i,e,t,n=mt(e)){let r=e.energy,o=b_(i,r,n),s=y_(i,r,n),a=v_(i,r,n),l=(r.battery_soc?[r.battery_soc]:n.soc).map(h=>Number(i.states[h]?.state)).filter(Number.isFinite),c=l.length?l.reduce((h,_)=>h+_,0)/l.length:null,u=r.tariff?i.states[r.tariff]:void 0,d=Number(u?.state),p=r.consumption?ce(i.states[r.consumption]):null;p===null&&(o!==null||s!==null||a!==null)&&(p=(o??0)+Math.max(0,s??0)+(a??0)),p===null&&t.length>0&&(p=t.reduce((h,_)=>h+_.power,0));let f={grid:o,solar:s===null?null:Math.max(0,s),battery:a,soc:c,tariff:u&&Number.isFinite(d)?{value:d,unit:String(u.attributes.unit_of_measurement??"")}:null,consumption:p===null?null:Math.max(0,p)};return n.subMeters?{...f,...x_(i,n,f.consumption,r.battery_invert,t,!!r.solar_invert)}:f}function x_(i,e,t,n,r,o=!1){let s=e.subMeters??[],a=new Map;for(let f of s)for(let h of f.floors)a.has(h)||a.set(h,f.id);let l=new Set([e.grid,e.gridExport,...e.solar,...e.battery,...e.charge,...s.flatMap(f=>[f.power,...f.solar,...f.batteries.flatMap(h=>[h.power,h.charge])])]),c=f=>r.filter(h=>a.get(h.floorId)===f&&!l.has(h.powerEntity)).reduce((h,_)=>h+_.power,0),u=new Map(s.map(f=>[f.id,f.power?ce(i.states[f.power],f.invert):null])),d=s.map(f=>{let h=u.get(f.id)??null,_=f.solar.reduce((S,x)=>S+Math.max(0,ce(i.states[x],o)??0),0),g=f.batteries.reduce((S,x)=>S+(Gr(i,x,n)??0),0),y=s.filter(S=>S.parent===f.id).reduce((S,x)=>S+(u.get(x.id)??0),0),w=h===null?null:Math.max(0,h+_+g-y);return{id:f.id,parent:f.parent,power:h,solar:_,battery:g,use:w,unmetered:w===null?null:Math.max(0,w-c(f.id))}}),p=d.reduce((f,h)=>f+(h.use??0),0);return{subMeters:d,rest:t===null?null:Math.max(0,t-p)}}var qs=Math.PI/180,ud=3,dd=.1,Gs=1/6,hd=(i,e)=>[Math.sin((e+i)*qs),-Math.cos((e+i)*qs)],w_=["N","NE","E","SE","S","SW","W","NW"];function S_(i,e,t){return fd(i,e,t).map(n=>n.normal)}function fd(i,e,t){let n=[];for(let r of i.openings){if(r.room_id!==e.id||r.type==="garage")continue;let o=Vs(r,i.rooms,i.walls??[]),s=o?Ws(t,r,o):null;if(!s||!s.wall.exterior)continue;let{wall:a}=s,l=Math.hypot(a.b[0]-a.a[0],a.b[1]-a.a[1]);if(l<1e-6)continue;let c=[-(a.b[1]-a.a[1])/l,(a.b[0]-a.a[0])/l],u=a.roomLeft===e.id?c:[-c[0],-c[1]];n.push({opening:r,normal:[-u[0],-u[1]]})}return n}function M_(i,e){let t=((Math.atan2(i[0],-i[1])/qs-e)%360+360)%360;return w_[Math.round(t/45)%8]}var ld=new WeakMap;function pd(i,e){let t=ld.get(e);return t||(t=Ft(e.rooms,Fn(i.settings),e.walls??[]).walls,ld.set(e,t)),t}var cd=new WeakMap;function Ln(i,e,t,n,r=new Date){let o=`${t.id}|${r.toISOString().slice(0,10)}|${i.settings.north??0}|${n.latitude},${n.longitude},${n.zone??""}`,s=cd.get(e);s||cd.set(e,s=new Map);let a=s.get(o);if(a)return a;let l=k_(i,e,t,n,r);return s.set(o,l),l}function k_(i,e,t,n,r){let o=i.settings.north??0,s=S_(e,t,pd(i,e)),a=[...new Set(s.map(c=>M_(c,o)))];if(!s.length)return{hours:0,facing:a};let l=0;for(let c=Gs/2;c<24;c+=Gs){let u=Zt(xn(c,n.zone,r),n.latitude,n.longitude);if(u.elevation<ud)continue;let d=hd(u.azimuth,o);s.some(p=>p[0]*d[0]+p[1]*d[1]>dd)&&l++}return{hours:Math.round(l*Gs*10)/10,facing:a}}function md(i,e,t,n,r=new Date().getFullYear()){return Array.from({length:12},(o,s)=>Ln(i,e,t,n,new Date(Date.UTC(r,s,15,12))).hours)}function gd(i,e,t,n,r=new Date){let o=Zt(r,n.latitude,n.longitude);if(o.elevation<ud)return[];let s=hd(o.azimuth,i.settings.north??0);return fd(e,t,pd(i,e)).filter(a=>a.normal[0]*s[0]+a.normal[1]*s[1]>dd).map(a=>a.opening)}var _d=i=>6.112*Math.exp(17.62*i/(243.12+i));function Nn(i,e,t=4){if(i===null||e===null)return null;let n=Math.min(100,e*_d(i)/_d(i-t));return Math.round(Math.min(100,Math.max(0,(n-65)/20*100)))}function qr(i,e,t){return t!==null&&t>=70?"mould":i!==null&&i>=1e3?"co2":e!==null&&e>=65?"humidity":null}function tn(i=new Date,e=50){let t=i.getMonth(),n=t>=4&&t<=8;return e<0?!n:n}function Kr(i,e,t,n=!1){let r=[];if(i!==null){let[s,a]=n?[22,26]:[20,23],l=i<s?s-i:i>a?i-a:0;r.push(Math.max(0,100-l*15))}if(e!==null){let s=e<40?40-e:e>60?e-60:0;r.push(Math.max(0,100-s*4))}if(t!==null&&r.push(Math.max(0,Math.min(100,100-(t-800)/600*100))),!r.length)return null;let o=r.reduce((s,a)=>s+a,0)/r.length;return Math.round(Math.min(o,Math.min(...r)+30))}var A_={temperature:{deviceClass:"temperature",unit:"\xB0C",stops:[[16,[.2,.45,1]],[20,[.15,.85,.75]],[22.5,[.95,.8,.3]],[26,[1,.28,.18]]]},humidity:{deviceClass:"humidity",unit:"%",stops:[[30,[.95,.6,.2]],[45,[.3,.88,.5]],[60,[.2,.78,1]],[75,[.32,.4,.98]]]},co2:{deviceClass:"carbon_dioxide",unit:"ppm",stops:[[450,[.3,.88,.5]],[800,[.98,.84,.3]],[1200,[1,.5,.2]],[1600,[.98,.25,.25]]]},mould:{deviceClass:"",unit:"%",stops:[[0,[.3,.88,.5]],[40,[.98,.84,.3]],[70,[1,.5,.2]],[100,[.75,.2,.55]]]},comfort:{deviceClass:"",unit:"",stops:[[0,[.98,.25,.25]],[40,[1,.5,.2]],[65,[.98,.84,.3]],[85,[.3,.88,.5]],[100,[.2,.8,.7]]]},power:{deviceClass:"power",unit:"W",stops:[[0,[.25,.4,.6]],[100,[.3,.88,.5]],[500,[.98,.84,.3]],[1500,[1,.5,.2]],[3e3,[.98,.25,.25]]]},sun:{deviceClass:"",unit:"h",stops:[[0,[.22,.3,.55]],[2,[.35,.6,.85]],[4,[.98,.84,.3]],[7,[1,.62,.2]],[10,[1,.42,.25]]]}},E_={deviceClass:"temperature",unit:"\xB0C",stops:[[19,[.2,.45,1]],[22.5,[.15,.85,.75]],[25.5,[.95,.8,.3]],[29,[1,.28,.18]]]};function Xr(i,e=!1){return i==="temperature"&&e?E_:A_[i]}var T_=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t];function bd(i,e,t=!1){let{stops:n}=Xr(i,t),r=n.findIndex(([c])=>e<=c);if(r===-1)return n[n.length-1][1];if(r===0)return n[0][1];let[o,s]=n[r-1],[a,l]=n[r];return T_(s,l,(e-o)/(a-o))}function Ks(i,e,t,n){let r=null;for(let o of Xs(i,e,t,n)){let s=ce(i.states[o]);s!==null&&(r=(r??0)+Math.max(0,s))}return r}function Xs(i,e,t,n){let{grid:r,solar:o,battery:s}=e.energy,a=new Set([r,o,s].filter(Boolean)),l=new Set,c=(u,d)=>n.points.length>=3&&$([u,d],n.points);for(let u of t.placements){let d=c(u.x,u.z)?gt(i,u.entity_id):null;d&&l.add(d)}for(let u of t.furniture){if(!c(u.x,u.z))continue;let d=u.power&&u.power!=="none"?u.power:u.entity&&u.entity!=="none"?gt(i,u.entity):null;d&&l.add(d);for(let p of u.gang_entities??[]){let f=p&&p!=="none"?gt(i,p):null;f&&l.add(f)}}return[...l].filter(u=>!a.has(u))}function yd(i,e,t){let n=new Map;for(let r of e.floors)for(let o of r.rooms){if(t==="power"){let a=Ks(i,e,r,o);a!==null&&n.set(o.id,a);continue}if(t==="comfort"){let a=Kr(_e(i,r,o,"temperature"),_e(i,r,o,"humidity"),_e(i,r,o,"co2"),tn(new Date,i.config?.latitude));a!==null&&n.set(o.id,a);continue}if(t==="sun"){let{latitude:a,longitude:l,time_zone:c}=i.config??{};if(a===void 0||l===void 0||r.layer)continue;n.set(o.id,Ln(e,r,o,{latitude:a,longitude:l,zone:c}).hours);continue}let s=t==="mould"?Nn(_e(i,r,o,"temperature"),_e(i,r,o,"humidity")):_e(i,r,o,t);s!==null&&n.set(o.id,s)}return n}function vd(i,e=!1){let{stops:t}=Xr(i,e),n=t[0][0],r=t[t.length-1][0]-n;return`linear-gradient(90deg, ${t.map(([s,a])=>`rgb(${a.map(l=>Math.round(l*255)).join(",")}) ${Math.round((s-n)/r*100)}%`).join(", ")})`}function Ti(i,e=0){let t=new Date(i);return t.setHours(0,0,0,0),t.setDate(t.getDate()-e),t.getTime()}function R_(i,e,t){let n=Array.from({length:7},(u,d)=>Ti(t,6-d)),r=u=>Math.min(24,Math.max(0,(Math.min(t,u+864e5)-u)/36e5)),o=(u,d)=>{if(!u)return null;let p=(i[u]??[]).find(f=>Math.abs(new Date(f.start).getTime()-d)<3*36e5);return typeof p?.mean=="number"?p.mean:null},s=(u,d,p=1)=>{let f=u.map(h=>o(h,d)).filter(h=>h!==null);return f.length?f.reduce((h,_)=>h+_,0)*p:null},a=(u,d)=>u===null?null:Math.round(u*r(d)/1e3*10)/10,l=n.map(u=>a(s(e.solar,u),u)),c=n.map(u=>{if(e.consumption)return a(o(e.consumption,u),u);let d=[s(e.solar,u),s(e.grid?[e.grid]:[],u,e.gridInvert?-1:1),s(e.battery,u,e.batteryInvert?-1:1)];return d.every(p=>p===null)?null:a(Math.max(0,d.reduce((p,f)=>p+(f??0),0)),u)});return{days:n,solar:l,use:c}}async function xd(i,e,t=Date.now()){let n=[...new Set([...e.solar,...e.battery,e.grid,e.consumption].filter(s=>!!s))];if(!n.length)return null;let r=await i.callWS({type:"recorder/statistics_during_period",start_time:new Date(Ti(t,6)).toISOString(),end_time:new Date(t).toISOString(),statistic_ids:n,period:"day",types:["mean"],units:{power:"W"}}),o=R_(r,e,t);return o.solar.some(s=>s!==null)||o.use.some(s=>s!==null)?o:null}var C_=864e5,wd=36e5;function P_(i){let e=new Date(Ti(i));return e.setDate(1),e.getTime()}function I_(i,e,t){let n=Ti(t),[r,o,s]=[0,0,!1];for(let l of e)for(let c of i[l]??[]){if(typeof c.mean!="number")continue;let u=new Date(c.start).getTime(),d=Math.min(24,Math.max(0,(Math.min(t,u+C_)-u)/wd)),p=Math.max(0,c.mean)*d/1e3;o+=p,Math.abs(u-n)<3*wd&&(r+=p),s=!0}let a=l=>Math.round(l*100)/100;return s?{today:a(r),month:a(o)}:null}async function Sd(i,e,t=Date.now()){if(!e.length)return null;let n=await i.callWS({type:"recorder/statistics_during_period",start_time:new Date(P_(t)).toISOString(),end_time:new Date(t).toISOString(),statistic_ids:[...e],period:"day",types:["mean"],units:{power:"W"}});return I_(n,e,t)}function Md(i,e){if(!e||!Number.isFinite(e.value))return null;let t=/^\s*([^/\s]+)\s*\/\s*kWh\s*$/i.exec(e.unit);if(!t)return null;let n=/^(ct|cent|cents|c)$/i.test(t[1]),r=n||/^eur$/i.test(t[1])?"\u20AC":t[1];return{value:Math.round(i*e.value*(n?1:100))/100,currency:r}}var Ad=20,kd=new WeakMap;function D_(i){let e=i.entities??{},t=kd.get(e);if(!t){t=new Map;for(let[n,r]of Object.entries(e))r.device_id&&n.startsWith("sensor.")&&i.states[n]?.attributes.device_class==="battery"&&!t.has(r.device_id)&&t.set(r.device_id,n);kd.set(e,t)}return t}function F_(i,e){let t=i.entities?.[e]?.device_id,n=t?D_(i).get(t):void 0;if(n){let s=Number(i.states[n]?.state);if(Number.isFinite(s))return s}let r=i.states[e]?.attributes;if(!r||r.battery_level===void 0&&r.battery===void 0)return null;let o=Number(r.battery_level??r.battery);return Number.isFinite(o)?o:null}function L_(i){let e=[],t=n=>typeof n=="string"&&/^[a-z_]+\.[a-z0-9_]+$/.test(n);for(let n of i.placements)e.push({entity:n.entity_id,x:n.x,z:n.z,room:null});for(let n of i.furniture)for(let r of[n.entity,n.power])t(r)&&e.push({entity:r,x:n.x,z:n.z,room:null});for(let n of i.openings)for(let r of[n.contact,n.contact2,n.tilt,n.tilt2,n.cover,n.cover2,n.lock])t(r)&&e.push({entity:r,x:NaN,z:NaN,room:n.room_id});return e}var N_=(i,e,t)=>i.rooms.find(n=>n.points.length>=3&&$([e,t],n.points));function Ed(i,e){let t=new Set,n=[];for(let r of e.floors)for(let o of L_(r)){let s=i.entities?.[o.entity]?.device_id??o.entity;if(t.has(s))continue;let a=F_(i,o.entity);a!==null&&(t.add(s),n.push({entity:o.entity,level:a,floorId:r.id,roomId:o.room??N_(r,o.x,o.z)?.id??null}))}return n.sort((r,o)=>r.level-o.level)}var Td=i=>i.toLowerCase().replace(/[_-]+/g," ").replace(/\s+/g," ").trim(),O_=new Set(["","unknown","unavailable","not home","away"]);function z_(i,e,t){let n=Td(t);if(O_.has(n))return null;for(let r of e.floors)for(let o of r.rooms){let s=o.area_id?i.areas?.[o.area_id]?.name:void 0;if([o.name,o.area_id,s].map(l=>Td(l??"")).includes(n))return{floorId:r.id,room:o}}return null}function B_(i,e){if(!e)return null;for(let t of i.floors){let n=t.rooms.find(r=>r.id===e);if(n)return{floorId:t.id,room:n}}return null}function U_(i){let e=i.split(/\s+/).filter(Boolean);return e.length===0?"?":(e.length===1?e[0].slice(0,2):e[0][0]+e[e.length-1][0]).toUpperCase()}function H_(i,e){let[t,n]=Pt(i.points),r=e*1.15-Math.PI/2+.9;return[t+.75*Math.cos(r),n+.75*Math.sin(r)]}function Rd(i,e){let t=[],n=new Map;for(let{person:r,sensor:o,room:s}of e.presence){let a=i.states[r],l=o?i.states[o]:void 0;if(!a||a.state!=="home"&&a.state!=="on")continue;let c=(l?z_(i,e,l.state):null)??B_(e,s);if(!c)continue;let u=n.get(c.room.id)??0;n.set(c.room.id,u+1);let[d,p]=H_(c.room,u),f=String(a.attributes.friendly_name??r),h=a.attributes.entity_picture;t.push({id:r,name:f,initials:U_(f),picture:typeof h=="string"?h:null,floorId:c.floorId,roomId:c.room.id,x:d,z:p})}return t}function $_(i,e){let t=new Set;for(let n of e.rooms)for(let r of Jt(i,oe(i,n)))V(r)==="light"&&t.add(r);for(let n of e.placements)V(n.entity_id)==="light"&&t.add(n.entity_id);return[...t].filter(n=>i.states[n]?.state==="on").length}function V_(i,e,t){let n=o=>!!o&&i.states[o]?.state==="on",r=0;for(let o of e.openings){let s=t.get(o.id);if(s)if(o.type==="garage")(ht(i,s,"garage").cover??1)<.95&&r++;else if(o.type==="door")(n(s.contact)||n(s.contact2))&&r++;else{let a=ht(i,s,"window");Math.max(a.open,a.tilt,a.open2,a.tilt2)>.5&&r++}}return r}function Cd(i,e,t,n){return new Map(e.floors.map(r=>[r.id,{rooms:r.rooms.length,lightsOn:$_(i,r),open:V_(i,r,t),persons:n.filter(o=>o.floorId===r.id).length,power:r.power_entity?ce(i.states[r.power_entity]):null,temps:W_(i,r)}]))}function W_(i,e){let t=e.rooms.map(n=>_e(i,e,n,"temperature")).filter(n=>n!==null);return t.length>=2?[Math.min(...t),Math.max(...t)]:null}function Pd(i,e){let t=[e.rooms===1?E(i,"floor_rooms_one"):E(i,"floor_rooms",{n:e.rooms})];if(e.lightsOn>0&&t.push(E(i,"floor_lights",{n:e.lightsOn})),e.open>0&&t.push(E(i,"floor_open",{n:e.open})),e.persons>0&&t.push(E(i,"floor_persons",{n:e.persons})),e.temps&&i){let[n,r]=e.temps.map(o=>X(i,ze(i,o),0));t.push(n===r?`${n} ${Me(i)}`:`${n}\u2013${r} ${Me(i)}`)}return e.power!=null&&t.push(`\u26A1 ${nn(i,e.power)}`),t.join(" \xB7 ")}function nn(i,e){let t=Math.abs(e);return t>=1e3?`${X(i,e/1e3,t>=1e4?1:2)} kW`:`${Math.round(e)} W`}function Ys(i){let e=Math.max(0,Math.floor(i/6e4));return e<60?`${e} min`:`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")} h`}function Yr(i){if(i.state!=="on")return{entity:i.entity_id,on:!1};let e=i.attributes,t={entity:i.entity_id,on:!0};typeof e.brightness=="number"&&(t.brightness=e.brightness);let n=String(e.color_mode??"");return Array.isArray(e.rgb_color)&&!["color_temp","brightness","onoff"].includes(n)?t.rgb=e.rgb_color.slice(0,3):typeof e.color_temp_kelvin=="number"&&(t.kelvin=e.color_temp_kelvin),t}function Zr(i){let e=i.filter(n=>!n.on).map(n=>n.entity);return[...i.filter(n=>n.on).map(n=>({service:"turn_on",data:{entity_id:n.entity,...n.brightness!==void 0?{brightness:n.brightness}:{},...n.rgb?{rgb_color:n.rgb}:n.kelvin?{color_temp_kelvin:n.kelvin}:{}}})),...e.length?[{service:"turn_off",data:{entity_id:e}}]:[]]}function Id(i,e){let t=[...i.lights].filter(n=>n.on).sort((n,r)=>(r.brightness??255)-(n.brightness??255))[0];return e.map((n,r)=>({...i.lights[r]??t??{entity:n,on:!1},entity:n}))}var G_=i=>i.slice(0,i.indexOf(".")),q_=new Set(["switch","fan","input_boolean"]);function Ri(i){let e=[],t=new Map,n=[],r=[];for(let l of i){if(!l)continue;let c=G_(l.entity_id);c==="light"&&l.state==="on"?e.push(l):q_.has(c)&&l.state==="on"?t.set(c,[...t.get(c)??[],l.entity_id]):c==="media_player"&&l.state==="playing"?n.push(l.entity_id):c==="media_player"&&(l.state==="on"||l.state==="idle")&&r.push(l.entity_id)}let o=[],s=[];e.length&&(o.push({domain:"light",service:"turn_off",data:{entity_id:e.map(l=>l.entity_id)}}),s.push(...Zr(e.map(Yr)).map(l=>({domain:"light",service:l.service,data:l.data}))));for(let[l,c]of t)o.push({domain:l,service:"turn_off",data:{entity_id:c}}),s.push({domain:l,service:"turn_on",data:{entity_id:c}});n.length&&(o.push({domain:"media_player",service:"media_pause",data:{entity_id:n}}),s.push({domain:"media_player",service:"media_play",data:{entity_id:n}})),r.length&&(o.push({domain:"media_player",service:"turn_off",data:{entity_id:r}}),s.push({domain:"media_player",service:"turn_on",data:{entity_id:r}}));let a=e.length+[...t.values()].reduce((l,c)=>l+c.length,0)+n.length+r.length;return{off:o,undo:s,count:a}}function Dd(i){let e=new Set,t=n=>{typeof n=="string"&&/^(light|switch|fan|input_boolean|media_player)\./.test(n)&&e.add(n)};for(let n of i.placements)t(n.entity_id);for(let n of i.furniture){t(n.entity);for(let r of n.extra_lights??[])t(r)}return[...e]}var K_=/^(light|switch|cover|binary_sensor|lock|media_player|vacuum|fan|climate|lawn_mower|input_boolean|person|device_tracker|alarm_control_panel)\./;var Fd=i=>[...new Set([...i].filter(e=>K_.test(e)))].slice(0,200);function X_(i){let e=new Map;for(let[t,n]of Object.entries(i)){let r={},o=[];for(let s of n)s.a&&(r=s.a),o.push({t:Math.round((s.lu??s.lc??0)*1e3),state:s.s,attributes:r});o.sort((s,a)=>s.t-a.t),e.set(t,o)}return e}async function Ci(i,e,t,n,r=!1){if(e.length===0)return new Map;let o=await i.callWS({type:"history/history_during_period",start_time:new Date(t).toISOString(),end_time:new Date(n).toISOString(),entity_ids:e,include_start_time_state:!0,significant_changes_only:!1,minimal_response:r,no_attributes:r});return X_(o)}function Y_(i,e){let[t,n]=[0,i.length-1],r=null;for(;t<=n;){let o=t+n>>1;i[o].t<=e?(r=i[o],t=o+1):n=o-1}return r}function On(i,e,t){let n={...i.states};for(let[r,o]of e){let s=Y_(o,t);if(!s)continue;let a=i.states[r];n[r]={...a??{entity_id:r},entity_id:r,state:s.state,attributes:{...a?.attributes??{},...s.attributes}}}return{...i,states:n}}function Ld(i,e,t,n=400){let r=[];for(let s of i.values())for(let a=1;a<s.length;a++)s[a].state!==s[a-1].state&&s[a].t>=e&&s[a].t<=t&&r.push(s[a].t);if(r.sort((s,a)=>s-a),r.length<=n)return r;let o=r.length/n;return Array.from({length:n},(s,a)=>r[Math.floor(a*o)])}function Nd(i,e){let t=new Set,n=new Proxy(i.states,{get(r,o){return typeof o=="string"&&t.add(o),r[o]}});return e({...i,states:n}),[...t].filter(r=>r.includes(".")&&r in i.states)}function Od(i,e,t,n,r,o=96){let s=[],a=[];for(let l=0;l<o;l++){let c=t+(n-t)*(l+1)/o,u=r(On(i,e,c));s.push(u.solar),a.push(u.consumption)}return{solar:s,use:a}}function Pi(i,e,t,n){if(n<=0||i.length<2)return"";let r="",o=!1;return i.forEach((s,a)=>{if(s===null){o=!1;return}let l=a/(i.length-1)*e,c=t-Math.max(0,Math.min(n,s))/n*t;r+=`${o?"L":"M"}${l.toFixed(1)},${c.toFixed(1)}`,o=!0}),r}var at=fe`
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
`,Jr=fe`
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
`,Lt=fe`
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
`;function zd(i,e){let t=Math.min(1,Math.max(0,i[3]));return[0,1,2].map(n=>Math.round(i[n]*t+e[n]*(1-t)))}var jr;function Bd(i){if(jr===void 0)try{jr=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})}catch{jr=null}let e=jr;if(!e||!i||(e.clearRect(0,0,1,1),e.fillStyle="#010203",e.fillStyle=i,e.fillStyle==="#010203"&&i.replace(/\s/g,"").toLowerCase()!=="#010203"))return null;e.fillRect(0,0,1,1);let t=e.getImageData(0,0,1,1).data;return[t[0],t[1],t[2],t[3]/255]}function Z_(i,e){i.style.removeProperty("--ha-card-background");let t=getComputedStyle(i),n=(t.getPropertyValue("--ha-card-background")||t.getPropertyValue("--card-background-color")).trim(),r=Bd(n);if(!r||r[3]>=.98)return;let o=e?[17,17,17]:[250,250,250],s=Bd(t.getPropertyValue("--primary-background-color").trim()),a=s?s[3]>=.98?[s[0],s[1],s[2]]:zd(s,o):o,[l,c,u]=zd(r,a);i.style.setProperty("--ha-card-background",`rgb(${l} ${c} ${u})`)}function Qr(i,e,t){let n=`${e?.themes?.theme??""}|${e?.themes?.darkMode}`;return n===t||!i.isConnected?t:(Z_(i,e?.themes?.darkMode!==!1),n)}function eo(i){return i?.themes?.darkMode===!1?"light":"dark"}var j_=4,J_=8,Q_=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[255,95,210],[120,255,150]],zn=i=>m`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d=${Ur(i)} />
  </svg>`,to={previous:"M6 6h2v12H6zM20 6v12l-10-6z",play:"M8 5v14l11-7z",pause:"M7 5h4v14H7zM13 5h4v14h-4z",next:"M16 6h2v12h-2zM4 6v12l10-6z"},Zs=i=>m`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d=${i} /></svg>`,e0=24,t0=10,js=class extends Ae{static properties={hass:{attribute:!1},room:{attribute:!1},floor:{attribute:!1},confirmEntities:{attribute:!1},phrases:{attribute:!1},outside:{attribute:!1},_showAll:{state:!0},_said:{state:!0},_folded:{state:!0},_curve:{state:!0},_moodName:{state:!0},_undo:{state:!0},_energy:{state:!0},_sunYear:{state:!0},rooms:{attribute:!1},building:{attribute:!1}};saidTimer;memo=null;curveFor="";undoTimer;constructor(){super(),this.room=null,this.floor=null,this.phrases=null,this.outside=null,this._said=null,this._showAll=!1,this._folded=!1,this._curve=null,this._moodName=null,this._undo=null,this._energy=null,this._sunYear=!1,this.rooms=null,this.building=null}fireMoods(e,t){this.dispatchEvent(new CustomEvent("mood-change",{detail:{roomId:e.id,moods:t},bubbles:!0,composed:!0}))}runMood(e){for(let t of Zr(e))this.call("light",t.service,t.data)}renderMoods(e,t){let n=e.moods??[],r=!!this.rooms&&!!this.hass.user?.is_admin;if(!n.length&&!r)return b;let o=(this.rooms??[]).filter(l=>l.id!==e.id&&l.area_id),s=l=>oe(this.hass,l).filter(c=>c.startsWith("light.")),a=()=>{let l=(this._moodName??"").trim()||this.t("mood_new");this.fireMoods(e,[...n,{id:`mood_${Date.now().toString(36)}`,name:l,lights:t.map(Yr)}]),this._moodName=null};return m`<div class="nf-rp-moods">
      ${n.map(l=>m`<span class="nf-rp-mood">
          <button class="nf-btn" title=${this.t("mood_set")} @click=${()=>this.runMood(l.lights)}>✨ ${l.name}</button>
          ${o.length?m`<select class="nf-rp-mood-to" aria-label=${this.t("mood_carry")} title=${this.t("mood_carry")} @change=${c=>{let u=c.target,d=o.find(p=>p.id===u.value);u.value="",d&&this.runMood(Id(l,s(d)))}}>
                <option value="">→</option>
                ${o.map(c=>m`<option value=${c.id}>${c.name}</option>`)}
              </select>`:b}
          ${r?m`<button class="nf-btn nf-rp-small" aria-label=${this.t("delete")} @click=${()=>this.fireMoods(e,n.filter(c=>c.id!==l.id))}>✕</button>`:b}
        </span>`)}
      ${r?this._moodName===null?m`<button class="nf-btn nf-rp-small" title=${this.t("mood_save_hint")} @click=${()=>this._moodName=""}>＋ ${this.t("mood_save")}</button>`:m`<span class="nf-rp-mood"
            ><input type="text" maxlength="40" placeholder=${this.t("mood_new")} .value=${this._moodName} @input=${l=>this._moodName=l.target.value} @keydown=${l=>l.key==="Enter"&&a()} />
            <button class="nf-btn" @click=${a}>${this.t("mood_save")}</button></span
          >`:b}
    </div>`}async loadCurve(e){let t=Ir(this.hass,this.floor,e,"temperature"),n=t.length?t:oe(this.hass,e).filter(s=>s.startsWith("climate."));if(!n.length)return;let r=Date.now(),o=r-24*36e5;try{let s=await Ci(this.hass,n,o,r,!!t.length);if(this.room?.id!==e.id)return;let a=[];for(let l=1;l<=96;l++){let c=On(this.hass,s,o+(r-o)*l/96),u=n.map(d=>d.startsWith("climate.")?Number(c.states[d]?.attributes.current_temperature):Number(c.states[d]?.state)).filter(Number.isFinite);a.push(u.length?u.reduce((d,p)=>d+p,0)/u.length:null)}this._curve=a.some(l=>l!==null)?a:null}catch{this._curve=null}}async loadEnergy(e){if(!this.floor||!this.building)return;let t=Xs(this.hass,this.building,this.floor,e);try{let n=await Sd(this.hass,t);this.room?.id===e.id&&(this._energy=n)}catch{this._energy=null}}renderEmptyLights(e,t){if(!t.length||!this.room)return b;let n=oe(this.hass,e).map(s=>this.hass.states[s]).filter(s=>!!s&&s.entity_id.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(String(s.attributes.device_class)));if(!n.length||n.some(s=>s.state!=="off"))return b;let r=Math.max(...n.map(s=>Date.parse(String(s.last_changed??""))||0)),o=Math.floor((Date.now()-r)/6e4);return!r||o<t0?b:m`<div class="nf-rp-shade">
      <span>💡 ${this.t("empty_lights_hint",{n:t.length,min:o})}</span>
      <button class="nf-btn nf-rp-small" @click=${()=>this.call("light","turn_off",{entity_id:t.map(s=>s.entity_id)})}>${this.t("empty_lights_off")}</button>
    </div>`}renderOpenWhileHeating(e){let t=this.room;if(!t||!this.floor)return b;let n=e.filter(a=>a.attributes.hvac_action==="heating"||a.state==="heat"&&a.attributes.hvac_action===void 0);if(!n.length)return b;let r=a=>!!a&&a!=="none"&&this.hass.states[a]?.state==="on",o=this.floor.openings.filter(a=>a.room_id===t.id&&[a.contact,a.contact2,a.tilt,a.tilt2].some(r));if(!o.length)return b;let s=()=>{for(let a of n)(a.attributes.hvac_modes??[]).includes("off")?this.call("climate","set_hvac_mode",{entity_id:a.entity_id,hvac_mode:"off"}):typeof a.attributes.min_temp=="number"&&this.call("climate","set_temperature",{entity_id:a.entity_id,temperature:a.attributes.min_temp})};return m`<div class="nf-rp-shade nf-rp-open-heat">
      <span>🪟 ${this.t("open_heating_hint",{n:o.length})}</span>
      <button class="nf-btn nf-rp-small" @click=${s}>${this.t("open_heating_off")}</button>
    </div>`}renderShade(){let e=this.room,{latitude:t,longitude:n}=this.hass.config??{};if(!e||!this.floor||!this.building||t===void 0||n===void 0)return b;let r=_e(this.hass,this.floor,e,"temperature");if(r===null||r<e0)return b;let o=a=>{let l=a&&a!=="none"?this.hass.states[a]:void 0;if(!l||q(l))return!1;let c=l.attributes.current_position;return typeof c=="number"?c>30:l.state==="open"},s=[...new Set(gd(this.building,this.floor,e,{latitude:t,longitude:n}).flatMap(a=>[a.cover,a.cover2].filter(o)))];return s.length?m`<div class="nf-rp-shade">
      <span>☀ ${this.t("shade_hint",{n:s.length,temp:`${X(this.hass,ze(this.hass,r),1)} ${Me(this.hass)}`})}</span>
      <button class="nf-btn nf-rp-small" @click=${()=>this.call("cover","close_cover",{entity_id:s})}>${this.t("shade_close")}</button>
    </div>`:b}renderSunYear(){let e=this.room,{latitude:t,longitude:n}=this.hass.config??{};if(!e||!this.floor||!this.building||t===void 0||n===void 0)return b;let r={latitude:t,longitude:n};if(!Ln(this.building,this.floor,e,{...r,zone:this.hass.config?.time_zone}).facing.length)return b;let s=m`<button class="nf-rp-sun-year" aria-expanded=${this._sunYear} title=${this.t("room_sun_year_hint")} @click=${()=>this._sunYear=!this._sunYear}>
      ☀ ${this.t("room_sun_year")}
    </button>`;if(!this._sunYear)return s;let a=md(this.building,this.floor,e,r),l=Math.max(1,...a),c=Array.from({length:12},(u,d)=>new Date(2026,d,15).toLocaleDateString(this.hass.language,{month:"narrow"}));return m`${s}
      <div class="nf-rp-sun-bars" role="img" aria-label=${a.map((u,d)=>`${c[d]} ${X(this.hass,u,1)} h`).join(", ")}>
        ${a.map((u,d)=>m`<span title=${`${X(this.hass,u,1)} h`}><i style=${`height:${Math.round(u/l*100)}%`}></i><b>${c[d]}</b></span>`)}
      </div>`}renderEnergy(){let e=this._energy;if(!e||e.month<=0)return b;let t=this.building?.energy.tariff,n=t?this.hass.states[t]:void 0,r=n?{value:Number(n.state),unit:String(n.attributes.unit_of_measurement??"")}:null,o=Md(e.month,r),s=a=>`${X(this.hass,a,a<10?2:1)} kWh`;return m`<p class="nf-rp-facts nf-rp-energy" title=${this.t("room_energy_hint")}>
      ⚡ ${this.t("room_energy",{today:s(e.today),month:s(e.month)})}${o?` \xB7 ${X(this.hass,o.value,2)} ${o.currency}`:""}
    </p>`}renderCurve(){let e=this._curve;if(!e)return b;let t=e.filter(c=>c!==null),n=Math.min(...t),r=Math.max(...t),o=Math.max(1,r-n),s=e.map(c=>c===null?null:c-n+o*.1),a=Pi(s,220,36,o*1.2),l=c=>`${X(this.hass,ze(this.hass,c),1)}\xB0`;return m`<div class="nf-rp-curve" title=${this.t("room_curve_hint")}>
      <svg viewBox="0 0 220 36" preserveAspectRatio="none" aria-hidden="true">${be`<path d=${a}></path>`}</svg>
      <span>24 h · ${l(n)} – ${l(r)}</span>
    </div>`}willUpdate(e){let t=e.get("room");e.has("room")&&t?.id!==this.room?.id&&(this._folded=!1,this._undo=null),this.room&&this.hass&&this.curveFor!==this.room.id&&(this.curveFor=this.room.id,this._curve=null,this._energy=null,this.loadCurve(this.room),this.loadEnergy(this.room))}updated(e){e.has("_folded")&&this.toggleAttribute("folded",this._folded)}t(e,t){return E(this.hass,e,t)}call(e,t,n){this.hass.callService(e,t,n)}renderClean(e){let t=e.clean_entity,n=t?this.hass.states[t]:void 0;if(!t||!n)return b;let r=t.slice(0,t.indexOf(".")),o=()=>r==="script"?this.call("script","turn_on",{entity_id:t}):this.call(r,"press",{entity_id:t});return m`<div class="nf-rp-alloff"><button class="nf-btn nf-rp-small" ?disabled=${q(n)} title=${this.t("room_clean_run_hint")} @click=${o}>🧹 ${this.t("room_clean_run")}</button></div>`}allOff(e){let t=Ri(e);for(let n of t.off)this.call(n.domain,n.service,n.data);this._undo=t.undo,clearTimeout(this.undoTimer),this.undoTimer=setTimeout(()=>this._undo=null,1e4)}undoAllOff(){for(let e of this._undo??[])this.call(e.domain,e.service,e.data);this._undo=null,clearTimeout(this.undoTimer)}renderAllOff(e){if(this._undo)return m`<div class="nf-rp-alloff"><span>${this.t("all_off_done")}</span><button class="nf-btn nf-rp-small" @click=${()=>this.undoAllOff()}>↶ ${this.t("all_off_undo")}</button></div>`;let{count:t}=Ri(e);return t<2?b:m`<div class="nf-rp-alloff"><button class="nf-btn nf-rp-small" title=${this.t("all_off_hint")} @click=${()=>this.allOff(e)}>⏻ ${this.t("all_off_n",{n:t})}</button></div>`}get areaName(){return this.room?.area_id?this.hass.areas?.[this.room.area_id]?.name:void 0}placedAs(e){for(let t of this.building?.floors??[])for(let n of t.placements)if(n.entity_id===e)return n}name(e){return this.placedAs(e)?.name?.trim()||G(this.hass,e,this.areaName)}nameButton(e){return m`<button class="nf-rp-name" title=${this.t("details")} @click=${()=>Ce(this,e)}>${this.name(e)}</button>`}askFor(e){return!this.confirmEntities?.has(e)||confirm(this.t("confirm_switch",{name:this.name(e)}))}toggle(e,t,n){let r=()=>{this.confirmEntities?.has(e.entity_id)&&!confirm(this.t("confirm_switch",{name:this.name(e.entity_id)}))||n()};return m`<button
      class="nf-switch"
      role="switch"
      aria-checked=${t?"true":"false"}
      aria-label=${this.name(e.entity_id)}
      ?disabled=${q(e)}
      @click=${r}
    ></button>`}outsideRoom=null;render(){let e=!this.room&&this.outside?this.outside:null;e&&!this.outsideRoom&&(this.outsideRoom={id:"nf-outside",name:this.t("outside_area"),area_id:null,points:[],floor_material:"grass"});let t=this.room??(e?this.outsideRoom:null);if(!t||!this.hass)return b;let n=e??oe(this.hass,t),r=this.memo,{shown:o,more:s}=e?{shown:e,more:[]}:r&&r.entities===this.hass.entities&&r.floor===this.floor&&r.room===t?r:this.memo={entities:this.hass.entities,floor:this.floor,room:t,...this.floor?_u(this.hass,this.floor,t):{shown:n,more:[]}},a=Ms(this.hass,s).map(x=>x.primary),l=a.length,c=this._showAll?[...o,...a]:o,u=x=>c.filter(v=>x.includes(V(v))).map(v=>this.hass.states[v]),d=u(["light"]),p=u(["cover"]),f=u(["climate"]),h=u(["media"]),_=u(["switch","fan","lock"]),g=u(["sensor","binary"]),y=u(["scene","script"]),w=this.facts(f),S=d.filter(x=>x.state==="on");return m`<section class="nf-rp" aria-label=${t.name}>
      <header class="nf-rp-head">
        <div>
          <h2>${t.name}</h2>
          ${w.length?m`<p class="nf-rp-facts">${w.map(x=>m`<span>${x}</span>`)}</p>`:b} ${this.renderEnergy()} ${this.renderSunYear()} ${this.renderShade()}
          ${this.renderOpenWhileHeating(f)} ${this.renderEmptyLights(t,S)}
          ${this.renderCurve()}
        </div>
        <button class="nf-rp-close" aria-label=${this.t(this._folded?"panel_unfold":"panel_fold")} title=${this.t(this._folded?"panel_unfold":"panel_fold")} aria-expanded=${this._folded?"false":"true"} @click=${()=>this._folded=!this._folded}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${this._folded?be`<path d="M6 14l6-6 6 6" />`:be`<path d="M6 12h12" />`}</svg>
        </button>
        <button class="nf-rp-close" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>
      <div class="nf-rp-body" ?hidden=${this._folded}>
        ${this.renderAllOff([...d,...h,..._])}
        ${this.renderClean(t)}
        ${!t.area_id&&!e?m`<p class="nf-rp-note">${this.t("panel_no_area")}</p>`:c.length?b:m`<p class="nf-rp-note">${this.t("panel_empty")}</p>`}
        ${y.length?this.section("panel_scenes",[m`<div class="nf-rp-scenes">
                  ${y.map(x=>m`<button
                      class="nf-btn"
                      ?disabled=${q(x)}
                      @click=${()=>this.call(V(x.entity_id)==="scene"?"scene":"script","turn_on",{entity_id:x.entity_id})}
                    >
                      ${this.name(x.entity_id)}
                    </button>`)}
                </div>`]):b}
        ${d.length?this.section("panel_lights",[...d.map(x=>this.lightRow(x)),...t?[this.renderMoods(t,d)]:[]],m`${S.length<d.length?m`<button class="nf-btn nf-rp-small" @click=${()=>this.call("light","turn_on",{entity_id:d.filter(x=>!q(x)).map(x=>x.entity_id)})}>
                    ${this.t("panel_all_on")}
                  </button>`:b}${S.length?m`<button class="nf-btn nf-rp-small" @click=${()=>this.call("light","turn_off",{entity_id:S.map(x=>x.entity_id)})}>
                    ${this.t("panel_all_off")}
                  </button>`:b}`):b}
        ${p.length?this.section("panel_covers",p.map(x=>this.coverRow(x)),p.length>1&&kr(p,this.confirmEntities).length?m`<button class="nf-btn nf-rp-small" @click=${()=>this.call("cover","open_cover",{entity_id:kr(p,this.confirmEntities)})}>
                      ${this.t("panel_all_open")}</button
                    ><button class="nf-btn nf-rp-small" @click=${()=>this.call("cover","close_cover",{entity_id:kr(p,this.confirmEntities)})}>
                      ${this.t("panel_all_close")}
                    </button>`:b):b}
        ${f.length?this.section("panel_climate",f.map(x=>this.climateRow(x))):b}
        ${h.length?this.section("panel_media",h.map(x=>this.mediaRow(x))):b}
        ${_.length?this.section("panel_switches",_.map(x=>this.switchRow(x))):b}
        ${g.length?this.section("panel_sensors",g.map(x=>this.sensorRow(x))):b}
        ${Gu(this.hass)&&Wu(this.hass,this.floor,t)?this.announceSection(t):b}
        ${this.pluginSections(t,c)}
        ${l?m`<button class="nf-btn nf-rp-small nf-rp-more" @click=${()=>this._showAll=!this._showAll}>
              ${this._showAll?this.t("panel_less"):this.t("panel_more",{n:l})}
            </button>`:b}
      </div>
    </section>`}facts(e){let t=[],n=this.room;if(!n)return t;let r=(v,T)=>{let C=_e(this.hass,this.floor,n,v);if(C===null)return null;if(v==="temperature")return`${X(this.hass,ze(this.hass,C),1)} ${Me(this.hass)}`;let D=Ir(this.hass,this.floor,n,v)[0],R=this.hass.states[D]?.attributes.unit_of_measurement??T;return`${X(this.hass,C,1)} ${R}`},o=e.find(v=>typeof v.attributes.current_temperature=="number"),s=r("temperature","\xB0C");s?t.push(s):o&&n.climate?.temperature!=="none"&&t.push(`${X(this.hass,o.attributes.current_temperature,1)} ${Me(this.hass)}`);let a=r("humidity","%");a&&t.push(a);let l=this.floor&&this.building?Ks(this.hass,this.building,this.floor,n):null;l!==null&&t.push(`\u26A1 ${nn(this.hass,l)}`);let c=this.floor?this.floor.openings.filter(v=>v.room_id===n.id).flatMap(v=>[v.contact,v.contact2,v.tilt,v.tilt2]).map(v=>v&&v!=="none"?this.hass.states[v]:void 0).filter(v=>v?.state==="on").map(v=>Date.parse(String(v.last_changed??""))).filter(Number.isFinite):[];c.length&&t.push(`\u{1FA9F} ${this.t("open_since",{time:Ys(Date.now()-Math.min(...c))})}`);let u=oe(this.hass,n).map(v=>this.hass.states[v]).filter(v=>!!v&&v.entity_id.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(String(v.attributes.device_class)));if(u.length)if(u.some(v=>v.state==="on"))t.push(`\u{1F6B6} ${this.t("presence_now")}`);else{let v=Math.max(...u.map(T=>Date.parse(String(T.last_changed??""))||0));v>0&&t.push(`\u{1F6B6} ${this.t("presence_last",{time:Ys(Date.now()-v)})}`)}let d=this.building?Ed(this.hass,this.building).filter(v=>v.roomId===n.id&&v.level<Ad):[];d.length&&t.push(`\u{1FAAB} ${this.t("battery_low_n",{n:d.length,names:d.map(v=>`${this.name(v.entity)} ${Math.round(v.level)} %`).join(", ")})}`);let p=(this.building?.settings.circuits??[]).filter(v=>v.rooms.includes(n.id)).map(v=>v.name),f=this.building?.settings.room_facts_off??[];p.length&&!f.includes("circuits")&&t.push(`\u{1F50C} ${p.join(", ")}`);let{latitude:h,longitude:_,time_zone:g}=this.hass.config??{};if(this.floor&&h!==void 0&&_!==void 0&&this.building&&!f.includes("sun")){let v=Ln(this.building,this.floor,n,{latitude:h,longitude:_,zone:g});v.facing.length&&t.push(`\u2600 ${this.t("room_sun_hours",{h:X(this.hass,v.hours,1),facing:v.facing.join(", ")})}`)}let y=_e(this.hass,this.floor,n,"temperature"),w=_e(this.hass,this.floor,n,"humidity"),S=qr(_e(this.hass,this.floor,n,"co2"),w,Nn(y,w));S&&!f.includes("air")&&t.push(`\u{1F4A8} ${this.t(`air_${S}`)}`);let x=Kr(y,w,_e(this.hass,this.floor,n,"co2"),tn(new Date,this.hass.config?.latitude));return x!==null&&(y!==null||w!==null)&&!f.includes("comfort")&&t.push(`\u{1F60A} ${this.t("comfort_n",{n:x})}`),t}announceSection(e){let t=this.phrases?.length?this.phrases:[1,2,3,4,5].map(s=>this.t(`announce_phrase_${s}`)),n=this._announceVol??this.building?.settings.announce_volume??70,r=s=>{let a=s.trim();a&&(clearTimeout(this.saidTimer),this.hass.callService("nextfloor","announce",{message:a,rooms:[e.id],on_screens:!1,volume:n/100}).then(()=>this._said={text:this.t("announce_sent",{message:a}),failed:!1},l=>this._said={text:this.t("announce_failed",{error:l?.message??String(l)}),failed:!0}),this.saidTimer=setTimeout(()=>this._said=null,6e3))},o=s=>{s.preventDefault();let a=s.currentTarget.querySelector("input");r(a.value),a.value=""};return this.section("panel_announce",[m`<div class="nf-rp-scenes">${t.map(s=>m`<button class="nf-btn" @click=${()=>r(s)}>${s}</button>`)}</div>
        <div class="nf-rp-vol" style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:12px">
          <span title=${this.t("announce_volume")}>🔊 ${n}%</span>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            style="flex:1;accent-color:var(--nf-accent)"
            .value=${String(n)}
            aria-label=${this.t("announce_volume")}
            @input=${s=>{this._announceVol=Number(s.target.value),this.requestUpdate()}}
          />
        </div>
        <form class="nf-rp-say" @submit=${o}>
          <input type="text" maxlength="500" placeholder=${this.t("announce_placeholder")} aria-label=${this.t("announce_placeholder")} />
          <button class="nf-btn nf-primary" type="submit">${this.t("announce_send")}</button>
        </form>
        ${this._said?m`<p class="nf-rp-note ${this._said.failed?"nf-rp-fail":""}" role="status">${this._said.text}</p>`:b}`])}pluginSections(e,t){return Ac({hass:this.hass,room:{id:e.id,name:e.name,area_id:e.area_id??null},entities:t}).map(r=>m`<div class="nf-rp-sec nf-rp-plugin" data-plugin=${r.key}>
        <div class="nf-rp-sec-head"><h3>${r.title}</h3></div>
        ${typeof r.content=="string"?m`<p class="nf-rp-note">${r.content}</p>`:r.content}
      </div>`)}section(e,t,n=b){return m`<div class="nf-rp-sec">
      <div class="nf-rp-sec-head"><h3>${this.t(e)}</h3>${n}</div>
      ${t}
    </div>`}lightRow(e){let t=e.attributes,n=e.state==="on",r=t.supported_color_modes??[],o=r.some(f=>f!=="onoff"),s=r.includes("color_temp"),a=r.some(f=>["hs","rgb","rgbw","rgbww","xy"].includes(f)),l=typeof t.brightness=="number"?Math.round(t.brightness/255*100):100,c=t.min_color_temp_kelvin??2200,u=t.max_color_temp_kelvin??6500,d=e.entity_id,p=!!this.placedAs(d)?.simple;return m`<div class="nf-rp-row">
      <span class="nf-rp-icon ${n?"nf-rp-on":""}">${zn("light")}</span>
      ${this.nameButton(d)}
      <span class="nf-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,n,()=>this.call("light","toggle",{entity_id:d}))}
      ${n&&o&&!p?m`<label class="nf-rp-slider"
            ><span>${this.t("brightness")}</span>
            <input
              type="range"
              min="1"
              max="100"
              .value=${String(l)}
              @change=${f=>this.call("light","turn_on",{entity_id:d,brightness_pct:Number(f.target.value)})}
          /></label>`:b}
      ${n&&s&&!p?m`<label class="nf-rp-slider nf-rp-ct"
            ><span>${this.t("color_temp")}</span>
            <input
              type="range"
              min=${c}
              max=${u}
              step="50"
              .value=${String(t.color_temp_kelvin??c)}
              @change=${f=>this.call("light","turn_on",{entity_id:d,color_temp_kelvin:Number(f.target.value)})}
          /></label>`:b}
      ${n&&a&&!p?m`<div class="nf-rp-swatches" role="group" aria-label=${this.t("color")}>
            ${Q_.map(f=>m`<button
                class="nf-rp-swatch"
                style="--c: rgb(${f.join(",")})"
                aria-label="rgb(${f.join(", ")})"
                @click=${()=>this.call("light","turn_on",{entity_id:d,rgb_color:f})}
              ></button>`)}
          </div>`:b}
    </div>`}coverRow(e){let t=e.attributes,n=t.supported_features??0,r=e.entity_id,o=q(e)&&!mi(e);return m`<div class="nf-rp-row">
      <span class="nf-rp-icon">${zn("cover")}</span>
      ${this.nameButton(r)}
      <span class="nf-rp-state">${this.stateOf(e)}</span>
      <div class="nf-rp-buttons">
        <button class="nf-btn nf-rp-small" ?disabled=${o} @click=${()=>this.askFor(r)&&this.call("cover","open_cover",{entity_id:r})}>${this.t("cover_open")}</button>
        ${n&J_?m`<button class="nf-btn nf-rp-small" ?disabled=${o} @click=${()=>this.call("cover","stop_cover",{entity_id:r})}>${this.t("cover_stop")}</button>`:b}
        <button class="nf-btn nf-rp-small" ?disabled=${o} @click=${()=>this.askFor(r)&&this.call("cover","close_cover",{entity_id:r})}>${this.t("cover_close")}</button>
      </div>
      ${n&j_&&typeof t.current_position=="number"?m`<label class="nf-rp-slider"
            ><span>${this.t("position")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${o}
              .value=${String(t.current_position)}
              @change=${s=>this.call("cover","set_cover_position",{entity_id:r,position:Number(s.target.value)})}
          /></label>`:b}
      ${n&128&&typeof t.current_tilt_position=="number"?m`<label class="nf-rp-slider"
            ><span>${this.t("cover_tilt")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${o}
              .value=${String(t.current_tilt_position)}
              @change=${s=>this.call("cover","set_cover_tilt_position",{entity_id:r,tilt_position:Number(s.target.value)})}
          /></label>`:n&48?m`<div class="nf-rp-buttons">
              ${n&16?m`<button class="nf-btn nf-rp-small" ?disabled=${o} @click=${()=>this.call("cover","open_cover_tilt",{entity_id:r})}>${this.t("cover_tilt_open")}</button>`:b}
              ${n&32?m`<button class="nf-btn nf-rp-small" ?disabled=${o} @click=${()=>this.call("cover","close_cover_tilt",{entity_id:r})}>${this.t("cover_tilt_close")}</button>`:b}
            </div>`:b}
    </div>`}climateRow(e){let t=e.attributes,n=e.entity_id,r=typeof t.temperature=="number"?t.temperature:null,o=t.target_temp_step??.5,s=t.min_temp??5,a=t.max_temp??30,l=t.hvac_modes??[],c=u=>this.call("climate","set_temperature",{entity_id:n,temperature:Math.min(a,Math.max(s,Math.round(u/o)*o))});return m`<div class="nf-rp-row">
      <span class="nf-rp-icon ${t.hvac_action==="heating"?"nf-rp-on":""}">${zn("climate")}</span>
      ${this.nameButton(n)}
      <span class="nf-rp-state">${this.stateOf(e)}</span>
      ${r!==null?m`<div class="nf-rp-stepper nf-rp-wide">
            <button class="nf-btn" aria-label=${this.t("temp_down")} @click=${()=>c(r-o)}>−</button>
            <span><small>${this.t("target_temp")}</small> ${X(this.hass,r,1)} ${Me(this.hass)}</span>
            <button class="nf-btn" aria-label=${this.t("temp_up")} @click=${()=>c(r+o)}>+</button>
          </div>`:b}
      ${l.length>1?m`<div class="nf-rp-chips">
            ${l.map(u=>m`<button
                class="nf-chip"
                aria-pressed=${e.state===u}
                @click=${()=>this.call("climate","set_hvac_mode",{entity_id:n,hvac_mode:u})}
              >
                ${this.stateLabel(u)}
              </button>`)}
          </div>`:b}
    </div>`}stateOf(e,t=ye(this.hass,e)){if(this.room?.no_state?.includes(e.entity_id))return"";let n=V(e.entity_id);return e.state==="unknown"&&n!=="sensor"&&n!=="binary"?"":t}stateLabel(e){let t=`state_${e}`,n=this.t(t);return n===t?e:n}mediaRow(e){let t=e.attributes,n=e.entity_id,r=q(e)||e.state==="off",o=[t.media_title,t.media_artist].filter(s=>typeof s=="string"&&s).join(" \xB7 ");return m`<div class="nf-rp-row">
      <span class="nf-rp-icon ${e.state==="playing"?"nf-rp-on":""}">${zn("media")}</span>
      ${this.nameButton(n)}
      <span class="nf-rp-state">${this.stateOf(e,this.stateLabel(e.state))}</span>
      ${o?m`<p class="nf-rp-media nf-rp-wide">${o}</p>`:b}
      <div class="nf-rp-buttons nf-rp-wide">
        <button class="nf-btn nf-rp-small" aria-label=${this.t("previous")} ?disabled=${r} @click=${()=>this.call("media_player","media_previous_track",{entity_id:n})}>
          ${Zs(to.previous)}
        </button>
        <button class="nf-btn nf-rp-small" aria-label=${this.t("play_pause")} ?disabled=${q(e)} @click=${()=>this.call("media_player","media_play_pause",{entity_id:n})}>
          ${Zs(e.state==="playing"?to.pause:to.play)}
        </button>
        <button class="nf-btn nf-rp-small" aria-label=${this.t("next")} ?disabled=${r} @click=${()=>this.call("media_player","media_next_track",{entity_id:n})}>
          ${Zs(to.next)}
        </button>
      </div>
      ${typeof t.volume_level=="number"?m`<label class="nf-rp-slider"
            ><span>${this.t("volume")}</span>
            <input
              type="range"
              min="0"
              max="100"
              .value=${String(Math.round(t.volume_level*100))}
              @change=${s=>this.call("media_player","volume_set",{entity_id:n,volume_level:Number(s.target.value)/100})}
          /></label>`:b}
    </div>`}switchRow(e){let t=e.entity_id,n=V(t),r=t.slice(0,t.indexOf(".")),o=n==="lock"?e.state==="unlocked"||e.state==="open":pe(e),s=()=>n==="lock"?this.call("lock",o?"lock":"unlock",{entity_id:t}):this.call(r,"toggle",{entity_id:t});return m`<div class="nf-rp-row">
      <span class="nf-rp-icon ${o?"nf-rp-on":""}">${zn(n)}</span>
      ${this.nameButton(t)}
      <span class="nf-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,o,s)}
    </div>`}sensorRow(e){let t=V(e.entity_id),n=t==="binary"&&e.state==="on";return m`<div class="nf-rp-row">
      <span class="nf-rp-icon ${n?"nf-rp-on":""}">${zn(t)}</span>
      ${this.nameButton(e.entity_id)}
      <span class="nf-rp-state">${this.stateOf(e)}</span>
    </div>`}fire(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}static styles=[at,Lt,fe`
      :host {
        display: block;
        animation: nf-rp-in 0.2s cubic-bezier(0.23, 1, 0.32, 1);
      }
      @keyframes nf-rp-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host {
          animation: none;
        }
      }
      .nf-rp {
        /* the host may be pointer-events: none so the 3D view stays usable around the panel */
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        max-height: 100%;
        background: var(--nf-chrome-solid);
        border: 1px solid var(--nf-line);
        border-radius: 18px;
        box-shadow: var(--nf-shadow);
        overflow: hidden;
      }
      .nf-rp-head {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 14px 14px 10px 16px;
        border-bottom: 1px solid var(--nf-line);
      }
      .nf-rp-head > div {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font: 700 21px var(--nf-title-font);
        letter-spacing: -0.01em;
      }
      .nf-rp-facts {
        margin: 2px 0 0;
        color: var(--nf-muted);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        display: flex;
        flex-wrap: wrap;
        gap: 0 12px;
      }
      .nf-rp-facts span {
        white-space: nowrap;
      }
      @media (pointer: coarse) {
        .nf-rp-close {
          width: 40px;
          height: 40px;
        }
        .nf-rp-swatch {
          width: 36px;
          height: 36px;
        }
        .nf-rp-small {
          min-height: 36px;
        }
      }
      .nf-rp-close {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: color-mix(in srgb, var(--nf-text) 6%, transparent);
        color: var(--nf-text);
        cursor: pointer;
      }
      .nf-rp-body[hidden] {
        display: none;
      }
      .nf-rp-head:has(+ .nf-rp-body[hidden]) {
        border-bottom: none;
      }
      .nf-rp-body {
        overflow-y: auto;
        padding: 6px 14px 16px 16px;
        display: grid;
        gap: 14px;
        overscroll-behavior: contain;
      }
      .nf-rp-shade {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 4px 0;
        padding: 6px 8px;
        border-radius: 8px;
        font-size: 12px;
        background: color-mix(in srgb, var(--nf-warm) 16%, transparent);
      }
      .nf-rp-sun-year {
        border: none;
        background: none;
        color: var(--nf-muted);
        font: inherit;
        font-size: 12px;
        padding: 2px 0;
        cursor: pointer;
      }
      .nf-rp-sun-bars {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 3px;
        height: 54px;
        margin: 2px 0 6px;
      }
      .nf-rp-sun-bars span {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        gap: 2px;
      }
      .nf-rp-sun-bars i {
        display: block;
        width: 100%;
        min-height: 2px;
        border-radius: 3px 3px 0 0;
        background: var(--nf-warm);
      }
      .nf-rp-sun-bars b {
        font-size: 10px;
        font-weight: 500;
        color: var(--nf-muted);
      }
      .nf-rp-alloff {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin: 6px 0 2px;
        font-size: 13px;
        color: var(--nf-muted);
      }
      .nf-rp-note {
        color: var(--nf-muted);
        font-size: 13px;
        margin: 8px 0 0;
      }
      .nf-rp-sec-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 6px;
      }
      h3 {
        margin: 0;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--nf-muted);
      }
      .nf-rp-row {
        display: grid;
        grid-template-columns: 28px 1fr auto auto;
        align-items: center;
        gap: 6px 10px;
        padding: 9px 0;
        border-bottom: 1px solid var(--nf-line);
      }
      .nf-rp-row:last-child {
        border-bottom: none;
      }
      .nf-rp-row > :nth-child(n + 5),
      .nf-rp-row > .nf-rp-wide {
        grid-column: 2 / -1;
      }
      .nf-rp-icon {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        color: var(--nf-muted);
        background: color-mix(in srgb, var(--nf-soft) 12%, transparent);
      }
      .nf-rp-on {
        color: #2a1a00;
        background: var(--nf-warm);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.55);
      }
      .nf-rp-name {
        font: inherit;
        font-weight: 500;
        color: var(--nf-text);
        background: none;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .nf-rp-state {
        font-size: 13px;
        color: var(--nf-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        max-width: 110px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .nf-rp-row > .nf-rp-state:last-child {
        grid-column: 3 / -1;
        justify-self: end;
      }
      .nf-switch {
        position: relative;
        width: 44px;
        height: 26px;
        border-radius: 999px;
        border: none;
        background: color-mix(in srgb, var(--nf-text) 10%, transparent);
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
        transition: background-color 0.2s ease, transform 0.14s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .nf-switch:active:not(:disabled),
      .nf-rp-close:active,
      .nf-rp-swatch:active {
        transform: scale(0.95);
      }
      .nf-switch::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #e6eefc;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        transition: transform 0.22s cubic-bezier(0.23, 1, 0.32, 1);
      }
      @media (prefers-reduced-motion: reduce) {
        .nf-switch,
        .nf-switch::after {
          transition: none;
        }
        .nf-switch:active:not(:disabled),
        .nf-rp-close:active,
        .nf-rp-swatch:active {
          transform: none;
        }
      }
      .nf-switch[aria-checked="true"] {
        background: var(--nf-warm);
      }
      .nf-switch[aria-checked="true"]::after {
        transform: translateX(18px);
      }
      .nf-switch:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .nf-rp-slider {
        display: grid;
        grid-template-columns: 110px 1fr;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--nf-muted);
      }
      .nf-rp-slider input {
        width: 100%;
        accent-color: var(--nf-accent);
      }
      .nf-rp-ct input {
        accent-color: var(--nf-warm);
      }
      .nf-rp-swatches,
      .nf-rp-buttons,
      .nf-rp-chips,
      .nf-rp-say {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .nf-rp-say input {
        flex: 1;
        min-width: 0;
        font: inherit;
        font-size: 14px;
        color: var(--nf-text);
        background: var(--nf-fill);
        border: none;
        border-bottom: 1px solid var(--nf-line);
        border-radius: 10px 10px 4px 4px;
        padding: 8px 10px;
      }
      .nf-rp-fail {
        color: #ff6b7a;
      }
      .nf-rp-moods {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 6px;
      }
      .nf-rp-mood {
        display: inline-flex;
        gap: 2px;
        align-items: center;
      }
      .nf-rp-mood-to {
        width: 38px;
        font: inherit;
        background: var(--nf-bg2);
        color: var(--nf-text);
        border: 1px solid var(--nf-line);
        border-radius: 8px;
      }
      .nf-rp-mood input {
        width: 120px;
        font: inherit;
        padding: 4px 8px;
        border-radius: 8px;
        border: 1px solid var(--nf-line);
        background: var(--nf-bg2);
        color: var(--nf-text);
      }
      .nf-rp-curve {
        position: relative;
        margin-top: 4px;
        width: 220px;
        max-width: 100%;
      }
      .nf-rp-curve svg {
        display: block;
        width: 100%;
        height: 30px;
      }
      .nf-rp-curve path {
        fill: none;
        stroke: var(--nf-warm, #ff9f43);
        stroke-width: 1.5;
        vector-effect: non-scaling-stroke;
      }
      .nf-rp-curve span {
        font-size: 10.5px;
        color: var(--nf-muted);
      }
      .nf-rp-scenes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .nf-rp-swatch {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--nf-text) 20%, transparent);
        background: var(--c);
        box-shadow: 0 0 10px var(--c);
        cursor: pointer;
      }
      .nf-rp-more {
        justify-self: start;
      }
      .nf-rp-small {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 5px 10px;
        min-height: 30px;
        font-size: 13px;
      }
      .nf-rp-stepper {
        display: flex;
        align-items: center;
        gap: 10px;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      .nf-rp-stepper small {
        color: var(--nf-muted);
        font-weight: 500;
        margin-right: 4px;
      }
      .nf-rp-stepper .nf-btn {
        width: 36px;
        padding: 4px 0;
        font-size: 17px;
      }
      .nf-rp-chips .nf-chip {
        box-shadow: none;
        border: 1px solid var(--nf-line);
        min-height: 30px;
        padding: 4px 11px;
        font-size: 13px;
      }
      .nf-rp-media {
        margin: 0;
        font-size: 13px;
        color: var(--nf-muted);
      }
      button:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--nf-accent);
        outline-offset: 2px;
      }
    `]};customElements.get("nf-room-panel")||customElements.define("nf-room-panel",js);function Ud(i){return i==="light"}function Hd(i,e,t){return i==="light"||t!==e}var $d={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Vd=i=>(...e)=>({_$litDirective$:i,values:e}),no=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Ii=class extends no{constructor(e){if(super(e),this.it=b,e.type!==$d.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===b||e==null)return this._t=void 0,this.it=e;if(e===dt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ii.directiveName="unsafeHTML",Ii.resultType=1;var Wd=Vd(Ii);var Pe="",Bn=!1,Gd=(i,e)=>i.entities.length===1&&(i.entities[0].startsWith("alarm_control_panel.")||!!e?.entity&&i.entities[0]===e.entity),n0=i=>!Array.isArray(i)||i.length<3?"#ffffff":`#${i.slice(0,3).map(e=>Math.max(0,Math.min(255,Number(e)||0)).toString(16).padStart(2,"0")).join("")}`,i0=i=>{let e=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(i);return e?[parseInt(e[1],16),parseInt(e[2],16),parseInt(e[3],16)]:[255,255,255]},io=(i,e)=>{if(e.startsWith("scene."))return Pn(i,e).length>0;let t=i.states[e]?.state;return t==="on"||t==="open"||t==="opening"||t==="heat"||t==="cool"||t==="auto"||t==="armed_away"||t==="armed_home"||t==="armed_night"||t==="locked"};function r0(i,e){let t=e.split(".")[0],n=i.states[e]?.state;if(t==="alarm_control_panel")i.callService("alarm_control_panel",n==="disarmed"?"alarm_arm_away":"alarm_disarm",{entity_id:e});else if(t==="lock")i.callService("lock",n==="locked"?"unlock":"lock",{entity_id:e});else if(t==="scene"){let r=Pn(i,e);r.length?i.callService("homeassistant","turn_off",{entity_id:r}):i.callService("scene","turn_on",{entity_id:e})}else t==="script"?i.callService(t,"turn_on",{entity_id:e}):t==="button"||t==="input_button"?i.callService(t,"press",{entity_id:e}):i.callService("homeassistant","toggle",{entity_id:e})}var Js=i=>/^(light|switch|fan|input_boolean)\./.test(i),qd=fe`
  .nf-quick-dock {
    position: absolute;
    left: 50%;
    bottom: 14px;
    transform: translateX(-50%);
    z-index: 7;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    max-width: calc(100% - 140px);
    pointer-events: auto;
  }
  .nf-qd-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.16));
    background: var(--nf-surface, rgba(16, 22, 34, 0.86));
    backdrop-filter: blur(12px);
    color: var(--nf-text, #f3f5f8);
    font: 600 14px/1 inherit;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);
    transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
  }
  .nf-qd-btn:active { transform: scale(0.96); }
  .nf-qd-btn[aria-expanded="true"] { border-color: var(--nf-accent, #40b8ff); }
  .nf-qd-btn.nf-qd-on { background: color-mix(in srgb, var(--nf-accent, #40b8ff) 22%, var(--nf-surface, rgba(16, 22, 34, 0.9))); }
  .nf-quick-dock.dock-clean .nf-qd-btn {
    background: transparent;
    border-color: rgba(255, 255, 255, 0.14);
    box-shadow: none;
    backdrop-filter: none;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
  }
  .nf-quick-dock.dock-large .nf-qd-btn { min-height: 54px; padding: 0 22px; font-size: 16px; }
  .nf-quick-popup {
    position: absolute;
    left: 50%;
    bottom: 68px;
    transform: translateX(-50%);
    z-index: 8;
    width: min(420px, calc(100% - 24px));
    max-height: min(62vh, 480px);
    overflow-y: auto;
    padding: 14px;
    border-radius: 18px;
    border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.18));
    background: var(--nf-surface, rgba(16, 22, 34, 0.94));
    backdrop-filter: blur(16px);
    color: var(--nf-text, #f3f5f8);
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.42);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .nf-qp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .nf-qp-head h4 { margin: 0; font-size: 15px; }
  .nf-qp-actions { display: flex; align-items: center; gap: 6px; }
  .nf-qp-row {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .nf-qp-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .nf-qp-name { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .nf-qp-sliders { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .nf-qp-sliders input[type="range"] { flex: 1; min-width: 110px; height: 28px; accent-color: var(--nf-accent, #40b8ff); }
  .nf-qp-sliders input[type="color"] { width: 38px; height: 32px; border: none; border-radius: 8px; background: none; padding: 0; cursor: pointer; }
  .nf-qp-toggle {
    min-width: 58px;
    min-height: 34px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.08);
    color: inherit;
    font: 600 12px/1 inherit;
    cursor: pointer;
  }
  .nf-qp-toggle.on { background: var(--nf-accent, #40b8ff); color: #09131f; border-color: transparent; }
  .nf-kp-disp {
    min-height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.28);
    border: 1px solid rgba(255, 255, 255, 0.12);
    font: 700 20px/1 monospace;
    letter-spacing: 6px;
  }
  .nf-kp-disp.muted { opacity: 0.4; }
  .nf-kp-err { color: #ff6b6b; font-size: 12px; text-align: center; font-weight: 600; }
  .nf-kp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .nf-kp-key {
    min-height: 46px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.08);
    color: inherit;
    font: 600 18px/1 inherit;
    cursor: pointer;
  }
  .nf-kp-key:active { transform: scale(0.95); background: rgba(255, 255, 255, 0.16); }
  .nf-kp-actions { display: flex; gap: 8px; }
  .nf-kp-actions button {
    flex: 1;
    min-height: 42px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.1);
    color: inherit;
    font: 600 13px/1 inherit;
    cursor: pointer;
  }
  .nf-kp-actions button.primary { background: var(--nf-accent, #40b8ff); color: #09131f; border-color: transparent; }
`;function Kd(i,e,t,n,r="pill",o,s){if(!i||!e.length)return b;let a=e.find(h=>h.id===t)??null,l=(h,_)=>{let g=h.entities.filter(Js);g.length&&i.callService("homeassistant",_?"turn_on":"turn_off",{entity_id:g})},c=h=>{let _=i.states[h],g=G(i,h),y=h.split(".")[0],w=io(i,h),S=_?.attributes??{};if(y==="light"){let x=Array.isArray(S.supported_color_modes)?S.supported_color_modes:[],v=typeof S.brightness=="number"||x.some(D=>D!=="onoff"),T=x.some(D=>["rgb","hs","xy","rgbw","rgbww"].includes(D)),C=typeof S.brightness=="number"?Math.round(S.brightness/255*100):w?100:0;return m`<div class="nf-qp-row">
        <div class="nf-qp-top">
          <span class="nf-qp-name">${g}</span>
          <button class="nf-qp-toggle ${w?"on":""}" @click=${()=>{i.callService("light","toggle",{entity_id:h})}}>
            ${w?`${C}%`:E(i,"state_off")}
          </button>
        </div>
        ${v||T?m`<div class="nf-qp-sliders">
              ${v?m`<input type="range" min="0" max="100" .value=${String(C)} @change=${D=>{let R=Number(D.target.value);R<=0?i.callService("light","turn_off",{entity_id:h}):i.callService("light","turn_on",{entity_id:h,brightness_pct:R})}} />`:b}
              ${T?m`<input type="color" .value=${n0(S.rgb_color)} @change=${D=>{let R=i0(D.target.value);i.callService("light","turn_on",{entity_id:h,rgb_color:R})}} />`:b}
            </div>`:b}
      </div>`}if(y==="cover"){let x=typeof S.current_position=="number"?Math.round(S.current_position):w?100:0;return m`<div class="nf-qp-row">
        <div class="nf-qp-top">
          <span class="nf-qp-name">${g} (${x}%)</span>
          <div class="nf-qp-actions">
            <button class="nf-qp-toggle" @click=${()=>{i.callService("cover","open_cover",{entity_id:h})}}>▲</button>
            <button class="nf-qp-toggle" @click=${()=>{i.callService("cover","stop_cover",{entity_id:h})}}>■</button>
            <button class="nf-qp-toggle" @click=${()=>{i.callService("cover","close_cover",{entity_id:h})}}>▼</button>
          </div>
        </div>
        <div class="nf-qp-sliders">
          <input type="range" min="0" max="100" .value=${String(x)} @change=${v=>{i.callService("cover","set_cover_position",{entity_id:h,position:Number(v.target.value)})}} />
        </div>
      </div>`}if(y==="climate"){let x=typeof S.temperature=="number"?S.temperature:21,v=typeof S.current_temperature=="number"?`${S.current_temperature}\xB0`:"";return m`<div class="nf-qp-row">
        <div class="nf-qp-top">
          <span class="nf-qp-name">${g} ${v?`(${v})`:""}</span>
          <div class="nf-qp-actions">
            <button class="nf-qp-toggle" @click=${()=>{i.callService("climate","set_temperature",{entity_id:h,temperature:x-.5})}}>−</button>
            <span>${x}°</span>
            <button class="nf-qp-toggle" @click=${()=>{i.callService("climate","set_temperature",{entity_id:h,temperature:x+.5})}}>+</button>
          </div>
        </div>
      </div>`}if(y==="camera"){let x=typeof S.entity_picture=="string"?S.entity_picture:`/api/camera_proxy/${h}`,v=i.hassUrl?i.hassUrl(x):x;return m`<div class="nf-qp-row">
        <div class="nf-qp-top"><span class="nf-qp-name">📷 ${g}</span></div>
        <img src=${v} alt=${g} style="width:100%;border-radius:10px;max-height:180px;object-fit:cover" />
      </div>`}if(y==="scene"||y==="script"||y==="button"||y==="input_button"){let x=y==="button"||y==="input_button"?"press":"turn_on";return m`<div class="nf-qp-row">
        <div class="nf-qp-top">
          <span class="nf-qp-name">${g}</span>
          <button class="nf-qp-toggle on" @click=${()=>{i.callService(y,x,{entity_id:h})}}>▶</button>
        </div>
      </div>`}return m`<div class="nf-qp-row">
      <div class="nf-qp-top">
        <span class="nf-qp-name">${g}</span>
        <button class="nf-qp-toggle ${w?"on":""}" @click=${()=>{i.callService("homeassistant","toggle",{entity_id:h})}}>
          ${w?E(i,"state_on"):E(i,"state_off")}
        </button>
      </div>
    </div>`},u=a?Gd(a,o):!1,d=a&&!u?a.entities.filter(Js).some(h=>io(i,h)):!1,p=a&&!u?a.entities.some(Js):!1,f=h=>{let _=h.startsWith("alarm_control_panel."),g=i.states[h]?.state??"unknown",y=_?g==="disarmed":!io(i,h),w=T=>{Bn=!1,T==="C"?Pe="":T==="\u232B"?Pe=Pe.slice(0,-1):Pe.length<12&&(Pe+=T),s?.()},S=T=>{i.callService("alarm_control_panel",T,Pe?{entity_id:h,code:Pe}:{entity_id:h}),Pe="",Bn=!1,n(null)},x=()=>{if(o?.pin&&Pe!==o.pin){Bn=!0,Pe="",s?.();return}i.callService("homeassistant",y?"turn_on":"turn_off",{entity_id:h}),Pe="",Bn=!1,n(null)},v=["1","2","3","4","5","6","7","8","9","C","0","\u232B"];return m`
      <div class="nf-kp-disp ${Pe?"":"muted"}">${Pe?"\u2022".repeat(Pe.length):"\u2022\u2022\u2022\u2022"}</div>
      ${Bn?m`<div class="nf-kp-err">${E(i,"alarm_wrong_pin")}</div>`:b}
      <div class="nf-kp-grid">
        ${v.map(T=>m`<button class="nf-kp-key" @click=${()=>w(T)}>${T}</button>`)}
      </div>
      <div class="nf-kp-actions">
        ${_?y?m`
                <button class="primary" @click=${()=>S("alarm_arm_away")}>${E(i,"alarm_arm_away")}</button>
                <button @click=${()=>S("alarm_arm_home")}>${E(i,"alarm_arm_home")}</button>
              `:m`<button class="primary" @click=${()=>S("alarm_disarm")}>${E(i,"alarm_disarm")}</button>`:m`<button class="primary" @click=${x}>${y?E(i,"alarm_arm_away"):E(i,"alarm_disarm")}</button>`}
      </div>
    `};return m`
    ${a?m`<div class="nf-quick-popup" @pointerdown=${h=>h.stopPropagation()}>
          <div class="nf-qp-head">
            <h4>${a.label}</h4>
            <div class="nf-qp-actions">
              ${p?m`<button class="nf-qp-toggle ${d?"on":""}" @click=${()=>l(a,!d)}>${d?E(i,"state_off"):E(i,"state_on")}</button>`:b}
              <button class="nf-qp-toggle" @click=${()=>n(null)}>✕</button>
            </div>
          </div>
          ${u?f(a.entities[0]):a.entities.map(c)}
        </div>`:b}
    <div class="nf-quick-dock dock-${r}" @pointerdown=${h=>h.stopPropagation()}>
      ${e.map(h=>{let _=h.entities.some(S=>io(i,S)),g=Gd(h,o),y=h.entities.length===1&&!g,w=h.icon?(h.icon.includes(":")?h.icon:`mdi:${h.icon}`).replace(/[^a-z0-9:-]/gi,""):"";return m`<button
          class="nf-qd-btn ${_?"nf-qd-on":""}"
          aria-expanded=${y?b:t===h.id}
          @click=${()=>{y?r0(i,h.entities[0]):(Pe="",Bn=!1,n(t===h.id?null:h.id))}}
        >
          ${w?Wd(`<ha-icon icon="${w}"></ha-icon>`):b}
          <span>${h.label}</span>
        </button>`})}
    </div>
  `}function $e(i,e){return e&&i.states[e]?e:Object.keys(i.states).filter(t=>t.startsWith("weather.")).sort()[0]??null}var o0={"clear-night":"\u{1F319}",cloudy:"\u2601\uFE0F",exceptional:"\u26A0\uFE0F",fog:"\u{1F32B}\uFE0F",hail:"\u{1F328}\uFE0F",lightning:"\u26A1","lightning-rainy":"\u26C8\uFE0F",partlycloudy:"\u26C5",pouring:"\u{1F327}\uFE0F",rainy:"\u{1F326}\uFE0F",snowy:"\u2744\uFE0F","snowy-rainy":"\u{1F328}\uFE0F",sunny:"\u2600\uFE0F",windy:"\u{1F4A8}","windy-variant":"\u{1F4A8}"},Xd=fe`
  .nf-tablet-side {
    position: absolute;
    top: 56px;
    bottom: 72px;
    width: 225px;
    z-index: 6;
    display: flex;
    flex-direction: column;
    gap: 10px;
    pointer-events: auto;
    overflow-y: auto;
  }
  .nf-tablet-side.left { left: 16px; }
  .nf-tablet-side.right { right: 16px; }
  .nf-tablet-side.below-forecast { top: 132px; }
  .nf-ts-card {
    padding: 12px 14px;
    border-radius: 16px;
    border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.14));
    background: var(--nf-surface, rgba(16, 22, 34, 0.82));
    backdrop-filter: blur(14px);
    color: var(--nf-text, #f3f5f8);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  }
  .nf-tablet-side.style-clean .nf-ts-card {
    background: transparent;
    border: none;
    backdrop-filter: none;
    box-shadow: none;
    padding: 4px 2px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
  }
  .nf-tablet-side.style-minimal .nf-ts-card {
    background: rgba(16, 22, 34, 0.28);
    border: none;
    border-left: 2px solid var(--nf-accent, #40b8ff);
    border-radius: 8px;
    backdrop-filter: blur(6px);
    box-shadow: none;
  }
  .nf-ts-time { font-size: 32px; font-weight: 700; line-height: 1.02; letter-spacing: -0.02em; }
  .nf-ts-time.size-large { font-size: 46px; }
  .nf-ts-time.size-xl { font-size: 62px; }
  .nf-ts-date { font-size: 13px; opacity: 0.82; margin-top: 4px; text-transform: capitalize; }
  .nf-ts-weather { display: flex; align-items: center; gap: 10px; }
  .nf-ts-wicon { font-size: 28px; line-height: 1; }
  .nf-ts-wtemp { font-size: 20px; font-weight: 700; }
  .nf-ts-wcond { font-size: 12px; opacity: 0.78; }
  .nf-ts-list { display: grid; gap: 7px; font-size: 13px; }
  .nf-ts-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .nf-ts-val { font-weight: 600; opacity: 0.92; }
  .nf-ts-pills { display: flex; flex-wrap: wrap; gap: 6px; }
  .nf-ts-pill { font-size: 12px; padding: 3px 9px; border-radius: 999px; background: rgba(255, 255, 255, 0.1); }
  .nf-ts-price-bars { display: flex; align-items: flex-end; gap: 2px; height: 28px; margin-top: 6px; }
  .nf-ts-price-bars span { flex: 1; border-radius: 2px 2px 0 0; min-height: 3px; opacity: 0.55; }
  .nf-ts-price-bars span.now { opacity: 1; box-shadow: 0 0 6px currentColor; }
  .nf-ts-app-done { color: #52e088; font-weight: 700; }
  @media (max-width: 720px) {
    .nf-tablet-side { display: none; }
  }
`;function Yd(i,e,t,n=!1){let r=t?.sidebar??"off";if(!i||!e||r==="off")return b;let o=t?.sidebar_clock!==!1,s=t?.sidebar_weather!==!1,a=t?.sidebar_summary!==!1,l=t?.sidebar_people!==!1,c=t?.sidebar_energy!==!1,u=t?.sidebar_media!==!1,d=t?.sidebar_appliances!==!1,p=t?.price_entity?i.states[t.price_entity]:void 0;if(!o&&!s&&!a&&!l&&!c&&!u&&!d&&!p)return b;let f=i.language||"en",h=new Date,_=t?.clock_seconds?{hour:"2-digit",minute:"2-digit",second:"2-digit"}:{hour:"2-digit",minute:"2-digit"},g=h.toLocaleTimeString(f,_),y=h.toLocaleDateString(f,{weekday:"long",day:"numeric",month:"short"}),w=t?.clock_size??"normal",S=t?.clock_color&&/^#[0-9a-f]{6}$/i.test(t.clock_color)?`color:${t.clock_color}`:"",x=`style-${t?.sidebar_style??"card"}`,v=$e(i,e.settings.weather_entity),T=v?i.states[v]:void 0,C=T?.attributes.temperature,D=i.config?.unit_system?.temperature??"\xB0C",R=Object.values(i.states),L=new Set;for(let B of e.floors){for(let J of B.placements)J.entity_id.startsWith("light.")&&L.add(J.entity_id);for(let J of B.furniture)J.entity?.startsWith("light.")&&L.add(J.entity)}let M=B=>B.entity_id.startsWith("light.")&&B.state==="on"&&!Array.isArray(B.attributes.entity_id)&&!i.entities?.[B.entity_id]?.hidden,F=L.size>0?[...L].filter(B=>i.states[B]&&M(i.states[B])).length:R.filter(M).length,W=R.filter(B=>B.entity_id.startsWith("binary_sensor.")&&B.state==="on"&&["door","window","garage_door","opening"].includes(String(B.attributes.device_class??""))).length,I=R.find(B=>B.entity_id.startsWith("alarm_control_panel.")),H=e.floors.flatMap(B=>B.rooms.map(J=>J.climate?.temperature).filter(J=>!!J&&J!=="none")).map(B=>Number(i.states[B]?.state)).filter(B=>Number.isFinite(B)),ee=H.length?(H.reduce((B,J)=>B+J,0)/H.length).toFixed(1):null,O=e.settings.status_entities??[],Z=l?R.filter(B=>B.entity_id.startsWith("person.")&&B.state==="home"):[],ae=u?R.find(B=>B.entity_id.startsWith("media_player.")&&B.state==="playing"):void 0,N=e.energy.grid?i.states[e.energy.grid]:void 0,te=e.energy.solar?i.states[e.energy.solar]:void 0,Oe=e.energy.battery_soc?i.states[e.energy.battery_soc]:void 0,U=c&&(N||te||Oe),le=[],A="#52e088";if(p){let B=Number(p.state),J=Array.isArray(p.attributes.today)?p.attributes.today.map(Number).filter(Number.isFinite):Array.isArray(p.attributes.raw_today)?p.attributes.raw_today.map(se=>Number(se?.value)).filter(Number.isFinite):[];if(J.length>=6){let se=Math.min(...J),Wt=Math.max(...J),Tt=Math.max(.001,Wt-se),Gt=h.getHours(),_n=bn=>{let or=(bn-se)/Tt;return or<.35?"#52e088":or<.72?"#f5c249":"#ff6b6b"};Number.isFinite(B)&&(A=_n(B)),le=J.slice(0,24).map((bn,or)=>({pct:Math.max(12,Math.round((bn-se)/Tt*100)),color:_n(bn),now:or===Gt}))}else Number.isFinite(B)&&(A=B<.8?"#52e088":B<2?"#f5c249":"#ff6b6b")}let P={washer:"\u{1FAE7}",dryer:"\u{1F300}",dishwasher:"\u{1F37D}\uFE0F"},ke=[];if(d){let B=new Set;for(let J of e.floors)for(let se of J.furniture){if(!se.entity||B.has(se.entity)||!(se.type in P))continue;B.add(se.entity);let Wt=i.states[se.entity];if(!Wt)continue;let Tt=Wt.state.toLowerCase(),Gt=wi(i,pt(i,se.entity)),_n=/finish|done|complete|klar|fertig/.test(Tt),bn=Gt!==null&&Gt>0||/run|wash|dry|spin|rinse|active|on/.test(Tt);(_n||bn)&&ke.push({name:se.name||G(i,se.entity),icon:P[se.type],text:_n?E(i,"appliance_done"):Gt!==null&&Gt>0?Or(Gt):Wt.state,done:_n})}}return m`<aside class="nf-tablet-side ${r} ${x} ${n&&r==="right"?"below-forecast":""}" @pointerdown=${B=>B.stopPropagation()}>
    ${o?m`<div class="nf-ts-card">
          <div class="nf-ts-time size-${w}" style=${S}>${g}</div>
          <div class="nf-ts-date">${y}</div>
        </div>`:b}
    ${s&&T?m`<div class="nf-ts-card nf-ts-weather">
          <span class="nf-ts-wicon">${o0[T.state]??"\u{1F324}\uFE0F"}</span>
          <div>
            <div class="nf-ts-wtemp">${typeof C=="number"?`${C}${D}`:T.state}</div>
            <div class="nf-ts-wcond">${T.state}</div>
          </div>
        </div>`:b}
    ${a?m`<div class="nf-ts-card nf-ts-list">
          <div class="nf-ts-row"><span>💡 ${E(i,"tablet_lights_on")}</span><span class="nf-ts-val">${F}</span></div>
          <div class="nf-ts-row"><span>🚪 ${E(i,"tablet_openings")}</span><span class="nf-ts-val">${W}</span></div>
          ${ee?m`<div class="nf-ts-row"><span>🌡️ ${E(i,"tablet_indoor")}</span><span class="nf-ts-val">${ee}${D}</span></div>`:b}
          ${I?m`<div class="nf-ts-row"><span>🛡️ ${G(i,I.entity_id)}</span><span class="nf-ts-val">${I.state}</span></div>`:b}
          ${O.map(B=>{let J=i.states[B];if(!J)return b;let se=typeof J.attributes.unit_of_measurement=="string"?` ${J.attributes.unit_of_measurement}`:"";return m`<div class="nf-ts-row"><span>${e.settings.status_names?.[B]||G(i,B)}</span><span class="nf-ts-val">${J.state}${se}</span></div>`})}
        </div>`:b}
    ${U?m`<div class="nf-ts-card nf-ts-list">
          ${N?m`<div class="nf-ts-row"><span>⚡ ${E(i,"tablet_power")}</span><span class="nf-ts-val">${N.state} ${N.attributes.unit_of_measurement??"W"}</span></div>`:b}
          ${te?m`<div class="nf-ts-row"><span>☀️ ${E(i,"tablet_solar")}</span><span class="nf-ts-val">${te.state} ${te.attributes.unit_of_measurement??"W"}</span></div>`:b}
          ${Oe?m`<div class="nf-ts-row"><span>🔋 ${E(i,"tablet_battery")}</span><span class="nf-ts-val">${Oe.state}%</span></div>`:b}
        </div>`:b}
    ${p?m`<div class="nf-ts-card">
          <div class="nf-ts-row">
            <span>⚡ ${E(i,"tablet_price")}</span>
            <span class="nf-ts-val" style="color:${A}">${p.state} ${typeof p.attributes.unit_of_measurement=="string"?p.attributes.unit_of_measurement:""}</span>
          </div>
          ${le.length?m`<div class="nf-ts-price-bars">
                ${le.map(B=>m`<span class=${B.now?"now":""} style="height:${B.pct}%;background:${B.color};color:${B.color}"></span>`)}
              </div>`:b}
        </div>`:b}
    ${ke.length?m`<div class="nf-ts-card nf-ts-list">
          ${ke.map(B=>m`<div class="nf-ts-row"><span>${B.icon} ${B.name}</span><span class="nf-ts-val ${B.done?"nf-ts-app-done":""}">${B.text}</span></div>`)}
        </div>`:b}
    ${Z.length?m`<div class="nf-ts-card nf-ts-pills">
          ${Z.map(B=>m`<span class="nf-ts-pill">🏠 ${G(i,B.entity_id)}</span>`)}
        </div>`:b}
    ${ae?m`<div class="nf-ts-card nf-ts-list">
          <div class="nf-ts-row">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎵 ${String(ae.attributes.media_title||G(i,ae.entity_id))}</span>
            <span>
              <button class="nf-ts-pill" style="border:none;color:inherit;cursor:pointer" @click=${()=>{i.callService("media_player","media_play_pause",{entity_id:ae.entity_id})}}>⏯</button>
              <button class="nf-ts-pill" style="border:none;color:inherit;cursor:pointer" @click=${()=>{i.callService("media_player","media_next_track",{entity_id:ae.entity_id})}}>⏭</button>
            </span>
          </div>
          ${ae.attributes.media_artist?m`<div style="font-size:11px;opacity:0.72;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${String(ae.attributes.media_artist)}</div>`:b}
        </div>`:b}
  </aside>`}var Zd="nextfloor.camViews";function jd(){try{let i=localStorage.getItem(Zd);if(!i)return[];let e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>t&&typeof t.id=="string"&&typeof t.name=="string"&&t.view):[]}catch{return[]}}function Qs(i){try{localStorage.setItem(Zd,JSON.stringify(i.slice(0,8)))}catch{}}var Jd=fe`
  .nf-pip-cam {
    position: absolute;
    left: 16px;
    top: 64px;
    z-index: 14;
    width: min(340px, calc(100% - 32px));
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.2));
    background: var(--nf-surface, rgba(14, 20, 30, 0.94));
    backdrop-filter: blur(14px);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
    color: var(--nf-text, #f3f5f8);
    pointer-events: auto;
  }
  .nf-pip-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 12px;
    font: 600 13px/1 inherit;
  }
  .nf-pip-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ff4d4f;
    margin-right: 6px;
    box-shadow: 0 0 8px #ff4d4f;
  }
  .nf-pip-close {
    border: none;
    background: rgba(255, 255, 255, 0.12);
    color: inherit;
    border-radius: 999px;
    width: 26px;
    height: 26px;
    cursor: pointer;
  }
  .nf-pip-cam img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    cursor: pointer;
  }
  .nf-screensaver {
    position: absolute;
    inset: 0;
    z-index: 25;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: rgba(6, 10, 18, 0.78);
    backdrop-filter: blur(6px);
    color: #f3f6fa;
    cursor: pointer;
    pointer-events: auto;
    user-select: none;
  }
  .nf-ss-time {
    font: 700 clamp(56px, 14vmin, 132px)/1 inherit;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
    text-shadow: 0 6px 28px rgba(0, 0, 0, 0.6);
  }
  .nf-ss-date {
    font: 500 clamp(16px, 2.8vmin, 26px)/1.2 inherit;
    opacity: 0.78;
    text-transform: capitalize;
  }
  .nf-ss-weather {
    margin-top: 8px;
    font: 600 clamp(16px, 2.5vmin, 22px)/1.2 inherit;
    opacity: 0.88;
  }
  .nf-cam-views {
    position: absolute;
    /* beside the round buttons at the bottom left (the star, search, eye, lock, walk), not over them */
    left: 236px;
    bottom: 22px;
    z-index: 6;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    max-width: min(360px, calc(100% - 260px));
    pointer-events: auto;
  }
  @media (max-width: 620px) {
    .nf-cam-views {
      left: 14px;
      bottom: 150px;
      max-width: calc(100% - 28px);
    }
  }
  .nf-cam-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 11px;
    border-radius: 999px;
    border: 1px solid var(--nf-line, rgba(255, 255, 255, 0.16));
    background: var(--nf-surface, rgba(16, 22, 34, 0.82));
    backdrop-filter: blur(10px);
    color: var(--nf-text, #f3f5f8);
    font: 600 12px/1 inherit;
    cursor: pointer;
  }
  .nf-cam-pill:hover { border-color: var(--nf-accent, #40b8ff); }
  .nf-cam-del {
    margin-left: 2px;
    opacity: 0.55;
    font-size: 11px;
  }
  .nf-cam-del:hover { opacity: 1; color: #ff6b6b; }
`;function Qd(i,e,t,n,r){if(!i||!e||!i.states[e])return b;let o=i.states[e],s=typeof o.attributes.entity_picture=="string"?o.attributes.entity_picture:`/api/camera_proxy/${e}`,a=s.includes("?")?"&":"?",l=`${i.hassUrl?i.hassUrl(s):s}${a}_t=${t}`;return m`<div class="nf-pip-cam" @pointerdown=${c=>c.stopPropagation()}>
    <div class="nf-pip-head">
      <span><span class="nf-pip-dot"></span>${G(i,e)}</span>
      <button class="nf-pip-close" @click=${n} aria-label=${E(i,"close")}>✕</button>
    </div>
    <img src=${l} alt=${G(i,e)} @click=${()=>r(e)} />
  </div>`}function eh(i,e,t,n){if(!i)return b;let r=i.language||"en",o=new Date,s=t?.clock_seconds?{hour:"2-digit",minute:"2-digit",second:"2-digit"}:{hour:"2-digit",minute:"2-digit"},a=$e(i,e?.settings.weather_entity),l=a?i.states[a]:void 0,c=l?.attributes.temperature,u=i.config?.unit_system?.temperature??"\xB0C",d=t?.clock_color&&/^#[0-9a-f]{6}$/i.test(t.clock_color)?`color:${t.clock_color}`:"";return m`<div
    class="nf-screensaver"
    @pointerdown=${p=>{p.stopPropagation(),p.preventDefault(),n()}}
  >
    <div class="nf-ss-time" style=${d}>${o.toLocaleTimeString(r,s)}</div>
    <div class="nf-ss-date">${o.toLocaleDateString(r,{weekday:"long",day:"numeric",month:"long"})}</div>
    ${l?m`<div class="nf-ss-weather">${typeof c=="number"?`${c}${u}`:""} · ${l.state}</div>`:b}
  </div>`}function th(i,e,t,n,r,o){return!i||!e.length&&!t?b:m`<div class="nf-cam-views" @pointerdown=${s=>s.stopPropagation()}>
    ${e.map(s=>m`<button class="nf-cam-pill" @click=${()=>n(s)}>
        <span>🎥 ${s.name}</span>
        ${t?m`<span
              class="nf-cam-del"
              title=${E(i,"close")}
              @click=${a=>{a.stopPropagation(),o(s.id)}}
            >×</span>`:b}
      </button>`)}
    ${t&&e.length<8?m`<button class="nf-cam-pill" title=${E(i,"cam_bookmark_add")} @click=${r}>+ 🎥</button>`:b}
  </div>`}function nh(i){if(!i)return"";let e=Math.min(.8,Math.max(0,i.dim??.35)),t=i.image&&/^(https:\/\/|\/local\/|\/api\/)[^"'()\\\s]+$/.test(i.image)?i.image:null,n=i.color&&/^#[0-9a-f]{6}$/i.test(i.color)?i.color:null;return t?`;background:linear-gradient(rgba(0,0,0,${e}),rgba(0,0,0,${e})),center / cover no-repeat url("${t}")${n?` ${n}`:""}`:n?`;background:${n}`:""}function Ue(i,e){if(!fs(e))return E(i,`furn_${e}`);let t=re(e);return t?s0(t,e,i?.language??navigator.language):E(i,"pack_missing_item")}function s0(i,e,t){return i.name[t.split("-")[0]]??Cu(t,e)??Fc(i,t)}var a0=[[/spotify/i,[30,215,96]],[/netflix/i,[229,9,20]],[/youtube/i,[255,0,51]],[/prime|amazon/i,[0,168,225]],[/disney/i,[17,60,207]],[/apple ?music|itunes/i,[250,45,72]],[/apple ?tv/i,[200,200,210]],[/plex/i,[229,160,13]],[/tidal/i,[0,255,255]],[/deezer/i,[162,56,255]],[/radio|tunein/i,[255,140,60]]],ih=[34,211,238];function Un(i){return i?a0.find(([e])=>e.test(i))?.[1]??ih:ih}function ea(i){if(i.state==="playing"||i.state==="paused")return!0;let e=t=>typeof i.attributes[t]=="string"&&i.attributes[t]!=="";return i.state==="on"&&(e("media_title")||e("media_channel")||e("source")||e("app_name"))}var ta=i=>i.state==="playing"||i.state==="on"&&ea(i);function rh(i,e){let t=[],n=new Set;for(let r of e){if(!r.entity.startsWith("media_player.")||n.has(r.entity))continue;n.add(r.entity);let o=i.states[r.entity];if(!o)continue;let s=o.attributes,a=u=>typeof s[u]=="string"?s[u]:"",l=a("app_name")||a("source")||a("app_id")||null,c=typeof s.volume_level=="number"?s.volume_level:null;t.push({entity:r.entity,name:r.name,at:r.at,playing:ta(o),title:a("media_title")||a("media_channel")||l||"",artist:a("media_artist")||a("media_album_name")||a("media_series_title"),picture:a("entity_picture")||null,volume:c,color:Un(l),app:l,group:Array.isArray(s.group_members)?s.group_members.filter(u=>typeof u=="string"&&u!==r.entity):[],rings:r.rings??1})}return t}var l0=32;function oh(i,e){let n=i.floors.find(r=>r.id===e.floorId)?.rooms.find(r=>r.points.length>=3&&$([e.x,e.z],r.points));return n&&n.points.length<=l0?n.points:void 0}function sh(i){let e=new Map(i.filter(r=>r.playing).map(r=>[r.entity,r])),t=[],n=new Set;for(let r of e.values())for(let o of r.group){let s=e.get(o),a=[r.entity,o].sort().join("|");s&&!n.has(a)&&(n.add(a),t.push([r,s]))}return t}var c0=["off","standby","unavailable","unknown"],u0=["unavailable","unknown",""];function Di(i,e,t,n,r=o=>!!i.states[o]){let o=pt(i,e).filter(s=>s.startsWith(`${t}.`)&&r(s));for(let s of n){let a=o.find(l=>i.entities?.[l]?.translation_key===s)??o.find(l=>!i.entities?.[l]?.translation_key&&l.includes(s));if(a)return a}return null}var d0=(i,e)=>Di(i,e,"sensor",["now_playing"]),ro=(i,e)=>{let t=i.states[e]?.attributes.entity_picture;return typeof t=="string"&&t?t:null},h0=(i,e)=>Di(i,e,"image",["titled_hero_art","now_playing"],t=>ro(i,t)!==null),ah=["gamerpic","avatar"],f0=(i,e)=>Di(i,e,"image",ah,t=>ro(i,t)!==null);function p0(i,e){let t=e?i.states[e]?.attributes:void 0,n=a=>typeof a=="string"&&a.trim()&&a!=="None"?a.trim():null,r=n(t?.achievements),o=n(t?.gamerscore),s=[r,o&&`${o} G`].filter(Boolean);return s.length?s.join(" \xB7 "):null}function m0(i,e){let t=Date.parse(i.states[e]?.last_changed??"");return Number.isFinite(t)?t:null}function Hn(i,e){if(!e.screen_device)return!0;let t=i.states[e.screen_device];return!!t&&!c0.includes(t.state)}function g0(i,e){let t=i.entities?.[e]?.device_id,n=t?i.devices?.[t]:void 0;return n?.name_by_user||n?.name||""}function na(i,e){let t=(e.screen_sources??[]).find(a=>i.states[a]?.state==="on");if(!t)return null;let n=d0(i,t),r=n?i.states[n].state:"",o=h0(i,t),s=f0(i,t);return{title:u0.includes(r)?"":r,picture:o?ro(i,o):null,player:g0(i,t),avatar:s?ro(i,s):null,since:m0(i,t),achievements:p0(i,n)}}function lh(i,e,t,n){let r=Hn(i,e)?na(i,e):null;return r&&{entity:e.id,name:t,at:n,playing:!0,title:r.title,artist:r.player,picture:r.picture,volume:null,color:Un(null),app:null,group:[],rings:e.sound_rings??1,game:{avatar:r.avatar,since:r.since,achievements:r.achievements}}}function ch(i,e){let t=()=>!0,n=r=>[Di(i,r,"sensor",["now_playing"],t),...["titled_hero_art","now_playing",...ah].map(o=>Di(i,r,"image",[o],t))];return[e.screen_device,...(e.screen_sources??[]).flatMap(r=>[r,...n(r)])]}var _0=3;function uh(i,e,t){let n=[];for(let r of e.floors)for(let o of r.furniture){if(!o.type.endsWith(":sprinkler"))continue;let s=t?.get(o.id)?.entity??null;!s||!pe(i.states[s])||n.push({id:o.id,at:{floorId:r.id,x:o.x,y:Se(r,o)+o.h,z:o.z},reach:Math.min(15,Math.max(.5,o.spray??_0))})}return n}var oo=i=>i&&i!=="none"?i:null,dh=i=>Math.min(1,Math.max(0,i));function hh(i,e){let t=new Map;for(let n of e.settings.roof?.windows??[]){let r=ht(i,{cover:oo(n.cover),contact:oo(n.contact),tilt:oo(n.tilt)},"window"),o=oo(n.window),s=o?i.states[o]:void 0,a=r.open;if(s&&!q(s)){let l=s.attributes.current_position;a=typeof l=="number"?dh(l/100):s.state==="open"||s.state==="opening"?1:0}t.set(n.id,{open:a,tilt:r.tilt,cover:r.cover??0})}return t}function b0(i,e){let t=r=>Math.hypot(r.x-e.x,r.z-e.z);return i.placements.filter(r=>r.entity_id.startsWith("media_player.")&&t(r)<Math.max(2,e.w)).sort((r,o)=>t(r)-t(o))[0]?.entity_id??null}var Nt=(i,e)=>typeof i[e]=="string"?i[e]:"";function fh(i,e,t){let n=[];for(let r of e.floors)for(let o of r.furniture){if(!vi(o.type)||!Hn(i,o))continue;let s=na(i,o);if(s){n.push({id:o.id,furnitureId:o.id,floorId:r.id,color:Un(null),title:s.title,subtitle:s.player,app:null,picture:s.picture,playing:!0,ambilight:o.ambilight??1});continue}let a=t?.get(o.id)?.entity??null,l=a?.startsWith("media_player.")?a:b0(r,o),c=l?i.states[l]:void 0;if(!c||!ea(c))continue;let u=c.attributes,d=Nt(u,"app_name")||Nt(u,"source")||null;n.push({id:o.id,furnitureId:o.id,floorId:r.id,color:Un(d),title:Nt(u,"media_title")||Nt(u,"media_channel")||d||"",subtitle:Nt(u,"media_artist")||Nt(u,"media_series_title")||Nt(u,"media_album_name"),app:d,picture:Nt(u,"entity_picture")||null,playing:ta(c),ambilight:o.ambilight??1})}return n}function ph(i,e,t){let n=[],r=[];for(let o of e.floors){for(let s of o.furniture){let a=s.name||Ue(i,s.type),l={floorId:o.id,x:s.x,z:s.z,y:Se(o,s)+s.h+.15};if(vi(s.type)){if(!Hn(i,s))continue;let u=lh(i,s,a,l);if(u){r.push(u);continue}}let c=t?.get(s.id)?.entity;c?.startsWith("media_player.")&&n.push({entity:c,name:a,at:l,rings:s.sound_rings})}for(let s of o.placements)s.entity_id.startsWith("media_player.")&&n.push({entity:s.entity_id,name:s.name||G(i,s.entity_id),at:{floorId:o.id,x:s.x,z:s.z,y:(s.y??1.1)+.15},rings:s.sound_rings})}return[...rh(i,n),...r]}function mh(i){let e=i.states["sun.sun"]?.attributes;return typeof e?.elevation=="number"&&typeof e.azimuth=="number"?{elevation:e.elevation,azimuth:e.azimuth}:null}function gh(i,e){return(i===null?0:dh((i+4)/16))*(1-.45*e)}var so=new Set(["contact_lost","unlocked_night","own"]);function y0(i,e){let t=i.states[e.entity];if(!t||["unavailable","unknown"].includes(t.state))return!1;let n=(e.state??"on").trim(),r=/^([<>])\s*(-?\d+(?:[.,]\d+)?)$/.exec(n);if(r){let o=Number(t.state),s=Number(r[2].replace(",","."));return Number.isFinite(o)&&(r[1]==="<"?o<s:o>s)}return n.split(",").map(o=>o.trim().toLowerCase()).filter(Boolean).includes(String(t.state).toLowerCase())}var v0=600*1e3,x0=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]),w0=new Map([["smoke","smoke"],["gas","gas"],["carbon_monoxide","co"],["moisture","water"]]),_h=(i,e)=>{if(e.startsWith("binary_sensor."))return w0.get(String(i.states[e]?.attributes.device_class))};function S0(i,e){let t=new Set,n=[];for(let r of i.floors)for(let o of r.openings){let s=e.get(o.id);for(let a of s?[s.contact,s.contact2,s.tilt,s.tilt2]:[])!a||t.has(a)||(t.add(a),n.push({floorId:r.id,roomId:o.room_id,entity:a}))}return n}function bh(i,e,t,n){let r=[];for(let a of e.floors)for(let l of a.rooms){let c=oe(i,l).filter(u=>_h(i,u));c.length>0&&r.push({floorId:a.id,roomId:l.id,sensors:c})}let o=e.settings.rain_warning!==!1,s=e.settings.rain_sensor;return{rooms:r,alarms:Object.keys(i.states).filter(a=>a.startsWith("alarm_control_panel.")),weather:o?$e(i,t??e.settings.weather_entity):null,rain:o&&s&&s!=="none"?s:null,rainInverted:!!e.settings.rain_sensor_inverted,outage:e.settings.outage_sensor&&e.settings.outage_sensor!=="none"?e.settings.outage_sensor:null,contacts:e.settings.contact_warning&&n?S0(e,n):[],own:(e.settings.own_alerts??[]).filter(a=>a.entity),locks:e.settings.night_lock_warning?e.floors.flatMap(a=>a.openings.filter(l=>l.lock&&l.lock!=="none").map(l=>({entity:l.lock,roomId:l.room_id,floorId:a.id}))):[]}}function yh(i){let e=i.rooms.flatMap(t=>t.sensors).concat(i.alarms);for(let t of[i.weather,i.rain,i.outage])t&&e.push(t);for(let t of i.contacts??[])e.push(t.entity);for(let t of i.own??[])e.push(t.entity);for(let t of i.locks??[])e.push(t.entity);return e}function M0(i,e){let t=[];for(let{floorId:n,roomId:r,sensors:o}of e.rooms)for(let s of o){let a=_h(i,s);a&&i.states[s]?.state==="on"&&t.push({kind:a,entity:s,roomId:r,floorId:n})}return t}var k0=(i,e)=>{let t=ht(i,e,"window");return Math.max(t.open,t.tilt,t.open2,t.tilt2)>=.5};function A0(i,e){if(e.rain){let n=i.states[e.rain];if(!n||n.state==="unavailable"||n.state==="unknown")return!1;let r=Number(n.state),o=Number.isFinite(r)?r>0:n.state==="on"||/rain|regen|wet|nass/i.test(n.state);return e.rainInverted?!o:o}let t=e.weather?i.states[e.weather]?.state:void 0;return!!t&&x0.has(t)}var E0=/^(off_grid|off-grid|outage|grid_down|grid_lost|islanding|island|backup|no_grid|stromausfall|netzausfall|inselbetrieb)$/i;function T0(i,e){let t=e?i.states[e]:void 0;if(!t||t.state==="unavailable"||t.state==="unknown")return!1;if(e.startsWith("binary_sensor.")){let r=String(t.attributes.device_class??"");return r==="power"||r==="plug"?t.state==="off":t.state==="on"}let n=Number(t.state);return Number.isFinite(n)?t.attributes.unit_of_measurement==="V"&&n<50:E0.test(t.state.trim())}function R0(i,e,t,n){if(!A0(i,t))return[];let r=[];for(let o of e.floors)for(let s of o.openings){let a=n.get(s.id);s.type!=="window"||s.rain_warning===!1||!a||!k0(i,a)||r.push({kind:"window_rain",entity:a.contact??a.tilt??a.contact2??s.id,roomId:s.room_id,floorId:o.id})}return r}var C0=new Set(["door","window","opening","garage_door","motion","occupancy","presence","vibration","tamper","sound","glass"]);function P0(i,e){let t=i.states[e],n=t?.attributes.open_sensors;if(n&&typeof n=="object"){let a=Object.keys(n)[0];if(a)return a}let r=Date.parse(t?.last_changed??"");if(!Number.isFinite(r))return null;let o=null,s=12e4;for(let a of Object.values(i.states)){if(!a.entity_id.startsWith("binary_sensor.")||!C0.has(String(a.attributes.device_class??""))||a.state!=="on")continue;let l=Date.parse(a.last_changed??""),c=r-l;Number.isFinite(l)&&c>=-5e3&&Math.abs(c)<s&&(s=Math.abs(c),o=a.entity_id)}return o}function I0(i,e,t){for(let r of e.floors){let o=r.placements.find(a=>a.entity_id===t),s=o?r.rooms.find(a=>a.points.length>=3&&$([o.x,o.z],a.points)):void 0;if(s)return{roomId:s.id,floorId:r.id}}let n=It(i,t);for(let r of e.floors){let o=n?r.rooms.find(s=>s.area_id===n):void 0;if(o)return{roomId:o.id,floorId:r.id}}return null}function D0(i,e,t){let n=[];for(let r of e.alarms){let o=i.states[r]?.state;if(o==="triggered"){let s=P0(i,r),a=s?I0(i,t,s):null;n.push({kind:"alarm",entity:r,roomId:a?.roomId??null,floorId:a?.floorId??null,...s?{cause:s}:{}})}o==="pending"&&n.push({kind:"alarm_pending",entity:r,roomId:null,floorId:null})}return n}function F0(i,e,t){let n=i.states[e];if(n?.state!=="unavailable")return!1;let r=Date.parse(n.last_changed??"");return!Number.isFinite(r)||t-r>=v0}function vh(i,e){return(e.contacts??[]).some(t=>i.states[t.entity]?.state==="unavailable")}function L0(i,e,t){return(e.contacts??[]).filter(n=>F0(i,n.entity,t)).map(n=>({kind:"contact_lost",entity:n.entity,roomId:n.roomId,floorId:n.floorId}))}function ia(i,e,t,n,r=Date.now()){let o=t.outage&&T0(i,t.outage)?[{kind:"power_outage",entity:t.outage,roomId:null,floorId:null}]:[],s=(t.own??[]).filter(u=>y0(i,u)).map(u=>{let d=u.room_id?e.floors.find(p=>p.rooms.some(f=>f.id===u.room_id)):void 0;return{kind:"own",entity:u.entity,roomId:d?u.room_id:null,floorId:d?.id??null,text:u.text,...u.color?{color:u.color}:{},...u.tap?{tap:u.tap}:{}}}),a=new Date(r).getHours(),c=a>=22||a<6?(t.locks??[]).filter(u=>i.states[u.entity]?.state==="unlocked").map(u=>({kind:"unlocked_night",entity:u.entity,roomId:u.roomId,floorId:u.floorId})):[];return[...M0(i,t),...R0(i,e,t,n),...D0(i,t,e),...o,...L0(i,t,r),...c,...s]}var N0={smoke:[1,.2,.25],gas:[1,.2,.25],co:[1,.2,.25],alarm:[1,.2,.25],water:[.2,.6,1],window_rain:[.35,.72,1],alarm_pending:[1,.62,.2],power_outage:[1,.62,.2],contact_lost:[1,.62,.2],unlocked_night:[1,.62,.2],own:[1,.62,.2]},xh=i=>N0[i];function ra(i,e,t){let n=i?G(i,t.entity):t.entity,r=t.kind==="own"?t.text||n:t.cause?E(i,"alert_alarm_by",{name:n,cause:i?G(i,t.cause):t.cause}):E(i,`alert_${t.kind}`,{name:n}),o=t.roomId===null?void 0:e.floors.flatMap(s=>s.rooms).find(s=>s.id===t.roomId);return o?`${o.name} \xB7 ${r}`:r}var O0=new Set(["on","home","true","present","occupied","detected","parked","yes","1"]),ao=i=>i&&i!=="none"?i:null,wh=i=>i.trim().toLowerCase();function z0(i,e){let t=wh(e);if(!t||!i.types)return null;let n=i.types.map(s=>({word:wh(s.state),vehicle:s.vehicle})),r=n.find(s=>s.word===t),o=n.find(s=>s.word!==""&&t.includes(s.word));return(r??o)?.vehicle??null}function oa(i,e){if(e.type!=="parking")return null;let t=ao(e.entity);if(t!==null){let o=i.states[t]?.state;if(o===void 0||!O0.has(o.toLowerCase()))return null}let n=e.vehicle??null,r=ao(e.type_entity);return r!==null&&e.types&&e.types.length>0&&(n=z0(e,i.states[r]?.state??"")??n),n!==null&&re(n)?n:null}function sa(i,e){let t=new Map;for(let n of e.floors.flatMap(r=>r.furniture)){let r=oa(i,n);r&&t.set(n.id,r)}return t}function Sh(i){let e=[];for(let t of i.flatMap(n=>n.furniture))t.type==="parking"&&e.push(ao(t.entity),ao(t.type_entity));return e.filter(t=>t!==null)}function Mh(i,e){let t=re(e);if(!t)return null;let n=i.scale??1,[r,o,s]=t.size.map(a=>a*n);return{id:`${i.id}:vehicle`,type:e,x:i.x,z:i.z,rotation:i.rotation,w:r,d:o,h:s,variant:i.variant??null,entity:null,power:null}}var Fi=i=>Number(i);function Ni(i){if(Array.isArray(i)){let[o,s]=[Fi(i[0]),Fi(i[1])];return Number.isFinite(o)&&Number.isFinite(s)?[o,s]:null}if(!i||typeof i!="object")return null;let{x:e,y:t}=i,[n,r]=[Fi(e),Fi(t)];return Number.isFinite(n)&&Number.isFinite(r)?[n,r]:null}function kh(i){return i?Ni(i.charger)??Ni(i.charger_position):null}function aa(i){if(!i)return null;let e=i.map_x_mm!==void 0&&i.map_y_mm!==void 0?Ni({x:i.map_x_mm,y:i.map_y_mm}):null;return Ni(i.vacuum_position)??e}function lo(i){for(let[e,t]of Object.entries(i.states))if(e.startsWith("camera.")&&(aa(t.attributes)??kh(t.attributes)))return e;for(let[e,t]of Object.entries(i.states))if(e.startsWith("device_tracker.")&&aa(t.attributes))return e;return null}var B0=i=>Array.isArray(i)?typeof i[0]=="number":!!i&&typeof i=="object",Li=(i,e)=>e?[i[0],-i[1]]:i;function U0(i){if(!i)return null;let e=i.mirror===!0,[t,n]=Li(i.ga,e),[r,o]=Li(i.gb,e),[s,a]=i.a,[l,c]=i.b,[u,d]=[r-t,o-n],[p,f]=[l-s,c-a],h=Math.hypot(u,d),_=Math.hypot(p,f);if(!(h>1e-6)||!(_>1e-6))return null;let g=_/h,y=Math.atan2(f,p)-Math.atan2(d,u),[w,S]=[Math.cos(y),Math.sin(y)];return x=>{let v=Li(x,e),[T,C]=[v[0]-t,v[1]-n];return[s+g*(T*w-C*S),a+g*(T*S+C*w)]}}function H0(i){if(!i)return null;let e=i.mirror===!0,[t,n]=Li(i.ga,e),[r,o]=Li(i.gb,e),s=Math.atan2(i.b[1]-i.a[1],i.b[0]-i.a[0])-Math.atan2(o-n,r-t);return Number.isFinite(s)?s:null}function Ah(i,e,t){if(!e)return null;let n=i.states[e]?.attributes;if(!n)return null;let r=U0(t)??(h=>h),o=H0(t)??0,s=t?.mirror===!0?-1:1,a=n.vacuum_position,l=aa(n),c=l?(()=>{let[h,_]=r(l),g=Fi(a?.a)*s;if(!Number.isFinite(g))return{x:h,z:_,heading:0};let y=g*Math.PI/180+o;return{x:h,z:_,heading:Math.atan2(Math.cos(y),Math.sin(y))}})():null,u=kh(n),d=Array.isArray(n.path)?n.path:[],p=d.length>0&&B0(d[0])?[d]:d,f=[];for(let h of p){let _=[];for(let g of Array.isArray(h)?h:[]){let y=Ni(g);y&&_.push(r(y))}_.length>1&&f.push(_)}return!c&&!u&&!f.length?null:{pose:c,charger:u?r(u):null,path:f}}var $0=i=>!!i&&i!=="none",la=i=>i.floors.flatMap(e=>e.rooms),V0=i=>i.floors.flatMap(e=>e.furniture);function W0(i){return[...i.values()].flatMap(e=>[e.cover,e.cover2,e.contact,e.tilt,e.contact2,e.tilt2,e.position,e.tiltAngle])}function G0(i){let{hass:e,building:t,furnitureLinks:n}=i,r=V0(t);return[...[...n.values()].flatMap(o=>[o.entity,o.power]),...r.flatMap(o=>[o.state_entity,o.state_entity2,o.color_entity,...o.gang_entities??[],...o.extra_lights??[],o.cover_entity,o.care_entity,o.room_sensor,o.show_when?.entity,o.picture&&/^[a-z_]+\.[a-z0-9_]+$/.test(o.picture)?o.picture:null]),...r.filter(o=>o.type==="washer"||o.type==="dryer"||o.type==="dishwasher").flatMap(o=>pt(e,n.get(o.id)?.entity??n.get(o.id)?.power).filter(s=>s.startsWith("sensor."))),...r.flatMap(o=>ch(e,o)),...r.flatMap(o=>[o.height_entity,o.door_left,o.door_right,o.soc,o.status,o.charge,o.export,o.temp_entity,o.temp_entity2,...(o.temps??[]).map(s=>s.entity)]),...r.filter(o=>o.type==="robot_vacuum").map(o=>Lr(e,n.get(o.id)?.entity??null,o.room_sensor)),...r.some(o=>o.type==="robot_vacuum")?[lo(e)]:[],...r.flatMap(o=>(o.pictures??[]).flatMap(s=>[s.entity,...s.image.startsWith("camera:")?[s.image.slice(7)]:[]]))]}function q0(i){let e=i.settings.roof;return[...(e?.windows??[]).flatMap(t=>[t.cover,t.contact,t.tilt]),...(e?.solar??[]).map(t=>t.entity),...(e?.strings??[]).map(t=>t.entity)].filter($0)}function Eh(i){let{hass:e,building:t}=i,n=Lu(t),r=t.energy,o=la(t).flatMap(c=>oe(e,c).filter(u=>V(u)==="light")),s=i.needsRoomSensors?la(t).flatMap(c=>oe(e,c).filter(u=>u.startsWith("sensor.")||u.startsWith("climate."))):[],a=new Map(t.floors.flatMap(c=>c.placements.map(u=>[u.entity_id,u.plugin]))),l=[...n,...W0(i.openingLinks),...n.map(c=>gt(e,c)),...n.flatMap(c=>e.states[c]?Sc({hass:e,entityId:c,state:e.states[c]},a.get(c)??void 0):[]),...G0(i),...q0(t),r.grid,r.solar,r.battery,r.battery_soc,r.consumption,r.tariff,r.gas,r.water,...t.presence.flatMap(c=>[c.person,c.sensor]),...o,...la(t).map(c=>c.floor_heating),...t.floors.flatMap(c=>(c.outdoor??[]).flatMap(u=>[u.temp_entity,u.pump_entity])),...s,...i.alertSources?yh(i.alertSources):[],...Sh(t.floors),...bu(e,t.floors),t.settings.alarm_ring?.entity,t.settings.alarm_ring?.enable_entity,t.settings.tablet_ui?.pip_trigger,t.settings.tablet_ui?.price_entity,...(t.settings.quick_controls??[]).flatMap(c=>c.entities),...t.settings.status_entities??[],$e(e,i.weatherEntityId??t.settings.weather_entity),"sun.sun"];return[...new Set(l.filter(c=>!!c))]}function Th(i,e){return e==="area"||e==="plan"||e==="off"?e:i==="plan"||i==="off"?i:"area"}function Rh(i,e,t,n,r,o){if(o==="off")return[];let s=new Set(o==="area"?oe(i,t).filter(a=>V(a)==="light"):[]);for(let a of e.placements)V(a.entity_id)==="light"&&$([a.x,a.z],t.points)&&s.add(a.entity_id);for(let a of e.furniture){let l=n.get(a.id)?.entity;l&&fi(a.type)&&$([a.x,a.z],t.points)&&s.add(l)}return[...s].filter(a=>!r.has(a))}function Ch(i,e){let t=i.floors.flatMap(s=>s.furniture.filter(a=>a.tap?.action).map(a=>({floor:s,item:a}))),n=new Set(t.map(({item:s})=>s.id)),r=new Map(e.filter(s=>s.furnitureId&&n.has(s.furnitureId)).map(s=>[s.id,s.furnitureId])),o=new Set(r.values());return{pins:r,bare:t.filter(({item:s})=>!o.has(s.id))}}var Ph="https://tile.openstreetmap.org/{z}/{x}/{y}.png",K0="\xA9 OpenStreetMap contributors";var DA=Math.PI/180;var X0=i=>i.url&&i.url.startsWith("https://")?i.url:Ph;var Ih=i=>!!i&&i.on===!0&&Number.isFinite(i.lat)&&Number.isFinite(i.lon);function ca(i){let e=X0(i);if(e===Ph)return{text:K0,href:"https://www.openstreetmap.org/copyright"};try{let t=new URL(e.replace(/\{[a-z]\}/g,"a")).host;return{text:`Map: ${t}`,href:`https://${t}/`}}catch{return{text:"Map",href:"#"}}}var rn=["neon","blueprint","day","own","real","nordic","warm_evening","minimal"],Y0=["dark","light","lines","background","glass"],Fh={dark:"#2a2622",light:"#8c8378",lines:"#e0a060",background:"#1c1e22",glass:""};function ua(i){let e=/^#?([0-9a-f]{6})$/i.exec(i?.trim()??"");if(!e)return null;let t=Number.parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]}function Lh(...i){let e={...Fh};for(let t of i)for(let n of Y0)ua(t?.[n])&&(e[n]=t[n]);return e}function da(i,e){if(i!=="own")return Dh[i]??Dh.neon;let t=ua(e.background)??ua(Fh.background),n=r=>t.map(o=>Math.round(o*r));return{night:[n(.9),n(.62)],day:[t,n(.72)]}}var co=["auto",...rn];function uo(i,e,t="day",n="neon"){return i!=="auto"?i??"neon":e==="above_horizon"?t:n}var Dh={neon:{night:[[11,17,32],[7,11,20]],day:[[26,44,78],[12,20,36]]},blueprint:{night:[[26,70,130],[10,38,78]],day:[[34,86,150],[14,48,96]]},day:{night:[[214,224,238],[176,190,210]],day:[[242,246,251],[205,216,230]]},real:{night:[[92,110,142],[52,64,88]],day:[[150,190,232],[214,228,240]]},nordic:{night:[[196,202,212],[162,170,182]],day:[[246,243,236],[220,214,202]]},warm_evening:{night:[[26,22,19],[14,12,10]],day:[[44,38,32],[24,20,17]]},minimal:{night:[[182,184,188],[146,148,154]],day:[[238,236,231],[210,206,198]]}};function Nh(i,e){let t=new Map;for(let n of e.floors)for(let r of n.outdoor??[])for(let o of r.gates??[]){let s=o.entity?i.states[o.entity]?.state:void 0,a=o.contact?i.states[o.contact]?.state:void 0;if(s===void 0&&a===void 0)continue;let l=s==="open"||s==="opening"||s==="on"||s==="unlocked"||s==="unlocking";t.set(o.id,l||a==="on")}return t}var Z0={sunny:{cloud:0},"clear-night":{cloud:0},partlycloudy:{cloud:.4},cloudy:{cloud:.85},fog:{fog:.9,cloud:.5},rainy:{rain:.5,cloud:.8},pouring:{rain:1,cloud:1,wind:.3},"lightning-rainy":{rain:.75,cloud:1,lightning:!0,wind:.35},lightning:{cloud:.85,lightning:!0},hail:{hail:.8,rain:.3,cloud:1},snowy:{snow:.7,cloud:.85},"snowy-rainy":{snow:.45,rain:.3,cloud:.95},windy:{wind:.7,cloud:.25},"windy-variant":{wind:.7,cloud:.65},exceptional:{cloud:.6,wind:.5}},$n=i=>typeof i=="number"&&Number.isFinite(i)?i:typeof i=="string"&&i.trim()!==""&&Number.isFinite(Number(i))?Number(i):null,ho=i=>Math.min(1,Math.max(0,i));function Oh(i,e){switch(e){case"m/s":return i*3.6;case"mph":return i*1.609;case"kn":return i*1.852;case"ft/s":return i*1.097;default:return i}}function j0(i){let e=$n(i);if(e!==null)return(e%360+360)%360;if(typeof i!="string")return null;let n=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(i.trim().toUpperCase().replace("O","E"));return n<0?null:n*22.5}function zh(i,e){let t=e?i.states[e]:void 0;if(!t||t.state==="unavailable"||t.state==="unknown")return null;let n=Z0[t.state];if(!n)return null;let r=t.attributes,o={rain:n.rain??0,snow:n.snow??0,hail:n.hail??0,fog:n.fog??0,cloud:n.cloud??0,wind:n.wind??0,windFrom:j0(r.wind_bearing),lightning:n.lightning??!1},s=$n(r.cloud_coverage);s!==null&&(o.cloud=Math.max(ho(s/100),o.rain||o.snow?.6:0));let a=$n(r.wind_speed);a!==null&&(o.wind=Math.max(o.wind,ho(Oh(a,r.wind_speed_unit)/70)));let l=$n(r.wind_gust_speed);l!==null&&(o.wind=Math.max(o.wind,ho(Oh(l,r.wind_speed_unit)/100)));let c=$n(r.precipitation);if(c!==null&&c>0&&(o.rain>0||o.snow>0)){let f=ho(.25+c/8);o.rain>0&&(o.rain=Math.max(o.rain*.6,f)),o.snow>0&&(o.snow=Math.max(o.snow*.6,f))}let u=$n(r.temperature),d=r.temperature_unit??i.config?.unit_system?.temperature,p=u===null?null:d==="\xB0F"?(u-32)*5/9:u;return p!==null&&p<=.5&&o.rain>0&&o.snow===0&&(o.snow=o.rain*.6,o.rain*=.4),o}function Bh(i,e){let t=e==null||!Number.isFinite(e)?1:Math.min(1,Math.max(.1,e));return t===1?i:{...i,rain:i.rain*t,hail:i.hail*t,snow:i.snow*t}}function Uh(i,e){let t=new Set(e??["rain","snow","clouds","lightning","sky"]);return{...i,rain:t.has("rain")?i.rain:0,hail:t.has("rain")?i.hail:0,snow:t.has("snow")?i.snow:0,fog:t.has("fog")?i.fog:0,cloud:t.has("clouds")?i.cloud:0,lightning:t.has("lightning")&&i.lightning}}var fo=Math.PI/180,_t=i=>Math.tan(Math.min(80,Math.max(0,i))*fo);function po(i){return{x0:Math.min(i.x0,i.x1),x1:Math.max(i.x0,i.x1),z0:Math.min(i.z0,i.z1),z1:Math.max(i.z0,i.z1)}}function Hh(i){if(!i.rotation)return null;let e=i.rotation*fo;return{cx:(i.x0+i.x1)/2,cz:(i.z0+i.z1)/2,c:Math.cos(e),sn:Math.sin(e)}}function J0(i,e){let t=Hh(i);if(!t)return e;let[n,r]=[e[0]-t.cx,e[1]-t.cz];return[t.cx+n*t.c-r*t.sn,t.cz+n*t.sn+r*t.c]}function $h(i,e,t){let n=Hh(i);if(!n)return[e,t];let[r,o]=[e-n.cx,t-n.cz];return[n.cx+r*n.c+o*n.sn,n.cz-r*n.sn+o*n.c]}function Ve(i){let{x0:e,x1:t,z0:n,z1:r}=po(i),o=s=>J0(i,s);return i.axis==="x"?{u0:e,u1:t,w:r-n,at:(s,a)=>o([s,i.flip?r-a:n+a])}:{u0:n,u1:r,w:t-e,at:(s,a)=>o([i.flip?t-a:e+a,s])}}function on(i,e,t){let{x0:n,x1:r,z0:o,z1:s}=po(i),[a,l]=$h(i,e,t);return i.axis==="x"?[a,i.flip?s-l:l-o]:[l,i.flip?r-a:a-n]}var Oi=Math.tan(30*fo);function zi(i,e,t,n,r){let o=Math.min(i*.3,n>1e-6?2.4/n:i*.3),s=Math.min(i*.3,r>1e-6?2.4/r:i*.3),a=e+o*n,l=t+s*r,c=Math.min(i-s,Math.max(o,(l-a+Oi*(i-s+o))/(2*Oi))),u=a+(c-o)*Oi;return{vla:o,vlb:s,yla:a,ylb:l,vr:c,rh:u,y:p=>p<=o?e+p*n:p<=c?a+(p-o)*Oi:p<=i-s?l+(i-s-p)*Oi:t+(i-p)*r}}function We(i){let e=Ve(i).w,[t,n]=[i.eave_a,i.eave_b],[r,o]=[_t(i.pitch_a),_t(i.pitch_b)];switch(i.shape){case"flat":case"parapet":return{vr:e/2,rh:t,y:()=>t};case"pent":return{vr:e,rh:t+e*r,y:s=>t+s*r};case"mansard":{let s=zi(e,t,n,r,o);return{vr:s.vr,rh:s.rh,y:s.y}}default:{let s=r+o>1e-6?Math.min(e,Math.max(0,(n-t+e*o)/(r+o))):e/2;return{vr:s,rh:t+s*r,y:a=>a<=s?t+a*r:n+(e-a)*o}}}}function sn(i,e){let t=Ve(i),n=We(i),r=t.w,[o,s]=[Math.max(0,e.a),Math.max(0,e.b)],a=t.u0-Math.max(0,e.u0),l=t.u1+Math.max(0,e.u1),c=(y,w)=>[y,w,n.y(w)],u=c(a,-o),d=c(l,-o),p=c(l,r+s),f=c(a,r+s),[h,_]=[_t(i.pitch_a),_t(i.pitch_b)],g=y=>[y,n.vr,n.rh];if(i.ends&&(i.shape==="gable"||i.shape==="hip"||i.shape==="halfhip")){let y=(t.u1-t.u0)/2,w=Math.min(y,Math.min(n.vr,r-n.vr)||r/2),S=Math.min(n.y(0),n.y(r)),x=S+(n.rh-S)*Math.min(.9,Math.max(.2,i.halfhip??.55)),v=h>1e-6?Math.min(n.vr,(x-i.eave_a)/h):n.vr,T=_>1e-6?Math.max(n.vr,r-(x-i.eave_b)/_):n.vr,C=Math.min(y-.1,(n.rh-x)/Math.max(.2,h)),D=[[0,n.y(0)],[n.vr,n.rh],[r,n.y(r)]],R=[[0,n.y(0)],[v,x],[T,x],[r,n.y(r)]],L=(O,Z,ae)=>{if(O==="hip")return{upA:[],upB:[],ridge:g(Z===a?t.u0+w*ae:t.u1-w*ae),profile:null};if(O==="halfhip"){let N=g(Z===a?t.u0+C:t.u1-C);return{upA:[[Z,v,x]],upB:[[Z,T,x]],ridge:N,profile:R}}return{upA:[],upB:[],ridge:g(Z),profile:D}},M=L(i.ends[0],a,1),F=L(i.ends[1],l,1),W=[[u,d,...F.upA,F.ridge,M.ridge,...[...M.upA].reverse()],[M.ridge,F.ridge,...[...F.upB].reverse(),p,f,...M.upB]],I=[[M.ridge,F.ridge]];for(let[O,Z,ae]of[[M,u,f],[F,d,p]])O.profile===null?(W.push(O===M?[f,u,O.ridge]:[d,p,O.ridge]),I.push([Z,O.ridge],[ae,O.ridge])):O.upA.length&&(W.push(O===M?[O.upB[0],O.upA[0],O.ridge]:[O.upA[0],O.upB[0],O.ridge]),I.push([O.upA[0],O.ridge],[O.upB[0],O.ridge]));let H=O=>O.profile===null?[]:O.upA.length?[O.upA[0],O.upB[0]]:[O.ridge],ee=[u,d,...H(F),p,f,...[...H(M)].reverse()];return{faces:W,rim:ee,ridges:I,gable:D,endProfiles:[M.profile,F.profile]}}switch(i.shape){case"pent":return{faces:[[u,d,p,f]],rim:[u,d,p,f],ridges:[[p,f]],gable:[[0,n.y(0)],[r,n.y(r)]]};case"hip":case"pyramid":{let y=(t.u1-t.u0)/2,w=i.shape==="pyramid"?y:Math.min(y,Math.min(n.vr,r-n.vr)||r/2),S=g(t.u0+w),x=g(t.u1-w);return i.shape==="pyramid"?{faces:[[u,d,S],[d,p,S],[p,f,S],[f,u,S]],rim:[u,d,p,f],ridges:[[u,S],[f,S],[d,S],[p,S]],gable:null}:{faces:[[u,d,x,S],[S,x,p,f],[f,u,S],[d,p,x]],rim:[u,d,p,f],ridges:[[S,x],[u,S],[f,S],[d,x],[p,x]],gable:null}}case"halfhip":{let y=Math.min(n.y(0),n.y(r)),w=y+(n.rh-y)*Math.min(.9,Math.max(.2,i.halfhip??.55)),S=h>1e-6?Math.min(n.vr,(w-i.eave_a)/h):n.vr,x=_>1e-6?Math.max(n.vr,r-(w-i.eave_b)/_):n.vr,v=Math.min((t.u1-t.u0)/2-.1,(n.rh-w)/Math.max(.2,h)),T=g(t.u0+v),C=g(t.u1-v),D=[a,S,w],R=[a,x,w],L=[l,S,w],M=[l,x,w];return{faces:[[u,d,L,C,T,D],[T,C,M,p,f,R],[R,D,T],[L,M,C]],rim:[u,d,L,M,p,f,R,D],ridges:[[T,C],[D,T],[R,T],[L,C],[M,C]],gable:[[0,n.y(0)],[S,w],[x,w],[r,n.y(r)]]}}case"mansard":{let y=zi(r,i.eave_a,i.eave_b,h,_),w=[a,y.vla,y.yla],S=[l,y.vla,y.yla],x=[a,r-y.vlb,y.ylb],v=[l,r-y.vlb,y.ylb],T=[a,y.vr,y.rh],C=[l,y.vr,y.rh];return{faces:[[u,d,S,w],[w,S,C,T],[T,C,v,x],[x,v,p,f]],rim:[u,d,S,C,v,p,f,x,T,w],ridges:[[T,C],[w,S],[x,v]],gable:[[0,n.y(0)],[y.vla,y.yla],[y.vr,y.rh],[r-y.vlb,y.ylb],[r,n.y(r)]]}}default:{let y=g(a),w=g(l);return{faces:[[u,d,w,y],[y,w,p,f]],rim:[u,d,w,p,f,y],ridges:[[y,w]],gable:[[0,n.y(0)],[n.vr,n.rh],[r,n.y(r)]]}}}}function an(i,e,t){let n=null;for(let r of i.faces){if(!$([e,t],r.map(([p,f])=>[p,f])))continue;let[o,s]=r,a=r.slice(2).find(p=>Math.abs((s[0]-o[0])*(p[1]-o[1])-(s[1]-o[1])*(p[0]-o[0]))>1e-9);if(!a)continue;let l=[s[0]-o[0],s[2]-o[2],s[1]-o[1]],c=[a[0]-o[0],a[2]-o[2],a[1]-o[1]],u=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]];if(Math.abs(u[1])<1e-9)continue;let d=o[2]-(u[0]*(e-o[0])+u[2]*(t-o[1]))/u[1];n=n===null?d:Math.min(n,d)}return n}function mo(i,e,t){let n=Ve(e),r=i.floors.flatMap(d=>d.rooms.filter(p=>p.points.length>=3&&d.elevation+d.height>e.base+.05)),o=d=>d.some(p=>r.some(f=>$(p,f.points))),s=.35,a=[.15,.5,.85].map(d=>n.u0+(n.u1-n.u0)*d),l=[.15,.5,.85].map(d=>n.w*d),c=d=>d?0:t,u=(d,p)=>{let f=e.overhang_sides?.[d];return typeof f=="number"&&Number.isFinite(f)?Math.min(2,Math.max(0,f)):p};return{a:u("a",c(o(a.map(d=>n.at(d,-s))))),b:u("b",c(o(a.map(d=>n.at(d,n.w+s))))),u0:u("u0",c(o(l.map(d=>n.at(n.u0-s,d))))),u1:u("u1",c(o(l.map(d=>n.at(n.u1+s,d)))))}}var go=i=>Math.abs((i.x1-i.x0)*(i.z1-i.z0)),Wh=i=>i.shape==="flat"||i.shape==="parapet";function Bi(i,e){let[t,n]=[(e.x0+e.x1)/2,(e.z0+e.z1)/2];return i.filter(o=>{if(o===e||o.dormer||o.open||Wh(o)||go(o)<go(e)*1.5)return!1;let s=po(o);return t>=s.x0&&t<=s.x1&&n>=s.z0&&n<=s.z1}).reduce((o,s)=>o===null||go(s)<go(o)?s:o,null)}function Q0(i,e){let t=sn(i,{u0:0,u1:0,a:0,b:0}),n=We(i);return r=>{let[o,s]=e.at(r,e.w/2),[a,l]=on(i,o,s);return an(t,a,l)??n.y(l)}}function _o(i,e){if(Wh(e))return e;let t=Ve(e),n=We(e).rh,r=Q0(i,t),o=r(t.u0)<=r(t.u1),[s,a]=o?[t.u0,t.u1]:[t.u1,t.u0],l=o?1:-1,c=a;for(let p=.5;p<Math.abs(a-s);p+=.05)if(r(s+l*p)>=n-.02){c=s+l*p;break}if(Math.abs(c-a)<.05)return e;let u={...e},d=a===t.u1;return e.axis==="x"?u[d?"x1":"x0"]=c:u[d?"z1":"z0"]=c,u}var Je=Math.PI/180,bt=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]];var Vn=i=>Math.hypot(i[0],i[1],i[2]),ln=i=>{let e=Vn(i)||1;return[i[0]/e,i[1]/e,i[2]/e]},Gh=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];var Kh=.25;function Xh(i,e,t,n,r,o,s){let a=r-t>=o-n,l=a?r-t:o-n;return{key:`${i}:top`,section:e,side:"top",flat:!0,o:[t,s,n],eu:a?[1,0,0]:[0,0,1],es:a?[0,0,1]:[1,0,0],n:[0,1,0],lu:l,ls:a?o-n:r-t,pitch:0,span:()=>[0,l],facing:a?[0,1]:[1,0]}}function Yh(i,e){let t=ln(Gh(i,e));return t[1]<0?[-t[0],-t[1],-t[2]]:t}var Zh=i=>{let e=ln([-i[0],0,-i[2]]);return[e[0],e[2]]};function yt(i,e,t,n,r,o,s,a){let l=ln(bt(r,n)),c=ln(bt(o,n));return{key:i,section:e,side:t,flat:!1,o:n,eu:l,es:c,n:Yh(l,c),lu:Vn(bt(r,n)),ls:Vn(bt(o,n)),pitch:s,span:a,facing:Zh(c)}}function qh(i,e,t,n,r,o){let s=Vn(bt(r,n));if(s<.3)return null;let a=ln(bt(r,n)),l=bt(o,n),c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2],u=[l[0]-a[0]*c,l[1]-a[1]*c,l[2]-a[2]*c],d=Vn(u);if(d<.3)return null;let p=ln(u),f=h=>{let _=Math.min(1,Math.max(0,h/d));return[c*_,s-(s-c)*_]};return{key:i,section:e,side:t,flat:!1,o:n,eu:a,es:p,n:Yh(a,p),lu:s,ls:d,pitch:Math.atan2(p[1],Math.hypot(p[0],p[2]))/Je,span:f,facing:Zh(p)}}function sb(i,e){let t=Ve(i),n=We(i),r=(w,S,x)=>{let[v,T]=t.at(w,S);return[v,x,T]},[o,s]=[Math.max(0,e.a),Math.max(0,e.b)],a=t.u0-Math.max(0,e.u0),l=t.u1+Math.max(0,e.u1),c=l-a,u=n.y(-o),d=n.y(t.w+s);if(i.shape==="flat"||i.shape==="parapet"){let[w,S]=[t.at(a,-o),t.at(l,t.w+s)];return[Xh(i.id,i.id,Math.min(w[0],S[0]),Math.min(w[1],S[1]),Math.max(w[0],S[0]),Math.max(w[1],S[1]),i.eave_a+Kh)]}if(i.shape==="pent")return[yt(`${i.id}:a`,i.id,"a",r(a,-o,u),r(l,-o,u),r(a,t.w+s,d),i.pitch_a,()=>[0,c])];if(i.shape==="mansard")return lb(i,t,a,l,o,s);let p=i.shape==="hip"||i.shape==="pyramid",f=(t.u1-t.u0)/2,h=i.shape==="pyramid"?f:p?Math.min(f,Math.min(n.vr,t.w-n.vr)||t.w/2):0,_=p?t.u0+h-a:0,g=p?l-(t.u1-h):0,y=[];if(n.vr>.3){let w=Math.hypot(n.vr+o,n.rh-u);y.push(yt(`${i.id}:a`,i.id,"a",r(a,-o,u),r(l,-o,u),r(a,n.vr,n.rh),i.pitch_a,S=>[_*(S/w),c-g*(S/w)]))}if(t.w-n.vr>.3){let w=Math.hypot(t.w+s-n.vr,n.rh-d);y.push(yt(`${i.id}:b`,i.id,"b",r(l,t.w+s,d),r(a,t.w+s,d),r(l,n.vr,n.rh),i.pitch_b,S=>[g*(S/w),c-_*(S/w)]))}if(p){let w=qh(`${i.id}:c`,i.id,"c",r(a,t.w+s,d),r(a,-o,u),r(t.u0+h,n.vr,n.rh)),S=qh(`${i.id}:d`,i.id,"d",r(l,-o,u),r(l,t.w+s,d),r(t.u1-h,n.vr,n.rh));y.push(...[w,S].filter(x=>x!==null))}return y}function ab(i,e){if(!e.dormer||e.shape!=="gable")return[];let t=Bi(i,e);if(!t)return[];let n=_o(t,e),r=Ve(n),o=We(n),s=sn(t,{u0:0,u1:0,a:0,b:0}),a=F=>{let[W,I]=r.at(F,r.w/2),[H,ee]=on(t,W,I);return an(s,H,ee)??We(t).y(ee)},l=a(r.u0)<=a(r.u1),c=l?r.u0:r.u1,[u,d]=[r.at(0,0),r.at(1,0)],[p,f]=[d[0]-u[0],d[1]-u[1]],h=Math.hypot(p,f)||1,_=l?[-p/h,0,-f/h]:[p/h,0,f/h],g=[-_[2],0,_[0]],[y,w]=[r.at(c,0),r.at(c,1)],S=(w[0]-y[0])*g[0]+(w[1]-y[1])*g[2]>0?0:r.w,x=Math.min(n.base,o.y(0)),v=o.y(0)-x,T=r.w,C=o.rh-x;if(C<.3||T<.5)return[];let D=Math.abs(o.vr-S),[R,L]=r.at(c,S),M=F=>{if(F<=v)return[0,T];let W=Math.min(1,Math.max(0,(F-v)/Math.max(.01,C-v)));return[D*W,T-(T-D)*W]};return[{key:`${e.id}:front`,section:e.id,side:"front",flat:!1,o:[R,x,L],eu:g,es:[0,1,0],n:_,lu:T,ls:C,pitch:90,span:M,facing:[_[0],_[2]]}]}function lb(i,e,t,n,r,o){let s=zi(e.w,i.eave_a,i.eave_b,_t(i.pitch_a),_t(i.pitch_b)),a=(h,_)=>{let[g,y]=e.at(h,_);return[g,s.y(_),y]},l=n-t,c=()=>[0,l],u=(h,_)=>Math.atan2(h,_)/Je,d=[],[p,f]=[e.w+o,e.w-s.vlb];return s.vla+r>.3&&d.push(yt(`${i.id}:a`,i.id,"a",a(t,-r),a(n,-r),a(t,s.vla),i.pitch_a,c)),s.vr-s.vla>.3&&d.push(yt(`${i.id}:au`,i.id,"a",a(t,s.vla),a(n,s.vla),a(t,s.vr),u(s.rh-s.yla,s.vr-s.vla),c)),s.vlb+o>.3&&d.push(yt(`${i.id}:b`,i.id,"b",a(n,p),a(t,p),a(n,f),i.pitch_b,c)),f-s.vr>.3&&d.push(yt(`${i.id}:bu`,i.id,"b",a(n,f),a(t,f),a(n,s.vr),u(s.rh-s.ylb,f-s.vr),c)),d}function bo(i){return i.floors.filter(t=>t.rooms.some(n=>n.points.length>=3)).sort((t,n)=>n.elevation-t.elevation)[0]??null}function Wn(i){let e=i.settings.roof;if(!e||e.type==="none")return[];if(e.type==="custom"){let S=e.sections??[];return S.flatMap(x=>[...sb(x,mo(i,x,x.overhang??e.overhang)),...ab(S,x)])}let t=bo(i);if(!t)return[];let n=t.rooms.flatMap(S=>S.points.map(x=>x[0])),r=t.rooms.flatMap(S=>S.points.map(x=>x[1])),o=i.settings.wall_exterior+e.overhang,[s,a]=[Math.min(...n)-o,Math.max(...n)+o],[l,c]=[Math.min(...r)-o,Math.max(...r)+o],u=t.elevation+t.height;if(e.type==="flat")return[Xh("main",null,s,l,a,c,u+Kh)];let d=a-s>=c-l,p=e.ridge==="short"?!d:d,f=(p?c-l:a-s)/2,h=f*Math.tan(e.pitch*Je),_=(S,x,v)=>p?[S,u+v,(l+c)/2+x]:[(s+a)/2+x,u+v,S],[g,y]=p?[s,a]:[l,c],w=()=>[0,y-g];return[yt("main:a",null,"a",_(g,-f,0),_(y,-f,0),_(g,0,h),e.pitch,w),yt("main:b",null,"b",_(g,f,0),_(y,f,0),_(g,0,h),e.pitch,w)]}function Ui(i,e){let t=[];for(let n of i.floors.filter(r=>!e||r.id===e)){let{walls:r}=Ft(n.rooms,Fn(i.settings),n.walls??[]);for(let o of r){if(!o.exterior&&!o.free)continue;let[s,a]=[o.b[0]-o.a[0],o.b[1]-o.a[1]],l=Math.hypot(s,a);if(l<1.2)continue;let[c,u]=[a/l,-s/l],d=Math.min(n.height,o.height??n.height,o.heightEnd??1/0),p=(f,h,_,g)=>t.push({key:f,section:null,side:"top",flat:!1,o:h,eu:_,es:[0,1,0],n:g,lu:l,ls:d,pitch:90,span:()=>[0,l],facing:[g[0],g[2]],wall:{floorId:n.id}});p(`wall:${n.id}:${o.id}`,[o.a[0]+c*o.right,n.elevation,o.a[1]+u*o.right],[s/l,0,a/l],[c,0,u]),o.free&&p(`wall:${n.id}:${o.id}:back`,[o.b[0]-c*o.left,n.elevation,o.b[1]-u*o.left],[-s/l,0,-a/l],[-c,0,-u])}}return t}var cn="ground";function Hi(i){let e=i.floors.filter(t=>t.rooms.some(n=>n.points.length>=3)).sort((t,n)=>t.elevation-n.elevation);return e.find(t=>t.elevation>-.5)??e[0]??i.floors[0]??null}function ha(i,e){let t=(e.rotation??0)*Je,n=[Math.cos(t),0,Math.sin(t)],r=[-Math.sin(t),0,Math.cos(t)],o=Hi(i),s=n[0]*e.u+r[0]*e.v,a=n[2]*e.u+r[2]*e.v,l=o?o.elevation+(e.base!=null?e.base:hi(o,s,a)):e.base??0;return{key:cn,section:null,side:"top",flat:!0,o:[0,l,0],eu:n,es:r,n:[0,1,0],lu:1e4,ls:1e4,pitch:0,span:()=>[-1e4,1e4],facing:[r[0],r[2]],unbounded:!0}}function fa(i,e,t=Wn(i)){return e.face===cn?ha(i,e):e.face.startsWith("wall:")?Ui(i,e.face.split(":")[1]).find(n=>n.key===e.face)??null:t.find(n=>n.key===e.face)??null}var pa=1.13,ma=1.72,Gn=.025,Qe=.07;function $i(i){let e=i.module_w||pa,t=i.module_h||ma;return i.portrait===!1?[t,e]:[e,t]}function ga(i){return i.layout?.length?i.layout.map(e=>Math.max(0,Math.min(60,Math.round(e)))):Array.from({length:Math.max(1,i.rows)},()=>Math.max(1,i.cols))}function _a(i,e){return i.flat?Math.min(45,Math.max(0,e.tilt??15))*Je:i.wall?Math.min(90,Math.max(0,e.tilt??0))*Je:Math.min(45,Math.max(0,e.tilt??0))*Je}function yo(i,e){let[,t]=$i(e),n=_a(i,e);return i.wall?t*Math.cos(n)+Gn:!i.flat&&n<.001?t+Gn:i.flat&&e.rack==="ew"?t*Math.cos(n)+.08:t*Math.cos(n)+Math.max(.3,2*t*Math.sin(n))}function ba(i,e){let[t,n]=$i(e),r=ga(e),o=Math.max(1,...r);return[o*t+(o-1)*Gn,(r.length-1)*yo(i,e)+n*Math.cos(_a(i,e))]}var cb=i=>i.flat&&!i.unbounded&&!i.wall;function ub(i,e){if(!cb(i)||!e.rotation)return null;let t=e.rotation*Je,[n,r]=ba(i,e);return{cos:Math.cos(t),sin:Math.sin(t),u:e.u+n/2,s:e.v+r/2}}function qn(i,e,t=!1){let[n,r]=$i(e),o=_a(i,e),s=r*Math.cos(o),a=yo(i,e),l=ga(e),c=Math.max(1,...l),u=new Set(e.skip??[]),d=ub(i,e),p=(g,y)=>d?[d.u+(g-d.u)*d.cos-(y-d.s)*d.sin,d.s+(g-d.u)*d.sin+(y-d.s)*d.cos]:[g,y],f=(g,y,w)=>{let[S,x]=p(g,y);return[0,1,2].map(v=>i.o[v]+i.eu[v]*S+i.es[v]*x+i.n[v]*w)},h=(g,y)=>{let[w,S]=p(g,y);if(i.unbounded)return!0;if(S<-1e-6||S>i.ls+1e-6)return!1;let[x,v]=i.span(S);return w>=x-1e-6&&w<=v+1e-6},_=[];return l.forEach((g,y)=>{let w=e.align==="right"?c-g:e.align==="center"?(c-g)/2:0;for(let S=0;S<g;S++){let x=`${y}:${S}`,v=u.has(x);if(v&&!t)continue;let T=e.u+(S+w)*(n+Gn),C=T+n,D=e.v+y*a,R=D+(i.flat||i.wall||o>.001?s:r);if([[T,D],[C,D],[C,R],[T,R]].every(([L,M])=>h(L,M)))if(i.wall&&o>.001){let L=Qe+r*Math.sin(o),[M,F]=e.flip?[L,Qe]:[Qe,L],W=[f(T,D,M),f(C,D,M),f(C,R,F),f(T,R,F)],I=e.flip?D:R;_.push({corners:W,posts:[T+.05,C-.05].map(H=>[f(H,I,0),f(H,I,L)]),cell:x,skipped:v})}else if(!i.flat&&o>.001){let L=Qe+r*Math.sin(o),M=[f(T,D,Qe),f(C,D,Qe),f(C,R,L),f(T,R,L)];_.push({corners:M,posts:[T+.05,C-.05].map(F=>[f(F,R,0),f(F,R,L)]),cell:x,skipped:v})}else if(!i.flat)_.push({corners:[f(T,D,Qe),f(C,D,Qe),f(C,R,Qe),f(T,R,Qe)],posts:[],cell:x,skipped:v});else{let M=.15+r*Math.sin(o),F=e.rack==="ew"&&y%2===1?!e.flip:!!e.flip,[W,I]=F?[R,D]:[D,R],H=[f(T,W,.15),f(C,W,.15),f(C,I,M),f(T,I,M)],ee=[T+.05,C-.05].flatMap(O=>[[f(O,W,0),f(O,W,.15)],[f(O,I,0),f(O,I,M)]]);_.push({corners:H,posts:ee,cell:x,skipped:v})}}}),_}var Ge={solar:[255,196,46],battery:[74,222,128],import:[248,96,120],export:[56,220,245],house:[150,170,255],wallbox:[80,175,255]},et=15;function lt(i,e){let t=[];for(let n of i.floors)for(let r of n.furniture)r.type===e&&t.push({id:r.id,floorId:n.id,x:r.x,z:r.z,y:Math.max(.4,Math.min(1.4,r.h*.8))});return t}function yb(i){if(!i?.rooms.length)return null;let e=0,t=0,n=0;for(let r of i.rooms)for(let[o,s]of r.points)e+=o,t+=s,n++;return n?{floorId:i.id,x:e/n,z:t/n,y:1}:null}function Vi(i){let e=ki(i);return lt(i,"meter").find(t=>!e.has(t.id))??lt(i,"inverter")[0]??yb(Hi(i))}function vb(i,e){let t=lt(i,"grid_point")[0];if(t)return t;let n=i.floors.find(a=>a.id===e.floorId);if(!n?.rooms.length)return null;let r=1/0,o=-1/0,s=-1/0;for(let a of n.rooms)for(let[l,c]of a.points)r=Math.min(r,l),o=Math.max(o,l),s=Math.max(s,c);return{floorId:e.floorId,x:Math.max(r,Math.min(o,e.x)),z:s+3,y:.2}}var ya=i=>Math.max(1,i.rows*i.cols-(i.skip?.length??0));function xb(i,e,t){let n=e.settings.roof.solar??[],r=new Map,o=0,s=[];for(let c of n){let u=c.entity&&c.entity!=="none"?ce(i.states[c.entity],!!e.energy.solar_invert):null;u!==null?(r.set(c.id,Math.max(0,u)),o+=Math.max(0,u)):s.push(c)}let a=Math.max(0,(t??0)-o),l=s.reduce((c,u)=>c+ya(u),0);for(let c of s)r.set(c.id,l?a*ya(c)/l:0);return r}function wb(i,e){if(e.face===cn)return Hi(i)?.id??null;let t=/^wall:([^:]+):/.exec(e.face);return t?t[1]:bo(i)?.id??null}function Jh(i,e,t=Ai(i,e),n){let r=n?mt(e,n):mt(e),o=Ei(i,e,t,r),s=[],a=[],l=Vi(e),c=o.consumption??0,u=o.grid===null||c<=0?null:Math.max(0,Math.min(1,1-Math.max(0,o.grid)/c));if(!l)return{arcs:s,sparks:a,summary:o,autarky:u};let d=new Map(e.floors.flatMap(M=>M.furniture).flatMap(M=>Wr(e,M)?[[M.id,Wr(e,M)]]:[])),p=lt(e,"inverter").find(M=>!d.has(M.id))??l,f=new Map(lt(e,"inverter").map(M=>[M.id,M])),h=new Map((e.settings.roof.strings??[]).map(M=>[M.id,M.inverter??null])),_=[...Wn(e),...Ui(e)],g=xb(i,e,o.solar),y=new Map;for(let M of e.settings.roof.solar??[]){let F=fa(e,M,_);if(!F)continue;let W=qn(F,M);if(!W.length)continue;let I=g.get(M.id)??0,H=ya(M)*(M.wp??400),ee=I>et?Math.pow(Math.min(1,I/H),.6):0,O=wb(e,M),Z=M.face!==cn&&!M.face.startsWith("wall:");if(a.push({floorId:O,quads:W.map(A=>A.corners),level:ee,...Z?{roof:Z}:{}}),I<=et)continue;let ae=0,N=0,te=0;for(let A of W)for(let P of A.corners)ae+=P[0],N+=P[1],te+=P[2];let Oe=W.length*4,U=e.floors.find(A=>A.id===O)?.elevation??0,le=f.get(h.get(M.string??"")??"");le&&y.set(le.id,(y.get(le.id)??0)+I),s.push({key:`solar:${M.id}`,from:{floorId:O,x:ae/Oe,y:N/Oe-U+.1,z:te/Oe,...Z?{roof:Z}:{}},to:le??p,power:I,color:Ge.solar})}let w=lt(e,"home_battery").find(M=>!d.has(M.id)),S=o.battery===null?null:o.battery-(o.subMeters??[]).reduce((M,F)=>M+F.battery,0);if(w&&S!==null&&Math.abs(S)>et){let M=S>0;s.push({key:"battery",from:M?w:l,to:M?l:w,power:Math.abs(S),color:Ge.battery})}let x=(o.solar??0)-(o.subMeters??[]).reduce((M,F)=>M+F.solar,0);if(x>et){let M=Mb(e,d);if(M.length>1){let F=M.map(I=>y.get(I.id)??0),W=F.reduce((I,H)=>I+H,0);M.forEach((I,H)=>{let ee=W>et?x*F[H]/W:x/M.length;I!==l&&ee>et&&s.push({key:`inverter:${I.id}`,from:I,to:l,power:ee,color:Ge.solar})})}else p!==l&&s.push({key:"inverter",from:p,to:l,power:x,color:Ge.solar})}let v=vb(e,l);if(v&&o.grid!==null&&Math.abs(o.grid)>et){let M=o.grid>0;s.push({key:"grid",from:M?v:l,to:M?l:v,power:Math.abs(o.grid),color:M?Ge.import:Ge.export})}let T=new Map(lt(e,"meter").map(M=>[M.id,M])),C=n??(M=>M.power&&M.power!=="none"?M.power:null);for(let M of e.floors)for(let F of M.furniture){let W=T.get(d.get(F.id)??""),I=lt(e,F.type).find(ee=>ee.id===F.id);if(!W||!I)continue;let H=C(F);if(F.type==="inverter"){let ee=Math.max(0,(H?ce(i.states[H],!!e.energy.solar_invert):null)??0);ee>et&&s.push({key:`inverter:${F.id}`,from:I,to:W,power:ee,color:Ge.solar})}else if(F.type==="home_battery"){let ee=F.charge&&F.charge!=="none"?F.charge:null,O=Gr(i,{power:H,charge:ee},e.energy.battery_invert)??0;Math.abs(O)>et&&s.push({key:`battery:${F.id}`,from:O>0?I:W,to:O>0?W:I,power:Math.abs(O),color:Ge.battery})}}let D=new Map,R=new Set;for(let M of r.subMeters??[]){let F=T.get(M.id),W=T.get(M.parent);M.power&&R.add(M.power);for(let H of M.floors)F&&!D.has(H)&&D.set(H,F);let I=o.subMeters?.find(H=>H.id===M.id)?.power??null;!F||!W||I===null||Math.abs(I)<=et||s.push({key:`meter:${M.id}`,from:I>0?W:F,to:I>0?F:W,power:Math.abs(I),color:I>0?Ge.house:Ge.solar})}let L=new Set(lt(e,"wallbox").map(M=>`${M.floorId}:${M.x.toFixed(1)}:${M.z.toFixed(1)}`));for(let M of t){if(M.power<=et||R.has(M.powerEntity))continue;let F=M.wallbox||L.has(`${M.floorId}:${M.x.toFixed(1)}:${M.z.toFixed(1)}`);s.push({key:`use:${M.id}`,from:D.get(M.floorId)??l,to:{floorId:M.floorId,x:M.x,z:M.z,y:.9},power:M.power,color:F?Ge.wallbox:Ge.house})}return{arcs:s.map(M=>kb(e,M)),sparks:a,summary:o,autarky:u}}var Sb=.25;function Mb(i,e){let t=new Set((i.settings.roof.strings??[]).filter(n=>n.inverter&&(i.settings.roof.solar??[]).some(r=>r.string===n.id)).map(n=>n.inverter));return lt(i,"inverter").filter(n=>!e.has(n.id)&&t.has(n.id))}var va=(i,e)=>i.energy.routes?.find(t=>t.key===e&&t.points.length>0);function kb(i,e){let t=va(i,e.key);if(!t)return e;let n=t.points.map(l=>({floorId:l.floor_id,x:l.x,z:l.z,y:Sb})),r=l=>i.floors.find(c=>c.id===l)?.elevation??0,o=(l,c)=>Math.hypot(l.x-c.x,l.z-c.z)+Math.abs(r(l.floorId)+l.y-r(c.floorId)-c.y),[s,a]=[n[0],n[n.length-1]];return o(e.from,a)+o(e.to,s)<o(e.from,s)+o(e.to,a)&&n.reverse(),{...e,via:n,cable:!!t.cable}}var Ab={supply:[255,70,50],return:[70,140,255],hot:[255,150,40],cold:[110,205,255]},Eb=.12,Tb=1500;function Rb(i){if(!i||i.state==="unavailable"||i.state==="unknown")return!1;let e=Number(i.state);return Number.isFinite(e)?e>0:pe(i)}function Qh(i,e){let t=[];for(let n of i.energy.pipes??[]){let r=va(i,ms(n.id));if(!r||r.points.length<2)continue;let o=r.points.map(u=>({floorId:u.floor_id,x:u.x,z:u.z,y:Eb})),s=!!n.entity&&Rb(e[n.entity]),[a,l]=[o[0],o[o.length-1]],c=o.length>2?o.slice(1,-1):[{...a,x:(a.x+l.x)/2,z:(a.z+l.z)/2}];t.push({key:ms(n.id),from:a,to:l,via:c,power:s?Tb:0,color:Ab[n.kind],cable:!0})}return t}var Cb=i=>`${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`,ef=i=>typeof i=="string"?{dateTime:i}:i??{},tf=i=>{let e=new Date(i);return e.setHours(0,0,0,0),e.getTime()},nf=(i,e)=>Math.max(0,Math.round((tf(i)-tf(e))/864e5));function Pb(i,e,t){return i.map(n=>{let r=ef(n.start),o=ef(n.end),s=(n.summary??"").trim();if(!s)return null;if(r.dateTime){let c=new Date(r.dateTime),u=o.dateTime?new Date(o.dateTime).getTime():c.getTime();return{time:Cb(c),title:s,source:e,at:c.getHours()*60+c.getMinutes(),kind:"event",past:u<t,day:nf(c.getTime(),t)}}let a=r.date?/^(\d{4})-(\d{2})-(\d{2})$/.exec(r.date):null,l=a?nf(new Date(Number(a[1]),Number(a[2])-1,Number(a[3])).getTime(),t):0;return{time:"",title:s,source:e,at:-1,kind:"event",day:l}}).filter(n=>!!n)}function rf(i,e,t,n){let r=[],o=new Set;for(let s of e.floors)for(let a of s.furniture){let l=a.care_entity;if(!l||o.has(l)||br(a.type)!=="bin")continue;o.add(l);let c=Nr(i.states[l],t);if(c===null||c>1)continue;let u=a.name||String(i.states[l]?.attributes.friendly_name??l);r.push({time:"",title:u,source:c===0?n.today:n.tomorrow,at:-1,kind:"bin"})}return r}function of(i){return[...i].sort((e,t)=>(e.day??0)-(t.day??0)||e.at-t.at||e.title.localeCompare(t.title))}async function sf(i,e,t=1,n=Date.now()){if(!i.fetchWithAuth||!e.length)return[];let r=new Date(n);r.setHours(0,0,0,0);let o=new Date(r);return o.setDate(o.getDate()+Math.max(1,t)),(await Promise.all(e.map(async a=>{try{let l=await i.fetchWithAuth(`/api/calendars/${encodeURIComponent(a)}?start=${encodeURIComponent(r.toISOString())}&end=${encodeURIComponent(o.toISOString())}`);if(!l.ok)return[];let c=String(i.states[a]?.attributes.friendly_name??a.split(".")[1]);return Pb(await l.json(),c,n)}catch{return[]}}))).flat()}function af(i,e,t){let n=i.toLowerCase(),r=/(^|[^a-zä])(not|no|nicht|kein)[_ ]/.test(n);if((t??0)>50||!r&&!/(^|[^a-zä])ready[_ ]to/.test(n)&&/(^|[^a-zä])(charging|charge|laden|lädt|ladend)(?![a-zä])/.test(n))return"charging";let s=/(dis|un|nicht[_ ])(connect|plug|verbunden|angesteckt)/.test(n);return(e?n==="on":!s&&/connect|plug|insert|ready|angesteckt|verbunden|wait|paused|suspend/.test(n))?"plugged":null}var Ib={"clear-night":"\u{1F319}",cloudy:"\u2601\uFE0F",exceptional:"\u26A0\uFE0F",fog:"\u{1F32B}\uFE0F",hail:"\u{1F9CA}",lightning:"\u{1F329}\uFE0F","lightning-rainy":"\u26C8\uFE0F",partlycloudy:"\u26C5",pouring:"\u{1F327}\uFE0F",rainy:"\u{1F326}\uFE0F",snowy:"\u2744\uFE0F","snowy-rainy":"\u{1F328}\uFE0F",sunny:"\u2600\uFE0F",windy:"\u{1F4A8}","windy-variant":"\u{1F4A8}"},Db=i=>Ib[i??""]??"\u2601\uFE0F",vo=i=>{let e=typeof i=="string"?Number.parseFloat(i):typeof i=="number"?i:Number.NaN;return Number.isFinite(e)?e:null},lf=i=>{let e=new Date(i);return e.setHours(0,0,0,0),e.getTime()};function cf(i,e,t=Date.now()){let n=lf(t),r=[];for(let o of Array.isArray(i)?i:[]){let s=o.datetime&&/^\d{4}-\d{2}-\d{2}$/.test(o.datetime)?o.datetime.split("-").map(Number):null,a=s?new Date(s[0],s[1]-1,s[2]).getTime():o.datetime?Date.parse(o.datetime):Number.NaN;if(!Number.isFinite(a))continue;let l=lf(a);if(!(l<n||r.some(c=>c.day===l))&&(r.push({day:l,icon:Db(o.condition),high:vo(o.temperature),low:vo(o.templow),rain:vo(o.precipitation),chance:vo(o.precipitation_probability)}),r.length>=e))break}return r}async function uf(i,e){try{return(await i.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:"daily"},target:{entity_id:e},return_response:!0}))?.response?.[e]?.forecast??[]}catch{return null}}var Wi=i=>{let e=Number(i?.state);return i&&Number.isFinite(e)?e:null},Ne=(i,...e)=>e.some(t=>i.includes(t));function Fb(i,e){let t=i.entities?.[e]?.device_id;return t?Object.values(i.entities??{}).filter(n=>n.device_id===t&&!n.hidden).map(n=>n.entity_id).filter(n=>i.states[n]):i.states[e]?[e]:[]}function Lb(i){if(!i)return null;let e=String(i.state),t=/^(\d+):(\d{2})(?::(\d{2}))?$/.exec(e);if(t)return Number(t[1])*60+Number(t[2]);let n=Number(e);if(!Number.isFinite(n))return null;let r=String(i.attributes.unit_of_measurement??"min").toLowerCase();return r==="h"?n*60:r==="s"?n/60:r==="d"?n*1440:n}var Nb=/print|running|busy|druck/,Ob=["print_status","current_stage","print_state","printer_state","current_state","status","state"];function xa(i,e){if(!e||!i.states[e])return null;let t=Fb(i,e),n=t.filter(R=>R.startsWith("sensor.")),r=R=>R?i.states[R]:void 0,o=R=>n.find(L=>R(L,i.states[L])),s=R=>String(R.attributes.unit_of_measurement??""),a=R=>String(R.attributes.device_class??""),l=o((R,L)=>s(L)==="%"&&Ne(R,"progress","fortschritt","completion"));if(!l)return null;let c=Ob.map(R=>o((L,M)=>L.endsWith(R)&&!Number.isFinite(Number(M.state)))).find(Boolean),u=o(R=>Ne(R,"remaining","time_left","restzeit","print_time_left")),d=o((R,L)=>a(L)==="timestamp"&&Ne(R,"end","finish","estimated","ende")),p=o(R=>Ne(R,"current_layer","layer")&&!Ne(R,"total")),f=o(R=>Ne(R,"total_layer","layer_count","total_layers")),h=o((R,L)=>a(L)==="temperature"&&Ne(R,"nozzle","hotend","extruder","tool0","d\xFCse")&&!Ne(R,"target")),_=o((R,L)=>a(L)==="temperature"&&Ne(R,"bed","heater_bed","druckbett")&&!Ne(R,"target")),g=o(R=>Ne(R,"file","job","task_name","gcode","print_name","subtask")),y=t.find(R=>R.startsWith("image.")&&Ne(R,"cover","model","thumbnail","preview"))??t.find(R=>R.startsWith("camera.")&&Ne(R,"thumbnail","preview")),w=String(r(c)?.state??"").toLowerCase(),S=Wi(r(l)),x=w?Nb.test(w)&&!/finish|complete|idle|fertig/.test(w):(S??0)>0&&(S??0)<100,v=r(d)?Date.parse(String(r(d).state)):NaN,T=Lb(r(u)),C=t.map(R=>i.states[R]).filter(R=>typeof R?.attributes.color=="string"&&/^#[0-9a-f]{6}/i.test(String(R.attributes.color))&&Ne(R.entity_id,"tray","ams","filament","spool","external"));C.sort((R,L)=>+!!L.attributes.active-+!!R.attributes.active);let D=r(y)?.attributes.entity_picture;return{status:w||(x?"printing":"idle"),printing:x,progress:S,remaining:T,endsAt:Number.isFinite(v)?v:T!==null&&x?Date.now()+T*6e4:null,layer:Wi(r(p)),layers:Wi(r(f)),nozzle:Wi(r(h)),bed:Wi(r(_)),job:r(g)?.state&&!["unknown","unavailable",""].includes(String(r(g).state))?String(r(g).state):null,picture:typeof D=="string"?D:null,filaments:[...new Set(C.map(R=>String(R.attributes.color).slice(0,7).toLowerCase()))].slice(0,8)}}var wa=i=>/(printer_(3d|cube|multi|large|open|resin|enclosed)|prusa\w*|bambu\w*|voron\w*|ender\w*)$/i.test(i);var Gi=i=>{let e=Number(i?.state);return i&&Number.isFinite(e)?e:null},vt=(i,...e)=>e.some(t=>i.includes(t));function df(i){let e=Gi(i);return e===null?null:String(i.attributes.unit_of_measurement??"W").toLowerCase()==="kw"?e*1e3:e}function zb(i,e){let t=i.entities?.[e]?.device_id;return t?Object.values(i.entities??{}).filter(n=>n.device_id===t&&!n.hidden).map(n=>n.entity_id).filter(n=>i.states[n]):i.states[e]?[e]:[]}function hf(i,e){if(!e||!i.states[e])return null;let t=zb(i,e),n=t.filter(x=>x.startsWith("sensor.")),r=x=>n.find(v=>x(v,i.states[v])),o=x=>x.attributes.device_class==="temperature",s=x=>x.attributes.device_class==="power",a=r((x,v)=>o(v)&&vt(x,"flow","vorlauf","supply","leaving","outlet")&&!vt(x,"target","soll","rate")),l=r((x,v)=>o(v)&&vt(x,"return","rucklauf","r\xFCcklauf","ruecklauf","inlet","entering")&&!vt(x,"target","soll")),c=r((x,v)=>o(v)&&vt(x,"outdoor","outside","aussen","au\xDFen","ambient")),u=r((x,v)=>s(v)&&vt(x,"heat","warme","w\xE4rme","thermal","output","heizleistung")),d=r((x,v)=>s(v)&&x!==u&&!vt(x,"heat_output","thermal")),p=r(x=>vt(x,"cop","leistungszahl"));if(!a&&!l&&!u&&!p)return null;let f=t.map(x=>i.states[x]).find(x=>x.entity_id.startsWith("climate.")),h=r((x,v)=>!Number.isFinite(Number(v.state))&&vt(x,"status","mode","betrieb","operation","state")),_=`${String(f?.attributes.hvac_action??"")} ${String(h?i.states[h].state:"")}`.toLowerCase(),g=df(i.states[u??""]),y=/defrost|abtau/.test(_)?"defrost":/water|dhw|warmwasser|tank/.test(_)?"water":/cool|kühl/.test(_)?"cooling":/heat|heiz/.test(_)||(g??0)>100?"heating":"idle",w=df(i.states[d??""]),S=Gi(i.states[p??""])??(g!==null&&w&&w>50?Math.round(g/w*10)/10:null);return{mode:y,flow:Gi(i.states[a??""]),return:Gi(i.states[l??""]),outside:Gi(i.states[c??""]),power:w,heat:g,cop:S}}var ff=i=>/:heat_pump(_|$)/.test(i);var Sa=i=>/access_point|router|mesh|wifi|repeater/.test(i),pf=(i,...e)=>e.some(t=>i.includes(t));function Bb(i,e){let t=i.entities?.[e]?.device_id;return t?Object.values(i.entities??{}).filter(n=>n.device_id===t&&!n.hidden).map(n=>n.entity_id).filter(n=>i.states[n]):i.states[e]?[e]:[]}function Ma(i,e){if(!e||!i.states[e])return null;let t=Bb(i,e),n=t.find(a=>a.startsWith("sensor.")&&pf(a,"clients","stations","connected_devices","users","ger\xE4te","wlan_clients")&&Number.isFinite(Number(i.states[a].state))),r=t.map(a=>i.states[a]).find(a=>a.entity_id.startsWith("binary_sensor.")&&(a.attributes.device_class==="connectivity"||pf(a.entity_id,"online","connected","status"))),o=i.states[e],s=["unavailable","off","disconnected","offline"].includes(String(r?.state??o.state).toLowerCase())&&(!!r||o.entity_id.startsWith("binary_sensor."));return{clients:n?Number(i.states[n].state):null,online:!s&&o.state!=="unavailable"}}function mf(i){return i.online?(i.clients??0)>=30?[1,.72,.25]:[.3,.7,1]:[1,.3,.3]}function gf(i){let e=0,t=[];for(let n of i){if(!n)continue;let r=n.entity_id.startsWith("binary_sensor.")&&n.attributes.device_class==="connectivity",o=n.entity_id.startsWith("device_tracker.")&&n.attributes.source_type==="router";!r&&!o||(n.state==="on"||n.state==="home"?e++:t.push(String(n.attributes.friendly_name??n.entity_id)))}return{online:e,offline:t}}var Ie=i=>i&&i!=="none"?i:null,xo=i=>{let e=Number(i?.state);return i&&Number.isFinite(e)?e:null},_f=(i,e)=>i?.attributes?.[e],qe=(i,...e)=>e.some(t=>i.includes(t));function Ub(i,e){if(!e)return[];let t=i.entities?.[e]?.device_id;return t?Object.values(i.entities??{}).filter(n=>n.device_id===t&&!n.hidden).map(n=>n.entity_id).filter(n=>i.states[n]):[e]}function tt(i,e,t,n){return e&&i.states[e]?e:t.find(r=>n(r,i.states[r]))??null}function Hb(i,e,t,n){let r=Math.PI/180,o=Math.sin((t-i)*r/2)**2+Math.cos(i*r)*Math.cos(t*r)*Math.sin((n-e)*r/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(o)))}function $b(i){if(!i||["unknown","unavailable","","none","off"].includes(String(i.state).toLowerCase()))return null;let e=String(i.state),t=/^(\d{1,2}):(\d{2})/.exec(e);if(t)return`${t[1].padStart(2,"0")}:${t[2]}`;let n=Date.parse(e);if(Number.isFinite(n)&&/\d{4}-\d{2}-\d{2}/.test(e)){let r=new Date(n);return`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`}return t=/^(\d{1,4})$/.exec(e),t&&Number(t[1])<1440?`${String(Math.floor(Number(t[1])/60)).padStart(2,"0")}:${String(Number(t[1])%60).padStart(2,"0")}`:null}function bf(i,e){let t=e.car??{},n=Ie(t.device)??Ie(t.tracker)??Ie(e.entity),r=Ub(i,n);if(!r.length&&!Ie(t.soc))return null;let o=N=>N.split(".")[0],s=N=>String(_f(N,"device_class")??""),a=N=>String(_f(N,"unit_of_measurement")??""),l=tt(i,Ie(t.soc),r,(N,te)=>o(N)==="sensor"&&a(te)==="%"&&(s(te)==="battery"||qe(N,"battery_level","soc","state_of_charge","ladezustand"))&&!qe(N,"usable")),c=tt(i,Ie(t.range),r,(N,te)=>o(N)==="sensor"&&(s(te)==="distance"||qe(N,"range","reichweite"))&&!qe(N,"odometer","ideal","elevation","kilometerstand")),u=tt(i,null,r,(N,te)=>o(N)==="sensor"&&s(te)==="power"&&qe(N,"charg","lade")),d=Ie(t.charging),p=tt(i,d&&o(d)==="binary_sensor"?d:null,r,(N,te)=>o(N)==="binary_sensor"&&(s(te)==="battery_charging"||qe(N,"charging","charger","laden"))),f=tt(i,Ie(t.plugged),r,(N,te)=>o(N)==="binary_sensor"&&(s(te)==="plug"||qe(N,"plug","cable","kabel"))),h=tt(i,Ie(t.lock),r,N=>o(N)==="lock"),_=tt(i,Ie(t.climate),r,N=>o(N)==="climate"),g=tt(i,d&&/^(switch|input_boolean)\./.test(d)?d:null,r,N=>o(N)==="switch"&&qe(N,"charg","laden")&&!qe(N,"port","klappe")),y=tt(i,Ie(t.tracker),r,N=>o(N)==="device_tracker")??(Ie(e.entity)?.startsWith("device_tracker.")?Ie(e.entity):null),w=tt(i,null,r,(N,te)=>o(N)==="sensor"&&s(te)==="temperature"&&qe(N,"inside","innen","interior","cabin")),S=tt(i,Ie(t.departure),r,N=>/^(sensor|input_datetime|time|datetime)$/.test(o(N))&&qe(N,"departure","abfahrt","depart")),x=r.filter(N=>{let te=i.states[N];return o(N)==="binary_sensor"&&te?.state==="on"&&(["door","opening","window","garage_door"].includes(s(te))||qe(N,"trunk","frunk","kofferraum","tailgate","hatch","klappe","charge_port","ladeklappe"))}),v=N=>N?i.states[N]:void 0,T=xo(v(l)),C=v(c),D=null,R=v(u)??(d&&o(d)==="sensor"?v(d):void 0);if(R){let N=xo(R);N!==null&&(D=Math.max(0,a(R).toLowerCase()==="kw"?N*1e3:N))}let M=(v(p)?.state??v(g)?.state)==="on"||D!==null&&D>50,F=v(f)?.state,W=v(h)?.state,I=v(_),H=v(y),ee=v(Ie(e.entity)),O=ee?["on","home","true","present","occupied","detected","parked"].includes(ee.state.toLowerCase()):H?.state==="home",Z=H&&H.state!=="home"&&H.state!=="not_home"?H.state:null,ae=Z?String(v(`zone.${Z}`)?.attributes.friendly_name??Z):null;return{home:O,soc:T,range:xo(C),rangeUnit:C&&a(C)||"km",chargingW:D,charging:M,plugged:F===void 0?null:F==="on",locked:W===void 0?null:W==="locked",climateOn:I?I.state!=="off"&&I.state!=="unavailable":null,inside:xo(v(w)),where:O?null:ae,distance:O?null:Vb(i,H),open:x.map(N=>Wb(i,N,r)),departure:$b(v(S)),entities:{lock:h,climate:_,charge:g,tracker:y}}}function Vb(i,e){let t=i.states["zone.home"]?.attributes,n=Number(e?.attributes?.latitude),r=Number(e?.attributes?.longitude),o=Number(t?.latitude??i.config?.latitude),s=Number(t?.longitude??i.config?.longitude);return[n,r,o,s].every(Number.isFinite)?Math.round(Hb(n,r,o,s)*10)/10:null}function Wb(i,e,t){let n=String(i.states[e]?.attributes.friendly_name??e.split(".")[1]),r=t.map(s=>String(i.states[s]?.attributes.friendly_name??"")).reduce((s,a)=>{let l=0;for(;l<s.length&&l<a.length&&s[l]===a[l];)l++;return s.slice(0,l)}),o=n.slice(r.length).trim();return o.length>=2?o:n}function yf(i){return i===null?"#8aa0c8":i<20?"#f87171":i<50?"#facc15":"#4ade80"}function ct(i,e){let t=Math.abs(e);return t>=1e3?`${X(i,t/1e3,t>=1e4?1:2)} kW`:`${Math.round(t)} W`}function Kn(i,e){let n=2*Math.PI*22;return m`<svg class="live-ring" viewBox="0 0 54 54" aria-hidden="true">
    ${be`<circle cx="27" cy="27" r=${22} class="live-ring-bg"></circle>
    <circle cx="27" cy="27" r=${22} stroke=${e} stroke-dasharray=${`${(n*Math.max(0,Math.min(1,i))).toFixed(1)} ${n.toFixed(1)}`} transform="rotate(-90 27 27)" class="live-ring-fg"></circle>`}
  </svg>`}function Gb(i,e,t,n){let r=e.summary,o=c=>E(i,c),s=e.autarky,a=n?m`<button class="live-fold" title=${o(n.folded?"live_unfold":"live_fold")} aria-label=${o(n.folded?"live_unfold":"live_fold")} aria-expanded=${!n.folded} @click=${n.toggle}>${n.folded?"+":"\u2212"}</button>`:b;if(n?.folded){let c=r.solar!==null?`\u2600 ${ct(i,r.solar)}`:r.consumption!==null?`\u2302 ${ct(i,r.consumption)}`:null;return m`<div class="live-card live-card-house live-folded" data-i=${t}>
      ${s!==null?m`<div class="live-own">${Kn(s,s>.95?"#4ade80":s>.6?"#facc15":"#f87171")}<div class="live-own-text"><b>${Math.round(s*100)}%</b></div></div>`:b}
      ${c?m`<b>${c}</b>`:s===null?m`<b>⌂</b>`:b}
      ${a}
    </div>`}let l=[];if(r.solar!==null&&l.push(m`<div class="live-row live-solar"><span>☀ ${o("energy_solar")}</span><b>${ct(i,r.solar)}</b></div>`),r.consumption!==null&&l.push(m`<div class="live-row live-house"><span>⌂ ${o("energy_consumption")}</span><b>${ct(i,r.consumption)}</b></div>`),r.rest!==void 0&&r.rest!==null&&l.push(m`<div class="live-row live-house"><span>⌂ ${o("energy_rest")}</span><b>${ct(i,r.rest)}</b></div>`),r.battery!==null||r.soc!==null){let c=r.battery===null||Math.abs(r.battery)<15?"energy_battery":r.battery>0?"energy_battery_discharging":"energy_battery_charging";l.push(m`<div class="live-row live-battery"><span>▮ ${o(c)}</span><b>${r.soc!==null?`${Math.round(r.soc)} %`:""}${r.battery!==null&&Math.abs(r.battery)>=15?` \xB7 ${ct(i,Math.abs(r.battery))}`:""}</b></div>`)}if(r.grid!==null){let c=r.grid<-15;l.push(m`<div class="live-row ${c?"live-export":"live-import"}"><span>⇄ ${o(c?"energy_grid_export":"energy_grid_import")}</span><b>${ct(i,r.grid)}</b></div>`)}for(let c of e.meters??[])l.push(m`<div class="live-row live-meter"><span>${c.icon} ${c.label}</span><b>${c.value}</b></div>`);return m`<div class="live-card live-card-house" data-i=${t}>
    ${a}
    ${s!==null?m`<div class="live-own">${Kn(s,s>.95?"#4ade80":s>.6?"#facc15":"#f87171")}<div class="live-own-text"><b>${Math.round(s*100)} %</b><span>${o("live_autarky")}</span></div></div>`:b}
    <div class="live-rows">${l}</div>
    ${Kb(i,e.curves)} ${qb(i,e.week)}
  </div>`}function qb(i,e){if(!e)return b;let t=[...e.solar,...e.use].filter(c=>c!==null&&c>0);if(!t.length)return b;let n=Math.max(...t)*1.1||1,[r,o]=[150,30],s=r/7,a=(c,u,d)=>c===null||c<=0?b:be`<rect x=${u.toFixed(1)} y=${(o-c/n*o).toFixed(1)} width=${(s*.36).toFixed(1)} height=${(c/n*o).toFixed(1)} class=${d}></rect>`,l=c=>c.reduce((u,d)=>u+(d??0),0);return m`<div class="live-day live-week" title=${E(i,"live_week_hint",{solar:X(i,l(e.solar),0),use:X(i,l(e.use),0)})}>
    <svg viewBox=${`0 0 ${r} ${o}`} preserveAspectRatio="none" aria-hidden="true">
      ${e.days.map((c,u)=>be`${a(e.solar[u],u*s+s*.1,"live-week-solar")}${a(e.use[u],u*s+s*.5,"live-week-use")}`)}
    </svg>
    <span>7 ${E(i,"live_days")}</span>
  </div>`}function Kb(i,e){if(!e)return b;let t=[...e.solar,...e.use].filter(l=>l!==null);if(t.length<4)return b;let n=Math.max(...t)*1.08||1,[r,o]=[150,34],s=Pi(e.solar,r,o,n),a=Pi(e.use,r,o,n);return m`<div class="live-day" title=${E(i,"live_day_hint")}>
    <svg viewBox=${`0 0 ${r} ${o}`} preserveAspectRatio="none" aria-hidden="true">
      ${s?be`<path d=${`${s}L${r},${o}L0,${o}Z`} class="live-day-solar"></path>`:b}
      ${a?be`<path d=${a} class="live-day-use"></path>`:b}
    </svg>
    <span>24 h</span>
  </div>`}function Xb(i,e,t,n,r){let o=e.car,s=(p,f)=>E(i,p,f),a=yf(o.soc),l=o.home?o.charging?`\u26A1 ${s("live_car_charging")}${o.chargingW?` \xB7 ${ct(i,o.chargingW)}`:""}`:o.plugged?`\u{1F50C} ${s("live_car_plugged")}`:"":`${s("live_car_away")}${o.where?` \xB7 ${o.where}`:""}${o.distance!==null?` \xB7 ${X(i,o.distance,o.distance<10?1:0)} km`:""}`,c=o.entities,u=r?m`<button class="live-fold" title=${s(r.folded?"live_unfold":"live_fold")} aria-label=${s(r.folded?"live_unfold":"live_fold")} aria-expanded=${!r.folded} @click=${r.toggle}>${r.folded?"+":"\u2212"}</button>`:b,d=(p,f,h,_)=>m`<button class="live-btn ${p?"live-on":""}" title=${f} aria-label=${f} aria-pressed=${p??!1} @click=${g=>(g.stopPropagation(),_())}>${h}</button>`;return r?.folded?m`<div class="live-card live-card-car live-folded ${o.charging?"live-charging":""} ${o.home?"":"live-away"}" data-i=${t} style=${`--live-soc:${a}`} title=${e.name}>
      <div class="live-own">
        ${Kn((o.soc??0)/100,a)}
        <div class="live-own-text"><b>${o.soc!==null?`${Math.round(o.soc)} %`:"\u{1F697}"}</b></div>
      </div>
      ${u}
    </div>`:m`<div class="live-card live-card-car ${o.charging?"live-charging":""} ${o.home?"":"live-away"}" data-i=${t} style=${`--live-soc:${a}`}>
    ${u}
    <div class="live-own">
      ${Kn((o.soc??0)/100,a)}
      <div class="live-own-text"><b>${o.soc!==null?`${Math.round(o.soc)} %`:"\u2013"}</b><span>${o.range!==null?`${Math.round(o.range)} ${o.rangeUnit}`:""}</span></div>
    </div>
    <div class="live-rows">
      <div class="live-title">${e.name}</div>
      ${l?m`<div class="live-status">${l}</div>`:b}
      ${o.inside!==null?m`<div class="live-status">🌡 ${X(i,o.inside,1)} °C</div>`:b}
      ${o.departure?m`<div class="live-status">⏰ ${s("live_car_departure",{time:o.departure})}</div>`:b}
      ${o.open.length?m`<div class="live-status live-warn">⚠ ${s("live_car_open",{parts:o.open.join(", ")})}</div>`:b}
      <div class="live-actions">
        ${c.lock?d(o.locked,s(o.locked?"live_car_unlock":"live_car_lock"),o.locked?"\u{1F512}":"\u{1F513}",()=>{o.locked&&!confirm(s("live_car_unlock_confirm",{name:e.name}))||n("lock",o.locked?"unlock":"lock",c.lock)}):b}
        ${c.climate?d(o.climateOn,s("live_car_climate"),"\u2744",()=>n(c.climate.split(".")[0],o.climateOn?"turn_off":"turn_on",c.climate)):b}
        ${c.charge&&o.home?d(o.charging,s("live_car_charge"),"\u26A1",()=>n(c.charge.split(".")[0],"toggle",c.charge)):b}
      </div>
    </div>
  </div>`}function Yb(i,e){let t=e.game,n=t.since!==null?E(i,"live_game_since",{time:new Intl.DateTimeFormat(i?.language??navigator.language,{hour:"2-digit",minute:"2-digit"}).format(new Date(t.since))}):"",r=[e.artist,n].filter(Boolean).join(" \xB7 ");return m`<div class="live-status live-game-who">${t.avatar?m`<img class="live-avatar" src=${t.avatar} alt="" loading="lazy" />`:b}<span>${r||e.name}</span></div>
    ${t.achievements?m`<div class="live-status" title=${E(i,"live_game_achievements")}>🏆 ${t.achievements}</div>`:b}`}function Zb(i,e,t,n){let r=e.media,o=l=>E(i,l),s=`rgb(${r.color.join(",")})`,a=(l,c,u)=>m`<button class="live-btn" title=${l} aria-label=${l} @click=${d=>(d.stopPropagation(),n("media_player",u,r.entity))}>${c}</button>`;return m`<div class="live-card live-card-media" data-i=${t} style=${`--live-soc:${s}`} @click=${r.game?b:l=>l.currentTarget.classList.toggle("live-open")}>
    ${r.picture?m`<img class="live-cover" src=${r.picture} alt="" loading="lazy" />`:m`<div class="live-cover live-cover-none">♪</div>`}
    <div class="live-rows">
      <div class="live-title" title=${r.title}>${r.title||r.name}</div>
      ${r.game?Yb(i,r):m`<div class="live-status">${r.artist||r.app||r.name}</div>`}
      ${r.game?b:m`<div class="live-actions">
            ${a(o("live_media_prev"),"\u23EE","media_previous_track")} ${a(o("live_media_playpause"),"\u23EF","media_play_pause")} ${a(o("live_media_next"),"\u23ED","media_next_track")}
            ${r.volume!==null?m`<input
                  class="live-volume"
                  type="range"
                  min="0"
                  max="100"
                  .value=${String(Math.round(r.volume*100))}
                  aria-label=${o("live_media_volume")}
                  @click=${l=>l.stopPropagation()}
                  @change=${l=>n("media_player","volume_set",r.entity,{volume_level:Number(l.target.value)/100})}
                />`:b}
          </div>`}
    </div>
  </div>`}function vf(i){let e=[...i.querySelectorAll(".live-card")].filter(u=>u.style.visibility!=="hidden"),t=[],n=e[0]?.parentElement?.clientWidth??0,r=e.map(u=>{let[d,p]=[Number(u.dataset.x),u.offsetWidth],f=n?n>p+16?Math.min(Math.max(d,p/2+8),n-p/2-8):n/2:d;return u.style.setProperty("--live-dx",`${Math.round(d-f)}px`),{el:u,x:f,y:Number(u.dataset.y),w:p,h:u.offsetHeight}}).sort((u,d)=>d.y-u.y),o=e[0]?.parentElement?.getBoundingClientRect(),s=i.host,l=(s?s.getRootNode().querySelector?.(".nf-card-rooms"):null)?.getBoundingClientRect(),c=o&&l&&l.height>0&&l.bottom>o.top?l.bottom-o.top+8:0;for(let u of r){let d=Math.max(u.y,c+u.h);for(let f=0;f<12;f++){let h={x0:u.x-u.w/2,x1:u.x+u.w/2,y0:d-u.h,y1:d},_=t.find(g=>h.x0<g.x1+6&&h.x1>g.x0-6&&h.y0<g.y1+6&&h.y1>g.y0-6);if(!_||(d=Math.max(_.y0-8,c+u.h),d===c+u.h&&_.y0-8<d))break}t.push({x0:u.x-u.w/2,x1:u.x+u.w/2,y0:d-u.h,y1:d});let p=Math.max(0,u.y-d);u.el.style.transform=`translate(${Math.round(u.x)}px, ${Math.round(d)}px) translate(-50%, -100%)`,u.el.style.setProperty("--live-thread",`${Math.round(18+p)}px`)}}function jb(i,e,t){let n=e.printer,r=(c,u)=>E(i,c,u),o=n.progress??0,s=c=>new Intl.DateTimeFormat(i?.language??navigator.language,{hour:"2-digit",minute:"2-digit"}).format(new Date(c)),a=n.remaining!==null?n.remaining>=60?`${Math.floor(n.remaining/60)} h ${Math.round(n.remaining%60)} min`:`${Math.round(n.remaining)} min`:null,l=[n.nozzle!==null?`${r("printer_nozzle")} ${Math.round(n.nozzle)}\xB0`:null,n.bed!==null?`${r("printer_bed")} ${Math.round(n.bed)}\xB0`:null].filter(Boolean).join(" \xB7 ");return m`<div class="live-card live-card-printer ${n.printing?"live-charging":""}" data-i=${t}>
    <div class="live-own">
      ${n.picture?m`<img class="live-print-pic" src=${n.picture} alt="" />`:Kn(o/100,n.printing?"#38bdf8":"#8aa0c8")}
      <div class="live-own-text"><b>${n.progress!==null?`${Math.round(o)} %`:"\u2013"}</b><span>${r(`printer_${n.printing?"printing":/finish|complete|fertig/.test(n.status)?"done":/pause/.test(n.status)?"paused":/error|fail/.test(n.status)?"error":"idle"}`)}</span></div>
    </div>
    <div class="live-rows">
      <div class="live-title">${e.name}</div>
      ${n.job?m`<div class="live-status">${n.job}</div>`:b}
      ${n.printing&&(n.endsAt||a)?m`<div class="live-status">⏱ ${[a,n.endsAt?r("printer_done_at",{time:s(n.endsAt)}):null].filter(Boolean).join(" \xB7 ")}</div>`:b}
      ${n.layer!==null?m`<div class="live-status">▤ ${r("printer_layer")} ${n.layer}${n.layers?` / ${n.layers}`:""}</div>`:b}
      ${l?m`<div class="live-status">🌡 ${l}</div>`:b}
      ${n.filaments.length?m`<div class="live-filaments">${n.filaments.map(c=>m`<i style=${`background:${c}`}></i>`)}</div>`:b}
    </div>
  </div>`}function Jb(i,e,t){let n=e.pump,r=a=>E(i,a),o=a=>a===null?"\u2013":`${X(i,a,1)}\xB0`,s={heating:"\u{1F525}",water:"\u{1F6BF}",cooling:"\u2744",defrost:"\u{1F9CA}",idle:"\u23F8"}[n.mode];return m`<div class="live-card live-card-heatpump ${n.mode==="idle"?"":"live-charging"}" data-i=${t}>
    <div class="live-own">
      ${Kn(Math.min(1,(n.cop??0)/6),(n.cop??0)>=3.5?"#4ade80":(n.cop??0)>=2.5?"#facc15":"#fb923c")}
      <div class="live-own-text"><b>${n.cop!==null?X(i,n.cop,1):s}</b><span>${n.cop!==null?"COP":""}</span></div>
    </div>
    <div class="live-rows">
      <div class="live-title">${e.name}</div>
      <div class="live-status">${s} ${r(`heatpump_${n.mode}`)}</div>
      ${n.flow!==null||n.return!==null?m`<div class="live-row live-heat"><span>${r("heatpump_flow_return")}</span><b>${o(n.flow)} → ${o(n.return)}</b></div>`:b}
      ${n.heat!==null?m`<div class="live-row live-heat"><span>${r("heatpump_heat")}</span><b>${ct(i,n.heat)}</b></div>`:b}
      ${n.power!==null?m`<div class="live-row live-house"><span>${r("heatpump_power")}</span><b>${ct(i,n.power)}</b></div>`:b}
      ${n.outside!==null?m`<div class="live-status">🌡 ${r("heatpump_outside")} ${o(n.outside)}</div>`:b}
    </div>
  </div>`}function xf(i,e,t,n,r){return e.length?m`<div class="live-cards">
    ${e.map((o,s)=>o.kind==="house"?Gb(i,o,s,n):o.kind==="car"?Xb(i,o,s,t,r):o.kind==="printer"?jb(i,o,s):o.kind==="heatpump"?Jb(i,o,s):Zb(i,o,s,t))}
  </div>`:b}var wf=fe`
  .live-cards {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 2;
    container-type: size;
  }
  /* a phone: the cards keep to the screen, the house card leaves its week out */
  @container (max-width: 480px) {
    .live-card {
      gap: 8px;
      padding: 8px 10px;
      font-size: 12px;
    }
    .live-card-house:not(.live-folded) {
      padding-right: 28px;
    }
    .live-card-house .live-week {
      display: none;
    }
    .live-rows {
      min-width: 0;
    }
  }
  .live-card {
    position: absolute;
    left: 0;
    top: 0;
    visibility: hidden;
    pointer-events: auto;
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 10px 14px;
    border-radius: calc(var(--nf-radius) + 4px);
    background: var(--nf-chrome);
    box-shadow: var(--nf-shadow);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: var(--nf-text);
    font-size: 13px;
    line-height: 1.35;
    white-space: nowrap;
    will-change: transform;
  }
  .live-card::after {
    /* a thin glowing thread down to the point the card belongs to */
    content: "";
    position: absolute;
    left: clamp(12px, calc(50% + var(--live-dx, 0px)), calc(100% - 12px));
    bottom: calc(-1 * var(--live-thread, 18px));
    width: 1px;
    height: var(--live-thread, 18px);
    background: linear-gradient(color-mix(in srgb, var(--nf-text) 45%, transparent), transparent);
  }
  .live-fold {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 20px;
    height: 20px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: color-mix(in srgb, var(--nf-text) 10%, transparent);
    color: var(--nf-text);
    font: inherit;
    font-size: 13px;
    line-height: 20px;
    cursor: pointer;
    opacity: 0.7;
  }
  .live-fold:hover,
  .live-fold:focus-visible {
    opacity: 1;
    background: color-mix(in srgb, var(--nf-text) 20%, transparent);
  }
  .live-card-house:not(.live-folded),
  .live-card-car:not(.live-folded) {
    padding-right: 30px;
  }
  .live-folded {
    padding: 6px 30px 6px 8px;
    gap: 8px;
  }
  .live-folded .live-own,
  .live-folded .live-ring {
    width: 38px;
    height: 38px;
  }
  .live-folded .live-own-text b {
    font-size: 11px;
  }
  /* a finger needs more than 20 px */
  @media (pointer: coarse) {
    .live-fold {
      width: 28px;
      height: 28px;
      line-height: 28px;
    }
    .live-card-house:not(.live-folded),
    .live-card-car:not(.live-folded) {
      padding-right: 38px;
    }
    .live-folded {
      padding-right: 38px;
    }
  }
  .live-rows {
    display: grid;
    gap: 2px;
    min-width: 150px;
  }
  .live-row {
    display: flex;
    justify-content: space-between;
    gap: 14px;
  }
  .live-day {
    position: relative;
    margin-top: 6px;
  }
  .live-day svg {
    display: block;
    width: 100%;
    height: 34px;
  }
  .live-day-solar {
    fill: rgba(250, 204, 21, 0.35);
    stroke: #facc15;
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .live-week svg {
    height: 30px;
  }
  .live-week-solar {
    fill: rgba(250, 204, 21, 0.6);
  }
  .live-week-use {
    fill: rgba(232, 238, 255, 0.18);
    stroke: #e8eeff;
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .live-day-use {
    fill: none;
    stroke: #e8eeff;
    stroke-width: 1.4;
    vector-effect: non-scaling-stroke;
  }
  .live-day span {
    position: absolute;
    right: 2px;
    top: 0;
    font-size: 9px;
    opacity: 0.6;
  }
  .live-row span {
    opacity: 0.8;
  }
  .live-solar b {
    color: color-mix(in srgb, #ffd166 72%, var(--nf-text));
  }
  .live-battery b {
    color: color-mix(in srgb, #4ade80 72%, var(--nf-text));
  }
  .live-import b {
    color: color-mix(in srgb, #f87193 72%, var(--nf-text));
  }
  .live-export b {
    color: color-mix(in srgb, #38dcf5 72%, var(--nf-text));
  }
  .live-house b {
    color: color-mix(in srgb, #b6c2ff 72%, var(--nf-text));
  }
  .live-title {
    font-weight: 600;
    font-size: 13px;
  }
  .live-status {
    opacity: 0.85;
  }
  .live-print-pic {
    width: 54px;
    height: 54px;
    border-radius: 12px;
    object-fit: cover;
    background: rgba(255, 255, 255, 0.06);
  }
  .live-filaments {
    display: flex;
    gap: 4px;
    margin-top: 2px;
  }
  .live-filaments i {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.4);
  }
  .live-warn {
    color: #fbbf24;
    opacity: 1;
  }
  .live-actions {
    display: flex;
    gap: 6px;
    margin-top: 4px;
  }
  .live-btn {
    font: inherit;
    font-size: 14px;
    width: 32px;
    height: 28px;
    border-radius: 9px;
    border: none;
    background: var(--nf-fill);
    color: inherit;
    cursor: pointer;
  }
  .live-btn.live-on {
    background: color-mix(in srgb, var(--live-soc, #4ade80) 30%, transparent);
    border-color: var(--live-soc, #4ade80);
  }
  .live-card-car {
    border-color: color-mix(in srgb, var(--live-soc) 60%, transparent);
    box-shadow: 0 0 22px color-mix(in srgb, var(--live-soc) 30%, transparent), inset 0 0 18px rgba(120, 200, 255, 0.06);
  }
  .live-card-car.live-charging {
    animation: live-charge 1.6s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .live-card-car.live-charging {
      animation: none;
    }
  }
  @keyframes live-charge {
    50% {
      box-shadow: 0 0 34px color-mix(in srgb, var(--live-soc) 55%, transparent), inset 0 0 18px rgba(120, 200, 255, 0.1);
    }
  }
  .live-card-car.live-away {
    opacity: 0.85;
    border-style: dashed;
  }
  /* phones: only the house and the car, the media cards would cover the rooms */
  .nf-narrow .live-card-media {
    display: none;
  }
  .live-card-media {
    border-color: color-mix(in srgb, var(--live-soc) 55%, transparent);
    box-shadow: 0 0 22px color-mix(in srgb, var(--live-soc) 28%, transparent), inset 0 0 18px rgba(120, 200, 255, 0.06);
  }
  .live-card-media .live-title {
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .live-card-media {
    cursor: pointer;
    padding: 7px 12px 7px 7px;
  }
  .live-card-media .live-actions {
    display: none;
  }
  .live-card-media.live-open .live-actions {
    display: flex;
  }
  .live-game-who {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .live-avatar {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    object-fit: cover;
    flex: none;
  }
  .live-card-media.live-open {
    z-index: 5;
  }
  .live-cover {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    object-fit: cover;
    box-shadow: 0 0 14px color-mix(in srgb, var(--live-soc) 40%, transparent);
  }
  .live-cover-none {
    display: grid;
    place-items: center;
    font-size: 24px;
    background: color-mix(in srgb, var(--live-soc) 25%, transparent);
  }
  .live-volume {
    width: 80px;
    accent-color: var(--live-soc);
  }
  .live-own {
    position: relative;
    width: 54px;
    height: 54px;
  }
  .live-ring {
    width: 54px;
    height: 54px;
  }
  .live-ring-bg {
    fill: none;
    stroke: color-mix(in srgb, var(--nf-text) 10%, transparent);
    stroke-width: 5;
  }
  .live-ring-fg {
    fill: none;
    stroke-width: 5;
    stroke-linecap: round;
    transition: stroke-dasharray 0.6s ease;
  }
  .live-own-text {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    text-align: center;
  }
  .live-own-text b {
    font-size: 13px;
  }
  .live-own-text span {
    font-size: 8.5px;
    opacity: 0.75;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .live-fold,
  .live-btn {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .live-fold:active,
  .live-btn:active {
    transform: scale(0.96);
  }
  @media (prefers-reduced-motion: reduce) {
    .live-fold:active,
    .live-btn:active {
      transform: none;
    }
  }
`;function wo(i){return i.toLocaleLowerCase().normalize("NFD").replace(new RegExp("\\p{M}","gu"),"")}var ka=i=>i.points.length>=3;function Sf(i,e,t){return i.rooms.filter(ka).find(n=>$([e,t],n.points))}function Qb(i,e,t,n){let r=[];for(let a of e.rooms.filter(ka)){let[l,c]=Pt(a.points);r.push({kind:"room",name:a.name,where:n?e.name:"",floorId:e.id,roomId:a.id,entity:null,icon:null,x:l,z:c,y:0})}let o=new Set,s=(a,l,c,u)=>{if(o.has(a)||!(a in i.states))return;o.add(a);let d=Sf(e,l,c),p=[d?.name,n?e.name:void 0].filter(f=>!!f).join(" \xB7 ");r.push({kind:"device",name:G(i,a),where:p,floorId:e.id,roomId:d?.id??null,entity:a,icon:V(a),x:l,z:c,y:u})};for(let a of e.placements){let l=a.y??Tn(V(a.entity_id)??"sensor",Ze(e,a.x,a.z),a.mount);s(a.entity_id,a.x,a.z,l)}for(let a of e.furniture){let l=t.get(a.id),c=l?.entity??l?.power;if(!c)continue;let u=Ze(e,a.x,a.z)-.3;s(c,a.x,a.z,Math.min(u,Math.max(.5,a.h)))}for(let a of e.notes??[]){if(!a.text)continue;let l=Sf(e,a.x,a.z),c=[l?.name,n?e.name:void 0].filter(u=>!!u).join(" \xB7 ");r.push({kind:"note",name:`\u270E ${a.text.length>60?`${a.text.slice(0,59)}\u2026`:a.text}`,where:c,floorId:e.id,roomId:l?.id??null,entity:null,icon:null,x:a.x,z:a.z,y:1.3})}return r}function Mf(i,e){let t=Qt(i,e.floors),n=e.floors.length>1,r=e.floors.flatMap(o=>Qb(i,o,t,n));for(let o of e.settings.circuits??[]){let s=e.floors.flatMap(d=>d.rooms.filter(p=>o.rooms.includes(p.id)&&ka(p)).map(p=>({f:d,r:p})));if(!s.length)continue;let[{f:a,r:l}]=s,[c,u]=Pt(l.points);r.push({kind:"circuit",name:`\u{1F50C} ${o.name}`,where:s.map(d=>d.r.name).join(", "),floorId:a.id,roomId:l.id,entity:null,icon:null,x:c,z:u,y:0})}return r}function ey(i,e){return(wo(i.name).startsWith(e)?0:2)+(i.kind==="room"?0:1)}function kf(i,e,t=8){let n=wo(e).split(/\s+/).filter(Boolean);if(n.length===0)return[];let r=wo(e.trim());return i.filter(o=>{let s=wo([o.name,o.where,o.entity].filter(Boolean).join(" "));return n.every(a=>s.includes(a))}).map(o=>({item:o,cost:ey(o,r)})).sort((o,s)=>o.cost-s.cost||o.item.name.localeCompare(s.item.name)).slice(0,t).map(o=>o.item)}var ty=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[190,90,255],[255,95,210],[255,70,70],[120,255,150]],ny=[2200,2700,3200,4e3,5e3,6500],iy=["hs","rgb","rgbw","rgbww","xy"],ry=4,Af=16,Ef=32,oy=128;function Ea(i){let e=i.attributes.supported_color_modes??[],t=e.some(n=>iy.includes(n));return{dim:e.some(n=>n!=="onoff"),color:t,temp:e.includes("color_temp")}}function Ta(i){return((i.attributes.supported_features??0)&ry)!==0&&typeof i.attributes.current_position=="number"}var Aa=class extends Ae{static properties={hass:{attribute:!1},entity:{attribute:!1},car:{attribute:!1},presets:{attribute:!1},confirmSwitch:{type:Boolean},myPosition:{attribute:!1},low:{type:Boolean,reflect:!0}};t(e,t){return E(this.hass,e,t)}ask(){return!this.confirmSwitch||confirm(this.t("confirm_switch",{name:G(this.hass,this.entity)}))}call(e,t,n={}){this.hass.callService(e,t,{entity_id:this.entity,...n})}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}details(){Ce(this,this.entity),this.close()}ring(e){let t=e.length;return e.map((n,r)=>{let o=r/t*Math.PI*2-Math.PI/2;return m`<div class="qm-at" style="left:${50+Math.cos(o)*39}%;top:${50+Math.sin(o)*39}%">${n}</div>`})}renderLight(e){let t=Ea(e),n=e.state==="on",r=n&&typeof e.attributes.brightness=="number"?Math.round(e.attributes.brightness/2.55):n?100:0,o=Array.isArray(e.attributes.rgb_color)?e.attributes.rgb_color.slice(0,3):null,s=o?`#${o.map(f=>Math.max(0,Math.min(255,Math.round(f))).toString(16).padStart(2,"0")).join("")}`:"#ffb547",a=f=>!!o&&Math.abs(o[0]-f[0])+Math.abs(o[1]-f[1])+Math.abs(o[2]-f[2])<45,l=t.color?ty.map(f=>m`<button class="qm-swatch ${a(f)?"qm-swatch-on":""}" style="background:rgb(${f.join(",")});color:rgb(${f.join(",")})" aria-label=${`RGB ${f.join(", ")}`} @click=${()=>this.call("light","turn_on",{rgb_color:f})}></button>`):t.temp?ny.map(f=>m`<button class="qm-swatch" style="background:${sy(f)}" aria-label=${`${f} K`} @click=${()=>this.call("light","turn_on",{color_temp_kelvin:f})}></button>`):[],c=n&&o?`background:rgb(${o.join(",")});box-shadow:0 0 26px rgba(${o.join(",")},0.55)`:"",u=e.attributes.min_color_temp_kelvin??2200,d=e.attributes.max_color_temp_kelvin??6500,p=e.attributes.color_temp_kelvin??Math.round((u+d)/2);return m`<div class="qm-ring ${l.length?t.color?"qm-color-ring":"":"qm-ring-small"}">
        ${this.ring(l)}
        <button class="qm-power ${n?"qm-on":""}" style=${c} aria-pressed=${n} @click=${()=>this.ask()&&this.call("light","toggle")}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
          <b>${n?`${r} %`:this.t("qm_off")}</b>
        </button>
      </div>
      ${t.dim?m`<input
            class="qm-slider"
            type="range"
            min="1"
            max="100"
            .value=${String(Math.max(1,r))}
            aria-label=${this.t("brightness")}
            @change=${f=>this.call("light","turn_on",{brightness_pct:Number(f.target.value)})}
          />`:b}
      ${t.color||t.temp?m`<div class="qm-color-bar">
            ${t.color?m`<label class="qm-pick" title=${this.t("color_pick")}>
                  <input
                    type="color"
                    .value=${s}
                    @input=${f=>{let h=f.target.value;this.call("light","turn_on",{rgb_color:[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]})}}
                  />
                </label>`:b}
            ${t.temp?m`<input
                  class="qm-temp-slider"
                  type="range"
                  min=${u}
                  max=${d}
                  step="100"
                  .value=${String(p)}
                  aria-label=${this.t("color_temp")}
                  @change=${f=>this.call("light","turn_on",{color_temp_kelvin:Number(f.target.value)})}
                />`:b}
          </div>`:b}`}renderCover(e){let t=typeof e.attributes.current_position=="number"?e.attributes.current_position:null,n=e.state==="opening"||e.state==="closing",r=Ta(e),o=(u,d,p,f=!1)=>m`<button class="qm-swatch qm-slot ${f?"qm-slot-on":""}" aria-label=${d} @click=${p}>${u}</button>`,s=u=>t!==null&&Math.abs(t-u)<3,a=[o("\u25B2",this.t("cover_open"),()=>this.ask()&&this.call("cover","open_cover"),s(100)),...r?[75,50].map(u=>o(`${u}`,`${u} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:u}),s(u))):[],o("\u25BC",this.t("cover_close"),()=>this.ask()&&this.call("cover","close_cover"),s(0)),...r?[25].map(u=>o(`${u}`,`${u} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:u}),s(u))):[],o("\u25A0",this.t("cover_stop"),()=>this.call("cover","stop_cover"),n),...this.myPosition!=null?[o("My",this.t("cover_my_go",{p:this.myPosition}),()=>this.ask()&&(r?this.call("cover","set_cover_position",{position:this.myPosition}):this.call("cover","stop_cover")),s(this.myPosition))]:[]],l=t===null?e.state==="closed"?100:0:100-t,c=t!==null||n||e.state==="open"||e.state==="closed";return m`<div class="qm-ring">
        ${this.ring(a)}
        <button
          class="qm-power qm-blind ${c&&l<100?"qm-on":""}"
          style="--closed:${l}%"
          ?disabled=${!c}
          aria-label=${n?this.t("cover_stop"):l>50?this.t("cover_open"):this.t("cover_close")}
          @click=${()=>n?this.call("cover","stop_cover"):this.ask()&&this.call("cover",l>50?"open_cover":"close_cover")}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16M5 4v15M19 4v15M7 8h10M7 12h10M7 16h10" /></svg>
          <b>${t!==null?`${t} %`:ye(this.hass,e)}</b>
        </button>
      </div>
      ${r?m`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(t??0)}
            aria-label=${this.t("position")}
            @change=${u=>this.call("cover","set_cover_position",{position:Number(u.target.value)})}
          />`:b}
      ${this.renderTilt(e)}`}renderTilt(e){let t=(e.attributes.supported_features??0)|0,n=typeof e.attributes.current_tilt_position=="number"?e.attributes.current_tilt_position:null;return t&oy&&n!==null?m`<label class="qm-tilt"
        ><span>${this.t("cover_tilt")} · ${n} %</span>
        <input
          class="qm-slider"
          type="range"
          min="0"
          max="100"
          .value=${String(n)}
          aria-label=${this.t("cover_tilt")}
          @change=${r=>this.call("cover","set_cover_tilt_position",{tilt_position:Number(r.target.value)})}
      /></label>`:t&(Af|Ef)?m`<div class="qm-tilt-buttons">
        ${t&Af?m`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","open_cover_tilt")}>${this.t("cover_tilt_open")}</button>`:b}
        ${t&Ef?m`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","close_cover_tilt")}>${this.t("cover_tilt_close")}</button>`:b}
      </div>`:b}renderToggle(e){let t=e.state==="on"||e.state==="unlocked"||e.state==="playing",n=e.entity_id.split(".")[0];return m`<div class="qm-ring qm-ring-small">
      <button
        class="qm-power ${t?"qm-on":""}"
        aria-pressed=${t}
        @click=${()=>this.ask()&&(n==="lock"?this.call("lock",t?"lock":"unlock"):this.call("homeassistant","toggle"))}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
        <b>${ye(this.hass,e)}</b>
      </button>
    </div>`}renderMedia(e){let t=!["off","standby","unavailable","unknown"].includes(e.state),n=e.state==="playing",r=e.attributes,o=typeof r.volume_level=="number"?Math.round(r.volume_level*100):null,s=Array.isArray(r.source_list)?r.source_list.slice(0,24):[],a=[r.media_title,r.media_artist].filter(d=>typeof d=="string"&&d).join(" \xB7 "),l=d=>m`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d=${d} /></svg>`,c=(d,p,f,h=!1)=>m`<button class="qm-swatch qm-slot ${h?"qm-slot-on":""}" aria-label=${p} title=${p} @click=${f}>${d}</button>`,u=t?[c(l(n?"M6 5h4v14H6zM14 5h4v14h-4z":"M8 5v14l11-7z"),this.t(n?"media_pause":"media_play"),()=>this.call("media_player","media_play_pause"),n),c(l("M6 6h2v12H6zm3.5 6 8.5 6V6z"),this.t("media_previous"),()=>this.call("media_player","media_previous_track")),c(l("M16 6h2v12h-2zM6 18l8.5-6L6 6z"),this.t("media_next"),()=>this.call("media_player","media_next_track"))]:[];return m`<div class="qm-ring ${u.length?"":"qm-ring-small"}">
        ${this.ring(u)}
        <button class="qm-power ${t?"qm-on":""}" aria-pressed=${t} @click=${()=>this.ask()&&this.call("media_player",t?"turn_off":"turn_on")}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
          <b>${o!==null&&t?`${o} %`:ye(this.hass,e)}</b>
        </button>
      </div>
      ${a?m`<div class="qm-media-title">${a}</div>`:b}
      ${o!==null?m`<input class="qm-slider" type="range" min="0" max="100" .value=${String(o)} aria-label=${this.t("media_volume")} @change=${d=>this.call("media_player","volume_set",{volume_level:Number(d.target.value)/100})} />`:b}
      ${s.length?m`<div class="qm-play-head">${this.t("media_sources")}</div>
            <div class="qm-play">${s.map(d=>m`<button class="qm-chip ${r.source===d?"qm-chip-on":""}" @click=${()=>this.call("media_player","select_source",{source:d})}>${d}</button>`)}</div>`:b}
      ${this.presets?.length?m`<div class="qm-play-head">${this.t("presets")}</div>
            <div class="qm-play">${this.presets.map(d=>m`<button class="qm-chip" @click=${()=>this.call("media_player","play_media",{media_content_type:d.type,media_content_id:d.content})}>${d.label}</button>`)}</div>`:b}`}render(){let e=this.hass?.states[this.entity];if(!e)return b;let t=V(this.entity),n=q(e)&&!mi(e)?m`<p class="qm-note">${ye(this.hass,e)}</p>`:t==="light"?this.renderLight(e):t==="cover"?this.renderCover(e):t==="media"?this.renderMedia(e):this.renderToggle(e);return m`<div class="qm" role="dialog" aria-label=${G(this.hass,this.entity)}>
      <div class="qm-title">${G(this.hass,this.entity)}</div>
      ${n}
      <button class="qm-details" @click=${()=>this.details()}>${this.t("details")} …</button>
    </div>`}static styles=[at,fe`
    .qm-play-head {
      margin: 10px 0 4px;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.7;
    }
    .qm-play {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 110px;
      overflow-y: auto;
    }
    .qm-chip {
      border: 1px solid rgba(160, 240, 255, 0.35);
      border-radius: 999px;
      padding: 5px 10px;
      background: rgba(8, 16, 34, 0.55);
      color: inherit;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .qm-chip-on {
      border-color: var(--nf-accent, var(--nf-accent));
      color: var(--nf-accent, var(--nf-accent));
    }
      .qm {
        width: 232px;
        padding: 12px 14px 10px;
        border-radius: 22px;
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow), 0 0 0 1px var(--nf-line);
        backdrop-filter: blur(10px);
      }
      :host([low]) .qm {
        backdrop-filter: none;
        box-shadow: 0 0 0 1px var(--nf-line);
        animation: none;
        color: var(--nf-text);
        text-align: center;
        animation: qm-in 140ms ease-out;
      }
      @media (prefers-reduced-motion: reduce) {
        :host([low]) .qm {
          animation: none;
        }
      }
      @keyframes qm-in {
        from {
          opacity: 0;
          transform: scale(0.85);
        }
      }
      .qm-title {
        font: 700 14.5px var(--nf-title-font);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-ring {
        position: relative;
        width: 196px;
        height: 196px;
        margin: 6px auto 4px;
        display: grid;
        place-items: center;
      }
      .qm-ring-small {
        height: 110px;
      }
      .qm-color-ring::before {
        content: "";
        position: absolute;
        inset: 14px;
        border-radius: 50%;
        background: conic-gradient(#ffb547, #ffecd2, #37e0ff, #5b7cff, #be5aff, #ff5fd2, #ff4646, #78ff96, #ffb547);
        opacity: 0.22;
        mask: radial-gradient(circle, transparent 52%, #000 54%);
        -webkit-mask: radial-gradient(circle, transparent 52%, #000 54%);
        pointer-events: none;
      }
      .qm-at {
        position: absolute;
        transform: translate(-50%, -50%);
      }
      .qm-swatch {
        width: 32px;
        height: 32px;
        border: 2px solid rgba(255, 255, 255, 0.35);
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
        transition: transform 0.14s ease, box-shadow 0.14s ease;
      }
      .qm-swatch:hover { transform: scale(1.1); }
      .qm-swatch-on {
        border-color: #fff;
        transform: scale(1.14);
        box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5), 0 0 14px currentColor;
      }
      .qm-color-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 2px 0 4px;
      }
      .qm-pick input[type="color"] {
        width: 30px;
        height: 30px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        padding: 0;
        background: none;
        cursor: pointer;
      }
      .qm-temp-slider {
        flex: 1;
        height: 8px;
        border-radius: 999px;
        appearance: none;
        background: linear-gradient(90deg, #ffaa44, #fff4e0, #b8dcff);
        cursor: pointer;
      }
      .qm-swatch:active {
        transform: scale(0.9);
      }
      .qm-power {
        display: grid;
        place-items: center;
        gap: 2px;
        width: 88px;
        height: 88px;
        border: 0;
        border-radius: 50%;
        background: var(--nf-bg2);
        color: var(--nf-muted);
        box-shadow: inset 0 0 0 2px var(--nf-line);
        cursor: pointer;
        font: inherit;
      }
      .qm-power:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .qm-power b {
        font: 700 15px var(--nf-title-font);
        color: var(--nf-text);
      }
      .qm-power small {
        font-size: 11px;
      }
      .qm-on {
        color: #1a1204;
        background: var(--nf-warm);
        box-shadow: 0 0 24px rgba(255, 181, 71, 0.55);
      }
      .qm-on b {
        color: #1a1204;
      }
      .qm-slot {
        display: grid;
        place-items: center;
        border-color: var(--nf-line);
        background: var(--nf-bg2);
        color: var(--nf-text);
        font: 700 12px var(--nf-title-font);
      }
      .qm-slot-on {
        background: var(--nf-accent);
        color: var(--nf-accent-text);
        border-color: transparent;
        box-shadow: var(--nf-shadow);
      }
      /* the blind: its closed part covers the circle from the top, the open part glows like daylight */
      .qm-blind.qm-on {
        background: linear-gradient(to bottom, #1e2c4c var(--closed), #9fd9ff var(--closed));
        box-shadow: 0 0 22px rgba(120, 200, 255, 0.4);
        color: #06101f;
      }
      .qm-blind b {
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .qm-round {
        width: 46px;
        height: 46px;
        border: 0;
        border-radius: 50%;
        background: var(--nf-accent);
        color: var(--nf-accent-text);
        font-size: 17px;
        cursor: pointer;
      }
      .qm-car-line {
        margin: 2px 0 8px;
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .qm-car {
        display: grid;
        gap: 6px;
        justify-items: stretch;
      }
      .qm-car .qm-slot {
        width: auto;
        padding: 6px 10px;
        font-size: 13px;
      }
      .qm-media {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin: 6px 0;
      }
      .qm-media-main {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background-size: cover;
        background-position: center;
        position: relative;
      }
      .qm-media-main span {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 22px;
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.8);
        color: #fff;
      }
      .qm-media .qm-slot {
        width: auto;
        padding: 0 10px;
      }
      .qm-media-title {
        margin: 2px 0 4px;
        text-align: center;
        font-size: 12px;
        opacity: 0.85;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-tilt {
        display: grid;
        gap: 4px;
        margin-top: 8px;
        font-size: 12px;
        color: var(--nf-muted);
      }
      .qm-tilt-buttons {
        display: flex;
        gap: 6px;
        justify-content: center;
        margin-top: 8px;
      }
      .qm-tilt-buttons .qm-slot {
        width: auto;
        padding: 0 10px;
        font-size: 12px;
      }
      .qm-slider {
        width: 100%;
        margin: 4px 0 6px;
        accent-color: var(--nf-accent);
      }
      .qm-look {
        display: block;
        width: 100%;
        margin-top: -4px;
      }
      .qm-details {
        border: 0;
        background: none;
        color: var(--nf-accent);
        font: inherit;
        font-size: 13px;
        padding: 6px;
        cursor: pointer;
      }
      .qm-note {
        color: var(--nf-muted);
      }
    `]};function sy(i){let e=Math.min(1,Math.max(0,(i-2200)/4300)),t=(n,r)=>Math.round(n+(r-n)*e);return`rgb(${t(255,200)},${t(170,225)},${t(80,255)})`}customElements.get("nf-quick-menu")||customElements.define("nf-quick-menu",Aa);var ay=new URL(import.meta.url),ly=new URL("./nextfloor-3d.js?v=c1942917ebfc",ay).href,Tf;function Rf(){return Tf??=import(ly),Tf}function Cf(i){if(!i||i.state!=="on")return 0;let e=typeof i.attributes.percentage=="number"?i.attributes.percentage:60;return e<=0?0:.2+.6*Math.min(100,e)/100}var cy=new Set(["on","home","open","true","active","playing","heat","heating"]);function So(i,e){let t=e.show_when;if(!t?.entity||!i)return!0;let n=i.states[t.entity];if(!n||q(n))return!0;let r=String(n.state).toLowerCase(),o=(t.state??"").split(",").map(a=>a.trim().toLowerCase()).filter(Boolean),s=o.length?o.includes(r):cy.has(r)||Number.isFinite(Number(r))&&Number(r)>0;return t.invert?!s:s}function Ra(i,e){let t=[];for(let n of e.floors)for(let r of n.furniture)So(i,r)||t.push(r.id);return t.sort()}function Pf(i,e){if(!e.length)return i;let t=new Set(e);return{...i,floors:i.floors.map(n=>n.furniture.some(r=>t.has(r.id))?{...n,furniture:n.furniture.filter(r=>!t.has(r.id))}:n)}}function If(i,e){let t=e.height_entity;if(e.type!=="desk"||!t||!i)return null;let n=i.states[t],r=n?Number.parseFloat(String(n.state).replace(",",".")):Number.NaN;if(!Number.isFinite(r))return null;let o=String(n?.attributes?.unit_of_measurement??"").trim().toLowerCase(),s=o==="mm"?.001:o==="cm"?.01:o==="m"?1:o==="in"||o==='"'?.0254:r>10?.01:1,a=Math.round(r*s*100)/100;return Math.min(1.6,Math.max(.4,a))}function Ca(i,e){let t=[];for(let n of e.floors)for(let r of n.furniture){let o=If(i,r);o!==null&&o!==r.h&&t.push(`desk:${r.id}=${o}`)}return t}function Df(i,e){return Ca(i,e).length?{...e,floors:e.floors.map(t=>({...t,furniture:t.furniture.map(n=>{let r=If(i,n);return r!==null&&r!==n.h?{...n,h:r}:n})}))}:e}var Ff="image:";function Pa(i,e,t){let n=(e??"").trim();if(!n)return null;if(n.startsWith(Ff))return t(n.slice(Ff.length));if(/^(https?:\/\/|\/)/.test(n))return n;if(/^[a-z_]+\.[a-z0-9_]+$/.test(n)){let r=i?.states[n]?.attributes.entity_picture;return typeof r=="string"&&r?r:null}return null}var xt=1e-4;function Lf(i){return i.reduce((e,t,n)=>e+ve(t,i[(n+1)%i.length]),0)/2}var uy=i=>Lf(i)>=0?[...i]:[...i].reverse();function Nf(i,e,t,n){let r=Y(e,i),o=Y(n,t),s=ve(r,o);if(Math.abs(s)<1e-12)return null;let a=ve(Y(t,i),o)/s,l=ve(Y(t,i),r)/s;return a>xt&&a<1-xt&&l>-xt&&l<1+xt?a:null}function Ia(i,e,t){let n=Y(t,e),r=ne(n,n);if(r<1e-12)return null;let o=ne(Y(i,e),n)/r;return o<=xt||o>=1-xt?null:Math.abs(ve(Y(i,e),n))/Math.sqrt(r)<xt?o:null}var qi=(i,e,t=xt)=>Le(Y(i,e))<t,Mo=i=>i.map((e,t)=>[e,i[(t+1)%i.length]]);function dy(i,e){for(let[t,n]of Mo(i))for(let[r,o]of Mo(e))if(Nf(t,n,r,o)!==null||Ia(r,t,n)!==null||Ia(t,r,o)!==null||qi(t,r))return!0;return $(i[0],e)||$(e[0],i)}function hy(i){let e=i.map(uy),t=[];e.forEach((o,s)=>{for(let[a,l]of Mo(o)){let c=[0,1];e.forEach((u,d)=>{if(d!==s)for(let[p,f]of Mo(u)){let h=Nf(a,l,p,f)??Ia(p,a,l);h!==null&&c.push(h)}}),c.sort((u,d)=>u-d);for(let u=1;u<c.length;u++){if(c[u]-c[u-1]<xt)continue;let d=[a[0]+(l[0]-a[0])*c[u-1],a[1]+(l[1]-a[1])*c[u-1]],p=[a[0]+(l[0]-a[0])*c[u],a[1]+(l[1]-a[1])*c[u]],f=Le(Y(p,d)),h=[(d[0]+p[0])/2+(p[1]-d[1])/f*.001,(d[1]+p[1])/2-(p[0]-d[0])/f*.001];e.some((_,g)=>g!==s&&$(h,_))||t.some(([_,g])=>qi(_,d)&&qi(g,p))||t.push([d,p])}}});let n=[],r=new Set;return t.forEach(([o,s],a)=>{if(r.has(a))return;r.add(a);let l=[o],c=s;for(let u=0;u<t.length&&!qi(c,l[0],.001);u++){let d=t.findIndex(([p],f)=>!r.has(f)&&qi(p,c,.001));if(d<0)break;r.add(d),l.push(t[d][0]),c=t[d][1]}l.length>=3&&Lf(l)>1e-6&&n.push(l)}),n}function Ki(i){let e=i.filter(o=>o.length>=3),t=e.map((o,s)=>s),n=o=>t[o]===o?o:t[o]=n(t[o]);e.forEach((o,s)=>{for(let a=s+1;a<e.length;a++)n(s)!==n(a)&&dy(o,e[a])&&(t[n(a)]=n(s))});let r=new Map;return e.forEach((o,s)=>r.set(n(s),[...r.get(n(s))??[],o])),[...r.values()].flatMap(o=>o.length===1?o:hy(o))}var fy=["straight","quarter","l","half","u","spiral","three_quarter"],py=["solid","stringer","mono","cantilever"],my=["none","left","right","both"],gy=["headroom","full","none"],ko={shape:"straight",turn:"right",build:"solid",risers:!0,steps:null,run_width:null,down:!1,rail:"none",opening:"headroom",landing_after:null};var Uf=2,Hf=40,_y=2.2,Ao=(i,e)=>typeof e=="string"&&i.includes(e);function $f(i){let e=i.stair??{},t=typeof e.steps=="number"&&Number.isFinite(e.steps)?Math.round(Math.min(Hf,Math.max(Uf,e.steps))):null,n=typeof e.run_width=="number"&&Number.isFinite(e.run_width)&&e.run_width>.2?e.run_width:null;return{shape:Ao(fy,e.shape)?e.shape:ko.shape,turn:e.turn==="left"?"left":"right",build:Ao(py,e.build)?e.build:ko.build,risers:e.risers!==!1,steps:t,run_width:n,down:e.down===!0,rail:Ao(my,e.rail)?e.rail:ko.rail,opening:Ao(gy,e.opening)?e.opening:ko.opening,landing_after:typeof e.landing_after=="number"&&Number.isFinite(e.landing_after)?Math.max(1,Math.round(e.landing_after)):null}}var Ro=i=>i.type==="stairs"&&!!i.stair,Xi=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t],Of=(i,e)=>Math.abs(i[0]-e[0])<1e-6&&Math.abs(i[1]-e[1])<1e-6;function Vf(i){let e=[];for(let t of i)(!e.length||!Of(e[e.length-1],t))&&e.push(t);for(;e.length>1&&Of(e[0],e[e.length-1]);)e.pop();return e}function Yi(i,e,t=!1){return{poly:Vf([...i,...[...e].reverse()]),landing:t,left:i,right:e}}function Ot(i,e,t,n,r){let o=[];for(let s=0;s<r;s++){let[a,l]=[s/r,(s+1)/r];o.push(Yi([Xi(i,t,a),Xi(i,t,l)],[Xi(e,n,a),Xi(e,n,l)]))}return o}function zf(i,e){let t=e;for(let n=0;n+1<i.length;n++){let r=Math.hypot(i[n+1][0]-i[n][0],i[n+1][1]-i[n][1]);if(t<=r||n+2===i.length)return Xi(i[n],i[n+1],r?Math.min(1,t/r):0);t-=r}return i[i.length-1]}function by(i,e,t){let n=[zf(i,e)],r=0;for(let o=0;o+1<i.length;o++)r+=Math.hypot(i[o+1][0]-i[o][0],i[o+1][1]-i[o][1]),r>e+1e-6&&r<t-1e-6&&n.push(i[o+1]);return n.push(zf(i,t)),n}var yy=i=>i.reduce((e,t,n)=>n?e+Math.hypot(t[0]-i[n-1][0],t[1]-i[n-1][1]):e,0);function Eo(i,e,t,n,r){let o=yy(i),s=[];for(let a=0;a<r;a++){let l=Vf([...a===0?[e]:[],t,...a===r-1?[n]:[]]);s.push(Yi(by(i,o*a/r,o*(a+1)/r),l.length?l:[t]))}return s}function To(i,e,t){if(i<=0)return[0,0];if(e<=.001)return[0,i];if(t<=.001)return[i,0];let n=Math.min(i,Math.max(0,Math.round(i*e/(e+t))));return[n,i-n]}function vy(i,e,t,n){if(i<=0)return[0,0,0];let r=Math.max(1e-6,e+t+n),o=Math.min(i,Math.max(0,Math.round(i*e/r))),s=Math.min(i-o,Math.max(0,Math.round(i*t/r)));return[o,s,i-o-s]}function Bf(i,e){if(i.landing_after==null)return null;let t=Math.min(e-1,Math.max(1,Math.round(i.landing_after)))-1;return[t,e-1-t]}function xy(i,e,t,n){let[r,o,s,a]=[-e/2,e/2,-t/2,t/2];switch(i.shape){case"quarter":case"l":{let l=Math.min(i.run_width??Math.min(1,Math.min(e,t)/2),Math.min(e,t)-.05),c=[r+l,s+l],u=[[r,s+l],[r,s],[r+l,s]],d=i.shape==="l"?1:Math.min(n,n>=8?3:2),[p,f]=i.shape==="l"?Bf(i,n)??To(n-d,t-l,e-l):To(n-d,t-l,e-l),h=Ot([r,a],[r+l,a],[r,s+l],c,p),_=i.shape==="l"?[Yi(u,[c],!0)]:Eo(u,c,c,c,d),g=Ot([r+l,s],c,[o,s],[o,s+l],f);return{treads:[...h,..._,...g],flight:l,column:0}}case"half":case"u":{let l=Math.min(i.run_width??Math.min(1.1,(e-.1)/2),(e-.02)/2),c=s+l,u=[[r,c],[r,s],[o,s],[o,c]],[d,p]=[[r+l,c],[o-l,c]],f=i.shape==="u"?1:Math.min(n,n>=12?6:n>=8?4:2),[h,_]=i.shape==="u"?Bf(i,n)??To(n-f,t-l,t-l):To(n-f,t-l,t-l),g=Ot([r,a],[r+l,a],[r,c],d,h),y=i.shape==="u"?[Yi(u,[d,p],!0)]:Eo(u,d,[0,c],p,f),w=Ot([o,c],p,[o,a],[o-l,a],_);return{treads:[...g,...y,...w],flight:l,column:0}}case"three_quarter":{let l=Math.min(i.run_width??Math.min(1,Math.min(e,t)/3),(Math.min(e,t)-.05)/2),[c,u]=[[r+l,s+l],[o-l,s+l]],d=Math.min(Math.floor(n/3),n>=12?3:2),[p,f,h]=vy(n-2*d,t-l,e-2*l,t-l),_=Ot([r,a],[r+l,a],[r,s+l],c,p),g=Eo([[r,s+l],[r,s],[r+l,s]],c,c,c,d),y=Ot([r+l,s],c,[o-l,s],u,f),w=Eo([[o-l,s],[o,s],[o,s+l]],u,u,u,d),S=Ot([o,s+l],u,[o,a],[o-l,a],h);return{treads:[..._,...g,...y,...w,...S],flight:l,column:0}}case"spiral":{let l=Math.min(e,t)/2,c=Math.min(.08,l*.12),u=Math.min(.75,Math.max(.3,.22/(l*.6))),d=(f,h)=>[Math.cos(h)*f,Math.sin(h)*f],p=[];for(let f=0;f<n;f++){let[h,_]=[Math.PI+u*f,Math.PI+u*(f+1)],g=[0,.5,1].map(y=>d(l,h+(_-h)*y));p.push(Yi(g,[d(c,h),d(c,_)]))}return{treads:p,flight:l-c,column:c}}default:return{treads:Ot([r,a],[o,a],[r,s],[o,s],n),flight:e,column:0}}}var wy=(i,e)=>i.steps??Math.min(Hf,Math.max(Uf,Math.round(Math.abs(e)/.18)));function Wf(i,e,t,n){let r=wy(i,n),o=Math.abs(n)/r,s=xy(i,Math.max(.3,e),Math.max(.3,t),r),a=c=>[-c[0],c[1]];return{treads:s.treads.map((c,u)=>{let d=i.down?-o*(u+1):o*(u+1);return i.turn==="right"?{...c,top:d}:{poly:c.poly.map(a).reverse(),top:d,landing:c.landing,left:c.right.map(a),right:c.left.map(a)}}),rise:o,steps:r,column:s.column,flight:s.flight}}function Sy(i,e,t,n="headroom"){if(n==="none")return[];let r=t?0:Math.abs(e),o=n==="full"?i.treads:i.treads.filter((s,a)=>s.top>r-_y||!t&&a===i.treads.length-1||t&&a===0);return Ki(o.map(s=>s.poly).filter(s=>s.length>=3))}function Da(i){let e=$f(i),t=Sy(Wf(e,i.w,i.d,i.h),i.h,e.down,e.opening),n=i.rotation*Math.PI/180,[r,o]=[Math.cos(n),Math.sin(n)],s=i.mirror?-1:1;return t.map(a=>a.map(([l,c])=>[i.x+s*l*r-c*o,i.z+s*l*o+c*r]))}var dp=1;var hp=3;var $a=0,Va=1,Wa=2,Ga=3,qa=4,Ka=5,Xa=6,Ya=7,fp=0,pp=1,mp=2;var gl=1,_l=2,bl=3,yl=4,vl=5,xl=6,wl=7;var gp=300;var _p=302;var Za=1e3,ji=1001,ja=1002;var bp=1006;var yp=1008;var vp=1009;var xp=1023;var No=2300,Ja=2301,Fa=2302,Gf=2303,qf=2400,Kf=2401,Xf=2402;var Sl="",Xe="srgb",Qa="srgb-linear",el="linear",Fo="srgb";var Ji=2e3,Yf=2001;function My(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Zf={},Oo=null;function wp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=wp(i);let e="THREE."+i.shift();if(Oo)Oo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xe(...i){i=wp(i);let e="THREE."+i.shift();if(Oo)Oo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Lo(...i){let e=i.join(" ");e in Zf||(Zf[e]=!0,Re(...i))}var ky={[$a]:$a,[Wa]:Xa,[qa]:qa,[Ga]:Ka,[Va]:Va,[Xa]:Wa,[Ya]:Ya,[Ka]:Ga},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var TR=Math.PI/180,Ay=180/Math.PI;function Ml(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[e&255]+Ee[e>>8&255]+"-"+Ee[e>>16&15|64]+Ee[e>>24&255]+"-"+Ee[t&63|128]+Ee[t>>8&255]+"-"+Ee[t>>16&255]+Ee[t>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Q(i,e,t){return Math.max(e,Math.min(t,i))}function Ey(i,e){return(i%e+e)%e}function La(i,e,t){return(1-t)*i+t*e}var El=class El{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Q(this.x,e.x,t.x),this.y=Q(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Q(this.x,e,t),this.y=Q(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*n-s*r+e.x,this.y=o*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};El.prototype.isVector2=!0;var it=El,Ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,o,s,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],p=o[s+0],f=o[s+1],h=o[s+2],_=o[s+3];if(d!==_||l!==p||c!==f||u!==h){let g=l*p+c*f+u*h+d*_;g<0&&(p=-p,f=-f,h=-h,_=-_,g=-g);let y=1-a;if(g<.9995){let w=Math.acos(g),S=Math.sin(w);y=Math.sin(y*w)/S,a=Math.sin(a*w)/S,l=l*y+p*a,c=c*y+f*a,u=u*y+h*a,d=d*y+_*a}else{l=l*y+p*a,c=c*y+f*a,u=u*y+h*a,d=d*y+_*a;let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,o,s){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=o[s],p=o[s+1],f=o[s+2],h=o[s+3];return e[t]=a*h+u*d+l*f-c*p,e[t+1]=l*h+u*p+c*d-a*f,e[t+2]=c*h+u*f+a*p-l*d,e[t+3]=u*h-a*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(o/2),p=l(n/2),f=l(r/2),h=l(o/2);switch(s){case"XYZ":this._x=p*u*d+c*f*h,this._y=c*f*d-p*u*h,this._z=c*u*h+p*f*d,this._w=c*u*d-p*f*h;break;case"YXZ":this._x=p*u*d+c*f*h,this._y=c*f*d-p*u*h,this._z=c*u*h-p*f*d,this._w=c*u*d+p*f*h;break;case"ZXY":this._x=p*u*d-c*f*h,this._y=c*f*d+p*u*h,this._z=c*u*h+p*f*d,this._w=c*u*d-p*f*h;break;case"ZYX":this._x=p*u*d-c*f*h,this._y=c*f*d+p*u*h,this._z=c*u*h-p*f*d,this._w=c*u*d+p*f*h;break;case"YZX":this._x=p*u*d+c*f*h,this._y=c*f*d+p*u*h,this._z=c*u*h-p*f*d,this._w=c*u*d-p*f*h;break;case"XZY":this._x=p*u*d-c*f*h,this._y=c*f*d-p*u*h,this._z=c*u*h+p*f*d,this._w=c*u*d+p*f*h;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(o-c)*f,this._z=(s-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(o+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(o-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(s-r)/f,this._x=(o+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Q(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*a+r*c-o*l,this._y=r*u+s*l+o*a-n*c,this._z=o*u+s*c+n*l-r*a,this._w=s*u-n*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tl=class Tl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*r,this.y=o[1]*t+o[4]*n+o[7]*r,this.z=o[2]*t+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*n+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*n+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*n),u=2*(a*t-o*r),d=2*(o*n-s*t);return this.x=t+l*c+s*d-a*u,this.y=n+l*u+a*c-o*d,this.z=r+l*d+o*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r,this.y=o[1]*t+o[5]*n+o[9]*r,this.z=o[2]*t+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Q(this.x,e.x,t.x),this.y=Q(this.y,e.y,t.y),this.z=Q(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Q(this.x,e,t),this.y=Q(this.y,e,t),this.z=Q(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-n*l,this.z=n*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tl.prototype.isVector3=!0;var me=Tl,Na=new me,jf=new Ut,Rl=class Rl{constructor(e,t,n,r,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,l,c)}set(e,t,n,r,o,s,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],f=n[5],h=n[8],_=r[0],g=r[3],y=r[6],w=r[1],S=r[4],x=r[7],v=r[2],T=r[5],C=r[8];return o[0]=s*_+a*w+l*v,o[3]=s*g+a*S+l*T,o[6]=s*y+a*x+l*C,o[1]=c*_+u*w+d*v,o[4]=c*g+u*S+d*T,o[7]=c*y+u*x+d*C,o[2]=p*_+f*w+h*v,o[5]=p*g+f*S+h*T,o[8]=p*y+f*x+h*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-n*o*u+n*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*s-a*c,p=a*l-u*o,f=c*o-s*l,h=t*d+n*p+r*f;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return e[0]=d*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*s)*_,e[3]=p*_,e[4]=(u*t-r*l)*_,e[5]=(r*o-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(s*t-n*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return Lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return Lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return Lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rl.prototype.isMatrix3=!0;var K=Rl,Oa=new K,Jf=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ty(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===Fo&&(r.r=St(r.r),r.g=St(r.g),r.b=St(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Fo&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sl?el:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:e,whitePoint:n,transfer:el,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Ke=Ty();function St(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xn,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xn===void 0&&(Xn=tl("canvas")),Xn.width=e.width,Xn.height=e.height;let r=Xn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=St(o[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(St(t[n]/255)*255):t[n]=St(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ry=0,il=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(za(r[s].image)):o.push(za(r[s]))}else o=za(r);n.url=o}return t||(e.images[this.uuid]=n),n}};function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Cy=0,Ba=new me,ei=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ji,r=ji,o=bp,s=yp,a=xp,l=vp,c=i.DEFAULT_ANISOTROPY,u=Sl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Ml(),this.name="",this.source=new il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=gp;ei.DEFAULT_ANISOTROPY=1;var Cl=class Cl{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o,l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],f=l[5],h=l[9],_=l[2],g=l[6],y=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(h-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(h+g)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(f+1)/2,v=(y+1)/2,T=(u+p)/4,C=(d+_)/4,D=(h+g)/4;return S>x&&S>v?S<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(S),r=T/n,o=C/n):x>v?x<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(x),n=T/r,o=D/r):v<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(v),n=C/o,r=D/o),this.set(n,r,o,t),this}let w=Math.sqrt((g-h)*(g-h)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(g-h)/w,this.y=(d-_)/w,this.z=(p-u)/w,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Q(this.x,e.x,t.x),this.y=Q(this.y,e.y,t.y),this.z=Q(this.z,e.z,t.z),this.w=Q(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Q(this.x,e,t),this.y=Q(this.y,e,t),this.z=Q(this.z,e,t),this.w=Q(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cl.prototype.isVector4=!0;var rl=Cl;var Ho=class Ho{constructor(e,t,n,r,o,s,a,l,c,u,d,p,f,h,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,l,c,u,d,p,f,h,_,g)}set(e,t,n,r,o,s,a,l,c,u,d,p,f,h,_,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=o,y[5]=s,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=p,y[3]=f,y[7]=h,y[11]=_,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Yn.setFromMatrixColumn(e,0).length(),o=1/Yn.setFromMatrixColumn(e,1).length(),s=1/Yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,o=e.z,s=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let p=s*u,f=s*d,h=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+h*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=h+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*u,f=l*d,h=c*u,_=c*d;t[0]=p+_*a,t[4]=h*a-f,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=f*a-h,t[6]=_+p*a,t[10]=s*l}else if(e.order==="ZXY"){let p=l*u,f=l*d,h=c*u,_=c*d;t[0]=p-_*a,t[4]=-s*d,t[8]=h+f*a,t[1]=f+h*a,t[5]=s*u,t[9]=_-p*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let p=s*u,f=s*d,h=a*u,_=a*d;t[0]=l*u,t[4]=h*c-f,t[8]=p*c+_,t[1]=l*d,t[5]=_*c+p,t[9]=f*c-h,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,h=a*l,_=a*c;t[0]=l*u,t[4]=_-p*d,t[8]=h*d+f,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+h,t[10]=p-_*d}else if(e.order==="XZY"){let p=s*l,f=s*c,h=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+_,t[5]=s*u,t[9]=f*d-h,t[2]=h*d-f,t[6]=a*u,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Py,e,Iy)}lookAt(e,t,n){let r=this.elements;return He.subVectors(e,t),He.lengthSq()===0&&(He.z=1),He.normalize(),zt.crossVectors(n,He),zt.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),zt.crossVectors(n,He)),zt.normalize(),Co.crossVectors(He,zt),r[0]=zt.x,r[4]=Co.x,r[8]=He.x,r[1]=zt.y,r[5]=Co.y,r[9]=He.y,r[2]=zt.z,r[6]=Co.z,r[10]=He.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],f=n[13],h=n[2],_=n[6],g=n[10],y=n[14],w=n[3],S=n[7],x=n[11],v=n[15],T=r[0],C=r[4],D=r[8],R=r[12],L=r[1],M=r[5],F=r[9],W=r[13],I=r[2],H=r[6],ee=r[10],O=r[14],Z=r[3],ae=r[7],N=r[11],te=r[15];return o[0]=s*T+a*L+l*I+c*Z,o[4]=s*C+a*M+l*H+c*ae,o[8]=s*D+a*F+l*ee+c*N,o[12]=s*R+a*W+l*O+c*te,o[1]=u*T+d*L+p*I+f*Z,o[5]=u*C+d*M+p*H+f*ae,o[9]=u*D+d*F+p*ee+f*N,o[13]=u*R+d*W+p*O+f*te,o[2]=h*T+_*L+g*I+y*Z,o[6]=h*C+_*M+g*H+y*ae,o[10]=h*D+_*F+g*ee+y*N,o[14]=h*R+_*W+g*O+y*te,o[3]=w*T+S*L+x*I+v*Z,o[7]=w*C+S*M+x*H+v*ae,o[11]=w*D+S*F+x*ee+v*N,o[15]=w*R+S*W+x*O+v*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],f=e[14],h=e[3],_=e[7],g=e[11],y=e[15],w=l*f-c*p,S=a*f-c*d,x=a*p-l*d,v=s*f-c*u,T=s*p-l*u,C=s*d-a*u;return t*(_*w-g*S+y*x)-n*(h*w-g*v+y*T)+r*(h*S-_*v+y*C)-o*(h*x-_*T+g*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[1],s=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-a*c)-n*(o*u-a*l)+r*(o*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],f=e[11],h=e[12],_=e[13],g=e[14],y=e[15],w=t*a-n*s,S=t*l-r*s,x=t*c-o*s,v=n*l-r*a,T=n*c-o*a,C=r*c-o*l,D=u*_-d*h,R=u*g-p*h,L=u*y-f*h,M=d*g-p*_,F=d*y-f*_,W=p*y-f*g,I=w*W-S*F+x*M+v*L-T*R+C*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return e[0]=(a*W-l*F+c*M)*H,e[1]=(r*F-n*W-o*M)*H,e[2]=(_*C-g*T+y*v)*H,e[3]=(p*T-d*C-f*v)*H,e[4]=(l*L-s*W-c*R)*H,e[5]=(t*W-r*L+o*R)*H,e[6]=(g*x-h*C-y*S)*H,e[7]=(u*C-p*x+f*S)*H,e[8]=(s*F-a*L+c*D)*H,e[9]=(n*L-t*F-o*D)*H,e[10]=(h*T-_*x+y*w)*H,e[11]=(d*x-u*T-f*w)*H,e[12]=(a*R-s*M-l*D)*H,e[13]=(t*M-n*R+r*D)*H,e[14]=(_*S-h*v-g*w)*H,e[15]=(u*v-d*S+p*w)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,o=e.z;return t[0]*=n,t[4]*=r,t[8]*=o,t[1]*=n,t[5]*=r,t[9]*=o,t[2]*=n,t[6]*=r,t[10]*=o,t[3]*=n,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),o=1-n,s=e.x,a=e.y,l=e.z,c=o*s,u=o*a;return this.set(c*s+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*s,0,c*l-r*a,u*l+r*s,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,o,s){return this.set(1,n,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,u=s+s,d=a+a,p=o*c,f=o*u,h=o*d,_=s*u,g=s*d,y=a*d,w=l*c,S=l*u,x=l*d,v=n.x,T=n.y,C=n.z;return r[0]=(1-(_+y))*v,r[1]=(f+x)*v,r[2]=(h-S)*v,r[3]=0,r[4]=(f-x)*T,r[5]=(1-(p+y))*T,r[6]=(g+w)*T,r[7]=0,r[8]=(h+S)*C,r[9]=(g-w)*C,r[10]=(1-(p+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let s=Yn.set(r[0],r[1],r[2]).length(),a=Yn.set(r[4],r[5],r[6]).length(),l=Yn.set(r[8],r[9],r[10]).length();o<0&&(s=-s),nt.copy(this);let c=1/s,u=1/a,d=1/l;return nt.elements[0]*=c,nt.elements[1]*=c,nt.elements[2]*=c,nt.elements[4]*=u,nt.elements[5]*=u,nt.elements[6]*=u,nt.elements[8]*=d,nt.elements[9]*=d,nt.elements[10]*=d,t.setFromRotationMatrix(nt),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,r,o,s,a=Ji,l=!1){let c=this.elements,u=2*o/(t-e),d=2*o/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),h,_;if(l)h=o/(s-o),_=s*o/(s-o);else if(a===Ji)h=-(s+o)/(s-o),_=-2*s*o/(s-o);else if(a===Yf)h=-s/(s-o),_=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,o,s,a=Ji,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),h,_;if(l)h=1/(s-o),_=s/(s-o);else if(a===Ji)h=-2/(s-o),_=-(s+o)/(s-o);else if(a===Yf)h=-1/(s-o),_=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ho.prototype.isMatrix4=!0;var Mt=Ho,Yn=new me,nt=new Mt,Py=new me(0,0,0),Iy=new me(1,1,1),zt=new me,Co=new me,He=new me,ep=new Mt,tp=new Ut,zo=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Q(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Q(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Q(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Q(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tp.setFromEuler(this),this.setFromQuaternion(tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zo.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dy=0,np=new me,Zn=new Ut,wt=new Mt,Po=new me,Zi=new me,Fy=new me,Ly=new Ut,ip=new me(1,0,0),rp=new me(0,1,0),op=new me(0,0,1),sp={type:"added"},Ny={type:"removed"},jn={type:"childadded",child:null},Ua={type:"childremoved",child:null},er=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new me,t=new zo,n=new Ut,r=new me(1,1,1);function o(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new K}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.premultiply(Zn),this}rotateX(e){return this.rotateOnAxis(ip,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return np.copy(e).applyQuaternion(this.quaternion),this.position.add(np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ip,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wt.lookAt(Zi,Po,this.up):wt.lookAt(Po,Zi,this.up),this.quaternion.setFromRotationMatrix(wt),r&&(wt.extractRotation(r.matrixWorld),Zn.setFromRotationMatrix(wt),this.quaternion.premultiply(Zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),jn.child=e,this.dispatchEvent(jn),jn.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ny),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wt.multiply(e.parent.matrixWorld)),e.applyMatrix4(wt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),jn.child=e,this.dispatchEvent(jn),jn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,e,Fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*r,o[13]+=n-o[1]*t-o[5]*n-o[9]*r,o[14]+=r-o[2]*t-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),p=s(e.skeletons),f=s(e.animations),h=s(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),h.length>0&&(n.nodes=h)}return n.object=r,n;function s(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};er.DEFAULT_UP=new me(0,1,0);er.DEFAULT_MATRIX_AUTO_UPDATE=!0;er.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bt={h:0,s:0,l:0},Io={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Ey(e,1),t=Q(t,0,1),n=Q(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,s=2*n-o;this.r=Ha(s,o,e+1/3),this.g=Ha(s,o,e),this.b=Ha(s,o,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=Xe){function n(o){o!==void 0&&parseFloat(o)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xe){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}copyLinearToSRGB(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xe){return Ke.workingToColorSpace(Te.copy(this),e),Math.round(Q(Te.r*255,0,255))*65536+Math.round(Q(Te.g*255,0,255))*256+Math.round(Q(Te.b*255,0,255))}getHexString(e=Xe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Te.copy(this),t);let n=Te.r,r=Te.g,o=Te.b,s=Math.max(n,r,o),a=Math.min(n,r,o),l,c,u=(a+s)/2;if(a===s)l=0,c=0;else{let d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case n:l=(r-o)/d+(r<o?6:0);break;case r:l=(o-n)/d+2;break;case o:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Te.copy(this),t),e.r=Te.r,e.g=Te.g,e.b=Te.b,e}getStyle(e=Xe){Ke.workingToColorSpace(Te.copy(this),e);let t=Te.r,n=Te.g,r=Te.b;return e!==Xe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bt),this.setHSL(Bt.h+e,Bt.s+t,Bt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bt),e.getHSL(Io);let n=La(Bt.h,Io.h,t),r=La(Bt.s,Io.s,t),o=La(Bt.l,Io.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new ue;ue.NAMES=Sp;function Mp(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(ap(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(ap(r[0])){let o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[t][n]=o}else e[t][n]=r.slice();else e[t][n]=r}}return e}function De(i){let e={};for(let t=0;t<i.length;t++){let n=Mp(i[t]);for(let r in n)e[r]=n[r]}return e}function ap(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jn(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var un=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],o=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=o,o=t[--n-1],e>=o)break e}s=n,n=0;break t}break n}for(;n<s;){let a=n+s>>>1;e<t[a]?s=a:n=a+1}if(r=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r;for(let s=0;s!==r;++s)t[s]=n[o+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends un{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(e,t,n){let r=this.parameterPositions,o=e-2,s=e+1,a=r[o],l=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case Kf:o=e,a=2*t-n;break;case Xf:o=r.length-2,a=t+r[o]-r[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:s=e,l=2*n-t;break;case Xf:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,h=(n-t)/(r-t),_=h*h,g=_*h,y=-p*g+2*p*_-p*h,w=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*h+1,S=(-1-f)*g+(1.5+f)*_+.5*h,x=f*g-f*_;for(let v=0;v!==a;++v)o[v]=y*s[u+v]+w*s[c+v]+S*s[l+v]+x*s[d+v];return o}},sl=class extends un{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),d=1-u;for(let p=0;p!==a;++p)o[p]=s[c+p]*d+s[l+p]*u;return o}},al=class extends un{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends un{interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let h=(n-t)/(r-t),_=1-h;for(let g=0;g!==a;++g)o[g]=s[c+g]*_+s[l+g]*h;return o}let p=a*2,f=e-1;for(let h=0;h!==a;++h){let _=s[c+h],g=s[l+h],y=f*p+h*2,w=d[y],S=d[y+1],x=e*p+h*2,v=u[x],T=u[x+1],C=zy(n,t,w,v,r);o[h]=kp(C,_,S,T,g)}return o}};function kp(i,e,t,n,r){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*r}function Oy(i,e,t,n,r){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(r-n)}function zy(i,e,t,n,r){let o=(i-e)/(r-e);for(let s=0;s<8;s++){let a=kp(o,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=Oy(o,e,t,n,r);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}var Ye=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jn(t,this.TimeBufferType),this.values=Jn(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jn(e.times,Array),values:Jn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Do(e.settings)&&(n.settings={inTangents:Jn(e.settings.inTangents,Array),outTangents:Jn(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case Gf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return Gf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Do(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Do(this.settings)&&(cp(this.settings.inTangents,e),cp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,o=0,s=r-1;for(;o!==r&&n[o]<e;)++o;for(;s!==-1&&n[s]>t;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);let a=this.getValueSize();this.times=n.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,o=n.length;o===0&&(xe("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(s!==null&&s>l){xe("KeyframeTrack: Out of order keys.",this,a,l,s),e=!1;break}s=l}if(r!==void 0&&My(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fa,o=e.length-1,s=1;for(let a=1;a<o;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let h=0;h!==n;++h){let _=t[d+h];if(_!==t[p+h]||_!==t[f+h]){l=!0;break}}}if(l){if(a!==s){e[s]=e[a];let d=a*n,p=s*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++s}}if(o>0){e[s]=e[o];for(let a=o*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[a+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Do(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function lp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Ja;var dn=class extends Ye{constructor(e,t,n){super(e,t,n)}};dn.prototype.ValueTypeName="bool";dn.prototype.ValueBufferType=Array;dn.prototype.DefaultInterpolation=No;dn.prototype.InterpolantFactoryMethodLinear=void 0;dn.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Ye{constructor(e,t,n,r){super(e,t,n,r)}};cl.prototype.ValueTypeName="color";var ul=class extends Ye{constructor(e,t,n,r){super(e,t,n,r)}};ul.prototype.ValueTypeName="number";var dl=class extends un{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ut.slerpFlat(o,0,s,c-a,s,c,l);return o}},Uo=class extends Ye{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends Ye{constructor(e,t,n){super(e,t,n)}};hn.prototype.ValueTypeName="string";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=No;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Ye{constructor(e,t,n,r){super(e,t,n,r)}};hl.prototype.ValueTypeName="vector";var fl=class{constructor(e,t,n){let r=this,o=!1,s=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],h=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},By=new fl,pl=class{constructor(e){this.manager=e!==void 0?e:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,o){n.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var kl="\\[\\]\\.:\\/",Uy=new RegExp("["+kl+"]","g"),Al="[^"+kl+"]",Hy="[^"+kl.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",Al),Vy=/(WCOD+)?/.source.replace("WCOD",Hy),Wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),qy=new RegExp("^"+$y+Vy+Wy+Gy+"$"),Ky=["material","materials","bones","map"],ml=class{constructor(e,t,n){let r=n||he.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},he=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let t=qy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);Ky.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let s=0;s<o.length;s++){let a=o[s];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=ml;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RR=new Float32Array(1);var Pl=class Pl{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=r,this}};Pl.prototype.isMatrix2=!0;var up=Pl;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yy=`#ifdef USE_ALPHAHASH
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
#endif`,jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Gv=`uniform sampler2D dfgLUT;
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
}`,qv=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform float backgroundBlurriness;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,ew=`#if DEPTH_PACKING == 3200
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
}`,tw=`#define DISTANCE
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
}`,nw=`#define DISTANCE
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
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ow=`uniform float scale;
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
}`,sw=`uniform vec3 diffuse;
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
}`,aw=`#include <common>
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
}`,lw=`uniform vec3 diffuse;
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
}`,cw=`#define LAMBERT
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
}`,uw=`#define LAMBERT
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
}`,dw=`#define MATCAP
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
}`,hw=`#define MATCAP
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
}`,fw=`#define NORMAL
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
}`,pw=`#define NORMAL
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
}`,mw=`#define PHONG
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
}`,gw=`#define PHONG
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
}`,_w=`#define STANDARD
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
}`,bw=`#define STANDARD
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
}`,yw=`#define TOON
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
}`,vw=`#define TOON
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
}`,xw=`uniform float size;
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
}`,ww=`uniform vec3 diffuse;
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
}`,Sw=`#include <common>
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
}`,Mw=`uniform vec3 color;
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
}`,kw=`uniform float rotation;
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
}`,Aw=`uniform vec3 diffuse;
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
}`,j={alphahash_fragment:Xy,alphahash_pars_fragment:Yy,alphamap_fragment:Zy,alphamap_pars_fragment:jy,alphatest_fragment:Jy,alphatest_pars_fragment:Qy,aomap_fragment:ev,aomap_pars_fragment:tv,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:rv,beginnormal_vertex:ov,bsdfs:sv,iridescence_fragment:av,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:hv,color_fragment:fv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:_v,defaultnormal_vertex:bv,displacementmap_pars_vertex:yv,displacementmap_vertex:vv,emissivemap_fragment:xv,emissivemap_pars_fragment:wv,colorspace_fragment:Sv,colorspace_pars_fragment:Mv,envmap_fragment:kv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Ev,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:Bv,envmap_vertex:Rv,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Iv,fog_pars_fragment:Dv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Lv,lights_lambert_fragment:Nv,lights_lambert_pars_fragment:Ov,lights_pars_begin:zv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Hv,lights_phong_fragment:$v,lights_phong_pars_fragment:Vv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Gv,lights_fragment_begin:qv,lights_fragment_maps:Kv,lights_fragment_end:Xv,lightprobes_pars_fragment:Yv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:jv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Qv,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ox,morphinstance_vertex:sx,morphcolor_vertex:ax,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:hx,normal_pars_fragment:fx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:xx,packing:wx,premultiplied_alpha_fragment:Sx,project_vertex:Mx,dithering_fragment:kx,dithering_pars_fragment:Ax,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Dx,skinning_pars_vertex:Fx,skinning_vertex:Lx,skinnormal_vertex:Nx,specularmap_fragment:Ox,specularmap_pars_fragment:zx,tonemapping_fragment:Bx,tonemapping_pars_fragment:Ux,transmission_fragment:Hx,transmission_pars_fragment:$x,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Gx,worldpos_vertex:qx,background_vert:Kx,background_frag:Xx,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:jx,cube_frag:Jx,depth_vert:Qx,depth_frag:ew,distance_vert:tw,distance_frag:nw,equirect_vert:iw,equirect_frag:rw,linedashed_vert:ow,linedashed_frag:sw,meshbasic_vert:aw,meshbasic_frag:lw,meshlambert_vert:cw,meshlambert_frag:uw,meshmatcap_vert:dw,meshmatcap_frag:hw,meshnormal_vert:fw,meshnormal_frag:pw,meshphong_vert:mw,meshphong_frag:gw,meshphysical_vert:_w,meshphysical_frag:bw,meshtoon_vert:yw,meshtoon_frag:vw,points_vert:xw,points_frag:ww,shadow_vert:Sw,shadow_frag:Mw,sprite_vert:kw,sprite_frag:Aw},z={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Ap={basic:{uniforms:De([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:j.meshbasic_vert,fragmentShader:j.meshbasic_frag},lambert:{uniforms:De([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:j.meshlambert_vert,fragmentShader:j.meshlambert_frag},phong:{uniforms:De([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:j.meshphong_vert,fragmentShader:j.meshphong_frag},standard:{uniforms:De([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:j.meshphysical_vert,fragmentShader:j.meshphysical_frag},toon:{uniforms:De([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new ue(0)}}]),vertexShader:j.meshtoon_vert,fragmentShader:j.meshtoon_frag},matcap:{uniforms:De([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:j.meshmatcap_vert,fragmentShader:j.meshmatcap_frag},points:{uniforms:De([z.points,z.fog]),vertexShader:j.points_vert,fragmentShader:j.points_frag},dashed:{uniforms:De([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:j.linedashed_vert,fragmentShader:j.linedashed_frag},depth:{uniforms:De([z.common,z.displacementmap]),vertexShader:j.depth_vert,fragmentShader:j.depth_frag},normal:{uniforms:De([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:j.meshnormal_vert,fragmentShader:j.meshnormal_frag},sprite:{uniforms:De([z.sprite,z.fog]),vertexShader:j.sprite_vert,fragmentShader:j.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:j.background_vert,fragmentShader:j.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:j.backgroundCube_vert,fragmentShader:j.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:j.cube_vert,fragmentShader:j.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:j.equirect_vert,fragmentShader:j.equirect_frag},distance:{uniforms:De([z.common,z.displacementmap,{referencePosition:{value:new me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:j.distance_vert,fragmentShader:j.distance_frag},shadow:{uniforms:De([z.lights,z.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:j.shadow_vert,fragmentShader:j.shadow_frag}};Ap.physical={uniforms:De([Ap.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:j.meshphysical_vert,fragmentShader:j.meshphysical_frag};var Ew=new K;Ew.set(-1,0,0,0,1,0,0,0,1);var gI={[gl]:"LINEAR_TONE_MAPPING",[_l]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[wl]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};var _I=new Float32Array(16),bI=new Float32Array(9),yI=new Float32Array(4);var vI={[gl]:"Linear",[_l]:"Reinhard",[bl]:"Cineon",[yl]:"ACESFilmic",[xl]:"AgX",[wl]:"Neutral",[vl]:"Custom"};var xI={[dp]:"SHADOWMAP_TYPE_PCF",[hp]:"SHADOWMAP_TYPE_VSM"};var wI={[_p]:"ENVMAP_MODE_REFRACTION"};var SI={[fp]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};var Tw=new K;Tw.set(-1,0,0,0,1,0,0,0,1);var MI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ti=Math.PI/180;function de(i,e){let t=new ue(i).multiplyScalar(e);return t.setRGB(Math.min(1,t.r),Math.min(1,t.g),Math.min(1,t.b))}var tr=de(3662079,.95),Ep=de(3662079,1),Il=de(5995775,.34),Tp=de(5995775,.22);var ie={body:1516088,bodyTop:1911623,fabric:1713732,fabricTop:2241114,cushion:2373217,wood:1647420,woodTop:2108747,white:1911110,whiteTop:2504542,metal:2767456,dark:725279,screen:263431,glass:1849938,plant:1191982,plantTop:1721664,pot:1910336,accent:2854835},ge=(i,e=i)=>({side:i,top:e}),Ht={body:ge(ie.body,ie.bodyTop),fabric:ge(ie.fabric,ie.fabricTop),cushion:ge(ie.cushion),cushionSoft:ge(ie.cushion,ie.fabricTop),wood:ge(ie.wood,ie.woodTop),white:ge(ie.white,ie.whiteTop),worktop:ge(ie.whiteTop),metal:ge(ie.metal),dark:ge(ie.dark),screen:ge(ie.screen),darkBody:ge(ie.dark,ie.body),glass:ge(ie.glass),accent:ge(ie.accent),pot:ge(ie.pot),plant:ge(ie.plant,ie.plantTop),bedding:ge(ie.white,ie.whiteTop),pillow:ge(ie.whiteTop)};var At=de(5995775,.3),$t=de(5995775,.17),nr=de(3662079,.45);var t3={...ie},n3=Object.fromEntries(Object.entries(Ht).map(([i,e])=>[i,{...e}]));var Fp=de(3662079,.9),Dl=de(5995775,.45);var Gw={black:{glass:new ue(329483),edge:de(9082544,.32),cells:de(2766160,.22)},blue:{glass:new ue(1386842),edge:de(10467583,.55),cells:de(4025599,.35)}},qw=de(13226982,.5),Kw=de(13226982,.85),Xw=de(16757575,.95),Yw=new ue(2845583),Zw=new ue(3818072);var jw=de(5995775,.4);function Fl(i,e){let t=Wc(i,e),n=[...e.furniture.filter(a=>a.type==="stairwell").map(jt),...e.furniture.filter(a=>Ro(a)&&a.stair?.down).flatMap(Da)].filter(a=>a.length>=3),r=i.filter(a=>a.elevation<e.elevation).sort((a,l)=>l.elevation-a.elevation)[0];if(!r)return Ki([...n,...t]);let s=r.furniture.filter(a=>(a.type==="stairs"||re(a.type)?.hole)&&!(Ro(a)&&a.stair?.down)&&r.elevation+a.h>=e.elevation-.3).flatMap(a=>Ro(a)?Da(a):[jt(a)]).filter(a=>a.length>=3);return Ki([...n,...s,...t])}var hS=new Set(["rug","worktop","table","table_round","coffee_table","chair","office_chair","stool","bar_stool","bench","desk","robot_vacuum","parking","radiator","tv_wall","kitchen_wall","led_strip"]);function Op(i,e,t){let n=o=>o.some(s=>$(s,t))||t.some(s=>$(s,o));return[...e.furniture.filter(o=>{if(o.type==="stairwell"||hS.has(o.type)||o.type.startsWith("lamp_")&&o.type!=="lamp_floor"&&o.type!=="lamp_uplight"||o.h<.04||Se(e,o)>.12)return!1;let s=re(o.type);return s&&(s.hole||/table|desk|chair|stool|bench|rug|carpet|mat$/.test(o.type))?!1:$([o.x,o.z],t)||jt(o).some(a=>$(a,t))}).map(o=>jt(o)),...Fl(i,e).filter(n)]}var zp="nextfloor.lock3d";function Ll(i){try{return localStorage.getItem(i)}catch{return null}}var Bp=520,pS=340,Ol=class extends Ae{static properties={hass:{attribute:!1},building:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},wallMode:{attribute:!1},solidWalls:{attribute:!1},glassWalls:{attribute:!1},explode:{type:Boolean},keepRoof:{attribute:!1},markerMode:{attribute:!1},markerNames:{attribute:!1},markersOutside:{attribute:!1},tapInRoom:{type:Boolean},roomDoubleTap:{attribute:!1},heatMode:{attribute:!1},theme:{attribute:!1},accent:{attribute:!1},ownLook:{attribute:!1},furnitureColors:{attribute:!1},packs:{attribute:!1},showEnergy:{attribute:!1},flows:{attribute:!1},holograms:{attribute:!1},furnish:{type:Boolean},surfaceGrab:{attribute:!1},furnishTypes:{attribute:!1},weather:{type:Boolean},weatherEntityId:{attribute:!1},weatherDensity:{attribute:!1},timeOfDay:{attribute:!1},selectedFurniture:{attribute:!1},selectedDevice:{attribute:!1},_sky:{state:!0},quality:{attribute:!1},showStats:{type:Boolean},_stats:{state:!0},_error:{state:!0},_energy:{state:!0},_flows:{state:!0},_liveEnergy:{state:!0},_liveCards:{state:!0},_liveCardOn:{state:!0},_houseFolded:{state:!0},_carsFolded:{state:!0},_swipe:{state:!0},_menu:{state:!0},_quickGroup:{state:!0},_pipCamera:{state:!0},_pipTick:{state:!0},_screensaver:{state:!0},_camBookmarks:{state:!0},_pluginWindow:{state:!0},_plate:{state:!0},_blend:{state:!0},_wallBig:{state:!0},_find:{state:!0},_central:{state:!0},_thumbsCompact:{state:!0},_armed:{state:!0},central:{attribute:!1},centralOpen:{attribute:!1},keepCamera:{attribute:!1},sunShadows:{attribute:!1},plain:{attribute:!1},rightBack:{attribute:!1},templateName:{attribute:!1},readable:{type:Boolean,reflect:!0},today:{attribute:!1},_todayOpen:{state:!0},_todayItems:{state:!0},_forecast:{state:!0},zoom:{attribute:!1},buttons:{attribute:!1},_thumbs:{state:!0},floorThumbs:{attribute:!1},thumbsFolded:{attribute:!1},clean:{attribute:!1},cleanButton:{attribute:!1},clock:{attribute:!1},lockButton:{attribute:!1},walkButton:{attribute:!1},travelButton:{attribute:!1},_travel:{state:!0},_walking:{state:!0},_stick:{state:!0},_locked:{state:!0},_now:{state:!0},roomLabels:{attribute:!1},deviceLabels:{attribute:!1},floorStack:{attribute:!1},panelOpen:{attribute:!1},alerts:{attribute:!1},alertJump:{attribute:!1},scenes:{attribute:!1},announcements:{attribute:!1},sensorBar:{attribute:!1},screenName:{attribute:!1},_announcement:{state:!0},dimmed:{attribute:!1},autoOrbit:{attribute:!1},startView:{attribute:!1},outsideOpen:{attribute:!1},_low:{state:!0},_narrowStage:{state:!0},_shortStage:{state:!0},_tinyStage:{state:!0},_phoneStage:{state:!0},_alerts:{state:!0},_alertsAll:{state:!0},_sceneFired:{state:!0}};stopAnnouncements=null;announceTimer;get liveCardsOn(){return this._tinyStage?!1:this.holograms??this._liveCardOn}cloud=0;confirmSet=new Set;shownStartView;pipCloseTimer;pipRefreshTimer;lastPipTriggerState;lastActivity=Date.now();placementInfo=new Map;tempLists=new Map;live=null;travelTimer;dayCurves=null;curvesAt=0;clockTimer;stopPlugins=null;pluginsDirty=!1;resizeObs=null;alertSrc=null;alertTimer;contactTimer;seenAlerts=new Set;roomFlash=null;findIndex=null;tintSig="";thumbTimer;thumbSig="";thumbsAt=0;armTimer;forecastAt=0;forecastKey="";todayAt=0;todayDay="";swipeSent=0;swipeTimer;viewer=null;starting=!1;shownStates=new Map;shownPacks=-1;openingLinks=null;linkedRegistry;furnitureLinks=new Map;tapPins=new Map;heatValues=new Map;watched=[];constructor(){super(),this.building=null,this.floorId=null,this.roomId=null,this.wallMode="auto",this.solidWalls=!1,this.glassWalls=null,this.explode=!0,this.keepRoof=!1,this.markerMode="important",this.markersOutside=null,this.tapInRoom=!1,this.roomDoubleTap="auto",this.heatMode="none",this.theme="neon",this.accent=null,this.ownLook=null,this.furnitureColors=null,this.furnish=!1,this.weather=!0,this.weatherEntityId=null,this.weatherDensity=1,this.showEnergy=!0,this.flows=null,this._liveEnergy=null,this._liveCards=[],this._liveCardOn=Ll("nextfloor.cards")!=="0",this._houseFolded=Ll("nextfloor.house_card_folded")==="1",this._carsFolded=Ll("nextfloor.car_card_folded")==="1",this.selectedFurniture=null,this.selectedDevice=null,this._sky=0,this.quality="auto",this.showStats=!1,this._stats=null,this._error=null,this._energy=null,this._swipe=null,this._menu=null,this._quickGroup=null,this._pipCamera=null,this._pipTick=0,this._screensaver=!1,this._camBookmarks=jd(),this._pluginWindow=null,this._plate=null,this._wallBig=null,this._blend=.6,this._find=null,this._central=!1;try{this._thumbsCompact=localStorage.getItem("nextfloor.thumbs_compact")==="1"}catch{this._thumbsCompact=!1}this._armed=null,this.central=!0,this.buttons=null,this._thumbs=[],this.floorThumbs=!0,this.thumbsFolded=!1,this.clean=!1,this.cleanButton=!1,this.clock=null,this.lockButton=!1,this.walkButton=!1,this.travelButton=!1,this._travel=null,this._walking=!1,this._stick=null,this._now=Date.now(),this._locked=(()=>{try{return localStorage.getItem(zp)==="1"}catch{return!1}})(),this.roomLabels=!0,this.deviceLabels=!0,this.sunShadows=!0,this.floorStack="dim",this._low=!1,this.panelOpen=!1,this._narrowStage=!1,this._shortStage=!1,this._tinyStage=!1,this._phoneStage=!1,this.alerts=!0,this.alertJump=!1,this.announcements=!1,this.sensorBar=!0,this.screenName=null,this._announcement=null,this._alerts=[],this._alertsAll=!1,this.scenes=!0,this._sceneFired=null,this.dimmed=!1,this.autoOrbit=!1,this.startView=null,this.outsideOpen=!1,this.holograms=null;try{this._flows=localStorage.getItem("nextfloor.flows")==="1"}catch{this._flows=!1}}connectedCallback(){super.connectedCallback(),this.syncClock(),this.stopPlugins=Sn(()=>{this.pluginsDirty=!0,this.requestUpdate()}),this.hasUpdated&&(this.observeStage(),this.viewer||this.start())}disconnectedCallback(){super.disconnectedCallback(),this.stopPlugins?.(),this.stopPlugins=null,this.listenToAnnouncements(!1),this.resizeObs?.disconnect(),this.resizeObs=null,clearInterval(this.alertTimer),this.alertTimer=void 0,clearInterval(this.contactTimer),this.contactTimer=void 0,clearInterval(this.clockTimer),this.clockTimer=void 0,clearTimeout(this.pipCloseTimer),clearInterval(this.pipRefreshTimer),this.pipCloseTimer=void 0,this.pipRefreshTimer=void 0,clearInterval(this.travelTimer),this.travelTimer=void 0,this.live=null,this.viewer?.dispose(),this.viewer=null}syncClock(){clearInterval(this.clockTimer),this.clockTimer=void 0,this._now=Date.now();let e=this.building?.settings.tablet_ui,t=(e?.sidebar??"off")!=="off"&&e?.sidebar_clock!==!1,n=e?.screensaver_minutes??0;if(this.isConnected&&(this.clock||t||n>0)){let r=(t||this._screensaver)&&e?.clock_seconds?1e3:1e4;this.clockTimer=setInterval(()=>{this._now=Date.now(),n>0&&!this._screensaver&&!this.furnish&&Date.now()-this.lastActivity>=n*6e4&&(this._screensaver=!0)},r)}}openPipCamera(e,t=20){clearTimeout(this.pipCloseTimer),clearInterval(this.pipRefreshTimer),this._pipCamera=e,this._pipTick=Date.now(),this._screensaver=!1,this.lastActivity=Date.now(),this.pipRefreshTimer=setInterval(()=>this._pipTick=Date.now(),2e3),this.pipCloseTimer=setTimeout(()=>this.closePipCamera(),Math.max(5,Math.min(120,t))*1e3)}closePipCamera(){clearTimeout(this.pipCloseTimer),clearInterval(this.pipRefreshTimer),this.pipCloseTimer=void 0,this.pipRefreshTimer=void 0,this._pipCamera=null}checkPipTrigger(){let e=this.building?.settings.tablet_ui,t=e?.pip_trigger,n=e?.pip_camera;if(!t||!n||!this.hass?.states[t])return;let r=this.hass.states[t].state;if(this.lastPipTriggerState===void 0){this.lastPipTriggerState=r;return}if(r!==this.lastPipTriggerState){let o=this.lastPipTriggerState;this.lastPipTriggerState=r,((t.startsWith("button.")||t.startsWith("input_button.")||t.startsWith("event."))&&o!=="unknown"||r==="on"||r==="detected"||r==="open")&&this.openPipCamera(n,e?.pip_duration??20)}}addCamBookmark(){if(!this.viewer)return;let e=prompt(E(this.hass,"cam_bookmark_prompt"))?.trim();if(!e)return;let t=[...this._camBookmarks,{id:String(Date.now()),name:e.slice(0,24),view:this.viewer.currentView()}].slice(0,8);this._camBookmarks=t,Qs(t)}removeCamBookmark(e){let t=this._camBookmarks.filter(n=>n.id!==e);this._camBookmarks=t,Qs(t)}firstUpdated(){this.observeStage(),this.start()}observeStage(){let e=this.renderRoot.querySelector(".nf-stage");!e||this.resizeObs||typeof ResizeObserver!="function"||(this.resizeObs=new ResizeObserver(t=>{let n=t[0]?.contentRect,r=(n?.width??1e3)<700||(n?.height??1e3)<Bp,o=(n?.height??1e3)<Bp;o!==this._shortStage&&(this._shortStage=o);let s=(n?.height??1e3)<pS;s!==this._tinyStage&&(this._tinyStage=s);let a=(n?.width??1e3)<520;a!==this._phoneStage&&(this._phoneStage=a),r!==this._narrowStage&&(this._narrowStage=r,this.scheduleThumbs())}),this.resizeObs.observe(e))}async start(){if(!(this.starting||this.viewer)){this.starting=!0;try{let e=await Rf();if(!this.isConnected)return;let t=this.renderRoot.querySelector(".nf-stage");t.addEventListener("pointerdown",n=>{this._central&&!this.centralOpen&&!n.target?.closest?.(".nf-central, .nf-central-btn")&&(this._central=!1)}),this.viewer=e.createViewer(t,{quality:this.quality,explode:this.explode,onRoomTap:(n,r)=>this.fire("room-tap",{floorId:n,roomId:r}),onNoteDone:n=>{this.hass&&mc(this.hass,n).catch(()=>{})},noteDoneLabels:{done:E(this.hass,"note_done"),last:n=>E(this.hass,"note_last_done",{d:n})},onFloorTap:n=>this.fire("floor-tap",{floorId:n}),floorInfo:n=>n.rooms.length===1?E(this.hass,"floor_rooms_one"):E(this.hass,"floor_rooms",{n:n.rooms.length}),onBack:()=>this.fire("back",{}),onDeviceTap:(n,r,o)=>this.onDeviceTap(n,r,o),onDeviceHold:(n,r,o)=>this.onDeviceHold(n,r,o),onRoomDoubleTap:(n,r)=>this.onRoomDoubleTap(n,r),onDeviceSwipe:(n,r,o,s,a)=>this.onDeviceSwipe(n,r,o,s,a),onFurnitureSelect:n=>this.fire("furniture-select",{id:n}),onFurnitureMove:(n,r,o)=>this.fire("furniture-move",{id:n,x:r,z:o}),onDeviceSelect:n=>this.fire("device-select",{id:n}),onDeviceMove:(n,r,o)=>this.fire("device-move",{id:n,x:r,z:o}),onStats:n=>{this.showStats&&(this._stats=n)}}),this.viewer.setWallMode(this.wallMode),this.viewer.setPaintedWalls(this.solidWalls),this.viewer.setGlassWalls((this.glassWalls??20)/100),this.viewer.setTheme(this.theme),this.viewer.setAccent(this.accent??null),this.viewer.setOwnLook(this.filledOwnLook),this.viewer.setFurnitureColors(this.furnitureColors??null),this.viewer.setNotePhotos(n=>this.hass?Pa(this.hass,n,r=>this.storedPicture(this.hass,r)):null),this.viewer.setNavigationLocked(this._locked),this.viewer.setFurnishMode(this.furnish),this.viewer.setTapInRoom(this.tapInRoom),this.viewer.setSurfaceGrab(this.surfaceGrab??null),this.viewer.setFurnishTypes(this.furnishTypes??null),this.viewer.setFloorStack(this.floorStack),this.viewer.setStats(this.showStats),this.viewer.setAutoOrbit(this.autoOrbit?.06:0),this.viewer.setKeepRoof(this.keepRoof),this.viewer.setKeepCamera(!!this.keepCamera),this.viewer.setSunShadows(this.sunShadows!==!1),this.viewer.setPlain(!!this.plain),this.viewer.setRightBack(!!this.rightBack),this.viewer.setZoom(this.zoom??1),this._low=this.viewer.low,this.viewer.setMeshSource(n=>this.hass?.fetchWithAuth?this.hass.fetchWithAuth(`/api/nextfloor/mesh/${encodeURIComponent(n)}`).then(r=>r.ok?r.arrayBuffer():null):Promise.resolve(null)),this.viewer.setPacks([...ps()]),this.shownPacks=gr(),this.building&&(this.shownStartView=JSON.stringify(this.startViewOf()),this.viewer.setStartView(this.startViewOf()),this.viewer.setBuilding(this.shownBuilding(this.hass)),this.viewer.setMap(this.building.settings.map,this.building.settings.north??0)),this.scheduleThumbs(),this.syncDevices(!0),this.viewer.setFloor(this.floorId,!1),this.roomId&&this.viewer.selectRoom(this.roomId)}catch(e){this._error=String(e)}finally{this.starting=!1}}}willUpdate(e){e.has("thumbsFolded")&&this.thumbsFolded&&(this._thumbsCompact=!0)}updated(e){e.has("_low")&&this.dispatchEvent(new CustomEvent("low-change",{detail:this._low,bubbles:!0,composed:!0})),(e.has("announcements")||e.has("hass")&&this.announcements&&!this.stopAnnouncements)&&this.listenToAnnouncements(this.announcements&&!!this.hass&&this.isConnected),e.has("hass")&&this.live?.el&&(this.live.el.hass=this.hass);let t=this._pluginWindow?.node;e.has("hass")&&t&&"hass"in t&&(t.hass=this.hass),this._central&&!this.centralOpen&&(e.has("roomId")&&e.get("roomId")!==void 0||e.has("floorId")&&e.get("floorId")!==void 0)&&(this._central=!1),e.has("centralOpen")&&this.centralOpen&&(this._central=!0),(e.has("clock")||e.has("building"))&&this.syncClock(),e.has("hass")&&this.checkPipTrigger();let n=this.viewer;if(!n)return;if(this.shownPacks!==gr()&&(this.shownPacks=gr(),n.setPacks([...ps()]),this.hass&&this.building&&n.setParked(sa(this.hass,this.building)),this.syncDevices(!0)),e.has("building")&&this.building){let s=JSON.stringify(this.startViewOf()),a=this.shownStartView!==void 0&&this.shownStartView!==s;this.shownStartView=s,n.setStartView(this.startViewOf()),n.setBuilding(this.shownBuilding(this.hass)),n.setMap(this.building?.settings.map,this.building?.settings.north??0),a&&this.floorId===null&&n.resetView()}e.has("startView")&&e.get("startView")!==void 0&&(n.setStartView(this.startViewOf()),this.floorId===null&&n.resetView()),(e.has("building")||e.has("theme")||e.has("ownLook")||e.has("floorThumbs")||e.has("packs"))&&this.scheduleThumbs();let r=this.markersOutside?["markersOutside","floorId","roomId"]:["markersOutside"],o=this.pluginsDirty||["building","markerMode","heatMode","flows","alerts","dimmed",...r].some(s=>e.has(s));if(this.pluginsDirty=!1,(o||e.has("hass"))&&this.syncDevices(o),e.has("autoOrbit")&&n.setAutoOrbit(this.autoOrbit?.06:0),(e.has("_thumbs")||e.has("_narrowStage")||e.has("_phoneStage"))&&n.setLabelInset(this._thumbs.length&&!this._phoneStage?this.narrowThumbs?136:184:0),e.has("floorId")&&n.setFloor(this.floorId),e.has("roomId")&&(this.roomId||e.get("roomId"))&&n.selectRoom(this.roomId),e.has("outsideOpen")&&e.get("outsideOpen")!==void 0){let s=this.building?.settings.outside_view;this.outsideOpen&&s?n.showView(s):!this.outsideOpen&&s&&this.floorId===null&&!this.roomId&&n.resetView()}e.has("tapInRoom")&&n.setTapInRoom(this.tapInRoom),e.has("wallMode")&&n.setWallMode(this.wallMode),e.has("solidWalls")&&n.setPaintedWalls(this.solidWalls),e.has("glassWalls")&&n.setGlassWalls((this.glassWalls??20)/100),e.has("explode")&&n.setExplode(this.explode),e.has("keepRoof")&&n.setKeepRoof(this.keepRoof),e.has("keepCamera")&&n.setKeepCamera(!!this.keepCamera),e.has("sunShadows")&&n.setSunShadows(this.sunShadows!==!1),e.has("plain")&&n.setPlain(!!this.plain),e.has("rightBack")&&n.setRightBack(!!this.rightBack),e.has("zoom")&&n.setZoom(this.zoom??1),e.has("floorStack")&&n.setFloorStack(this.floorStack),e.has("theme")&&n.setTheme(this.theme),e.has("_locked")&&n.setNavigationLocked(this._locked),e.has("accent")&&n.setAccent(this.accent??null),(e.has("ownLook")||e.has("building"))&&n.setOwnLook(this.filledOwnLook),e.has("furnitureColors")&&n.setFurnitureColors(this.furnitureColors??null),e.has("surfaceGrab")&&n.setSurfaceGrab(this.surfaceGrab??null),e.has("furnishTypes")&&n.setFurnishTypes(this.furnishTypes??null),e.has("furnish")&&(n.setFurnishMode(this.furnish),this.syncDevices(!0)),e.has("selectedFurniture")&&n.selectFurniture(this.selectedFurniture),e.has("selectedDevice")&&n.setSelectedDevice(this.selectedDevice),(e.has("weather")||e.has("weatherEntityId")||e.has("weatherDensity")||e.has("timeOfDay"))&&this.syncDevices(!0),e.has("quality")&&e.get("quality")!==void 0&&(n.setQuality(this.quality),this._low=n.low),e.has("showStats")&&n.setStats(this.showStats),e.has("building")&&(this.findIndex=null)}shownFor=null;framePictureData=new Map;framePictures(e,t){let n=[];for(let r of t.floors)for(let o of r.notes??[])o.photo?.startsWith("image:")&&this.storedPicture(e,o.photo.slice(6));for(let r of t.floors)for(let o of r.furniture){if(!o.picture||!So(e,o))continue;let s=Pa(e,o.picture,a=>this.storedPicture(e,a));s&&n.push({furnitureId:o.id,floorId:r.id,url:s,border:o.picture_border??0,fit:o.picture_fit==="contain"?"contain":"cover"})}return n}storedPicture(e,t){let n=this.framePictureData.get(t);return n!==void 0?n||null:(this.framePictureData.set(t,""),pc(e,t).then(r=>{this.framePictureData.set(t,r),this.syncDevices(!0)}).catch(()=>{}),null)}shownKey(e,t){let n=t.floors.filter(r=>r.layer&&this.hiddenLayers.has(r.id)).map(r=>`layer:${r.id}`);return[...Ra(e,t),...n,...Ca(e,t)].join(",")}shownBuilding(e){let t=this.building,n=Ra(e,t),r=this.shownKey(e,t);if(this.shownFor?.building===t&&this.shownFor.key===r)return this.shownFor.shown;let o=t.floors.filter(a=>a.layer&&this.hiddenLayers.has(a.id)).map(a=>a.id),s=Df(e,Pf(t,n));return this.shownFor={building:t,key:r,shown:o.length?{...s,floors:s.floors.filter(a=>!o.includes(a.id))}:s},this.shownFor.shown}hiddenLayers=(()=>{try{return new Set(JSON.parse(localStorage.getItem("nextfloor.hidden_layers")??"[]"))}catch{return new Set}})();toggleLayer(e){this.hiddenLayers.has(e)?this.hiddenLayers.delete(e):this.hiddenLayers.add(e);try{localStorage.setItem("nextfloor.hidden_layers",JSON.stringify([...this.hiddenLayers]))}catch{}this.viewer&&this.building&&this.viewer.setBuilding(this.shownBuilding(this.hass)),this.requestUpdate()}renderLayers(){let e=(this.building?.floors??[]).filter(t=>t.layer);return!e.length||this.clean?b:m`<div class="nf-layers" role="group" aria-label=${E(this.hass,"floor_layer")}>
      ${e.map(t=>m`<button class="nf-chip" aria-pressed=${!this.hiddenLayers.has(t.id)} @click=${()=>this.toggleLayer(t.id)}>${this.hiddenLayers.has(t.id)?"\u25CC":"\u{1F441}"} ${t.name}</button>`)}
    </div>`}syncDevices(e){let t=this.viewer,n=this.building;if(!t||!n||!this.hass)return;let r=this._travel,o=r&&!r.loading?On(this.hass,r.history,r.t):this.hass;if((e||!this.openingLinks||this.linkedRegistry!==o.entities)&&(this.openingLinks=bi(o,n.floors),this.furnitureLinks=Qt(o,n.floors),this.linkedRegistry=o.entities,this.findIndex=null,this.alertSrc=this.alerts?bh(o,n,this.weatherEntityId,this.openingLinks):null,this.watched=Eh({hass:o,building:n,openingLinks:this.openingLinks,furnitureLinks:this.furnitureLinks,needsRoomSensors:this.heatMode!=="none"||this.roomLabels,alertSources:this.alertSrc,weatherEntityId:this.weatherEntityId}),e=!0),!(e||this.watched.some(A=>this.shownStates.get(A)!==o.states[A])))return;this.shownKey(o,n)!==this.shownFor?.key&&t.setBuilding(this.shownBuilding(o)),this.shownStates=new Map(this.watched.map(A=>[A,o.states[A]])),this.refreshToday(n),this.refreshForecast(n);let a=Ai(o,n),l=Fu(o,n.floors.some(A=>A.layer&&this.hiddenLayers.has(A.id))?this.shownBuilding(o):n);this.placementInfo=new Map(l.map(A=>[A.id,{floorId:A.floorId,roomId:A.roomId,x:A.x,z:A.z,y:A.y,rotation:A.rotation??0}]));let c=this.furnitureMarkers(o,n,new Set(l.map(A=>A.id)),new Set(a.map(A=>A.powerEntity)));a.push(...c.consumers);let u=Ei(o,n,a,mt(n,A=>this.furnitureLinks?.get(A.id)?.power??null)),d=new Map(a.filter(A=>A.id!==A.powerEntity).map(A=>[A.id,A.power]));this.confirmSet=en(o,n.floors);let p=new Set(this.liveCardsOn?this._liveCards.flatMap(A=>A.kind==="media"?[A.media.entity]:A.kind==="car"?[A.spot]:[]):[]);for(let A of n.floors)for(let P of A.outdoor??[]){if(!P.area_id&&!P.temp_entity&&!P.pump_entity)continue;let ke=P.temp_entity?o.states[P.temp_entity]:void 0,B=P.pump_entity?o.states[P.pump_entity]:void 0,[J,se]=Pt(P.points),Wt=ke&&Number.isFinite(Number(ke.state))?`${X(o,ze(o,Er(Number(ke.state),ke.attributes.unit_of_measurement)),1)} ${Me(o)}`:"",Tt=!!B&&pe(B);l.push({id:P.area_id?`outdoor:${P.id}`:P.pump_entity??P.temp_entity,floorId:A.id,roomId:null,x:J,z:se,y:Sr(A,P,J,se)+.7,icon:ot(P.type==="pool"?"pool":P.type==="terrace"?"table-chair":"tree-outline"),name:P.area_id&&o.areas?.[P.area_id]?.name||E(o,`out_${P.type}`),text:[Wt,Tt?E(o,"pool_pump_on"):""].filter(Boolean).join(" \xB7 "),active:Tt,unavailable:!1,glow:null,show:"always"})}let f=new Map;for(let A of n.floors){for(let P of A.placements)P.pin_offset&&f.set(`${A.id}:${P.entity_id}`,P.pin_offset);for(let P of A.furniture)P.pin_offset&&f.set(`f:${P.id}`,P.pin_offset)}let h=A=>{let P=A.lamp?void 0:(A.furnitureId?f.get(`f:${A.furnitureId}`):void 0)??f.get(`${A.floorId}:${A.id}`);return P?{...A,x:A.x+(P.x??0),z:A.z+(P.z??0),y:A.y+(P.y??0)}:A};t.setDevices([...[...l,...c.markers].map(h).map(A=>{let P=A.show==="no_power"||"energyDevice"in A&&A.energyDevice?null:d.get(A.id)??null,ke={...A,power:P,powerText:P===null?void 0:Fe(o,P),effect:this.dimmed?void 0:A.effect,text:this.subMeterText(o,n,u,A.furnitureId)??A.text},B=A.ownName&&(A.showName||this.markerNames)?A.ownName:"",J=p.has(A.id)||!!A.furnitureId&&p.has(A.furnitureId);return{...ke,pin:this.showPin(ke)&&!J,full:A.show==="always",caption:B}})]),t.setPickTargets(c.targets,this.openingTargets(),this.secondBlinds()),t.setScreens(c.screens),t.setFridgeDoors(gu(o,n.floors)),t.setCovers(Eu(o,n)),t.setRobots(this.robotInfos(o,n));let _=new Map;for(let A of n.floors)for(let P of A.furniture)!re(P.type)?.pet||!P.room_sensor||P.room_sensor==="none"||_.set(P.id,Es(o,A.rooms.filter(ke=>ke.points.length>=3),null,P.room_sensor)?.id??null);_.size&&t.setPetRooms(_),t.setRoofWindows(hh(o,n)),t.setParked(sa(o,n)),t.setGateStates(Nh(o,n));let g=new Map(n.floors.flatMap(A=>A.openings.map(P=>[P.id,P.type]))),y=Dr(new Map([...this.openingLinks].map(([A,P])=>[A,ht(o,P,g.get(A))])),n.floors);t.setOpeningStates(y),this.setAlerts(this.alertSrc?ia(o,n,this.alertSrc,this.openingLinks):[]),this.watchLostContacts(o);let w=[...l,...c.markers].map(A=>`${A.id}:${A.glow?`${A.glow.level.toFixed(1)}/${A.glow.color.map(P=>P.toFixed(1)).join("/")}`:0}`).join(";")+"|"+[...y].map(([A,P])=>`${A}:${P.open}:${P.cover===null?"-":P.cover.toFixed(1)}:${P.cover2==null?"-":P.cover2.toFixed(1)}`).join(";");if(w!==this.thumbSig){let A=this.thumbSig==="";this.thumbSig=w,A||this.scheduleThumbs(1500)}let S=Jh(o,n,a,n.energy.advanced?A=>this.furnitureLinks?.get(A.id)?.power??null:void 0),x=this.liveCars(o,n);for(let A of x){if(!A.car.home||!A.car.charging&&!A.car.plugged)continue;let P=n.floors.flatMap(J=>J.furniture.filter(se=>se.type==="wallbox").map(se=>({floorId:J.id,x:se.x,z:se.z,y:1}))).sort((J,se)=>Math.hypot(J.x-A.at.x,J.z-A.at.z)-Math.hypot(se.x-A.at.x,se.z-A.at.z))[0],ke=P&&P.floorId===A.at.floorId&&Math.hypot(P.x-A.at.x,P.z-A.at.z)<9,B=P??Vi(n);!B||!A.car.charging&&!ke||S.arcs.push({key:`car:${A.spot}`,from:B,to:{...A.at,y:.8},power:A.car.charging?A.car.chargingW??7e3:0,color:[80,175,255],...ke?{via:[{...B,y:.35},{floorId:A.at.floorId,x:(B.x+A.at.x)/2,z:(B.z+A.at.z)/2,y:.08},{...A.at,y:.5}],cable:!0}:{}})}let v=Vi(n);for(let A of this.liveHeatPumps(n)){let P=A.pump.heat??(A.pump.mode==="heating"||A.pump.mode==="water"?(A.pump.power??0)*(A.pump.cop??3):0);v&&P>100&&A.pump.mode!=="cooling"&&S.arcs.push({key:`heat:${A.id}`,from:{floorId:A.floorId,x:A.x,z:A.z,y:.8},to:v,power:P,color:[255,120,40]})}S.arcs.push(...Qh(n,o.states));let T=(this.flows??this._flows)&&!this.dimmed;t.setLiveEnergy(T?S.arcs:[],T?S.sparks:[]),JSON.stringify(S)!==JSON.stringify(this._liveEnergy)&&(this._liveEnergy=S);let D=ph(o,n,this.furnitureLinks).filter(A=>A.playing&&!this.dimmed);t.setLiveSound(D.filter(A=>A.rings>0).map(A=>({id:A.entity,at:A.at,color:A.color,level:A.volume??.5,size:A.rings,clip:oh(n,A.at)})),sh(D).map(([A,P])=>[A.at,P.at])),this.syncLhCards(t,n,S,x,D),t.setLiveScreens(this.dimmed?[]:fh(o,n,this.furnitureLinks)),t.setPictures(this.framePictures(o,n)),t.setLiveWater(this.dimmed?[]:uh(o,n,this.furnitureLinks));let R=Rd(o,n);t.setPersons(R);let L=Cd(o,n,this.openingLinks,R);t.setFloorInfo(new Map([...L].map(([A,P])=>[A,Pd(o,P)])));let M=o.config,F=this.timeOfDay!=null&&M?.latitude!==void 0&&M.longitude!==void 0?Zt(xn(this.timeOfDay,M.time_zone),M.latitude,M.longitude):mh(o);t.setSun(F),t.setLocation(M?.latitude!==void 0&&M.longitude!==void 0?{latitude:M.latitude,longitude:M.longitude,zone:M.time_zone}:null);let W=this.weather&&n.settings.weather_animations!==!1&&!this.dimmed,I=n.settings.weather_preview,ee=W?(I?{rain:I==="rainy"?.6:I==="pouring"||I==="lightning-rainy"?1:0,snow:I==="snowy"?.9:0,hail:0,cloud:I==="fog"?.9:.75,lightning:I==="lightning-rainy",fog:I==="fog"?.8:0,wind:.45,windSpeed:5,windFrom:220}:null)??zh(o,$e(o,this.weatherEntityId??n.settings.weather_entity)):null,O=ee?Bh(Uh(ee,n.settings.weather_effects),this.weatherDensity):null;this.cloud=O?.cloud??0,this._sky=gh(F?.elevation??null,this.cloud),t.setSky(W?{weather:O,sun:F,north:n.settings.north??0,sky:this.skyColor(),disc:(n.settings.weather_effects??["sky"]).includes("sky"),low:this._low}:null);let Z=n.settings.alarm_ring,ae=!Z?.enable_entity||o.states[Z.enable_entity]?.state==="on",N=Z?.entity??Object.keys(o.states).find(A=>A.startsWith("alarm_control_panel.")),te=Z&&ae&&N?o.states[N]?.state:void 0,Oe=null;if(te){let A=["armed_away","armed_home","armed_night","armed_vacation","armed_custom_bypass","arming","pending","triggered","on","true"].includes(te),P=["disarmed","off","false"].includes(te);A&&Z?.show_armed!==!1?Oe={color:16726832,style:Z?.style==="circle"?"circle":"perimeter"}:P&&Z?.show_disarmed!==!1&&(Oe={color:3458905,style:Z?.style==="circle"?"circle":"perimeter"})}t.setAlarmRing(Oe),this.applyTint();let le=u.grid!==null||u.solar!==null||u.battery!==null||u.tariff!==null?u:null;JSON.stringify(le)!==JSON.stringify(this._energy)&&(this._energy=le)}watchLostContacts(e){let t=!!this.alertSrc&&!this._travel&&vh(e,this.alertSrc);t&&!this.contactTimer&&(this.contactTimer=setInterval(()=>{let n=this.building;this.alertSrc&&n&&this.hass&&this.openingLinks&&!this._travel&&this.setAlerts(ia(this.hass,n,this.alertSrc,this.openingLinks))},6e4)),!t&&this.contactTimer&&(clearInterval(this.contactTimer),this.contactTimer=void 0)}setAlerts(e){let t=e.map(o=>`${o.kind}:${o.entity}`),n=e.filter((o,s)=>!this.seenAlerts.has(t[s])&&!so.has(o.kind));this.seenAlerts=new Set(t),t.join()!==this._alerts.map(o=>`${o.kind}:${o.entity}`).join()&&(this._alerts=e);let r=e.some(o=>!so.has(o.kind));r&&!this.alertTimer&&(this.alertTimer=setInterval(()=>!document.hidden&&this.applyTint(),this._low?200:100)),!r&&this.alertTimer&&(clearInterval(this.alertTimer),this.alertTimer=void 0),n.length&&this.alertJump&&this.jumpTo(n[0])}jumpTo(e){if(e.kind==="own"&&e.tap!=="room"){e.tap==="toggle"?this.hass.callService("homeassistant","toggle",{entity_id:e.entity}):Ce(this,e.entity);return}if(!e.floorId){this.fire("floor-tap",{floorId:null});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),e.roomId&&setTimeout(()=>this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId}),60)}onRoomDoubleTap(e,t){let n=this.building,r=this.hass,o=n?.floors.find(u=>u.id===e),s=o?.rooms.find(u=>u.id===t);if(!n||!r||!o||!s)return;let a=Th(n.settings.room_double_tap,this.roomDoubleTap),l=Rh(r,o,s,this.furnitureLinks,this.confirmSet,a);if(!l.length)return;let c=l.some(u=>r.states[u]?.state==="on");r.callService("homeassistant",c?"turn_off":"turn_on",{entity_id:l}),this.roomFlash={roomId:t,until:performance.now()+350},this.applyTint(),setTimeout(()=>{this.roomFlash=null,this.applyTint()},380)}runScene(e){this.hass.callService(e.split(".")[0],"turn_on",{entity_id:e}),this._sceneFired=e,setTimeout(()=>this._sceneFired=null,600)}applyTint(){let e=this.viewer,t=this.building,n=this.hass;if(!e||!t||!n)return;let r=null;if(this.heatMode!=="none"&&this.heatMode!=="values"&&this.heatMode!=="wifi"){let a=this.heatMode,l=yd(n,t,a);!l.size!=!this.heatValues.size&&this.requestUpdate(),this.heatValues=l;let c=tn(new Date,n.config?.latitude??50);r=new Map([...l].map(([u,d])=>[u,bd(a,d,c)]))}let o=new Map;if(this.heatMode==="values")for(let a of t.floors)for(let l of a.rooms){let c=_e(n,a,l,"temperature"),u=_e(n,a,l,"humidity"),d=_e(n,a,l,"co2"),p=qr(d,u,Nn(c,u)),f=[c!==null?`${X(n,ze(n,c),1)} ${Me(n)}`:null,u!==null?`${X(n,u,0)} %`:null,d!==null?`${X(n,d,0)} ppm`:null,p?`\u{1F4A8} ${E(n,`air_${p}`)}`:null].filter(h=>!!h);f.length&&o.set(l.id,f.join(" \xB7 "))}if(e.setRoomInfo(o),!r)for(let a of t.floors)for(let l of a.rooms){let c=l.floor_heating?n.states[l.floor_heating]:void 0;c&&(c.entity_id.startsWith("climate.")?c.attributes.hvac_action==="heating":c.state==="on"||c.state==="open")&&(r??=new Map).set(l.id,[.55,.24,.08])}if(this._alerts.length){r??=new Map;let a=.55+.45*Math.sin(performance.now()/160);for(let l of this._alerts){if(so.has(l.kind))continue;let c=xh(l.kind).map(u=>u*a);if(l.roomId)r.set(l.roomId,c);else for(let u of t.floors)for(let d of u.rooms)r.set(d.id,c)}}this.roomFlash&&performance.now()<this.roomFlash.until&&(r??=new Map,r.set(this.roomFlash.roomId,[.9,.95,1]));let s=r?[...r].map(([a,l])=>`${a}:${l.map(c=>c.toFixed(2)).join(",")}`).join(";"):"";s!==this.tintSig&&(this.tintSig=s,e.setRoomTint(r))}furnitureMarkers(e,t,n,r){let o=[],s=[],a=new Map,l=new Map,c=new Map;this.tempLists=c;let u=ki(t);for(let f of t.floors)if(!(f.layer&&this.hiddenLayers.has(f.id)))for(let h of f.furniture){if(!So(e,h))continue;let _=this.furnitureLinks.get(h.id),g=this.stateFaces(e,h);g.length&&a.set(h.id,{color:g[0].color,level:g[0].level,faces:g,...h.on_effect?{effect:h.on_effect}:{}});let y=br(h.type);if(y&&h.care_entity){let U=this.careMarker(e,f,h,y,h.care_entity);U&&(o.push(U.marker),U.glow&&a.set(h.id,{color:U.glow,level:.9,faces:[{part:"all",color:U.glow,level:.9}]}),l.set(h.id,h.care_entity));continue}let w=re(h.type);if(h.cover_entity&&_r(w)&&l.set(h.id,h.cover_entity),w?.gangs){for(let le of(h.gang_entities??[]).slice(0,w.gangs)){let A=le&&le!=="none"?gt(e,le):null,P=A?ce(e.states[A]):null;A&&P!==null&&!r.has(A)&&(r.add(A),s.push({id:le,powerEntity:A,floorId:f.id,x:h.x,z:h.z,power:Math.max(0,P)}))}let U=Mu(e,(h.gang_entities??[]).slice(0,w.gangs),/socket/.test(h.type));U.length&&a.set(h.id,{color:U[0].color,level:U[0].level,gangs:U}),Cs(h.gang_entities,w.gangs).length&&l.set(h.id,`gang:${h.id}`);continue}if(fi(h.type)){let U=this.lampMarker(e,f,h,_?.entity??null),le=_?.entity?e.states[_.entity]:void 0;w&&le&&(!gi(le)||Mr(h.type))&&pe(le)&&w.parts.some(P=>P.glow||P.screen)&&a.set(h.id,{color:[.3,.85,1],level:.8,leds:!0});let A=_?.power?ce(e.states[_.power]):null;if(_?.power&&A!==null&&(A>=1&&(U.text=U.text?`${U.text} \xB7 ${nn(e,A)}`:nn(e,A)),r.has(_.power)||(r.add(_.power),s.push({id:U.id,powerEntity:_.power,floorId:f.id,x:h.x,z:h.z,power:Math.max(0,A)}))),o.push(U),h.type==="ceiling_fan"){let P=_?.fan?e.states[_.fan]:void 0;U.spin=Cf(P),P&&!n.has(P.entity_id)&&(n.add(P.entity_id),o.push({...U,id:P.entity_id,y:Math.max(.5,U.y-.3),icon:h.icon?ot(h.icon):In("fan"),name:h.name||G(e,P.entity_id),text:mS(e,P),active:pe(P),unavailable:q(P),glow:null,lamp:null,spin:void 0,pickable:void 0,effect:void 0}))}continue}let S=Fr(h.type)?fu(e,h,U=>`${X(e,ze(e,U),1)} ${Me(e)}`):null,x=Fr(h.type)?null:As(e,h.temp_entity),v=Fr(h.type)?[]:mu(e,h),T=U=>`${X(e,ze(e,U),1)} ${Me(e)}`,C=[x===null?"":`\u{1F321} ${T(x)}`,...v.map(U=>`${U.label?`${U.label} `:"\u{1F321} "}${T(U.celsius)}`)].filter(Boolean).join(" \xB7 "),D=Math.max(x??-1/0,...v.map(U=>U.celsius)),R=h.type==="home_battery"?h.soc:h.type==="wallbox"?h.status:S?h.temp_entity&&h.temp_entity!=="none"?h.temp_entity:h.temp_entity2:x!==null?h.temp_entity:v.length?v[0].entity:null,L=R&&R!=="none"?R:null,M=_??(L?{entity:null,power:null}:void 0);if(!M)continue;let F=h.type==="home_battery"?L??M.entity??M.power:M.entity??M.power??L;l.set(h.id,F);let W=[...x!==null&&h.temp_entity?[{id:h.temp_entity,label:""}]:[],...v.map(U=>({id:U.entity,label:U.label}))];W.length>1&&W.some(U=>U.id===F)&&c.set(F,W);let I=M.entity?e.states[M.entity]:void 0,H=u.has(h.id),ee=H?!!h.meter_invert:h.type==="meter"?t.energy.grid_invert&&!h.export:h.type==="home_battery"?t.energy.battery_invert&&!h.charge:h.type==="inverter"?!!t.energy.solar_invert:!1,O=M.power?ce(e.states[M.power],ee):null,Z=h.type==="home_battery"&&h.charge&&h.charge!=="none"?h.charge:h.type==="meter"&&!H&&h.export&&h.export!=="none"?h.export:null,ae=Z?ce(e.states[Z]):null;ae!==null&&(O=Math.max(0,O??0)-Math.max(0,ae)),M.power&&O!==null&&!r.has(M.power)&&(r.add(M.power),s.push({id:F,powerEntity:M.power,floorId:f.id,x:h.x,z:h.z,power:Math.max(0,O),wallbox:h.type==="wallbox"||void 0}));let N=(O??0)>10||I?.state==="on"||I?.state==="running"||Ar(I)&&pe(I);if((h.type==="radiator"||w)&&I&&V(I.entity_id)==="climate"){let U=I.attributes;if(U.hvac_action==="heating"){let le=typeof U.temperature=="number"&&typeof U.current_temperature=="number"?U.temperature-U.current_temperature:1,A=!!w&&!w.parts.some(P=>P.screen);a.set(h.id,{color:[1,.42,.1],level:Math.min(1,.45+.25*Math.max(0,le)),heat:A||void 0})}}else(h.type==="washer"||h.type==="dryer"||h.type==="dishwasher")&&N?a.set(h.id,{color:[.3,.85,1],level:.8}):w&&N&&!w.light&&w.parts.some(U=>U.glow||U.screen)&&a.set(h.id,{color:[.3,.85,1],level:.8,leds:!0});if(wa(h.type)){let U=xa(e,M.entity??M.power);if(U&&U.progress!==null&&(U.printing||/pause/.test(U.status))){let le=U.filaments[0]??"#38bdf8",A=[1,3,5].map(P=>parseInt(le.slice(P,P+2),16)/255);a.set(h.id,{color:A,level:.9,print:Math.max(.02,U.progress/100)})}}if(h.type==="home_battery"&&L){let U=Number(e.states[L]?.state);Number.isFinite(U)&&a.set(h.id,{color:U>60?[.29,.87,.5]:U>25?[.98,.8,.08]:[.97,.44,.44],level:.95,fill:U/100})}if(I&&vi(h.type)&&Hn(e,h)){let U=V(I.entity_id)==="light"?rt(I):null,le=V(I.entity_id)==="media"&&["playing","on","paused","idle"].includes(I.state),A=U?U.color:pe(I)||le?[.22,.88,1]:null;A&&a.set(h.id,{color:A,level:I.state==="playing"?1:.6,halo:h.ambilight??1})}if(n.has(F))continue;n.add(F);let te=M.entity?V(M.entity):null,Oe=f.rooms.find(U=>U.points.length>=3&&$([h.x,h.z],U.points));o.push({id:F,floorId:f.id,roomId:Oe?.id??null,x:h.x,z:h.z,y:Nl(h)+Se(f,h),icon:h.icon?ot(h.icon):In(te??"switch"),name:h.name||(M.entity?G(e,M.entity):Ue(e,h.type)),ownName:h.name||void 0,showName:!!h.show_name,text:[S?S.text:h.type==="home_battery"?this.batteryText(e,L,O):h.type==="wallbox"?this.wallboxText(e,L,O):h.type==="meter"?H?O===null?"":Fe(e,O):this.meterText(e,O):I&&(h.type==="washer"||h.type==="dryer"||h.type==="dishwasher")&&N&&wi(e,pt(e,M.entity??M.power))!==null?E(e,"care_time_left",{time:Or(wi(e,pt(e,M.entity??M.power)))}):I?[ye(e,I),O!==null&&O>5&&!Ar(I)?Fe(e,O):""].filter(Boolean).join(" \xB7 "):O!==null?Fe(e,Math.max(0,O)):"",C].filter(Boolean).join(" \xB7 "),active:S?.warm||D>=pu||(I?pe(I):(O??0)>5),unavailable:I?q(I):!1,glow:null,furnitureId:h.id,energyDevice:h.type==="inverter"||h.type==="home_battery"||h.type==="wallbox"||h.type==="meter",readout:!!S||void 0,show:h.marker??void 0,fromFurniture:!0})}let d=this.heatMode==="wifi";for(let f of o){let h=f.furnitureId?t.floors.flatMap(g=>g.furniture).find(g=>g.id===f.furnitureId):void 0;if(!h||!Sa(h.type))continue;let _=Ma(e,this.furnitureLinks.get(h.id)?.entity??this.furnitureLinks.get(h.id)?.power??null);_&&(_.clients!==null&&(f.text=E(e,"wifi_clients",{n:_.clients})),d&&(f.wedge={angle:360,reach:9,near:0,color:mf(_),opacity:.4,through:!0,walls:!1},f.show="always"))}let p=Ch(t,o);this.tapPins=p.pins;for(let f of t.floors.flatMap(h=>h.furniture))f.tap?.action&&l.set(f.id,`tap:${f.id}`);for(let{floor:f,item:h}of p.bare){let _=f.rooms.find(M=>M.points.length>=3&&$([h.x,h.z],M.points)),g=h.name||Ue(e,h.type),y=typeof h.tap?.data?.entity_id=="string"?h.tap.data.entity_id:h.entity,w=y?e.states[y]:void 0,S=y?.startsWith("scene.")||y?.startsWith("script."),x=y?.startsWith("scene.")?Pn(e,y,h.entity):[],v=y?.startsWith("scene.")?x.length>0:w?.state==="on",T=y?.startsWith("switch.")||y?.startsWith("input_boolean."),C=y?.startsWith("light.")?"lightbulb":T?"power-socket-eu":S?"lightbulb-on":"gesture-tap-button",D=w?v?E(e,"state_on"):E(e,"state_off"):"",R=v?x.length?e.states[x[0]]:w:void 0,L=R?rt(R):null;o.push({id:`tap:${h.id}`,floorId:f.id,roomId:_?.id??null,x:h.x,z:h.z,y:Nl(h)+Se(f,h),icon:ot(h.icon||C),name:g,ownName:h.name||void 0,showName:!!h.show_name,text:D,active:v,unavailable:!1,glow:L,furnitureId:h.id,show:h.marker??"always",fromFurniture:!0})}return{markers:o,consumers:s,screens:a,targets:l}}robotInfos(e,t){let n=[],r=lo(e),o=Ah(e,r,t.settings.vacuum_map??null),s=!1;for(let a of t.floors){for(let l of a.furniture){if(l.type!=="robot_vacuum")continue;let c=this.furnitureLinks.get(l.id)?.entity??null,u=c?e.states[c]?.state:void 0,d=u==="cleaning"?"cleaning":u==="returning"?"returning":u==="error"?"error":u==="docked"||!u?"docked":"idle",p=l.rotation*Math.PI/180,f=l.d*.14,h=[l.x-Math.sin(p)*f,l.z+Math.cos(p)*f],_=a.rooms.filter(D=>D.points.length>=3),y=(d==="cleaning"?Es(e,_,c,Lr(e,c,l.room_sensor)):null)??_.find(D=>$(h,D.points)),w=d==="cleaning"&&y?Op(t.floors,a,y.points):[],S=r?Date.parse(e.states[r]?.last_updated??""):Number.NaN,x=!Number.isFinite(S)||Date.now()-S<120*1e3,v=c?.startsWith("vacuum.")&&o&&!s&&(x||d!=="cleaning"&&d!=="returning")?o:null;v&&(s=!0);let T=c?Date.parse(e.states[c]?.last_changed??""):Number.NaN,C=d==="cleaning"||d==="returning"?null:Number.isFinite(T)?T:null;n.push({id:l.id,floorId:a.id,rest:h,restHeading:-p,mode:d,room:y?.points??null,roomId:y?.id??null,obstacles:w,track:v?.path??null,pose:v?.pose??null,settledAt:C})}for(let l of a.furniture){if(!/:(robot_mower|mower_dock)$/.test(l.type))continue;let c=this.furnitureLinks.get(l.id)?.entity??null;if(!c?.startsWith("lawn_mower."))continue;let u=e.states[c]?.state,d=u==="mowing"?"cleaning":u==="returning"?"returning":u==="error"?"error":u==="docked"||!u?"docked":"idle",p=[l.x,l.z],f=(a.outdoor??[]).filter(g=>g.type==="lawn"&&g.points.length>=3),h=f.find(g=>$(p,g.points))??[...f].sort((g,y)=>kn(y.points)-kn(g.points))[0],_=h?(a.outdoor??[]).filter(g=>g!==h&&g.type!=="lawn"&&g.points.some(y=>$(y,h.points))).map(g=>g.points):[];n.push({id:l.id,floorId:a.id,rest:p,restHeading:-l.rotation*Math.PI/180,mode:d,room:h?.points??null,roomId:h?.id??null,obstacles:_,y:h?Sr(a,h,p[0],p[1]):di(a),mower:!0})}}return n}batteryText(e,t,n){let r=t?Number(e.states[t]?.state):Number.NaN,o=[];return Number.isFinite(r)&&o.push(`${X(e,r,0)} %`),n!==null&&Math.abs(n)>=10&&o.push(`${n<0?"\u25B2":"\u25BC"} ${Fe(e,Math.abs(n))}`),o.join(" \xB7 ")}subMeterText(e,t,n,r){let o=r?sd(t,n,r):null;return o?Fe(e,o.use)+(o.unmetered===null?"":` \xB7 ${E(e,"meter_unmetered",{w:Fe(e,o.unmetered)})}`):null}meterText(e,t){return t===null?"":Math.abs(t)<5?Fe(e,0):`${E(e,t<0?"energy_grid_export":"energy_grid_import")} ${Fe(e,Math.abs(t))}`}wallboxText(e,t,n){let r=t?e.states[t]:void 0,o=af(String(r?.state??""),!!r?.entity_id.startsWith("binary_sensor."),n),s=o==="charging"?E(e,"wallbox_charging"):o==="plugged"?E(e,"wallbox_plugged"):r&&!q(r)&&!r.entity_id.startsWith("binary_sensor.")?ye(e,r):"",a=n!==null&&n>50?Fe(e,n):"";return[s,a].filter(Boolean).join(" \xB7 ")}stateFaces(e,t){let n=[],r=t.state_entity2&&t.state_entity2!=="none"?[[t.state_entity,t.state_split==="top_bottom"?"bottom":"left"],[t.state_entity2,t.state_split==="top_bottom"?"top":"right"]]:[[t.state_entity,"all"]];for(let[o,s]of r){if(!o||o==="none")continue;let a=e.states[o];if(!a||q(a)||!(pe(a)||a.state==="home"||a.state==="occupied"||a.state==="on"))continue;let c=V(o)==="light"?rt(a):null,u=t.on_color?/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t.on_color):null,d=u?[parseInt(u[1],16)/255,parseInt(u[2],16)/255,parseInt(u[3],16)/255]:null;n.push({part:s,color:c?c.color:d??[1,.71,.28],level:c?c.level:.85})}return n}careMarker(e,t,n,r,o){let s=e.states[o];if(!s)return null;let a="",l=!1,c=null;if(r==="bin"){let p=Nr(s);a=p===null?ye(e,s):p===0?E(e,"care_bin_today"):p===1?E(e,"care_bin_tomorrow"):E(e,"care_bin_days",{n:p}),l=p!==null&&p<=1,l&&(c=[1,.72,.28])}else if(r==="mail")l=ku(s),a=E(e,l?"care_mail_yes":"care_mail_no"),l&&(c=[1,.85,.3]);else{let p=Au(s,n.thirsty_below??20);l=!!p?.thirsty,a=p?Number.isFinite(p.moisture)?`${E(e,l?"care_plant_thirsty":"care_plant_ok")} \xB7 ${Math.round(p.moisture)} %`:E(e,l?"care_plant_thirsty":"care_plant_ok"):ye(e,s),l&&(c=[1,.45,.3])}let u=t.rooms.find(p=>p.points.length>=3&&$([n.x,n.z],p.points)),d={bin:"mdi:trash-can-outline",mail:"mdi:mailbox-outline",plant:"mdi:sprout-outline"}[r];return{glow:c,marker:{id:o,floorId:t.id,roomId:u?.id??null,x:n.x,z:n.z,y:Nl(n)+Se(t,n),icon:n.icon?ot(n.icon):ot(d),name:n.name||Ue(e,n.type),ownName:n.name||void 0,showName:!!n.show_name,text:a,active:l,unavailable:q(s),glow:null,furnitureId:n.id,show:n.marker??void 0,fromFurniture:!0,care:!0}}}lampMarker(e,t,n,r){let o=r?e.states[r]:void 0,s=(n.extra_lights??[]).map(g=>e.states[g]).filter(g=>!!g),a=s.find(g=>pe(g)),l=re(n.type),c=Gc[n.type]??l?.light??"floor",u=t.rooms.some(g=>g.points.length>=3&&$([n.x,n.z],g.points)),d=c==="strip"&&!u?hi(t,n.x,n.z)+(n.mount_y??0):n.mount_y!=null&&!l?n.mount_y:l||c==="wall"||c==="strip"?Se(t,n):c==="table"?wr(t,n.x,n.z):c==="bollard"||c==="garden"?hi(t,n.x,n.z):0,p=t.rooms.find(g=>g.points.length>=3&&$([n.x,n.z],g.points)),f=xr(t,n),h=l?l.mount==="ceiling"?Math.max(.5,d-.15):d+n.h+.2:{ceiling:f-.3,downlight:f-.25,spot:f-.35,panel:f-.25,pendant:Math.max(.6,f-n.h-.25),fan:Math.max(.6,f-n.h-.2),floor:d+n.h+.25,uplight:d+n.h+.25,table:d+n.h+.2,wall:d+n.h+.2,strip:n.upright?d+n.w+.15:Math.max(.3,d-.2),bollard:d+n.h+.25,garden:d+n.h+.25}[c],_={id:r??`lamp:${n.id}`,floorId:t.id,roomId:p?.id??null,x:n.x,z:n.z,y:h,icon:In("light"),name:n.name||(r?G(e,r):Ue(e,n.type)),text:o&&(pe(o)||!a)?ye(e,o):a?G(e,a.entity_id):"",active:(o?pe(o):!1)||!!a,unavailable:o?q(o):!1,glow:!Mr(n.type)&&(o&&gi(o)||s.length)?Ns(Jc(o&&gi(o)?o:void 0,s,n.color_entity&&n.color_entity!=="none"?e.states[n.color_entity]:void 0),n.glow_scale):null,lamp:c,rotation:n.rotation,mirror:!!n.mirror,roll:n.tilt??0,upright:!!n.upright,rise:n.rise??0,size:[n.w,n.d,n.h],base:d,pickable:!!r,furnitureId:n.id,pack:l?n.type:null,lightY:l?l.mount==="ceiling"?d:d+n.h*.85:void 0,ceiling:f,effect:o?.state==="on"&&gi(o)&&!Mr(n.type)?Hr(n,Iu(e,n,r)):void 0,variant:n.variant,show:n.marker??void 0,fromFurniture:!0};return o&&r?Os(e,_,o,!1):_}showPin(e){if(this.furnish&&!e.fromFurniture)return!0;if(e.show==="never"||this.markerMode==="none")return!1;if(e.show==="always")return!0;if(e.show==="active"||this.building?.settings.motion_markers_active&&Zc(this.hass,e.id)){if(!e.active)return!1;if(e.show==="active")return!0}if(this.markersOutside&&!(this.roomId&&e.roomId===this.roomId))return this.markersOutside.includes(Kc(e.id,!!e.lamp));if(this.markerMode==="all")return!0;if(e.lamp)return!1;let t=V(e.id);return t==="light"?!1:e.fromFurniture&&t==="fan"?!0:e.care?e.active:e.id.startsWith("tap:")||e.readout?!0:e.fromFurniture?(e.power??0)>=1||t==="media"&&e.active||!!e.energyDevice&&!!e.text:!0}openingTargets(){let e=new Map;for(let[t,n]of this.openingLinks??[]){let r=n.lock??n.cover??n.contact??n.tilt;r&&e.set(t,r)}return Dr(e,this.building?.floors??[])}downloadStl(){let e=this.viewer?.exportStl(10);if(!e)return;let t=URL.createObjectURL(new Blob([e],{type:"model/stl"})),n=document.createElement("a");n.href=t,n.download=`nextfloor-${new Date().toISOString().slice(0,10)}.stl`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}secondBlinds(){let e=new Map;for(let[t,n]of this.openingLinks??[])n.cover2&&!n.lock&&n.cover&&e.set(t,n.cover2);return Dr(e,this.building?.floors??[])}get filledOwnLook(){return Lh(this.building?.settings.own_look,this.ownLook)}scheduleThumbs(e=600){clearTimeout(this.thumbTimer);let t=this.building?.floors.filter(r=>r.rooms.length).length??0;if(!this.floorThumbs||t<2){this._thumbs=[];return}let n=Math.max(e,this.thumbsAt+(this._low?8e3:4e3)-Date.now());this.thumbTimer=setTimeout(()=>{if(!(!this.viewer||this.dimmed&&this._thumbs.length)){if(document.hidden){this.scheduleThumbs(3e3);return}this.thumbsAt=Date.now(),this._thumbs=this.viewer.floorThumbnails(this.narrowThumbs?104:150,this.narrowThumbs?78:112)}},n)}get narrowThumbs(){return this._narrowStage}renderThumbs(){if(!this._thumbs.length||!this.building||this._phoneStage)return b;let e=new Map(this.building.floors.map(o=>[o.id,o.name])),t=[...this._thumbs].sort((o,s)=>(this.building.floors.find(a=>a.id===s.floorId)?.elevation??0)-(this.building.floors.find(a=>a.id===o.floorId)?.elevation??0)),n=this._thumbsCompact,r=()=>{if(this._thumbsCompact=!n,!this.thumbsFolded)try{localStorage.setItem("nextfloor.thumbs_compact",this._thumbsCompact?"1":"0")}catch{}};return m`<nav class="nf-thumbs ${this._tinyStage?"nf-thumbs-tiny":""} ${this.narrowThumbs?"nf-thumbs-small":""} ${this._shortStage?"nf-thumbs-short":""} ${n?"nf-thumbs-compact":""}" aria-label=${E(this.hass,"floors")}>
      <button class="nf-thumbs-fold" title=${E(this.hass,n?"thumbs_show":"thumbs_fold")} aria-label=${E(this.hass,n?"thumbs_show":"thumbs_fold")} @click=${r}>${n?"\u25B8":"\u25C2"}</button>
      <button class="nf-thumb nf-thumb-house" aria-pressed=${this.floorId===null} @click=${()=>this.fire("floor-tap",{floorId:null})}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7M5 10v10h14V10" /></svg>
        <span>${E(this.hass,"all_floors")}</span>
      </button>
      ${t.map(o=>m`<button class="nf-thumb" aria-pressed=${this.floorId===o.floorId} @click=${()=>this.fire("floor-tap",{floorId:o.floorId})}>
          ${n?b:m`<img src=${o.url} alt="" />`}
          <span>${e.get(o.floorId)??""}</span>
        </button>`)}
    </nav>`}onDeviceHold(e,t,n){let r=this.building?.settings.alarm_ring?.entity;if(e.startsWith("alarm_control_panel.")||r&&e===r){let s=(this.building?.settings.quick_controls??[]).find(a=>a.entities.length===1&&a.entities[0]===e);s?this._quickGroup=s.id:Ce(this,e);return}let o=V(e);o==="light"||o==="cover"||o==="switch"||o==="fan"||o==="lock"?this._menu={entity:e,x:t,y:n}:Ce(this,e)}onDeviceSwipe(e,t,n,r,o){let s=this.hass?.states[e];if(t==="start"){if(!s||q(s)||this.confirmSet.has(e))return!1;let l=V(e);if(l==="light"&&Ea(s).dim){let c=s.state==="on"?typeof s.attributes.brightness=="number"?Math.round(s.attributes.brightness/2.55):100:0;return this._swipe={entity:e,kind:"light",start:c,value:c,x:r,y:o},!0}if(l==="fan"&&typeof s.attributes.percentage_step=="number"){let c=s.state==="on"&&typeof s.attributes.percentage=="number"?s.attributes.percentage:0;return this._swipe={entity:e,kind:"fan",start:c,value:c,x:r,y:o},!0}if(l==="cover"&&Ta(s)){let c=s.attributes.current_position;return this._swipe={entity:e,kind:"cover",start:c,value:c,x:r,y:o},!0}return!1}let a=this._swipe;if(!a||a.entity!==e)return!1;if(t==="move"){let l=Math.round(Math.min(100,Math.max(0,a.start-n/220*100)));l!==a.value&&(this._swipe={...a,value:l});let c=performance.now();Ud(a.kind)&&c-this.swipeSent>350&&(this.swipeSent=c,this.applySwipe())}else this._swipe&&Hd(this._swipe.kind,this._swipe.start,this._swipe.value)&&this.applySwipe(),clearTimeout(this.swipeTimer),this.swipeTimer=setTimeout(()=>this._swipe=null,700);return!0}applySwipe(){let e=this._swipe;!e||!this.hass||(e.kind==="light"?e.value<=0?this.hass.callService("light","turn_off",{entity_id:e.entity}):this.hass.callService("light","turn_on",{entity_id:e.entity,brightness_pct:e.value}):e.kind==="fan"?e.value<=0?this.hass.callService("fan","turn_off",{entity_id:e.entity}):this.hass.callService("fan","set_percentage",{entity_id:e.entity,percentage:e.value}):this.hass.callService("cover","set_cover_position",{entity_id:e.entity,position:e.value}))}openRoom(e,t){this.floorId===e&&this.roomId===t||(this.floorId!==e?(this.fire("floor-tap",{floorId:e}),setTimeout(()=>this.fire("room-tap",{floorId:e,roomId:t}),60)):this.fire("room-tap",{floorId:e,roomId:t}))}goTo(e){if(this._find=null,e.kind==="room"||e.kind==="circuit"){e.roomId&&this.openRoom(e.floorId,e.roomId);return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),setTimeout(()=>this.viewer?.focus(e.floorId,e.x,e.z,e.y,e.entity),120)}listenToAnnouncements(e){if(!e){this.stopAnnouncements?.(),this.stopAnnouncements=null,clearTimeout(this.announceTimer);return}if(this.stopAnnouncements)return;let t=!1;this.stopAnnouncements=()=>t=!0,Vu(this.hass,n=>this.announce(n)).then(n=>{t?n():this.stopAnnouncements=n})}announce(e){let t=e;if(t?.reload===!0){(!t.template||t.template===this.templateName)&&setTimeout(()=>location.reload(),500+Math.random()*6e3);return}if(typeof e?.message!="string"||!e.message.trim()||!Bu(e,this.screenName)||!Uu(e))return;let n=Hu(e.message);this._announcement={message:e.message,until:Date.now()+n},clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>this._announcement=null,n),$u(this.hass,e)}renderAnnouncement(){let e=this._announcement;return e?m`<button class="nf-announcement" role="alert" title=${E(this.hass,"close")} @click=${()=>this._announcement=null}>
      <span class="nf-announcement-icon" aria-hidden="true">📢</span><span class="nf-announcement-text">${e.message}</span>
    </button>`:b}renderAlerts(){let e=this.building;if(!this._alerts.length||!e)return b;let t=Math.max(1,Math.min(12,e.settings.alerts_max??3)),n=this._alertsAll&&this._alerts.length>t,r=n?this._alerts:this._alerts.slice(0,t);return m`<div class="nf-alert-banner${n?" nf-alert-all":e.settings.alerts_rows===2?" nf-alert-rows2":""}" role="alert">
      ${r.map(o=>m`<button class="nf-alert nf-alert-${o.kind}" style=${o.color?`border-left-color:${o.color}`:""} title=${ra(this.hass,e,o)} @click=${()=>this.jumpTo(o)}>${ra(this.hass,e,o)}</button>`)}
      ${n?m`<button class="nf-alert-more" title=${E(this.hass,"close")} @click=${()=>this._alertsAll=!1}>−</button>`:this._alerts.length>t?m`<button class="nf-alert-more" @click=${()=>this._alertsAll=!0}>+${this._alerts.length-t}</button>`:b}
    </div>`}renderScenes(){let e=this.building;if(!this.scenes||!this.roomId||this.panelOpen||!e||!this.hass)return b;let t=e.floors.flatMap(o=>o.rooms).find(o=>o.id===this.roomId),n=t?oe(this.hass,t).filter(o=>V(o)==="scene"||V(o)==="script").slice(0,6):[];if(!n.length)return b;let r=t?.area_id?this.hass.areas?.[t.area_id]?.name:void 0;return m`<div class="nf-scenes">
      ${n.map(o=>m`<button class="nf-chip" aria-pressed=${this._sceneFired===o} @click=${()=>this.runScene(o)}>${G(this.hass,o,r)}</button>`)}
    </div>`}renderFind(){let e=this.building;if(!e||!this.hass)return b;if(this._find===null)return m`<button class="nf-find-btn" title=${E(this.hass,"find")} aria-label=${E(this.hass,"find")} @click=${()=>this._find=""}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
      </button>`;let t=kf(this.findIndex??=Mf(this.hass,e),this._find);return m`<div class="nf-find">
      <input
        type="search"
        placeholder=${E(this.hass,"find_placeholder")}
        .value=${this._find}
        @input=${n=>this._find=n.target.value}
        @keydown=${n=>{n.key==="Escape"&&(this._find=null),n.key==="Enter"&&t[0]&&this.goTo(t[0])}}
      />
      <button class="nf-find-close" aria-label=${E(this.hass,"close")} @click=${()=>this._find=null}>✕</button>
      ${this._find.trim()?m`<div class="nf-find-list">
            ${t.length?t.map(n=>m`<button @click=${()=>this.goTo(n)}>
                    <span class="nf-find-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${n.icon?Ur(n.icon):"M4 10l8-6 8 6v10H4z"} /></svg></span>
                    <span><b>${n.name}</b>${n.where?m`<small>${n.where}</small>`:b}</span>
                  </button>`):m`<p>${E(this.hass,"find_none")}</p>`}
          </div>`:b}
    </div>`}renderCentral(){let e=this.building,t=this.hass;if(!e||!t||!this.central||this._find!==null)return b;let n=(g,y)=>E(t,g,y),r=m`<button
      class="nf-central-btn ${this._central?"nf-central-on":""}"
      title=${n("central")}
      aria-label=${n("central")}
      aria-expanded=${this._central}
      @click=${()=>{this._central=!this._central,this._armed=null,!this._central&&this.centralOpen&&this.dispatchEvent(new CustomEvent("nf-central-dismiss",{bubbles:!0,composed:!0}))}}
    >
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></svg>
    </button>`;if(!this._central)return r;let o=this.floorId?e.floors.find(g=>g.id===this.floorId):void 0,s=o?[o]:e.floors,a=s.flatMap(g=>Ts(t,g).lights),l=s.flatMap(g=>Ts(t,g).covers),c=a.filter(g=>t.states[g]?.state==="on").length,u=!o,d=(g,y,w,S)=>{if(S.length){if(u&&this._armed!==g){this._armed=g,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=null,3500);return}this._armed=null,t.callService(y,w,{entity_id:S})}},p=(g,y,w,S,x)=>m`<button class="nf-btn ${this._armed===g?"nf-central-armed":""}" ?disabled=${!x.length} @click=${()=>d(g,w,S,x)}>
        ${this._armed===g?n("central_sure"):n(y)}
      </button>`,f=e.settings.favorite_floors??{},h=(e.settings.favorites??[]).filter(g=>t.states[g]&&(!f[g]||!o||f[g]===o.id)),_=this.buttons??e.settings.buttons??[];return m`${r}
      <div class="nf-central ${this.centralOpen?"nf-central-big":""}" role="dialog" aria-label=${n("central")}>
        <b>${o?o.name:n("central_house")}</b>
        <div class="nf-central-row">
          <span>${n("central_lights")}${a.length?m` <small>${c}/${a.length}</small>`:b}</span>
          ${p("lights_on","central_on","light","turn_on",a.filter(g=>t.states[g]?.state==="off"))}
          ${p("lights_off","central_off","light","turn_off",a.filter(g=>t.states[g]?.state==="on"))}
        </div>
        ${l.length?m`<div class="nf-central-row">
              <span>${n("central_covers")} <small>${l.length}</small></span>
              ${p("covers_open","central_open","cover","open_cover",l)}
              ${p("covers_close","central_close","cover","close_cover",l)}
            </div>`:b}
        <b>${n("central_favorites")}</b>
        ${h.length?m`<div class="nf-central-favs">
              ${h.map(g=>{let[y,w]=wu(g),S=t.states[g],x=y==="homeassistant"&&S?.state==="on";return m`<button
                  class="nf-chip"
                  aria-pressed=${x||this._sceneFired===g}
                  ?disabled=${q(S)}
                  @click=${()=>{t.callService(y,w,{entity_id:g}),this._sceneFired=g,setTimeout(()=>this._sceneFired=null,600)}}
                >
                  ${G(t,g)}
                </button>`})}
            </div>`:_.length?b:m`<p class="nf-central-hint">${n("central_no_favorites")}</p>`}
        ${_.length?m`<div class="nf-central-favs">
              ${_.map(g=>m`<button
                  class="nf-chip nf-own-btn"
                  aria-pressed=${Su(t,g)}
                  @click=${y=>{Rs(t,y.currentTarget,g),g.action!=="service"&&(this._central=!1)}}
                >
                  ${g.icon?m`<ha-icon .icon=${g.icon.includes(":")?g.icon:`mdi:${g.icon}`}></ha-icon>`:b}${g.label}
                </button>`)}
            </div>`:b}
      </div>`}toggleLock(){this._locked=!this._locked;try{localStorage.setItem(zp,this._locked?"1":"0")}catch{}}async openTravel(e){if(clearInterval(this.travelTimer),this.travelTimer=void 0,e===null||!this.hass){this._travel=null,this.syncDevices(!0);return}let t=Date.now(),n=t-e*36e5;this._travel={history:new Map,from:n,to:t,t:n,playing:!1,speed:e>24?3600:600,hours:e,moments:[],loading:!0};try{let r=await Ci(this.hass,Fd(this.watched),n,t);if(!this._travel||this._travel.from!==n)return;this._travel={...this._travel,history:r,moments:Ld(r,n,t),loading:!1}}catch{this._travel=null,this._error=E(this.hass,"travel_failed");return}this.syncDevices(!0)}travelTo(e){let t=this._travel;t&&(this._travel={...t,t:Math.min(t.to,Math.max(t.from,e))},this.syncDevices(!0))}playTravel(e){let t=this._travel;t&&(clearInterval(this.travelTimer),this.travelTimer=void 0,this._travel={...t,playing:e,t:e&&t.t>=t.to?t.from:t.t},e&&(this.travelTimer=setInterval(()=>{let n=this._travel;if(!n)return;let r=n.t+250*n.speed;r>=n.to&&this.playTravel(!1),this.travelTo(r)},250)))}renderTravel(){if(!this.hass||this.clean)return b;let e=a=>E(this.hass,a),t=this._travel;if(!t)return this.travelButton?m`<button class="nf-travel-btn" title=${e("travel")} aria-label=${e("travel")} @click=${()=>{this.openTravel(24)}}>⏪</button>`:b;let n=this.hass.language??navigator.language,r=new Intl.DateTimeFormat(n,{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(t.t)),o=t.to-t.from||1,s=[[60,"travel_speed_min"],[600,"travel_speed_10min"],[3600,"travel_speed_hour"]];return m`<div class="nf-travel" role="group" aria-label=${e("travel")}>
      <button class="nf-travel-play" aria-label=${e(t.playing?"travel_pause":"travel_play")} ?disabled=${t.loading} @click=${()=>this.playTravel(!t.playing)}>${t.playing?"\u23F8":"\u25B6"}</button>
      <b class="nf-travel-when">${t.loading?e("travel_loading"):r}</b>
      <div class="nf-travel-track">
        <svg viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">${t.moments.map(a=>be`<rect x=${(a-t.from)/o*1e3} y="0" width="1.6" height="10" />`)}</svg>
        <input type="range" min=${t.from} max=${t.to} step="60000" .value=${String(t.t)} ?disabled=${t.loading} aria-label=${e("travel")} @input=${a=>this.travelTo(Number(a.target.value))} />
      </div>
      <select aria-label=${e("travel_speed")} @change=${a=>this._travel={...t,speed:Number(a.target.value)}}>
        ${s.map(([a,l])=>m`<option value=${a} ?selected=${t.speed===a}>${e(l)}</option>`)}
      </select>
      <button class="nf-travel-span" aria-pressed=${t.hours===24} @click=${()=>{this.openTravel(24)}}>24 h</button>
      <button class="nf-travel-span" aria-pressed=${t.hours===168} @click=${()=>{this.openTravel(168)}}>7 ${e("travel_days")}</button>
      <button class="nf-travel-live" @click=${()=>{this.openTravel(null)}}>● ${e("travel_live")}</button>
    </div>`}toggleWalk(){let e=this.viewer;e&&(this._walking?(e.stopWalk(),this._walking=!1):this._walking=e.startWalk()!==null,this._stick=null)}stickMove(e,t=!1){let n=e.currentTarget;if(t)n.setPointerCapture(e.pointerId);else if(!this._stick)return;let r=n.getBoundingClientRect(),o=r.width/2,[s,a]=[(e.clientX-r.left-o)/o,(e.clientY-r.top-o)/o],l=Math.hypot(s,a);l>1&&([s,a]=[s/l,a/l]),this._stick=[s,a],this.viewer?.setWalkStick(Math.abs(s)<.12?0:s,Math.abs(a)<.12?0:a)}stickEnd(){this._stick=null,this.viewer?.setWalkStick(0,0)}renderWalk(){if(!this.hass||this.clean||!this.walkButton&&!this._walking)return b;let e=n=>E(this.hass,n),t=this._stick??[0,0];return m`<button class="nf-walk-btn ${this._walking?"nf-walk-on":""}" title=${e(this._walking?"walk_stop":"walk")} aria-label=${e(this._walking?"walk_stop":"walk")} aria-pressed=${this._walking} @click=${()=>this.toggleWalk()}>
        ${this._walking?"\u2715":be`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2" /><path d="M10 21l2-6 3 3v5M9 12l1-4 4 1 3 3M8 9l-2 4" /></svg>`}
      </button>
      ${this._walking?m`<div class="nf-stick" @pointerdown=${n=>this.stickMove(n,!0)} @pointermove=${n=>this.stickMove(n)} @pointerup=${()=>this.stickEnd()} @pointercancel=${()=>this.stickEnd()}>
              <span style="transform:translate(${t[0]*34}px, ${t[1]*34}px)"></span>
            </div>
            <p class="nf-walk-hint">${e("walk_hint")}</p>`:b}`}renderLock(){if(!this.lockButton||!this.hass||this.clean)return b;let e=E(this.hass,this._locked?"lock3d_off":"lock3d_on");return m`<button class="nf-lock3d ${this._locked?"nf-lock3d-on":""}" title=${e} aria-label=${e} aria-pressed=${this._locked} @click=${()=>this.toggleLock()}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="11" width="14" height="9" rx="2" />
        ${this._locked?be`<path d="M8 11V8a4 4 0 0 1 8 0v3" />`:be`<path d="M8 11V8a4 4 0 0 1 7.5-2" />`}
      </svg>
    </button>`}renderClock(e=!1){if(!this.clock||!this.hass||this.clock==="top_left"&&!e)return b;let t=this.hass.language??navigator.language,n=new Date(this._now),r=new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit"}).format(n),o=new Intl.DateTimeFormat(t,{weekday:"long",day:"numeric",month:"long"}).format(n);return m`<div class="nf-clock nf-clock-${this.clock}" aria-hidden="true"><b>${r}</b><span>${o}</span></div>`}renderEye(){if(!this.cleanButton||!this.hass||this._find!==null&&!this.clean)return b;let e=E(this.hass,this.clean?"controls_show":"controls_hide");return m`<button
      class="nf-eye ${this.clean?"nf-eye-clean":""}"
      title=${e}
      aria-label=${e}
      aria-pressed=${this.clean}
      @click=${()=>this.dispatchEvent(new CustomEvent("clean-toggle",{bubbles:!0,composed:!0}))}
    >
      ${this.clean?be`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 6a9.8 9.8 0 0 1 9 6 9.8 9.8 0 0 1-9 6 9.8 9.8 0 0 1-9-6 9.8 9.8 0 0 1 9-6m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8m0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4" /></svg>`:be`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M2.4 3.8 3.8 2.4l17.8 17.8-1.4 1.4-3.3-3.3A10.5 10.5 0 0 1 12 19a9.8 9.8 0 0 1-9-6 10.3 10.3 0 0 1 3.6-4.3L2.4 3.8M12 7a4 4 0 0 1 4 4c0 .5-.1 1-.3 1.5l-5.2-5.2c.5-.2 1-.3 1.5-.3m-4 4a4 4 0 0 0 5.5 3.7l-5.2-5.2c-.2.5-.3 1-.3 1.5m4-7a9.8 9.8 0 0 1 9 6 10 10 0 0 1-2.6 3.6l-1.4-1.4A8 8 0 0 0 18.8 12 8 8 0 0 0 9.6 7.2L8 5.6A10.3 10.3 0 0 1 12 4" /></svg>`}
    </button>`}renderSwipe(){let e=this._swipe;if(!e||!this.hass)return b;let t=e.kind==="light"&&e.value<=0;return m`<div class="nf-swipe" style="left:${e.x}px;top:${e.y}px">
      <span>${G(this.hass,e.entity)}</span>
      <b>${t?E(this.hass,"swipe_off"):`${e.value} %`}</b>
      <i><em style="height:${e.value}%"></em></i>
    </div>`}tapPlate(e,t,n){let r=this.building?.floors.flatMap(s=>s.furniture).find(s=>s.id===e),o=r?Cs(r.gang_entities,re(r.type)?.gangs??0):[];if(o.length===1)return this.onDeviceTap(o[0],t,n);o.length>1&&(this._plate={ids:o,x:t,y:n})}renderPlate(){let e=this._plate;if(!e||!this.hass)return b;let t=this.hass,n=()=>this._plate=null;return m`<div class="nf-menu-backdrop" @click=${n}></div>
      <div class="nf-plate-menu" style="left:${Math.max(8,e.x-110)}px;top:${Math.max(8,e.y-20-e.ids.length*46)}px" role="menu">
        ${e.ids.map((r,o)=>{let s=t.states[r],a=pe(s)||s?.state==="on";return m`<button role="menuitem" class=${a?"on":""} @click=${()=>{if(e.labels)return n(),void Ce(this,r);n(),this.onDeviceTap(r,e.x,e.y)}}><b>${e.labels?"\u{1F321}":o+1}</b><span>${e.labels?.[o]||G(t,r)}</span><i>${s?ye(t,s):"\u2013"}</i></button>`})}
      </div>`}renderMenu(){let e=this._menu;if(!e||!this.hass)return b;let t=this.renderRoot.querySelector(".nf-stage"),n=t?.clientWidth??800,r=t?.clientHeight??600,o=Math.max(8,Math.min(n-240,e.x-116)),s=Math.max(8,Math.min(r-360,e.y-170));return m`<div class="nf-menu-backdrop" @click=${()=>this._menu=null}></div>
      <nf-quick-menu
        style="left:${o}px;top:${s}px"
        ?low=${this._low}
        .hass=${this.hass}
        .entity=${e.entity}
        .car=${e.car??null}
        .presets=${(this.building?.settings.media_presets??[]).filter(a=>!a.speakers?.length||a.speakers.includes(e.entity))}
        ?confirmSwitch=${this.confirmSet.has(e.entity)}
        .myPosition=${this.myPositionOf(e.entity)}
        @close=${()=>this._menu=null}
      ></nf-quick-menu>`}myPositionOf(e){for(let t of this.building?.floors??[])for(let n of t.openings){let r=this.openingLinks?.get(n.id);if(n.my_position!=null&&(r?.cover===e||r?.cover2===e))return n.my_position}return null}onDeviceTap(e,t=0,n=0){if(e.startsWith("lamp:")||this._travel)return;let r=e.startsWith("tap:")?e.slice(4):this.tapPins.get(e);if(r){let c=this.building?.floors.flatMap(u=>u.furniture).find(u=>u.id===r);c?.tap&&Rs(this.hass,this,c.tap,c.entity);return}if(this.pluginTapped(e))return;if(e.startsWith("gang:"))return this.tapPlate(e.slice(5),t,n);let o=this.tempLists.get(e);if(o&&!this._plate){this._plate={ids:o.map(c=>c.id),labels:o.map(c=>c.label),x:t,y:n};return}if(e.startsWith("outdoor:")){this.fire("room-tap",{floorId:null,roomId:"nf-outside"});return}if(e==="grid"){let c=this.building,u=c?c.energy.grid??mt(c,d=>this.furnitureLinks?.get(d.id)?.power??null).grid:null;u&&Ce(this,u);return}let s=this.building?.settings.alarm_ring?.entity;if(e.startsWith("alarm_control_panel.")||s&&e===s){let c=(this.building?.settings.quick_controls??[]).find(u=>u.entities.length===1&&u.entities[0]===e);c?this._quickGroup=c.id:Ce(this,e);return}let a=V(e);if(a==="cover"||a==="media"){this._menu={entity:e,x:t,y:n};return}if(a==="lock"){let c=ks(this.hass,e),u=G(this.hass,e);confirm(E(this.hass,c?"lock_confirm_lock":"lock_confirm_unlock",{name:u}))&&this.hass.callService("lock",c?"lock":"unlock",{entity_id:e});return}let l=e.slice(0,e.indexOf("."));if(l==="button"||l==="input_button"||l==="script"){if(this.confirmSet.has(e)&&!confirm(E(this.hass,"confirm_switch",{name:G(this.hass,e)})))return;this.hass.callService(l,l==="script"?"turn_on":"press",{entity_id:e});return}if(a&&Xc.has(a)){if(this.confirmSet.has(e)&&!confirm(E(this.hass,"confirm_switch",{name:G(this.hass,e)})))return;Nu(this.hass,e)}else Ce(this,e)}pluginTapped(e){let t=this.hass?.states[e],n=this.placementInfo.get(e);if(!t||!n)return!1;let r=this.building?.floors.find(o=>o.id===n.floorId)?.placements.find(o=>o.entity_id===e);return kc({hass:this.hass,entityId:e,state:t},n,r?.plugin??void 0,{showWindow:(o,s)=>{o&&"hass"in o&&(o.hass=this.hass),this._pluginWindow=o?{node:o,title:s?.title??""}:null},moreInfo:o=>Ce(this,o??e)})}renderPluginWindow(){let e=this._pluginWindow;return e?m`<div class="nf-plugin-window" @pointerdown=${t=>t.stopPropagation()}>
      <div class="nf-pw-head"><span>${e.title}</span><button class="nf-pw-close" aria-label=${E(this.hass,"close")} @click=${()=>this._pluginWindow=null}>✕</button></div>
      <div class="nf-pw-body">${e.node}</div>
    </div>`:b}startViewOf(){return this.startView??this.building?.settings.start_view??null}currentView(){return this.viewer?.currentView()??null}resetView(){this.viewer?.resetView()}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}toggleFlows(){this._flows=!this._flows;try{localStorage.setItem("nextfloor.flows",this._flows?"1":"0")}catch{}this.syncDevices(!0)}liveHeatPumps(e){let t=this.hass;if(!t)return[];let n=[];for(let r of e.floors)for(let o of r.furniture){if(!ff(o.type))continue;let s=this.furnitureLinks?.get(o.id),a=hf(t,s?.entity??s?.power??null);a&&n.push({id:o.id,name:o.name||Ue(t,o.type),floorId:r.id,x:o.x,z:o.z,at:{floorId:r.id,x:o.x,z:o.z,y:Se(r,o)+o.h+.5},pump:a})}return n}livePrinters(e){let t=this.hass,n=[];if(!t)return n;for(let r of e.floors)for(let o of r.furniture){if(!wa(o.type))continue;let s=this.furnitureLinks?.get(o.id),a=xa(t,s?.entity??s?.power??null);!a||!a.printing&&!/pause|finish|complete|error/.test(a.status)||n.push({id:o.id,name:o.name||Ue(t,o.type),at:{floorId:r.id,x:o.x,z:o.z,y:Se(r,o)+o.h+.5},printer:a})}return n}liveCars(e,t){let n=[];for(let r of t.floors)for(let o of r.furniture){if(o.type!=="parking")continue;let s=bf(e,o);if(!s||s.soc===null&&s.range===null&&s.locked===null&&s.climateOn===null)continue;let a=oa(e,o),l=a?Mh(o,a):null,c=o.name||(a?Ue(e,a):Ue(e,o.type));n.push({spot:o.id,name:c,at:{floorId:r.id,x:o.x,z:o.z,y:Se(r,o)+(l?.h??.2)+.6},car:s})}return n}refreshToday(e){let t=this.hass,n=e.settings.calendars??[],r=Math.max(1,Math.min(7,e.settings.today_days??1)),o=`${new Date().toDateString()}|${r}`;!t||!n.length||Date.now()-this.todayAt<9e5&&o===this.todayDay||(this.todayAt=Date.now(),this.todayDay=o,sf(t,n,r).then(s=>this._todayItems=s))}refreshForecast(e){let t=this.hass,n=e.settings.forecast&&t?$e(t,this.weatherEntityId??e.settings.weather_entity):null;if(!t||!n)return;let r=`${n}|${new Date().toDateString()}`;Date.now()-this.forecastAt<18e5&&r===this.forecastKey||(this.forecastAt=Date.now(),this.forecastKey=r,uf(t,n).then(o=>{o===null?this.forecastAt=Date.now()-174e4:this._forecast=o}))}renderForecast(e){let t=this.building,n=this.hass,r=t?.settings.forecast;if(!t||!n||!r||r.corner!==e||this.clean)return b;if(e==="top_right"&&(this.roomId||this.panelOpen))return b;let o=cf(this._forecast,Math.max(1,Math.min(7,r.days)));if(!o.length)return b;let s=$e(n,this.weatherEntityId??t.settings.weather_entity),a=s?n.states[s]?.attributes:void 0,l=String(a?.temperature_unit??"\xB0"),c=String(a?.precipitation_unit??"mm"),u=n.language??navigator.language,d=new Intl.DateTimeFormat(u,{weekday:"short"}),p=f=>f===null?"\u2013":`${Math.round(f)}\xB0`;return m`<section class="nf-forecast" aria-label=${E(n,"forecast")}>
      <ul>
        ${o.map((f,h)=>m`<li>
            <span class="nf-fc-day">${h===0?E(n,"today"):d.format(new Date(f.day))}</span>
            <span class="nf-fc-icon" aria-hidden="true">${f.icon}</span>
            <span class="nf-fc-temp" title=${l}><b>${p(f.high)}</b> <small>${p(f.low)}</small></span>
            <span class="nf-fc-rain">${f.rain!==null&&f.rain>0?`\u{1F4A7}${f.rain.toLocaleString(u,{maximumFractionDigits:1})} ${c}`:f.chance!==null&&f.chance>0?`\u{1F4A7}${Math.round(f.chance)} %`:""}</span>
          </li>`)}
      </ul>
    </section>`}renderToday(){let e=this.building,t=this.hass;if(!e||!t||this.clean||this.roomId||this.panelOpen)return b;let n=this.renderForecast("top_right"),r=this.today===!1?b:this.renderTodayCard(e,t);return r===b&&n===b?b:m`<div class="nf-right-col" style=${this.clock==="top_right"?"top: 78px":""}>${r}${n}</div>`}renderTodayCard(e,t){let n=rf(t,e,Date.now(),{today:E(t,"care_bin_today"),tomorrow:E(t,"care_bin_tomorrow")}),r=of([...n,...this._todayItems??[]]);if(!r.length&&!(e.settings.calendars??[]).length)return b;let o=this._todayOpen!==!1,s=new Intl.DateTimeFormat(t.language??navigator.language,{weekday:"long",day:"numeric",month:"long"}).format(new Date),a=t.language??navigator.language,l=u=>{if(u===1)return E(t,"tomorrow");let d=new Date;return d.setDate(d.getDate()+u),new Intl.DateTimeFormat(a,{weekday:"long",day:"numeric",month:"numeric"}).format(d)},c=r.flatMap((u,d)=>[(u.day??0)>0&&(r[d-1]?.day??0)!==u.day?m`<li class="nf-today-day">${l(u.day??0)}</li>`:b,m`<li class=${u.past?"nf-today-past":""}><time>${u.kind==="bin"?"\u{1F5D1}":u.time||"\u25CF"}</time><span>${u.title}<small>${u.source}</small></span></li>`]);return m`<section class="nf-today ${o?"":"nf-today-folded"}" aria-label=${E(t,"today")}>
      <button class="nf-today-head" aria-expanded=${o} @click=${()=>this._todayOpen=!o}>
        <b>📅 ${E(t,"today")}</b><span>${s}</span>
      </button>
      ${o?r.length?m`<ul>
              ${c}
            </ul>`:m`<p class="nf-today-none">${E(t,"today_none")}</p>`:b}
    </section>`}week=null;weekAt=0;refreshWeek(e){let t=this.hass;if(!t||this._travel||Date.now()-this.weekAt<36e5)return;this.weekAt=Date.now();let n=mt(e,s=>this.furnitureLinks?.get(s.id)?.power??null),r=e.energy,o={solar:r.solar?[r.solar]:n.solar,grid:r.grid??n.grid,gridInvert:!!r.grid_invert,battery:r.battery?[r.battery]:n.battery,batteryInvert:!!r.battery_invert,consumption:r.consumption};xd(t,o).then(s=>{this.week=s,this.syncDevices(!0)}).catch(()=>this.week=null)}meterRows(e,t=null){let n=this.hass,r=[],o=this.floorId?e.floors.find(a=>a.id===this.floorId):void 0,s=o?.power_entity?ce(n?.states[o.power_entity]):null;if(o&&s!==null){let a=t&&t>0?` \xB7 ${E(n,"floor_power_share",{n:Math.round(Math.max(0,s)/t*100)})}`:"";r.push({icon:"\u26A1",label:o.name,value:`${nn(n,s)}${a}`})}for(let[a,l,c]of[["gas","\u{1F525}","energy_gas_short"],["water","\u{1F4A7}","energy_water_short"]]){let u=e.energy[a],d=u?n?.states[u]:void 0;d&&!q(d)&&r.push({icon:l,label:E(n,c),value:ye(n,d)})}return r}refreshDayCurves(e){let t=this.hass;if(!t||this._travel||Date.now()-this.curvesAt<6e5)return;this.curvesAt=Date.now();let n=a=>Ei(a,e,Ai(a,e),mt(e,l=>this.furnitureLinks?.get(l.id)?.power??null)),r=Nd(t,n),o=Date.now(),s=o-24*36e5;Ci(t,r,s,o,!0).then(a=>{this.dayCurves=Od(t,a,s,o,n),this.syncDevices(!0)}).catch(()=>this.dayCurves=null)}syncLhCards(e,t,n,r,o){let s=[],a=n.summary,l=a.solar!==null||a.grid!==null||a.battery!==null||a.consumption!==null,c=Vi(t),u=(this.floorId?t.floors.find(d=>d.id===this.floorId):void 0)??[...t.floors].sort((d,p)=>p.elevation-d.elevation)[0];if(this.liveCardsOn&&!this.dimmed&&!this.roomId&&l&&c&&u){let d=0,p=0,f=0;for(let h of u.rooms)for(let[_,g]of h.points)d+=_,p+=g,f++;s.push({kind:"house",at:{floorId:u.id,x:f?d/f:c.x,z:f?p/f:c.z,y:u.height+(this.floorId?1.2:3.2)},summary:a,autarky:n.autarky,curves:this.dayCurves??void 0,week:this.week??void 0,meters:this.meterRows(t,a.consumption)}),this.refreshDayCurves(t),this.refreshWeek(t)}if(this.liveCardsOn&&!this.dimmed&&!this.roomId){for(let d of r)s.push({kind:"car",at:d.at,spot:d.spot,name:d.name,car:d.car});for(let d of this.livePrinters(t))s.push({kind:"printer",at:d.at,name:d.name,printer:d.printer});for(let d of this.liveHeatPumps(t))s.push({kind:"heatpump",at:d.at,name:d.name,pump:d.pump});for(let d of o)s.push({kind:"media",at:{...d.at,y:d.at.y+.5},media:d})}JSON.stringify(s)!==JSON.stringify(this._liveCards)&&(this._liveCards=s),e.setLiveAnchors(s.map(d=>d.at),s.length?(d,p,f,h)=>this.placeLhCard(d,p,f,h):null)}placeLhCard(e,t,n,r){let o=this.renderRoot.querySelector(`.live-card[data-i="${e}"]`);o&&(o.dataset.x=String(t),o.dataset.y=String(n),o.style.visibility=r?"visible":"hidden",e===this._liveCards.length-1&&vf(this.renderRoot))}toggleHouseFold(){this._houseFolded=!this._houseFolded;try{localStorage.setItem("nextfloor.house_card_folded",this._houseFolded?"1":"0")}catch{}}toggleCarFold(){this._carsFolded=!this._carsFolded;try{localStorage.setItem("nextfloor.car_card_folded",this._carsFolded?"1":"0")}catch{}}toggleLhCards(){this._liveCardOn=!this._liveCardOn;try{localStorage.setItem("nextfloor.cards",this._liveCardOn?"1":"0")}catch{}this.syncDevices(!0)}renderTopLeft(){let e=this.clean?b:this.renderLhEnergy(),t=this.renderForecast("top_left");return this.clock!=="top_left"&&t===b||!this.hass?e:m`<div class="nf-topleft">${this.clock==="top_left"?this.renderClock(!0):b}${e}${t}</div>`}renderLhEnergy(){let e=this.ownSensors(),t=this._liveEnergy?.summary;if(!(!!t&&!this.roomId&&this.showEnergy&&!!this.hass&&!(t.consumption===null&&t.grid===null&&t.solar===null&&t.battery===null)))return e.length?m`<div class="nf-energy ${this._tinyStage?"nf-energy-tiny":""}" aria-live="off">${e}</div>`:b;let r=s=>E(this.hass,s),o=[];if(t.solar!==null&&o.push({cls:"solar",label:r("energy_solar"),value:Fe(this.hass,t.solar)}),t.consumption!==null&&o.push({cls:"total",label:r("energy_consumption"),value:Fe(this.hass,t.consumption)}),t.rest!==void 0&&t.rest!==null&&o.push({cls:"total",label:r("energy_rest"),value:Fe(this.hass,t.rest)}),t.battery!==null||t.soc!==null){let s=[t.battery!==null?Fe(this.hass,Math.abs(t.battery)):null,t.soc!==null?`${Math.round(t.soc)} %`:null].filter(Boolean);o.push({cls:"battery",label:r("energy_battery"),value:s.join(" \xB7 ")})}if(t.grid!==null){let s=t.grid<0;o.push({cls:s?"export":"grid",label:r(s?"energy_grid_export":"energy_grid_import"),value:Fe(this.hass,Math.abs(t.grid))})}if(t.tariff&&o.push({cls:"tariff",label:r("energy_tariff"),value:`${X(this.hass,t.tariff.value,3)} ${t.tariff.unit}`.trim()}),this.building)for(let s of this.meterRows(this.building))o.push({cls:"meter",label:`${s.icon} ${s.label}`,value:s.value});return m`<div class="nf-energy ${this._tinyStage?"nf-energy-tiny":""}" aria-live="off">
      ${this.liveCardsOn&&this._liveCards.some(s=>s.kind==="house")?b:o.map(s=>m`<div class="nf-energy-item nf-energy-${s.cls}"><span>${s.label}</span><b>${s.value}</b></div>`)}
      ${this.flows!==null?b:m`<button class="nf-energy-item nf-flow-toggle" aria-pressed=${this._flows} title=${r("flows_hint")} aria-label=${r("flows")} @click=${()=>this.toggleFlows()}>
            <span>${r("flows")}</span><b>⚡</b>
          </button>`}
      ${this.holograms!==null?b:m`<button class="nf-energy-item nf-flow-toggle" aria-pressed=${this._liveCardOn} title=${r("holos_hint")} aria-label=${r("holos")} @click=${()=>this.toggleLhCards()}>
            <span>${r("holos")}</span><b>◫</b>
          </button>`}
      ${e}
    </div>`}ownSensors(){let e=this.sensorBar&&this.hass?this.building?.settings.status_entities??[]:[],t=this.building?.settings.status_names??{};return e.filter(n=>this.hass.states[n]).map(n=>m`<button class="nf-energy-item nf-own-sensor" title=${t[n]||G(this.hass,n)} @click=${()=>Ce(this,n)}>
          <span>${t[n]||G(this.hass,n)}</span><b>${ye(this.hass,this.hass.states[n])}</b>
        </button>`)}renderMapCredit(){let e=this.building?.settings.map;return Ih(e)?m`<a class="nf-map-credit" href=${ca(e).href} target="_blank" rel="noopener">${ca(e).text}</a>`:b}renderLegend(){if(this.heatMode==="wifi")return this.renderWifiLegend();if(this.heatMode==="none"||this.heatMode==="values")return b;let e=tn(new Date,this.hass?.config?.latitude??50),t=Xr(this.heatMode,e),n=this.heatMode==="temperature",r=n?ze(this.hass,t.stops[0][0]):t.stops[0][0],o=n?ze(this.hass,t.stops[t.stops.length-1][0]):t.stops[t.stops.length-1][0],s=n?Me(this.hass):t.unit,a=l=>E(this.hass,l);return m`<div class="nf-legend">
      <b>${a(`heat_${this.heatMode}`)}${this.heatMode==="temperature"?m` <small>${a(e?"heat_summer":"heat_winter")}</small>`:b}</b>
      <span class="nf-legend-bar" style="background:${vd(this.heatMode,e)}"></span>
      <span class="nf-legend-range"><span>${X(this.hass,r,0)} ${s}</span><span>${X(this.hass,o,0)} ${s}</span></span>
      ${this.heatValues.size?b:m`<span class="nf-legend-none">${a("heat_none_found")}</span>`}
    </div>`}renderWifiLegend(){let e=this.hass,t=this.building;if(!e||!t)return b;let n=(c,u)=>E(e,c,u),r=t.floors.flatMap(c=>c.furniture.filter(u=>Sa(u.type)).map(u=>Ma(e,this.furnitureLinks?.get(u.id)?.entity??this.furnitureLinks?.get(u.id)?.power??null))),s=r.filter(c=>!!c).reduce((c,u)=>c+(u.clients??0),0),a=t.floors.flatMap(c=>c.placements.map(u=>e.states[u.entity_id])),l=gf(a);return m`<div class="nf-legend">
      <b>📶 ${n("heat_wifi")}</b>
      <span>${n("wifi_aps",{n:r.length,clients:s})}</span>
      ${l.online+l.offline.length?m`<span>${n("wifi_network",{online:l.online,offline:l.offline.length})}</span>`:b}
      ${l.offline.length?m`<span class="nf-legend-none">${l.offline.slice(0,4).join(", ")}</span>`:b}
      ${r.length?b:m`<span class="nf-legend-none">${n("wifi_none")}</span>`}
    </div>`}skyColor(){let e=da(this.theme,this.filledOwnLook),t=this._sky;return e.night[0].map((n,r)=>Math.round(n+(e.day[0][r]-n)*t))}render(){let e=this._sky,t=(f,h)=>`rgb(${f.map((_,g)=>Math.round(_+(h[g]-_)*e)).join(",")})`,n=da(this.theme,this.filledOwnLook),r=`--nf-sky:${t(n.night[0],n.day[0])};--nf-ground:${t(n.night[1],n.day[1])}`+nh(this.building?.settings.backdrop),o=this.building?.settings.tablet_ui,s=!this.clean&&o?.show_legend!==!1,a=!this.clean&&o?.show_central!==!1,l=!this.clean&&o?.show_walk!==!1,c=!this.furnish&&o?.show_quick_dock!==!1,u=!this.furnish&&!this.roomId&&!this.panelOpen,d=!this.furnish&&!this.roomId&&!this.panelOpen&&o?.show_cam_bookmarks!==!1,p=!this.clean&&this.building?.settings.forecast?.corner==="top_right";return m`<div
      class="nf-stage ${this.roomLabels?"":"nf-no-room-names"} ${this.deviceLabels?"":"nf-no-device-names"} ${this._low?"nf-low":""} ${this.panelOpen?"nf-panel-open":""} ${this._alerts.length?"nf-has-alerts":""} ${this._narrowStage?"nf-narrow":""}"
      style=${r}
      @pointerdown=${()=>this.lastActivity=Date.now()}
    >
      ${this._error?m`<p class="nf-error">${this._error}</p>`:b} ${this.renderTopLeft()} ${xf(this.hass,this.roomId||this.panelOpen?[]:this._liveCards,(f,h,_,g)=>this.hass?.callService(f,h,{entity_id:_,...g}),{folded:this._houseFolded,toggle:()=>this.toggleHouseFold()},{folded:this._carsFolded,toggle:()=>this.toggleCarFold()})} ${s?this.renderLegend():b} ${this.renderMapCredit()}
      ${this.renderAlerts()} ${this.renderAnnouncement()} ${a?m`${this.renderThumbs()} ${this.renderScenes()} ${this.renderFind()} ${this.renderCentral()}`:b} ${this.renderSwipe()}
      ${this.renderMenu()} ${this.renderPlate()} ${this.renderEye()} ${l?m`${this.renderLock()} ${this.renderWalk()}`:b} ${this.renderTravel()} ${this.renderClock()} ${this.renderToday()} ${this.renderLayers()} ${this.renderPluginWindow()}
      ${u?Yd(this.hass,this.building,o,p):b}
      ${d?th(this.hass,this._camBookmarks,!this.clean,f=>this.viewer?.showView(f.view,900),()=>this.addCamBookmark(),f=>this.removeCamBookmark(f)):b}
      ${Qd(this.hass,this._pipCamera,this._pipTick,()=>this.closePipCamera(),f=>{this.closePipCamera(),Ce(this,f)})}
      ${this._screensaver?eh(this.hass,this.building,o,()=>{this._screensaver=!1,this.lastActivity=Date.now()}):b}
      ${c?Kd(this.hass,this.building?.settings.quick_controls??[],this._quickGroup,f=>this._quickGroup=f,o?.dock_style??"pill",this.building?.settings.alarm_ring,()=>this.requestUpdate()):b}
      ${this.showStats&&this._stats?m`<span class="nf-stats"
            ><b>${this._stats.fps?E(this.hass,"stats_fps",{fps:this._stats.fps,ms:this._stats.worstMs}):E(this.hass,"stats_idle")}</b>
            ${this._stats.busy.length?m`(${this._stats.busy.map(f=>E(this.hass,`stats_busy_${f}`)).join(", ")})`:b} ·
            ${E(this.hass,"stats",{calls:this._stats.calls,tris:this._stats.triangles.toLocaleString()})} ·
            ${E(this.hass,this._stats.low?"stats_low":"stats_full",{r:X(this.hass,this._stats.pixelRatio,2)})}</span
          >`:b}
    </div>`}static styles=[at,Lt,wf,qd,Xd,Jd,fe`
      :host {
        display: block;
        position: relative;
        min-height: 200px;
      }
      .nf-alert-banner {
        position: absolute;
        left: 50%;
        top: 10px;
        transform: translateX(-50%);
        display: flex;
        justify-content: center;
        gap: 6px;
        max-width: calc(100% - 24px);
        z-index: 4;
      }
      .nf-alert-banner.nf-alert-rows2 {
        flex-wrap: wrap;
        max-height: 76px;
        overflow: hidden;
      }
      .nf-alert {
        flex: 0 1 auto;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 7px 14px 7px 12px;
        border: 0;
        border-left: 4px solid #ff3b4f;
        border-radius: 12px;
        background: var(--nf-chrome-solid);
        color: var(--nf-text);
        font: 600 13.5px var(--nf-font);
        box-shadow: 0 0 18px rgba(255, 59, 79, 0.35);
        cursor: pointer;
        animation: nf-alert-pulse 1.2s ease-in-out infinite;
      }
      .nf-alert-water,
      .nf-alert-window_rain {
        border-left-color: #4fb3ff;
        box-shadow: 0 0 18px rgba(79, 179, 255, 0.35);
      }
      .nf-alert-alarm_pending {
        border-left-color: #ffb547;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.35);
      }
      .nf-announcement {
        position: absolute;
        inset: 18% 8% auto;
        z-index: 30;
        display: flex;
        align-items: center;
        gap: 18px;
        margin: 0 auto;
        max-width: 860px;
        padding: 22px 28px;
        border: 1px solid color-mix(in srgb, var(--nf-accent) 55%, transparent);
        border-radius: 22px;
        background: var(--nf-chrome-solid);
        color: var(--nf-text);
        box-shadow: 0 0 40px color-mix(in srgb, var(--nf-accent) 35%, transparent), 0 18px 50px rgba(0, 0, 0, 0.45);
        font: 700 clamp(22px, 3.6vw, 40px) / 1.25 var(--nf-font);
        text-align: left;
        cursor: pointer;
        animation: nf-announce-in 0.35s ease-out;
      }
      .nf-announcement-icon {
        font-size: 1.3em;
      }
      @keyframes nf-announce-in {
        from {
          opacity: 0;
          transform: translateY(-12px) scale(0.98);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .nf-announcement {
          animation: none;
        }
      }
      /* a contact that stopped answering is a chore, not an emergency: no glow, no pulse */
      .nf-alert-contact_lost,
      .nf-alert-own {
        border-left-color: #ffb547;
        box-shadow: none;
        animation: none;
      }
      .nf-alert-banner.nf-alert-all {
        flex-wrap: wrap;
        max-height: 60vh;
        overflow-y: auto;
      }
      .nf-alert-more {
        align-self: center;
        padding: 6px 10px;
        border: 0;
        border-radius: 12px;
        background: var(--nf-chrome-solid);
        color: var(--nf-muted);
        font: 600 13px var(--nf-font);
        cursor: pointer;
      }
      @keyframes nf-alert-pulse {
        50% {
          box-shadow: 0 0 4px transparent;
        }
      }
      .nf-has-alerts .nf-energy,
      .nf-has-alerts .nf-topleft {
        top: calc(58px + var(--nf-top-reserve, 0px));
      }
      /* the clock top left stacks above the sensor and energy bar rather than covering it */
      .nf-topleft {
        position: absolute;
        left: 12px;
        top: calc(10px + var(--nf-top-reserve, 0px));
        z-index: 3;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
        max-width: calc(100% - 24px);
        pointer-events: none;
      }
      .nf-topleft > .nf-clock,
      .nf-topleft > .nf-energy {
        position: static;
        max-width: 100%;
      }
      .nf-scenes {
        position: absolute;
        left: 60px;
        right: 60px;
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        z-index: 2;
        pointer-events: none;
      }
      .nf-scenes .nf-chip {
        pointer-events: auto;
      }
      @media (prefers-reduced-motion: reduce) {
        .nf-alert,
        .nf-dev-found {
          animation: none;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .nf-dev-found {
          animation: none;
        }
      }
      .nf-stage {
        position: absolute;
        inset: 0;
        overflow: hidden;
        container-type: size;
        container-name: nf;
        background: radial-gradient(ellipse at 50% 35%, var(--nf-sky, var(--nf-bg2)), var(--nf-ground, var(--nf-bg)) 72%);
        transition: background 2s ease;
      }
      .nf-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        touch-action: none;
        cursor: grab;
      }
      .nf-canvas:active {
        cursor: grabbing;
      }
      :host([readable]) .nf-pin {
        font-size: 15px;
        padding: 6px 12px;
      }
      :host([readable]) .nf-pin-info small,
      :host([readable]) .nf-pin-floor span {
        font-size: 14px;
        opacity: 1;
      }
      :host([readable]) .nf-pin-floor b {
        font-size: 18px;
      }
      :host([readable]) .nf-dev {
        font-size: 14px;
        color: var(--nf-text);
      }
      .nf-note-pin {
        background: #ffe58a;
        color: #3a2e00;
        border-color: #c9a400;
        max-width: 260px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .nf-note-pin.nf-note-due {
        background: #ffa726;
        color: #2a1600;
      }
      .nf-note-pin.nf-note-open {
        white-space: normal;
        text-align: left;
      }
      .nf-note-task {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 6px;
      }
      .nf-note-last {
        font-size: 0.8em;
        opacity: 0.7;
      }
      .nf-note-done {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
        font-weight: 600;
        cursor: pointer;
        pointer-events: auto;
      }
      .nf-note-photo {
        display: block;
        width: 100%;
        max-height: 200px;
        object-fit: cover;
        margin-top: 6px;
        border-radius: 6px;
      }
      .nf-labels {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .nf-pin-info {
        display: grid;
        gap: 1px;
        text-align: center;
      }
      .nf-pin-info small {
        font-size: 11px;
        font-weight: 500;
        opacity: 0.9;
        font-variant-numeric: tabular-nums;
      }
      .nf-pin {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        font: 600 12.5px var(--nf-title-font);
        color: var(--nf-text);
        background: var(--nf-chrome);
        border: 1px solid var(--nf-line);
        border-radius: 10px;
        padding: 5px 10px;
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        box-shadow: var(--nf-shadow);
      }
      .nf-pin-floor {
        display: grid;
        justify-items: start;
        gap: 1px;
        padding: 8px 14px;
        border-radius: 12px;
        background: var(--nf-accent);
        color: var(--nf-accent-text);
        border-color: transparent;
        box-shadow: var(--nf-shadow);
      }
      .nf-pin-floor b {
        font: 700 15px var(--nf-title-font);
        letter-spacing: -0.01em;
      }
      .nf-pin-floor span {
        font: 500 12px var(--nf-font);
        opacity: 0.78;
      }
      .nf-dev {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--nf-line);
        background: var(--nf-chrome);
        color: var(--nf-muted);
        font: 600 12px var(--nf-font);
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        touch-action: manipulation;
        -webkit-user-select: none;
        user-select: none;
        transition: opacity 0.2s ease;
      }
      .nf-dev-icon {
        display: grid;
        place-items: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--nf-soft) 14%, transparent);
      }
      .nf-dev-text {
        display: none;
        padding-right: 6px;
        color: var(--nf-text);
        font-variant-numeric: tabular-nums;
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .nf-dev-watt:empty {
        display: none;
      }
      .nf-dev-watt {
        padding: 1px 6px 1px 0;
        color: var(--nf-accent);
        font-variant-numeric: tabular-nums;
        font-weight: 700;
      }
      .nf-dev-on .nf-dev-watt {
        color: #2a1a00;
      }
      .nf-person {
        position: absolute;
        left: 0;
        top: 0;
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        overflow: hidden;
        background: #ff5fd2;
        color: #fff;
        font: 700 12px var(--nf-font);
        box-shadow:
          0 0 0 2px rgba(255, 95, 210, 0.45),
          0 0 18px #ff5fd2;
        pointer-events: auto;
      }
      .nf-person img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .nf-person[hidden] {
        display: none;
      }
      .nf-no-room-names .nf-pin,
      .nf-pin.nf-pin-empty {
        display: none !important;
      }
      /* tablet level: blur over the canvas and glowing shadows are expensive on weak GPUs */
      .nf-stage.nf-low {
        transition: none;
      }
      .nf-low .nf-pin,
      .nf-low .nf-dev,
      .nf-low .nf-dev-on,
      .nf-low .nf-energy-item,
      .nf-low .nf-find input,
      .nf-low .nf-find-list,
      .nf-low .nf-find-btn,
      .nf-low .nf-swipe,
      .nf-low .nf-thumb {
        backdrop-filter: none;
        box-shadow: none;
        transition: none;
      }
      /* every blur over the canvas, not only those above: the GPU re-blurs the canvas behind it on each 3D frame (#249) */
      .nf-low * {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      .nf-thumbs {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: calc(100% - 140px);
        overflow-y: auto;
        scrollbar-width: none;
        /* level with the top-left stack and after it in the page, so on a small screen the floors lie over a weather card or clock there (#84) */
        z-index: 3;
      }
      .nf-thumb {
        position: relative;
        display: grid;
        padding: 0;
        width: 150px;
        border: 1px solid var(--nf-line);
        border-radius: 14px;
        background: color-mix(in srgb, var(--nf-chrome) 70%, transparent);
        color: var(--nf-text);
        cursor: pointer;
        overflow: hidden;
        font: inherit;
        box-shadow: var(--nf-shadow);
        opacity: 0.72;
        transition: opacity 0.15s, border-color 0.15s;
      }
      .nf-thumb:hover,
      .nf-thumb[aria-pressed="true"] {
        opacity: 1;
      }
      .nf-thumb[aria-pressed="true"] {
        border-color: var(--nf-accent);
        box-shadow: var(--nf-shadow), 0 0 0 2px var(--nf-accent);
      }
      .nf-thumb img {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
      }
      .nf-thumb span {
        position: absolute;
        left: 8px;
        bottom: 6px;
        font-size: 12px;
        font-weight: 600;
      }
      .nf-thumb img + span {
        inset: auto 0 0 0;
        padding: 18px 10px 6px;
        color: #fff;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.62));
      }
      .nf-thumbs-fold {
        align-self: flex-start;
        width: 26px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--nf-line);
        border-radius: 8px;
        background: var(--nf-chrome);
        color: var(--nf-text);
        font-size: 11px;
        cursor: pointer;
      }
      /* folded: plain floor buttons with their names, no pictures (D177) */
      .nf-thumbs-compact .nf-thumb {
        padding: 6px 10px;
        min-width: 0;
      }
      .nf-thumbs-compact .nf-thumb span {
        position: static;
        background: none;
        padding: 0;
      }
      .nf-thumb-house {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
      }
      .nf-thumb-house span {
        position: static;
        text-shadow: none;
      }
      /* a low stage (a card of 420 px): the pictures start under the top bar and stop above the buttons at the bottom left */
      .nf-thumbs.nf-thumbs-short {
        top: 52px;
        transform: none;
        max-height: calc(100% - 52px - 150px);
      }
      /* a very small card: the floor pictures would cover the picture and run into the buttons, the floor can still be changed in the room row (#203) */
      .nf-energy.nf-energy-tiny {
        display: none;
      }
      .nf-thumbs.nf-thumbs-tiny {
        display: none;
      }
      .nf-thumbs-small .nf-thumb {
        width: 104px;
      }
      .nf-thumb,
      .nf-find-btn,
      .nf-central-btn,
      .nf-walk-btn,
      .nf-eye,
      .nf-lock3d,
      .nf-flow-toggle {
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .nf-thumb:active,
      .nf-find-btn:active,
      .nf-central-btn:active,
      .nf-walk-btn:active,
      .nf-eye:active,
      .nf-lock3d:active,
      .nf-flow-toggle:active {
        transform: scale(0.96);
      }
      @media (prefers-reduced-motion: reduce) {
        .nf-thumb:active,
        .nf-find-btn:active,
        .nf-central-btn:active,
        .nf-walk-btn:active,
        .nf-eye:active,
        .nf-lock3d:active,
        .nf-flow-toggle:active {
          transform: none;
        }
      }
      .nf-find-btn,
      .nf-central-btn {
        position: absolute;
        left: 12px;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 12px;
        background: var(--nf-chrome);
        color: var(--nf-text);
        box-shadow: var(--nf-shadow);
        cursor: pointer;
      }
      .nf-find-btn {
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
      }
      /* the star sits above the search button, its menu opens above it */
      .nf-central-btn {
        bottom: calc(56px + var(--nf-bottom-inset, 0px));
        z-index: 3;
      }
      .nf-central-on {
        color: var(--nf-accent);
      }
      .nf-central {
        position: absolute;
        left: 12px;
        bottom: calc(104px + var(--nf-bottom-inset, 0px));
        width: min(320px, calc(100% - 24px));
        max-height: calc(100% - 140px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px 14px;
        border: 1px solid var(--nf-line);
        border-radius: 16px;
        background: var(--nf-chrome);
        color: var(--nf-text);
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(10px);
        z-index: 4;
      }
      .nf-central > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.7;
      }
      .nf-central-row {
        display: grid;
        grid-template-columns: 1fr auto auto;
        gap: 6px;
        align-items: center;
      }
      .nf-central-row small {
        opacity: 0.6;
      }
      .nf-central .nf-btn {
        min-width: 64px;
      }
      .nf-central-armed {
        background: #ff8a3d !important;
        color: #1a0d00 !important;
      }
      .nf-central-favs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .nf-own-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .nf-own-btn ha-icon {
        --mdc-icon-size: 18px;
      }
      .nf-central-hint {
        margin: 0;
        font-size: 13px;
        opacity: 0.7;
      }
      .nf-layers {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 6px;
        z-index: 3;
      }
      .nf-has-alerts .nf-layers {
        top: 58px;
      }
      /* top right: "Today" and the forecast below it, one column */
      .nf-right-col {
        position: absolute;
        top: 12px;
        right: 12px;
        width: min(280px, calc(100% - 24px));
        max-height: calc(100% - 140px);
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        z-index: 3;
        pointer-events: none;
      }
      .nf-right-col > * {
        pointer-events: auto;
      }
      .nf-has-alerts .nf-right-col {
        top: 58px;
      }
      /* "Today": the day's appointments and bins, folds to its title */
      .nf-today {
        width: 100%;
        min-height: 0;
        overflow-y: auto;
        box-sizing: border-box;
        padding: 8px 12px 10px;
        border-radius: 16px;
        border: 1px solid var(--nf-line);
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(10px);
        color: var(--nf-text);
        z-index: 3;
      }
      .nf-low :is(.nf-today, .nf-forecast, .nf-clock) {
        backdrop-filter: none;
      }
      .nf-today-day {
        display: block !important;
        margin-top: 4px;
        font-size: 12px;
        font-weight: 600;
        color: var(--nf-muted);
      }
      /* the forecast: a row per day */
      .nf-forecast {
        box-sizing: border-box;
        flex: none;
        padding: 6px 12px;
        border-radius: 16px;
        border: 1px solid var(--nf-line);
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(10px);
        color: var(--nf-text);
        pointer-events: auto;
      }
      .nf-forecast ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: auto auto auto auto;
        column-gap: 10px;
        row-gap: 2px;
        align-items: baseline;
        font-size: 13px;
      }
      .nf-forecast li {
        display: contents;
      }
      .nf-fc-day {
        color: var(--nf-muted);
      }
      .nf-fc-temp {
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .nf-fc-temp small {
        color: var(--nf-muted);
      }
      .nf-fc-rain {
        font-size: 12px;
        color: var(--nf-soft);
        white-space: nowrap;
      }
      .nf-today-folded {
        width: auto;
        align-self: flex-end;
        padding-bottom: 8px;
      }
      .nf-today-head {
        display: flex;
        gap: 8px;
        align-items: baseline;
        width: 100%;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
        text-align: left;
      }
      .nf-today-head span {
        font-size: 12px;
        color: var(--nf-muted);
      }
      .nf-today ul {
        list-style: none;
        margin: 8px 0 0;
        padding: 0;
        display: grid;
        gap: 6px;
      }
      .nf-today li {
        display: grid;
        grid-template-columns: 44px 1fr;
        gap: 8px;
        align-items: baseline;
        font-size: 14px;
      }
      .nf-today time {
        font-variant-numeric: tabular-nums;
        color: var(--nf-accent);
        font-weight: 600;
      }
      .nf-today small {
        display: block;
        font-size: 11px;
        color: var(--nf-muted);
      }
      .nf-today-past {
        opacity: 0.45;
      }
      .nf-today-none {
        margin: 6px 0 0;
        font-size: 13px;
        color: var(--nf-muted);
      }
      /* opened from the start on a wall tablet: a size larger, easy to hit */
      .nf-central-big {
        width: min(420px, calc(100% - 24px));
        font-size: 16px;
      }
      .nf-central-big .nf-chip,
      .nf-central-big .nf-btn {
        min-height: 44px;
        padding: 8px 16px;
        font-size: 15px;
      }
      .nf-own-btn[aria-pressed="true"] {
        border-color: var(--nf-accent);
        color: var(--nf-accent);
        box-shadow: 0 0 12px color-mix(in srgb, var(--nf-accent) 45%, transparent);
      }
      .nf-low .nf-central {
        backdrop-filter: none;
      }
      /* the eye sits beside the search button; alone in the corner once the view is clean */
      .nf-travel-btn {
        position: absolute;
        left: 188px;
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--nf-text);
        font-size: 14px;
        cursor: pointer;
        z-index: 4;
      }
      .nf-travel {
        position: absolute;
        left: 50%;
        bottom: calc(62px + var(--nf-bottom-inset, 0px));
        transform: translateX(-50%);
        width: min(860px, calc(100% - 24px));
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 18px;
        background: rgba(8, 16, 34, 0.82);
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.4);
        color: var(--nf-text);
        z-index: 5;
        flex-wrap: wrap;
      }
      .nf-travel button,
      .nf-travel select {
        min-height: 32px;
        border: 0;
        border-radius: 999px;
        padding: 0 10px;
        background: rgba(127, 127, 127, 0.16);
        color: inherit;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .nf-travel select option {
        color: #111;
      }
      .nf-travel .nf-travel-play {
        width: 36px;
        padding: 0;
        background: var(--nf-accent);
        color: #041018;
      }
      .nf-travel-span[aria-pressed="true"] {
        box-shadow: inset 0 0 0 1px var(--nf-accent);
        color: var(--nf-accent);
      }
      .nf-travel-live {
        color: #ff5a6b !important;
      }
      .nf-travel-when {
        min-width: 92px;
        font-variant-numeric: tabular-nums;
        font-size: 14px;
      }
      .nf-travel-track {
        position: relative;
        flex: 1 1 220px;
        height: 28px;
      }
      .nf-travel-track svg {
        position: absolute;
        inset: 9px 0;
        width: 100%;
        height: 10px;
        fill: var(--nf-accent);
        opacity: 0.55;
        pointer-events: none;
      }
      .nf-travel-track input {
        position: absolute;
        inset: 0;
        width: 100%;
        margin: 0;
        background: transparent;
        accent-color: var(--nf-accent);
      }
      .nf-walk-btn {
        position: absolute;
        left: 144px;
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--nf-text);
        font-size: 16px;
        cursor: pointer;
        z-index: 4;
      }
      .nf-walk-on {
        color: #041018;
        background: var(--nf-accent);
        border-color: var(--nf-accent);
      }
      .nf-stick {
        position: absolute;
        right: 28px;
        bottom: calc(70px + var(--nf-bottom-inset, 0px));
        width: 120px;
        height: 120px;
        border-radius: 50%;
        background: rgba(8, 16, 34, 0.45);
        border: 1px solid rgba(160, 240, 255, 0.35);
        display: grid;
        place-items: center;
        touch-action: none;
        z-index: 4;
      }
      .nf-stick span {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: var(--nf-accent);
        opacity: 0.85;
        pointer-events: none;
      }
      .nf-walk-hint {
        position: absolute;
        left: 50%;
        top: 12px;
        transform: translateX(-50%);
        margin: 0;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(8, 16, 34, 0.6);
        color: var(--nf-muted);
        font-size: 12px;
        pointer-events: none;
        z-index: 3;
      }
      .nf-lock3d {
        position: absolute;
        left: 100px;
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--nf-text);
        cursor: pointer;
        z-index: 4;
      }
      .nf-lock3d-on {
        color: #041018;
        background: var(--nf-accent);
        border-color: var(--nf-accent);
      }
      .nf-plugin-window {
        position: absolute;
        right: 12px;
        bottom: 12px;
        z-index: 6;
        width: min(420px, calc(100% - 24px));
        border-radius: 12px;
        overflow: hidden;
        background: rgba(10, 16, 22, 0.92);
        border: 1px solid rgba(127, 208, 255, 0.35);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
        color: #e6f4fb;
      }
      .nf-pw-head {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px 6px 12px;
        font-size: 13px;
      }
      .nf-pw-head span {
        flex: 1;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .nf-pw-close {
        border: 0;
        background: transparent;
        color: inherit;
        font-size: 16px;
        cursor: pointer;
        padding: 2px 6px;
      }
      .nf-pw-body {
        line-height: 0;
      }
      .nf-clock {
        position: absolute;
        z-index: 3;
        display: flex;
        flex-direction: column;
        padding: 8px 14px;
        border-radius: 16px;
        /* the same glass as the Today and forecast cards, so it follows the HA theme like them (#68) */
        border: 1px solid var(--nf-line);
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(10px);
        color: var(--nf-text);
        pointer-events: none;
        line-height: 1.1;
      }
      .nf-clock b {
        font-size: clamp(28px, 6cqmin, 64px);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.02em;
      }
      .nf-clock span {
        font-size: clamp(12px, 1.8cqmin, 18px);
        color: var(--nf-muted);
      }
      .nf-clock-top_left {
        left: 16px;
        top: 16px;
      }
      .nf-clock-top_right {
        right: 16px;
        top: 16px;
        align-items: flex-end;
      }
      .nf-clock-bottom_left {
        left: 16px;
        bottom: calc(60px + var(--nf-bottom-inset, 0px));
      }
      .nf-clock-bottom_right {
        right: 16px;
        bottom: calc(60px + var(--nf-bottom-inset, 0px));
        align-items: flex-end;
      }
      .nf-eye {
        position: absolute;
        left: 56px;
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--nf-text);
        cursor: pointer;
        z-index: 4;
      }
      /* in the clean view the button sits at the top: a tablet's taskbar or gesture bar covers the bottom edge and the button was lost there (#75) */
      .nf-eye-clean {
        left: auto;
        bottom: auto;
        right: calc(12px + env(safe-area-inset-right, 0px));
        top: calc(12px + env(safe-area-inset-top, 0px));
        opacity: 0.55;
      }
      @media (hover: hover) and (pointer: fine) {
        .nf-eye:hover,
        .nf-eye-clean:hover {
          opacity: 1;
        }
      }
      .nf-find {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--nf-bottom-inset, 0px));
        width: min(340px, calc(100% - 24px));
        display: flex;
        flex-direction: column-reverse;
        gap: 6px;
        /* above the buttons along the bottom edge (they sit at z-index 3-4), which covered the field on a phone (#147) */
        z-index: 6;
      }
      .nf-find input {
        box-sizing: border-box;
        width: 100%;
        height: 42px;
        padding: 0 42px 0 14px;
        border: 1px solid var(--nf-line);
        border-radius: 14px;
        background: var(--nf-chrome);
        color: var(--nf-text);
        font: inherit;
        font-size: 15px;
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(8px);
      }
      .nf-find-close {
        position: absolute;
        right: 6px;
        bottom: 6px;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--nf-muted);
        cursor: pointer;
      }
      .nf-find-list {
        display: grid;
        padding: 6px;
        border-radius: 14px;
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(8px);
      }
      .nf-find-list button {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--nf-text);
        text-align: left;
        font: inherit;
        cursor: pointer;
      }
      .nf-find-list button:hover,
      .nf-find-list button:focus-visible {
        background: rgba(127, 127, 127, 0.14);
      }
      .nf-find-list b {
        display: block;
        font-weight: 600;
      }
      .nf-find-list small,
      .nf-find-list p {
        color: var(--nf-muted);
        font-size: 12px;
        margin: 0;
      }
      .nf-find-list p {
        padding: 8px 10px;
      }
      .nf-find-icon {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 10px;
        background: rgba(127, 127, 127, 0.15);
        flex: none;
      }
      .nf-find-icon svg {
        width: 16px;
        height: 16px;
      }
      .nf-swipe {
        position: absolute;
        transform: translate(-50%, calc(-100% - 28px));
        display: grid;
        grid-template-columns: auto auto;
        align-items: center;
        gap: 2px 12px;
        padding: 8px 12px;
        border-radius: 14px;
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow);
        pointer-events: none;
        white-space: nowrap;
        z-index: 4;
      }
      .nf-swipe span {
        font-size: 12px;
        color: var(--nf-muted);
      }
      .nf-swipe b {
        grid-row: 2;
        font: 700 22px var(--nf-title-font);
      }
      .nf-swipe i {
        grid-row: 1 / 3;
        grid-column: 2;
        position: relative;
        width: 10px;
        height: 44px;
        border-radius: 6px;
        background: rgba(127, 127, 127, 0.25);
        overflow: hidden;
      }
      .nf-swipe em {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--nf-warm);
      }
.nf-plate-menu {
        position: absolute;
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 220px;
        padding: 6px;
        border-radius: 16px;
        background: var(--nf-bg2, #1c2233);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      }
      .nf-plate-menu button {
        display: grid;
        grid-template-columns: 24px 1fr auto;
        align-items: center;
        gap: 8px;
        min-height: 42px;
        padding: 0 10px;
        border: 0;
        border-radius: 12px;
        background: none;
        color: var(--nf-text, #e8eeff);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      @media (hover: hover) and (pointer: fine) {
        .nf-plate-menu button:hover {
          background: rgba(127, 127, 127, 0.14);
        }
      }
      .nf-plate-menu button.on b {
        background: var(--nf-accent, #37e0ff);
        color: #041018;
      }
      .nf-plate-menu b {
        display: grid;
        place-items: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: rgba(127, 127, 127, 0.2);
        font-size: 12px;
      }
      .nf-plate-menu i {
        font-style: normal;
        color: var(--nf-muted, #9aa5bd);
        font-size: 13px;
      }
      .nf-menu-backdrop {
        position: absolute;
        inset: 0;
        z-index: 5;
      }
      .nf-through {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
      }
      /* the camera wall: a glass sheet over the scene with every camera's picture */
      .nf-wall {
        position: absolute;
        inset: 56px 12px calc(var(--nf-bottom-inset, 0px) + 12px);
        z-index: 5;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 16px;
        background: rgba(8, 16, 34, 0.86);
        border: 1px solid rgba(160, 240, 255, 0.4);
        box-shadow: var(--nf-shadow);
        overflow: auto;
      }
      .nf-wall-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 600;
        color: var(--nf-text);
      }
      .nf-wall-head .nf-wall-title {
        flex: 1;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 0 8px;
      }
      .nf-wall-title b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .nf-wall-tools {
        display: flex;
        gap: 6px;
      }
      .nf-wall-big {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
      }
      .nf-wall-big img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      /* the stream player: a bare card, as wide as the sheet allows for a 16:9 picture */
      .nf-wall-big > hui-picture-entity-card,
      .nf-wall-big > hui-error-card {
        width: min(100%, calc((100vh - 200px) * 16 / 9));
        width: min(100%, calc((100dvh - 200px) * 16 / 9));
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .nf-wall-grid {
        flex: 1;
        display: grid;
        align-content: safe center;
        justify-content: center;
        gap: 12px;
        min-height: 0;
        overflow-y: auto;
      }
      .nf-wall-cam {
        position: relative;
        padding: 0;
        border: 1px solid rgba(160, 240, 255, 0.3);
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
        cursor: pointer;
        width: 100%;
        height: 100%;
      }
      .nf-wall-cam img,
      .nf-wall-none {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8aa;
      }
      .nf-wall-seen {
        border-color: rgba(255, 80, 90, 0.9);
        box-shadow: 0 0 14px rgba(255, 60, 70, 0.5);
      }
      .nf-wall-name {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 4px 8px;
        font-size: 12px;
        text-align: left;
        color: var(--nf-text);
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
      }
      .nf-wall-name b {
        color: #ff6b6b;
        font-weight: 600;
      }
      /* a lightning bolt of the weather layer lights up the whole stage for a moment */
      .live-flash::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 3;
        background: radial-gradient(circle at 50% 20%, rgba(235, 242, 255, 0.55), rgba(200, 215, 255, 0.18) 70%);
        pointer-events: none;
      }
      .nf-through-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: var(--nf-blend);
      }
      .nf-through-bar {
        position: absolute;
        left: 50%;
        bottom: calc(var(--nf-bottom-inset, 0px) + 14px);
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: calc(100% - 32px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--nf-chrome);
        backdrop-filter: blur(12px);
        border: 1px solid var(--nf-line);
        pointer-events: auto;
      }
      .nf-through-name {
        font-weight: 600;
        white-space: nowrap;
      }
      /* a small note that the picture is a still, so nobody wonders why it does not move */
      .nf-still {
        font-size: 11px;
        font-weight: 400;
        opacity: 0.65;
        white-space: nowrap;
        margin-left: 6px;
      }
      .nf-through-bar input[type="range"] {
        width: 140px;
        accent-color: var(--nf-accent);
      }
      .nf-through-on :is(.nf-pin, .nf-dev, .nf-energy, .nf-legend, .nf-thumbs, .nf-scenes, .nf-find-btn, .nf-stats) {
        display: none;
      }
      nf-quick-menu {
        position: absolute;
        z-index: 6;
      }
      .nf-dev-found {
        animation: nf-found 0.6s ease-in-out 4;
      }
      @keyframes nf-found {
        50% {
          scale: 1.35;
          filter: drop-shadow(0 0 12px var(--nf-accent));
        }
      }
      .nf-map-credit {
        position: absolute;
        right: 8px;
        bottom: 4px;
        z-index: 2;
        padding: 1px 6px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--nf-chrome) 80%, transparent);
        color: var(--nf-soft);
        font-size: 10px;
        text-decoration: none;
      }
      .nf-legend {
        position: absolute;
        left: 12px;
        /* above the star button */
        bottom: calc(104px + var(--nf-bottom-inset, 0px));
        display: grid;
        gap: 4px;
        min-width: 180px;
        padding: 8px 11px;
        border-radius: 12px;
        background: var(--nf-chrome);
        box-shadow: var(--nf-shadow);
        font-size: 12px;
        pointer-events: none;
      }
      .nf-legend-bar {
        height: 8px;
        border-radius: 4px;
      }
      .nf-legend-range {
        display: flex;
        justify-content: space-between;
        color: var(--nf-muted);
        font-variant-numeric: tabular-nums;
      }
      .nf-legend-none {
        color: var(--nf-warm);
      }
      .nf-energy {
        position: absolute;
        left: 12px;
        top: calc(10px + var(--nf-top-reserve, 0px));
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        max-width: calc(100% - 24px);
        pointer-events: none;
      }
      .nf-energy-item {
        display: grid;
        padding: 5px 11px 6px;
        border-radius: 12px;
        background: var(--nf-chrome);
        border-left: 3px solid var(--nf-line);
        box-shadow: var(--nf-shadow);
        backdrop-filter: blur(6px);
        font-variant-numeric: tabular-nums;
      }
      .nf-energy-item span {
        font-size: 11px;
        color: var(--nf-muted);
      }
      .nf-energy-item b {
        font: 700 15px var(--nf-title-font);
      }
      .nf-energy-total {
        border-left-color: #6fd8ff;
      }
      .nf-energy-grid {
        border-left-color: var(--nf-accent);
      }
      .nf-energy-export,
      .nf-energy-solar {
        border-left-color: #ffc633;
      }
      .nf-energy-battery {
        border-left-color: #59ff8c;
      }
      .nf-flow-toggle {
        pointer-events: auto;
        cursor: pointer;
        border: 0;
        border-left: 3px solid var(--nf-line);
        color: inherit;
        text-align: left;
        font: inherit;
      }
      .nf-own-sensor {
        pointer-events: auto;
        cursor: pointer;
        border: 0;
        border-left: 3px solid var(--nf-accent);
        color: inherit;
        text-align: left;
        font: inherit;
        max-width: 220px;
      }
      .nf-own-sensor span,
      .nf-own-sensor b {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .nf-flow-toggle[aria-pressed="true"] {
        border-left-color: var(--nf-accent);
      }
      .nf-flow-toggle span {
        display: none;
      }
      .nf-flow-toggle b {
        opacity: 0.4;
        filter: grayscale(1);
      }
      .nf-flow-toggle[aria-pressed="true"] b {
        opacity: 1;
        filter: none;
      }
      .nf-energy-tariff {
        border-left-color: #b98cff;
      }
      /* narrow stages (portrait tablets, phones): the energy values scroll in one row */
      @container nf (max-width: 900px) {
        .nf-energy {
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          pointer-events: auto;
        }
        .nf-legend {
          bottom: auto;
          top: 62px;
        }
        .nf-has-alerts .nf-legend {
          top: 110px;
        }
      }
      /* a room sheet covers the lower half: the view's own controls step aside */
      @container nf ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .nf-panel-open :is(.nf-find-btn, .nf-find, .nf-thumbs, .nf-legend, .nf-stats, .nf-scenes) {
          display: none;
        }
      }
      @media (pointer: coarse) {
        .nf-find-close {
          width: 40px;
          height: 40px;
          right: 1px;
          bottom: 1px;
        }
        .nf-dev {
          padding: 6px;
        }
        .nf-pin {
          padding: 8px 12px;
        }
      }
      .nf-dev-full .nf-dev-text {
        display: inline;
      }
      .nf-dev-name:empty,
      .nf-no-device-names .nf-dev-name {
        display: none;
      }
      .nf-dev-name {
        position: absolute;
        top: calc(100% + 3px);
        left: 50%;
        transform: translateX(-50%);
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 6px;
        border-radius: 6px;
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.35;
        /* a fixed dark plate, so a fixed light text: the theme text colour can be dark (day themes, pins that are on) */
        color: #f2f5fb;
        background: rgba(10, 16, 32, 0.72);
        pointer-events: none;
      }
      .nf-dev-sel {
        outline: 2px solid var(--nf-accent);
        outline-offset: 2px;
      }
      .nf-dev-on {
        color: #2a1a00;
        border-color: transparent;
        background: var(--nf-glow, var(--nf-warm));
        box-shadow: 0 0 16px var(--nf-glow, var(--nf-warm));
      }
      .nf-dev-on .nf-dev-icon {
        background: color-mix(in srgb, var(--nf-text) 28%, transparent);
      }
      .nf-dev-on .nf-dev-text {
        color: #2a1a00;
      }
      .nf-dev-na {
        opacity: 0.45;
      }
      .nf-dev-dim {
        opacity: 0.35;
      }
      .nf-dev[hidden],
      .nf-pin[hidden] {
        display: none;
      }
      .nf-pin-active {
        background: var(--nf-accent);
        color: var(--nf-accent-text);
        border-color: transparent;
        box-shadow: var(--nf-shadow);
      }
      .nf-stats b {
        color: var(--nf-accent);
        font-weight: 700;
      }
      .nf-stats {
        padding: 4px 9px;
        border-radius: 8px;
        background: var(--nf-chrome);
        position: absolute;
        right: 10px;
        bottom: calc(8px + var(--nf-bottom-inset, 0px));
        font-size: 12px;
        color: var(--nf-muted);
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .nf-error {
        position: absolute;
        inset: auto 16px 16px;
        color: var(--nf-danger);
      }
    `]};customElements.get("nf-view3d")||customElements.define("nf-view3d",Ol);function Fe(i,e){return Math.abs(e)>=1e3?`${X(i,e/1e3,1)} kW`:`${Math.round(e)} W`}function Nl(i){return i.type==="tv_board"?i.h+.9:i.type==="tv_wall"||i.type==="kitchen_wall"?i.h+.25:i.h+.35}function mS(i,e){let t=e.attributes.percentage;return e.state==="on"&&typeof t=="number"?`${Math.round(t)} %`:ye(i,e)}var Up;function Hp(){let i=new URL("./nextfloor-editor.js?v=999451057897",new URL(import.meta.url)).href;return Up??=import(i),Up}var Vp=.25,$p=i=>Math.round(i*1e3)/1e3,Wp=(i,e,t)=>i.rooms.find(n=>n.points.length>=3&&$([e,t],n.points));function Bl(i,e,t,n,r){let o=Wp(i,e,t);if(!o)return[n,r];let s=(a,l)=>$([a,l],o.points);return s(n,r)?[n,r]:s(n,t)?[n,t]:s(e,r)?[e,r]:[e,t]}var zl=(i,e)=>Math.abs((i-e+540)%360-180);function Gp(i,e,t,n=Vp){let r=gS(i,e,t,n);return r&&{x:r.x,z:r.z,rotation:r.rotation}}function gS(i,e,t,n=Vp,r=td(i,t)){let o=Wp(i,e.x,e.z);if(!o)return null;let s=null;for(let a of r){if(a.bottom||a.roomLeft!==o.id&&a.roomRight!==o.id)continue;let l=Le(Y(a.b,a.a));if(l<.3)continue;let c=[(a.b[0]-a.a[0])/l,(a.b[1]-a.a[1])/l],u=ne(Y([e.x,e.z],a.a),c);if(u<0||u>l)continue;let d=[-c[1],c[0]],p=ne(Y([e.x,e.z],a.a),d),f=a.roomLeft===o.id&&(a.roomRight!==o.id||p>=0),h=f?d:[-d[0],-d[1]],_=(f?p:-p)-(f?a.left:a.right),g=Math.atan2(-h[0],h[1])*180/Math.PI,w=[{rotation:g,extent:e.d/2},{rotation:g+90,extent:e.w/2},{rotation:g-90,extent:e.w/2}].reduce((x,v)=>zl(e.rotation,v.rotation)<zl(e.rotation,x.rotation)?v:x);if(zl(e.rotation,w.rotation)>50)continue;let S=_-w.extent;Math.abs(S)>n||s&&Math.abs(S)>=Math.abs(s.gap)||(s={x:$p(e.x-h[0]*S),z:$p(e.z-h[1]*S),rotation:(Math.round(w.rotation)%360+360)%360,normal:h,gap:S})}return s&&{x:s.x,z:s.z,rotation:s.rotation,normal:s.normal}}function $o(i,e,t){let n=structuredClone(i);for(let r of n.floors){let o=r.furniture.find(s=>s.id===e);o&&t(o,r)}return n}function Vo(i,e,t){let n=structuredClone(i);for(let r of n.floors){let o=r.placements.find(s=>s.entity_id===e);o&&t(o,r)}return n}function qp(i,e){let t=structuredClone(i);for(let n of t.floors)n.furniture=n.furniture.filter(r=>r.id!==e);return t}function Kp(i,e){let t=structuredClone(i);for(let n of t.floors)n.placements=n.placements.filter(r=>r.entity_id!==e);return t}function Xp(i,e,t,n){return Vo(i,e,(r,o)=>{[r.x,r.z]=Bl(o,r.x,r.z,t,n)})}function Yp(i,e,t,n){return $o(i,e,(r,o)=>{[r.x,r.z]=Bl(o,r.x,r.z,t,n);let s=Gp(o,r,i.settings);s&&Object.assign(r,s)})}var Ul=(i,e)=>((i+e)%360+360)%360,Zp=i=>Number.parseFloat(i.replace(",",".")),ir=(i,e)=>Math.round(i*10**e)/10**e;function Hl(i){let{min:e,max:t,accepts:n=()=>!0}=i,r=o=>{let s=Zp(o.target.value);!Number.isFinite(s)||!n(s)||i.apply(t===void 0?s:Math.min(t,Math.max(e,s)))};return m`<label class="nf-size" title=${i.title}
    >${i.label}
    <input type="number" inputmode="decimal" step=${i.step} min=${e} max=${t??b} .value=${String(ir(i.value,2))} @change=${r} />
  </label>`}var Jp=(i,e)=>m`<button class="nf-chip" @click=${e}>${i.t("height_auto")}</button>`,jp=(i,e)=>m`<button class="nf-chip" @click=${()=>e(-i)}>↺ ${i}°</button><button class="nf-chip" @click=${()=>e(i)}>↻ ${i}°</button>`;function _S(i,e){let t=i.building.floors.find(s=>s.furniture.some(a=>a.id===e)),n=t?.furniture.find(s=>s.id===e);if(!t||!n)return b;let r=(s,a)=>Hl({label:i.t(a),title:i.t(`size_${s}`),value:n[s],step:.05,min:.05,accepts:l=>l>0,apply:l=>i.editFurniture(e,c=>c[s]=ir(l,3))}),o=Vc(n)?m`${Hl({label:"\u2195",title:i.t("mount_height"),value:n.mount_y??Se(t,n),step:.05,min:0,accepts:s=>s>=0,apply:s=>i.editFurniture(e,a=>a.mount_y=ir(s,3))})}
      ${n.mount_y!=null?Jp(i,()=>i.editFurniture(e,s=>s.mount_y=null)):b}`:b;return m`${r("w","size_short_w")}${r("d","size_short_d")}${r("h","size_short_h")} ${o}`}function bS(i,e){let t=i.building.floors.find(l=>l.placements.some(c=>c.entity_id===e)),n=t?.placements.find(l=>l.entity_id===e);if(!t||!n)return b;let r=V(e),o=(l,c,u)=>m`<select class="nf-size-select" title=${i.t(l)} @change=${d=>i.editDevice(e,p=>Object.assign(p,{mount:d.target.value,y:null}))}>
      ${c.map(([d,p])=>m`<option value=${d} ?selected=${d===u}>${p}</option>`)}
    </select>`,s=["ceiling","floor","table","wall"].map(l=>[l,i.t(`lamp_${l}`)]),a=r?Tn(r,Ze(t,n.x,n.z),r==="light"?n.mount??"ceiling":null):1;return m`${r==="light"?o("lamp_mount",s,n.mount??"ceiling"):b}
    ${Hl({label:i.t("size_short_h"),title:i.t("marker_height"),value:n.y??a,step:.05,min:0,accepts:l=>l>=0,apply:l=>i.editDevice(e,c=>c.y=ir(l,3))})}
    ${n.y!==null?Jp(i,()=>i.editDevice(e,l=>l.y=null)):b}`}function Qp(i,e,t){let n=i.t,r;if(e){let o=i.building.floors.flatMap(s=>s.furniture).find(s=>s.id===e)?.type;r=m`<span>${o?Ue(i.hass,o):""}</span>
      ${_S(i,e)} ${jp(45,s=>i.turnFurniture(e,s))}
      <button class="nf-chip" title=${n("furn_mirror_hint")} @click=${()=>i.editFurniture(e,s=>s.mirror=!s.mirror)}>⇋ ${n("furn_mirror")}</button>
      <button class="nf-chip nf-danger-chip" @click=${()=>i.removeFurniture(e)}>${n("delete")}</button>`}else t?r=m`<span>${G(i.hass,t)}</span>
      ${bS(i,t)} ${jp(45,o=>i.turnDevice(t,o))}
      <button class="nf-chip nf-danger-chip" @click=${()=>i.removeDevice(t)}>${n("delete")}</button>`:r=m`<span>${n("furnish_hint")}</span>`;return m`<div class="nf-furnish-bar">${r}<button class="nf-chip nf-chip-on" @click=${()=>i.finish()}>${n("done")}</button></div>`}var em=be`<svg class="nf-mark" viewBox="60 40 392 420" aria-hidden="true">
  <polygon points="106,150 256,66 406,150 256,234" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="12" stroke-dasharray="6 22" stroke-linecap="round"/>
  <polygon points="106,382 256,466 256,488 106,404" fill="#34507d"/><polygon points="406,382 256,466 256,488 406,404" fill="#2a4068"/><polygon points="106,382 256,298 406,382 256,466" fill="#5f7fb6"/>
  <polygon points="106,310 256,394 256,416 106,332" fill="#4a72b8"/><polygon points="406,310 256,394 256,416 406,332" fill="#3b5c98"/><polygon points="106,310 256,226 406,310 256,394" fill="#8ab6f5"/>
  <polygon points="106,238 256,322 256,344 106,260" fill="#2a74d8"/><polygon points="406,238 256,322 256,344 406,260" fill="#2161b8"/><polygon points="106,238 256,154 406,238 256,322" fill="#4fb6ff"/>
  <circle cx="256" cy="236" r="16" fill="#ffe08a"/>
</svg>`;var we=(i,e)=>({name:i,fallback:e,read:t=>e?t!=="0":t==="1",write:t=>t?"1":"0"}),Vt=(i,e,t)=>({name:i,fallback:t,read:n=>e.find(r=>r===n)??t,write:n=>n}),$l={explode:we("explode",!0),keepRoof:we("roof",!1),solidWalls:we("solid_walls",!1),quality:Vt("quality",["auto","low","high"],"auto"),stats:we("stats",!1),markers:Vt("markers",["none","important","all"],"important"),heat:Vt("heat",["none","temperature","humidity","co2","mould","comfort","power","sun","values","wifi"],"none"),theme:Vt("theme",co,"neon"),autoDay:Vt("auto_day",rn,"nordic"),autoNight:Vt("auto_night",rn,"warm_evening"),clock:Vt("clock",["none","top_left","top_right","bottom_left","bottom_right"],"none"),accent:{name:"accent",fallback:null,read:i=>/^#[0-9a-f]{6}$/i.test(i)?i:null,write:i=>i??""},floorStack:Vt("floor_stack",["dim","stacked","single"],"dim"),roomNames:we("room_names",!0),deviceNames:we("device_names",!0),sunShadows:we("sun_shadows",!0),clean:we("clean",!1),navWrap:we("nav_wrap",!1),weather:we("weather",!0),timeSlider:we("time_slider",!1),menuOpen:we("menu_open",!1),keepCamera:we("keep_camera",!1),readable:we("readable",!1),viewOnly:we("view_only",!1),plain:we("plain",!1),rightBack:we("right_back",!1),zoom:{name:"zoom",fallback:100,read:i=>/^\d{2,3}$/.test(i)?Math.min(250,Math.max(60,Number(i))):100,write:i=>String(Math.round(Math.min(250,Math.max(60,i))))},screenName:{name:"screen_name",fallback:"",read:i=>i.slice(0,60),write:i=>i.trim().slice(0,60)},announceMuted:we("announce_muted",!1),glassWalls:{name:"glass_walls",fallback:20,read:i=>/^\d{1,3}$/.test(i)?Math.min(100,Number(i)):20,write:i=>String(Math.round(Math.min(100,Math.max(0,i))))}};function tm(i=Go()){try{return i?.getItem("nextfloor.screen_name")?.trim()||null}catch{return null}}function nm(i=Go()){try{return i?.getItem("nextfloor.announce_muted")==="1"}catch{return!1}}function Go(){try{return localStorage}catch{return null}}var Wo=class{storage;constructor(e){this.storage=e}raw(e){try{return this.storage?.getItem(`nextfloor.${e}`)??null}catch{return null}}load(e=""){let t={};for(let n of Object.keys($l)){let r=$l[n],o=this.raw(r.name);t[n]=o===null?r.fallback:r.read(o)}return new URLSearchParams(e).has("nf_stats")&&(t.stats=!0),t}save(e,t){let n=$l[e];try{this.storage?.setItem(`nextfloor.${n.name}`,n.write(t))}catch{}}};var im=fe`
  .nf-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-left: 6px;
    border-radius: 50%;
    background: #ffb547;
    box-shadow: 0 0 8px #ffb547;
    vertical-align: middle;
  }
  :host {
    display: block;
    /* HA gives the custom panel's parent no explicit height, so 100% collapses. */
    /* minus the strip Home Assistant keeps free above the panel for the status bar; the strip it keeps free below
       (home indicator) the panel fills itself, so no empty bar is left under the 3D view (#175) */
    height: calc(100vh - var(--nf-host-pad, 0px));
    height: calc(100dvh - var(--nf-host-pad, 0px));
    margin-bottom: calc(-1 * var(--nf-host-bottom, 0px));
    background: var(--nf-bg);
  }
  .nf-app {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
  }
  .nf-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 14px 6px 4px;
    min-height: 56px;
    border-bottom: var(--app-header-border-bottom, 1px solid var(--nf-line));
    background: var(--app-header-background-color, var(--nf-chrome-solid));
    color: var(--app-header-text-color, var(--nf-text));
    flex-wrap: wrap;
    /* above the room bar, so a menu opened from the header (the screen's announcements) is not covered */
    position: relative;
    z-index: 30;
  }
  ha-menu-button {
    color: var(--app-header-text-color, var(--nf-text));
  }
  h1 {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 400;
    font-size: 20px;
    margin: 0 4px 0 8px;
    white-space: nowrap;
  }
  .nf-mark {
    width: 26px;
    height: 28px;
    color: var(--nf-accent);
  }
  .nf-notices {
    display: grid;
    gap: 6px;
    padding: 8px 14px 0;
  }
  .nf-notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid var(--nf-line);
    background: var(--nf-chrome-solid);
    font-size: 14px;
  }
  .nf-notice span {
    flex: 1;
    min-width: 200px;
  }
  .nf-notice-warn {
    border-color: color-mix(in srgb, var(--nf-warm) 60%, transparent);
    color: var(--nf-warm);
  }
  .nf-notice-error {
    border-color: color-mix(in srgb, var(--nf-danger) 60%, transparent);
    color: var(--nf-danger);
    word-break: break-word;
  }
  .nf-chip-on {
    background: var(--nf-accent);
    color: var(--nf-accent-text);
  }
  .nf-furnish-bar {
    position: absolute;
    left: 50%;
    bottom: 16px;
    transform: translateX(-50%);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    max-width: calc(100% - 24px);
    padding: 8px 10px 8px 16px;
    border-radius: 999px;
    background: var(--nf-chrome);
    box-shadow: var(--nf-shadow);
    font-size: 14px;
  }
  .nf-size-select {
    font: inherit;
    color: var(--nf-text);
    background: var(--nf-chrome-solid);
    border: 1px solid var(--nf-line);
    border-radius: 999px;
    padding: 4px 10px;
  }
  .nf-size {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: var(--nf-muted);
  }
  .nf-size input {
    width: 58px;
    padding: 5px 6px;
    border: 1px solid rgba(127, 127, 127, 0.35);
    border-radius: 8px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 13px;
  }
  .nf-danger-chip {
    color: var(--nf-danger);
  }
  .nf-grow {
    flex: 1;
  }
  .nf-save {
    font-size: 13px;
    color: var(--nf-muted);
  }
  .nf-view-opts {
    display: contents;
  }
  .nf-opts-btn {
    display: none;
  }
  /* phones: the view options fold behind ⚙ (one header row instead of three) */
  @media (max-width: 700px) {
    .nf-opts-btn {
      display: grid;
      place-items: center;
      order: 3;
      width: 36px;
      height: 36px;
      border: 1px solid var(--nf-line);
      border-radius: 10px;
      background: transparent;
      color: var(--nf-text);
      font-size: 17px;
      cursor: pointer;
    }
    .nf-opts-btn[aria-expanded="true"] {
      color: var(--nf-accent);
      border-color: var(--nf-accent);
    }
    .nf-view-opts {
      display: none;
    }
    .nf-view-opts.nf-opts-open {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      order: 5;
      width: 100%;
    }
    .nf-version {
      order: 4;
    }
    .nf-header .nf-grow {
      display: none;
    }
  }
  /* the installed version, at the far right of the header */
  .nf-version {
    margin-left: auto;
    font-size: 12px;
    color: var(--nf-muted);
    white-space: nowrap;
    opacity: 0.8;
  }
  .nf-save-error {
    color: var(--nf-danger);
  }
  .nf-body {
    flex: 1;
    min-height: 0;
  }
  /* the colour well beside the look: a small round swatch, the reset arrow next to it */
  .nf-accent-pick {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 4px;
  }
  .nf-clock-pick {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 4px 0 10px;
    font-size: 14px;
  }
  .nf-clock-pick select {
    border: 0;
    background: none;
    color: var(--nf-text);
    font: inherit;
    font-size: 13px;
    padding: 6px 2px;
    cursor: pointer;
  }
  .nf-clock-pick option {
    color: #111;
  }
  .nf-glass-pick {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0 10px;
    font-size: 13px;
  }
  .nf-glass-pick input {
    width: 80px;
    accent-color: var(--nf-accent);
  }
  .nf-screen-pick {
    position: relative;
    display: inline-flex;
    align-items: center;
  }
  .nf-screen-pick > summary {
    list-style: none;
    cursor: pointer;
    padding: 6px 10px;
    font-size: 14px;
  }
  .nf-screen-pick > summary::-webkit-details-marker {
    display: none;
  }
  .nf-screen-menu {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    z-index: 20;
    display: grid;
    gap: 10px;
    width: 260px;
    padding: 12px;
    border: 1px solid var(--nf-line);
    border-radius: 14px;
    background: var(--nf-chrome-solid);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  }
  .nf-screen-menu .nf-check {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--nf-text);
  }
  .nf-screen-hint {
    margin: 0;
    font-size: 12px;
    color: var(--nf-muted);
  }
  .nf-accent-pick input[type="color"] {
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid var(--nf-line);
    border-radius: 50%;
    background: none;
    cursor: pointer;
  }
  .nf-accent-pick input[type="color"]::-webkit-color-swatch-wrapper {
    padding: 2px;
  }
  .nf-accent-pick input[type="color"]::-webkit-color-swatch {
    border: none;
    border-radius: 50%;
  }
  .nf-accent-reset {
    border: none;
    background: none;
    color: var(--nf-muted);
    cursor: pointer;
    font-size: 14px;
    padding: 0 2px;
  }
  .nf-nav {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 14px;
    overflow-x: auto;
    scrollbar-width: none;
    flex: none;
  }
  /* a desktop shows a thin scrollbar while the pointer rests on the bar */
  @media (hover: hover) and (pointer: fine) {
    .nf-nav:hover {
      scrollbar-width: thin;
    }
  }
  /* wrapped: several lines, at most about three before the bar itself scrolls */
  .nf-nav-wrap {
    flex-wrap: wrap;
    overflow-x: visible;
    overflow-y: auto;
    max-height: 132px;
  }
  .nf-nav-floor {
    flex: none;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--nf-muted);
    margin-left: 6px;
  }
  .nf-nav-toggle {
    flex: none;
    margin-left: auto;
    position: sticky;
    right: 0;
    min-width: 34px;
    padding-left: 8px;
    padding-right: 8px;
  }
  .nf-nav .nf-chip {
    box-shadow: none;
    border: 1px solid var(--nf-line);
  }
  .nf-sep {
    flex: none;
    width: 1px;
    margin: 4px 4px;
    background: var(--nf-line);
  }
  .nf-stage-wrap {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    container-type: size;
    container-name: nf;
  }
  .nf-stage-wrap nf-view3d {
    flex: 1;
  }
  .nf-room-panel {
    position: absolute;
    top: 58px;
    right: 14px;
    bottom: 14px;
    width: min(360px, calc(100% - 28px));
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    pointer-events: none;
  }
  /* folded, the panel is only its title bar: on a wide stage it drops to the bottom edge, above the switches, instead of hanging in the picture */
  .nf-room-panel[folded] {
    justify-content: flex-end;
    bottom: 62px;
  }
  .nf-clean .nf-room-panel[folded] {
    bottom: 14px;
  }
  /* the switches sit at the bottom (as in the card), where they never meet the energy values or warnings */
  /* plus the system's bottom bar or home indicator: the companion apps draw the page under it (#175) */
  nf-view3d {
    --nf-bottom-inset: calc(52px + var(--nf-safe-bottom, env(safe-area-inset-bottom, 0px)));
  }
  .nf-clean nf-view3d {
    --nf-bottom-inset: var(--nf-safe-bottom, env(safe-area-inset-bottom, 0px));
  }
  .nf-furnish-bar {
    bottom: 68px;
  }
  /* small landscape tablets: the room panel gets a little more of the width, its rows stay easy to hit */
  @container nf ((min-width: 701px) and (max-width: 1180px)) {
    .nf-room-panel {
      width: min(420px, 44%);
    }
  }
  /* phones and portrait tablets: panel as a sheet at the bottom, the switches step aside */
  @container nf ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
    .nf-room-panel {
      top: auto;
      left: 8px;
      right: 8px;
      bottom: 8px;
      width: auto;
      height: 55%;
      justify-content: flex-end;
    }
    .nf-room-open .nf-overlay {
      display: none;
    }
  }
  .nf-overlay {
    position: absolute;
    right: 12px;
    bottom: 12px;
    /* room for the search button and the row beside it (eye, lock, walk, time travel) */
    left: 236px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    align-items: center;
    pointer-events: none;
  }
  .nf-overlay > * {
    pointer-events: auto;
  }
  /* phones: the bar only holds the switches button and "back", so it can span the bottom; the buttons of the view sit above it */
  @container nf (max-width: 700px) {
    .nf-overlay {
      left: 12px;
    }
    .nf-switches {
      left: 0;
      width: auto;
    }
  }
  /* the switches: a menu that opens upwards from the bar, over the stage, closed by a tap beside it or Escape */
  .nf-switches-veil {
    position: fixed;
    inset: 0;
    z-index: 4;
  }
  .nf-switches {
    position: absolute;
    right: 0;
    bottom: calc(100% + 8px);
    z-index: 5;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    width: min(520px, calc(100cqw - 24px));
    max-height: min(60vh, 420px);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 12px;
    border: 1px solid var(--nf-line);
    border-radius: 14px;
    background: var(--nf-chrome-solid);
    box-shadow: var(--nf-shadow);
  }
  .nf-switches .nf-seg {
    flex-wrap: wrap;
  }
  .nf-switches .nf-chip {
    box-shadow: none;
  }
  .nf-caret {
    font-size: 0.75em;
    opacity: 0.7;
  }
  .nf-quality button {
    padding: 5px 11px;
    min-height: 30px;
    font-size: 13px;
  }
  .nf-message,
  .nf-empty {
    padding: 32px 20px;
    color: var(--nf-muted);
    text-align: center;
  }
  .nf-empty {
    display: grid;
    justify-items: center;
    gap: 12px;
    margin: auto;
  }
  .nf-opts-btn,
  .nf-accent-reset {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .nf-opts-btn:active,
  .nf-accent-reset:active {
    transform: scale(0.96);
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-opts-btn:active,
    .nf-accent-reset:active {
      transform: none;
    }
  }
`;var rm=new WeakMap;function yS(i){let e=rm.get(i);return e||(e={...i,callService:async()=>{}},rm.set(i,e)),e}var gn=(i,e)=>e&&i?yS(i):i;var om=i=>{let e=parseFloat(i??"");return Number.isFinite(e)&&e>0?e:0};function sm(i){return{top:om(i?.paddingTop),bottom:om(i?.paddingBottom)}}var Vl=class extends Ae{static properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_mode:{state:!0},_editorReady:{state:!0},_floorId:{state:!0},_roomId:{state:!0},_low:{state:!0},_wallMode:{state:!0},_prefs:{state:!0},_furnish:{state:!0},_selFurniture:{state:!0},_selDevice:{state:!0},_optsOpen:{state:!0},_switchesOpen:{state:!0},_timeOfDay:{state:!0},_outside:{state:!0},_timeDrag:{state:!0},_floorUndo:{state:!0}};outsideMemo=null;floorUndoTimer;data=new En(this);store=new Wo(Go());constructor(){super(),this.narrow=!1,this._mode="view",this._editorReady=!!customElements.get("nf-editor"),this._floorId=null,this._roomId=null,this._low=!1,this._wallMode="auto",this._prefs=this.store.load(location.search),this._furnish=!1,this._selFurniture=null,this._selDevice=null,this._optsOpen=!1,this._switchesOpen=!1,this._timeOfDay=null,this._outside=!1,this._timeDrag=null,this._floorUndo=null}toggleTimeSlider(e){this.setPref("timeSlider",e),e||([this._timeOfDay,this._timeDrag]=[null,null])}sunState(){let e=this.hass?.config;return this._timeOfDay===null||e?.latitude===void 0||e.longitude===void 0?this.hass?.states["sun.sun"]?.state:Zt(xn(this._timeOfDay,e.time_zone),e.latitude,e.longitude).elevation>0?"above_horizon":"below_horizon"}renderTimeOfDay(){let e=this.t;if(this.hass?.config?.latitude===void 0)return b;let t=this._timeDrag??this._timeOfDay,n=o=>`${String(Math.floor(o)).padStart(2,"0")}:${String(Math.round(o%1*60)).padStart(2,"0")}`,r=()=>{let o=new Date;return Math.round((o.getHours()+o.getMinutes()/60)*4)/4};return m`<button class="nf-chip" aria-pressed=${t!==null} title=${e("time_of_day_hint")} @click=${()=>(this._timeDrag=null,this._timeOfDay=t===null?r():null)}>☀ ${t===null?e("time_of_day"):n(t)}</button>
      ${t!==null?m`<label class="nf-chip nf-time-slider"
            ><input type="range" min="0" max="23.75" step="0.25" .value=${String(t)} aria-label=${e("time_of_day")} @input=${o=>this._timeDrag=Number(o.target.value)}
            @change=${o=>(this._timeDrag=null,this._timeOfDay=Number(o.target.value))}
          /></label>`:b}`}t=(e,t)=>E(this.hass,e,t);setPref(e,t){this._prefs={...this._prefs,[e]:t},this.store.save(e,t)}themeKey="";willUpdate(e){this.toggleAttribute("readable",!!this._prefs?.readable),e.has("hass")&&this.hass&&(this.style.colorScheme=eo(this.hass),this.themeKey=Qr(this,this.hass,this.themeKey),this.data.setHass(this.hass));let t=this.data.building;t&&this._floorId&&!t.floors.some(n=>n.id===this._floorId)&&(this._floorId=null,this._roomId=null)}get isAdmin(){return this.hass?.user?.is_admin??!1}setMode(e){e!==this._mode&&(e==="view"&&this.data.flush(),this._mode=e)}openFloor(e){this._floorId=e,this._roomId=null,this._outside=!1}outsideIds(e){let t=this.outsideMemo;if(t&&t.building===e&&t.entities===this.hass.entities)return t.ids;let n=xi(this.hass,e.floors,e.settings.outside_hidden);return this.outsideMemo={building:e,entities:this.hass.entities,ids:n},n}openOutside(){let e=!this._outside;this.openFloor(null),this._outside=e}onRoomTap(e){let{floorId:t,roomId:n}=e.detail;if(n==="nf-outside")return this.openOutside();if((this.data.building?.floors.length??0)>1&&t&&this._floorId!==t)return this.openFloor(t);n&&(this._roomId=n===this._roomId?null:n,this._outside=!1)}furnishHost={hass:void 0,building:void 0,t:this.t,editFurniture:(e,t)=>this.applyEdit(n=>$o(n,e,t)),editDevice:(e,t)=>this.applyEdit(n=>Vo(n,e,t)),turnFurniture:(e,t)=>this.applyEdit(n=>$o(n,e,r=>r.rotation=Ul(r.rotation,t))),turnDevice:(e,t)=>this.applyEdit(n=>Vo(n,e,r=>r.rotation=Ul(r.rotation??0,t))),removeFurniture:e=>{this.applyEdit(t=>qp(t,e)),this._selFurniture=null},removeDevice:e=>{this.applyEdit(t=>Kp(t,e)),this._selDevice=null},finish:()=>{this._furnish=!1,this._selFurniture=null,this._selDevice=null}};saveMoods(e,t){this.applyEdit(n=>({...n,floors:n.floors.map(r=>({...r,rooms:r.rooms.map(o=>o.id===e?{...o,moods:t.length?t:void 0}:o)}))}))}applyEdit(e){let t=this.data.building;t&&this.data.edit(e(t))}view3d(){return this.renderRoot.querySelector("nf-view3d")}back(){this._outside?this._outside=!1:this._roomId?this._roomId=null:this._floorId&&(this.data.building?.floors.length??0)>1?this._floorId=null:this.view3d()?.resetView()}onKey=e=>{e.key!=="Escape"||this._mode!=="view"||(this._prefs.clean?this.setPref("clean",!1):this.back())};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey),window.addEventListener("resize",this.syncHostPad),this.syncHostPad()}syncHostPad=()=>{let e=this.parentElement,t=sm(e?getComputedStyle(e):null);this.style.setProperty("--nf-host-pad",`${t.top}px`),this.style.setProperty("--nf-host-bottom",`${t.bottom}px`),t.bottom>0?this.style.setProperty("--nf-safe-bottom",`${t.bottom}px`):this.style.removeProperty("--nf-safe-bottom")};disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("resize",this.syncHostPad)}render(){if(this.hass&&Br(this.hass,this))return b;let e=this.data.building,t=this._prefs.clean&&this._mode==="view",n=b;return e&&(this._mode==="editor"&&this.isAdmin?n=this.renderEditor(e):this._mode==="settings"&&this.isAdmin?n=this.renderSettingsPage(e):this._mode==="extensions"&&this.isAdmin?n=this.renderExtensions():n=this.renderView(e)),m`<div class="nf-app ${t?"nf-clean":""}" style=${this._prefs.accent?`--nf-accent:${this._prefs.accent}`:""}>
      ${t?b:m`${this.renderHeader(e)}${this.renderNotices()}`}
      ${this.data.error&&!e?m`<p class="nf-message">${this.t("load_error")}: ${this.data.error}</p>`:b}
      ${!e&&!this.data.error?m`<p class="nf-message">${this.t("loading")}</p>`:b}
      ${n}
    </div>`}choiceRow(e,t,n,r,o,s=b){return m`<div class="nf-seg nf-quality" role=${e?"group":b} aria-label=${e?this.t(e):b}>
      ${t.map(a=>m`<button aria-pressed=${n===a} title=${e==="markers"?this.t("markers"):b} @click=${()=>o(a)}>${r(a)}</button>`)}${s}
    </div>`}accentPicker(){let e=this._prefs.accent;return m`<label class="nf-accent-pick" title=${this.t("accent_hint")}>
      <input type="color" .value=${e??"#37e0ff"} aria-label=${this.t("accent")} @input=${t=>this.setPref("accent",t.target.value)} />
      ${e?m`<button class="nf-accent-reset" title=${this.t("accent_reset")} aria-label=${this.t("accent_reset")} @click=${()=>this.setPref("accent",null)}>↺</button>`:b}
    </label>`}renderViewOptions(){let e=this._prefs;return m`<button class="nf-opts-btn" aria-expanded=${this._optsOpen} title=${this.t("view_options")} aria-label=${this.t("view_options")} @click=${()=>this._optsOpen=!this._optsOpen}>⚙</button>
      <div class="nf-view-opts ${this._optsOpen?"nf-opts-open":""}">
        ${this.choiceRow("quality",["auto","low","high"],e.quality,t=>this.t(`quality_${t}`),t=>this.setPref("quality",t))}
        ${this.choiceRow("theme",co,e.theme,t=>this.t(`theme_${t}`),t=>this.setPref("theme",t),this.accentPicker())}
        ${e.theme==="auto"?m`<label class="nf-seg nf-clock-pick" title=${this.t("auto_day")}
                >☀
                <select aria-label=${this.t("auto_day")} @change=${t=>this.setPref("autoDay",t.target.value)}>
                  ${rn.map(t=>m`<option value=${t} ?selected=${e.autoDay===t}>${this.t(`theme_${t}`)}</option>`)}
                </select>
              </label>
              <label class="nf-seg nf-clock-pick" title=${this.t("auto_night")}
                >🌙
                <select aria-label=${this.t("auto_night")} @change=${t=>this.setPref("autoNight",t.target.value)}>
                  ${rn.map(t=>m`<option value=${t} ?selected=${e.autoNight===t}>${this.t(`theme_${t}`)}</option>`)}
                </select>
              </label>`:b}
        ${this.choiceRow("markers",["none","important","all"],e.markers,t=>this.t(`markers_${t}`),t=>this.setPref("markers",t))}
        <label class="nf-seg nf-clock-pick" title=${this.t("clock")}
          >🕒
          <select aria-label=${this.t("clock")} @change=${t=>this.setPref("clock",t.target.value)}>
            ${["none","top_left","top_right","bottom_left","bottom_right"].map(t=>m`<option value=${t} ?selected=${e.clock===t}>${this.t(`clock_${t}`)}</option>`)}
          </select>
        </label>
        <label class="nf-seg nf-glass-pick" title=${this.t("view_zoom_hint")}
          >🔍
          <input type="range" min="60" max="250" step="10" .value=${String(e.zoom)} aria-label=${this.t("view_zoom")} @change=${t=>this.setPref("zoom",Number(t.target.value))} />
        </label>
        <label class="nf-seg nf-glass-pick" title=${this.t("glass_walls_hint")}
          >${this.t("glass_walls")}
          <input type="range" min="0" max="100" step="5" .value=${String(e.glassWalls)} aria-label=${this.t("glass_walls")} @input=${t=>this.setPref("glassWalls",Number(t.target.value))} />
        </label>
        <details class="nf-seg nf-screen-pick">
          <summary title=${this.t(e.announceMuted?"announce_muted":"announce_on")} aria-label=${this.t(e.announceMuted?"announce_muted":"announce_on")}>${e.announceMuted?"\u{1F507}":"\u{1F4E2}"}</summary>
          <div class="nf-screen-menu">
            <label class="nf-check"><input type="checkbox" .checked=${!e.announceMuted} @change=${t=>this.setPref("announceMuted",!t.target.checked)} /> ${this.t("announce_on")}</label>
            <label class="nf-field"
              >${this.t("screen_name")}
              <input type="text" maxlength="60" .value=${e.screenName} @change=${t=>this.setPref("screenName",t.target.value.trim())} />
            </label>
            <p class="nf-screen-hint">${this.t("screen_name_hint")}</p>
          </div>
        </details>
        <div class="nf-seg nf-quality">
          <button aria-pressed=${e.timeSlider} title=${this.t("time_of_day_hint")} @click=${()=>this.toggleTimeSlider(!e.timeSlider)}>☀ ${this.t("time_of_day")}</button>
          <button aria-pressed=${e.menuOpen} title=${this.t("menu_open_hint")} @click=${()=>this.setPref("menuOpen",!e.menuOpen)}>★ ${this.t("menu_open")}</button>
          <button aria-pressed=${e.keepCamera} title=${this.t("keep_camera_hint")} @click=${()=>this.setPref("keepCamera",!e.keepCamera)}>🎥 ${this.t("keep_camera")}</button>
          <button title=${this.t("stl_hint")} @click=${()=>this.renderRoot.querySelector("nf-view3d")?.downloadStl?.()}>⬇ ${this.t("stl")}</button>
          <button aria-pressed=${e.rightBack} title=${this.t("right_back_hint")} @click=${()=>this.setPref("rightBack",!e.rightBack)}>${this.t("right_back")}</button>
          <button aria-pressed=${e.plain} title=${this.t("plain_hint")} @click=${()=>this.setPref("plain",!e.plain)}>▭ ${this.t("plain")}</button>
          <button aria-pressed=${e.readable} title=${this.t("readable_hint")} @click=${()=>this.setPref("readable",!e.readable)}>Aa ${this.t("readable")}</button>
          <button aria-pressed=${e.viewOnly} title=${this.t("view_only_hint")} @click=${()=>this.setPref("viewOnly",!e.viewOnly)}>👁 ${this.t("view_only")}</button>
          <button aria-pressed=${e.stats} title=${this.t("fps_title")} @click=${()=>this.setPref("stats",!e.stats)}>${this.t("fps")}</button>
        </div>
      </div>`}renderHeader(e){let t=this.data.saveState,n=(o,s,a="")=>m`<button role="tab" class=${a} aria-pressed=${this._mode===o} @click=${()=>this.setMode(o)}>${s}</button>`,r=t==="saving"?"saving":t==="saved"?"saved":"save_error";return m`<header class="nf-header">
      <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
      <h1>${em}NextFloor</h1>
      ${this.isAdmin?m`<div class="nf-seg" role="tablist">${n("view",this.t("view"))}${n("editor",this.t("editor"))}${n("settings",`\u2699 ${this.t("settings")}`)}${n("extensions",`\u2726 ${this.t("ext_tab")}`,"nf-tab-ext")}</div>`:b}
      <span class="nf-grow"></span>
      ${this._mode==="view"&&e?.floors.some(o=>o.rooms.length)?this.renderViewOptions():b}
      ${this._mode==="view"&&e?m`<button class="nf-opts-btn" title=${this.t("controls_hide")} aria-label=${this.t("controls_hide")} @click=${()=>this.setPref("clean",!0)}>🖥️</button>`:b}
      ${this._mode==="editor"&&t!=="idle"?m`<span class="nf-save nf-save-${t}">${this.t(r)}</span>`:b}
      <span class="nf-version" title=${this.t("version_hint",{backend:this.data.backendVersion??"?"})}>v${this.data.frontendVersion}</span>
    </header>`}renderNotices(){let e=this.data,t=[];if(e.needsRestart&&t.push(e.versionGap==="frontend"?m`<div class="nf-notice nf-notice-warn">
              ${this.t("needs_reload",{frontend:e.frontendVersion,backend:e.backendVersion??"?"})}
              <button class="nf-btn" @click=${()=>location.reload()}>${this.t("reload_page")}</button>
            </div>`:m`<div class="nf-notice nf-notice-warn">${e.backendVersion?this.t("needs_restart",{version:e.backendVersion,frontend:e.frontendVersion}):this.t("needs_restart_old")}</div>`),e.saveState==="error"&&e.saveError&&t.push(m`<div class="nf-notice nf-notice-error">${this.t("save_failed_detail",{error:e.saveError})}</div>`),e.draft&&this.isAdmin){let n=new Date(e.draft.savedAt).toLocaleString(this.hass?.language);t.push(m`<div class="nf-notice">
        <span>${this.t("draft_found",{time:n})}</span>
        <button class="nf-btn nf-primary" @click=${()=>e.restoreDraft()}>${this.t("draft_restore")}</button>
        <button class="nf-btn" @click=${()=>e.discardDraft()}>${this.t("draft_discard")}</button>
      </div>`)}return t.length>0?m`<div class="nf-notices">${t}</div>`:b}whenEditorLoaded(e){return this._editorReady?e():(Hp().then(()=>this._editorReady=!0,t=>this.data.error=String(t)),m`<div class="nf-empty"><p>${this.t("loading")}</p></div>`)}renderSettingsPage(e){return this.whenEditorLoaded(()=>m`<nf-settings
        class="nf-body"
        .hass=${this.hass}
        .building=${e}
        @plan-changed=${t=>this.applyEdit(()=>t.detail)}
      ></nf-settings>`)}renderExtensions(){return this.whenEditorLoaded(()=>m`<nf-extensions class="nf-body" .hass=${this.hass} .packs=${this.data.packs} .plugins=${this.data.building?.settings.plugins??[]}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @plugins-changed=${e=>this.applyEdit(t=>({...t,settings:{...t.settings,plugins:e.detail}}))}></nf-extensions>`)}renderEditor(e){return this.whenEditorLoaded(()=>m`<nf-editor
        class="nf-body"
        .hass=${this.hass}
        .building=${e}
        .narrow=${this.narrow}
        .packs=${this.data.packs}
        .loadCardEditor=${ur}
        @packs-changed=${()=>{this.data.reloadPacks()}}
        @building-changed=${t=>this.data.edit(t.detail.building)}
      ></nf-editor>`)}onNavWheel=e=>{if(this._prefs.navWrap||!e.deltaY||e.deltaX)return;let t=e.currentTarget;t.scrollWidth<=t.clientWidth||(t.scrollLeft+=e.deltaY,e.preventDefault())};allOffChip(e){let t=this._floorId?e.floors.find(r=>r.id===this._floorId):e.floors.length===1?e.floors[0]:void 0;if(!t||!this.hass)return b;if(this._floorUndo){let r=this._floorUndo;return m`<button class="nf-chip" aria-pressed="true" @click=${()=>{for(let o of r)this.hass.callService(o.domain,o.service,o.data);this._floorUndo=null,clearTimeout(this.floorUndoTimer)}}>↶ ${this.t("all_off_undo")}</button>`}let n=Ri(Dd(t).map(r=>this.hass.states[r]));return n.count<2?b:m`<button class="nf-chip" title=${this.t("all_off_floor",{floor:t.name,n:n.count})} @click=${()=>{for(let r of n.off)this.hass.callService(r.domain,r.service,r.data);this._floorUndo=n.undo,clearTimeout(this.floorUndoTimer),this.floorUndoTimer=setTimeout(()=>this._floorUndo=null,1e4)}}>⏻ ${n.count}</button>`}renderNav(e){let t=e.floors.filter(c=>!this._floorId||c.id===this._floorId),n=e.floors.length>1,r=this._prefs.navWrap,o=this.outsideIds(e).length?m`<button class="nf-chip" aria-pressed=${this._outside} title=${this.t("outside_area_hint")} @click=${()=>this.openOutside()}>🌳 ${this.t("outside_area")}</button>`:b,s=n?m`<button class="nf-chip" aria-pressed=${this._floorId===null} @click=${()=>this.openFloor(null)}>${this.t("all_floors")}</button>
          ${[...e.floors].reverse().map(c=>m`<button class="nf-chip" aria-pressed=${c.id===this._floorId} @click=${()=>this.openFloor(c.id)}>${c.name}</button>`)}
          ${o} ${this.allOffChip(e)}
          <span class="nf-sep"></span>`:m`${o} ${this.allOffChip(e)}`,a=t.flatMap(c=>[t.length>1&&c.rooms.some(u=>u.name.trim())?m`<span class="nf-nav-floor">${c.name}</span>`:b,...c.rooms.filter(u=>u.name.trim()).map(u=>m`<button
          class="nf-chip nf-room-chip"
          aria-pressed=${u.id===this._roomId}
          @click=${()=>{n&&(this._floorId=c.id),this._roomId=u.id===this._roomId?null:u.id,this._outside=!1}}
        >
          ${u.name}
        </button>`)]),l=this.t(r?"nav_row":"nav_wrap");return m`<nav class="nf-nav ${r?"nf-nav-wrap":""}" @wheel=${this.onNavWheel}>
      ${s}${a}
      <button class="nf-chip nf-nav-toggle" title=${l} aria-label=${l} aria-pressed=${r} @click=${()=>this.setPref("navWrap",!r)}>${r?"\u2194":"\u2261"}</button>
    </nav>`}toggleChip(e,t,n){return m`<button class="nf-chip" aria-pressed=${this._prefs[e]} title=${n?this.t(n):b} @click=${()=>this.setPref(e,!this._prefs[e])}>${this.t(t)}</button>`}renderOverlay(e){let t=this._prefs,n=this.t,r=(u,d)=>m`<div class="nf-seg">${[u,d].map(([p,f,h])=>m`<button aria-pressed=${p} @click=${f}>${h}</button>`)}</div>`,o=["none","temperature","humidity","co2","mould","comfort","power","sun","values","wifi"],s=["dim","stacked","single"],a=e.floors.length>1,l=this._roomId||this._floorId&&a?m`<button class="nf-chip" @click=${()=>this.back()}>${n("back")}</button>`:b,c=m`<button class="nf-chip" aria-haspopup="true" aria-expanded=${this._switchesOpen} @click=${()=>this._switchesOpen=!this._switchesOpen}>☰ ${n("bars_unfold")} <span class="nf-caret">${this._switchesOpen?"\u25BE":"\u25B4"}</span></button>`;return this._switchesOpen?m`<div class="nf-overlay">
      <div class="nf-switches-veil" @click=${()=>this._switchesOpen=!1}></div>
      <div class="nf-switches" role="group" aria-label=${n("bars_unfold")} @keydown=${u=>u.key==="Escape"&&(this._switchesOpen=!1)}>
      <div class="nf-seg">
        ${["auto","cut","slope"].map(u=>m`<button aria-pressed=${this._wallMode===u} title=${u==="slope"?n("walls_slope_hint"):b} @click=${()=>this._wallMode=u}>${n(`walls_${u}`)}</button>`)}
      </div>
      <div class="nf-seg"><button aria-pressed=${t.solidWalls} title=${n("walls_solid_hint")} @click=${()=>this.setPref("solidWalls",!t.solidWalls)}>${n("walls_solid")}</button></div>
      ${a&&!this._floorId?r([t.explode,()=>this.setPref("explode",!0),n("floors_apart")],[!t.explode,()=>this.setPref("explode",!1),n("floors_stacked")]):b}
      ${!this._floorId&&e.settings.roof.type!=="none"?m`<div class="nf-seg"><button aria-pressed=${t.keepRoof} title=${n("roof_keep_hint")} @click=${()=>this.setPref("keepRoof",!t.keepRoof)}>${n("roof_keep")}</button></div>`:b}
      ${a&&this._floorId?m`<div class="nf-seg" role="group" aria-label=${n("card_floor_stack")}>
            ${s.map(u=>m`<button aria-pressed=${t.floorStack===u} @click=${()=>this.setPref("floorStack",u)}>${n(`floor_stack_short_${u}`)}</button>`)}
          </div>`:b}
      <div class="nf-seg" role="group" aria-label=${n("heatmap")}>
        ${o.map(u=>m`<button aria-pressed=${t.heat===u} @click=${()=>this.setPref("heat",u)}>${n(u==="none"?"heat_off":`heat_short_${u}`)}</button>`)}
      </div>
      ${this.toggleChip("roomNames","room_names_short")}
      ${this.toggleChip("deviceNames","device_names_short")}
     
      ${this.toggleChip("weather","weather_short","weather_hint")}
      ${t.theme==="real"||t.theme==="auto"?this.toggleChip("sunShadows","sun_shadows_short","sun_shadows_hint"):b}
      ${t.timeSlider?this.renderTimeOfDay():b}
      </div>
      ${c}${l}
    </div>`:m`<div class="nf-overlay">${c}${l}</div>`}renderView(e){if(!e.floors.some(r=>r.rooms.length))return m`<div class="nf-empty">
        <p>${this.t(this.isAdmin?e.floors.length?"no_rooms_admin":"no_building_admin":"no_building")}</p>
        ${this.isAdmin?m`<button class="nf-btn nf-primary" @click=${()=>this.setMode("editor")}>${this.t("open_editor")}</button>`:b}
      </div>`;let t=this._prefs,n=e.floors.flatMap(r=>r.rooms).find(r=>r.id===this._roomId)??null;return this.furnishHost.hass=this.hass,this.furnishHost.building=e,m`
      ${t.clean&&!e.settings.tablet_ui?.show_nav_in_kiosk?b:this.renderNav(e)}
      <div class="nf-stage-wrap ${this._roomId?"nf-room-open":""}">
        <nf-view3d
          class="nf-body"
          .hass=${gn(this.hass,t.viewOnly)}
          .building=${e}
          .packs=${this.data.packs}
          .floorStack=${t.floorStack}
          .roomLabels=${t.roomNames}
          .deviceLabels=${t.deviceNames}
          .clean=${t.clean}
          .cleanButton=${!0}
          @clean-toggle=${()=>this.setPref("clean",!t.clean)}
          .weather=${t.weather}
          .panelOpen=${!!this._roomId||this._outside}
          .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
          .roomId=${this._roomId}
          .outsideOpen=${this._outside}
          .wallMode=${this._wallMode}
          .solidWalls=${t.solidWalls}
          .explode=${t.explode}
          .keepRoof=${t.keepRoof}
          .markerMode=${t.markers}
          .heatMode=${t.heat}
          .theme=${uo(t.theme,this.sunState(),t.autoDay,t.autoNight)}
          .timeOfDay=${this._timeOfDay}
          .clock=${t.clock==="none"?null:t.clock}
          .announcements=${!t.announceMuted}
          .glassWalls=${t.glassWalls}
          .screenName=${t.screenName||null}
          .lockButton=${!0}
          .walkButton=${!0}
          .travelButton=${!0}
          .accent=${t.accent}
          .centralOpen=${t.menuOpen}
          @nf-central-dismiss=${()=>this.setPref("menuOpen",!1)}
          .keepCamera=${t.keepCamera}
          .sunShadows=${t.sunShadows}
          .plain=${t.plain}
          .rightBack=${t.rightBack}
          .readable=${t.readable}
          .zoom=${t.zoom/100}
          ?furnish=${this._furnish}
          .selectedFurniture=${this._selFurniture}
          @furniture-select=${r=>this._selFurniture=r.detail.id}
          @furniture-move=${r=>this.applyEdit(o=>Yp(o,r.detail.id,r.detail.x,r.detail.z))}
          @device-select=${r=>this._selDevice=r.detail.id}
          @device-move=${r=>this.applyEdit(o=>Xp(o,r.detail.id,r.detail.x,r.detail.z))}
          .quality=${t.quality}
          ?showStats=${t.stats}
          @room-tap=${this.onRoomTap}
            @floor-tap=${r=>this.openFloor(r.detail.floorId)}
          @back=${()=>this.back()}
          @low-change=${r=>{this._low=r.detail,this.toggleAttribute("low",r.detail)}}
        ></nf-view3d>
        ${n?m`<nf-room-panel
              ?low=${this._low}
            .building=${this.data.building??null}
              class="nf-room-panel"
              .hass=${gn(this.hass,t.viewOnly)}
              .room=${n}
              .floor=${e.floors.find(r=>r.rooms.some(o=>o.id===this._roomId))??null}
              .confirmEntities=${en(this.hass,e.floors)}
              .phrases=${e.settings.announce_phrases??null}
              .rooms=${e.floors.flatMap(r=>r.rooms)}
              @mood-change=${r=>this.saveMoods(r.detail.roomId,r.detail.moods)}
              @close=${()=>this._roomId=null}
            ></nf-room-panel>`:this._outside?m`<nf-room-panel
                ?low=${this._low}
            .building=${this.data.building??null}
                class="nf-room-panel"
                .hass=${gn(this.hass,t.viewOnly)}
                .room=${null}
                .outside=${this.outsideIds(e)}
                .confirmEntities=${en(this.hass,e.floors)}
                .phrases=${e.settings.announce_phrases??null}
                @close=${()=>this._outside=!1}
              ></nf-room-panel>`:b}
        ${t.clean?b:this.renderOverlay(e)}
        ${this._furnish?Qp(this.furnishHost,this._selFurniture,this._selDevice):b}
      </div>
    `}static styles=[at,Lt,im,Jr]};customElements.get("nextfloor-panel")||customElements.define("nextfloor-panel",Vl);var vS=/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/,am=(i,e)=>Number(i)*60+Number(e);function rr(i,e,t=new Date){if(!i||i==="off")return!1;if(i==="sun")return e?.states["sun.sun"]?.state==="below_horizon";let n=vS.exec(i.trim());if(!n)return!1;let r=am(n[1],n[2]),o=am(n[3],n[4]),s=t.getHours()*60+t.getMinutes();return r>o?s>=r||s<o:s>=r&&s<o}var qo=class{host;cleanTimer;idleTimer;nightTimer;constructor(e){this.host=e}armClean(e=!1){clearTimeout(this.cleanTimer);let t=this.host.config()?.controls_hide_after??0;t>0&&(e&&this.host.isClean()&&this.host.setClean(!1),this.cleanTimer=setTimeout(()=>this.host.setClean(!0),t*1e3))}stopClean(){clearTimeout(this.cleanTimer)}armIdle(){clearTimeout(this.idleTimer);let e=this.host.config()?.idle_return??0;e>0&&(this.idleTimer=setTimeout(()=>this.host.goHome(),e*1e3))}touched(){this.host.isOrbit()&&this.host.setOrbit(!1),this.armIdle(),this.armClean(!0)}start(){this.armIdle(),this.nightTimer=setInterval(()=>this.host.setNight(rr(this.host.config()?.night,this.host.hass())),6e4)}stop(){clearTimeout(this.cleanTimer),clearTimeout(this.idleTimer),clearInterval(this.nightTimer)}};function lm(i,e){return i?i.floors.filter(t=>e===null||t.id===e).map(t=>({floorId:t.id,floorName:t.name,rooms:t.rooms.filter(n=>(n.name??"").trim()).map(n=>({id:n.id,name:n.name,floorId:t.id}))})).filter(t=>t.rooms.length>0):[]}var cm=fe`
  ha-card {
    overflow: hidden;
    background: var(--nf-bg);
    height: 100%;
  }
  /* night (kiosk): the whole card dimmed */
  ha-card.nf-night .nf-card-body {
    filter: brightness(0.55);
  }
  .nf-card-body {
    position: relative;
    display: flex;
    height: 100%;
    container-type: size;
    container-name: nf;
  }
  nf-view3d {
    flex: 1;
  }
  .nf-card-msg {
    margin: auto;
    color: var(--nf-muted);
    padding: 16px;
    text-align: center;
  }
  /* the room buttons: a row along the top, clear of the toggles at the left and the corner buttons at the right */
  .nf-card-rooms {
    position: absolute;
    top: 8px;
    left: 56px;
    right: 56px;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }
  /* with the room's side panel open the row ends where the panel starts */
  @container nf (min-width: 700px) {
    .nf-card-rooms-beside {
      right: 372px;
    }
  }
  .nf-card-rooms::-webkit-scrollbar {
    display: none;
  }
  .nf-card-rooms button {
    flex: none;
  }
  .nf-card-rooms-floor {
    flex: none;
    color: var(--nf-soft);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-left: 6px;
  }
  .nf-card-controls {
    position: absolute;
    left: 60px;
    right: 10px;
    bottom: 10px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    pointer-events: none;
  }
  .nf-card-controls > * {
    pointer-events: auto;
  }
  /* full screen without the Fullscreen API (iPhone): the card covers the visible screen itself */
  ha-card.nf-pseudo-full {
    position: fixed;
    inset: 0;
    z-index: 9999;
    border-radius: 0;
    margin: 0;
  }
  ha-card.nf-pseudo-full .nf-card-full {
    top: calc(10px + env(safe-area-inset-top, 0px));
  }
  .nf-card-full {
    position: absolute;
    right: 10px;
    top: 10px;
    width: 38px;
    height: 38px;
    border: 0;
    border-radius: 12px;
    background: var(--nf-chrome);
    color: var(--nf-text);
    box-shadow: var(--nf-shadow);
    font-size: 18px;
    cursor: pointer;
  }
  .nf-card-dash {
    width: auto;
    min-width: 38px;
    padding: 0 12px;
    font-size: 14px;
    font-weight: 600;
  }
  .nf-card-dash-2 {
    right: 56px;
  }
  .nf-card-panel {
    position: absolute;
    top: 10px;
    right: 10px;
    bottom: 10px;
    width: min(340px, calc(100% - 20px));
    display: flex;
    flex-direction: column;
    pointer-events: none;
  }
  /* folded, only the title bar is left: it drops to the bottom edge instead of hanging in the picture */
  .nf-card-panel[folded] {
    justify-content: flex-end;
  }
  /* phones and portrait tablets: the room panel becomes a sheet at the bottom */
  @container nf ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
    .nf-card-panel {
      top: auto;
      left: 8px;
      right: 8px;
      bottom: 8px;
      width: auto;
      height: 55%;
      justify-content: flex-end;
    }
  }
  .nf-card-full {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .nf-card-full:active {
    transform: scale(0.96);
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-card-full:active {
      transform: none;
    }
  }
`;function Wl(i,e){let t=i.template,n=t?e?.[t]:void 0;if(!n)return i;let{type:r,template:o,...s}=n;return{...s,...i}}function um(i,e){let t=new Set(e),n=[];for(let o of i.floors){let s=o.rooms.filter(c=>t.has(c.id));if(!s.length)continue;let a=(c,u)=>s.some(d=>d.points.length>=3&&$([c,u],d.points)),l=new Set(s.map(c=>c.id));n.push({...o,rooms:s,openings:o.openings.filter(c=>l.has(c.room_id)),furniture:o.furniture.filter(c=>a(c.x,c.z)),placements:o.placements.filter(c=>a(c.x,c.z)),walls:(o.walls??[]).filter(c=>a((c.a[0]+c.b[0])/2,(c.a[1]+c.b[1])/2)),outdoor:[]})}let r={...i.settings.roof,type:"none",sections:[],solar:[]};return{...i,floors:n,settings:{...i.settings,roof:r}}}var Et="nf-outside",Gl=class extends Ae{static properties={hass:{attribute:!1},_config:{state:!0},_roomId:{state:!0},_floorId:{state:!0},_walls:{state:!0},_heat:{state:!0},_explode:{state:!0},_fullscreen:{state:!0},_pseudoFull:{state:!0},_clean:{state:!0},_low:{state:!0},_night:{state:!0},_orbit:{state:!0}};_own=null;templatesSeen;roomApplied=!1;data=new En(this);kiosk=new qo({config:()=>this._config,hass:()=>this.hass,setClean:e=>this._clean=e,isClean:()=>this._clean,setOrbit:e=>this._orbit=e,isOrbit:()=>this._orbit,setNight:e=>this._night=e,goHome:()=>this.returnHome()});constructor(){super(),this._roomId=null,this._floorId=void 0,this._walls=null,this._heat=null,this._explode=null,this._fullscreen=!1,this._pseudoFull=!1,this._clean=!1,this._low=!1,this._night=!1,this._orbit=!1}view3d(){return this.shadowRoot?.querySelector("nf-view3d")}returnHome(){this._roomId=this._config?.room??null,this._floorId=void 0,this.view3d()?.resetView(),this._config?.idle_orbit&&(this._orbit=!0)}openDashboard(e){history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0,detail:{replace:!1}}))}onFullscreen=()=>{if(this._pseudoFull)return;let e=document.fullscreenElement;this._fullscreen=!!e&&(e===this||this.shadowRoot?.contains(e)===!0||this.shadowRoot?.fullscreenElement!=null)};connectedCallback(){super.connectedCallback(),document.addEventListener("fullscreenchange",this.onFullscreen),this.kiosk.start()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("fullscreenchange",this.onFullscreen),this.kiosk.stop()}toggleFullscreen(){if(this._pseudoFull){this._pseudoFull=!1,this._fullscreen=!1;return}if(document.fullscreenElement){document.exitFullscreen();return}let e=this.shadowRoot?.querySelector("ha-card");e&&typeof e.requestFullscreen=="function"?e.requestFullscreen():(this._pseudoFull=!0,this._fullscreen=!0)}static async getConfigElement(){return await ur(),document.createElement("nextfloor-card-editor")}static getStubConfig(){return{type:"custom:nextfloor-card"}}setConfig(e){if(e.height!==void 0&&!(e.height>100))throw new Error("height must be a number of pixels above 100");this._own=e,this._config=Wl(e,this.data.building?.settings.card_templates),this._floorId=void 0,this._walls=null,this._heat=null,this._explode=null,this._orbit=!1,this._night=rr(e.night,this.hass),this._clean=e.controls_hidden===!0,this.kiosk.armClean(),this.kiosk.armIdle()}getCardSize(){return Math.ceil((this._config?.height??420)/50)}getGridOptions(){return{columns:"full",rows:this._config?.fill?12:Math.ceil((this._config?.height??420)/56),min_rows:4}}themeKey="";willUpdate(e){let t=this.data.building?.settings.card_templates;if(this._own?.template&&t!==this.templatesSeen&&(this.templatesSeen=t,this._config=Wl(this._own,t)),this.toggleAttribute("readable",this._config?.readable===!0),this.style.setProperty("--nf-top-reserve",this._config?.room_buttons&&!this._clean&&this.plan()?"46px":"0px"),e.has("hass")&&(this.style.colorScheme=eo(this.hass),this.themeKey=Qr(this,this.hass,this.themeKey)),!e.has("hass")||!this.hass)return;this.data.setHass(this.hass);let n=rr(this._config?.night,this.hass);n!==this._night&&(this._night=n)}get canSwitch(){return!this._config?.floor||this.thumbs}get thumbs(){return this._config?.floor_thumbs??!this._config?.floor}back(){this._roomId?this._roomId=null:this.canSwitch&&(this._floorId=null)}roomsMemo=null;plan(){let e=this.data.building??null,t=this._config?.rooms;if(!e||!t?.length)return e;let n=t.join(",");return(!this.roomsMemo||this.roomsMemo.source!==e||this.roomsMemo.ids!==n)&&(this.roomsMemo={source:e,ids:n,result:um(e,t)}),this.roomsMemo.result}t=e=>E(this.hass,e);stage(){let e=this.plan(),t=this._config,n=this._floorId===void 0?t?.floor??null:this._floorId,r=e&&e.floors.length===1?e.floors[0].id:e?.floors.some(a=>a.id===n)?n:null,o=!!this._roomId&&t?.room_panel!==!1,s=!!this._roomId&&t?.room_panel===!1||!this.thumbs&&this.canSwitch&&!this._roomId&&!!r&&(e?.floors.length??0)>1;return{floorId:r,walls:this._walls??t?.walls??"auto",heat:this._heat??t?.heatmap??"none",explode:this._explode??t?.explode??!0,canGoBack:s,showBar:!!e&&!this._clean&&(s||!!t?.controls&&!o)}}shows(e){let t=this._config?.controls;return t===!0||Array.isArray(t)&&t.includes(e)}renderBar(e){let t=this.plan(),n=this.t,r=["temperature","humidity","co2"].filter(s=>this.shows(s)),o=(s,a)=>m`<div class="nf-seg" role=${s?"group":b} aria-label=${s??b}>${a.map(([l,c,u])=>m`<button aria-pressed=${l} @click=${c}>${u}</button>`)}</div>`;return m`<div class="nf-card-controls">
      ${e.canGoBack?m`<button class="nf-chip" @click=${()=>this.back()}>${n("back")}</button>`:b}
      ${this.shows("walls")?o(void 0,[[e.walls==="auto",()=>this._walls="auto",n("walls_auto")],[e.walls==="cut",()=>this._walls="cut",n("walls_cut")],[e.walls==="slope",()=>this._walls="slope",n("walls_slope")]]):b}
      ${this.shows("floors")&&t.floors.length>1&&!e.floorId?o(void 0,[[e.explode,()=>this._explode=!0,n("floors_apart")],[!e.explode,()=>this._explode=!1,n("floors_stacked")]]):b}
      ${r.length>0?o(n("heatmap"),["none",...r].map(s=>[e.heat===s,()=>this._heat=s,n(s==="none"?"heat_off":`heat_short_${s}`)])):b}
    </div>`}renderRoomButtons(e){let t=this.plan();if(!this._config?.room_buttons||!t||this._clean)return b;let n=lm(t,e.floorId);if(!n.length)return b;let r=n.length>1,o=(l,c)=>{this.canSwitch&&l!==e.floorId&&(this._floorId=l),this._roomId=c===this._roomId?null:c},s=xi(this.hass,t.floors).length>0,a=()=>{this.canSwitch&&(this._floorId=null),this._roomId=this._roomId===Et?null:Et};return m`<div class="nf-card-rooms ${this._roomId&&this._config?.room_panel!==!1?"nf-card-rooms-beside":""}" role="group" aria-label=${this.t("card_room_buttons")}>
      ${n.map(l=>m`${r?m`<span class="nf-card-rooms-floor">${l.floorName}</span>`:b}${l.rooms.map(c=>m`<button class="nf-chip" aria-pressed=${c.id===this._roomId} @click=${()=>o(l.floorId,c.id)}>${c.name}</button>`)}`)}
      ${s?m`<button class="nf-chip" aria-pressed=${this._roomId===Et} title=${this.t("outside_area_hint")} @click=${a}>🌳 ${this.t("outside_area")}</button>`:b}
    </div>`}renderCorners(){let e=this._config,t=this.t,n=this._clean||!!this._roomId&&e?.room_panel!==!1;return m`${e?.fullscreen_button&&!n?m`<button class="nf-card-full" title=${t(this._fullscreen?"fullscreen_exit":"fullscreen")} aria-label=${t(this._fullscreen?"fullscreen_exit":"fullscreen")} @click=${()=>this.toggleFullscreen()}>
          ${this._fullscreen?"\u2715":"\u26F6"}
        </button>`:b}
    ${e?.dashboard&&!n?m`<button class="nf-card-full nf-card-dash ${e.fullscreen_button?"nf-card-dash-2":""}" title=${e.dashboard_label||e.dashboard} aria-label=${e.dashboard_label||e.dashboard} @click=${()=>this.openDashboard(e.dashboard)}>
          ${e.dashboard_label?m`<span>${e.dashboard_label}</span>`:"\u2302"}
        </button>`:b}`}renderStage(e){let t=this.plan(),n=this._config,r=()=>{this._clean=!this._clean,this._clean?this.kiosk.stopClean():this.kiosk.armClean()},o=n?.controls_hidden!==void 0||(n?.controls_hide_after??0)>0;return m`<nf-view3d
      .hass=${gn(this.hass,n?.view_only===!0)}
      .building=${t}
      .packs=${this.data.packs}
      .floorId=${e.floorId}
      .roomId=${this._roomId===Et?null:this._roomId}
      .outsideOpen=${this._roomId===Et}
      .wallMode=${e.walls}
      .solidWalls=${n?.solid_walls===!0}
      .explode=${e.explode}
      .keepRoof=${n?.roof_fade===!1}
      .quality=${n?.quality??"auto"}
      ?showStats=${n?.stats??!1}
      .markerMode=${n?.markers??"important"}
      .markerNames=${n?.marker_names===!0}
      .markersOutside=${n?.markers_outside??null}
      ?tapInRoom=${n?.tap_in_room===!0}
      .roomDoubleTap=${n?.room_double_tap??"auto"}
      .central=${n?.central!==!1}
      .centralOpen=${n?.central_open===!0}
      .keepCamera=${n?.keep_camera===!0}
      .sunShadows=${n?.sun_shadows!==!1}
      .readable=${n?.readable===!0}
      .plain=${n?.plain===!0}
      .templateName=${this._own?.template??null}
      .rightBack=${n?.right_back===!0}
      .today=${n?.today!==!1}
      .zoom=${typeof n?.zoom=="number"?n.zoom:1}
      .buttons=${n?.buttons?.map((s,a)=>({id:`card_${a}`,...s}))??null}
      .heatMode=${e.heat}
      .theme=${uo(n?.theme,this.hass?.states["sun.sun"]?.state,n?.auto_day,n?.auto_night)}
      .clock=${n?.clock&&n.clock!=="none"?n.clock:null}
      .lockButton=${n?.lock_button!==!1}
      .walkButton=${n?.walk_button!==!1}
      .travelButton=${n?.time_travel!==!1}
      .accent=${n?.accent??null}
      .furnitureColors=${n?.furniture_colors??null}
      .ownLook=${n?.own_look??null}
      .showEnergy=${n?.energy??!0}
      .flows=${n?.flows??null}
      .holograms=${n?.holograms??null}
      .floorThumbs=${this.thumbs}
      .thumbsFolded=${this.thumbs&&n?.floor_thumbs_folded===!0}
      .roomLabels=${n?.room_names!==!1}
      .deviceLabels=${n?.device_names!==!1}
      .floorStack=${n?.floor_stack??"dim"}
      .panelOpen=${!!this._roomId&&n?.room_panel!==!1}
      .alerts=${n?.alerts!==!1}
      .alertJump=${!!n?.alert_jump}
      .announcements=${n?.announcements!==!1&&!nm()}
      .sensorBar=${n?.sensor_bar!==!1}
      .glassWalls=${typeof n?.glass_walls=="number"?Math.min(100,Math.max(0,n.glass_walls)):null}
      .screenName=${n?.screen_name??tm()}
      .scenes=${n?.scenes!==!1}
      .clean=${this._clean}
      .cleanButton=${o}
      @clean-toggle=${r}
      .weather=${n?.weather!==!1}
      .weatherEntityId=${n?.weather_entity??null}
      .weatherDensity=${n?.weather_density??1}
      .dimmed=${this._night}
      .autoOrbit=${this._orbit}
      .startView=${n?.start_view??null}
      style=${this._fullscreen?`--nf-bottom-inset: calc(${e.showBar?52:0}px + env(safe-area-inset-bottom, 0px))`:e.showBar?"--nf-bottom-inset: 52px":""}
      @room-tap=${s=>{if(s.detail.roomId===Et){this.canSwitch&&(this._floorId=null),this._roomId=this._roomId===Et?null:Et;return}this.canSwitch&&t.floors.length>1&&s.detail.floorId&&e.floorId!==s.detail.floorId?(this._floorId=s.detail.floorId,this._roomId=null):s.detail.roomId&&(this._roomId=s.detail.roomId===this._roomId?null:s.detail.roomId)}}
      @floor-tap=${s=>{this._floorId=s.detail.floorId,this._roomId=null}}
      @back=${()=>this.back()}
      @low-change=${s=>this.onLow(s.detail)}
    ></nf-view3d>`}onLow(e){this._low=e,this.toggleAttribute("low",e)}renderRoomPanel(){let e=this.plan();return m`<nf-room-panel
            ?low=${this._low}
            .building=${this.plan()??null}
      class="nf-card-panel"
      .hass=${gn(this.hass,this._config?.view_only===!0)}
      .room=${e.floors.flatMap(t=>t.rooms).find(t=>t.id===this._roomId)??null}
      .floor=${e.floors.find(t=>t.rooms.some(n=>n.id===this._roomId))??null}
      .outside=${this._roomId===Et?xi(this.hass,e.floors):null}
      .confirmEntities=${en(this.hass,e.floors)}
      .phrases=${e.settings.announce_phrases??null}
      @close=${()=>this._roomId=null}
    ></nf-room-panel>`}render(){if(this.hass&&Br(this.hass,this))return b;let e=this.plan(),t=this._config;!this.roomApplied&&e&&t?.room&&(this.roomApplied=!0,e.floors.some(a=>a.rooms.some(l=>l.id===t.room))&&(this._roomId=t.room));let n=this.stage(),r=this._fullscreen?"100vh;height:100dvh":t?.fill?"calc(100vh - var(--header-height, 56px) - 16px);height:calc(100dvh - var(--header-height, 56px) - 16px)":`${t?.height??420}px`,o=/^#[0-9a-f]{6}$/i.test(t?.accent??"")?t.accent:null,s=()=>this.kiosk.touched();return m`<ha-card class=${(this._night?"nf-night ":"")+(this._pseudoFull?"nf-pseudo-full":"")} style=${o?`--nf-accent:${o}`:""} @pointerdown=${s} @keydown=${s} @wheel=${s}>
      <div class="nf-card-body" style="height:${r}">
        ${e&&e.floors.some(a=>a.rooms.length)?this.renderStage(n):m`<p class="nf-card-msg">${this.data.error??(e?E(this.hass,"no_building"):E(this.hass,"loading"))}</p>`}
        ${this._roomId&&e&&t?.room_panel!==!1?this.renderRoomPanel():b}
        ${this.renderRoomButtons(n)}
        ${n.showBar&&e?this.renderBar(n):b}
        ${this.renderCorners()}
      </div>
    </ha-card>`}static styles=[at,Lt,cm,Jr]};if(!customElements.get("nextfloor-card")){customElements.define("nextfloor-card",Gl);let i=window;i.customCards=i.customCards??[],i.customCards.push({type:"nextfloor-card",name:E(void 0,"card_name"),description:E(void 0,"card_description"),preview:!1})}ds();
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

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
