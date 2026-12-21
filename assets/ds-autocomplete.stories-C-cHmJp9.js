import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-DRx4xi-w.js";import{t as r}from"./react-D_lY8FQD.js";import{n as i,t as a}from"./classnames-D2X9qOfg.js";import{n as o,t as s}from"./ds-icon-AbCY7UW1.js";import{D as c,E as l,J as ee,M as u,N as d,Q as te,R as f,St as p,U as ne,_ as m,a as h,at as re,b as g,c as _,d as v,f as y,ft as b,i as x,it as ie,l as S,m as C,n as w,o as T,p as E,pt as D,r as O,rt as k,s as ae,st as oe,t as A,u as j,v as se,x as ce,xt as le,y as M}from"./runtime-C4vsVDKy.js";import{C as ue,F as N,L as de,P as et,c as tt,i as nt,n as rt,o as it,r as P,t as at,x as ot}from"./use-environment-context-BitKNWqs.js";import{H as st,R as ct,_ as lt,a as F,b as ut,c as dt,d as en,f as tn,g as nn,i as I,l as L,o as rn,s as an,u as on,v as sn,y as cn}from"./ds-tooltip-BE5LDsaI.js";import{n as ln,t as un}from"./caret-CZ7XIk7M.js";import{r as dn,t as er}from"./dismissable-layer-DeGkFg6J.js";import{a as tr,n as nr,r as rr,t as ir}from"./raf-D0566zoV.js";import{n as ar,r as or}from"./mutation-observer-D3o2BcPP.js";import{n as sr,r as cr,t as lr}from"./navigate-DuqvHqA8.js";import{n as ur,t as dr}from"./rendered-parts-B9gHd3pw.js";import{n as ei,t as ti}from"./scroll-86IhNzCn.js";import{n as ni,t as ri}from"./equal-C5miH3d3.js";import{i as ii,o as ai,r as oi,s as si}from"./use-event-CCWlwvRB.js";import{c as ci,i as li,n as ui,o as di,r as ea,s as ta,t as na}from"./list-collection-BX23k21m.js";import{n as ra,t as ia}from"./dist-fa58YtUI.js";import{t as aa}from"./cache-DTzaR0_O.js";import{n as oa,t as sa}from"./use-field-context-CixsJGge.js";import{n as ca,t as la}from"./highlight-3CkTOg0r.js";import{n as ua,t as da}from"./portal-BePj9UO_.js";import{n as R,t as eo}from"./ds-typography-B9gYguUY.js";import{n as to,t as no}from"./ds-button-v3-DMq_bHGz.js";import{n as ro,t as z}from"./ds-stack-BCDP-jvH.js";import{t as io}from"./ds-modal-BQ1jKM1F.js";import{t as ao}from"./ds-modal-nTWaegJm.js";import{t as oo}from"./ds-tag-DaBvto1T.js";import{t as so}from"./ds-tag-DD9sieh9.js";var co,B;function lo(){return(lo=t((()=>{p(),co=le(`combobox`).parts(`root`,`clearTrigger`,`content`,`control`,`input`,`item`,`itemGroup`,`itemGroupLabel`,`itemIndicator`,`itemText`,`label`,`list`,`positioner`,`trigger`),B=co.build()})))()}var uo;function es(){return(es=t((()=>{ci(),uo=e=>new ta(e),uo.empty=()=>new ta({items:[]})})))()}var ts,ns,rs,is,as,os,ss,cs,ls,us,ds,ec,V,tc,nc,rc,ic,ac,oc,sc,cc,lc;function uc(){return(uc=t((()=>{ct(),un(),ts=e=>e.ids?.root??`combobox:${e.id}`,ns=e=>e.ids?.label??`combobox:${e.id}:label`,rs=e=>e.ids?.control??`combobox:${e.id}:control`,is=e=>e.ids?.input??`combobox:${e.id}:input`,as=e=>e.ids?.content??`combobox:${e.id}:content`,os=e=>e.ids?.positioner??`combobox:${e.id}:popper`,ss=e=>e.ids?.trigger??`combobox:${e.id}:toggle-btn`,cs=e=>e.ids?.clearTrigger??`combobox:${e.id}:clear-btn`,ls=(e,t)=>e.ids?.itemGroup?.(t)??`combobox:${e.id}:optgroup:${t}`,us=(e,t)=>e.ids?.itemGroupLabel?.(t)??`combobox:${e.id}:optgroup-label:${t}`,ds=(e,t)=>e.ids?.item?.(t)??`combobox:${e.id}:option:${t}`,ec=e=>e.getById(ts(e)),V=e=>e.getById(as(e)),tc=e=>e.getById(is(e)),nc=e=>e.getById(os(e)),rc=e=>e.getById(rs(e)),ic=e=>e.getById(ss(e)),ac=e=>e.getById(cs(e)),oc=(e,t)=>{if(t==null)return null;let n=`[role=option][data-value="${CSS.escape(t)}"]`;return st(V(e),n)},sc=e=>{let t=tc(e);e.isActiveElement(t)||t?.focus({preventScroll:!0}),ln(t)},cc=e=>{let t=ic(e);e.isActiveElement(t)||t?.focus({preventScroll:!0})},lc=e=>e.getById(ns(e))})))()}var dc;function el(){return(el=t((()=>{dc={triggerLabel:`Toggle suggestions`,clearTriggerLabel:`Clear value`,resultsCount:e=>e===1?`1 result`:`${e} results`,noResults:`No results`,loading:`Loading results`,highlightedItem:({label:e,selected:t})=>t?`${e}, selected`:e}})))()}function tl(e,t){let{context:n,prop:r,state:i,send:a,scope:o,computed:s}=e,l=n.get(`rendered`),ee=c(dc,r(`translations`)),u=r(`collection`),d=!!r(`disabled`),f=s(`isInteractive`),p=!!r(`invalid`),ne=!!r(`required`),m=!!r(`readOnly`),h=i.hasTag(`open`),g=!!r(`loading`),_=i.hasTag(`focused`),v=r(`composite`),y=n.get(`highlightedValue`),b=n.get(`currentPlacement`),x=b?ut(b):void 0,S=nn({...r(`positioning`),placement:b});function C(e){let t=u.getItemDisabled(e.item),r=u.getItemValue(e.item);return ce(r,()=>`[zag-js] No value found for item ${JSON.stringify(e.item)}`),{value:r,disabled:!!(d||t),highlighted:y===r,selected:n.get(`value`).includes(r)}}return{focused:_,open:h,loading:g,inputValue:n.get(`inputValue`),highlightedValue:y,highlightedItem:n.get(`highlightedItem`),value:n.get(`value`),valueAsString:s(`valueAsString`),hasSelectedItems:s(`hasSelectedItems`),selectedItems:s(`selectedItems`),collection:r(`collection`),multiple:!!r(`multiple`),disabled:!!d,syncSelectedItems(){a({type:`SELECTED_ITEMS.SYNC`})},reposition(e={}){a({type:`POSITIONING.SET`,options:e})},setHighlightValue(e){a({type:`HIGHLIGHTED_VALUE.SET`,value:e})},clearHighlightValue(){a({type:`HIGHLIGHTED_VALUE.CLEAR`})},selectValue(e){a({type:`ITEM.SELECT`,value:e})},setValue(e){a({type:`VALUE.SET`,value:e})},setInputValue(e,t=`script`){a({type:`INPUT_VALUE.SET`,value:e,src:t})},clearValue(e){a(e==null?{type:`VALUE.CLEAR`}:{type:`ITEM.CLEAR`,value:e})},focus(){tc(o)?.focus()},setOpen(e,t=`script`){a({type:e?`OPEN`:`CLOSE`,src:t,replaces:`open`})},getRootProps(){return t.element({...B.root.attrs,dir:r(`dir`),id:ts(o),"data-invalid":N(p),"data-readonly":N(m)})},getLabelProps(){return t.label({...B.label.attrs,dir:r(`dir`),htmlFor:is(o),id:ns(o),"data-readonly":N(m),"data-disabled":N(d),"data-invalid":N(p),"data-required":N(ne),"data-focus":N(_),onClick(e){v||(e.preventDefault(),ic(o)?.focus({preventScroll:!0}))}})},getControlProps(){return t.element({...B.control.attrs,dir:r(`dir`),id:rs(o),"data-state":h?`open`:`closed`,"data-focus":N(_),"data-disabled":N(d),"data-invalid":N(p)})},getPositionerProps(){return t.element({...B.positioner.attrs,dir:r(`dir`),id:os(o),style:S.floating})},getInputProps(){return t.input({...B.input.attrs,dir:r(`dir`),"aria-invalid":et(p),"data-invalid":N(p),"data-autofocus":N(r(`autoFocus`)),name:r(`name`),form:r(`form`),disabled:d,required:r(`required`),autoComplete:`off`,autoCorrect:`off`,autoCapitalize:`none`,spellCheck:`false`,readOnly:m,placeholder:r(`placeholder`),id:is(o),type:`text`,role:`combobox`,defaultValue:n.get(`inputValue`),"aria-autocomplete":s(`autoComplete`)?`both`:`list`,"aria-controls":as(o),"aria-expanded":h,"data-state":h?`open`:`closed`,"aria-activedescendant":y?ds(o,y):void 0,onClick(e){e.defaultPrevented||r(`openOnClick`)&&f&&a({type:`INPUT.CLICK`,src:`input-click`})},onFocus(){d||a({type:`INPUT.FOCUS`})},onBlur(){d||a({type:`INPUT.BLUR`})},onChange(e){a({type:`INPUT.CHANGE`,value:e.currentTarget.value,src:`input-change`})},onKeyDown(e){if(e.defaultPrevented||!f||ie(e)||(e.ctrlKey||e.shiftKey)&&e.key!==`Enter`)return;let t=r(`openOnKeyPress`),n=e.ctrlKey||e.metaKey||e.shiftKey;(0,{ArrowDown(e){(t||h)&&(a({type:e.altKey?`OPEN`:`INPUT.ARROW_DOWN`,keypress:!0,src:`arrow-key`}),e.preventDefault())},ArrowUp(){(t||h)&&(a({type:e.altKey?`CLOSE`:`INPUT.ARROW_UP`,keypress:!0,src:`arrow-key`}),e.preventDefault())},Home(e){n||(a({type:`INPUT.HOME`,keypress:!0}),h&&e.preventDefault())},End(e){n||(a({type:`INPUT.END`,keypress:!0}),h&&e.preventDefault())},Enter(e){a({type:`INPUT.ENTER`,keypress:!0,src:`item-select`,modifiers:sr(e)});let t=y!=null,n=r(`alwaysSubmitOnEnter`),i=s(`isCustomValue`)&&!r(`allowCustomValue`);if(h&&!n&&(t||i)&&e.preventDefault(),y==null)return;let c=oc(o,y);ue(c)&&r(`navigate`)?.({value:y,node:c,href:c.href,modifiers:sr(e)})},Escape(){a({type:`INPUT.ESCAPE`,keypress:!0,src:`escape-key`}),e.preventDefault()}}[te(e,{dir:r(`dir`)})])?.(e)}})},getTriggerProps(e={}){return t.button({...B.trigger.attrs,dir:r(`dir`),id:ss(o),"aria-haspopup":v?`listbox`:`dialog`,type:`button`,tabIndex:e.focusable?void 0:-1,"aria-label":ee.triggerLabel,"aria-expanded":h,"data-state":h?`open`:`closed`,"aria-controls":h?as(o):void 0,disabled:d,"data-invalid":N(p),"data-focusable":N(e.focusable),"data-readonly":N(m),"data-disabled":N(d),onFocus(){e.focusable&&a({type:`INPUT.FOCUS`,src:`trigger`})},onClick(e){e.defaultPrevented||f&&oe(e)&&a({type:`TRIGGER.CLICK`,src:`trigger-click`})},onPointerDown(e){f&&e.pointerType!==`touch`&&oe(e)&&(e.preventDefault(),queueMicrotask(()=>{sc(o)}))},onKeyDown(e){if(e.defaultPrevented||v)return;let t={ArrowDown(){a({type:`INPUT.ARROW_DOWN`,src:`arrow-key`})},ArrowUp(){a({type:`INPUT.ARROW_UP`,src:`arrow-key`})}}[te(e,{dir:r(`dir`)})];t&&(t(e),e.preventDefault())}})},getContentProps(){return t.element({...B.content.attrs,dir:r(`dir`),id:as(o),role:v?`listbox`:`dialog`,tabIndex:-1,hidden:!h,"data-state":h?`open`:`closed`,"data-placement":b,"data-side":x,"aria-labelledby":l.label?ns(o):void 0,"aria-multiselectable":r(`multiple`)&&v?!0:void 0,"aria-busy":v?et(g):void 0,"data-empty":N(u.size===0),"data-loading":N(g),onPointerDown(e){oe(e)&&e.preventDefault()}})},getListProps(){return t.element({...B.list.attrs,role:v?void 0:`listbox`,"data-empty":N(u.size===0),"aria-labelledby":l.label?ns(o):void 0,"aria-multiselectable":r(`multiple`)&&!v?!0:void 0,"aria-busy":v?void 0:et(g),"data-loading":N(g)})},getClearTriggerProps(){return t.button({...B.clearTrigger.attrs,dir:r(`dir`),id:cs(o),type:`button`,tabIndex:-1,disabled:d,"data-invalid":N(p),"aria-label":ee.clearTriggerLabel,"aria-controls":is(o),hidden:!n.get(`value`).length,onPointerDown(e){oe(e)&&e.preventDefault()},onClick(e){e.defaultPrevented||f&&a({type:`VALUE.CLEAR`,src:`clear-trigger`})}})},getItemState:C,getItemProps(e){let n=C(e),i=n.value;return t.element({...B.item.attrs,dir:r(`dir`),id:ds(o,i),role:`option`,tabIndex:-1,"data-highlighted":N(n.highlighted),"data-state":n.selected?`checked`:`unchecked`,"aria-selected":n.selected,"aria-disabled":et(n.disabled),"data-disabled":N(n.disabled),"data-value":n.value,onPointerMove(){n.disabled||oi()===`pointer`&&(n.highlighted||a({type:`ITEM.POINTER_MOVE`,value:i}))},onPointerLeave(){e.persistFocus||n.disabled||oi()===`pointer`&&a({type:`ITEM.POINTER_LEAVE`,value:i})},onClick(e){re(e)||n.disabled||a({type:`ITEM.CLICK`,src:`item-select`,value:i,modifiers:sr(e)})}})},getItemTextProps(e){let n=C(e);return t.element({...B.itemText.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,"data-disabled":N(n.disabled),"data-highlighted":N(n.highlighted)})},getItemIndicatorProps(e){let n=C(e);return t.element({"aria-hidden":!0,...B.itemIndicator.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,hidden:!n.selected})},getItemGroupProps(e){let{id:n}=e;return t.element({...B.itemGroup.attrs,dir:r(`dir`),id:ls(o,n),"aria-labelledby":us(o,n),"data-empty":N(u.size===0),role:`group`})},getItemGroupLabelProps(e){let{htmlFor:n}=e;return t.element({...B.itemGroupLabel.attrs,dir:r(`dir`),id:us(o,n),role:`presentation`})}}}function nl(){return(nl=t((()=>{de(),k(),cr(),ot(),ii(),lt(),l(),lo(),uc(),el()})))()}function rl(e){return(e.previousEvent||e).src}function il(e){let t=c(dc,e(`translations`));if(e(`loading`))return t.loading;let n=e(`collection`).size;return n===0?t.noResults:t.resultsCount(n)}function al({prop:e,scope:t}){let n=e(`scrollToIndexFn`);if(n){let r=e(`collection`).firstValue;n({index:0,immediate:!0,getElement:()=>oc(t,r)})}else{let e=V(t);e&&(e.scrollTop=0)}}var ol,sl,cl,H,U,ll,ul;function dl(){return(dl=t((()=>{m(),er(),nr(),cr(),b(),ar(),ti(),un(),dr(),ii(),ra(),cn(),ne(),it(),ri(),u(),l(),es(),uc(),el(),{guards:ol,createMachine:sl,choose:cl}=se(),{and:H,not:U}=ol,ll=1e3,ul=sl({props({props:e}){return{loopFocus:!0,openOnClick:!1,defaultValue:[],defaultInputValue:``,closeOnSelect:!e.multiple,allowCustomValue:!1,alwaysSubmitOnEnter:!1,inputBehavior:`none`,selectionBehavior:e.multiple?`clear`:`replace`,openOnKeyPress:!0,openOnChange:!0,composite:!0,navigate(e){lr(e.node,e.modifiers)},collection:uo.empty(),...e,positioning:{placement:`bottom`,sameWidth:!0,...e.positioning}}},initialState({prop:e}){return e(`open`)||e(`defaultOpen`)?`open.suggesting`:`closed.idle`},refs(){return{liveRegion:null,resultsRegion:null,initialFocusFrame:ir.create(),finalFocusFrame:ir.create(),highlightFrame:ir.create()}},effects:[`trackRenderedElements`],exit:[`cancelInitialFocus`,`cancelFinalFocus`,`cancelHighlightFrame`],context({prop:e,bindable:t,getContext:n,getEvent:r}){let i=e(`value`)??e(`defaultValue`)??[],a=e(`collection`).findMany(i);return{rendered:t(()=>({defaultValue:{label:!0}})),currentPlacement:t(()=>({defaultValue:void 0})),value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),isEqual:ni,hash(e){return e.join(`,`)},onChange(t){let r=n(),i=e(`collection`),a=r.get(`selectedItemMap`),o=li({values:t,collection:i,selectedItemMap:a}),s=e(`value`)??t,c=s===t?o:li({values:s,collection:i,selectedItemMap:o.nextSelectedItemMap});r.set(`selectedItemMap`,c.nextSelectedItemMap),e(`onValueChange`)?.({value:t,items:o.selectedItems})}})),highlightedValue:t(()=>({defaultValue:e(`defaultHighlightedValue`)||null,value:e(`highlightedValue`),onChange(t){let n=e(`collection`).find(t);e(`onHighlightChange`)?.({highlightedValue:t,highlightedItem:n})}})),inputValue:t(()=>{let t=e(`inputValue`)||e(`defaultInputValue`),n=e(`value`)||e(`defaultValue`);if(!t.trim()&&!e(`multiple`)){let r=e(`collection`).stringifyMany(n);t=d(e(`selectionBehavior`),{preserve:t||r,replace:r,clear:``})}return{defaultValue:t,value:e(`inputValue`),onChange(t){let n=r(),i=(n.previousEvent||n).src;e(`onInputValueChange`)?.({inputValue:t,reason:i})}}}),highlightedItem:t(()=>{let t=e(`highlightedValue`);return{defaultValue:e(`collection`).find(t)}}),selectedItemMap:t(()=>({defaultValue:ea({selectedItems:a,collection:e(`collection`)})}))}},computed:{isInputValueEmpty:({context:e})=>e.get(`inputValue`).length===0,isInteractive:({prop:e})=>!(e(`readOnly`)||e(`disabled`)),autoComplete:({prop:e})=>e(`inputBehavior`)===`autocomplete`,autoHighlight:({prop:e})=>e(`inputBehavior`)===`autohighlight`,hasSelectedItems:({context:e})=>e.get(`value`).length>0,selectedItems:({context:e,prop:t})=>di({values:e.get(`value`),collection:t(`collection`),selectedItemMap:e.get(`selectedItemMap`)}),valueAsString:({computed:e,prop:t})=>t(`collection`).stringifyItems(e(`selectedItems`)),isCustomValue:({context:e,computed:t})=>e.get(`inputValue`)!==t(`valueAsString`)},watch({context:e,prop:t,track:n,action:r,send:i}){n([()=>e.hash(`value`)],()=>{r([`syncSelectedItems`])}),n([()=>e.get(`inputValue`)],()=>{r([`syncInputValue`,`announceResults`])}),n([()=>e.get(`highlightedValue`)],()=>{r([`syncHighlightedItem`,`autofillInputValue`,`announceHighlightedItem`])}),n([()=>t(`open`)],()=>{r([`toggleVisibility`])}),n([()=>t(`collection`).toString()],()=>{i({type:`CHILDREN_CHANGE`}),r([`announceResults`])}),n([()=>t(`loading`)],()=>{r([`announceResults`])})},on:{"SELECTED_ITEMS.SYNC":{actions:[`syncSelectedItems`]},"HIGHLIGHTED_VALUE.SET":{actions:[`setHighlightedValue`]},"HIGHLIGHTED_VALUE.CLEAR":{actions:[`clearHighlightedValue`]},"ITEM.SELECT":{actions:[`selectItem`]},"ITEM.CLEAR":{actions:[`clearItem`]},"VALUE.SET":{actions:[`setValue`]},"INPUT_VALUE.SET":{actions:[`setInputValue`]},"POSITIONING.SET":{actions:[`reposition`]}},entry:cl([{guard:`autoFocus`,actions:[`setInitialFocus`]}]),states:{closed:{tags:[`closed`],initial:`idle`,states:{idle:{tags:[`idle`],entry:[`clearHighlightedValue`],on:{"CONTROLLED.OPEN":{target:`open.interacting`,actions:[`setInitialFocus`]},"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.FOCUS":{target:`focused`},OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`invokeOnOpen`]}],"VALUE.CLEAR":{target:`focused`,actions:[`clearInputValue`,`clearSelectedItems`,`setInitialFocus`]}}},focused:{tags:[`focused`],entry:[`clearHighlightedValue`],exit:[`cancelFinalFocus`],on:{"CONTROLLED.OPEN":[{guard:`isChangeEvent`,target:`open.suggesting`},{target:`open.interacting`}],"INPUT.CHANGE":[{guard:H(`isOpenControlled`,`openOnChange`),actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{guard:`openOnChange`,target:`open.suggesting`,actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{actions:[`setInputValue`]}],"LAYER.INTERACT_OUTSIDE":{target:`idle`},"INPUT.ESCAPE":{guard:H(`isCustomValue`,U(`allowCustomValue`)),actions:[`revertInputValue`]},"INPUT.BLUR":{target:`idle`},"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_DOWN":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_UP":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]}],OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`invokeOnOpen`]}],"VALUE.CLEAR":{actions:[`clearInputValue`,`clearSelectedItems`]}}}}},open:{tags:[`open`,`focused`],exit:[`cancelHighlightFrame`],effects:[`trackFocusVisible`,`scrollToHighlightedItem`,`trackDismissableLayer`,`trackPlacement`,`trackLiveRegion`],on:{"CONTROLLED.CLOSE":[{guard:`restoreFocus`,target:`closed.focused`,actions:[`setFinalFocus`]},{target:`closed.idle`}],"INPUT.ENTER":[{guard:H(`isOpenControlled`,`isCustomValue`,U(`hasHighlightedItem`),U(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isCustomValue`,U(`hasHighlightedItem`),U(`allowCustomValue`)),target:`closed.focused`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isOpenControlled`,`closeOnSelect`),actions:[`selectHighlightedItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectHighlightedItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectHighlightedItem`]}],"ITEM.CLICK":[{guard:H(`isOpenControlled`,`closeOnSelect`),actions:[`selectItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectItem`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"LAYER.INTERACT_OUTSIDE":[{guard:H(`isOpenControlled`,`isCustomValue`,U(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isCustomValue`,U(`allowCustomValue`)),target:`closed.idle`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.idle`,actions:[`invokeOnClose`]}],CLOSE:[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}],"VALUE.CLEAR":[{guard:`isOpenControlled`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`scrollContentToTop`]},{target:`closed.focused`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`setFinalFocus`]}]},initial:`interacting`,states:{interacting:{on:{CHILDREN_CHANGE:[{guard:H(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{actions:[`scrollToHighlightedItem`]}],"INPUT.HOME":{actions:[`highlightFirstItem`]},"INPUT.END":{actions:[`highlightLastItem`]},"INPUT.ARROW_DOWN":[{guard:H(`autoComplete`,`isLastItemHighlighted`),actions:[`clearHighlightedValue`,`scrollContentToTop`]},{actions:[`highlightNextItem`]}],"INPUT.ARROW_UP":[{guard:H(`autoComplete`,`isFirstItemHighlighted`),actions:[`clearHighlightedValue`]},{actions:[`highlightPrevItem`]}],"INPUT.CHANGE":[{guard:`autoComplete`,target:`suggesting`,actions:[`setInputValue`,`scrollContentToTop`]},{target:`suggesting`,actions:[`clearHighlightedValue`,`setInputValue`,`scrollContentToTop`]}],"ITEM.POINTER_MOVE":{actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]},"LAYER.ESCAPE":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`syncInputValue`,`invokeOnClose`]},{guard:`autoComplete`,target:`closed.focused`,actions:[`syncInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}]}},suggesting:{exit:[`cancelResultsAnnouncement`],on:{CHILDREN_CHANGE:[{guard:H(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{guard:`autoHighlight`,actions:[`highlightFirstItem`]}],"INPUT.ARROW_DOWN":{target:`interacting`,actions:[`highlightNextItem`]},"INPUT.ARROW_UP":{target:`interacting`,actions:[`highlightPrevItem`]},"INPUT.HOME":{target:`interacting`,actions:[`highlightFirstItem`]},"INPUT.END":{target:`interacting`,actions:[`highlightLastItem`]},"INPUT.CHANGE":{actions:[`setInputValue`,`scrollContentToTop`]},"LAYER.ESCAPE":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"ITEM.POINTER_MOVE":{target:`interacting`,actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]}}}}}},implementations:{guards:{isInputValueEmpty:({computed:e})=>e(`isInputValueEmpty`),autoComplete:({computed:e,prop:t})=>e(`autoComplete`)&&!t(`multiple`),autoHighlight:({computed:e})=>e(`autoHighlight`),isFirstItemHighlighted:({prop:e,context:t})=>e(`collection`).firstValue===t.get(`highlightedValue`),isLastItemHighlighted:({prop:e,context:t})=>e(`collection`).lastValue===t.get(`highlightedValue`),isCustomValue:({computed:e})=>e(`isCustomValue`),allowCustomValue:({prop:e})=>!!e(`allowCustomValue`),hasHighlightedItem:({context:e})=>e.get(`highlightedValue`)!=null,closeOnSelect:({prop:e})=>!!e(`closeOnSelect`),isOpenControlled:({prop:e})=>e(`open`)!=null,openOnChange:({prop:e,context:t})=>{let n=e(`openOnChange`);return tt(n)?n:!!n?.({inputValue:t.get(`inputValue`)})},restoreFocus:({event:e})=>{let t=e.restoreFocus??e.previousEvent?.restoreFocus;return t==null||!!t},isChangeEvent:({event:e})=>e.previousEvent?.type===`INPUT.CHANGE`,autoFocus:({prop:e})=>!!e(`autoFocus`),isHighlightedItemRemoved:({prop:e,context:t})=>!e(`collection`).has(t.get(`highlightedValue`)),hasCollectionItems:({prop:e})=>e(`collection`).size>0},effects:{trackRenderedElements({context:e,scope:t}){return ur({getContainerEl:()=>ec(t),getRootNode:()=>t.getRootNode(),parts:{label:()=>lc(t)},onChange:t=>e.set(`rendered`,t)})},trackFocusVisible({scope:e}){return si({root:e.getRootNode?.()})},trackDismissableLayer({send:e,prop:t,scope:n}){return t(`disableLayer`)?void 0:dn(()=>V(n),{type:`listbox`,defer:!0,getRootNode:n.getRootNode,layerStyleTargets:[()=>nc(n)],exclude:()=>[tc(n),ic(n),ac(n)],onFocusOutside:t(`onFocusOutside`),onPointerDownOutside:t(`onPointerDownOutside`),onInteractOutside:t(`onInteractOutside`),onEscapeKeyDown(t){t.preventDefault(),t.stopPropagation(),e({type:`LAYER.ESCAPE`,src:`escape-key`})},onDismiss(){e({type:`LAYER.INTERACT_OUTSIDE`,src:`interact-outside`,restoreFocus:!1})}})},trackLiveRegion({refs:e,scope:t}){let n=()=>ec(t),r=ia({level:`assertive`,document:t.getDoc(),root:n}),i=ia({level:`polite`,document:t.getDoc(),root:n});return e.set(`liveRegion`,r),e.set(`resultsRegion`,i),()=>{r.destroy(),i.destroy(),e.set(`liveRegion`,null),e.set(`resultsRegion`,null)}},trackPlacement({context:e,prop:t,scope:n}){return e.set(`currentPlacement`,t(`positioning`).placement),sn(()=>rc(n)||ic(n),()=>nc(n),{...t(`positioning`),defer:!0,onComplete(t){e.set(`currentPlacement`,t.placement)}})},scrollToHighlightedItem({context:e,prop:t,scope:n}){let r=tc(n),i=[],a=r=>{if(oi()===`pointer`)return;let a=e.get(`highlightedValue`);if(!a)return;let o=V(n),s=t(`scrollToIndexFn`);if(s){s({index:t(`collection`).indexOf(a),immediate:r,getElement:()=>oc(n,a)});return}let c=oc(n,a),l=tr(()=>{ei(c,{rootEl:o})});i.push(l)},o=tr(()=>{al({prop:t,scope:n}),ai(`virtual`),a(!0)});i.push(o);let s=or(r,{attributes:[`aria-activedescendant`],callback:()=>a(!1)});return i.push(s),()=>{i.forEach(e=>e())}}},actions:{reposition({context:e,prop:t,scope:n,event:r}){sn(()=>rc(n),()=>nc(n),{...t(`positioning`),...r.options,defer:!0,listeners:!1,onComplete(t){e.set(`currentPlacement`,t.placement)}})},setHighlightedValue({context:e,event:t}){t.value!=null&&e.set(`highlightedValue`,t.value)},clearHighlightedValue({context:e}){e.set(`highlightedValue`,null)},selectHighlightedItem(e){let{context:t,event:n,prop:r}=e,i=r(`collection`),a=t.get(`highlightedValue`);if(!a||!i.has(a))return;let o=r(`multiple`)?f(t.get(`value`),a):[a];r(`onSelect`)?.({value:o,itemValue:a,modifiers:sr(n.modifiers)}),t.set(`value`,o);let s=d(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i.stringifyMany(o),clear:``});t.set(`inputValue`,s)},scrollToHighlightedItem({context:e,prop:t,scope:n}){rr(()=>{let r=e.get(`highlightedValue`);if(r==null)return;let i=oc(n,r),a=V(n),o=t(`scrollToIndexFn`);o?o({index:t(`collection`).indexOf(r),immediate:!0,getElement:()=>oc(n,r)}):ei(i,{rootEl:a})})},selectItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=i(`multiple`)?f(t.get(`value`),n.value):[n.value];i(`onSelect`)?.({value:e,itemValue:n.value,modifiers:sr(n.modifiers)}),t.set(`value`,e);let r=d(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},clearItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=ee(t.get(`value`),n.value);t.set(`value`,e);let r=d(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},setInitialFocus({scope:e,refs:t}){t.get(`initialFocusFrame`).request(()=>{sc(e)})},cancelInitialFocus({refs:e}){e.get(`initialFocusFrame`).cancel()},setFinalFocus({scope:e,refs:t}){t.get(`finalFocusFrame`).request(()=>{ic(e)?.dataset.focusable==null?sc(e):cc(e)})},cancelFinalFocus({refs:e}){e.get(`finalFocusFrame`).cancel()},cancelHighlightFrame({refs:e}){e.get(`highlightFrame`).cancel()},syncInputValue({context:e,scope:t,event:n}){let r=tc(t);r&&(r.value=e.get(`inputValue`),queueMicrotask(()=>{n.current().type!==`INPUT.CHANGE`&&ln(r)}))},setInputValue({context:e,event:t}){e.set(`inputValue`,t.value)},clearInputValue({context:e}){e.set(`inputValue`,``)},revertInputValue({context:e,prop:t,computed:n}){let r=t(`selectionBehavior`),i=d(r,{replace:n(`hasSelectedItems`)?n(`valueAsString`):``,preserve:e.get(`inputValue`),clear:``});e.set(`inputValue`,i)},setValue(e){let{context:t,flush:n,event:r,prop:i}=e;n(()=>{t.set(`value`,r.value);let e=d(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(r.value),clear:``});t.set(`inputValue`,e)})},clearSelectedItems(e){let{context:t,flush:n,prop:r}=e;n(()=>{t.set(`value`,[]);let e=d(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r(`collection`).stringifyMany([]),clear:``});t.set(`inputValue`,e)})},scrollContentToTop({prop:e,scope:t}){al({prop:e,scope:t})},invokeOnOpen({prop:e,event:t,context:n}){let r=rl(t);e(`onOpenChange`)?.({open:!0,reason:r,value:n.get(`value`)})},invokeOnClose({prop:e,event:t,context:n}){let r=rl(t);e(`onOpenChange`)?.({open:!1,reason:r,value:n.get(`value`)})},highlightFirstItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).firstValue;n&&e.set(`highlightedValue`,n)};V(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightFirstItemIfNeeded({computed:e,action:t}){e(`autoHighlight`)&&t([`highlightFirstItem`])},highlightLastItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).lastValue;n&&e.set(`highlightedValue`,n)};V(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightNextItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?!(n=i.getNextValue(r))&&t(`loopFocus`)&&(n=i.firstValue):n=i.firstValue,n&&e.set(`highlightedValue`,n)},highlightPrevItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?!(n=i.getPreviousValue(r))&&t(`loopFocus`)&&(n=i.lastValue):n=i.lastValue,n&&e.set(`highlightedValue`,n)},highlightFirstSelectedItem({context:e,prop:t,refs:n}){n.get(`highlightFrame`).request(()=>{let[n]=t(`collection`).sort(e.get(`value`));n&&e.set(`highlightedValue`,n)})},highlightFirstOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=null;(r=n(`hasSelectedItems`)?t(`collection`).sort(e.get(`value`))[0]:t(`collection`).firstValue)&&e.set(`highlightedValue`,r)})},highlightLastOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=t(`collection`),i=null;(i=n(`hasSelectedItems`)?r.sort(e.get(`value`))[0]:r.lastValue)&&e.set(`highlightedValue`,i)})},autofillInputValue({context:e,computed:t,prop:n,event:r,scope:i}){let a=tc(i),o=n(`collection`);if(!t(`autoComplete`)||!a||!r.keypress)return;let s=o.stringify(e.get(`highlightedValue`));tr(()=>{a.value=s||e.get(`inputValue`)})},syncSelectedItems(e){queueMicrotask(()=>{let{context:t,prop:n}=e,r=n(`collection`),i=t.get(`value`),a=t.get(`selectedItemMap`),o=li({values:i,collection:r,selectedItemMap:a});t.set(`selectedItemMap`,o.nextSelectedItemMap);let s=d(n(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r.stringifyMany(i),clear:``});t.set(`inputValue`,s)})},syncHighlightedItem({context:e,prop:t}){let n=t(`collection`).find(e.get(`highlightedValue`));e.set(`highlightedItem`,n)},announceHighlightedItem({context:e,prop:t,refs:n}){if(!D())return;let r=e.get(`highlightedValue`),i=r?t(`collection`).stringifyItem(t(`collection`).find(r)):null;if(!i)return;let a=r?e.get(`value`).includes(r):!1,o=c(dc,t(`translations`)).highlightedItem({label:i,selected:a});o&&n.get(`liveRegion`)?.announce(o)},announceResults({refs:e,prop:t}){e.get(`resultsRegion`)?.announce(il(t),ll)},cancelResultsAnnouncement({refs:e}){e.get(`resultsRegion`)?.cancel()},toggleVisibility({event:e,send:t,prop:n}){t({type:n(`open`)?`CONTROLLED.OPEN`:`CONTROLLED.CLOSE`,previousEvent:e})}}}})})))()}var eu;function tu(){return(tu=t((()=>{lo(),eu=co.extendWith(`empty`)})))()}function nu(e){let{locale:t,...n}=e||{},r=ru(t||`en-US`,{usage:`search`,...n});function i(e){return e=e.normalize(`NFC`),r.resolvedOptions().ignorePunctuation&&(e=e.replace(/\p{P}/gu,``)),e}return{startsWith:function(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(0,t.length),t)===0)},endsWith:function(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(-t.length),t)===0)},contains:function(e,t){if(t.length===0)return!0;e=i(e),t=i(t);let n=0,a=t.length;for(;n+a<=e.length;n++){let i=e.slice(n,n+a);if(r.compare(t,i)===0)return!0}return!1}}}var ru;function iu(){return(iu=t((()=>{ru=aa(Intl.Collator)})))()}function au(e){let t=x(),n=e.locale??t.locale;return ou.useMemo(()=>nu({...e,locale:n}),[n,e])}var ou;function su(){return(su=t((()=>{iu(),ou=r(),O()})))()}var cu,W;function G(){return(G=t((()=>{nt(),[cu,W]=P({name:`ComboboxContext`,hookName:`useComboboxContext`,providerName:`<ComboboxProvider />`})})))()}var lu,uu,du;function ed(){return(ed=t((()=>{M(),lu=r(),T(),G(),uu=n(),du=lu.forwardRef((e,t)=>{let n=W(),r=g(n.getClearTriggerProps(),e);return uu.jsx(h.button,{...r,ref:t})}),du.displayName=`ComboboxClearTrigger`})))()}var td,nd,rd;function id(){return(id=t((()=>{M(),td=r(),ae(),T(),dt(),F(),G(),nd=n(),rd=td.forwardRef((e,t)=>{let n=W(),r=rn(),i=g(n.getContentProps(),r.getPresenceProps(),e),a=_(r.ref,t);return nd.jsx(an,{presence:r,children:nd.jsx(h.div,{...i,ref:a})})}),rd.displayName=`ComboboxContent`})))()}var ad,od,sd,cd;function ld(){return(ld=t((()=>{ad=r(),T(),tu(),G(),od=n(),sd=eu.build(),cd=ad.forwardRef((e,t)=>W().collection.size===0?od.jsx(h.div,{...sd.empty.attrs,...e,role:`presentation`,ref:t}):null),cd.displayName=`ComboboxEmpty`})))()}var ud;function dd(){return(dd=t((()=>{G(),ud=e=>e.children(W())})))()}var ef,tf,nf;function rf(){return(rf=t((()=>{M(),ef=r(),T(),G(),tf=n(),nf=ef.forwardRef((e,t)=>{let n=W(),r=g(n.getControlProps(),e);return tf.jsx(h.div,{...r,ref:t})}),nf.displayName=`ComboboxControl`})))()}var af,of,sf;function cf(){return(cf=t((()=>{M(),af=r(),T(),sa(),G(),of=n(),sf=af.forwardRef((e,t)=>{let n=W(),r=g(n.getInputProps(),e),i=oa();return of.jsx(h.input,{"aria-describedby":i?.ariaDescribedby,...r,ref:t})}),sf.displayName=`ComboboxInput`})))()}var lf,uf;function df(){return(df=t((()=>{nt(),[lf,uf]=P({name:`ComboboxItemContext`,hookName:`useComboboxItemContext`,providerName:`<ComboboxItemProvider />`})})))()}var ep,tp;function np(){return(np=t((()=>{nt(),[ep,tp]=P({name:`ComboboxItemPropsContext`,hookName:`useComboboxItemPropsContext`,providerName:`<ComboboxItemPropsProvider />`})})))()}var rp,ip,ap,op;function sp(){return(sp=t((()=>{M(),rp=r(),j(),T(),G(),df(),np(),ip=n(),ap=S(),op=rp.forwardRef((e,t)=>{let[n,r]=ap(e,[`item`,`persistFocus`]),i=W(),a=g(i.getItemProps(n),r),o=i.getItemState(n);return ip.jsx(ep,{value:n,children:ip.jsx(lf,{value:o,children:ip.jsx(h.div,{...a,ref:t})})})}),op.displayName=`ComboboxItem`})))()}var cp;function lp(){return(lp=t((()=>{df(),cp=e=>e.children(uf())})))()}var up,dp;function em(){return(em=t((()=>{nt(),[up,dp]=P({name:`ComboboxItemGroupPropsContext`,hookName:`useComboboxItemGroupPropsContext`,providerName:`<ComboboxItemGroupPropsProvider />`})})))()}var tm,nm,rm,im;function am(){return(am=t((()=>{M(),tm=r(),j(),T(),G(),em(),nm=n(),rm=S(),im=tm.forwardRef((e,t)=>{let n=tm.useId(),[r,i]=rm(e,[`id`]),a={id:n,...r},o=W(),s=g(o.getItemGroupProps(a),i);return nm.jsx(up,{value:a,children:nm.jsx(h.div,{...s,ref:t})})}),im.displayName=`ComboboxItemGroup`})))()}var om,sm,cm;function lm(){return(lm=t((()=>{M(),om=r(),T(),G(),em(),sm=n(),cm=om.forwardRef((e,t)=>{let n=W(),r=dp(),i=g(n.getItemGroupLabelProps({htmlFor:r.id}),e);return sm.jsx(h.div,{...i,ref:t})}),cm.displayName=`ComboboxItemGroupLabel`})))()}var um,dm,eh;function th(){return(th=t((()=>{M(),um=r(),T(),G(),np(),dm=n(),eh=um.forwardRef((e,t)=>{let n=W(),r=tp(),i=g(n.getItemIndicatorProps(r),e);return dm.jsx(h.div,{...i,ref:t})}),eh.displayName=`ComboboxItemIndicator`})))()}var nh,rh,ih;function ah(){return(ah=t((()=>{M(),nh=r(),T(),G(),np(),rh=n(),ih=nh.forwardRef((e,t)=>{let n=W(),r=tp(),i=g(n.getItemTextProps(r),e);return rh.jsx(h.span,{...i,ref:t})}),ih.displayName=`ComboboxItemText`})))()}var oh,sh,ch;function lh(){return(lh=t((()=>{M(),oh=r(),T(),G(),sh=n(),ch=oh.forwardRef((e,t)=>{let n=W(),r=g(n.getLabelProps(),e);return sh.jsx(h.label,{...r,ref:t})}),ch.displayName=`ComboboxLabel`})))()}var uh,dh,eg;function tg(){return(tg=t((()=>{M(),uh=r(),T(),G(),dh=n(),eg=uh.forwardRef((e,t)=>{let n=W(),r=g(n.getListProps(),e);return dh.jsx(h.div,{...r,ref:t})}),eg.displayName=`ComboboxList`})))()}var ng,rg,ig;function ag(){return(ag=t((()=>{M(),ng=r(),T(),F(),G(),rg=n(),ig=ng.forwardRef((e,t)=>{let n=W(),r=rn(),i=g(n.getPositionerProps(),e);return r.unmounted?null:rg.jsx(h.div,{...i,ref:t})}),ig.displayName=`ComboboxPositioner`})))()}var og,sg;function cg(){return(cg=t((()=>{dl(),nl(),v(),E(),og=r(),at(),O(),sa(),sg=e=>{let t=og.useId(),{dir:n}=x(),{getRootNode:r}=rt(),i=oa(),a={id:t,ids:{label:i?.ids.label,input:i?.ids.control},disabled:i?.disabled,readOnly:i?.readOnly,required:i?.required,invalid:i?.invalid,dir:n,getRootNode:r,...e};return tl(C(ul,a),y)}})))()}var lg,ug,dg,e_;function t_(){return(t_=t((()=>{M(),lg=r(),j(),T(),F(),en(),L(),cg(),G(),ug=n(),dg=(e,t)=>{let[n,r]=tn(e),[i,a]=S()(r,`allowCustomValue.alwaysSubmitOnEnter.autoFocus.closeOnSelect.collection.composite.defaultHighlightedValue.defaultInputValue.defaultOpen.defaultValue.disabled.disableLayer.form.highlightedValue.id.ids.inputBehavior.inputValue.loading.invalid.loopFocus.multiple.name.navigate.onFocusOutside.onHighlightChange.onInputValueChange.onInteractOutside.onOpenChange.onPointerDownOutside.onSelect.onValueChange.open.openOnChange.openOnClick.openOnKeyPress.placeholder.positioning.readOnly.required.scrollToIndexFn.selectionBehavior.translations.value`.split(`.`)),o=sg(i),s=on(g({present:o.open},n)),c=g(o.getRootProps(),a);return ug.jsx(cu,{value:o,children:ug.jsx(I,{value:s,children:ug.jsx(h.div,{...c,ref:t})})})},e_=lg.forwardRef(dg)})))()}var n_,r_,i_,a_;function o_(){return(o_=t((()=>{M(),n_=r(),j(),T(),F(),en(),L(),G(),r_=n(),i_=(e,t)=>{let[n,r]=tn(e),[{value:i},a]=S()(r,[`value`]),o=on(g({present:i.open},n)),s=g(i.getRootProps(),a);return r_.jsx(cu,{value:i,children:r_.jsx(I,{value:o,children:r_.jsx(h.div,{...s,ref:t})})})},a_=n_.forwardRef(i_)})))()}var s_,c_,l_,u_;function d_(){return(d_=t((()=>{M(),s_=r(),j(),T(),G(),c_=n(),l_=S(),u_=s_.forwardRef((e,t)=>{let[n,r]=l_(e,[`focusable`]),i=W(),a=g(i.getTriggerProps(n),r);return c_.jsx(h.button,{...a,ref:t})}),u_.displayName=`ComboboxTrigger`})))()}var K;function e1(){return(e1=t((()=>{w(),ed(),id(),dd(),rf(),ld(),cf(),sp(),lp(),am(),lm(),th(),ah(),lh(),tg(),ag(),t_(),o_(),d_(),K=A({ClearTrigger:()=>du,Content:()=>rd,Context:()=>ud,Control:()=>nf,Empty:()=>cd,Input:()=>sf,Item:()=>op,ItemContext:()=>cp,ItemGroup:()=>im,ItemGroupLabel:()=>cm,ItemIndicator:()=>eh,ItemText:()=>ih,Label:()=>ch,List:()=>eg,Positioner:()=>ig,Root:()=>e_,RootProvider:()=>a_,Trigger:()=>u_})})))()}var t1,n1,r1,i1,a1,o1,s1,c1,l1,u1,d1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,ev,tv,nv,rv,iv,q;function av(){return(av=t((()=>{t1=`_root_iuw1c_45`,n1=`_control_iuw1c_52`,r1=`_input_iuw1c_63`,i1=`_iconButton_iuw1c_77`,a1=`_small_iuw1c_88`,o1=`_large_iuw1c_93`,s1=`_multiple_iuw1c_104`,c1=`_iconContainer_iuw1c_119`,l1=`_tags_iuw1c_123`,u1=`_startAdornment_iuw1c_175`,d1=`_clearButton_iuw1c_190`,e0=`_trigger_iuw1c_218`,t0=`_positioner_iuw1c_251`,n0=`_content_iuw1c_256`,r0=`_expand_iuw1c_463`,i0=`_collapse_iuw1c_463`,a0=`_itemGroup_iuw1c_317`,o0=`_item_iuw1c_317`,s0=`_indicator_iuw1c_339`,c0=`_itemIcon_iuw1c_340`,l0=`_itemText_iuw1c_370`,u0=`_multipleContent_iuw1c_384`,d0=`_itemIndicator_iuw1c_395`,ev=`_createItem_iuw1c_404`,tv=`_noMatches_iuw1c_410`,nv=`_loading_iuw1c_411`,rv=`_disabled_iuw1c_418`,iv=`_invalid_iuw1c_437`,q={root:t1,control:n1,input:r1,iconButton:i1,small:a1,large:o1,multiple:s1,iconContainer:c1,tags:l1,startAdornment:u1,clearButton:d1,trigger:e0,positioner:t0,content:n0,expand:r0,collapse:i0,itemGroup:a0,item:o0,indicator:s0,itemIcon:c0,itemText:l0,multipleContent:u0,itemIndicator:d0,createItem:ev,noMatches:tv,loading:nv,disabled:rv,invalid:iv}})))()}var ov,sv,cv;function lv(){return(lv=t((()=>{ov=i(),e1(),ca(),av(),s(),sv=n(),cv=e=>{let t=ov.c(11),{option:n,query:r,highlightMatch:i}=e,a,s,c,l;return t[0]===n.icon?a=t[1]:(a=n.icon&&sv.jsx(o,{className:q.itemIcon,icon:n.icon,"aria-hidden":`true`}),t[0]=n.icon,t[1]=a),t[2]!==i||t[3]!==n.label||t[4]!==r?(s=i?sv.jsx(la,{query:r,text:n.label,ignoreCase:!0}):n.label,t[2]=i,t[3]=n.label,t[4]=r,t[5]=s):s=t[5],t[6]===s?c=t[7]:(c=sv.jsx(K.ItemText,{className:q.itemText,children:s}),t[6]=s,t[7]=c),t[8]!==a||t[9]!==c?(l=sv.jsxs(sv.Fragment,{children:[a,c]}),t[8]=a,t[9]=c,t[10]=l):l=t[10],l},cv.__docgenInfo={description:``,methods:[],displayName:`AutocompleteItemContent`,props:{option:{required:!0,tsType:{name:`DsAutocompleteOption`},description:``},query:{required:!0,tsType:{name:`string`},description:``},highlightMatch:{required:!0,tsType:{name:`boolean`},description:``}}}})))()}var uv,dv,J,ey,ty,ny,ry,iy;function ay(){return(ay=t((()=>{uv=r(),e1(),ui(),cg(),su(),ua(),dv=e(a(),1),av(),lv(),s(),so(),J=n(),ey=`__ds-autocomplete-create__`,ty=`,`,ny=(e,t)=>e.toLocaleLowerCase()===t.toLocaleLowerCase(),ry=(e,t)=>e.find(e=>ny(e.label,t)),iy=({id:e,options:t=[],value:n,loading:r=!1,size:i=`default`,style:a,className:s,placeholder:c,disabled:l=!1,invalid:ee=!1,onValueChange:u,onCreate:d,onInputValueChange:te,onOpenChange:f,locale:{loading:p=`Loading...`,noMatches:ne=`No matching tags`,addTag:m=`Add tag...`,createTag:h=e=>`Create new tag '${e}'`,removeTag:re=e=>`Remove ${e}`}={},highlightMatch:g=!0,showTrigger:_=!0,startAdornment:v})=>{let y=uv.useId(),[b,x]=uv.useState(``),[ie,S]=uv.useState(null),C=au({sensitivity:`base`}),w=b.trim(),T=w?t.filter(e=>C.contains(e.label,w)):t,E=d&&w&&!ry(t,w)?{value:ey,label:w}:null,D=na({items:E?[...T,E]:T,itemToString:e=>e.label,itemToValue:e=>e.value}),O=e=>{x(e),S(null),te?.(e)},k=e=>{let r=[...n],i=[];for(let n of e){let e=n.trim(),a=e?ry(t,e):void 0,o=a?.value??(d&&e?e:null);o===null||r.some(e=>ny(e,o))||(a||i.push(e),r.push(o))}r.length!==n.length&&(i.forEach(e=>d?.(e)),u?.(r))},ae=e=>{u?.(n.filter(t=>t!==e))},oe=sg({id:e??y,collection:D,disabled:l,invalid:ee,multiple:!0,value:n,inputValue:b,highlightedValue:ie,openOnClick:!0,loopFocus:!1,allowCustomValue:!0,selectionBehavior:`preserve`,onHighlightChange:e=>S(e.highlightedValue),onInputValueChange:e=>{if(!e.inputValue.includes(ty)){O(e.inputValue);return}let t=e.inputValue.split(ty),n=t.pop()??``;k(t),O(n.trimStart())},onValueChange:e=>{e.value.includes(ey)?k([w]):u?.(e.value),O(``)},onOpenChange:e=>{e.open||O(``),f?.(e.open)}}),A=e=>{e.key===`Enter`&&!ie?(e.preventDefault(),k([b]),O(``)):e.key===`Backspace`&&!b&&n.length?ae(n[n.length-1]):e.key===`Escape`&&O(``)},j=e=>{let t=e.clipboardData.getData(`text`);t.includes(ty)&&(e.preventDefault(),k(`${b}${t}`.split(ty)),O(``))},se=e=>t.find(t=>t.value===e)?.label??e,ce=E?D.items.slice(0,-1):D.items,le=i===`small`?`small`:`medium`;return J.jsxs(K.RootProvider,{value:oe,className:(0,dv.default)(q.root,{[q.disabled]:l,[q.invalid]:ee},s),style:a,lazyMount:!0,unmountOnExit:!0,children:[J.jsxs(K.Control,{className:(0,dv.default)(q.control,q.multiple,i===`small`&&q.small,i===`large`&&q.large),children:[v&&J.jsx(`span`,{className:q.startAdornment,children:v}),J.jsxs(`div`,{className:q.tags,children:[n.map(e=>{let t=se(e);return J.jsx(oo,{label:t,size:`small`,disabled:l,locale:{deleteAriaLabel:re(t)},onDelete:()=>ae(e)},e)}),J.jsx(K.Input,{className:q.input,placeholder:n.length?m:c??(d?`Search or create a tag`:`Search tags`),onKeyDown:A,onPaste:j})]}),_&&J.jsx(`div`,{className:q.iconContainer,children:J.jsx(K.Trigger,{className:q.trigger,"aria-label":`Toggle dropdown`,children:J.jsx(o,{icon:`keyboard_arrow_down`,size:le})})})]}),J.jsx(da,{children:J.jsx(K.Positioner,{className:q.positioner,children:J.jsxs(K.Content,{className:(0,dv.default)(q.content,q.multipleContent),children:[r&&J.jsx(`div`,{className:q.loading,children:p}),!r&&D.items.length===0&&J.jsx(`div`,{className:q.noMatches,children:ne}),!r&&ce.length>0&&J.jsx(K.ItemGroup,{className:q.itemGroup,children:ce.map(e=>J.jsxs(K.Item,{item:e,className:q.item,children:[J.jsx(cv,{option:e,query:w,highlightMatch:g}),J.jsx(K.ItemIndicator,{className:q.itemIndicator,children:J.jsx(o,{icon:`check`,size:`small`,"aria-hidden":`true`})})]},e.value))}),!r&&E&&J.jsx(K.Item,{item:E,className:(0,dv.default)(q.item,q.createItem),children:J.jsx(K.ItemText,{className:q.itemText,children:h(E.label)})})]})})})]})},iy.__docgenInfo={description:``,methods:[],displayName:`AutocompleteTags`,props:{options:{defaultValue:{value:`[]`,computed:!1},required:!1},loading:{defaultValue:{value:`false`,computed:!1},required:!1},size:{defaultValue:{value:`'default'`,computed:!1},required:!1},disabled:{defaultValue:{value:`false`,computed:!1},required:!1},invalid:{defaultValue:{value:`false`,computed:!1},required:!1},locale:{defaultValue:{value:`{}`,computed:!1},required:!1},highlightMatch:{defaultValue:{value:`true`,computed:!1},required:!1},showTrigger:{defaultValue:{value:`true`,computed:!1},required:!1}}}})))()}function oy(e){return e.label}function sy(e){return e.value}var cy,ly,uy,Y,dy,X;function e2(){return(e2=t((()=>{cy=i(),ly=r(),e1(),ui(),su(),ua(),uy=e(a(),1),av(),s(),lv(),ay(),Y=n(),dy=e=>{let t=cy.c(58),{id:n,options:r,loading:i,size:a,style:s,className:c,placeholder:l,disabled:ee,invalid:u,onValueChange:d,onInputValueChange:te,onOpenChange:f,locale:p,highlightMatch:ne,showTrigger:m,startAdornment:h}=e,re=r===void 0?[]:r,g=i!==void 0&&i,_=a===void 0?`default`:a,v=l===void 0?`Start typing to search...`:l,y=ee!==void 0&&ee,b=u!==void 0&&u,x;t[0]===p?x=t[1]:(x=p===void 0?{}:p,t[0]=p,t[1]=x);let{loading:ie,noMatches:S}=x,C=ie===void 0?`Loading...`:ie,w=S===void 0?`No matches found`:S,T=ne===void 0||ne,E=m===void 0||m,[D,O]=ly.useState(``),k;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(k={sensitivity:`base`},t[2]=k):k=t[2];let ae=au(k),oe=D?re.filter(e=>ae.contains(e.label,D)):re,A=na({items:oe,itemToString:oy,itemToValue:sy}),j;t[3]===te?j=t[4]:(j=e=>{O(e.inputValue),te?.(e.inputValue)},t[3]=te,t[4]=j);let se=j,ce;t[5]===d?ce=t[6]:(ce=e=>{let t=e.items[0];d?.(t?.value??``)},t[5]=d,t[6]=ce);let le=ce,M;t[7]===f?M=t[8]:(M=e=>{f?.(e.open)},t[7]=f,t[8]=M);let ue=M,N;t[9]!==c||t[10]!==y||t[11]!==b?(N=(0,uy.default)(q.root,{[q.disabled]:y,[q.invalid]:b},c),t[9]=c,t[10]=y,t[11]=b,t[12]=N):N=t[12];let de=N,et=K,tt=_===`small`&&q.small,nt=_===`large`&&q.large,rt,it,P,at,ot;t[13]!==tt||t[14]!==nt?(rt=(0,uy.default)(q.control,tt,nt),t[13]=tt,t[14]=nt,t[15]=rt):rt=t[15],t[16]===h?it=t[17]:(it=h&&Y.jsx(`span`,{className:q.startAdornment,children:h}),t[16]=h,t[17]=it),t[18]===v?P=t[19]:(P=Y.jsx(K.Input,{className:q.input,placeholder:v}),t[18]=v,t[19]=P),t[20]!==y||t[21]!==E||t[22]!==_?(at=Y.jsx(K.Context,{children:e=>Y.jsxs(`div`,{className:q.iconContainer,children:[e.inputValue&&!y&&Y.jsx(`button`,{type:`button`,className:q.clearButton,"aria-label":`Clear`,onClick:()=>{e.setValue([]),e.setInputValue(``)},children:Y.jsx(o,{icon:`close`,size:_===`small`?`small`:`medium`})}),E&&Y.jsx(K.Trigger,{className:q.trigger,"aria-label":`Toggle dropdown`,children:Y.jsx(o,{icon:`keyboard_arrow_down`,size:_===`small`?`small`:`medium`})})]})}),t[20]=y,t[21]=E,t[22]=_,t[23]=at):at=t[23],t[24]!==rt||t[25]!==it||t[26]!==P||t[27]!==at?(ot=Y.jsxs(K.Control,{className:rt,children:[it,P,at]}),t[24]=rt,t[25]=it,t[26]=P,t[27]=at,t[28]=ot):ot=t[28];let st=da,ct=K,lt=q,F=K,ut=q,dt;t[29]!==g||t[30]!==C?(dt=g&&Y.jsx(`div`,{className:q.loading,children:C}),t[29]=g,t[30]=C,t[31]=dt):dt=t[31];let en=!g&&A.items.length===0&&Y.jsx(`div`,{className:q.noMatches,children:w}),tn=!g&&A.items.length>0&&Y.jsx(K.ItemGroup,{className:q.itemGroup,children:A.items.map(e=>Y.jsx(K.Item,{item:e,className:q.item,children:Y.jsx(cv,{option:e,query:D,highlightMatch:T})},e.value))}),nn,I,L,rn;return t[32]!==F.Content||t[33]!==ut.content||t[34]!==dt||t[35]!==en||t[36]!==tn?(nn=Y.jsxs(F.Content,{className:ut.content,children:[dt,en,tn]}),t[32]=F.Content,t[33]=ut.content,t[34]=dt,t[35]=en,t[36]=tn,t[37]=nn):nn=t[37],t[38]!==ct.Positioner||t[39]!==lt.positioner||t[40]!==nn?(I=Y.jsx(ct.Positioner,{className:lt.positioner,children:nn}),t[38]=ct.Positioner,t[39]=lt.positioner,t[40]=nn,t[41]=I):I=t[41],t[42]!==st||t[43]!==I?(L=Y.jsx(st,{children:I}),t[42]=st,t[43]=I,t[44]=L):L=t[44],t[45]!==A||t[46]!==y||t[47]!==se||t[48]!==ue||t[49]!==le||t[50]!==n||t[51]!==b||t[52]!==de||t[53]!==s||t[54]!==et.Root||t[55]!==ot||t[56]!==L?(rn=Y.jsxs(et.Root,{id:n,collection:A,className:de,style:s,disabled:y,invalid:b,onInputValueChange:se,onValueChange:le,onOpenChange:ue,closeOnSelect:!0,lazyMount:!0,unmountOnExit:!0,children:[ot,L]}),t[45]=A,t[46]=y,t[47]=se,t[48]=ue,t[49]=le,t[50]=n,t[51]=b,t[52]=de,t[53]=s,t[54]=et.Root,t[55]=ot,t[56]=L,t[57]=rn):rn=t[57],rn},X=e=>{let t=cy.c(2),n;return t[0]===e?n=t[1]:(n=e.multiple?Y.jsx(iy,{...e}):Y.jsx(dy,{...e}),t[0]=e,t[1]=n),n},X.displayName=`DsAutocomplete`,X.__docgenInfo={description:``,methods:[],displayName:`DsAutocomplete`,props:{id:{required:!1,tsType:{name:`string`},description:`Unique identifier for the autocomplete component`},options:{required:!1,tsType:{name:`Array`,elements:[{name:`DsAutocompleteOption`}],raw:`DsAutocompleteOption[]`},description:`Options to display in the dropdown.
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
@default true`},startAdornment:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Content to display at the start of the input (e.g., a search icon).`},onInputValueChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Event handler called when the input value changes (on every keystroke)`},onOpenChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Event handler called when the dropdown opens or closes`}}}})))()}var t2;function n2(){return(n2=t((()=>{t2=[`small`,`default`,`large`]})))()}var r2,i2;function a2(){return(a2=t((()=>{r2=`_field_1f04r_1`,i2={field:r2}})))()}var Z,Q,o2,s2,c2,$,l2,u2,d2,e4,t4,n4,r4,i4,a4,o4,s4,c4,l4,u4;function d4(){return(d4=t((()=>{Z=r(),to(),s(),ao(),ro(),eo(),e2(),n2(),a2(),Q=n(),o2={title:`Components/Autocomplete`,component:X,parameters:{layout:`centered`},decorators:[e=>Q.jsx(`div`,{className:i2.field,children:Q.jsx(e,{})})],argTypes:{options:{control:`object`},size:{control:`select`,options:t2},placeholder:{control:`text`},highlightMatch:{control:`boolean`},showTrigger:{control:`boolean`},loading:{control:`boolean`},disabled:{control:`boolean`},invalid:{control:`boolean`},locale:{control:`object`},startAdornment:{control:!1},multiple:{control:!1},value:{control:!1},onValueChange:{action:`valueChange`},onInputValueChange:{action:`inputValueChange`},onOpenChange:{action:`openChange`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},s2={args:{placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},c2={render:()=>Q.jsx(X,{showTrigger:!1,placeholder:`Start typing to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},$={args:{showTrigger:!1,startAdornment:Q.jsx(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries...`,options:[{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]}},l2={args:{placeholder:`Select a fruit...`,options:[{value:`apple`,label:`Apple`,icon:`nutrition`},{value:`banana`,label:`Banana`,icon:`nutrition`},{value:`cherry`,label:`Cherry`,icon:`nutrition`}]}},u2={render:()=>Q.jsx(X,{highlightMatch:!1,placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},d2={args:{loading:!0,placeholder:`Loading options...`,options:[]}},e4={args:{disabled:!0,placeholder:`Disabled autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},t4={args:{invalid:!0,placeholder:`Invalid autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},n4={args:{locale:{loading:`Fetching...`,noMatches:`No matching options found`},placeholder:`Search or type...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},r4={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=Z.useState([]),[r,i]=Z.useState(!1),a=async e=>{e?(i(!0),await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}].filter(t=>t.label.toLowerCase().includes(e.toLowerCase()))),i(!1)):n([])};return Q.jsx(X,{...e,options:t,loading:r,onInputValueChange:a,showTrigger:!1,startAdornment:Q.jsx(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries (async)...`,locale:{noMatches:`No results found`}})}},i4={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=Z.useState([]),[r,i]=Z.useState(!0);return Z.useEffect(()=>{(async()=>{await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]),i(!1)})()},[]),Q.jsx(X,{...e,options:t,loading:r,placeholder:`Select a country...`})}},a4={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=Z.useState([{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`},{value:`compliance`,label:`Compliance`},{value:`nightly`,label:`Nightly`}]),[n,r]=Z.useState([`production`,`security`]);return Q.jsx(X,{multiple:!0,options:e,value:n,onValueChange:r,onCreate:e=>t(t=>[...t,{value:e,label:e}])})}},o4={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=Z.useState([]);return Q.jsx(X,{multiple:!0,options:[{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`}],value:e,onValueChange:t})}},s4={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=Z.useState(!1);return Q.jsxs(Q.Fragment,{children:[Q.jsx(no,{onClick:()=>n(!0),children:`Assign owner`}),Q.jsxs(io,{open:t,onOpenChange:n,columns:4,children:[Q.jsxs(io.Header,{children:[Q.jsx(io.Title,{children:`Assign owner`}),Q.jsx(io.CloseTrigger,{})]}),Q.jsx(io.Body,{children:Q.jsx(X,{...e,placeholder:`Search team members...`,options:[{value:`alice`,label:`Alice Cohen`},{value:`bob`,label:`Bob Levi`},{value:`carol`,label:`Carol Smith`}]})})]})]})}},c4={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return Q.jsxs(z,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Large`}),Q.jsx(X,{options:e,size:`large`,placeholder:`Large autocomplete`})]}),Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Default`}),Q.jsx(X,{options:e,size:`default`,placeholder:`Default autocomplete`})]}),Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Small`}),Q.jsx(X,{options:e,size:`small`,placeholder:`Small autocomplete`})]}),t2.map(t=>Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsxs(R,{variant:`body-xs-reg`,color:`secondary`,children:[`Tags, `,t]}),Q.jsx(X,{multiple:!0,size:t,options:e,value:[`apple`,`banana`]})]},t))]})}},l4={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return Q.jsxs(z,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Disabled`}),Q.jsx(X,{options:e,disabled:!0,placeholder:`Disabled autocomplete`})]}),Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Invalid`}),Q.jsx(X,{options:e,invalid:!0,placeholder:`Invalid autocomplete`})]}),Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags`}),Q.jsx(X,{multiple:!0,options:e,value:[`apple`,`banana`,`cherry`]})]}),Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, disabled`}),Q.jsx(X,{multiple:!0,options:e,value:[`apple`,`banana`],disabled:!0})]}),Q.jsxs(z,{direction:`column`,gap:`var(--2xs)`,children:[Q.jsx(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, invalid`}),Q.jsx(X,{multiple:!0,options:e,value:[`apple`],invalid:!0})]})]})}},u4=[`Default`,`SearchMode`,`WithStartAdornment`,`WithOptionIcons`,`WithoutHighlight`,`Loading`,`Disabled`,`Invalid`,`Localized`,`AsyncSearch`,`AsyncOptions`,`Tags`,`TagsSelectOnly`,`InsideModal`,`Sizes`,`States`],s2.parameters={...s2.parameters,docs:{...s2.parameters?.docs,source:{originalSource:`{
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
}`,...s2.parameters?.docs?.source},description:{story:`The default autocomplete opens its dropdown from the trigger arrow or by typing,
and highlights the matching text while the list is filtered. Reach for this when the
user should be able to both browse the full list and search within it.`,...s2.parameters?.docs?.description}}},c2.parameters={...c2.parameters,docs:{...c2.parameters?.docs,source:{originalSource:`{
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
}`,...c2.parameters?.docs?.source},description:{story:`Search mode hides the trigger arrow so the list only opens while typing. Use it for
search-style inputs where a persistent dropdown affordance would imply a short, fixed list.`,...c2.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"A `startAdornment` renders content before the input — most often a search icon — to\nreinforce the search intent without adding a separate label.",...$.parameters?.docs?.description}}},l2.parameters={...l2.parameters,docs:{...l2.parameters?.docs,source:{originalSource:`{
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
}`,...l2.parameters?.docs?.source},description:{story:"Each option can carry an `icon` that renders alongside its label, useful for giving\noptions a recognizable visual anchor.",...l2.parameters?.docs?.description}}},u2.parameters={...u2.parameters,docs:{...u2.parameters?.docs,source:{originalSource:`{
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
}`,...u2.parameters?.docs?.source},description:{story:"Disable match highlighting when the emphasized `mark` styling would compete with the\noption content, or when matches are handled server-side and no local query is available.",...u2.parameters?.docs?.description}}},d2.parameters={...d2.parameters,docs:{...d2.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    placeholder: 'Loading options...',
    options: []
  }
}`,...d2.parameters?.docs?.source},description:{story:"While `loading` is true a loading message replaces the option list, signalling that\nresults are being fetched. Pair it with server-driven `options` (see AsyncSearch).",...d2.parameters?.docs?.description}}},e4.parameters={...e4.parameters,docs:{...e4.parameters?.docs,source:{originalSource:`{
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
}`,...e4.parameters?.docs?.source},description:{story:`The disabled state blocks all interaction and dims the control. Use it when the field
depends on another selection that has not been made yet.`,...e4.parameters?.docs?.description}}},t4.parameters={...t4.parameters,docs:{...t4.parameters?.docs,source:{originalSource:`{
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
}`,...t4.parameters?.docs?.source},description:{story:`The invalid state applies an error border for use with external validation — the input
stays focusable so the user can correct their entry.`,...t4.parameters?.docs?.description}}},n4.parameters={...n4.parameters,docs:{...n4.parameters?.docs,source:{originalSource:`{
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
}`,...n4.parameters?.docs?.source},description:{story:"The `locale` prop overrides the loading and empty-state messages so the component can be\ntranslated. Only the strings passed are overridden; omitted keys keep their defaults.",...n4.parameters?.docs?.description}}},r4.parameters={...r4.parameters,docs:{...r4.parameters?.docs,source:{originalSource:`{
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
}`,...r4.parameters?.docs?.source},description:{story:"For server-driven search, keep the fetched results in local state and feed them back via\n`options` while toggling `loading`. This is the recommended pattern for large or remote\ndatasets that should not be filtered on the client.",...r4.parameters?.docs?.description}}},i4.parameters={...i4.parameters,docs:{...i4.parameters?.docs,source:{originalSource:`{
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
}`,...i4.parameters?.docs?.source},description:{story:"When the full option set is fetched once on mount, start in a `loading` state and swap in\nthe results when the request resolves. After that the component filters locally.",...i4.parameters?.docs?.description}}},a4.parameters={...a4.parameters,docs:{...a4.parameters?.docs,source:{originalSource:`{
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
}`,...a4.parameters?.docs?.source},description:{story:'Tags mode (`multiple`) collects several values as removable tags inside the field. Picking\nan option toggles it and keeps the list open. Pass `onCreate` to let users add tags that are\nnot in the list yet: type a name and press Enter or a comma, pick the "Create new tag" row, or\npaste a comma-separated list. Append created names to `options` so they stay selectable.',...a4.parameters?.docs?.description}}},o4.parameters={...o4.parameters,docs:{...o4.parameters?.docs,source:{originalSource:`{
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
}`,...o4.parameters?.docs?.source},description:{story:"Without `onCreate`, tags mode only allows picking existing options. Use it where a value must\nalready exist elsewhere, such as filtering by tags that are defined on other records.",...o4.parameters?.docs?.description}}},s4.parameters={...s4.parameters,docs:{...s4.parameters?.docs,source:{originalSource:`{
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
}`,...s4.parameters?.docs?.source},description:{story:"DsAutocomplete can be placed inside a DsModal (or DsDialog). The dropdown opens over the\nmodal content, and its options stay exposed to assistive technology as a `listbox` of\n`option`s, so screen reader users can pick a value without any extra wiring.",...s4.parameters?.docs?.description}}},c4.parameters={...c4.parameters,docs:{...c4.parameters?.docs,source:{originalSource:`{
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
behavior for each state is covered by the individual stories and browser tests.`,...l4.parameters?.docs?.description}}}})))()}d4();export{i4 as AsyncOptions,r4 as AsyncSearch,s2 as Default,e4 as Disabled,s4 as InsideModal,t4 as Invalid,d2 as Loading,n4 as Localized,c2 as SearchMode,c4 as Sizes,l4 as States,a4 as Tags,o4 as TagsSelectOnly,l2 as WithOptionIcons,$ as WithStartAdornment,u2 as WithoutHighlight,u4 as __namedExportsOrder,o2 as default};