import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-C-QokMri.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./ds-typography-f4OtFaRZ.js";import{t as o}from"./ds-spinner-DFGyX5y8.js";import{t as s}from"./ds-spinner-Bb32GvWS.js";import{n as c,t as l}from"./ds-button-v3-B2Eal--K.js";import{n as u,t as d}from"./ds-stack-CQLg5kNX.js";import{a as f,n as p,t as m}from"./ds-table-HBSOEEf3.js";import{i as h,n as g,o as _,t as ee}from"./cell-editors-BE4c-cSs.js";import{n as te,o as v,s as ne,t as re}from"./story-decorators-C6Fulxbs.js";import{n as ie,r as ae,t as y}from"./story-data-DvgUgizk.js";import{n as oe,t as se}from"./story-notes-data-BXEI53gn.js";import{n as ce,t as le}from"./ds-table-editable.stories.module-y64-J_LY.js";import{n as ue,r as de,t as b}from"./story-data-generator-D6qJ9M0L.js";var fe,pe,me;function he(){return(he=t((()=>{fe=e(r(),1),pe=fe.createContext(!1),me=()=>fe.useContext(pe),pe.Provider})))()}var ge,_e,ve;function ye(){return(ye=t((()=>{ge=e(r(),1),n(),_e=ge.createContext(void 0),ve=e=>{let t=ge.useContext(_e);if(e)return e;if(!t)throw Error(`No QueryClient set, use QueryClientProvider to set one`);return t}})))()}function be(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}var xe,Se,Ce;function we(){return(we=t((()=>{xe=e(r(),1),n(),Se=xe.createContext(be()),Ce=()=>xe.useContext(Se)})))()}var x;function S(){return(S=t((()=>{x=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}}})))()}var Te,Ee;function De(){return(De=t((()=>{S(),Te=class extends x{#e;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e();return window.addEventListener(`visibilitychange`,t,!1),()=>{window.removeEventListener(`visibilitychange`,t)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(e=>{typeof e==`boolean`?this.setFocused(e):this.onFocus()})}setFocused(e){this.#e!==e&&(this.#e=e,this.onFocus())}onFocus(){let e=this.isFocused();this.listeners.forEach(t=>{t(e)})}isFocused(){return typeof this.#e==`boolean`?this.#e:globalThis.document?.visibilityState!==`hidden`}},Ee=new Te})))()}function Oe(e){setTimeout(e,0)}var ke,Ae,C;function w(){return(w=t((()=>{ke={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:e=>clearInterval(e)},Ae=class{#e=ke;setTimeoutProvider(e){this.#e=e}setTimeout(e,t){return this.#e.setTimeout(e,t)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,t){return this.#e.setInterval(e,t)}clearInterval(e){this.#e.clearInterval(e)}},C=new Ae})))()}function T(){}function je(e,t){return typeof e==`function`?e(t):e}function Me(e){return typeof e==`number`&&e>=0&&e!==1/0}function Ne(e,t){return Math.max(e+(t||0)-Date.now(),0)}function E(e,t){return typeof e==`function`?e(t):e}function Pe(e,t){let{type:n=`all`,exact:r,fetchStatus:i,predicate:a,queryKey:o,stale:s}=e;if(o){if(r){if(t.queryHash!==Ie(o,t.options))return!1}else if(!O(t.queryKey,o))return!1}if(n!==`all`){let e=t.isActive();if(n===`active`&&!e||n===`inactive`&&e)return!1}return!(typeof s==`boolean`&&t.isStale()!==s||i&&i!==t.state.fetchStatus||a&&!a(t))}function Fe(e,t){let{exact:n,status:r,predicate:i,mutationKey:a}=e;if(a){if(!t.options.mutationKey)return!1;if(n){if(D(t.options.mutationKey)!==D(a))return!1}else if(!O(t.options.mutationKey,a))return!1}return!(r&&t.state.status!==r||i&&!i(t))}function Ie(e,t){return(t?.queryKeyHashFn||D)(e)}function D(e){return JSON.stringify(e,(e,t)=>Be(t)?Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}):t)}function O(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(e&&t&&typeof e==`object`&&typeof t==`object`){if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)&&Array.isArray(t)){if(t.length>e.length)return!1;for(let n=0;n<t.length;n++)if(!O(e[n],t[n]))return!1;return!0}let n=Object.keys(t);for(let r of n)if(!O(e[r],t[r]))return!1;return!0}return!1}function Le(e,t,n=0){if(e===t)return e;if(n>500)return t;let r=ze(e)&&ze(t);if(!r&&!(Be(e)&&Be(t)))return t;let i=(r?e:Object.keys(e)).length,a=r?t:Object.keys(t),o=a.length,s=r?Array(o):{},c=0;for(let l=0;l<o;l++){let o=r?l:a[l],u=e[o],d=t[o];if(u===d){s[o]=u,(r?l<i:Xe.call(e,o))&&c++;continue}if(u===null||d===null||typeof u!=`object`||typeof d!=`object`){s[o]=d;continue}let f=Le(u,d,n+1);s[o]=f,f===u&&c++}return i===o&&c===i?e:s}function Re(e,t){if(!t||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n of Object.keys(e))if(!Xe.call(t,n)||e[n]!==t[n])return!1;return!0}function ze(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function Be(e){if(!Ve(e))return!1;let t=Object.getPrototypeOf(e),n=t?.constructor;if(n===void 0)return!0;if(typeof n!=`function`)return!1;let r=n.prototype;return!(!Ve(r)||!r.hasOwnProperty(`isPrototypeOf`)||t!==Object.prototype)}function Ve(e){return Object.prototype.toString.call(e)===`[object Object]`}function He(e){return new Promise(t=>{C.setTimeout(t,e)})}function Ue(e,t,n){return typeof n.structuralSharing==`function`?n.structuralSharing(e,t):n.structuralSharing===!1?t:Le(e,t)}function We(e){return e}function Ge(e,t,n,r){let i=r?[t,...e]:[...e,t];return n&&i.length>n?r?i.slice(0,n):i.slice(-n):i}function Ke(e,t){return!e.queryFn&&t?.initialPromise?()=>t.initialPromise:!e.queryFn||e.queryFn===k?()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`)):e.queryFn}function qe(e,t){return typeof e==`function`?e(...t):!!e}function Je(e,t,n,r){let i=!1,a;return Object.defineProperties(e,{[A]:{value:r},signal:{enumerable:!0,get:()=>(a??=t(),i||(i=!0,a.aborted?n():a.addEventListener(`abort`,n,{once:!0})),a)}}),e}var Ye,Xe,k,A;function j(){return(j=t((()=>{w(),Ye=typeof window>`u`||`Deno`in globalThis,Xe=Object.prototype.hasOwnProperty,k=Symbol(),A=Symbol()})))()}var Ze,M;function N(){return(N=t((()=>{j(),Ze=()=>Ye,M=()=>Ze()})))()}function Qe(e){return{onFetch:(t,n)=>{let r=t.options,i=t.fetchOptions?.meta?.fetchMore?.direction,a=t.state.data?.pages||[],o=t.state.data?.pageParams||[],s={pages:[],pageParams:[]},c=0,l=async()=>{let n=!1,l=t,u=e=>{Je(e,()=>t.signal,()=>n=!0,l[A])},d=Ke(t.options,t.fetchOptions),f=async(e,r,i)=>{if(n)return Promise.reject(t.signal.reason);if(r==null&&e.pages.length)return Promise.resolve(e);let a=(()=>{let e={client:t.client,queryKey:t.queryKey,pageParam:r,direction:i?`backward`:`forward`,meta:t.options.meta};return u(e),e})(),o=await d(a),{maxPages:s}=t.options;return{pages:Ge(e.pages,o,s,i),pageParams:Ge(e.pageParams,r,s,i)}};if(i&&a.length){let e=i===`backward`,t=e?et:$e,n={pages:a,pageParams:o};s=await f(n,t(r,n),e)}else{let t=e??a.length;do{let e=c===0?o[0]===void 0?r.initialPageParam:o[0]:$e(r,s);if(c>0&&e==null)break;s=await f(s,e),c++}while(c<t)}return s};t.fetchFn=t.options.persister?()=>t.options.persister?.(l,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},n):l}}}function $e(e,{pages:t,pageParams:n}){let r=t.length-1;return t.length>0?e.getNextPageParam(t[r],t,n[r],n):void 0}function et(e,{pages:t,pageParams:n}){return t.length>0?e.getPreviousPageParam?.(t[0],t,n[0],n):void 0}function tt(e,t){return t?$e(e,t)!=null:!1}function nt(e,t){return!t||!e.getPreviousPageParam?!1:et(e,t)!=null}function rt(){return(rt=t((()=>{j()})))()}function it(){let e=[],t=0,n=e=>{e()},r=e=>{e()},i=at,a=r=>{t?e.push(r):i(()=>{n(r)})},o=()=>{let t=e;e=[],t.length&&i(()=>{r(()=>{t.forEach(e=>{n(e)})})})};return{batch:e=>{let n;t++;try{n=e()}finally{t--,t||o()}return n},batchCalls:e=>(...t)=>{a(()=>{e(...t)})},schedule:a,setNotifyFunction:e=>{n=e},setBatchNotifyFunction:e=>{r=e},setScheduler:e=>{i=e}}}var at,P;function F(){return(F=t((()=>{w(),at=Oe,P=it()})))()}var ot;function st(){return(st=t((()=>{N(),w(),j(),ot=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),Me(this.gcTime)&&(this.#e=C.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(M()?1/0:3e5))}clearGcTimeout(){this.#e!==void 0&&(C.clearTimeout(this.#e),this.#e=void 0)}}})))()}var ct,I;function lt(){return(lt=t((()=>{S(),ct=class extends x{#e=!0;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e(!0),n=()=>e(!1);return window.addEventListener(`online`,t,!1),window.addEventListener(`offline`,n,!1),()=>{window.removeEventListener(`online`,t),window.removeEventListener(`offline`,n)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(this.setOnline.bind(this))}setOnline(e){this.#e!==e&&(this.#e=e,this.listeners.forEach(t=>{t(e)}))}isOnline(){return this.#e}},I=new ct})))()}function ut(e){return Math.min(1e3*2**e,3e4)}function dt(e){return(e??`online`)!==`online`||I.isOnline()}function ft(e){let t=!1,n=0,r,i=`pending`,a,o,s=new Promise((e,t)=>{a=e,o=t});s.catch(T);let c=()=>i!==`pending`,l=t=>{if(!c()){let n=new L(t);h(n),e.onCancel?.(n)}},u=()=>{t=!0},d=()=>{t=!1},f=()=>Ee.isFocused()&&(e.networkMode===`always`||I.isOnline())&&e.canRun(),p=()=>dt(e.networkMode)&&e.canRun(),m=e=>{c()||(r?.(),i=`resolved`,a(e))},h=e=>{c()||(r?.(),i=`rejected`,o(e))},g=t=>new Promise(n=>{r=e=>{(c()||t())&&n(e)},e.onPause?.()}).then(()=>{r=void 0,c()||e.onContinue?.()}),_=()=>{if(c())return;let r,i=n===0?e.initialPromise:void 0;try{r=i??e.fn()}catch(e){r=Promise.reject(e)}Promise.resolve(r).then(m).catch(r=>{if(c())return;let i=e.retry??(M()?0:3),a=e.retryDelay??ut,o=typeof a==`function`?a(n,r):a,s=i===!0||typeof i==`number`&&n<i||typeof i==`function`&&i(n,r);t||!s?h(r):(n++,e.onFail?.(n,r),He(o).then(()=>c()||f()?void 0:g(f)).then(()=>{t?h(r):_()}))})};return{promise:s,status:()=>i,cancel:l,continue:()=>(r?.(),s),cancelRetry:u,continueRetry:d,canStart:p,start:()=>(p()?_():g(p).then(_),s)}}var L;function pt(){return(pt=t((()=>{N(),De(),lt(),j(),L=class extends Error{constructor(e){super(`CancelledError`),this.revert=e?.revert,this.silent=e?.silent}}})))()}function mt(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:dt(t.networkMode)?`fetching`:`paused`,...e===void 0&&{error:null,status:`pending`}}}function ht(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:`success`}}function gt(e){let t=typeof e.initialData==`function`?e.initialData():e.initialData,n=t!==void 0,r=n?typeof e.initialDataUpdatedAt==`function`?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:n?r??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?`success`:`pending`,fetchStatus:`idle`}}var _t;function vt(){return(vt=t((()=>{rt(),F(),st(),pt(),j(),_t=class extends ot{#e;#t;#n;#r;#i;#a;#o;#s;#c;constructor(e){super(),this.#c=!1,this.#s=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#i=e.client,this.#r=this.#i.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#t=gt(this.options),this.state=e.state??this.#t,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#a?.promise}setOptions(e){if(this.options={...this.#s,...e},e?._type&&(this.#e=e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=gt(this.options);e.data!==void 0&&(this.setState(ht(e.data,e.dataUpdatedAt)),this.#t=e)}}optionalRemove(){!this.observers.length&&this.state.fetchStatus===`idle`&&this.#r.remove(this)}setData(e,t){let n=Ue(this.state.data,e,this.options);return this.#u({data:n,type:`success`,dataUpdatedAt:t?.updatedAt,manual:t?.manual}),n}setState(e){this.#u({type:`setState`,state:e})}cancel(e){let t=this.#a?.promise;return this.#a?.cancel(e),t?t.then(T).catch(T):Promise.resolve()}destroy(){this.cancel({silent:!0}),super.destroy()}get resetState(){return this.#t}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>E(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===k||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.state.data!==void 0&&this.getObserversCount()>0&&this.observers.some(e=>E(e.options.staleTime,this)===`static`)}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e===`static`?!1:this.state.isInvalidated?!0:!Ne(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find(e=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find(e=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),this.#r.notify({type:`observerAdded`,query:this,observer:e}))}removeObserver(e){let t=this.observers.indexOf(e);t!==-1&&(this.observers.splice(t,1),this.observers.length||(this.#a&&(this.#c||this.state.fetchStatus===`paused`&&this.state.status===`pending`?this.#a.cancel({revert:!0}):this.#a.cancelRetry()),this.#l()),this.#r.notify({type:`observerRemoved`,query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||this.#u({type:`invalidate`})}async fetch(e,t){if(this.state.fetchStatus!==`idle`&&this.#a?.status()!==`rejected`){if(this.state.data!==void 0&&t?.cancelRefetch)this.cancel({silent:!0});else if(this.#a&&this.#o)return this.#a.continueRetry(),this.#o}if(e&&this.setOptions(e),!this.options.queryFn){let e=this.observers.find(e=>e.options.queryFn);e&&this.setOptions(e.options)}let n=new AbortController,r=e=>{Object.defineProperties(e,{[A]:{value:n.signal,enumerable:!0},signal:{enumerable:!0,get:()=>(this.#c=!0,n.signal)}})},i=()=>{let e=Ke(this.options,t),n=(()=>{let e={client:this.#i,queryKey:this.queryKey,meta:this.meta};return r(e),e})();return this.#c=!1,this.options.persister?this.options.persister(e,n,this):e(n)},a=(()=>{let e={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:i};return r(e),e})();(this.#e===`infinite`?Qe(this.options.pages):this.options.behavior)?.onFetch(a,this),this.#n=this.state,(this.state.fetchStatus===`idle`||this.state.fetchMeta!==a.fetchOptions?.meta)&&this.#u({type:`fetch`,meta:a.fetchOptions?.meta});let o=this.#a=ft({initialPromise:t?.initialPromise,fn:a.fetchFn,onCancel:e=>{e instanceof L&&e.revert&&this.setState({...this.#n,fetchStatus:`idle`}),n.abort()},onFail:(e,t)=>{this.#u({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#u({type:`pause`})},onContinue:()=>{this.#u({type:`continue`})},retry:a.options.retry,retryDelay:a.options.retryDelay,networkMode:a.options.networkMode,canRun:()=>!0}),s=(async()=>{try{let e=await o.promise;if(e===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(e),this.#r.config.onSuccess?.(e,this),this.#r.config.onSettled?.(e,this.state.error,this),e}catch(e){if(e instanceof L){if(e.silent){if(this.#a!==o&&this.#o)return this.#o;throw e}if(e.revert){if(this.state.data===void 0)throw e;return this.state.data}}throw this.#u({type:`error`,error:e}),this.#r.config.onError?.(e,this),this.#r.config.onSettled?.(this.state.data,e,this),e}finally{this.#a===o&&(this.#a=void 0,this.#o=void 0),this.#l()}})();return this.#o=s,o.start(),s}#l(){this.#r.get(this.queryHash)===this&&this.scheduleGc()}#u(e){let t=t=>{switch(e.type){case`failed`:return{...t,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case`pause`:return{...t,fetchStatus:`paused`};case`continue`:return{...t,fetchStatus:`fetching`};case`fetch`:return{...t,...mt(t.data,this.options),fetchMeta:e.meta??null};case`success`:{let n={...t,...ht(e.data,e.dataUpdatedAt),dataUpdateCount:t.dataUpdateCount+1,...!e.manual&&{fetchStatus:`idle`,fetchFailureCount:0,fetchFailureReason:null}};return this.#n=e.manual?n:void 0,n}case`error`:{let n=e.error;return{...t,error:n,errorUpdateCount:t.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:t.fetchFailureCount+1,fetchFailureReason:n,fetchStatus:`idle`,status:`error`,isInvalidated:!0}}case`invalidate`:return{...t,isInvalidated:!0};case`setState`:return{...t,...e.state}}};this.state=t(this.state),P.batch(()=>{this.observers.slice().forEach(e=>{e.onQueryUpdate()}),this.#r.notify({query:this,type:`updated`,action:e})})}}})))()}function yt(e,t){return E(t.enabled,e)!==!1&&e.state.data===void 0&&(e.state.status!==`error`||E(t.retryOnMount,e)!==!1)}function bt(e,t){return yt(e,t)||e.state.data!==void 0&&xt(e,t,t.refetchOnMount)}function xt(e,t,n){if(E(t.enabled,e)!==!1&&E(t.staleTime,e)!==`static`){let r=E(n,e);return r===`always`||r!==!1&&Ct(e,t)}return!1}function St(e,t,n,r){return(e!==t||E(r.enabled,e)===!1)&&(!n.suspense||e.state.status!==`error`)&&Ct(e,n)}function Ct(e,t){return E(t.enabled,e)!==!1&&e.isStaleByTime(E(t.staleTime,e))}var wt;function Tt(){return(Tt=t((()=>{N(),De(),F(),vt(),S(),w(),j(),wt=class extends x{#e;#t=void 0;#n=void 0;#r=void 0;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p=new Set;constructor(e,t){super(),this.options=t,this.#e=e,this.#a=null,this.bindMethods(),this.setOptions(t)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(this.#t.addObserver(this),bt(this.#t,this.options)?this.#m():this.updateResult(),this.#y())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return xt(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return xt(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#b(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,n=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=`boolean`&&typeof this.options.enabled!=`function`&&typeof E(this.options.enabled,this.#t)!=`boolean`)throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);this.#S(),this.#t.setOptions(this.options),t._defaulted&&!Re(this.options,t)&&this.#e.getQueryCache().notify({type:`observerOptionsUpdated`,query:this.#t,observer:this});let r=this.hasListeners();r&&St(this.#t,n,this.options,t)&&this.#m(),this.updateResult(),r&&(this.#t!==n||E(this.options.enabled,this.#t)!==E(t.enabled,this.#t)||E(this.options.staleTime,this.#t)!==E(t.staleTime,this.#t))&&this.#g();let i=this.#_();r&&(this.#t!==n||E(this.options.enabled,this.#t)!==E(t.enabled,this.#t)||i!==this.#f)&&this.#v(i)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),n=this.createResult(t,e);return Re(this.getCurrentResult(),n)||(this.#r=n,this.#i=e),n}getCurrentResult(){return this.#r}trackResult(e,t){return new Proxy(e,{get:(e,n)=>(this.trackProp(n),t?.(n),Reflect.get(e,n))})}trackProp(e){this.#p.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),n=this.#e.getQueryCache().build(this.#e,t),r=()=>{},i,a=new Promise(e=>{i=e,r=this.#e.getQueryCache().subscribe(i=>{i.type===`updated`&&i.query.queryHash===n.queryHash&&n.state.data!==void 0&&(r(),e(this.createResult(n,t)))})});return Promise.race([n.fetch(t).then(()=>{let e=this.createResult(n,t);return i?.(e),e}).finally(()=>{r()}),a])}fetch(e){return this.#m({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#r))}#m(e){this.#S();let t=this.#t.fetch(this.options,e);return e?.throwOnError||(t=t.catch(T)),t}#h(e){return!M()&&E(this.options.enabled,this.#t)!==!1&&Me(e)}#g(){this.#b();let e=E(this.options.staleTime,this.#t);if(this.#r.isStale||!this.#h(e))return;let t=Ne(this.#r.dataUpdatedAt,e)+1;this.#u=C.setTimeout(()=>{this.#r.isStale||this.updateResult()},t)}#_(){return E(this.options.refetchInterval,this.#t)??!1}#v(e){this.#x(),this.#f=e,this.#f!==0&&this.#h(this.#f)&&(this.#d=C.setInterval(()=>{(this.options.refetchIntervalInBackground||Ee.isFocused())&&this.#m()},this.#f))}#y(){this.#g(),this.#v(this.#_())}#b(){this.#u!==void 0&&(C.clearTimeout(this.#u),this.#u=void 0)}#x(){this.#d!==void 0&&(C.clearInterval(this.#d),this.#d=void 0)}createResult(e,t){let n=this.#t,r=this.options,i=this.#r,a=this.#i,o=e===n?this.#n:e.state,{state:s}=e,c={...s},l=!1,u;if(t._optimisticResults){let i=this.hasListeners(),a=!i&&bt(e,t),o=i&&St(e,n,t,r);(a||o)&&(c={...c,...mt(s.data,e.options)}),t._optimisticResults===`isRestoring`&&(c.fetchStatus=`idle`)}let{error:d,errorUpdatedAt:f,status:p}=c;u=c.data;let m=!1;if(t.placeholderData!==void 0&&u===void 0&&p===`pending`){let e,n=i?.isPlaceholderData&&t.placeholderData===a?.placeholderData;n?(e=i.data,m=!0):e=typeof t.placeholderData==`function`?t.placeholderData(this.#l?.state.data,this.#l):t.placeholderData,(n||e!==void 0)&&(p=`success`,u=Ue(t.select&&!m?this.#s:i?.data,e,t),l=!0)}if(t.select&&u!==void 0&&!m){if(u===this.#s&&t.select===this.#o)u=this.#c;else try{this.#o=t.select,this.#s=u,u=t.select(u),u=Ue(i?.data,u,t),this.#c=u,this.#a=null}catch(e){this.#a=e}}else u===void 0&&(this.#s=void 0,this.#a=null);this.#a&&(d=this.#a,u=this.#c,f=i?.error===d?i.errorUpdatedAt:Date.now(),p=`error`,l=!1);let h=c.fetchStatus===`fetching`,g=p===`pending`,_=p===`error`,ee=g&&h,te=u!==void 0;return{status:p,fetchStatus:c.fetchStatus,isPending:g,isSuccess:p===`success`,isError:_,isInitialLoading:ee,isLoading:ee,data:u,dataUpdatedAt:c.dataUpdatedAt,error:d,errorUpdatedAt:f,failureCount:c.fetchFailureCount,failureReason:c.fetchFailureReason,errorUpdateCount:c.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:c.dataUpdateCount>o.dataUpdateCount||c.errorUpdateCount>o.errorUpdateCount,isFetching:h,isRefetching:h&&!g,isLoadingError:_&&!te,isPaused:c.fetchStatus===`paused`,isPlaceholderData:l,isRefetchError:_&&te,isStale:Ct(e,t),refetch:this.refetch,isEnabled:E(t.enabled,e)!==!1}}updateResult(){let e=this.#r,t=this.createResult(this.#t,this.options);if(this.#i=this.options,this.#t.state.data!==void 0&&(this.#l=this.#t),Re(t,e))return;this.#r=t;let n=(()=>{if(!e)return!0;let{notifyOnChangeProps:t}=this.options,n=typeof t==`function`?t():t;if(n===`all`||!n&&!this.#p.size||this.options.throwOnError&&this.#r.error!==e.error)return!0;for(let t of n??this.#p)if(this.#r[t]!==e[t])return!0;return!1})();P.batch(()=>{n&&this.listeners.forEach(e=>{e(this.#r)}),this.#e.getQueryCache().notify({query:this.#t,type:`observerResultsUpdated`})})}#S(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;this.#t=e,this.#n=e.state,this.hasListeners()&&(t?.removeObserver(this),e.addObserver(this))}onQueryUpdate(){this.updateResult(),this.hasListeners()&&this.#y()}}})))()}var Et;function Dt(){return(Dt=t((()=>{rt(),Tt(),Et=class extends wt{constructor(e,t){super(e,t)}bindMethods(){super.bindMethods(),this.fetchNextPage=this.fetchNextPage.bind(this),this.fetchPreviousPage=this.fetchPreviousPage.bind(this)}setOptions(e){e._type=`infinite`,super.setOptions(e)}getOptimisticResult(e){return e._type=`infinite`,super.getOptimisticResult(e)}fetchNextPage(e){return this.fetch({...e,meta:{fetchMore:{direction:`forward`}}})}fetchPreviousPage(e){return this.fetch({...e,meta:{fetchMore:{direction:`backward`}}})}createResult(e,t){let{state:n}=e,r=super.createResult(e,t),{isFetching:i,isRefetching:a,isError:o,isRefetchError:s}=r,c=n.fetchMeta?.fetchMore?.direction,l=o&&c===`forward`,u=i&&c===`forward`,d=o&&c===`backward`,f=i&&c===`backward`;return{...r,fetchNextPage:this.fetchNextPage,fetchPreviousPage:this.fetchPreviousPage,hasNextPage:tt(t,n.data),hasPreviousPage:nt(t,n.data),isFetchNextPageError:l,isFetchingNextPage:u,isFetchPreviousPageError:d,isFetchingPreviousPage:f,isRefetchError:s&&!l&&!d,isRefetching:a&&!u&&!f}}}})))()}function Ot(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:`idle`,variables:void 0,submittedAt:0}}var kt;function At(){return(At=t((()=>{F(),st(),pt(),kt=class extends ot{#e;#t;#n;#r;constructor(e){super(),this.#e=e.client,this.mutationId=e.mutationId,this.#n=e.mutationCache,this.#t=[],this.state=e.state||Ot(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){this.#t.includes(e)||(this.#t.push(e),this.clearGcTimeout(),this.#n.notify({type:`observerAdded`,mutation:this,observer:e}))}removeObserver(e){this.#t=this.#t.filter(t=>t!==e),this.#n.has(this)&&this.scheduleGc(),this.#n.notify({type:`observerRemoved`,mutation:this,observer:e})}optionalRemove(){this.#t.length||(this.state.status===`pending`?this.scheduleGc():this.#n.remove(this))}continue(){return this.#r?.continue()??(this.state.status===`pending`?this.execute(this.state.variables):Promise.resolve())}async execute(e){let t=()=>{this.#i({type:`continue`})},n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey},r=this.#r=ft({fn:()=>this.options.mutationFn?this.options.mutationFn(e,n):Promise.reject(Error(`No mutationFn found`)),onFail:(e,t)=>{this.#i({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#i({type:`pause`})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)}),i=this.state.status===`pending`,a=!r.canStart();try{if(i)t();else{this.#i({type:`pending`,variables:e,isPaused:a}),this.#n.config.onMutate&&await this.#n.config.onMutate(e,this,n);let t=await this.options.onMutate?.(e,n);t!==this.state.context&&this.#i({type:`pending`,context:t,variables:e,isPaused:a})}this.state.isPaused&&r.canStart()&&t();let o=await r.start();return await this.#n.config.onSuccess?.(o,e,this.state.context,this,n),await this.options.onSuccess?.(o,e,this.state.context,n),await this.#n.config.onSettled?.(o,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(o,null,e,this.state.context,n),this.#i({type:`success`,data:o}),o}catch(t){try{await this.#n.config.onError?.(t,e,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onError?.(t,e,this.state.context,n)}catch(e){Promise.reject(e)}try{await this.#n.config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onSettled?.(void 0,t,e,this.state.context,n)}catch(e){Promise.reject(e)}throw this.#i({type:`error`,error:t}),t}finally{this.#r===r&&(this.#r=void 0),this.#n.runNext(this)}}#i(e){let t=t=>{switch(e.type){case`failed`:return{...t,failureCount:e.failureCount,failureReason:e.error};case`pause`:return{...t,isPaused:!0};case`continue`:return{...t,isPaused:!1};case`pending`:return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:`pending`,variables:e.variables,submittedAt:Date.now()};case`success`:return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:`success`,isPaused:!1};case`error`:return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:`error`}}};this.state=t(this.state),P.batch(()=>{this.#t.forEach(t=>{t.onMutationUpdate(e)}),this.#n.notify({mutation:this,type:`updated`,action:e})})}}})))()}function R(e){return e.options.scope?.id}var jt;function Mt(){return(Mt=t((()=>{At(),F(),S(),j(),jt=class extends x{#e;#t;#n;constructor(e={}){super(),this.config=e,this.#e=new Set,this.#t=new Map,this.#n=0}build(e,t,n){let r=new kt({client:e,mutationCache:this,mutationId:++this.#n,options:e.defaultMutationOptions(t),state:n});return this.add(r),r}add(e){this.#e.add(e);let t=R(e);if(typeof t==`string`){let n=this.#t.get(t);n?n.push(e):this.#t.set(t,[e])}this.notify({type:`added`,mutation:e})}remove(e){if(this.#e.delete(e)){e.destroy();let t=R(e);if(typeof t==`string`){let n=this.#t.get(t);if(n){if(n.length>1){let t=n.indexOf(e);t!==-1&&n.splice(t,1)}else n[0]===e&&this.#t.delete(t)}}}this.notify({type:`removed`,mutation:e})}has(e){return this.#e.has(e)}canRun(e){let t=R(e);if(typeof t==`string`){let n=this.#t.get(t)?.find(e=>e.state.status===`pending`);return!n||n===e}return!0}runNext(e){let t=R(e);return typeof t==`string`?(this.#t.get(t)?.find(t=>t!==e&&t.state.isPaused))?.continue()??Promise.resolve():Promise.resolve()}clear(){P.batch(()=>{let e=this.getAll();this.#e.clear(),this.#t.clear(),e.forEach(e=>e.destroy()),e.forEach(e=>{this.notify({type:`removed`,mutation:e})})})}getAll(){return Array.from(this.#e)}find(e){let t={exact:!0,...e};return this.getAll().find(e=>Fe(t,e))}findAll(e={}){return this.getAll().filter(t=>Fe(e,t))}notify(e){P.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter(e=>e.state.isPaused);return P.batch(()=>Promise.all(e.map(e=>e.continue().catch(T))))}}})))()}var Nt;function Pt(){return(Pt=t((()=>{F(),vt(),S(),j(),Nt=class extends x{#e;constructor(e={}){super(),this.config=e,this.#e=new Map}build(e,t,n){let r=t.queryKey,i=t.queryHash??Ie(r,t),a=this.get(i);return a||(a=new _t({client:e,queryKey:r,queryHash:i,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(r)}),this.add(a)),a}add(e){this.#e.has(e.queryHash)||(this.#e.set(e.queryHash,e),this.notify({type:`added`,query:e}))}remove(e){this.#e.get(e.queryHash)===e&&(e.destroy(),this.#e.delete(e.queryHash),this.notify({type:`removed`,query:e}))}clear(){P.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find(e=>Pe(t,e))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter(t=>Pe(e,t)):t}notify(e){P.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){P.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){P.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}}})))()}var Ft;function It(){return(It=t((()=>{De(),Mt(),F(),lt(),Pt(),j(),Ft=class{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e={}){this.#e=e.queryCache||new Nt,this.#t=e.mutationCache||new jt,this.#n=e.defaultOptions||{},this.#r=new Map,this.#i=new Map,this.#a=0}mount(){this.#a++,this.#a===1&&(this.#o=Ee.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onFocus())}),this.#s=I.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onOnline())}))}unmount(){this.#a--,this.#a===0&&(this.#o?.(),this.#o=void 0,this.#s?.(),this.#s=void 0)}isFetching(e){return this.#e.findAll({...e,fetchStatus:`fetching`}).length}isMutating(e){return this.#t.findAll({...e,status:`pending`}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),n=this.#e.build(this,t),r=n.state.data;return r===void 0?this.fetchQuery(e):(e.revalidateIfStale&&n.isStaleByTime(E(t.staleTime,n))&&this.prefetchQuery(t),Promise.resolve(r))}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,n){let r=this.defaultQueryOptions({queryKey:e}),i=je(t,this.#e.get(r.queryHash)?.state.data);if(i!==void 0)return this.#e.build(this,r).setData(i,{...n,manual:!0})}setQueriesData(e,t,n){return P.batch(()=>this.#e.findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,n)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state}removeQueries(e){let t=this.#e;P.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){let n=this.#e;return P.batch(()=>{let r=n.findAll(e),i=new Set(r);return r.forEach(e=>{e.reset()}),this.refetchQueries({type:`active`,predicate:e=>i.has(e)},t)})}cancelQueries(e,t={}){let n={revert:!0,...t},r=P.batch(()=>this.#e.findAll(e).map(e=>e.cancel(n)));return Promise.all(r).then(T).catch(T)}invalidateQueries(e,t={}){return P.batch(()=>(this.#e.findAll(e).forEach(e=>{e.invalidate()}),e?.refetchType===`none`?Promise.resolve():this.refetchQueries({...e,type:e?.refetchType??e?.type??`active`},t)))}refetchQueries(e,t={}){let n={...t,cancelRefetch:t.cancelRefetch??!0},r=P.batch(()=>this.#e.findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,n),r=e.state.fetchStatus===`paused`;return(!n.throwOnError||r)&&(t=t.catch(T)),r?Promise.resolve():t}));return Promise.all(r).then(T)}async query(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t),r=n.isStaleByTime(E(t.staleTime,n))?await n.fetch(t):n.state.data,i=t.select;return i?i(r):r}fetchQuery(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t);return n.isStaleByTime(E(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(T).catch(T)}infiniteQuery(e){return e._type=`infinite`,this.query(e)}fetchInfiniteQuery(e){return e._type=`infinite`,this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(T).catch(T)}ensureInfiniteQueryData(e){return e._type=`infinite`,this.ensureQueryData(e)}resumePausedMutations(){return I.isOnline()?this.#t.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#n}setDefaultOptions(e){this.#n=e}setQueryDefaults(e,t){this.#r.set(D(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#r.values()],n={};return t.forEach(t=>{O(e,t.queryKey)&&Object.assign(n,t.defaultOptions)}),n}setMutationDefaults(e,t){this.#i.set(D(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#i.values()],n={};return t.forEach(t=>{O(e,t.mutationKey)&&Object.assign(n,t.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#n.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||=Ie(t.queryKey,t),t.refetchOnReconnect===void 0&&(t.refetchOnReconnect=t.networkMode!==`always`),t.throwOnError===void 0&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode=`offlineFirst`),t.queryFn===k&&(t.enabled=!1),t}defaultMutationOptions(e){return e?._defaulted?e:{...this.#n.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}}})))()}var Lt,Rt,zt,Bt;function Vt(){return(Vt=t((()=>{j(),Lt=e(r(),1),Rt=(e,t,n)=>{let r=n?.state.status===`error`&&typeof e.throwOnError==`function`?qe(e.throwOnError,[n.state.error,n]):e.throwOnError;(e.suspense||r)&&(t.isReset()||(e.retryOnMount=!1))},zt=e=>{Lt.useEffect(()=>{e.clearReset()},[e])},Bt=({result:e,errorResetBoundary:t,throwOnError:n,query:r,suspense:i})=>e.isError&&!t.isReset()&&!e.isFetching&&r&&(i&&e.data===void 0||qe(n,[e.error,r]))})))()}var Ht,Ut,Wt;function Gt(){return(Gt=t((()=>{Ht=e=>{if(e.suspense){let t=1e3,n=e=>e===`static`?e:Math.max(e??t,t),r=e.staleTime;e.staleTime=typeof r==`function`?(...e)=>n(r(...e)):n(r),typeof e.gcTime==`number`&&(e.gcTime=Math.max(e.gcTime,t))}},Ut=(e,t)=>e?.suspense&&t.isPending,Wt=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()})})))()}function Kt(e,t,n){let r=me(),i=Ce(),a=ve(n),o=a.defaultQueryOptions(e),s=a.getQueryCache().get(o.queryHash),c=e.subscribed!==!1;o._optimisticResults=r?`isRestoring`:c?`optimistic`:void 0,Ht(o),Rt(o,i,s),zt(i);let[l]=z.useState(()=>new t(a,o)),u=l.getOptimisticResult(o);z.useEffect(()=>{l.setOptions(o)},[o,l]);let d=!r&&c;if(z.useSyncExternalStore(z.useCallback(e=>{let t=d?l.subscribe(P.batchCalls(e)):T;return l.updateResult(),t},[l,d]),()=>l.getCurrentResult(),()=>l.getCurrentResult()),Ut(o,u))throw Wt(o,l,i);if(Bt({result:u,errorResetBoundary:i,throwOnError:o.throwOnError,query:s,suspense:o.suspense}))throw u.error;return o.notifyOnChangeProps?u:l.trackResult(u)}var z;function qt(){return(qt=t((()=>{he(),ye(),we(),Vt(),Gt(),j(),F(),z=e(r(),1)})))()}function Jt(e,t){return Kt(e,Et,t)}function Yt(){return(Yt=t((()=>{qt(),Dt()})))()}var B,V,H,Xt,Zt,Qt,U,W,G,K,$t,en,q,tn,nn,J,rn,Y,X,Z,Q,an,$,on;function sn(){return(sn=t((()=>{B=r(),j(),It(),Yt(),p(),ee(),s(),u(),c(),a(),ue(),ne(),ce(),ae(),te(),f(),oe(),V=n(),{fn:H}=__STORYBOOK_MODULE_TEST__,Xt={title:`Components/Table/Virtualized`,tags:[`visual`],component:m,parameters:{layout:`fullscreen`,chromatic:{delay:2e3}},args:{columns:y,data:[],stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:H()},decorators:[e=>re(()=>(0,V.jsx)(`div`,{className:v.virtualizedStoryHeight,children:(0,V.jsx)(e,{})}))]},Zt=new Ft({defaultOptions:{queries:{staleTime:3e5,gcTime:6e5,refetchOnWindowFocus:!1}}}),Qt=async(e,t,n,r)=>de(()=>b(e,t,n,r)),U={args:{virtualized:!0,data:[]}},W={name:`Virtualized Selectable Table`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,B.useState)([]),{data:r,fetchNextPage:a,isFetching:s,isLoading:c}=Jt({queryKey:[`people`,t],queryFn:async({pageParam:e})=>{let n=e*10;return await Qt(n,10,t)},initialPageParam:0,getNextPageParam:(e,t)=>t.length,placeholderData:We},Zt),l=(0,B.useMemo)(()=>r?.pages.flatMap(e=>e.data)??[],[r]),u=r?.pages[0]?.meta.totalRowCount??0,f=l.length<u;return(0,V.jsxs)(`div`,{className:v.virtualizedTableWrapper,children:[(0,V.jsx)(m,{...e,data:l,onSortingChange:n,virtualized:!0,infiniteScroll:{hasMore:f,isLoadingMore:s,onLoadMore:a}}),c&&(0,V.jsx)(`div`,{className:v.loadingOverlay,children:(0,V.jsxs)(d,{direction:`column`,gap:8,alignItems:`center`,children:[(0,V.jsx)(o,{size:`small`}),(0,V.jsx)(i,{variant:`body-sm-reg`,color:`secondary`,children:`Loading data...`})]})})]})},args:{selectable:!0,columns:y.map(e=>`accessorKey`in e&&e.accessorKey===`age`?{...e,size:100}:e),onScroll:H()}},G={name:`Virtualized Expandable Table`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,B.useState)([]),{data:r,fetchNextPage:a,isFetching:s,isLoading:c}=Jt({queryKey:[`people-expandable`,t],queryFn:async({pageParam:e})=>{let n=e*10;return await Qt(n,10,t)},initialPageParam:0,getNextPageParam:(e,t)=>t.length,placeholderData:We},Zt),l=(0,B.useMemo)(()=>r?.pages.flatMap(e=>e.data)??[],[r]),u=r?.pages[0]?.meta.totalRowCount??0,f=l.length<u;return(0,V.jsxs)(`div`,{className:v.virtualizedTableWrapper,children:[(0,V.jsx)(m,{...e,data:l,onSortingChange:n,virtualized:!0,expandable:!0,infiniteScroll:{hasMore:f,isLoadingMore:s,onLoadMore:a},renderExpandedRow:e=>(0,V.jsxs)(d,{direction:`column`,gap:8,children:[(0,V.jsxs)(d,{direction:`column`,gap:4,children:[(0,V.jsxs)(i,{variant:`heading4`,children:[`Expanded Details for `,e.firstName]}),(0,V.jsxs)(i,{variant:`body-sm-reg`,children:[`ID: `,e.id]}),(0,V.jsxs)(i,{variant:`body-sm-reg`,children:[`Full Name: `,e.firstName,` `,e.lastName]}),(0,V.jsxs)(i,{variant:`body-sm-reg`,children:[`Status: `,e.status]})]}),(0,V.jsx)(m,{columns:[{accessorKey:`id`,header:`ID`},{accessorKey:`firstName`,header:`First Name`},{accessorKey:`lastName`,header:`Last Name`}],data:ie.slice(0,3)})]})}),c&&(0,V.jsx)(`div`,{className:v.loadingOverlay,children:(0,V.jsxs)(d,{direction:`column`,gap:8,alignItems:`center`,children:[(0,V.jsx)(o,{size:`small`}),(0,V.jsx)(i,{variant:`body-sm-reg`,color:`secondary`,children:`Loading data...`})]})})]})},args:{columns:y.map(e=>`accessorKey`in e&&e.accessorKey===`age`?{...e,size:100}:e),onScroll:H()}},K={name:`Virtualized Infinite Scroll`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,B.useState)([]),{data:r,fetchNextPage:i,isFetching:a}=Jt({queryKey:[`people-autofill`,t],queryFn:async({pageParam:e})=>{let n=e*5;return await Qt(n,5,t,60)},initialPageParam:0,getNextPageParam:(e,t)=>t.length,placeholderData:We},Zt),o=(0,B.useMemo)(()=>r?.pages.flatMap(e=>e.data)??[],[r]),s=r?.pages[0]?.meta.totalRowCount??60,c=o.length<s;return(0,V.jsx)(`div`,{className:v.virtualizedTableWrapper,children:(0,V.jsx)(m,{...e,data:o,onSortingChange:n,virtualized:!0,infiniteScroll:{hasMore:c,isLoadingMore:a,onLoadMore:i}})})}},$t=[{label:`Single`,value:`single`},{label:`Relationship`,value:`relationship`},{label:`Complicated`,value:`complicated`}],en={single:`Single`,relationship:`Relationship`,complicated:`Complicated`},q=1e3,tn=(e,t,n,r)=>e.map(e=>e.id===t?{...e,[n]:r}:e),nn=(e,t)=>`accessorKey`in e&&e.accessorKey===t,J=e=>y.find(t=>nn(t,e))??{accessorKey:e,header:e,cell:e=>e.getValue()},rn=[{accessorKey:`id`,header:`ID`,size:60,cell:e=>(0,V.jsx)(`span`,{className:le.readOnlyCell,children:e.getValue()})},{...J(`firstName`),editCell:e=>(0,V.jsx)(_,{cellContext:e,placeholder:`Enter first name`})},{...J(`lastName`),editCell:e=>(0,V.jsx)(_,{cellContext:e,placeholder:`Enter last name`})},{...J(`age`),size:100,editCell:e=>(0,V.jsx)(h,{cellContext:e,min:0,max:120})},{...J(`visits`),size:100,editCell:e=>(0,V.jsx)(h,{cellContext:e,min:0})},{...J(`status`),size:160,cell:e=>en[e.getValue()],editCell:e=>(0,V.jsx)(g,{cellContext:e,options:$t})},{...J(`progress`),editCell:e=>(0,V.jsx)(h,{cellContext:e,min:0,max:100})}],Y={name:`Virtualized Editable Table`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,B.useState)(()=>b(0,q,[]).data);return(0,V.jsx)(`div`,{className:v.virtualizedTableWrapper,children:(0,V.jsx)(m,{...e,data:t,columns:rn,virtualized:!0,onCellEdit:(e,t,r)=>{n(n=>tn(n,e.id,t,r))}})})}},X={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=(0,B.useState)(()=>b(0,q,[]).data);return(0,V.jsx)(m,{...e,data:t,virtualized:!0})},args:{controls:(0,V.jsxs)(d,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,width:`100%`,children:[(0,V.jsx)(l,{variant:`secondary`,size:`small`,children:`RED version V2`}),(0,V.jsxs)(d,{direction:`row`,gap:8,alignItems:`center`,children:[(0,V.jsx)(l,{variant:`secondary`,size:`small`,children:`Import RED`}),(0,V.jsx)(l,{variant:`secondary`,size:`small`,children:`Export RED`}),(0,V.jsx)(l,{size:`small`,children:`Actions`})]})]})}},Z={name:`Virtualized Resizable Columns`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=(0,B.useState)(()=>b(0,q,[]).data);return(0,V.jsx)(`div`,{className:v.virtualizedTableWrapper,children:(0,V.jsx)(m,{...e,data:t})})},args:{virtualized:!0,resizableColumns:!0}},Q={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=(0,B.useState)(()=>b(0,q,[]).data);return(0,V.jsx)(m,{...e,data:t})},args:{virtualized:!0,columnDisplay:!0,reorderableColumns:!0}},an=[{accessorKey:`change`,header:`Change`,cell:e=>e.getValue(),size:140},{accessorKey:`owner`,header:`Owner`,cell:e=>e.getValue(),size:200},{accessorKey:`notes`,header:`Notes`,cell:e=>e.getValue(),size:420}],$={parameters:{docs:{source:{type:`code`}}},render:function(){let[e]=(0,B.useState)(()=>se(q));return(0,V.jsx)(`div`,{className:v.virtualizedTableWrapper,children:(0,V.jsx)(m,{bordered:!0,fullWidth:!0,stickyHeader:!0,virtualized:!0,rowSize:`auto`,data:e,columns:an})})}},on=[`EmptyState`,`VirtualizedSelectable`,`VirtualizedExpandable`,`InfiniteScroll`,`VirtualizedEditable`,`VirtualizedWithControls`,`VirtualizedResizable`,`VirtualizedWithColumnDisplay`,`VirtualizedAutoRowHeight`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    virtualized: true,
    data: []
  }
}`,...U.parameters?.docs?.source},description:{story:`Virtualized table with inferred **no-data** empty state. Headers stay visible.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Virtualized Selectable Table',
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const pageSize = 10;
    const [sorting, setSorting] = useState<SortingState>([]);
    const {
      data: infiniteQueryData,
      fetchNextPage,
      isFetching,
      isLoading
    } = useInfiniteQuery({
      queryKey: ['people', sorting],
      queryFn: async ({
        pageParam
      }) => {
        const start = pageParam * pageSize;
        return await fetchData(start, pageSize, sorting);
      },
      initialPageParam: 0,
      getNextPageParam: (_lastGroup, groups) => groups.length,
      placeholderData: keepPreviousData
    }, queryClient);
    const flatData = useMemo(() => infiniteQueryData?.pages.flatMap(page => page.data) ?? [], [infiniteQueryData]);
    const totalRows = infiniteQueryData?.pages[0]?.meta.totalRowCount ?? 0;
    const hasMore = flatData.length < totalRows;
    return <div className={styles.virtualizedTableWrapper}>
                <DsTable {...args} data={flatData} onSortingChange={setSorting} virtualized={true} infiniteScroll={{
        hasMore,
        isLoadingMore: isFetching,
        onLoadMore: fetchNextPage
      }} />
                {isLoading && <div className={styles.loadingOverlay}>
                        <DsStack direction="column" gap={8} alignItems="center">
                            <DsSpinner size="small" />
                            <DsTypography variant="body-sm-reg" color="secondary">
                                Loading data...
                            </DsTypography>
                        </DsStack>
                    </div>}
            </div>;
  },
  args: {
    selectable: true,
    columns: columns.map(col => {
      if ('accessorKey' in col && col.accessorKey === 'age') {
        return {
          ...col,
          size: 100
        };
      }
      return col;
    }),
    onScroll: fn()
  }
}`,...W.parameters?.docs?.source},description:{story:"Row virtualization with selection, backed by TanStack Query infinite scroll.\nKeep the flattened pages in `data`, wire `infiniteScroll` to the query's\n`fetchNextPage` / loading flags, and the table renders only visible rows —\nperformant even for very large datasets.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Virtualized Expandable Table',
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const pageSize = 10;
    const [sorting, setSorting] = useState<SortingState>([]);
    const {
      data: infiniteQueryData,
      fetchNextPage,
      isFetching,
      isLoading
    } = useInfiniteQuery({
      queryKey: ['people-expandable', sorting],
      queryFn: async ({
        pageParam
      }) => {
        const start = pageParam * pageSize;
        return await fetchData(start, pageSize, sorting);
      },
      initialPageParam: 0,
      getNextPageParam: (_lastGroup, groups) => groups.length,
      placeholderData: keepPreviousData
    }, queryClient);
    const flatData = useMemo(() => infiniteQueryData?.pages.flatMap(page => page.data) ?? [], [infiniteQueryData]);
    const totalRows = infiniteQueryData?.pages[0]?.meta.totalRowCount ?? 0;
    const hasMore = flatData.length < totalRows;
    return <div className={styles.virtualizedTableWrapper}>
                <DsTable {...args} data={flatData} onSortingChange={setSorting} virtualized={true} expandable={true} infiniteScroll={{
        hasMore,
        isLoadingMore: isFetching,
        onLoadMore: fetchNextPage
      }} renderExpandedRow={row => <DsStack direction="column" gap={8}>
                            <DsStack direction="column" gap={4}>
                                <DsTypography variant="heading4">Expanded Details for {row.firstName}</DsTypography>
                                <DsTypography variant="body-sm-reg">ID: {row.id}</DsTypography>
                                <DsTypography variant="body-sm-reg">
                                    Full Name: {row.firstName} {row.lastName}
                                </DsTypography>
                                <DsTypography variant="body-sm-reg">Status: {row.status}</DsTypography>
                            </DsStack>

                            <DsTable columns={[{
          accessorKey: 'id',
          header: 'ID'
        }, {
          accessorKey: 'firstName',
          header: 'First Name'
        }, {
          accessorKey: 'lastName',
          header: 'Last Name'
        }]} data={defaultData.slice(0, 3)} />
                        </DsStack>} />
                {isLoading && <div className={styles.loadingOverlay}>
                        <DsStack direction="column" gap={8} alignItems="center">
                            <DsSpinner size="small" />
                            <DsTypography variant="body-sm-reg" color="secondary">
                                Loading data...
                            </DsTypography>
                        </DsStack>
                    </div>}
            </div>;
  },
  args: {
    columns: columns.map(col => {
      if ('accessorKey' in col && col.accessorKey === 'age') {
        return {
          ...col,
          size: 100
        };
      }
      return col;
    }),
    onScroll: fn()
  }
}`,...G.parameters?.docs?.source},description:{story:"Combine row virtualization with expandable rows. `renderExpandedRow` supplies\nthe detail content for each expanded row while the body stays virtualized.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Virtualized Infinite Scroll',
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const pageSize = 5;
    const totalRows = 60;
    const [sorting, setSorting] = useState<SortingState>([]);
    const {
      data: infiniteQueryData,
      fetchNextPage,
      isFetching
    } = useInfiniteQuery({
      queryKey: ['people-autofill', sorting],
      queryFn: async ({
        pageParam
      }) => {
        const start = pageParam * pageSize;
        return await fetchData(start, pageSize, sorting, totalRows);
      },
      initialPageParam: 0,
      getNextPageParam: (_lastGroup, groups) => groups.length,
      placeholderData: keepPreviousData
    }, queryClient);
    const flatData = useMemo(() => infiniteQueryData?.pages.flatMap(page => page.data) ?? [], [infiniteQueryData]);
    const fetchedTotal = infiniteQueryData?.pages[0]?.meta.totalRowCount ?? totalRows;
    const hasMore = flatData.length < fetchedTotal;
    return <div className={styles.virtualizedTableWrapper}>
                <DsTable {...args} data={flatData} onSortingChange={setSorting} virtualized={true} infiniteScroll={{
        hasMore,
        isLoadingMore: isFetching,
        onLoadMore: fetchNextPage
      }} />
            </div>;
  }
}`,...K.parameters?.docs?.source},description:{story:"When the first page returns too few rows to fill the viewport, `autoFill`\n(on by default) keeps requesting pages until the content becomes scrollable,\nso infinite scroll can take over. Wire `infiniteScroll` to your query's\n`fetchNextPage` and loading flags.",...K.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Virtualized Editable Table',
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [data, setData] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);
    return <div className={styles.virtualizedTableWrapper}>
                <DsTable {...args} data={data} columns={editableColumns} virtualized onCellEdit={(row: Person, columnId, value) => {
        setData(rows => updateRow(rows, row.id, columnId as keyof Person, value as never));
      }} />
            </div>;
  }
}`,...Y.parameters?.docs?.source},description:{story:`Inline editing works with row virtualization for large datasets. Scroll
through thousands of rows and double-click any editable cell to edit in place;
\`onCellEdit\` reports the row, column, and new value to persist.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [data] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);
    return <DsTable {...args} data={data} virtualized />;
  },
  args: {
    controls: <DsStack direction="row" justifyContent="space-between" alignItems="center" width="100%">
                <DsButtonV3 variant="secondary" size="small">
                    RED version V2
                </DsButtonV3>
                <DsStack direction="row" gap={8} alignItems="center">
                    <DsButtonV3 variant="secondary" size="small">
                        Import RED
                    </DsButtonV3>
                    <DsButtonV3 variant="secondary" size="small">
                        Export RED
                    </DsButtonV3>
                    <DsButtonV3 size="small">Actions</DsButtonV3>
                </DsStack>
            </DsStack>
  }
}`,...X.parameters?.docs?.source},description:{story:"The pinned `controls` bar stays fixed above the header while the virtualized\nbody scrolls through a large dataset.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Virtualized Resizable Columns',
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [data] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);
    return <div className={styles.virtualizedTableWrapper}>
                <DsTable {...args} data={data} />
            </div>;
  },
  args: {
    virtualized: true,
    resizableColumns: true
  }
}`,...Z.parameters?.docs?.source},description:{story:`Row virtualization and column resize work together. Scroll a large
dataset and drag a header edge to resize; widths apply to virtualized
rows. Double-click a handle to restore the snapshotted width.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [data] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);
    return <DsTable {...args} data={data} />;
  },
  args: {
    virtualized: true,
    columnDisplay: true,
    reorderableColumns: true
  }
}`,...Q.parameters?.docs?.source},description:{story:"Row virtualization with the Columns button. Hidden columns drop out of every\nvirtualized row, and `reorderableColumns` lets users reorder columns from the popup.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [data] = useState(() => generateChangeNotes(VIRTUALIZED_ROW_COUNT));
    return <div className={styles.virtualizedTableWrapper}>
                <DsTable bordered fullWidth stickyHeader virtualized rowSize="auto" data={data} columns={changeNoteColumns} />
            </div>;
  }
}`,...$.parameters?.docs?.source},description:{story:'`rowSize="auto"` with row virtualization. Each row is measured as it renders,\nso rows of different heights scroll without overlapping or leaving gaps.',...$.parameters?.docs?.description}}}})))()}sn();export{U as EmptyState,K as InfiniteScroll,$ as VirtualizedAutoRowHeight,Y as VirtualizedEditable,G as VirtualizedExpandable,Z as VirtualizedResizable,W as VirtualizedSelectable,Q as VirtualizedWithColumnDisplay,X as VirtualizedWithControls,on as __namedExportsOrder,Xt as default};