var Tu=["positive","negative","neutral","mixed","unclear"];var nv=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tehran",year:"numeric",month:"2-digit",day:"2-digit",calendar:"gregory"});function Kl(n){return(n.get("days")??"30")==="all"&&![...n.entries()].some(([e,t])=>!["days","page","limit"].includes(e)&&t!==""&&t!=="all")}function lo(n){if(!["7","30","90","all"].includes(n.get("days")??"30"))throw new Error("\u0628\u0627\u0632\u0647\u0654 \u0632\u0645\u0627\u0646\u06CC \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");if(n.get("sentiment")&&!["all",...Tu].includes(n.get("sentiment")))throw new Error("\u0641\u06CC\u0644\u062A\u0631 \u0627\u062D\u0633\u0627\u0633 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");if((n.get("ids")?.split(",").length??0)>200)throw new Error("\u0647\u0631 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062D\u062F\u0627\u06A9\u062B\u0631 \u06F2\u06F0\u06F0 \u0634\u0646\u0627\u0633\u0647 \u0645\u06CC\u200C\u067E\u0630\u06CC\u0631\u062F.");if((n.get("search")?.length??0)>500)throw new Error("\u0639\u0628\u0627\u0631\u062A \u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u0628\u06CC\u0634 \u0627\u0632 \u062D\u062F \u0628\u0644\u0646\u062F \u0627\u0633\u062A.");for(let e of["review","reviewed","starred"])if(n.get(e)&&!["true","false"].includes(n.get(e)))throw new Error("\u0641\u06CC\u0644\u062A\u0631 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");for(let[e,t]of[["page",Number.MAX_SAFE_INTEGER],["limit",100]])if(n.has(e)&&(!/^\d+$/.test(n.get(e))||Number(n.get(e))<1||Number(n.get(e))>t))throw new Error("\u0634\u0645\u0627\u0631\u0647 \u06CC\u0627 \u0627\u0646\u062F\u0627\u0632\u0647\u0654 \u0635\u0641\u062D\u0647 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.")}var He=typeof window<"u"&&(window.__BAZTAB_SNAPSHOT__!==void 0||typeof document<"u"&&document.querySelector('meta[name="baztab-snapshot"]')?.content==="readonly"),gi="\u0627\u06CC\u0646 \u0646\u0633\u062E\u0647\u0654 \u0639\u0645\u0648\u0645\u06CC\u060C \u062A\u0635\u0648\u06CC\u0631 \u062B\u0627\u0628\u062A \u0648 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC \u0622\u0631\u0634\u06CC\u0648 \u0627\u0633\u062A. \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0638\u0631\u060C \u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644\u060C \u062A\u062D\u0644\u06CC\u0644 \u062A\u0627\u0632\u0647 \u0648 \u062A\u063A\u06CC\u06CC\u0631 \u0646\u0634\u0627\u0646 \u06CC\u0627 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u062F\u0631 \u0622\u0646 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A.";function jl(n,e,t){let i=new URL(".",e),s=new URL(n,i);if(s.origin!==i.origin||!s.pathname.startsWith(i.pathname)||s.username||s.password||s.search||s.hash)throw new Error("\u0645\u0633\u06CC\u0631 \u0641\u0627\u06CC\u0644 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");if(t){if(!/^[a-f0-9]{64}$/.test(t))throw new Error("\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A \u0641\u0627\u06CC\u0644 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");s.searchParams.set("v",t)}return s.href}async function co(n,e){let t=await fetch(n,{method:"GET",credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",cache:e?"force-cache":"no-cache"});if(!t.ok)throw new Error(`\u0641\u0627\u06CC\u0644 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F (${t.status}).`);let i=await t.arrayBuffer();if(e){let s=await crypto.subtle.digest("SHA-256",i);if([...new Uint8Array(s)].map(a=>a.toString(16).padStart(2,"0")).join("")!==e)throw new Error("\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A \u0641\u0627\u06CC\u0644 \u0628\u0627 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0628\u0631\u0627\u0628\u0631 \u0646\u06CC\u0633\u062A\u061B \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.")}try{return JSON.parse(new TextDecoder().decode(i))}catch{throw new Error("\u0641\u0627\u06CC\u0644 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A\u060C JSON \u0645\u0639\u062A\u0628\u0631 \u0646\u062F\u0627\u0631\u062F.")}}function Au(n,e){let t=n.files[e];return typeof t=="object"&&"sha256"in t?t.sha256:void 0}function Ru(n,e){let t=n.files[e];if(typeof t=="string")return t;if(t&&"path"in t)return t.path;throw new Error("\u0641\u0627\u06CC\u0644 \u0644\u0627\u0632\u0645 \u062F\u0631 \u0641\u0647\u0631\u0633\u062A \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0646\u06CC\u0633\u062A.")}var ho=class{manifestPromise=null;fileCache=new Map;chunkCache=new Map;worker=null;workerSerial=0;pending=new Map;manifestUrl;constructor(e,t=document.baseURI){let i=new URL(".",t),s=new URL(e.manifest,i);if(s.origin!==i.origin||!s.pathname.startsWith(i.pathname)||s.username||s.password)throw new Error("\u0646\u0634\u0627\u0646\u06CC \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");this.manifestUrl=s.href}async manifest(){return this.manifestPromise??=co(this.manifestUrl).then(e=>{if(e.schema_version!=="baztab-pages-snapshot-v1"||!Number.isSafeInteger(e.total_records)||e.total_records<0||!Array.isArray(e.feedback_chunks)||!Number.isFinite(Date.parse(e.cutoff_at)))throw new Error("\u0633\u0627\u062E\u062A\u0627\u0631 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0642\u0627\u0628\u0644 \u062E\u0648\u0627\u0646\u062F\u0646 \u0646\u06CC\u0633\u062A.");return e}).catch(e=>{throw this.manifestPromise=null,e}),this.manifestPromise}async file(e){let t=await this.manifest();if(!this.fileCache.has(e)){let i=Au(t,e);this.fileCache.set(e,co(jl(Ru(t,e),this.manifestUrl,i),i).catch(s=>{throw this.fileCache.delete(e),s}))}return this.fileCache.get(e)}workerRequest(e){this.worker||(this.worker=new Worker(new URL("./pages-snapshot-worker.js",import.meta.url),{type:"module"}),this.worker.onmessage=i=>{let s=i.data;if(s.type==="progress"){window.dispatchEvent(new CustomEvent("baztab:snapshot-progress",{detail:s}));return}let r=this.pending.get(s.id);r&&(this.pending.delete(s.id),this.pending.size||window.dispatchEvent(new CustomEvent("baztab:snapshot-progress",{detail:{phase:"idle"}})),s.error?r.reject(new Error(s.error)):r.resolve(s.value))},this.worker.onerror=()=>{for(let i of this.pending.values())i.reject(new Error("\u067E\u0631\u062F\u0627\u0632\u0634 \u0646\u0645\u0627\u06CC\u0647\u0654 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u0645\u062A\u0648\u0642\u0641 \u0634\u062F. \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F."));this.pending.clear(),this.worker?.terminate(),this.worker=null,window.dispatchEvent(new CustomEvent("baztab:snapshot-progress",{detail:{phase:"idle"}}))},this.worker.postMessage({type:"init",manifestUrl:this.manifestUrl}));let t=++this.workerSerial;return new Promise((i,s)=>{this.pending.set(t,{resolve:i,reject:s}),this.worker.postMessage({id:t,path:e})})}async hydrate(e){let t=await this.manifest(),i=[...new Set(e.map(l=>Number(l.chunk)))],s=new Set(e.map(l=>l.id)),r=new Map;for(let l=0;l<i.length;l+=4)await Promise.all(i.slice(l,l+4).map(async c=>{let h=this.chunkCache.get(c);if(h)this.chunkCache.delete(c),this.chunkCache.set(c,h);else{let u=t.feedback_chunks[c];if(!u)throw new Error("\u0642\u0637\u0639\u0647\u0654 \u0646\u0638\u0631 \u062F\u0631 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.");h=co(jl(u.path,this.manifestUrl,u.sha256),u.sha256).then(f=>{if(!Array.isArray(f)||u.count!==void 0&&f.length!==u.count)throw new Error("\u0642\u0637\u0639\u0647\u0654 \u0646\u0638\u0631\u0647\u0627 \u0628\u0627 \u0641\u0647\u0631\u0633\u062A \u0646\u0633\u062E\u0647 \u0628\u0631\u0627\u0628\u0631 \u0646\u06CC\u0633\u062A.");return f}).catch(f=>{throw this.chunkCache.delete(c),f}),this.chunkCache.set(c,h)}for(let u of await h)s.has(u.id)&&r.set(u.id,u);for(;this.chunkCache.size>6;)this.chunkCache.delete(this.chunkCache.keys().next().value)}));return e.map(l=>{let c=r.get(l.id);if(!c||c.text!==l.text)throw new Error("\u0634\u0646\u0627\u0633\u0647 \u06CC\u0627 \u0645\u062A\u0646 \u0646\u0638\u0631 \u0628\u0627 \u0642\u0637\u0639\u0647\u0654 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647 \u0633\u0627\u0632\u06AF\u0627\u0631 \u0646\u06CC\u0633\u062A.");return c})}async request(e,t,i){if(t!==void 0||i&&i!=="GET")throw new Error(gi);let s=new URL(e,"https://snapshot.invalid"),r=s.searchParams,a=s.pathname;if(!["/state","/overview","/feedback","/graph","/issues","/research","/sources","/ai","/settings"].includes(a))throw new Error(gi);if(a==="/research")return await this.file("research");if(a==="/sources"){let c=await this.file("sources");return Array.isArray(c)?{items:c}:c}if(a==="/ai"||a==="/settings")return await this.file(a.slice(1));if(lo(r),Kl(r)&&["/state","/overview","/graph"].includes(a))return await this.file(a.slice(1));if(a==="/feedback"&&r.get("ids")&&r.get("days")==="all"&&!["source","topic","sentiment","search","issue","review","reviewed","starred"].some(c=>r.get(c))){let c=await this.file("research"),h=new Set(r.get("ids").split(","));if([...h].every(u=>c.evidence?.[u])){let u=[...h].map(d=>c.evidence[d]).sort((d,v)=>d.created_at===v.created_at?d.id<v.id?-1:1:d.created_at>v.created_at?-1:1),f=Number(r.get("page")??1),m=Number(r.get("limit")??20);return{items:u.slice((f-1)*m,f*m),total:u.length,page:f,pages:Math.max(1,Math.ceil(u.length/m))}}}let l=await this.workerRequest(e);return a==="/feedback"&&(l.items=await this.hydrate(l.items)),a==="/state"&&(l.feedback=await this.hydrate(l.feedback)),l}async csv(e){lo(e);let t=await this.workerRequest(`/export.csv?${e}`);return new Blob([t],{type:"text/csv;charset=utf-8"})}},_i=He?new ho(window.__BAZTAB_SNAPSHOT__??{manifest:"./data/manifest.json"}):null;var oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bc=0,Go=1,Mc=2;var Wo=1,Sc=2,Rn=3,Vn=0,Vt=1,Cn=2,Gn=0,wi=1,Xo=2,qo=3,$o=4,wc=5,ti=100,Ec=101,Tc=102,Ac=103,Rc=104,Cc=200,Pc=201,Ic=202,Lc=203,Ur=204,Nr=205,Dc=206,Uc=207,Nc=208,Fc=209,Oc=210,Bc=211,kc=212,zc=213,Hc=214,na=0,ia=1,sa=2,Ei=3,ra=4,aa=5,oa=6,la=7,Yo=0,Vc=1,Gc=2,Wn=0,Wc=1,Xc=2,qc=3,$c=4,Yc=5,Zc=6,Jc=7;var Zo=300,Pi=301,Ii=302,ca=303,ha=304,er=306,Fr=1e3,ei=1001,Or=1002,hn=1003,Kc=1004;var tr=1005;var yn=1006,ua=1007;var ci=1008;var Mn=1009,Jo=1010,Ko=1011,us=1012,da=1013,hi=1014,Pn=1015,ds=1016,fa=1017,pa=1018,fs=1020,jo=35902,Qo=35899,el=1021,tl=1022,dn=1023,ns=1026,ps=1027,nl=1028,ma=1029,il=1030,ga=1031;var _a=1033,nr=33776,ir=33777,sr=33778,rr=33779,va=35840,ya=35841,xa=35842,ba=35843,Ma=36196,Sa=37492,wa=37496,Ea=37808,Ta=37809,Aa=37810,Ra=37811,Ca=37812,Pa=37813,Ia=37814,La=37815,Da=37816,Ua=37817,Na=37818,Fa=37819,Oa=37820,Ba=37821,ka=36492,za=36494,Ha=36495,Va=36283,Ga=36284,Wa=36285,Xa=36286;var Ps=2300,Br=2301,Dr=2302,Uo=2400,No=2401,Fo=2402;var jc=3200,Qc=3201;var sl=0,eh=1,Xn="",kt="srgb",Ti="srgb-linear",Is="linear",tt="srgb";var Mi=7680;var Oo=519,th=512,nh=513,ih=514,rl=515,sh=516,rh=517,ah=518,oh=519,Bo=35044;var al="300 es",vn=2e3,Ls=2001;var En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=1234567,Rs=Math.PI/180,is=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function ol(n,e){return(n%e+e)%e}function Cu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Pu(n,e,t){return n!==e?(t-n)/(e-n):0}function Cs(n,e,t){return(1-t)*n+t*e}function Iu(n,e,t,i){return Cs(n,e,1-Math.exp(-t*i))}function Lu(n,e=1){return e-Math.abs(ol(n,e*2)-e)}function Du(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Uu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Fu(n,e){return n+Math.random()*(e-n)}function Ou(n){return n*(.5-Math.random())}function Bu(n){n!==void 0&&(Ql=n);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ku(n){return n*Rs}function zu(n){return n*is}function Hu(n){return(n&n-1)===0&&n!==0}function Vu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wu(n,e,t,i,s){let r=Math.cos,a=Math.sin,l=r(t/2),c=a(t/2),h=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),m=a((e-i)/2),d=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(l*u,c*f,c*m,l*h);break;case"YZY":n.set(c*m,l*u,c*f,l*h);break;case"ZXZ":n.set(c*f,c*m,l*u,l*h);break;case"XZX":n.set(l*u,c*v,c*d,l*h);break;case"YXY":n.set(c*d,l*u,c*v,l*h);break;case"ZYZ":n.set(c*v,c*d,l*u,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function es(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:Rs,RAD2DEG:is,generateUUID:ms,clamp:$e,euclideanModulo:ol,mapLinear:Cu,inverseLerp:Pu,lerp:Cs,damp:Iu,pingpong:Lu,smoothstep:Du,smootherstep:Uu,randInt:Nu,randFloat:Fu,randFloatSpread:Ou,seededRandom:Bu,degToRad:ku,radToDeg:zu,isPowerOfTwo:Hu,ceilPowerOfTwo:Vu,floorPowerOfTwo:Gu,setQuaternionFromProperEuler:Wu,normalize:Bt,denormalize:es},Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],m=r[a+0],d=r[a+1],v=r[a+2],_=r[a+3];if(l===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f;return}if(l===1){e[t+0]=m,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(f!==_||c!==m||h!==d||u!==v){let g=1-l,p=c*m+h*d+u*v+f*_,A=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let C=Math.sqrt(b),T=Math.atan2(C,p*A);g=Math.sin(g*T)/C,l=Math.sin(l*T)/C}let w=l*A;if(c=c*g+m*w,h=h*g+d*w,u=u*g+v*w,f=f*g+_*w,g===1-l){let C=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=C,h*=C,u*=C,f*=C}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a],m=r[a+1],d=r[a+2],v=r[a+3];return e[t]=l*v+u*f+c*d-h*m,e[t+1]=c*v+u*m+h*f-l*d,e[t+2]=h*v+u*d+l*m-c*f,e[t+3]=u*v-l*f-c*m-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(i/2),u=l(s/2),f=l(r/2),m=c(i/2),d=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=m*u*f+h*d*v,this._y=h*d*f-m*u*v,this._z=h*u*v+m*d*f,this._w=h*u*f-m*d*v;break;case"YXZ":this._x=m*u*f+h*d*v,this._y=h*d*f-m*u*v,this._z=h*u*v-m*d*f,this._w=h*u*f+m*d*v;break;case"ZXY":this._x=m*u*f-h*d*v,this._y=h*d*f+m*u*v,this._z=h*u*v+m*d*f,this._w=h*u*f-m*d*v;break;case"ZYX":this._x=m*u*f-h*d*v,this._y=h*d*f+m*u*v,this._z=h*u*v-m*d*f,this._w=h*u*f+m*d*v;break;case"YZX":this._x=m*u*f+h*d*v,this._y=h*d*f+m*u*v,this._z=h*u*v-m*d*f,this._w=h*u*f-m*d*v;break;case"XZY":this._x=m*u*f-h*d*v,this._y=h*d*f-m*u*v,this._z=h*u*v+m*d*f,this._w=h*u*f+m*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],h=t[2],u=t[6],f=t[10],m=i+l+f;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>l&&i>f){let d=2*Math.sqrt(1+i-l-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(l>f){let d=2*Math.sqrt(1+l-i-f);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-i-l);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+a*l+s*h-r*c,this._y=s*u+a*c+r*l-i*h,this._z=r*u+a*h+i*c-s*l,this._w=a*u-i*l-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,l=a*e._w+i*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-l*l;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,l),f=Math.sin((1-t)*u)/h,m=Math.sin(t*u)/h;return this._w=a*f+this._w*m,this._x=i*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*s-l*i),u=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+c*h+a*f-l*u,this.y=i+c*u+l*h-r*f,this.z=s+c*f+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new F,ec=new un,Ge=class n{constructor(e,t,i,s,r,a,l,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,h)}set(e,t,i,s,r,a,l,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],h=i[1],u=i[4],f=i[7],m=i[2],d=i[5],v=i[8],_=s[0],g=s[3],p=s[6],A=s[1],b=s[4],w=s[7],C=s[2],T=s[5],I=s[8];return r[0]=a*_+l*A+c*C,r[3]=a*g+l*b+c*T,r[6]=a*p+l*w+c*I,r[1]=h*_+u*A+f*C,r[4]=h*g+u*b+f*T,r[7]=h*p+u*w+f*I,r[2]=m*_+d*A+v*C,r[5]=m*g+d*b+v*T,r[8]=m*p+d*w+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*l*h-i*r*u+i*l*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],u=e[8],f=u*a-l*h,m=l*c-u*r,d=h*r-a*c,v=t*f+i*m+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=f*_,e[1]=(s*h-u*i)*_,e[2]=(l*i-s*a)*_,e[3]=m*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(i*c-h*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*l)+a+e,-s*h,s*c,-s*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(fo.makeScale(e,t)),this}rotate(e){return this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fo=new Ge;function ll(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lh(){let n=Ds("canvas");return n.style.display="block",n}var tc={};function ss(n){n in tc||(tc[n]=!0,console.warn(n))}function ch(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let n={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ti]:{primaries:e,whitePoint:i,transfer:Is,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}var je=Xu();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vi,kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vi===void 0&&(Vi=Ds("canvas")),Vi.width=e.width,Vi.height=e.height;let s=Vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $u=0,mo=new F,Qt=class n extends En{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=yn,a=ci,l=dn,c=Mn,h=n.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ms(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Zo;Qt.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],f=c[8],m=c[1],d=c[5],v=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-m)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,w=(d+1)/2,C=(p+1)/2,T=(u+m)/4,I=(f+_)/4,L=(v+g)/4;return b>w&&b>C?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=I/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=L/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=I/r,s=L/r),this.set(i,s,r,t),this}let A=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(m-u)*(m-u));return Math.abs(A)<.001&&(A=1),this.x=(g-v)/A,this.y=(f-_)/A,this.z=(m-u)/A,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends En{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Qt(s);this.textures=[];let a=i.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends zr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Us=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),gr.subVectors(this.max,ws),Gi.subVectors(e.a,ws),Wi.subVectors(e.b,ws),Xi.subVectors(e.c,ws),$n.subVectors(Wi,Gi),Yn.subVectors(Xi,Wi),vi.subVectors(Gi,Xi);let t=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-vi.z,vi.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,vi.z,0,-vi.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-vi.y,vi.x,0];return!go(t,Gi,Wi,Xi,gr)||(t=[1,0,0,0,1,0,0,0,1],!go(t,Gi,Wi,Xi,gr))?!1:(_r.crossVectors($n,Yn),t=[_r.x,_r.y,_r.z],go(t,Gi,Wi,Xi,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new F,new F,new F,new F,new F,new F,new F,new F],mn=new F,mr=new ni,Gi=new F,Wi=new F,Xi=new F,$n=new F,Yn=new F,vi=new F,ws=new F,gr=new F,_r=new F,yi=new F;function go(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){yi.fromArray(n,r);let l=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=e.dot(yi),h=t.dot(yi),u=i.dot(yi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}var Yu=new ni,Es=new F,_o=new F,as=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yu.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Es,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(_o)),this.expandByPoint(Es.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},On=new F,vo=new F,vr=new F,Zn=new F,yo=new F,yr=new F,xo=new F,Ai=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vo.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vr),l=Zn.dot(this.direction),c=-Zn.dot(vr),h=Zn.lengthSq(),u=Math.abs(1-a*a),f,m,d,v;if(u>0)if(f=a*c-l,m=a*l-c,v=r*u,f>=0)if(m>=-v)if(m<=v){let _=1/u;f*=_,m*=_,d=f*(f+a*m+2*l)+m*(a*f+m+2*c)+h}else m=r,f=Math.max(0,-(a*m+l)),d=-f*f+m*(m+2*c)+h;else m=-r,f=Math.max(0,-(a*m+l)),d=-f*f+m*(m+2*c)+h;else m<=-v?(f=Math.max(0,-(-a*r+l)),m=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+m*(m+2*c)+h):m<=v?(f=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+h):(f=Math.max(0,-(a*r+l)),m=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+m*(m+2*c)+h);else m=a>0?-r:r,f=Math.max(0,-(a*m+l)),d=-f*f+m*(m+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vo).addScaledVector(vr,m),d}intersectSphere(e,t){On.subVectors(e.center,this.origin);let i=On.dot(this.direction),s=On.dot(On)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),u>=0?(r=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-m.z)*f,c=(e.max.z-m.z)*f):(l=(e.max.z-m.z)*f,c=(e.min.z-m.z)*f),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,s,r){yo.subVectors(t,e),yr.subVectors(i,e),xo.crossVectors(yo,yr);let a=this.direction.dot(xo),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Zn.subVectors(this.origin,e);let c=l*this.direction.dot(yr.crossVectors(Zn,yr));if(c<0)return null;let h=l*this.direction.dot(yo.cross(Zn));if(h<0||c+h>a)return null;let u=-l*Zn.dot(xo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class n{constructor(e,t,i,s,r,a,l,c,h,u,f,m,d,v,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,h,u,f,m,d,v,_,g)}set(e,t,i,s,r,a,l,c,h,u,f,m,d,v,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=h,p[6]=u,p[10]=f,p[14]=m,p[3]=d,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let m=a*u,d=a*f,v=l*u,_=l*f;t[0]=c*u,t[4]=-c*f,t[8]=h,t[1]=d+v*h,t[5]=m-_*h,t[9]=-l*c,t[2]=_-m*h,t[6]=v+d*h,t[10]=a*c}else if(e.order==="YXZ"){let m=c*u,d=c*f,v=h*u,_=h*f;t[0]=m+_*l,t[4]=v*l-d,t[8]=a*h,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=d*l-v,t[6]=_+m*l,t[10]=a*c}else if(e.order==="ZXY"){let m=c*u,d=c*f,v=h*u,_=h*f;t[0]=m-_*l,t[4]=-a*f,t[8]=v+d*l,t[1]=d+v*l,t[5]=a*u,t[9]=_-m*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let m=a*u,d=a*f,v=l*u,_=l*f;t[0]=c*u,t[4]=v*h-d,t[8]=m*h+_,t[1]=c*f,t[5]=_*h+m,t[9]=d*h-v,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,d=a*h,v=l*c,_=l*h;t[0]=c*u,t[4]=_-m*f,t[8]=v*f+d,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-h*u,t[6]=d*f+v,t[10]=m-_*f}else if(e.order==="XZY"){let m=a*c,d=a*h,v=l*c,_=l*h;t[0]=c*u,t[4]=-f,t[8]=h*u,t[1]=m*f+_,t[5]=a*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=l*u,t[10]=_*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,Ju)}lookAt(e,t,i){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Jn.crossVectors(i,Jt),Jn.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Jn.crossVectors(i,Jt)),Jn.normalize(),xr.crossVectors(Jt,Jn),s[0]=Jn.x,s[4]=xr.x,s[8]=Jt.x,s[1]=Jn.y,s[5]=xr.y,s[9]=Jt.y,s[2]=Jn.z,s[6]=xr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],h=i[12],u=i[1],f=i[5],m=i[9],d=i[13],v=i[2],_=i[6],g=i[10],p=i[14],A=i[3],b=i[7],w=i[11],C=i[15],T=s[0],I=s[4],L=s[8],M=s[12],S=s[1],R=s[5],O=s[9],k=s[13],W=s[2],Y=s[6],X=s[10],re=s[14],G=s[3],ce=s[7],H=s[11],ee=s[15];return r[0]=a*T+l*S+c*W+h*G,r[4]=a*I+l*R+c*Y+h*ce,r[8]=a*L+l*O+c*X+h*H,r[12]=a*M+l*k+c*re+h*ee,r[1]=u*T+f*S+m*W+d*G,r[5]=u*I+f*R+m*Y+d*ce,r[9]=u*L+f*O+m*X+d*H,r[13]=u*M+f*k+m*re+d*ee,r[2]=v*T+_*S+g*W+p*G,r[6]=v*I+_*R+g*Y+p*ce,r[10]=v*L+_*O+g*X+p*H,r[14]=v*M+_*k+g*re+p*ee,r[3]=A*T+b*S+w*W+C*G,r[7]=A*I+b*R+w*Y+C*ce,r[11]=A*L+b*O+w*X+C*H,r[15]=A*M+b*k+w*re+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],h=e[13],u=e[2],f=e[6],m=e[10],d=e[14],v=e[3],_=e[7],g=e[11],p=e[15];return v*(+r*c*f-s*h*f-r*l*m+i*h*m+s*l*d-i*c*d)+_*(+t*c*d-t*h*m+r*a*m-s*a*d+s*h*u-r*c*u)+g*(+t*h*f-t*l*d-r*a*f+i*a*d+r*l*u-i*h*u)+p*(-s*l*u-t*c*f+t*l*m+s*a*f-i*a*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],u=e[8],f=e[9],m=e[10],d=e[11],v=e[12],_=e[13],g=e[14],p=e[15],A=f*g*h-_*m*h+_*c*d-l*g*d-f*c*p+l*m*p,b=v*m*h-u*g*h-v*c*d+a*g*d+u*c*p-a*m*p,w=u*_*h-v*f*h+v*l*d-a*_*d-u*l*p+a*f*p,C=v*f*c-u*_*c-v*l*m+a*_*m+u*l*g-a*f*g,T=t*A+i*b+s*w+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return e[0]=A*I,e[1]=(_*m*r-f*g*r-_*s*d+i*g*d+f*s*p-i*m*p)*I,e[2]=(l*g*r-_*c*r+_*s*h-i*g*h-l*s*p+i*c*p)*I,e[3]=(f*c*r-l*m*r-f*s*h+i*m*h+l*s*d-i*c*d)*I,e[4]=b*I,e[5]=(u*g*r-v*m*r+v*s*d-t*g*d-u*s*p+t*m*p)*I,e[6]=(v*c*r-a*g*r-v*s*h+t*g*h+a*s*p-t*c*p)*I,e[7]=(a*m*r-u*c*r+u*s*h-t*m*h-a*s*d+t*c*d)*I,e[8]=w*I,e[9]=(v*f*r-u*_*r-v*i*d+t*_*d+u*i*p-t*f*p)*I,e[10]=(a*_*r-v*l*r+v*i*h-t*_*h-a*i*p+t*l*p)*I,e[11]=(u*l*r-a*f*r-u*i*h+t*f*h+a*i*d-t*l*d)*I,e[12]=C*I,e[13]=(u*_*s-v*f*s+v*i*m-t*_*m-u*i*g+t*f*g)*I,e[14]=(v*l*s-a*_*s-v*i*c+t*_*c+a*i*g-t*l*g)*I,e[15]=(a*f*s-u*l*s+u*i*c-t*f*c-a*i*m+t*l*m)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,h=r*a,u=r*l;return this.set(h*a+i,h*l-s*c,h*c+s*l,0,h*l+s*c,u*l+i,u*c-s*a,0,h*c-s*l,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,h=r+r,u=a+a,f=l+l,m=r*h,d=r*u,v=r*f,_=a*u,g=a*f,p=l*f,A=c*h,b=c*u,w=c*f,C=i.x,T=i.y,I=i.z;return s[0]=(1-(_+p))*C,s[1]=(d+w)*C,s[2]=(v-b)*C,s[3]=0,s[4]=(d-w)*T,s[5]=(1-(m+p))*T,s[6]=(g+A)*T,s[7]=0,s[8]=(v+b)*I,s[9]=(g-A)*I,s[10]=(1-(m+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),a=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let h=1/r,u=1/a,f=1/l;return gn.elements[0]*=h,gn.elements[1]*=h,gn.elements[2]*=h,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,t.setFromRotationMatrix(gn),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,a,l=vn,c=!1){let h=this.elements,u=2*r/(t-e),f=2*r/(i-s),m=(t+e)/(t-e),d=(i+s)/(i-s),v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(l===vn)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Ls)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=vn,c=!1){let h=this.elements,u=2/(t-e),f=2/(i-s),m=-(t+e)/(t-e),d=-(i+s)/(i-s),v,_;if(c)v=1/(a-r),_=a/(a-r);else if(l===vn)v=-2/(a-r),_=-(a+r)/(a-r);else if(l===Ls)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qi=new F,gn=new vt,Zu=new F(0,0,0),Ju=new F(1,1,1),Jn=new F,xr=new F,Jt=new F,sc=new vt,rc=new un,xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],u=s[9],f=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rc.setFromEuler(this),this.setFromQuaternion(rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ku=0,ac=new F,$i=new un,Bn=new vt,br=new F,Ts=new F,ju=new F,Qu=new un,oc=new F(1,0,0),lc=new F(0,1,0),cc=new F(0,0,1),hc={type:"added"},ed={type:"removed"},Yi={type:"childadded",child:null},bo={type:"childremoved",child:null},zt=class n extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new xn,i=new un,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ge}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?br.copy(e):br.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ts,br,this.up):Bn.lookAt(br,Ts,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Bn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),f=a(e.shapes),m=a(e.skeletons),d=a(e.animations),v=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(l){let c=[];for(let h in l){let u=l[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};zt.DEFAULT_UP=new F(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new F,kn=new F,Mo=new F,zn=new F,Zi=new F,Ji=new F,uc=new F,So=new F,wo=new F,Eo=new F,To=new gt,Ao=new gt,Ro=new gt,Qn=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),kn.subVectors(i,t),Mo.subVectors(e,t);let a=_n.dot(_n),l=_n.dot(kn),c=_n.dot(Mo),h=kn.dot(kn),u=kn.dot(Mo),f=a*h-l*l;if(f===0)return r.set(0,0,0),null;let m=1/f,d=(h*c-l*u)*m,v=(a*u-l*c)*m;return r.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(l,zn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return To.setScalar(0),Ao.setScalar(0),Ro.setScalar(0),To.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,i),Ro.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),kn.subVectors(e,t),_n.cross(kn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;Zi.subVectors(s,i),Ji.subVectors(r,i),So.subVectors(e,i);let c=Zi.dot(So),h=Ji.dot(So);if(c<=0&&h<=0)return t.copy(i);wo.subVectors(e,s);let u=Zi.dot(wo),f=Ji.dot(wo);if(u>=0&&f<=u)return t.copy(s);let m=c*f-u*h;if(m<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Zi,a);Eo.subVectors(e,r);let d=Zi.dot(Eo),v=Ji.dot(Eo);if(v>=0&&d<=v)return t.copy(r);let _=d*h-c*v;if(_<=0&&h>=0&&v<=0)return l=h/(h-v),t.copy(i).addScaledVector(Ji,l);let g=u*v-d*f;if(g<=0&&f-u>=0&&d-v>=0)return uc.subVectors(r,s),l=(f-u)/(f-u+(d-v)),t.copy(s).addScaledVector(uc,l);let p=1/(g+_+m);return a=_*p,l=m*p,t.copy(i).addScaledVector(Zi,a).addScaledVector(Ji,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Co(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=ol(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Co(a,r,e+1/3),this.g=Co(a,r,e),this.b=Co(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=hh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return je.workingToColorSpace(Dt.copy(this),e),Math.round($e(Dt.r*255,0,255))*65536+Math.round($e(Dt.g*255,0,255))*256+Math.round($e(Dt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Dt.copy(this),t);let i=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(i,s,r),l=Math.min(i,s,r),c,h,u=(l+a)/2;if(l===a)c=0,h=0;else{let f=a-l;switch(h=u<=.5?f/(a+l):f/(2-a-l),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=kt){je.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,i=Dt.g,s=Dt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Mr);let i=Cs(Kn.h,Mr.h,t),s=Cs(Kn.s,Mr.s,t),r=Cs(Kn.l,Mr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Ye;Ye.NAMES=hh;var td=0,ii=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=wi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=Nr,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ur&&(i.blendSrc=this.blendSrc),this.blendDst!==Nr&&(i.blendDst=this.blendDst),this.blendEquation!==ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ri=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new F,Sr=new Oe,nd=0,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bo,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=es(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=es(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=es(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=es(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bo&&(e.usage=this.usage),e}};var Ns=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fs=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},id=0,ln=new vt,Po=new zt,Ki=new F,Kt=new ni,As=new ni,Rt=new F,An=class n extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ll(e)?Fs:Ns)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];As.setFromBufferAttribute(l),this.morphTargetsRelative?(Rt.addVectors(Kt.min,As.min),Kt.expandByPoint(Rt),Rt.addVectors(Kt.max,As.max),Kt.expandByPoint(Rt)):(Kt.expandByPoint(As.min),Kt.expandByPoint(As.max))}Kt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)Rt.fromBufferAttribute(l,h),c&&(Ki.fromBufferAttribute(e,h),Rt.add(Ki)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),l=[],c=[];for(let L=0;L<i.count;L++)l[L]=new F,c[L]=new F;let h=new F,u=new F,f=new F,m=new Oe,d=new Oe,v=new Oe,_=new F,g=new F;function p(L,M,S){h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,S),m.fromBufferAttribute(r,L),d.fromBufferAttribute(r,M),v.fromBufferAttribute(r,S),u.sub(h),f.sub(h),d.sub(m),v.sub(m);let R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(R),l[L].add(_),l[M].add(_),l[S].add(_),c[L].add(g),c[M].add(g),c[S].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,M=A.length;L<M;++L){let S=A[L],R=S.start,O=S.count;for(let k=R,W=R+O;k<W;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new F,w=new F,C=new F,T=new F;function I(L){C.fromBufferAttribute(s,L),T.copy(C);let M=l[L];b.copy(M),b.sub(C.multiplyScalar(C.dot(M))).normalize(),w.crossVectors(T,M);let R=w.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,R)}for(let L=0,M=A.length;L<M;++L){let S=A[L],R=S.start,O=S.count;for(let k=R,W=R+O;k<W;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new F,r=new F,a=new F,l=new F,c=new F,h=new F,u=new F,f=new F;if(e)for(let m=0,d=e.count;m<d;m+=3){let v=e.getX(m+0),_=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),l.add(u),c.add(u),h.add(u),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(l,c){let h=l.array,u=l.itemSize,f=l.normalized,m=new h.constructor(c.length*u),d=0,v=0;for(let _=0,g=c.length;_<g;_++){l.isInterleavedBufferAttribute?d=c[_]*l.data.stride+l.offset:d=c[_]*u;for(let p=0;p<u;p++)m[v++]=h[d++]}return new jt(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=e(c,i);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let u=0,f=h.length;u<f;u++){let m=h[u],d=e(m,i);c.push(d)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,m=h.length;f<m;f++){let d=h[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],f=r[h];for(let m=0,d=f.length;m<d;m++)u.push(f[m].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new vt,xi=new Ai,wr=new as,fc=new F,Er=new F,Tr=new F,Ar=new F,Io=new F,Rr=new F,pc=new F,Cr=new F,Ht=class extends zt{constructor(e=new An,t=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Rr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=l[c],f=r[c];u!==0&&(Io.fromBufferAttribute(f,e),a?Rr.addScaledVector(Io,u):Rr.addScaledVector(Io.sub(t),u))}t.add(Rr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(wr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(wr,fc)===null||xi.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(dc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(dc),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,_=m.length;v<_;v++){let g=m[v],p=a[g.materialIndex],A=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let w=A,C=b;w<C;w+=3){let T=l.getX(w),I=l.getX(w+1),L=l.getX(w+2);s=Pr(this,p,e,i,h,u,f,T,I,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=v,p=_;g<p;g+=3){let A=l.getX(g),b=l.getX(g+1),w=l.getX(g+2);s=Pr(this,a,e,i,h,u,f,A,b,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=m.length;v<_;v++){let g=m[v],p=a[g.materialIndex],A=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let w=A,C=b;w<C;w+=3){let T=w,I=w+1,L=w+2;s=Pr(this,p,e,i,h,u,f,T,I,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=v,p=_;g<p;g+=3){let A=g,b=g+1,w=g+2;s=Pr(this,a,e,i,h,u,f,A,b,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function sd(n,e,t,i,s,r,a,l){let c;if(e.side===Vt?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===Vn,l),c===null)return null;Cr.copy(l),Cr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Cr);return h<t.near||h>t.far?null:{distance:h,point:Cr.clone(),object:n}}function Pr(n,e,t,i,s,r,a,l,c,h){n.getVertexPosition(l,Er),n.getVertexPosition(c,Tr),n.getVertexPosition(h,Ar);let u=sd(n,e,t,i,Er,Tr,Ar,pc);if(u){let f=new F;Qn.getBarycoord(pc,Er,Tr,Ar,f),s&&(u.uv=Qn.getInterpolatedAttribute(s,l,c,h,f,new Oe)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,l,c,h,f,new Oe)),a&&(u.normal=Qn.getInterpolatedAttribute(a,l,c,h,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a:l,b:c,c:h,normal:new F,materialIndex:0};Qn.getNormal(Er,Tr,Ar,m.normal),u.face=m,u.barycoord=f}return u}var ls=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],f=[],m=0,d=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function v(_,g,p,A,b,w,C,T,I,L,M){let S=w/I,R=C/L,O=w/2,k=C/2,W=T/2,Y=I+1,X=L+1,re=0,G=0,ce=new F;for(let H=0;H<X;H++){let ee=H*R-k;for(let ae=0;ae<Y;ae++){let Ie=ae*S-O;ce[_]=Ie*A,ce[g]=ee*b,ce[p]=W,h.push(ce.x,ce.y,ce.z),ce[_]=0,ce[g]=0,ce[p]=T>0?1:-1,u.push(ce.x,ce.y,ce.z),f.push(ae/I),f.push(1-H/L),re+=1}}for(let H=0;H<L;H++)for(let ee=0;ee<I;ee++){let ae=m+ee+Y*H,Ie=m+ee+Y*(H+1),Be=m+(ee+1)+Y*(H+1),Je=m+(ee+1)+Y*H;c.push(ae,Ie,Je),c.push(Ie,Be,Je),G+=6}l.addGroup(d,G,M),d+=G,m+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ft(n){let e={};for(let t=0;t<n.length;t++){let i=Li(n[t]);for(let s in i)e[s]=i[s]}return e}function rd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var uh={clone:Li,merge:Ft},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Os=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new F,mc=new Oe,gc=new Oe,Ut=class extends Os{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Qi=1,Vr=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ji,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ji,Qi,e,t);r.layers=this.layers,this.add(r);let a=new Ut(ji,Qi,e,t);a.layers=this.layers,this.add(a);let l=new Ut(ji,Qi,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ji,Qi,e,t);c.layers=this.layers,this.add(c);let h=new Ut(ji,Qi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(let h of t)this.remove(h);if(e===vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,u]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,l),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,m,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Bs=class extends Qt{constructor(e=[],t=Pi,i,s,r,a,l,c,h,u){super(e,t,i,s,r,a,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Li(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Gn});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),l=t.minFilter;return t.minFilter===ci&&(t.minFilter=yn),new Vr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Si=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ld={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],m=u.position.distanceTo(f.position),d=.02,v=.005;h.inputState.pinching&&m>d+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=d-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ks=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Lo=new F,cd=new F,hd=new Ge,cn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lo.subVectors(i,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hd.getNormalMatrix(e),s=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new as,ud=new Oe(.5,.5),Ir=new F,hs=class{constructor(e=new cn,t=new cn,i=new cn,s=new cn,r=new cn,a=new cn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vn,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],h=r[3],u=r[4],f=r[5],m=r[6],d=r[7],v=r[8],_=r[9],g=r[10],p=r[11],A=r[12],b=r[13],w=r[14],C=r[15];if(s[0].setComponents(h-a,d-u,p-v,C-A).normalize(),s[1].setComponents(h+a,d+u,p+v,C+A).normalize(),s[2].setComponents(h+l,d+f,p+_,C+b).normalize(),s[3].setComponents(h-l,d-f,p-_,C-b).normalize(),i)s[4].setComponents(c,m,g,w).normalize(),s[5].setComponents(h-c,d-m,p-g,C-w).normalize();else if(s[4].setComponents(h-c,d-m,p-g,C-w).normalize(),t===vn)s[5].setComponents(h+c,d+m,p+g,C+w).normalize();else if(t===Ls)s[5].setComponents(c,m,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=ud.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends Qt{constructor(e,t,i=hi,s,r,a,l=hn,c=hn,h,u=ns,f=1){if(u!==ns&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,s,r,a,l,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vs=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gs=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],m=[],d=[],v=0,_=[],g=i/2,p=0;A(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(m,3)),this.setAttribute("uv",new Nt(d,2));function A(){let w=new F,C=new F,T=0,I=(t-e)/i;for(let L=0;L<=r;L++){let M=[],S=L/r,R=S*(t-e)+e;for(let O=0;O<=s;O++){let k=O/s,W=k*c+l,Y=Math.sin(W),X=Math.cos(W);C.x=R*Y,C.y=-S*i+g,C.z=R*X,f.push(C.x,C.y,C.z),w.set(Y,I,X).normalize(),m.push(w.x,w.y,w.z),d.push(k,1-S),M.push(v++)}_.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let S=_[M][L],R=_[M+1][L],O=_[M+1][L+1],k=_[M][L+1];(e>0||M!==0)&&(u.push(S,R,k),T+=3),(t>0||M!==r-1)&&(u.push(R,O,k),T+=3)}h.addGroup(p,T,0),p+=T}function b(w){let C=v,T=new Oe,I=new F,L=0,M=w===!0?e:t,S=w===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*S,0),m.push(0,S,0),d.push(.5,.5),v++;let R=v;for(let O=0;O<=s;O++){let W=O/s*c+l,Y=Math.cos(W),X=Math.sin(W);I.x=M*X,I.y=g*S,I.z=M*Y,f.push(I.x,I.y,I.z),m.push(0,S,0),T.x=Y*.5+.5,T.y=X*.5*S+.5,d.push(T.x,T.y),v++}for(let O=0;O<s;O++){let k=C+O,W=R+O;w===!0?u.push(W,W+1,k):u.push(W+1,W,k),L+=3}h.addGroup(p,L,w===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ws=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),h=l+1,u=c+1,f=e/l,m=t/c,d=[],v=[],_=[],g=[];for(let p=0;p<u;p++){let A=p*m-a;for(let b=0;b<h;b++){let w=b*f-r;v.push(w,-A,0),_.push(0,0,1),g.push(b/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<l;A++){let b=A+h*p,w=A+h*(p+1),C=A+1+h*(p+1),T=A+1+h*p;d.push(b,w,T),d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new Nt(v,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+l,Math.PI),h=0,u=[],f=new F,m=new F,d=[],v=[],_=[],g=[];for(let p=0;p<=i;p++){let A=[],b=p/i,w=0;p===0&&a===0?w=.5/t:p===i&&c===Math.PI&&(w=-.5/t);for(let C=0;C<=t;C++){let T=C/t;f.x=-e*Math.cos(s+T*r)*Math.sin(a+b*l),f.y=e*Math.cos(a+b*l),f.z=e*Math.sin(s+T*r)*Math.sin(a+b*l),v.push(f.x,f.y,f.z),m.copy(f).normalize(),_.push(m.x,m.y,m.z),g.push(T+w,1-b),A.push(h++)}u.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){let b=u[p][A+1],w=u[p][A],C=u[p+1][A],T=u[p+1][A+1];(p!==0||a>0)&&d.push(b,w,T),(p!==i-1||c<Math.PI)&&d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new Nt(v,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qs=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wr=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xr=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ci=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qr=class extends Ci{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uo,endingEnd:Uo}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case No:r=e,l=2*t-i;break;case Fo:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case No:a=e,c=2*i-t;break;case Fo:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,d=this._weightNext,v=(i-t)/(s-t),_=v*v,g=_*v,p=-m*g+2*m*_-m*v,A=(1+m)*g+(-1.5-2*m)*_+(-.5+m)*v+1,b=(-1-d)*g+(1.5+d)*_+.5*v,w=d*g-d*_;for(let C=0;C!==l;++C)r[C]=p*a[u+C]+A*a[h+C]+b*a[c+C]+w*a[f+C];return r}},$r=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=(i-t)/(s-t),f=1-u;for(let m=0;m!==l;++m)r[m]=a[h+m]*f+a[c+m]*u;return r}},Yr=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},en=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Dr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Dr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&dd(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dr,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=e[l],u=e[l+1];if(h!==u&&(l!==1||h!==e[0]))if(s)c=!0;else{let f=l*i,m=f-i,d=f+i;for(let v=0;v!==i;++v){let _=t[f+v];if(_!==t[m+v]||_!==t[d+v]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let f=l*i,m=a*i;for(let d=0;d!==i;++d)t[m+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Br;var si=class extends en{constructor(e,t,i){super(e,t,i)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ps;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends en{constructor(e,t,i,s){super(e,t,i,s)}};Zr.prototype.ValueTypeName="color";var Jr=class extends en{constructor(e,t,i,s){super(e,t,i,s)}};Jr.prototype.ValueTypeName="number";var Kr=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-t)/(s-t),h=e*l;for(let u=h+l;h!==u;h+=4)un.slerpFlat(r,0,a,h-l,a,h,c);return r}},$s=class extends en{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Kr(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends en{constructor(e,t,i){super(e,t,i)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ps;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends en{constructor(e,t,i,s){super(e,t,i,s)}};jr.prototype.ValueTypeName="vector";var Qr=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=h.length;f<m;f+=2){let d=h[f],v=h[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dh=new Qr,ea=class{constructor(e){this.manager=e!==void 0?e:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Do=new vt,_c=new F,vc=new F,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_c.setFromMatrixPosition(e.matrixWorld),t.position.copy(_c),vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vc),t.updateMatrixWorld(),Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Do)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zs=class extends Os{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zo=class extends ko{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new zo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ks=class extends Ys{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ta=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hl="\\[\\]\\.:\\/",fd=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",pd="[^"+hl.replace("\\.","")+"]",md=/((?:WC+[\/:])*)/.source.replace("WC",ul),gd=/(WCOD+)?/.source.replace("WCOD",pd),_d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),yd=new RegExp("^"+md+gd+_d+vd+"$"),xd=["material","materials","bones","map"],Ho=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fd,"")}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Ho;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var yc=new vt,js=class{constructor(e,t,i=0,s=1/0){this.ray=new Ai(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yc),this}intersectObject(e,t=!0,i=[]){return Vo(e,this,i,t),i.sort(xc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vo(e[s],this,i,t);return i.sort(xc),i}};function xc(n,e){return n.distance-e.distance}function Vo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,l=r.length;a<l;a++)Vo(r[a],e,t,!0)}}var ai=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qs=class extends En{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function dl(n,e,t,i){let s=bd(i);switch(t){case el:return n*e;case nl:return n*e/s.components*s.byteLength;case ma:return n*e/s.components*s.byteLength;case il:return n*e*2/s.components*s.byteLength;case ga:return n*e*2/s.components*s.byteLength;case tl:return n*e*3/s.components*s.byteLength;case dn:return n*e*4/s.components*s.byteLength;case _a:return n*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ya:case ba:return Math.max(n,16)*Math.max(e,8)/4;case va:case xa:return Math.max(n,8)*Math.max(e,8)/2;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Da:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ka:case za:case Ha:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Va:case Ga:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bd(n){switch(n){case Mn:case Jo:return{byteLength:1,components:1};case us:case Ko:case ds:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case hi:case da:case Pn:return{byteLength:4,components:1};case jo:case Qo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Fh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sd(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort((d,v)=>d.start-v.start);let m=0;for(let d=1;d<f.length;d++){let v=f[m],_=f[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++m,f[m]=_)}f.length=m+1;for(let d=0,v=f.length;d<v;d++){let _=f[d];n.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:a}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$d=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Yd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,_f=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Sf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,cp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vp=`#define MATCAP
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qp=`#define PHONG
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
}`,$p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Jp=`#define TOON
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
}`,Kp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jp=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:wd,alphahash_pars_fragment:Ed,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Pd,aomap_pars_fragment:Id,batching_pars_vertex:Ld,batching_vertex:Dd,begin_vertex:Ud,beginnormal_vertex:Nd,bsdfs:Fd,iridescence_fragment:Od,bumpmap_pars_fragment:Bd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Vd,color_fragment:Gd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:qd,common:$d,cube_uv_reflection_fragment:Yd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:Jd,displacementmap_vertex:Kd,emissivemap_fragment:jd,emissivemap_pars_fragment:Qd,colorspace_fragment:ef,colorspace_pars_fragment:tf,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:rf,envmap_pars_vertex:af,envmap_physical_pars_fragment:_f,envmap_vertex:of,fog_vertex:lf,fog_pars_vertex:cf,fog_fragment:hf,fog_pars_fragment:uf,gradientmap_pars_fragment:df,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:vf,lights_toon_pars_fragment:yf,lights_phong_fragment:xf,lights_phong_pars_fragment:bf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:wf,lights_fragment_maps:Ef,lights_fragment_end:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Pf,map_fragment:If,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:Uf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Ff,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:kf,morphtarget_pars_vertex:zf,morphtarget_vertex:Hf,normal_fragment_begin:Vf,normal_fragment_maps:Gf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:qf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Kf,opaque_fragment:jf,packing:Qf,premultiplied_alpha_fragment:ep,project_vertex:tp,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:dp,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:_p,transmission_fragment:vp,transmission_pars_fragment:yp,uv_pars_fragment:xp,uv_pars_vertex:bp,uv_vertex:Mp,worldpos_vertex:Sp,background_vert:wp,background_frag:Ep,backgroundCube_vert:Tp,backgroundCube_frag:Ap,cube_vert:Rp,cube_frag:Cp,depth_vert:Pp,depth_frag:Ip,distanceRGBA_vert:Lp,distanceRGBA_frag:Dp,equirect_vert:Up,equirect_frag:Np,linedashed_vert:Fp,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:kp,meshlambert_vert:zp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Gp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:$p,meshphysical_vert:Yp,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Kp,points_vert:jp,points_frag:Qp,shadow_vert:em,shadow_frag:tm,sprite_vert:nm,sprite_frag:im},he={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},In={basic:{uniforms:Ft([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ft([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ye(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ft([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ft([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ft([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ye(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ft([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ft([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ft([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ft([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ft([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ft([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Ft([he.common,he.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Ft([he.lights,he.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};In.physical={uniforms:Ft([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var qa={r:0,b:0,g:0},Di=new xn,sm=new vt;function rm(n,e,t,i,s,r,a){let l=new Ye(0),c=r===!0?0:1,h,u,f=null,m=0,d=null;function v(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?t:e).get(w)),w}function _(b){let w=!1,C=v(b);C===null?p(l,c):C&&C.isColor&&(p(C,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,w){let C=v(w);C&&(C.isCubeTexture||C.mapping===er)?(u===void 0&&(u=new Ht(new ls(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Li(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Di.copy(w.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(Di)),u.material.toneMapped=je.getTransfer(C.colorSpace)!==tt,(f!==C||m!==C.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=C,m=C.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new Ht(new Ws(2,2),new bn({name:"BackgroundMaterial",uniforms:Li(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=je.getTransfer(C.colorSpace)!==tt,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||m!==C.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=C,m=C.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,w){b.getRGB(qa,cl(n)),i.buffers.color.setClear(qa.r,qa.g,qa.b,w,a)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(b,w=1){l.set(b),c=w,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(l,c)},render:_,addToRenderList:g,dispose:A}}function am(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function l(S,R,O,k,W){let Y=!1,X=f(k,O,R);r!==X&&(r=X,h(r.object)),Y=d(S,k,O,W),Y&&v(S,k,O,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(S,R,O,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function h(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function f(S,R,O){let k=O.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let Y=W[R.id];Y===void 0&&(Y={},W[R.id]=Y);let X=Y[k];return X===void 0&&(X=m(c()),Y[k]=X),X}function m(S){let R=[],O=[],k=[];for(let W=0;W<t;W++)R[W]=0,O[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,R,O,k){let W=r.attributes,Y=R.attributes,X=0,re=O.getAttributes();for(let G in re)if(re[G].location>=0){let H=W[G],ee=Y[G];if(ee===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),H===void 0||H.attribute!==ee||ee&&H.data!==ee.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function v(S,R,O,k){let W={},Y=R.attributes,X=0,re=O.getAttributes();for(let G in re)if(re[G].location>=0){let H=Y[G];H===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));let ee={};ee.attribute=H,H&&H.data&&(ee.data=H.data),W[G]=ee,X++}r.attributes=W,r.attributesNum=X,r.index=k}function _(){let S=r.newAttributes;for(let R=0,O=S.length;R<O;R++)S[R]=0}function g(S){p(S,0)}function p(S,R){let O=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;O[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),W[S]!==R&&(n.vertexAttribDivisor(S,R),W[S]=R)}function A(){let S=r.newAttributes,R=r.enabledAttributes;for(let O=0,k=R.length;O<k;O++)R[O]!==S[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function b(S,R,O,k,W,Y,X){X===!0?n.vertexAttribIPointer(S,R,O,W,Y):n.vertexAttribPointer(S,R,O,k,W,Y)}function w(S,R,O,k){_();let W=k.attributes,Y=O.getAttributes(),X=R.defaultAttributeValues;for(let re in Y){let G=Y[re];if(G.location>=0){let ce=W[re];if(ce===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){let H=ce.normalized,ee=ce.itemSize,ae=e.get(ce);if(ae===void 0)continue;let Ie=ae.buffer,Be=ae.type,Je=ae.bytesPerElement,J=Be===n.INT||Be===n.UNSIGNED_INT||ce.gpuType===da;if(ce.isInterleavedBufferAttribute){let Q=ce.data,_e=Q.stride,ke=ce.offset;if(Q.isInstancedInterleavedBuffer){for(let Re=0;Re<G.locationSize;Re++)p(G.location+Re,Q.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Re=0;Re<G.locationSize;Re++)g(G.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let Re=0;Re<G.locationSize;Re++)b(G.location+Re,ee/G.locationSize,Be,H,_e*Je,(ke+ee/G.locationSize*Re)*Je,J)}else{if(ce.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q,ce.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let Q=0;Q<G.locationSize;Q++)b(G.location+Q,ee/G.locationSize,Be,H,ee*Je,ee/G.locationSize*Q*Je,J)}}else if(X!==void 0){let H=X[re];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(G.location,H);break;case 3:n.vertexAttrib3fv(G.location,H);break;case 4:n.vertexAttrib4fv(G.location,H);break;default:n.vertexAttrib1fv(G.location,H)}}}}A()}function C(){L();for(let S in i){let R=i[S];for(let O in R){let k=R[O];for(let W in k)u(k[W].object),delete k[W];delete R[O]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let O in R){let k=R[O];for(let W in k)u(k[W].object),delete k[W];delete R[O]}delete i[S.id]}function I(S){for(let R in i){let O=i[R];if(O[S.id]===void 0)continue;let k=O[S.id];for(let W in k)u(k[W].object),delete k[W];delete O[S.id]}}function L(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:g,disableUnusedAttributes:A}}function om(n,e,t){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function a(h,u,f){f!==0&&(n.drawArraysInstanced(i,h,u,f),t.update(u,i,f))}function l(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v];t.update(d,i,1)}function c(h,u,f,m){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<h.length;v++)a(h[v],u[v],m[v]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,u,0,m,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_]*m[_];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function lm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==dn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(I){let L=I===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Mn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Pn&&!L)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:C,maxSamples:T}}function cm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new cn,l=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let d=f.length!==0||m||i!==0||s;return s=m,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){t=u(f,m,0)},this.setState=function(f,m,d){let v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||v===null||v.length===0||r&&!g)r?u(null):h();else{let A=r?0:i,b=A*4,w=p.clippingState||null;c.value=w,w=u(v,m,b,d);for(let C=0;C!==b;++C)w[C]=t[C];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,m,d,v){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,v!==!0||g===null){let p=d+_*4,A=m.matrixWorldInverse;l.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,w=d;b!==_;++b,w+=4)a.copy(f[b]).applyMatrix4(A,l),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function hm(n){let e=new WeakMap;function t(a,l){return l===ca?a.mapping=Pi:l===ha&&(a.mapping=Ii),a}function i(a){if(a&&a.isTexture){let l=a.mapping;if(l===ca||l===ha)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Gr(c.height);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _s=4,fh=[.125,.215,.35,.446,.526,.582],Fi=20,fl=new Zs,ph=new Ye,pl=null,ml=0,gl=0,_l=!1,Ni=(1+Math.sqrt(5))/2,gs=1/Ni,mh=[new F(-Ni,gs,0),new F(Ni,gs,0),new F(-gs,0,Ni),new F(gs,0,Ni),new F(0,Ni,-gs),new F(0,Ni,gs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],um=new F,Za=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=um}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=_l,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:ds,format:dn,colorSpace:Ti,depthBuffer:!1},s=gh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dm(r)),this._blurMaterial=fm(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,fl)}_sceneToCubeUV(e,t,i,s,r){let c=new Ut(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,d=f.toneMapping;f.getClearColor(ph),f.toneMapping=Wn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new Ri({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new Ht(new ls,_),p=!1,A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,p=!0):(_.color.copy(ph),p=!0);for(let b=0;b<6;b++){let w=b%3;w===0?(c.up.set(0,h[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):w===1?(c.up.set(0,0,h[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,h[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let C=this._cubeSize;$a(s,w*C,b>2?C:0,C,C),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=m,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Pi||e.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let c=this._cubeSize;$a(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=mh[(s-r-1)%mh.length];this._blur(e,r-1,r,a,l)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,l){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ht(this._lodPlanes[s],h),m=h.uniforms,d=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),_=r/v,g=isFinite(r)?1+Math.floor(u*_):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);let p=[],A=0;for(let I=0;I<Fi;++I){let L=I/_,M=Math.exp(-L*L/2);p.push(M),I===0?A+=M:I<g&&(A+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/A;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=a==="latitudinal",l&&(m.poleAxis.value=l);let{_lodMax:b}=this;m.dTheta.value=v,m.mipInt.value=b-i;let w=this._sizeLods[s],C=3*w*(s>b-_s?s-b+_s:0),T=4*(this._cubeSize-w);$a(t,C,T,3*w,2*w),c.setRenderTarget(t),c.render(f,fl)}};function dm(n){let e=[],t=[],i=[],s=n,r=n-_s+1+fh.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);t.push(l);let c=1/l;a>n-_s?c=fh[a-n+_s-1]:a===0&&(c=0),i.push(c);let h=1/(l-2),u=-h,f=1+h,m=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,v=6,_=3,g=2,p=1,A=new Float32Array(_*v*d),b=new Float32Array(g*v*d),w=new Float32Array(p*v*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,L=T>2?0:-1,M=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];A.set(M,_*v*T),b.set(m,g*v*T);let S=[T,T,T,T,T,T];w.set(S,p*v*T)}let C=new An;C.setAttribute("position",new jt(A,_)),C.setAttribute("uv",new jt(b,g)),C.setAttribute("faceIndex",new jt(w,p)),e.push(C),s>_s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gh(n,e,t){let i=new Tn(n,e,t);return i.texture.mapping=er,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fm(n,e,t){let i=new Float32Array(Fi),s=new F(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function _h(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function vh(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pm(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){let c=l.mapping,h=c===ca||c===ha,u=c===Pi||c===Ii;if(h||u){let f=e.get(l),m=f!==void 0?f.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return t===null&&(t=new Za(n)),f=h?t.fromEquirectangular(l,f):t.fromCubemap(l,f),f.texture.pmremVersion=l.pmremVersion,e.set(l,f),f.texture;if(f!==void 0)return f.texture;{let d=l.image;return h&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Za(n)),f=h?t.fromEquirectangular(l):t.fromCubemap(l),f.texture.pmremVersion=l.pmremVersion,e.set(l,f),l.addEventListener("dispose",r),f.texture):null}}}return l}function s(l){let c=0,h=6;for(let u=0;u<h;u++)l[u]!==void 0&&c++;return c===h}function r(l){let c=l.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function mm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gm(n,e,t,i){let s={},r=new WeakMap;function a(f){let m=f.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(f,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function c(f){let m=f.attributes;for(let d in m)e.update(m[d],n.ARRAY_BUFFER)}function h(f){let m=[],d=f.index,v=f.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let b=0,w=A.length;b<w;b+=3){let C=A[b+0],T=A[b+1],I=A[b+2];m.push(C,T,T,I,I,C)}}else if(v!==void 0){let A=v.array;_=v.version;for(let b=0,w=A.length/3-1;b<w;b+=3){let C=b+0,T=b+1,I=b+2;m.push(C,T,T,I,I,C)}}else return;let g=new(ll(m)?Fs:Ns)(m,1);g.version=_;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){let m=r.get(f);if(m){let d=f.index;d!==null&&m.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:l,update:c,getWireframeAttribute:u}}function _m(n,e,t){let i;function s(m){i=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function c(m,d){n.drawElements(i,d,r,m*a),t.update(d,i,1)}function h(m,d,v){v!==0&&(n.drawElementsInstanced(i,d,r,m*a,v),t.update(d,i,v))}function u(m,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,v);let g=0;for(let p=0;p<v;p++)g+=d[p];t.update(g,i,1)}function f(m,d,v,_){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)h(m[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,_,0,v);let p=0;for(let A=0;A<v;A++)p+=d[A]*_[A];t.update(p,i,1)}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function vm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ym(n,e,t){let i=new WeakMap,s=new gt;function r(a,l,c){let h=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,m=i.get(l);if(m===void 0||m.count!==f){let M=function(){I.dispose(),i.delete(l),l.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],b=0;d===!0&&(b=1),v===!0&&(b=2),_===!0&&(b=3);let w=l.attributes.position.count*b,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*C*4*f),I=new Us(T,w,C,f);I.type=Pn,I.needsUpdate=!0;let L=b*4;for(let S=0;S<f;S++){let R=g[S],O=p[S],k=A[S],W=w*C*4*S;for(let Y=0;Y<R.count;Y++){let X=Y*L;d===!0&&(s.fromBufferAttribute(R,Y),T[W+X+0]=s.x,T[W+X+1]=s.y,T[W+X+2]=s.z,T[W+X+3]=0),v===!0&&(s.fromBufferAttribute(O,Y),T[W+X+4]=s.x,T[W+X+5]=s.y,T[W+X+6]=s.z,T[W+X+7]=0),_===!0&&(s.fromBufferAttribute(k,Y),T[W+X+8]=s.x,T[W+X+9]=s.y,T[W+X+10]=s.z,T[W+X+11]=k.itemSize===4?s.w:1)}}m={count:f,texture:I,size:new Oe(w,C)},i.set(l,m),l.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let v=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function xm(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var Oh=new Qt,yh=new Hs(1,1),Bh=new Us,kh=new Hr,zh=new Bs,xh=[],bh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),wh=new Float32Array(4);function ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ka(n,e){let t=bh[e];t===void 0&&(t=new Int32Array(e),bh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function Sm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function wm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function Em(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(St(t,i))return;wh.set(i),n.uniformMatrix2fv(this.addr,!1,wh),wt(t,i)}}function Tm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(St(t,i))return;Sh.set(i),n.uniformMatrix3fv(this.addr,!1,Sh),wt(t,i)}}function Am(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(St(t,i))return;Mh.set(i),n.uniformMatrix4fv(this.addr,!1,Mh),wt(t,i)}}function Rm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function Pm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function Im(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Lm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function Nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function Fm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yh.compareFunction=rl,r=yh):r=Oh,t.setTexture2D(e||r,s)}function Om(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kh,s)}function Bm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||zh,s)}function km(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bh,s)}function zm(n){switch(n){case 5126:return bm;case 35664:return Mm;case 35665:return Sm;case 35666:return wm;case 35674:return Em;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return km}}function Hm(n,e){n.uniform1fv(this.addr,e)}function Vm(n,e){let t=ys(e,this.size,2);n.uniform2fv(this.addr,t)}function Gm(n,e){let t=ys(e,this.size,3);n.uniform3fv(this.addr,t)}function Wm(n,e){let t=ys(e,this.size,4);n.uniform4fv(this.addr,t)}function Xm(n,e){let t=ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qm(n,e){let t=ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $m(n,e){let t=ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ym(n,e){n.uniform1iv(this.addr,e)}function Zm(n,e){n.uniform2iv(this.addr,e)}function Jm(n,e){n.uniform3iv(this.addr,e)}function Km(n,e){n.uniform4iv(this.addr,e)}function jm(n,e){n.uniform1uiv(this.addr,e)}function Qm(n,e){n.uniform2uiv(this.addr,e)}function eg(n,e){n.uniform3uiv(this.addr,e)}function tg(n,e){n.uniform4uiv(this.addr,e)}function ng(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);St(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Oh,r[a])}function ig(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);St(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kh,r[a])}function sg(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);St(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zh,r[a])}function rg(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);St(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bh,r[a])}function ag(n){switch(n){case 5126:return Hm;case 35664:return Vm;case 35665:return Gm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return $m;case 5124:case 35670:return Ym;case 35667:case 35671:return Zm;case 35668:case 35672:return Jm;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Qm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}var yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zm(t.type)}},xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ag(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Eh(n,e){n.seq.push(e),n.map[e.id]=e}function og(n,e,t){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),a=vl.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){Eh(t,h===void 0?new yl(l,n,e):new xl(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new bl(l),Eh(t,f)),t=f}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);og(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Th(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lg=37297,cg=0;function hg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var Ah=new Ge;function ug(n){je._getMatrix(Ah,je.workingColorSpace,n);let e=`mat3( ${Ah.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case Is:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hg(n.getShaderSource(e),l)}else return r}function dg(n,e){let t=ug(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fg(n,e){let t;switch(e){case Wc:t="Linear";break;case Xc:t="Reinhard";break;case qc:t="Cineon";break;case $c:t="ACESFilmic";break;case Zc:t="AgX";break;case Jc:t="Neutral";break;case Yc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ya=new F;function pg(){je.getLuminanceCoefficients(Ya);let n=Ya.x.toFixed(4),e=Ya.y.toFixed(4),t=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function gg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _g(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function or(n){return n!==""}function Ch(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(vg,xg)}var yg=new Map;function xg(n,e){let t=qe[e];if(t===void 0){let i=yg.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ml(t)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(n){return n.replace(bg,Mg)}function Mg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function wg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pi:case Ii:e="ENVMAP_TYPE_CUBE";break;case er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Eg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ii&&(e="ENVMAP_MODE_REFRACTION"),e}function Tg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yo:e="ENVMAP_BLENDING_MULTIPLY";break;case Vc:e="ENVMAP_BLENDING_MIX";break;case Gc:e="ENVMAP_BLENDING_ADD";break}return e}function Ag(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=Sg(t),h=wg(t),u=Eg(t),f=Tg(t),m=Ag(t),d=mg(t),v=gg(r),_=s.createProgram(),g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(or).join(`
`),p.length>0&&(p+=`
`)):(g=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Wn?fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,dg("linearToOutputTexel",t.outputColorSpace),pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Ml(a),a=Ch(a,t),a=Ph(a,t),l=Ml(l),l=Ch(l,t),l=Ph(l,t),a=Ih(a),l=Ih(l),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=A+g+a,w=A+p+l,C=Th(s,s.VERTEX_SHADER,b),T=Th(s,s.FRAGMENT_SHADER,w);s.attachShader(_,C),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(T)||"",Y=O.trim(),X=k.trim(),re=W.trim(),G=!0,ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,T);else{let H=Rh(s,C,"vertex"),ee=Rh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+H+`
`+ee)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||re==="")&&(ce=!1);ce&&(R.diagnostics={runnable:G,programLog:Y,vertexShader:{log:X,prefix:g},fragmentShader:{log:re,prefix:p}})}s.deleteShader(C),s.deleteShader(T),L=new vs(s,_),M=_g(s,_)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,lg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}var Cg=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wl(e),t.set(e,i)),i}},wl=class{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}};function Pg(n,e,t,i,s,r,a){let l=new os,c=new Sl,h=new Set,u=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,S,R,O,k){let W=O.fog,Y=k.geometry,X=M.isMeshStandardMaterial?O.environment:null,re=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),G=re&&re.mapping===er?re.image.height:null,ce=v[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let H=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=H!==void 0?H.length:0,ae=0;Y.morphAttributes.position!==void 0&&(ae=1),Y.morphAttributes.normal!==void 0&&(ae=2),Y.morphAttributes.color!==void 0&&(ae=3);let Ie,Be,Je,J;if(ce){let et=In[ce];Ie=et.vertexShader,Be=et.fragmentShader}else Ie=M.vertexShader,Be=M.fragmentShader,c.update(M),Je=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);let Q=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,Re=k.isBatchedMesh===!0,Ke=!!M.map,It=!!M.matcap,P=!!re,dt=!!M.aoMap,Ve=!!M.lightMap,Ne=!!M.bumpMap,be=!!M.normalMap,ft=!!M.displacementMap,Me=!!M.emissiveMap,Xe=!!M.metalnessMap,At=!!M.roughnessMap,xt=M.anisotropy>0,E=M.clearcoat>0,y=M.dispersion>0,B=M.iridescence>0,Z=M.sheen>0,j=M.transmission>0,$=xt&&!!M.anisotropyMap,Ae=E&&!!M.clearcoatMap,oe=E&&!!M.clearcoatNormalMap,we=E&&!!M.clearcoatRoughnessMap,Ee=B&&!!M.iridescenceMap,ie=B&&!!M.iridescenceThicknessMap,fe=Z&&!!M.sheenColorMap,Ue=Z&&!!M.sheenRoughnessMap,Te=!!M.specularMap,ue=!!M.specularColorMap,We=!!M.specularIntensityMap,D=j&&!!M.transmissionMap,se=j&&!!M.thicknessMap,le=!!M.gradientMap,me=!!M.alphaMap,te=M.alphaTest>0,K=!!M.alphaHash,xe=!!M.extensions,ze=Wn;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ze=n.toneMapping);let lt={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:Ie,fragmentShader:Be,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Re,batchingColor:Re&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ti,alphaToCoverage:!!M.alphaToCoverage,map:Ke,matcap:It,envMap:P,envMapMode:P&&re.mapping,envMapCubeUVHeight:G,aoMap:dt,lightMap:Ve,bumpMap:Ne,normalMap:be,displacementMap:m&&ft,emissiveMap:Me,normalMapObjectSpace:be&&M.normalMapType===eh,normalMapTangentSpace:be&&M.normalMapType===sl,metalnessMap:Xe,roughnessMap:At,anisotropy:xt,anisotropyMap:$,clearcoat:E,clearcoatMap:Ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:y,iridescence:B,iridescenceMap:Ee,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:fe,sheenRoughnessMap:Ue,specularMap:Te,specularColorMap:ue,specularIntensityMap:We,transmission:j,transmissionMap:D,thicknessMap:se,gradientMap:le,opaque:M.transparent===!1&&M.blending===wi&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:te,alphaHash:K,combine:M.combine,mapUv:Ke&&_(M.map.channel),aoMapUv:dt&&_(M.aoMap.channel),lightMapUv:Ve&&_(M.lightMap.channel),bumpMapUv:Ne&&_(M.bumpMap.channel),normalMapUv:be&&_(M.normalMap.channel),displacementMapUv:ft&&_(M.displacementMap.channel),emissiveMapUv:Me&&_(M.emissiveMap.channel),metalnessMapUv:Xe&&_(M.metalnessMap.channel),roughnessMapUv:At&&_(M.roughnessMap.channel),anisotropyMapUv:$&&_(M.anisotropyMap.channel),clearcoatMapUv:Ae&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(M.sheenRoughnessMap.channel),specularMapUv:Te&&_(M.specularMap.channel),specularColorMapUv:ue&&_(M.specularColorMap.channel),specularIntensityMapUv:We&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:se&&_(M.thicknessMap.channel),alphaMapUv:me&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(be||xt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Ke||me),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ke&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Vt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(A(S,M),b(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function A(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),S.gradientMap&&l.enable(22),M.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reversedDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),M.push(l.mask)}function w(M){let S=v[M.type],R;if(S){let O=In[S];R=uh.clone(O.uniforms)}else R=M.uniforms;return R}function C(M,S){let R;for(let O=0,k=u.length;O<k;O++){let W=u[O];if(W.cacheKey===S){R=W,++R.usedTimes;break}}return R===void 0&&(R=new Rg(n,S,M,r),u.push(R)),R}function T(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function I(M){c.remove(M)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:L}}function Ig(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,m,d,v,_,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:m,material:d,groupOrder:v,renderOrder:f.renderOrder,z:_,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=d,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=_,p.group=g),e++,p}function l(f,m,d,v,_,g){let p=a(f,m,d,v,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,m,d,v,_,g){let p=a(f,m,d,v,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function h(f,m){t.length>1&&t.sort(f||Lg),i.length>1&&i.sort(m||Dh),s.length>1&&s.sort(m||Dh)}function u(){for(let f=e,m=n.length;f<m;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Uh,n.set(i,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ug(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ye};break;case"SpotLight":t={position:new F,direction:new F,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Ng(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fg=0;function Og(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bg(n){let e=new Ug,t=Ng(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new F);let s=new F,r=new vt,a=new vt;function l(h){let u=0,f=0,m=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,v=0,_=0,g=0,p=0,A=0,b=0,w=0,C=0,T=0,I=0;h.sort(Og);for(let M=0,S=h.length;M<S;M++){let R=h[M],O=R.color,k=R.intensity,W=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=O.r*k,f+=O.g*k,m+=O.b*k;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],k);I++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let re=R.shadow,G=t.get(R);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=R.shadow.matrix,A++}i.directional[d]=X,d++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(k),X.distance=W,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[_]=X;let re=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,re.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=re.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Y,w++}_++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(O).multiplyScalar(k),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=X,g++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let re=R.shadow,G=t.get(R);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,G.shadowCameraNear=re.camera.near,G.shadowCameraFar=re.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=Y,i.pointShadowMatrix[v]=R.shadow.matrix,b++}i.point[v]=X,v++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(k),X.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=m;let L=i.hash;(L.directionalLength!==d||L.pointLength!==v||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==A||L.numPointShadows!==b||L.numSpotShadows!==w||L.numSpotMaps!==C||L.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,L.directionalLength=d,L.pointLength=v,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=A,L.numPointShadows=b,L.numSpotShadows=w,L.numSpotMaps=C,L.numLightProbes=I,i.version=Fg++)}function c(h,u){let f=0,m=0,d=0,v=0,_=0,g=u.matrixWorldInverse;for(let p=0,A=h.length;p<A;p++){let b=h[p];if(b.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(b.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let w=i.point[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),_++}}}return{setup:l,setupView:c,state:i}}function Nh(n){let e=new Bg(n),t=[],i=[];function s(u){h.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function kg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Nh(n),e.set(s,[l])):r>=a.length?(l=new Nh(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Vg(n,e,t){let i=new hs,s=new Oe,r=new Oe,a=new gt,l=new Wr({depthPacking:Qc}),c=new Xr,h={},u=t.maxTextureSize,f={[Vn]:Vt,[Vt]:Vn,[Cn]:Cn},m=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:zg,fragmentShader:Hg}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let v=new An;v.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(v,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let p=this.type;this.render=function(T,I,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Gn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==Rn&&this.type===Rn,W=p===Rn&&this.type!==Rn;for(let Y=0,X=T.length;Y<X;Y++){let re=T[Y],G=re.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ce=G.getFrameExtents();if(s.multiply(ce),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,G.mapSize.y=r.y)),G.map===null||k===!0||W===!0){let ee=this.type!==Rn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new Tn(s.x,s.y,ee),G.map.texture.name=re.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let H=G.getViewportCount();for(let ee=0;ee<H;ee++){let ae=G.getViewport(ee);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),O.viewport(a),G.updateMatrices(re,ee),i=G.getFrustum(),w(I,L,G.camera,re,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&A(G,L),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,S,R)};function A(T,I){let L=e.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(I,null,L,m,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(I,null,L,d,_,null)}function b(T,I,L,M){let S=null,R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=L.isPointLight===!0?c:l,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=S.uuid,k=I.uuid,W=h[O];W===void 0&&(W={},h[O]=W);let Y=W[k];Y===void 0&&(Y=S.clone(),W[k]=Y,I.addEventListener("dispose",C)),S=Y}if(S.visible=I.visible,S.wireframe=I.wireframe,M===Rn?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=L}return S}function w(T,I,L,M,S){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Rn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let k=e.update(T),W=T.material;if(Array.isArray(W)){let Y=k.groups;for(let X=0,re=Y.length;X<re;X++){let G=Y[X],ce=W[G.materialIndex];if(ce&&ce.visible){let H=b(T,ce,M,S);T.onBeforeShadow(n,T,I,L,k,H,G),n.renderBufferDirect(L,null,k,H,T,G),T.onAfterShadow(n,T,I,L,k,H,G)}}}else if(W.visible){let Y=b(T,W,M,S);T.onBeforeShadow(n,T,I,L,k,Y,null),n.renderBufferDirect(L,null,k,Y,T,null),T.onAfterShadow(n,T,I,L,k,Y,null)}}let O=T.children;for(let k=0,W=O.length;k<W;k++)w(O[k],I,L,M,S)}function C(T){T.target.removeEventListener("dispose",C);for(let L in h){let M=h[L],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Gg={[na]:ia,[sa]:oa,[ra]:la,[Ei]:aa,[ia]:na,[oa]:sa,[la]:ra,[aa]:Ei};function Wg(n,e){function t(){let D=!1,se=new gt,le=null,me=new gt(0,0,0,0);return{setMask:function(te){le!==te&&!D&&(n.colorMask(te,te,te,te),le=te)},setLocked:function(te){D=te},setClear:function(te,K,xe,ze,lt){lt===!0&&(te*=ze,K*=ze,xe*=ze),se.set(te,K,xe,ze),me.equals(se)===!1&&(n.clearColor(te,K,xe,ze),me.copy(se))},reset:function(){D=!1,le=null,me.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,le=null,me=null,te=null;return{setReversed:function(K){if(se!==K){let xe=e.get("EXT_clip_control");K?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),se=K;let ze=te;te=null,this.setClear(ze)}},getReversed:function(){return se},setTest:function(K){K?Q(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(K){le!==K&&!D&&(n.depthMask(K),le=K)},setFunc:function(K){if(se&&(K=Gg[K]),me!==K){switch(K){case na:n.depthFunc(n.NEVER);break;case ia:n.depthFunc(n.ALWAYS);break;case sa:n.depthFunc(n.LESS);break;case Ei:n.depthFunc(n.LEQUAL);break;case ra:n.depthFunc(n.EQUAL);break;case aa:n.depthFunc(n.GEQUAL);break;case oa:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=K}},setLocked:function(K){D=K},setClear:function(K){te!==K&&(se&&(K=1-K),n.clearDepth(K),te=K)},reset:function(){D=!1,le=null,me=null,te=null,se=!1}}}function s(){let D=!1,se=null,le=null,me=null,te=null,K=null,xe=null,ze=null,lt=null;return{setTest:function(et){D||(et?Q(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(et){se!==et&&!D&&(n.stencilMask(et),se=et)},setFunc:function(et,Nn,wn){(le!==et||me!==Nn||te!==wn)&&(n.stencilFunc(et,Nn,wn),le=et,me=Nn,te=wn)},setOp:function(et,Nn,wn){(K!==et||xe!==Nn||ze!==wn)&&(n.stencilOp(et,Nn,wn),K=et,xe=Nn,ze=wn)},setLocked:function(et){D=et},setClear:function(et){lt!==et&&(n.clearStencil(et),lt=et)},reset:function(){D=!1,se=null,le=null,me=null,te=null,K=null,xe=null,ze=null,lt=null}}}let r=new t,a=new i,l=new s,c=new WeakMap,h=new WeakMap,u={},f={},m=new WeakMap,d=[],v=null,_=!1,g=null,p=null,A=null,b=null,w=null,C=null,T=null,I=new Ye(0,0,0),L=0,M=!1,S=null,R=null,O=null,k=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=re>=1):G.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=re>=2);let ce=null,H={},ee=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),Ie=new gt().fromArray(ee),Be=new gt().fromArray(ae);function Je(D,se,le,me){let te=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<le;xe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(se+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return K}let J={};J[n.TEXTURE_2D]=Je(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Ei),Ne(!1),be(Go),Q(n.CULL_FACE),dt(Gn);function Q(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function _e(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ke(D,se){return f[D]!==se?(n.bindFramebuffer(D,se),f[D]=se,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Re(D,se){let le=d,me=!1;if(D){le=m.get(se),le===void 0&&(le=[],m.set(se,le));let te=D.textures;if(le.length!==te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let K=0,xe=te.length;K<xe;K++)le[K]=n.COLOR_ATTACHMENT0+K;le.length=te.length,me=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,me=!0);me&&n.drawBuffers(le)}function Ke(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let It={[ti]:n.FUNC_ADD,[Ec]:n.FUNC_SUBTRACT,[Tc]:n.FUNC_REVERSE_SUBTRACT};It[Ac]=n.MIN,It[Rc]=n.MAX;let P={[Cc]:n.ZERO,[Pc]:n.ONE,[Ic]:n.SRC_COLOR,[Ur]:n.SRC_ALPHA,[Oc]:n.SRC_ALPHA_SATURATE,[Nc]:n.DST_COLOR,[Dc]:n.DST_ALPHA,[Lc]:n.ONE_MINUS_SRC_COLOR,[Nr]:n.ONE_MINUS_SRC_ALPHA,[Fc]:n.ONE_MINUS_DST_COLOR,[Uc]:n.ONE_MINUS_DST_ALPHA,[Bc]:n.CONSTANT_COLOR,[kc]:n.ONE_MINUS_CONSTANT_COLOR,[zc]:n.CONSTANT_ALPHA,[Hc]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(D,se,le,me,te,K,xe,ze,lt,et){if(D===Gn){_===!0&&(_e(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),D!==wc){if(D!==g||et!==M){if((p!==ti||w!==ti)&&(n.blendEquation(n.FUNC_ADD),p=ti,w=ti),et)switch(D){case wi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFunc(n.ONE,n.ONE);break;case qo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $o:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,b=null,C=null,T=null,I.set(0,0,0),L=0,g=D,M=et}return}te=te||se,K=K||le,xe=xe||me,(se!==p||te!==w)&&(n.blendEquationSeparate(It[se],It[te]),p=se,w=te),(le!==A||me!==b||K!==C||xe!==T)&&(n.blendFuncSeparate(P[le],P[me],P[K],P[xe]),A=le,b=me,C=K,T=xe),(ze.equals(I)===!1||lt!==L)&&(n.blendColor(ze.r,ze.g,ze.b,lt),I.copy(ze),L=lt),g=D,M=!1}function Ve(D,se){D.side===Cn?_e(n.CULL_FACE):Q(n.CULL_FACE);let le=D.side===Vt;se&&(le=!le),Ne(le),D.blending===wi&&D.transparent===!1?dt(Gn):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let me=D.stencilWrite;l.setTest(me),me&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function be(D){D!==bc?(Q(n.CULL_FACE),D!==R&&(D===Go?n.cullFace(n.BACK):D===Mc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),R=D}function ft(D){D!==O&&(X&&n.lineWidth(D),O=D)}function Me(D,se,le){D?(Q(n.POLYGON_OFFSET_FILL),(k!==se||W!==le)&&(n.polygonOffset(se,le),k=se,W=le)):_e(n.POLYGON_OFFSET_FILL)}function Xe(D){D?Q(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function At(D){D===void 0&&(D=n.TEXTURE0+Y-1),ce!==D&&(n.activeTexture(D),ce=D)}function xt(D,se,le){le===void 0&&(ce===null?le=n.TEXTURE0+Y-1:le=ce);let me=H[le];me===void 0&&(me={type:void 0,texture:void 0},H[le]=me),(me.type!==D||me.texture!==se)&&(ce!==le&&(n.activeTexture(le),ce=le),n.bindTexture(D,se||J[D]),me.type=D,me.texture=se)}function E(){let D=H[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){Ie.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ie.copy(D))}function Ue(D){Be.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Be.copy(D))}function Te(D,se){let le=h.get(se);le===void 0&&(le=new WeakMap,h.set(se,le));let me=le.get(D);me===void 0&&(me=n.getUniformBlockIndex(se,D.name),le.set(D,me))}function ue(D,se){let me=h.get(se).get(D);c.get(se)!==me&&(n.uniformBlockBinding(se,me,D.__bindingPointIndex),c.set(se,me))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,H={},f={},m=new WeakMap,d=[],v=null,_=!1,g=null,p=null,A=null,b=null,w=null,C=null,T=null,I=new Ye(0,0,0),L=0,M=!1,S=null,R=null,O=null,k=null,W=null,Ie.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Q,disable:_e,bindFramebuffer:ke,drawBuffers:Re,useProgram:Ke,setBlending:dt,setMaterial:Ve,setFlipSided:Ne,setCullFace:be,setLineWidth:ft,setPolygonOffset:Me,setScissorTest:Xe,activeTexture:At,bindTexture:xt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:Ee,texImage3D:ie,updateUBOMapping:Te,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:we,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:Ae,scissor:fe,viewport:Ue,reset:We}}function Xg(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Oe,u=new WeakMap,f,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,y){return d?new OffscreenCanvas(E,y):Ds("canvas")}function _(E,y,B){let Z=1,j=xt(E);if((j.width>B||j.height>B)&&(Z=B/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let $=Math.floor(Z*j.width),Ae=Math.floor(Z*j.height);f===void 0&&(f=v($,Ae));let oe=y?v($,Ae):f;return oe.width=$,oe.height=Ae,oe.getContext("2d").drawImage(E,0,0,$,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+Ae+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,y,B,Z,j=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=y;if(y===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),y===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),y===n.RGBA){let Ae=j?Is:je.getTransfer(Z);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Ae===tt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function w(E,y){let B;return E?y===null||y===hi||y===fs?B=n.DEPTH24_STENCIL8:y===Pn?B=n.DEPTH32F_STENCIL8:y===us&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===fs?B=n.DEPTH_COMPONENT24:y===Pn?B=n.DEPTH_COMPONENT32F:y===us&&(B=n.DEPTH_COMPONENT16),B}function C(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==yn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),L(y),y.isVideoTexture&&u.delete(y)}function I(E){let y=E.target;y.removeEventListener("dispose",I),S(y)}function L(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,Z=m.get(B);if(Z){let j=Z[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(E),Object.keys(Z).length===0&&m.delete(B)}i.remove(E)}function M(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,Z=m.get(B);delete Z[y.__cacheKey],a.memory.textures--}function S(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let j=0;j<y.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(y.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[Z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let Z=0,j=B.length;Z<j;Z++){let $=i.get(B[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(B[Z])}i.remove(E)}let R=0;function O(){R=0}function k(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Y(E,y){let B=i.get(E);if(E.isVideoTexture&&Xe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function X(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){J(B,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function re(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){J(B,E,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function G(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Q(B,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let ce={[Fr]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[Or]:n.MIRRORED_REPEAT},H={[hn]:n.NEAREST,[Kc]:n.NEAREST_MIPMAP_NEAREST,[tr]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[ua]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},ee={[th]:n.NEVER,[oh]:n.ALWAYS,[nh]:n.LESS,[rl]:n.LEQUAL,[ih]:n.EQUAL,[ah]:n.GEQUAL,[sh]:n.GREATER,[rh]:n.NOTEQUAL};function ae(E,y){if(y.type===Pn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===yn||y.magFilter===ua||y.magFilter===tr||y.magFilter===ci||y.minFilter===yn||y.minFilter===ua||y.minFilter===tr||y.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ce[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ce[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ce[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,H[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,H[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==tr&&y.minFilter!==ci||y.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ie(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let Z=y.source,j=m.get(Z);j===void 0&&(j={},m.set(Z,j));let $=W(y);if($!==E.__cacheKey){j[$]===void 0&&(j[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[$].usedTimes++;let Ae=j[E.__cacheKey];Ae!==void 0&&(j[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(y)),E.__cacheKey=$,E.__webglTexture=j[$].texture}return B}function Be(E,y,B){return Math.floor(Math.floor(E/B)/y)}function Je(E,y,B,Z){let $=E.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,Z,y.data);else{$.sort((ie,fe)=>ie.start-fe.start);let Ae=0;for(let ie=1;ie<$.length;ie++){let fe=$[Ae],Ue=$[ie],Te=fe.start+fe.count,ue=Be(Ue.start,y.width,4),We=Be(fe.start,y.width,4);Ue.start<=Te+1&&ue===We&&Be(Ue.start+Ue.count-1,y.width,4)===ue?fe.count=Math.max(fe.count,Ue.start+Ue.count-fe.start):(++Ae,$[Ae]=Ue)}$.length=Ae+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ie=0,fe=$.length;ie<fe;ie++){let Ue=$[ie],Te=Math.floor(Ue.start/4),ue=Math.ceil(Ue.count/4),We=Te%y.width,D=Math.floor(Te/y.width),se=ue,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,We,D,se,le,B,Z,y.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function J(E,y,B){let Z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=n.TEXTURE_3D);let j=Ie(E,y),$=y.source;t.bindTexture(Z,E.__webglTexture,n.TEXTURE0+B);let Ae=i.get($);if($.version!==Ae.__version||j===!0){t.activeTexture(n.TEXTURE0+B);let oe=je.getPrimaries(je.workingColorSpace),we=y.colorSpace===Xn?null:je.getPrimaries(y.colorSpace),Ee=y.colorSpace===Xn||oe===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ie=_(y.image,!1,s.maxTextureSize);ie=At(y,ie);let fe=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),Te=b(y.internalFormat,fe,Ue,y.colorSpace,y.isVideoTexture);ae(Z,y);let ue,We=y.mipmaps,D=y.isVideoTexture!==!0,se=Ae.__version===void 0||j===!0,le=$.dataReady,me=C(y,ie);if(y.isDepthTexture)Te=w(y.format===ps,y.type),se&&(D?t.texStorage2D(n.TEXTURE_2D,1,Te,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Te,ie.width,ie.height,0,fe,Ue,null));else if(y.isDataTexture)if(We.length>0){D&&se&&t.texStorage2D(n.TEXTURE_2D,me,Te,We[0].width,We[0].height);for(let te=0,K=We.length;te<K;te++)ue=We[te],D?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ue.width,ue.height,fe,Ue,ue.data):t.texImage2D(n.TEXTURE_2D,te,Te,ue.width,ue.height,0,fe,Ue,ue.data);y.generateMipmaps=!1}else D?(se&&t.texStorage2D(n.TEXTURE_2D,me,Te,ie.width,ie.height),le&&Je(y,ie,fe,Ue)):t.texImage2D(n.TEXTURE_2D,0,Te,ie.width,ie.height,0,fe,Ue,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Te,We[0].width,We[0].height,ie.depth);for(let te=0,K=We.length;te<K;te++)if(ue=We[te],y.format!==dn)if(fe!==null)if(D){if(le)if(y.layerUpdates.size>0){let xe=dl(ue.width,ue.height,y.format,y.type);for(let ze of y.layerUpdates){let lt=ue.data.subarray(ze*xe/ue.data.BYTES_PER_ELEMENT,(ze+1)*xe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,ze,ue.width,ue.height,1,fe,lt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ie.depth,fe,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Te,ue.width,ue.height,ie.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ie.depth,fe,Ue,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Te,ue.width,ue.height,ie.depth,0,fe,Ue,ue.data)}else{D&&se&&t.texStorage2D(n.TEXTURE_2D,me,Te,We[0].width,We[0].height);for(let te=0,K=We.length;te<K;te++)ue=We[te],y.format!==dn?fe!==null?D?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ue.width,ue.height,fe,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Te,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ue.width,ue.height,fe,Ue,ue.data):t.texImage2D(n.TEXTURE_2D,te,Te,ue.width,ue.height,0,fe,Ue,ue.data)}else if(y.isDataArrayTexture)if(D){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Te,ie.width,ie.height,ie.depth),le)if(y.layerUpdates.size>0){let te=dl(ie.width,ie.height,y.format,y.type);for(let K of y.layerUpdates){let xe=ie.data.subarray(K*te/ie.data.BYTES_PER_ELEMENT,(K+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,fe,Ue,xe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,fe,Ue,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,ie.width,ie.height,ie.depth,0,fe,Ue,ie.data);else if(y.isData3DTexture)D?(se&&t.texStorage3D(n.TEXTURE_3D,me,Te,ie.width,ie.height,ie.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,fe,Ue,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Te,ie.width,ie.height,ie.depth,0,fe,Ue,ie.data);else if(y.isFramebufferTexture){if(se)if(D)t.texStorage2D(n.TEXTURE_2D,me,Te,ie.width,ie.height);else{let te=ie.width,K=ie.height;for(let xe=0;xe<me;xe++)t.texImage2D(n.TEXTURE_2D,xe,Te,te,K,0,fe,Ue,null),te>>=1,K>>=1}}else if(We.length>0){if(D&&se){let te=xt(We[0]);t.texStorage2D(n.TEXTURE_2D,me,Te,te.width,te.height)}for(let te=0,K=We.length;te<K;te++)ue=We[te],D?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe,Ue,ue):t.texImage2D(n.TEXTURE_2D,te,Te,fe,Ue,ue);y.generateMipmaps=!1}else if(D){if(se){let te=xt(ie);t.texStorage2D(n.TEXTURE_2D,me,Te,te.width,te.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ue,ie)}else t.texImage2D(n.TEXTURE_2D,0,Te,fe,Ue,ie);g(y)&&p(Z),Ae.__version=$.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Q(E,y,B){if(y.image.length!==6)return;let Z=Ie(E,y),j=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let $=i.get(j);if(j.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let Ae=je.getPrimaries(je.workingColorSpace),oe=y.colorSpace===Xn?null:je.getPrimaries(y.colorSpace),we=y.colorSpace===Xn||Ae===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ee=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let K=0;K<6;K++)!Ee&&!ie?fe[K]=_(y.image[K],!0,s.maxCubemapSize):fe[K]=ie?y.image[K].image:y.image[K],fe[K]=At(y,fe[K]);let Ue=fe[0],Te=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),We=b(y.internalFormat,Te,ue,y.colorSpace),D=y.isVideoTexture!==!0,se=$.__version===void 0||Z===!0,le=j.dataReady,me=C(y,Ue);ae(n.TEXTURE_CUBE_MAP,y);let te;if(Ee){D&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,We,Ue.width,Ue.height);for(let K=0;K<6;K++){te=fe[K].mipmaps;for(let xe=0;xe<te.length;xe++){let ze=te[xe];y.format!==dn?Te!==null?D?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,ze.width,ze.height,Te,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,We,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,ze.width,ze.height,Te,ue,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,We,ze.width,ze.height,0,Te,ue,ze.data)}}}else{if(te=y.mipmaps,D&&se){te.length>0&&me++;let K=xt(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,We,K.width,K.height)}for(let K=0;K<6;K++)if(ie){D?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,fe[K].width,fe[K].height,Te,ue,fe[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,fe[K].width,fe[K].height,0,Te,ue,fe[K].data);for(let xe=0;xe<te.length;xe++){let lt=te[xe].image[K].image;D?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,lt.width,lt.height,Te,ue,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,We,lt.width,lt.height,0,Te,ue,lt.data)}}else{D?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te,ue,fe[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,Te,ue,fe[K]);for(let xe=0;xe<te.length;xe++){let ze=te[xe];D?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,Te,ue,ze.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,We,Te,ue,ze.image[K])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),$.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function _e(E,y,B,Z,j,$){let Ae=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),we=b(B.internalFormat,Ae,oe,B.colorSpace),Ee=i.get(y),ie=i.get(B);if(ie.__renderTarget=y,!Ee.__hasExternalTextures){let fe=Math.max(1,y.width>>$),Ue=Math.max(1,y.height>>$);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,$,we,fe,Ue,y.depth,0,Ae,oe,null):t.texImage2D(j,$,we,fe,Ue,0,Ae,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Me(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,ie.__webglTexture,0,ft(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,ie.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let Z=y.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=w(y.stencilBuffer,j),Ae=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=ft(y);Me(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,$,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,E)}else{let Z=y.textures;for(let j=0;j<Z.length;j++){let $=Z[j],Ae=r.convert($.format,$.colorSpace),oe=r.convert($.type),we=b($.internalFormat,Ae,oe,$.colorSpace),Ee=ft(y);B&&Me(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,we,y.width,y.height):Me(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,we,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,we,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let j=Z.__webglTexture,$=ft(y);if(y.depthTexture.format===ns)Me(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(y.depthTexture.format===ps)Me(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ke(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=Z}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Z=E.texture.mipmaps;Z&&Z.length>0?Re(y.__webglFramebuffer[0],E):Re(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=n.createRenderbuffer(),ke(y.__webglDepthbuffer[Z],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ke(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(E,y,B){let Z=i.get(E);y!==void 0&&_e(Z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ke(E)}function P(E){let y=E.texture,B=i.get(E),Z=i.get(y);E.addEventListener("dispose",I);let j=E.textures,$=E.isWebGLCubeRenderTarget===!0,Ae=j.length>1;if(Ae||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=y.version,a.memory.textures++),$){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let we=0;we<y.mipmaps.length;we++)B.__webglFramebuffer[oe][we]=n.createFramebuffer()}else B.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)B.__webglFramebuffer[oe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let oe=0,we=j.length;oe<we;oe++){let Ee=i.get(j[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Me(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){let we=j[oe];B.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);let Ee=r.convert(we.format,we.colorSpace),ie=r.convert(we.type),fe=b(we.internalFormat,Ee,ie,we.colorSpace,E.isXRRenderTarget===!0),Ue=ft(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,fe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ae(n.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)_e(B.__webglFramebuffer[oe][we],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else _e(B.__webglFramebuffer[oe],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let oe=0,we=j.length;oe<we;oe++){let Ee=j[oe],ie=i.get(Ee),fe=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ie.__webglTexture),ae(fe,Ee),_e(B.__webglFramebuffer,E,Ee,n.COLOR_ATTACHMENT0+oe,fe,0),g(Ee)&&p(fe)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),ae(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)_e(B.__webglFramebuffer[we],E,y,n.COLOR_ATTACHMENT0,oe,we);else _e(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,oe,0);g(y)&&p(oe),t.unbindTexture()}E.depthBuffer&&Ke(E)}function dt(E){let y=E.textures;for(let B=0,Z=y.length;B<Z;B++){let j=y[B];if(g(j)){let $=A(E),Ae=i.get(j).__webglTexture;t.bindTexture($,Ae),p($),t.unbindTexture()}}}let Ve=[],Ne=[];function be(E){if(E.samples>0){if(Me(E)===!1){let y=E.textures,B=E.width,Z=E.height,j=n.COLOR_BUFFER_BIT,$=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(E),oe=y.length>1;if(oe)for(let Ee=0;Ee<y.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let we=E.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<y.length;Ee++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let ie=i.get(y[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,j,n.NEAREST),c===!0&&(Ve.length=0,Ne.length=0,Ve.push(n.COLOR_ATTACHMENT0+Ee),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ve.push($),Ne.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<y.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let ie=i.get(y[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ft(E){return Math.min(s.maxSamples,E.samples)}function Me(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Xe(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function At(E,y){let B=E.colorSpace,Z=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Ti&&B!==Xn&&(je.getTransfer(B)===tt?(Z!==dn||j!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=re,this.setTextureCube=G,this.rebindTextures=It,this.setupRenderTarget=P,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Me}function qg(n,e){function t(i,s=Xn){let r,a=je.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===fa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jo)return n.BYTE;if(i===Ko)return n.SHORT;if(i===us)return n.UNSIGNED_SHORT;if(i===da)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===ds)return n.HALF_FLOAT;if(i===el)return n.ALPHA;if(i===tl)return n.RGB;if(i===dn)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===nl)return n.RED;if(i===ma)return n.RED_INTEGER;if(i===il)return n.RG;if(i===ga)return n.RG_INTEGER;if(i===_a)return n.RGBA_INTEGER;if(i===nr||i===ir||i===sr||i===rr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===ya||i===xa||i===ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ma||i===Sa||i===wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ma||i===Sa)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ea||i===Ta||i===Aa||i===Ra||i===Ca||i===Pa||i===Ia||i===La||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ea)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ta)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Aa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ia)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===La)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Da)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ua)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Na)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ba)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===za||i===Ha)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ka)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Va||i===Ga||i===Wa||i===Xa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bn({vertexShader:$g,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends En{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,u=null,f=null,m=null,d=null,v=null,_=typeof XRWebGLBinding<"u",g=new El,p={},A=t.getContextAttributes(),b=null,w=null,C=[],T=[],I=new Oe,L=null,M=new Ut;M.viewport=new gt;let S=new Ut;S.viewport=new gt;let R=[M,S],O=new ta,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=C[J];return Q===void 0&&(Q=new cs,C[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=C[J];return Q===void 0&&(Q=new cs,C[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=C[J];return Q===void 0&&(Q=new cs,C[J]=Q),Q.getHandSpace()};function Y(J){let Q=T.indexOf(J.inputSource);if(Q===-1)return;let _e=C[Q];_e!==void 0&&(_e.update(J.inputSource,J.frame,h||a),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let J=0;J<C.length;J++){let Q=T[J];Q!==null&&(T[J]=null,C[J].disconnect(Q))}k=null,W=null,g.reset();for(let J in p)delete p[J];e.setRenderTarget(b),d=null,m=null,f=null,s=null,w=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),A.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ke=null,Re=null;A.depth&&(Re=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=A.stencil?ps:ns,ke=A.stencil?fs:hi);let Ke={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(Ke),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),w=new Tn(m.textureWidth,m.textureHeight,{format:dn,type:Mn,depthTexture:new Hs(m.textureWidth,m.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let _e={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Tn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(J){for(let Q=0;Q<J.removed.length;Q++){let _e=J.removed[Q],ke=T.indexOf(_e);ke>=0&&(T[ke]=null,C[ke].disconnect(_e))}for(let Q=0;Q<J.added.length;Q++){let _e=J.added[Q],ke=T.indexOf(_e);if(ke===-1){for(let Ke=0;Ke<C.length;Ke++)if(Ke>=T.length){T.push(_e),ke=Ke;break}else if(T[Ke]===null){T[Ke]=_e,ke=Ke;break}if(ke===-1)break}let Re=C[ke];Re&&Re.connect(_e)}}let G=new F,ce=new F;function H(J,Q,_e){G.setFromMatrixPosition(Q.matrixWorld),ce.setFromMatrixPosition(_e.matrixWorld);let ke=G.distanceTo(ce),Re=Q.projectionMatrix.elements,Ke=_e.projectionMatrix.elements,It=Re[14]/(Re[10]-1),P=Re[14]/(Re[10]+1),dt=(Re[9]+1)/Re[5],Ve=(Re[9]-1)/Re[5],Ne=(Re[8]-1)/Re[0],be=(Ke[8]+1)/Ke[0],ft=It*Ne,Me=It*be,Xe=ke/(-Ne+be),At=Xe*-Ne;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(At),J.translateZ(Xe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Re[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let xt=It+Xe,E=P+Xe,y=ft-At,B=Me+(ke-At),Z=dt*P/E*xt,j=Ve*P/E*xt;J.projectionMatrix.makePerspective(y,B,Z,j,xt,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ee(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,_e=J.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),O.near=S.near=M.near=Q,O.far=S.far=M.far=_e,(k!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,W=O.far),O.layers.mask=J.layers.mask|6,M.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;let ke=J.parent,Re=O.cameras;ee(O,ke);for(let Ke=0;Ke<Re.length;Ke++)ee(Re[Ke],ke);Re.length===2?H(O,M,S):O.projectionMatrix.copy(M.projectionMatrix),ae(J,O,ke)};function ae(J,Q,_e){_e===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(J){c=J,m!==null&&(m.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(J){return p[J]};let Ie=null;function Be(J,Q){if(u=Q.getViewerPose(h||a),v=Q,u!==null){let _e=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ke=!1;_e.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let P=0;P<_e.length;P++){let dt=_e[P],Ve=null;if(d!==null)Ve=d.getViewport(dt);else{let be=f.getViewSubImage(m,dt);Ve=be.viewport,P===0&&(e.setRenderTargetTextures(w,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(w))}let Ne=R[P];Ne===void 0&&(Ne=new Ut,Ne.layers.enable(P),Ne.viewport=new gt,R[P]=Ne),Ne.matrix.fromArray(dt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(dt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),P===0&&(O.matrix.copy(Ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(Ne)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let P=f.getDepthInformation(_e[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let P=0;P<_e.length;P++){let dt=_e[P].camera;if(dt){let Ve=p[dt];Ve||(Ve=new Vs,p[dt]=Ve);let Ne=f.getCameraImage(dt);Ve.sourceTexture=Ne}}}}for(let _e=0;_e<C.length;_e++){let ke=T[_e],Re=C[_e];ke!==null&&Re!==void 0&&Re.update(ke,Q,h||a)}Ie&&Ie(J,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),v=null}let Je=new Fh;Je.setAnimationLoop(Be),this.setAnimationLoop=function(J){Ie=J},this.dispose=function(){}}},Ui=new xn,Zg=new vt;function Jg(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,cl(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,b,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),m(g,p),p.isMeshPhysicalMaterial&&d(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,A,b):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),b=A.envMap,w=A.envMapRotation;b&&(g.envMap.value=b,Ui.copy(w),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),g.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Ui)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kg(n,e,t,i){let s={},r={},a=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,b){let w=b.program;i.uniformBlockBinding(A,w)}function h(A,b){let w=s[A.id];w===void 0&&(v(A),w=u(A),s[A.id]=w,A.addEventListener("dispose",g));let C=b.program;i.updateUBOMapping(A,C);let T=e.render.frame;r[A.id]!==T&&(m(A),r[A.id]=T)}function u(A){let b=f();A.__bindingPointIndex=b;let w=n.createBuffer(),C=A.__size,T=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function f(){for(let A=0;A<l;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let b=s[A.id],w=A.uniforms,C=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,I=w.length;T<I;T++){let L=Array.isArray(w[T])?w[T]:[w[T]];for(let M=0,S=L.length;M<S;M++){let R=L[M];if(d(R,T,M,C)===!0){let O=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],W=0;for(let Y=0;Y<k.length;Y++){let X=k[Y],re=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+W,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,W),W+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,b,w,C){let T=A.value,I=b+"_"+w;if(C[I]===void 0)return typeof T=="number"||typeof T=="boolean"?C[I]=T:C[I]=T.clone(),!0;{let L=C[I];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return C[I]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function v(A){let b=A.uniforms,w=0,C=16;for(let I=0,L=b.length;I<L;I++){let M=Array.isArray(b[I])?b[I]:[b[I]];for(let S=0,R=M.length;S<R;S++){let O=M[S],k=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Y=k.length;W<Y;W++){let X=k[W],re=_(X),G=w%C,ce=G%re.boundary,H=G+ce;w+=ce,H!==0&&C-H<re.storage&&(w+=C-H),O.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=w,w+=re.storage}}}let T=w%C;return T>0&&(w+=C-T),A.__size=w,A.__cache={},this}function _(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function g(A){let b=A.target;b.removeEventListener("dispose",g);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}var Ja=class{constructor(e={}){let{canvas:t=lh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,A=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1;this._outputColorSpace=kt;let T=0,I=0,L=null,M=-1,S=null,R=new gt,O=new gt,k=null,W=new Ye(0),Y=0,X=t.width,re=t.height,G=1,ce=null,H=null,ee=new gt(0,0,X,re),ae=new gt(0,0,X,re),Ie=!1,Be=new hs,Je=!1,J=!1,Q=new vt,_e=new F,ke=new gt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function It(){return L===null?G:1}let P=i;function dt(x,U){return t.getContext(x,U)}try{let x={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",te,!1),P===null){let U="webgl2";if(P=dt(U,x),P===null)throw dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ve,Ne,be,ft,Me,Xe,At,xt,E,y,B,Z,j,$,Ae,oe,we,Ee,ie,fe,Ue,Te,ue,We;function D(){Ve=new mm(P),Ve.init(),Te=new qg(P,Ve),Ne=new lm(P,Ve,e,Te),be=new Wg(P,Ve),Ne.reversedDepthBuffer&&m&&be.buffers.depth.setReversed(!0),ft=new vm(P),Me=new Ig,Xe=new Xg(P,Ve,be,Me,Ne,Te,ft),At=new hm(w),xt=new pm(w),E=new Sd(P),ue=new am(P,E),y=new gm(P,E,ft,ue),B=new xm(P,y,E,ft),ie=new ym(P,Ne,Xe),oe=new cm(Me),Z=new Pg(w,At,xt,Ve,Ne,ue,oe),j=new Jg(w,Me),$=new Dg,Ae=new kg(Ve),Ee=new rm(w,At,xt,be,B,d,c),we=new Vg(w,B,Ne),We=new Kg(P,ft,Ne,be),fe=new om(P,Ve,ft),Ue=new _m(P,Ve,ft),ft.programs=Z.programs,w.capabilities=Ne,w.extensions=Ve,w.properties=Me,w.renderLists=$,w.shadowMap=we,w.state=be,w.info=ft}D();let se=new Tl(w,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=Ve.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ve.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(x){x!==void 0&&(G=x,this.setSize(X,re,!1))},this.getSize=function(x){return x.set(X,re)},this.setSize=function(x,U,z=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=x,re=U,t.width=Math.floor(x*G),t.height=Math.floor(U*G),z===!0&&(t.style.width=x+"px",t.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(X*G,re*G).floor()},this.setDrawingBufferSize=function(x,U,z){X=x,re=U,G=z,t.width=Math.floor(x*z),t.height=Math.floor(U*z),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(ee)},this.setViewport=function(x,U,z,V){x.isVector4?ee.set(x.x,x.y,x.z,x.w):ee.set(x,U,z,V),be.viewport(R.copy(ee).multiplyScalar(G).round())},this.getScissor=function(x){return x.copy(ae)},this.setScissor=function(x,U,z,V){x.isVector4?ae.set(x.x,x.y,x.z,x.w):ae.set(x,U,z,V),be.scissor(O.copy(ae).multiplyScalar(G).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(x){be.setScissorTest(Ie=x)},this.setOpaqueSort=function(x){ce=x},this.setTransparentSort=function(x){H=x},this.getClearColor=function(x){return x.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,z=!0){let V=0;if(x){let N=!1;if(L!==null){let ne=L.texture.format;N=ne===_a||ne===ga||ne===ma}if(N){let ne=L.texture.type,de=ne===Mn||ne===hi||ne===us||ne===fs||ne===fa||ne===pa,ve=Ee.getClearColor(),pe=Ee.getClearAlpha(),De=ve.r,Fe=ve.g,Pe=ve.b;de?(v[0]=De,v[1]=Fe,v[2]=Pe,v[3]=pe,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=De,_[1]=Fe,_[2]=Pe,_[3]=pe,P.clearBufferiv(P.COLOR,0,_))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT),z&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),$.dispose(),Ae.dispose(),Me.dispose(),At.dispose(),xt.dispose(),B.dispose(),ue.dispose(),We.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",wn),se.removeEventListener("sessionend",Xl),pi.stop()};function le(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let x=ft.autoReset,U=we.enabled,z=we.autoUpdate,V=we.needsUpdate,N=we.type;D(),ft.autoReset=x,we.enabled=U,we.autoUpdate=z,we.needsUpdate=V,we.type=N}function te(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function K(x){let U=x.target;U.removeEventListener("dispose",K),xe(U)}function xe(x){ze(x),Me.remove(x)}function ze(x){let U=Me.get(x).programs;U!==void 0&&(U.forEach(function(z){Z.releaseProgram(z)}),x.isShaderMaterial&&Z.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,z,V,N,ne){U===null&&(U=Re);let de=N.isMesh&&N.matrixWorld.determinant()<0,ve=xu(x,U,z,V,N);be.setMaterial(V,de);let pe=z.index,De=1;if(V.wireframe===!0){if(pe=y.getWireframeAttribute(z),pe===void 0)return;De=2}let Fe=z.drawRange,Pe=z.attributes.position,Ze=Fe.start*De,st=(Fe.start+Fe.count)*De;ne!==null&&(Ze=Math.max(Ze,ne.start*De),st=Math.min(st,(ne.start+ne.count)*De)),pe!==null?(Ze=Math.max(Ze,0),st=Math.min(st,pe.count)):Pe!=null&&(Ze=Math.max(Ze,0),st=Math.min(st,Pe.count));let _t=st-Ze;if(_t<0||_t===1/0)return;ue.setup(N,V,ve,z,pe);let ht,at=fe;if(pe!==null&&(ht=E.get(pe),at=Ue,at.setIndex(ht)),N.isMesh)V.wireframe===!0?(be.setLineWidth(V.wireframeLinewidth*It()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(N.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),be.setLineWidth(Le*It()),N.isLineSegments?at.setMode(P.LINES):N.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else N.isPoints?at.setMode(P.POINTS):N.isSprite&&at.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))at.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Le=N._multiDrawStarts,pt=N._multiDrawCounts,Qe=N._multiDrawCount,Yt=pe?E.get(pe).bytesPerElement:1,Hi=Me.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<Qe;Zt++)Hi.setValue(P,"_gl_DrawID",Zt),at.render(Le[Zt]/Yt,pt[Zt])}else if(N.isInstancedMesh)at.renderInstances(Ze,_t,N.count);else if(z.isInstancedBufferGeometry){let Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,pt=Math.min(z.instanceCount,Le);at.renderInstances(Ze,_t,pt)}else at.render(Ze,_t)};function lt(x,U,z){x.transparent===!0&&x.side===Cn&&x.forceSinglePass===!1?(x.side=Vt,x.needsUpdate=!0,pr(x,U,z),x.side=Vn,x.needsUpdate=!0,pr(x,U,z),x.side=Cn):pr(x,U,z)}this.compile=function(x,U,z=null){z===null&&(z=x),p=Ae.get(z),p.init(U),b.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),x!==z&&x.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ne=N.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){let ve=ne[de];lt(ve,z,N),V.add(ve)}else lt(ne,z,N),V.add(ne)}),p=b.pop(),V},this.compileAsync=function(x,U,z=null){let V=this.compile(x,U,z);return new Promise(N=>{function ne(){if(V.forEach(function(de){Me.get(de).currentProgram.isReady()&&V.delete(de)}),V.size===0){N(x);return}setTimeout(ne,10)}Ve.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let et=null;function Nn(x){et&&et(x)}function wn(){pi.stop()}function Xl(){pi.start()}let pi=new Fh;pi.setAnimationLoop(Nn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(x){et=x,se.setAnimationLoop(x),x===null?pi.stop():pi.start()},se.addEventListener("sessionstart",wn),se.addEventListener("sessionend",Xl),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,U,L),p=Ae.get(x,b.length),p.init(U),b.push(p),Q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Be.setFromProjectionMatrix(Q,vn,U.reversedDepth),J=this.localClippingEnabled,Je=oe.init(this.clippingPlanes,J),g=$.get(x,A.length),g.init(),A.push(g),se.enabled===!0&&se.isPresenting===!0){let ne=w.xr.getDepthSensingMesh();ne!==null&&ao(ne,U,-1/0,w.sortObjects)}ao(x,U,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(ce,H),Ke=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ke&&Ee.addToRenderList(g,x),this.info.render.frame++,Je===!0&&oe.beginShadows();let z=p.state.shadowsArray;we.render(z,x,U),Je===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ne=U.cameras;if(N.length>0)for(let de=0,ve=ne.length;de<ve;de++){let pe=ne[de];$l(V,N,x,pe)}Ke&&Ee.render(x);for(let de=0,ve=ne.length;de<ve;de++){let pe=ne[de];ql(g,x,pe,pe.viewport)}}else N.length>0&&$l(V,N,x,U),Ke&&Ee.render(x),ql(g,x,U);L!==null&&I===0&&(Xe.updateMultisampleRenderTarget(L),Xe.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(w,x,U),ue.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Je===!0&&oe.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function ao(x,U,z,V){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Be.intersectsSprite(x)){V&&ke.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Q);let de=B.update(x),ve=x.material;ve.visible&&g.push(x,de,ve,z,ke.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Be.intersectsObject(x))){let de=B.update(x),ve=x.material;if(V&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ke.copy(x.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ke.copy(de.boundingSphere.center)),ke.applyMatrix4(x.matrixWorld).applyMatrix4(Q)),Array.isArray(ve)){let pe=de.groups;for(let De=0,Fe=pe.length;De<Fe;De++){let Pe=pe[De],Ze=ve[Pe.materialIndex];Ze&&Ze.visible&&g.push(x,de,Ze,z,ke.z,Pe)}}else ve.visible&&g.push(x,de,ve,z,ke.z,null)}}let ne=x.children;for(let de=0,ve=ne.length;de<ve;de++)ao(ne[de],U,z,V)}function ql(x,U,z,V){let N=x.opaque,ne=x.transmissive,de=x.transparent;p.setupLightsView(z),Je===!0&&oe.setGlobalState(w.clippingPlanes,z),V&&be.viewport(R.copy(V)),N.length>0&&fr(N,U,z),ne.length>0&&fr(ne,U,z),de.length>0&&fr(de,U,z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function $l(x,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Tn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?ds:Mn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ne=p.state.transmissionRenderTarget[V.id],de=V.viewport||R;ne.setSize(de.z*w.transmissionResolutionScale,de.w*w.transmissionResolutionScale);let ve=w.getRenderTarget(),pe=w.getActiveCubeFace(),De=w.getActiveMipmapLevel();w.setRenderTarget(ne),w.getClearColor(W),Y=w.getClearAlpha(),Y<1&&w.setClearColor(16777215,.5),w.clear(),Ke&&Ee.render(z);let Fe=w.toneMapping;w.toneMapping=Wn;let Pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Je===!0&&oe.setGlobalState(w.clippingPlanes,V),fr(x,z,V),Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let st=0,_t=U.length;st<_t;st++){let ht=U[st],at=ht.object,Le=ht.geometry,pt=ht.material,Qe=ht.group;if(pt.side===Cn&&at.layers.test(V.layers)){let Yt=pt.side;pt.side=Vt,pt.needsUpdate=!0,Yl(at,z,V,Le,pt,Qe),pt.side=Yt,pt.needsUpdate=!0,Ze=!0}}Ze===!0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne))}w.setRenderTarget(ve,pe,De),w.setClearColor(W,Y),Pe!==void 0&&(V.viewport=Pe),w.toneMapping=Fe}function fr(x,U,z){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ne=x.length;N<ne;N++){let de=x[N],ve=de.object,pe=de.geometry,De=de.group,Fe=de.material;Fe.allowOverride===!0&&V!==null&&(Fe=V),ve.layers.test(z.layers)&&Yl(ve,U,z,pe,Fe,De)}}function Yl(x,U,z,V,N,ne){x.onBeforeRender(w,U,z,V,N,ne),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(w,U,z,V,x,ne),N.transparent===!0&&N.side===Cn&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,w.renderBufferDirect(z,U,V,N,x,ne),N.side=Vn,N.needsUpdate=!0,w.renderBufferDirect(z,U,V,N,x,ne),N.side=Cn):w.renderBufferDirect(z,U,V,N,x,ne),x.onAfterRender(w,U,z,V,N,ne)}function pr(x,U,z){U.isScene!==!0&&(U=Re);let V=Me.get(x),N=p.state.lights,ne=p.state.shadowsArray,de=N.state.version,ve=Z.getParameters(x,N.state,ne,U,z),pe=Z.getProgramCacheKey(ve),De=V.programs;V.environment=x.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(x.isMeshStandardMaterial?xt:At).get(x.envMap||V.environment),V.envMapRotation=V.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,De===void 0&&(x.addEventListener("dispose",K),De=new Map,V.programs=De);let Fe=De.get(pe);if(Fe!==void 0){if(V.currentProgram===Fe&&V.lightsStateVersion===de)return Jl(x,ve),Fe}else ve.uniforms=Z.getUniforms(x),x.onBeforeCompile(ve,w),Fe=Z.acquireProgram(ve,pe),De.set(pe,Fe),V.uniforms=ve.uniforms;let Pe=V.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Jl(x,ve),V.needsLights=Mu(x),V.lightsStateVersion=de,V.needsLights&&(Pe.ambientLightColor.value=N.state.ambient,Pe.lightProbe.value=N.state.probe,Pe.directionalLights.value=N.state.directional,Pe.directionalLightShadows.value=N.state.directionalShadow,Pe.spotLights.value=N.state.spot,Pe.spotLightShadows.value=N.state.spotShadow,Pe.rectAreaLights.value=N.state.rectArea,Pe.ltc_1.value=N.state.rectAreaLTC1,Pe.ltc_2.value=N.state.rectAreaLTC2,Pe.pointLights.value=N.state.point,Pe.pointLightShadows.value=N.state.pointShadow,Pe.hemisphereLights.value=N.state.hemi,Pe.directionalShadowMap.value=N.state.directionalShadowMap,Pe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pe.spotShadowMap.value=N.state.spotShadowMap,Pe.spotLightMatrix.value=N.state.spotLightMatrix,Pe.spotLightMap.value=N.state.spotLightMap,Pe.pointShadowMap.value=N.state.pointShadowMap,Pe.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Fe,V.uniformsList=null,Fe}function Zl(x){if(x.uniformsList===null){let U=x.currentProgram.getUniforms();x.uniformsList=vs.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function Jl(x,U){let z=Me.get(x);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function xu(x,U,z,V,N){U.isScene!==!0&&(U=Re),Xe.resetTextureUnits();let ne=U.fog,de=V.isMeshStandardMaterial?U.environment:null,ve=L===null?w.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ti,pe=(V.isMeshStandardMaterial?xt:At).get(V.envMap||de),De=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Fe=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!z.morphAttributes.position,Ze=!!z.morphAttributes.normal,st=!!z.morphAttributes.color,_t=Wn;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_t=w.toneMapping);let ht=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=ht!==void 0?ht.length:0,Le=Me.get(V),pt=p.state.lights;if(Je===!0&&(J===!0||x!==S)){let Ot=x===S&&V.id===M;oe.setState(V,x,Ot)}let Qe=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==pt.state.version||Le.outputColorSpace!==ve||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==pe||V.fog===!0&&Le.fog!==ne||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==De||Le.vertexTangents!==Fe||Le.morphTargets!==Pe||Le.morphNormals!==Ze||Le.morphColors!==st||Le.toneMapping!==_t||Le.morphTargetsCount!==at)&&(Qe=!0):(Qe=!0,Le.__version=V.version);let Yt=Le.currentProgram;Qe===!0&&(Yt=pr(V,U,N));let Hi=!1,Zt=!1,Ss=!1,mt=Yt.getUniforms(),an=Le.uniforms;if(be.useProgram(Yt.program)&&(Hi=!0,Zt=!0,Ss=!0),V.id!==M&&(M=V.id,Zt=!0),Hi||S!==x){be.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",x.projectionMatrix),mt.setValue(P,"viewMatrix",x.matrixWorldInverse);let Gt=mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(P,_e.setFromMatrixPosition(x.matrixWorld)),Ne.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,Zt=!0,Ss=!0)}if(N.isSkinnedMesh){mt.setOptional(P,N,"bindMatrix"),mt.setOptional(P,N,"bindMatrixInverse");let Ot=N.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),mt.setValue(P,"boneTexture",Ot.boneTexture,Xe))}N.isBatchedMesh&&(mt.setOptional(P,N,"batchingTexture"),mt.setValue(P,"batchingTexture",N._matricesTexture,Xe),mt.setOptional(P,N,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",N._indirectTexture,Xe),mt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",N._colorsTexture,Xe));let on=z.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ie.update(N,z,Yt),(Zt||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,mt.setValue(P,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(an.envMap.value=pe,an.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),Zt&&(mt.setValue(P,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&bu(an,Ss),ne&&V.fog===!0&&j.refreshFogUniforms(an,ne),j.refreshMaterialUniforms(an,V,G,re,p.state.transmissionRenderTarget[x.id]),vs.upload(P,Zl(Le),an,Xe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vs.upload(P,Zl(Le),an,Xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(P,"center",N.center),mt.setValue(P,"modelViewMatrix",N.modelViewMatrix),mt.setValue(P,"normalMatrix",N.normalMatrix),mt.setValue(P,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ot=V.uniformsGroups;for(let Gt=0,oo=Ot.length;Gt<oo;Gt++){let mi=Ot[Gt];We.update(mi,Yt),We.bind(mi,Yt)}}return Yt}function bu(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Mu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,U,z){let V=Me.get(x);V.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Me.get(x.texture).__webglTexture=U,Me.get(x.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){let z=Me.get(x);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let Su=P.createFramebuffer();this.setRenderTarget=function(x,U=0,z=0){L=x,T=U,I=z;let V=!0,N=null,ne=!1,de=!1;if(x){let pe=Me.get(x);if(pe.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(pe.__webglFramebuffer===void 0)Xe.setupRenderTarget(x);else if(pe.__hasExternalTextures)Xe.rebindTextures(x,Me.get(x.texture).__webglTexture,Me.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Pe=x.depthTexture;if(pe.__boundDepthTexture!==Pe){if(Pe!==null&&Me.has(Pe)&&(x.width!==Pe.image.width||x.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(x)}}let De=x.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(de=!0);let Fe=Me.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?N=Fe[U][z]:N=Fe[U],ne=!0):x.samples>0&&Xe.useMultisampledRTT(x)===!1?N=Me.get(x).__webglMultisampledFramebuffer:Array.isArray(Fe)?N=Fe[z]:N=Fe,R.copy(x.viewport),O.copy(x.scissor),k=x.scissorTest}else R.copy(ee).multiplyScalar(G).floor(),O.copy(ae).multiplyScalar(G).floor(),k=Ie;if(z!==0&&(N=Su),be.bindFramebuffer(P.FRAMEBUFFER,N)&&V&&be.drawBuffers(x,N),be.viewport(R),be.scissor(O),be.setScissorTest(k),ne){let pe=Me.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,z)}else if(de){let pe=U;for(let De=0;De<x.textures.length;De++){let Fe=Me.get(x.textures[De]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+De,Fe.__webglTexture,z,pe)}}else if(x!==null&&z!==0){let pe=Me.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pe.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(x,U,z,V,N,ne,de,ve=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&de!==void 0&&(pe=pe[de]),pe){be.bindFramebuffer(P.FRAMEBUFFER,pe);try{let De=x.textures[ve],Fe=De.format,Pe=De.type;if(!Ne.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-V&&z>=0&&z<=x.height-N&&(x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(U,z,V,N,Te.convert(Fe),Te.convert(Pe),ne))}finally{let De=L!==null?Me.get(L).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(x,U,z,V,N,ne,de,ve=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&de!==void 0&&(pe=pe[de]),pe)if(U>=0&&U<=x.width-V&&z>=0&&z<=x.height-N){be.bindFramebuffer(P.FRAMEBUFFER,pe);let De=x.textures[ve],Fe=De.format,Pe=De.type;if(!Ne.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.bufferData(P.PIXEL_PACK_BUFFER,ne.byteLength,P.STREAM_READ),x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(U,z,V,N,Te.convert(Fe),Te.convert(Pe),0);let st=L!==null?Me.get(L).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,st);let _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ch(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ne),P.deleteBuffer(Ze),P.deleteSync(_t),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,z=0){let V=Math.pow(2,-z),N=Math.floor(x.image.width*V),ne=Math.floor(x.image.height*V),de=U!==null?U.x:0,ve=U!==null?U.y:0;Xe.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,de,ve,N,ne),be.unbindTexture()};let wu=P.createFramebuffer(),Eu=P.createFramebuffer();this.copyTextureToTexture=function(x,U,z=null,V=null,N=0,ne=null){ne===null&&(N!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=N,N=0):ne=0);let de,ve,pe,De,Fe,Pe,Ze,st,_t,ht=x.isCompressedTexture?x.mipmaps[ne]:x.image;if(z!==null)de=z.max.x-z.min.x,ve=z.max.y-z.min.y,pe=z.isBox3?z.max.z-z.min.z:1,De=z.min.x,Fe=z.min.y,Pe=z.isBox3?z.min.z:0;else{let on=Math.pow(2,-N);de=Math.floor(ht.width*on),ve=Math.floor(ht.height*on),x.isDataArrayTexture?pe=ht.depth:x.isData3DTexture?pe=Math.floor(ht.depth*on):pe=1,De=0,Fe=0,Pe=0}V!==null?(Ze=V.x,st=V.y,_t=V.z):(Ze=0,st=0,_t=0);let at=Te.convert(U.format),Le=Te.convert(U.type),pt;U.isData3DTexture?(Xe.setTexture3D(U,0),pt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),pt=P.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),pt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Qe=P.getParameter(P.UNPACK_ROW_LENGTH),Yt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Hi=P.getParameter(P.UNPACK_SKIP_PIXELS),Zt=P.getParameter(P.UNPACK_SKIP_ROWS),Ss=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ht.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,De),P.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pe);let mt=x.isDataArrayTexture||x.isData3DTexture,an=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){let on=Me.get(x),Ot=Me.get(U),Gt=Me.get(on.__renderTarget),oo=Me.get(Ot.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,Gt.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,oo.__webglFramebuffer);for(let mi=0;mi<pe;mi++)mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(x).__webglTexture,N,Pe+mi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,ne,_t+mi)),P.blitFramebuffer(De,Fe,de,ve,Ze,st,de,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||x.isRenderTargetTexture||Me.has(x)){let on=Me.get(x),Ot=Me.get(U);be.bindFramebuffer(P.READ_FRAMEBUFFER,wu),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Eu);for(let Gt=0;Gt<pe;Gt++)mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,N,Pe+Gt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,N),an?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,ne,_t+Gt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ot.__webglTexture,ne),N!==0?P.blitFramebuffer(De,Fe,de,ve,Ze,st,de,ve,P.COLOR_BUFFER_BIT,P.NEAREST):an?P.copyTexSubImage3D(pt,ne,Ze,st,_t+Gt,De,Fe,de,ve):P.copyTexSubImage2D(pt,ne,Ze,st,De,Fe,de,ve);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else an?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(pt,ne,Ze,st,_t,de,ve,pe,at,Le,ht.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(pt,ne,Ze,st,_t,de,ve,pe,at,ht.data):P.texSubImage3D(pt,ne,Ze,st,_t,de,ve,pe,at,Le,ht):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ne,Ze,st,de,ve,at,Le,ht.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ne,Ze,st,ht.width,ht.height,at,ht.data):P.texSubImage2D(P.TEXTURE_2D,ne,Ze,st,de,ve,at,Le,ht);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Hi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ss),ne===0&&U.generateMipmaps&&P.generateMipmap(pt),be.unbindTexture()},this.initRenderTarget=function(x){Me.get(x).__webglFramebuffer===void 0&&Xe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Xe.setTextureCube(x,0):x.isData3DTexture?Xe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Xe.setTexture2DArray(x,0):Xe.setTexture2D(x,0),be.unbindTexture()},this.resetState=function(){T=0,I=0,L=null,be.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Hh={type:"change"},Cl={type:"start"},Gh={type:"end"},ja=new Ai,Vh=new cn,Qg=Math.cos(70*ar.DEG2RAD),Et=new F,Wt=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rl=1e-6,Qa=class extends Qs{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:li.ROTATE,TWO:li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new un,this._lastTargetPosition=new F,this._quat=new un().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ai,this._sphericalDelta=new ai,this._scale=1,this._panOffset=new F,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new F,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=t_.bind(this),this._onPointerDown=e_.bind(this),this._onPointerUp=n_.bind(this),this._onContextMenu=c_.bind(this),this._onMouseWheel=r_.bind(this),this._onKeyDown=a_.bind(this),this._onTouchStart=o_.bind(this),this._onTouchMove=l_.bind(this),this._onMouseDown=i_.bind(this),this._onMouseMove=s_.bind(this),this._interceptControlDown=h_.bind(this),this._interceptControlUp=u_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hh),this.update(),this.state=rt.NONE}update(e=null){let t=this.object.position;Et.copy(t).sub(this.target),Et.applyQuaternion(this._quat),this._spherical.setFromVector3(Et),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Wt:i>Math.PI&&(i-=Wt),s<-Math.PI?s+=Wt:s>Math.PI&&(s-=Wt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Et.setFromSpherical(this._spherical),Et.applyQuaternion(this._quatInverse),t.copy(this.target).add(Et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Et.length();a=this._clampDistance(l*this._scale);let c=l-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let h=new F(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=Et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<Qg?this.object.lookAt(this.target):(Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(Vh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rl||this._lastTargetPosition.distanceToSquared(this.target)>Rl?(this.dispatchEvent(Hh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wt/60*this.autoRotateSpeed*e:Wt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Et.setFromMatrixColumn(t,0),Et.multiplyScalar(-e),this._panOffset.add(Et)}_panUp(e,t){this.screenSpacePanning===!0?Et.setFromMatrixColumn(t,1):(Et.setFromMatrixColumn(t,0),Et.crossVectors(this.object.up,Et)),Et.multiplyScalar(e),this._panOffset.add(Et)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Et.copy(s).sub(this.target);let r=Et.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,l=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function e_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function t_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function n_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gh),this.state=rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function i_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=rt.DOLLY;break;case oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}break;case oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Cl)}function s_(n){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function r_(n){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(n.preventDefault(),this.dispatchEvent(Cl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Gh))}function a_(n){this.enabled!==!1&&this._handleKeyDown(n)}function o_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case li.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=rt.TOUCH_ROTATE;break;case li.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=rt.TOUCH_DOLLY_PAN;break;case li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Cl)}function l_(n){switch(this._trackPointer(n),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=rt.NONE}}function c_(n){this.enabled!==!1&&n.preventDefault()}function h_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ln=["positive","negative","neutral","mixed","unclear"],tn={positive:"#2f8060",negative:"#df816d",neutral:"#b7beb5",mixed:"#d7ae68",unclear:"#8b83b9"},Il={source:"#b39b60",topic:"#427c60",sentiment:"#c78879",issue:"#709cb0"},lr={source:"\u0645\u0646\u0628\u0639",topic:"\u0645\u0648\u0636\u0648\u0639",sentiment:"\u0627\u062D\u0633\u0627\u0633",issue:"\u0645\u0633\u0626\u0644\u0647\u0654 \u067E\u0631\u062A\u06A9\u0631\u0627\u0631"},Ll=Il;function Wh(n){let e=String(n.metadata.sentiment??n.id.replace(/^sentiment:/,""));return n.kind==="sentiment"&&e in tn?tn[e]:Il[n.kind]}var Pl=new Intl.NumberFormat("fa-IR");function Xh(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return(e>>>0)/4294967295}function $h(n){let e={source:new F(-40,20,0),topic:new F(0,0,0),sentiment:new F(38,24,0),issue:new F(0,-30,0)},t=new Map,i=new Map(n.nodes.map(a=>[a.id,a.kind]));for(let a of n.nodes){let l=Xh(a.id)*Math.PI*2;t.set(a.id,e[a.kind].clone().add(new F(Math.cos(l)*22,Math.sin(l)*22,(Xh(a.id+"z")-.5)*60)))}for(let a=0;a<130;a++){let l=new Map(n.nodes.map(c=>[c.id,new F]));for(let c=0;c<n.nodes.length;c++){let h=n.nodes[c];for(let u=c+1;u<n.nodes.length;u++){let f=n.nodes[u],m=t.get(h.id).clone().sub(t.get(f.id)),d=Math.max(5,m.length()),v=m.normalize().multiplyScalar(95/(d*d));l.get(h.id).add(v),l.get(f.id).sub(v)}}for(let c of n.edges){let h=t.get(c.source),u=t.get(c.target);if(!h||!u)continue;let f=u.clone().sub(h),m=f.length(),d=f.normalize().multiplyScalar((m-24)*.007*Math.min(3,1+Math.log1p(c.weight)/4));l.get(c.source).add(d),l.get(c.target).sub(d)}for(let c of n.nodes){let h=t.get(c.id),u=e[i.get(c.id)];h.add(l.get(c.id).add(u.clone().sub(h).multiplyScalar(.0017)).multiplyScalar(1.3))}}let s=new F;for(let a of t.values())s.add(a);s.divideScalar(Math.max(1,t.size));let r=1;for(let a of t.values())a.sub(s),r=Math.max(r,a.length());for(let a of t.values())a.multiplyScalar(64/r);return t}function Yh(n,e,t,i,s=!1){if(s)return qh(n,e,t);let r;try{r=new Ja({antialias:!0,powerPreference:"low-power"})}catch{return i(),qh(n,e,t)}let a=new zs;a.background=new Ye("#f5f8f0"),a.fog=new ks("#f5f8f0",170,330);let l=new Ut(43,1,.1,600);l.position.set(85,57,135),r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.outputColorSpace=kt,r.domElement.className="network-canvas",r.domElement.setAttribute("aria-label","\u0634\u0628\u06A9\u0647\u0654 \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0631\u0648\u0627\u0628\u0637\u061B \u0628\u0627 \u0645\u0627\u0648\u0633 \u0628\u0686\u0631\u062E\u0627\u0646\u06CC\u062F\u060C \u0628\u0627 \u0686\u0631\u062E \u06CC\u0627 \u062F\u0648 \u0627\u0646\u06AF\u0634\u062A \u0628\u0632\u0631\u06AF\u200C\u0646\u0645\u0627\u06CC\u06CC \u06A9\u0646\u06CC\u062F. \u0641\u0647\u0631\u0633\u062A \u06AF\u0631\u0647\u200C\u0647\u0627 \u0628\u0631\u0627\u06CC \u06A9\u0646\u062A\u0631\u0644 \u0635\u0641\u062D\u0647\u200C\u06A9\u0644\u06CC\u062F \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A."),r.domElement.tabIndex=0,n.append(r.domElement);let c=new Qa(l,r.domElement);c.enableDamping=!0,c.dampingFactor=.065,c.minDistance=35,c.maxDistance=380,c.autoRotate=!window.matchMedia("(prefers-reduced-motion: reduce)").matches,c.autoRotateSpeed=.18,c.enablePan=!0,c.target.set(0,0,0),c.saveState(),a.add(new Ks("#ffffff",2));let h=new Js("#ffffff",3);h.position.set(35,60,80),a.add(h);let u=$h(e),f=new Xs(1,24,18),m=new Map,d=new Map,v=new Map,_=null,g=new Set(["source","topic","sentiment","issue"]),p=document.createElement("div");p.className="network-labels",n.append(p);let A=Math.max(1,...e.nodes.map(H=>H.weight));for(let H of e.nodes){let ee=1.5+Math.sqrt(H.weight/A)*3.6,ae=new qs({color:Wh(H),roughness:.38,metalness:.04,emissive:"#000000"}),Ie=new Ht(f,ae);Ie.position.copy(u.get(H.id)),Ie.scale.setScalar(ee),Ie.userData.nodeId=H.id,a.add(Ie),m.set(H.id,Ie),v.set(H.id,ee);let Be=document.createElement("button");Be.type="button",Be.className="network-label",Be.textContent=H.label,Be.title=`${lr[H.kind]} \xB7 ${Pl.format(H.weight)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`,Be.style.setProperty("--node-color",Wh(H)),Be.addEventListener("click",()=>{M(H.id),t(H)}),Be.tabIndex=-1,p.append(Be),d.set(H.id,Be)}let b=[],w=new F(0,1,0);for(let H of e.edges){let ee=u.get(H.source),ae=u.get(H.target);if(!ee||!ae)continue;let Ie=ae.clone().sub(ee),Be=new Ri({color:"#9bb5a2",transparent:!0,opacity:.26,depthWrite:!1}),Je=new Gs(.035+Math.min(.17,Math.log1p(H.weight)*.025),.035+Math.min(.17,Math.log1p(H.weight)*.025),Ie.length(),5,1),J=new Ht(Je,Be);J.position.copy(ee).add(ae).multiplyScalar(.5),J.quaternion.setFromUnitVectors(w,Ie.normalize()),a.add(J),b.push({edge:H,mesh:J})}let C=new js,T=new Oe,I=null,L=new Set;function M(H){_=H;let ee=new Set;if(H)for(let ae of e.edges)ae.source===H&&ee.add(ae.target),ae.target===H&&ee.add(ae.source);L=ee;for(let[ae,Ie]of m)Ie.scale.setScalar(v.get(ae)*(ae===H?1.22:1)),Ie.material.emissive.set(ae===H?"#263b20":"#000000"),Ie.material.transparent=!!(H&&ae!==H&&!ee.has(ae)),Ie.material.opacity=H&&ae!==H&&!ee.has(ae)?.3:1,d.get(ae).classList.toggle("selected",ae===H);for(let{edge:ae,mesh:Ie}of b){let Be=H&&(ae.source===H||ae.target===H);Ie.material.opacity=H?Be?.7:.045:.26,Ie.material.color.set(Be?"#6d9477":"#9bb5a2")}}function S(H){if(!I||Math.hypot(H.clientX-I.x,H.clientY-I.y)>5)return;let ee=r.domElement.getBoundingClientRect();T.set((H.clientX-ee.left)/ee.width*2-1,-(H.clientY-ee.top)/ee.height*2+1),C.setFromCamera(T,l);let ae=C.intersectObjects([...m.values()].filter(Ie=>Ie.visible));if(ae[0]){let Ie=ae[0].object.userData.nodeId;M(Ie);let Be=e.nodes.find(Je=>Je.id===Ie);Be&&t(Be)}I=null}let R=H=>{I={x:H.clientX,y:H.clientY}};r.domElement.addEventListener("pointerdown",R),r.domElement.addEventListener("pointerup",S);function O(H){if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","Home"].includes(H.key)){H.preventDefault(),c.autoRotate=!1;let ee=l.position.clone().sub(c.target),ae=new ai().setFromVector3(ee);H.key==="ArrowLeft"&&(ae.theta+=.13),H.key==="ArrowRight"&&(ae.theta-=.13),H.key==="ArrowUp"&&(ae.phi=Math.max(.1,ae.phi-.1)),H.key==="ArrowDown"&&(ae.phi=Math.min(Math.PI-.1,ae.phi+.1)),H.key==="+"&&(ae.radius=Math.max(35,ae.radius*.86)),H.key==="-"&&(ae.radius=Math.min(380,ae.radius*1.16)),l.position.copy(new F().setFromSpherical(ae)).add(c.target),H.key==="Home"&&c.reset(),c.update()}}r.domElement.addEventListener("keydown",O);let k=!0,W=()=>{let H=n.clientWidth||700,ee=n.clientHeight||530;if(l.aspect=H/ee,k){let ae=85/(Math.tan(ar.degToRad(l.fov/2))*Math.min(1,l.aspect));l.position.normalize().multiplyScalar(Math.min(350,Math.max(190,ae))),c.update(),c.saveState(),k=!1}l.updateProjectionMatrix(),r.setSize(H,ee)},Y=new ResizeObserver(W);Y.observe(n),W();let X=!1,re=0,G=new F;function ce(){if(X)return;re=requestAnimationFrame(ce),c.update(),r.render(a,l);let H=n.getBoundingClientRect();for(let ee of e.nodes){let ae=d.get(ee.id),Ie=m.get(ee.id);G.copy(Ie.position).project(l);let Be=Ie.visible&&(!_||_===ee.id||L.has(ee.id))&&G.z<1&&Math.abs(G.x)<.97&&Math.abs(G.y)<.94;ae.style.display=Be?"block":"none",Be&&(ae.style.left=`${(G.x*.5+.5)*H.width}px`,ae.style.top=`${(-G.y*.5+.5)*H.height+12}px`,ae.style.opacity=_&&_!==ee.id?".6":"1",ae.style.zIndex=String(Math.round((1-G.z)*100)))}}return ce(),{select:M,reset:()=>{c.reset(),M(null)},zoom:H=>{let ee=l.position.clone().sub(c.target).multiplyScalar(H);ee.length()>=35&&ee.length()<=380&&l.position.copy(ee).add(c.target),c.update()},pause:H=>{c.autoRotate=!H},setKinds:H=>{g=H;for(let ee of e.nodes)m.get(ee.id).visible=g.has(ee.kind);for(let{edge:ee,mesh:ae}of b)ae.visible=!!(m.get(ee.source)?.visible&&m.get(ee.target)?.visible)},dispose:()=>{X=!0,cancelAnimationFrame(re),Y.disconnect(),c.dispose(),r.domElement.removeEventListener("pointerdown",R),r.domElement.removeEventListener("pointerup",S),r.domElement.removeEventListener("keydown",O);for(let H of m.values())H.material.dispose();f.dispose();for(let{mesh:H}of b)H.geometry.dispose(),H.material.dispose();r.dispose(),r.forceContextLoss(),n.replaceChildren()}}}function qh(n,e,t){let i="http://www.w3.org/2000/svg",s=(v,_)=>{let g=document.createElementNS(i,v);for(let[p,A]of Object.entries(_))g.setAttribute(p,String(A));return g},r=s("svg",{viewBox:"-110 -100 220 200",role:"img","aria-label":"\u0634\u0628\u06A9\u0647\u0654 \u062F\u0648\u0628\u0639\u062F\u06CC \u062F\u0633\u062A\u0631\u0633\u200C\u067E\u0630\u06CC\u0631: \u06AF\u0631\u0647\u200C\u0647\u0627 \u0648 \u067E\u06CC\u0648\u0646\u062F\u0647\u0627\u06CC \u0647\u0645\u200C\u0631\u062E\u062F\u0627\u062F\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",class:"network-svg"});n.append(r);let a=$h(e),l=1,c=s("g",{});r.append(c);let h=new Map,u=[],f=null;for(let v of e.edges){let _=a.get(v.source),g=a.get(v.target);if(!_||!g)continue;let p=s("line",{x1:_.x,y1:_.y,x2:g.x,y2:g.y,stroke:"#b5c9b5","stroke-width":.12+Math.min(1.4,Math.log1p(v.weight)*.15)}),A=s("title",{});A.textContent=`${Pl.format(v.weight)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0634\u062A\u0631\u06A9`,p.append(A),c.append(p),u.push({edge:v,element:p})}let m=Math.max(1,...e.nodes.map(v=>v.weight));for(let v of e.nodes){let _=a.get(v.id),g=s("g",{tabindex:0,role:"button","aria-label":`${v.label}\u060C ${Pl.format(v.weight)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`,class:"network-svg-node"}),p=s("circle",{cx:_.x,cy:_.y,r:2+Math.sqrt(v.weight/m)*5,fill:Il[v.kind],stroke:"#fff","stroke-width":.7}),A=s("text",{x:_.x,y:_.y+10,"text-anchor":"middle","font-size":4,fill:"#536a4c","paint-order":"stroke",stroke:"#f5f8f0","stroke-width":1.3});A.textContent=v.label,g.append(p,A);let b=()=>{d(v.id),t(v)};g.addEventListener("click",b),g.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),b())}),h.set(v.id,g),c.append(g)}function d(v){f=v;for(let[_,g]of h)g.classList.toggle("selected",_===f);for(let{edge:_,element:g}of u)g.setAttribute("opacity",v&&_.source!==v&&_.target!==v?".16":".85")}return{select:d,reset:()=>{l=1,c.setAttribute("transform","scale(1)"),d(null)},zoom:v=>{l=Math.min(3,Math.max(.4,l/v)),c.setAttribute("transform",`scale(${l})`)},pause:()=>{},setKinds:v=>{for(let _ of e.nodes)h.get(_.id).style.display=v.has(_.kind)?"":"none";for(let{edge:_,element:g}of u)g.style.display=h.get(_.source)?.style.display!=="none"&&h.get(_.target)?.style.display!=="none"?"":"none"},dispose:()=>n.replaceChildren()}}var kl=document.getElementById("app"),q=new Intl.NumberFormat("fa-IR"),d_=new Intl.DateTimeFormat("fa-IR",{year:"numeric",month:"long",day:"numeric",timeZone:"Asia/Tehran"}),f_=new Intl.DateTimeFormat("fa-IR",{month:"short",day:"numeric",timeZone:"Asia/Tehran"}),rn={positive:"\u0645\u062B\u0628\u062A",negative:"\u0645\u0646\u0641\u06CC",neutral:"\u062E\u0646\u062B\u06CC",mixed:"\u062A\u0631\u06A9\u06CC\u0628\u06CC",unclear:"\u0646\u0627\u0645\u0634\u062E\u0635"},zl={praise:"\u0642\u062F\u0631\u062F\u0627\u0646\u06CC",complaint:"\u0646\u0627\u0631\u0636\u0627\u06CC\u062A\u06CC",bug:"\u06AF\u0632\u0627\u0631\u0634 \u0645\u0634\u06A9\u0644",feature_request:"\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0642\u0627\u0628\u0644\u06CC\u062A",question:"\u067E\u0631\u0633\u0634",churn_risk:"\u0627\u062D\u062A\u0645\u0627\u0644 \u0631\u06CC\u0632\u0634",other:"\u0633\u0627\u06CC\u0631",suggestion:"\u067E\u06CC\u0634\u0646\u0647\u0627\u062F",unclear:"\u0646\u0627\u0645\u0634\u062E\u0635"},Un={bazaar:"\u06A9\u0627\u0641\u0647\u200C\u0628\u0627\u0632\u0627\u0631",myket:"\u0645\u0627\u06CC\u06A9\u062A",google_play:"\u06AF\u0648\u06AF\u0644\u200C\u067E\u0644\u06CC",file:"\u0641\u0627\u06CC\u0644"},cr={overview:"\u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC",insights:"\u0646\u0642\u0634\u0647\u0654 \u0628\u06CC\u0646\u0634",research:"\u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639",feedback:"\u0635\u0646\u062F\u0648\u0642 \u0628\u0627\u0632\u062E\u0648\u0631\u062F",topics:"\u0645\u0648\u0636\u0648\u0639\u0627\u062A",sources:"\u0645\u0646\u0627\u0628\u0639 \u062F\u0627\u062F\u0647",analysis:"\u062A\u062D\u0644\u06CC\u0644 \u0645\u062A\u0646",settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A"},Se,Tt=cu(),Zh=new URLSearchParams(window.location.search).get("days")??(He?"all":"30"),Jh=new URLSearchParams(window.location.search).get("source")??"",ye={days:["7","30","90","all"].includes(Zh)?Zh:"30",source:Object.hasOwn(Un,Jh)?Jh:"",sentiment:"",search:"",topic:"",review:"",starred:"",ids:"",issue:""},Dn=1,Ul=null,eu=!1,eo=0,tu=null,Kh,Nl=!1,no="",di=[],xs="network",Oi="3d";function Hl(){for(let n of di.splice(0))n()}function zi(){return Se.ai??{config:{provider:"rules",base_url:"http://127.0.0.1:11434",model:"qwen3.5:9b",timeout_seconds:90,allow_remote:!1},has_api_key:!1,configured:!1,status:"rules",last_test:null,job:null,issues:null,corpus:null}}function Vl(n=zi()){if(n.config.provider==="rules")return!1;try{return!["localhost","127.0.0.1","[::1]"].includes(new URL(n.config.base_url).hostname)}catch{return!0}}function nu(n=zi()){return He?"\u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A \xB7 \u0646\u0645\u0627\u06CC\u0634 \u062E\u0648\u0627\u0646\u0634 \u0645\u0633\u062A\u0642\u06CC\u0645\u0650 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647\u061B \u0628\u062F\u0648\u0646 \u0627\u062C\u0631\u0627\u06CC \u0645\u062F\u0644":n.config.provider==="rules"?"\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC \u0641\u0627\u0631\u0633\u06CC \xB7 \u0627\u062C\u0631\u0627\u06CC \u0645\u062D\u0644\u06CC":`${n.config.model} \xB7 ${Vl(n)?"\u0627\u0631\u0633\u0627\u0644 \u0645\u062A\u0646 \u067E\u0648\u0634\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0628\u0647 "+n.config.base_url:"\u0645\u062F\u0644 \u0631\u0648\u06CC \u0633\u0631\u0648\u0631 \u0645\u062D\u0644\u06CC"}`}function iu(n){return n.analysis_status==="pending"?n.engine==="direct-ai-pending-v1"?"\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062E\u0648\u0627\u0646\u0634 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627":"\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u062D\u0644\u06CC\u0644":n.analysis_status==="error"?"\u062E\u0637\u0627 \u062F\u0631 \u062A\u062D\u0644\u06CC\u0644 \u0645\u062F\u0644":n.engine==="direct-ai-reading-v1"?"\u062E\u0648\u0627\u0646\u0634 \u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0633\u062A\u06CC\u0627\u0631 \u0648 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627":n.analysis_status==="ai"||n.model&&n.engine!=="persian-rules-v1"?`\u0645\u062F\u0644: ${n.model??"\u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC"}`:"\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC"}var p_={high:"\u0628\u0627\u0644\u0627",medium:"\u0645\u062A\u0648\u0633\u0637",low:"\u067E\u0627\u06CC\u06CC\u0646"},m_={app:"\u0627\u067E\u0644\u06CC\u06A9\u06CC\u0634\u0646",network:"\u0634\u0628\u06A9\u0647 \u0648 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A",pricing:"\u0642\u06CC\u0645\u062A \u0648 \u0627\u0631\u0632\u0634 \u0628\u0633\u062A\u0647",operator:"\u062E\u062F\u0645\u0627\u062A \u0627\u067E\u0631\u0627\u062A\u0648\u0631",loyalty:"\u0628\u0627\u0634\u06AF\u0627\u0647 \u0648 \u067E\u0627\u062F\u0627\u0634",mixed:"\u0686\u0646\u062F \u062D\u0648\u0632\u0647",unclear:"\u0646\u0627\u0645\u0634\u062E\u0635"};function su(n){return n.analysis_pending?"\u0647\u0646\u0648\u0632 \u062A\u062D\u0644\u06CC\u0644 \u0646\u0634\u062F\u0647":n.confidence_level?p_[n.confidence_level]??"\u0646\u0627\u0645\u0634\u062E\u0635":n.corpus_analysis?"\u062B\u0628\u062A \u0646\u0634\u062F\u0647":bt(n.confidence*100)}function ru(n){return n.analysis_pending?"\u0648\u0636\u0639\u06CC\u062A \u062E\u0648\u0627\u0646\u0634":n.confidence_level||n.corpus_analysis?"\u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u06A9\u06CC\u0641\u06CC \u062A\u062D\u0644\u06CC\u0644":n.analysis_status==="ai"?"\u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u0645\u062F\u0644":"\u0627\u0645\u062A\u06CC\u0627\u0632 \u0642\u0648\u0627\u0639\u062F"}function so(n){if(n.analysis_pending)return qt("\u062A\u062D\u0644\u06CC\u0644 \u0646\u0634\u062F\u0647","neutral");let e=n.sentiment==="unclear"||n.sentiment_unclear===!0,t=qt(e?"\u0646\u0627\u0645\u0634\u062E\u0635":rn[n.sentiment],e?"unclear":n.sentiment);return e&&(t.classList.add("sentiment-uncertain"),t.title="\u0627\u062D\u0633\u0627\u0633 \u0627\u06CC\u0646 \u0645\u062A\u0646 \u0631\u0648\u0634\u0646 \u0646\u06CC\u0633\u062A \u0648 \u0628\u0627\u06CC\u062F \u062C\u062F\u0627\u06AF\u0627\u0646\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0634\u0648\u062F."),t}function Fl(n){return!n.reviewed&&(n.review||!!n.sentiment_unclear)}function au(n=!1){let e=zi().corpus??null;if(!e&&!n)return null;let t=o("section",{class:"panel corpus-progress-panel","aria-label":"\u067E\u06CC\u0634\u0631\u0641\u062A \u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC \u0622\u0631\u0634\u06CC\u0648"}),i=!1,s=!1,r="",a,l=Se.mode,c=["active_review_ids","successful_review_ids","pending_review_ids","error_review_ids","current_distinct_texts","inferred_distinct_texts","exact_duplicate_ids_served","real_model_calls","applied_review_ids"],h=_=>_.status==="completed"&&_.collection_terminal&&_.active_review_ids>0&&_.successful_review_ids>=_.active_review_ids&&_.applied_review_ids>=_.active_review_ids&&_.pending_review_ids===0&&_.error_review_ids===0,u=()=>{clearTimeout(a),!He&&!i&&(!e||!h(e))&&(a=window.setTimeout(()=>{v()},1e4))},f=(_,g,p="")=>o("div",{class:`corpus-counter ${p}`},o("span",{class:"corpus-counter-label"},_),o("strong",{class:"corpus-counter-number"},q.format(g))),m=(_,g,p,A)=>o("div",{class:`corpus-progress-row ${A}`},o("div",{class:"corpus-bar-heading"},o("span",{},_),o("strong",{},`${q.format(g)} \u0627\u0632 ${q.format(p)}`)),o("progress",{max:p,value:Math.max(0,Math.min(p,g)),"aria-label":_,"aria-valuetext":`${q.format(g)} \u0627\u0632 ${q.format(p)} \u0646\u0638\u0631`})),d=()=>{let _=Xt("refresh","\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u067E\u06CC\u0634\u0631\u0641\u062A \u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC",()=>{v()});if(_.disabled=s||He,!e){t.classList.add("corpus-progress-empty"),t.replaceChildren(o("div",{class:"corpus-progress-heading"},o("div",{},o("h2",{},"\u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC \u0622\u0631\u0634\u06CC\u0648"),o("p",{},"\u0647\u0646\u0648\u0632 \u06AF\u0632\u0627\u0631\u0634\u06CC \u0627\u0632 \u0627\u06CC\u0646 \u067E\u0631\u062F\u0627\u0632\u0634 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.")),_),o("p",{class:"corpus-method-note"},"\u0646\u0648\u0628\u062A\u200C\u0647\u0627\u06CC \u0645\u062D\u062F\u0648\u062F \u067E\u0646\u0644 \u0648 \u067E\u0631\u062F\u0627\u0632\u0634 \u0633\u0631\u0627\u0633\u0631\u06CC \u0645\u0633\u062A\u0642\u0644\u200C\u0627\u0646\u062F\u061B \u0648\u0636\u0639\u06CC\u062A \u06CC\u06A9 \u0646\u0648\u0628\u062A \u0642\u062F\u06CC\u0645\u06CC\u060C \u067E\u06CC\u0634\u0631\u0641\u062A \u06A9\u0644 \u0622\u0631\u0634\u06CC\u0648 \u0631\u0627 \u0646\u0634\u0627\u0646 \u0646\u0645\u06CC\u200C\u062F\u0647\u062F.")),r&&t.append(o("p",{class:"inline-error"},r));return}if(t.classList.remove("corpus-progress-empty"),!c.every(T=>Number.isFinite(e[T])&&e[T]>=0)){t.replaceChildren(o("div",{class:"corpus-progress-heading"},o("h2",{},"\u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC \u0622\u0631\u0634\u06CC\u0648"),_),o("p",{class:"inline-error"},"\u06AF\u0632\u0627\u0631\u0634 \u067E\u06CC\u0634\u0631\u0641\u062A \u06A9\u0627\u0645\u0644 \u0646\u06CC\u0633\u062A\u061B \u0648\u0636\u0639\u06CC\u062A \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0646\u06CC\u062F."));return}let g=e,p=g.analysis_method==="direct_assistant_reading",A={running:["\u062F\u0631 \u062D\u0627\u0644 \u062A\u062D\u0644\u06CC\u0644","positive"],queued:["\u062F\u0631 \u0635\u0641 \u067E\u0631\u062F\u0627\u0632\u0634","mixed"],paused:["\u0645\u062A\u0648\u0642\u0641 \u0648 \u0642\u0627\u0628\u0644 \u0627\u062F\u0627\u0645\u0647","mixed"],error:["\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0631\u0631\u0633\u06CC \u062E\u0637\u0627","negative"],completed:[h(g)?"\u0622\u0631\u0634\u06CC\u0648 \u0641\u0639\u0644\u06CC \u06A9\u0627\u0645\u0644 \u062A\u062D\u0644\u06CC\u0644 \u0634\u062F":g.active_review_ids===0?"\u0622\u0631\u0634\u06CC\u0648 \u0641\u0639\u0644\u06CC \u062E\u0627\u0644\u06CC \u0627\u0633\u062A":g.collection_terminal?"\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u06A9\u0645\u06CC\u0644 \u062B\u0628\u062A \u0646\u062A\u0627\u06CC\u062C":"\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0627\u06CC\u0627\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u0646\u0627\u0628\u0639","neutral"]};h(g)&&(A.completed=["\u0622\u0631\u0634\u06CC\u0648 \u0641\u0639\u0644\u06CC \u06A9\u0627\u0645\u0644 \u062A\u062D\u0644\u06CC\u0644 \u0634\u062F","positive"]);let[b,w]=A[g.status]??["\u0648\u0636\u0639\u06CC\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0631\u0631\u0633\u06CC \u0627\u0633\u062A","neutral"],C=o("details",{class:"corpus-count-details",...n?{open:!0}:{}},o("summary",{},"\u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0645\u062A\u0645\u0627\u06CC\u0632 \u0648 \u0627\u0633\u062A\u0641\u0627\u062F\u0647\u0654 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0632 \u0646\u062A\u06CC\u062C\u0647",Ce("down",14)),o("div",{class:"corpus-distinct-counters"},f("\u0645\u062A\u0646 \u0645\u062A\u0645\u0627\u06CC\u0632 \u062F\u0631 \u0622\u0631\u0634\u06CC\u0648",g.current_distinct_texts),f(p?"\u0645\u062A\u0646 \u0645\u062A\u0645\u0627\u06CC\u0632 \u062E\u0648\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647":"\u0645\u062A\u0646 \u0645\u062A\u0645\u0627\u06CC\u0632 \u062A\u062D\u0644\u06CC\u0644\u200C\u0634\u062F\u0647",g.inferred_distinct_texts),f("\u0634\u0646\u0627\u0633\u0647 \u0628\u0627 \u0646\u062A\u06CC\u062C\u0647\u0654 \u0628\u0627\u0632\u0627\u0633\u062A\u0641\u0627\u062F\u0647\u200C\u0634\u062F\u0647",g.exact_duplicate_ids_served),p&&Number.isFinite(g.reader_chunks)?f("\u0628\u0633\u062A\u0647\u0654 \u062E\u0648\u0627\u0646\u0634 \u062B\u0628\u062A\u200C\u0634\u062F\u0647",g.reader_chunks):p?null:f("\u0641\u0631\u0627\u062E\u0648\u0627\u0646\u06CC \u0648\u0627\u0642\u0639\u06CC \u0645\u062F\u0644",g.real_model_calls)),o("p",{class:"corpus-method-note"},p?"\u062E\u0648\u0627\u0646\u0634 \u0645\u0639\u0646\u0627\u06CC\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645 \u062A\u0648\u0633\u0637 \u062F\u0633\u062A\u06CC\u0627\u0631 \u0648 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627 \u062B\u0628\u062A \u0634\u062F\u0647 \u0627\u0633\u062A. \u0647\u0631 \u0634\u0646\u0627\u0633\u0647 \u062C\u062F\u0627 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0641\u0642\u0637 \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0639\u06CC\u0646\u0627\u064B \u06CC\u06A9\u0633\u0627\u0646 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0646\u062F \u0627\u0632 \u06CC\u06A9 \u0646\u062A\u06CC\u062C\u0647\u0654 \u062E\u0648\u0627\u0646\u0634 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u0646\u062F.":"\u0647\u0631 \u0634\u0646\u0627\u0633\u0647\u0654 \u0646\u0638\u0631 \u062C\u062F\u0627 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F. \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0639\u06CC\u0646\u0627\u064B \u06CC\u06A9\u0633\u0627\u0646\u060C \u0646\u062A\u06CC\u062C\u0647\u0654 \u0647\u0645\u0627\u0646 \u0645\u062A\u0646 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631\u0647\u0627\u060C \u062A\u0639\u062F\u0627\u062F \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0645\u062A\u0645\u0627\u06CC\u0632 \u0648 \u062A\u0639\u062F\u0627\u062F \u0641\u0631\u0627\u062E\u0648\u0627\u0646\u06CC \u0645\u062F\u0644 \u0633\u0647 \u0634\u0645\u0627\u0631\u0634 \u0645\u062A\u0641\u0627\u0648\u062A\u200C\u0627\u0646\u062F."));t.replaceChildren(o("div",{class:"corpus-progress-heading"},o("div",{},o("span",{class:"eyebrow"},"\u067E\u0631\u062F\u0627\u0632\u0634 \u062A\u06A9\u200C\u0628\u0647\u200C\u062A\u06A9 \u0628\u0627 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC"),o("h2",{},"\u067E\u06CC\u0634\u0631\u0641\u062A \u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC \u0622\u0631\u0634\u06CC\u0648"),o("p",{},g.collection_terminal?"\u067E\u0648\u0634\u0634 \u062A\u062D\u0644\u06CC\u0644 \u0628\u0631 \u067E\u0627\u06CC\u0647\u0654 \u0622\u0631\u0634\u06CC\u0648 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647\u0654 \u0627\u06CC\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0633\u062A.":"\u0627\u0632 \u0646\u0638\u0631\u0647\u0627\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647 \u062A\u0627 \u0627\u06CC\u0646 \u0644\u062D\u0638\u0647 \xB7 \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u0646\u0627\u0628\u0639 \u0647\u0646\u0648\u0632 \u0627\u062F\u0627\u0645\u0647 \u062F\u0627\u0631\u062F.")),o("div",{class:"corpus-progress-tools"},qt(b,w),_)),o("div",{class:"corpus-main-counters"},f("\u0634\u0646\u0627\u0633\u0647\u0654 \u0646\u0638\u0631 \u062F\u0631 \u0622\u0631\u0634\u06CC\u0648",g.active_review_ids),f("\u062A\u062D\u0644\u06CC\u0644 \u0645\u0648\u0641\u0642",g.successful_review_ids,"corpus-success"),f("\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u062D\u0644\u06CC\u0644",g.pending_review_ids),f("\u0634\u0646\u0627\u0633\u0647\u0654 \u062F\u0627\u0631\u0627\u06CC \u062E\u0637\u0627",g.error_review_ids,g.error_review_ids?"corpus-errors":"")),g.active_review_ids>0?o("div",{class:"corpus-bars"},m("\u062A\u062D\u0644\u06CC\u0644 \u0645\u0648\u0641\u0642 \u0646\u0638\u0631\u0647\u0627",g.successful_review_ids,g.active_review_ids,"inference"),m("\u062B\u0628\u062A \u0646\u062A\u06CC\u062C\u0647 \u062F\u0631 \u067E\u0646\u0644",g.applied_review_ids,g.active_review_ids,"projection")):o("p",{class:"corpus-method-note"},"\u0647\u0646\u0648\u0632 \u0634\u0646\u0627\u0633\u0647\u0654 \u0646\u0638\u0631\u06CC \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u067E\u06CC\u0645\u0627\u06CC\u0634 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A."),C,o("div",{class:"corpus-progress-foot"},p?o("span",{},"\u0631\u0648\u0634: \u062E\u0648\u0627\u0646\u0634 \u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0633\u062A\u06CC\u0627\u0631 \u0648 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627"):o("span",{},"\u0645\u062F\u0644: ",o("code",{dir:"ltr"},g.model)),o("span",{},"\u0622\u062E\u0631\u06CC\u0646 \u0648\u0636\u0639\u06CC\u062A \u062B\u0628\u062A\u200C\u0634\u062F\u0647: ",Number.isNaN(Date.parse(g.updated_at))?"\u0632\u0645\u0627\u0646 \u0646\u0627\u0645\u0634\u062E\u0635":`${$t(g.updated_at,!0)} \xB7 ${new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Tehran"}).format(new Date(g.updated_at))}`)),o("p",{class:"corpus-method-note"},"\u0627\u06CC\u0646 \u067E\u06CC\u0634\u0631\u0641\u062A \u0627\u0632 \u0646\u0648\u0628\u062A\u200C\u0647\u0627\u06CC \u0645\u062D\u062F\u0648\u062F \u067E\u0646\u0644 \u0648 \u0641\u06CC\u0644\u062A\u0631\u0647\u0627\u06CC \u0646\u0645\u0627\u06CC \u0641\u0639\u0644\u06CC \u0645\u0633\u062A\u0642\u0644 \u0627\u0633\u062A. \u062A\u06A9\u0645\u06CC\u0644 \u062A\u062D\u0644\u06CC\u0644\u060C \u0628\u0647 \u0646\u0638\u0631\u0647\u0627\u06CC \u0645\u0648\u062C\u0648\u062F \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0622\u0631\u0634\u06CC\u0648 \u0627\u0634\u0627\u0631\u0647 \u062F\u0627\u0631\u062F.")),g.last_error&&t.append(o("p",{class:"corpus-last-error"},o("strong",{},"\u0622\u062E\u0631\u06CC\u0646 \u062E\u0637\u0627\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647: "),g.last_error)),r&&t.append(o("p",{class:"inline-error"},r))};async function v(){if(!(i||s||Se.mode!==l)){clearTimeout(a),s=!0,t.querySelector('button[aria-label="\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u067E\u06CC\u0634\u0631\u0641\u062A \u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC"]')?.setAttribute("disabled","");try{let _=await it("/ai");if(i||Se.mode!==l)return;e=_.corpus??null,Se.ai?Se.ai.corpus=e:Se.ai=_,r=""}catch{i||(r="\u0648\u0636\u0639\u06CC\u062A \u062A\u0627\u0632\u0647 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F\u061B \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0622\u062E\u0631\u06CC\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.")}finally{s=!1,i||(d(),u())}}}return d(),u(),di.push(()=>{i=!0,clearTimeout(a)}),t}function hr(n){return n.replace(/[0-9]/g,e=>"\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9"[Number(e)])}function o(n,e={},...t){let i=document.createElement(n);for(let[s,r]of Object.entries(e))s==="class"?i.className=String(r):s==="disabled"?i.disabled=!!r:i.setAttribute(s,String(r));for(let s of t.flat())s!=null&&s!==!1&&i.append(s instanceof Node?s:document.createTextNode(n==="code"||e.dir==="ltr"?String(s):hr(String(s))));return i}function nt(n,e={}){let t=document.createElementNS("http://www.w3.org/2000/svg",n);for(let[i,s]of Object.entries(e))t.setAttribute(i,String(s));return t}var jh={network:"M6 6l12 12 M18 6L6 18 M6 6h12 M6 18h12 M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M20 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M20 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",pause:"M8 5v14 M16 5v14",play:"M7 4l14 8-14 8z",expand:"M8 3H3v5 M16 3h5v5 M3 16v5h5 M21 16v5h-5",minus:"M5 12h14",grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",inbox:"M4 4h16v16H4z M4 13h4l2 3h4l2-3h4",topics:"M4 4h7v7H4z M15 5h5 M15 9h5 M4 15h16 M4 20h11",sources:"M8 8a4 4 0 1 1 0-4 M16 16a4 4 0 1 1 0 4 M8 6h5a3 3 0 0 1 3 3v6 M8 6v9a3 3 0 0 0 3 3h5",analysis:"M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2 2 M16.4 16.4l2 2 M5.6 18.4l2-2 M16.4 7.6l2-2 M12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2z",settings:"M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",search:"M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0",bell:"M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 20h4",down:"M6 9l6 6 6-6",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",plus:"M12 5v14 M5 12h14",upload:"M12 16V3 M7 8l5-5 5 5 M4 15v6h16v-6",download:"M12 3v13 M7 11l5 5 5-5 M4 17v4h16v-4",arrow:"M18 6H6v12 M6 6l12 12",arrowup:"M7 17l10-10 M7 7h10v10",check:"M5 12l4 4L19 6",close:"M6 6l12 12 M6 18L18 6",shield:"M12 3l8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6",star:"M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z",refresh:"M20 7v5h-5 M4 17v-5h5 M5 8a7 7 0 0 1 12-3l3 3 M4 16l3 3a7 7 0 0 0 12-3",calendar:"M5 5h14v16H5z M8 3v4 M16 3v4 M5 10h14 M9 14h1 M14 14h1 M9 17h1",dots:"M5 12h.01 M12 12h.01 M19 12h.01",book:"M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15",file:"M5 3h9l5 5v13H5z M14 3v6h5 M8 13h8 M8 17h5",bazaar:"M5 8h14l1 12H4z M8 9V7a4 4 0 0 1 8 0v2",myket:"M5 5h14v14H5z M8 15V9l4 4 4-4v6",google_play:"M5 3l15 9L5 21z M5 3l10 12 M5 21l10-12",external:"M14 3h7v7 M21 3L10 14 M10 3H3v18h18v-7",help:"M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 4 M12 18h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",menu:"M4 6h16 M4 12h16 M4 18h16",trend:"M3 17l6-6 4 3 8-10 M15 4h6v6",quote:"M4 6h6v7H6l-2 5 M14 6h6v7h-4l-2 5",clock:"M12 7v5l3 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",logout:"M10 3H4v18h6 M9 12h12 M16 7l5 5-5 5",filter:"M3 5h18l-7 8v6l-4 2v-8z",mail:"M3 5h18v14H3z M3 5l9 8 9-8"};function Ce(n,e=20){let t=nt("svg",{viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor","stroke-width":1.65,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}),i=nt("path",{d:jh[n]??jh.grid});return t.append(i),t}function ro(){let n=nt("svg",{viewBox:"0 0 40 40",width:40,height:40,fill:"none","aria-hidden":"true"});return n.append(nt("rect",{x:0,y:0,width:40,height:40,rx:12,fill:"#185c43"})),n.append(nt("path",{d:"M10 13h10a7 7 0 0 1 0 14h-3l-5 4v-8",stroke:"#f2f8ec","stroke-width":2.7,"stroke-linecap":"round","stroke-linejoin":"round"})),n.append(nt("path",{d:"M17 10h8a7 7 0 0 1 0 14h-2",stroke:"#b3d39e","stroke-width":2.7,"stroke-linecap":"round"})),n}function ge(n,e="secondary",t,i){let s=o("button",{type:"button",class:`button ${e}`},i?Ce(i,17):null,o("span",{},n));return t&&s.addEventListener("click",t),s}function Xt(n,e,t,i=""){let s=o("button",{type:"button",class:`icon-button ${i}`,"aria-label":e,title:e},Ce(n));return s.addEventListener("click",t),s}function qt(n,e="neutral"){return o("span",{class:`badge badge-${e}`},o("span",{class:"badge-dot"}),n)}function bt(n){return`${q.format(Math.round(n))}\u066A`}function ou(n){return n.app_name==="ir.mci.ecareapp"?"\u0647\u0645\u0631\u0627\u0647 \u0645\u0646":n.app_name||n.source_name}function $t(n,e=!1){let t=new Date(n);return Number.isNaN(t.getTime())?"\u2014":(e?f_:d_).format(t)}function ur(n,e=!1){return`${n.date_precision?.startsWith("relative_")?"\u062D\u062F\u0648\u062F\u06CC \xB7 ":""}${$t(n.created_at,e)}`}function g_(n){if(!n.date_precision?.startsWith("relative_"))return null;let e=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Tehran"}),t=i=>i?e.format(new Date(i)):"\u0646\u0627\u0645\u0634\u062E\u0635";return o("p",{class:"method-note date-uncertainty"},`\u062A\u0627\u0631\u06CC\u062E \u062D\u062F\u0648\u062F\u06CC \u0627\u0633\u062A. ${n.source_name} \u0647\u0646\u06AF\u0627\u0645 \u062F\u0631\u06CC\u0627\u0641\u062A \u06AF\u0641\u062A\u0647 \xAB${n.source_date_display??"\u062A\u0627\u0631\u06CC\u062E \u0646\u0633\u0628\u06CC"}\xBB. \u0632\u0645\u0627\u0646 \u0645\u0634\u0627\u0647\u062F\u0647: ${t(n.date_observed_at)}. \u0628\u0627\u0632\u0647\u0654 \u0627\u062D\u062A\u0645\u0627\u0644\u06CC: ${t(n.date_lower_bound)} \u062A\u0627 ${t(n.date_upper_bound)}.`)}function lu(n){let e=n.approximate_dates??0;return e?o("p",{class:"analytics-caption"},`\u062A\u0627\u0631\u06CC\u062E ${q.format(e)} \u0646\u0638\u0631 \u062D\u062F\u0648\u062F\u06CC \u0627\u0633\u062A. \u0646\u0645\u0627\u06CC\u0634 \u0632\u0645\u0627\u0646\u06CC \u0627\u0632 \u0628\u0631\u0622\u0648\u0631\u062F \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061B \u0628\u0627\u0632\u0647\u0654 \u0627\u062D\u062A\u0645\u0627\u0644\u06CC \u062F\u0631 \u062C\u0632\u0626\u06CC\u0627\u062A \u0647\u0631 \u0646\u0638\u0631 \u0622\u0645\u062F\u0647 \u0627\u0633\u062A.`):null}function fn(n,e){return e?100*n/e:0}function cu(){let n=location.hash.replace("#","");return Object.hasOwn(cr,n)?n:"overview"}function ui(n=!1){let e=new URLSearchParams;for(let[t,i]of Object.entries(ye))i&&(n||!["review","starred"].includes(t))&&e.set(t,i);return n&&(e.set("page",String(Dn)),e.set("limit","15")),e}function io(){try{return sessionStorage.getItem("baztab-token")??no}catch{return no}}async function it(n,e,t){if(_i)return _i.request(n,e,t);let i={};io()&&(i.Authorization=`Bearer ${io()}`),e!==void 0&&(i["Content-Type"]="application/json");let s=await fetch(`/api/v1${n}`,{method:t??(e===void 0?"GET":"POST"),headers:i,...e===void 0?{}:{body:JSON.stringify(e)}}),r=await s.json().catch(()=>({error:"\u067E\u0627\u0633\u062E \u0633\u0631\u0648\u0631 \u0642\u0627\u0628\u0644 \u062E\u0648\u0627\u0646\u062F\u0646 \u0646\u06CC\u0633\u062A."}));if(s.status===401)throw __(),new Error("\u0628\u0631\u0627\u06CC \u0627\u062F\u0627\u0645\u0647\u060C \u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u0631\u0633\u06CC \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.");if(!s.ok)throw new Error(r.error??"\u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");return r}function Pt(n,e=!1){let t=document.getElementById("toasts")??document.body.appendChild(o("div",{id:"toasts","aria-live":"polite"})),i=o("div",{class:`toast ${e?"toast-error":""}`,role:e?"alert":"status"},Ce(e?"help":"check",19),o("span",{},n));t.append(i),setTimeout(()=>i.remove(),5500)}async function Ct(n,e){try{await n(),e&&Pt(e)}catch(t){Pt(hr(t instanceof Error?t.message:"\u062E\u0637\u0627\u06CC\u06CC \u0631\u062E \u062F\u0627\u062F."),!0)}}function ot(n){Hl(),n!=="feedback"&&(ye.sentiment="",ye.search="",ye.topic="",ye.review="",ye.starred="",ye.ids="",ye.issue="",Dn=1),Tt=n,location.hash=n,eu=!1,document.body.classList.remove("menu-open"),ct()}async function ct(){let n=++eo;He&&Ms(!0,"\u062F\u0631 \u062D\u0627\u0644 \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0646\u0645\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647\u2026");try{let e=await it(`/state?${ui()}`);if(n!==eo||(Se=e,_i&&(Se.generated_at=(await _i.manifest()).cutoff_at),Ul=null,Tt==="feedback"&&(Ul=await it(`/feedback?${ui(!0)}`)),n!==eo))return;Gl()}catch(e){!Se&&!document.querySelector(".login-panel")?hu(e instanceof Error?e.message:"\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F."):document.querySelector(".login-panel")||Pt(hr(e instanceof Error?e.message:"\u062E\u0637\u0627\u06CC\u06CC \u0631\u062E \u062F\u0627\u062F."),!0)}finally{He&&n===eo&&Ms(!1)}}function hu(n){kl.replaceChildren(o("div",{class:"fatal"},ro(),o("h1",{},"\u0628\u0627\u0632\u062A\u0627\u0628 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A"),o("p",{},n),ge("\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647","primary",()=>{ct()},"refresh")))}function __(){if(He){hu(gi);return}Hl();let n=o("input",{type:"password",autocomplete:"current-password",placeholder:"\u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u0631\u0633\u06CC \u0633\u0631\u0648\u0631",dir:"ltr",required:!0}),e=o("form",{class:"login-panel"},ro(),o("h1",{},"\u0628\u0647 \u0628\u0627\u0632\u062A\u0627\u0628 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F"),o("p",{class:"muted"},"\u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u0631\u0633\u06CC \u0627\u06CC\u0646 \u0633\u0631\u0648\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F. \u06A9\u0644\u06CC\u062F \u0641\u0642\u0637 \u062A\u0627 \u067E\u0627\u06CC\u0627\u0646 \u0627\u06CC\u0646 \u0646\u0634\u0633\u062A \u062F\u0631 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0646\u06AF\u0647 \u062F\u0627\u0634\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."),o("label",{},"\u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u0631\u0633\u06CC",n),o("button",{type:"submit",class:"button primary"},"\u0648\u0631\u0648\u062F \u0628\u0647 \u0641\u0636\u0627\u06CC \u06A9\u0627\u0631"));e.addEventListener("submit",t=>{t.preventDefault(),no=n.value.trim();try{sessionStorage.setItem("baztab-token",no)}catch{}ct()}),kl.replaceChildren(o("main",{class:"login-page"},e))}function Gl(){Hl(),kl.replaceChildren(v_(),o("div",{class:"main-shell"},y_(),o("main",{class:"content",id:"main-content"},x_(),b_(),M_(),S_())),o("div",{id:"modal-root"}),o("div",{id:"toasts","aria-live":"polite"})),eu&&pu()}function v_(){let n=o("nav",{"aria-label":"\u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC"},o("p",{class:"nav-label"},"\u0641\u0636\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644")),e={overview:"grid",insights:"network",research:"analysis",feedback:"inbox",topics:"topics",sources:"sources",analysis:"analysis",settings:"settings"};for(let s of["overview","insights","research","feedback","topics","sources","analysis"]){if(He&&s==="analysis")continue;let r=o("button",{class:`nav-item ${Tt===s?"active":""}`,type:"button",...Tt===s?{"aria-current":"page"}:{}},Ce(e[s]),o("span",{},cr[s]),s==="feedback"&&Se.overview.needs_review?o("span",{class:"nav-count"},q.format(Se.overview.needs_review)):null);r.addEventListener("click",()=>ot(s)),n.append(r)}let t=ge("\u062A\u0646\u0638\u06CC\u0645\u0627\u062A","nav-item",()=>ot("settings"),"settings");t.classList.toggle("active",Tt==="settings"),He&&(t.hidden=!0);let i=ge(Se.settings.workspace_name||"\u0641\u0636\u0627\u06CC \u06A9\u0627\u0631 \u0645\u0646","workspace-picker",()=>ot("settings"),"grid");return He?(i.disabled=!0,i.title="\u0646\u0633\u062E\u0647\u0654 \u0639\u0645\u0648\u0645\u06CC\u0650 \u062B\u0627\u0628\u062A \u0648 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC"):i.append(Ce("down",15)),o("aside",{class:"sidebar"},o("a",{class:"brand",href:"#overview","aria-label":"\u0628\u0627\u0632\u062A\u0627\u0628\u060C \u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC"},ro(),o("div",{},o("strong",{},"\u0628\u0627\u0632\u062A\u0627\u0628"),o("small",{},"\u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC\u060C \u0631\u0648\u0634\u0646\u200C\u062A\u0631"))),i,n,o("div",{class:"sidebar-bottom"},o("div",{class:"local-card"},Ce("shield",23),o("strong",{},He?"\u0622\u0631\u0634\u06CC\u0648 \u0639\u0645\u0648\u0645\u06CC\u0650 \u062B\u0627\u0628\u062A":"\u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0634\u0645\u0627\u060C \u0646\u0632\u062F \u0634\u0645\u0627"),o("p",{},He?"\u0641\u0642\u0637 \u0646\u0645\u0627\u06CC\u0634 \u0646\u0638\u0631\u0647\u0627\u06CC \u067E\u0648\u0634\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0648 \u062A\u062D\u0644\u06CC\u0644\u200C\u0647\u0627\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647\u061B \u0628\u062F\u0648\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A \u062A\u0627\u0632\u0647 \u06CC\u0627 \u0627\u0631\u0633\u0627\u0644 \u0645\u062A\u0646 \u0628\u0647 \u0645\u062F\u0644.":Vl()?"\u0645\u062A\u0646 \u067E\u0648\u0634\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0628\u0647 \u0645\u062F\u0644 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0645\u0642\u0635\u062F \u0631\u0627 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.":"\u067E\u0631\u062F\u0627\u0632\u0634 \u0641\u0627\u0631\u0633\u06CC \u0631\u0648\u06CC \u0647\u0645\u06CC\u0646 \u0633\u0631\u0648\u0631\u061B \u0628\u0627 \u067E\u0648\u0634\u0627\u0646\u062F\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0634\u062E\u0635\u06CC \u067E\u06CC\u0634 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647.")),t,o("div",{class:"profile"},o("span",{class:"avatar"},"\u0628"),o("div",{},o("strong",{},"\u062A\u06CC\u0645 \u0645\u062D\u0635\u0648\u0644"),o("small",{},He?"\u0646\u0633\u062E\u0647\u0654 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC":"\u0641\u0636\u0627\u06CC \u06A9\u0627\u0631 \u0645\u062D\u0644\u06CC")),He?null:o("span",{class:"online-dot",title:"\u0633\u0631\u0648\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A"}))))}function y_(){let n=o("button",{class:"global-search",type:"button","aria-label":"\u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u062F\u0631 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627"},Ce("search",18),o("span",{},"\u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u062F\u0631 \u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC..."),o("kbd",{},"/"));return n.addEventListener("click",()=>{ot("feedback"),setTimeout(()=>document.getElementById("feedback-search")?.focus(),150)}),o("header",{class:"topbar"},o("div",{class:"breadcrumb"},Xt("menu","\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0645\u0646\u0648",()=>document.body.classList.toggle("menu-open"),"mobile-menu"),o("span",{},"\u0641\u0636\u0627\u06CC \u06A9\u0627\u0631"),Ce("left",12),o("strong",{},cr[Tt])),o("div",{class:"topbar-actions"},n,He?null:Xt("bell","\u0641\u0639\u0627\u0644\u06CC\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u06CC\u0631",()=>pu(),"notification-button"),o("div",{class:"topbar-avatar"},"\u0628")))}function x_(){return He?o("aside",{class:"snapshot-notice",role:"note"},Ce("shield",21),o("div",{},o("strong",{},"\u0646\u0633\u062E\u0647\u0654 \u0639\u0645\u0648\u0645\u06CC \xB7 \u062B\u0627\u0628\u062A \u0648 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC"),o("p",{},`\u0622\u0631\u0634\u06CC\u0648 \u062A\u0627 ${$t(Se.generated_at)} \xB7 ${q.format(zi().corpus?.active_review_ids??Se.overview.total)} \u0646\u0638\u0631 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647. \u0628\u0627\u0632\u0647\u200C\u0647\u0627\u06CC \u06F7\u060C \u06F3\u06F0 \u0648 \u06F9\u06F0 \u0631\u0648\u0632\u0647 \u0646\u0633\u0628\u062A \u0628\u0647 \u0647\u0645\u06CC\u0646 \u062A\u0627\u0631\u06CC\u062E \u0645\u062D\u0627\u0633\u0628\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061B \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0632\u0646\u062F\u0647 \u0628\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u200C\u0647\u0627 \u06CC\u0627 \u0645\u062F\u0644 \u0648\u0635\u0644 \u0646\u06CC\u0633\u062A.`)),o("span",{class:"snapshot-readonly-label"},"\u0628\u062F\u0648\u0646 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0627\u062F\u0647")):Se.mode==="demo"?o("div",{class:"demo-notice"},o("span",{class:"demo-label"},o("span",{class:"status-dot"}),"\u0645\u062D\u06CC\u0637 \u0646\u0645\u0627\u06CC\u0634\u06CC"),o("span",{},"\u0627\u06CC\u0646 \u062A\u0635\u0648\u06CC\u0631 \u0627\u0632 \u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC \u0628\u0627 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0633\u0627\u062E\u062A\u06AF\u06CC \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."),ge("\u0648\u0631\u0648\u062F \u0628\u0647 \u0641\u0636\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC","text-button",()=>Qh("live"),"left")):o("div",{class:"live-notice"},Ce("shield",15),o("span",{},"\u0641\u0636\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC \xB7 \u0641\u0642\u0637 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0648\u0627\u0631\u062F\u0634\u062F\u0647\u0654 \u0634\u0645\u0627 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."),ge("\u0645\u0634\u0627\u0647\u062F\u0647\u0654 \u0646\u0633\u062E\u0647 \u0646\u0645\u0627\u06CC\u0634\u06CC","text-button",()=>Qh("demo"),"left"))}function Qh(n){if(He){Pt(gi);return}Ct(async()=>{await it("/mode",{mode:n}),ye={days:"30",source:"",sentiment:"",search:"",topic:"",review:"",starred:"",ids:"",issue:""},Dn=1,Sn(),await ct()},n==="live"?"\u0641\u0636\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC \u0628\u0627\u0632 \u0634\u062F. \u0628\u0631\u0627\u06CC \u0634\u0631\u0648\u0639\u060C \u062F\u0627\u062F\u0647 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.":"\u0645\u062D\u06CC\u0637 \u0646\u0645\u0627\u06CC\u0634\u06CC \u0628\u0627\u0632 \u0634\u062F.")}function b_(){let n={overview:"\u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627 \u0631\u0627 \u0628\u0634\u0646\u0648\u06CC\u062F. \u062A\u0635\u0645\u06CC\u0645\u200C\u0647\u0627\u06CC \u0628\u0647\u062A\u0631 \u0628\u06AF\u06CC\u0631\u06CC\u062F.",insights:"\u0631\u0627\u0628\u0637\u0647\u0654 \u0645\u0646\u0627\u0628\u0639\u060C \u0645\u0648\u0636\u0648\u0639\u0627\u062A\u060C \u0627\u062D\u0633\u0627\u0633\u200C\u0647\u0627 \u0648 \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627 \u0631\u0627 \u06A9\u0634\u0641 \u06A9\u0646\u06CC\u062F.",research:"\u0627\u0632 \u0634\u0648\u0627\u0647\u062F \u0648\u0627\u0642\u0639\u06CC \u062A\u0627 \u0627\u0648\u0644\u0648\u06CC\u062A\u200C\u0647\u0627\u06CC \u0631\u0648\u0634\u0646 \u0628\u0631\u0627\u06CC \u0645\u062D\u0635\u0648\u0644.",feedback:"\u062A\u0645\u0627\u0645 \u0635\u062F\u0627\u0647\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC\u060C \u062F\u0631 \u06CC\u06A9 \u062C\u0627\u06CC \u0631\u0648\u0634\u0646.",topics:"\u0627\u0632 \u0645\u06CC\u0627\u0646 \u06AF\u0641\u062A\u200C\u0648\u06AF\u0648\u0647\u0627\u060C \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u0645\u0647\u0645 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC\u062F.",sources:"\u0645\u0633\u06CC\u0631 \u0648\u0631\u0648\u062F \u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC \u0631\u0627 \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0646\u06CC\u062F.",analysis:"\u06CC\u06A9 \u0645\u062A\u0646 \u0641\u0627\u0631\u0633\u06CC \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F \u0648 \u062F\u0644\u06CC\u0644 \u062A\u062D\u0644\u06CC\u0644 \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F.",settings:"\u0628\u0627\u0632\u062A\u0627\u0628 \u0631\u0627 \u0628\u0631\u0627\u06CC \u062A\u06CC\u0645 \u062E\u0648\u062F \u062A\u0646\u0638\u06CC\u0645 \u06A9\u0646\u06CC\u062F."},e=o("div",{class:"page-actions"});return Tt==="overview"||Tt==="feedback"?e.append(ge("\u062F\u0631\u06CC\u0627\u0641\u062A \u06AF\u0632\u0627\u0631\u0634","secondary",()=>{U_()},"download"),...He?[]:[ge("\u0648\u0631\u0648\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F","primary",()=>qn(),"plus")]):Tt==="sources"&&!He?e.append(ge("\u0648\u0631\u0648\u062F \u0627\u0632 \u0641\u0627\u06CC\u0644","primary",()=>qn(),"upload")):Tt==="topics"?e.append(ge(He?"\u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639":"\u062E\u0644\u0627\u0635\u0647\u0654 \u0634\u0648\u0627\u0647\u062F","secondary",()=>He?ot("research"):fu(),"analysis")):Tt==="research"&&e.append(ge("\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0646\u0645\u0627\u06CC\u0634","secondary",()=>{ct()},"refresh"),ge("\u0686\u0627\u067E \u06AF\u0632\u0627\u0631\u0634","secondary research-print",()=>window.print(),"download")),o("div",{class:"page-heading"},o("div",{},o("div",{class:"eyebrow"},Tt==="overview"?"\u0628\u06CC\u0646\u0634 \u0627\u0645\u0631\u0648\u0632\u060C \u062A\u0635\u0645\u06CC\u0645 \u0641\u0631\u062F\u0627":"\u0628\u0627\u0632\u062A\u0627\u0628 / "+cr[Tt]),o("h1",{},cr[Tt]),o("p",{},n[Tt])),e)}function dr(n,e,t,i,s){let r=o("select",{"aria-label":n});for(let[a,l]of e){let c=o("option",{value:a},l);c.selected=a===t,r.append(c)}return r.addEventListener("change",()=>i(r.value)),o("div",{class:"select-control"},s?Ce(s,17):null,r,Ce("down",13))}function M_(){if(!["overview","feedback","topics","insights"].includes(Tt))return null;let n=(e,t)=>{ye[e]=t,Dn=1,ct()};return o("div",{class:"filterbar"},o("div",{class:"filter-controls"},dr("\u0628\u0627\u0632\u0647\u0654 \u0632\u0645\u0627\u0646\u06CC",[["7","\u06F7 \u0631\u0648\u0632 \u06AF\u0630\u0634\u062A\u0647"],["30","\u06F3\u06F0 \u0631\u0648\u0632 \u06AF\u0630\u0634\u062A\u0647"],["90","\u06F9\u06F0 \u0631\u0648\u0632 \u06AF\u0630\u0634\u062A\u0647"],["all","\u0647\u0645\u0647\u0654 \u0632\u0645\u0627\u0646\u200C\u0647\u0627"]],ye.days,e=>n("days",e),"calendar"),dr("\u0645\u0646\u0628\u0639 \u0628\u0627\u0632\u062E\u0648\u0631\u062F",[["","\u0647\u0645\u0647\u0654 \u0645\u0646\u0627\u0628\u0639"],["bazaar","\u06A9\u0627\u0641\u0647\u200C\u0628\u0627\u0632\u0627\u0631"],["myket","\u0645\u0627\u06CC\u06A9\u062A"],["google_play","\u06AF\u0648\u06AF\u0644\u200C\u067E\u0644\u06CC"],["file","\u0641\u0627\u06CC\u0644 \u0648\u0631\u0648\u062F\u06CC"]],ye.source,e=>n("source",e),"sources")),o("div",{class:"update-status"},o("span",{class:"status-dot"}),He?"\u0632\u0645\u0627\u0646 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A: ":"\u0628\u0647\u200C\u0631\u0648\u0632 \u0634\u062F\u0647 \u062F\u0631 ",new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Tehran"}).format(new Date(Se.generated_at)),Xt("refresh","\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A",()=>{ct()})))}function S_(){switch(Tt){case"overview":return w_();case"insights":return V_();case"research":return $_();case"feedback":return C_();case"topics":return P_();case"sources":return I_();case"analysis":return He?Bl():N_();case"settings":return He?Bl():F_()}}function Wl(n,e){let t=nt("svg",{viewBox:"0 0 112 34",class:"sparkline","aria-hidden":"true"});if(n.length<2)return t;let i=Math.min(...n),s=Math.max(...n),r=n.map((a,l)=>[l*110/(n.length-1)+1,30-(a-i)/(s-i||1)*26]);return t.append(nt("path",{d:r.map(([a,l],c)=>`${c?"L":"M"}${a.toFixed(1)} ${l.toFixed(1)}`).join(" "),fill:"none",stroke:e,"stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"})),t}function to(n,e,t,i,s,r,a){let l=t===null?o("span",{class:"metric-comparison"},"\u062F\u0648\u0631\u0647\u0654 \u0642\u0628\u0644 \u06A9\u0627\u0641\u06CC \u0646\u06CC\u0633\u062A"):o("span",{class:`metric-comparison ${t>=0?"up":"down"} ${r==="quote"&&t>=0?"adverse":""}`},Ce(t>=0?"arrowup":"arrow",12),`${bt(Math.abs(t))} \u0646\u0633\u0628\u062A \u0628\u0647 \u062F\u0648\u0631\u0647\u0654 \u0642\u0628\u0644`);return o("article",{class:"metric-card"},o("div",{class:"metric-top"},o("span",{},n),o("span",{class:"metric-icon"},Ce(r,17))),o("div",{class:"metric-main"},o("strong",{},e),Wl(i,s)),o("div",{class:"metric-bottom"},l,o("span",{class:"metric-note"},a)))}function w_(){let n=Se.overview,e=n.series??[],t=o("div",{class:"metrics-grid"},to("\u06A9\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",q.format(n.total),n.total_change,e.map(c=>c.total),"#2f8060","inbox","\u062F\u0631 \u0628\u0627\u0632\u0647\u0654 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC"),to("\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u062B\u0628\u062A",bt(fn(n.positive,n.semantic_total??n.total)),n.positive_change,e.map(c=>c.positive),"#2f8060","trend",`${q.format(n.positive)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`),to("\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0646\u0641\u06CC",bt(fn(n.negative,n.semantic_total??n.total)),n.negative_change,e.map(c=>c.negative),"#d98570","quote",`${q.format(n.negative)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`),to("\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC",q.format(n.needs_review),n.review_change,[],"#b48d55","eye","\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0631\u0631\u0633\u06CC \u0627\u0646\u0633\u0627\u0646\u06CC")),i=o("section",{class:"insight-banner"},o("div",{class:"insight-symbol"},Ce("analysis",28)),o("div",{class:"insight-copy"},o("div",{class:"insight-eyebrow"},"\u06CC\u06A9 \u0646\u06A9\u062A\u0647 \u0628\u0631\u0627\u06CC \u062A\u0635\u0645\u06CC\u0645 \u0628\u0639\u062F\u06CC"),o("h2",{},n.insight.title),o("p",{},n.insight.body)),ge("\u0645\u0634\u0627\u0647\u062F\u0647\u0654 \u0634\u0648\u0627\u0647\u062F","insight-button",()=>{n.insight.topic?(ye.topic=n.insight.topic,ot("feedback")):fu()},"left")),s=o("div",{class:"charts-grid"},o("section",{class:"panel trend-panel"},yt("\u0631\u0648\u0646\u062F \u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC","\u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627 \u062F\u0631 \u0637\u0648\u0644 \u0632\u0645\u0627\u0646",o("span",{class:"chart-legend"},...Ln.map(c=>Bi(rn[c],tn[c])))),uu(e),o("div",{class:"chart-caption"},n.series_granularity==="month"?"\u0645\u0627\u0647 \u062B\u0628\u062A \u0628\u0627\u0632\u062E\u0648\u0631\u062F \xB7 \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u062F\u0631 \u0647\u0631 \u0645\u0627\u0647 \u0634\u0645\u0633\u06CC":"\u0631\u0648\u0632 \u062B\u0628\u062A \u0628\u0627\u0632\u062E\u0648\u0631\u062F \xB7 \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u062F\u0631 \u0647\u0631 \u0631\u0648\u0632"),lu(n)),o("section",{class:"panel sentiment-panel"},yt("\u062D\u0627\u0644\u200C\u0648\u0647\u0648\u0627\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627","\u062A\u0648\u0632\u06CC\u0639 \u0627\u062D\u0633\u0627\u0633 \u062F\u0631 \u0628\u0627\u0632\u0647\u0654 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC"),E_({...n,total:n.semantic_total??n.total}),n.pending_analysis?o("p",{class:"sentiment-scope-note"},`${q.format(n.pending_analysis)} \u0646\u0638\u0631 \u062A\u0627\u0632\u0647 \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062E\u0648\u0627\u0646\u0634 \u0627\u0633\u062A \u0648 \u0647\u0646\u0648\u0632 \u062F\u0631 \u0627\u062D\u0633\u0627\u0633 \u0648 \u0645\u0648\u0636\u0648\u0639 \u0627\u06CC\u0646 \u0646\u0645\u0648\u062F\u0627\u0631\u0647\u0627 \u0634\u0645\u0631\u062F\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.`):null,zi().corpus||Se.feedback.some(c=>c.corpus_analysis)?o("p",{class:"sentiment-scope-note"},"\u0627\u062D\u0633\u0627\u0633 \xAB\u0646\u0627\u0645\u0634\u062E\u0635\xBB \u0628\u0627 \u0631\u0646\u06AF \u062C\u062F\u0627 \u062F\u0631 \u0646\u0645\u0648\u062F\u0627\u0631\u0647\u0627 \u0634\u0645\u0631\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F."):null)),r=T_(n.topics.slice(0,5),!0),a=o("section",{class:"panel recent-panel"},yt("\u0622\u062E\u0631\u06CC\u0646 \u0635\u062F\u0627\u0647\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC","\u0627\u0632 \u0646\u0638\u0631 \u062A\u0627 \u0628\u06CC\u0646\u0634\u060C \u0641\u0642\u0637 \u06CC\u06A9 \u0646\u06AF\u0627\u0647",ge("\u0647\u0645\u0647\u0654 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627","text-button",()=>ot("feedback"),"left")),Se.feedback.length?o("div",{class:"recent-list"},...Se.feedback.slice(0,4).map(R_)):sn("\u0647\u0646\u0648\u0632 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u06CC \u0648\u0627\u0631\u062F \u0646\u0634\u062F\u0647","\u0627\u0648\u0644\u06CC\u0646 \u0641\u0627\u06CC\u0644 \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F \u062A\u0627 \u062A\u062D\u0644\u06CC\u0644 \u0648 \u0646\u0645\u0648\u062F\u0627\u0631\u0647\u0627 \u0634\u06A9\u0644 \u0628\u06AF\u06CC\u0631\u0646\u062F.","\u0648\u0631\u0648\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F",qn)),l=o("div",{class:"overview-side"},o("section",{class:"panel sources-compact"},yt("\u0645\u0646\u0627\u0628\u0639 \u0634\u0645\u0627","\u0645\u0633\u06CC\u0631\u0647\u0627\u06CC \u0648\u0631\u0648\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F",Xt("sources","\u0645\u062F\u06CC\u0631\u06CC\u062A \u0645\u0646\u0627\u0628\u0639",()=>ot("sources"))),...Se.sources.map(A_),ge("\u0645\u062F\u06CC\u0631\u06CC\u062A \u0645\u0646\u0627\u0628\u0639","text-button",()=>ot("sources"),"left")),o("section",{class:"privacy-note"},Ce("shield",22),o("div",{},o("strong",{},"\u0628\u0627 \u062E\u06CC\u0627\u0644 \u0622\u0633\u0648\u062F\u0647 \u062A\u062D\u0644\u06CC\u0644 \u06A9\u0646\u06CC\u062F"),o("p",{},"\u0634\u0645\u0627\u0631\u0647 \u062A\u0644\u0641\u0646 \u0648 \u0634\u0646\u0627\u0633\u0647\u200C\u0647\u0627\u06CC \u062D\u0633\u0627\u0633 \u067E\u06CC\u0634 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647 \u067E\u0648\u0634\u0627\u0646\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0646\u0627\u0645 \u0627\u0634\u062E\u0627\u0635 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0646\u0645\u06CC\u200C\u0634\u0648\u062F."))));return o("div",{class:"overview-page"},t,au(),n.total?i:null,_u(),s,o("div",{class:"lower-grid"},o("div",{class:"overview-main"},r,a),l),o("footer",{class:"page-footer"},o("span",{},"\u0628\u0627\u0632\u062A\u0627\u0628 \xB7 \u0647\u0631 \u0635\u062F\u0627\u060C \u0641\u0631\u0635\u062A\u06CC \u0628\u0631\u0627\u06CC \u0628\u0647\u062A\u0631 \u0634\u062F\u0646"),o("span",{},`\u0646\u0633\u062E\u0647\u0654 ${Se.version} \xB7 ${Vl()?"\u0645\u062F\u0644 \u0631\u0648\u06CC \u0633\u0631\u0648\u0631 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC":"\u067E\u0631\u062F\u0627\u0632\u0634 \u0645\u062D\u0644\u06CC \u0641\u0627\u0631\u0633\u06CC"}`)))}function Bi(n,e){let t=o("i");return t.style.background=e,o("span",{class:"legend-item"},t,n)}function yt(n,e,t){return o("div",{class:"panel-heading"},o("div",{},o("h2",{},n),e?o("p",{},e):null),t)}function sn(n,e,t,i){return o("div",{class:"empty-state"},o("span",{class:"empty-icon"},Ce("inbox",30)),o("h3",{},n),o("p",{},e),t?ge(t,"secondary",i):null)}function uu(n){if(!n.length||!n.some(d=>d.total))return sn("\u0631\u0648\u0646\u062F \u0627\u0632 \u0627\u06CC\u0646\u062C\u0627 \u0634\u0631\u0648\u0639 \u0645\u06CC\u200C\u0634\u0648\u062F","\u0628\u0627 \u0648\u0631\u0648\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u060C \u062A\u063A\u06CC\u06CC\u0631 \u0627\u062D\u0633\u0627\u0633 \u0645\u0634\u062A\u0631\u06CC \u0631\u0627 \u062F\u0631 \u0637\u0648\u0644 \u0632\u0645\u0627\u0646 \u0628\u0628\u06CC\u0646\u06CC\u062F.");let e=o("div",{class:"trend-chart"}),t=660,i=232,s=43,r=10,a=13,l=40,c=t-s-r,h=Math.max(4,...n.flatMap(d=>Ln.map(v=>d[v]))),u=Math.ceil(h/4)*4,f=nt("svg",{viewBox:`0 0 ${t} ${i}`,role:"img","aria-label":"\u0646\u0645\u0648\u062F\u0627\u0631 \u0631\u0648\u0646\u062F \u067E\u0646\u062C \u0627\u062D\u0633\u0627\u0633: \u0645\u062D\u0648\u0631 \u0627\u0641\u0642\u06CC \u0632\u0645\u0627\u0646 \u0648 \u0645\u062D\u0648\u0631 \u0639\u0645\u0648\u062F\u06CC \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644\u200C\u0634\u062F\u0647"});for(let d=0;d<=4;d++){let v=a+(i-a-l)*d/4;f.append(nt("line",{x1:s,y1:v,x2:t-r,y2:v,stroke:"#e9ede6","stroke-dasharray":"3 5"}));let _=nt("text",{x:s-12,y:v+4,"text-anchor":"end",fill:"#90998f","font-size":11});_.textContent=q.format(u*(4-d)/4),f.append(_)}for(let d of Ln){let v=n.map((g,p)=>[s+p*c/Math.max(1,n.length-1),a+(i-a-l)*(1-g[d]/u)]),_=v.map(([g,p],A)=>`${A?"L":"M"}${g.toFixed(1)} ${p.toFixed(1)}`).join(" ");if(d==="positive"){let g=`${_} L${t-r} ${i-l} L${s} ${i-l}Z`;f.append(nt("path",{d:g,fill:"#eaf3eb",opacity:.7}))}f.append(nt("path",{d:_,stroke:tn[d],fill:"none","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"})),n.length<=31&&v.forEach(([g,p],A)=>{let b=nt("circle",{cx:g,cy:p,r:3,fill:"#fff",stroke:tn[d],"stroke-width":1.8}),w=nt("title");w.textContent=`${$t(n[A].date,!0)} \xB7 ${rn[d]}: ${q.format(n[A][d])}`,b.append(w),f.append(b)})}let m=window.matchMedia("(max-width: 650px)").matches?[0,Math.floor((n.length-1)*.5),n.length-1]:[0,Math.floor((n.length-1)*.25),Math.floor((n.length-1)*.5),Math.floor((n.length-1)*.75),n.length-1];for(let d of new Set(m)){let v=nt("text",{x:s+d*c/Math.max(1,n.length-1),y:i-12,"text-anchor":d===0?"start":d===n.length-1?"end":"middle",fill:"#90998f","font-size":10});v.textContent=$t(n[d].date,!0),f.append(v)}return e.append(o("span",{class:"chart-axis-label"},"\u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F"),f),e}function E_(n){let e=n.total,t=nt("svg",{viewBox:"0 0 220 180",role:"img","aria-label":`\u062A\u0648\u0632\u06CC\u0639 \u0627\u062D\u0633\u0627\u0633: ${q.format(n.positive)} \u0645\u062B\u0628\u062A\u060C ${q.format(n.negative)} \u0645\u0646\u0641\u06CC\u060C ${q.format(n.neutral)} \u062E\u0646\u062B\u06CC\u060C ${q.format(n.mixed)} \u062A\u0631\u06A9\u06CC\u0628\u06CC \u0648 ${q.format(n.unclear)} \u0646\u0627\u0645\u0634\u062E\u0635`}),i=110,s=86,r=65,a=2*Math.PI*r;t.append(nt("circle",{cx:i,cy:s,r,fill:"none",stroke:"#eff1ec","stroke-width":17}));let l=0;for(let u of Ln){if(!n[u])continue;let f=a*n[u]/(e||1);t.append(nt("circle",{cx:i,cy:s,r,fill:"none",stroke:tn[u],"stroke-width":17,"stroke-dasharray":`${Math.max(0,f-5)} ${a}`,"stroke-dashoffset":-l,transform:`rotate(-90 ${i} ${s})`,"stroke-linecap":"round"})),l+=f}let c=nt("text",{x:i,y:85,"text-anchor":"middle",class:"donut-number",fill:"#243b2e"});c.textContent=e?bt(fn(n.positive,e)):"\u2014";let h=nt("text",{x:i,y:110,"text-anchor":"middle",fill:"#8a9488","font-size":12});return h.textContent="\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u062B\u0628\u062A",t.append(c,h),o("div",{class:"donut-wrap"},t,o("div",{class:"sentiment-key"},...Ln.map(u=>o("div",{},Bi(rn[u],tn[u]),o("strong",{},e?bt(fn(n[u],e)):"\u2014")))),o("p",{class:"chart-caption"},`\u062A\u062D\u0644\u06CC\u0644 ${q.format(e)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \xB7 \u0645\u0648\u062A\u0648\u0631 \u0647\u0631 \u0631\u06A9\u0648\u0631\u062F \u062F\u0631 \u0635\u0646\u062F\u0648\u0642 \u0645\u0634\u062E\u0635 \u0627\u0633\u062A`))}function T_(n,e=!1){let t=o("div",{class:"topic-table"});return n.length?(t.append(o("div",{class:"topic-table-head"},o("span",{},"\u0645\u0648\u0636\u0648\u0639"),o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F"),o("span",{},"\u0633\u0647\u0645 \u0645\u0646\u0641\u06CC"),o("span",{},"\u0631\u0648\u0646\u062F"))),n.forEach((i,s)=>{let r=o("button",{type:"button",class:"topic-table-row"},o("span",{class:"topic-label"},o("i",{},q.format(s+1)),o("strong",{},i.label)),o("span",{},q.format(i.count)),o("span",{class:"negative-share"},bt(fn(i.negative,i.count))),o("span",{class:"topic-trend"},Wl(i.trend,"#62977c"),Ce("left",14)));r.addEventListener("click",()=>{ye.topic=i.id,ot("feedback")}),t.append(r)}),o("section",{class:"panel"},yt("\u0686\u0647 \u0645\u0648\u0636\u0648\u0639\u0627\u062A\u06CC \u0628\u06CC\u0634\u062A\u0631 \u0634\u0646\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061F","\u0645\u0648\u0636\u0648\u0639\u0627\u062A \u067E\u0631\u062A\u06A9\u0631\u0627\u0631 \u062F\u0631 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0634\u0645\u0627",e?ge("\u0647\u0645\u0647\u0654 \u0645\u0648\u0636\u0648\u0639\u0627\u062A","text-button",()=>ot("topics"),"left"):null),t)):o("section",{class:"panel"},yt("\u0686\u0647 \u0645\u0648\u0636\u0648\u0639\u0627\u062A\u06CC \u0628\u06CC\u0634\u062A\u0631 \u0634\u0646\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061F","\u0645\u0648\u0636\u0648\u0639\u200C\u0628\u0646\u062F\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0641\u0627\u0631\u0633\u06CC"),sn("\u0647\u0646\u0648\u0632 \u0645\u0648\u0636\u0648\u0639\u06CC \u0634\u06A9\u0644 \u0646\u06AF\u0631\u0641\u062A\u0647","\u0628\u0631\u0627\u06CC \u06A9\u0634\u0641 \u0645\u0648\u0636\u0648\u0639\u0627\u062A\u060C \u0646\u062E\u0633\u062A \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."))}function pn(n){return o("span",{class:`source-mark source-${n}`},Ce(n in Un&&n!=="file"?n:"file",19))}function du(n){if(n.enabled===!1)return qt("\u063A\u06CC\u0631\u0641\u0639\u0627\u0644","neutral");if(n.sync?.status==="running"||n.sync?.status==="queued")return qt(n.sync.cancel_requested?"\u062F\u0631 \u062D\u0627\u0644 \u062A\u0648\u0642\u0641":"\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A","mixed");let e={connected:["\u0645\u062A\u0635\u0644","positive"],imported:["\u0622\u0631\u0634\u06CC\u0648 \u0648\u0627\u0631\u062F\u0634\u062F\u0647","positive"],configured:["\u062A\u0646\u0638\u06CC\u0645 \u0634\u062F\u0647","neutral"],not_configured:["\u0622\u0645\u0627\u062F\u0647\u0654 \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC","neutral"],error:["\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0631\u0631\u0633\u06CC","negative"]},[t,i]=e[n.status]??["\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0646\u0634\u062F\u0647","neutral"];return qt(t,i)}function A_(n){return o("div",{class:"compact-source"},pn(n.id),o("div",{},o("strong",{},n.name),o("small",{},`${q.format(n.total)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \xB7 \u06A9\u0644 \u0645\u0646\u0628\u0639`)),du(n))}function R_(n){let e=o("button",{type:"button",class:"feedback-row"},o("div",{class:"feedback-row-top"},o("span",{class:"feedback-origin"},pn(n.source),o("strong",{},ou(n))),o("span",{class:"feedback-date"},ur(n,!0))),o("p",{class:"feedback-excerpt"},n.text),o("div",{class:"feedback-row-bottom"},so(n),o("span",{class:"topic-chip"},n.topic_label),n.rating!==null?o("span",{class:"rating"},o("span",{},"\u2605"),q.format(n.rating)):null,n.review&&!n.reviewed?o("span",{class:"review-dot"},"\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC"):null));return e.addEventListener("click",()=>ki(n)),e}function C_(){let n=o("input",{id:"feedback-search",type:"search",placeholder:"\u062F\u0631 \u0645\u062A\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627 \u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u06A9\u0646\u06CC\u062F...",value:ye.search,"aria-label":"\u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u062F\u0631 \u0645\u062A\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F"});n.addEventListener("input",()=>{clearTimeout(Kh);let d=n.value;Kh=window.setTimeout(()=>{ye.search=d,Dn=1,ct().then(()=>{document.getElementById("feedback-search")?.focus()})},450)});let e=(d,v)=>{ye[d]=v,Dn=1,ct()},t=o("div",{class:"inbox-tabs"},...[["","\u0647\u0645\u0647\u0654 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627"],["review","\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC"],["starred","\u0646\u0634\u0627\u0646\u200C\u0634\u062F\u0647\u200C\u0647\u0627"]].map(([d,v])=>{let _=d==="review"?ye.review:d==="starred"?ye.starred:!ye.review&&!ye.starred;return ge(v,`tab ${_?"selected":""}`,()=>{ye.review=d==="review"?"true":"",ye.starred=d==="starred"?"true":"",Dn=1,ct()})})),i=[["","\u0647\u0645\u0647\u0654 \u0645\u0648\u0636\u0648\u0639\u0627\u062A"],...Se.overview.topics.map(d=>[d.id,d.label])];ye.topic&&!i.some(([d])=>d===ye.topic)&&i.push([ye.topic,"\u0645\u0648\u0636\u0648\u0639 \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647"]);let s=o("div",{class:"inbox-toolbar"},o("div",{class:"inbox-search"},Ce("search",18),n),dr("\u0627\u062D\u0633\u0627\u0633 \u0628\u0627\u0632\u062E\u0648\u0631\u062F",[["","\u0647\u0645\u0647\u0654 \u0627\u062D\u0633\u0627\u0633\u200C\u0647\u0627"],...Object.entries(rn)],ye.sentiment,d=>e("sentiment",d)),dr("\u0645\u0648\u0636\u0648\u0639 \u0628\u0627\u0632\u062E\u0648\u0631\u062F",i,ye.topic,d=>e("topic",d))),r=Ul??{items:Se.feedback,total:Se.feedback.length,page:1,pages:1},a=o("div",{class:"inbox-table"});r.items.length?(a.append(o("div",{class:"inbox-table-header"},o("span",{},"\u0645\u062A\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F"),o("span",{},"\u0645\u0646\u0628\u0639 / \u062A\u0627\u0631\u06CC\u062E"),o("span",{},"\u062A\u062D\u0644\u06CC\u0644"),o("span",{},"\u0648\u0636\u0639\u06CC\u062A"))),r.items.forEach(d=>{let v=Xt("star",d.starred?"\u062D\u0630\u0641 \u0646\u0634\u0627\u0646":"\u0646\u0634\u0627\u0646 \u06A9\u0631\u062F\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F",()=>{Ol(d,{starred:!d.starred})},d.starred?"starred":"");He&&(v.disabled=!0,v.title="\u0646\u0634\u0627\u0646 \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u062F\u0631 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A\u061B \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631 \u0646\u06CC\u0633\u062A");let _=o("button",{class:"inbox-text",type:"button"},o("p",{},d.text),o("small",{},d.topic_label," \xB7 ",zl[d.intent]??d.intent));_.append(o("small",{class:`record-engine engine-${d.analysis_status??"rules"}`},iu(d))),_.addEventListener("click",()=>ki(d));let g=ge(d.reviewed?"\u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0634\u062F\u0647":Fl(d)?"\u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u06A9\u0646\u06CC\u062F":"\u0645\u0634\u0627\u0647\u062F\u0647",`status-button ${Fl(d)?"needs-review":""}`,()=>ki(d),d.reviewed?"check":"eye");a.append(o("div",{class:"inbox-table-row"},o("div",{class:"inbox-text-cell"},v,_),o("div",{class:"inbox-source-cell"},o("span",{},pn(d.source),d.source_name),o("small",{},ur(d,!0))),o("div",{class:"inbox-analysis-cell"},so(d),o("small",{},`${ru(d)}: ${su(d)}`)),o("div",{class:"inbox-status-cell"},g)))})):a.append(sn("\u0628\u0627\u0632\u062E\u0648\u0631\u062F\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F",He?"\u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F\u061B \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u062B\u0627\u0628\u062A\u200C\u0627\u0646\u062F.":"\u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F \u06CC\u0627 \u0641\u0627\u06CC\u0644 \u062A\u0627\u0632\u0647\u200C\u0627\u06CC \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.","\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u0641\u06CC\u0644\u062A\u0631\u0647\u0627",()=>{ye.sentiment="",ye.search="",ye.topic="",ye.review="",ye.starred="",ye.ids="",ye.issue="",ct()}));let l=d=>{Dn=Math.max(1,Math.min(Math.max(1,r.pages),d)),ct()},c=ge("\u0627\u0648\u0644\u06CC\u0646 \u0635\u0641\u062D\u0647","secondary small",()=>l(1)),h=ge("\u0642\u0628\u0644\u06CC","secondary small",()=>l(Dn-1),"right"),u=ge("\u0628\u0639\u062F\u06CC","secondary small",()=>l(Dn+1),"left"),f=ge("\u0622\u062E\u0631\u06CC\u0646 \u0635\u0641\u062D\u0647","secondary small",()=>l(r.pages));c.disabled=h.disabled=r.page<=1,u.disabled=f.disabled=r.page>=r.pages;let m=o("div",{class:"pagination"},o("span",{},`${q.format(r.total)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`),o("div",{class:"pagination-controls","aria-label":"\u0635\u0641\u062D\u0647\u200C\u0628\u0646\u062F\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627"},c,h,o("span",{class:"pagination-position","aria-live":"polite"},`\u0635\u0641\u062D\u0647\u0654 ${q.format(r.page)} \u0627\u0632 ${q.format(Math.max(1,r.pages))}`),u,f));return o("section",{class:"panel inbox-panel"},t,s,ye.topic?o("div",{class:"active-filter"},"\u0641\u06CC\u0644\u062A\u0631 \u0645\u0648\u0636\u0648\u0639 \u0641\u0639\u0627\u0644 \u0627\u0633\u062A",ge("\u062D\u0630\u0641 \u0641\u06CC\u0644\u062A\u0631 \u0645\u0648\u0636\u0648\u0639","text-button",()=>e("topic",""),"close")):null,ye.ids||ye.issue?o("div",{class:"active-filter"},ye.issue?"\u0641\u06CC\u0644\u062A\u0631 \u0645\u0633\u0626\u0644\u0647\u0654 \u0645\u0639\u0646\u0627\u06CC\u06CC \u0641\u0639\u0627\u0644 \u0627\u0633\u062A":"\u0634\u0648\u0627\u0647\u062F \u0645\u0631\u062A\u0628\u0637 \u0628\u0627 \u06AF\u0631\u0647\u0654 \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647",ge("\u062D\u0630\u0641 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0642\u0634\u0647","text-button",()=>{ye.ids="",ye.issue="",ct()},"close")):null,r.items.some(d=>d.sentiment_unclear)?o("p",{class:"uncertain-scope-note"},"\xAB\u0646\u0627\u0645\u0634\u062E\u0635\xBB \u06CC\u0639\u0646\u06CC \u0627\u062D\u0633\u0627\u0633 \u0645\u062A\u0646 \u0631\u0648\u0634\u0646 \u0646\u06CC\u0633\u062A\u061B \u0627\u06CC\u0646 \u0627\u062D\u0633\u0627\u0633 \u062F\u0631 \u0646\u0645\u0648\u062F\u0627\u0631\u0647\u0627 \u0648 \u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u062F\u0633\u062A\u0647\u0654 \u0645\u0633\u062A\u0642\u0644\u06CC \u062F\u0627\u0631\u062F \u0648 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F."):null,a,m)}async function Ol(n,e){if(He){Pt(gi);return}await Ct(async()=>{let t=await it(`/feedback/${encodeURIComponent(n.id)}`,e,"PATCH");Object.assign(n,t),Sn(),await ct()},e.reviewed?"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0634\u062F.":e.starred?"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0646\u0634\u0627\u0646 \u0634\u062F.":"\u0646\u0634\u0627\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0628\u0631\u062F\u0627\u0634\u062A\u0647 \u0634\u062F.")}function ki(n){let e=Object.values(n.redactions??{}).reduce((i,s)=>i+s,0),t=o("div",{class:"feedback-detail"},o("div",{class:"detail-origin"},pn(n.source),o("div",{},o("strong",{},ou(n)),o("small",{},n.source_name," \xB7 ",ur(n))),n.rating!==null?o("span",{class:"rating"},o("span",{},"\u2605"),q.format(n.rating)," \u0627\u0632 \u06F5"):null),o("blockquote",{},n.text),g_(n),o("div",{class:"detail-grid"},o("div",{},o("span",{},"\u0627\u062D\u0633\u0627\u0633"),so(n)),o("div",{},o("span",{},"\u0645\u0648\u0636\u0648\u0639"),o("strong",{},n.topic_label)),o("div",{},o("span",{},"\u0647\u062F\u0641 \u067E\u06CC\u0627\u0645"),o("strong",{},zl[n.intent]??n.intent)),o("div",{},o("span",{},ru(n)),o("strong",{},su(n))),n.corpus_target?o("div",{class:"corpus-target"},o("span",{},"\u062D\u0648\u0632\u0647\u0654 \u0628\u0627\u0632\u062E\u0648\u0631\u062F"),o("strong",{},m_[n.corpus_target]??"\u0646\u0627\u0645\u0634\u062E\u0635")):null),o("p",{class:"method-note"},`${iu(n)}. ${n.confidence_level||n.corpus_analysis?"\u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u0628\u0627\u0644\u0627/\u0645\u062A\u0648\u0633\u0637/\u067E\u0627\u06CC\u06CC\u0646\u060C \u0627\u0631\u0632\u06CC\u0627\u0628\u06CC \u06A9\u06CC\u0641\u06CC \u062E\u0648\u0627\u0646\u0634 \u0627\u0633\u062A \u0648 \u062F\u0631\u0635\u062F \u062F\u0642\u062A \u06CC\u0627 \u0627\u062D\u062A\u0645\u0627\u0644 \u06A9\u0627\u0644\u06CC\u0628\u0631\u0647\u200C\u0634\u062F\u0647 \u0646\u06CC\u0633\u062A.":"\u0627\u0645\u062A\u06CC\u0627\u0632 \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u0627\u062D\u062A\u0645\u0627\u0644 \u06A9\u0627\u0644\u06CC\u0628\u0631\u0647\u200C\u0634\u062F\u0647 \u0646\u06CC\u0633\u062A\u061B \u0634\u0648\u0627\u0647\u062F \u0645\u062A\u0646 \u0631\u0627 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u06A9\u0646\u06CC\u062F."}`),n.sentiment_unclear?o("p",{class:"uncertain-scope-note"},"\u0627\u062D\u0633\u0627\u0633 \u0627\u06CC\u0646 \u0645\u062A\u0646 \u0631\u0648\u0634\u0646 \u0646\u06CC\u0633\u062A\u061B \u062F\u0631 \u0622\u0631\u0634\u06CC\u0648\u060C \u0646\u0645\u0648\u062F\u0627\u0631\u0647\u0627 \u0648 \u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u0628\u0631\u0686\u0633\u0628 \u0645\u0633\u062A\u0642\u0644 \xAB\u0646\u0627\u0645\u0634\u062E\u0635\xBB \u062F\u0627\u0631\u062F \u0648 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F."):null,e?o("div",{class:"privacy-inline"},Ce("shield",17),`${q.format(e)} \u0628\u062E\u0634 \u062D\u0633\u0627\u0633 \u067E\u06CC\u0634 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647 \u067E\u0648\u0634\u0627\u0646\u062F\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A.`):null,n.analysis_error?o("p",{class:"inline-error"},n.analysis_error):null,mu(n.aspects??[],n.issues??[]),Fl(n)?o("div",{class:"review-note"},Ce("eye",18),n.sentiment_unclear?"\u0627\u062D\u0633\u0627\u0633 \u0627\u06CC\u0646 \u0645\u062A\u0646 \u0631\u0648\u0634\u0646 \u0646\u06CC\u0633\u062A\u061B \u0627\u06CC\u0646 \u0645\u0648\u0631\u062F \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0627\u0646\u0633\u0627\u0646\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F.":"\u0627\u06CC\u0646 \u062A\u062D\u0644\u06CC\u0644 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0627\u0646\u0633\u0627\u0646\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F."):null,He?o("p",{class:"method-note"},"\u0646\u0634\u0627\u0646 \u0648 \u0648\u0636\u0639\u06CC\u062A \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC\u060C \u0647\u0645\u0627\u0646 \u0645\u0642\u062F\u0627\u0631 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647\u0654 \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0627\u0633\u062A \u0648 \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631 \u0646\u06CC\u0633\u062A."):o("div",{class:"modal-actions"},ge(n.starred?"\u0628\u0631\u062F\u0627\u0634\u062A\u0646 \u0646\u0634\u0627\u0646":"\u0646\u0634\u0627\u0646 \u06A9\u0631\u062F\u0646","secondary",()=>{Ol(n,{starred:!n.starred})},"star"),ge(n.reviewed?"\u0628\u0627\u0632\u06AF\u0631\u062F\u0627\u0646\u062F\u0646 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC":"\u062A\u0623\u06CC\u06CC\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC","primary",()=>{Ol(n,{reviewed:!n.reviewed})},"check")));fi("\u062C\u0632\u0626\u06CC\u0627\u062A \u0628\u0627\u0632\u062E\u0648\u0631\u062F",t,"drawer")}function P_(){let n=Se.overview.topics,e=o("div",{class:"topic-cards"});n.forEach((i,s)=>{let r=o("div",{class:"topic-share"}),a=o("span");a.style.width=`${fn(i.negative,i.count)}%`,r.append(a),e.append(o("article",{class:"panel topic-card"},o("div",{class:"topic-card-top"},o("span",{class:"topic-index"},q.format(s+1)),o("span",{class:"muted"},`${q.format(i.count)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`)),o("h2",{},i.label),o("p",{},i.description),o("div",{class:"topic-keywords"},...i.keywords.slice(0,4).map(l=>o("span",{},l))),o("div",{class:"topic-card-stats"},o("strong",{},bt(fn(i.negative,i.count))),o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0646\u0641\u06CC"),Wl(i.trend,"#649e7d")),r,ge("\u0628\u0631\u0631\u0633\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0627\u06CC\u0646 \u0645\u0648\u0636\u0648\u0639","text-button",()=>{ye.topic=i.id,ot("feedback")},"left")))});let t=n.length?o("div",{},o("div",{class:"section-intro"},o("span",{},`${q.format(n.length)} \u0645\u0648\u0636\u0648\u0639 \u062F\u0631 \u0628\u0627\u0632\u0647\u0654 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC`),o("span",{},"\u0645\u0648\u0636\u0648\u0639 \u0627\u0635\u0644\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u0628\u0631\u0627\u06CC \u0647\u0631 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u061B \u0645\u0648\u062A\u0648\u0631 \u062A\u062D\u0644\u06CC\u0644 \u0647\u0631 \u0631\u06A9\u0648\u0631\u062F \u062F\u0631 \u0635\u0646\u062F\u0648\u0642 \u0645\u0634\u062E\u0635 \u0627\u0633\u062A.")),e):o("section",{class:"panel"},sn("\u0645\u0648\u0636\u0648\u0639\u200C\u0647\u0627 \u0645\u0646\u062A\u0638\u0631 \u0627\u0648\u0644\u06CC\u0646 \u0635\u062F\u0627 \u0647\u0633\u062A\u0646\u062F","\u06CC\u06A9 \u0641\u0627\u06CC\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F \u062A\u0627 \u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0647\u0627 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0645\u062D\u0644\u06CC \u0627\u06CC\u062C\u0627\u062F \u0634\u0648\u0646\u062F.","\u0648\u0631\u0648\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F",qn));return o("div",{class:"topics-layout"},_u(!0),z_(),t)}function I_(){if(He)return tv();let n=new Set(["bazaar","myket","google_play"]),e=o("div",{class:"sources-grid marketplace-sources-grid"}),t=o("p",{class:"inline-error marketplace-poll-error",role:"status"}),i=!1,s,r=!1,a=m=>m.sync?.status==="running"||m.sync?.status==="queued",l=ge("\u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0632 \u0647\u0631 \u0633\u0647 \u0645\u0646\u0628\u0639","primary",()=>{Ct(async()=>{let m=Se.sources.filter(_=>n.has(_.id)&&_.enabled!==!1&&_.package_name),d=await Promise.allSettled(m.map(_=>it(`/sources/${_.id}/sync`,{})));await ct();let v=d.filter(_=>_.status==="rejected");Pt(v.length?`${q.format(m.length-v.length)} \u0645\u0646\u0628\u0639 \u0622\u063A\u0627\u0632 \u0634\u062F\u061B ${q.format(v.length)} \u0645\u0646\u0628\u0639 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0628\u0631\u0631\u0633\u06CC \u062F\u0627\u0631\u062F.`:"\u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u0647\u0645\u0627\u0646 \u0622\u063A\u0627\u0632 \u0634\u062F\u061B \u0648\u0636\u0639\u06CC\u062A \u0647\u0631 \u0645\u0646\u0628\u0639 \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.",v.length>0)})},"refresh"),c=m=>{let d=m.sync;if(!d)return null;let v={queued:"\u062F\u0631 \u0635\u0641 \u062F\u0631\u06CC\u0627\u0641\u062A",running:d.cancel_requested?"\u062F\u0631 \u062D\u0627\u0644 \u062A\u0648\u0642\u0641":"\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A",paused:"\u0627\u06CC\u0646 \u0646\u0648\u0628\u062A \u0645\u062A\u0648\u0642\u0641 \u0634\u062F\u061B \u0627\u062F\u0627\u0645\u0647 \u062F\u0627\u0631\u062F",completed:"\u0628\u0631\u0631\u0633\u06CC \u0627\u06CC\u0646 \u0646\u0648\u0628\u062A \u067E\u0627\u06CC\u0627\u0646 \u06CC\u0627\u0641\u062A",error:"\u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0628\u0631\u0631\u0633\u06CC \u062F\u0627\u0631\u062F"},_=o("dl",{class:"sync-counters"},o("div",{},o("dt",{},"\u062A\u0627\u0632\u0647"),o("dd",{},q.format(d.added??0))),o("div",{},o("dt",{},"\u0628\u0647\u200C\u0631\u0648\u0632\u0634\u062F\u0647"),o("dd",{},q.format(d.updated??0))),o("div",{},o("dt",{},"\u062A\u06A9\u0631\u0627\u0631\u06CC"),o("dd",{},q.format(d.duplicates??0)))),g=o("section",{class:"source-sync-progress","aria-label":`\u0648\u0636\u0639\u06CC\u062A \u062F\u0631\u06CC\u0627\u0641\u062A ${m.name}`,"aria-live":"polite"},o("strong",{},v[d.status]??"\u0648\u0636\u0639\u06CC\u062A \u062F\u0631\u06CC\u0627\u0641\u062A"),_,o("p",{class:"form-hint"},`${q.format(d.rows_received??0)} \u0646\u0638\u0631 \u062F\u0631 ${q.format(d.pages_received??0)} \u0635\u0641\u062D\u0647 \u0628\u0631\u0631\u0633\u06CC \u0634\u062F\u0647 \xB7 ${q.format(d.pending_analysis??0)} \u0646\u0638\u0631 \u0628\u0647 \u0635\u0641 \u062A\u062D\u0644\u06CC\u0644 \u0627\u0641\u0632\u0648\u062F\u0647 \u0634\u062F.`));return d.status==="paused"&&d.has_more&&g.append(o("p",{class:"form-hint"},"\u0628\u0631\u0627\u06CC \u0627\u062F\u0627\u0645\u0647\u0654 \u0647\u0645\u06CC\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A\u060C \xAB\u0627\u062F\u0627\u0645\u0647\u0654 \u062F\u0631\u06CC\u0627\u0641\u062A\xBB \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F\u061B \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0642\u0628\u0644\u06CC \u062D\u0641\u0638 \u0634\u062F\u0647\u200C\u0627\u0646\u062F.")),d.rejected&&g.append(o("p",{class:"inline-error"},`${q.format(d.rejected)} \u0631\u062F\u06CC\u0641 \u067E\u0630\u06CC\u0631\u0641\u062A\u0647 \u0646\u0634\u062F\u061B \u0646\u062A\u06CC\u062C\u0647\u0654 \u0627\u06CC\u0646 \u0631\u062F\u06CC\u0641\u200C\u0647\u0627 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.`)),d.error&&g.append(o("p",{class:"inline-error"},d.error)),g},h=()=>{let m=document.activeElement instanceof HTMLElement?document.activeElement:null,d=m?.dataset.syncSource,v=m?.dataset.syncAction;l.disabled=Se.mode!=="live"||Se.sources.some(a)||!Se.sources.some(_=>n.has(_.id)&&_.enabled!==!1&&_.package_name),e.replaceChildren(...Se.sources.map(_=>{let g=n.has(_.id),p=o("div",{class:"source-card-actions"});if(g){let A=ge(a(_)?"\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A\u2026":_.sync?.has_more&&_.sync.resumable?"\u0627\u062F\u0627\u0645\u0647\u0654 \u062F\u0631\u06CC\u0627\u0641\u062A":"\u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0638\u0631\u0647\u0627\u06CC \u062C\u062F\u06CC\u062F","primary",()=>{D_(_)},"refresh");if(A.disabled=a(_)||Se.mode!=="live"||_.enabled===!1||!_.package_name,A.dataset.syncSource=_.id,A.dataset.syncAction="receive",p.append(A,ge("\u062A\u0646\u0638\u06CC\u0645\u0627\u062A","secondary",()=>L_(_),"settings")),a(_)){let b=ge(_.sync?.cancel_requested?"\u062A\u0648\u0642\u0641 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0634\u062F":"\u062A\u0648\u0642\u0641","text-button",()=>{Ct(async()=>{await it(`/sources/${_.id}/sync/cancel`,{}),await ct()})});b.disabled=!!_.sync?.cancel_requested,b.dataset.syncSource=_.id,b.dataset.syncAction="stop",p.append(b)}else p.append(Xt("upload",`\u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644 ${_.name}`,()=>qn(_.id)))}else _.id==="file"?p.append(ge("\u0627\u0646\u062A\u062E\u0627\u0628 \u0641\u0627\u06CC\u0644","primary",()=>qn("file"),"upload")):p.append(ge("\u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644","secondary",()=>qn(_.id),"upload"));return o("article",{class:`panel source-card${g?"":" auxiliary-source"}`},o("div",{class:"source-card-top"},pn(_.id),du(_)),o("h2",{},_.name),o("p",{},_.description),g?o("p",{class:"source-auth-note"},Ce("check",14),"\u0627\u062A\u0635\u0627\u0644 \u0639\u0645\u0648\u0645\u06CC \u0648 \u0645\u0647\u0645\u0627\u0646 \xB7 \u0628\u062F\u0648\u0646 \u062A\u0648\u06A9\u0646 \u062D\u0633\u0627\u0628"):null,o("div",{class:"source-capabilities"},..._.capabilities.map(A=>o("span",{},Ce("check",14),A))),g&&_.package_name?o("code",{class:"source-package",dir:"ltr"},_.package_name):null,o("div",{class:"source-meta"},o("div",{},o("span",{},"\u0646\u0638\u0631\u0647\u0627\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647"),o("strong",{},q.format(_.total))),o("div",{},o("span",{},"\u0622\u062E\u0631\u06CC\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A"),o("strong",{},_.last_synced||_.last_imported?$t(_.last_synced??_.last_imported,!0):_.total?"\u0632\u0645\u0627\u0646 \u062B\u0628\u062A \u0646\u0634\u062F\u0647":"\u0647\u0646\u0648\u0632 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F\u0647"))),_.error&&!_.sync?.error?o("p",{class:"inline-error"},_.error):null,c(_),p)})),d&&v&&e.querySelector(`[data-sync-source="${CSS.escape(d)}"][data-sync-action="${CSS.escape(v)}"]`)?.focus({preventScroll:!0})},u=()=>{clearTimeout(s),!i&&Se.sources.some(a)&&(s=window.setTimeout(()=>{f()},3e3))};async function f(){if(!(i||r||Se.mode!=="live")){r=!0;try{let m=await it("/sources");if(i)return;let d=Se.sources.some(a)&&!m.items.some(a);if(Se.sources=m.items,t.textContent="",h(),d){ct();return}}catch{i||(t.textContent="\u0648\u0636\u0639\u06CC\u062A \u062A\u0627\u0632\u0647 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F\u061B \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0622\u062E\u0631\u06CC\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.")}finally{r=!1,u()}}}return di.push(()=>{i=!0,clearTimeout(s)}),h(),u(),o("div",{},o("section",{class:"panel marketplace-sync-header"},o("div",{},o("span",{class:"eyebrow"},"\u0628\u0627\u0632\u0627\u0631\u060C \u0645\u0627\u06CC\u06A9\u062A \u0648 \u06AF\u0648\u06AF\u0644\u200C\u067E\u0644\u06CC"),o("h2",{},"\u0646\u0638\u0631\u0647\u0627\u06CC \u062A\u0627\u0632\u0647 \u0631\u0627 \u0628\u0647 \u0628\u0627\u0632\u062A\u0627\u0628 \u0628\u06CC\u0627\u0648\u0631\u06CC\u062F"),o("p",{},"\u062F\u0631\u06CC\u0627\u0641\u062A \u0628\u0627 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0634\u0645\u0627 \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F. \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0642\u0628\u0644\u06CC \u062D\u0641\u0638 \u0648 \u0634\u0646\u0627\u0633\u0647\u200C\u0647\u0627 \u062A\u0637\u0628\u06CC\u0642 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061B \u0646\u0638\u0631\u0647\u0627\u06CC \u062A\u0627\u0632\u0647 \u06CC\u0627 \u062A\u063A\u06CC\u06CC\u0631\u06A9\u0631\u062F\u0647 \u0628\u0647 \u0635\u0641 \u062E\u0648\u0627\u0646\u0634 \u062F\u0633\u062A\u06CC\u0627\u0631 \u0648 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627 \u0645\u06CC\u200C\u0631\u0648\u0646\u062F.")),l),t,e,o("section",{class:"integration-note"},o("span",{class:"integration-note-icon"},Ce("sources",26)),o("div",{},o("h2",{},"\u062F\u0631\u06CC\u0627\u0641\u062A \u0648 \u062A\u062D\u0644\u06CC\u0644\u060C \u062F\u0648 \u0648\u0636\u0639\u06CC\u062A \u062C\u062F\u0627"),o("p",{},"\u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0638\u0631 \u062A\u0627\u0632\u0647 \u0628\u0647 \u0645\u0639\u0646\u06CC \u067E\u0627\u06CC\u0627\u0646 \u062A\u062D\u0644\u06CC\u0644 \u0622\u0646 \u0646\u06CC\u0633\u062A. \u0648\u0636\u0639\u06CC\u062A \u062E\u0648\u0627\u0646\u0634 \u0647\u0631 \u0646\u0638\u0631 \u062F\u0631 \u0635\u0646\u062F\u0648\u0642 \u0645\u0634\u062E\u0635 \u0627\u0633\u062A. \u0645\u0627\u06CC\u06A9\u062A \u0628\u0631\u0627\u06CC \u067E\u06CC\u062F\u0627 \u06A9\u0631\u062F\u0646 \u0646\u0638\u0631\u0647\u0627\u06CC \u062A\u0627\u0632\u0647\u060C \u0635\u0641\u062D\u0647\u200C\u0647\u0627\u06CC \u0642\u0627\u0628\u0644\u200C\u062F\u0633\u062A\u0631\u0633\u06CC \u0631\u0627 \u0628\u0627\u0632\u062E\u0648\u0627\u0646\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F\u061B \u0627\u06CC\u0646 \u0645\u0633\u06CC\u0631 \u062A\u0636\u0645\u06CC\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A \u062A\u0645\u0627\u0645 \u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u0654 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0646\u06CC\u0633\u062A.")),ge("\u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F","secondary",()=>qn(),"upload")))}function L_(n){if(He){yu();return}if(n.id==="file"){qn("file");return}let e=o("input",{type:"text",dir:"ltr",value:n.package_name||"ir.mci.ecareapp",placeholder:"ir.mci.ecareapp","aria-label":"\u0646\u0627\u0645 \u0628\u0633\u062A\u0647\u0654 \u0628\u0631\u0646\u0627\u0645\u0647",required:!0}),t=o("input",{type:"checkbox"});t.checked=n.enabled??!0;let i=o("button",{type:"submit",class:"button primary"},Ce("check",17),"\u0630\u062E\u06CC\u0631\u0647\u0654 \u0627\u062A\u0635\u0627\u0644 \u0645\u0647\u0645\u0627\u0646"),s=o("form",{class:"source-form"},o("p",{class:"muted"},n.description),nn("\u0646\u0627\u0645 \u0628\u0633\u062A\u0647\u0654 \u0628\u0631\u0646\u0627\u0645\u0647",e,"\u0628\u0631\u0627\u06CC \u0647\u0645\u0631\u0627\u0647 \u0645\u0646: ir.mci.ecareapp. \u0646\u0638\u0631\u0647\u0627\u06CC \u0647\u0645\u06CC\u0646 \u0628\u0631\u0646\u0627\u0645\u0647 \u0627\u0632 \u0627\u06CC\u0646 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u06CC\u200C\u0634\u0648\u0646\u062F."),o("div",{class:"source-guest-info"},Ce("check",18),o("div",{},o("strong",{},"\u0628\u062F\u0648\u0646 \u062A\u0648\u06A9\u0646 \u062D\u0633\u0627\u0628 \u0634\u062E\u0635\u06CC"),o("p",{},"\u0627\u06CC\u0646 \u0627\u062A\u0635\u0627\u0644 \u0627\u0632 \u062F\u0633\u062A\u0631\u0633\u06CC \u0639\u0645\u0648\u0645\u06CC \u0648 \u0646\u0634\u0633\u062A \u0645\u0647\u0645\u0627\u0646 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u062A\u0648\u06A9\u0646 \u062D\u0633\u0627\u0628\u06CC \u06A9\u0647 \u0642\u0628\u0644\u0627\u064B \u062B\u0628\u062A \u0634\u062F\u0647\u060C \u062F\u0631 \u0627\u06CC\u0646 \u0645\u0633\u06CC\u0631 \u0627\u0631\u0633\u0627\u0644 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F."))),o("label",{class:"checkbox-field"},t,"\u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0632 \u0627\u06CC\u0646 \u0645\u0646\u0628\u0639 \u0641\u0639\u0627\u0644 \u0628\u0627\u0634\u062F"),o("p",{class:"form-hint"},"\u062F\u06A9\u0645\u0647\u0654 \u062F\u0631\u06CC\u0627\u0641\u062A\u060C \u0646\u0638\u0631\u0647\u0627\u06CC \u062A\u0627\u0632\u0647 \u06CC\u0627 \u062A\u063A\u06CC\u06CC\u0631\u06A9\u0631\u062F\u0647 \u0631\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u062A\u062D\u0644\u06CC\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0622\u0646\u200C\u0647\u0627 \u067E\u0633 \u0627\u0632 \u062E\u0648\u0627\u0646\u0634 \u062F\u0633\u062A\u06CC\u0627\u0631 \u0648 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627 \u062B\u0628\u062A \u0645\u06CC\u200C\u0634\u0648\u062F."),o("div",{class:"modal-actions"},ge("\u0627\u0646\u0635\u0631\u0627\u0641","secondary",Sn),i));s.addEventListener("submit",r=>{r.preventDefault(),i.disabled=!0,Ct(async()=>{await it(`/sources/${n.id}`,{package_name:e.value.trim(),auth_mode:"guest",enabled:t.checked}),Sn(),await ct()},"\u0627\u062A\u0635\u0627\u0644 \u0645\u0647\u0645\u0627\u0646 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.").finally(()=>{i.disabled=!1})}),fi(`\u062A\u0646\u0638\u06CC\u0645 ${n.name}`,s)}async function D_(n){await Ct(async()=>{Pt("\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC \u0645\u0633\u06CC\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0628\u0627\u0632\u062E\u0648\u0631\u062F...");try{let e=await it(`/sources/${n.id}/sync`,{});await ct(),Pt(e.message||"\u062F\u0631\u06CC\u0627\u0641\u062A \u0622\u063A\u0627\u0632 \u0634\u062F\u061B \u0648\u0636\u0639\u06CC\u062A \u0647\u0631 \u0645\u0646\u0628\u0639 \u062F\u0631 \u0635\u0641\u062D\u0647 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.")}catch(e){throw await ct(),e}})}function nn(n,e,t){return o("label",{class:"form-field"},o("span",{},n),e,t?o("small",{},t):null)}function qn(n="file"){if(He){yu();return}let e=o("select",{"aria-label":"\u0645\u0646\u0628\u0639 \u0641\u0627\u06CC\u0644"});for(let[u,f]of[["file","\u0641\u0627\u06CC\u0644 \u0648\u0631\u0648\u062F\u06CC"],["bazaar","\u06A9\u0627\u0641\u0647\u200C\u0628\u0627\u0632\u0627\u0631"],["myket","\u0645\u0627\u06CC\u06A9\u062A"],["google_play","\u06AF\u0648\u06AF\u0644\u200C\u067E\u0644\u06CC"]]){let m=o("option",{value:u},f);m.selected=u===n,e.append(m)}let t=o("input",{type:"text",placeholder:"\u0645\u062B\u0644\u0627\u064B \u0627\u067E\u0644\u06CC\u06A9\u06CC\u0634\u0646 \u0647\u0645\u0631\u0627\u0647 \u0645\u0646",maxlength:120}),i=o("select",{"aria-label":"\u0641\u0631\u0645\u062A \u0641\u0627\u06CC\u0644"},o("option",{value:"csv"},"CSV"),o("option",{value:"json"},"JSON"),o("option",{value:"jsonl"},"JSONL")),s=o("textarea",{rows:6,dir:"auto",placeholder:`text,rating
\xAB\u0645\u062A\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0641\u0627\u0631\u0633\u06CC\xBB\u060C5`,"aria-label":"\u0645\u062D\u062A\u0648\u0627\u06CC \u0641\u0627\u06CC\u0644"}),r=o("input",{type:"file",accept:".csv,.json,.jsonl,.txt",id:"import-file"}),a=o("label",{class:"dropzone",for:"import-file"},Ce("upload",27),o("strong",{},"\u0641\u0627\u06CC\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F"),o("span",{},"CSV\u060C JSON \u06CC\u0627 JSONL \xB7 \u062D\u062F\u0627\u06A9\u062B\u0631 \u06F2 \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A"),r);r.addEventListener("change",()=>{let u=r.files?.[0];if(u){if(u.size>2*1024*1024){Pt("\u062D\u062C\u0645 \u0641\u0627\u06CC\u0644 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u06A9\u062B\u0631 \u06F2 \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A \u0628\u0627\u0634\u062F.",!0),r.value="";return}u.text().then(f=>{s.value=f;let m=u.name.split(".").pop()?.toLowerCase();i.value=m==="json"?"json":m==="jsonl"?"jsonl":"csv",a.querySelector("strong").textContent=u.name})}});let l=o("div",{class:"import-result","aria-live":"polite"}),c=o("button",{type:"submit",class:"button primary"},Ce("upload",17),"\u0648\u0631\u0648\u062F \u0648 \u062A\u062D\u0644\u06CC\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627"),h=o("form",{class:"import-form"},o("p",{class:"muted"},"\u0645\u062A\u0646\u200C\u0647\u0627 \u067E\u06CC\u0634 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647 \u0627\u0632 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0633 \u067E\u0627\u06A9\u200C\u0633\u0627\u0632\u06CC \u0648 \u0628\u0627 \u0642\u0648\u0627\u0639\u062F \u0641\u0627\u0631\u0633\u06CC \u062A\u062D\u0644\u06CC\u0644 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F."),a,o("div",{class:"form-grid"},nn("\u0645\u0646\u0628\u0639 \u0628\u0627\u0632\u062E\u0648\u0631\u062F",e),nn("\u0646\u0627\u0645 \u0628\u0631\u0646\u0627\u0645\u0647 \u06CC\u0627 \u06A9\u0633\u0628\u200C\u0648\u06A9\u0627\u0631",t)),o("div",{class:"import-text-heading"},o("span",{},"\u06CC\u0627 \u0645\u062D\u062A\u0648\u0627\u06CC \u0641\u0627\u06CC\u0644 \u0631\u0627 \u0627\u06CC\u0646\u062C\u0627 \u0628\u0686\u0633\u0628\u0627\u0646\u06CC\u062F"),i),s,o("p",{class:"form-hint"},"\u0633\u062A\u0648\u0646 \u0627\u0644\u0632\u0627\u0645\u06CC: text \u06CC\u0627 \u0645\u062A\u0646. \u0633\u062A\u0648\u0646\u200C\u0647\u0627\u06CC \u0627\u062E\u062A\u06CC\u0627\u0631\u06CC: id\u060C rating \u0648 created_at. \u0631\u062F\u06CC\u0641\u200C\u0647\u0627\u06CC \u062A\u06A9\u0631\u0627\u0631\u06CC \u062F\u0648\u0628\u0627\u0631\u0647 \u062B\u0628\u062A \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F."),l,o("div",{class:"modal-actions"},ge("\u0628\u0633\u062A\u0646","secondary",Sn),c));h.addEventListener("submit",u=>{if(u.preventDefault(),!s.value.trim()){Pt("\u06CC\u06A9 \u0641\u0627\u06CC\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u0645\u062A\u0646 \u062F\u0627\u062F\u0647\u200C\u0647\u0627 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",!0);return}c.disabled=!0,c.textContent="\u062F\u0631 \u062D\u0627\u0644 \u0648\u0631\u0648\u062F \u0648 \u062A\u062D\u0644\u06CC\u0644...",Ct(async()=>{let f=await it("/import",{text:s.value,format:i.value,source:e.value,app_name:t.value.trim()});l.replaceChildren(o("div",{class:f.rejected?"import-warning":"import-success"},o("strong",{},`${q.format(f.imported)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0648\u0627\u0631\u062F \u0634\u062F`),o("span",{},`${q.format(f.duplicates)} \u062A\u06A9\u0631\u0627\u0631\u06CC \xB7 ${q.format(f.rejected)} \u0631\u062F\u06CC\u0641 \u0646\u0627\u0645\u0639\u062A\u0628\u0631`),...f.errors.slice(0,5).map(d=>o("p",{},d)))),f.imported&&Pt(`${q.format(f.imported)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u062A\u062D\u0644\u06CC\u0644 \u0648 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.`),Se=await it(`/state?${ui()}`),Nl=!0,s.value="",c.textContent="\u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644 \u062F\u06CC\u06AF\u0631"}).finally(()=>{c.disabled=!1,c.textContent==="\u062F\u0631 \u062D\u0627\u0644 \u0648\u0631\u0648\u062F \u0648 \u062A\u062D\u0644\u06CC\u0644..."&&(c.textContent="\u0648\u0631\u0648\u062F \u0648 \u062A\u062D\u0644\u06CC\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627")})}),fi("\u0635\u062F\u0627\u06CC \u062A\u0627\u0632\u0647\u200C\u0627\u06CC \u0628\u0647 \u0628\u0627\u0632\u062A\u0627\u0628 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F",h,"wide")}async function U_(){await Ct(async()=>{let n;if(_i){Ms(!0,"\u062F\u0631 \u062D\u0627\u0644 \u0633\u0627\u062E\u062A CSV \u0627\u0632 \u0646\u0638\u0631\u0647\u0627\u06CC \u0647\u0645\u06CC\u0646 \u0641\u06CC\u0644\u062A\u0631\u2026");try{n=await _i.csv(ui(!0))}finally{Ms(!1)}}else{let i={};io()&&(i.Authorization=`Bearer ${io()}`);let s=await fetch(`/api/v1/export.csv?${ui(!0)}`,{headers:i});if(!s.ok)throw new Error("\u062F\u0631\u06CC\u0627\u0641\u062A \u06AF\u0632\u0627\u0631\u0634 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F.");n=await s.blob()}let e=URL.createObjectURL(n);o("a",{href:e,download:"baztab-feedback.csv"}).click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)},"\u06AF\u0632\u0627\u0631\u0634 CSV \u0622\u0645\u0627\u062F\u0647\u0654 \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F.")}function N_(){let n=o("textarea",{rows:9,placeholder:"\u0645\u062B\u0644\u0627\u064B: \u0628\u0631\u0646\u0627\u0645\u0647 \u0638\u0627\u0647\u0631 \u062E\u0648\u0628\u06CC \u062F\u0627\u0631\u0647\u060C \u0648\u0644\u06CC \u0628\u0639\u062F \u0627\u0632 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0648\u0642\u0639 \u067E\u0631\u062F\u0627\u062E\u062A \u0628\u0633\u062A\u0647 \u0645\u06CC\u200C\u0634\u0647.",dir:"auto",maxlength:1e4,"aria-label":"\u0645\u062A\u0646 \u0641\u0627\u0631\u0633\u06CC \u0628\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644"}),e=o("span",{class:"character-count"},"\u06F0 / \u06F1\u06F0\u066C\u06F0\u06F0\u06F0");n.addEventListener("input",()=>{e.textContent=`${q.format(n.value.length)} / \u06F1\u06F0\u066C\u06F0\u06F0\u06F0`});let t=o("select",{"aria-label":"\u0627\u0645\u062A\u06CC\u0627\u0632 \u0627\u062E\u062A\u06CC\u0627\u0631\u06CC"},o("option",{value:""},"\u0628\u062F\u0648\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632"),...[1,2,3,4,5].map(a=>o("option",{value:a},`${q.format(a)} \u0627\u0632 \u06F5`))),i=o("div",{class:"analysis-output"},sn("\u062A\u062D\u0644\u06CC\u0644 \u0631\u0627 \u0627\u0632 \u06CC\u06A9 \u062C\u0645\u0644\u0647 \u0634\u0631\u0648\u0639 \u06A9\u0646\u06CC\u062F","\u0627\u062D\u0633\u0627\u0633\u060C \u0645\u0648\u0636\u0648\u0639\u060C \u0647\u062F\u0641 \u067E\u06CC\u0627\u0645 \u0648 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0633 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC\u200C\u0634\u062F\u0647 \u0627\u06CC\u0646\u062C\u0627 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.")),s=o("button",{type:"submit",class:"button primary"},Ce("analysis",18),"\u062A\u062D\u0644\u06CC\u0644 \u0645\u062A\u0646 \u0641\u0627\u0631\u0633\u06CC"),r=o("form",{class:"panel analysis-form"},yt("\u0645\u062A\u0646 \u0645\u0634\u062A\u0631\u06CC \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F",nu()),n,o("div",{class:"analysis-form-bottom"},t,e),o("div",{class:"analysis-examples"},o("span",{},"\u0628\u0631\u0627\u06CC \u0627\u0645\u062A\u062D\u0627\u0646:"),...["\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u062E\u06CC\u0644\u06CC \u0633\u0631\u06CC\u0639 \u0645\u0634\u06A9\u0644\u0645 \u0631\u0648 \u062D\u0644 \u06A9\u0631\u062F\u060C \u0645\u0645\u0646\u0648\u0646\u0645.","\u0628\u0631\u0646\u0627\u0645\u0647 \u062E\u0648\u0628\u0647 \u0648\u0644\u06CC \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0646\u062C\u0627\u0645 \u0646\u0645\u06CC\u0634\u0647.","\u0633\u0631\u0639\u062A \u0628\u0631\u0646\u0627\u0645\u0647 \u062E\u06CC\u0644\u06CC \u067E\u0627\u06CC\u06CC\u0646\u0647 \u0648 \u0645\u062F\u0627\u0645 \u0647\u0646\u06AF \u0645\u06CC\u06A9\u0646\u0647."].map(a=>ge(a,"example-button",()=>{n.value=a,n.dispatchEvent(new Event("input"))}))),s);return r.addEventListener("submit",a=>{if(a.preventDefault(),!n.value.trim()){Pt("\u0645\u062A\u0646\u06CC \u0628\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",!0);return}s.disabled=!0,Ct(async()=>{let l=await it("/analyze",{text:n.value,...t.value?{rating:Number(t.value)}:{}}),c=Object.values(l.redactions).reduce((h,u)=>h+u,0);i.replaceChildren(o("section",{class:"panel analysis-result"},yt("\u0646\u062A\u06CC\u062C\u0647\u0654 \u062A\u062D\u0644\u06CC\u0644",l.model?`\u0645\u062F\u0644: ${l.model}`:"\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC \u0641\u0627\u0631\u0633\u06CC \xB7 \u0627\u062C\u0631\u0627\u06CC \u0645\u062D\u0644\u06CC"),o("div",{class:"analysis-result-primary"},qt(rn[l.sentiment],l.sentiment),o("strong",{},l.topic_label)),o("dl",{class:"analysis-results-list"},o("div",{},o("dt",{},"\u0647\u062F\u0641 \u067E\u06CC\u0627\u0645"),o("dd",{},zl[l.intent]??l.intent)),o("div",{},o("dt",{},l.model?"\u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u06AF\u0632\u0627\u0631\u0634\u200C\u0634\u062F\u0647\u0654 \u0645\u062F\u0644":"\u0627\u0645\u062A\u06CC\u0627\u0632 \u0642\u0648\u0627\u0639\u062F"),o("dd",{},bt(l.confidence*100))),o("div",{},o("dt",{},"\u0648\u0636\u0639\u06CC\u062A \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC"),o("dd",{},l.review?"\u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC":"\u062A\u062D\u0644\u06CC\u0644 \u0627\u0646\u062C\u0627\u0645 \u0634\u062F"))),o("div",{class:"analysis-explanation"},o("strong",{},"\u0686\u0631\u0627 \u0627\u06CC\u0646 \u0646\u062A\u06CC\u062C\u0647\u061F"),o("p",{},l.explanation)),mu(l.aspects??[],l.issues??[]),(l.keywords??[]).length?o("div",{class:"topic-keywords"},...l.keywords.map(h=>o("span",{},h))):null,o("div",{class:"redacted-preview"},o("strong",{},"\u0645\u062A\u0646 \u067E\u0633 \u0627\u0632 \u067E\u0648\u0634\u0627\u0646\u062F\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0633"),o("p",{dir:"auto"},l.text),o("small",{},`${q.format(c)} \u0628\u062E\u0634 \u062D\u0633\u0627\u0633 \u067E\u0648\u0634\u0627\u0646\u062F\u0647 \u0634\u062F`)),o("p",{class:"method-note"},"\u0627\u0645\u062A\u06CC\u0627\u0632 \u0627\u0637\u0645\u06CC\u0646\u0627\u0646\u060C \u0627\u062D\u062A\u0645\u0627\u0644 \u06A9\u0627\u0644\u06CC\u0628\u0631\u0647\u200C\u0634\u062F\u0647 \u0646\u06CC\u0633\u062A. \u06A9\u0646\u0627\u06CC\u0647 \u0648 \u0627\u0628\u0647\u0627\u0645 \u0645\u0645\u06A9\u0646 \u0627\u0633\u062A \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0627\u0646\u0633\u0627\u0646\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u0646\u062F. \u0627\u06CC\u0646 \u0622\u0632\u0645\u0627\u06CC\u0634\u060C \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0631\u0627 \u062F\u0631 \u0635\u0646\u062F\u0648\u0642 \u0630\u062E\u06CC\u0631\u0647 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F.")))}).finally(()=>{s.disabled=!1})}),o("div",{class:"analysis-layout"},r,i)}function F_(){let n=o("input",{type:"text",value:Se.settings.workspace_name,maxlength:80,required:!0}),e=o("select",{"aria-label":"\u0645\u062F\u062A \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u062F\u0627\u062F\u0647"});for(let h of[30,60,90,180,365,0]){let u=o("option",{value:h},h===0?"\u062A\u0645\u0627\u0645 \u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u061B \u0628\u062F\u0648\u0646 \u062D\u0630\u0641 \u062E\u0648\u062F\u06A9\u0627\u0631":`${q.format(h)} \u0631\u0648\u0632`);u.selected=h===Se.settings.retention_days,e.append(u)}let t=o("input",{type:"range",min:".4",max:".95",step:".05",value:Se.settings.confidence_threshold,"aria-label":"\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC"}),i=o("strong",{},bt(Se.settings.confidence_threshold*100));t.addEventListener("input",()=>{i.textContent=bt(Number(t.value)*100)});let s=o("button",{type:"submit",class:"button primary"},Ce("check",17),"\u0630\u062E\u06CC\u0631\u0647\u0654 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A"),r=o("form",{class:"panel settings-form"},yt("\u0641\u0636\u0627\u06CC \u06A9\u0627\u0631","\u062A\u0646\u0638\u06CC\u0645\u200C\u0647\u0627\u06CC \u0627\u0635\u0644\u06CC \u062A\u062C\u0631\u0628\u0647\u0654 \u0634\u0645\u0627 \u062F\u0631 \u0628\u0627\u0632\u062A\u0627\u0628"),nn("\u0646\u0627\u0645 \u0641\u0636\u0627\u06CC \u06A9\u0627\u0631",n),nn("\u0645\u062F\u062A \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",e,"\u062F\u0631 \u0628\u0627\u0632\u0647\u200C\u0647\u0627\u06CC \u0631\u0648\u0632\u0627\u0646\u0647\u060C \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0642\u062F\u06CC\u0645\u06CC\u200C\u062A\u0631 \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \xAB\u062A\u0645\u0627\u0645 \u062A\u0627\u0631\u06CC\u062E\u0686\u0647\xBB \u062D\u0630\u0641 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0631\u0627 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F."),nn("\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \u0627\u0631\u062C\u0627\u0639 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC",o("div",{class:"range-field"},t,i),"\u062A\u062D\u0644\u06CC\u0644\u200C\u0647\u0627\u06CC \u0628\u0627 \u0627\u0645\u062A\u06CC\u0627\u0632 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u0628\u0647 \u0635\u0641 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0645\u06CC\u200C\u0631\u0648\u0646\u062F."),o("div",{class:"modal-actions"},s));r.addEventListener("submit",h=>{h.preventDefault(),s.disabled=!0,Ct(async()=>{await it("/settings",{workspace_name:n.value.trim(),retention_days:Number(e.value),confidence_threshold:Number(t.value)},"PATCH"),await ct()},"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0641\u0636\u0627\u06CC \u06A9\u0627\u0631 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.").finally(()=>{s.disabled=!1})});let a=o("section",{class:"panel about-panel"},ro(),o("h2",{},"\u0628\u0627\u0632\u062A\u0627\u0628"),o("p",{},"\u06CC\u06A9 \u0641\u0636\u0627\u06CC \u0641\u0627\u0631\u0633\u06CC \u0628\u0631\u0627\u06CC \u0634\u0646\u06CC\u062F\u0646 \u0648 \u062A\u062D\u0644\u06CC\u0644 \u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC. \u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0628\u0631 \u067E\u0627\u06CC\u0647\u0654 \u0647\u0633\u062A\u0647\u0654 \u0645\u062A\u0646\u200C\u0628\u0627\u0632 Obsei\u060C \u0628\u0627 \u0631\u0627\u0628\u0637 \u0648 \u0645\u0633\u06CC\u0631\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0628\u0627\u0632\u062A\u0627\u0628."),o("dl",{},o("div",{},o("dt",{},"\u0646\u0633\u062E\u0647"),o("dd",{},Se.version)),o("div",{},o("dt",{},"\u0632\u0628\u0627\u0646 \u0648 \u062A\u0642\u0648\u06CC\u0645"),o("dd",{},"\u0641\u0627\u0631\u0633\u06CC \xB7 \u0647\u062C\u0631\u06CC \u062E\u0648\u0631\u0634\u06CC\u062F\u06CC")),o("div",{},o("dt",{},"\u0634\u06CC\u0648\u0647\u0654 \u062A\u062D\u0644\u06CC\u0644"),o("dd",{},nu())),o("div",{},o("dt",{},"\u0645\u062D\u06CC\u0637 \u0641\u0639\u0627\u0644"),o("dd",{},Se.mode==="demo"?"\u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0633\u0627\u062E\u062A\u06AF\u06CC":"\u0641\u0636\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC")))),l=o("section",{class:"panel settings-privacy"},yt("\u062D\u0631\u06CC\u0645 \u062E\u0635\u0648\u0635\u06CC\u060C \u0627\u0632 \u0627\u0628\u062A\u062F\u0627"),o("p",{},"\u0634\u0645\u0627\u0631\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0633\u060C \u0634\u0646\u0627\u0633\u0647\u200C\u0647\u0627\u06CC \u0645\u0644\u06CC \u0645\u0639\u062A\u0628\u0631 \u0648 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0628\u0627\u0646\u06A9\u06CC \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC\u200C\u0634\u062F\u0647 \u067E\u06CC\u0634 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647 \u067E\u0648\u0634\u0627\u0646\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0645\u062A\u0646 \u0627\u0635\u0644\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0646\u0645\u06CC\u200C\u0634\u0648\u062F. \u062A\u0634\u062E\u06CC\u0635 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0646\u0627\u0645 \u0627\u0634\u062E\u0627\u0635 \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A."),o("p",{class:"method-note"},"\u062A\u062D\u0644\u06CC\u0644 \u0645\u062D\u0644\u06CC \u0628\u0647 \u0645\u0639\u0646\u06CC \u0631\u0645\u0632\u0646\u06AF\u0627\u0631\u06CC \u0641\u0627\u06CC\u0644 \u067E\u0627\u06CC\u06AF\u0627\u0647 \u062F\u0627\u062F\u0647 \u0646\u06CC\u0633\u062A. \u062F\u0633\u062A\u0631\u0633\u06CC \u0641\u0627\u06CC\u0644 \u0648 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u200C\u06AF\u06CC\u0631\u06CC \u0631\u0627 \u062F\u0631 \u0633\u0637\u062D \u0633\u0631\u0648\u0631 \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0646\u06CC\u062F.")),c=Se.mode==="demo"?o("section",{class:"panel reset-panel"},o("div",{},o("h2",{},"\u0634\u0631\u0648\u0639 \u062F\u0648\u0628\u0627\u0631\u0647\u0654 \u0645\u062D\u06CC\u0637 \u0646\u0645\u0627\u06CC\u0634\u06CC"),o("p",{},"\u0641\u0642\u0637 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0641\u0636\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC \u0645\u0633\u062A\u0642\u0644 \u0627\u0633\u062A.")),ge("\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634\u06CC","secondary",()=>{fi("\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0645\u062D\u06CC\u0637 \u0646\u0645\u0627\u06CC\u0634\u06CC",o("div",{},o("p",{},"\u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0634\u0645\u0627 \u062F\u0631 \u0645\u062D\u06CC\u0637 \u0646\u0645\u0627\u06CC\u0634\u06CC \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u0648 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0633\u0627\u062E\u062A\u06AF\u06CC \u062F\u0648\u0628\u0627\u0631\u0647 \u0633\u0627\u062E\u062A\u0647 \u062E\u0648\u0627\u0647\u0646\u062F \u0634\u062F."),o("div",{class:"modal-actions"},ge("\u0627\u0646\u0635\u0631\u0627\u0641","secondary",Sn),ge("\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0645\u062D\u06CC\u0637 \u0646\u0645\u0627\u06CC\u0634\u06CC","primary",()=>{Ct(async()=>{await it("/demo/reset",{}),Sn(),await ct()},"\u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634\u06CC \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0634\u062F\u0646\u062F.")}))))},"refresh")):null;return o("div",{class:"settings-layout"},o("div",{},k_(),r,l,c),a)}function fu(){if(He){ot("research");return}let n=o("textarea",{rows:3,placeholder:"\u0645\u062B\u0644\u0627\u064B: \u0645\u0647\u0645\u200C\u062A\u0631\u06CC\u0646 \u0645\u0634\u06A9\u0644 \u0645\u0634\u062A\u0631\u06CC\u200C\u0647\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0628\u0627\u0632\u0647 \u0686\u06CC\u0633\u062A\u061F","aria-label":"\u067E\u0631\u0633\u0634 \u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",maxlength:500}),e=o("div",{class:"ask-result","aria-live":"polite"}),t=o("button",{type:"submit",class:"button primary"},Ce("analysis",17),"\u0633\u0627\u062E\u062A \u062E\u0644\u0627\u0635\u0647 \u0627\u0632 \u0634\u0648\u0627\u0647\u062F"),i=o("form",{},o("p",{class:"muted"},"\u062E\u0644\u0627\u0635\u0647 \u0627\u0632 \u0634\u0645\u0627\u0631\u0634 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627 \u0648 \u0645\u062A\u0646 \u0634\u0648\u0627\u0647\u062F \u0647\u0645\u06CC\u0646 \u0628\u0627\u0632\u0647 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u067E\u0627\u0633\u062E \u06CC\u06A9 \u0645\u062F\u0644 \u0632\u0628\u0627\u0646\u06CC \u0645\u0648\u0644\u062F \u0646\u06CC\u0633\u062A."),n,o("div",{class:"suggested-questions"},...["\u0645\u0647\u0645\u200C\u062A\u0631\u06CC\u0646 \u0645\u0634\u06A9\u0644 \u0645\u0634\u062A\u0631\u06CC\u200C\u0647\u0627 \u0686\u06CC\u0633\u062A\u061F","\u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0645\u0646\u0641\u06CC \u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u0686\u0647 \u0645\u0648\u0636\u0648\u0639\u06CC \u0647\u0633\u062A\u0646\u062F\u061F"].map(s=>ge(s,"example-button",()=>{n.value=s}))),o("div",{class:"modal-actions"},t),e);i.addEventListener("submit",s=>{s.preventDefault(),n.value.trim()&&(t.disabled=!0,Ct(async()=>{let r=await it("/ask",{question:n.value,...ye.source?{source:ye.source}:{},days:ye.days});e.replaceChildren(o("div",{},o("div",{class:"answer-text"},o("strong",{},"\u062E\u0644\u0627\u0635\u0647\u0654 \u0634\u0648\u0627\u0647\u062F"),o("p",{},r.answer)),r.citations.length?o("div",{class:"answer-citations"},o("h3",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646"),...r.citations.map((a,l)=>o("blockquote",{},o("small",{},`\u0634\u0627\u0647\u062F ${q.format(l+1)} \xB7 ${Un[a.source]??"\u0641\u0627\u06CC\u0644"}`),o("p",{},a.text)))):null))}).finally(()=>{t.disabled=!1}))}),fi("\u0627\u0632 \u0645\u06CC\u0627\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u060C \u06CC\u06A9 \u062C\u0645\u0639\u200C\u0628\u0646\u062F\u06CC \u0631\u0648\u0634\u0646",i,"wide")}function pu(){let n=Se.activity,e=o("div",{class:"activity-list"},...n.map(t=>o("div",{class:"activity-item"},o("span",{class:"activity-icon"},Ce(t.kind==="import"?"upload":t.kind==="sync"?"refresh":t.kind==="settings"?"settings":"check",18)),o("div",{},o("strong",{},t.title),o("p",{},t.detail),o("small",{},$t(t.created_at))))));fi("\u0641\u0639\u0627\u0644\u06CC\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u06CC\u0631",n.length?e:sn("\u0647\u0646\u0648\u0632 \u0641\u0639\u0627\u0644\u06CC\u062A\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647","\u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644\u060C \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0632 \u0645\u0646\u0627\u0628\u0639 \u0648 \u062A\u063A\u06CC\u06CC\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."))}function fi(n,e,t=""){Sn(),tu=document.activeElement;let i=Xt("close","\u0628\u0633\u062A\u0646 \u067E\u0646\u062C\u0631\u0647",Sn),s=o("section",{class:`modal ${t}`,role:"dialog","aria-modal":"true","aria-labelledby":"modal-title",tabindex:"-1"},o("div",{class:"modal-heading"},o("h2",{id:"modal-title"},n),i),o("div",{class:"modal-content"},e)),r=o("div",{class:`modal-backdrop ${t==="drawer"?"drawer-backdrop":""}`},s);r.addEventListener("click",a=>{a.target===r&&Sn()}),document.getElementById("modal-root").append(r),document.body.classList.add("modal-open"),setTimeout(()=>{s.querySelector("input:not([type=file]),textarea,button,select")?.focus()},30)}function Sn(){let n=document.getElementById("modal-root");n?.childElementCount&&(n.replaceChildren(),document.body.classList.remove("modal-open"),tu?.focus(),Nl&&(Nl=!1,ct()))}document.addEventListener("click",n=>{let e=n.target;document.body.classList.contains("menu-open")&&!e.closest(".sidebar")&&!e.closest(".mobile-menu")&&document.body.classList.remove("menu-open")});document.addEventListener("keydown",n=>{if(n.key==="Escape"&&(Sn(),document.body.classList.remove("menu-open")),n.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(n.target.tagName)&&(n.preventDefault(),ot("feedback"),setTimeout(()=>document.getElementById("feedback-search")?.focus(),180)),n.key==="Tab"){let e=document.querySelector(".modal");if(!e)return;let t=[...e.querySelectorAll("button:not([disabled]),input,textarea,select,a[href]")].filter(r=>r.offsetParent!==null),i=t[0],s=t[t.length-1];n.shiftKey&&document.activeElement===i?(n.preventDefault(),s?.focus()):!n.shiftKey&&document.activeElement===s&&(n.preventDefault(),i?.focus())}});window.addEventListener("hashchange",()=>{let n=cu();n!==Tt&&(Tt=n,ct())});ct();function O_(n=zi()){let e={rules:["\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC","neutral"],ready:["\u0645\u062F\u0644 \u0622\u0632\u0645\u0648\u062F\u0647 \u0648 \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A","positive"],not_tested:["\u0627\u062A\u0635\u0627\u0644 \u0647\u0646\u0648\u0632 \u0622\u0632\u0645\u0648\u062F\u0647 \u0646\u0634\u062F\u0647","mixed"],error:["\u0645\u062F\u0644 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A","negative"]},[t,i]=e[n.status]??e.not_tested;return qt(t,i)}function mu(n,e){return!n.length&&!e.length?null:o("section",{class:"model-evidence"},n.length?o("div",{},o("h3",{},"\u0627\u062D\u0633\u0627\u0633 \u062F\u0631 \u0647\u0631 \u062C\u0646\u0628\u0647"),...n.map(t=>o("article",{},o("div",{},o("strong",{},t.label?.trim()||Se.overview.topics.find(i=>i.id===t.topic)?.label||B_(t.topic)),qt(rn[t.sentiment],t.sentiment)),o("blockquote",{},t.evidence)))):null,e.length?o("div",{},o("h3",{},"\u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u0627\u0633\u062A\u062E\u0631\u0627\u062C\u200C\u0634\u062F\u0647 \u0627\u0632 \u0645\u062A\u0646"),...e.map(t=>o("article",{},o("div",{},o("strong",{},t.label),qt(gu(t.severity),t.severity==="high"||t.severity==="critical"?"negative":"neutral")),o("blockquote",{},t.evidence)))):null)}function B_(n){return{bugs:"\u062E\u0637\u0627\u0647\u0627\u06CC \u0628\u0631\u0646\u0627\u0645\u0647",support:"\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC",payments:"\u067E\u0631\u062F\u0627\u062E\u062A",usability:"\u062A\u062C\u0631\u0628\u0647\u0654 \u06A9\u0627\u0631\u0628\u0631\u06CC",performance:"\u0633\u0631\u0639\u062A \u0648 \u0639\u0645\u0644\u06A9\u0631\u062F",features:"\u0642\u0627\u0628\u0644\u06CC\u062A\u200C\u0647\u0627",trust:"\u0627\u0639\u062A\u0645\u0627\u062F \u0648 \u0627\u0645\u0646\u06CC\u062A",pricing:"\u0642\u06CC\u0645\u062A\u200C\u06AF\u0630\u0627\u0631\u06CC",praise:"\u0631\u0636\u0627\u06CC\u062A \u0648 \u0642\u062F\u0631\u062F\u0627\u0646\u06CC",other:"\u0633\u0627\u06CC\u0631"}[n]??n}function gu(n){return{low:"\u06A9\u0645",medium:"\u0645\u062A\u0648\u0633\u0637",high:"\u0628\u0627\u0644\u0627",critical:"\u0628\u062D\u0631\u0627\u0646\u06CC"}[n]??n}function k_(){let n=zi(),e=!1,t,i=o("select",{"aria-label":"\u0645\u0648\u062A\u0648\u0631 \u062A\u062D\u0644\u06CC\u0644"},o("option",{value:"rules"},"\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC \u0641\u0627\u0631\u0633\u06CC"),o("option",{value:"ollama"},"\u0645\u062F\u0644 \u0645\u062D\u0644\u06CC \u0628\u0627 Ollama"),o("option",{value:"openai_compatible"},"\u0645\u062F\u0644 \u0633\u0627\u0632\u06AF\u0627\u0631 \u0628\u0627 OpenAI / MLX"));i.value=n.config.provider;let s=o("input",{type:"url",dir:"ltr",value:n.config.base_url,placeholder:"http://127.0.0.1:11434","aria-label":"\u0646\u0634\u0627\u0646\u06CC \u0633\u0631\u0648\u0631 \u0645\u062F\u0644"}),r=o("input",{type:"text",dir:"ltr",value:n.config.model,placeholder:"qwen3.5:9b","aria-label":"\u0646\u0627\u0645 \u0645\u062F\u0644",maxlength:160}),a=o("input",{type:"password",dir:"ltr",autocomplete:"new-password",placeholder:n.has_api_key?"\u06A9\u0644\u06CC\u062F \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F\u0647\u061B \u0628\u0631\u0627\u06CC \u062D\u0641\u0638 \u0622\u0646 \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F":"\u06A9\u0644\u06CC\u062F API\u060C \u0641\u0642\u0637 \u062F\u0631 \u0635\u0648\u0631\u062A \u0646\u06CC\u0627\u0632","aria-label":"\u06A9\u0644\u06CC\u062F API \u0645\u062F\u0644"}),l=o("input",{type:"number",min:5,max:180,step:1,value:n.config.timeout_seconds,"aria-label":"\u0645\u0647\u0644\u062A \u067E\u0627\u0633\u062E \u0645\u062F\u0644"}),c=o("input",{type:"checkbox","aria-label":"\u0627\u062C\u0627\u0632\u0647\u0654 \u0627\u0631\u0633\u0627\u0644 \u0628\u0647 \u0633\u0631\u0648\u0631 \u0628\u06CC\u0631\u0648\u0646\u06CC"});c.checked=n.config.allow_remote;let h=o("input",{type:"checkbox","aria-label":"\u062D\u0630\u0641 \u06A9\u0644\u06CC\u062F API \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647"}),u=o("div",{class:"ai-destination"}),f=o("div",{class:"ai-connection-status"}),m=o("div",{class:"ai-job-host","aria-live":"polite"}),d=o("div",{class:"ai-model-fields"},o("div",{class:"form-grid"},nn("\u0646\u0634\u0627\u0646\u06CC \u0633\u0631\u0648\u0631 \u0645\u062F\u0644",s,"\u0622\u062F\u0631\u0633 \u0633\u0631\u0648\u0631 \u0645\u062D\u0644\u06CC \u06CC\u0627 HTTPS \u0627\u0631\u0627\u0626\u0647\u200C\u062F\u0647\u0646\u062F\u0647\u0654 \u0645\u0648\u0631\u062F \u0627\u0639\u062A\u0645\u0627\u062F."),nn("\u0646\u0627\u0645 \u062F\u0642\u06CC\u0642 \u0645\u062F\u0644",r,"\u0645\u062F\u0644 \u0628\u0627\u06CC\u062F \u0627\u0632 \u067E\u06CC\u0634 \u0631\u0648\u06CC \u0633\u0631\u0648\u0631 \u0646\u0635\u0628 \u0648 \u0622\u0645\u0627\u062F\u0647\u0654 \u067E\u0627\u0633\u062E \u0628\u0627\u0634\u062F.")),nn("\u06A9\u0644\u06CC\u062F API \u0645\u062F\u0644",a,"\u0645\u0642\u062F\u0627\u0631 \u06A9\u0644\u06CC\u062F \u062F\u0631 \u067E\u0646\u0644 \u06CC\u0627 \u067E\u0627\u0633\u062E API \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F."),o("div",{class:"ai-advanced-row"},nn("\u0645\u0647\u0644\u062A \u067E\u0627\u0633\u062E \u0647\u0631 \u062F\u0631\u062E\u0648\u0627\u0633\u062A (\u062B\u0627\u0646\u06CC\u0647)",l),o("label",{class:"checkbox-field"},h,"\u062D\u0630\u0641 \u06A9\u0644\u06CC\u062F \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647")),o("label",{class:"checkbox-field"},c,"\u0627\u0631\u0633\u0627\u0644 \u0645\u062A\u0646 \u067E\u0648\u0634\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0628\u0647 \u0646\u0634\u0627\u0646\u06CC \u0628\u06CC\u0631\u0648\u0646\u06CC \u0631\u0627 \u0645\u062C\u0627\u0632 \u0645\u06CC\u200C\u062F\u0627\u0646\u0645"),u),v=o("button",{type:"submit",class:"button secondary"},Ce("check",17),"\u0630\u062E\u06CC\u0631\u0647\u0654 \u0645\u062F\u0644"),_=ge("\u0630\u062E\u06CC\u0631\u0647 \u0648 \u0622\u0632\u0645\u0648\u0646 \u0645\u062F\u0644","primary"),g=o("select",{"aria-label":"\u0645\u062D\u062F\u0648\u062F\u0647\u0654 \u062A\u062D\u0644\u06CC\u0644 \u062F\u0648\u0628\u0627\u0631\u0647"},o("option",{value:"pending"},"\u062A\u062D\u0644\u06CC\u0644\u200C\u0647\u0627\u06CC \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u06CC\u0627 \u0628\u0627 \u062E\u0637\u0627"),o("option",{value:"all"},"\u0647\u0645\u0647\u0654 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627")),p=o("input",{type:"number",min:1,max:5e3,value:1e3,"aria-label":"\u0633\u0642\u0641 \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0628\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644"}),A=o("input",{type:"checkbox","aria-label":"\u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u0639\u0646\u0627\u06CC\u06CC \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627"});A.checked=!0;let b=ge("\u062A\u062D\u0644\u06CC\u0644 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627 \u0645\u062F\u0644","primary");function w(){let R=i.value==="rules";if(d.hidden=R,_.disabled=R,R){u.replaceChildren();return}let O="\u0646\u0634\u0627\u0646\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631",k=!1;try{let W=new URL(s.value);O=W.host,k=["localhost","127.0.0.1","[::1]"].includes(W.hostname)}catch{}u.classList.toggle("ai-destination-remote",!k),u.replaceChildren(Ce(k?"shield":"external",18),o("div",{},o("strong",{},k?"\u0645\u062A\u0646 \u0631\u0648\u06CC \u0633\u0631\u0648\u0631 \u0645\u062D\u0644\u06CC \u067E\u0631\u062F\u0627\u0632\u0634 \u0645\u06CC\u200C\u0634\u0648\u062F":"\u0645\u0642\u0635\u062F \u0628\u06CC\u0631\u0648\u0646\u06CC\u0650 \u0645\u062A\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F"),o("p",{},k?"\u0645\u062A\u0646 \u067E\u0648\u0634\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0628\u0647 \u0647\u0645\u06CC\u0646 \u062F\u0633\u062A\u06AF\u0627\u0647 \u06CC\u0627 \u0645\u06CC\u0632\u0628\u0627\u0646 \u0645\u062D\u0644\u06CC \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F.":`\u0645\u062A\u0646 \u067E\u0648\u0634\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0628\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644 \u0628\u0647 ${O} \u0627\u0631\u0633\u0627\u0644 \u062E\u0648\u0627\u0647\u062F \u0634\u062F. \u0627\u0631\u0633\u0627\u0644 \u0628\u06CC\u0631\u0648\u0646\u06CC \u0628\u0647 \u062A\u0623\u06CC\u06CC\u062F \u0627\u06CC\u0646 \u06AF\u0632\u06CC\u0646\u0647 \u0648 \u0646\u0634\u0627\u0646\u06CC HTTPS \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F.`)))}function C(){f.replaceChildren(O_(n),o("span",{class:"ai-model-name",dir:"ltr"},n.config.provider==="rules"?"\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC \u0641\u0627\u0631\u0633\u06CC":n.config.model),...n.last_test?[o("p",{class:n.last_test.ok?"ai-test-message":"inline-error"},n.last_test.message,n.last_test.ok?` \xB7 \u067E\u0627\u0633\u062E \u0622\u0632\u0645\u0648\u0646 \u062F\u0631 ${q.format(Math.round(n.last_test.latency_ms))} \u0645\u06CC\u0644\u06CC\u200C\u062B\u0627\u0646\u06CC\u0647`:"")]:[]),b.disabled=n.config.provider==="rules"||n.status!=="ready"||!!(n.job&&["running","queued"].includes(n.job.status))}async function T(){let R={provider:i.value,base_url:s.value.trim(),model:r.value.trim(),timeout_seconds:Number(l.value),allow_remote:c.checked};a.value&&(R.api_key=a.value),h.checked&&(R.clear_api_key=!0),n=await it("/ai",R,"PATCH"),Se.ai=n,a.value="",h.checked=!1,a.placeholder=n.has_api_key?"\u06A9\u0644\u06CC\u062F \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F\u0647\u061B \u0628\u0631\u0627\u06CC \u062D\u0641\u0638 \u0622\u0646 \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F":"\u06A9\u0644\u06CC\u062F API\u060C \u0641\u0642\u0637 \u062F\u0631 \u0635\u0648\u0631\u062A \u0646\u06CC\u0627\u0632",C()}function I(R){let O={queued:"\u062F\u0631 \u0635\u0641 \u0627\u062C\u0631\u0627",running:"\u062F\u0631 \u062D\u0627\u0644 \u062A\u062D\u0644\u06CC\u0644",completed:"\u062A\u062D\u0644\u06CC\u0644 \u067E\u0627\u06CC\u0627\u0646 \u06CC\u0627\u0641\u062A",failed:"\u062A\u062D\u0644\u06CC\u0644 \u0645\u062A\u0648\u0642\u0641 \u0634\u062F",cancelled:"\u0627\u062C\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644 \u0644\u063A\u0648 \u0634\u062F"},k=R.phase==="issues"?"\u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u0639\u0646\u0627\u06CC\u06CC \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627":R.phase==="done"?"\u067E\u0627\u06CC\u0627\u0646 \u067E\u0631\u062F\u0627\u0632\u0634":"\u062A\u062D\u0644\u06CC\u0644 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",W=o("progress",{max:100,value:Math.min(100,Math.max(0,R.progress)),"aria-label":"\u067E\u06CC\u0634\u0631\u0641\u062A \u062A\u062D\u0644\u06CC\u0644"}),Y=["running","queued"].includes(R.status);m.replaceChildren(o("section",{class:"ai-job"},o("small",{class:"ai-job-kind"},"\u0646\u0648\u0628\u062A \u0645\u062D\u062F\u0648\u062F \u067E\u0646\u0644 \xB7 \u0645\u0633\u062A\u0642\u0644 \u0627\u0632 \u062A\u062D\u0644\u06CC\u0644 \u0633\u0631\u0627\u0633\u0631\u06CC \u0622\u0631\u0634\u06CC\u0648"),o("div",{class:"ai-job-heading"},o("strong",{},O[R.status]??R.status),qt(k,Y?"mixed":R.status==="completed"?"positive":"neutral")),o("div",{class:"ai-job-progress"},W,o("strong",{},bt(R.progress))),o("p",{},`${q.format(R.processed)} \u0627\u0632 ${q.format(R.total)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \xB7 ${q.format(R.succeeded)} \u0645\u0648\u0641\u0642 \xB7 ${q.format(R.failed)} \u062E\u0637\u0627`),o("small",{dir:"ltr"},R.model),...R.errors.slice(0,3).map(X=>o("p",{class:"inline-error"},X)),Y?ge("\u062A\u0648\u0642\u0641 \u067E\u0633 \u0627\u0632 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062C\u0627\u0631\u06CC","secondary",()=>{Ct(async()=>{let X=await it(`/ai/jobs/${encodeURIComponent(R.id)}/cancel`,{});n.job=X,Se.ai=n,I(X),C(),["running","queued"].includes(X.status)||clearTimeout(t)},"\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062A\u0648\u0642\u0641 \u062B\u0628\u062A \u0634\u062F.")},"close"):R.status==="completed"?ge("\u062F\u06CC\u062F\u0646 \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627 \u0648 \u0646\u0642\u0634\u0647","text-button",()=>ot("insights"),"network"):null)),b.disabled=Y||n.config.provider==="rules"||n.status!=="ready"}async function L(R){if(!e)try{let O=await it(`/ai/jobs/${encodeURIComponent(R)}`);if(e)return;if(n.job=O,Se.ai=n,I(O),["queued","running"].includes(O.status))t=window.setTimeout(()=>{L(R)},1500);else{let k=await it("/ai");if(e)return;n=k,Se.ai=k,C()}}catch(O){e||m.append(o("p",{class:"inline-error"},O instanceof Error?O.message:"\u0648\u0636\u0639\u06CC\u062A \u067E\u0631\u062F\u0627\u0632\u0634 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F."))}}let M=o("form",{class:"panel ai-settings-panel"},yt("\u0647\u0648\u0634 \u0641\u0627\u0631\u0633\u06CC \u0628\u0627\u0632\u062A\u0627\u0628","\u0645\u062F\u0644 \u0648\u0627\u0642\u0639\u06CC \u0631\u0627 \u0648\u0635\u0644 \u06A9\u0646\u06CC\u062F\u061B \u0627\u062D\u0633\u0627\u0633\u060C \u062C\u0646\u0628\u0647\u200C\u0647\u0627 \u0648 \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627 \u0631\u0627 \u0627\u0632 \u0645\u062A\u0646 \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u06A9\u0646\u06CC\u062F."),f,nn("\u0645\u0648\u062A\u0648\u0631 \u062A\u062D\u0644\u06CC\u0644",i),d,o("div",{class:"ai-settings-actions"},v,_),o("p",{class:"method-note"},"\u0622\u0632\u0645\u0648\u0646 \u0627\u062A\u0635\u0627\u0644 \u06CC\u06A9 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0642\u0639\u06CC \u062A\u062D\u0644\u06CC\u0644 \u0627\u062C\u0631\u0627 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u062E\u0637\u0627\u06CC \u0645\u062F\u0644 \u0628\u0647 \u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0698\u06AF\u0627\u0646\u06CC \u067E\u0646\u0647\u0627\u0646 \u062A\u0628\u062F\u06CC\u0644 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0627\u0645\u062A\u06CC\u0627\u0632 \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u0645\u062F\u0644 \u0646\u06CC\u0632 \u06A9\u0627\u0644\u06CC\u0628\u0631\u0647\u200C\u0634\u062F\u0647 \u0646\u06CC\u0633\u062A."));function S(){b.disabled=!0,f.querySelector(".ai-unsaved")||f.append(o("p",{class:"ai-unsaved"},"\u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F\u0647\u200C\u0627\u0646\u062F\u061B \u0627\u062C\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644 \u0627\u0632 \u0645\u062F\u0644 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F."))}for(let R of[i,s,r,a,l,c,h])R.addEventListener("input",S);return i.addEventListener("change",()=>{w(),S()}),s.addEventListener("input",w),M.addEventListener("submit",R=>{R.preventDefault(),v.disabled=!0,Ct(async()=>{await T()},"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0645\u062F\u0644 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F\u061B \u0628\u0631\u0627\u06CC \u062A\u0623\u06CC\u06CC\u062F \u0622\u0645\u0627\u062F\u06AF\u06CC\u060C \u0622\u0632\u0645\u0648\u0646 \u0631\u0627 \u0627\u062C\u0631\u0627 \u06A9\u0646\u06CC\u062F.").finally(()=>{v.disabled=!1})}),_.addEventListener("click",()=>{_.disabled=!0,v.disabled=!0;let R=_.textContent;_.textContent="\u062F\u0631 \u062D\u0627\u0644 \u0627\u062C\u0631\u0627\u06CC \u0622\u0632\u0645\u0648\u0646 \u0648\u0627\u0642\u0639\u06CC...",Ct(async()=>{await T();try{await it("/ai/test",{})}finally{n=await it("/ai"),Se.ai=n,C()}n.status==="ready"?Pt("\u0645\u062F\u0644 \u06CC\u06A9 \u067E\u0627\u0633\u062E \u0645\u0639\u062A\u0628\u0631 \u062A\u0648\u0644\u06CC\u062F \u06A9\u0631\u062F \u0648 \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A."):Pt(n.last_test?.message??"\u0622\u0632\u0645\u0648\u0646 \u0645\u062F\u0644 \u0645\u0648\u0641\u0642 \u0646\u0628\u0648\u062F.",!0)}).finally(()=>{_.textContent=R,_.disabled=i.value==="rules",v.disabled=!1})}),b.addEventListener("click",()=>{b.disabled=!0,Ct(async()=>{let R=await it("/ai/reanalyze",{scope:g.value,limit:Number(p.value),group_issues:A.checked});n.job=R,Se.ai=n,I(R),clearTimeout(t),L(R.id)},"\u062A\u062D\u0644\u06CC\u0644 \u062F\u0631 \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647 \u0622\u063A\u0627\u0632 \u0634\u062F.").finally(()=>C())}),w(),C(),n.job&&(I(n.job),["running","queued"].includes(n.job.status)&&(t=window.setTimeout(()=>{L(n.job.id)},800))),di.push(()=>{e=!0,clearTimeout(t)}),o("section",{class:"ai-workspace"},au(!0),M,o("section",{class:"panel ai-reanalysis-panel"},yt("\u0628\u0627\u0632\u062E\u0648\u0627\u0646\u06CC \u0645\u062D\u062F\u0648\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627","\u0627\u06CC\u0646 \u0646\u0648\u0628\u062A \u0628\u0627 \u0633\u0642\u0641 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0627\u062C\u0631\u0627 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0627\u0632 \u067E\u0631\u062F\u0627\u0632\u0634 \u0633\u0631\u0627\u0633\u0631\u06CC \u0622\u0631\u0634\u06CC\u0648 \u0645\u0633\u062A\u0642\u0644 \u0627\u0633\u062A."),o("div",{class:"form-grid"},nn("\u0645\u062D\u062F\u0648\u062F\u0647\u0654 \u0627\u062C\u0631\u0627",g),nn("\u0633\u0642\u0641 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",p)),o("label",{class:"checkbox-field"},A,"\u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u0645\u0634\u0627\u0628\u0647 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0645\u0639\u0646\u0627\u06CC\u06CC \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0634\u0648\u0646\u062F"),o("p",{class:"form-hint"},"\u0646\u0634\u0627\u0646\u200C\u0647\u0627 \u0648 \u062A\u0623\u06CC\u06CC\u062F \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u062D\u0641\u0638 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u062A\u06A9\u0631\u0627\u0631\u06CC \u0628\u0627 \u0646\u062A\u06CC\u062C\u0647\u0654 \u0645\u0634\u062A\u0631\u06A9 \u067E\u0631\u062F\u0627\u0632\u0634 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061B \u062A\u0627 \u067E\u0627\u06CC\u0627\u0646 \u0627\u062C\u0631\u0627 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0628\u0647 \u0628\u062E\u0634\u200C\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631 \u0628\u0631\u0648\u06CC\u062F."),o("div",{class:"modal-actions"},b),m))}function z_(){let n=o("section",{class:"panel semantic-issues"},yt("\u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u067E\u0631\u062A\u06A9\u0631\u0627\u0631\u060C \u0628\u0627 \u0634\u0648\u0627\u0647\u062F \u0648\u0627\u0642\u0639\u06CC","\u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u0639\u0646\u0627\u06CC\u06CC \u0639\u0628\u0627\u0631\u062A\u200C\u0647\u0627\u06CC \u0645\u062A\u0641\u0627\u0648\u062A \u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u06CC\u06A9 \u0645\u0634\u06A9\u0644 \u0645\u0634\u062E\u0635",He?null:ge("\u062A\u0646\u0638\u06CC\u0645 \u0648 \u0627\u062C\u0631\u0627\u06CC \u0645\u062F\u0644","text-button",()=>ot("settings"),"analysis")),o("p",{class:"issues-loading"},"\u062F\u0631 \u062D\u0627\u0644 \u062E\u0648\u0627\u0646\u062F\u0646 \u0646\u062A\u06CC\u062C\u0647\u0654 \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC...")),e=!1;return di.push(()=>{e=!0}),it(`/issues?${ui()}`).then(t=>{if(e||!n.isConnected)return;let i=yt("\u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u067E\u0631\u062A\u06A9\u0631\u0627\u0631\u060C \u0628\u0627 \u0634\u0648\u0627\u0647\u062F \u0648\u0627\u0642\u0639\u06CC",t.groups.length?`${q.format(t.groups.length)} \u0645\u0633\u0626\u0644\u0647 \xB7 ${He?"\u062E\u0648\u0627\u0646\u0634 \u0645\u0633\u062A\u0642\u06CC\u0645\u0650 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647":"\u0645\u062F\u0644 "+t.model}`:"\u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u0639\u0646\u0627\u06CC\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627",He?null:ge("\u062A\u0646\u0638\u06CC\u0645 \u0648 \u0627\u062C\u0631\u0627\u06CC \u0645\u062F\u0644","text-button",()=>ot("settings"),"analysis"));if(!t.groups.length){n.replaceChildren(i,sn(He?"\u062F\u0631 \u0627\u06CC\u0646 \u0645\u062D\u062F\u0648\u062F\u0647 \u0645\u0633\u0626\u0644\u0647\u200C\u0627\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A":"\u0647\u0646\u0648\u0632 \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u0639\u0646\u0627\u06CC\u06CC \u0622\u0645\u0627\u062F\u0647 \u0646\u06CC\u0633\u062A",He?"\u0641\u06CC\u0644\u062A\u0631\u0647\u0627\u06CC \u0628\u0627\u0632\u0647 \u0648 \u0645\u0646\u0628\u0639 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F \u06CC\u0627 \u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639\u0650 \u06A9\u0644 \u0646\u0633\u062E\u0647 \u0631\u0627 \u0628\u062E\u0648\u0627\u0646\u06CC\u062F.":"\u06CC\u06A9 \u0645\u062F\u0644 \u0641\u0627\u0631\u0633\u06CC \u0631\u0627 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0645\u062A\u0635\u0644 \u06A9\u0646\u06CC\u062F \u0648 \u062A\u062D\u0644\u06CC\u0644 \u062F\u0648\u0628\u0627\u0631\u0647 \u0631\u0627 \u0628\u0627 \u06AF\u0632\u06CC\u0646\u0647\u0654 \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627 \u0627\u062C\u0631\u0627 \u06A9\u0646\u06CC\u062F.",He?"\u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639":"\u062A\u0646\u0638\u06CC\u0645 \u0645\u062F\u0644",()=>ot(He?"research":"settings")));return}let s=t.stale||t.needs_refresh,r=t.groups.map(a=>o("article",{class:"semantic-issue-card"},o("div",{class:"semantic-issue-top"},o("h3",{},a.label),qt(`\u0634\u062F\u062A ${gu(a.severity)}`,a.severity==="high"||a.severity==="critical"?"negative":"neutral")),o("p",{},a.summary),o("div",{class:"semantic-issue-metrics"},o("strong",{},q.format(a.count)),o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0631\u062A\u0628\u0637"),o("span",{},`${bt(fn(a.negative,a.count))} \u0645\u0646\u0641\u06CC`)),o("div",{class:"issue-sources"},...Object.entries(a.source_counts).map(([l,c])=>o("span",{},pn(l),`${Un[l]??"\u0641\u0627\u06CC\u0644"} ${q.format(c)}`))),...a.examples.slice(0,2).map(l=>{let c=o("button",{type:"button",class:"issue-evidence"},Ce("quote",16),o("span",{},l.text));return c.addEventListener("click",()=>{H_(l.id)}),c}),ge("\u0647\u0645\u0647\u0654 \u0634\u0648\u0627\u0647\u062F \u0627\u06CC\u0646 \u0645\u0633\u0626\u0644\u0647","text-button",()=>{ye.issue=a.id,ye.ids="",ot("feedback")},"left")));n.replaceChildren(i,...s?[o("div",{class:"issues-stale"},Ce("clock",17),t.merge_incomplete?"\u0628\u062E\u0634\u06CC \u0627\u0632 \u0627\u062F\u063A\u0627\u0645 \u0646\u0647\u0627\u06CC\u06CC \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u062F\u0627\u0631\u062F\u061B \u0647\u0645\u0647\u0654 \u06AF\u0631\u0648\u0647\u200C\u0647\u0627\u06CC \u062F\u0627\u0631\u0627\u06CC \u0634\u0627\u0647\u062F \u062D\u0641\u0638 \u0634\u062F\u0647\u200C\u0627\u0646\u062F \u0648 \u0686\u06CC\u0632\u06CC \u0627\u0632 \u0634\u0648\u0627\u0647\u062F \u062D\u0630\u0641 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.":"\u0627\u06CC\u0646 \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0642\u062F\u06CC\u0645\u06CC \u0627\u0633\u062A \u06CC\u0627 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u062A\u0627\u0632\u0647\u200C\u0627\u06CC \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u062D\u0644\u06CC\u0644 \u0627\u0633\u062A. \u0634\u0645\u0627\u0631\u0634\u200C\u0647\u0627 \u0628\u0627 \u0641\u06CC\u0644\u062A\u0631 \u0641\u0639\u0644\u06CC \u0645\u062D\u0627\u0633\u0628\u0647 \u0634\u062F\u0647\u200C\u0627\u0646\u062F\u061B \u0628\u0631\u0627\u06CC \u06A9\u0634\u0641 \u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u062A\u0627\u0632\u0647\u060C \u062A\u062D\u0644\u06CC\u0644 \u062F\u0648\u0628\u0627\u0631\u0647 \u0631\u0627 \u0627\u062C\u0631\u0627 \u06A9\u0646\u06CC\u062F.")]:[],o("div",{class:"semantic-issue-grid"},...r),...t.warnings?.length?[o("p",{class:"review-note"},t.warnings.join(" "))]:[],o("p",{class:"issues-caption"},`\u0634\u0645\u0627\u0631 \u06AF\u0631\u0648\u0647\u200C\u0647\u0627 \u0628\u0627 \u0641\u06CC\u0644\u062A\u0631 \u0641\u0639\u0644\u06CC \u0645\u062D\u0627\u0633\u0628\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A \xB7 \u067E\u0627\u06CC\u0647\u0654 \u06AF\u0632\u0627\u0631\u0634: ${q.format(t.analyzed_records)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0628\u0631\u0631\u0633\u06CC\u200C\u0634\u062F\u0647 \xB7 ${q.format(t.excluded_records)} \u062E\u0627\u0631\u062C \u0627\u0632 \u0645\u062D\u062F\u0648\u062F\u0647 \xB7 ${$t(t.generated_at)}`))}).catch(t=>{e||n.replaceChildren(yt("\u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u067E\u0631\u062A\u06A9\u0631\u0627\u0631"),o("p",{class:"inline-error"},t instanceof Error?t.message:"\u0646\u062A\u06CC\u062C\u0647\u0654 \u0645\u062F\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F."))}),n}async function H_(n){await Ct(async()=>{let e=await it(`/feedback?ids=${encodeURIComponent(n)}&limit=1&days=all`);e.items[0]?ki(e.items[0]):Pt("\u0627\u06CC\u0646 \u0634\u0627\u0647\u062F \u062F\u0631 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F.",!0)})}function V_(){let e=o("div",{class:"insight-view-tabs",role:"tablist","aria-label":"\u0646\u0648\u0639 \u062A\u062D\u0644\u06CC\u0644"},...[["network","\u0634\u0628\u06A9\u0647\u0654 \u0631\u0648\u0627\u0628\u0637","network"],["sources","\u0645\u0642\u0627\u06CC\u0633\u0647\u0654 \u0645\u0646\u0627\u0628\u0639","sources"],["matrix","\u0627\u062D\u0633\u0627\u0633 \xD7 \u0645\u0648\u0636\u0648\u0639","grid"],["timeline","\u0631\u0648\u0646\u062F \u0632\u0645\u0627\u0646\u06CC","trend"]].map(([t,i,s])=>{let r=ge(i,`insight-view-tab ${xs===t?"selected":""}`,()=>{xs=t,Gl()},s);return r.setAttribute("role","tab"),r.setAttribute("aria-selected",String(xs===t)),r}));return o("div",{class:"insights-page"},e,xs==="network"?G_():xs==="sources"?W_():xs==="matrix"?X_():ev())}function G_(){let n=o("div",{class:"network-viewport",id:"relationship-graph"}),e=o("aside",{class:"network-detail"},o("div",{class:"network-detail-empty"},Ce("network",30),o("h3",{},"\u0627\u0632 \u06CC\u06A9 \u06AF\u0631\u0647 \u0634\u0631\u0648\u0639 \u06A9\u0646\u06CC\u062F"),o("p",{},"\u06CC\u06A9 \u0645\u0646\u0628\u0639\u060C \u0645\u0648\u0636\u0648\u0639\u060C \u0627\u062D\u0633\u0627\u0633 \u06CC\u0627 \u0645\u0633\u0626\u0644\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u067E\u06CC\u0648\u0646\u062F\u0647\u0627 \u0648 \u0634\u0648\u0627\u0647\u062F \u0645\u0631\u0628\u0648\u0637 \u0628\u0647 \u0622\u0646 \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F."))),t=o("div",{class:"graph-loading"},o("span",{class:"loading-orbit"}),o("strong",{},"\u062F\u0631 \u062D\u0627\u0644 \u0686\u06CC\u062F\u0646 \u0631\u0627\u0628\u0637\u0647\u200C\u0647\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC..."),o("p",{},"\u067E\u06CC\u0648\u0646\u062F\u0647\u0627 \u0627\u0632 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0647\u0645\u06CC\u0646 \u0628\u0627\u0632\u0647 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F."));n.append(t);let i=o("div",{class:"network-stats"}),s=o("div",{class:"network-toolbar"}),r=o("div",{class:"network-kind-filters","aria-label":"\u0641\u06CC\u0644\u062A\u0631 \u0646\u0648\u0639 \u06AF\u0631\u0647"}),a=o("div",{class:"network-accessible"}),l=o("section",{class:"panel network-stage"},o("div",{class:"network-stage-header"},o("div",{},o("div",{class:"eyebrow"},"\u0627\u0632 \u0635\u062F\u0627\u06CC \u067E\u0631\u0627\u06A9\u0646\u062F\u0647 \u062A\u0627 \u062A\u0635\u0648\u06CC\u0631 \u0628\u0647\u200C\u0647\u0645\u200C\u067E\u06CC\u0648\u0633\u062A\u0647"),o("h2",{},"\u0647\u0631 \u0631\u0627\u0628\u0637\u0647\u060C \u06CC\u06A9 \u0633\u0631\u0646\u062E"),o("p",{},"\u0628\u0632\u0631\u06AF\u06CC \u06AF\u0631\u0647 \u0648 \u0636\u062E\u0627\u0645\u062A \u067E\u06CC\u0648\u0646\u062F\u060C \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0645\u0634\u062A\u0631\u06A9 \u0631\u0627 \u0646\u0634\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F.")),i),s,r,n,o("div",{class:"network-footnote"},Ce("help",15),o("span",{},"\u0627\u06CC\u0646 \u067E\u06CC\u0648\u0646\u062F\u0647\u0627 \u0647\u0645\u200C\u0631\u062E\u062F\u0627\u062F\u06CC \u0647\u0633\u062A\u0646\u062F\u061B \u0631\u0627\u0628\u0637\u0647\u0654 \u0639\u0644\u062A \u0648 \u0645\u0639\u0644\u0648\u0644\u06CC \u0627\u0632 \u0622\u0646\u200C\u0647\u0627 \u0646\u062A\u06CC\u062C\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.")),a),c=o("div",{class:"network-layout"},l,e),h=!1,u=null,f=null,m=null,d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=0,_=new Set(["source","topic","sentiment","issue"]);di.push(()=>{h=!0,u?.dispose(),u=null});async function g(b){let w=++v;m=b.id,u?.select(b.id);let C=f.edges.filter(L=>L.source===b.id||L.target===b.id).sort((L,M)=>M.weight-L.weight).slice(0,6),T=o("div",{class:"network-node-evidence"},o("p",{class:"muted"},"\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u0648\u0627\u0647\u062F...")),I=ge("\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0645\u0631\u062A\u0628\u0637","primary",()=>{ye.ids=b.record_ids.slice(0,200).join(","),ye.issue=b.kind==="issue"?String(b.metadata.issue_id??b.metadata.issue??b.id.replace(/^issue:/,"")):"",b.kind==="issue"&&(ye.ids=""),b.kind==="source"&&(ye.source=String(b.metadata.source??b.id.replace(/^source:/,"")),ye.ids=""),b.kind==="topic"&&(ye.topic=String(b.metadata.topic??b.id.replace(/^topic:/,"")),ye.ids=""),b.kind==="sentiment"&&(ye.sentiment=String(b.metadata.sentiment??b.id.replace(/^sentiment:/,"")),ye.ids=""),ot("feedback")},"inbox");e.replaceChildren(o("div",{class:"node-detail-heading"},qt(lr[b.kind],b.kind==="sentiment"?"mixed":"positive"),Xt("close","\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u0627\u0646\u062A\u062E\u0627\u0628 \u06AF\u0631\u0647",()=>{m=null,u?.select(null),e.replaceChildren(sn("\u06AF\u0631\u0647 \u062F\u06CC\u06AF\u0631\u06CC \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F","\u0641\u0647\u0631\u0633\u062A \u06AF\u0631\u0647\u200C\u0647\u0627 \u0632\u06CC\u0631 \u0646\u0642\u0634\u0647 \u0628\u0631\u0627\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0628\u0627 \u0635\u0641\u062D\u0647\u200C\u06A9\u0644\u06CC\u062F \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A."))})),o("h2",{},b.label),o("div",{class:"node-detail-metrics"},o("div",{},o("strong",{},q.format(b.weight)),o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0631\u062A\u0628\u0637")),o("div",{},o("strong",{},bt(fn(b.negative,b.semantic_weight??b.weight))),o("span",{},"\u0633\u0647\u0645 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0646\u0641\u06CC"))),o("div",{class:"node-neighbors"},o("h3",{},"\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0647\u0645\u200C\u0631\u062E\u062F\u0627\u062F\u06CC"),...C.map(L=>{let M=L.source===b.id?L.target:L.source,S=f.nodes.find(O=>O.id===M);if(!S)return null;let R=ge(S.label,"node-neighbor",()=>{g(S)});return R.append(o("strong",{},q.format(L.weight))),R})),o("div",{class:"node-evidence-heading"},o("h3",{},"\u0686\u0646\u062F \u0634\u0627\u0647\u062F \u0627\u0632 \u0645\u062A\u0646 \u0645\u0634\u062A\u0631\u06CC"),o("small",{},"\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0633 \u067E\u0648\u0634\u0627\u0646\u062F\u0647 \u0634\u062F\u0647")),T,I,...b.weight>b.record_ids.length?[o("p",{class:"form-hint"},`\u0634\u0648\u0627\u0647\u062F \u0646\u0642\u0634\u0647 \u0646\u0645\u0648\u0646\u0647\u200C\u0627\u06CC \u0627\u0632 ${q.format(b.record_ids.length)} \u0634\u0646\u0627\u0633\u0647 \u0627\u0633\u062A\u061B \u0634\u0645\u0627\u0631 \u06A9\u0644 \u06AF\u0631\u0647 ${q.format(b.weight)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0627\u0633\u062A.`)]:[]);try{let L=await it(`/feedback?ids=${encodeURIComponent(b.record_ids.slice(0,100).join(","))}&limit=5&days=all`);if(h||w!==v)return;T.replaceChildren(...L.items.length?L.items.map(M=>{let S=o("button",{type:"button",class:"network-evidence-quote"},o("p",{},M.text),o("span",{},M.source_name,so(M)));return S.addEventListener("click",()=>ki(M)),S}):[o("p",{class:"form-hint"},"\u0634\u0627\u0647\u062F \u0642\u0627\u0628\u0644 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0631 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.")])}catch(L){!h&&w===v&&T.replaceChildren(o("p",{class:"inline-error"},L instanceof Error?L.message:"\u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u0648\u0627\u0647\u062F \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F."))}}function p(){!f||h||(u?.dispose(),n.replaceChildren(),u=Yh(n,f,b=>{g(b)},()=>{Oi="2d",Pt("\u0646\u0645\u0627\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0631\u0648\u06CC \u0627\u06CC\u0646 \u0645\u0631\u0648\u0631\u06AF\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A\u061B \u0646\u0645\u0627\u06CC \u062F\u0648\u0628\u0639\u062F\u06CC \u0641\u0639\u0627\u0644 \u0634\u062F."),setTimeout(A,0)},Oi==="2d"),u.setKinds(_),u.pause(d),m&&u.select(m))}function A(){let b=ge(Oi==="3d"?"\u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0641\u0639\u0627\u0644":"\u062F\u0648\u0628\u0639\u062F\u06CC \u0641\u0639\u0627\u0644","secondary small",()=>{Oi=Oi==="3d"?"2d":"3d",p(),A()},"network");b.setAttribute("aria-label","\u062A\u063A\u06CC\u06CC\u0631 \u0646\u0645\u0627\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u06CC\u0627 \u062F\u0648\u0628\u0639\u062F\u06CC");let w=Xt(d?"play":"pause",d?"\u0622\u063A\u0627\u0632 \u0686\u0631\u062E\u0634 \u0622\u0631\u0627\u0645":"\u062A\u0648\u0642\u0641 \u0686\u0631\u062E\u0634",()=>{d=!d,u?.pause(d),A()});w.disabled=Oi==="2d";let C=Xt("expand","\u062A\u0645\u0627\u0645\u200C\u0635\u0641\u062D\u0647 \u06A9\u0631\u062F\u0646 \u0646\u0642\u0634\u0647",()=>{Ct(async()=>{document.fullscreenElement?await document.exitFullscreen():l.requestFullscreen?await l.requestFullscreen():Pt("\u0645\u0631\u0648\u0631\u06AF\u0631 \u0634\u0645\u0627 \u0646\u0645\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0635\u0641\u062D\u0647 \u0631\u0627 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F.",!0)})});s.replaceChildren(o("div",{class:"network-mode-controls"},b,o("span",{},Oi==="3d"?"\u0628\u0686\u0631\u062E\u0627\u0646\u06CC\u062F\u060C \u0646\u0632\u062F\u06CC\u06A9 \u0634\u0648\u06CC\u062F\u060C \u06A9\u0634\u0641 \u06A9\u0646\u06CC\u062F":"\u0646\u0645\u0627\u06CC \u062F\u0648\u0628\u0639\u062F\u06CC \u0628\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u0635\u0641\u062D\u0647\u200C\u06A9\u0644\u06CC\u062F")),o("div",{class:"network-camera-controls"},Xt("plus","\u0628\u0632\u0631\u06AF\u200C\u0646\u0645\u0627\u06CC\u06CC \u0646\u0642\u0634\u0647",()=>u?.zoom(.84)),Xt("minus","\u06A9\u0648\u0686\u06A9\u200C\u0646\u0645\u0627\u06CC\u06CC \u0646\u0642\u0634\u0647",()=>u?.zoom(1.18)),Xt("refresh","\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0632\u0627\u0648\u06CC\u0647 \u0648 \u0628\u0632\u0631\u06AF\u200C\u0646\u0645\u0627\u06CC\u06CC",()=>{u?.reset(),m=null}),w,C))}return it(`/graph?${ui()}`).then(b=>{if(h)return;if(f=b,i.replaceChildren(o("span",{},o("strong",{},q.format(b.nodes.length))," \u06AF\u0631\u0647"),o("span",{},o("strong",{},q.format(b.edges.length))," \u067E\u06CC\u0648\u0646\u062F"),o("span",{},o("strong",{},q.format(b.total_records))," \u0628\u0627\u0632\u062E\u0648\u0631\u062F")),r.replaceChildren(...["source","topic","sentiment","issue"].map(T=>{let I=b.nodes.filter(M=>M.kind===T).length,L=ge(`${lr[T]} ${q.format(I)}`,"kind-filter selected",()=>{_.has(T)?_.delete(T):_.add(T),L.classList.toggle("selected",_.has(T)),L.setAttribute("aria-pressed",String(_.has(T))),u?.setKinds(_)});return L.style.setProperty("--kind-color",Ll[T]),L.prepend(o("i")),L.setAttribute("aria-pressed","true"),L})),r.append(o("div",{class:"chart-legend network-sentiment-legend","aria-label":"\u0631\u0646\u06AF \u0627\u062D\u0633\u0627\u0633\u200C\u0647\u0627"},...Ln.map(T=>Bi(rn[T],tn[T])))),!b.nodes.length){n.replaceChildren(sn("\u0647\u0646\u0648\u0632 \u0631\u0627\u0628\u0637\u0647\u200C\u0627\u06CC \u0628\u0631\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0646\u06CC\u0633\u062A","\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u0628\u0627\u0632\u0647 \u0648 \u0645\u0646\u0628\u0639 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F."));return}let w=o("select",{"aria-label":"\u0627\u0646\u062A\u062E\u0627\u0628 \u06AF\u0631\u0647 \u0628\u0627 \u0635\u0641\u062D\u0647\u200C\u06A9\u0644\u06CC\u062F"},o("option",{value:""},"\u06CC\u06A9 \u06AF\u0631\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F..."),...b.nodes.map(T=>o("option",{value:T.id},`${lr[T.kind]} \xB7 ${T.label} (${q.format(T.weight)})`)));w.addEventListener("change",()=>{let T=b.nodes.find(I=>I.id===w.value);T&&g(T)});let C=o("details",{},o("summary",{},"\u0641\u0647\u0631\u0633\u062A \u062F\u0633\u062A\u0631\u0633\u200C\u067E\u0630\u06CC\u0631 \u06AF\u0631\u0647\u200C\u0647\u0627 \u0648 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u06A9\u0646\u062A\u0631\u0644"),o("p",{},"\u062F\u0631 \u0646\u0645\u0627\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC: \u06A9\u0644\u06CC\u062F\u0647\u0627\u06CC \u062C\u0647\u062A \u0628\u0631\u0627\u06CC \u0686\u0631\u062E\u0634\u060C + \u0648 \u2212 \u0628\u0631\u0627\u06CC \u0628\u0632\u0631\u06AF\u200C\u0646\u0645\u0627\u06CC\u06CC\u060C Home \u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC. \u0631\u0648\u06CC \u0645\u0648\u0628\u0627\u06CC\u0644 \u0628\u0627 \u06CC\u06A9 \u0627\u0646\u06AF\u0634\u062A \u0628\u0686\u0631\u062E\u0627\u0646\u06CC\u062F \u0648 \u0628\u0627 \u062F\u0648 \u0627\u0646\u06AF\u0634\u062A \u062C\u0627\u0628\u0647\u200C\u062C\u0627 \u06CC\u0627 \u0628\u0632\u0631\u06AF\u200C\u0646\u0645\u0627\u06CC\u06CC \u06A9\u0646\u06CC\u062F."),w,o("div",{class:"network-node-index"},...b.nodes.map(T=>{let I=ge(`${T.label} \xB7 ${q.format(T.weight)}`,"node-index-button",()=>{g(T)});return I.style.setProperty("--kind-color",Ll[T.kind]),I})));a.replaceChildren(b.truncated?o("p",{class:"form-hint"},"\u0628\u0631\u0627\u06CC \u062E\u0648\u0627\u0646\u0627\u06CC\u06CC\u060C \u062A\u0639\u062F\u0627\u062F \u06AF\u0631\u0647\u200C\u0647\u0627 \u0648 \u0634\u0646\u0627\u0633\u0647\u200C\u0647\u0627\u06CC \u0634\u0648\u0627\u0647\u062F \u0645\u062D\u062F\u0648\u062F \u0634\u062F\u0647 \u0627\u0633\u062A\u061B \u0634\u0645\u0627\u0631\u0634\u200C\u0647\u0627 \u0627\u0632 \u062F\u0627\u062F\u0647\u0654 \u0648\u0627\u0642\u0639\u06CC \u0645\u062D\u0627\u0633\u0628\u0647 \u0634\u062F\u0647\u200C\u0627\u0646\u062F."):o("span"),b.issues_ready?o("span"):o("p",{class:"graph-ai-note"},Ce("analysis",14),"\u0645\u0633\u0626\u0644\u0647\u200C\u0647\u0627\u06CC \u0645\u0639\u0646\u0627\u06CC\u06CC \u067E\u0633 \u0627\u0632 \u0627\u062A\u0635\u0627\u0644 \u0645\u062F\u0644 \u0648 \u0627\u062C\u0631\u0627\u06CC \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0628\u0647 \u0646\u0642\u0634\u0647 \u0627\u0641\u0632\u0648\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F."),b.issues_stale?o("p",{class:"review-note"},"\u06AF\u0631\u0648\u0647\u200C\u0647\u0627\u06CC \u0645\u0633\u0627\u0626\u0644 \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u06CC\u0627 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0647\u0633\u062A\u0646\u062F\u061B \u067E\u06CC\u0648\u0646\u062F\u0647\u0627 \u0627\u0632 \u0634\u0648\u0627\u0647\u062F \u0645\u0648\u062C\u0648\u062F \u0648 \u0645\u0639\u062A\u0628\u0631 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647\u200C\u0627\u0646\u062F."):o("span"),C),A(),p()}).catch(b=>{h||n.replaceChildren(sn("\u0646\u0642\u0634\u0647 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F",b instanceof Error?b.message:"\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F.","\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647",()=>Gl()))}),c}function W_(){let n=Se.overview.source_breakdown;if(!n.some(i=>i.count))return o("section",{class:"panel"},sn("\u0647\u0646\u0648\u0632 \u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u0628\u0631\u0627\u06CC \u0645\u0642\u0627\u06CC\u0633\u0647 \u0646\u06CC\u0633\u062A","\u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627 \u0631\u0627 \u0627\u0632 \u062F\u0648 \u06CC\u0627 \u0686\u0646\u062F \u0645\u0646\u0628\u0639 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."));let e=Ln,t=n.map(i=>{let s=o("div",{class:"comparison-stacked","aria-label":`${i.name}\u060C ${q.format(i.count)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F`});for(let a of e){if(!i[a])continue;let l=o("span",{title:`${rn[a]}: ${q.format(i[a])}`});l.style.width=`${fn(i[a],i.semantic_count??i.count-(i.pending_analysis??0))}%`,l.style.background=tn[a],s.append(l)}let r=ge("\u062F\u06CC\u062F\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627","text-button",()=>{ye.source=i.source,ot("feedback")},"left");return o("article",{class:"comparison-source"},o("div",{class:"comparison-source-title"},pn(i.source),o("h3",{},i.name),o("strong",{},q.format(i.count)),o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F")),s,o("div",{class:"comparison-values"},...e.map(a=>o("span",{},Bi(rn[a],tn[a]),o("strong",{},bt(fn(i[a],i.semantic_count??i.count-(i.pending_analysis??0)))),o("small",{},q.format(i[a]))))),r)});return o("section",{class:"panel comparison-panel"},yt("\u0647\u0631 \u0645\u0646\u0628\u0639\u060C \u0686\u0647 \u062A\u0635\u0648\u06CC\u0631\u06CC \u0627\u0632 \u0645\u0634\u062A\u0631\u06CC \u0645\u06CC\u200C\u062F\u0647\u062F\u061F","\u0633\u0647\u0645 \u0627\u062D\u0633\u0627\u0633\u200C\u0647\u0627 \u062F\u0631 \u0647\u0631 \u0645\u0646\u0628\u0639 \xB7 \u0634\u0645\u0627\u0631\u0634 \u0648\u0627\u0642\u0639\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0628\u0627\u0632\u0647\u0654 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC"),o("div",{class:"comparison-grid"},...t),o("p",{class:"analytics-caption"},"\u0637\u0648\u0644 \u0647\u0631 \u0631\u062F\u06CC\u0641 \u06F1\u06F0\u06F0\u066A \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0647\u0645\u0627\u0646 \u0645\u0646\u0628\u0639 \u0627\u0633\u062A. \u062D\u062C\u0645 \u0646\u0645\u0648\u0646\u0647 \u0648 \u062A\u0641\u0627\u0648\u062A \u062C\u0627\u0645\u0639\u0647\u0654 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0631\u0627 \u0647\u0646\u06AF\u0627\u0645 \u0645\u0642\u0627\u06CC\u0633\u0647 \u062F\u0631 \u0646\u0638\u0631 \u0628\u06AF\u06CC\u0631\u06CC\u062F."))}function X_(){let n=o("section",{class:"panel matrix-panel"},yt("\u0627\u062D\u0633\u0627\u0633\u200C\u0647\u0627 \u062F\u0631 \u06A9\u062F\u0627\u0645 \u0645\u0648\u0636\u0648\u0639 \u062C\u0645\u0639 \u0634\u062F\u0647\u200C\u0627\u0646\u062F\u061F","\u0647\u0631 \u062E\u0627\u0646\u0647\u060C \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627\u06CC \u0645\u0634\u062A\u0631\u06A9 \u06CC\u06A9 \u0645\u0648\u0636\u0648\u0639 \u0648 \u06CC\u06A9 \u0627\u062D\u0633\u0627\u0633 \u0627\u0633\u062A."),o("p",{class:"issues-loading"},"\u062F\u0631 \u062D\u0627\u0644 \u0633\u0627\u062E\u062A \u0645\u0627\u062A\u0631\u06CC\u0633 \u0627\u0632 \u0631\u0627\u0628\u0637\u0647\u200C\u0647\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC...")),e=!1;return di.push(()=>{e=!0}),it(`/graph?${ui()}`).then(t=>{if(e)return;let i=t.nodes.filter(c=>c.kind==="topic").sort((c,h)=>h.weight-c.weight);if(!i.length){n.append(sn("\u0645\u0648\u0636\u0648\u0639\u06CC \u0628\u0631\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0646\u06CC\u0633\u062A","\u0628\u0627\u0632\u0647 \u06CC\u0627 \u0645\u0646\u0628\u0639 \u062F\u06CC\u06AF\u0631\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.")),n.querySelector(".issues-loading")?.remove();return}let s=Ln,r=o("div",{class:"sentiment-matrix",role:"table","aria-label":"\u0645\u0627\u062A\u0631\u06CC\u0633 \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u0648\u0636\u0648\u0639 \u0648 \u0627\u062D\u0633\u0627\u0633"});r.append(o("div",{class:"matrix-row matrix-header",role:"row"},o("span",{role:"columnheader"},"\u0645\u0648\u0636\u0648\u0639 / \u0627\u062D\u0633\u0627\u0633"),...s.map(c=>o("span",{role:"columnheader"},rn[c]))));let a=i.map(c=>({topic:c,counts:s.map(h=>{let u=t.nodes.find(m=>m.kind==="sentiment"&&(m.metadata.sentiment===h||m.id===`sentiment:${h}`||m.id===`sentiment/${h}`));return u?t.edges.find(m=>m.source===c.id&&m.target===u.id||m.target===c.id&&m.source===u.id)?.weight??(t.truncated?null:0):0})})),l=Math.max(1,...a.flatMap(c=>c.counts).filter(c=>c!==null));for(let c of a)r.append(o("div",{class:"matrix-row",role:"row"},o("strong",{role:"rowheader"},c.topic.label),...c.counts.map((h,u)=>{let f=o("button",{type:"button",role:"cell",class:"matrix-cell",title:`${c.topic.label} \xB7 ${rn[s[u]]} \xB7 ${h===null?"\u0634\u0645\u0627\u0631\u0634 \u0646\u0627\u0645\u0634\u062E\u0635":q.format(h)+" \u0628\u0627\u0632\u062E\u0648\u0631\u062F"}`},h===null?"\u2014":q.format(h));return f.style.setProperty("--cell-opacity",String(.08+(h??0)/l*.66)),f.style.setProperty("--cell-color",tn[s[u]]),f.disabled=!h,f.addEventListener("click",()=>{ye.topic=String(c.topic.metadata.topic??c.topic.id.replace(/^topic[:/]/,"")),ye.sentiment=s[u],ot("feedback")}),f})));n.querySelector(".issues-loading")?.remove(),n.append(r,o("div",{class:"matrix-scale"},o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u06A9\u0645\u062A\u0631"),o("i"),o("span",{},"\u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0628\u06CC\u0634\u062A\u0631")),o("p",{class:"analytics-caption"},"\u0631\u0646\u06AF \u067E\u0631\u0631\u0646\u06AF\u200C\u062A\u0631 \u06CC\u0639\u0646\u06CC \u062A\u0639\u062F\u0627\u062F \u0628\u06CC\u0634\u062A\u0631. \u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646 \u0634\u0648\u0627\u0647\u062F\u060C \u0631\u0648\u06CC \u062E\u0627\u0646\u0647 \u0628\u0632\u0646\u06CC\u062F. \u0645\u0646\u0628\u0639: \u067E\u06CC\u0648\u0646\u062F\u0647\u0627\u06CC \u0645\u0648\u0636\u0648\u0639\u2013\u0627\u062D\u0633\u0627\u0633 \u062F\u0631 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0641\u06CC\u0644\u062A\u0631\u0634\u062F\u0647.",t.truncated?" \u0646\u0642\u0634\u0647 \u0628\u0631\u0627\u06CC \u062E\u0648\u0627\u0646\u0627\u06CC\u06CC \u0645\u062D\u062F\u0648\u062F \u0634\u062F\u0647 \u0627\u0633\u062A\u061B \u062E\u0627\u0646\u0647\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 \u067E\u06CC\u0648\u0646\u062F \u0628\u0627 \xAB\u2014\xBB \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u060C \u0686\u0648\u0646 \u0634\u0645\u0627\u0631\u0634 \u0642\u0637\u0639\u06CC \u0646\u062F\u0627\u0631\u06CC\u0645.":null))}).catch(t=>{e||(n.querySelector(".issues-loading")?.remove(),n.append(o("p",{class:"inline-error"},t instanceof Error?t.message:"\u0645\u0627\u062A\u0631\u06CC\u0633 \u0622\u0645\u0627\u062F\u0647 \u0646\u0634\u062F.")))}),n}function _u(n=!1){let e=Se.research;return e?o("section",{class:`research-bridge ${n?"research-bridge-compact":""}`},o("div",{class:"research-bridge-icon"},Ce("analysis",24)),o("div",{},o("span",{class:"eyebrow"},"\u06AF\u0632\u0627\u0631\u0634 \u067E\u0698\u0648\u0647\u0634\u06CC \u06A9\u0644 \u0622\u0631\u0634\u06CC\u0648"),o("h2",{},e.title),o("p",{},e.analysis_method==="direct_assistant_reading"?`${q.format(e.count)} \u0646\u0638\u0631 \xB7 ${q.format(e.finding_count)} \u06CC\u0627\u0641\u062A\u0647 \xB7 ${q.format(e.read_distinct_texts??0)} \u0645\u062A\u0646 \u0645\u062A\u0645\u0627\u06CC\u0632\u0650 \u062E\u0648\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647`:`${q.format(e.count)} \u0646\u0638\u0631 \xB7 ${q.format(e.finding_count)} \u06CC\u0627\u0641\u062A\u0647 \xB7 \u062E\u0648\u0627\u0646\u0634 \u0639\u0645\u06CC\u0642 ${q.format(e.ai_sample_reviewed)} \u0646\u0638\u0631 \u0628\u0627 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC`),o("small",{},"\u0627\u06CC\u0646 \u06AF\u0632\u0627\u0631\u0634 \u0647\u0645\u0647\u0654 \u0632\u0645\u0627\u0646\u200C\u0647\u0627 \u0631\u0627 \u067E\u0648\u0634\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F \u0648 \u0627\u0632 \u0641\u06CC\u0644\u062A\u0631 \u0641\u0639\u0644\u06CC \u0645\u0633\u062A\u0642\u0644 \u0627\u0633\u062A.")),ge("\u062E\u0648\u0627\u0646\u062F\u0646 \u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639","secondary",()=>ot("research"),"left")):null}var Dl={bazaar:"#c1a268",myket:"#7b9faf",google_play:"#4d8f71",file:"#aaa99b",all:"#8f9f84"},q_={critical:"\u0628\u0633\u06CC\u0627\u0631 \u0645\u0647\u0645",high:"\u0627\u0647\u0645\u06CC\u062A \u0628\u0627\u0644\u0627",medium:"\u0627\u0647\u0645\u06CC\u062A \u0645\u062A\u0648\u0633\u0637",low:"\u0646\u06CC\u0627\u0632 \u0628\u0647 \u067E\u0627\u06CC\u0634",opportunity:"\u0641\u0631\u0635\u062A \u0631\u0634\u062F"};function $_(){let n=o("div",{class:"research-page"},o("div",{class:"research-loading",role:"status"},Ce("analysis",28),"\u062F\u0631 \u062D\u0627\u0644 \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u06AF\u0632\u0627\u0631\u0634 \u0648 \u0634\u0648\u0627\u0647\u062F\u2026")),e=!0,t=Se.mode;return di.push(()=>{e=!1}),it("/research").then(i=>{if(!(!e||Se.mode!==t)){if(!i.report){n.replaceChildren(o("section",{class:"panel research-empty"},o("div",{class:"research-empty-symbol"},Ce("analysis",38)),o("span",{class:"eyebrow"},"\u0627\u0632 \u062F\u0627\u062F\u0647 \u062A\u0627 \u062A\u0635\u0645\u06CC\u0645"),o("h2",{},"\u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639 \u0647\u0646\u0648\u0632 \u0622\u0645\u0627\u062F\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"),o("p",{},"\u067E\u0633 \u0627\u0632 \u0642\u0637\u0639\u06CC\u200C\u0634\u062F\u0646 \u0622\u0631\u0634\u06CC\u0648\u060C \u0622\u0645\u0627\u0631 \u0647\u0645\u0647\u0654 \u0646\u0638\u0631\u0647\u0627 \u0648 \u062E\u0648\u0627\u0646\u0634 \u0639\u0645\u06CC\u0642 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC \u062F\u0631 \u06CC\u06A9 \u06AF\u0632\u0627\u0631\u0634 \u0645\u0633\u062A\u0646\u062F \u06A9\u0646\u0627\u0631 \u0647\u0645 \u0642\u0631\u0627\u0631 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u0646\u062F. \u0647\u0631 \u06CC\u0627\u0641\u062A\u0647 \u0628\u0647 \u0645\u062A\u0646 \u0646\u0638\u0631\u0647\u0627 \u067E\u06CC\u0648\u0646\u062F \u062E\u0648\u0627\u0647\u062F \u062F\u0627\u0634\u062A."),o("div",{class:"research-empty-stats"},o("strong",{},q.format(i.coverage.total)),o("span",{},"\u0646\u0638\u0631 \u062F\u0631 \u0627\u06CC\u0646 \u0645\u062D\u06CC\u0637"),o("strong",{},q.format(i.coverage.ai)),o("span",{},"\u062A\u062D\u0644\u06CC\u0644 \u062A\u06A9\u200C\u0646\u0638\u0631 \u0628\u0627 \u0645\u062F\u0644 \u062A\u06A9\u0645\u06CC\u0644 \u0634\u062F\u0647")),o("p",{class:"method-note"},"\u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631\u0647\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A\u200C\u0634\u062F\u0647\u060C \u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631\u0647\u0627\u06CC \u062E\u0648\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647 \u0628\u0627 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC \u0646\u06CC\u0633\u062A. \u062A\u062D\u0644\u06CC\u0644 \u0627\u0648\u0644\u06CC\u0647 \u0648 \u0648\u0636\u0639\u06CC\u062A \u0647\u0631 \u0646\u0638\u0631 \u062F\u0631 \u0635\u0646\u062F\u0648\u0642 \u0645\u0634\u062E\u0635 \u0627\u0633\u062A."),ge("\u062F\u06CC\u062F\u0646 \u0628\u0627\u0632\u062E\u0648\u0631\u062F\u0647\u0627","secondary",()=>ot("feedback"),"inbox")));return}n.replaceChildren(...Q_(i))}}).catch(i=>{e&&n.replaceChildren(o("section",{class:"panel research-empty"},o("h2",{},"\u06AF\u0632\u0627\u0631\u0634 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0634\u062F"),o("p",{class:"inline-error"},i instanceof Error?i.message:"\u062F\u0631\u06CC\u0627\u0641\u062A \u06AF\u0632\u0627\u0631\u0634 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F."),ge("\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647","secondary",()=>{ct()},"refresh")))}),n}function bs(n,e,t){return o("article",{class:"research-stat"},o("span",{},n),o("strong",{},e),o("small",{},t))}function vu(n,e){if(!n.length)return null;let t=n.map(s=>e.evidence[s]).filter(s=>!!s),i=o("div",{class:"research-evidence-list"});for(let s of t.slice(0,2)){let r=o("button",{type:"button",class:"research-evidence","aria-label":`\u0645\u0634\u0627\u0647\u062F\u0647\u0654 \u0634\u0627\u0647\u062F \u0627\u0632 ${s.source_name}`},o("span",{class:"research-evidence-origin"},pn(s.source),s.source_name,o("small",{},ur(s,!0)),s.rating!==null?o("span",{class:"research-evidence-rating"},"\u2605 ",q.format(s.rating)):null),o("p",{},s.text),o("span",{class:"research-evidence-open"},"\u062F\u06CC\u062F\u0646 \u0646\u0638\u0631 \u0648 \u062A\u062D\u0644\u06CC\u0644",Ce("left",13)));r.addEventListener("click",()=>ki(s)),i.append(r)}return t.length>2&&i.append(ge(`\u0647\u0645\u0647\u0654 ${q.format(t.length)} \u0634\u0627\u0647\u062F`,"text-button",()=>{let s=o("div",{class:"research-evidence-modal"});t.forEach(r=>{let a=o("button",{type:"button",class:"research-evidence"},o("span",{class:"research-evidence-origin"},pn(r.source),r.source_name," \xB7 ",ur(r)),o("p",{},r.text),o("small",{},"\u0628\u0627\u0632\u06A9\u0631\u062F\u0646 \u062C\u0632\u0626\u06CC\u0627\u062A \u0646\u0638\u0631"));a.addEventListener("click",()=>ki(r)),s.append(a)}),fi("\u0634\u0648\u0627\u0647\u062F \u0627\u06CC\u0646 \u06CC\u0627\u0641\u062A\u0647",s,"wide")},"quote")),t.length<n.length&&i.append(o("p",{class:"method-note"},"\u0628\u0631\u062E\u06CC \u0634\u0627\u0647\u062F\u0647\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F\u0647 \u06CC\u0627 \u0627\u0632 \u0622\u0631\u0634\u06CC\u0648 \u062D\u0630\u0641 \u0634\u062F\u0647\u200C\u0627\u0646\u062F \u0648 \u0628\u0647\u200C\u0639\u0646\u0648\u0627\u0646 \u0634\u0627\u0647\u062F \u0646\u0633\u062E\u0647\u0654 \u0642\u0628\u0644\u06CC \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F.")),i}function Y_(n){let e=n.rated_count?n.low_rating_count/n.rated_count*100:null;return o("article",{class:"research-source"},o("div",{class:"research-source-heading"},pn(n.source),o("h3",{},Un[n.source]??n.source)),o("strong",{class:"research-source-total"},q.format(n.count)),o("small",{},"\u0646\u0638\u0631 \u06CC\u06A9\u062A\u0627\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647"),o("div",{class:"research-source-measures"},o("div",{},o("span",{},"\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632"),o("strong",{},n.mean_rating===null?"\u2014":`${q.format(n.mean_rating)} \u0627\u0632 \u06F5`)),o("div",{},o("span",{},"\u0633\u0647\u0645 \u06F1 \u0648 \u06F2 \u0633\u062A\u0627\u0631\u0647"),o("strong",{},e===null?"\u2014":bt(e)))),o("div",{class:"research-rating-track","aria-label":e===null?"\u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0648\u062C\u0648\u062F \u0646\u06CC\u0633\u062A":`${bt(e)} \u0627\u0632 \u0627\u0645\u062A\u06CC\u0627\u0632\u0647\u0627 \u06CC\u06A9 \u06CC\u0627 \u062F\u0648 \u0633\u062A\u0627\u0631\u0647 \u0627\u0633\u062A`},o("span",{style:`width:${Math.max(0,Math.min(100,e??0))}%`})),o("p",{class:"research-source-date"},n.earliest&&n.latest?`${$t(n.earliest)} \u062A\u0627 ${$t(n.latest)}`:"\u0628\u0627\u0632\u0647\u0654 \u062A\u0627\u0631\u06CC\u062E \u0645\u0648\u062C\u0648\u062F \u0646\u06CC\u0633\u062A"),o("p",{class:"research-source-scope"},n.scope),o("small",{class:"research-collection-status"},n.collection_status))}function Z_(n){let e=n.matched_window;if(!e)return null;let t=o("tbody");for(let i of e.sources)t.append(o("tr",{},o("th",{scope:"row"},pn(i.source),Un[i.source]??i.source),o("td",{},q.format(i.count)),o("td",{},i.mean_rating===null?"\u2014":q.format(i.mean_rating)),o("td",{},i.rated_count?bt(i.low_rating_count/i.rated_count*100):"\u2014")));return o("section",{class:"panel research-comparison"},yt("\u0645\u0642\u0627\u06CC\u0633\u0647 \u062F\u0631 \u0628\u0627\u0632\u0647\u0654 \u0632\u0645\u0627\u0646\u06CC \u0645\u0634\u062A\u0631\u06A9",`${$t(e.since)} \u062A\u0627 ${$t(e.until)}`),o("div",{class:"research-table-scroll",tabindex:0,"aria-label":"\u0645\u0642\u0627\u06CC\u0633\u0647\u0654 \u0645\u0646\u0627\u0628\u0639 \u062F\u0631 \u0628\u0627\u0632\u0647\u0654 \u0645\u0634\u062A\u0631\u06A9"},o("table",{class:"research-table"},o("thead",{},o("tr",{},o("th",{scope:"col"},"\u0645\u0646\u0628\u0639"),o("th",{scope:"col"},"\u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631"),o("th",{scope:"col"},"\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0627\u0632 \u06F5"),o("th",{scope:"col"},"\u0633\u0647\u0645 \u06F1 \u0648 \u06F2 \u0633\u062A\u0627\u0631\u0647"))),t)),o("p",{class:"research-section-note"},e.note))}function J_(n){if(!n.monthly.some(r=>r.count>0))return null;let e=o("section",{class:"panel research-timeline"}),t=o("div",{class:"research-timeline-chart"}),i=24,s=()=>{let r=[...n.monthly].filter(d=>d.count>0).sort((d,v)=>d.month.localeCompare(v.month)),a=i?r.slice(-i):r,l=Math.max(760,a.length*23+80),h=nt("svg",{viewBox:`0 0 ${l} 260`,role:"img","aria-label":"\u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631\u0647\u0627\u06CC \u0622\u0631\u0634\u06CC\u0648 \u062F\u0631 \u0645\u0627\u0647\u200C\u0647\u0627\u06CC \u0634\u0645\u0633\u06CC \u062F\u0627\u0631\u0627\u06CC \u062F\u0627\u062F\u0647",style:`min-width:${l}px`}),u=nt("title");u.textContent="\u0647\u0631 \u0633\u062A\u0648\u0646\u060C \u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631\u0647\u0627\u06CC \u0645\u0648\u062C\u0648\u062F \u062F\u0631 \u0622\u0631\u0634\u06CC\u0648 \u06CC\u06A9 \u0645\u0627\u0647 \u0634\u0645\u0633\u06CC \u0627\u0633\u062A\u061B \u067E\u0648\u0634\u0634 \u0645\u0646\u0627\u0628\u0639 \u062F\u0631 \u0637\u0648\u0644 \u0632\u0645\u0627\u0646 \u06CC\u06A9\u0633\u0627\u0646 \u0646\u06CC\u0633\u062A.",h.append(u);let f=Math.max(...a.map(d=>d.count),1),m=nt("line",{x1:45,y1:217,x2:l-15,y2:217,stroke:"#e3e7de"});h.append(m),[0,.5,1].forEach(d=>{let v=217-d*175;h.append(nt("line",{x1:45,y1:v,x2:l-15,y2:v,stroke:"#edf0e9","stroke-dasharray":d?"3 5":"0"}));let _=nt("text",{x:36,y:v+4,"text-anchor":"end",fill:"#83907c","font-size":10});_.textContent=q.format(Math.round(f*d)),h.append(_)}),a.forEach((d,v)=>{let _=(l-70)/a.length,g=50+v*_,p=Math.max(6,_*.67),A=Object.entries(d.source_counts??{}),b=0,w=A.length?A:[["all",d.count]];for(let[C,T]of w){if(T===0)continue;let I=T/f*175,L=nt("rect",{x:g,y:217-b-I,width:p,height:Math.max(.8,I),rx:2,fill:Dl[C]??"#5e977b",tabindex:0}),M=nt("title");M.textContent=`${hr(d.month)} \xB7 ${Un[C]??"\u0647\u0645\u0647\u0654 \u0645\u0646\u0627\u0628\u0639"}: ${q.format(T)} \u0646\u0638\u0631\u061B \u0633\u0647\u0645 \u0627\u0645\u062A\u06CC\u0627\u0632 \u067E\u0627\u06CC\u06CC\u0646 \u06A9\u0644 \u0645\u0627\u0647: ${d.rated_count?bt(d.low_rating_count/d.rated_count*100):"\u0646\u0627\u0645\u0634\u062E\u0635"}`,L.append(M),h.append(L),b+=I}if(v===0||v===a.length-1||v%Math.max(1,Math.floor(a.length/10))===0){let C=nt("text",{x:g+p/2,y:239,"text-anchor":"middle",fill:"#7d8775","font-size":10,direction:"ltr"});C.textContent=hr(d.month),h.append(C)}}),t.replaceChildren(o("div",{class:"research-chart-scroll",tabindex:0,"aria-label":"\u0646\u0645\u0648\u062F\u0627\u0631 \u0631\u0648\u0646\u062F \u0645\u0627\u0647\u0627\u0646\u0647\u061B \u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646 \u0647\u0645\u0647\u0654 \u0645\u0627\u0647\u200C\u0647\u0627 \u067E\u06CC\u0645\u0627\u06CC\u0634 \u06A9\u0646\u06CC\u062F"},h))};return e.append(yt("\u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u0654 \u0646\u0638\u0631\u0647\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A\u200C\u0634\u062F\u0647","\u062A\u0639\u062F\u0627\u062F \u0646\u0638\u0631 \u062F\u0631 \u0645\u0627\u0647 \u0634\u0645\u0633\u06CC \xB7 \u0647\u0645\u0647\u0654 \u0645\u0646\u0627\u0628\u0639 \u06AF\u0632\u0627\u0631\u0634",dr("\u062F\u0648\u0631\u0647\u0654 \u0646\u0645\u0648\u062F\u0627\u0631 \u06AF\u0632\u0627\u0631\u0634",[["24","\u06F2\u06F4 \u0645\u0627\u0647 \u062F\u0627\u0631\u0627\u06CC \u062F\u0627\u062F\u0647"],["0","\u0647\u0645\u0647\u0654 \u0645\u0627\u0647\u200C\u0647\u0627"]],"24",r=>{i=Number(r),s()},"calendar")),t,o("div",{class:"research-chart-legend"},...n.monthly.some(r=>Object.keys(r.source_counts??{}).length)?n.sources.map(r=>Bi(Un[r.source]??r.source,Dl[r.source]??"#5e977b")):[],n.monthly.some(r=>r.count>0&&!Object.keys(r.source_counts??{}).length)?Bi("\u0645\u062C\u0645\u0648\u0639 \u0628\u062F\u0648\u0646 \u062A\u0641\u06A9\u06CC\u06A9 \u0645\u0646\u0628\u0639",Dl.all):null),o("p",{class:"research-section-note"},"\u0641\u0642\u0637 \u0645\u0627\u0647\u200C\u0647\u0627\u06CC \u062F\u0627\u0631\u0627\u06CC \u0646\u0638\u0631 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061B \u0646\u0628\u0648\u062F \u062F\u0627\u062F\u0647\u060C \u0635\u0641\u0631 \u0648\u0627\u0642\u0639\u06CC\u0650 \u0633\u0631\u0648\u06CC\u0633 \u0646\u06CC\u0633\u062A. \u062A\u0631\u06A9\u06CC\u0628 \u0648 \u067E\u0648\u0634\u0634 \u0645\u0646\u0627\u0628\u0639 \u062F\u0631 \u0637\u0648\u0644 \u0632\u0645\u0627\u0646 \u06CC\u06A9\u0633\u0627\u0646 \u0646\u06CC\u0633\u062A\u061B \u0646\u0648\u0633\u0627\u0646 \u0628\u0647\u200C\u062A\u0646\u0647\u0627\u06CC\u06CC \u0639\u0644\u062A \u0631\u0627 \u0646\u0634\u0627\u0646 \u0646\u0645\u06CC\u200C\u062F\u0647\u062F. \u062A\u0627\u0631\u06CC\u062E\u200C\u0647\u0627\u06CC \u0645\u0628\u0647\u0645 \u0628\u06CC\u0646 \u062F\u0648 \u0645\u0627\u0647 \u0628\u0647 \u0645\u0627\u0647 \u0642\u0637\u0639\u06CC \u0646\u0633\u0628\u062A \u062F\u0627\u062F\u0647 \u0646\u0634\u062F\u0647\u200C\u0627\u0646\u062F.")),s(),e}function K_(n){let e={exact:"\u0645\u062D\u0627\u0633\u0628\u0647\u0654 \u06A9\u0644 \u0622\u0631\u0634\u06CC\u0648",pattern:"\u062A\u0637\u0628\u06CC\u0642 \u0639\u0628\u0627\u0631\u062A \u062F\u0631 \u0645\u062A\u0646",weighted_sample:"\u0628\u0631\u0622\u0648\u0631\u062F \u0648\u0632\u0646\u200C\u062F\u0627\u0631 \u0646\u0645\u0648\u0646\u0647"},t=n.unit==="percent"?bt(n.value):n.unit==="rating"?`${q.format(n.value)} \u0627\u0632 \u06F5`:q.format(n.value);return o("div",{class:`research-measure method-${n.method}`},o("div",{class:"research-measure-value"},o("strong",{},t),o("span",{},n.label)),o("small",{},e[n.method],n.denominator!==null?` \xB7 \u0645\u062E\u0631\u062C \u0645\u062D\u0627\u0633\u0628\u0647: ${q.format(n.denominator)}`:""),o("p",{},n.note))}function j_(n,e,t){return o("article",{class:`research-finding severity-${n.severity}`,id:`research-finding-${n.id}`},o("div",{class:"research-finding-heading"},o("span",{class:"research-finding-number"},q.format(t+1).padStart(2,"\u06F0")),o("span",{class:`research-severity severity-${n.severity}`},q_[n.severity])),o("h3",{},n.title),o("p",{class:"research-finding-summary"},n.summary),n.measure?K_(n.measure):o("p",{class:"method-note"},"\u06CC\u0627\u0641\u062A\u0647\u0654 \u06A9\u06CC\u0641\u06CC\u061B \u0628\u0631\u0627\u06CC \u0622\u0646 \u062F\u0631\u0635\u062F \u0634\u06CC\u0648\u0639 \u06A9\u0644 \u0627\u062F\u0639\u0627 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A."),Object.keys(n.source_counts).length?o("div",{class:"research-source-pills"},...Object.entries(n.source_counts).map(([i,s])=>o("span",{},Un[i]??i," \xB7 ",q.format(s)))):null,vu(n.evidence_ids,e),o("div",{class:"research-recommendation"},Ce("arrow",17),o("div",{},o("strong",{},"\u0627\u0642\u062F\u0627\u0645 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC"),o("p",{},n.action))))}function Q_(n){let e=n.report,t=e.methodology,i=t.analysis_method==="direct_assistant_reading",s=[];n.is_stale&&s.push(o("section",{class:"research-stale",role:"status"},Ce("help",22),o("div",{},o("strong",{},"\u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0622\u0631\u0634\u06CC\u0648 \u067E\u0633 \u0627\u0632 \u0627\u06CC\u0646 \u06AF\u0632\u0627\u0631\u0634 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F\u0647\u200C\u0627\u0646\u062F"),o("p",{},`\u0627\u06CC\u0646 \u06AF\u0632\u0627\u0631\u0634 \u0628\u0631 \u0645\u0628\u0646\u0627\u06CC ${q.format(e.input.count)} \u0646\u0638\u0631 \u062A\u0647\u06CC\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A\u061B \u0646\u0633\u062E\u0647\u0654 \u0641\u0639\u0644\u06CC ${q.format(n.current_input?.count??n.coverage.total)} \u0646\u0638\u0631 \u062F\u0627\u0631\u062F. \u0628\u0631\u0627\u06CC \u062A\u0635\u0645\u06CC\u0645\u200C\u06AF\u06CC\u0631\u06CC\u060C \u0646\u0633\u062E\u0647\u0654 \u062F\u0627\u062F\u0647 \u0648 \u0634\u0648\u0627\u0647\u062F \u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647 \u0631\u0627 \u062F\u0631 \u0646\u0638\u0631 \u0628\u06AF\u06CC\u0631\u06CC\u062F.`)))),s.push(o("section",{class:"research-hero"},o("div",{class:"research-hero-top"},o("span",{class:"research-label"},Ce("analysis",15),"\u067E\u0698\u0648\u0647\u0634 \u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC"),o("span",{},"\u0647\u0645\u0647\u0654 \u0632\u0645\u0627\u0646\u200C\u0647\u0627 \xB7 \u0647\u0645\u0647\u0654 \u0645\u0646\u0627\u0628\u0639 \u0627\u06CC\u0646 \u06AF\u0632\u0627\u0631\u0634")),o("h2",{},e.title),o("p",{},e.summary),o("div",{class:"research-hero-meta"},o("span",{},Ce("calendar",14),`\u062A\u0647\u06CC\u0647\u200C\u0634\u062F\u0647 \u062F\u0631 ${$t(e.generated_at)}`),o("span",{},Ce("quote",14),"\u0647\u0631 \u06CC\u0627\u0641\u062A\u0647 \u0628\u0627 \u0634\u0627\u0647\u062F \u0642\u0627\u0628\u0644 \u0628\u0631\u0631\u0633\u06CC")))),s.push(o("div",{class:"research-stats"},bs("\u06A9\u0644 \u0622\u0631\u0634\u06CC\u0648 \u0628\u0631\u0631\u0633\u06CC\u200C\u0634\u062F\u0647",q.format(e.input.count),"\u0645\u062D\u0627\u0633\u0628\u0627\u062A \u0622\u0645\u0627\u0631\u06CC \u0631\u0648\u06CC \u062A\u0645\u0627\u0645 \u0627\u06CC\u0646 \u0646\u0638\u0631\u0647\u0627"),bs("\u0645\u0646\u0627\u0628\u0639 \u0648\u0627\u0642\u0639\u06CC",q.format(e.sources.length),"\u062F\u0627\u0645\u0646\u0647\u0654 \u0632\u0645\u0627\u0646\u06CC \u0648 \u062F\u0633\u062A\u0631\u0633\u06CC \u0647\u0631 \u0645\u0646\u0628\u0639 \u0645\u062A\u0641\u0627\u0648\u062A \u0627\u0633\u062A"),i?bs("\u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0645\u062A\u0645\u0627\u06CC\u0632\u0650 \u062E\u0648\u0627\u0646\u062F\u0647\u200C\u0634\u062F\u0647",q.format(t.read_distinct_texts??0),"\u062E\u0648\u0627\u0646\u062F\u0646 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0645\u062A\u0646 \u06A9\u0627\u0645\u0644 \u062A\u0648\u0633\u0637 \u062F\u0633\u062A\u06CC\u0627\u0631 \u0648 \u0627\u06CC\u062C\u0646\u062A\u200C\u0647\u0627"):bs("\u062E\u0648\u0627\u0646\u0634 \u0639\u0645\u06CC\u0642 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC",q.format(t.ai_sample_reviewed),`\u0627\u0632 ${q.format(t.ai_sample_selected)} \u0646\u0638\u0631\u0650 \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647 \u0628\u0631\u0627\u06CC \u0646\u0645\u0648\u0646\u0647`),i?bs("\u0646\u0638\u0631\u0627\u062A \u062A\u062D\u062A \u067E\u0648\u0634\u0634 \u06AF\u0632\u0627\u0631\u0634",q.format(t.covered_review_ids??0),`\u0627\u0632 ${q.format(e.input.count)} \u0646\u0638\u0631\u0650 \u0646\u0633\u062E\u0647\u0654 \u06AF\u0632\u0627\u0631\u0634 \xB7 \u0645\u062A\u0646 \u06CC\u06A9\u0633\u0627\u0646\u060C \u062A\u062D\u0644\u06CC\u0644 \u0645\u0634\u062A\u0631\u06A9 \u062F\u0627\u0631\u062F`):bs("\u062A\u062D\u0644\u06CC\u0644 \u062A\u06A9\u200C\u0646\u0638\u0631\u0650 \u062B\u0628\u062A\u200C\u0634\u062F\u0647",q.format(n.coverage.ai),`\u0627\u0632 ${q.format(n.coverage.total)} \u0646\u0638\u0631 \u0641\u0639\u0644\u06CC \xB7 \u0645\u0633\u062A\u0642\u0644 \u0627\u0632 \u062E\u0648\u0627\u0646\u0634 \u067E\u0698\u0648\u0647\u0634\u06CC`))),e.executive_summary.length&&s.push(o("section",{class:"panel research-executive"},yt("\u0622\u0646\u0686\u0647 \u0628\u0631\u0627\u06CC \u062A\u0635\u0645\u06CC\u0645\u200C\u06AF\u06CC\u0631\u06CC \u0645\u0647\u0645 \u0627\u0633\u062A","\u062C\u0645\u0639\u200C\u0628\u0646\u062F\u06CC \u067E\u0698\u0648\u0647\u0634\u06CC \u0628\u0627 \u062A\u06A9\u06CC\u0647 \u0628\u0631 \u0622\u0645\u0627\u0631 \u0648 \u0645\u062A\u0646 \u0646\u0638\u0631\u0647\u0627"),o("ol",{},...e.executive_summary.map((h,u)=>o("li",{},o("span",{},q.format(u+1)),o("p",{},h)))))),s.push(o("section",{class:"research-sources-section"},o("div",{class:"research-section-heading"},o("div",{},o("span",{class:"eyebrow"},"\u062F\u0627\u0645\u0646\u0647 \u0648 \u062A\u0631\u06A9\u06CC\u0628 \u062F\u0627\u062F\u0647"),o("h2",{},"\u0647\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u060C \u0628\u062E\u0634\u06CC \u0645\u062A\u0641\u0627\u0648\u062A \u0627\u0632 \u062A\u062C\u0631\u0628\u0647")),o("p",{},"\u062A\u0639\u062F\u0627\u062F \u0628\u06CC\u0634\u062A\u0631\u060C \u0628\u0647\u200C\u062A\u0646\u0647\u0627\u06CC\u06CC \u0646\u0634\u0627\u0646\u0647\u0654 \u0631\u0636\u0627\u06CC\u062A \u06CC\u0627 \u06A9\u06CC\u0641\u06CC\u062A \u0628\u0627\u0644\u0627\u062A\u0631 \u0646\u06CC\u0633\u062A.")),o("div",{class:"research-sources"},...e.sources.map(Y_)),o("p",{class:"research-section-note"},"\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0648 \u0633\u0647\u0645 \u0627\u0645\u062A\u06CC\u0627\u0632 \u067E\u0627\u06CC\u06CC\u0646 \u0627\u0632 \u0627\u0645\u062A\u06CC\u0627\u0632\u0647\u0627\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u0645\u062D\u0627\u0633\u0628\u0647 \u0634\u062F\u0647\u200C\u0627\u0646\u062F\u061B \u0627\u0645\u062A\u06CC\u0627\u0632\u060C \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u062A\u062D\u0644\u06CC\u0644 \u0627\u062D\u0633\u0627\u0633 \u0645\u062A\u0646 \u0646\u06CC\u0633\u062A. \u0628\u0627\u0632\u0647\u0654 \u062F\u0633\u062A\u0631\u0633\u06CC \u0648 \u062A\u0631\u06A9\u06CC\u0628 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0647\u0631 \u0645\u0646\u0628\u0639 \u0628\u0631 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0627\u062B\u0631 \u0645\u06CC\u200C\u06AF\u0630\u0627\u0631\u062F.")));let r=Z_(e);r&&s.push(r);let a=J_(e);a&&s.push(a),e.findings.length&&s.push(o("section",{class:"research-findings-section"},o("div",{class:"research-section-heading"},o("div",{},o("span",{class:"eyebrow"},"\u0627\u0632 \u0627\u0644\u06AF\u0648 \u0628\u0647 \u0645\u0633\u0626\u0644\u0647"),o("h2",{},"\u06CC\u0627\u0641\u062A\u0647\u200C\u0647\u0627\u06CC \u0627\u0635\u0644\u06CC \u0648 \u0634\u0648\u0627\u0647\u062F")),o("p",{},"\u0631\u0648\u0634 \u0634\u0645\u0627\u0631\u0634 \u0647\u0631 \u06CC\u0627\u0641\u062A\u0647 \u062F\u0631 \u06A9\u0646\u0627\u0631 \u0622\u0646 \u0622\u0645\u062F\u0647 \u0627\u0633\u062A\u061B \u06CC\u06A9 \u0646\u0638\u0631 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u062F \u0628\u0647 \u0686\u0646\u062F \u0645\u0633\u0626\u0644\u0647 \u0627\u0634\u0627\u0631\u0647 \u06A9\u0646\u062F.")),o("div",{class:"research-findings"},...e.findings.map((h,u)=>j_(h,n,u))))),e.actions.length&&s.push(o("section",{class:"panel research-actions"},yt("\u0627\u0632 \u0628\u06CC\u0646\u0634 \u062A\u0627 \u0627\u0642\u062F\u0627\u0645","\u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u0647\u0627\u06CC \u0639\u0645\u0644\u06CC\u0627\u062A\u06CC\u061B \u0634\u0627\u062E\u0635\u200C\u0647\u0627 \u0647\u062F\u0641 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC\u200C\u0627\u0646\u062F \u0648 \u0646\u062A\u06CC\u062C\u0647\u0654 \u0627\u062C\u0631\u0627\u0634\u062F\u0647 \u0646\u06CC\u0633\u062A\u0646\u062F"),o("div",{class:"research-action-list"},...[...e.actions].sort((h,u)=>h.priority.localeCompare(u.priority)).map(h=>o("article",{class:"research-action"},o("span",{class:`research-priority priority-${h.priority}`,dir:"ltr"},h.priority),o("div",{class:"research-action-body"},o("h3",{},h.title),o("div",{class:"research-action-meta"},o("span",{},h.horizon),o("span",{},h.owner)),o("p",{},h.description),o("div",{class:"research-success-metric"},o("strong",{},"\u0645\u0639\u06CC\u0627\u0631 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC \u0645\u0648\u0641\u0642\u06CC\u062A"),o("p",{},h.success_metric)),h.finding_ids.length?o("div",{class:"research-action-links"},...h.finding_ids.map(u=>ge(e.findings.find(f=>f.id===u)?.title??"\u06CC\u0627\u0641\u062A\u0647\u0654 \u0645\u0631\u062A\u0628\u0637","text-button",()=>document.getElementById(`research-finding-${u}`)?.scrollIntoView({behavior:"smooth",block:"start"}),"quote"))):null)))))),e.opportunities.length&&s.push(o("section",{class:"research-opportunities-section"},o("div",{class:"research-section-heading"},o("div",{},o("span",{class:"eyebrow"},"\u0686\u06CC\u0632\u06CC \u06A9\u0647 \u0628\u0627\u06CC\u062F \u062D\u0641\u0638 \u0634\u0648\u062F"),o("h2",{},"\u0641\u0631\u0635\u062A\u200C\u0647\u0627 \u0648 \u062A\u062C\u0631\u0628\u0647\u200C\u0647\u0627\u06CC \u0645\u0648\u0641\u0642"))),o("div",{class:"research-opportunities"},...e.opportunities.map(h=>o("article",{class:"panel research-opportunity"},Ce("star",23),o("h3",{},h.title),o("p",{},h.body),vu(h.evidence_ids,n))))));let l=[...new Set([...t.limitations,...e.limitations])],c=o("details",{class:"panel research-methods"},o("summary",{},Ce("shield",21),o("div",{},o("strong",{},"\u0631\u0648\u0634 \u067E\u0698\u0648\u0647\u0634 \u0648 \u062D\u062F\u0648\u062F \u0646\u062A\u06CC\u062C\u0647"),o("small",{},"\u0686\u0647 \u0686\u06CC\u0632\u06CC \u062F\u0642\u06CC\u0642 \u0645\u062D\u0627\u0633\u0628\u0647 \u0634\u062F\u0647 \u0648 \u0686\u0647 \u0686\u06CC\u0632\u06CC \u062A\u0641\u0633\u06CC\u0631 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC \u0627\u0633\u062A")),Ce("down",18)),o("div",{class:"research-methods-body"},o("h3",{},"\u0645\u062D\u0627\u0633\u0628\u0627\u062A \u06A9\u0644 \u0622\u0631\u0634\u06CC\u0648"),o("ul",{},...t.corpus_methods.map(h=>o("li",{},h))),o("h3",{},i?"\u062E\u0648\u0627\u0646\u0634 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0645\u062A\u0646\u200C\u0647\u0627":"\u062E\u0648\u0627\u0646\u0634 \u0639\u0645\u06CC\u0642 \u0646\u0645\u0648\u0646\u0647"),o("p",{},t.sample_design),o("p",{},i?`\u062E\u0648\u0627\u0646\u0646\u062F\u0647: ${t.ai_reader}. ${q.format(t.read_distinct_texts??0)} \u0645\u062A\u0646 \u0645\u062A\u0645\u0627\u06CC\u0632\u060C ${q.format(t.covered_review_ids??0)} \u0646\u0638\u0631\u0650 \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0631\u0627 \u067E\u0648\u0634\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F. ${q.format(t.ai_sample_reviewed)} \u0645\u0648\u0631\u062F \u0627\u0632 ${q.format(t.ai_sample_selected)} \u0645\u0648\u0631\u062F\u0650 \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647 \u062C\u062F\u0627\u06AF\u0627\u0646\u0647 \u0628\u0631\u0627\u06CC \u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0628\u0627\u0632\u062E\u0648\u0627\u0646\u06CC \u0634\u062F\u0647\u200C\u0627\u0646\u062F\u061B \u0628\u0627\u0632\u062E\u0648\u0627\u0646\u06CC \u0628\u0647 \u067E\u0648\u0634\u0634 \u0627\u0636\u0627\u0641\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.`:`\u062E\u0648\u0627\u0646\u0646\u062F\u0647: ${t.ai_reader}. ${q.format(t.ai_sample_reviewed)} \u0646\u0638\u0631 \u0627\u0632 ${q.format(t.ai_sample_selected)} \u0646\u0645\u0648\u0646\u0647 \u062E\u0648\u0627\u0646\u062F\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A. \u062A\u062D\u0644\u06CC\u0644 \u062A\u06A9\u200C\u0646\u0638\u0631\u0650 \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u062F\u0631 \u0645\u062D\u06CC\u0637 \u0641\u0639\u0644\u06CC: ${q.format(n.coverage.ai)} \u0646\u0638\u0631.`),l.length?o("div",{class:"research-limitations"},o("h3",{},"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u0628\u0627\u06CC\u062F \u062F\u0631 \u062A\u0635\u0645\u06CC\u0645 \u0644\u062D\u0627\u0638 \u0634\u0648\u0646\u062F"),o("ul",{},...l.map(h=>o("li",{},h)))):null,o("details",{class:"research-provenance"},o("summary",{},"\u0634\u0646\u0627\u0633\u0647\u0654 \u0646\u0633\u062E\u0647\u0654 \u062F\u0627\u062F\u0647 \u0648 \u0631\u062F\u06AF\u06CC\u0631\u06CC \u06AF\u0632\u0627\u0631\u0634"),o("p",{},"\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A\u060C \u0645\u062D\u062A\u0648\u0627\u06CC \u0646\u0638\u0631 \u0648 \u062A\u0627\u0631\u06CC\u062E \u0645\u0646\u0628\u0639 \u0631\u0627 \u067E\u0648\u0634\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F. \u067E\u06CC\u0634\u0631\u0641\u062A \u0645\u062F\u0644 \u06CC\u0627 \u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u0627\u0646\u0633\u0627\u0646\u06CC \u0622\u0646 \u0631\u0627 \u0639\u0648\u0636 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F."),o("code",{dir:"ltr"},e.input.fingerprint),e.input.snapshot_id?o("p",{},"\u0634\u0646\u0627\u0633\u0647\u0654 snapshot: ",o("code",{dir:"ltr"},e.input.snapshot_id)):null,...Object.entries(e.input.source_hashes).map(([h,u])=>o("div",{class:"research-source-hash"},o("span",{},Un[h]??h),o("code",{dir:"ltr"},u))))));return s.push(c),s.push(o("footer",{class:"research-footer"},o("span",{},"\u0628\u0627\u0632\u062A\u0627\u0628 \xB7 \u06AF\u0632\u0627\u0631\u0634 \u0628\u0631 \u067E\u0627\u06CC\u0647\u0654 \u062F\u0627\u062F\u0647\u0654 \u0648\u0627\u0642\u0639\u06CC \u0648 \u0634\u0648\u0627\u0647\u062F \u0642\u0627\u0628\u0644 \u067E\u06CC\u06AF\u06CC\u0631\u06CC"),o("span",{},`\u0646\u0633\u062E\u0647\u0654 \u062F\u0627\u062F\u0647: ${e.id}`))),s}function ev(){let n=Se.overview,e=n.series,t=n.series_granularity==="month",i=e.reduce((s,r)=>!s||r.total>s.total?r:s,null);return o("div",{class:"timeline-analysis"},o("div",{class:"timeline-highlights"},o("article",{},o("span",{},t?"\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u062D\u062C\u0645 \u062F\u0631 \u06CC\u06A9 \u0645\u0627\u0647":"\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u062D\u062C\u0645 \u062F\u0631 \u06CC\u06A9 \u0631\u0648\u0632"),o("strong",{},i?q.format(i.total):"\u2014"),o("small",{},i?$t(i.date):"\u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u062F\u0631 \u0628\u0627\u0632\u0647 \u0646\u06CC\u0633\u062A")),o("article",{},o("span",{},t?"\u0645\u0627\u0647\u200C\u0647\u0627\u06CC \u062F\u0627\u0631\u0627\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F":"\u0631\u0648\u0632\u0647\u0627\u06CC \u062F\u0627\u0631\u0627\u06CC \u0628\u0627\u0632\u062E\u0648\u0631\u062F"),o("strong",{},q.format(e.filter(s=>s.total>0).length)),o("small",{},"\u062F\u0631 \u0628\u0627\u0632\u0647\u0654 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC")),o("article",{},o("span",{},"\u0633\u0647\u0645 \u0645\u0646\u0641\u06CC \u062F\u0631 \u06A9\u0644 \u0628\u0627\u0632\u0647"),o("strong",{},bt(fn(n.negative,n.semantic_total??n.total))),o("small",{},`${q.format(n.negative)} \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0645\u0646\u0641\u06CC`))),o("section",{class:"panel timeline-panel"},yt("\u0635\u062F\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC \u062F\u0631 \u0637\u0648\u0644 \u0632\u0645\u0627\u0646",t?"\u0645\u062D\u0648\u0631 \u0627\u0641\u0642\u06CC: \u0645\u0627\u0647 \u0634\u0645\u0633\u06CC \u062B\u0628\u062A \xB7 \u0645\u062D\u0648\u0631 \u0639\u0645\u0648\u062F\u06CC: \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F":"\u0645\u062D\u0648\u0631 \u0627\u0641\u0642\u06CC: \u0631\u0648\u0632 \u062B\u0628\u062A \xB7 \u0645\u062D\u0648\u0631 \u0639\u0645\u0648\u062F\u06CC: \u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0632\u062E\u0648\u0631\u062F",o("div",{class:"chart-legend"},...Ln.map(s=>Bi(rn[s],tn[s])))),uu(e),o("p",{class:"analytics-caption"},"\u0631\u0648\u0646\u062F \u0627\u0632 \u062A\u0627\u0631\u06CC\u062E \u062B\u0628\u062A\u200C\u0634\u062F\u0647\u0654 \u0647\u0631 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A. \u0646\u0645\u0627\u06CC\u0634 \u0647\u0645\u200C\u0632\u0645\u0627\u0646 \u062F\u0648 \u0631\u0648\u0646\u062F \u0628\u0647 \u0645\u0639\u0646\u06CC \u0648\u0627\u0628\u0633\u062A\u06AF\u06CC \u0639\u0644\u0651\u06CC \u0622\u0646\u200C\u0647\u0627 \u0646\u06CC\u0633\u062A."),lu(n)))}function Ms(n,e=""){if(!He)return;let t=document.getElementById("snapshot-loading");t||(t=o("div",{id:"snapshot-loading",class:"snapshot-loading",role:"status","aria-live":"polite"}),document.body.append(t)),t.hidden=!n,e&&(t.textContent=e)}function Bl(){return o("section",{class:"panel snapshot-readonly-panel"},Ce("shield",28),o("h2",{},"\u0646\u0645\u0627\u06CC\u0634 \u0622\u0631\u0634\u06CC\u0648 \u062B\u0627\u0628\u062A"),o("p",{},gi),ge("\u0628\u0631\u0631\u0633\u06CC \u0647\u0645\u0647\u0654 \u0646\u0638\u0631\u0647\u0627","primary",()=>ot("feedback"),"inbox"),ge("\u062E\u0648\u0627\u0646\u062F\u0646 \u06AF\u0632\u0627\u0631\u0634 \u062C\u0627\u0645\u0639","secondary",()=>ot("research"),"analysis"))}function yu(){fi("\u0646\u0633\u062E\u0647\u0654 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC",Bl())}function tv(){return o("div",{},o("section",{class:"panel snapshot-source-note"},o("h2",{},"\u0645\u0646\u0627\u0628\u0639 \u0647\u0645\u06CC\u0646 \u0646\u0633\u062E\u0647\u0654 \u0622\u0631\u0634\u06CC\u0648"),o("p",{},"\u062A\u0639\u062F\u0627\u062F\u0647\u0627 \u0627\u0632 \u0646\u0633\u062E\u0647\u0654 \u062B\u0627\u0628\u062A\u0650 \u0646\u0638\u0631\u0647\u0627\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647\u200C\u0627\u0646\u062F. \u0627\u06CC\u0646 \u0633\u0627\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A\u060C \u0648\u0631\u0648\u062F \u0641\u0627\u06CC\u0644 \u06CC\u0627 \u062A\u0646\u0638\u06CC\u0645 \u062D\u0633\u0627\u0628 \u0646\u062F\u0627\u0631\u062F\u061B \u067E\u0627\u06CC\u0627\u0646 \u062F\u0631\u06CC\u0627\u0641\u062A\u0650 \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0628\u0647 \u0645\u0639\u0646\u06CC \u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0647 \u062A\u0645\u0627\u0645 \u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u0654 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0646\u06CC\u0633\u062A.")),o("div",{class:"source-cards"},...Se.sources.filter(n=>n.total>0).map(n=>o("article",{class:"panel source-card"},o("div",{class:"source-card-top"},pn(n.id),qt("\u0622\u0631\u0634\u06CC\u0648 \u062B\u0627\u0628\u062A","neutral")),o("h2",{},n.name),o("p",{},n.description),o("div",{class:"source-meta"},o("div",{},o("span",{},"\u0646\u0638\u0631 \u0630\u062E\u06CC\u0631\u0647\u200C\u0634\u062F\u0647"),o("strong",{},q.format(n.total)))),ge("\u0628\u0631\u0631\u0633\u06CC \u0646\u0638\u0631\u0647\u0627\u06CC \u0627\u06CC\u0646 \u0645\u0646\u0628\u0639","secondary",()=>{ye.source=n.id,ye.days="all",ot("feedback")},"inbox")))))}He&&window.addEventListener("baztab:snapshot-progress",n=>{let e=n.detail;if(e.phase==="ready"||e.phase==="idle"){Ms(!1);return}Ms(!0,e.phase==="indexing"?"\u062F\u0631 \u062D\u0627\u0644 \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u062F\u0631 \u0645\u0631\u0648\u0631\u06AF\u0631\u061B \u062F\u0627\u062F\u0647\u200C\u0647\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u0646\u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u2026":`\u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0646\u0645\u0627\u06CC\u0647 \u0628\u0631\u0627\u06CC \u062C\u0633\u062A\u200C\u0648\u062C\u0648 \u0648 \u0641\u06CC\u0644\u062A\u0631 \xB7 ${q.format(e.loaded)} \u0627\u0632 ${q.format(e.total)} \u0646\u0638\u0631`)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
