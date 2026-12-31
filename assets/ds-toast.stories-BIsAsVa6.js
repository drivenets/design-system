import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Dv8CcsZY.js";import{t as n}from"./react-DDri-pVZ.js";import{n as r}from"./classnames-CkMYu7oP.js";import{n as i,t as a}from"./ds-icon-Dv0FDW5r.js";import{n as o,t as s}from"./ds-button-v3-BC-rrvop.js";import{$ as c,C as l,G as u,J as d,K as f,Q as p,U,W,X,Z as _,_ as v,a as y,c as b,ct as x,g,h as ee,i as te,it as ne,m as re,n as ie,o as ae,p as oe,r as se,s as w,st,t as le,tt}from"./runtime-L9Gf1ApF.js";import{A as de,C,M as et,T as ue,c as nt,j as rt,k as it,l as at,n as ot,r as ce,t as ct,x as lt}from"./use-environment-context-CQiis7fB.js";import{h as ut,u as dt}from"./react-activity-DIQSEgAG.js";import{n as en,t as tn}from"./dismissable-layer-Bx2GzwxN.js";import{a as nn,n as rn,t as an}from"./raf-SUWSwofB.js";import{n as on,t as sn}from"./resize-observer-DuzmsqWY.js";import{n as cn,t as ln}from"./ds-typography-eC4FJMwP.js";import{n as un,t as dn}from"./ds-stack-BtOn75Xk.js";import{n as T,t as er}from"./ds-button-D50WsiVI.js";function E(e){"@babel/helpers - typeof";return E=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},E(e)}function tr(){return(tr=e((()=>{})))()}function nr(){return(nr=e((()=>{tr()})))()}function D(e,t,n){return(t=function(e){var t=function(e,t){if(E(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(E(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return E(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function rr(){return(rr=e((()=>{nr()})))()}function ir(){return(ir=e((()=>{})))()}function ar(e,t){return e.get(function(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}(e,t))}function or(){return(or=e((()=>{})))()}function sr(e,t){let n=new lr(({deltaMs:n})=>{if(n>=t)return e(),!1});return n.start(),()=>n.stop()}var O,cr,lr;function ur(){return(ur=e((()=>{rr(),ir(),or(),O=()=>performance.now(),cr=new WeakMap,lr=class{constructor(e){this.onTick=e,D(this,`frameId`,null),D(this,`pausedAtMs`,null),D(this,`context`,void 0),D(this,`cancelFrame`,()=>{this.frameId!==null&&(cancelAnimationFrame(this.frameId),this.frameId=null)}),D(this,`setStartMs`,e=>{this.context.startMs=e}),D(this,`start`,()=>{if(this.frameId!==null)return;let e=O();this.pausedAtMs===null?this.context.startMs=e:(this.context.startMs+=e-this.pausedAtMs,this.pausedAtMs=null),this.frameId=requestAnimationFrame(ar(cr,this))}),D(this,`pause`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=O())}),D(this,`stop`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=null)}),function(e,t,n){(function(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)})(e,t),t.set(e,n)}(this,cr,e=>{this.context.now=e,this.context.deltaMs=e-this.context.startMs,this.onTick(this.context)===!1?this.stop():this.frameId=requestAnimationFrame(ar(cr,this))}),this.context={now:0,startMs:O(),deltaMs:0}}get elapsedMs(){return this.pausedAtMs===null?O()-this.context.startMs:this.pausedAtMs-this.context.startMs}}})))()}var dr,k;function ei(){return(ei=e((()=>{ae(),dr=y(`toast`).parts(`group`,`root`,`title`,`description`,`actionTrigger`,`closeTrigger`),k=dr.build()})))()}var ti,ni,ri,ii,ai,oi,si,ci,li,ui,di;function A(){return(A=e((()=>{rn(),at(),dt(),sn(),ne(),ti=e=>`toast-group:${e}`,ni=(e,t)=>e.getById(`toast-group:${t}`),ri=(e,t)=>ut(ni(e,t),`[data-scope=toast][data-part=root]`),ii=e=>`toast:${e.id}`,ai=e=>e.getById(ii(e)),oi=e=>`toast:${e.id}:title`,si=e=>`toast:${e.id}:description`,ci=e=>e.getById(oi(e)),li=e=>e.getById(si(e)),ui=e=>`toast${e.id}:close`,di=e=>e.effect?.getTiming().iterations!==1/0})))()}function ea(e,t){return e??na[t]??na.DEFAULT}function ta(e,t){let{id:n,height:r}=t;e.context.set(`heights`,t=>{let i=t.find(e=>e.id===n);if(i)return i.height===r?t:t.map(e=>e.id===n?{...e,height:r}:e);let a=e.context.get(`toasts`),o=e=>a.findIndex(t=>t.id===e),s=o(n),c=t.findIndex(e=>{let t=o(e.id);return t===-1||t>s});return c===-1&&(c=t.length),[...t.slice(0,c),{id:n,height:r},...t.slice(c)]})}var na,ra;function ia(){return(ia=e((()=>{ue(),na={info:5e3,error:5e3,success:2e3,loading:1/0,warning:5e3,DEFAULT:5e3},ra=e=>typeof e==`string`?{left:e,right:e,bottom:e,top:e}:e})))()}function aa(e,t){let{context:n,prop:r,send:i,refs:a,computed:o}=e;return{getCount(){return n.get(`toasts`).length},getToasts(){return n.get(`toasts`)},getGroupProps(n={}){let{label:s=`Notifications`}=n,{hotkey:c}=r(`store`).attrs,l=c.join(`+`).replace(/Key/g,``).replace(/Digit/g,``),u=o(`placement`),[d,f=`center`]=u.split(`-`);return t.element({...k.group.attrs,dir:r(`dir`),tabIndex:-1,role:`region`,"aria-label":`${s}, ${u} (${l})`,id:ti(u),"data-placement":u,"data-side":d,"data-align":f,"aria-live":`polite`,"aria-relevant":`additions text`,"aria-atomic":`false`,style:function(e,t){let{prop:n,computed:r,context:i}=e,{offsets:a,gap:o}=n(`store`).attrs,s=i.get(`heights`),c=ra(a),l=n(`dir`)===`rtl`,u=t.replace(`-start`,l?`-right`:`-left`).replace(`-end`,l?`-left`:`-right`),d=u.includes(`right`),f=u.includes(`left`),p={position:`fixed`,pointerEvents:r(`count`)>0?void 0:`none`,display:`flex`,flexDirection:`column`,"--gap":`${o}px`,"--first-height":`${s[0]?.height||0}px`,"--viewport-offset-left":c.left,"--viewport-offset-right":c.right,"--viewport-offset-top":c.top,"--viewport-offset-bottom":c.bottom,zIndex:lt},U=`center`;return d&&(U=`flex-end`),f&&(U=`flex-start`),p.alignItems=U,u.includes(`top`)&&(p.top=`max(env(safe-area-inset-top, 0px), ${c.top})`),u.includes(`bottom`)&&(p.bottom=`max(env(safe-area-inset-bottom, 0px), ${c.bottom})`),u.includes(`left`)||(p.insetInlineEnd=`calc(env(safe-area-inset-right, 0px) + ${c.right})`),u.includes(`right`)||(p.insetInlineStart=`calc(env(safe-area-inset-left, 0px) + ${c.left})`),p}(e,u),onMouseEnter(e){i({type:`REGION.POINTER_ENTER`,placement:u,position:oa(e)})},onMouseMove(e){i({type:`REGION.POINTER_ENTER`,placement:u,position:oa(e)})},onMouseLeave(e){i({type:`REGION.POINTER_LEAVE`,placement:u,position:oa(e)})},onFocus(e){i({type:`REGION.FOCUS`,target:e.relatedTarget})},onBlur(e){a.get(`isFocusWithin`)&&!ce(e.currentTarget,e.relatedTarget)&&queueMicrotask(()=>i({type:`REGION.BLUR`}))}})},subscribe(e){return r(`store`).subscribe(()=>e(n.get(`toasts`)))}}}var oa;function sa(){return(sa=e((()=>{at(),ei(),A(),ia(),oa=e=>({x:e.clientX,y:e.clientY})})))()}function ca(e,t,n){for(let r=t;r>=0&&r<e.length;r+=n)if(e[r].dataset.state===`open`)return e[r];return null}var la,ua,da,eo;function to(){return(to=e((()=>{U(),tn(),l(),at(),ne(),A(),{guards:la,createMachine:ua}=W(),{and:da}=la,eo=ua({props({props:e}){return{dir:`ltr`,id:x(),...e,store:e.store}},initialState({prop:e}){return e(`store`).attrs.overlap?`overlap`:`stack`},refs(){return{lastFocusedEl:null,isFocusWithin:!1,isPointerWithin:!1,pointerPosition:null,layoutSettleCleanup:null,dismissableCleanup:void 0}},context({bindable:e}){return{toasts:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>e.id).join(`,`)})),heights:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>`${e.id}:${e.height}`).join(`,`)}))}},computed:{count:({context:e})=>e.get(`toasts`).length,overlap:({prop:e})=>e(`store`).attrs.overlap,placement:({prop:e})=>e(`store`).attrs.placement},effects:[`subscribeToStore`,`subscribeToLayout`,`trackDocumentVisibility`,`trackHotKeyPress`],watch({track:e,context:t,action:n}){e([()=>t.hash(`toasts`)],()=>{queueMicrotask(()=>{n([`removeStaleHeights`,`collapsedIfEmpty`,`setDismissableBranch`,`resetInteractionIfEmpty`])})}),e([()=>t.hash(`heights`)],()=>{n([`waitForLayoutSettle`])})},exit:[`clearDismissableBranch`,`clearLastFocusedEl`,`clearLayoutSettle`],on:{PAUSE_ALL:{actions:[`pauseToasts`]},RESUME_ALL:{actions:[`resumeToasts`]},"DOC.HOTKEY":{actions:[`focusRegionEl`]},"REGION.BLUR":[{guard:da(`isOverlapping`,`isPointerOut`),target:`overlap`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{guard:`isPointerOut`,target:`stack`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{actions:[`clearFocusWithin`]}],"TOAST.DISMISS":{actions:[`moveFocusOnDismiss`]},"TOAST.REMOVE":{actions:[`removeToast`,`waitForLayoutSettle`]},"TOAST.PAUSE":{actions:[`pauseToasts`]}},states:{stack:{on:{"REGION.POINTER_LEAVE":[{guard:`isLayoutSettling`,actions:[`setPointerPosition`]},{guard:`isOverlapping`,target:`overlap`,actions:[`clearPointerWithin`,`resumeToasts`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.OVERLAP":{target:`overlap`},"REGION.FOCUS":{actions:[`setLastFocusedEl`,`pauseToasts`]},"REGION.POINTER_ENTER":{actions:[`setPointerWithin`,`setPointerPosition`,`pauseToasts`]}}},overlap:{on:{"REGION.STACK":{target:`stack`},"REGION.POINTER_ENTER":{target:`stack`,actions:[`setPointerWithin`,`setPointerPosition`,`pauseToasts`]},"REGION.POINTER_LEAVE":[{guard:`isLayoutSettling`,actions:[`setPointerPosition`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.FOCUS":{target:`stack`,actions:[`setLastFocusedEl`,`pauseToasts`]}}}},implementations:{guards:{isOverlapping:({computed:e})=>e(`overlap`),isPointerOut:({refs:e})=>!e.get(`isPointerWithin`),isLayoutSettling:({refs:e})=>e.get(`layoutSettleCleanup`)!=null},effects:{subscribeToStore({context:e,prop:t}){let n=t(`store`);return e.set(`toasts`,n.getVisibleToasts()),n.subscribe(t=>{t.dismiss?e.set(`toasts`,e=>e.filter(e=>e.id!==t.id)):e.set(`toasts`,e=>{let n=e.findIndex(e=>e.id===t.id);return n===-1?[t,...e]:[...e.slice(0,n),{...e[n],...t},...e.slice(n+1)]})})},subscribeToLayout({prop:e,send:t}){return e(`store`).subscribeLayout(e=>{t({type:e?`REGION.STACK`:`REGION.OVERLAP`})})},trackHotKeyPress({prop:e,send:t}){return v(document,`keydown`,n=>{let{hotkey:r}=e(`store`).attrs;r.every(e=>n[e]||n.code===e)&&t({type:`DOC.HOTKEY`})},{capture:!0})},trackDocumentVisibility({prop:e,send:t,scope:n}){let{pauseOnPageIdle:r}=e(`store`).attrs;if(!r)return;let i=n.getDoc();return i.visibilityState===`hidden`&&t({type:`PAUSE_ALL`}),v(i,`visibilitychange`,()=>{t({type:i.visibilityState===`hidden`?`PAUSE_ALL`:`RESUME_ALL`})})}},actions:{setDismissableBranch({refs:e,context:t,computed:n,scope:r}){let i=t.get(`toasts`),a=n(`placement`),o=i.length>0;if(!o){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0);return}if(o&&e.get(`dismissableCleanup`))return;let s=en(()=>ni(r,a),{defer:!0,getRootNode:r.getRootNode});e.set(`dismissableCleanup`,s)},clearDismissableBranch({refs:e}){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0)},focusRegionEl({scope:e,computed:t}){queueMicrotask(()=>{ni(e,t(`placement`))?.focus()})},pauseToasts({prop:e}){e(`store`).pause()},resumeToasts({prop:e,refs:t,scope:n,event:r}){r.type===`REGION.BLUR`&&t.set(`isFocusWithin`,!1),e(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`||t.get(`isPointerWithin`)||t.get(`isFocusWithin`)||e(`store`).resume()},removeToast({prop:e,event:t}){e(`store`).remove(t.id)},removeStaleHeights({context:e}){let t=new Set(e.get(`toasts`).map(e=>e.id));e.set(`heights`,e=>{let n=e.filter(e=>t.has(e.id));return n.length===e.length?e:n})},setPointerPosition({refs:e,event:t}){t.position&&e.set(`pointerPosition`,t.position)},collapsedIfEmpty({send:e,computed:t}){!t(`overlap`)||t(`count`)>1||e({type:`REGION.OVERLAP`})},setLastFocusedEl({refs:e,event:t}){e.get(`isFocusWithin`)||(e.set(`isFocusWithin`,!0),e.set(`lastFocusedEl`,t.target??null))},moveFocusOnDismiss({refs:e,scope:t,computed:n,event:r}){if(r.focusVisible){let e=ri(t,n(`placement`)),r=e.findIndex(e=>ce(e,t.getActiveElement())),i=ca(e,r+1,1)??ca(e,r-1,-1);if(i){i.focus({preventScroll:!0});return}}let i=e.get(`lastFocusedEl`);r.focusVisible&&i?i.focus({preventScroll:!0}):t.getActiveElement()?.blur()},resetInteractionIfEmpty({refs:e,prop:t,scope:n,computed:r}){r(`count`)>0||(e.set(`isFocusWithin`,!1),e.set(`isPointerWithin`,!1),e.set(`pointerPosition`,null),e.set(`lastFocusedEl`,null),t(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`)||t(`store`).resume()},restoreFocusIfPointerOut({refs:e}){e.get(`lastFocusedEl`)&&!e.get(`isPointerWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},setPointerWithin({refs:e}){e.set(`isPointerWithin`,!0)},clearPointerWithin({refs:e}){e.set(`isPointerWithin`,!1),e.get(`lastFocusedEl`)&&!e.get(`isFocusWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null))},clearFocusWithin({refs:e}){e.set(`isFocusWithin`,!1)},clearLastFocusedEl({refs:e}){e.get(`lastFocusedEl`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},waitForLayoutSettle({refs:e,scope:t,computed:n,send:r}){e.get(`layoutSettleCleanup`)?.();let i=t.getDoc(),a=n(`placement`),o=()=>{let n=e.get(`pointerPosition`);return n?ce(ni(t,a),i.elementFromPoint(n.x,n.y)):!1},s=tt(v(i,`pointermove`,t=>{e.set(`pointerPosition`,{x:t.clientX,y:t.clientY})}),v(i,`pointerout`,t=>{t.relatedTarget||e.set(`pointerPosition`,null)}),function(e,t){let n=an.create(),r=!1,i=()=>{let a=e().flatMap(e=>e.getAnimations?.()??[]).filter(di);if(!a.length)return t();Promise.allSettled(a.map(e=>e.finished)).then(()=>{r||n.request(i)})};return n.request(i),()=>{r=!0,n.cancel()}}(()=>ri(t,a),()=>{s(),e.set(`layoutSettleCleanup`,null),e.get(`isPointerWithin`)&&!o()&&r({type:`REGION.POINTER_LEAVE`,placement:a})}));e.set(`layoutSettleCleanup`,s)},clearLayoutSettle({refs:e}){e.get(`layoutSettleCleanup`)?.(),e.set(`layoutSettleCleanup`,null)}}}})})))()}var no;function ro(){return(ro=e((()=>{ue(),p(),ei(),A(),ia(),no={closeTriggerLabel:`Dismiss notification`}})))()}function io(e){let t=e.style.height;e.style.height=`auto`;let n=e.offsetHeight;return e.style.height=t,n}var ao,oo,so,co,lo,uo;function es(){return(es=e((()=>{U(),at(),rn(),ur(),A(),ia(),{guards:ao,createMachine:oo,choose:so}=W(),{not:co,and:lo}=ao,uo=oo({props({props:e}){return d(e,[`id`,`type`,`parent`,`removeDelay`],`toast`),{closable:!0,...e,duration:ea(e.duration,e.type)}},initialState({prop:e}){return e(`message`)===`DISMISS`?`dismissing`:e(`type`)===`loading`||e(`duration`)===1/0||e(`paused`)?`visible:persist`:`visible`},context({prop:e,bindable:t}){return{remainingTime:t(()=>({defaultValue:ea(e(`duration`),e(`type`))})),createdAt:t(()=>({defaultValue:Date.now()})),mounted:t(()=>({defaultValue:!1})),initialHeight:t(()=>({defaultValue:0})),rendered:t(()=>({defaultValue:{title:!0,description:!0}})),layoutAtDismiss:t(()=>({defaultValue:null}))}},refs(){return{closeTimerStartTime:Date.now(),lastCloseStartTimerStartTime:0}},computed:{zIndex:({prop:e})=>{let t=e(`parent`).context.get(`toasts`),n=t.findIndex(t=>t.id===e(`id`));return t.length-n},height:({prop:e,context:t})=>{let n=t.get(`layoutAtDismiss`);return n?n.height:e(`parent`).context.get(`heights`).find(t=>t.id===e(`id`))?.height??0},heightIndex:({prop:e})=>e(`parent`).context.get(`heights`).findIndex(t=>t.id===e(`id`)),frontmost:({prop:e})=>e(`index`)===0,heightBefore:({prop:e})=>{let t=e(`parent`).context.get(`heights`),n=t.findIndex(t=>t.id===e(`id`));return t.reduce((e,t,r)=>r>=n?e:e+t.height,0)},offset:({prop:e,context:t,computed:n})=>{let r=t.get(`layoutAtDismiss`);if(r)return r.offset;let i=n(`heightIndex`);if(i===-1)return 0;let{gap:a}=e(`parent`).prop(`store`).attrs;return i*a+n(`heightBefore`)},shouldPersist:({prop:e})=>e(`type`)===`loading`||e(`duration`)===1/0},watch({track:e,prop:t,send:n}){e([()=>t(`message`)],()=>{let e=t(`message`);e&&n({type:e,src:`programmatic`})}),e([()=>t(`paused`)],()=>{n({type:t(`paused`)?`PAUSE`:`RESUME`})}),e([()=>t(`type`),()=>t(`duration`)],()=>{n({type:`UPDATE`})})},on:{UPDATE:[{guard:lo(`isVisible`,`shouldPause`),target:`visible:persist`,actions:[`resetCloseTimer`]},{guard:`isVisible`,target:`visible:updating`,actions:[`resetCloseTimer`]}],MEASURE:{guard:`isVisible`,actions:[`measureHeight`]}},entry:so([{guard:`isVisible`,actions:[`setMounted`,`measureHeight`,`invokeOnVisible`]},{actions:[`setMounted`,`invokeOnVisible`]}]),effects:[`trackContent`],states:{"visible:updating":{tags:[`visible`,`updating`],effects:[`waitForNextTick`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`},SHOW:{target:`visible`}}},"visible:persist":{tags:[`visible`,`paused`],on:{RESUME:{guard:co(`shouldPause`),target:`visible`,actions:[`setCloseTimer`]},DISMISS:{target:`dismissing`}}},visible:{tags:[`visible`],effects:[`waitForDuration`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`,actions:[`syncRemainingTime`]}}},dismissing:{entry:[`setLayoutAtDismiss`,`removeHeight`,`notifyParentOfDismiss`,`invokeOnDismiss`],effects:[`waitForRemoveDelay`],on:{REMOVE:{target:`unmounted`,actions:[`notifyParentToRemove`]}}},unmounted:{entry:[`invokeOnUnmount`]}},implementations:{effects:{waitForRemoveDelay({prop:e,send:t}){return sr(()=>{t({type:`REMOVE`,src:`timer`})},e(`removeDelay`))},waitForDuration({send:e,context:t,computed:n}){if(!n(`shouldPersist`))return sr(()=>{e({type:`DISMISS`,src:`timer`})},t.get(`remainingTime`))},waitForNextTick({send:e}){return sr(()=>{e({type:`SHOW`,src:`timer`})},0)},trackContent({scope:e,prop:t,context:n,state:r}){return nn(()=>{let i=ai(e);if(!i)return;let a=()=>{if(!r.hasTag(`visible`)||!i.isConnected)return;let e=io(i);ta(t(`parent`),{id:t(`id`),height:e})},o=()=>{n.set(`rendered`,{title:!!ci(e),description:!!li(e)})};return o(),function(e,t){let{filter:n=()=>!0,onChange:r,onMutate:i}=t,a=nt(e),o=an.create(),s=()=>o.request(r),c,l=()=>{c?.();let t=Array.from(e.children).filter(n);c=tt(...t.map(e=>on.observe(e,s)))};l();let u=new a.MutationObserver(()=>{o.cancel(),r(),i?.(),l()});return u.observe(e,{childList:!0,subtree:!0,characterData:!0}),()=>{u.disconnect(),c?.(),o.cancel()}}(i,{filter:e=>!e.hasAttribute(`data-ghost`),onChange:a,onMutate:o})})}},guards:{isVisible:({state:e})=>e.hasTag(`visible`),shouldPause:({computed:e,prop:t})=>e(`shouldPersist`)||!!t(`paused`)},actions:{setMounted({context:e}){nn(()=>{e.set(`mounted`,!0)})},measureHeight({scope:e,prop:t,context:n}){queueMicrotask(()=>{let r=ai(e);if(!r)return;let i=io(r);n.set(`initialHeight`,i);let a={id:t(`id`),height:i};ta(t(`parent`),a)})},setLayoutAtDismiss({context:e,computed:t}){e.set(`layoutAtDismiss`,{offset:t(`offset`),height:t(`height`)})},removeHeight({prop:e}){{let t=e(`parent`),n=e(`id`);t.context.set(`heights`,e=>e.some(e=>e.id===n)?e.filter(e=>e.id!==n):e)}},setCloseTimer({refs:e}){e.set(`closeTimerStartTime`,Date.now())},resetCloseTimer({context:e,refs:t,prop:n}){t.set(`closeTimerStartTime`,Date.now()),e.set(`remainingTime`,ea(n(`duration`),n(`type`)))},syncRemainingTime({context:e,refs:t}){e.set(`remainingTime`,e=>{let n=t.get(`closeTimerStartTime`),r=Date.now()-n;return t.set(`lastCloseStartTimerStartTime`,Date.now()),e-r})},notifyParentToRemove({prop:e}){e(`parent`).send({type:`TOAST.REMOVE`,id:e(`id`)})},notifyParentOfDismiss({prop:e,scope:t}){let n=t.getActiveElement();if(!ce(ai(t),n))return;let r=!!n?.matches(`:focus-visible`);e(`parent`).send({type:`TOAST.DISMISS`,focusVisible:r})},invokeOnDismiss({prop:e,event:t}){e(`parent`).prop(`store`).dismiss(e(`id`)),e(`onStatusChange`)?.({status:`dismissing`,src:t.src})},invokeOnUnmount({prop:e}){e(`onStatusChange`)?.({status:`unmounted`})},invokeOnVisible({prop:e}){e(`onStatusChange`)?.({status:`visible`})}}}})})))()}function ts(e={}){let t=ns(e,{placement:`bottom`,overlap:!1,max:24,gap:16,offsets:`1rem`,hotkey:[`altKey`,`KeyT`],removeDelay:200,pauseOnPageIdle:!0}),n=[],r=[],i=new Set,a=[],o=new Set,s=new Map,c=!1,l=new Set,u=e=>{n.push(e);let t=!0;return()=>{if(!t)return;t=!1;let r=n.indexOf(e);r!==-1&&n.splice(r,1)}},d=[],f=!1,p=(...e)=>{if(d.push(...e),f)return e;f=!0;try{for(;d.length;){let e=d.shift();n.slice().forEach(t=>t(e))}}finally{f=!1,d.length=0}return e},U=e=>{r.length>=t.max?a.push(e):(r.unshift(e),p(e))},W=()=>{for(a=os(a);a.length>0&&r.length<t.max;){let e=a.shift();if(e){let t={...e,paused:c||e.paused};r.unshift(t),p(t)}}},_=e=>{let n=e.id??`toast:${x()}`,l=r.find(e=>e.id===n)??a.find(e=>e.id===n);if(o.has(n))return n;if(rt(e,`promise`)&&e.promise!==l?.promise&&s.delete(n),i.delete(n),l){let t={...l,...e,id:n};r.some(e=>e.id===n)?(r=r.map(e=>e.id===n?t:e),p(t)):a=a.map(e=>e.id===n?t:e)}else{let r={id:n,duration:t.duration,removeDelay:t.removeDelay,type:is,...e,gap:t.gap,paused:c},i=r.priority??as(r.type,!!r.action);U({...r,priority:i})}return n},v=e=>{let t=e==null?[...r,...a]:[...r,...a].filter(t=>t.id===e),n=e==null?r:r.filter(t=>t.id===e);return t.forEach(e=>{i.add(e.id),o.delete(e.id),s.delete(e.id)}),e!=null&&i.add(e),r=e==null?[]:r.filter(t=>t.id!==e),a=e==null?[]:a.filter(t=>t.id!==e),e!=null&&!n.length&&p({id:e,dismiss:!0}),p(...n.map(e=>({id:e.id,dismiss:!0}))),W(),e},y=e=>_({...e,type:`error`}),b=e=>_({...e,type:`success`}),g=e=>_({...e,type:`info`}),ee=e=>_({...e,type:`warning`}),te=e=>_({...e,type:`loading`}),ne=()=>r.filter(e=>!i.has(e.id)),re=()=>r.length,ie=(e,t,n={})=>{if(!t||!t.loading){X(`[zag-js > toast] toaster.promise() requires at least a 'loading' option to be specified`);return}let i=_({...n,...t.loading,promise:e,type:`loading`}),c=Symbol();(r.find(e=>e.id===i)??a.find(e=>e.id===i))?.promise===e&&!o.has(i)&&s.set(i,c);let l=()=>s.get(i)===c&&!o.has(i),u=!0,d,f=st(e).then(async e=>{if(d=[`resolve`,e],ss(e)&&!e.ok){u=!1;let r=st(t.error,`HTTP Error! status: ${e.status}`);l()&&_({...n,...r,id:i,type:`error`})}else if(t.success!==void 0){u=!1;let r=st(t.success,e);l()&&_({...n,...r,id:i,type:r.type??`success`})}}).catch(async e=>{if(d=[`reject`,e],t.error!==void 0){u=!1;let r=st(t.error,e);l()&&_({...n,...r,id:i,type:`error`})}}).finally(()=>{u&&l()&&v(i),s.get(i)===c&&s.delete(i),t.finally?.()});return{id:i,unwrap:()=>new Promise((e,t)=>f.then(()=>d[0]===`reject`?t(d[1]):e(d[1])).catch(t))}},ae=(e,t)=>{if(o.has(e))return e;if(typeof t!=`function`)return _({...t,id:e});let n=r.find(t=>t.id===e)??a.find(t=>t.id===e);if(!n)return e;let i={...t({...n}),id:e};return o.has(e)?e:r.some(t=>t.id===e)||a.some(t=>t.id===e)?_(i):e},oe=(e,t)=>{let n=[];r=r.map(r=>{if(t!=null&&r.id!==t||o.has(r.id))return r;let i={...r,...e};return n.push(i),i}),a=a.map(n=>t==null||n.id===t?{...n,...e}:n),p(...n)};return{attrs:t,subscribe:u,create:_,update:ae,remove:v,dismiss:e=>{let t=a.filter(t=>e==null||t.id===e);a=a.filter(t=>e!=null&&t.id!==e),t.forEach(e=>{i.add(e.id),s.delete(e.id)});let n=r.filter(t=>(e==null||t.id===e)&&!o.has(t.id));n.forEach(e=>o.add(e.id)),r=r.map(e=>o.has(e.id)?{...e,message:`DISMISS`}:e),p(...n.map(e=>({...e,message:`DISMISS`})))},error:y,success:b,info:g,warning:ee,loading:te,getVisibleToasts:ne,getCount:re,promise:ie,pause:e=>{e??(c=!0),oe({paused:!0},e)},resume:e=>{e??(c=!1),oe({paused:!1},e)},isVisible:e=>!i.has(e)&&!!r.find(t=>t.id===e),isDismissed:e=>i.has(e),expand:()=>l.forEach(e=>e(!0)),collapse:()=>l.forEach(e=>e(!1)),subscribeLayout:e=>(l.add(e),()=>{l.delete(e)})}}var ns,rs,is,as,os,ss;function cs(){return(cs=e((()=>{p(),et(),ne(),ns=(e,t)=>({...t,..._(e)}),rs={error:[1,2],warning:[3,6],loading:[4,5],success:[5,7],info:[6,8]},is=`info`,as=(e,t)=>{let n=e??is,[r,i]=rt(rs,n)?rs[n]:rs[is];return t?r:i},os=e=>e.sort((e,t)=>(e.priority??as(e.type,!!e.action))-(t.priority??as(t.type,!!t.action))),ss=e=>e&&typeof e==`object`&&`ok`in e&&typeof e.ok==`boolean`&&`status`in e&&typeof e.status==`number`})))()}var ls;function us(){return(us=e((()=>{sa(),to(),ei(),ro(),es(),cs(),ls={connect:aa,machine:eo}})))()}var ds;function ec(){return(ec=e((()=>{us(),ds=e=>ts(e)})))()}var tc,j;function M(){return(M=e((()=>{de(),[tc,j]=it({name:`ToastContext`,hookName:`useToastContext`,providerName:`<ToastProvider />`})})))()}var nc,rc,ic;function ac(){return(ac=e((()=>{u(),nc=n(),b(),M(),rc=t(),ic=nc.forwardRef((e,t)=>{let n=j(),r=f(n.getActionTriggerProps(),e);return rc.jsx(w.button,{...r,ref:t})}),ic.displayName=`ToastActionTrigger`})))()}var oc,sc,cc;function lc(){return(lc=e((()=>{u(),oc=n(),b(),M(),sc=t(),cc=oc.forwardRef((e,t)=>{let n=j(),r=f(n.getCloseTriggerProps(),e);return sc.jsx(w.button,{...r,ref:t})}),cc.displayName=`ToastCloseTrigger`})))()}var uc;function dc(){return(dc=e((()=>{M(),uc=e=>e.children(j())})))()}var el,tl,nl;function rl(){return(rl=e((()=>{u(),el=n(),b(),M(),tl=t(),nl=el.forwardRef((e,t)=>{let n=j(),r=f(n.getDescriptionProps(),e);return tl.jsx(w.div,{...r,ref:t})}),nl.displayName=`ToastDescription`})))()}var il,N,al;function ol(){return(ol=e((()=>{u(),il=n(),b(),M(),N=t(),al=il.forwardRef((e,t)=>{let{asChild:n,children:r,...i}=e,a=j(),o=f(a.getRootProps(),i),s=e=>N.jsxs(N.Fragment,{children:[N.jsx(`div`,{...a.getGhostBeforeProps()}),e,N.jsx(`div`,{...a.getGhostAfterProps()})]});return N.jsx(w.div,{...o,asChild:n,ref:t,children:n?il.isValidElement(r)?il.cloneElement(r,void 0,s(r.props.children)):r:s(r)})}),al.displayName=`ToastRoot`})))()}var sl,cl,ll;function ul(){return(ul=e((()=>{u(),sl=n(),b(),M(),cl=t(),ll=sl.forwardRef((e,t)=>{let n=j(),r=f(n.getTitleProps(),e);return cl.jsx(w.div,{...r,ref:t})}),ll.displayName=`ToastTitle`})))()}var dl,eu,tu,nu;function ru(){return(ru=e((()=>{u(),oe(),ee(),us(),dl=n(),ct(),se(),b(),M(),eu=t(),tu=dl.forwardRef((e,t)=>{let{toaster:n,children:r,label:i,dir:a,getRootNode:o,...s}=e,c=te(),l=ot(),u=g(ls.machine,{store:n,id:dl.useId(),dir:a??c?.dir,getRootNode:o??l?.getRootNode}),d=ls.connect(u,re),p=f(d.getGroupProps({label:i}),s);return eu.jsx(w.div,{...p,ref:t,children:d.getToasts().map((e,t)=>eu.jsx(nu,{value:e,parent:u,index:t,children:e=>r(e)},e.id))})}),tu.displayName=`Toaster`,nu=e=>{let t=ot(),n={...e.value,parent:e.parent,index:e.index,getRootNode:t.getRootNode},r=function(e,t){let{state:n,send:r,prop:i,scope:a,context:o,computed:s}=e,l=c(no,i(`translations`)),u=n.hasTag(`visible`),d=n.hasTag(`paused`),f=o.get(`mounted`),p=o.get(`rendered`),U=s(`frontmost`),W=i(`parent`).computed(`placement`),X=i(`type`),_=i(`parent`).state.matches(`stack`),v=i(`title`),y=i(`description`),b=i(`action`),[x,g=`center`]=W.split(`-`);return{type:X,title:v,description:y,placement:W,visible:u,paused:d,closable:!!i(`closable`),pause(){i(`parent`).prop(`store`).pause(i(`id`))},resume(){i(`parent`).prop(`store`).resume(i(`id`))},dismiss(){r({type:`DISMISS`,src:`programmatic`})},getRootProps(){return t.element({...k.root.attrs,dir:i(`dir`),id:ii(a),"data-state":u?`open`:`closed`,"data-type":X,"data-placement":W,"data-align":g,"data-side":x,"data-mounted":C(f),"data-paused":C(d),"data-first":C(U),"data-sibling":C(!U),"data-stack":C(_),"data-overlap":C(!_),role:`status`,"aria-atomic":`true`,"aria-describedby":y&&p.description?si(a):void 0,"aria-labelledby":v&&p.title?oi(a):void 0,tabIndex:0,style:function(e,t){let{prop:n,context:r,computed:i}=e,[a]=n(`parent`).computed(`placement`).split(`-`),o=r.get(`mounted`),s=r.get(`remainingTime`),c=i(`height`),l=i(`frontmost`),u=!l,d=n(`parent`).state.matches(`stack`),f=!d,p=n(`type`)===`loading`?2**53-1:s,U=i(`offset`),W={position:`absolute`,pointerEvents:`auto`,"--opacity":`0`,"--remove-delay":`${n(`removeDelay`)}ms`,"--duration":`${p}ms`,"--initial-height":`${c}px`,"--offset":`${U}px`,"--index":n(`index`),"--z-index":i(`zIndex`),"--lift-amount":`calc(var(--lift) * var(--gap))`,"--y":`100%`,"--x":`0`},X=e=>Object.assign(W,e);return a===`top`?X({top:`0`,"--sign":`-1`,"--y":`-100%`,"--lift":`1`}):a===`bottom`&&X({bottom:`0`,"--sign":`1`,"--y":`100%`,"--lift":`-1`}),o&&(X({"--y":`0`,"--opacity":`1`}),d&&X({"--y":`calc(var(--lift) * var(--offset))`,"--height":`var(--initial-height)`})),t||X({"--opacity":`0`,pointerEvents:`none`}),u&&f&&(X({"--base-scale":`var(--index) * 0.05 + 1`,"--y":`calc(var(--lift-amount) * var(--index))`,"--scale":`calc(-1 * var(--base-scale))`,"--height":`var(--first-height)`}),t||X({"--y":`calc(var(--sign) * 40%)`})),u&&d&&!t&&X({"--y":`calc(var(--lift) * var(--offset) + var(--lift) * -100%)`}),l&&!t&&X({"--y":`calc(var(--lift) * -100%)`}),W}(e,u),onKeyDown(e){e.defaultPrevented||e.key==`Escape`&&(r({type:`DISMISS`,src:`keyboard`}),e.preventDefault())}})},getGhostBeforeProps(){return t.element({"data-ghost":`before`,style:function(e,t){let{computed:n}=e,r={position:`absolute`,inset:`0`,scale:`1 2`,pointerEvents:t?`none`:`auto`};return n(`frontmost`)&&!t&&(e=>Object.assign(r,e))({height:`calc(var(--initial-height) + 80%)`}),r}(e,u)})},getGhostAfterProps(){return t.element({"data-ghost":`after`,style:{position:`absolute`,left:`0`,height:`calc(var(--gap) + 2px)`,bottom:`100%`,width:`100%`}})},getTitleProps(){return t.element({...k.title.attrs,id:oi(a)})},getDescriptionProps(){return t.element({...k.description.attrs,id:si(a)})},getActionTriggerProps(){return t.button({...k.actionTrigger.attrs,type:`button`,onClick(e){e.defaultPrevented||(b?.onClick?.(),r({type:`DISMISS`,src:`user`}))}})},getCloseTriggerProps(){return t.button({id:ui(a),...k.closeTrigger.attrs,type:`button`,"aria-label":l?.closeTriggerLabel,onClick(e){e.defaultPrevented||r({type:`DISMISS`,src:`user`})}})}}}(g(uo,{...n}),re);return eu.jsx(tc,{value:r,children:e.children(e.value)})},nu.displayName=`ToastActor`})))()}var P;function iu(){return(iu=e((()=>{ie(),ac(),lc(),dc(),rl(),ol(),ul(),P=le({ActionTrigger:()=>ic,CloseTrigger:()=>cc,Context:()=>uc,Description:()=>nl,Root:()=>al,Title:()=>ll})})))()}var au,ou,su;function cu(){return(cu=e((()=>{au=`_actions_1ookg_40`,ou=`_icon_1ookg_81`,su={"slide-in":`_slide-in_1ookg_129`,"fade-out":`_fade-out_1ookg_129`,actions:au,icon:ou}})))()}function lu(e){return F.jsx(I,{...e})}var uu,F,du,I,ed;function td(){return(td=e((()=>{uu=r(),iu(),ru(),cu(),o(),a(),ln(),F=t(),du={success:`check_circle`,info:`info`,warning:`warning`,error:`do_not_disturb_on`},I=e=>{let t=uu.c(20),{style:n,className:r,variant:a,title:o,description:c,onDismiss:l,actions:u}=e,d=a===void 0?`info`:a,f;t[0]===u?f=t[1]:(f=u&&F.jsx(`div`,{className:su.actions,children:u}),t[0]=u,t[1]=f);let p=f,U=du[d],W,X,_;t[2]===U?W=t[3]:(W=F.jsx(i,{icon:U,size:`tiny`,filled:!0,className:su.icon}),t[2]=U,t[3]=W),t[4]===o?X=t[5]:(X=o&&F.jsx(cn,{variant:`heading4`,asChild:!0,children:F.jsx(P.Title,{children:o})}),t[4]=o,t[5]=X),t[6]===c?_=t[7]:(_=c&&F.jsx(cn,{variant:`body-sm-reg`,asChild:!0,children:F.jsx(P.Description,{children:c})}),t[6]=c,t[7]=_);let v=!o&&p,y,b;t[8]===Symbol.for(`react.memo_cache_sentinel`)?(y=F.jsx(s,{variant:`tertiary`,color:`light`,size:`small`,icon:`close`}),t[8]=y):y=t[8],t[9]===l?b=t[10]:(b=F.jsx(P.CloseTrigger,{onClick:l,asChild:!0,children:y}),t[9]=l,t[10]=b);let x=o&&p,g;return t[11]!==r||t[12]!==n||t[13]!==x||t[14]!==W||t[15]!==X||t[16]!==_||t[17]!==v||t[18]!==b?(g=F.jsxs(P.Root,{style:n,className:r,children:[W,X,_,v,b,x]}),t[11]=r,t[12]=n,t[13]=x,t[14]=W,t[15]=X,t[16]=_,t[17]=v,t[18]=b,t[19]=g):g=t[19],g},ed=e=>{let t=uu.c(2),{toaster:n}=e,r;return t[0]===n?r=t[1]:(r=F.jsx(tu,{toaster:n,children:lu}),t[0]=n,t[1]=r),r},I.displayName=`DsToast`,ed.displayName=`DsToastGroup`,I.__docgenInfo={description:`Design system Toast component
This component is used within the Toaster render function`,methods:[],displayName:`DsToast`,props:{variant:{required:!1,tsType:{name:`toastVariants[number]`,raw:`(typeof toastVariants)[number]`},description:`Toast type that determines styling and icon`,defaultValue:{value:`'info'`,computed:!1}},title:{required:!1,tsType:{name:`ReactNode`},description:`Toast title`},description:{required:!1,tsType:{name:`ReactNode`},description:`Toast description/message`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Additional styles to apply to the component`},actions:{required:!1,tsType:{name:`ReactNode`},description:`Optional action buttons to be rendered inside the component`},onDismiss:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Callback when toast is dismissed`}}},ed.__docgenInfo={description:`Design system Toast Group component that wraps the Toaster`,methods:[],displayName:`DsToastGroup`,props:{toaster:{required:!0,tsType:{name:`CreateToasterReturn`},description:``}}}})))()}var nd,rd,id,ad,od,L,R;function sd(){return(sd=e((()=>{nd=r(),rd=n(),ec(),td(),id=t(),ad=rd.createContext(null),od=e=>t=>e.create({...t,type:t.variant??`info`,duration:t.persistent?1/0:t.duration||6e3}),L=e=>{let t=nd.c(17),{children:n,max:r}=e,i=r===void 0?3:r,a,o,s,c;t[0]===i?(a=t[1],o=t[2]):(o=ds({placement:`top`,gap:24,max:i}),a=od(o),t[0]=i,t[1]=a,t[2]=o),t[3]===o?s=t[4]:(s=()=>o.dismiss(),t[3]=o,t[4]=s),t[5]!==a||t[6]!==s||t[7]!==o.dismiss||t[8]!==o.getCount||t[9]!==o.getVisibleToasts?(c={createToast:a,dismissToast:o.dismiss,dismissAllToasts:s,getToasts:o.getVisibleToasts,getToastsCount:o.getCount},t[5]=a,t[6]=s,t[7]=o.dismiss,t[8]=o.getCount,t[9]=o.getVisibleToasts,t[10]=c):c=t[10];let l=c,u,d;return t[11]===o?u=t[12]:(u=id.jsx(ed,{toaster:o}),t[11]=o,t[12]=u),t[13]!==n||t[14]!==l||t[15]!==u?(d=id.jsxs(ad.Provider,{value:l,children:[n,u]}),t[13]=n,t[14]=l,t[15]=u,t[16]=d):d=t[16],d},R=()=>{let e=rd.useContext(ad);if(!e)throw Error(`useToast must be used within a ToastProvider`);return e},L.displayName=`DsToastProvider`,L.__docgenInfo={description:``,methods:[],displayName:`DsToastProvider`,props:{max:{required:!1,tsType:{name:`number`},description:`The maximum number of toasts to display (recommended 3 - 5)
@default 3`,defaultValue:{value:`3`,computed:!1}},children:{required:!0,tsType:{name:`ReactNode`},description:`The children of the toast provider`}}}})))()}var cd;function ld(){return(ld=e((()=>{cd=[`info`,`success`,`warning`,`error`]})))()}var z,ud,B,dd,V,H,m,h,G,K,q,J,Y,S,ef,tf,nf,rf,af,of,Z,Q,$,sf;function cf(){return(cf=e((()=>{z=r(),ud=n(),td(),sd(),ld(),er(),o(),un(),B=t(),dd={title:`Components/Toast`,component:I,parameters:{layout:`centered`,a11y:{test:`error`},docs:{description:{component:"Temporary, non-blocking messages surfaced through `DsToastProvider` and the `useToaster` hook. Toasts are created imperatively from an event handler, so every example wraps a trigger in the provider."}}},argTypes:{variant:{control:{type:`select`},options:cd}}},V={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`success`,title:`Success!`,description:`Your action was completed successfully.`}),children:`Show success toast`}),e[0]=t,e[1]=n),n},{})})},H={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Information`,description:`Here is some helpful information for you.`}),children:`Show info toast`}),e[0]=t,e[1]=n),n},{})})},m={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Warning`,description:`Please be aware of this important notice.`}),children:`Show warning toast`}),e[0]=t,e[1]=n),n},{})})},h={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`error`,title:`Error`,description:`Something went wrong. Please try again.`,persistent:!0}),children:`Show error toast`}),e[0]=t,e[1]=n),n},{})})},G={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,description:`Something went wrong. Please try again.`}),children:`Show toast without title`}),e[0]=t,e[1]=n),n},{})})},K={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(3),{createToast:t,dismissToast:n}=R(),r;return e[0]!==t||e[1]!==n?(r=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>{let e=t({variant:`success`,description:`Item deleted.`,persistent:!0,actions:B.jsx(s,{variant:`secondary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Undo`})})},children:`Show toast with inline action`}),e[0]=t,e[1]=n,e[2]=r):r=e[2],r},{})})},q={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(3),{createToast:t,dismissToast:n}=R(),r;return e[0]!==t||e[1]!==n?(r=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>{let e=t({variant:`warning`,title:`File upload failed`,description:`Your file could not be uploaded.`,persistent:!0,actions:B.jsxs(B.Fragment,{children:[B.jsx(s,{variant:`tertiary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Cancel`}),B.jsx(s,{variant:`secondary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Retry`})]})})},children:`Show toast with actions`}),e[0]=t,e[1]=n,e[2]=r):r=e[2],r},{})})},J={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Important notice`,description:`This is a longer message that demonstrates how the toast handles extended content. `.repeat(30),persistent:!0}),children:`Show long content toast`}),e[0]=t,e[1]=n),n},{})})},Y={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Sync in progress`,description:`This toast stays until you close it.`,persistent:!0}),children:`Show persistent toast`}),e[0]=t,e[1]=n),n},{})})},S={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(9),{createToast:t,dismissAllToasts:n}=R(),r;e[0]===t?r=e[1]:(r=()=>{t({variant:`success`,title:`First toast`,description:`This is the first message.`}),t({variant:`info`,title:`Second toast`,description:`This is the second message.`}),t({variant:`warning`,title:`Third toast`,description:`This is the third message.`})},e[0]=t,e[1]=r);let i=r,a,o,s;return e[2]===i?a=e[3]:(a=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:i,children:`Show multiple toasts`}),e[2]=i,e[3]=a),e[4]===n?o=e[5]:(o=B.jsx(T,{design:`v1.2`,variant:`ghost`,onClick:()=>n(),children:`Dismiss all`}),e[4]=n,e[5]=o),e[6]!==a||e[7]!==o?(s=B.jsxs(dn,{direction:`row`,gap:`var(--xs)`,children:[a,o]}),e[6]=a,e[7]=o,e[8]=s):s=e[8],s},{})})},ef={info:`Information`,success:`Success`,warning:`Warning`,error:`Error`},tf=B.jsx(s,{variant:`tertiary`,color:`light`,size:`small`,children:`Undo`}),nf=B.jsx(s,{variant:`secondary`,color:`light`,size:`small`,children:`Retry`}),rf=e=>{let t=z.c(4),{toasts:n}=e,{createToast:r}=R(),i=ud.useRef(!1),a,o;return t[0]!==r||t[1]!==n?(a=()=>{i.current||(i.current=!0,n.forEach(e=>r(e)))},o=[r,n],t[0]=r,t[1]=n,t[2]=a,t[3]=o):(a=t[2],o=t[3]),ud.useEffect(a,o),null},af=e=>B.jsx(L,{max:e.length,children:B.jsx(rf,{toasts:e})}),of=e=>cd.map(t=>({variant:t,title:ef[t],persistent:!0,description:`The configuration was applied to all selected devices. Review the change log for details.`,actions:e?B.jsxs(B.Fragment,{children:[tf,nf]}):void 0})),Z={tags:[`!autodocs`,`!manifest`,`visual`],render:()=>af(of(!0))},Q={tags:[`!autodocs`,`!manifest`,`visual`],render:()=>af(of(!1))},$={tags:[`!autodocs`,`!manifest`,`visual`],render:()=>af(cd.flatMap(e=>[{variant:e,persistent:!0,description:`Changes saved to the draft.`},{variant:e,persistent:!0,description:`Changes saved to the draft.`,actions:nf}]))},sf=[`Success`,`Info`,`Warning`,`Error`,`NoTitle`,`MinimalWithAction`,`WithActions`,`LongContent`,`Persistent`,`MultipleToasts`,`ExtendedWithActionsMatrix`,`ExtendedMatrix`,`MinimalMatrix`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'success',
							title: 'Success!',
							description: 'Your action was completed successfully.',
						})
					}
				>
					Show success toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...V.parameters?.docs?.source},description:{story:`Confirms an action completed. Auto-dismisses after the default duration.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'info',
							title: 'Information',
							description: 'Here is some helpful information for you.',
						})
					}
				>
					Show info toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...H.parameters?.docs?.source},description:{story:`Neutral, informational message.`,...H.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'warning',
							title: 'Warning',
							description: 'Please be aware of this important notice.',
						})
					}
				>
					Show warning toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...m.parameters?.docs?.source},description:{story:`Draws attention to something that may need action but is not an error.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'error',
							title: 'Error',
							description: 'Something went wrong. Please try again.',
							persistent: true,
						})
					}
				>
					Show error toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...h.parameters?.docs?.source},description:{story:`Reports a failure. Errors are usually persistent so the user can read and act on them.`,...h.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'warning',
							description: 'Something went wrong. Please try again.',
						})
					}
				>
					Show toast without title
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...G.parameters?.docs?.source},description:{story:"Omit `title` for the minimal layout: a single line with the icon, the message and the close button.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast, dismissToast } = useToaster();

			const showToast = () => {
				const id = createToast({
					variant: 'success',
					description: 'Item deleted.',
					persistent: true,
					actions: (
						<DsButtonV3 variant="secondary" color="light" size="small" onClick={() => dismissToast(id)}>
							Undo
						</DsButtonV3>
					),
				});
			};

			return (
				<DsButton design="v1.2" variant="filled" onClick={showToast}>
					Show toast with inline action
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...K.parameters?.docs?.source},description:{story:`Without a title, pass a single small secondary action. It sits inline, before the close button.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast, dismissToast } = useToaster();

			const showToast = () => {
				const id = createToast({
					variant: 'warning',
					title: 'File upload failed',
					description: 'Your file could not be uploaded.',
					persistent: true,
					actions: (
						<>
							<DsButtonV3 variant="tertiary" color="light" size="small" onClick={() => dismissToast(id)}>
								Cancel
							</DsButtonV3>
							<DsButtonV3 variant="secondary" color="light" size="small" onClick={() => dismissToast(id)}>
								Retry
							</DsButtonV3>
						</>
					),
				});
			};

			return (
				<DsButton design="v1.2" variant="filled" onClick={showToast}>
					Show toast with actions
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...q.parameters?.docs?.source},description:{story:'With a title, pass up to two small `color="light"` `DsButtonV3` actions: tertiary first, secondary last.\nThey sit right-aligned below the message. Handlers usually call `dismissToast(id)`; pair actions with\n`persistent` so the toast waits.',...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'warning',
							title: 'Important notice',
							description:
								'This is a longer message that demonstrates how the toast handles extended content. '.repeat(
									30,
								),
							persistent: true,
						})
					}
				>
					Show long content toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...J.parameters?.docs?.source},description:{story:`Long descriptions scroll once the toast reaches its 400px max height.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'info',
							title: 'Sync in progress',
							description: 'This toast stays until you close it.',
							persistent: true,
						})
					}
				>
					Show persistent toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...Y.parameters?.docs?.source},description:{story:"Set `persistent` to keep a toast open until the user dismisses it. Persistent toasts never\nauto-dismiss, so they cannot also set `duration`.",...Y.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast, dismissAllToasts } = useToaster();

			const showToasts = () => {
				createToast({ variant: 'success', title: 'First toast', description: 'This is the first message.' });
				createToast({ variant: 'info', title: 'Second toast', description: 'This is the second message.' });
				createToast({ variant: 'warning', title: 'Third toast', description: 'This is the third message.' });
			};

			return (
				<DsStack direction="row" gap="var(--xs)">
					<DsButton design="v1.2" variant="filled" onClick={showToasts}>
						Show multiple toasts
					</DsButton>
					<DsButton design="v1.2" variant="ghost" onClick={() => dismissAllToasts()}>
						Dismiss all
					</DsButton>
				</DsStack>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
}`,...S.parameters?.docs?.source},description:{story:"Toasts stack up to the provider's `max` (default 3). `dismissAllToasts` clears them at once.",...S.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	tags: ['!autodocs', '!manifest', 'visual'],
	render: () => renderMatrix(extendedToasts(true)),
}`,...Z.parameters?.docs?.source},description:{story:`Every type in the extended layout with a tertiary and a secondary action.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	tags: ['!autodocs', '!manifest', 'visual'],
	render: () => renderMatrix(extendedToasts(false)),
}`,...Q.parameters?.docs?.source},description:{story:`Every type in the extended layout without actions.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	tags: ['!autodocs', '!manifest', 'visual'],
	render: () =>
		renderMatrix(
			toastVariants.flatMap((variant) => [
				{ variant, persistent: true, description: 'Changes saved to the draft.' },
				{ variant, persistent: true, description: 'Changes saved to the draft.', actions: secondaryAction },
			]),
		),
}`,...$.parameters?.docs?.source},description:{story:`Every type in the minimal layout, with and without an inline secondary action.`,...$.parameters?.docs?.description}}}})))()}cf();export{h as Error,Q as ExtendedMatrix,Z as ExtendedWithActionsMatrix,H as Info,J as LongContent,$ as MinimalMatrix,K as MinimalWithAction,S as MultipleToasts,G as NoTitle,Y as Persistent,V as Success,m as Warning,q as WithActions,sf as __namedExportsOrder,dd as default};