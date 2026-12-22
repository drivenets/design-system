import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-D-njbqn7.js";import{t as r}from"./react-D_lY8FQD.js";import{n as i,t as a}from"./classnames-D2X9qOfg.js";import{n as o,t as s}from"./ds-icon-CWzrLJf1.js";import{n as c,t as l}from"./ds-button-v3-DC0oON9O.js";import{$ as ee,C as u,D as d,G as f,K as p,M as m,N as te,Q as h,T as ne,U as g,W as _,a as v,at as y,bt as b,c as x,d as S,f as C,g as w,h as re,ht as T,i as ie,it as E,l as D,m as O,n as k,o as ae,p as oe,q as A,r as se,s as j,t as ce,u as le,ut as ue,v as de,w as et}from"./runtime-Bfb3pZZW.js";import{n as tt,t as nt}from"./equal-C5miH3d3.js";import{A as rt,C as M,M as it,P as at,S as N,T as ot,d as st,k as ct,l as lt,n as ut,t as dt}from"./use-environment-context-1FO7f5PZ.js";import{_ as en,a as P,c as tn,d as nn,f as F,g as rn,h as I,i as an,l as on,m as sn,o as cn,p as ln,s as un,u as dn}from"./ds-tooltip-C64exaqg.js";import{m as er,u as tr}from"./react-activity-DzXyxlDS.js";import{n as nr,t as rr}from"./caret-CZ7XIk7M.js";import{r as ir,t as ar}from"./dismissable-layer-Dtj7ImuW.js";import{a as or,n as sr,r as cr,t as lr}from"./raf-D0566zoV.js";import{n as ur,r as dr}from"./mutation-observer-CvIL9yY-.js";import{n as ei,r as ti,t as ni}from"./navigate-Bzs96rrN.js";import{n as ri,t as ii}from"./rendered-parts-RMsSK4qZ.js";import{n as ai,t as oi}from"./scroll-CcsIMF4d.js";import{i as si,o as ci,r as li,s as ui}from"./use-event-DZ2pVs-V.js";import{c as di,i as ea,n as ta,o as na,r as ra,s as ia,t as aa}from"./list-collection-BY7oCYxP.js";import{n as oa,t as sa}from"./dist-fa58YtUI.js";import{t as ca}from"./cache-DTzaR0_O.js";import{n as la,t as ua}from"./use-field-context-DM4dcVk0.js";import{n as da,t as eo}from"./highlight-DML2i8wD.js";import{n as to,t as no}from"./portal-TnGmJjvv.js";import{n as L,t as ro}from"./ds-typography-FOfOCu8B.js";import{n as io,t as R}from"./ds-stack-B3FXCJS7.js";import{t as ao}from"./ds-modal-CTnaVqmc.js";import{t as oo}from"./ds-modal-CwL1UUD4.js";import{t as so}from"./ds-tag-DN4gABhs.js";import{t as co}from"./ds-tag-BXbrSNkj.js";var lo,z;function uo(){return(uo=t((()=>{ae(),lo=v(`combobox`).parts(`root`,`clearTrigger`,`content`,`control`,`input`,`item`,`itemGroup`,`itemGroupLabel`,`itemIndicator`,`itemText`,`label`,`list`,`positioner`,`trigger`),z=lo.build()})))()}var es;function ts(){return(ts=t((()=>{di(),es=e=>new ia(e),es.empty=()=>new ia({items:[]})})))()}var ns,rs,is,as,os,ss,cs,ls,us,ds,ec,tc,B,nc,rc,ic,ac,oc,sc,cc,lc,uc;function dc(){return(dc=t((()=>{tr(),rr(),ns=e=>e.ids?.root??`combobox:${e.id}`,rs=e=>e.ids?.label??`combobox:${e.id}:label`,is=e=>e.ids?.control??`combobox:${e.id}:control`,as=e=>e.ids?.input??`combobox:${e.id}:input`,os=e=>e.ids?.content??`combobox:${e.id}:content`,ss=e=>e.ids?.positioner??`combobox:${e.id}:popper`,cs=e=>e.ids?.trigger??`combobox:${e.id}:toggle-btn`,ls=e=>e.ids?.clearTrigger??`combobox:${e.id}:clear-btn`,us=(e,t)=>e.ids?.itemGroup?.(t)??`combobox:${e.id}:optgroup:${t}`,ds=(e,t)=>e.ids?.itemGroupLabel?.(t)??`combobox:${e.id}:optgroup-label:${t}`,ec=(e,t)=>e.ids?.item?.(t)??`combobox:${e.id}:option:${t}`,tc=e=>e.getById(ns(e)),B=e=>e.getById(os(e)),nc=e=>e.getById(as(e)),rc=e=>e.getById(ss(e)),ic=e=>e.getById(is(e)),ac=e=>e.getById(cs(e)),oc=e=>e.getById(ls(e)),sc=(e,t)=>{if(t==null)return null;let n=`[role=option][data-value="${CSS.escape(t)}"]`;return er(B(e),n)},cc=e=>{let t=nc(e);e.isActiveElement(t)||t?.focus({preventScroll:!0}),nr(t)},lc=e=>{let t=ac(e);e.isActiveElement(t)||t?.focus({preventScroll:!0})},uc=e=>e.getById(rs(e))})))()}var el;function tl(){return(tl=t((()=>{el={triggerLabel:`Toggle suggestions`,clearTriggerLabel:`Clear value`,resultsCount:e=>e===1?`1 result`:`${e} results`,noResults:`No results`,loading:`Loading results`,highlightedItem:({label:e,selected:t})=>t?`${e}, selected`:e}})))()}function nl(e,t){let{context:n,prop:r,state:i,send:a,scope:o,computed:s}=e,c=n.get(`rendered`),l=ee(el,r(`translations`)),u=r(`collection`),f=!!r(`disabled`),p=s(`isInteractive`),m=!!r(`invalid`),te=!!r(`required`),h=!!r(`readOnly`),g=i.hasTag(`open`),_=!!r(`loading`),v=i.hasTag(`focused`),y=r(`composite`),b=n.get(`highlightedValue`),x=n.get(`currentPlacement`),S=x?en(x):void 0,C=ln({...r(`positioning`),placement:x});function w(e){let t=u.getItemDisabled(e.item),r=u.getItemValue(e.item);return A(r,()=>`[zag-js] No value found for item ${JSON.stringify(e.item)}`),{value:r,disabled:!!(f||t),highlighted:b===r,selected:n.get(`value`).includes(r)}}return{focused:v,open:g,loading:_,inputValue:n.get(`inputValue`),highlightedValue:b,highlightedItem:n.get(`highlightedItem`),value:n.get(`value`),valueAsString:s(`valueAsString`),hasSelectedItems:s(`hasSelectedItems`),selectedItems:s(`selectedItems`),collection:r(`collection`),multiple:!!r(`multiple`),disabled:!!f,syncSelectedItems(){a({type:`SELECTED_ITEMS.SYNC`})},reposition(e={}){a({type:`POSITIONING.SET`,options:e})},setHighlightValue(e){a({type:`HIGHLIGHTED_VALUE.SET`,value:e})},clearHighlightValue(){a({type:`HIGHLIGHTED_VALUE.CLEAR`})},selectValue(e){a({type:`ITEM.SELECT`,value:e})},setValue(e){a({type:`VALUE.SET`,value:e})},setInputValue(e,t=`script`){a({type:`INPUT_VALUE.SET`,value:e,src:t})},clearValue(e){a(e==null?{type:`VALUE.CLEAR`}:{type:`ITEM.CLEAR`,value:e})},focus(){nc(o)?.focus()},setOpen(e,t=`script`){a({type:e?`OPEN`:`CLOSE`,src:t,replaces:`open`})},getRootProps(){return t.element({...z.root.attrs,dir:r(`dir`),id:ns(o),"data-invalid":M(m),"data-readonly":M(h)})},getLabelProps(){return t.label({...z.label.attrs,dir:r(`dir`),htmlFor:as(o),id:rs(o),"data-readonly":M(h),"data-disabled":M(f),"data-invalid":M(m),"data-required":M(te),"data-focus":M(v),onClick(e){y||(e.preventDefault(),ac(o)?.focus({preventScroll:!0}))}})},getControlProps(){return t.element({...z.control.attrs,dir:r(`dir`),id:is(o),"data-state":g?`open`:`closed`,"data-focus":M(v),"data-disabled":M(f),"data-invalid":M(m)})},getPositionerProps(){return t.element({...z.positioner.attrs,dir:r(`dir`),id:ss(o),style:C.floating})},getInputProps(){return t.input({...z.input.attrs,dir:r(`dir`),"aria-invalid":N(m),"data-invalid":M(m),"data-autofocus":M(r(`autoFocus`)),name:r(`name`),form:r(`form`),disabled:f,required:r(`required`),autoComplete:`off`,autoCorrect:`off`,autoCapitalize:`none`,spellCheck:`false`,readOnly:h,placeholder:r(`placeholder`),id:as(o),type:`text`,role:`combobox`,defaultValue:n.get(`inputValue`),"aria-autocomplete":s(`autoComplete`)?`both`:`list`,"aria-controls":os(o),"aria-expanded":g,"data-state":g?`open`:`closed`,"aria-activedescendant":b?ec(o,b):void 0,onClick(e){e.defaultPrevented||r(`openOnClick`)&&p&&a({type:`INPUT.CLICK`,src:`input-click`})},onFocus(){f||a({type:`INPUT.FOCUS`})},onBlur(){f||a({type:`INPUT.BLUR`})},onChange(e){a({type:`INPUT.CHANGE`,value:e.currentTarget.value,src:`input-change`})},onKeyDown(e){if(e.defaultPrevented||!p||et(e)||(e.ctrlKey||e.shiftKey)&&e.key!==`Enter`)return;let t=r(`openOnKeyPress`),n=e.ctrlKey||e.metaKey||e.shiftKey;(0,{ArrowDown(e){(t||g)&&(a({type:e.altKey?`OPEN`:`INPUT.ARROW_DOWN`,keypress:!0,src:`arrow-key`}),e.preventDefault())},ArrowUp(){(t||g)&&(a({type:e.altKey?`CLOSE`:`INPUT.ARROW_UP`,keypress:!0,src:`arrow-key`}),e.preventDefault())},Home(e){n||(a({type:`INPUT.HOME`,keypress:!0}),g&&e.preventDefault())},End(e){n||(a({type:`INPUT.END`,keypress:!0}),g&&e.preventDefault())},Enter(e){a({type:`INPUT.ENTER`,keypress:!0,src:`item-select`,modifiers:ei(e)});let t=b!=null,n=r(`alwaysSubmitOnEnter`),i=s(`isCustomValue`)&&!r(`allowCustomValue`);if(g&&!n&&(t||i)&&e.preventDefault(),b==null)return;let c=sc(o,b);st(c)&&r(`navigate`)?.({value:b,node:c,href:c.href,modifiers:ei(e)})},Escape(){a({type:`INPUT.ESCAPE`,keypress:!0,src:`escape-key`}),e.preventDefault()}}[de(e,{dir:r(`dir`)})])?.(e)}})},getTriggerProps(e={}){return t.button({...z.trigger.attrs,dir:r(`dir`),id:cs(o),"aria-haspopup":y?`listbox`:`dialog`,type:`button`,tabIndex:e.focusable?void 0:-1,"aria-label":l.triggerLabel,"aria-expanded":g,"data-state":g?`open`:`closed`,"aria-controls":g?os(o):void 0,disabled:f,"data-invalid":M(m),"data-focusable":M(e.focusable),"data-readonly":M(h),"data-disabled":M(f),onFocus(){e.focusable&&a({type:`INPUT.FOCUS`,src:`trigger`})},onClick(e){e.defaultPrevented||p&&d(e)&&a({type:`TRIGGER.CLICK`,src:`trigger-click`})},onPointerDown(e){p&&e.pointerType!==`touch`&&d(e)&&(e.preventDefault(),queueMicrotask(()=>{cc(o)}))},onKeyDown(e){if(e.defaultPrevented||y)return;let t={ArrowDown(){a({type:`INPUT.ARROW_DOWN`,src:`arrow-key`})},ArrowUp(){a({type:`INPUT.ARROW_UP`,src:`arrow-key`})}}[de(e,{dir:r(`dir`)})];t&&(t(e),e.preventDefault())}})},getContentProps(){return t.element({...z.content.attrs,dir:r(`dir`),id:os(o),role:y?`listbox`:`dialog`,tabIndex:-1,hidden:!g,"data-state":g?`open`:`closed`,"data-placement":x,"data-side":S,"aria-labelledby":c.label?rs(o):void 0,"aria-multiselectable":r(`multiple`)&&y?!0:void 0,"aria-busy":y?N(_):void 0,"data-empty":M(u.size===0),"data-loading":M(_),onPointerDown(e){d(e)&&e.preventDefault()}})},getListProps(){return t.element({...z.list.attrs,role:y?void 0:`listbox`,"data-empty":M(u.size===0),"aria-labelledby":c.label?rs(o):void 0,"aria-multiselectable":r(`multiple`)&&!y?!0:void 0,"aria-busy":y?void 0:N(_),"data-loading":M(_)})},getClearTriggerProps(){return t.button({...z.clearTrigger.attrs,dir:r(`dir`),id:ls(o),type:`button`,tabIndex:-1,disabled:f,"data-invalid":M(m),"aria-label":l.clearTriggerLabel,"aria-controls":as(o),hidden:!n.get(`value`).length,onPointerDown(e){d(e)&&e.preventDefault()},onClick(e){e.defaultPrevented||p&&a({type:`VALUE.CLEAR`,src:`clear-trigger`})}})},getItemState:w,getItemProps(e){let n=w(e),i=n.value;return t.element({...z.item.attrs,dir:r(`dir`),id:ec(o,i),role:`option`,tabIndex:-1,"data-highlighted":M(n.highlighted),"data-state":n.selected?`checked`:`unchecked`,"aria-selected":n.selected,"aria-disabled":N(n.disabled),"data-disabled":M(n.disabled),"data-value":n.value,onPointerMove(){n.disabled||li()===`pointer`&&(n.highlighted||a({type:`ITEM.POINTER_MOVE`,value:i}))},onPointerLeave(){e.persistFocus||n.disabled||li()===`pointer`&&a({type:`ITEM.POINTER_LEAVE`,value:i})},onClick(e){ne(e)||n.disabled||a({type:`ITEM.CLICK`,src:`item-select`,value:i,modifiers:ei(e)})}})},getItemTextProps(e){let n=w(e);return t.element({...z.itemText.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,"data-disabled":M(n.disabled),"data-highlighted":M(n.highlighted)})},getItemIndicatorProps(e){let n=w(e);return t.element({"aria-hidden":!0,...z.itemIndicator.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,hidden:!n.selected})},getItemGroupProps(e){let{id:n}=e;return t.element({...z.itemGroup.attrs,dir:r(`dir`),id:us(o,n),"aria-labelledby":ds(o,n),"data-empty":M(u.size===0),role:`group`})},getItemGroupLabelProps(e){let{htmlFor:n}=e;return t.element({...z.itemGroupLabel.attrs,dir:r(`dir`),id:ds(o,n),role:`presentation`})}}}function rl(){return(rl=t((()=>{ot(),u(),ti(),lt(),si(),sn(),h(),uo(),dc(),tl()})))()}function il(e){return(e.previousEvent||e).src}function al(e){let t=ee(el,e(`translations`));if(e(`loading`))return t.loading;let n=e(`collection`).size;return n===0?t.noResults:t.resultsCount(n)}function ol({prop:e,scope:t}){let n=e(`scrollToIndexFn`);if(n){let r=e(`collection`).firstValue;n({index:0,immediate:!0,getElement:()=>sc(t,r)})}else{let e=B(t);e&&(e.scrollTop=0)}}var sl,cl,ll,V,H,ul,dl;function eu(){return(eu=t((()=>{g(),ar(),sr(),ti(),m(),ur(),oi(),rr(),ii(),si(),oa(),rn(),T(),it(),nt(),E(),h(),ts(),dc(),tl(),{guards:sl,createMachine:cl,choose:ll}=_(),{and:V,not:H}=sl,ul=1e3,dl=cl({props({props:e}){return{loopFocus:!0,openOnClick:!1,defaultValue:[],defaultInputValue:``,closeOnSelect:!e.multiple,allowCustomValue:!1,alwaysSubmitOnEnter:!1,inputBehavior:`none`,selectionBehavior:e.multiple?`clear`:`replace`,openOnKeyPress:!0,openOnChange:!0,composite:!0,navigate(e){ni(e.node,e.modifiers)},collection:es.empty(),...e,positioning:{placement:`bottom`,sameWidth:!0,...e.positioning}}},initialState({prop:e}){return e(`open`)||e(`defaultOpen`)?`open.suggesting`:`closed.idle`},refs(){return{liveRegion:null,resultsRegion:null,initialFocusFrame:lr.create(),finalFocusFrame:lr.create(),highlightFrame:lr.create()}},effects:[`trackRenderedElements`],exit:[`cancelInitialFocus`,`cancelFinalFocus`,`cancelHighlightFrame`],context({prop:e,bindable:t,getContext:n,getEvent:r}){let i=e(`value`)??e(`defaultValue`)??[],a=e(`collection`).findMany(i);return{rendered:t(()=>({defaultValue:{label:!0}})),currentPlacement:t(()=>({defaultValue:void 0})),value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),isEqual:tt,hash(e){return e.join(`,`)},onChange(t){let r=n(),i=e(`collection`),a=r.get(`selectedItemMap`),o=ea({values:t,collection:i,selectedItemMap:a}),s=e(`value`)??t,c=s===t?o:ea({values:s,collection:i,selectedItemMap:o.nextSelectedItemMap});r.set(`selectedItemMap`,c.nextSelectedItemMap),e(`onValueChange`)?.({value:t,items:o.selectedItems})}})),highlightedValue:t(()=>({defaultValue:e(`defaultHighlightedValue`)||null,value:e(`highlightedValue`),onChange(t){let n=e(`collection`).find(t);e(`onHighlightChange`)?.({highlightedValue:t,highlightedItem:n})}})),inputValue:t(()=>{let t=e(`inputValue`)||e(`defaultInputValue`),n=e(`value`)||e(`defaultValue`);if(!t.trim()&&!e(`multiple`)){let r=e(`collection`).stringifyMany(n);t=y(e(`selectionBehavior`),{preserve:t||r,replace:r,clear:``})}return{defaultValue:t,value:e(`inputValue`),onChange(t){let n=r(),i=(n.previousEvent||n).src;e(`onInputValueChange`)?.({inputValue:t,reason:i})}}}),highlightedItem:t(()=>{let t=e(`highlightedValue`);return{defaultValue:e(`collection`).find(t)}}),selectedItemMap:t(()=>({defaultValue:ra({selectedItems:a,collection:e(`collection`)})}))}},computed:{isInputValueEmpty:({context:e})=>e.get(`inputValue`).length===0,isInteractive:({prop:e})=>!(e(`readOnly`)||e(`disabled`)),autoComplete:({prop:e})=>e(`inputBehavior`)===`autocomplete`,autoHighlight:({prop:e})=>e(`inputBehavior`)===`autohighlight`,hasSelectedItems:({context:e})=>e.get(`value`).length>0,selectedItems:({context:e,prop:t})=>na({values:e.get(`value`),collection:t(`collection`),selectedItemMap:e.get(`selectedItemMap`)}),valueAsString:({computed:e,prop:t})=>t(`collection`).stringifyItems(e(`selectedItems`)),isCustomValue:({context:e,computed:t})=>e.get(`inputValue`)!==t(`valueAsString`)},watch({context:e,prop:t,track:n,action:r,send:i}){n([()=>e.hash(`value`)],()=>{r([`syncSelectedItems`])}),n([()=>e.get(`inputValue`)],()=>{r([`syncInputValue`,`announceResults`])}),n([()=>e.get(`highlightedValue`)],()=>{r([`syncHighlightedItem`,`autofillInputValue`,`announceHighlightedItem`])}),n([()=>t(`open`)],()=>{r([`toggleVisibility`])}),n([()=>t(`collection`).toString()],()=>{i({type:`CHILDREN_CHANGE`}),r([`announceResults`])}),n([()=>t(`loading`)],()=>{r([`announceResults`])})},on:{"SELECTED_ITEMS.SYNC":{actions:[`syncSelectedItems`]},"HIGHLIGHTED_VALUE.SET":{actions:[`setHighlightedValue`]},"HIGHLIGHTED_VALUE.CLEAR":{actions:[`clearHighlightedValue`]},"ITEM.SELECT":{actions:[`selectItem`]},"ITEM.CLEAR":{actions:[`clearItem`]},"VALUE.SET":{actions:[`setValue`]},"INPUT_VALUE.SET":{actions:[`setInputValue`]},"POSITIONING.SET":{actions:[`reposition`]}},entry:ll([{guard:`autoFocus`,actions:[`setInitialFocus`]}]),states:{closed:{tags:[`closed`],initial:`idle`,states:{idle:{tags:[`idle`],entry:[`clearHighlightedValue`],on:{"CONTROLLED.OPEN":{target:`open.interacting`,actions:[`setInitialFocus`]},"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.FOCUS":{target:`focused`},OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`invokeOnOpen`]}],"VALUE.CLEAR":{target:`focused`,actions:[`clearInputValue`,`clearSelectedItems`,`setInitialFocus`]}}},focused:{tags:[`focused`],entry:[`clearHighlightedValue`],exit:[`cancelFinalFocus`],on:{"CONTROLLED.OPEN":[{guard:`isChangeEvent`,target:`open.suggesting`},{target:`open.interacting`}],"INPUT.CHANGE":[{guard:V(`isOpenControlled`,`openOnChange`),actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{guard:`openOnChange`,target:`open.suggesting`,actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{actions:[`setInputValue`]}],"LAYER.INTERACT_OUTSIDE":{target:`idle`},"INPUT.ESCAPE":{guard:V(`isCustomValue`,H(`allowCustomValue`)),actions:[`revertInputValue`]},"INPUT.BLUR":{target:`idle`},"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_DOWN":[{guard:V(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_UP":[{guard:V(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]}],OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`invokeOnOpen`]}],"VALUE.CLEAR":{actions:[`clearInputValue`,`clearSelectedItems`]}}}}},open:{tags:[`open`,`focused`],exit:[`cancelHighlightFrame`],effects:[`trackFocusVisible`,`scrollToHighlightedItem`,`trackDismissableLayer`,`trackPlacement`,`trackLiveRegion`],on:{"CONTROLLED.CLOSE":[{guard:`restoreFocus`,target:`closed.focused`,actions:[`setFinalFocus`]},{target:`closed.idle`}],"INPUT.ENTER":[{guard:V(`isOpenControlled`,`isCustomValue`,H(`hasHighlightedItem`),H(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:V(`isCustomValue`,H(`hasHighlightedItem`),H(`allowCustomValue`)),target:`closed.focused`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:V(`isOpenControlled`,`closeOnSelect`),actions:[`selectHighlightedItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectHighlightedItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectHighlightedItem`]}],"ITEM.CLICK":[{guard:V(`isOpenControlled`,`closeOnSelect`),actions:[`selectItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectItem`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"LAYER.INTERACT_OUTSIDE":[{guard:V(`isOpenControlled`,`isCustomValue`,H(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:V(`isCustomValue`,H(`allowCustomValue`)),target:`closed.idle`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.idle`,actions:[`invokeOnClose`]}],CLOSE:[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}],"VALUE.CLEAR":[{guard:`isOpenControlled`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`scrollContentToTop`]},{target:`closed.focused`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`setFinalFocus`]}]},initial:`interacting`,states:{interacting:{on:{CHILDREN_CHANGE:[{guard:V(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{actions:[`scrollToHighlightedItem`]}],"INPUT.HOME":{actions:[`highlightFirstItem`]},"INPUT.END":{actions:[`highlightLastItem`]},"INPUT.ARROW_DOWN":[{guard:V(`autoComplete`,`isLastItemHighlighted`),actions:[`clearHighlightedValue`,`scrollContentToTop`]},{actions:[`highlightNextItem`]}],"INPUT.ARROW_UP":[{guard:V(`autoComplete`,`isFirstItemHighlighted`),actions:[`clearHighlightedValue`]},{actions:[`highlightPrevItem`]}],"INPUT.CHANGE":[{guard:`autoComplete`,target:`suggesting`,actions:[`setInputValue`,`scrollContentToTop`]},{target:`suggesting`,actions:[`clearHighlightedValue`,`setInputValue`,`scrollContentToTop`]}],"ITEM.POINTER_MOVE":{actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]},"LAYER.ESCAPE":[{guard:V(`isOpenControlled`,`autoComplete`),actions:[`syncInputValue`,`invokeOnClose`]},{guard:`autoComplete`,target:`closed.focused`,actions:[`syncInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}]}},suggesting:{exit:[`cancelResultsAnnouncement`],on:{CHILDREN_CHANGE:[{guard:V(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{guard:`autoHighlight`,actions:[`highlightFirstItem`]}],"INPUT.ARROW_DOWN":{target:`interacting`,actions:[`highlightNextItem`]},"INPUT.ARROW_UP":{target:`interacting`,actions:[`highlightPrevItem`]},"INPUT.HOME":{target:`interacting`,actions:[`highlightFirstItem`]},"INPUT.END":{target:`interacting`,actions:[`highlightLastItem`]},"INPUT.CHANGE":{actions:[`setInputValue`,`scrollContentToTop`]},"LAYER.ESCAPE":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"ITEM.POINTER_MOVE":{target:`interacting`,actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]}}}}}},implementations:{guards:{isInputValueEmpty:({computed:e})=>e(`isInputValueEmpty`),autoComplete:({computed:e,prop:t})=>e(`autoComplete`)&&!t(`multiple`),autoHighlight:({computed:e})=>e(`autoHighlight`),isFirstItemHighlighted:({prop:e,context:t})=>e(`collection`).firstValue===t.get(`highlightedValue`),isLastItemHighlighted:({prop:e,context:t})=>e(`collection`).lastValue===t.get(`highlightedValue`),isCustomValue:({computed:e})=>e(`isCustomValue`),allowCustomValue:({prop:e})=>!!e(`allowCustomValue`),hasHighlightedItem:({context:e})=>e.get(`highlightedValue`)!=null,closeOnSelect:({prop:e})=>!!e(`closeOnSelect`),isOpenControlled:({prop:e})=>e(`open`)!=null,openOnChange:({prop:e,context:t})=>{let n=e(`openOnChange`);return at(n)?n:!!n?.({inputValue:t.get(`inputValue`)})},restoreFocus:({event:e})=>{let t=e.restoreFocus??e.previousEvent?.restoreFocus;return t==null||!!t},isChangeEvent:({event:e})=>e.previousEvent?.type===`INPUT.CHANGE`,autoFocus:({prop:e})=>!!e(`autoFocus`),isHighlightedItemRemoved:({prop:e,context:t})=>!e(`collection`).has(t.get(`highlightedValue`)),hasCollectionItems:({prop:e})=>e(`collection`).size>0},effects:{trackRenderedElements({context:e,scope:t}){return ri({getContainerEl:()=>tc(t),getRootNode:()=>t.getRootNode(),parts:{label:()=>uc(t)},onChange:t=>e.set(`rendered`,t)})},trackFocusVisible({scope:e}){return ui({root:e.getRootNode?.()})},trackDismissableLayer({send:e,prop:t,scope:n}){return t(`disableLayer`)?void 0:ir(()=>B(n),{type:`listbox`,defer:!0,getRootNode:n.getRootNode,layerStyleTargets:[()=>rc(n)],exclude:()=>[nc(n),ac(n),oc(n)],onFocusOutside:t(`onFocusOutside`),onPointerDownOutside:t(`onPointerDownOutside`),onInteractOutside:t(`onInteractOutside`),onEscapeKeyDown(t){t.preventDefault(),t.stopPropagation(),e({type:`LAYER.ESCAPE`,src:`escape-key`})},onDismiss(){e({type:`LAYER.INTERACT_OUTSIDE`,src:`interact-outside`,restoreFocus:!1})}})},trackLiveRegion({refs:e,scope:t}){let n=()=>tc(t),r=sa({level:`assertive`,document:t.getDoc(),root:n}),i=sa({level:`polite`,document:t.getDoc(),root:n});return e.set(`liveRegion`,r),e.set(`resultsRegion`,i),()=>{r.destroy(),i.destroy(),e.set(`liveRegion`,null),e.set(`resultsRegion`,null)}},trackPlacement({context:e,prop:t,scope:n}){return e.set(`currentPlacement`,t(`positioning`).placement),I(()=>ic(n)||ac(n),()=>rc(n),{...t(`positioning`),defer:!0,onComplete(t){e.set(`currentPlacement`,t.placement)}})},scrollToHighlightedItem({context:e,prop:t,scope:n}){let r=nc(n),i=[],a=r=>{if(li()===`pointer`)return;let a=e.get(`highlightedValue`);if(!a)return;let o=B(n),s=t(`scrollToIndexFn`);if(s){s({index:t(`collection`).indexOf(a),immediate:r,getElement:()=>sc(n,a)});return}let c=sc(n,a),l=or(()=>{ai(c,{rootEl:o})});i.push(l)},o=or(()=>{ol({prop:t,scope:n}),ci(`virtual`),a(!0)});i.push(o);let s=dr(r,{attributes:[`aria-activedescendant`],callback:()=>a(!1)});return i.push(s),()=>{i.forEach(e=>e())}}},actions:{reposition({context:e,prop:t,scope:n,event:r}){I(()=>ic(n),()=>rc(n),{...t(`positioning`),...r.options,defer:!0,listeners:!1,onComplete(t){e.set(`currentPlacement`,t.placement)}})},setHighlightedValue({context:e,event:t}){t.value!=null&&e.set(`highlightedValue`,t.value)},clearHighlightedValue({context:e}){e.set(`highlightedValue`,null)},selectHighlightedItem(e){let{context:t,event:n,prop:r}=e,i=r(`collection`),a=t.get(`highlightedValue`);if(!a||!i.has(a))return;let o=r(`multiple`)?ue(t.get(`value`),a):[a];r(`onSelect`)?.({value:o,itemValue:a,modifiers:ei(n.modifiers)}),t.set(`value`,o);let s=y(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i.stringifyMany(o),clear:``});t.set(`inputValue`,s)},scrollToHighlightedItem({context:e,prop:t,scope:n}){cr(()=>{let r=e.get(`highlightedValue`);if(r==null)return;let i=sc(n,r),a=B(n),o=t(`scrollToIndexFn`);o?o({index:t(`collection`).indexOf(r),immediate:!0,getElement:()=>sc(n,r)}):ai(i,{rootEl:a})})},selectItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=i(`multiple`)?ue(t.get(`value`),n.value):[n.value];i(`onSelect`)?.({value:e,itemValue:n.value,modifiers:ei(n.modifiers)}),t.set(`value`,e);let r=y(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},clearItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=b(t.get(`value`),n.value);t.set(`value`,e);let r=y(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},setInitialFocus({scope:e,refs:t}){t.get(`initialFocusFrame`).request(()=>{cc(e)})},cancelInitialFocus({refs:e}){e.get(`initialFocusFrame`).cancel()},setFinalFocus({scope:e,refs:t}){t.get(`finalFocusFrame`).request(()=>{ac(e)?.dataset.focusable==null?cc(e):lc(e)})},cancelFinalFocus({refs:e}){e.get(`finalFocusFrame`).cancel()},cancelHighlightFrame({refs:e}){e.get(`highlightFrame`).cancel()},syncInputValue({context:e,scope:t,event:n}){let r=nc(t);r&&(r.value=e.get(`inputValue`),queueMicrotask(()=>{n.current().type!==`INPUT.CHANGE`&&nr(r)}))},setInputValue({context:e,event:t}){e.set(`inputValue`,t.value)},clearInputValue({context:e}){e.set(`inputValue`,``)},revertInputValue({context:e,prop:t,computed:n}){let r=t(`selectionBehavior`),i=y(r,{replace:n(`hasSelectedItems`)?n(`valueAsString`):``,preserve:e.get(`inputValue`),clear:``});e.set(`inputValue`,i)},setValue(e){let{context:t,flush:n,event:r,prop:i}=e;n(()=>{t.set(`value`,r.value);let e=y(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(r.value),clear:``});t.set(`inputValue`,e)})},clearSelectedItems(e){let{context:t,flush:n,prop:r}=e;n(()=>{t.set(`value`,[]);let e=y(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r(`collection`).stringifyMany([]),clear:``});t.set(`inputValue`,e)})},scrollContentToTop({prop:e,scope:t}){ol({prop:e,scope:t})},invokeOnOpen({prop:e,event:t,context:n}){let r=il(t);e(`onOpenChange`)?.({open:!0,reason:r,value:n.get(`value`)})},invokeOnClose({prop:e,event:t,context:n}){let r=il(t);e(`onOpenChange`)?.({open:!1,reason:r,value:n.get(`value`)})},highlightFirstItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).firstValue;n&&e.set(`highlightedValue`,n)};B(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightFirstItemIfNeeded({computed:e,action:t}){e(`autoHighlight`)&&t([`highlightFirstItem`])},highlightLastItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).lastValue;n&&e.set(`highlightedValue`,n)};B(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightNextItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?!(n=i.getNextValue(r))&&t(`loopFocus`)&&(n=i.firstValue):n=i.firstValue,n&&e.set(`highlightedValue`,n)},highlightPrevItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?!(n=i.getPreviousValue(r))&&t(`loopFocus`)&&(n=i.lastValue):n=i.lastValue,n&&e.set(`highlightedValue`,n)},highlightFirstSelectedItem({context:e,prop:t,refs:n}){n.get(`highlightFrame`).request(()=>{let[n]=t(`collection`).sort(e.get(`value`));n&&e.set(`highlightedValue`,n)})},highlightFirstOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=null;(r=n(`hasSelectedItems`)?t(`collection`).sort(e.get(`value`))[0]:t(`collection`).firstValue)&&e.set(`highlightedValue`,r)})},highlightLastOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=t(`collection`),i=null;(i=n(`hasSelectedItems`)?r.sort(e.get(`value`))[0]:r.lastValue)&&e.set(`highlightedValue`,i)})},autofillInputValue({context:e,computed:t,prop:n,event:r,scope:i}){let a=nc(i),o=n(`collection`);if(!t(`autoComplete`)||!a||!r.keypress)return;let s=o.stringify(e.get(`highlightedValue`));or(()=>{a.value=s||e.get(`inputValue`)})},syncSelectedItems(e){queueMicrotask(()=>{let{context:t,prop:n}=e,r=n(`collection`),i=t.get(`value`),a=t.get(`selectedItemMap`),o=ea({values:i,collection:r,selectedItemMap:a});t.set(`selectedItemMap`,o.nextSelectedItemMap);let s=y(n(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r.stringifyMany(i),clear:``});t.set(`inputValue`,s)})},syncHighlightedItem({context:e,prop:t}){let n=t(`collection`).find(e.get(`highlightedValue`));e.set(`highlightedItem`,n)},announceHighlightedItem({context:e,prop:t,refs:n}){if(!te())return;let r=e.get(`highlightedValue`),i=r?t(`collection`).stringifyItem(t(`collection`).find(r)):null;if(!i)return;let a=r?e.get(`value`).includes(r):!1,o=ee(el,t(`translations`)).highlightedItem({label:i,selected:a});o&&n.get(`liveRegion`)?.announce(o)},announceResults({refs:e,prop:t}){e.get(`resultsRegion`)?.announce(al(t),ul)},cancelResultsAnnouncement({refs:e}){e.get(`resultsRegion`)?.cancel()},toggleVisibility({event:e,send:t,prop:n}){t({type:n(`open`)?`CONTROLLED.OPEN`:`CONTROLLED.CLOSE`,previousEvent:e})}}}})})))()}var tu;function nu(){return(nu=t((()=>{uo(),tu=lo.extendWith(`empty`)})))()}function ru(e){let{locale:t,...n}=e||{},r=iu(t||`en-US`,{usage:`search`,...n});function i(e){return e=e.normalize(`NFC`),r.resolvedOptions().ignorePunctuation&&(e=e.replace(/\p{P}/gu,``)),e}return{startsWith:function(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(0,t.length),t)===0)},endsWith:function(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(-t.length),t)===0)},contains:function(e,t){if(t.length===0)return!0;e=i(e),t=i(t);let n=0,a=t.length;for(;n+a<=e.length;n++){let i=e.slice(n,n+a);if(r.compare(t,i)===0)return!0}return!1}}}var iu;function au(){return(au=t((()=>{iu=ca(Intl.Collator)})))()}function ou(e){let t=ie(),n=e.locale??t.locale;return su.useMemo(()=>ru({...e,locale:n}),[n,e])}var su;function cu(){return(cu=t((()=>{au(),su=r(),se()})))()}var lu,U;function W(){return(W=t((()=>{rt(),[lu,U]=ct({name:`ComboboxContext`,hookName:`useComboboxContext`,providerName:`<ComboboxProvider />`})})))()}var uu,du,ed;function td(){return(td=t((()=>{f(),uu=r(),x(),W(),du=n(),ed=uu.forwardRef((e,t)=>{let n=U(),r=p(n.getClearTriggerProps(),e);return du.jsx(j.button,{...r,ref:t})}),ed.displayName=`ComboboxClearTrigger`})))()}var nd,rd,id;function ad(){return(ad=t((()=>{f(),nd=r(),D(),x(),tn(),P(),W(),rd=n(),id=nd.forwardRef((e,t)=>{let n=U(),r=cn(),i=p(n.getContentProps(),r.getPresenceProps(),e),a=le(r.ref,t);return rd.jsx(un,{presence:r,children:rd.jsx(j.div,{...i,ref:a})})}),id.displayName=`ComboboxContent`})))()}var od,sd,cd,ld;function ud(){return(ud=t((()=>{od=r(),x(),nu(),W(),sd=n(),cd=tu.build(),ld=od.forwardRef((e,t)=>U().collection.size===0?sd.jsx(j.div,{...cd.empty.attrs,...e,role:`presentation`,ref:t}):null),ld.displayName=`ComboboxEmpty`})))()}var dd;function ef(){return(ef=t((()=>{W(),dd=e=>e.children(U())})))()}var tf,nf,rf;function af(){return(af=t((()=>{f(),tf=r(),x(),W(),nf=n(),rf=tf.forwardRef((e,t)=>{let n=U(),r=p(n.getControlProps(),e);return nf.jsx(j.div,{...r,ref:t})}),rf.displayName=`ComboboxControl`})))()}var of,sf,cf;function lf(){return(lf=t((()=>{f(),of=r(),x(),ua(),W(),sf=n(),cf=of.forwardRef((e,t)=>{let n=U(),r=p(n.getInputProps(),e),i=la();return sf.jsx(j.input,{"aria-describedby":i?.ariaDescribedby,...r,ref:t})}),cf.displayName=`ComboboxInput`})))()}var uf,df;function ep(){return(ep=t((()=>{rt(),[uf,df]=ct({name:`ComboboxItemContext`,hookName:`useComboboxItemContext`,providerName:`<ComboboxItemProvider />`})})))()}var tp,np;function rp(){return(rp=t((()=>{rt(),[tp,np]=ct({name:`ComboboxItemPropsContext`,hookName:`useComboboxItemPropsContext`,providerName:`<ComboboxItemPropsProvider />`})})))()}var ip,ap,op,sp;function cp(){return(cp=t((()=>{f(),ip=r(),C(),x(),W(),ep(),rp(),ap=n(),op=S(),sp=ip.forwardRef((e,t)=>{let[n,r]=op(e,[`item`,`persistFocus`]),i=U(),a=p(i.getItemProps(n),r),o=i.getItemState(n);return ap.jsx(tp,{value:n,children:ap.jsx(uf,{value:o,children:ap.jsx(j.div,{...a,ref:t})})})}),sp.displayName=`ComboboxItem`})))()}var lp;function up(){return(up=t((()=>{ep(),lp=e=>e.children(df())})))()}var dp,em;function tm(){return(tm=t((()=>{rt(),[dp,em]=ct({name:`ComboboxItemGroupPropsContext`,hookName:`useComboboxItemGroupPropsContext`,providerName:`<ComboboxItemGroupPropsProvider />`})})))()}var nm,rm,im,am;function om(){return(om=t((()=>{f(),nm=r(),C(),x(),W(),tm(),rm=n(),im=S(),am=nm.forwardRef((e,t)=>{let n=nm.useId(),[r,i]=im(e,[`id`]),a={id:n,...r},o=U(),s=p(o.getItemGroupProps(a),i);return rm.jsx(dp,{value:a,children:rm.jsx(j.div,{...s,ref:t})})}),am.displayName=`ComboboxItemGroup`})))()}var sm,cm,lm;function um(){return(um=t((()=>{f(),sm=r(),x(),W(),tm(),cm=n(),lm=sm.forwardRef((e,t)=>{let n=U(),r=em(),i=p(n.getItemGroupLabelProps({htmlFor:r.id}),e);return cm.jsx(j.div,{...i,ref:t})}),lm.displayName=`ComboboxItemGroupLabel`})))()}var dm,eh,th;function nh(){return(nh=t((()=>{f(),dm=r(),x(),W(),rp(),eh=n(),th=dm.forwardRef((e,t)=>{let n=U(),r=np(),i=p(n.getItemIndicatorProps(r),e);return eh.jsx(j.div,{...i,ref:t})}),th.displayName=`ComboboxItemIndicator`})))()}var rh,ih,ah;function oh(){return(oh=t((()=>{f(),rh=r(),x(),W(),rp(),ih=n(),ah=rh.forwardRef((e,t)=>{let n=U(),r=np(),i=p(n.getItemTextProps(r),e);return ih.jsx(j.span,{...i,ref:t})}),ah.displayName=`ComboboxItemText`})))()}var sh,ch,lh;function uh(){return(uh=t((()=>{f(),sh=r(),x(),W(),ch=n(),lh=sh.forwardRef((e,t)=>{let n=U(),r=p(n.getLabelProps(),e);return ch.jsx(j.label,{...r,ref:t})}),lh.displayName=`ComboboxLabel`})))()}var dh,eg,tg;function ng(){return(ng=t((()=>{f(),dh=r(),x(),W(),eg=n(),tg=dh.forwardRef((e,t)=>{let n=U(),r=p(n.getListProps(),e);return eg.jsx(j.div,{...r,ref:t})}),tg.displayName=`ComboboxList`})))()}var rg,ig,ag;function og(){return(og=t((()=>{f(),rg=r(),x(),P(),W(),ig=n(),ag=rg.forwardRef((e,t)=>{let n=U(),r=cn(),i=p(n.getPositionerProps(),e);return r.unmounted?null:ig.jsx(j.div,{...i,ref:t})}),ag.displayName=`ComboboxPositioner`})))()}var sg,cg;function lg(){return(lg=t((()=>{eu(),rl(),oe(),re(),sg=r(),dt(),se(),ua(),cg=e=>{let t=sg.useId(),{dir:n}=ie(),{getRootNode:r}=ut(),i=la(),a={id:t,ids:{label:i?.ids.label,input:i?.ids.control},disabled:i?.disabled,readOnly:i?.readOnly,required:i?.required,invalid:i?.invalid,dir:n,getRootNode:r,...e};return nl(w(dl,a),O)}})))()}var ug,dg,e_,t_;function n_(){return(n_=t((()=>{f(),ug=r(),C(),x(),P(),nn(),on(),lg(),W(),dg=n(),e_=(e,t)=>{let[n,r]=F(e),[i,a]=S()(r,`allowCustomValue.alwaysSubmitOnEnter.autoFocus.closeOnSelect.collection.composite.defaultHighlightedValue.defaultInputValue.defaultOpen.defaultValue.disabled.disableLayer.form.highlightedValue.id.ids.inputBehavior.inputValue.loading.invalid.loopFocus.multiple.name.navigate.onFocusOutside.onHighlightChange.onInputValueChange.onInteractOutside.onOpenChange.onPointerDownOutside.onSelect.onValueChange.open.openOnChange.openOnClick.openOnKeyPress.placeholder.positioning.readOnly.required.scrollToIndexFn.selectionBehavior.translations.value`.split(`.`)),o=cg(i),s=dn(p({present:o.open},n)),c=p(o.getRootProps(),a);return dg.jsx(lu,{value:o,children:dg.jsx(an,{value:s,children:dg.jsx(j.div,{...c,ref:t})})})},t_=ug.forwardRef(e_)})))()}var r_,i_,a_,o_;function s_(){return(s_=t((()=>{f(),r_=r(),C(),x(),P(),nn(),on(),W(),i_=n(),a_=(e,t)=>{let[n,r]=F(e),[{value:i},a]=S()(r,[`value`]),o=dn(p({present:i.open},n)),s=p(i.getRootProps(),a);return i_.jsx(lu,{value:i,children:i_.jsx(an,{value:o,children:i_.jsx(j.div,{...s,ref:t})})})},o_=r_.forwardRef(a_)})))()}var c_,l_,u_,d_;function e1(){return(e1=t((()=>{f(),c_=r(),C(),x(),W(),l_=n(),u_=S(),d_=c_.forwardRef((e,t)=>{let[n,r]=u_(e,[`focusable`]),i=U(),a=p(i.getTriggerProps(n),r);return l_.jsx(j.button,{...a,ref:t})}),d_.displayName=`ComboboxTrigger`})))()}var G;function t1(){return(t1=t((()=>{k(),td(),ad(),ef(),af(),ud(),lf(),cp(),up(),om(),um(),nh(),oh(),uh(),ng(),og(),n_(),s_(),e1(),G=ce({ClearTrigger:()=>ed,Content:()=>id,Context:()=>dd,Control:()=>rf,Empty:()=>ld,Input:()=>cf,Item:()=>sp,ItemContext:()=>lp,ItemGroup:()=>am,ItemGroupLabel:()=>lm,ItemIndicator:()=>th,ItemText:()=>ah,Label:()=>lh,List:()=>tg,Positioner:()=>ag,Root:()=>t_,RootProvider:()=>o_,Trigger:()=>d_})})))()}var n1,r1,i1,a1,o1,s1,c1,l1,u1,d1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,ev,tv,nv,rv,iv,av,K;function ov(){return(ov=t((()=>{n1=`_root_iuw1c_45`,r1=`_control_iuw1c_52`,i1=`_input_iuw1c_63`,a1=`_iconButton_iuw1c_77`,o1=`_small_iuw1c_88`,s1=`_large_iuw1c_93`,c1=`_multiple_iuw1c_104`,l1=`_iconContainer_iuw1c_119`,u1=`_tags_iuw1c_123`,d1=`_startAdornment_iuw1c_175`,e0=`_clearButton_iuw1c_190`,t0=`_trigger_iuw1c_218`,n0=`_positioner_iuw1c_251`,r0=`_content_iuw1c_256`,i0=`_expand_iuw1c_463`,a0=`_collapse_iuw1c_463`,o0=`_itemGroup_iuw1c_317`,s0=`_item_iuw1c_317`,c0=`_indicator_iuw1c_339`,l0=`_itemIcon_iuw1c_340`,u0=`_itemText_iuw1c_370`,d0=`_multipleContent_iuw1c_384`,ev=`_itemIndicator_iuw1c_395`,tv=`_createItem_iuw1c_404`,nv=`_noMatches_iuw1c_410`,rv=`_loading_iuw1c_411`,iv=`_disabled_iuw1c_418`,av=`_invalid_iuw1c_437`,K={root:n1,control:r1,input:i1,iconButton:a1,small:o1,large:s1,multiple:c1,iconContainer:l1,tags:u1,startAdornment:d1,clearButton:e0,trigger:t0,positioner:n0,content:r0,expand:i0,collapse:a0,itemGroup:o0,item:s0,indicator:c0,itemIcon:l0,itemText:u0,multipleContent:d0,itemIndicator:ev,createItem:tv,noMatches:nv,loading:rv,disabled:iv,invalid:av}})))()}var sv,cv,lv;function uv(){return(uv=t((()=>{sv=i(),t1(),da(),ov(),s(),cv=n(),lv=e=>{let t=sv.c(11),{option:n,query:r,highlightMatch:i}=e,a,s,c,l;return t[0]===n.icon?a=t[1]:(a=n.icon&&cv.jsx(o,{className:K.itemIcon,icon:n.icon,"aria-hidden":`true`}),t[0]=n.icon,t[1]=a),t[2]!==i||t[3]!==n.label||t[4]!==r?(s=i?cv.jsx(eo,{query:r,text:n.label,ignoreCase:!0}):n.label,t[2]=i,t[3]=n.label,t[4]=r,t[5]=s):s=t[5],t[6]===s?c=t[7]:(c=cv.jsx(G.ItemText,{className:K.itemText,children:s}),t[6]=s,t[7]=c),t[8]!==a||t[9]!==c?(l=cv.jsxs(cv.Fragment,{children:[a,c]}),t[8]=a,t[9]=c,t[10]=l):l=t[10],l},lv.__docgenInfo={description:``,methods:[],displayName:`AutocompleteItemContent`,props:{option:{required:!0,tsType:{name:`DsAutocompleteOption`},description:``},query:{required:!0,tsType:{name:`string`},description:``},highlightMatch:{required:!0,tsType:{name:`boolean`},description:``}}}})))()}var dv,ey,q,ty,ny,ry,iy,ay;function oy(){return(oy=t((()=>{dv=r(),t1(),ta(),lg(),cu(),to(),ey=e(a(),1),ov(),uv(),s(),co(),q=n(),ty=`__ds-autocomplete-create__`,ny=`,`,ry=(e,t)=>e.toLocaleLowerCase()===t.toLocaleLowerCase(),iy=(e,t)=>e.find(e=>ry(e.label,t)),ay=({id:e,options:t=[],value:n,loading:r=!1,size:i=`default`,style:a,className:s,placeholder:c,disabled:l=!1,invalid:ee=!1,onValueChange:u,onCreate:d,onInputValueChange:f,onOpenChange:p,locale:{loading:m=`Loading...`,noMatches:te=`No matching tags`,addTag:h=`Add tag...`,createTag:ne=e=>`Create new tag '${e}'`,removeTag:g=e=>`Remove ${e}`}={},highlightMatch:_=!0,showTrigger:v=!0,startAdornment:y})=>{let b=dv.useId(),[x,S]=dv.useState(``),[C,w]=dv.useState(null),re=ou({sensitivity:`base`}),T=x.trim(),ie=T?t.filter(e=>re.contains(e.label,T)):t,E=d&&T&&!iy(t,T)?{value:ty,label:T}:null,D=aa({items:E?[...ie,E]:ie,itemToString:e=>e.label,itemToValue:e=>e.value}),O=e=>{S(e),w(null),f?.(e)},k=e=>{let r=[...n],i=[];for(let n of e){let e=n.trim(),a=e?iy(t,e):void 0,o=a?.value??(d&&e?e:null);o===null||r.some(e=>ry(e,o))||(a||i.push(e),r.push(o))}r.length!==n.length&&(i.forEach(e=>d?.(e)),u?.(r))},ae=e=>{u?.(n.filter(t=>t!==e))},oe=cg({id:e??b,collection:D,disabled:l,invalid:ee,multiple:!0,value:n,inputValue:x,highlightedValue:C,openOnClick:!0,loopFocus:!1,allowCustomValue:!0,selectionBehavior:`preserve`,onHighlightChange:e=>w(e.highlightedValue),onInputValueChange:e=>{if(!e.inputValue.includes(ny)){O(e.inputValue);return}let t=e.inputValue.split(ny),n=t.pop()??``;k(t),O(n.trimStart())},onValueChange:e=>{e.value.includes(ty)?k([T]):u?.(e.value),O(``)},onOpenChange:e=>{e.open||O(``),p?.(e.open)}}),A=e=>{e.key===`Enter`&&!C?(e.preventDefault(),k([x]),O(``)):e.key===`Backspace`&&!x&&n.length?ae(n[n.length-1]):e.key===`Escape`&&O(``)},se=e=>{let t=e.clipboardData.getData(`text`);t.includes(ny)&&(e.preventDefault(),k(`${x}${t}`.split(ny)),O(``))},j=e=>t.find(t=>t.value===e)?.label??e,ce=E?D.items.slice(0,-1):D.items,le=i===`small`?`small`:`medium`;return q.jsxs(G.RootProvider,{value:oe,className:(0,ey.default)(K.root,{[K.disabled]:l,[K.invalid]:ee},s),style:a,lazyMount:!0,unmountOnExit:!0,children:[q.jsxs(G.Control,{className:(0,ey.default)(K.control,K.multiple,i===`small`&&K.small,i===`large`&&K.large),children:[y&&q.jsx(`span`,{className:K.startAdornment,children:y}),q.jsxs(`div`,{className:K.tags,children:[n.map(e=>{let t=j(e);return q.jsx(so,{label:t,size:`small`,disabled:l,locale:{deleteAriaLabel:g(t)},onDelete:()=>ae(e)},e)}),q.jsx(G.Input,{className:K.input,placeholder:n.length?h:c??(d?`Search or create a tag`:`Search tags`),onKeyDown:A,onPaste:se})]}),v&&q.jsx(`div`,{className:K.iconContainer,children:q.jsx(G.Trigger,{className:K.trigger,"aria-label":`Toggle dropdown`,children:q.jsx(o,{icon:`keyboard_arrow_down`,size:le})})})]}),q.jsx(no,{children:q.jsx(G.Positioner,{className:K.positioner,children:q.jsxs(G.Content,{className:(0,ey.default)(K.content,K.multipleContent),children:[r&&q.jsx(`div`,{className:K.loading,children:m}),!r&&D.items.length===0&&q.jsx(`div`,{className:K.noMatches,children:te}),!r&&ce.length>0&&q.jsx(G.ItemGroup,{className:K.itemGroup,children:ce.map(e=>q.jsxs(G.Item,{item:e,className:K.item,children:[q.jsx(lv,{option:e,query:T,highlightMatch:_}),q.jsx(G.ItemIndicator,{className:K.itemIndicator,children:q.jsx(o,{icon:`check`,size:`small`,"aria-hidden":`true`})})]},e.value))}),!r&&E&&q.jsx(G.Item,{item:E,className:(0,ey.default)(K.item,K.createItem),children:q.jsx(G.ItemText,{className:K.itemText,children:ne(E.label)})})]})})})]})},ay.__docgenInfo={description:``,methods:[],displayName:`AutocompleteTags`,props:{options:{defaultValue:{value:`[]`,computed:!1},required:!1},loading:{defaultValue:{value:`false`,computed:!1},required:!1},size:{defaultValue:{value:`'default'`,computed:!1},required:!1},disabled:{defaultValue:{value:`false`,computed:!1},required:!1},invalid:{defaultValue:{value:`false`,computed:!1},required:!1},locale:{defaultValue:{value:`{}`,computed:!1},required:!1},highlightMatch:{defaultValue:{value:`true`,computed:!1},required:!1},showTrigger:{defaultValue:{value:`true`,computed:!1},required:!1}}}})))()}function sy(e){return e.label}function cy(e){return e.value}var ly,uy,dy,J,e2,Y;function t2(){return(t2=t((()=>{ly=i(),uy=r(),t1(),ta(),cu(),to(),dy=e(a(),1),ov(),s(),uv(),oy(),J=n(),e2=e=>{let t=ly.c(58),{id:n,options:r,loading:i,size:a,style:s,className:c,placeholder:l,disabled:ee,invalid:u,onValueChange:d,onInputValueChange:f,onOpenChange:p,locale:m,highlightMatch:te,showTrigger:h,startAdornment:ne}=e,g=r===void 0?[]:r,_=i!==void 0&&i,v=a===void 0?`default`:a,y=l===void 0?`Start typing to search...`:l,b=ee!==void 0&&ee,x=u!==void 0&&u,S;t[0]===m?S=t[1]:(S=m===void 0?{}:m,t[0]=m,t[1]=S);let{loading:C,noMatches:w}=S,re=C===void 0?`Loading...`:C,T=w===void 0?`No matches found`:w,ie=te===void 0||te,E=h===void 0||h,[D,O]=uy.useState(``),k;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(k={sensitivity:`base`},t[2]=k):k=t[2];let ae=ou(k),oe=D?g.filter(e=>ae.contains(e.label,D)):g,A=aa({items:oe,itemToString:sy,itemToValue:cy}),se;t[3]===f?se=t[4]:(se=e=>{O(e.inputValue),f?.(e.inputValue)},t[3]=f,t[4]=se);let j=se,ce;t[5]===d?ce=t[6]:(ce=e=>{let t=e.items[0];d?.(t?.value??``)},t[5]=d,t[6]=ce);let le=ce,ue;t[7]===p?ue=t[8]:(ue=e=>{p?.(e.open)},t[7]=p,t[8]=ue);let de=ue,et;t[9]!==c||t[10]!==b||t[11]!==x?(et=(0,dy.default)(K.root,{[K.disabled]:b,[K.invalid]:x},c),t[9]=c,t[10]=b,t[11]=x,t[12]=et):et=t[12];let tt=et,nt=G,rt=v===`small`&&K.small,M=v===`large`&&K.large,it,at,N,ot,st;t[13]!==rt||t[14]!==M?(it=(0,dy.default)(K.control,rt,M),t[13]=rt,t[14]=M,t[15]=it):it=t[15],t[16]===ne?at=t[17]:(at=ne&&J.jsx(`span`,{className:K.startAdornment,children:ne}),t[16]=ne,t[17]=at),t[18]===y?N=t[19]:(N=J.jsx(G.Input,{className:K.input,placeholder:y}),t[18]=y,t[19]=N),t[20]!==b||t[21]!==E||t[22]!==v?(ot=J.jsx(G.Context,{children:e=>J.jsxs(`div`,{className:K.iconContainer,children:[e.inputValue&&!b&&J.jsx(`button`,{type:`button`,className:K.clearButton,"aria-label":`Clear`,onClick:()=>{e.setValue([]),e.setInputValue(``)},children:J.jsx(o,{icon:`close`,size:v===`small`?`small`:`medium`})}),E&&J.jsx(G.Trigger,{className:K.trigger,"aria-label":`Toggle dropdown`,children:J.jsx(o,{icon:`keyboard_arrow_down`,size:v===`small`?`small`:`medium`})})]})}),t[20]=b,t[21]=E,t[22]=v,t[23]=ot):ot=t[23],t[24]!==it||t[25]!==at||t[26]!==N||t[27]!==ot?(st=J.jsxs(G.Control,{className:it,children:[at,N,ot]}),t[24]=it,t[25]=at,t[26]=N,t[27]=ot,t[28]=st):st=t[28];let ct=no,lt=G,ut=K,dt=G,en=K,P;t[29]!==_||t[30]!==re?(P=_&&J.jsx(`div`,{className:K.loading,children:re}),t[29]=_,t[30]=re,t[31]=P):P=t[31];let tn=!_&&A.items.length===0&&J.jsx(`div`,{className:K.noMatches,children:T}),nn=!_&&A.items.length>0&&J.jsx(G.ItemGroup,{className:K.itemGroup,children:A.items.map(e=>J.jsx(G.Item,{item:e,className:K.item,children:J.jsx(lv,{option:e,query:D,highlightMatch:ie})},e.value))}),F,rn,I,an;return t[32]!==dt.Content||t[33]!==en.content||t[34]!==P||t[35]!==tn||t[36]!==nn?(F=J.jsxs(dt.Content,{className:en.content,children:[P,tn,nn]}),t[32]=dt.Content,t[33]=en.content,t[34]=P,t[35]=tn,t[36]=nn,t[37]=F):F=t[37],t[38]!==lt.Positioner||t[39]!==ut.positioner||t[40]!==F?(rn=J.jsx(lt.Positioner,{className:ut.positioner,children:F}),t[38]=lt.Positioner,t[39]=ut.positioner,t[40]=F,t[41]=rn):rn=t[41],t[42]!==ct||t[43]!==rn?(I=J.jsx(ct,{children:rn}),t[42]=ct,t[43]=rn,t[44]=I):I=t[44],t[45]!==A||t[46]!==b||t[47]!==j||t[48]!==de||t[49]!==le||t[50]!==n||t[51]!==x||t[52]!==tt||t[53]!==s||t[54]!==nt.Root||t[55]!==st||t[56]!==I?(an=J.jsxs(nt.Root,{id:n,collection:A,className:tt,style:s,disabled:b,invalid:x,onInputValueChange:j,onValueChange:le,onOpenChange:de,closeOnSelect:!0,lazyMount:!0,unmountOnExit:!0,children:[st,I]}),t[45]=A,t[46]=b,t[47]=j,t[48]=de,t[49]=le,t[50]=n,t[51]=x,t[52]=tt,t[53]=s,t[54]=nt.Root,t[55]=st,t[56]=I,t[57]=an):an=t[57],an},Y=e=>{let t=ly.c(2),n;return t[0]===e?n=t[1]:(n=e.multiple?J.jsx(ay,{...e}):J.jsx(e2,{...e}),t[0]=e,t[1]=n),n},Y.displayName=`DsAutocomplete`,Y.__docgenInfo={description:``,methods:[],displayName:`DsAutocomplete`,props:{id:{required:!1,tsType:{name:`string`},description:`Unique identifier for the autocomplete component`},options:{required:!1,tsType:{name:`Array`,elements:[{name:`DsAutocompleteOption`}],raw:`DsAutocompleteOption[]`},description:`Options to display in the dropdown.
For async/server-driven search, update this prop with fetched results.`},loading:{required:!1,tsType:{name:`boolean`},description:`Whether the autocomplete is in a loading state.
When true, a loading message is shown in the dropdown.`},size:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof autocompleteSizes)[number]`},description:`The size of the autocomplete control
@default 'default'`},style:{required:!1,tsType:{name:`ReactCSSProperties`,raw:`React.CSSProperties`},description:`Additional styles to apply to the component`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},placeholder:{required:!1,tsType:{name:`string`},description:"Placeholder text to display when input is empty.\nIn `multiple` mode it shows only while no tags are selected."},disabled:{required:!1,tsType:{name:`boolean`},description:`Whether the autocomplete is disabled`},invalid:{required:!1,tsType:{name:`boolean`},description:`Whether the autocomplete is in an invalid state`},locale:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
	/**
	 * Message to display while results are loading
	 * @default 'Loading...'
	 */
	loading?: string;
	/**
	 * Message to display when no options match the input
	 * @default 'No matches found', or 'No matching tags' in \`multiple\` mode
	 */
	noMatches?: string;
	/**
	 * Input placeholder in \`multiple\` mode once at least one tag is selected
	 * @default 'Add tag...'
	 */
	addTag?: string;
	/**
	 * Label of the row that creates a new tag from the typed text (\`multiple\` mode with \`onCreate\`)
	 * @default (inputValue) => \`Create new tag '\${inputValue}'\`
	 */
	createTag?: (inputValue: string) => string;
	/**
	 * Accessible name of a tag's remove button in \`multiple\` mode
	 * @default (label) => \`Remove \${label}\`
	 */
	removeTag?: (label: string) => string;
}`,signature:{properties:[{key:`loading`,value:{name:`string`,required:!1},description:`Message to display while results are loading
@default 'Loading...'`},{key:`noMatches`,value:{name:`string`,required:!1},description:"Message to display when no options match the input\n@default 'No matches found', or 'No matching tags' in `multiple` mode"},{key:`addTag`,value:{name:`string`,required:!1},description:"Input placeholder in `multiple` mode once at least one tag is selected\n@default 'Add tag...'"},{key:`createTag`,value:{name:`signature`,type:`function`,raw:`(inputValue: string) => string`,signature:{arguments:[{type:{name:`string`},name:`inputValue`}],return:{name:`string`}},required:!1},description:"Label of the row that creates a new tag from the typed text (`multiple` mode with `onCreate`)\n@default (inputValue) => `Create new tag '${inputValue}'`"},{key:`removeTag`,value:{name:`signature`,type:`function`,raw:`(label: string) => string`,signature:{arguments:[{type:{name:`string`},name:`label`}],return:{name:`string`}},required:!1},description:"Accessible name of a tag's remove button in `multiple` mode\n@default (label) => `Remove ${label}`"}]}},description:`Locale strings for the autocomplete component`},highlightMatch:{required:!1,tsType:{name:`boolean`},description:`Whether to highlight the matching text in the dropdown options
@default true`},showTrigger:{required:!1,tsType:{name:`boolean`},description:`Whether to show the dropdown trigger (arrow) button.
If false, the dropdown will only open on typing.
@default true`},startAdornment:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Content to display at the start of the input (e.g., a search icon).`},onInputValueChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Event handler called when the input value changes (on every keystroke)`},onOpenChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Event handler called when the dropdown opens or closes`}}}})))()}var n2;function r2(){return(r2=t((()=>{n2=[`small`,`default`,`large`]})))()}var i2,a2;function o2(){return(o2=t((()=>{i2=`_field_1f04r_1`,a2={field:i2}})))()}var X,Z,s2,c2,l2,u2,Q,d2,e4,t4,n4,r4,i4,a4,o4,s4,$,c4,l4,u4;function d4(){return(d4=t((()=>{X=r(),c(),s(),oo(),io(),ro(),t2(),r2(),o2(),Z=n(),s2={title:`Components/Autocomplete`,component:Y,parameters:{layout:`centered`},decorators:[e=>Z.jsx(`div`,{className:a2.field,children:Z.jsx(e,{})})],argTypes:{options:{control:`object`},size:{control:`select`,options:n2},placeholder:{control:`text`},highlightMatch:{control:`boolean`},showTrigger:{control:`boolean`},loading:{control:`boolean`},disabled:{control:`boolean`},invalid:{control:`boolean`},locale:{control:`object`},startAdornment:{control:!1},multiple:{control:!1},value:{control:!1},onValueChange:{action:`valueChange`},onInputValueChange:{action:`inputValueChange`},onOpenChange:{action:`openChange`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},c2={args:{placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},l2={render:()=>Z.jsx(Y,{showTrigger:!1,placeholder:`Start typing to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},u2={args:{showTrigger:!1,startAdornment:Z.jsx(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries...`,options:[{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]}},Q={args:{placeholder:`Select a fruit...`,options:[{value:`apple`,label:`Apple`,icon:`nutrition`},{value:`banana`,label:`Banana`,icon:`nutrition`},{value:`cherry`,label:`Cherry`,icon:`nutrition`}]}},d2={render:()=>Z.jsx(Y,{highlightMatch:!1,placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},e4={args:{loading:!0,placeholder:`Loading options...`,options:[]}},t4={args:{disabled:!0,placeholder:`Disabled autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},n4={args:{invalid:!0,placeholder:`Invalid autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},r4={args:{locale:{loading:`Fetching...`,noMatches:`No matching options found`},placeholder:`Search or type...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},i4={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=X.useState([]),[r,i]=X.useState(!1),a=async e=>{e?(i(!0),await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}].filter(t=>t.label.toLowerCase().includes(e.toLowerCase()))),i(!1)):n([])};return Z.jsx(Y,{...e,options:t,loading:r,onInputValueChange:a,showTrigger:!1,startAdornment:Z.jsx(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries (async)...`,locale:{noMatches:`No results found`}})}},a4={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=X.useState([]),[r,i]=X.useState(!0);return X.useEffect(()=>{(async()=>{await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]),i(!1)})()},[]),Z.jsx(Y,{...e,options:t,loading:r,placeholder:`Select a country...`})}},o4={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=X.useState([{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`},{value:`compliance`,label:`Compliance`},{value:`nightly`,label:`Nightly`}]),[n,r]=X.useState([`production`,`security`]);return Z.jsx(Y,{multiple:!0,options:e,value:n,onValueChange:r,onCreate:e=>t(t=>[...t,{value:e,label:e}])})}},s4={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=X.useState([]);return Z.jsx(Y,{multiple:!0,options:[{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`}],value:e,onValueChange:t})}},$={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=X.useState(!1);return Z.jsxs(Z.Fragment,{children:[Z.jsx(l,{onClick:()=>n(!0),children:`Assign owner`}),Z.jsxs(ao,{open:t,onOpenChange:n,columns:4,children:[Z.jsxs(ao.Header,{children:[Z.jsx(ao.Title,{children:`Assign owner`}),Z.jsx(ao.CloseTrigger,{})]}),Z.jsx(ao.Body,{children:Z.jsx(Y,{...e,placeholder:`Search team members...`,options:[{value:`alice`,label:`Alice Cohen`},{value:`bob`,label:`Bob Levi`},{value:`carol`,label:`Carol Smith`}]})})]})]})}},c4={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return Z.jsxs(R,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Large`}),Z.jsx(Y,{options:e,size:`large`,placeholder:`Large autocomplete`})]}),Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Default`}),Z.jsx(Y,{options:e,size:`default`,placeholder:`Default autocomplete`})]}),Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Small`}),Z.jsx(Y,{options:e,size:`small`,placeholder:`Small autocomplete`})]}),n2.map(t=>Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsxs(L,{variant:`body-xs-reg`,color:`secondary`,children:[`Tags, `,t]}),Z.jsx(Y,{multiple:!0,size:t,options:e,value:[`apple`,`banana`]})]},t))]})}},l4={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return Z.jsxs(R,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Disabled`}),Z.jsx(Y,{options:e,disabled:!0,placeholder:`Disabled autocomplete`})]}),Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Invalid`}),Z.jsx(Y,{options:e,invalid:!0,placeholder:`Invalid autocomplete`})]}),Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Tags`}),Z.jsx(Y,{multiple:!0,options:e,value:[`apple`,`banana`,`cherry`]})]}),Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, disabled`}),Z.jsx(Y,{multiple:!0,options:e,value:[`apple`,`banana`],disabled:!0})]}),Z.jsxs(R,{direction:`column`,gap:`var(--2xs)`,children:[Z.jsx(L,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, invalid`}),Z.jsx(Y,{multiple:!0,options:e,value:[`apple`],invalid:!0})]})]})}},u4=[`Default`,`SearchMode`,`WithStartAdornment`,`WithOptionIcons`,`WithoutHighlight`,`Loading`,`Disabled`,`Invalid`,`Localized`,`AsyncSearch`,`AsyncOptions`,`Tags`,`TagsSelectOnly`,`InsideModal`,`Sizes`,`States`],c2.parameters={...c2.parameters,docs:{...c2.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Select or type to search...',
    options: [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana'
    }, {
      value: 'cherry',
      label: 'Cherry'
    }]
  }
}`,...c2.parameters?.docs?.source},description:{story:`The default autocomplete opens its dropdown from the trigger arrow or by typing,
and highlights the matching text while the list is filtered. Reach for this when the
user should be able to both browse the full list and search within it.`,...c2.parameters?.docs?.description}}},l2.parameters={...l2.parameters,docs:{...l2.parameters?.docs,source:{originalSource:`{
  render: () => <DsAutocomplete showTrigger={false} placeholder="Start typing to search..." options={[{
    value: 'apple',
    label: 'Apple'
  }, {
    value: 'banana',
    label: 'Banana'
  }, {
    value: 'cherry',
    label: 'Cherry'
  }]} />
}`,...l2.parameters?.docs?.source},description:{story:`Search mode hides the trigger arrow so the list only opens while typing. Use it for
search-style inputs where a persistent dropdown affordance would imply a short, fixed list.`,...l2.parameters?.docs?.description}}},u2.parameters={...u2.parameters,docs:{...u2.parameters?.docs,source:{originalSource:`{
  args: {
    showTrigger: false,
    startAdornment: <DsIcon icon="search" size="medium" aria-label="search icon" />,
    placeholder: 'Search countries...',
    options: [{
      value: 'us',
      label: 'United States'
    }, {
      value: 'uk',
      label: 'United Kingdom'
    }, {
      value: 'ca',
      label: 'Canada'
    }]
  }
}`,...u2.parameters?.docs?.source},description:{story:"A `startAdornment` renders content before the input — most often a search icon — to\nreinforce the search intent without adding a separate label.",...u2.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Select a fruit...',
    options: [{
      value: 'apple',
      label: 'Apple',
      icon: 'nutrition'
    }, {
      value: 'banana',
      label: 'Banana',
      icon: 'nutrition'
    }, {
      value: 'cherry',
      label: 'Cherry',
      icon: 'nutrition'
    }]
  }
}`,...Q.parameters?.docs?.source},description:{story:"Each option can carry an `icon` that renders alongside its label, useful for giving\noptions a recognizable visual anchor.",...Q.parameters?.docs?.description}}},d2.parameters={...d2.parameters,docs:{...d2.parameters?.docs,source:{originalSource:`{
  render: () => <DsAutocomplete highlightMatch={false} placeholder="Select or type to search..." options={[{
    value: 'apple',
    label: 'Apple'
  }, {
    value: 'banana',
    label: 'Banana'
  }, {
    value: 'cherry',
    label: 'Cherry'
  }]} />
}`,...d2.parameters?.docs?.source},description:{story:"Disable match highlighting when the emphasized `mark` styling would compete with the\noption content, or when matches are handled server-side and no local query is available.",...d2.parameters?.docs?.description}}},e4.parameters={...e4.parameters,docs:{...e4.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    placeholder: 'Loading options...',
    options: []
  }
}`,...e4.parameters?.docs?.source},description:{story:"While `loading` is true a loading message replaces the option list, signalling that\nresults are being fetched. Pair it with server-driven `options` (see AsyncSearch).",...e4.parameters?.docs?.description}}},t4.parameters={...t4.parameters,docs:{...t4.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Disabled autocomplete',
    options: [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana'
    }, {
      value: 'cherry',
      label: 'Cherry'
    }]
  }
}`,...t4.parameters?.docs?.source},description:{story:`The disabled state blocks all interaction and dims the control. Use it when the field
depends on another selection that has not been made yet.`,...t4.parameters?.docs?.description}}},n4.parameters={...n4.parameters,docs:{...n4.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    placeholder: 'Invalid autocomplete',
    options: [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana'
    }, {
      value: 'cherry',
      label: 'Cherry'
    }]
  }
}`,...n4.parameters?.docs?.source},description:{story:`The invalid state applies an error border for use with external validation — the input
stays focusable so the user can correct their entry.`,...n4.parameters?.docs?.description}}},r4.parameters={...r4.parameters,docs:{...r4.parameters?.docs,source:{originalSource:`{
  args: {
    locale: {
      loading: 'Fetching...',
      noMatches: 'No matching options found'
    },
    placeholder: 'Search or type...',
    options: [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana'
    }, {
      value: 'cherry',
      label: 'Cherry'
    }]
  }
}`,...r4.parameters?.docs?.source},description:{story:"The `locale` prop overrides the loading and empty-state messages so the component can be\ntranslated. Only the strings passed are overridden; omitted keys keep their defaults.",...r4.parameters?.docs?.description}}},i4.parameters={...i4.parameters,docs:{...i4.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: args => {
    const [options, setOptions] = useState<DsAutocompleteOption[]>([]);
    const [loading, setLoading] = useState(false);
    const handleInputValueChange = async (value: string) => {
      if (!value) {
        setOptions([]);
        return;
      }
      setLoading(true);
      const countries: DsAutocompleteOption[] = [{
        value: 'us',
        label: 'United States'
      }, {
        value: 'uk',
        label: 'United Kingdom'
      }, {
        value: 'ca',
        label: 'Canada'
      }];
      await new Promise(resolve => setTimeout(resolve, 150));
      setOptions(countries.filter(c => c.label.toLowerCase().includes(value.toLowerCase())));
      setLoading(false);
    };
    return <DsAutocomplete {...args} options={options} loading={loading} onInputValueChange={handleInputValueChange} showTrigger={false} startAdornment={<DsIcon icon="search" size="medium" aria-label="search icon" />} placeholder="Search countries (async)..." locale={{
      noMatches: 'No results found'
    }} />;
  }
}`,...i4.parameters?.docs?.source},description:{story:"For server-driven search, keep the fetched results in local state and feed them back via\n`options` while toggling `loading`. This is the recommended pattern for large or remote\ndatasets that should not be filtered on the client.",...i4.parameters?.docs?.description}}},a4.parameters={...a4.parameters,docs:{...a4.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: args => {
    const [options, setOptions] = useState<DsAutocompleteOption[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
      const load = async () => {
        await new Promise(resolve => setTimeout(resolve, 150));
        setOptions([{
          value: 'us',
          label: 'United States'
        }, {
          value: 'uk',
          label: 'United Kingdom'
        }, {
          value: 'ca',
          label: 'Canada'
        }]);
        setLoading(false);
      };
      void load();
    }, []);
    return <DsAutocomplete {...args} options={options} loading={loading} placeholder="Select a country..." />;
  }
}`,...a4.parameters?.docs?.source},description:{story:"When the full option set is fetched once on mount, start in a `loading` state and swap in\nthe results when the request resolves. After that the component filters locally.",...a4.parameters?.docs?.description}}},o4.parameters={...o4.parameters,docs:{...o4.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const [options, setOptions] = useState<DsAutocompleteOption[]>([{
      value: 'production',
      label: 'Production'
    }, {
      value: 'staging',
      label: 'Staging'
    }, {
      value: 'security',
      label: 'Security'
    }, {
      value: 'compliance',
      label: 'Compliance'
    }, {
      value: 'nightly',
      label: 'Nightly'
    }]);
    const [value, setValue] = useState<string[]>(['production', 'security']);
    return <DsAutocomplete multiple options={options} value={value} onValueChange={setValue} onCreate={name => setOptions(current => [...current, {
      value: name,
      label: name
    }])} />;
  }
}`,...o4.parameters?.docs?.source},description:{story:'Tags mode (`multiple`) collects several values as removable tags inside the field. Picking\nan option toggles it and keeps the list open. Pass `onCreate` to let users add tags that are\nnot in the list yet: type a name and press Enter or a comma, pick the "Create new tag" row, or\npaste a comma-separated list. Append created names to `options` so they stay selectable.',...o4.parameters?.docs?.description}}},s4.parameters={...s4.parameters,docs:{...s4.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<string[]>([]);
    return <DsAutocomplete multiple options={[{
      value: 'production',
      label: 'Production'
    }, {
      value: 'staging',
      label: 'Staging'
    }, {
      value: 'security',
      label: 'Security'
    }]} value={value} onValueChange={setValue} />;
  }
}`,...s4.parameters?.docs?.source},description:{story:"Without `onCreate`, tags mode only allows picking existing options. Use it where a value must\nalready exist elsewhere, such as filtering by tags that are defined on other records.",...s4.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: args => {
    const [open, setOpen] = useState(false);
    return <>
                <DsButtonV3 onClick={() => setOpen(true)}>Assign owner</DsButtonV3>
                <DsModal open={open} onOpenChange={setOpen} columns={4}>
                    <DsModal.Header>
                        <DsModal.Title>Assign owner</DsModal.Title>
                        <DsModal.CloseTrigger />
                    </DsModal.Header>
                    <DsModal.Body>
                        <DsAutocomplete {...args} placeholder="Search team members..." options={[{
            value: 'alice',
            label: 'Alice Cohen'
          }, {
            value: 'bob',
            label: 'Bob Levi'
          }, {
            value: 'carol',
            label: 'Carol Smith'
          }]} />
                    </DsModal.Body>
                </DsModal>
            </>;
  }
}`,...$.parameters?.docs?.source},description:{story:"DsAutocomplete can be placed inside a DsModal (or DsDialog). The dropdown opens over the\nmodal content, and its options stay exposed to assistive technology as a `listbox` of\n`option`s, so screen reader users can pick a value without any extra wiring.",...$.parameters?.docs?.description}}},c4.parameters={...c4.parameters,docs:{...c4.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => {
    const options: DsAutocompleteOption[] = [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana'
    }, {
      value: 'cherry',
      label: 'Cherry'
    }];
    return <DsStack direction="column" gap="var(--standard)" width="320px">
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Large
                    </DsTypography>
                    <DsAutocomplete options={options} size="large" placeholder="Large autocomplete" />
                </DsStack>
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Default
                    </DsTypography>
                    <DsAutocomplete options={options} size="default" placeholder="Default autocomplete" />
                </DsStack>
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Small
                    </DsTypography>
                    <DsAutocomplete options={options} size="small" placeholder="Small autocomplete" />
                </DsStack>
                {autocompleteSizes.map(size => <DsStack key={size} direction="column" gap="var(--2xs)">
                        <DsTypography variant="body-xs-reg" color="secondary">
                            Tags, {size}
                        </DsTypography>
                        <DsAutocomplete multiple size={size} options={options} value={['apple', 'banana']} />
                    </DsStack>)}
            </DsStack>;
  }
}`,...c4.parameters?.docs?.source}}},l4.parameters={...l4.parameters,docs:{...l4.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => {
    const options: DsAutocompleteOption[] = [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana'
    }, {
      value: 'cherry',
      label: 'Cherry'
    }];
    return <DsStack direction="column" gap="var(--standard)" width="320px">
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Disabled
                    </DsTypography>
                    <DsAutocomplete options={options} disabled placeholder="Disabled autocomplete" />
                </DsStack>
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Invalid
                    </DsTypography>
                    <DsAutocomplete options={options} invalid placeholder="Invalid autocomplete" />
                </DsStack>
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Tags
                    </DsTypography>
                    <DsAutocomplete multiple options={options} value={['apple', 'banana', 'cherry']} />
                </DsStack>
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Tags, disabled
                    </DsTypography>
                    <DsAutocomplete multiple options={options} value={['apple', 'banana']} disabled />
                </DsStack>
                <DsStack direction="column" gap="var(--2xs)">
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Tags, invalid
                    </DsTypography>
                    <DsAutocomplete multiple options={options} value={['apple']} invalid />
                </DsStack>
            </DsStack>;
  }
}`,...l4.parameters?.docs?.source},description:{story:`Visual comparison of the disabled, invalid and tags states side by side. Reference only —
behavior for each state is covered by the individual stories and browser tests.`,...l4.parameters?.docs?.description}}}})))()}d4();export{a4 as AsyncOptions,i4 as AsyncSearch,c2 as Default,t4 as Disabled,$ as InsideModal,n4 as Invalid,e4 as Loading,r4 as Localized,l2 as SearchMode,c4 as Sizes,l4 as States,o4 as Tags,s4 as TagsSelectOnly,Q as WithOptionIcons,u2 as WithStartAdornment,d2 as WithoutHighlight,u4 as __namedExportsOrder,s2 as default};