import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-wy9TnVXI.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r}from"./classnames-CJSyFEpD.js";import{n as i,t as a}from"./ds-icon-DlLO3xSc.js";import{D as o,E as s,F as c,I as l,M as u,S as d,St as f,T as p,Z as m,_ as h,a as g,b as _,c as v,g as y,h as ee,i as te,k as ne,l as b,n as re,o as ie,r as ae,rt as oe,s as se,t as ce,tt as le,u as x,v as ue,w as de,xt as fe,y as S}from"./runtime-EKapVJLp.js";import{F as C,L as pe,N as me,a as he,b as ge,h as _e,i as ve,n as ye,o as be,r as xe,t as Se,x as w}from"./use-environment-context-CZL1whRg.js";import{R as Ce,U as we}from"./ds-tooltip-BWjYjNDz.js";import{n as Te,t as Ee}from"./dismissable-layer-BNGpCx6w.js";import{a as De,n as Oe,t as ke}from"./raf-NTfNtfh4.js";import{n as Ae,t as je}from"./resize-observer-D9za4U52.js";import{n as Me,t as Ne}from"./ds-typography-BOzPa9KC.js";import{n as Pe,t as Fe}from"./ds-button-v3-DSghs2fA.js";import{n as Ie,t as Le}from"./ds-stack-0j7wFm_M.js";import{n as T,t as Re}from"./ds-button-BQxJNUkQ.js";function E(e){"@babel/helpers - typeof";return E=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},E(e)}function ze(e,t){if(E(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(E(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Be(){return(Be=e((()=>{})))()}function Ve(e){var t=ze(e,`string`);return E(t)==`symbol`?t:t+``}function He(){return(He=e((()=>{Be()})))()}function D(e,t,n){return(t=Ve(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ue(){return(Ue=e((()=>{He()})))()}function We(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)}function Ge(e,t,n){We(e,t),t.set(e,n)}function Ke(){return(Ke=e((()=>{})))()}function qe(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}function Je(e,t){return e.get(qe(e,t))}function Ye(){return(Ye=e((()=>{})))()}function Xe(e,t){let n=new Ze(({deltaMs:n})=>{if(n>=t)return e(),!1});return n.start(),()=>n.stop()}var O,k,Ze;function Qe(){return(Qe=e((()=>{Ue(),Ke(),Ye(),O=()=>performance.now(),k=new WeakMap,Ze=class{constructor(e){this.onTick=e,D(this,`frameId`,null),D(this,`pausedAtMs`,null),D(this,`context`,void 0),D(this,`cancelFrame`,()=>{this.frameId!==null&&(cancelAnimationFrame(this.frameId),this.frameId=null)}),D(this,`setStartMs`,e=>{this.context.startMs=e}),D(this,`start`,()=>{if(this.frameId!==null)return;let e=O();this.pausedAtMs===null?this.context.startMs=e:(this.context.startMs+=e-this.pausedAtMs,this.pausedAtMs=null),this.frameId=requestAnimationFrame(Je(k,this))}),D(this,`pause`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=O())}),D(this,`stop`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=null)}),Ge(this,k,e=>{this.context.now=e,this.context.deltaMs=e-this.context.startMs,this.onTick(this.context)===!1?this.stop():this.frameId=requestAnimationFrame(Je(k,this))}),this.context={now:0,startMs:O(),deltaMs:0}}get elapsedMs(){return this.pausedAtMs===null?O()-this.context.startMs:this.pausedAtMs-this.context.startMs}}})))()}var $e,A;function j(){return(j=e((()=>{f(),$e=fe(`toast`).parts(`group`,`root`,`title`,`description`,`actionTrigger`,`closeTrigger`),A=$e.build()})))()}function et(e,t){let{filter:n=()=>!0,onChange:r,onMutate:i}=t,a=ge(e),o=ke.create(),s=()=>o.request(r),c,l=()=>{c?.();let t=Array.from(e.children).filter(n);c=ne(...t.map(e=>Ae.observe(e,s)))};l();let u=new a.MutationObserver(()=>{o.cancel(),r(),i?.(),l()});return u.observe(e,{childList:!0,subtree:!0,characterData:!0}),()=>{u.disconnect(),c?.(),o.cancel()}}var tt,M,nt,rt,it,at,ot,st,ct,lt;function N(){return(N=e((()=>{Oe(),w(),Ce(),je(),u(),tt=e=>`toast-group:${e}`,M=(e,t)=>e.getById(`toast-group:${t}`),nt=(e,t)=>we(M(e,t),`[data-scope=toast][data-part=root]`),rt=e=>`toast:${e.id}`,it=e=>e.getById(rt(e)),at=e=>`toast:${e.id}:title`,ot=e=>`toast:${e.id}:description`,st=e=>e.getById(at(e)),ct=e=>e.getById(ot(e)),lt=e=>`toast${e.id}:close`})))()}function ut(e,t){return e??gt[t]??gt.DEFAULT}function dt(e,t){let{prop:n,computed:r,context:i}=e,{offsets:a,gap:o}=n(`store`).attrs,s=i.get(`heights`),c=_t(a),l=n(`dir`)===`rtl`,u=t.replace(`-start`,l?`-right`:`-left`).replace(`-end`,l?`-left`:`-right`),d=u.includes(`right`),f=u.includes(`left`),p={position:`fixed`,pointerEvents:r(`count`)>0?void 0:`none`,display:`flex`,flexDirection:`column`,"--gap":`${o}px`,"--first-height":`${s[0]?.height||0}px`,"--viewport-offset-left":c.left,"--viewport-offset-right":c.right,"--viewport-offset-top":c.top,"--viewport-offset-bottom":c.bottom,zIndex:me},m=`center`;return d&&(m=`flex-end`),f&&(m=`flex-start`),p.alignItems=m,u.includes(`top`)&&(p.top=`max(env(safe-area-inset-top, 0px), ${c.top})`),u.includes(`bottom`)&&(p.bottom=`max(env(safe-area-inset-bottom, 0px), ${c.bottom})`),u.includes(`left`)||(p.insetInlineEnd=`calc(env(safe-area-inset-right, 0px) + ${c.right})`),u.includes(`right`)||(p.insetInlineStart=`calc(env(safe-area-inset-left, 0px) + ${c.left})`),p}function ft(e,t){let{prop:n,context:r,computed:i}=e,a=n(`parent`),o=a.computed(`placement`),{gap:s}=a.prop(`store`).attrs,[c]=o.split(`-`),l=r.get(`mounted`),u=r.get(`remainingTime`),d=i(`height`),f=i(`frontmost`),p=!f,m=n(`parent`).state.matches(`stack`),h=!m,g=n(`type`)===`loading`?2**53-1:u,_=i(`heightIndex`)*s+i(`heightBefore`),v={position:`absolute`,pointerEvents:`auto`,"--opacity":`0`,"--remove-delay":`${n(`removeDelay`)}ms`,"--duration":`${g}ms`,"--initial-height":`${d}px`,"--offset":`${_}px`,"--index":n(`index`),"--z-index":i(`zIndex`),"--lift-amount":`calc(var(--lift) * var(--gap))`,"--y":`100%`,"--x":`0`},y=e=>Object.assign(v,e);return c===`top`?y({top:`0`,"--sign":`-1`,"--y":`-100%`,"--lift":`1`}):c===`bottom`&&y({bottom:`0`,"--sign":`1`,"--y":`100%`,"--lift":`-1`}),l&&(y({"--y":`0`,"--opacity":`1`}),m&&y({"--y":`calc(var(--lift) * var(--offset))`,"--height":`var(--initial-height)`})),t||y({"--opacity":`0`,pointerEvents:`none`}),p&&h&&(y({"--base-scale":`var(--index) * 0.05 + 1`,"--y":`calc(var(--lift-amount) * var(--index))`,"--scale":`calc(-1 * var(--base-scale))`,"--height":`var(--first-height)`}),t||y({"--y":`calc(var(--sign) * 40%)`})),p&&m&&!t&&y({"--y":`calc(var(--lift) * var(--offset) + var(--lift) * -100%)`}),f&&!t&&y({"--y":`calc(var(--lift) * -100%)`}),v}function pt(e,t){let{computed:n}=e,r={position:`absolute`,inset:`0`,scale:`1 2`,pointerEvents:t?`none`:`auto`};return n(`frontmost`)&&!t&&(e=>Object.assign(r,e))({height:`calc(var(--initial-height) + 80%)`}),r}function mt(){return{position:`absolute`,left:`0`,height:`calc(var(--gap) + 2px)`,bottom:`100%`,width:`100%`}}function ht(e,t){let{id:n,height:r}=t;e.context.set(`heights`,t=>{let i=t.find(e=>e.id===n);if(i)return i.height===r?t:t.map(e=>e.id===n?{...e,height:r}:e);let a=e.context.get(`toasts`),o=e=>a.findIndex(t=>t.id===e),s=o(n),c=t.findIndex(e=>{let t=o(e.id);return t===-1||t>s});return c===-1&&(c=t.length),[...t.slice(0,c),{id:n,height:r},...t.slice(c)]})}var gt,_t;function vt(){return(vt=e((()=>{pe(),gt={info:5e3,error:5e3,success:2e3,loading:1/0,warning:5e3,DEFAULT:5e3},_t=e=>typeof e==`string`?{left:e,right:e,bottom:e,top:e}:e})))()}function yt(e,t){let{context:n,prop:r,send:i,refs:a,computed:o}=e;return{getCount(){return n.get(`toasts`).length},getToasts(){return n.get(`toasts`)},getGroupProps(n={}){let{label:s=`Notifications`}=n,{hotkey:c}=r(`store`).attrs,l=c.join(`+`).replace(/Key/g,``).replace(/Digit/g,``),u=o(`placement`),[d,f=`center`]=u.split(`-`);return t.element({...A.group.attrs,dir:r(`dir`),tabIndex:-1,role:`region`,"aria-label":`${s}, ${u} (${l})`,id:tt(u),"data-placement":u,"data-side":d,"data-align":f,"aria-live":`polite`,"aria-relevant":`additions text`,"aria-atomic":`false`,style:dt(e,u),onMouseEnter(){a.get(`ignoreMouseTimer`).isActive()||i({type:`REGION.POINTER_ENTER`,placement:u})},onMouseMove(){a.get(`ignoreMouseTimer`).isActive()||i({type:`REGION.POINTER_ENTER`,placement:u})},onMouseLeave(){a.get(`ignoreMouseTimer`).isActive()||i({type:`REGION.POINTER_LEAVE`,placement:u})},onFocus(e){i({type:`REGION.FOCUS`,target:e.relatedTarget})},onBlur(e){a.get(`isFocusWithin`)&&!_e(e.currentTarget,e.relatedTarget)&&queueMicrotask(()=>i({type:`REGION.BLUR`}))}})},subscribe(e){return r(`store`).subscribe(()=>e(n.get(`toasts`)))}}}function bt(){return(bt=e((()=>{w(),j(),N(),vt()})))()}function xt(e,t,n){for(let r=t;r>=0&&r<e.length;r+=n)if(e[r].dataset.state===`open`)return e[r];return null}var St,Ct,wt,Tt;function Et(){return(Et=e((()=>{h(),Ee(),Oe(),oe(),w(),u(),N(),{guards:St,createMachine:Ct}=ue(),{and:wt}=St,Tt=Ct({props({props:e}){return{dir:`ltr`,id:l(),...e,store:e.store}},initialState({prop:e}){return e(`store`).attrs.overlap?`overlap`:`stack`},refs(){return{lastFocusedEl:null,isFocusWithin:!1,isPointerWithin:!1,ignoreMouseTimer:ke.create(),dismissableCleanup:void 0}},context({bindable:e}){return{toasts:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>e.id).join(`,`)})),heights:e(()=>({defaultValue:[],sync:!0}))}},computed:{count:({context:e})=>e.get(`toasts`).length,overlap:({prop:e})=>e(`store`).attrs.overlap,placement:({prop:e})=>e(`store`).attrs.placement},effects:[`subscribeToStore`,`subscribeToLayout`,`trackDocumentVisibility`,`trackHotKeyPress`],watch({track:e,context:t,action:n}){e([()=>t.hash(`toasts`)],()=>{queueMicrotask(()=>{n([`collapsedIfEmpty`,`setDismissableBranch`,`resetInteractionIfEmpty`])})})},exit:[`clearDismissableBranch`,`clearLastFocusedEl`,`clearMouseEventTimer`],on:{PAUSE_ALL:{actions:[`pauseToasts`]},RESUME_ALL:{actions:[`resumeToasts`]},"DOC.HOTKEY":{actions:[`focusRegionEl`]},"REGION.BLUR":[{guard:wt(`isOverlapping`,`isPointerOut`),target:`overlap`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{guard:`isPointerOut`,target:`stack`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{actions:[`clearFocusWithin`]}],"TOAST.DISMISS":{actions:[`moveFocusOnDismiss`]},"TOAST.REMOVE":{actions:[`removeToast`,`removeHeight`,`ignoreMouseEventsTemporarily`]},"TOAST.PAUSE":{actions:[`pauseToasts`]}},states:{stack:{on:{"REGION.POINTER_LEAVE":[{guard:`isOverlapping`,target:`overlap`,actions:[`clearPointerWithin`,`resumeToasts`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.OVERLAP":{target:`overlap`},"REGION.FOCUS":{actions:[`setLastFocusedEl`,`pauseToasts`]},"REGION.POINTER_ENTER":{actions:[`setPointerWithin`,`pauseToasts`]}}},overlap:{on:{"REGION.STACK":{target:`stack`},"REGION.POINTER_ENTER":{target:`stack`,actions:[`setPointerWithin`,`pauseToasts`]},"REGION.POINTER_LEAVE":{actions:[`clearPointerWithin`,`resumeToasts`]},"REGION.FOCUS":{target:`stack`,actions:[`setLastFocusedEl`,`pauseToasts`]}}}},implementations:{guards:{isOverlapping:({computed:e})=>e(`overlap`),isPointerOut:({refs:e})=>!e.get(`isPointerWithin`)},effects:{subscribeToStore({context:e,prop:t}){let n=t(`store`);return e.set(`toasts`,n.getVisibleToasts()),n.subscribe(t=>{t.dismiss?e.set(`toasts`,e=>e.filter(e=>e.id!==t.id)):e.set(`toasts`,e=>{let n=e.findIndex(e=>e.id===t.id);return n===-1?[t,...e]:[...e.slice(0,n),{...e[n],...t},...e.slice(n+1)]})})},subscribeToLayout({prop:e,send:t}){return e(`store`).subscribeLayout(e=>{t({type:e?`REGION.STACK`:`REGION.OVERLAP`})})},trackHotKeyPress({prop:e,send:t}){return m(document,`keydown`,n=>{let{hotkey:r}=e(`store`).attrs;r.every(e=>n[e]||n.code===e)&&t({type:`DOC.HOTKEY`})},{capture:!0})},trackDocumentVisibility({prop:e,send:t,scope:n}){let{pauseOnPageIdle:r}=e(`store`).attrs;if(!r)return;let i=n.getDoc();return i.visibilityState===`hidden`&&t({type:`PAUSE_ALL`}),m(i,`visibilitychange`,()=>{t({type:i.visibilityState===`hidden`?`PAUSE_ALL`:`RESUME_ALL`})})}},actions:{setDismissableBranch({refs:e,context:t,computed:n,scope:r}){let i=t.get(`toasts`),a=n(`placement`),o=i.length>0;if(!o){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0);return}if(o&&e.get(`dismissableCleanup`))return;let s=Te(()=>M(r,a),{defer:!0,getRootNode:r.getRootNode});e.set(`dismissableCleanup`,s)},clearDismissableBranch({refs:e}){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0)},focusRegionEl({scope:e,computed:t}){queueMicrotask(()=>{M(e,t(`placement`))?.focus()})},pauseToasts({prop:e}){e(`store`).pause()},resumeToasts({prop:e,refs:t,scope:n,event:r}){r.type===`REGION.BLUR`&&t.set(`isFocusWithin`,!1),e(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`||t.get(`isPointerWithin`)||t.get(`isFocusWithin`)||e(`store`).resume()},removeToast({prop:e,event:t}){e(`store`).remove(t.id)},removeHeight({event:e,context:t}){e?.id!=null&&queueMicrotask(()=>{t.set(`heights`,t=>t.filter(t=>t.id!==e.id))})},collapsedIfEmpty({send:e,computed:t}){!t(`overlap`)||t(`count`)>1||e({type:`REGION.OVERLAP`})},setLastFocusedEl({refs:e,event:t}){e.get(`isFocusWithin`)||(e.set(`isFocusWithin`,!0),e.set(`lastFocusedEl`,t.target??null))},moveFocusOnDismiss({refs:e,scope:t,computed:n,event:r}){if(r.focusVisible){let e=nt(t,n(`placement`)),r=e.findIndex(e=>_e(e,t.getActiveElement())),i=xt(e,r+1,1)??xt(e,r-1,-1);if(i){i.focus({preventScroll:!0});return}}let i=e.get(`lastFocusedEl`);r.focusVisible&&i?i.focus({preventScroll:!0}):t.getActiveElement()?.blur()},resetInteractionIfEmpty({refs:e,prop:t,scope:n,computed:r}){r(`count`)>0||(e.set(`isFocusWithin`,!1),e.set(`isPointerWithin`,!1),e.set(`lastFocusedEl`,null),t(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`||t(`store`).resume())},restoreFocusIfPointerOut({refs:e}){e.get(`lastFocusedEl`)&&!e.get(`isPointerWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},setPointerWithin({refs:e}){e.set(`isPointerWithin`,!0)},clearPointerWithin({refs:e}){e.set(`isPointerWithin`,!1),e.get(`lastFocusedEl`)&&!e.get(`isFocusWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null))},clearFocusWithin({refs:e}){e.set(`isFocusWithin`,!1)},clearLastFocusedEl({refs:e}){e.get(`lastFocusedEl`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},ignoreMouseEventsTemporarily({refs:e,scope:t,computed:n,send:r}){e.get(`ignoreMouseTimer`).request(()=>m(t.getDoc(),`pointermove`,i=>{if(!e.get(`isPointerWithin`))return;let a=M(t,n(`placement`));_e(a,le(i))||r({type:`REGION.POINTER_LEAVE`,placement:n(`placement`)})},{once:!0}))},clearMouseEventTimer({refs:e}){e.get(`ignoreMouseTimer`).cancel()}}}})})))()}function Dt(e,t){let{state:n,send:r,prop:i,scope:a,context:s,computed:c}=e,l=o(Ot,i(`translations`)),u=n.hasTag(`visible`),d=n.hasTag(`paused`),f=s.get(`mounted`),p=s.get(`rendered`),m=c(`frontmost`),h=i(`parent`).computed(`placement`),g=i(`type`),_=i(`parent`).state.matches(`stack`),v=i(`title`),y=i(`description`),ee=i(`action`),[te,ne=`center`]=h.split(`-`);return{type:g,title:v,description:y,placement:h,visible:u,paused:d,closable:!!i(`closable`),pause(){i(`parent`).prop(`store`).pause(i(`id`))},resume(){i(`parent`).prop(`store`).resume(i(`id`))},dismiss(){r({type:`DISMISS`,src:`programmatic`})},getRootProps(){return t.element({...A.root.attrs,dir:i(`dir`),id:rt(a),"data-state":u?`open`:`closed`,"data-type":g,"data-placement":h,"data-align":ne,"data-side":te,"data-mounted":C(f),"data-paused":C(d),"data-first":C(m),"data-sibling":C(!m),"data-stack":C(_),"data-overlap":C(!_),role:`status`,"aria-atomic":`true`,"aria-describedby":y&&p.description?ot(a):void 0,"aria-labelledby":v&&p.title?at(a):void 0,tabIndex:0,style:ft(e,u),onKeyDown(e){e.defaultPrevented||e.key==`Escape`&&(r({type:`DISMISS`,src:`keyboard`}),e.preventDefault())}})},getGhostBeforeProps(){return t.element({"data-ghost":`before`,style:pt(e,u)})},getGhostAfterProps(){return t.element({"data-ghost":`after`,style:mt()})},getTitleProps(){return t.element({...A.title.attrs,id:at(a)})},getDescriptionProps(){return t.element({...A.description.attrs,id:ot(a)})},getActionTriggerProps(){return t.button({...A.actionTrigger.attrs,type:`button`,onClick(e){e.defaultPrevented||(ee?.onClick?.(),r({type:`DISMISS`,src:`user`}))}})},getCloseTriggerProps(){return t.button({id:lt(a),...A.closeTrigger.attrs,type:`button`,"aria-label":l?.closeTriggerLabel,onClick(e){e.defaultPrevented||r({type:`DISMISS`,src:`user`})}})}}}var Ot;function kt(){return(kt=e((()=>{pe(),s(),j(),N(),vt(),Ot={closeTriggerLabel:`Dismiss notification`}})))()}function At(e){let t=e.style.height;e.style.height=`auto`;let n=e.offsetHeight;return e.style.height=t,n}var jt,Mt,Nt;function Pt(){return(Pt=e((()=>{h(),w(),Oe(),Qe(),N(),vt(),{not:jt,and:Mt}=ee(),Nt=y({props({props:e}){return d(e,[`id`,`type`,`parent`,`removeDelay`],`toast`),{closable:!0,...e,duration:ut(e.duration,e.type)}},initialState({prop:e}){return e(`message`)===`DISMISS`?`dismissing`:e(`type`)===`loading`||e(`duration`)===1/0||e(`paused`)?`visible:persist`:`visible`},context({prop:e,bindable:t}){return{remainingTime:t(()=>({defaultValue:ut(e(`duration`),e(`type`))})),createdAt:t(()=>({defaultValue:Date.now()})),mounted:t(()=>({defaultValue:!1})),initialHeight:t(()=>({defaultValue:0})),rendered:t(()=>({defaultValue:{title:!0,description:!0}}))}},refs(){return{closeTimerStartTime:Date.now(),lastCloseStartTimerStartTime:0}},computed:{zIndex:({prop:e})=>{let t=e(`parent`).context.get(`toasts`),n=t.findIndex(t=>t.id===e(`id`));return t.length-n},height:({prop:e})=>e(`parent`).context.get(`heights`).find(t=>t.id===e(`id`))?.height??0,heightIndex:({prop:e})=>e(`parent`).context.get(`heights`).findIndex(t=>t.id===e(`id`)),frontmost:({prop:e})=>e(`index`)===0,heightBefore:({prop:e})=>{let t=e(`parent`).context.get(`heights`),n=t.findIndex(t=>t.id===e(`id`));return t.reduce((e,t,r)=>r>=n?e:e+t.height,0)},shouldPersist:({prop:e})=>e(`type`)===`loading`||e(`duration`)===1/0},watch({track:e,prop:t,send:n}){e([()=>t(`message`)],()=>{let e=t(`message`);e&&n({type:e,src:`programmatic`})}),e([()=>t(`paused`)],()=>{n({type:t(`paused`)?`PAUSE`:`RESUME`})}),e([()=>t(`type`),()=>t(`duration`)],()=>{n({type:`UPDATE`})})},on:{UPDATE:[{guard:Mt(`isVisible`,`shouldPause`),target:`visible:persist`,actions:[`resetCloseTimer`]},{guard:`isVisible`,target:`visible:updating`,actions:[`resetCloseTimer`]}],MEASURE:{actions:[`measureHeight`]}},entry:[`setMounted`,`measureHeight`,`invokeOnVisible`],effects:[`trackContent`],states:{"visible:updating":{tags:[`visible`,`updating`],effects:[`waitForNextTick`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`},SHOW:{target:`visible`}}},"visible:persist":{tags:[`visible`,`paused`],on:{RESUME:{guard:jt(`shouldPause`),target:`visible`,actions:[`setCloseTimer`]},DISMISS:{target:`dismissing`}}},visible:{tags:[`visible`],effects:[`waitForDuration`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`,actions:[`syncRemainingTime`]}}},dismissing:{entry:[`notifyParentOfDismiss`,`invokeOnDismiss`],effects:[`waitForRemoveDelay`],on:{REMOVE:{target:`unmounted`,actions:[`notifyParentToRemove`]}}},unmounted:{entry:[`invokeOnUnmount`]}},implementations:{effects:{waitForRemoveDelay({prop:e,send:t}){return Xe(()=>{t({type:`REMOVE`,src:`timer`})},e(`removeDelay`))},waitForDuration({send:e,context:t,computed:n}){if(!n(`shouldPersist`))return Xe(()=>{e({type:`DISMISS`,src:`timer`})},t.get(`remainingTime`))},waitForNextTick({send:e}){return Xe(()=>{e({type:`SHOW`,src:`timer`})},0)},trackContent({scope:e,prop:t,context:n,state:r}){return De(()=>{let i=it(e);if(!i)return;let a=()=>{if(!r.hasTag(`visible`)||!i.isConnected)return;let e=At(i);ht(t(`parent`),{id:t(`id`),height:e})},o=()=>{n.set(`rendered`,{title:!!st(e),description:!!ct(e)})};return o(),et(i,{filter:e=>!e.hasAttribute(`data-ghost`),onChange:a,onMutate:o})})}},guards:{isVisible:({state:e})=>e.hasTag(`visible`),shouldPause:({computed:e,prop:t})=>e(`shouldPersist`)||!!t(`paused`)},actions:{setMounted({context:e}){De(()=>{e.set(`mounted`,!0)})},measureHeight({scope:e,prop:t,context:n}){queueMicrotask(()=>{let r=it(e);if(!r)return;let i=At(r);n.set(`initialHeight`,i);let a={id:t(`id`),height:i};ht(t(`parent`),a)})},setCloseTimer({refs:e}){e.set(`closeTimerStartTime`,Date.now())},resetCloseTimer({context:e,refs:t,prop:n}){t.set(`closeTimerStartTime`,Date.now()),e.set(`remainingTime`,ut(n(`duration`),n(`type`)))},syncRemainingTime({context:e,refs:t}){e.set(`remainingTime`,e=>{let n=t.get(`closeTimerStartTime`),r=Date.now()-n;return t.set(`lastCloseStartTimerStartTime`,Date.now()),e-r})},notifyParentToRemove({prop:e}){e(`parent`).send({type:`TOAST.REMOVE`,id:e(`id`)})},notifyParentOfDismiss({prop:e,scope:t}){let n=t.getActiveElement();if(!_e(it(t),n))return;let r=!!n?.matches(`:focus-visible`);e(`parent`).send({type:`TOAST.DISMISS`,focusVisible:r})},invokeOnDismiss({prop:e,event:t}){e(`parent`).prop(`store`).dismiss(e(`id`)),e(`onStatusChange`)?.({status:`dismissing`,src:t.src})},invokeOnUnmount({prop:e}){e(`onStatusChange`)?.({status:`unmounted`})},invokeOnVisible({prop:e}){e(`onStatusChange`)?.({status:`visible`})}}}})})))()}function Ft(e={}){let t=It(e,{placement:`bottom`,overlap:!1,max:24,gap:16,offsets:`1rem`,hotkey:[`altKey`,`KeyT`],removeDelay:200,pauseOnPageIdle:!0}),n=[],r=[],i=new Set,a=[],o=new Set,s=new Map,u=!1,d=new Set,f=e=>{n.push(e);let t=!0;return()=>{if(!t)return;t=!1;let r=n.indexOf(e);r!==-1&&n.splice(r,1)}},p=[],m=!1,h=(...e)=>{if(p.push(...e),m)return e;m=!0;try{for(;p.length;){let e=p.shift();n.slice().forEach(t=>t(e))}}finally{m=!1,p.length=0}return e},g=e=>{r.length>=t.max?a.push(e):(r.unshift(e),h(e))},_=()=>{for(a=zt(a);a.length>0&&r.length<t.max;){let e=a.shift();if(e){let t={...e,paused:u||e.paused};r.unshift(t),h(t)}}},v=e=>{let n=e.id??`toast:${l()}`,c=r.find(e=>e.id===n)??a.find(e=>e.id===n);if(o.has(n))return n;if(he(e,`promise`)&&e.promise!==c?.promise&&s.delete(n),i.delete(n),c){let t={...c,...e,id:n};r.some(e=>e.id===n)?(r=r.map(e=>e.id===n?t:e),h(t)):a=a.map(e=>e.id===n?t:e)}else{let r={id:n,duration:t.duration,removeDelay:t.removeDelay,type:P,...e,gap:t.gap,paused:u},i=r.priority??Rt(r.type,!!r.action);g({...r,priority:i})}return n},y=e=>{let t=e==null?[...r,...a]:[...r,...a].filter(t=>t.id===e),n=e==null?r:r.filter(t=>t.id===e);return t.forEach(e=>{i.add(e.id),o.delete(e.id),s.delete(e.id)}),e!=null&&i.add(e),r=e==null?[]:r.filter(t=>t.id!==e),a=e==null?[]:a.filter(t=>t.id!==e),e!=null&&!n.length&&h({id:e,dismiss:!0}),h(...n.map(e=>({id:e.id,dismiss:!0}))),_(),e},ee=e=>v({...e,type:`error`}),te=e=>v({...e,type:`success`}),ne=e=>v({...e,type:`info`}),b=e=>v({...e,type:`warning`}),re=e=>v({...e,type:`loading`}),ie=()=>r.filter(e=>!i.has(e.id)),ae=()=>r.length,oe=(e,t,n={})=>{if(!t||!t.loading){de(`[zag-js > toast] toaster.promise() requires at least a 'loading' option to be specified`);return}let i=v({...n,...t.loading,promise:e,type:`loading`}),l=Symbol();(r.find(e=>e.id===i)??a.find(e=>e.id===i))?.promise===e&&!o.has(i)&&s.set(i,l);let u=()=>s.get(i)===l&&!o.has(i),d=!0,f,p=c(e).then(async e=>{if(f=[`resolve`,e],Bt(e)&&!e.ok){d=!1;let r=c(t.error,`HTTP Error! status: ${e.status}`);u()&&v({...n,...r,id:i,type:`error`})}else if(t.success!==void 0){d=!1;let r=c(t.success,e);u()&&v({...n,...r,id:i,type:r.type??`success`})}}).catch(async e=>{if(f=[`reject`,e],t.error!==void 0){d=!1;let r=c(t.error,e);u()&&v({...n,...r,id:i,type:`error`})}}).finally(()=>{d&&u()&&y(i),s.get(i)===l&&s.delete(i),t.finally?.()});return{id:i,unwrap:()=>new Promise((e,t)=>p.then(()=>f[0]===`reject`?t(f[1]):e(f[1])).catch(t))}},se=(e,t)=>{if(o.has(e))return e;if(typeof t!=`function`)return v({...t,id:e});let n=r.find(t=>t.id===e)??a.find(t=>t.id===e);if(!n)return e;let i={...t({...n}),id:e};return o.has(e)?e:r.some(t=>t.id===e)||a.some(t=>t.id===e)?v(i):e},ce=(e,t)=>{let n=[];r=r.map(r=>{if(t!=null&&r.id!==t||o.has(r.id))return r;let i={...r,...e};return n.push(i),i}),a=a.map(n=>t==null||n.id===t?{...n,...e}:n),h(...n)};return{attrs:t,subscribe:f,create:v,update:se,remove:y,dismiss:e=>{let t=a.filter(t=>e==null||t.id===e);a=a.filter(t=>e!=null&&t.id!==e),t.forEach(e=>{i.add(e.id),s.delete(e.id)});let n=r.filter(t=>(e==null||t.id===e)&&!o.has(t.id));n.forEach(e=>o.add(e.id)),r=r.map(e=>o.has(e.id)?{...e,message:`DISMISS`}:e),h(...n.map(e=>({...e,message:`DISMISS`})))},error:ee,success:te,info:ne,warning:b,loading:re,getVisibleToasts:ie,getCount:ae,promise:oe,pause:e=>{e??(u=!0),ce({paused:!0},e)},resume:e=>{e??(u=!1),ce({paused:!1},e)},isVisible:e=>!i.has(e)&&!!r.find(t=>t.id===e),isDismissed:e=>i.has(e),expand:()=>d.forEach(e=>e(!0)),collapse:()=>d.forEach(e=>e(!1)),subscribeLayout:e=>(d.add(e),()=>{d.delete(e)})}}var It,Lt,P,Rt,zt,Bt;function Vt(){return(Vt=e((()=>{s(),be(),u(),It=(e,t)=>({...t,...p(e)}),Lt={error:[1,2],warning:[3,6],loading:[4,5],success:[5,7],info:[6,8]},P=`info`,Rt=(e,t)=>{let n=e??P,[r,i]=he(Lt,n)?Lt[n]:Lt[P];return t?r:i},zt=e=>e.sort((e,t)=>(e.priority??Rt(e.type,!!e.action))-(t.priority??Rt(t.type,!!t.action))),Bt=e=>e&&typeof e==`object`&&`ok`in e&&typeof e.ok==`boolean`&&`status`in e&&typeof e.status==`number`})))()}var Ht;function Ut(){return(Ut=e((()=>{bt(),Et(),j(),kt(),Pt(),Vt(),Ht={connect:yt,machine:Tt}})))()}var Wt;function Gt(){return(Gt=e((()=>{Ut(),Wt=e=>Ft(e)})))()}var Kt,F;function I(){return(I=e((()=>{ve(),[Kt,F]=xe({name:`ToastContext`,hookName:`useToastContext`,providerName:`<ToastProvider />`})})))()}var qt,Jt,Yt;function Xt(){return(Xt=e((()=>{x(),I(),qt=n(),S(),Jt=t(),Yt=(0,qt.forwardRef)((e,t)=>{let n=F(),r=_(n.getActionTriggerProps(),e);return(0,Jt.jsx)(b.button,{...r,ref:t})}),Yt.displayName=`ToastActionTrigger`})))()}var Zt,Qt,$t;function en(){return(en=e((()=>{x(),I(),Zt=n(),S(),Qt=t(),$t=(0,Zt.forwardRef)((e,t)=>{let n=F(),r=_(n.getCloseTriggerProps(),e);return(0,Qt.jsx)(b.button,{...r,ref:t})}),$t.displayName=`ToastCloseTrigger`})))()}var tn;function nn(){return(nn=e((()=>{I(),tn=e=>e.children(F())})))()}var rn,an,on;function sn(){return(sn=e((()=>{x(),I(),rn=n(),S(),an=t(),on=(0,rn.forwardRef)((e,t)=>{let n=F(),r=_(n.getDescriptionProps(),e);return(0,an.jsx)(b.div,{...r,ref:t})}),on.displayName=`ToastDescription`})))()}var cn,L,ln;function un(){return(un=e((()=>{x(),I(),cn=n(),S(),L=t(),ln=(0,cn.forwardRef)((e,t)=>{let{asChild:n,children:r,...i}=e,a=F(),o=_(a.getRootProps(),i),s=e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{...a.getGhostBeforeProps()}),e,(0,L.jsx)(`div`,{...a.getGhostAfterProps()})]}),c=()=>(0,cn.isValidElement)(r)?(0,cn.cloneElement)(r,void 0,s(r.props.children)):r;return(0,L.jsx)(b.div,{...o,asChild:n,ref:t,children:n?c():s(r)})}),ln.displayName=`ToastRoot`})))()}var dn,fn,pn;function mn(){return(mn=e((()=>{x(),I(),dn=n(),S(),fn=t(),pn=(0,dn.forwardRef)((e,t)=>{let n=F(),r=_(n.getTitleProps(),e);return(0,fn.jsx)(b.div,{...r,ref:t})}),pn.displayName=`ToastTitle`})))()}var hn,gn,_n,vn;function yn(){return(yn=e((()=>{Se(),se(),x(),I(),Ut(),hn=n(),S(),ae(),g(),gn=t(),_n=(0,hn.forwardRef)((e,t)=>{let{toaster:n,children:r,label:i,dir:a,getRootNode:o,...s}=e,c=v(),l=ye(),u=ie(Ht.machine,{store:n,id:(0,hn.useId)(),dir:a??c?.dir,getRootNode:o??l?.getRootNode}),d=Ht.connect(u,te),f=_(d.getGroupProps({label:i}),s);return(0,gn.jsx)(b.div,{...f,ref:t,children:d.getToasts().map((e,t)=>(0,gn.jsx)(vn,{value:e,parent:u,index:t,children:e=>r(e)},e.id))})}),_n.displayName=`Toaster`,vn=e=>{let t=ye(),n={...e.value,parent:e.parent,index:e.index,getRootNode:t.getRootNode},r=Dt(ie(Nt,{...n}),te);return(0,gn.jsx)(Kt,{value:r,children:e.children(e.value)})},vn.displayName=`ToastActor`})))()}var R;function bn(){return(bn=e((()=>{re(),Xt(),en(),nn(),sn(),un(),mn(),R=ce({ActionTrigger:()=>Yt,CloseTrigger:()=>$t,Context:()=>tn,Description:()=>on,Root:()=>ln,Title:()=>pn})})))()}var xn,Sn,Cn;function wn(){return(wn=e((()=>{xn=`_actions_ucmh5_46`,Sn=`_icon_ucmh5_65`,Cn={"slide-in":`_slide-in_ucmh5_109`,"fade-out":`_fade-out_ucmh5_109`,actions:xn,icon:Sn}})))()}function Tn(e){return(0,z.jsx)(B,{...e})}var En,z,Dn,B,On;function kn(){return(kn=e((()=>{En=r(),bn(),yn(),wn(),Pe(),a(),Ne(),z=t(),Dn={success:`check_circle`,info:`info`,warning:`error`,error:`cancel`},B=e=>{let t=(0,En.c)(19),{style:n,className:r,variant:a,title:o,description:s,onDismiss:c,actions:l}=e,u=Dn[a===void 0?`info`:a],d;t[0]===u?d=t[1]:(d=(0,z.jsx)(i,{icon:u,size:`small`,filled:!0,className:Cn.icon}),t[0]=u,t[1]=d);let f;t[2]===o?f=t[3]:(f=o&&(0,z.jsx)(Me,{variant:`body-sm-md`,asChild:!0,children:(0,z.jsx)(R.Title,{children:o})}),t[2]=o,t[3]=f);let p;t[4]===s?p=t[5]:(p=s&&(0,z.jsx)(Me,{variant:`body-sm-reg`,asChild:!0,children:(0,z.jsx)(R.Description,{children:s})}),t[4]=s,t[5]=p);let m;t[6]===Symbol.for(`react.memo_cache_sentinel`)?(m=(0,z.jsx)(Fe,{variant:`tertiary`,color:`light`,size:`small`,icon:`close`}),t[6]=m):m=t[6];let h;t[7]===c?h=t[8]:(h=(0,z.jsx)(R.CloseTrigger,{onClick:c,asChild:!0,children:m}),t[7]=c,t[8]=h);let g;t[9]===l?g=t[10]:(g=l&&(0,z.jsx)(`div`,{className:Cn.actions,children:l}),t[9]=l,t[10]=g);let _;return t[11]!==r||t[12]!==n||t[13]!==d||t[14]!==f||t[15]!==p||t[16]!==h||t[17]!==g?(_=(0,z.jsxs)(R.Root,{style:n,className:r,children:[d,f,p,h,g]}),t[11]=r,t[12]=n,t[13]=d,t[14]=f,t[15]=p,t[16]=h,t[17]=g,t[18]=_):_=t[18],_},On=e=>{let t=(0,En.c)(2),{toaster:n}=e,r;return t[0]===n?r=t[1]:(r=(0,z.jsx)(_n,{toaster:n,children:Tn}),t[0]=n,t[1]=r),r},B.displayName=`DsToast`,On.displayName=`DsToastGroup`,B.__docgenInfo={description:`Design system Toast component
This component is used within the Toaster render function`,methods:[],displayName:`DsToast`,props:{variant:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof toastVariants)[number]`},description:`Toast type that determines styling and icon`,defaultValue:{value:`'info'`,computed:!1}},title:{required:!1,tsType:{name:`ReactNode`},description:`Toast title`},description:{required:!1,tsType:{name:`ReactNode`},description:`Toast description/message`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Additional styles to apply to the component`},actions:{required:!1,tsType:{name:`ReactNode`},description:`Optional action buttons to be rendered inside the component`},onDismiss:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Callback when toast is dismissed`}}},On.__docgenInfo={description:`Design system Toast Group component that wraps the Toaster`,methods:[],displayName:`DsToastGroup`,props:{toaster:{required:!0,tsType:{name:`CreateToasterReturn`},description:``}}}})))()}var An,jn,Mn,Nn,Pn,V,H;function Fn(){return(Fn=e((()=>{An=r(),jn=n(),Gt(),kn(),Mn=t(),Nn=(0,jn.createContext)(null),Pn=e=>t=>e.create({...t,type:t.variant,duration:t.persistent?1/0:t.duration||6e3}),V=e=>{let t=(0,An.c)(17),{children:n,max:r}=e,i=r===void 0?3:r,a,o;t[0]===i?(a=t[1],o=t[2]):(o=Wt({placement:`top`,gap:24,max:i}),a=Pn(o),t[0]=i,t[1]=a,t[2]=o);let s;t[3]===o?s=t[4]:(s=()=>o.dismiss(),t[3]=o,t[4]=s);let c;t[5]!==a||t[6]!==s||t[7]!==o.dismiss||t[8]!==o.getCount||t[9]!==o.getVisibleToasts?(c={createToast:a,dismissToast:o.dismiss,dismissAllToasts:s,getToasts:o.getVisibleToasts,getToastsCount:o.getCount},t[5]=a,t[6]=s,t[7]=o.dismiss,t[8]=o.getCount,t[9]=o.getVisibleToasts,t[10]=c):c=t[10];let l=c,u;t[11]===o?u=t[12]:(u=(0,Mn.jsx)(On,{toaster:o}),t[11]=o,t[12]=u);let d;return t[13]!==n||t[14]!==l||t[15]!==u?(d=(0,Mn.jsxs)(Nn.Provider,{value:l,children:[n,u]}),t[13]=n,t[14]=l,t[15]=u,t[16]=d):d=t[16],d},H=()=>{let e=(0,jn.useContext)(Nn);if(!e)throw Error(`useToast must be used within a ToastProvider`);return e},V.displayName=`DsToastProvider`,V.__docgenInfo={description:``,methods:[],displayName:`DsToastProvider`,props:{max:{required:!1,tsType:{name:`number`},description:`The maximum number of toasts to display (recommended 3 - 5)
@default 3`,defaultValue:{value:`3`,computed:!1}},children:{required:!0,tsType:{name:`ReactNode`},description:`The children of the toast provider`}}}})))()}var In;function Ln(){return(Ln=e((()=>{In=[`info`,`success`,`warning`,`error`]})))()}var U,W,Rn,G,K,q,J,Y,X,Z,Q,$,zn;function Bn(){return(Bn=e((()=>{U=r(),kn(),Fn(),Ln(),Re(),Pe(),Ie(),W=t(),Rn={title:`Components/Toast`,component:B,parameters:{layout:`centered`,docs:{description:{component:"Temporary, non-blocking messages surfaced through `DsToastProvider` and the `useToaster` hook. Toasts are created imperatively from an event handler, so every example wraps a trigger in the provider."}}},argTypes:{variant:{control:{type:`select`},options:In}}},G={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`success`,title:`Success!`,description:`Your action was completed successfully.`}),children:`Show success toast`}),e[0]=t,e[1]=n),n},{})})},K={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Information`,description:`Here is some helpful information for you.`}),children:`Show info toast`}),e[0]=t,e[1]=n),n},{})})},q={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Warning`,description:`Please be aware of this important notice.`}),children:`Show warning toast`}),e[0]=t,e[1]=n),n},{})})},J={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`error`,title:`Error`,description:`Something went wrong. Please try again.`,persistent:!0}),children:`Show error toast`}),e[0]=t,e[1]=n),n},{})})},Y={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,description:`Something went wrong. Please try again.`}),children:`Show toast without title`}),e[0]=t,e[1]=n),n},{})})},X={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(3),{createToast:t,dismissToast:n}=H(),r;return e[0]!==t||e[1]!==n?(r=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>{let e=t({variant:`warning`,title:`File upload failed`,description:`Your file could not be uploaded.`,persistent:!0,actions:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Fe,{variant:`tertiary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Cancel`}),(0,W.jsx)(Fe,{variant:`secondary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Retry`})]})})},children:`Show toast with actions`}),e[0]=t,e[1]=n,e[2]=r):r=e[2],r},{})})},Z={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Important notice`,description:`This is a longer message that demonstrates how the toast handles extended content. `.repeat(30),persistent:!0}),children:`Show long content toast`}),e[0]=t,e[1]=n),n},{})})},Q={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Sync in progress`,description:`This toast stays until you close it.`,persistent:!0}),children:`Show persistent toast`}),e[0]=t,e[1]=n),n},{})})},$={parameters:{docs:{source:{type:`code`}}},render:()=>(0,W.jsx)(V,{children:(0,W.jsx)(()=>{let e=(0,U.c)(9),{createToast:t,dismissAllToasts:n}=H(),r;e[0]===t?r=e[1]:(r=()=>{t({variant:`success`,title:`First toast`,description:`This is the first message.`}),t({variant:`info`,title:`Second toast`,description:`This is the second message.`}),t({variant:`warning`,title:`Third toast`,description:`This is the third message.`})},e[0]=t,e[1]=r);let i=r,a;e[2]===i?a=e[3]:(a=(0,W.jsx)(T,{design:`v1.2`,variant:`filled`,onClick:i,children:`Show multiple toasts`}),e[2]=i,e[3]=a);let o;e[4]===n?o=e[5]:(o=(0,W.jsx)(T,{design:`v1.2`,variant:`ghost`,onClick:()=>n(),children:`Dismiss all`}),e[4]=n,e[5]=o);let s;return e[6]!==a||e[7]!==o?(s=(0,W.jsxs)(Le,{direction:`row`,gap:`var(--xs)`,children:[a,o]}),e[6]=a,e[7]=o,e[8]=s):s=e[8],s},{})})},zn=[`Success`,`Info`,`Warning`,`Error`,`NoTitle`,`WithActions`,`LongContent`,`Persistent`,`MultipleToasts`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'success',
        title: 'Success!',
        description: 'Your action was completed successfully.'
      })}>
                    Show success toast
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...G.parameters?.docs?.source},description:{story:`Confirms an action completed. Auto-dismisses after the default duration.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'info',
        title: 'Information',
        description: 'Here is some helpful information for you.'
      })}>
                    Show info toast
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...K.parameters?.docs?.source},description:{story:`Neutral, informational message.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'warning',
        title: 'Warning',
        description: 'Please be aware of this important notice.'
      })}>
                    Show warning toast
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...q.parameters?.docs?.source},description:{story:`Draws attention to something that may need action but is not an error.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'error',
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        persistent: true
      })}>
                    Show error toast
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...J.parameters?.docs?.source},description:{story:`Reports a failure. Errors are usually persistent so the user can read and act on them.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'warning',
        description: 'Something went wrong. Please try again.'
      })}>
                    Show toast without title
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...Y.parameters?.docs?.source},description:{story:"Omit `title` for a compact, single-line toast that shows only the description.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast,
        dismissToast
      } = useToaster();
      const showToast = () => {
        const id = createToast({
          variant: 'warning',
          title: 'File upload failed',
          description: 'Your file could not be uploaded.',
          persistent: true,
          actions: <>
                            <DsButtonV3 variant="tertiary" color="light" size="small" onClick={() => dismissToast(id)}>
                                Cancel
                            </DsButtonV3>
                            <DsButtonV3 variant="secondary" color="light" size="small" onClick={() => dismissToast(id)}>
                                Retry
                            </DsButtonV3>
                        </>
        });
      };
      return <DsButton design="v1.2" variant="filled" onClick={showToast}>
                    Show toast with actions
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...X.parameters?.docs?.source},description:{story:'Pass up to two small `color="light"` `DsButtonV3` actions: tertiary first, secondary last.\nHandlers usually call `dismissToast(id)`; pair actions with `persistent` so the toast waits.',...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'warning',
        title: 'Important notice',
        description: 'This is a longer message that demonstrates how the toast handles extended content. '.repeat(30),
        persistent: true
      })}>
                    Show long content toast
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...Z.parameters?.docs?.source},description:{story:`Long descriptions scroll once the toast reaches its 400px max height.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast
      } = useToaster();
      return <DsButton design="v1.2" variant="filled" onClick={() => createToast({
        variant: 'info',
        title: 'Sync in progress',
        description: 'This toast stays until you close it.',
        persistent: true
      })}>
                    Show persistent toast
                </DsButton>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...Q.parameters?.docs?.source},description:{story:"Set `persistent` to keep a toast open until the user dismisses it. Persistent toasts never\nauto-dismiss, so they cannot also set `duration`.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const ToastTrigger = () => {
      const {
        createToast,
        dismissAllToasts
      } = useToaster();
      const showToasts = () => {
        createToast({
          variant: 'success',
          title: 'First toast',
          description: 'This is the first message.'
        });
        createToast({
          variant: 'info',
          title: 'Second toast',
          description: 'This is the second message.'
        });
        createToast({
          variant: 'warning',
          title: 'Third toast',
          description: 'This is the third message.'
        });
      };
      return <DsStack direction="row" gap="var(--xs)">
                    <DsButton design="v1.2" variant="filled" onClick={showToasts}>
                        Show multiple toasts
                    </DsButton>
                    <DsButton design="v1.2" variant="ghost" onClick={() => dismissAllToasts()}>
                        Dismiss all
                    </DsButton>
                </DsStack>;
    };
    return <DsToastProvider>
                <ToastTrigger />
            </DsToastProvider>;
  }
}`,...$.parameters?.docs?.source},description:{story:"Toasts stack up to the provider's `max` (default 3). `dismissAllToasts` clears them at once.",...$.parameters?.docs?.description}}}})))()}Bn();export{J as Error,K as Info,Z as LongContent,$ as MultipleToasts,Y as NoTitle,Q as Persistent,G as Success,q as Warning,X as WithActions,zn as __namedExportsOrder,Rn as default};