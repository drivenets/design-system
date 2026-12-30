import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DX3Zjwbn.js";import{t as n}from"./react-D_lY8FQD.js";import{n as r}from"./classnames-D2X9qOfg.js";import{n as i,t as a}from"./ds-icon-Jz3pCL4W.js";import{n as o,t as s}from"./ds-button-v3-X2IMBcMe.js";import{$ as c,C as l,G as u,J as d,K as f,Q as p,U as m,W as h,X as g,Z as _,_ as v,a as y,c as b,ct as x,g as S,h as ee,i as te,it as ne,m as re,n as ie,o as ae,p as oe,r as se,s as C,st as ce,t as le,tt as ue}from"./runtime-Bfb3pZZW.js";import{A as de,C as w,M as et,T as tt,c as nt,j as rt,k as it,l as at,n as ot,r as st,t as ct,x as lt}from"./use-environment-context-1FO7f5PZ.js";import{h as ut,u as dt}from"./react-activity-DzXyxlDS.js";import{n as en,t as tn}from"./dismissable-layer-BrsXmJYZ.js";import{a as nn,n as rn,t as an}from"./raf-D0566zoV.js";import{n as on,t as sn}from"./resize-observer-CGQg93co.js";import{n as cn,t as ln}from"./ds-typography-a7UmP_m4.js";import{n as un,t as dn}from"./ds-stack-BgSPzSD6.js";import{n as T,t as er}from"./ds-button-DQxweTgN.js";function E(e){"@babel/helpers - typeof";return E=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},E(e)}function tr(e,t){if(E(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(E(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function nr(){return(nr=e((()=>{})))()}function rr(){return(rr=e((()=>{nr()})))()}function D(e,t,n){return(t=function(e){var t=tr(e,`string`);return E(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ir(){return(ir=e((()=>{rr()})))()}function ar(e,t,n){(function(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)})(e,t),t.set(e,n)}function or(){return(or=e((()=>{})))()}function sr(e,t){return e.get(function(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}(e,t))}function cr(){return(cr=e((()=>{})))()}function lr(e,t){let n=new dr(({deltaMs:n})=>{if(n>=t)return e(),!1});return n.start(),()=>n.stop()}var O,ur,dr;function ei(){return(ei=e((()=>{ir(),or(),cr(),O=()=>performance.now(),ur=new WeakMap,dr=class{constructor(e){this.onTick=e,D(this,`frameId`,null),D(this,`pausedAtMs`,null),D(this,`context`,void 0),D(this,`cancelFrame`,()=>{this.frameId!==null&&(cancelAnimationFrame(this.frameId),this.frameId=null)}),D(this,`setStartMs`,e=>{this.context.startMs=e}),D(this,`start`,()=>{if(this.frameId!==null)return;let e=O();this.pausedAtMs===null?this.context.startMs=e:(this.context.startMs+=e-this.pausedAtMs,this.pausedAtMs=null),this.frameId=requestAnimationFrame(sr(ur,this))}),D(this,`pause`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=O())}),D(this,`stop`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=null)}),ar(this,ur,e=>{this.context.now=e,this.context.deltaMs=e-this.context.startMs,this.onTick(this.context)===!1?this.stop():this.frameId=requestAnimationFrame(sr(ur,this))}),this.context={now:0,startMs:O(),deltaMs:0}}get elapsedMs(){return this.pausedAtMs===null?O()-this.context.startMs:this.pausedAtMs-this.context.startMs}}})))()}var ti,k;function ni(){return(ni=e((()=>{ae(),ti=y(`toast`).parts(`group`,`root`,`title`,`description`,`actionTrigger`,`closeTrigger`),k=ti.build()})))()}function ri(e,t){let n=an.create(),r=!1,i=()=>{let a=e().flatMap(e=>e.getAnimations?.()??[]).filter(ra);if(!a.length)return t();Promise.allSettled(a.map(e=>e.finished)).then(()=>{r||n.request(i)})};return n.request(i),()=>{r=!0,n.cancel()}}function ii(e,t){let{filter:n=()=>!0,onChange:r,onMutate:i}=t,a=nt(e),o=an.create(),s=()=>o.request(r),c,l=()=>{c?.();let t=Array.from(e.children).filter(n);c=ue(...t.map(e=>on.observe(e,s)))};l();let u=new a.MutationObserver(()=>{o.cancel(),r(),i?.(),l()});return u.observe(e,{childList:!0,subtree:!0,characterData:!0}),()=>{u.disconnect(),c?.(),o.cancel()}}var ai,oi,si,ci,li,ui,di,ea,ta,na,ra;function A(){return(A=e((()=>{rn(),at(),dt(),sn(),ne(),ai=e=>`toast-group:${e}`,oi=(e,t)=>e.getById(`toast-group:${t}`),si=(e,t)=>ut(oi(e,t),`[data-scope=toast][data-part=root]`),ci=e=>`toast:${e.id}`,li=e=>e.getById(ci(e)),ui=e=>`toast:${e.id}:title`,di=e=>`toast:${e.id}:description`,ea=e=>e.getById(ui(e)),ta=e=>e.getById(di(e)),na=e=>`toast${e.id}:close`,ra=e=>e.effect?.getTiming().iterations!==1/0})))()}function ia(e,t){return e??ca[t]??ca.DEFAULT}function aa(e,t){let{prop:n,computed:r,context:i}=e,{offsets:a,gap:o}=n(`store`).attrs,s=i.get(`heights`),c=la(a),l=n(`dir`)===`rtl`,u=t.replace(`-start`,l?`-right`:`-left`).replace(`-end`,l?`-left`:`-right`),d=u.includes(`right`),f=u.includes(`left`),p={position:`fixed`,pointerEvents:r(`count`)>0?void 0:`none`,display:`flex`,flexDirection:`column`,"--gap":`${o}px`,"--first-height":`${s[0]?.height||0}px`,"--viewport-offset-left":c.left,"--viewport-offset-right":c.right,"--viewport-offset-top":c.top,"--viewport-offset-bottom":c.bottom,zIndex:lt},m=`center`;return d&&(m=`flex-end`),f&&(m=`flex-start`),p.alignItems=m,u.includes(`top`)&&(p.top=`max(env(safe-area-inset-top, 0px), ${c.top})`),u.includes(`bottom`)&&(p.bottom=`max(env(safe-area-inset-bottom, 0px), ${c.bottom})`),u.includes(`left`)||(p.insetInlineEnd=`calc(env(safe-area-inset-right, 0px) + ${c.right})`),u.includes(`right`)||(p.insetInlineStart=`calc(env(safe-area-inset-left, 0px) + ${c.left})`),p}function oa(e,t){let{prop:n,context:r,computed:i}=e,[a]=n(`parent`).computed(`placement`).split(`-`),o=r.get(`mounted`),s=r.get(`remainingTime`),c=i(`height`),l=i(`frontmost`),u=!l,d=n(`parent`).state.matches(`stack`),f=!d,p=n(`type`)===`loading`?2**53-1:s,m=i(`offset`),h={position:`absolute`,pointerEvents:`auto`,"--opacity":`0`,"--remove-delay":`${n(`removeDelay`)}ms`,"--duration":`${p}ms`,"--initial-height":`${c}px`,"--offset":`${m}px`,"--index":n(`index`),"--z-index":i(`zIndex`),"--lift-amount":`calc(var(--lift) * var(--gap))`,"--y":`100%`,"--x":`0`},g=e=>Object.assign(h,e);return a===`top`?g({top:`0`,"--sign":`-1`,"--y":`-100%`,"--lift":`1`}):a===`bottom`&&g({bottom:`0`,"--sign":`1`,"--y":`100%`,"--lift":`-1`}),o&&(g({"--y":`0`,"--opacity":`1`}),d&&g({"--y":`calc(var(--lift) * var(--offset))`,"--height":`var(--initial-height)`})),t||g({"--opacity":`0`,pointerEvents:`none`}),u&&f&&(g({"--base-scale":`var(--index) * 0.05 + 1`,"--y":`calc(var(--lift-amount) * var(--index))`,"--scale":`calc(-1 * var(--base-scale))`,"--height":`var(--first-height)`}),t||g({"--y":`calc(var(--sign) * 40%)`})),u&&d&&!t&&g({"--y":`calc(var(--lift) * var(--offset) + var(--lift) * -100%)`}),l&&!t&&g({"--y":`calc(var(--lift) * -100%)`}),h}function sa(e,t){let{id:n,height:r}=t;e.context.set(`heights`,t=>{let i=t.find(e=>e.id===n);if(i)return i.height===r?t:t.map(e=>e.id===n?{...e,height:r}:e);let a=e.context.get(`toasts`),o=e=>a.findIndex(t=>t.id===e),s=o(n),c=t.findIndex(e=>{let t=o(e.id);return t===-1||t>s});return c===-1&&(c=t.length),[...t.slice(0,c),{id:n,height:r},...t.slice(c)]})}var ca,la;function ua(){return(ua=e((()=>{tt(),ca={info:5e3,error:5e3,success:2e3,loading:1/0,warning:5e3,DEFAULT:5e3},la=e=>typeof e==`string`?{left:e,right:e,bottom:e,top:e}:e})))()}function da(e,t){let{context:n,prop:r,send:i,refs:a,computed:o}=e;return{getCount(){return n.get(`toasts`).length},getToasts(){return n.get(`toasts`)},getGroupProps(n={}){let{label:s=`Notifications`}=n,{hotkey:c}=r(`store`).attrs,l=c.join(`+`).replace(/Key/g,``).replace(/Digit/g,``),u=o(`placement`),[d,f=`center`]=u.split(`-`);return t.element({...k.group.attrs,dir:r(`dir`),tabIndex:-1,role:`region`,"aria-label":`${s}, ${u} (${l})`,id:ai(u),"data-placement":u,"data-side":d,"data-align":f,"aria-live":`polite`,"aria-relevant":`additions text`,"aria-atomic":`false`,style:aa(e,u),onMouseEnter(e){i({type:`REGION.POINTER_ENTER`,placement:u,position:eo(e)})},onMouseMove(e){i({type:`REGION.POINTER_ENTER`,placement:u,position:eo(e)})},onMouseLeave(e){i({type:`REGION.POINTER_LEAVE`,placement:u,position:eo(e)})},onFocus(e){i({type:`REGION.FOCUS`,target:e.relatedTarget})},onBlur(e){a.get(`isFocusWithin`)&&!st(e.currentTarget,e.relatedTarget)&&queueMicrotask(()=>i({type:`REGION.BLUR`}))}})},subscribe(e){return r(`store`).subscribe(()=>e(n.get(`toasts`)))}}}var eo;function to(){return(to=e((()=>{at(),ni(),A(),ua(),eo=e=>({x:e.clientX,y:e.clientY})})))()}function no(e,t,n){for(let r=t;r>=0&&r<e.length;r+=n)if(e[r].dataset.state===`open`)return e[r];return null}var ro,io,ao,oo;function so(){return(so=e((()=>{m(),tn(),l(),at(),ne(),A(),{guards:ro,createMachine:io}=h(),{and:ao}=ro,oo=io({props({props:e}){return{dir:`ltr`,id:x(),...e,store:e.store}},initialState({prop:e}){return e(`store`).attrs.overlap?`overlap`:`stack`},refs(){return{lastFocusedEl:null,isFocusWithin:!1,isPointerWithin:!1,pointerPosition:null,layoutSettleCleanup:null,dismissableCleanup:void 0}},context({bindable:e}){return{toasts:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>e.id).join(`,`)})),heights:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>`${e.id}:${e.height}`).join(`,`)}))}},computed:{count:({context:e})=>e.get(`toasts`).length,overlap:({prop:e})=>e(`store`).attrs.overlap,placement:({prop:e})=>e(`store`).attrs.placement},effects:[`subscribeToStore`,`subscribeToLayout`,`trackDocumentVisibility`,`trackHotKeyPress`],watch({track:e,context:t,action:n}){e([()=>t.hash(`toasts`)],()=>{queueMicrotask(()=>{n([`removeStaleHeights`,`collapsedIfEmpty`,`setDismissableBranch`,`resetInteractionIfEmpty`])})}),e([()=>t.hash(`heights`)],()=>{n([`waitForLayoutSettle`])})},exit:[`clearDismissableBranch`,`clearLastFocusedEl`,`clearLayoutSettle`],on:{PAUSE_ALL:{actions:[`pauseToasts`]},RESUME_ALL:{actions:[`resumeToasts`]},"DOC.HOTKEY":{actions:[`focusRegionEl`]},"REGION.BLUR":[{guard:ao(`isOverlapping`,`isPointerOut`),target:`overlap`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{guard:`isPointerOut`,target:`stack`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{actions:[`clearFocusWithin`]}],"TOAST.DISMISS":{actions:[`moveFocusOnDismiss`]},"TOAST.REMOVE":{actions:[`removeToast`,`waitForLayoutSettle`]},"TOAST.PAUSE":{actions:[`pauseToasts`]}},states:{stack:{on:{"REGION.POINTER_LEAVE":[{guard:`isLayoutSettling`,actions:[`setPointerPosition`]},{guard:`isOverlapping`,target:`overlap`,actions:[`clearPointerWithin`,`resumeToasts`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.OVERLAP":{target:`overlap`},"REGION.FOCUS":{actions:[`setLastFocusedEl`,`pauseToasts`]},"REGION.POINTER_ENTER":{actions:[`setPointerWithin`,`setPointerPosition`,`pauseToasts`]}}},overlap:{on:{"REGION.STACK":{target:`stack`},"REGION.POINTER_ENTER":{target:`stack`,actions:[`setPointerWithin`,`setPointerPosition`,`pauseToasts`]},"REGION.POINTER_LEAVE":[{guard:`isLayoutSettling`,actions:[`setPointerPosition`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.FOCUS":{target:`stack`,actions:[`setLastFocusedEl`,`pauseToasts`]}}}},implementations:{guards:{isOverlapping:({computed:e})=>e(`overlap`),isPointerOut:({refs:e})=>!e.get(`isPointerWithin`),isLayoutSettling:({refs:e})=>e.get(`layoutSettleCleanup`)!=null},effects:{subscribeToStore({context:e,prop:t}){let n=t(`store`);return e.set(`toasts`,n.getVisibleToasts()),n.subscribe(t=>{t.dismiss?e.set(`toasts`,e=>e.filter(e=>e.id!==t.id)):e.set(`toasts`,e=>{let n=e.findIndex(e=>e.id===t.id);return n===-1?[t,...e]:[...e.slice(0,n),{...e[n],...t},...e.slice(n+1)]})})},subscribeToLayout({prop:e,send:t}){return e(`store`).subscribeLayout(e=>{t({type:e?`REGION.STACK`:`REGION.OVERLAP`})})},trackHotKeyPress({prop:e,send:t}){return v(document,`keydown`,n=>{let{hotkey:r}=e(`store`).attrs;r.every(e=>n[e]||n.code===e)&&t({type:`DOC.HOTKEY`})},{capture:!0})},trackDocumentVisibility({prop:e,send:t,scope:n}){let{pauseOnPageIdle:r}=e(`store`).attrs;if(!r)return;let i=n.getDoc();return i.visibilityState===`hidden`&&t({type:`PAUSE_ALL`}),v(i,`visibilitychange`,()=>{t({type:i.visibilityState===`hidden`?`PAUSE_ALL`:`RESUME_ALL`})})}},actions:{setDismissableBranch({refs:e,context:t,computed:n,scope:r}){let i=t.get(`toasts`),a=n(`placement`),o=i.length>0;if(!o){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0);return}if(o&&e.get(`dismissableCleanup`))return;let s=en(()=>oi(r,a),{defer:!0,getRootNode:r.getRootNode});e.set(`dismissableCleanup`,s)},clearDismissableBranch({refs:e}){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0)},focusRegionEl({scope:e,computed:t}){queueMicrotask(()=>{oi(e,t(`placement`))?.focus()})},pauseToasts({prop:e}){e(`store`).pause()},resumeToasts({prop:e,refs:t,scope:n,event:r}){r.type===`REGION.BLUR`&&t.set(`isFocusWithin`,!1),e(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`||t.get(`isPointerWithin`)||t.get(`isFocusWithin`)||e(`store`).resume()},removeToast({prop:e,event:t}){e(`store`).remove(t.id)},removeStaleHeights({context:e}){let t=new Set(e.get(`toasts`).map(e=>e.id));e.set(`heights`,e=>{let n=e.filter(e=>t.has(e.id));return n.length===e.length?e:n})},setPointerPosition({refs:e,event:t}){t.position&&e.set(`pointerPosition`,t.position)},collapsedIfEmpty({send:e,computed:t}){!t(`overlap`)||t(`count`)>1||e({type:`REGION.OVERLAP`})},setLastFocusedEl({refs:e,event:t}){e.get(`isFocusWithin`)||(e.set(`isFocusWithin`,!0),e.set(`lastFocusedEl`,t.target??null))},moveFocusOnDismiss({refs:e,scope:t,computed:n,event:r}){if(r.focusVisible){let e=si(t,n(`placement`)),r=e.findIndex(e=>st(e,t.getActiveElement())),i=no(e,r+1,1)??no(e,r-1,-1);if(i){i.focus({preventScroll:!0});return}}let i=e.get(`lastFocusedEl`);r.focusVisible&&i?i.focus({preventScroll:!0}):t.getActiveElement()?.blur()},resetInteractionIfEmpty({refs:e,prop:t,scope:n,computed:r}){r(`count`)>0||(e.set(`isFocusWithin`,!1),e.set(`isPointerWithin`,!1),e.set(`pointerPosition`,null),e.set(`lastFocusedEl`,null),t(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`)||t(`store`).resume()},restoreFocusIfPointerOut({refs:e}){e.get(`lastFocusedEl`)&&!e.get(`isPointerWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},setPointerWithin({refs:e}){e.set(`isPointerWithin`,!0)},clearPointerWithin({refs:e}){e.set(`isPointerWithin`,!1),e.get(`lastFocusedEl`)&&!e.get(`isFocusWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null))},clearFocusWithin({refs:e}){e.set(`isFocusWithin`,!1)},clearLastFocusedEl({refs:e}){e.get(`lastFocusedEl`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},waitForLayoutSettle({refs:e,scope:t,computed:n,send:r}){e.get(`layoutSettleCleanup`)?.();let i=t.getDoc(),a=n(`placement`),o=()=>{let n=e.get(`pointerPosition`);return n?st(oi(t,a),i.elementFromPoint(n.x,n.y)):!1},s=ue(v(i,`pointermove`,t=>{e.set(`pointerPosition`,{x:t.clientX,y:t.clientY})}),v(i,`pointerout`,t=>{t.relatedTarget||e.set(`pointerPosition`,null)}),ri(()=>si(t,a),()=>{s(),e.set(`layoutSettleCleanup`,null),e.get(`isPointerWithin`)&&!o()&&r({type:`REGION.POINTER_LEAVE`,placement:a})}));e.set(`layoutSettleCleanup`,s)},clearLayoutSettle({refs:e}){e.get(`layoutSettleCleanup`)?.(),e.set(`layoutSettleCleanup`,null)}}}})})))()}function co(e,t){let{state:n,send:r,prop:i,scope:a,context:o,computed:s}=e,l=c(lo,i(`translations`)),u=n.hasTag(`visible`),d=n.hasTag(`paused`),f=o.get(`mounted`),p=o.get(`rendered`),m=s(`frontmost`),h=i(`parent`).computed(`placement`),g=i(`type`),_=i(`parent`).state.matches(`stack`),v=i(`title`),y=i(`description`),b=i(`action`),[x,S=`center`]=h.split(`-`);return{type:g,title:v,description:y,placement:h,visible:u,paused:d,closable:!!i(`closable`),pause(){i(`parent`).prop(`store`).pause(i(`id`))},resume(){i(`parent`).prop(`store`).resume(i(`id`))},dismiss(){r({type:`DISMISS`,src:`programmatic`})},getRootProps(){return t.element({...k.root.attrs,dir:i(`dir`),id:ci(a),"data-state":u?`open`:`closed`,"data-type":g,"data-placement":h,"data-align":S,"data-side":x,"data-mounted":w(f),"data-paused":w(d),"data-first":w(m),"data-sibling":w(!m),"data-stack":w(_),"data-overlap":w(!_),role:`status`,"aria-atomic":`true`,"aria-describedby":y&&p.description?di(a):void 0,"aria-labelledby":v&&p.title?ui(a):void 0,tabIndex:0,style:oa(e,u),onKeyDown(e){e.defaultPrevented||e.key==`Escape`&&(r({type:`DISMISS`,src:`keyboard`}),e.preventDefault())}})},getGhostBeforeProps(){return t.element({"data-ghost":`before`,style:function(e,t){let{computed:n}=e,r={position:`absolute`,inset:`0`,scale:`1 2`,pointerEvents:t?`none`:`auto`};return n(`frontmost`)&&!t&&(e=>Object.assign(r,e))({height:`calc(var(--initial-height) + 80%)`}),r}(e,u)})},getGhostAfterProps(){return t.element({"data-ghost":`after`,style:{position:`absolute`,left:`0`,height:`calc(var(--gap) + 2px)`,bottom:`100%`,width:`100%`}})},getTitleProps(){return t.element({...k.title.attrs,id:ui(a)})},getDescriptionProps(){return t.element({...k.description.attrs,id:di(a)})},getActionTriggerProps(){return t.button({...k.actionTrigger.attrs,type:`button`,onClick(e){e.defaultPrevented||(b?.onClick?.(),r({type:`DISMISS`,src:`user`}))}})},getCloseTriggerProps(){return t.button({id:na(a),...k.closeTrigger.attrs,type:`button`,"aria-label":l?.closeTriggerLabel,onClick(e){e.defaultPrevented||r({type:`DISMISS`,src:`user`})}})}}}var lo;function uo(){return(uo=e((()=>{tt(),p(),ni(),A(),ua(),lo={closeTriggerLabel:`Dismiss notification`}})))()}function es(e){let t=e.style.height;e.style.height=`auto`;let n=e.offsetHeight;return e.style.height=t,n}var ts,ns,rs,is,as,os;function ss(){return(ss=e((()=>{m(),at(),rn(),ei(),A(),ua(),{guards:ts,createMachine:ns,choose:rs}=h(),{not:is,and:as}=ts,os=ns({props({props:e}){return d(e,[`id`,`type`,`parent`,`removeDelay`],`toast`),{closable:!0,...e,duration:ia(e.duration,e.type)}},initialState({prop:e}){return e(`message`)===`DISMISS`?`dismissing`:e(`type`)===`loading`||e(`duration`)===1/0||e(`paused`)?`visible:persist`:`visible`},context({prop:e,bindable:t}){return{remainingTime:t(()=>({defaultValue:ia(e(`duration`),e(`type`))})),createdAt:t(()=>({defaultValue:Date.now()})),mounted:t(()=>({defaultValue:!1})),initialHeight:t(()=>({defaultValue:0})),rendered:t(()=>({defaultValue:{title:!0,description:!0}})),layoutAtDismiss:t(()=>({defaultValue:null}))}},refs(){return{closeTimerStartTime:Date.now(),lastCloseStartTimerStartTime:0}},computed:{zIndex:({prop:e})=>{let t=e(`parent`).context.get(`toasts`),n=t.findIndex(t=>t.id===e(`id`));return t.length-n},height:({prop:e,context:t})=>{let n=t.get(`layoutAtDismiss`);return n?n.height:e(`parent`).context.get(`heights`).find(t=>t.id===e(`id`))?.height??0},heightIndex:({prop:e})=>e(`parent`).context.get(`heights`).findIndex(t=>t.id===e(`id`)),frontmost:({prop:e})=>e(`index`)===0,heightBefore:({prop:e})=>{let t=e(`parent`).context.get(`heights`),n=t.findIndex(t=>t.id===e(`id`));return t.reduce((e,t,r)=>r>=n?e:e+t.height,0)},offset:({prop:e,context:t,computed:n})=>{let r=t.get(`layoutAtDismiss`);if(r)return r.offset;let i=n(`heightIndex`);if(i===-1)return 0;let{gap:a}=e(`parent`).prop(`store`).attrs;return i*a+n(`heightBefore`)},shouldPersist:({prop:e})=>e(`type`)===`loading`||e(`duration`)===1/0},watch({track:e,prop:t,send:n}){e([()=>t(`message`)],()=>{let e=t(`message`);e&&n({type:e,src:`programmatic`})}),e([()=>t(`paused`)],()=>{n({type:t(`paused`)?`PAUSE`:`RESUME`})}),e([()=>t(`type`),()=>t(`duration`)],()=>{n({type:`UPDATE`})})},on:{UPDATE:[{guard:as(`isVisible`,`shouldPause`),target:`visible:persist`,actions:[`resetCloseTimer`]},{guard:`isVisible`,target:`visible:updating`,actions:[`resetCloseTimer`]}],MEASURE:{guard:`isVisible`,actions:[`measureHeight`]}},entry:rs([{guard:`isVisible`,actions:[`setMounted`,`measureHeight`,`invokeOnVisible`]},{actions:[`setMounted`,`invokeOnVisible`]}]),effects:[`trackContent`],states:{"visible:updating":{tags:[`visible`,`updating`],effects:[`waitForNextTick`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`},SHOW:{target:`visible`}}},"visible:persist":{tags:[`visible`,`paused`],on:{RESUME:{guard:is(`shouldPause`),target:`visible`,actions:[`setCloseTimer`]},DISMISS:{target:`dismissing`}}},visible:{tags:[`visible`],effects:[`waitForDuration`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`,actions:[`syncRemainingTime`]}}},dismissing:{entry:[`setLayoutAtDismiss`,`removeHeight`,`notifyParentOfDismiss`,`invokeOnDismiss`],effects:[`waitForRemoveDelay`],on:{REMOVE:{target:`unmounted`,actions:[`notifyParentToRemove`]}}},unmounted:{entry:[`invokeOnUnmount`]}},implementations:{effects:{waitForRemoveDelay({prop:e,send:t}){return lr(()=>{t({type:`REMOVE`,src:`timer`})},e(`removeDelay`))},waitForDuration({send:e,context:t,computed:n}){if(!n(`shouldPersist`))return lr(()=>{e({type:`DISMISS`,src:`timer`})},t.get(`remainingTime`))},waitForNextTick({send:e}){return lr(()=>{e({type:`SHOW`,src:`timer`})},0)},trackContent({scope:e,prop:t,context:n,state:r}){return nn(()=>{let i=li(e);if(!i)return;let a=()=>{if(!r.hasTag(`visible`)||!i.isConnected)return;let e=es(i);sa(t(`parent`),{id:t(`id`),height:e})},o=()=>{n.set(`rendered`,{title:!!ea(e),description:!!ta(e)})};return o(),ii(i,{filter:e=>!e.hasAttribute(`data-ghost`),onChange:a,onMutate:o})})}},guards:{isVisible:({state:e})=>e.hasTag(`visible`),shouldPause:({computed:e,prop:t})=>e(`shouldPersist`)||!!t(`paused`)},actions:{setMounted({context:e}){nn(()=>{e.set(`mounted`,!0)})},measureHeight({scope:e,prop:t,context:n}){queueMicrotask(()=>{let r=li(e);if(!r)return;let i=es(r);n.set(`initialHeight`,i);let a={id:t(`id`),height:i};sa(t(`parent`),a)})},setLayoutAtDismiss({context:e,computed:t}){e.set(`layoutAtDismiss`,{offset:t(`offset`),height:t(`height`)})},removeHeight({prop:e}){{let t=e(`parent`),n=e(`id`);t.context.set(`heights`,e=>e.some(e=>e.id===n)?e.filter(e=>e.id!==n):e)}},setCloseTimer({refs:e}){e.set(`closeTimerStartTime`,Date.now())},resetCloseTimer({context:e,refs:t,prop:n}){t.set(`closeTimerStartTime`,Date.now()),e.set(`remainingTime`,ia(n(`duration`),n(`type`)))},syncRemainingTime({context:e,refs:t}){e.set(`remainingTime`,e=>{let n=t.get(`closeTimerStartTime`),r=Date.now()-n;return t.set(`lastCloseStartTimerStartTime`,Date.now()),e-r})},notifyParentToRemove({prop:e}){e(`parent`).send({type:`TOAST.REMOVE`,id:e(`id`)})},notifyParentOfDismiss({prop:e,scope:t}){let n=t.getActiveElement();if(!st(li(t),n))return;let r=!!n?.matches(`:focus-visible`);e(`parent`).send({type:`TOAST.DISMISS`,focusVisible:r})},invokeOnDismiss({prop:e,event:t}){e(`parent`).prop(`store`).dismiss(e(`id`)),e(`onStatusChange`)?.({status:`dismissing`,src:t.src})},invokeOnUnmount({prop:e}){e(`onStatusChange`)?.({status:`unmounted`})},invokeOnVisible({prop:e}){e(`onStatusChange`)?.({status:`visible`})}}}})})))()}function cs(e={}){let t=ls(e,{placement:`bottom`,overlap:!1,max:24,gap:16,offsets:`1rem`,hotkey:[`altKey`,`KeyT`],removeDelay:200,pauseOnPageIdle:!0}),n=[],r=[],i=new Set,a=[],o=new Set,s=new Map,c=!1,l=new Set,u=e=>{n.push(e);let t=!0;return()=>{if(!t)return;t=!1;let r=n.indexOf(e);r!==-1&&n.splice(r,1)}},d=[],f=!1,p=(...e)=>{if(d.push(...e),f)return e;f=!0;try{for(;d.length;){let e=d.shift();n.slice().forEach(t=>t(e))}}finally{f=!1,d.length=0}return e},m=e=>{r.length>=t.max?a.push(e):(r.unshift(e),p(e))},h=()=>{for(a=tc(a);a.length>0&&r.length<t.max;){let e=a.shift();if(e){let t={...e,paused:c||e.paused};r.unshift(t),p(t)}}},_=e=>{let n=e.id??`toast:${x()}`,l=r.find(e=>e.id===n)??a.find(e=>e.id===n);if(o.has(n))return n;if(rt(e,`promise`)&&e.promise!==l?.promise&&s.delete(n),i.delete(n),l){let t={...l,...e,id:n};r.some(e=>e.id===n)?(r=r.map(e=>e.id===n?t:e),p(t)):a=a.map(e=>e.id===n?t:e)}else{let r={id:n,duration:t.duration,removeDelay:t.removeDelay,type:ds,...e,gap:t.gap,paused:c},i=r.priority??ec(r.type,!!r.action);m({...r,priority:i})}return n},v=e=>{let t=e==null?[...r,...a]:[...r,...a].filter(t=>t.id===e),n=e==null?r:r.filter(t=>t.id===e);return t.forEach(e=>{i.add(e.id),o.delete(e.id),s.delete(e.id)}),e!=null&&i.add(e),r=e==null?[]:r.filter(t=>t.id!==e),a=e==null?[]:a.filter(t=>t.id!==e),e!=null&&!n.length&&p({id:e,dismiss:!0}),p(...n.map(e=>({id:e.id,dismiss:!0}))),h(),e},y=e=>_({...e,type:`error`}),b=e=>_({...e,type:`success`}),S=e=>_({...e,type:`info`}),ee=e=>_({...e,type:`warning`}),te=e=>_({...e,type:`loading`}),ne=()=>r.filter(e=>!i.has(e.id)),re=()=>r.length,ie=(e,t,n={})=>{if(!t||!t.loading){g(`[zag-js > toast] toaster.promise() requires at least a 'loading' option to be specified`);return}let i=_({...n,...t.loading,promise:e,type:`loading`}),c=Symbol();(r.find(e=>e.id===i)??a.find(e=>e.id===i))?.promise===e&&!o.has(i)&&s.set(i,c);let l=()=>s.get(i)===c&&!o.has(i),u=!0,d,f=ce(e).then(async e=>{if(d=[`resolve`,e],nc(e)&&!e.ok){u=!1;let r=ce(t.error,`HTTP Error! status: ${e.status}`);l()&&_({...n,...r,id:i,type:`error`})}else if(t.success!==void 0){u=!1;let r=ce(t.success,e);l()&&_({...n,...r,id:i,type:r.type??`success`})}}).catch(async e=>{if(d=[`reject`,e],t.error!==void 0){u=!1;let r=ce(t.error,e);l()&&_({...n,...r,id:i,type:`error`})}}).finally(()=>{u&&l()&&v(i),s.get(i)===c&&s.delete(i),t.finally?.()});return{id:i,unwrap:()=>new Promise((e,t)=>f.then(()=>d[0]===`reject`?t(d[1]):e(d[1])).catch(t))}},ae=(e,t)=>{if(o.has(e))return e;if(typeof t!=`function`)return _({...t,id:e});let n=r.find(t=>t.id===e)??a.find(t=>t.id===e);if(!n)return e;let i={...t({...n}),id:e};return o.has(e)?e:r.some(t=>t.id===e)||a.some(t=>t.id===e)?_(i):e},oe=(e,t)=>{let n=[];r=r.map(r=>{if(t!=null&&r.id!==t||o.has(r.id))return r;let i={...r,...e};return n.push(i),i}),a=a.map(n=>t==null||n.id===t?{...n,...e}:n),p(...n)};return{attrs:t,subscribe:u,create:_,update:ae,remove:v,dismiss:e=>{let t=a.filter(t=>e==null||t.id===e);a=a.filter(t=>e!=null&&t.id!==e),t.forEach(e=>{i.add(e.id),s.delete(e.id)});let n=r.filter(t=>(e==null||t.id===e)&&!o.has(t.id));n.forEach(e=>o.add(e.id)),r=r.map(e=>o.has(e.id)?{...e,message:`DISMISS`}:e),p(...n.map(e=>({...e,message:`DISMISS`})))},error:y,success:b,info:S,warning:ee,loading:te,getVisibleToasts:ne,getCount:re,promise:ie,pause:e=>{e??(c=!0),oe({paused:!0},e)},resume:e=>{e??(c=!1),oe({paused:!1},e)},isVisible:e=>!i.has(e)&&!!r.find(t=>t.id===e),isDismissed:e=>i.has(e),expand:()=>l.forEach(e=>e(!0)),collapse:()=>l.forEach(e=>e(!1)),subscribeLayout:e=>(l.add(e),()=>{l.delete(e)})}}var ls,us,ds,ec,tc,nc;function rc(){return(rc=e((()=>{p(),et(),ne(),ls=(e,t)=>({...t,..._(e)}),us={error:[1,2],warning:[3,6],loading:[4,5],success:[5,7],info:[6,8]},ds=`info`,ec=(e,t)=>{let n=e??ds,[r,i]=rt(us,n)?us[n]:us[ds];return t?r:i},tc=e=>e.sort((e,t)=>(e.priority??ec(e.type,!!e.action))-(t.priority??ec(t.type,!!t.action))),nc=e=>e&&typeof e==`object`&&`ok`in e&&typeof e.ok==`boolean`&&`status`in e&&typeof e.status==`number`})))()}var ic;function ac(){return(ac=e((()=>{to(),so(),ni(),uo(),ss(),rc(),ic={connect:da,machine:oo}})))()}var oc;function sc(){return(sc=e((()=>{ac(),oc=e=>cs(e)})))()}var cc,j;function M(){return(M=e((()=>{de(),[cc,j]=it({name:`ToastContext`,hookName:`useToastContext`,providerName:`<ToastProvider />`})})))()}var lc,uc,dc;function el(){return(el=e((()=>{u(),lc=n(),b(),M(),uc=t(),dc=lc.forwardRef((e,t)=>{let n=j(),r=f(n.getActionTriggerProps(),e);return uc.jsx(C.button,{...r,ref:t})}),dc.displayName=`ToastActionTrigger`})))()}var tl,nl,rl;function il(){return(il=e((()=>{u(),tl=n(),b(),M(),nl=t(),rl=tl.forwardRef((e,t)=>{let n=j(),r=f(n.getCloseTriggerProps(),e);return nl.jsx(C.button,{...r,ref:t})}),rl.displayName=`ToastCloseTrigger`})))()}var al;function ol(){return(ol=e((()=>{M(),al=e=>e.children(j())})))()}var sl,cl,ll;function ul(){return(ul=e((()=>{u(),sl=n(),b(),M(),cl=t(),ll=sl.forwardRef((e,t)=>{let n=j(),r=f(n.getDescriptionProps(),e);return cl.jsx(C.div,{...r,ref:t})}),ll.displayName=`ToastDescription`})))()}var dl,N,eu;function tu(){return(tu=e((()=>{u(),dl=n(),b(),M(),N=t(),eu=dl.forwardRef((e,t)=>{let{asChild:n,children:r,...i}=e,a=j(),o=f(a.getRootProps(),i),s=e=>N.jsxs(N.Fragment,{children:[N.jsx(`div`,{...a.getGhostBeforeProps()}),e,N.jsx(`div`,{...a.getGhostAfterProps()})]}),c=()=>dl.isValidElement(r)?dl.cloneElement(r,void 0,s(r.props.children)):r;return N.jsx(C.div,{...o,asChild:n,ref:t,children:n?c():s(r)})}),eu.displayName=`ToastRoot`})))()}var nu,ru,iu;function au(){return(au=e((()=>{u(),nu=n(),b(),M(),ru=t(),iu=nu.forwardRef((e,t)=>{let n=j(),r=f(n.getTitleProps(),e);return ru.jsx(C.div,{...r,ref:t})}),iu.displayName=`ToastTitle`})))()}var ou,su,cu,lu;function uu(){return(uu=e((()=>{u(),oe(),ee(),ac(),ou=n(),ct(),se(),b(),M(),su=t(),cu=ou.forwardRef((e,t)=>{let{toaster:n,children:r,label:i,dir:a,getRootNode:o,...s}=e,c=te(),l=ot(),u=S(ic.machine,{store:n,id:ou.useId(),dir:a??c?.dir,getRootNode:o??l?.getRootNode}),d=ic.connect(u,re),p=f(d.getGroupProps({label:i}),s);return su.jsx(C.div,{...p,ref:t,children:d.getToasts().map((e,t)=>su.jsx(lu,{value:e,parent:u,index:t,children:e=>r(e)},e.id))})}),cu.displayName=`Toaster`,lu=e=>{let t=ot(),n={...e.value,parent:e.parent,index:e.index,getRootNode:t.getRootNode},r=co(S(os,{...n}),re);return su.jsx(cc,{value:r,children:e.children(e.value)})},lu.displayName=`ToastActor`})))()}var P;function du(){return(du=e((()=>{ie(),el(),il(),ol(),ul(),tu(),au(),P=le({ActionTrigger:()=>dc,CloseTrigger:()=>rl,Context:()=>al,Description:()=>ll,Root:()=>eu,Title:()=>iu})})))()}var ed,td,nd;function rd(){return(rd=e((()=>{ed=`_actions_1ookg_40`,td=`_icon_1ookg_81`,nd={"slide-in":`_slide-in_1ookg_129`,"fade-out":`_fade-out_1ookg_129`,actions:ed,icon:td}})))()}function id(e){return F.jsx(I,{...e})}var ad,F,od,I,sd;function cd(){return(cd=e((()=>{ad=r(),du(),uu(),rd(),o(),a(),ln(),F=t(),od={success:`check_circle`,info:`info`,warning:`warning`,error:`do_not_disturb_on`},I=e=>{let t=ad.c(20),{style:n,className:r,variant:a,title:o,description:c,onDismiss:l,actions:u}=e,d=a===void 0?`info`:a,f;t[0]===u?f=t[1]:(f=u&&F.jsx(`div`,{className:nd.actions,children:u}),t[0]=u,t[1]=f);let p=f,m=od[d],h,g,_;t[2]===m?h=t[3]:(h=F.jsx(i,{icon:m,size:`tiny`,filled:!0,className:nd.icon}),t[2]=m,t[3]=h),t[4]===o?g=t[5]:(g=o&&F.jsx(cn,{variant:`heading4`,asChild:!0,children:F.jsx(P.Title,{children:o})}),t[4]=o,t[5]=g),t[6]===c?_=t[7]:(_=c&&F.jsx(cn,{variant:`body-sm-reg`,asChild:!0,children:F.jsx(P.Description,{children:c})}),t[6]=c,t[7]=_);let v=!o&&p,y,b;t[8]===Symbol.for(`react.memo_cache_sentinel`)?(y=F.jsx(s,{variant:`tertiary`,color:`light`,size:`small`,icon:`close`}),t[8]=y):y=t[8],t[9]===l?b=t[10]:(b=F.jsx(P.CloseTrigger,{onClick:l,asChild:!0,children:y}),t[9]=l,t[10]=b);let x=o&&p,S;return t[11]!==r||t[12]!==n||t[13]!==x||t[14]!==h||t[15]!==g||t[16]!==_||t[17]!==v||t[18]!==b?(S=F.jsxs(P.Root,{style:n,className:r,children:[h,g,_,v,b,x]}),t[11]=r,t[12]=n,t[13]=x,t[14]=h,t[15]=g,t[16]=_,t[17]=v,t[18]=b,t[19]=S):S=t[19],S},sd=e=>{let t=ad.c(2),{toaster:n}=e,r;return t[0]===n?r=t[1]:(r=F.jsx(cu,{toaster:n,children:id}),t[0]=n,t[1]=r),r},I.displayName=`DsToast`,sd.displayName=`DsToastGroup`,I.__docgenInfo={description:`Design system Toast component
This component is used within the Toaster render function`,methods:[],displayName:`DsToast`,props:{variant:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof toastVariants)[number]`},description:`Toast type that determines styling and icon`,defaultValue:{value:`'info'`,computed:!1}},title:{required:!1,tsType:{name:`ReactNode`},description:`Toast title`},description:{required:!1,tsType:{name:`ReactNode`},description:`Toast description/message`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Additional styles to apply to the component`},actions:{required:!1,tsType:{name:`ReactNode`},description:`Optional action buttons to be rendered inside the component`},onDismiss:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Callback when toast is dismissed`}}},sd.__docgenInfo={description:`Design system Toast Group component that wraps the Toaster`,methods:[],displayName:`DsToastGroup`,props:{toaster:{required:!0,tsType:{name:`CreateToasterReturn`},description:``}}}})))()}var ld,ud,dd,ef,tf,L,R;function nf(){return(nf=e((()=>{ld=r(),ud=n(),sc(),cd(),dd=t(),ef=ud.createContext(null),tf=e=>t=>e.create({...t,type:t.variant??`info`,duration:t.persistent?1/0:t.duration||6e3}),L=e=>{let t=ld.c(17),{children:n,max:r}=e,i=r===void 0?3:r,a,o,s,c;t[0]===i?(a=t[1],o=t[2]):(o=oc({placement:`top`,gap:24,max:i}),a=tf(o),t[0]=i,t[1]=a,t[2]=o),t[3]===o?s=t[4]:(s=()=>o.dismiss(),t[3]=o,t[4]=s),t[5]!==a||t[6]!==s||t[7]!==o.dismiss||t[8]!==o.getCount||t[9]!==o.getVisibleToasts?(c={createToast:a,dismissToast:o.dismiss,dismissAllToasts:s,getToasts:o.getVisibleToasts,getToastsCount:o.getCount},t[5]=a,t[6]=s,t[7]=o.dismiss,t[8]=o.getCount,t[9]=o.getVisibleToasts,t[10]=c):c=t[10];let l=c,u,d;return t[11]===o?u=t[12]:(u=dd.jsx(sd,{toaster:o}),t[11]=o,t[12]=u),t[13]!==n||t[14]!==l||t[15]!==u?(d=dd.jsxs(ef.Provider,{value:l,children:[n,u]}),t[13]=n,t[14]=l,t[15]=u,t[16]=d):d=t[16],d},R=()=>{let e=ud.useContext(ef);if(!e)throw Error(`useToast must be used within a ToastProvider`);return e},L.displayName=`DsToastProvider`,L.__docgenInfo={description:``,methods:[],displayName:`DsToastProvider`,props:{max:{required:!1,tsType:{name:`number`},description:`The maximum number of toasts to display (recommended 3 - 5)
@default 3`,defaultValue:{value:`3`,computed:!1}},children:{required:!0,tsType:{name:`ReactNode`},description:`The children of the toast provider`}}}})))()}var rf;function af(){return(af=e((()=>{rf=[`info`,`success`,`warning`,`error`]})))()}var z,of,B,sf,V,H,U,W,G,K,q,J,Y,X,cf,lf,uf,df,ep,tp,Z,Q,$,np;function rp(){return(rp=e((()=>{z=r(),of=n(),cd(),nf(),af(),er(),o(),un(),B=t(),sf={title:`Components/Toast`,component:I,parameters:{layout:`centered`,a11y:{test:`error`},docs:{description:{component:"Temporary, non-blocking messages surfaced through `DsToastProvider` and the `useToaster` hook. Toasts are created imperatively from an event handler, so every example wraps a trigger in the provider."}}},argTypes:{variant:{control:{type:`select`},options:rf}}},V={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`success`,title:`Success!`,description:`Your action was completed successfully.`}),children:`Show success toast`}),e[0]=t,e[1]=n),n},{})})},H={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Information`,description:`Here is some helpful information for you.`}),children:`Show info toast`}),e[0]=t,e[1]=n),n},{})})},U={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Warning`,description:`Please be aware of this important notice.`}),children:`Show warning toast`}),e[0]=t,e[1]=n),n},{})})},W={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`error`,title:`Error`,description:`Something went wrong. Please try again.`,persistent:!0}),children:`Show error toast`}),e[0]=t,e[1]=n),n},{})})},G={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,description:`Something went wrong. Please try again.`}),children:`Show toast without title`}),e[0]=t,e[1]=n),n},{})})},K={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(3),{createToast:t,dismissToast:n}=R(),r;return e[0]!==t||e[1]!==n?(r=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>{let e=t({variant:`success`,description:`Item deleted.`,persistent:!0,actions:B.jsx(s,{variant:`secondary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Undo`})})},children:`Show toast with inline action`}),e[0]=t,e[1]=n,e[2]=r):r=e[2],r},{})})},q={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(3),{createToast:t,dismissToast:n}=R(),r;return e[0]!==t||e[1]!==n?(r=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>{let e=t({variant:`warning`,title:`File upload failed`,description:`Your file could not be uploaded.`,persistent:!0,actions:B.jsxs(B.Fragment,{children:[B.jsx(s,{variant:`tertiary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Cancel`}),B.jsx(s,{variant:`secondary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Retry`})]})})},children:`Show toast with actions`}),e[0]=t,e[1]=n,e[2]=r):r=e[2],r},{})})},J={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Important notice`,description:`This is a longer message that demonstrates how the toast handles extended content. `.repeat(30),persistent:!0}),children:`Show long content toast`}),e[0]=t,e[1]=n),n},{})})},Y={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(2),{createToast:t}=R(),n;return e[0]===t?n=e[1]:(n=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Sync in progress`,description:`This toast stays until you close it.`,persistent:!0}),children:`Show persistent toast`}),e[0]=t,e[1]=n),n},{})})},X={parameters:{docs:{source:{type:`code`}}},render:()=>B.jsx(L,{children:B.jsx(()=>{let e=z.c(9),{createToast:t,dismissAllToasts:n}=R(),r;e[0]===t?r=e[1]:(r=()=>{t({variant:`success`,title:`First toast`,description:`This is the first message.`}),t({variant:`info`,title:`Second toast`,description:`This is the second message.`}),t({variant:`warning`,title:`Third toast`,description:`This is the third message.`})},e[0]=t,e[1]=r);let i=r,a,o,s;return e[2]===i?a=e[3]:(a=B.jsx(T,{design:`v1.2`,variant:`filled`,onClick:i,children:`Show multiple toasts`}),e[2]=i,e[3]=a),e[4]===n?o=e[5]:(o=B.jsx(T,{design:`v1.2`,variant:`ghost`,onClick:()=>n(),children:`Dismiss all`}),e[4]=n,e[5]=o),e[6]!==a||e[7]!==o?(s=B.jsxs(dn,{direction:`row`,gap:`var(--xs)`,children:[a,o]}),e[6]=a,e[7]=o,e[8]=s):s=e[8],s},{})})},cf={info:`Information`,success:`Success`,warning:`Warning`,error:`Error`},lf=B.jsx(s,{variant:`tertiary`,color:`light`,size:`small`,children:`Undo`}),uf=B.jsx(s,{variant:`secondary`,color:`light`,size:`small`,children:`Retry`}),df=e=>{let t=z.c(4),{toasts:n}=e,{createToast:r}=R(),i=of.useRef(!1),a,o;return t[0]!==r||t[1]!==n?(a=()=>{i.current||(i.current=!0,n.forEach(e=>r(e)))},o=[r,n],t[0]=r,t[1]=n,t[2]=a,t[3]=o):(a=t[2],o=t[3]),of.useEffect(a,o),null},ep=e=>B.jsx(L,{max:e.length,children:B.jsx(df,{toasts:e})}),tp=e=>rf.map(t=>({variant:t,title:cf[t],persistent:!0,description:`The configuration was applied to all selected devices. Review the change log for details.`,actions:e?B.jsxs(B.Fragment,{children:[lf,uf]}):void 0})),Z={tags:[`!autodocs`,`!manifest`,`visual`],render:()=>ep(tp(!0))},Q={tags:[`!autodocs`,`!manifest`,`visual`],render:()=>ep(tp(!1))},$={tags:[`!autodocs`,`!manifest`,`visual`],render:()=>ep(rf.flatMap(e=>[{variant:e,persistent:!0,description:`Changes saved to the draft.`},{variant:e,persistent:!0,description:`Changes saved to the draft.`,actions:uf}]))},np=[`Success`,`Info`,`Warning`,`Error`,`NoTitle`,`MinimalWithAction`,`WithActions`,`LongContent`,`Persistent`,`MultipleToasts`,`ExtendedWithActionsMatrix`,`ExtendedMatrix`,`MinimalMatrix`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source},description:{story:`Neutral, informational message.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`Draws attention to something that may need action but is not an error.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`Reports a failure. Errors are usually persistent so the user can read and act on them.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:"Set `persistent` to keep a toast open until the user dismisses it. Persistent toasts never\nauto-dismiss, so they cannot also set `duration`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:"Toasts stack up to the provider's `max` (default 3). `dismissAllToasts` clears them at once.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Every type in the minimal layout, with and without an inline secondary action.`,...$.parameters?.docs?.description}}}})))()}rp();export{W as Error,Q as ExtendedMatrix,Z as ExtendedWithActionsMatrix,H as Info,J as LongContent,$ as MinimalMatrix,K as MinimalWithAction,X as MultipleToasts,G as NoTitle,Y as Persistent,V as Success,U as Warning,q as WithActions,np as __namedExportsOrder,sf as default};