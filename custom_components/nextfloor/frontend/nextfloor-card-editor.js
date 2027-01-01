/*! NextFloor, MIT licence. Includes three.js (MIT) and Lit (BSD-3-Clause); see LICENSE and THIRD_PARTY_NOTICES.md */
var p={ca:"a7d6c7709a8f",cs:"1160745001bf",da:"0885363eecd1",es:"87654f18164d",fi:"0444eb65994c",fr:"98918bd58b1b",hu:"257c8dc8bdd2",it:"08cb41281427",nb:"40ec3b090419",nl:"be5bad5f1651",pl:"4fee190c345b",pt:"6b0e0cd01ba9",ro:"8380d473d5d6",sk:"7b5560094dce",sl:"ac27b09825c2",sv:"863b232ae2e1",tr:"a51a5ef7e7c1","zh-tw":"db60f642f8ae",zh:"3aaaa9d0a813"};var $=globalThis,C=$.ShadowRoot&&($.ShadyCSS===void 0||$.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,j=Symbol(),be=new WeakMap,x=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==j)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(C&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=be.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&be.set(t,e))}return e}toString(){return this.cssText}},we=o=>new x(typeof o=="string"?o:o+"",void 0,j),q=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((n,r,i)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+o[i+1],o[0]);return new x(t,o,j)},ke=(o,e)=>{if(C)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),r=$.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=t.cssText,o.appendChild(n)}},J=C?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return we(t)})(o):o;var{is:Ve,defineProperty:je,getOwnPropertyDescriptor:qe,getOwnPropertyNames:Je,getOwnPropertySymbols:Ye,getPrototypeOf:Xe}=Object,K=globalThis,ve=K.trustedTypes,Qe=ve?ve.emptyScript:"",et=K.reactiveElementPolyfillSupport,W=(o,e)=>o,Y={toAttribute(o,e){switch(e){case Boolean:o=o?Qe:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Se=(o,e)=>!Ve(o,e),ye={attribute:!0,type:String,converter:Y,reflect:!1,useDefault:!1,hasChanged:Se};Symbol.metadata??=Symbol("metadata"),K.litPropertyMetadata??=new WeakMap;var k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ye){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&je(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=qe(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:r,set(a){let s=r?.call(this);i?.call(this,a),this.requestUpdate(e,s,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ye}static _$Ei(){if(this.hasOwnProperty(W("elementProperties")))return;let e=Xe(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(W("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(W("properties"))){let t=this.properties,n=[...Je(t),...Ye(t)];for(let r of n)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,r]of t)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let r=this._$Eu(t,n);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)t.unshift(J(r))}else e!==void 0&&t.push(J(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ke(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:Y).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Y;this._$Em=r;let s=a.fromAttribute(t,i.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Se)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:a}=i,s=this[r];a!==!0||this._$AL.has(r)||s===void 0||this.C(r,void 0,i,s)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[W("elementProperties")]=new Map,k[W("finalized")]=new Map,et?.({ReactiveElement:k}),(K.reactiveElementVersions??=[]).push("2.1.2");var oe=globalThis,Ae=o=>o,O=oe.trustedTypes,ze=O?O.createPolicy("lit-html",{createHTML:o=>o}):void 0,We="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,Fe="?"+y,tt=`<${Fe}>`,D=document,H=()=>D.createComment(""),L=o=>o===null||typeof o!="object"&&typeof o!="function",ie=Array.isArray,nt=o=>ie(o)||typeof o?.[Symbol.iterator]=="function",X=`[ 	
\f\r]`,F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,De=/-->/g,Te=/>/g,A=RegExp(`>|${X}(?:([^\\s"'>=/]+)(${X}*=${X}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ee=/'/g,Re=/"/g,He=/^(?:script|style|textarea|title)$/i,ae=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),h=ae(1),yt=ae(2),St=ae(3),T=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),xe=new WeakMap,z=D.createTreeWalker(D,129);function Le(o,e){if(!ie(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return ze!==void 0?ze.createHTML(e):e}var rt=(o,e)=>{let t=o.length-1,n=[],r,i=e===2?"<svg>":e===3?"<math>":"",a=F;for(let s=0;s<t;s++){let l=o[s],_,m,u=-1,w=0;for(;w<l.length&&(a.lastIndex=w,m=a.exec(l),m!==null);)w=a.lastIndex,a===F?m[1]==="!--"?a=De:m[1]!==void 0?a=Te:m[2]!==void 0?(He.test(m[2])&&(r=RegExp("</"+m[2],"g")),a=A):m[3]!==void 0&&(a=A):a===A?m[0]===">"?(a=r??F,u=-1):m[1]===void 0?u=-2:(u=a.lastIndex-m[2].length,_=m[1],a=m[3]===void 0?A:m[3]==='"'?Re:Ee):a===Re||a===Ee?a=A:a===De||a===Te?a=F:(a=A,r=void 0);let v=a===A&&o[s+1].startsWith("/>")?" ":"";i+=a===F?l+tt:u>=0?(n.push(_),l.slice(0,u)+We+l.slice(u)+y+v):l+y+(u===-2?s:v)}return[Le(o,i+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},B=class o{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let i=0,a=0,s=e.length-1,l=this.parts,[_,m]=rt(e,t);if(this.el=o.createElement(_,n),z.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=z.nextNode())!==null&&l.length<s;){if(r.nodeType===1){if(r.hasAttributes())for(let u of r.getAttributeNames())if(u.endsWith(We)){let w=m[a++],v=r.getAttribute(u).split(y),N=/([.?@])?(.*)/.exec(w);l.push({type:1,index:i,name:N[2],strings:v,ctor:N[1]==="."?ee:N[1]==="?"?te:N[1]==="@"?ne:R}),r.removeAttribute(u)}else u.startsWith(y)&&(l.push({type:6,index:i}),r.removeAttribute(u));if(He.test(r.tagName)){let u=r.textContent.split(y),w=u.length-1;if(w>0){r.textContent=O?O.emptyScript:"";for(let v=0;v<w;v++)r.append(u[v],H()),z.nextNode(),l.push({type:2,index:++i});r.append(u[w],H())}}}else if(r.nodeType===8)if(r.data===Fe)l.push({type:2,index:i});else{let u=-1;for(;(u=r.data.indexOf(y,u+1))!==-1;)l.push({type:7,index:i}),u+=y.length-1}i++}}static createElement(e,t){let n=D.createElement("template");return n.innerHTML=e,n}};function E(o,e,t=o,n){if(e===T)return e;let r=n!==void 0?t._$Co?.[n]:t._$Cl,i=L(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(o),r._$AT(o,t,n)),n!==void 0?(t._$Co??=[])[n]=r:t._$Cl=r),r!==void 0&&(e=E(o,r._$AS(o,e.values),r,n)),e}var Q=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??D).importNode(t,!0);z.currentNode=r;let i=z.nextNode(),a=0,s=0,l=n[0];for(;l!==void 0;){if(a===l.index){let _;l.type===2?_=new P(i,i.nextSibling,this,e):l.type===1?_=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(_=new re(i,this,e)),this._$AV.push(_),l=n[++s]}a!==l?.index&&(i=z.nextNode(),a++)}return z.currentNode=D,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},P=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=E(this,e,t),L(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==T&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):nt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&L(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=B.createElement(Le(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let i=new Q(r,this),a=i.u(this.options);i.p(t),this.T(a),this._$AH=i}}_$AC(e){let t=xe.get(e.strings);return t===void 0&&xe.set(e.strings,t=new B(e)),t}k(e){ie(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,r=0;for(let i of e)r===t.length?t.push(n=new o(this.O(H()),this.O(H()),this,this.options)):n=t[r],n._$AI(i),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=Ae(e).nextSibling;Ae(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=d}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=E(this,e,t,0),a=!L(e)||e!==this._$AH&&e!==T,a&&(this._$AH=e);else{let s=e,l,_;for(e=i[0],l=0;l<i.length-1;l++)_=E(this,s[n+l],t,l),_===T&&(_=this._$AH[l]),a||=!L(_)||_!==this._$AH[l],_===d?e=d:e!==d&&(e+=(_??"")+i[l+1]),this._$AH[l]=_}a&&!r&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ee=class extends R{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},te=class extends R{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},ne=class extends R{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=E(this,e,t,0)??d)===T)return;let n=this._$AH,r=e===d&&n!==d||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==d&&(n===d||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},re=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){E(this,e)}};var ot=oe.litHtmlPolyfillSupport;ot?.(B,P),(oe.litHtmlVersions??=[]).push("3.3.3");var Be=(o,e,t)=>{let n=t?.renderBefore??e,r=n._$litPart$;if(r===void 0){let i=t?.renderBefore??null;n._$litPart$=r=new P(e.insertBefore(H(),i),i,void 0,t??{})}return r._$AI(o),r};var se=globalThis,S=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Be(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return T}};S._$litElement$=!0,S.finalized=!0,se.litElementHydrateSupport?.({LitElement:S});var it=se.litElementPolyfillSupport;it?.({LitElement:S});(se.litElementVersions??=[]).push("4.2.2");var at=(o,e,t={})=>o.callWS({type:`nextfloor/${e}`,...t}),Pe=o=>at(o,"building/get");var st=[1,.78,.5],f=o=>new RegExp(`(?<!\\p{L})(?:${o})(?!\\p{L})`,"u"),Ot=f("rainbow|regenbogen|colou?r ?(?:loop|cycle|wheel)|spectrum|prism|disco|party|colou?rful|bunt|fireworks?|feuerwerk|random|true colou?rs|pastel colou?rs"),lt=f("(?:camp|bon|log )?fire|fire ?place|flames?|candles?|candle ?light|embers?|coals|hearth|torch|feuer|lagerfeuer|kamin|kaminfeuer|flammen?|volcano|vulkan|kindle|wick|kerzen?|kerzenlicht|kerzenschein"),ht=f("lightning|thunder(?:storm)?|blitze?|gewitter"),Gt=f("puls(?:e|ing|ieren)|breath(?:e|ing)?|atmen|heart ?beat|blink(?:en)?|strobe|stroboskop|flash|alert"),It=f("off|none|no effect|effect stop|stop|solid|static|steady|normal|aus|kein(?:er)?|statisch"),Zt=[[lt,[1,.44,.1]],[ht,[.75,.85,1]],[f("red|rot|christmas|xmas|weihnachten|lava|santa claus|candy cane"),[1,.1,.08]],[f("orange|amber|bernstein|sunset|sunrise|sonnenuntergang|sonnenaufgang|dawn|dusk|autumn|fall|herbst|desert|halloween|pumpkins?|thanksgiving"),[1,.5,.15]],[f("yellow|gelb|gold|golden|honey|sun|sunny|sunshine|sunflower|firefly|fireflies"),[1,.78,.2]],[f("green|gr\xFCn|forest|wald|jungle|dschungel|meadow|grass|aurora|northern lights|polarlicht|grinch"),[.15,.9,.3]],[f("cyan|teal|turquoise|t\xFCrkis"),[.1,.85,.95]],[f("blue|blau|ocean|ozean|sea|seawave|undersea|meer|underwater|water|waterfall|rain|regen|waves?|lake|river|deep dive|sky"),[.12,.4,1]],[f("purple|violets?|lavender|lila|violett"),[.6,.25,1]],[f("pink|rosa|magenta|rose|romance|romantic|romantik|valentine(?:'s day)?|love|cherry|blossoms?"),[1,.35,.65]],[f("cool white|cold white|kaltwei\xDF|daylight|tageslicht|moonlight|mondlicht|snow|snowy|snowing|snowfall|schnee|winter|ice|eis|glacier|frost"),[.85,.92,1]],[f("warm|warm white|warmwei\xDF|white|wei\xDF|cozy|relax|dinner"),st]];var G=["light","cover","climate","media","switch","fan","lock","binary","sensor","tap","other"];var Me=["body","wood","fabric","white","metal","dark"],Ne={body:"#172238",wood:"#19233c",fabric:"#1a2644",white:"#1d2946",metal:"#2a3a60",dark:"#0b111f"};var le=["neon","blueprint","day","own","real","nordic","warm_evening","minimal"],$e=["dark","light","lines","background","glass"],dt={dark:"#2a2622",light:"#8c8378",lines:"#e0a060",background:"#1c1e22",glass:""},Ce=o=>dt[o]||"#9fc4e0";var en=["auto",...le];var M=["walls","floors","temperature","humidity","co2"],I=["temperature","humidity","power","windows","presence","battery","circuits","sun","air","comfort","energy","sun_year","curve"];var he={height:420,walls:"auto",solid_walls:!1,explode:!0,roof_fade:!0,quality:"auto",stats:!1,markers:"important",heatmap:"none",theme:"neon",energy:!0,room_panel:!0,room_buttons:!1,fill:!1,controls:!1,fullscreen_button:!1,room_names:!0,device_names:!0,sun_shadows:!0,floor_stack:"dim",alerts:!0,alert_jump:!1,scenes:!0,announcements:!0,sensor_bar:!0,weather:!0,weather_density:1,idle_return:0,controls_hidden:!1,controls_hide_after:0,marker_names:!1,tap_in_room:!1,room_double_tap:"auto",light_markers:"auto",central:!0,central_open:!1,keep_camera:!1,readable:!1,plain:!1,right_back:!1,today:!0,night:"off",idle_orbit:!1},_t=o=>o.target.value,Z=o=>o.target.value,ct=o=>o.target.checked;function g(o,e,t,n,r){return h`<label class="toggle">
    <input type="checkbox" .checked=${e} @change=${i=>r(ct(i))} />
    <span>${o.t(t)}${n?h`<small>${o.t(n)}</small>`:d}</span>
  </label>`}var c=(o,e,t,n)=>g(o,o.value[e],t,n,r=>o.set(e,r)),de=(o,e,t,n)=>g(o,o.value[e],t,n,r=>o.set(e,r||void 0));function b(o,e,t,n,r){return h`<label class="field"
    >${o.t(t)}
    <select @change=${i=>o.set(e,Z(i))}>
      ${n.map(([i,a])=>h`<option value=${i} ?selected=${i===r}>${o.t(a)}</option>`)}
    </select>
  </label>`}function _e(o,e,t,n){return h`<label class="field"
    >${o.t(t)}
    <select @change=${r=>o.set(e,Number(Z(r))||void 0)}>
      ${n.map(r=>h`<option value=${r.value} ?selected=${o.value[e]===r.value}>${r.text}</option>`)}
    </select>
  </label>`}function U(o,e,t,n=""){return h`<label class="field wide"
    >${o.t(t)}
    <input type="text" placeholder=${n} .value=${o.value[e]??""} @change=${r=>o.set(e,_t(r).trim()||void 0)} />
  </label>`}function ce(o,e,t,n){let r=n===void 0?"switch":n?"on":"off",i=[["switch","card_flows_switch"],["on","card_flows_on"],["off","card_flows_off"]];return h`<label class="field wide"
    >${o.t(t)}
    <select @change=${a=>o.set(e,Z(a)==="switch"?void 0:Z(a)==="on")}>
      ${i.map(([a,s])=>h`<option value=${a} ?selected=${r===a}>${o.t(s)}</option>`)}
    </select>
  </label>`}var Ke=q`
  :host {
    display: block;
    color: var(--primary-text-color);
  }
  h3 {
    margin: 18px 0 8px;
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--secondary-text-color);
  }
  h3:first-child {
    margin-top: 0;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 12px;
  }
  [hidden] {
    display: none;
  }
  .wide {
    grid-column: 1 / -1;
  }
  .field {
    display: grid;
    gap: 4px;
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  select,
  input[type="number"],
  input[type="text"] {
    box-sizing: border-box;
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    border-radius: 8px;
    background: var(--card-background-color, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 14px;
  }
  .toggle {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 8px 0;
    font-size: 14px;
    cursor: pointer;
  }
  .toggle input {
    flex: none;
    width: 18px;
    height: 18px;
    margin: 1px 0 0;
    accent-color: var(--primary-color);
  }
  .sub {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: -2px 0 6px 28px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    cursor: pointer;
  }
  .chip input {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--primary-color);
  }
  .toggle small,
  .hint {
    display: block;
    margin: 2px 0 0;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  @media (max-width: 450px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
`;var ge=globalThis,ue=ge.__nextfloorBuiltin?.de??{},me=ge.__nextfloorBuiltin?.en??{};ge.__nextfloorBuiltin??={de:ue,en:me};var pe=()=>typeof p=="object"&&p||{},ut=globalThis,V=ut.__nextfloorTexts??=new Map;function Oe(o){let e=o.toLowerCase(),t=/^zh[-_](hant|tw|hk|mo)/.test(e)&&"zh-tw"in pe()?"zh-tw":e.split(/[-_]/)[0];return t!=="de"&&t!=="en"&&t in pe()?t:void 0}function mt(o){let e=Oe(o),t=e===void 0?void 0:V.get(e);return t instanceof Promise?void 0:t}function Ge(o,e){let t=Oe(o?.language??navigator.language);if(t===void 0)return!1;let n=V.get(t);return n===void 0&&(n=fetch(new URL(`./lang/${t}.json?v=${pe()[t]}`,import.meta.url)).then(r=>r.ok?r.json():{}).catch(()=>({})).then(r=>{V.set(t,r&&typeof r=="object"?r:{})}),V.set(t,n)),n instanceof Promise?(n.then(()=>e.requestUpdate()),!0):!1}function Ie(o,e,t={}){let n=o?.language??navigator.language,r=n.startsWith("de"),i=(r?void 0:mt(n)?.[e])??(r?ue:me)[e]??me[e]??ue[e]??e;for(let[a,s]of Object.entries(t))i=i.replace(`{${a}}`,String(s));return i}var Ze=le.map(o=>[o,`theme_${o}`]),fe=class extends S{static properties={hass:{attribute:!1},_config:{state:!0},_floors:{state:!0},_rooms:{state:!0},_templates:{state:!0}};loading=!1;form;constructor(){super(),this._config={type:"custom:nextfloor-card"},this._floors=[],this._rooms=[],this._templates=[];let e=this;this.form={get value(){return{...he,...e._config}},t:(t,n)=>Ie(e.hass,t,n),set:(t,n)=>e.write(t,n)}}setConfig(e){this._config=e}willUpdate(){this.hass&&!this.loading&&this._floors.length===0&&(this.loading=!0,Pe(this.hass).then(e=>{this._floors=e.building.floors.map(t=>({id:t.id,name:t.name})),this._templates=Object.keys(e.building.settings.card_templates??{}),this._rooms=e.building.floors.flatMap(t=>t.rooms.map(n=>({id:n.id,name:n.name,floor:t.name})))},()=>{}))}write(e,t){let n={...this._config};t===void 0||t===""||he[e]===t?delete n[e]:n[e]=t,this.publish(n)}publish(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}roomsChoice(){if(this._rooms.length===0)return h``;let e=new Set(this._config.rooms??[]),t=(n,r)=>{let i=this._rooms.map(a=>a.id).filter(a=>a===n?r:e.has(a));this.form.set("rooms",i.length?i:void 0)};return h`<fieldset class="rooms">
      <legend>${this.form.t("card_rooms")}</legend>
      <small>${this.form.t("card_rooms_hint")}</small>
      ${this._rooms.map(n=>h`<label class="toggle"><input type="checkbox" .checked=${e.has(n.id)} @change=${r=>t(n.id,r.target.checked)} /><span>${this._floors.length>1?`${n.floor} \xB7 `:""}${n.name}</span></label>`)}
    </fieldset>`}floorThumbsToggle(){let e=!this._config.floor,t=this._config.floor?"card_floor_thumbs_hint_start":"card_floor_thumbs_hint",n=g(this.form,this._config.floor_thumbs??e,"card_floor_thumbs",t,i=>{let a={...this._config};i===e?delete a.floor_thumbs:a.floor_thumbs=i,this.publish(a)});if(!(this._config.floor_thumbs??e))return n;let r=g(this.form,this._config.floor_thumbs_folded===!0,"card_floor_thumbs_folded","card_floor_thumbs_folded_hint",i=>{let a={...this._config};i?a.floor_thumbs_folded=!0:delete a.floor_thumbs_folded,this.publish(a)});return h`${n} ${r}`}controlsSection(){let e=this.form,t=this._config.controls,n=!!t&&(t===!0||t.length>0),r=t===!0?[...M]:Array.isArray(t)?t:[],i=s=>e.set("controls",s.length===M.length?!0:s.length>0?s:void 0),a=[0,10,30,60,120].map(s=>({value:s,text:s?e.t("card_hide_after_s",{n:s}):e.t("card_idle_off")}));return h`${g(e,n,"card_controls","card_controls_hint",s=>e.set("controls",s?!0:void 0))}
    ${g(e,e.value.central,"card_central","card_central_hint",s=>e.set("central",s?void 0:!1))}
    ${g(e,e.value.lock_button!==!1,"card_lock_button",void 0,s=>e.set("lock_button",s?void 0:!1))}
    ${g(e,e.value.walk_button!==!1,"card_walk_button",void 0,s=>e.set("walk_button",s?void 0:!1))}
    ${g(e,e.value.time_travel!==!1,"card_travel_button",void 0,s=>e.set("time_travel",s?void 0:!1))}
    ${de(e,"marker_names","card_marker_names","card_marker_names_hint")} ${de(e,"controls_hidden","card_controls_hidden","card_controls_hidden_hint")}
    ${_e(e,"controls_hide_after","card_controls_hide_after",a)}
    ${n?h`<div class="sub">
          ${M.map(s=>h`<label class="chip">
              <input
                type="checkbox"
                .checked=${r.includes(s)}
                @change=${l=>i(l.target.checked?M.filter(_=>_===s||r.includes(_)):r.filter(_=>_!==s))}
              />
              ${e.t(`card_control_${s}`)}
            </label>`)}
        </div>`:d}`}kioskSection(){let e=this.form,{night:t}=e.value,n=t==="off"||t==="sun"?t:"time",r=[0,1,2,5,10].map(a=>({value:a*60,text:a?e.t("card_idle_min",{n:a}):e.t("card_idle_off")})),i=[["off","card_night_off"],["sun","card_night_sun"],["time","card_night_time"]];return h`<h3>${e.t("card_section_kiosk")}</h3>
      <div class="grid">
        ${_e(e,"idle_return","card_idle_return",r)}
        <label class="field"
          >${e.t("card_night")}
          <select @change=${a=>e.set("night",{off:void 0,sun:"sun",time:"22:00-06:00"}[a.target.value])}>
            ${i.map(([a,s])=>h`<option value=${a} ?selected=${n===a}>${e.t(s)}</option>`)}
          </select>
        </label>
        ${n==="time"?h`<label class="field wide"
              >${e.t("card_night_range")}
              <input type="text" pattern="\\d{1,2}:\\d{2}-\\d{1,2}:\\d{2}" placeholder="22:00-06:00" .value=${t} @change=${a=>e.set("night",a.target.value.trim()||void 0)} />
            </label>`:d}
      </div>
      <p class="hint">${e.t("card_idle_hint")}</p>
      ${c(e,"idle_orbit","card_idle_orbit","card_idle_orbit_hint")}
      <div class="grid">${U(e,"dashboard","card_dashboard","/lovelace/home")} ${U(e,"dashboard_label","card_dashboard_label")}</div>
      <p class="hint">${e.t("card_dashboard_hint")}</p>`}featuresSection(){let e=this.form,t=Object.keys(this.hass?.states??{}).filter(n=>n.startsWith("weather.")).sort();return h`<h3>${e.t("card_section_features")}</h3>
      ${c(e,"alerts","card_alerts","card_alerts_hint")} ${c(e,"alert_jump","card_alert_jump","card_alert_jump_hint")}
      ${c(e,"scenes","card_scenes","card_scenes_hint")}
      ${c(e,"sensor_bar","card_sensor_bar","card_sensor_bar_hint")}
      ${c(e,"central_open","card_central_open","card_central_open_hint")}
      ${c(e,"keep_camera","card_keep_camera","card_keep_camera_hint")}
      ${c(e,"readable","card_readable","readable_hint")}
      ${c(e,"view_only","card_view_only","view_only_hint")}
      ${c(e,"plain","card_plain","plain_hint")}
      ${c(e,"right_back","right_back","right_back_hint")}
      ${this.roomsChoice()}
      ${c(e,"today","card_today","card_today_hint")}
      <label class="field"
        >${e.t("view_zoom")}
        <select @change=${n=>e.set("zoom",Number(n.target.value))}>
          ${[.8,1,1.25,1.5,1.75,2,2.5].map(n=>h`<option value=${n} ?selected=${(e.value.zoom??1)===n}>${Math.round(n*100)} %</option>`)}
        </select>
      </label>
      ${c(e,"announcements","card_announcements","card_announcements_hint")}
      ${e.value.announcements!==!1?h`<div class="grid">${U(e,"screen_name","screen_name")}</div>`:d}
      ${c(e,"weather","card_weather","card_weather_hint")}
      ${e.value.weather!==!1?h`<div class="grid">
            <label class="field wide"
              >${e.t("weather_entity")}
              <select @change=${n=>e.set("weather_entity",n.target.value||void 0)}>
                <option value="" ?selected=${!e.value.weather_entity}>${e.t("card_weather_plan")}</option>
                ${t.map(n=>h`<option value=${n} ?selected=${n===e.value.weather_entity}>${String(this.hass?.states[n]?.attributes.friendly_name??n)}</option>`)}
              </select>
            </label>
            <label class="field"
              >${e.t("card_weather_density")}
              <select @change=${n=>e.set("weather_density",Number(n.target.value))}>
                ${[1,.75,.5,.3,.15].map(n=>h`<option value=${n} ?selected=${(e.value.weather_density??1)===n}>${Math.round(n*100)} %</option>`)}
              </select>
            </label>
            <p class="hint wide">${e.t("card_weather_density_hint")}</p>
          </div>`:d}
      <p class="hint">${e.t("card_pro_hint")}</p>`}furnitureColors(e){let t=this._config.furniture_colors??{},n=(r,i)=>{let a={...t,[r]:i};i||delete a[r],e.set("furniture_colors",Object.keys(a).length?a:void 0)};return h`<details class="field">
      <summary>${e.t("furn_colors_card")}${Object.keys(t).length?` (${Object.keys(t).length})`:""}</summary>
      ${Me.map(r=>h`<label class="field"
          >${e.t(`furn_color_${r}`)}
          <input type="color" .value=${t[r]??Ne[r]} @input=${i=>n(r,i.target.value)} />
          ${t[r]?h`<button type="button" class="link" @click=${()=>n(r,null)}>${e.t("furn_color_house")}</button>`:d}
        </label>`)}
    </details>`}ownLookColors(e){let t=this._config.own_look??{},n=(r,i)=>{let a={...t,[r]:i??void 0};i||delete a[r],e.set("own_look",Object.keys(a).length?a:void 0)};return h`<details class="field wide">
      <summary>${e.t("own_look_card")}${Object.keys(t).length?` (${Object.keys(t).length})`:""}</summary>
      ${$e.map(r=>h`<label class="field"
          >${e.t(`own_look_${r}`)}
          <input type="color" .value=${t[r]??Ce(r)} @input=${i=>n(r,i.target.value)} />
          ${t[r]?h`<button type="button" class="link" @click=${()=>n(r,null)}>${e.t("furn_color_house")}</button>`:d}
        </label>`)}
    </details>`}viewSection(){let e=this.form,t=e.value;return h`<h3>${e.t("card_section_view")}</h3>
      <div class="grid">
        ${this._templates.length?h`<label class="field wide"
              >${e.t("card_template")}
              <select @change=${n=>e.set("template",n.target.value||void 0)}>
                <option value="" ?selected=${!t.template}>${e.t("card_template_none")}</option>
                ${this._templates.map(n=>h`<option value=${n} ?selected=${n===t.template}>${n}</option>`)}
                ${t.template&&!this._templates.includes(t.template)?h`<option value=${t.template} selected>${t.template}</option>`:d}
              </select>
            </label>`:d}
        <label class="field wide"
          >${e.t("card_floor")}
          <select @change=${n=>e.set("floor",n.target.value||void 0)}>
            <option value="" ?selected=${!t.floor}>${e.t("card_floor_house")}</option>
            ${this._floors.map(n=>h`<option value=${n.id} ?selected=${n.id===t.floor}>${n.name}</option>`)}
            ${t.floor&&!this._floors.some(n=>n.id===t.floor)?h`<option value=${t.floor} selected>${t.floor}</option>`:d}
          </select>
        </label>
        <label class="field"
          >${e.t("card_size")}
          <select @change=${n=>e.set("fill",n.target.value==="fill")}>
            <option value="fixed" ?selected=${!t.fill}>${e.t("card_size_fixed")}</option>
            <option value="fill" ?selected=${t.fill}>${e.t("card_size_fill")}</option>
          </select>
        </label>
        <label class="field" ?hidden=${t.fill}
          >${e.t("card_height")}
          <input
            type="number"
            min="150"
            max="2000"
            step="10"
            .value=${String(t.height)}
            @change=${n=>{let r=Math.round(Number(n.target.value));r>100&&e.set("height",r)}}
          />
        </label>
        ${b(e,"theme","theme",[["auto","theme_auto"],["neon","theme_neon"],["blueprint","theme_blueprint"],["day","theme_day"],["own","theme_own"],["real","theme_real"],["nordic","theme_nordic"],["warm_evening","theme_warm_evening"],["minimal","theme_minimal"]],t.theme)}
        ${t.theme==="auto"?h`${b(e,"auto_day","auto_day",Ze,t.auto_day??"day")}${b(e,"auto_night","auto_night",Ze,t.auto_night??"neon")}`:d}
        ${b(e,"clock","clock",[["none","clock_none"],["top_left","clock_top_left"],["top_right","clock_top_right"],["bottom_left","clock_bottom_left"],["bottom_right","clock_bottom_right"]],t.clock??"none")}
        <label class="field"
          >${e.t("accent")}
          <input type="color" .value=${this._config.accent??"#37e0ff"} @input=${n=>e.set("accent",n.target.value)} />
          ${this._config.accent?h`<button type="button" class="link" @click=${()=>e.set("accent",void 0)}>${e.t("accent_reset")}</button>`:d}
        </label>
        ${t.theme==="own"?this.ownLookColors(e):d}
        ${this.furnitureColors(e)}
        ${b(e,"walls","card_walls",[["auto","walls_auto"],["cut","walls_cut"],["slope","walls_slope"]],t.walls)}
        ${c(e,"solid_walls","card_solid_walls")}
        <label class="field" title=${e.t("glass_walls_hint")}
          >${e.t("glass_walls")} (${this._config.glass_walls??20} %)
          <input type="range" min="0" max="100" step="5" .value=${String(this._config.glass_walls??20)} @change=${n=>{let r=Number(n.target.value);e.set("glass_walls",r===20?void 0:r)}} />
        </label>
        ${b(e,"quality","quality",[["auto","quality_auto"],["low","quality_low"],["high","quality_high"]],t.quality)}
        ${b(e,"floor_stack","card_floor_stack",[["dim","floor_stack_dim"],["stacked","floor_stack_stacked"],["single","floor_stack_single"]],t.floor_stack)}
      </div>
      ${t.fill?h`<p class="hint">${e.t("card_fill_hint")}</p>`:d}
      <p class="hint">${e.t("card_quality_hint")}</p>`}roomOptions(){let e=this.form,t=e.value,n=g(e,!!t.room_buttons,"card_room_buttons","card_room_buttons_hint",l=>e.set("room_buttons",l)),r=t.room_buttons?g(e,t.room_buttons==="current","card_room_buttons_current","card_room_buttons_current_hint",l=>e.set("room_buttons",l?"current":!0)):d,i=g(e,t.room_panel!==!1,"card_room_panel","card_room_panel_hint",l=>e.set("room_panel",l));if(t.room_panel===!1)return h`${n} ${r} ${i}`;let a=g(e,t.room_panel==="folded","card_room_panel_folded","card_room_panel_folded_hint",l=>e.set("room_panel",l?"folded":!0)),s=t.room_panel_facts;return h`${n} ${r} ${i} ${a}
      ${g(e,!!s,"card_room_panel_facts","card_room_panel_facts_hint",l=>e.set("room_panel_facts",l?[...I]:void 0))}
      ${s?h`<div class="sub">
            ${I.map(l=>h`<label class="chip">
                <input
                  type="checkbox"
                  .checked=${s.includes(l)}
                  @change=${_=>e.set("room_panel_facts",_.target.checked?I.filter(m=>m===l||s.includes(m)):s.filter(m=>m!==l))}
                />
                ${e.t(`room_fact_${l}`)}
              </label>`)}
          </div>`:d}`}markersOutside(){let e=this.form,t=e.value.markers_outside;return h`${g(e,!!t,"card_markers_outside","card_markers_outside_hint",n=>e.set("markers_outside",n?G.filter(r=>r!=="light"):void 0))}
    ${t?h`<div class="sub">
          ${G.map(n=>h`<label class="chip">
              <input
                type="checkbox"
                .checked=${t.includes(n)}
                @change=${r=>e.set("markers_outside",r.target.checked?G.filter(i=>i===n||t.includes(i)):t.filter(i=>i!==n))}
              />
              ${e.t(`marker_kind_${n}`)}
            </label>`)}
        </div>`:d}`}showSection(){let e=this.form,t=e.value;return h`<h3>${e.t("card_section_show")}</h3>
      <div class="grid">
        ${b(e,"markers","markers",[["none","markers_none"],["important","markers_important"],["all","markers_all"]],t.markers)}
        ${b(e,"light_markers","light_markers",[["auto","card_room_double_tap_auto"],["standard","light_markers_standard"],["compact","light_markers_compact"],["minimal","light_markers_minimal"]],t.light_markers??"auto")}
        ${b(e,"heatmap","heatmap",[["none","heat_off"],["temperature","heat_temperature"],["humidity","heat_humidity"],["co2","heat_co2"],["mould","heat_mould"],["values","heat_values"],["wifi","heat_wifi"]],t.heatmap)}
        ${ce(e,"flows","flows",t.flows)} ${ce(e,"holograms","holos",t.holograms)}
      </div>
      ${c(e,"tap_in_room","card_tap_in_room","card_tap_in_room_hint")} ${b(e,"room_double_tap","room_double_tap",[["auto","card_room_double_tap_auto"],["area","room_double_tap_area"],["plan","room_double_tap_plan"],["off","room_double_tap_off"]],t.room_double_tap)} ${this.markersOutside()} ${this.controlsSection()} ${this.floorThumbsToggle()} ${c(e,"room_names","card_room_names")} ${c(e,"device_names","card_device_names")} ${c(e,"sun_shadows","card_sun_shadows")} ${c(e,"energy","card_energy")}
      ${this.roomOptions()} ${c(e,"fullscreen_button","card_fullscreen_button","card_fullscreen_button_hint")}
      ${c(e,"explode","card_explode")} ${c(e,"roof_fade","card_roof_fade","card_roof_fade_hint")} ${c(e,"stats","card_stats","card_stats_hint")}`}render(){return this.hass&&Ge(this.hass,this)?d:h`${this.viewSection()} ${this.showSection()} ${this.featuresSection()} ${this.kioskSection()}`}static styles=Ke};customElements.get("nextfloor-card-editor")||customElements.define("nextfloor-card-editor",fe);export{fe as NextFloorCardEditor};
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
*/
