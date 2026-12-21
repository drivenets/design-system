import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DRx4xi-w.js";import{t as n}from"./react-D_lY8FQD.js";import{n as r}from"./classnames-D2X9qOfg.js";import{n as i,t as a}from"./ds-icon-AbCY7UW1.js";import{D as o,E as s,F as c,I as l,M as u,S as d,St as f,T as p,Z as m,_ as h,a as g,b as _,d as v,f as y,i as ee,k as te,m as ne,n as re,o as b,p as ie,r as ae,rt as oe,t as se,v as ce,w as le,xt as ue,y as x}from"./runtime-C4vsVDKy.js";import{F as S,L as de,N as et,a as tt,b as nt,h as C,i as rt,n as it,o as at,r as ot,t as st,x as ct}from"./use-environment-context-BitKNWqs.js";import{R as lt,U as ut}from"./ds-tooltip-BE5LDsaI.js";import{n as dt,t as en}from"./dismissable-layer-DeGkFg6J.js";import{a as tn,n as nn,t as rn}from"./raf-D0566zoV.js";import{n as an,t as on}from"./resize-observer-DbtTS8Lh.js";import{n as sn,t as cn}from"./ds-typography-B9gYguUY.js";import{n as ln,t as un}from"./ds-button-v3-DMq_bHGz.js";import{n as dn,t as er}from"./ds-stack-BCDP-jvH.js";import{n as w,t as tr}from"./ds-button-Dj0k-sB3.js";function T(e){"@babel/helpers - typeof";return T=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},T(e)}function nr(e,t){if(T(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(T(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function rr(){return(rr=e((()=>{})))()}function ir(){return(ir=e((()=>{rr()})))()}function E(e,t,n){return(t=function(e){var t=nr(e,`string`);return T(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ar(){return(ar=e((()=>{ir()})))()}function or(e,t,n){(function(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)})(e,t),t.set(e,n)}function sr(){return(sr=e((()=>{})))()}function cr(e,t){return e.get(function(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}(e,t))}function lr(){return(lr=e((()=>{})))()}function ur(e,t){let n=new ei(({deltaMs:n})=>{if(n>=t)return e(),!1});return n.start(),()=>n.stop()}var D,dr,ei;function ti(){return(ti=e((()=>{ar(),sr(),lr(),D=()=>performance.now(),dr=new WeakMap,ei=class{constructor(e){this.onTick=e,E(this,`frameId`,null),E(this,`pausedAtMs`,null),E(this,`context`,void 0),E(this,`cancelFrame`,()=>{this.frameId!==null&&(cancelAnimationFrame(this.frameId),this.frameId=null)}),E(this,`setStartMs`,e=>{this.context.startMs=e}),E(this,`start`,()=>{if(this.frameId!==null)return;let e=D();this.pausedAtMs===null?this.context.startMs=e:(this.context.startMs+=e-this.pausedAtMs,this.pausedAtMs=null),this.frameId=requestAnimationFrame(cr(dr,this))}),E(this,`pause`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=D())}),E(this,`stop`,()=>{this.frameId!==null&&(this.cancelFrame(),this.pausedAtMs=null)}),or(this,dr,e=>{this.context.now=e,this.context.deltaMs=e-this.context.startMs,this.onTick(this.context)===!1?this.stop():this.frameId=requestAnimationFrame(cr(dr,this))}),this.context={now:0,startMs:D(),deltaMs:0}}get elapsedMs(){return this.pausedAtMs===null?D()-this.context.startMs:this.pausedAtMs-this.context.startMs}}})))()}var ni,O;function k(){return(k=e((()=>{f(),ni=ue(`toast`).parts(`group`,`root`,`title`,`description`,`actionTrigger`,`closeTrigger`),O=ni.build()})))()}function ri(e,t){let n=rn.create(),r=!1,i=()=>{let a=e().flatMap(e=>e.getAnimations?.()??[]).filter(na);if(!a.length)return t();Promise.allSettled(a.map(e=>e.finished)).then(()=>{r||n.request(i)})};return n.request(i),()=>{r=!0,n.cancel()}}function ii(e,t){let{filter:n=()=>!0,onChange:r,onMutate:i}=t,a=nt(e),o=rn.create(),s=()=>o.request(r),c,l=()=>{c?.();let t=Array.from(e.children).filter(n);c=te(...t.map(e=>an.observe(e,s)))};l();let u=new a.MutationObserver(()=>{o.cancel(),r(),i?.(),l()});return u.observe(e,{childList:!0,subtree:!0,characterData:!0}),()=>{u.disconnect(),c?.(),o.cancel()}}var ai,A,oi,si,ci,li,ui,di,ea,ta,na;function j(){return(j=e((()=>{nn(),ct(),lt(),on(),u(),ai=e=>`toast-group:${e}`,A=(e,t)=>e.getById(`toast-group:${t}`),oi=(e,t)=>ut(A(e,t),`[data-scope=toast][data-part=root]`),si=e=>`toast:${e.id}`,ci=e=>e.getById(si(e)),li=e=>`toast:${e.id}:title`,ui=e=>`toast:${e.id}:description`,di=e=>e.getById(li(e)),ea=e=>e.getById(ui(e)),ta=e=>`toast${e.id}:close`,na=e=>e.effect?.getTiming().iterations!==1/0})))()}function ra(e,t){return e??sa[t]??sa.DEFAULT}function ia(e,t){let{prop:n,computed:r,context:i}=e,{offsets:a,gap:o}=n(`store`).attrs,s=i.get(`heights`),c=ca(a),l=n(`dir`)===`rtl`,u=t.replace(`-start`,l?`-right`:`-left`).replace(`-end`,l?`-left`:`-right`),d=u.includes(`right`),f=u.includes(`left`),p={position:`fixed`,pointerEvents:r(`count`)>0?void 0:`none`,display:`flex`,flexDirection:`column`,"--gap":`${o}px`,"--first-height":`${s[0]?.height||0}px`,"--viewport-offset-left":c.left,"--viewport-offset-right":c.right,"--viewport-offset-top":c.top,"--viewport-offset-bottom":c.bottom,zIndex:et},m=`center`;return d&&(m=`flex-end`),f&&(m=`flex-start`),p.alignItems=m,u.includes(`top`)&&(p.top=`max(env(safe-area-inset-top, 0px), ${c.top})`),u.includes(`bottom`)&&(p.bottom=`max(env(safe-area-inset-bottom, 0px), ${c.bottom})`),u.includes(`left`)||(p.insetInlineEnd=`calc(env(safe-area-inset-right, 0px) + ${c.right})`),u.includes(`right`)||(p.insetInlineStart=`calc(env(safe-area-inset-left, 0px) + ${c.left})`),p}function aa(e,t){let{prop:n,context:r,computed:i}=e,[a]=n(`parent`).computed(`placement`).split(`-`),o=r.get(`mounted`),s=r.get(`remainingTime`),c=i(`height`),l=i(`frontmost`),u=!l,d=n(`parent`).state.matches(`stack`),f=!d,p=n(`type`)===`loading`?2**53-1:s,m=i(`offset`),h={position:`absolute`,pointerEvents:`auto`,"--opacity":`0`,"--remove-delay":`${n(`removeDelay`)}ms`,"--duration":`${p}ms`,"--initial-height":`${c}px`,"--offset":`${m}px`,"--index":n(`index`),"--z-index":i(`zIndex`),"--lift-amount":`calc(var(--lift) * var(--gap))`,"--y":`100%`,"--x":`0`},g=e=>Object.assign(h,e);return a===`top`?g({top:`0`,"--sign":`-1`,"--y":`-100%`,"--lift":`1`}):a===`bottom`&&g({bottom:`0`,"--sign":`1`,"--y":`100%`,"--lift":`-1`}),o&&(g({"--y":`0`,"--opacity":`1`}),d&&g({"--y":`calc(var(--lift) * var(--offset))`,"--height":`var(--initial-height)`})),t||g({"--opacity":`0`,pointerEvents:`none`}),u&&f&&(g({"--base-scale":`var(--index) * 0.05 + 1`,"--y":`calc(var(--lift-amount) * var(--index))`,"--scale":`calc(-1 * var(--base-scale))`,"--height":`var(--first-height)`}),t||g({"--y":`calc(var(--sign) * 40%)`})),u&&d&&!t&&g({"--y":`calc(var(--lift) * var(--offset) + var(--lift) * -100%)`}),l&&!t&&g({"--y":`calc(var(--lift) * -100%)`}),h}function oa(e,t){let{id:n,height:r}=t;e.context.set(`heights`,t=>{let i=t.find(e=>e.id===n);if(i)return i.height===r?t:t.map(e=>e.id===n?{...e,height:r}:e);let a=e.context.get(`toasts`),o=e=>a.findIndex(t=>t.id===e),s=o(n),c=t.findIndex(e=>{let t=o(e.id);return t===-1||t>s});return c===-1&&(c=t.length),[...t.slice(0,c),{id:n,height:r},...t.slice(c)]})}var sa,ca;function la(){return(la=e((()=>{de(),sa={info:5e3,error:5e3,success:2e3,loading:1/0,warning:5e3,DEFAULT:5e3},ca=e=>typeof e==`string`?{left:e,right:e,bottom:e,top:e}:e})))()}function ua(e,t){let{context:n,prop:r,send:i,refs:a,computed:o}=e;return{getCount(){return n.get(`toasts`).length},getToasts(){return n.get(`toasts`)},getGroupProps(n={}){let{label:s=`Notifications`}=n,{hotkey:c}=r(`store`).attrs,l=c.join(`+`).replace(/Key/g,``).replace(/Digit/g,``),u=o(`placement`),[d,f=`center`]=u.split(`-`);return t.element({...O.group.attrs,dir:r(`dir`),tabIndex:-1,role:`region`,"aria-label":`${s}, ${u} (${l})`,id:ai(u),"data-placement":u,"data-side":d,"data-align":f,"aria-live":`polite`,"aria-relevant":`additions text`,"aria-atomic":`false`,style:ia(e,u),onMouseEnter(e){i({type:`REGION.POINTER_ENTER`,placement:u,position:da(e)})},onMouseMove(e){i({type:`REGION.POINTER_ENTER`,placement:u,position:da(e)})},onMouseLeave(e){i({type:`REGION.POINTER_LEAVE`,placement:u,position:da(e)})},onFocus(e){i({type:`REGION.FOCUS`,target:e.relatedTarget})},onBlur(e){a.get(`isFocusWithin`)&&!C(e.currentTarget,e.relatedTarget)&&queueMicrotask(()=>i({type:`REGION.BLUR`}))}})},subscribe(e){return r(`store`).subscribe(()=>e(n.get(`toasts`)))}}}var da;function eo(){return(eo=e((()=>{ct(),k(),j(),la(),da=e=>({x:e.clientX,y:e.clientY})})))()}function to(e,t,n){for(let r=t;r>=0&&r<e.length;r+=n)if(e[r].dataset.state===`open`)return e[r];return null}var no,ro,io,ao;function oo(){return(oo=e((()=>{h(),en(),oe(),ct(),u(),j(),{guards:no,createMachine:ro}=ce(),{and:io}=no,ao=ro({props({props:e}){return{dir:`ltr`,id:l(),...e,store:e.store}},initialState({prop:e}){return e(`store`).attrs.overlap?`overlap`:`stack`},refs(){return{lastFocusedEl:null,isFocusWithin:!1,isPointerWithin:!1,pointerPosition:null,layoutSettleCleanup:null,dismissableCleanup:void 0}},context({bindable:e}){return{toasts:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>e.id).join(`,`)})),heights:e(()=>({defaultValue:[],sync:!0,hash:e=>e.map(e=>`${e.id}:${e.height}`).join(`,`)}))}},computed:{count:({context:e})=>e.get(`toasts`).length,overlap:({prop:e})=>e(`store`).attrs.overlap,placement:({prop:e})=>e(`store`).attrs.placement},effects:[`subscribeToStore`,`subscribeToLayout`,`trackDocumentVisibility`,`trackHotKeyPress`],watch({track:e,context:t,action:n}){e([()=>t.hash(`toasts`)],()=>{queueMicrotask(()=>{n([`removeStaleHeights`,`collapsedIfEmpty`,`setDismissableBranch`,`resetInteractionIfEmpty`])})}),e([()=>t.hash(`heights`)],()=>{n([`waitForLayoutSettle`])})},exit:[`clearDismissableBranch`,`clearLastFocusedEl`,`clearLayoutSettle`],on:{PAUSE_ALL:{actions:[`pauseToasts`]},RESUME_ALL:{actions:[`resumeToasts`]},"DOC.HOTKEY":{actions:[`focusRegionEl`]},"REGION.BLUR":[{guard:io(`isOverlapping`,`isPointerOut`),target:`overlap`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{guard:`isPointerOut`,target:`stack`,actions:[`resumeToasts`,`restoreFocusIfPointerOut`]},{actions:[`clearFocusWithin`]}],"TOAST.DISMISS":{actions:[`moveFocusOnDismiss`]},"TOAST.REMOVE":{actions:[`removeToast`,`waitForLayoutSettle`]},"TOAST.PAUSE":{actions:[`pauseToasts`]}},states:{stack:{on:{"REGION.POINTER_LEAVE":[{guard:`isLayoutSettling`,actions:[`setPointerPosition`]},{guard:`isOverlapping`,target:`overlap`,actions:[`clearPointerWithin`,`resumeToasts`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.OVERLAP":{target:`overlap`},"REGION.FOCUS":{actions:[`setLastFocusedEl`,`pauseToasts`]},"REGION.POINTER_ENTER":{actions:[`setPointerWithin`,`setPointerPosition`,`pauseToasts`]}}},overlap:{on:{"REGION.STACK":{target:`stack`},"REGION.POINTER_ENTER":{target:`stack`,actions:[`setPointerWithin`,`setPointerPosition`,`pauseToasts`]},"REGION.POINTER_LEAVE":[{guard:`isLayoutSettling`,actions:[`setPointerPosition`]},{actions:[`clearPointerWithin`,`resumeToasts`]}],"REGION.FOCUS":{target:`stack`,actions:[`setLastFocusedEl`,`pauseToasts`]}}}},implementations:{guards:{isOverlapping:({computed:e})=>e(`overlap`),isPointerOut:({refs:e})=>!e.get(`isPointerWithin`),isLayoutSettling:({refs:e})=>e.get(`layoutSettleCleanup`)!=null},effects:{subscribeToStore({context:e,prop:t}){let n=t(`store`);return e.set(`toasts`,n.getVisibleToasts()),n.subscribe(t=>{t.dismiss?e.set(`toasts`,e=>e.filter(e=>e.id!==t.id)):e.set(`toasts`,e=>{let n=e.findIndex(e=>e.id===t.id);return n===-1?[t,...e]:[...e.slice(0,n),{...e[n],...t},...e.slice(n+1)]})})},subscribeToLayout({prop:e,send:t}){return e(`store`).subscribeLayout(e=>{t({type:e?`REGION.STACK`:`REGION.OVERLAP`})})},trackHotKeyPress({prop:e,send:t}){return m(document,`keydown`,n=>{let{hotkey:r}=e(`store`).attrs;r.every(e=>n[e]||n.code===e)&&t({type:`DOC.HOTKEY`})},{capture:!0})},trackDocumentVisibility({prop:e,send:t,scope:n}){let{pauseOnPageIdle:r}=e(`store`).attrs;if(!r)return;let i=n.getDoc();return i.visibilityState===`hidden`&&t({type:`PAUSE_ALL`}),m(i,`visibilitychange`,()=>{t({type:i.visibilityState===`hidden`?`PAUSE_ALL`:`RESUME_ALL`})})}},actions:{setDismissableBranch({refs:e,context:t,computed:n,scope:r}){let i=t.get(`toasts`),a=n(`placement`),o=i.length>0;if(!o){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0);return}if(o&&e.get(`dismissableCleanup`))return;let s=dt(()=>A(r,a),{defer:!0,getRootNode:r.getRootNode});e.set(`dismissableCleanup`,s)},clearDismissableBranch({refs:e}){e.get(`dismissableCleanup`)?.(),e.set(`dismissableCleanup`,void 0)},focusRegionEl({scope:e,computed:t}){queueMicrotask(()=>{A(e,t(`placement`))?.focus()})},pauseToasts({prop:e}){e(`store`).pause()},resumeToasts({prop:e,refs:t,scope:n,event:r}){r.type===`REGION.BLUR`&&t.set(`isFocusWithin`,!1),e(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`||t.get(`isPointerWithin`)||t.get(`isFocusWithin`)||e(`store`).resume()},removeToast({prop:e,event:t}){e(`store`).remove(t.id)},removeStaleHeights({context:e}){let t=new Set(e.get(`toasts`).map(e=>e.id));e.set(`heights`,e=>{let n=e.filter(e=>t.has(e.id));return n.length===e.length?e:n})},setPointerPosition({refs:e,event:t}){t.position&&e.set(`pointerPosition`,t.position)},collapsedIfEmpty({send:e,computed:t}){!t(`overlap`)||t(`count`)>1||e({type:`REGION.OVERLAP`})},setLastFocusedEl({refs:e,event:t}){e.get(`isFocusWithin`)||(e.set(`isFocusWithin`,!0),e.set(`lastFocusedEl`,t.target??null))},moveFocusOnDismiss({refs:e,scope:t,computed:n,event:r}){if(r.focusVisible){let e=oi(t,n(`placement`)),r=e.findIndex(e=>C(e,t.getActiveElement())),i=to(e,r+1,1)??to(e,r-1,-1);if(i){i.focus({preventScroll:!0});return}}let i=e.get(`lastFocusedEl`);r.focusVisible&&i?i.focus({preventScroll:!0}):t.getActiveElement()?.blur()},resetInteractionIfEmpty({refs:e,prop:t,scope:n,computed:r}){r(`count`)>0||(e.set(`isFocusWithin`,!1),e.set(`isPointerWithin`,!1),e.set(`pointerPosition`,null),e.set(`lastFocusedEl`,null),t(`store`).attrs.pauseOnPageIdle&&n.getDoc().visibilityState===`hidden`)||t(`store`).resume()},restoreFocusIfPointerOut({refs:e}){e.get(`lastFocusedEl`)&&!e.get(`isPointerWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},setPointerWithin({refs:e}){e.set(`isPointerWithin`,!0)},clearPointerWithin({refs:e}){e.set(`isPointerWithin`,!1),e.get(`lastFocusedEl`)&&!e.get(`isFocusWithin`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null))},clearFocusWithin({refs:e}){e.set(`isFocusWithin`,!1)},clearLastFocusedEl({refs:e}){e.get(`lastFocusedEl`)&&(e.get(`lastFocusedEl`)?.focus({preventScroll:!0}),e.set(`lastFocusedEl`,null),e.set(`isFocusWithin`,!1))},waitForLayoutSettle({refs:e,scope:t,computed:n,send:r}){e.get(`layoutSettleCleanup`)?.();let i=t.getDoc(),a=n(`placement`),o=()=>{let n=e.get(`pointerPosition`);return n?C(A(t,a),i.elementFromPoint(n.x,n.y)):!1},s=te(m(i,`pointermove`,t=>{e.set(`pointerPosition`,{x:t.clientX,y:t.clientY})}),m(i,`pointerout`,t=>{t.relatedTarget||e.set(`pointerPosition`,null)}),ri(()=>oi(t,a),()=>{s(),e.set(`layoutSettleCleanup`,null),e.get(`isPointerWithin`)&&!o()&&r({type:`REGION.POINTER_LEAVE`,placement:a})}));e.set(`layoutSettleCleanup`,s)},clearLayoutSettle({refs:e}){e.get(`layoutSettleCleanup`)?.(),e.set(`layoutSettleCleanup`,null)}}}})})))()}function so(e,t){let{state:n,send:r,prop:i,scope:a,context:s,computed:c}=e,l=o(co,i(`translations`)),u=n.hasTag(`visible`),d=n.hasTag(`paused`),f=s.get(`mounted`),p=s.get(`rendered`),m=c(`frontmost`),h=i(`parent`).computed(`placement`),g=i(`type`),_=i(`parent`).state.matches(`stack`),v=i(`title`),y=i(`description`),ee=i(`action`),[te,ne=`center`]=h.split(`-`);return{type:g,title:v,description:y,placement:h,visible:u,paused:d,closable:!!i(`closable`),pause(){i(`parent`).prop(`store`).pause(i(`id`))},resume(){i(`parent`).prop(`store`).resume(i(`id`))},dismiss(){r({type:`DISMISS`,src:`programmatic`})},getRootProps(){return t.element({...O.root.attrs,dir:i(`dir`),id:si(a),"data-state":u?`open`:`closed`,"data-type":g,"data-placement":h,"data-align":ne,"data-side":te,"data-mounted":S(f),"data-paused":S(d),"data-first":S(m),"data-sibling":S(!m),"data-stack":S(_),"data-overlap":S(!_),role:`status`,"aria-atomic":`true`,"aria-describedby":y&&p.description?ui(a):void 0,"aria-labelledby":v&&p.title?li(a):void 0,tabIndex:0,style:aa(e,u),onKeyDown(e){e.defaultPrevented||e.key==`Escape`&&(r({type:`DISMISS`,src:`keyboard`}),e.preventDefault())}})},getGhostBeforeProps(){return t.element({"data-ghost":`before`,style:function(e,t){let{computed:n}=e,r={position:`absolute`,inset:`0`,scale:`1 2`,pointerEvents:t?`none`:`auto`};return n(`frontmost`)&&!t&&(e=>Object.assign(r,e))({height:`calc(var(--initial-height) + 80%)`}),r}(e,u)})},getGhostAfterProps(){return t.element({"data-ghost":`after`,style:{position:`absolute`,left:`0`,height:`calc(var(--gap) + 2px)`,bottom:`100%`,width:`100%`}})},getTitleProps(){return t.element({...O.title.attrs,id:li(a)})},getDescriptionProps(){return t.element({...O.description.attrs,id:ui(a)})},getActionTriggerProps(){return t.button({...O.actionTrigger.attrs,type:`button`,onClick(e){e.defaultPrevented||(ee?.onClick?.(),r({type:`DISMISS`,src:`user`}))}})},getCloseTriggerProps(){return t.button({id:ta(a),...O.closeTrigger.attrs,type:`button`,"aria-label":l?.closeTriggerLabel,onClick(e){e.defaultPrevented||r({type:`DISMISS`,src:`user`})}})}}}var co;function lo(){return(lo=e((()=>{de(),s(),k(),j(),la(),co={closeTriggerLabel:`Dismiss notification`}})))()}function uo(e){let t=e.style.height;e.style.height=`auto`;let n=e.offsetHeight;return e.style.height=t,n}var es,ts,ns,rs,is,as;function os(){return(os=e((()=>{h(),ct(),nn(),ti(),j(),la(),{guards:es,createMachine:ts,choose:ns}=ce(),{not:rs,and:is}=es,as=ts({props({props:e}){return d(e,[`id`,`type`,`parent`,`removeDelay`],`toast`),{closable:!0,...e,duration:ra(e.duration,e.type)}},initialState({prop:e}){return e(`message`)===`DISMISS`?`dismissing`:e(`type`)===`loading`||e(`duration`)===1/0||e(`paused`)?`visible:persist`:`visible`},context({prop:e,bindable:t}){return{remainingTime:t(()=>({defaultValue:ra(e(`duration`),e(`type`))})),createdAt:t(()=>({defaultValue:Date.now()})),mounted:t(()=>({defaultValue:!1})),initialHeight:t(()=>({defaultValue:0})),rendered:t(()=>({defaultValue:{title:!0,description:!0}})),layoutAtDismiss:t(()=>({defaultValue:null}))}},refs(){return{closeTimerStartTime:Date.now(),lastCloseStartTimerStartTime:0}},computed:{zIndex:({prop:e})=>{let t=e(`parent`).context.get(`toasts`),n=t.findIndex(t=>t.id===e(`id`));return t.length-n},height:({prop:e,context:t})=>{let n=t.get(`layoutAtDismiss`);return n?n.height:e(`parent`).context.get(`heights`).find(t=>t.id===e(`id`))?.height??0},heightIndex:({prop:e})=>e(`parent`).context.get(`heights`).findIndex(t=>t.id===e(`id`)),frontmost:({prop:e})=>e(`index`)===0,heightBefore:({prop:e})=>{let t=e(`parent`).context.get(`heights`),n=t.findIndex(t=>t.id===e(`id`));return t.reduce((e,t,r)=>r>=n?e:e+t.height,0)},offset:({prop:e,context:t,computed:n})=>{let r=t.get(`layoutAtDismiss`);if(r)return r.offset;let i=n(`heightIndex`);if(i===-1)return 0;let{gap:a}=e(`parent`).prop(`store`).attrs;return i*a+n(`heightBefore`)},shouldPersist:({prop:e})=>e(`type`)===`loading`||e(`duration`)===1/0},watch({track:e,prop:t,send:n}){e([()=>t(`message`)],()=>{let e=t(`message`);e&&n({type:e,src:`programmatic`})}),e([()=>t(`paused`)],()=>{n({type:t(`paused`)?`PAUSE`:`RESUME`})}),e([()=>t(`type`),()=>t(`duration`)],()=>{n({type:`UPDATE`})})},on:{UPDATE:[{guard:is(`isVisible`,`shouldPause`),target:`visible:persist`,actions:[`resetCloseTimer`]},{guard:`isVisible`,target:`visible:updating`,actions:[`resetCloseTimer`]}],MEASURE:{guard:`isVisible`,actions:[`measureHeight`]}},entry:ns([{guard:`isVisible`,actions:[`setMounted`,`measureHeight`,`invokeOnVisible`]},{actions:[`setMounted`,`invokeOnVisible`]}]),effects:[`trackContent`],states:{"visible:updating":{tags:[`visible`,`updating`],effects:[`waitForNextTick`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`},SHOW:{target:`visible`}}},"visible:persist":{tags:[`visible`,`paused`],on:{RESUME:{guard:rs(`shouldPause`),target:`visible`,actions:[`setCloseTimer`]},DISMISS:{target:`dismissing`}}},visible:{tags:[`visible`],effects:[`waitForDuration`],on:{DISMISS:{target:`dismissing`},PAUSE:{target:`visible:persist`,actions:[`syncRemainingTime`]}}},dismissing:{entry:[`setLayoutAtDismiss`,`removeHeight`,`notifyParentOfDismiss`,`invokeOnDismiss`],effects:[`waitForRemoveDelay`],on:{REMOVE:{target:`unmounted`,actions:[`notifyParentToRemove`]}}},unmounted:{entry:[`invokeOnUnmount`]}},implementations:{effects:{waitForRemoveDelay({prop:e,send:t}){return ur(()=>{t({type:`REMOVE`,src:`timer`})},e(`removeDelay`))},waitForDuration({send:e,context:t,computed:n}){if(!n(`shouldPersist`))return ur(()=>{e({type:`DISMISS`,src:`timer`})},t.get(`remainingTime`))},waitForNextTick({send:e}){return ur(()=>{e({type:`SHOW`,src:`timer`})},0)},trackContent({scope:e,prop:t,context:n,state:r}){return tn(()=>{let i=ci(e);if(!i)return;let a=()=>{if(!r.hasTag(`visible`)||!i.isConnected)return;let e=uo(i);oa(t(`parent`),{id:t(`id`),height:e})},o=()=>{n.set(`rendered`,{title:!!di(e),description:!!ea(e)})};return o(),ii(i,{filter:e=>!e.hasAttribute(`data-ghost`),onChange:a,onMutate:o})})}},guards:{isVisible:({state:e})=>e.hasTag(`visible`),shouldPause:({computed:e,prop:t})=>e(`shouldPersist`)||!!t(`paused`)},actions:{setMounted({context:e}){tn(()=>{e.set(`mounted`,!0)})},measureHeight({scope:e,prop:t,context:n}){queueMicrotask(()=>{let r=ci(e);if(!r)return;let i=uo(r);n.set(`initialHeight`,i);let a={id:t(`id`),height:i};oa(t(`parent`),a)})},setLayoutAtDismiss({context:e,computed:t}){e.set(`layoutAtDismiss`,{offset:t(`offset`),height:t(`height`)})},removeHeight({prop:e}){{let t=e(`parent`),n=e(`id`);t.context.set(`heights`,e=>e.some(e=>e.id===n)?e.filter(e=>e.id!==n):e)}},setCloseTimer({refs:e}){e.set(`closeTimerStartTime`,Date.now())},resetCloseTimer({context:e,refs:t,prop:n}){t.set(`closeTimerStartTime`,Date.now()),e.set(`remainingTime`,ra(n(`duration`),n(`type`)))},syncRemainingTime({context:e,refs:t}){e.set(`remainingTime`,e=>{let n=t.get(`closeTimerStartTime`),r=Date.now()-n;return t.set(`lastCloseStartTimerStartTime`,Date.now()),e-r})},notifyParentToRemove({prop:e}){e(`parent`).send({type:`TOAST.REMOVE`,id:e(`id`)})},notifyParentOfDismiss({prop:e,scope:t}){let n=t.getActiveElement();if(!C(ci(t),n))return;let r=!!n?.matches(`:focus-visible`);e(`parent`).send({type:`TOAST.DISMISS`,focusVisible:r})},invokeOnDismiss({prop:e,event:t}){e(`parent`).prop(`store`).dismiss(e(`id`)),e(`onStatusChange`)?.({status:`dismissing`,src:t.src})},invokeOnUnmount({prop:e}){e(`onStatusChange`)?.({status:`unmounted`})},invokeOnVisible({prop:e}){e(`onStatusChange`)?.({status:`visible`})}}}})})))()}function ss(e={}){let t=cs(e,{placement:`bottom`,overlap:!1,max:24,gap:16,offsets:`1rem`,hotkey:[`altKey`,`KeyT`],removeDelay:200,pauseOnPageIdle:!0}),n=[],r=[],i=new Set,a=[],o=new Set,s=new Map,u=!1,d=new Set,f=e=>{n.push(e);let t=!0;return()=>{if(!t)return;t=!1;let r=n.indexOf(e);r!==-1&&n.splice(r,1)}},p=[],m=!1,h=(...e)=>{if(p.push(...e),m)return e;m=!0;try{for(;p.length;){let e=p.shift();n.slice().forEach(t=>t(e))}}finally{m=!1,p.length=0}return e},g=e=>{r.length>=t.max?a.push(e):(r.unshift(e),h(e))},_=()=>{for(a=ec(a);a.length>0&&r.length<t.max;){let e=a.shift();if(e){let t={...e,paused:u||e.paused};r.unshift(t),h(t)}}},v=e=>{let n=e.id??`toast:${l()}`,c=r.find(e=>e.id===n)??a.find(e=>e.id===n);if(o.has(n))return n;if(tt(e,`promise`)&&e.promise!==c?.promise&&s.delete(n),i.delete(n),c){let t={...c,...e,id:n};r.some(e=>e.id===n)?(r=r.map(e=>e.id===n?t:e),h(t)):a=a.map(e=>e.id===n?t:e)}else{let r={id:n,duration:t.duration,removeDelay:t.removeDelay,type:us,...e,gap:t.gap,paused:u},i=r.priority??ds(r.type,!!r.action);g({...r,priority:i})}return n},y=e=>{let t=e==null?[...r,...a]:[...r,...a].filter(t=>t.id===e),n=e==null?r:r.filter(t=>t.id===e);return t.forEach(e=>{i.add(e.id),o.delete(e.id),s.delete(e.id)}),e!=null&&i.add(e),r=e==null?[]:r.filter(t=>t.id!==e),a=e==null?[]:a.filter(t=>t.id!==e),e!=null&&!n.length&&h({id:e,dismiss:!0}),h(...n.map(e=>({id:e.id,dismiss:!0}))),_(),e},ee=e=>v({...e,type:`error`}),te=e=>v({...e,type:`success`}),ne=e=>v({...e,type:`info`}),re=e=>v({...e,type:`warning`}),b=e=>v({...e,type:`loading`}),ie=()=>r.filter(e=>!i.has(e.id)),ae=()=>r.length,oe=(e,t,n={})=>{if(!t||!t.loading){le(`[zag-js > toast] toaster.promise() requires at least a 'loading' option to be specified`);return}let i=v({...n,...t.loading,promise:e,type:`loading`}),l=Symbol();(r.find(e=>e.id===i)??a.find(e=>e.id===i))?.promise===e&&!o.has(i)&&s.set(i,l);let u=()=>s.get(i)===l&&!o.has(i),d=!0,f,p=c(e).then(async e=>{if(f=[`resolve`,e],tc(e)&&!e.ok){d=!1;let r=c(t.error,`HTTP Error! status: ${e.status}`);u()&&v({...n,...r,id:i,type:`error`})}else if(t.success!==void 0){d=!1;let r=c(t.success,e);u()&&v({...n,...r,id:i,type:r.type??`success`})}}).catch(async e=>{if(f=[`reject`,e],t.error!==void 0){d=!1;let r=c(t.error,e);u()&&v({...n,...r,id:i,type:`error`})}}).finally(()=>{d&&u()&&y(i),s.get(i)===l&&s.delete(i),t.finally?.()});return{id:i,unwrap:()=>new Promise((e,t)=>p.then(()=>f[0]===`reject`?t(f[1]):e(f[1])).catch(t))}},se=(e,t)=>{if(o.has(e))return e;if(typeof t!=`function`)return v({...t,id:e});let n=r.find(t=>t.id===e)??a.find(t=>t.id===e);if(!n)return e;let i={...t({...n}),id:e};return o.has(e)?e:r.some(t=>t.id===e)||a.some(t=>t.id===e)?v(i):e},ce=(e,t)=>{let n=[];r=r.map(r=>{if(t!=null&&r.id!==t||o.has(r.id))return r;let i={...r,...e};return n.push(i),i}),a=a.map(n=>t==null||n.id===t?{...n,...e}:n),h(...n)};return{attrs:t,subscribe:f,create:v,update:se,remove:y,dismiss:e=>{let t=a.filter(t=>e==null||t.id===e);a=a.filter(t=>e!=null&&t.id!==e),t.forEach(e=>{i.add(e.id),s.delete(e.id)});let n=r.filter(t=>(e==null||t.id===e)&&!o.has(t.id));n.forEach(e=>o.add(e.id)),r=r.map(e=>o.has(e.id)?{...e,message:`DISMISS`}:e),h(...n.map(e=>({...e,message:`DISMISS`})))},error:ee,success:te,info:ne,warning:re,loading:b,getVisibleToasts:ie,getCount:ae,promise:oe,pause:e=>{e??(u=!0),ce({paused:!0},e)},resume:e=>{e??(u=!1),ce({paused:!1},e)},isVisible:e=>!i.has(e)&&!!r.find(t=>t.id===e),isDismissed:e=>i.has(e),expand:()=>d.forEach(e=>e(!0)),collapse:()=>d.forEach(e=>e(!1)),subscribeLayout:e=>(d.add(e),()=>{d.delete(e)})}}var cs,ls,us,ds,ec,tc;function nc(){return(nc=e((()=>{s(),at(),u(),cs=(e,t)=>({...t,...p(e)}),ls={error:[1,2],warning:[3,6],loading:[4,5],success:[5,7],info:[6,8]},us=`info`,ds=(e,t)=>{let n=e??us,[r,i]=tt(ls,n)?ls[n]:ls[us];return t?r:i},ec=e=>e.sort((e,t)=>(e.priority??ds(e.type,!!e.action))-(t.priority??ds(t.type,!!t.action))),tc=e=>e&&typeof e==`object`&&`ok`in e&&typeof e.ok==`boolean`&&`status`in e&&typeof e.status==`number`})))()}var rc;function ic(){return(ic=e((()=>{eo(),oo(),k(),lo(),os(),nc(),rc={connect:ua,machine:ao}})))()}var ac;function oc(){return(oc=e((()=>{ic(),ac=e=>ss(e)})))()}var sc,M;function N(){return(N=e((()=>{rt(),[sc,M]=ot({name:`ToastContext`,hookName:`useToastContext`,providerName:`<ToastProvider />`})})))()}var cc,lc,uc;function dc(){return(dc=e((()=>{x(),cc=n(),b(),N(),lc=t(),uc=cc.forwardRef((e,t)=>{let n=M(),r=_(n.getActionTriggerProps(),e);return lc.jsx(g.button,{...r,ref:t})}),uc.displayName=`ToastActionTrigger`})))()}var el,tl,nl;function rl(){return(rl=e((()=>{x(),el=n(),b(),N(),tl=t(),nl=el.forwardRef((e,t)=>{let n=M(),r=_(n.getCloseTriggerProps(),e);return tl.jsx(g.button,{...r,ref:t})}),nl.displayName=`ToastCloseTrigger`})))()}var il;function al(){return(al=e((()=>{N(),il=e=>e.children(M())})))()}var ol,sl,cl;function ll(){return(ll=e((()=>{x(),ol=n(),b(),N(),sl=t(),cl=ol.forwardRef((e,t)=>{let n=M(),r=_(n.getDescriptionProps(),e);return sl.jsx(g.div,{...r,ref:t})}),cl.displayName=`ToastDescription`})))()}var P,F,ul;function dl(){return(dl=e((()=>{x(),P=n(),b(),N(),F=t(),ul=P.forwardRef((e,t)=>{let{asChild:n,children:r,...i}=e,a=M(),o=_(a.getRootProps(),i),s=e=>F.jsxs(F.Fragment,{children:[F.jsx(`div`,{...a.getGhostBeforeProps()}),e,F.jsx(`div`,{...a.getGhostAfterProps()})]}),c=()=>P.isValidElement(r)?P.cloneElement(r,void 0,s(r.props.children)):r;return F.jsx(g.div,{...o,asChild:n,ref:t,children:n?c():s(r)})}),ul.displayName=`ToastRoot`})))()}var eu,tu,nu;function ru(){return(ru=e((()=>{x(),eu=n(),b(),N(),tu=t(),nu=eu.forwardRef((e,t)=>{let n=M(),r=_(n.getTitleProps(),e);return tu.jsx(g.div,{...r,ref:t})}),nu.displayName=`ToastTitle`})))()}var iu,I,au,ou;function su(){return(su=e((()=>{x(),v(),ie(),ic(),iu=n(),st(),ae(),b(),N(),I=t(),au=iu.forwardRef((e,t)=>{let{toaster:n,children:r,label:i,dir:a,getRootNode:o,...s}=e,c=ee(),l=it(),u=ne(rc.machine,{store:n,id:iu.useId(),dir:a??c?.dir,getRootNode:o??l?.getRootNode}),d=rc.connect(u,y),f=_(d.getGroupProps({label:i}),s);return I.jsx(g.div,{...f,ref:t,children:d.getToasts().map((e,t)=>I.jsx(ou,{value:e,parent:u,index:t,children:e=>r(e)},e.id))})}),au.displayName=`Toaster`,ou=e=>{let t=it(),n={...e.value,parent:e.parent,index:e.index,getRootNode:t.getRootNode},r=so(ne(as,{...n}),y);return I.jsx(sc,{value:r,children:e.children(e.value)})},ou.displayName=`ToastActor`})))()}var L;function cu(){return(cu=e((()=>{re(),dc(),rl(),al(),ll(),dl(),ru(),L=se({ActionTrigger:()=>uc,CloseTrigger:()=>nl,Context:()=>il,Description:()=>cl,Root:()=>ul,Title:()=>nu})})))()}var lu,uu,du;function ed(){return(ed=e((()=>{lu=`_actions_ucmh5_46`,uu=`_icon_ucmh5_65`,du={"slide-in":`_slide-in_ucmh5_109`,"fade-out":`_fade-out_ucmh5_109`,actions:lu,icon:uu}})))()}function td(e){return R.jsx(z,{...e})}var nd,R,rd,z,B;function id(){return(id=e((()=>{nd=r(),cu(),su(),ed(),ln(),a(),cn(),R=t(),rd={success:`check_circle`,info:`info`,warning:`error`,error:`cancel`},z=e=>{let t=nd.c(19),{style:n,className:r,variant:a,title:o,description:s,onDismiss:c,actions:l}=e,u=rd[a===void 0?`info`:a],d,f,p,m,h,g,_;return t[0]===u?d=t[1]:(d=R.jsx(i,{icon:u,size:`small`,filled:!0,className:du.icon}),t[0]=u,t[1]=d),t[2]===o?f=t[3]:(f=o&&R.jsx(sn,{variant:`body-sm-md`,asChild:!0,children:R.jsx(L.Title,{children:o})}),t[2]=o,t[3]=f),t[4]===s?p=t[5]:(p=s&&R.jsx(sn,{variant:`body-sm-reg`,asChild:!0,children:R.jsx(L.Description,{children:s})}),t[4]=s,t[5]=p),t[6]===Symbol.for(`react.memo_cache_sentinel`)?(m=R.jsx(un,{variant:`tertiary`,color:`light`,size:`small`,icon:`close`}),t[6]=m):m=t[6],t[7]===c?h=t[8]:(h=R.jsx(L.CloseTrigger,{onClick:c,asChild:!0,children:m}),t[7]=c,t[8]=h),t[9]===l?g=t[10]:(g=l&&R.jsx(`div`,{className:du.actions,children:l}),t[9]=l,t[10]=g),t[11]!==r||t[12]!==n||t[13]!==d||t[14]!==f||t[15]!==p||t[16]!==h||t[17]!==g?(_=R.jsxs(L.Root,{style:n,className:r,children:[d,f,p,h,g]}),t[11]=r,t[12]=n,t[13]=d,t[14]=f,t[15]=p,t[16]=h,t[17]=g,t[18]=_):_=t[18],_},B=e=>{let t=nd.c(2),{toaster:n}=e,r;return t[0]===n?r=t[1]:(r=R.jsx(au,{toaster:n,children:td}),t[0]=n,t[1]=r),r},z.displayName=`DsToast`,B.displayName=`DsToastGroup`,z.__docgenInfo={description:`Design system Toast component
This component is used within the Toaster render function`,methods:[],displayName:`DsToast`,props:{variant:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof toastVariants)[number]`},description:`Toast type that determines styling and icon`,defaultValue:{value:`'info'`,computed:!1}},title:{required:!1,tsType:{name:`ReactNode`},description:`Toast title`},description:{required:!1,tsType:{name:`ReactNode`},description:`Toast description/message`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Additional styles to apply to the component`},actions:{required:!1,tsType:{name:`ReactNode`},description:`Optional action buttons to be rendered inside the component`},onDismiss:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Callback when toast is dismissed`}}},B.__docgenInfo={description:`Design system Toast Group component that wraps the Toaster`,methods:[],displayName:`DsToastGroup`,props:{toaster:{required:!0,tsType:{name:`CreateToasterReturn`},description:``}}}})))()}var ad,od,sd,cd,ld,V,H;function ud(){return(ud=e((()=>{ad=r(),od=n(),oc(),id(),sd=t(),cd=od.createContext(null),ld=e=>t=>e.create({...t,type:t.variant,duration:t.persistent?1/0:t.duration||6e3}),V=e=>{let t=ad.c(17),{children:n,max:r}=e,i=r===void 0?3:r,a,o,s,c;t[0]===i?(a=t[1],o=t[2]):(o=ac({placement:`top`,gap:24,max:i}),a=ld(o),t[0]=i,t[1]=a,t[2]=o),t[3]===o?s=t[4]:(s=()=>o.dismiss(),t[3]=o,t[4]=s),t[5]!==a||t[6]!==s||t[7]!==o.dismiss||t[8]!==o.getCount||t[9]!==o.getVisibleToasts?(c={createToast:a,dismissToast:o.dismiss,dismissAllToasts:s,getToasts:o.getVisibleToasts,getToastsCount:o.getCount},t[5]=a,t[6]=s,t[7]=o.dismiss,t[8]=o.getCount,t[9]=o.getVisibleToasts,t[10]=c):c=t[10];let l=c,u,d;return t[11]===o?u=t[12]:(u=sd.jsx(B,{toaster:o}),t[11]=o,t[12]=u),t[13]!==n||t[14]!==l||t[15]!==u?(d=sd.jsxs(cd.Provider,{value:l,children:[n,u]}),t[13]=n,t[14]=l,t[15]=u,t[16]=d):d=t[16],d},H=()=>{let e=od.useContext(cd);if(!e)throw Error(`useToast must be used within a ToastProvider`);return e},V.displayName=`DsToastProvider`,V.__docgenInfo={description:``,methods:[],displayName:`DsToastProvider`,props:{max:{required:!1,tsType:{name:`number`},description:`The maximum number of toasts to display (recommended 3 - 5)
@default 3`,defaultValue:{value:`3`,computed:!1}},children:{required:!0,tsType:{name:`ReactNode`},description:`The children of the toast provider`}}}})))()}var dd;function ef(){return(ef=e((()=>{dd=[`info`,`success`,`warning`,`error`]})))()}var U,W,tf,G,K,q,J,Y,X,Z,Q,$,nf;function rf(){return(rf=e((()=>{U=r(),id(),ud(),ef(),tr(),ln(),dn(),W=t(),tf={title:`Components/Toast`,component:z,parameters:{layout:`centered`,docs:{description:{component:"Temporary, non-blocking messages surfaced through `DsToastProvider` and the `useToaster` hook. Toasts are created imperatively from an event handler, so every example wraps a trigger in the provider."}}},argTypes:{variant:{control:{type:`select`},options:dd}}},G={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`success`,title:`Success!`,description:`Your action was completed successfully.`}),children:`Show success toast`}),e[0]=t,e[1]=n),n},{})})},K={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Information`,description:`Here is some helpful information for you.`}),children:`Show info toast`}),e[0]=t,e[1]=n),n},{})})},q={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Warning`,description:`Please be aware of this important notice.`}),children:`Show warning toast`}),e[0]=t,e[1]=n),n},{})})},J={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`error`,title:`Error`,description:`Something went wrong. Please try again.`,persistent:!0}),children:`Show error toast`}),e[0]=t,e[1]=n),n},{})})},Y={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,description:`Something went wrong. Please try again.`}),children:`Show toast without title`}),e[0]=t,e[1]=n),n},{})})},X={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(3),{createToast:t,dismissToast:n}=H(),r;return e[0]!==t||e[1]!==n?(r=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>{let e=t({variant:`warning`,title:`File upload failed`,description:`Your file could not be uploaded.`,persistent:!0,actions:W.jsxs(W.Fragment,{children:[W.jsx(un,{variant:`tertiary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Cancel`}),W.jsx(un,{variant:`secondary`,color:`light`,size:`small`,onClick:()=>n(e),children:`Retry`})]})})},children:`Show toast with actions`}),e[0]=t,e[1]=n,e[2]=r):r=e[2],r},{})})},Z={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`warning`,title:`Important notice`,description:`This is a longer message that demonstrates how the toast handles extended content. `.repeat(30),persistent:!0}),children:`Show long content toast`}),e[0]=t,e[1]=n),n},{})})},Q={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(2),{createToast:t}=H(),n;return e[0]===t?n=e[1]:(n=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:()=>t({variant:`info`,title:`Sync in progress`,description:`This toast stays until you close it.`,persistent:!0}),children:`Show persistent toast`}),e[0]=t,e[1]=n),n},{})})},$={parameters:{docs:{source:{type:`code`}}},render:()=>W.jsx(V,{children:W.jsx(()=>{let e=U.c(9),{createToast:t,dismissAllToasts:n}=H(),r;e[0]===t?r=e[1]:(r=()=>{t({variant:`success`,title:`First toast`,description:`This is the first message.`}),t({variant:`info`,title:`Second toast`,description:`This is the second message.`}),t({variant:`warning`,title:`Third toast`,description:`This is the third message.`})},e[0]=t,e[1]=r);let i=r,a,o,s;return e[2]===i?a=e[3]:(a=W.jsx(w,{design:`v1.2`,variant:`filled`,onClick:i,children:`Show multiple toasts`}),e[2]=i,e[3]=a),e[4]===n?o=e[5]:(o=W.jsx(w,{design:`v1.2`,variant:`ghost`,onClick:()=>n(),children:`Dismiss all`}),e[4]=n,e[5]=o),e[6]!==a||e[7]!==o?(s=W.jsxs(er,{direction:`row`,gap:`var(--xs)`,children:[a,o]}),e[6]=a,e[7]=o,e[8]=s):s=e[8],s},{})})},nf=[`Success`,`Info`,`Warning`,`Error`,`NoTitle`,`WithActions`,`LongContent`,`Persistent`,`MultipleToasts`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"Toasts stack up to the provider's `max` (default 3). `dismissAllToasts` clears them at once.",...$.parameters?.docs?.description}}}})))()}rf();export{J as Error,K as Info,Z as LongContent,$ as MultipleToasts,Y as NoTitle,Q as Persistent,G as Success,q as Warning,X as WithActions,nf as __namedExportsOrder,tf as default};