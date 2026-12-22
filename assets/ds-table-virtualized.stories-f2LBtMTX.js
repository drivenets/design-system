import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-C5RFS9XI.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./react-D_lY8FQD.js";import{t as o}from"./ds-spinner-BKXKKk69.js";import{t as s}from"./ds-spinner-Depi9w2T.js";import{n as c,t as l}from"./ds-button-v3-xNCGD_s9.js";import{n as u,t as d}from"./ds-typography-D1LEIMs6.js";import{n as f,t as p}from"./ds-stack-CbJH4fF6.js";import{a as m,n as h,t as g}from"./ds-table-uUWORaH9.js";import{i as _,n as ee,o as v,t as te}from"./cell-editors-BBkm5Clx.js";import{n as ne,o as y,s as re,t as ie}from"./story-decorators-CWbkQojb.js";import{n as ae,r as oe,t as b}from"./story-data-D6SVCJ0R.js";import{n as se,t as ce}from"./story-notes-data-BXEI53gn.js";import{n as le,t as ue}from"./ds-table-editable.stories.module-y64-J_LY.js";import{n as de,r as et,t as x}from"./story-data-generator-CBcXUxqp.js";var tt,nt,rt;function it(){return(it=t((()=>{tt=e(a(),1),nt=tt.createContext(!1),rt=()=>tt.useContext(nt),nt.Provider})))()}var at,ot,st;function ct(){return(ct=t((()=>{at=e(a(),1),n(),ot=at.createContext(void 0),st=e=>{let t=at.useContext(ot);if(e)return e;if(!t)throw Error(`No QueryClient set, use QueryClientProvider to set one`);return t}})))()}function lt(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}var ut,dt,en;function tn(){return(tn=t((()=>{ut=e(a(),1),n(),dt=ut.createContext(lt()),en=()=>ut.useContext(dt)})))()}var S;function C(){return(C=t((()=>{S=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}}})))()}var nn,w;function T(){return(T=t((()=>{C(),nn=class extends S{#e;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e();return window.addEventListener(`visibilitychange`,t,!1),()=>{window.removeEventListener(`visibilitychange`,t)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(e=>{typeof e==`boolean`?this.setFocused(e):this.onFocus()})}setFocused(e){this.#e!==e&&(this.#e=e,this.onFocus())}onFocus(){let e=this.isFocused();this.listeners.forEach(t=>{t(e)})}isFocused(){return typeof this.#e==`boolean`?this.#e:globalThis.document?.visibilityState!==`hidden`}},w=new nn})))()}function rn(e){setTimeout(e,0)}var an,on,E;function D(){return(D=t((()=>{an={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:e=>clearInterval(e)},on=class{#e=an;setTimeoutProvider(e){this.#e=e}setTimeout(e,t){return this.#e.setTimeout(e,t)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,t){return this.#e.setInterval(e,t)}clearInterval(e){this.#e.clearInterval(e)}},E=new on})))()}function O(){}function sn(e,t){return typeof e==`function`?e(t):e}function cn(e){return typeof e==`number`&&e>=0&&e!==1/0}function ln(e,t){return Math.max(e+(t||0)-Date.now(),0)}function k(e,t){return typeof e==`function`?e(t):e}function un(e,t){let{type:n=`all`,exact:r,fetchStatus:i,predicate:a,queryKey:o,stale:s}=e;if(o){if(r){if(t.queryHash!==er(o,t.options))return!1}else if(!j(t.queryKey,o))return!1}if(n!==`all`){let e=t.isActive();if(n===`active`&&!e||n===`inactive`&&e)return!1}return!(typeof s==`boolean`&&t.isStale()!==s||i&&i!==t.state.fetchStatus||a&&!a(t))}function dn(e,t){let{exact:n,status:r,predicate:i,mutationKey:a}=e;if(a){if(!t.options.mutationKey)return!1;if(n){if(A(t.options.mutationKey)!==A(a))return!1}else if(!j(t.options.mutationKey,a))return!1}return!(r&&t.state.status!==r||i&&!i(t))}function er(e,t){return(t?.queryKeyHashFn||A)(e)}function A(e){return JSON.stringify(e,(e,t)=>ir(t)?Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}):t)}function j(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(e&&t&&typeof e==`object`&&typeof t==`object`){if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)&&Array.isArray(t)){if(t.length>e.length)return!1;for(let n=0;n<t.length;n++)if(!j(e[n],t[n]))return!1;return!0}let n=Object.keys(t);for(let r of n)if(!j(e[r],t[r]))return!1;return!0}return!1}function tr(e,t,n=0){if(e===t)return e;if(n>500)return t;let r=rr(e)&&rr(t);if(!r&&!(ir(e)&&ir(t)))return t;let i=(r?e:Object.keys(e)).length,a=r?t:Object.keys(t),o=a.length,s=r?Array(o):{},c=0;for(let l=0;l<o;l++){let o=r?l:a[l],u=e[o],d=t[o];if(u===d){s[o]=u,(r?l<i:ti.call(e,o))&&c++;continue}if(u===null||d===null||typeof u!=`object`||typeof d!=`object`){s[o]=d;continue}let f=tr(u,d,n+1);s[o]=f,f===u&&c++}return i===o&&c===i?e:s}function nr(e,t){if(!t||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n of Object.keys(e))if(!ti.call(t,n)||e[n]!==t[n])return!1;return!0}function rr(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function ir(e){if(!ar(e))return!1;let t=Object.getPrototypeOf(e),n=t?.constructor;if(n===void 0)return!0;if(typeof n!=`function`)return!1;let r=n.prototype;return!(!ar(r)||!r.hasOwnProperty(`isPrototypeOf`)||t!==Object.prototype)}function ar(e){return Object.prototype.toString.call(e)===`[object Object]`}function or(e,t,n){return typeof n.structuralSharing==`function`?n.structuralSharing(e,t):n.structuralSharing===!1?t:tr(e,t)}function sr(e){return e}function cr(e,t,n,r){let i=r?[t,...e]:[...e,t];return n&&i.length>n?r?i.slice(0,n):i.slice(-n):i}function lr(e,t){return!e.queryFn&&t?.initialPromise?()=>t.initialPromise:!e.queryFn||e.queryFn===ni?()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`)):e.queryFn}function ur(e,t){return typeof e==`function`?e(...t):!!e}function dr(e,t,n,r){let i=!1,a;return Object.defineProperties(e,{[ri]:{value:r},signal:{enumerable:!0,get:()=>(a??=t(),i||(i=!0,a.aborted?n():a.addEventListener(`abort`,n,{once:!0})),a)}}),e}var ei,ti,ni,ri;function M(){return(M=t((()=>{D(),ei=typeof window>`u`||`Deno`in globalThis,ti=Object.prototype.hasOwnProperty,ni=Symbol(),ri=Symbol()})))()}var ii,ai;function oi(){return(oi=t((()=>{M(),ii=()=>ei,ai=()=>ii()})))()}function si(e){return{onFetch:(t,n)=>{let r=t.options,i=t.fetchOptions?.meta?.fetchMore?.direction,a=t.state.data?.pages||[],o=t.state.data?.pageParams||[],s={pages:[],pageParams:[]},c=0,l=async()=>{let n=!1,l=t,u=e=>{dr(e,()=>t.signal,()=>n=!0,l[ri])},d=lr(t.options,t.fetchOptions),f=async(e,r,i)=>{if(n)return Promise.reject(t.signal.reason);if(r==null&&e.pages.length)return Promise.resolve(e);let a=(()=>{let e={client:t.client,queryKey:t.queryKey,pageParam:r,direction:i?`backward`:`forward`,meta:t.options.meta};return u(e),e})(),o=await d(a),{maxPages:s}=t.options;return{pages:cr(e.pages,o,s,i),pageParams:cr(e.pageParams,r,s,i)}};if(i&&a.length){let e=i===`backward`,t=e?li:ci,n={pages:a,pageParams:o};s=await f(n,t(r,n),e)}else{let t=e??a.length;do{let e=c===0?o[0]===void 0?r.initialPageParam:o[0]:ci(r,s);if(c>0&&e==null)break;s=await f(s,e),c++}while(c<t)}return s};t.fetchFn=t.options.persister?()=>t.options.persister?.(l,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},n):l}}}function ci(e,{pages:t,pageParams:n}){let r=t.length-1;return t.length>0?e.getNextPageParam(t[r],t,n[r],n):void 0}function li(e,{pages:t,pageParams:n}){return t.length>0?e.getPreviousPageParam?.(t[0],t,n[0],n):void 0}function ui(e,t){return t?ci(e,t)!=null:!1}function di(e,t){return!t||!e.getPreviousPageParam?!1:li(e,t)!=null}function ea(){return(ea=t((()=>{M()})))()}function ta(){let e=[],t=0,n=e=>{e()},r=e=>{e()},i=na,a=r=>{t?e.push(r):i(()=>{n(r)})},o=()=>{let t=e;e=[],t.length&&i(()=>{r(()=>{t.forEach(e=>{n(e)})})})};return{batch:e=>{let n;t++;try{n=e()}finally{--t||o()}return n},batchCalls:e=>(...t)=>{a(()=>{e(...t)})},schedule:a,setNotifyFunction:e=>{n=e},setBatchNotifyFunction:e=>{r=e},setScheduler:e=>{i=e}}}var na,N;function P(){return(P=t((()=>{D(),na=rn,N=ta()})))()}var ra;function ia(){return(ia=t((()=>{oi(),D(),M(),ra=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),cn(this.gcTime)&&(this.#e=E.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(ai()?1/0:3e5))}clearGcTimeout(){this.#e!==void 0&&(E.clearTimeout(this.#e),this.#e=void 0)}}})))()}var aa,F;function oa(){return(oa=t((()=>{C(),aa=class extends S{#e=!0;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e(!0),n=()=>e(!1);return window.addEventListener(`online`,t,!1),window.addEventListener(`offline`,n,!1),()=>{window.removeEventListener(`online`,t),window.removeEventListener(`offline`,n)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(this.setOnline.bind(this))}setOnline(e){this.#e!==e&&(this.#e=e,this.listeners.forEach(t=>{t(e)}))}isOnline(){return this.#e}},F=new aa})))()}function sa(e){return Math.min(1e3*2**e,3e4)}function ca(e){return(e??`online`)!==`online`||F.isOnline()}function la(e){let t=!1,n=0,r,i=`pending`,a,o,s=new Promise((e,t)=>{a=e,o=t});s.catch(O);let c=()=>i!==`pending`,l=t=>{if(!c()){let n=new I(t);h(n),e.onCancel?.(n)}},u=()=>{t=!0},d=()=>{t=!1},f=()=>w.isFocused()&&(e.networkMode===`always`||F.isOnline())&&e.canRun(),p=()=>ca(e.networkMode)&&e.canRun(),m=e=>{c()||(r?.(),i=`resolved`,a(e))},h=e=>{c()||(r?.(),i=`rejected`,o(e))},g=t=>new Promise(n=>{r=e=>{(c()||t())&&n(e)},e.onPause?.()}).then(()=>{r=void 0,c()||e.onContinue?.()}),_=()=>{if(c())return;let r,i=n===0?e.initialPromise:void 0;try{r=i??e.fn()}catch(e){r=Promise.reject(e)}Promise.resolve(r).then(m).catch(r=>{if(c())return;let i=e.retry??(ai()?0:3),a=e.retryDelay??sa,o=typeof a==`function`?a(n,r):a,s=i===!0||typeof i==`number`&&n<i||typeof i==`function`&&i(n,r);t||!s?h(r):(n++,e.onFail?.(n,r),function(e){return new Promise(t=>{E.setTimeout(t,e)})}(o).then(()=>c()||f()?void 0:g(f)).then(()=>{t?h(r):_()}))})};return{promise:s,status:()=>i,cancel:l,continue:()=>(r?.(),s),cancelRetry:u,continueRetry:d,canStart:p,start:()=>(p()?_():g(p).then(_),s)}}var I;function ua(){return(ua=t((()=>{oi(),T(),oa(),M(),I=class extends Error{constructor(e){super(`CancelledError`),this.revert=e?.revert,this.silent=e?.silent}}})))()}function da(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:ca(t.networkMode)?`fetching`:`paused`,...e===void 0&&{error:null,status:`pending`}}}function eo(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:`success`}}function to(e){let t=typeof e.initialData==`function`?e.initialData():e.initialData,n=t!==void 0,r=n?typeof e.initialDataUpdatedAt==`function`?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:n?r??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?`success`:`pending`,fetchStatus:`idle`}}var no;function ro(){return(ro=t((()=>{ea(),P(),ia(),ua(),M(),no=class extends ra{#e;#t;#n;#r;#i;#a;#o;#s;#c;constructor(e){super(),this.#c=!1,this.#s=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#i=e.client,this.#r=this.#i.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#t=to(this.options),this.state=e.state??this.#t,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#a?.promise}setOptions(e){if(this.options={...this.#s,...e},e?._type&&(this.#e=e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=to(this.options);e.data!==void 0&&(this.setState(eo(e.data,e.dataUpdatedAt)),this.#t=e)}}optionalRemove(){!this.observers.length&&this.state.fetchStatus===`idle`&&this.#r.remove(this)}setData(e,t){let n=or(this.state.data,e,this.options);return this.#u({data:n,type:`success`,dataUpdatedAt:t?.updatedAt,manual:t?.manual}),n}setState(e){this.#u({type:`setState`,state:e})}cancel(e){let t=this.#a?.promise;return this.#a?.cancel(e),t?t.then(O).catch(O):Promise.resolve()}destroy(){this.cancel({silent:!0}),super.destroy()}get resetState(){return this.#t}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>k(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===ni||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.state.data!==void 0&&this.getObserversCount()>0&&this.observers.some(e=>k(e.options.staleTime,this)===`static`)}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e===`static`?!1:this.state.isInvalidated?!0:!ln(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find(e=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find(e=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),this.#r.notify({type:`observerAdded`,query:this,observer:e}))}removeObserver(e){let t=this.observers.indexOf(e);t!==-1&&(this.observers.splice(t,1),this.observers.length||(this.#a&&(this.#c||this.state.fetchStatus===`paused`&&this.state.status===`pending`?this.#a.cancel({revert:!0}):this.#a.cancelRetry()),this.#l()),this.#r.notify({type:`observerRemoved`,query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||this.#u({type:`invalidate`})}async fetch(e,t){if(this.state.fetchStatus!==`idle`&&this.#a?.status()!==`rejected`){if(this.state.data!==void 0&&t?.cancelRefetch)this.cancel({silent:!0});else if(this.#a&&this.#o)return this.#a.continueRetry(),this.#o}if(e&&this.setOptions(e),!this.options.queryFn){let e=this.observers.find(e=>e.options.queryFn);e&&this.setOptions(e.options)}let n=new AbortController,r=e=>{Object.defineProperties(e,{[ri]:{value:n.signal,enumerable:!0},signal:{enumerable:!0,get:()=>(this.#c=!0,n.signal)}})},i=()=>{let e=lr(this.options,t),n=(()=>{let e={client:this.#i,queryKey:this.queryKey,meta:this.meta};return r(e),e})();return this.#c=!1,this.options.persister?this.options.persister(e,n,this):e(n)},a=(()=>{let e={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:i};return r(e),e})();(this.#e===`infinite`?si(this.options.pages):this.options.behavior)?.onFetch(a,this),this.#n=this.state,(this.state.fetchStatus===`idle`||this.state.fetchMeta!==a.fetchOptions?.meta)&&this.#u({type:`fetch`,meta:a.fetchOptions?.meta});let o=this.#a=la({initialPromise:t?.initialPromise,fn:a.fetchFn,onCancel:e=>{e instanceof I&&e.revert&&this.setState({...this.#n,fetchStatus:`idle`}),n.abort()},onFail:(e,t)=>{this.#u({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#u({type:`pause`})},onContinue:()=>{this.#u({type:`continue`})},retry:a.options.retry,retryDelay:a.options.retryDelay,networkMode:a.options.networkMode,canRun:()=>!0}),s=(async()=>{try{let e=await o.promise;if(e===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(e),this.#r.config.onSuccess?.(e,this),this.#r.config.onSettled?.(e,this.state.error,this),e}catch(e){if(e instanceof I){if(e.silent){if(this.#a!==o&&this.#o)return this.#o;throw e}if(e.revert){if(this.state.data===void 0)throw e;return this.state.data}}throw this.#u({type:`error`,error:e}),this.#r.config.onError?.(e,this),this.#r.config.onSettled?.(this.state.data,e,this),e}finally{this.#a===o&&(this.#a=void 0,this.#o=void 0),this.#l()}})();return this.#o=s,o.start(),s}#l(){this.#r.get(this.queryHash)===this&&this.scheduleGc()}#u(e){let t=t=>{switch(e.type){case`failed`:return{...t,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case`pause`:return{...t,fetchStatus:`paused`};case`continue`:return{...t,fetchStatus:`fetching`};case`fetch`:return{...t,...da(t.data,this.options),fetchMeta:e.meta??null};case`success`:{let n={...t,...eo(e.data,e.dataUpdatedAt),dataUpdateCount:t.dataUpdateCount+1,...!e.manual&&{fetchStatus:`idle`,fetchFailureCount:0,fetchFailureReason:null}};return this.#n=e.manual?n:void 0,n}case`error`:{let n=e.error;return{...t,error:n,errorUpdateCount:t.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:t.fetchFailureCount+1,fetchFailureReason:n,fetchStatus:`idle`,status:`error`,isInvalidated:!0}}case`invalidate`:return{...t,isInvalidated:!0};case`setState`:return{...t,...e.state}}};this.state=t(this.state),N.batch(()=>{this.observers.slice().forEach(e=>{e.onQueryUpdate()}),this.#r.notify({query:this,type:`updated`,action:e})})}}})))()}function io(e,t){return function(e,t){return k(t.enabled,e)!==!1&&e.state.data===void 0&&(e.state.status!==`error`||k(t.retryOnMount,e)!==!1)}(e,t)||e.state.data!==void 0&&ao(e,t,t.refetchOnMount)}function ao(e,t,n){if(k(t.enabled,e)!==!1&&k(t.staleTime,e)!==`static`){let r=k(n,e);return r===`always`||r!==!1&&so(e,t)}return!1}function oo(e,t,n,r){return(e!==t||k(r.enabled,e)===!1)&&(!n.suspense||e.state.status!==`error`)&&so(e,n)}function so(e,t){return k(t.enabled,e)!==!1&&e.isStaleByTime(k(t.staleTime,e))}var co;function lo(){return(lo=t((()=>{oi(),T(),P(),ro(),C(),D(),M(),co=class extends S{#e;#t=void 0;#n=void 0;#r=void 0;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p=new Set;constructor(e,t){super(),this.options=t,this.#e=e,this.#a=null,this.bindMethods(),this.setOptions(t)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(this.#t.addObserver(this),io(this.#t,this.options)?this.#m():this.updateResult(),this.#y())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return ao(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return ao(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#b(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,n=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=`boolean`&&typeof this.options.enabled!=`function`&&typeof k(this.options.enabled,this.#t)!=`boolean`)throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);this.#S(),this.#t.setOptions(this.options),t._defaulted&&!nr(this.options,t)&&this.#e.getQueryCache().notify({type:`observerOptionsUpdated`,query:this.#t,observer:this});let r=this.hasListeners();r&&oo(this.#t,n,this.options,t)&&this.#m(),this.updateResult(),r&&(this.#t!==n||k(this.options.enabled,this.#t)!==k(t.enabled,this.#t)||k(this.options.staleTime,this.#t)!==k(t.staleTime,this.#t))&&this.#g();let i=this.#_();r&&(this.#t!==n||k(this.options.enabled,this.#t)!==k(t.enabled,this.#t)||i!==this.#f)&&this.#v(i)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),n=this.createResult(t,e);return nr(this.getCurrentResult(),n)||(this.#r=n,this.#i=e),n}getCurrentResult(){return this.#r}trackResult(e,t){return new Proxy(e,{get:(e,n)=>(this.trackProp(n),t?.(n),Reflect.get(e,n))})}trackProp(e){this.#p.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),n=this.#e.getQueryCache().build(this.#e,t),r=()=>{},i,a=new Promise(e=>{i=e,r=this.#e.getQueryCache().subscribe(i=>{i.type===`updated`&&i.query.queryHash===n.queryHash&&n.state.data!==void 0&&(r(),e(this.createResult(n,t)))})});return Promise.race([n.fetch(t).then(()=>{let e=this.createResult(n,t);return i?.(e),e}).finally(()=>{r()}),a])}fetch(e){return this.#m({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#r))}#m(e){this.#S();let t=this.#t.fetch(this.options,e);return e?.throwOnError||(t=t.catch(O)),t}#h(e){return!ai()&&k(this.options.enabled,this.#t)!==!1&&cn(e)}#g(){this.#b();let e=k(this.options.staleTime,this.#t);if(this.#r.isStale||!this.#h(e))return;let t=ln(this.#r.dataUpdatedAt,e)+1;this.#u=E.setTimeout(()=>{this.#r.isStale||this.updateResult()},t)}#_(){return k(this.options.refetchInterval,this.#t)??!1}#v(e){this.#x(),this.#f=e,this.#f!==0&&this.#h(this.#f)&&(this.#d=E.setInterval(()=>{(this.options.refetchIntervalInBackground||w.isFocused())&&this.#m()},this.#f))}#y(){this.#g(),this.#v(this.#_())}#b(){this.#u!==void 0&&(E.clearTimeout(this.#u),this.#u=void 0)}#x(){this.#d!==void 0&&(E.clearInterval(this.#d),this.#d=void 0)}createResult(e,t){let n=this.#t,r=this.options,i=this.#r,a=this.#i,o=e===n?this.#n:e.state,{state:s}=e,c={...s},l=!1,u;if(t._optimisticResults){let i=this.hasListeners(),a=!i&&io(e,t),o=i&&oo(e,n,t,r);(a||o)&&(c={...c,...da(s.data,e.options)}),t._optimisticResults===`isRestoring`&&(c.fetchStatus=`idle`)}let{error:d,errorUpdatedAt:f,status:p}=c;u=c.data;let m=!1;if(t.placeholderData!==void 0&&u===void 0&&p===`pending`){let e,n=i?.isPlaceholderData&&t.placeholderData===a?.placeholderData;n?(e=i.data,m=!0):e=typeof t.placeholderData==`function`?t.placeholderData(this.#l?.state.data,this.#l):t.placeholderData,(n||e!==void 0)&&(p=`success`,u=or(t.select&&!m?this.#s:i?.data,e,t),l=!0)}if(t.select&&u!==void 0&&!m){if(u===this.#s&&t.select===this.#o)u=this.#c;else try{this.#o=t.select,this.#s=u,u=t.select(u),u=or(i?.data,u,t),this.#c=u,this.#a=null}catch(e){this.#a=e}}else u===void 0&&(this.#s=void 0,this.#a=null);this.#a&&(d=this.#a,u=this.#c,f=i?.error===d?i.errorUpdatedAt:Date.now(),p=`error`,l=!1);let h=c.fetchStatus===`fetching`,g=p===`pending`,_=p===`error`,ee=g&&h,v=u!==void 0;return{status:p,fetchStatus:c.fetchStatus,isPending:g,isSuccess:p===`success`,isError:_,isInitialLoading:ee,isLoading:ee,data:u,dataUpdatedAt:c.dataUpdatedAt,error:d,errorUpdatedAt:f,failureCount:c.fetchFailureCount,failureReason:c.fetchFailureReason,errorUpdateCount:c.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:c.dataUpdateCount>o.dataUpdateCount||c.errorUpdateCount>o.errorUpdateCount,isFetching:h,isRefetching:h&&!g,isLoadingError:_&&!v,isPaused:c.fetchStatus===`paused`,isPlaceholderData:l,isRefetchError:_&&v,isStale:so(e,t),refetch:this.refetch,isEnabled:k(t.enabled,e)!==!1}}updateResult(){let e=this.#r,t=this.createResult(this.#t,this.options);if(this.#i=this.options,this.#t.state.data!==void 0&&(this.#l=this.#t),nr(t,e))return;this.#r=t;let n=(()=>{if(!e)return!0;let{notifyOnChangeProps:t}=this.options,n=typeof t==`function`?t():t;if(n===`all`||!n&&!this.#p.size||this.options.throwOnError&&this.#r.error!==e.error)return!0;for(let t of n??this.#p)if(this.#r[t]!==e[t])return!0;return!1})();N.batch(()=>{n&&this.listeners.forEach(e=>{e(this.#r)}),this.#e.getQueryCache().notify({query:this.#t,type:`observerResultsUpdated`})})}#S(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;this.#t=e,this.#n=e.state,this.hasListeners()&&(t?.removeObserver(this),e.addObserver(this))}onQueryUpdate(){this.updateResult(),this.hasListeners()&&this.#y()}}})))()}var uo;function es(){return(es=t((()=>{ea(),lo(),uo=class extends co{constructor(e,t){super(e,t)}bindMethods(){super.bindMethods(),this.fetchNextPage=this.fetchNextPage.bind(this),this.fetchPreviousPage=this.fetchPreviousPage.bind(this)}setOptions(e){e._type=`infinite`,super.setOptions(e)}getOptimisticResult(e){return e._type=`infinite`,super.getOptimisticResult(e)}fetchNextPage(e){return this.fetch({...e,meta:{fetchMore:{direction:`forward`}}})}fetchPreviousPage(e){return this.fetch({...e,meta:{fetchMore:{direction:`backward`}}})}createResult(e,t){let{state:n}=e,r=super.createResult(e,t),{isFetching:i,isRefetching:a,isError:o,isRefetchError:s}=r,c=n.fetchMeta?.fetchMore?.direction,l=o&&c===`forward`,u=i&&c===`forward`,d=o&&c===`backward`,f=i&&c===`backward`;return{...r,fetchNextPage:this.fetchNextPage,fetchPreviousPage:this.fetchPreviousPage,hasNextPage:ui(t,n.data),hasPreviousPage:di(t,n.data),isFetchNextPageError:l,isFetchingNextPage:u,isFetchPreviousPageError:d,isFetchingPreviousPage:f,isRefetchError:s&&!l&&!d,isRefetching:a&&!u&&!f}}}})))()}function ts(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:`idle`,variables:void 0,submittedAt:0}}var ns;function rs(){return(rs=t((()=>{P(),ia(),ua(),ns=class extends ra{#e;#t;#n;#r;constructor(e){super(),this.#e=e.client,this.mutationId=e.mutationId,this.#n=e.mutationCache,this.#t=[],this.state=e.state||ts(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){this.#t.includes(e)||(this.#t.push(e),this.clearGcTimeout(),this.#n.notify({type:`observerAdded`,mutation:this,observer:e}))}removeObserver(e){this.#t=this.#t.filter(t=>t!==e),this.#n.has(this)&&this.scheduleGc(),this.#n.notify({type:`observerRemoved`,mutation:this,observer:e})}optionalRemove(){this.#t.length||(this.state.status===`pending`?this.scheduleGc():this.#n.remove(this))}continue(){return this.#r?.continue()??(this.state.status===`pending`?this.execute(this.state.variables):Promise.resolve())}async execute(e){let t=()=>{this.#i({type:`continue`})},n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey},r=this.#r=la({fn:()=>this.options.mutationFn?this.options.mutationFn(e,n):Promise.reject(Error(`No mutationFn found`)),onFail:(e,t)=>{this.#i({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#i({type:`pause`})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)}),i=this.state.status===`pending`,a=!r.canStart();try{if(i)t();else{this.#i({type:`pending`,variables:e,isPaused:a}),this.#n.config.onMutate&&await this.#n.config.onMutate(e,this,n);let t=await this.options.onMutate?.(e,n);t!==this.state.context&&this.#i({type:`pending`,context:t,variables:e,isPaused:a})}this.state.isPaused&&r.canStart()&&t();let o=await r.start();return await this.#n.config.onSuccess?.(o,e,this.state.context,this,n),await this.options.onSuccess?.(o,e,this.state.context,n),await this.#n.config.onSettled?.(o,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(o,null,e,this.state.context,n),this.#i({type:`success`,data:o}),o}catch(t){try{await this.#n.config.onError?.(t,e,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onError?.(t,e,this.state.context,n)}catch(e){Promise.reject(e)}try{await this.#n.config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onSettled?.(void 0,t,e,this.state.context,n)}catch(e){Promise.reject(e)}throw this.#i({type:`error`,error:t}),t}finally{this.#r===r&&(this.#r=void 0),this.#n.runNext(this)}}#i(e){let t=t=>{switch(e.type){case`failed`:return{...t,failureCount:e.failureCount,failureReason:e.error};case`pause`:return{...t,isPaused:!0};case`continue`:return{...t,isPaused:!1};case`pending`:return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:`pending`,variables:e.variables,submittedAt:Date.now()};case`success`:return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:`success`,isPaused:!1};case`error`:return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:`error`}}};this.state=t(this.state),N.batch(()=>{this.#t.forEach(t=>{t.onMutationUpdate(e)}),this.#n.notify({mutation:this,type:`updated`,action:e})})}}})))()}function L(e){return e.options.scope?.id}var is;function as(){return(as=t((()=>{rs(),P(),C(),M(),is=class extends S{#e;#t;#n;constructor(e={}){super(),this.config=e,this.#e=new Set,this.#t=new Map,this.#n=0}build(e,t,n){let r=new ns({client:e,mutationCache:this,mutationId:++this.#n,options:e.defaultMutationOptions(t),state:n});return this.add(r),r}add(e){this.#e.add(e);let t=L(e);if(typeof t==`string`){let n=this.#t.get(t);n?n.push(e):this.#t.set(t,[e])}this.notify({type:`added`,mutation:e})}remove(e){if(this.#e.delete(e)){e.destroy();let t=L(e);if(typeof t==`string`){let n=this.#t.get(t);if(n){if(n.length>1){let t=n.indexOf(e);t!==-1&&n.splice(t,1)}else n[0]===e&&this.#t.delete(t)}}}this.notify({type:`removed`,mutation:e})}has(e){return this.#e.has(e)}canRun(e){let t=L(e);if(typeof t==`string`){let n=this.#t.get(t)?.find(e=>e.state.status===`pending`);return!n||n===e}return!0}runNext(e){let t=L(e);return typeof t==`string`?(this.#t.get(t)?.find(t=>t!==e&&t.state.isPaused))?.continue()??Promise.resolve():Promise.resolve()}clear(){N.batch(()=>{let e=this.getAll();this.#e.clear(),this.#t.clear(),e.forEach(e=>e.destroy()),e.forEach(e=>{this.notify({type:`removed`,mutation:e})})})}getAll(){return Array.from(this.#e)}find(e){let t={exact:!0,...e};return this.getAll().find(e=>dn(t,e))}findAll(e={}){return this.getAll().filter(t=>dn(e,t))}notify(e){N.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter(e=>e.state.isPaused);return N.batch(()=>Promise.all(e.map(e=>e.continue().catch(O))))}}})))()}var os;function ss(){return(ss=t((()=>{P(),ro(),C(),M(),os=class extends S{#e;constructor(e={}){super(),this.config=e,this.#e=new Map}build(e,t,n){let r=t.queryKey,i=t.queryHash??er(r,t),a=this.get(i);return a||(a=new no({client:e,queryKey:r,queryHash:i,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(r)}),this.add(a)),a}add(e){this.#e.has(e.queryHash)||(this.#e.set(e.queryHash,e),this.notify({type:`added`,query:e}))}remove(e){this.#e.get(e.queryHash)===e&&(e.destroy(),this.#e.delete(e.queryHash),this.notify({type:`removed`,query:e}))}clear(){N.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find(e=>un(t,e))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter(t=>un(e,t)):t}notify(e){N.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){N.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){N.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}}})))()}var cs;function ls(){return(ls=t((()=>{T(),as(),P(),oa(),ss(),M(),cs=class{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e={}){this.#e=e.queryCache||new os,this.#t=e.mutationCache||new is,this.#n=e.defaultOptions||{},this.#r=new Map,this.#i=new Map,this.#a=0}mount(){this.#a++,this.#a===1&&(this.#o=w.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onFocus())}),this.#s=F.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onOnline())}))}unmount(){this.#a--,this.#a===0&&(this.#o?.(),this.#o=void 0,this.#s?.(),this.#s=void 0)}isFetching(e){return this.#e.findAll({...e,fetchStatus:`fetching`}).length}isMutating(e){return this.#t.findAll({...e,status:`pending`}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),n=this.#e.build(this,t),r=n.state.data;return r===void 0?this.fetchQuery(e):(e.revalidateIfStale&&n.isStaleByTime(k(t.staleTime,n))&&this.prefetchQuery(t),Promise.resolve(r))}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,n){let r=this.defaultQueryOptions({queryKey:e}),i=sn(t,this.#e.get(r.queryHash)?.state.data);if(i!==void 0)return this.#e.build(this,r).setData(i,{...n,manual:!0})}setQueriesData(e,t,n){return N.batch(()=>this.#e.findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,n)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state}removeQueries(e){let t=this.#e;N.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){let n=this.#e;return N.batch(()=>{let r=n.findAll(e),i=new Set(r);return r.forEach(e=>{e.reset()}),this.refetchQueries({type:`active`,predicate:e=>i.has(e)},t)})}cancelQueries(e,t={}){let n={revert:!0,...t},r=N.batch(()=>this.#e.findAll(e).map(e=>e.cancel(n)));return Promise.all(r).then(O).catch(O)}invalidateQueries(e,t={}){return N.batch(()=>(this.#e.findAll(e).forEach(e=>{e.invalidate()}),e?.refetchType===`none`?Promise.resolve():this.refetchQueries({...e,type:e?.refetchType??e?.type??`active`},t)))}refetchQueries(e,t={}){let n={...t,cancelRefetch:t.cancelRefetch??!0},r=N.batch(()=>this.#e.findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,n),r=e.state.fetchStatus===`paused`;return(!n.throwOnError||r)&&(t=t.catch(O)),r?Promise.resolve():t}));return Promise.all(r).then(O)}async query(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t),r=n.isStaleByTime(k(t.staleTime,n))?await n.fetch(t):n.state.data,i=t.select;return i?i(r):r}fetchQuery(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t);return n.isStaleByTime(k(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(O).catch(O)}infiniteQuery(e){return e._type=`infinite`,this.query(e)}fetchInfiniteQuery(e){return e._type=`infinite`,this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(O).catch(O)}ensureInfiniteQueryData(e){return e._type=`infinite`,this.ensureQueryData(e)}resumePausedMutations(){return F.isOnline()?this.#t.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#n}setDefaultOptions(e){this.#n=e}setQueryDefaults(e,t){this.#r.set(A(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#r.values()],n={};return t.forEach(t=>{j(e,t.queryKey)&&Object.assign(n,t.defaultOptions)}),n}setMutationDefaults(e,t){this.#i.set(A(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#i.values()],n={};return t.forEach(t=>{j(e,t.mutationKey)&&Object.assign(n,t.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#n.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||=er(t.queryKey,t),t.refetchOnReconnect===void 0&&(t.refetchOnReconnect=t.networkMode!==`always`),t.throwOnError===void 0&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode=`offlineFirst`),t.queryFn===ni&&(t.enabled=!1),t}defaultMutationOptions(e){return e?._defaulted?e:{...this.#n.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}}})))()}var us,ds,ec,tc;function nc(){return(nc=t((()=>{M(),us=e(a(),1),ds=(e,t,n)=>{let r=n?.state.status===`error`&&typeof e.throwOnError==`function`?ur(e.throwOnError,[n.state.error,n]):e.throwOnError;(e.suspense||r)&&(t.isReset()||(e.retryOnMount=!1))},ec=e=>{us.useEffect(()=>{e.clearReset()},[e])},tc=({result:e,errorResetBoundary:t,throwOnError:n,query:r,suspense:i})=>e.isError&&!t.isReset()&&!e.isFetching&&r&&(i&&e.data===void 0||ur(n,[e.error,r]))})))()}var rc,ic,ac;function oc(){return(oc=t((()=>{rc=e=>{if(e.suspense){let t=1e3,n=e=>e===`static`?e:Math.max(e??t,t),r=e.staleTime;e.staleTime=typeof r==`function`?(...e)=>n(r(...e)):n(r),typeof e.gcTime==`number`&&(e.gcTime=Math.max(e.gcTime,t))}},ic=(e,t)=>e?.suspense&&t.isPending,ac=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()})})))()}function sc(e,t,n){let r=rt(),i=en(),a=st(n),o=a.defaultQueryOptions(e),s=a.getQueryCache().get(o.queryHash),c=e.subscribed!==!1;o._optimisticResults=r?`isRestoring`:c?`optimistic`:void 0,rc(o),ds(o,i,s),ec(i);let[l]=R.useState(()=>new t(a,o)),u=l.getOptimisticResult(o);R.useEffect(()=>{l.setOptions(o)},[o,l]);let d=!r&&c;if(R.useSyncExternalStore(R.useCallback(e=>{let t=d?l.subscribe(N.batchCalls(e)):O;return l.updateResult(),t},[l,d]),()=>l.getCurrentResult(),()=>l.getCurrentResult()),ic(o,u))throw ac(o,l,i);if(tc({result:u,errorResetBoundary:i,throwOnError:o.throwOnError,query:s,suspense:o.suspense}))throw u.error;return o.notifyOnChangeProps?u:l.trackResult(u)}var R;function cc(){return(cc=t((()=>{it(),ct(),tn(),nc(),oc(),M(),P(),R=e(a(),1)})))()}function lc(e,t){return sc(e,uo,t)}function uc(){return(uc=t((()=>{cc(),es()})))()}var z,B,V,dc,H,el,U,W,G,K,tl,nl,q,rl,il,J,al,Y,X,Z,Q,ol,$,sl;function cl(){return(cl=t((()=>{i(),z=a(),M(),ls(),uc(),h(),te(),s(),f(),c(),d(),de(),re(),le(),oe(),ne(),m(),se(),B=n(),r(),{fn:V}=__STORYBOOK_MODULE_TEST__,dc={title:`Components/Table/Virtualized`,tags:[`visual`],component:g,parameters:{layout:`fullscreen`,chromatic:{delay:2e3}},args:{columns:b,data:[],stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:V()},decorators:[e=>ie(()=>B.jsx(`div`,{className:y.virtualizedStoryHeight,children:B.jsx(e,{})}))]},H=new cs({defaultOptions:{queries:{staleTime:3e5,gcTime:6e5,refetchOnWindowFocus:!1}}}),el=async(e,t,n,r)=>et(()=>x(e,t,n,r)),U={args:{virtualized:!0,data:[]}},W={name:`Virtualized Selectable Table`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=z.useState([]),{data:r,fetchNextPage:i,isFetching:a,isLoading:s}=lc({queryKey:[`people`,t],queryFn:async({pageParam:e})=>{let n=e*10;return await el(n,10,t)},initialPageParam:0,getNextPageParam:(e,t)=>t.length,placeholderData:sr},H),c=z.useMemo(()=>r?.pages.flatMap(e=>e.data)??[],[r]),l=r?.pages[0]?.meta.totalRowCount??0,d=c.length<l;return B.jsxs(`div`,{className:y.virtualizedTableWrapper,children:[B.jsx(g,{...e,data:c,onSortingChange:n,virtualized:!0,infiniteScroll:{hasMore:d,isLoadingMore:a,onLoadMore:i}}),s&&B.jsx(`div`,{className:y.loadingOverlay,children:B.jsxs(p,{direction:`column`,gap:8,alignItems:`center`,children:[B.jsx(o,{size:`small`}),B.jsx(u,{variant:`body-sm-reg`,color:`secondary`,children:`Loading data...`})]})})]})},args:{selectable:!0,columns:b.map(e=>`accessorKey`in e&&e.accessorKey===`age`?{...e,size:100}:e),onScroll:V()}},G={name:`Virtualized Expandable Table`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=z.useState([]),{data:r,fetchNextPage:i,isFetching:a,isLoading:s}=lc({queryKey:[`people-expandable`,t],queryFn:async({pageParam:e})=>{let n=e*10;return await el(n,10,t)},initialPageParam:0,getNextPageParam:(e,t)=>t.length,placeholderData:sr},H),c=z.useMemo(()=>r?.pages.flatMap(e=>e.data)??[],[r]),l=r?.pages[0]?.meta.totalRowCount??0,d=c.length<l;return B.jsxs(`div`,{className:y.virtualizedTableWrapper,children:[B.jsx(g,{...e,data:c,onSortingChange:n,virtualized:!0,expandable:!0,infiniteScroll:{hasMore:d,isLoadingMore:a,onLoadMore:i},renderExpandedRow:e=>B.jsxs(p,{direction:`column`,gap:8,children:[B.jsxs(p,{direction:`column`,gap:4,children:[B.jsxs(u,{variant:`heading4`,children:[`Expanded Details for `,e.firstName]}),B.jsxs(u,{variant:`body-sm-reg`,children:[`ID: `,e.id]}),B.jsxs(u,{variant:`body-sm-reg`,children:[`Full Name: `,e.firstName,` `,e.lastName]}),B.jsxs(u,{variant:`body-sm-reg`,children:[`Status: `,e.status]})]}),B.jsx(g,{columns:[{accessorKey:`id`,header:`ID`},{accessorKey:`firstName`,header:`First Name`},{accessorKey:`lastName`,header:`Last Name`}],data:ae.slice(0,3)})]})}),s&&B.jsx(`div`,{className:y.loadingOverlay,children:B.jsxs(p,{direction:`column`,gap:8,alignItems:`center`,children:[B.jsx(o,{size:`small`}),B.jsx(u,{variant:`body-sm-reg`,color:`secondary`,children:`Loading data...`})]})})]})},args:{columns:b.map(e=>`accessorKey`in e&&e.accessorKey===`age`?{...e,size:100}:e),onScroll:V()}},K={name:`Virtualized Infinite Scroll`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=z.useState([]),{data:r,fetchNextPage:i,isFetching:a}=lc({queryKey:[`people-autofill`,t],queryFn:async({pageParam:e})=>{let n=e*5;return await el(n,5,t,60)},initialPageParam:0,getNextPageParam:(e,t)=>t.length,placeholderData:sr},H),o=z.useMemo(()=>r?.pages.flatMap(e=>e.data)??[],[r]),s=r?.pages[0]?.meta.totalRowCount??60,c=o.length<s;return B.jsx(`div`,{className:y.virtualizedTableWrapper,children:B.jsx(g,{...e,data:o,onSortingChange:n,virtualized:!0,infiniteScroll:{hasMore:c,isLoadingMore:a,onLoadMore:i}})})}},tl=[{label:`Single`,value:`single`},{label:`Relationship`,value:`relationship`},{label:`Complicated`,value:`complicated`}],nl={single:`Single`,relationship:`Relationship`,complicated:`Complicated`},q=1e3,rl=(e,t,n,r)=>e.map(e=>e.id===t?{...e,[n]:r}:e),il=(e,t)=>`accessorKey`in e&&e.accessorKey===t,J=e=>b.find(t=>il(t,e))??{accessorKey:e,header:e,cell:e=>e.getValue()},al=[{accessorKey:`id`,header:`ID`,size:60,cell:e=>B.jsx(`span`,{className:ue.readOnlyCell,children:e.getValue()})},{...J(`firstName`),editCell:e=>B.jsx(v,{cellContext:e,placeholder:`Enter first name`})},{...J(`lastName`),editCell:e=>B.jsx(v,{cellContext:e,placeholder:`Enter last name`})},{...J(`age`),size:100,editCell:e=>B.jsx(_,{cellContext:e,min:0,max:120})},{...J(`visits`),size:100,editCell:e=>B.jsx(_,{cellContext:e,min:0})},{...J(`status`),size:160,cell:e=>nl[e.getValue()],editCell:e=>B.jsx(ee,{cellContext:e,options:tl})},{...J(`progress`),editCell:e=>B.jsx(_,{cellContext:e,min:0,max:100})}],Y={name:`Virtualized Editable Table`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=z.useState(()=>x(0,q,[]).data);return B.jsx(`div`,{className:y.virtualizedTableWrapper,children:B.jsx(g,{...e,data:t,columns:al,virtualized:!0,onCellEdit:(e,t,r)=>{n(n=>rl(n,e.id,t,r))}})})}},X={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=z.useState(()=>x(0,q,[]).data);return B.jsx(g,{...e,data:t,virtualized:!0})},args:{controls:B.jsxs(p,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,width:`100%`,children:[B.jsx(l,{variant:`secondary`,size:`small`,children:`RED version V2`}),B.jsxs(p,{direction:`row`,gap:8,alignItems:`center`,children:[B.jsx(l,{variant:`secondary`,size:`small`,children:`Import RED`}),B.jsx(l,{variant:`secondary`,size:`small`,children:`Export RED`}),B.jsx(l,{size:`small`,children:`Actions`})]})]})}},Z={name:`Virtualized Resizable Columns`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=z.useState(()=>x(0,q,[]).data);return B.jsx(`div`,{className:y.virtualizedTableWrapper,children:B.jsx(g,{...e,data:t})})},args:{virtualized:!0,resizableColumns:!0}},Q={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=z.useState(()=>x(0,q,[]).data);return B.jsx(g,{...e,data:t})},args:{virtualized:!0,columnDisplay:!0,reorderableColumns:!0}},ol=[{accessorKey:`change`,header:`Change`,cell:e=>e.getValue(),size:140},{accessorKey:`owner`,header:`Owner`,cell:e=>e.getValue(),size:200},{accessorKey:`notes`,header:`Notes`,cell:e=>e.getValue(),size:420}],$={parameters:{docs:{source:{type:`code`}}},render:function(){let[e]=z.useState(()=>ce(q));return B.jsx(`div`,{className:y.virtualizedTableWrapper,children:B.jsx(g,{bordered:!0,fullWidth:!0,stickyHeader:!0,virtualized:!0,rowSize:`auto`,data:e,columns:ol})})}},sl=[`EmptyState`,`VirtualizedSelectable`,`VirtualizedExpandable`,`InfiniteScroll`,`VirtualizedEditable`,`VirtualizedWithControls`,`VirtualizedResizable`,`VirtualizedWithColumnDisplay`,`VirtualizedAutoRowHeight`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	args: {
		virtualized: true,
		data: [],
	},
}`,...U.parameters?.docs?.source},description:{story:`Virtualized table with inferred **no-data** empty state. Headers stay visible.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	name: 'Virtualized Selectable Table',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const pageSize = 10;
		const [sorting, setSorting] = useState<SortingState>([]);

		const {
			data: infiniteQueryData,
			fetchNextPage,
			isFetching,
			isLoading,
		} = useInfiniteQuery(
			{
				queryKey: ['people', sorting],
				queryFn: async ({ pageParam }) => {
					const start = pageParam * pageSize;
					return await fetchData(start, pageSize, sorting);
				},
				initialPageParam: 0,
				getNextPageParam: (_lastGroup, groups) => groups.length,
				placeholderData: keepPreviousData,
			},
			queryClient,
		);

		const flatData = useMemo(
			() => infiniteQueryData?.pages.flatMap((page) => page.data) ?? [],
			[infiniteQueryData],
		);

		const totalRows = infiniteQueryData?.pages[0]?.meta.totalRowCount ?? 0;
		const hasMore = flatData.length < totalRows;

		return (
			<div className={styles.virtualizedTableWrapper}>
				<DsTable
					{...args}
					data={flatData}
					onSortingChange={setSorting}
					virtualized={true}
					infiniteScroll={{
						hasMore,
						isLoadingMore: isFetching,
						onLoadMore: fetchNextPage,
					}}
				/>
				{isLoading && (
					<div className={styles.loadingOverlay}>
						<DsStack direction="column" gap={8} alignItems="center">
							<DsSpinner size="small" />
							<DsTypography variant="body-sm-reg" color="secondary">
								Loading data...
							</DsTypography>
						</DsStack>
					</div>
				)}
			</div>
		);
	},
	args: {
		selectable: true,
		columns: columns.map((col) => {
			if ('accessorKey' in col && col.accessorKey === 'age') {
				return {
					...col,
					size: 100,
				};
			}
			return col;
		}),
		onScroll: fn(),
	},
}`,...W.parameters?.docs?.source},description:{story:"Row virtualization with selection, backed by TanStack Query infinite scroll.\nKeep the flattened pages in `data`, wire `infiniteScroll` to the query's\n`fetchNextPage` / loading flags, and the table renders only visible rows —\nperformant even for very large datasets.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	name: 'Virtualized Expandable Table',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const pageSize = 10;
		const [sorting, setSorting] = useState<SortingState>([]);

		const {
			data: infiniteQueryData,
			fetchNextPage,
			isFetching,
			isLoading,
		} = useInfiniteQuery(
			{
				queryKey: ['people-expandable', sorting],
				queryFn: async ({ pageParam }) => {
					const start = pageParam * pageSize;
					return await fetchData(start, pageSize, sorting);
				},
				initialPageParam: 0,
				getNextPageParam: (_lastGroup, groups) => groups.length,
				placeholderData: keepPreviousData,
			},
			queryClient,
		);

		const flatData = useMemo(
			() => infiniteQueryData?.pages.flatMap((page) => page.data) ?? [],
			[infiniteQueryData],
		);

		const totalRows = infiniteQueryData?.pages[0]?.meta.totalRowCount ?? 0;
		const hasMore = flatData.length < totalRows;

		return (
			<div className={styles.virtualizedTableWrapper}>
				<DsTable
					{...args}
					data={flatData}
					onSortingChange={setSorting}
					virtualized={true}
					expandable={true}
					infiniteScroll={{
						hasMore,
						isLoadingMore: isFetching,
						onLoadMore: fetchNextPage,
					}}
					renderExpandedRow={(row) => (
						<DsStack direction="column" gap={8}>
							<DsStack direction="column" gap={4}>
								<DsTypography variant="heading4">Expanded Details for {row.firstName}</DsTypography>
								<DsTypography variant="body-sm-reg">ID: {row.id}</DsTypography>
								<DsTypography variant="body-sm-reg">
									Full Name: {row.firstName} {row.lastName}
								</DsTypography>
								<DsTypography variant="body-sm-reg">Status: {row.status}</DsTypography>
							</DsStack>

							<DsTable
								columns={[
									{
										accessorKey: 'id',
										header: 'ID',
									},
									{
										accessorKey: 'firstName',
										header: 'First Name',
									},
									{
										accessorKey: 'lastName',
										header: 'Last Name',
									},
								]}
								data={defaultData.slice(0, 3)}
							/>
						</DsStack>
					)}
				/>
				{isLoading && (
					<div className={styles.loadingOverlay}>
						<DsStack direction="column" gap={8} alignItems="center">
							<DsSpinner size="small" />
							<DsTypography variant="body-sm-reg" color="secondary">
								Loading data...
							</DsTypography>
						</DsStack>
					</div>
				)}
			</div>
		);
	},
	args: {
		columns: columns.map((col) => {
			if ('accessorKey' in col && col.accessorKey === 'age') {
				return {
					...col,
					size: 100,
				};
			}
			return col;
		}),
		onScroll: fn(),
	},
}`,...G.parameters?.docs?.source},description:{story:"Combine row virtualization with expandable rows. `renderExpandedRow` supplies\nthe detail content for each expanded row while the body stays virtualized.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	name: 'Virtualized Infinite Scroll',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const pageSize = 5;
		const totalRows = 60;
		const [sorting, setSorting] = useState<SortingState>([]);

		const {
			data: infiniteQueryData,
			fetchNextPage,
			isFetching,
		} = useInfiniteQuery(
			{
				queryKey: ['people-autofill', sorting],
				queryFn: async ({ pageParam }) => {
					const start = pageParam * pageSize;
					return await fetchData(start, pageSize, sorting, totalRows);
				},
				initialPageParam: 0,
				getNextPageParam: (_lastGroup, groups) => groups.length,
				placeholderData: keepPreviousData,
			},
			queryClient,
		);

		const flatData = useMemo(
			() => infiniteQueryData?.pages.flatMap((page) => page.data) ?? [],
			[infiniteQueryData],
		);

		const fetchedTotal = infiniteQueryData?.pages[0]?.meta.totalRowCount ?? totalRows;
		const hasMore = flatData.length < fetchedTotal;

		return (
			<div className={styles.virtualizedTableWrapper}>
				<DsTable
					{...args}
					data={flatData}
					onSortingChange={setSorting}
					virtualized={true}
					infiniteScroll={{
						hasMore,
						isLoadingMore: isFetching,
						onLoadMore: fetchNextPage,
					}}
				/>
			</div>
		);
	},
}`,...K.parameters?.docs?.source},description:{story:"When the first page returns too few rows to fill the viewport, `autoFill`\n(on by default) keeps requesting pages until the content becomes scrollable,\nso infinite scroll can take over. Wire `infiniteScroll` to your query's\n`fetchNextPage` and loading flags.",...K.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	name: 'Virtualized Editable Table',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data, setData] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);

		return (
			<div className={styles.virtualizedTableWrapper}>
				<DsTable
					{...args}
					data={data}
					columns={editableColumns}
					virtualized
					onCellEdit={(row: Person, columnId, value) => {
						setData((rows) => updateRow(rows, row.id, columnId as keyof Person, value as never));
					}}
				/>
			</div>
		);
	},
}`,...Y.parameters?.docs?.source},description:{story:`Inline editing works with row virtualization for large datasets. Scroll
through thousands of rows and double-click any editable cell to edit in place;
\`onCellEdit\` reports the row, column, and new value to persist.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);

		return <DsTable {...args} data={data} virtualized />;
	},
	args: {
		controls: (
			<DsStack direction="row" justifyContent="space-between" alignItems="center" width="100%">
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
		),
	},
}`,...X.parameters?.docs?.source},description:{story:"The pinned `controls` bar stays fixed above the header while the virtualized\nbody scrolls through a large dataset.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	name: 'Virtualized Resizable Columns',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);

		return (
			<div className={styles.virtualizedTableWrapper}>
				<DsTable {...args} data={data} />
			</div>
		);
	},
	args: {
		virtualized: true,
		resizableColumns: true,
	},
}`,...Z.parameters?.docs?.source},description:{story:`Row virtualization and column resize work together. Scroll a large
dataset and drag a header edge to resize; widths apply to virtualized
rows. Double-click a handle to restore the snapshotted width.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data] = useState(() => generatePersonData(0, VIRTUALIZED_ROW_COUNT, []).data);

		return <DsTable {...args} data={data} />;
	},
	args: {
		virtualized: true,
		columnDisplay: true,
		reorderableColumns: true,
	},
}`,...Q.parameters?.docs?.source},description:{story:"Row virtualization with the Columns button. Hidden columns drop out of every\nvirtualized row, and `reorderableColumns` lets users reorder columns from the popup.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const [data] = useState(() => generateChangeNotes(VIRTUALIZED_ROW_COUNT));

		return (
			<div className={styles.virtualizedTableWrapper}>
				<DsTable
					bordered
					fullWidth
					stickyHeader
					virtualized
					rowSize="auto"
					data={data}
					columns={changeNoteColumns}
				/>
			</div>
		);
	},
}`,...$.parameters?.docs?.source},description:{story:'`rowSize="auto"` with row virtualization. Each row is measured as it renders,\nso rows of different heights scroll without overlapping or leaving gaps.',...$.parameters?.docs?.description}}}})))()}cl();export{U as EmptyState,K as InfiniteScroll,$ as VirtualizedAutoRowHeight,Y as VirtualizedEditable,G as VirtualizedExpandable,Z as VirtualizedResizable,W as VirtualizedSelectable,Q as VirtualizedWithColumnDisplay,X as VirtualizedWithControls,sl as __namedExportsOrder,dc as default};