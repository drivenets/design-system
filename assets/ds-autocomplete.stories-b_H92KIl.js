import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-Ctxte6Mn.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./classnames-CJSyFEpD.js";import{n as o,t as s}from"./ds-icon-DVLkNQR4.js";import{D as c,E as l,J as u,M as d,N as f,Q as ee,R as p,St as te,U as m,_ as h,a as g,at as ne,b as _,c as v,d as y,f as b,ft as x,i as re,it as ie,l as S,m as C,n as w,o as ae,p as T,pt as E,r as D,rt as O,s as oe,st as se,t as k,u as A,v as ce,x as le,xt as ue,y as j}from"./runtime-D7kBqeqg.js";import{a as de,n as fe,r as pe,t as me}from"./raf-cDnv9ujH.js";import{C as he,F as M,L as ge,P as N,c as _e,i as P,n as ve,o as ye,r as F,t as be,x as xe}from"./use-environment-context-DCPMH3jQ.js";import{H as Se,R as I,_ as Ce,a as we,b as Te,c as Ee,d as L,f as De,g as Oe,i as ke,l as Ae,o as je,s as Me,u as Ne,v as Pe,y as Fe}from"./ds-tooltip-Dxirq6Dv.js";import{n as Ie,t as Le}from"./caret-CZ7XIk7M.js";import{r as Re,t as ze}from"./dismissable-layer-CUc6YF_m.js";import{n as Be,r as Ve}from"./mutation-observer-C7RfqOSr.js";import{n as He,r as Ue,t as We}from"./navigate-LmopzYxr.js";import{n as Ge,t as Ke}from"./scroll-BZQ-dzq2.js";import{n as qe,t as Je}from"./equal-C5miH3d3.js";import{i as Ye,o as Xe,r as Ze,s as Qe}from"./use-event-C1aa5wxf.js";import{a as $e,c as et,i as tt,n as nt,o as rt,r as it,s as at,t as ot}from"./list-collection-cygaCb5X.js";import{n as st,t as ct}from"./dist-BqyBfCgN.js";import{t as lt}from"./cache-DTzaR0_O.js";import{n as ut,t as dt}from"./use-field-context-B96pYONz.js";import{n as ft,t as pt}from"./highlight-CyDwH_5M.js";import{n as mt,t as ht}from"./portal-W8WpXMd3.js";import{n as R,t as gt}from"./ds-typography-_tW3ZyrI.js";import{n as _t,t as vt}from"./ds-button-v3-BSDWWiI0.js";import{n as yt,t as z}from"./ds-stack-HhBN_hpr.js";import{t as bt}from"./ds-modal-CmdjoG6H.js";import{t as xt}from"./ds-modal-DgR2iWH9.js";import{t as St}from"./ds-tag-hl9n_81-.js";import{t as Ct}from"./ds-tag-C9TVBa_4.js";var wt,B;function Tt(){return(Tt=t((()=>{te(),wt=ue(`combobox`).parts(`root`,`clearTrigger`,`content`,`control`,`input`,`item`,`itemGroup`,`itemGroupLabel`,`itemIndicator`,`itemText`,`label`,`list`,`positioner`,`trigger`),B=wt.build()})))()}var Et;function Dt(){return(Dt=t((()=>{et(),Et=e=>new at(e),Et.empty=()=>new at({items:[]})})))()}var Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,V,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt;function Jt(){return(Jt=t((()=>{I(),Le(),Ot=e=>e.ids?.root??`combobox:${e.id}`,kt=e=>e.ids?.label??`combobox:${e.id}:label`,At=e=>e.ids?.control??`combobox:${e.id}:control`,jt=e=>e.ids?.input??`combobox:${e.id}:input`,Mt=e=>e.ids?.content??`combobox:${e.id}:content`,Nt=e=>e.ids?.positioner??`combobox:${e.id}:popper`,Pt=e=>e.ids?.trigger??`combobox:${e.id}:toggle-btn`,Ft=e=>e.ids?.clearTrigger??`combobox:${e.id}:clear-btn`,It=(e,t)=>e.ids?.itemGroup?.(t)??`combobox:${e.id}:optgroup:${t}`,Lt=(e,t)=>e.ids?.itemGroupLabel?.(t)??`combobox:${e.id}:optgroup-label:${t}`,Rt=(e,t)=>e.ids?.item?.(t)??`combobox:${e.id}:option:${t}`,zt=e=>e.getById(Ot(e)),V=e=>e.getById(Mt(e)),Bt=e=>e.getById(jt(e)),Vt=e=>e.getById(Nt(e)),Ht=e=>e.getById(At(e)),Ut=e=>e.getById(Pt(e)),Wt=e=>e.getById(Ft(e)),Gt=(e,t)=>{if(t==null)return null;let n=`[role=option][data-value="${CSS.escape(t)}"]`;return Se(V(e),n)},Kt=e=>{let t=Bt(e);e.isActiveElement(t)||t?.focus({preventScroll:!0}),Ie(t)},qt=e=>{let t=Ut(e);e.isActiveElement(t)||t?.focus({preventScroll:!0})}})))()}var Yt;function Xt(){return(Xt=t((()=>{Yt={triggerLabel:`Toggle suggestions`,clearTriggerLabel:`Clear value`,resultsCount:e=>e===1?`1 result`:`${e} results`,noResults:`No results`,loading:`Loading results`}})))()}function Zt(e,t){let{context:n,prop:r,state:i,send:a,scope:o,computed:s}=e,l=c(Yt,r(`translations`)),u=r(`collection`),d=!!r(`disabled`),f=s(`isInteractive`),p=!!r(`invalid`),te=!!r(`required`),m=!!r(`readOnly`),h=i.hasTag(`open`),g=!!r(`loading`),_=i.hasTag(`focused`),v=r(`composite`),y=n.get(`highlightedValue`),b=n.get(`currentPlacement`),x=b?Te(b):void 0,re=Oe({...r(`positioning`),placement:b});function S(e){let t=u.getItemDisabled(e.item),r=u.getItemValue(e.item);return le(r,()=>`[zag-js] No value found for item ${JSON.stringify(e.item)}`),{value:r,disabled:!!(d||t),highlighted:y===r,selected:n.get(`value`).includes(r)}}return{focused:_,open:h,loading:g,inputValue:n.get(`inputValue`),highlightedValue:y,highlightedItem:n.get(`highlightedItem`),value:n.get(`value`),valueAsString:s(`valueAsString`),hasSelectedItems:s(`hasSelectedItems`),selectedItems:s(`selectedItems`),collection:r(`collection`),multiple:!!r(`multiple`),disabled:!!d,syncSelectedItems(){a({type:`SELECTED_ITEMS.SYNC`})},reposition(e={}){a({type:`POSITIONING.SET`,options:e})},setHighlightValue(e){a({type:`HIGHLIGHTED_VALUE.SET`,value:e})},clearHighlightValue(){a({type:`HIGHLIGHTED_VALUE.CLEAR`})},selectValue(e){a({type:`ITEM.SELECT`,value:e})},setValue(e){a({type:`VALUE.SET`,value:e})},setInputValue(e,t=`script`){a({type:`INPUT_VALUE.SET`,value:e,src:t})},clearValue(e){a(e==null?{type:`VALUE.CLEAR`}:{type:`ITEM.CLEAR`,value:e})},focus(){Bt(o)?.focus()},setOpen(e,t=`script`){a({type:e?`OPEN`:`CLOSE`,src:t,replaces:`open`})},getRootProps(){return t.element({...B.root.attrs,dir:r(`dir`),id:Ot(o),"data-invalid":M(p),"data-readonly":M(m)})},getLabelProps(){return t.label({...B.label.attrs,dir:r(`dir`),htmlFor:jt(o),id:kt(o),"data-readonly":M(m),"data-disabled":M(d),"data-invalid":M(p),"data-required":M(te),"data-focus":M(_),onClick(e){v||(e.preventDefault(),Ut(o)?.focus({preventScroll:!0}))}})},getControlProps(){return t.element({...B.control.attrs,dir:r(`dir`),id:At(o),"data-state":h?`open`:`closed`,"data-focus":M(_),"data-disabled":M(d),"data-invalid":M(p)})},getPositionerProps(){return t.element({...B.positioner.attrs,dir:r(`dir`),id:Nt(o),style:re.floating})},getInputProps(){return t.input({...B.input.attrs,dir:r(`dir`),"aria-invalid":N(p),"data-invalid":M(p),"data-autofocus":M(r(`autoFocus`)),name:r(`name`),form:r(`form`),disabled:d,required:r(`required`),autoComplete:`off`,autoCorrect:`off`,autoCapitalize:`none`,spellCheck:`false`,readOnly:m,placeholder:r(`placeholder`),id:jt(o),type:`text`,role:`combobox`,defaultValue:n.get(`inputValue`),"aria-autocomplete":s(`autoComplete`)?`both`:`list`,"aria-controls":Mt(o),"aria-expanded":h,"data-state":h?`open`:`closed`,"aria-activedescendant":y?Rt(o,y):void 0,onClick(e){e.defaultPrevented||r(`openOnClick`)&&f&&a({type:`INPUT.CLICK`,src:`input-click`})},onFocus(){d||a({type:`INPUT.FOCUS`})},onBlur(){d||a({type:`INPUT.BLUR`})},onChange(e){a({type:`INPUT.CHANGE`,value:e.currentTarget.value,src:`input-change`})},onKeyDown(e){if(e.defaultPrevented||!f||ie(e)||(e.ctrlKey||e.shiftKey)&&e.key!==`Enter`)return;let t=r(`openOnKeyPress`),n=e.ctrlKey||e.metaKey||e.shiftKey;(0,{ArrowDown(e){(t||h)&&(a({type:e.altKey?`OPEN`:`INPUT.ARROW_DOWN`,keypress:!0,src:`arrow-key`}),e.preventDefault())},ArrowUp(){(t||h)&&(a({type:e.altKey?`CLOSE`:`INPUT.ARROW_UP`,keypress:!0,src:`arrow-key`}),e.preventDefault())},Home(e){n||(a({type:`INPUT.HOME`,keypress:!0}),h&&e.preventDefault())},End(e){n||(a({type:`INPUT.END`,keypress:!0}),h&&e.preventDefault())},Enter(e){a({type:`INPUT.ENTER`,keypress:!0,src:`item-select`,modifiers:He(e)});let t=y!=null,n=r(`alwaysSubmitOnEnter`),i=s(`isCustomValue`)&&!r(`allowCustomValue`);if(h&&!n&&(t||i)&&e.preventDefault(),y==null)return;let c=Gt(o,y);he(c)&&r(`navigate`)?.({value:y,node:c,href:c.href,modifiers:He(e)})},Escape(){a({type:`INPUT.ESCAPE`,keypress:!0,src:`escape-key`}),e.preventDefault()}}[ee(e,{dir:r(`dir`)})])?.(e)}})},getTriggerProps(e={}){return t.button({...B.trigger.attrs,dir:r(`dir`),id:Pt(o),"aria-haspopup":v?`listbox`:`dialog`,type:`button`,tabIndex:e.focusable?void 0:-1,"aria-label":l.triggerLabel,"aria-expanded":h,"data-state":h?`open`:`closed`,"aria-controls":h?Mt(o):void 0,disabled:d,"data-invalid":M(p),"data-focusable":M(e.focusable),"data-readonly":M(m),"data-disabled":M(d),onFocus(){e.focusable&&a({type:`INPUT.FOCUS`,src:`trigger`})},onClick(e){e.defaultPrevented||f&&se(e)&&a({type:`TRIGGER.CLICK`,src:`trigger-click`})},onPointerDown(e){f&&e.pointerType!==`touch`&&se(e)&&(e.preventDefault(),queueMicrotask(()=>{Kt(o)}))},onKeyDown(e){if(e.defaultPrevented||v)return;let t={ArrowDown(){a({type:`INPUT.ARROW_DOWN`,src:`arrow-key`})},ArrowUp(){a({type:`INPUT.ARROW_UP`,src:`arrow-key`})}}[ee(e,{dir:r(`dir`)})];t&&(t(e),e.preventDefault())}})},getContentProps(){return t.element({...B.content.attrs,dir:r(`dir`),id:Mt(o),role:v?`listbox`:`dialog`,tabIndex:-1,hidden:!h,"data-state":h?`open`:`closed`,"data-placement":b,"data-side":x,"aria-labelledby":kt(o),"aria-multiselectable":r(`multiple`)&&v?!0:void 0,"aria-busy":v?N(g):void 0,"data-empty":M(u.size===0),"data-loading":M(g),onPointerDown(e){se(e)&&e.preventDefault()}})},getListProps(){return t.element({...B.list.attrs,role:v?void 0:`listbox`,"data-empty":M(u.size===0),"aria-labelledby":kt(o),"aria-multiselectable":r(`multiple`)&&!v?!0:void 0,"aria-busy":v?void 0:N(g),"data-loading":M(g)})},getClearTriggerProps(){return t.button({...B.clearTrigger.attrs,dir:r(`dir`),id:Ft(o),type:`button`,tabIndex:-1,disabled:d,"data-invalid":M(p),"aria-label":l.clearTriggerLabel,"aria-controls":jt(o),hidden:!n.get(`value`).length,onPointerDown(e){se(e)&&e.preventDefault()},onClick(e){e.defaultPrevented||f&&a({type:`VALUE.CLEAR`,src:`clear-trigger`})}})},getItemState:S,getItemProps(e){let n=S(e),i=n.value;return t.element({...B.item.attrs,dir:r(`dir`),id:Rt(o,i),role:`option`,tabIndex:-1,"data-highlighted":M(n.highlighted),"data-state":n.selected?`checked`:`unchecked`,"aria-selected":n.selected,"aria-disabled":N(n.disabled),"data-disabled":M(n.disabled),"data-value":n.value,onPointerMove(){n.disabled||Ze()===`pointer`&&(n.highlighted||a({type:`ITEM.POINTER_MOVE`,value:i}))},onPointerLeave(){e.persistFocus||n.disabled||Ze()===`pointer`&&a({type:`ITEM.POINTER_LEAVE`,value:i})},onClick(e){ne(e)||n.disabled||a({type:`ITEM.CLICK`,src:`item-select`,value:i,modifiers:He(e)})}})},getItemTextProps(e){let n=S(e);return t.element({...B.itemText.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,"data-disabled":M(n.disabled),"data-highlighted":M(n.highlighted)})},getItemIndicatorProps(e){let n=S(e);return t.element({"aria-hidden":!0,...B.itemIndicator.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,hidden:!n.selected})},getItemGroupProps(e){let{id:n}=e;return t.element({...B.itemGroup.attrs,dir:r(`dir`),id:It(o,n),"aria-labelledby":Lt(o,n),"data-empty":M(u.size===0),role:`group`})},getItemGroupLabelProps(e){let{htmlFor:n}=e;return t.element({...B.itemGroupLabel.attrs,dir:r(`dir`),id:Lt(o,n),role:`presentation`})}}}function Qt(){return(Qt=t((()=>{ge(),O(),Ue(),xe(),Ye(),Ce(),l(),Tt(),Jt(),Xt()})))()}function $t(e){return(e.previousEvent||e).src}function en(e){let t=c(Yt,e(`translations`));if(e(`loading`))return t.loading;let n=e(`collection`).size;return n===0?t.noResults:t.resultsCount(n)}var tn,nn,rn,H,U,an,on;function sn(){return(sn=t((()=>{$e(),h(),ze(),fe(),Ue(),x(),Be(),Ke(),Le(),Ye(),st(),Fe(),m(),ye(),Je(),d(),l(),Dt(),Jt(),Xt(),{guards:tn,createMachine:nn,choose:rn}=ce(),{and:H,not:U}=tn,an=1e3,on=nn({props({props:e}){return{loopFocus:!0,openOnClick:!1,defaultValue:[],defaultInputValue:``,closeOnSelect:!e.multiple,allowCustomValue:!1,alwaysSubmitOnEnter:!1,inputBehavior:`none`,selectionBehavior:e.multiple?`clear`:`replace`,openOnKeyPress:!0,openOnChange:!0,composite:!0,navigate(e){We(e.node,e.modifiers)},collection:Et.empty(),...e,positioning:{placement:`bottom`,sameWidth:!0,...e.positioning}}},initialState({prop:e}){return e(`open`)||e(`defaultOpen`)?`open.suggesting`:`closed.idle`},refs(){return{liveRegion:null,resultsRegion:null,finalFocusFrame:me.create(),highlightFrame:me.create()}},exit:[`cancelFinalFocus`,`cancelHighlightFrame`],context({prop:e,bindable:t,getContext:n,getEvent:r}){let i=e(`value`)??e(`defaultValue`)??[],a=e(`collection`).findMany(i);return{currentPlacement:t(()=>({defaultValue:void 0})),value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),isEqual:qe,hash(e){return e.join(`,`)},onChange(t){let r=n(),i=e(`collection`),a=r.get(`selectedItemMap`),o=tt({values:t,collection:i,selectedItemMap:a}),s=e(`value`)??t,c=s===t?o:tt({values:s,collection:i,selectedItemMap:o.nextSelectedItemMap});r.set(`selectedItemMap`,c.nextSelectedItemMap),e(`onValueChange`)?.({value:t,items:o.selectedItems})}})),highlightedValue:t(()=>({defaultValue:e(`defaultHighlightedValue`)||null,value:e(`highlightedValue`),onChange(t){let n=e(`collection`).find(t);e(`onHighlightChange`)?.({highlightedValue:t,highlightedItem:n})}})),inputValue:t(()=>{let t=e(`inputValue`)||e(`defaultInputValue`),n=e(`value`)||e(`defaultValue`);if(!t.trim()&&!e(`multiple`)){let r=e(`collection`).stringifyMany(n);t=f(e(`selectionBehavior`),{preserve:t||r,replace:r,clear:``})}return{defaultValue:t,value:e(`inputValue`),onChange(t){let n=r(),i=(n.previousEvent||n).src;e(`onInputValueChange`)?.({inputValue:t,reason:i})}}}),highlightedItem:t(()=>{let t=e(`highlightedValue`);return{defaultValue:e(`collection`).find(t)}}),selectedItemMap:t(()=>({defaultValue:it({selectedItems:a,collection:e(`collection`)})}))}},computed:{isInputValueEmpty:({context:e})=>e.get(`inputValue`).length===0,isInteractive:({prop:e})=>!(e(`readOnly`)||e(`disabled`)),autoComplete:({prop:e})=>e(`inputBehavior`)===`autocomplete`,autoHighlight:({prop:e})=>e(`inputBehavior`)===`autohighlight`,hasSelectedItems:({context:e})=>e.get(`value`).length>0,selectedItems:({context:e,prop:t})=>rt({values:e.get(`value`),collection:t(`collection`),selectedItemMap:e.get(`selectedItemMap`)}),valueAsString:({computed:e,prop:t})=>t(`collection`).stringifyItems(e(`selectedItems`)),isCustomValue:({context:e,computed:t})=>e.get(`inputValue`)!==t(`valueAsString`)},watch({context:e,prop:t,track:n,action:r,send:i}){n([()=>e.hash(`value`)],()=>{r([`syncSelectedItems`])}),n([()=>e.get(`inputValue`)],()=>{r([`syncInputValue`,`announceResults`])}),n([()=>e.get(`highlightedValue`)],()=>{r([`syncHighlightedItem`,`autofillInputValue`,`announceHighlightedItem`])}),n([()=>t(`open`)],()=>{r([`toggleVisibility`])}),n([()=>t(`collection`).toString()],()=>{i({type:`CHILDREN_CHANGE`}),r([`announceResults`])}),n([()=>t(`loading`)],()=>{r([`announceResults`])})},on:{"SELECTED_ITEMS.SYNC":{actions:[`syncSelectedItems`]},"HIGHLIGHTED_VALUE.SET":{actions:[`setHighlightedValue`]},"HIGHLIGHTED_VALUE.CLEAR":{actions:[`clearHighlightedValue`]},"ITEM.SELECT":{actions:[`selectItem`]},"ITEM.CLEAR":{actions:[`clearItem`]},"VALUE.SET":{actions:[`setValue`]},"INPUT_VALUE.SET":{actions:[`setInputValue`]},"POSITIONING.SET":{actions:[`reposition`]}},entry:rn([{guard:`autoFocus`,actions:[`setInitialFocus`]}]),states:{closed:{tags:[`closed`],initial:`idle`,states:{idle:{tags:[`idle`],entry:[`scrollContentToTop`,`clearHighlightedValue`],on:{"CONTROLLED.OPEN":{target:`open.interacting`},"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.FOCUS":{target:`focused`},OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`invokeOnOpen`]}],"VALUE.CLEAR":{target:`focused`,actions:[`clearInputValue`,`clearSelectedItems`,`setInitialFocus`]}}},focused:{tags:[`focused`],entry:[`scrollContentToTop`,`clearHighlightedValue`],exit:[`cancelFinalFocus`],on:{"CONTROLLED.OPEN":[{guard:`isChangeEvent`,target:`open.suggesting`},{target:`open.interacting`}],"INPUT.CHANGE":[{guard:H(`isOpenControlled`,`openOnChange`),actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{guard:`openOnChange`,target:`open.suggesting`,actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{actions:[`setInputValue`]}],"LAYER.INTERACT_OUTSIDE":{target:`idle`},"INPUT.ESCAPE":{guard:H(`isCustomValue`,U(`allowCustomValue`)),actions:[`revertInputValue`]},"INPUT.BLUR":{target:`idle`},"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_DOWN":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_UP":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]}],OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`invokeOnOpen`]}],"VALUE.CLEAR":{actions:[`clearInputValue`,`clearSelectedItems`]}}}}},open:{tags:[`open`,`focused`],entry:[`setInitialFocus`],exit:[`cancelHighlightFrame`],effects:[`trackFocusVisible`,`scrollToHighlightedItem`,`trackDismissableLayer`,`trackPlacement`,`trackLiveRegion`],on:{"CONTROLLED.CLOSE":[{guard:`restoreFocus`,target:`closed.focused`,actions:[`setFinalFocus`]},{target:`closed.idle`}],"INPUT.ENTER":[{guard:H(`isOpenControlled`,`isCustomValue`,U(`hasHighlightedItem`),U(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isCustomValue`,U(`hasHighlightedItem`),U(`allowCustomValue`)),target:`closed.focused`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isOpenControlled`,`closeOnSelect`),actions:[`selectHighlightedItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectHighlightedItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectHighlightedItem`]}],"ITEM.CLICK":[{guard:H(`isOpenControlled`,`closeOnSelect`),actions:[`selectItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectItem`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"LAYER.INTERACT_OUTSIDE":[{guard:H(`isOpenControlled`,`isCustomValue`,U(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isCustomValue`,U(`allowCustomValue`)),target:`closed.idle`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.idle`,actions:[`invokeOnClose`]}],CLOSE:[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}],"VALUE.CLEAR":[{guard:`isOpenControlled`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`scrollContentToTop`]},{target:`closed.focused`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`setFinalFocus`]}]},initial:`interacting`,states:{interacting:{on:{CHILDREN_CHANGE:[{guard:H(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{actions:[`scrollToHighlightedItem`]}],"INPUT.HOME":{actions:[`highlightFirstItem`]},"INPUT.END":{actions:[`highlightLastItem`]},"INPUT.ARROW_DOWN":[{guard:H(`autoComplete`,`isLastItemHighlighted`),actions:[`clearHighlightedValue`,`scrollContentToTop`]},{actions:[`highlightNextItem`]}],"INPUT.ARROW_UP":[{guard:H(`autoComplete`,`isFirstItemHighlighted`),actions:[`clearHighlightedValue`]},{actions:[`highlightPrevItem`]}],"INPUT.CHANGE":[{guard:`autoComplete`,target:`suggesting`,actions:[`setInputValue`,`scrollContentToTop`]},{target:`suggesting`,actions:[`clearHighlightedValue`,`setInputValue`,`scrollContentToTop`]}],"ITEM.POINTER_MOVE":{actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]},"LAYER.ESCAPE":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`syncInputValue`,`invokeOnClose`]},{guard:`autoComplete`,target:`closed.focused`,actions:[`syncInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}]}},suggesting:{exit:[`cancelResultsAnnouncement`],on:{CHILDREN_CHANGE:[{guard:H(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{guard:`autoHighlight`,actions:[`highlightFirstItem`]}],"INPUT.ARROW_DOWN":{target:`interacting`,actions:[`highlightNextItem`]},"INPUT.ARROW_UP":{target:`interacting`,actions:[`highlightPrevItem`]},"INPUT.HOME":{target:`interacting`,actions:[`highlightFirstItem`]},"INPUT.END":{target:`interacting`,actions:[`highlightLastItem`]},"INPUT.CHANGE":{actions:[`setInputValue`,`scrollContentToTop`]},"LAYER.ESCAPE":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"ITEM.POINTER_MOVE":{target:`interacting`,actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]}}}}}},implementations:{guards:{isInputValueEmpty:({computed:e})=>e(`isInputValueEmpty`),autoComplete:({computed:e,prop:t})=>e(`autoComplete`)&&!t(`multiple`),autoHighlight:({computed:e})=>e(`autoHighlight`),isFirstItemHighlighted:({prop:e,context:t})=>e(`collection`).firstValue===t.get(`highlightedValue`),isLastItemHighlighted:({prop:e,context:t})=>e(`collection`).lastValue===t.get(`highlightedValue`),isCustomValue:({computed:e})=>e(`isCustomValue`),allowCustomValue:({prop:e})=>!!e(`allowCustomValue`),hasHighlightedItem:({context:e})=>e.get(`highlightedValue`)!=null,closeOnSelect:({prop:e})=>!!e(`closeOnSelect`),isOpenControlled:({prop:e})=>e(`open`)!=null,openOnChange:({prop:e,context:t})=>{let n=e(`openOnChange`);return _e(n)?n:!!n?.({inputValue:t.get(`inputValue`)})},restoreFocus:({event:e})=>{let t=e.restoreFocus??e.previousEvent?.restoreFocus;return t==null||!!t},isChangeEvent:({event:e})=>e.previousEvent?.type===`INPUT.CHANGE`,autoFocus:({prop:e})=>!!e(`autoFocus`),isHighlightedItemRemoved:({prop:e,context:t})=>!e(`collection`).has(t.get(`highlightedValue`)),hasCollectionItems:({prop:e})=>e(`collection`).size>0},effects:{trackFocusVisible({scope:e}){return Qe({root:e.getRootNode?.()})},trackDismissableLayer({send:e,prop:t,scope:n}){return t(`disableLayer`)?void 0:Re(()=>V(n),{type:`listbox`,defer:!0,getRootNode:n.getRootNode,layerStyleTargets:[()=>Vt(n)],exclude:()=>[Bt(n),Ut(n),Wt(n)],onFocusOutside:t(`onFocusOutside`),onPointerDownOutside:t(`onPointerDownOutside`),onInteractOutside:t(`onInteractOutside`),onEscapeKeyDown(t){t.preventDefault(),t.stopPropagation(),e({type:`LAYER.ESCAPE`,src:`escape-key`})},onDismiss(){e({type:`LAYER.INTERACT_OUTSIDE`,src:`interact-outside`,restoreFocus:!1})}})},trackLiveRegion({refs:e,scope:t}){let n=()=>zt(t),r=ct({level:`assertive`,document:t.getDoc(),root:n}),i=ct({level:`polite`,document:t.getDoc(),root:n});return e.set(`liveRegion`,r),e.set(`resultsRegion`,i),()=>{r.destroy(),i.destroy(),e.set(`liveRegion`,null),e.set(`resultsRegion`,null)}},trackPlacement({context:e,prop:t,scope:n}){return e.set(`currentPlacement`,t(`positioning`).placement),Pe(()=>Ht(n)||Ut(n),()=>Vt(n),{...t(`positioning`),defer:!0,onComplete(t){e.set(`currentPlacement`,t.placement)}})},scrollToHighlightedItem({context:e,prop:t,scope:n}){let r=Bt(n),i=[],a=r=>{if(Ze()===`pointer`)return;let a=e.get(`highlightedValue`);if(!a)return;let o=V(n),s=t(`scrollToIndexFn`);if(s){s({index:t(`collection`).indexOf(a),immediate:r,getElement:()=>Gt(n,a)});return}let c=Gt(n,a),l=de(()=>{Ge(c,{rootEl:o,block:`nearest`})});i.push(l)},o=de(()=>{Xe(`virtual`),a(!0)});i.push(o);let s=Ve(r,{attributes:[`aria-activedescendant`],callback:()=>a(!1)});return i.push(s),()=>{i.forEach(e=>e())}}},actions:{reposition({context:e,prop:t,scope:n,event:r}){Pe(()=>Ht(n),()=>Vt(n),{...t(`positioning`),...r.options,defer:!0,listeners:!1,onComplete(t){e.set(`currentPlacement`,t.placement)}})},setHighlightedValue({context:e,event:t}){t.value!=null&&e.set(`highlightedValue`,t.value)},clearHighlightedValue({context:e}){e.set(`highlightedValue`,null)},selectHighlightedItem(e){let{context:t,event:n,prop:r}=e,i=r(`collection`),a=t.get(`highlightedValue`);if(!a||!i.has(a))return;let o=r(`multiple`)?p(t.get(`value`),a):[a];r(`onSelect`)?.({value:o,itemValue:a,modifiers:He(n.modifiers)}),t.set(`value`,o);let s=f(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i.stringifyMany(o),clear:``});t.set(`inputValue`,s)},scrollToHighlightedItem({context:e,prop:t,scope:n}){pe(()=>{let r=e.get(`highlightedValue`);if(r==null)return;let i=Gt(n,r),a=V(n),o=t(`scrollToIndexFn`);o?o({index:t(`collection`).indexOf(r),immediate:!0,getElement:()=>Gt(n,r)}):Ge(i,{rootEl:a,block:`nearest`})})},selectItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=i(`multiple`)?p(t.get(`value`),n.value):[n.value];i(`onSelect`)?.({value:e,itemValue:n.value,modifiers:He(n.modifiers)}),t.set(`value`,e);let r=f(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},clearItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=u(t.get(`value`),n.value);t.set(`value`,e);let r=f(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},setInitialFocus({scope:e}){de(()=>{Kt(e)})},setFinalFocus({scope:e,refs:t}){t.get(`finalFocusFrame`).request(()=>{Ut(e)?.dataset.focusable==null?Kt(e):qt(e)})},cancelFinalFocus({refs:e}){e.get(`finalFocusFrame`).cancel()},cancelHighlightFrame({refs:e}){e.get(`highlightFrame`).cancel()},syncInputValue({context:e,scope:t,event:n}){let r=Bt(t);r&&(r.value=e.get(`inputValue`),queueMicrotask(()=>{n.current().type!==`INPUT.CHANGE`&&Ie(r)}))},setInputValue({context:e,event:t}){e.set(`inputValue`,t.value)},clearInputValue({context:e}){e.set(`inputValue`,``)},revertInputValue({context:e,prop:t,computed:n}){let r=t(`selectionBehavior`),i=f(r,{replace:n(`hasSelectedItems`)?n(`valueAsString`):``,preserve:e.get(`inputValue`),clear:``});e.set(`inputValue`,i)},setValue(e){let{context:t,flush:n,event:r,prop:i}=e;n(()=>{t.set(`value`,r.value);let e=f(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(r.value),clear:``});t.set(`inputValue`,e)})},clearSelectedItems(e){let{context:t,flush:n,prop:r}=e;n(()=>{t.set(`value`,[]);let e=f(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r(`collection`).stringifyMany([]),clear:``});t.set(`inputValue`,e)})},scrollContentToTop({prop:e,scope:t}){let n=e(`scrollToIndexFn`);if(n){let r=e(`collection`).firstValue;n({index:0,immediate:!0,getElement:()=>Gt(t,r)})}else{let e=V(t);if(!e)return;e.scrollTop=0}},invokeOnOpen({prop:e,event:t,context:n}){let r=$t(t);e(`onOpenChange`)?.({open:!0,reason:r,value:n.get(`value`)})},invokeOnClose({prop:e,event:t,context:n}){let r=$t(t);e(`onOpenChange`)?.({open:!1,reason:r,value:n.get(`value`)})},highlightFirstItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).firstValue;n&&e.set(`highlightedValue`,n)};V(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightFirstItemIfNeeded({computed:e,action:t}){e(`autoHighlight`)&&t([`highlightFirstItem`])},highlightLastItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).lastValue;n&&e.set(`highlightedValue`,n)};V(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightNextItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?(n=i.getNextValue(r),!n&&t(`loopFocus`)&&(n=i.firstValue)):n=i.firstValue,n&&e.set(`highlightedValue`,n)},highlightPrevItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?(n=i.getPreviousValue(r),!n&&t(`loopFocus`)&&(n=i.lastValue)):n=i.lastValue,n&&e.set(`highlightedValue`,n)},highlightFirstSelectedItem({context:e,prop:t,refs:n}){n.get(`highlightFrame`).request(()=>{let[n]=t(`collection`).sort(e.get(`value`));n&&e.set(`highlightedValue`,n)})},highlightFirstOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=null;r=n(`hasSelectedItems`)?t(`collection`).sort(e.get(`value`))[0]:t(`collection`).firstValue,r&&e.set(`highlightedValue`,r)})},highlightLastOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=t(`collection`),i=null;i=n(`hasSelectedItems`)?r.sort(e.get(`value`))[0]:r.lastValue,i&&e.set(`highlightedValue`,i)})},autofillInputValue({context:e,computed:t,prop:n,event:r,scope:i}){let a=Bt(i),o=n(`collection`);if(!t(`autoComplete`)||!a||!r.keypress)return;let s=o.stringify(e.get(`highlightedValue`));de(()=>{a.value=s||e.get(`inputValue`)})},syncSelectedItems(e){queueMicrotask(()=>{let{context:t,prop:n}=e,r=n(`collection`),i=t.get(`value`),a=t.get(`selectedItemMap`),o=tt({values:i,collection:r,selectedItemMap:a});t.set(`selectedItemMap`,o.nextSelectedItemMap);let s=f(n(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r.stringifyMany(i),clear:``});t.set(`inputValue`,s)})},syncHighlightedItem({context:e,prop:t}){let n=t(`collection`).find(e.get(`highlightedValue`));e.set(`highlightedItem`,n)},announceHighlightedItem({context:e,prop:t,refs:n}){if(!E())return;let r=e.get(`highlightedValue`),i=r?t(`collection`).stringifyItem(t(`collection`).find(r)):null;if(!i)return;let a=r?e.get(`value`).includes(r):!1;n.get(`liveRegion`)?.announce(a?`${i}, selected`:i)},announceResults({refs:e,prop:t}){e.get(`resultsRegion`)?.announce(en(t),an)},cancelResultsAnnouncement({refs:e}){e.get(`resultsRegion`)?.cancel()},toggleVisibility({event:e,send:t,prop:n}){t({type:n(`open`)?`CONTROLLED.OPEN`:`CONTROLLED.CLOSE`,previousEvent:e})}}}})})))()}var cn;function ln(){return(ln=t((()=>{Tt(),cn=wt.extendWith(`empty`)})))()}function un(e){let{locale:t,...n}=e||{},r=dn(t||`en-US`,{usage:`search`,...n});function i(e){return e=e.normalize(`NFC`),r.resolvedOptions().ignorePunctuation&&(e=e.replace(/\p{P}/gu,``)),e}function a(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(0,t.length),t)===0)}function o(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(-t.length),t)===0)}function s(e,t){if(t.length===0)return!0;e=i(e),t=i(t);let n=0,a=t.length;for(;n+a<=e.length;n++){let i=e.slice(n,n+a);if(r.compare(t,i)===0)return!0}return!1}return{startsWith:a,endsWith:o,contains:s}}var dn;function fn(){return(fn=t((()=>{dn=lt(Intl.Collator)})))()}function pn(e){let t=v(),n=e.locale??t.locale;return(0,mn.useMemo)(()=>un({...e,locale:n}),[n,e])}var mn;function hn(){return(hn=t((()=>{oe(),mn=r(),fn()})))()}var gn,W;function G(){return(G=t((()=>{P(),[gn,W]=F({name:`ComboboxContext`,hookName:`useComboboxContext`,providerName:`<ComboboxProvider />`})})))()}var _n,vn,yn;function bn(){return(bn=t((()=>{A(),G(),_n=r(),j(),vn=n(),yn=(0,_n.forwardRef)((e,t)=>{let n=W(),r=_(n.getClearTriggerProps(),e);return(0,vn.jsx)(S.button,{...r,ref:t})}),yn.displayName=`ComboboxClearTrigger`})))()}var xn,Sn,Cn;function wn(){return(wn=t((()=>{y(),A(),Ee(),we(),G(),xn=r(),j(),Sn=n(),Cn=(0,xn.forwardRef)((e,t)=>{let n=W(),r=je(),i=_(n.getContentProps(),r.getPresenceProps(),e),a=b(r.ref,t);return(0,Sn.jsx)(Me,{presence:r,children:(0,Sn.jsx)(S.div,{...i,ref:a})})}),Cn.displayName=`ComboboxContent`})))()}var Tn,En,Dn,On;function kn(){return(kn=t((()=>{ln(),A(),G(),Tn=r(),En=n(),Dn=cn.build(),On=(0,Tn.forwardRef)((e,t)=>W().collection.size===0?(0,En.jsx)(S.div,{...Dn.empty.attrs,...e,role:`presentation`,ref:t}):null),On.displayName=`ComboboxEmpty`})))()}var An;function jn(){return(jn=t((()=>{G(),An=e=>e.children(W())})))()}var Mn,Nn,Pn;function Fn(){return(Fn=t((()=>{A(),G(),Mn=r(),j(),Nn=n(),Pn=(0,Mn.forwardRef)((e,t)=>{let n=W(),r=_(n.getControlProps(),e);return(0,Nn.jsx)(S.div,{...r,ref:t})}),Pn.displayName=`ComboboxControl`})))()}var In,Ln,Rn;function zn(){return(zn=t((()=>{A(),dt(),G(),In=r(),j(),Ln=n(),Rn=(0,In.forwardRef)((e,t)=>{let n=W(),r=_(n.getInputProps(),e),i=ut();return(0,Ln.jsx)(S.input,{"aria-describedby":i?.ariaDescribedby,...r,ref:t})}),Rn.displayName=`ComboboxInput`})))()}var Bn,Vn;function Hn(){return(Hn=t((()=>{P(),[Bn,Vn]=F({name:`ComboboxItemContext`,hookName:`useComboboxItemContext`,providerName:`<ComboboxItemProvider />`})})))()}var Un,Wn;function Gn(){return(Gn=t((()=>{P(),[Un,Wn]=F({name:`ComboboxItemPropsContext`,hookName:`useComboboxItemPropsContext`,providerName:`<ComboboxItemPropsProvider />`})})))()}var Kn,qn,Jn,Yn;function Xn(){return(Xn=t((()=>{C(),A(),G(),Hn(),Gn(),Kn=r(),j(),qn=n(),Jn=T(),Yn=(0,Kn.forwardRef)((e,t)=>{let[n,r]=Jn(e,[`item`,`persistFocus`]),i=W(),a=_(i.getItemProps(n),r),o=i.getItemState(n);return(0,qn.jsx)(Un,{value:n,children:(0,qn.jsx)(Bn,{value:o,children:(0,qn.jsx)(S.div,{...a,ref:t})})})}),Yn.displayName=`ComboboxItem`})))()}var Zn;function Qn(){return(Qn=t((()=>{Hn(),Zn=e=>e.children(Vn())})))()}var $n,er;function tr(){return(tr=t((()=>{P(),[$n,er]=F({name:`ComboboxItemGroupPropsContext`,hookName:`useComboboxItemGroupPropsContext`,providerName:`<ComboboxItemGroupPropsProvider />`})})))()}var nr,rr,ir,ar;function or(){return(or=t((()=>{C(),A(),G(),tr(),nr=r(),j(),rr=n(),ir=T(),ar=(0,nr.forwardRef)((e,t)=>{let n=(0,nr.useId)(),[r,i]=ir(e,[`id`]),a={id:n,...r},o=W(),s=_(o.getItemGroupProps(a),i);return(0,rr.jsx)($n,{value:a,children:(0,rr.jsx)(S.div,{...s,ref:t})})}),ar.displayName=`ComboboxItemGroup`})))()}var sr,cr,lr;function ur(){return(ur=t((()=>{A(),G(),tr(),sr=r(),j(),cr=n(),lr=(0,sr.forwardRef)((e,t)=>{let n=W(),r=er(),i=_(n.getItemGroupLabelProps({htmlFor:r.id}),e);return(0,cr.jsx)(S.div,{...i,ref:t})}),lr.displayName=`ComboboxItemGroupLabel`})))()}var dr,fr,pr;function mr(){return(mr=t((()=>{A(),G(),Gn(),dr=r(),j(),fr=n(),pr=(0,dr.forwardRef)((e,t)=>{let n=W(),r=Wn(),i=_(n.getItemIndicatorProps(r),e);return(0,fr.jsx)(S.div,{...i,ref:t})}),pr.displayName=`ComboboxItemIndicator`})))()}var hr,gr,_r;function vr(){return(vr=t((()=>{A(),G(),Gn(),hr=r(),j(),gr=n(),_r=(0,hr.forwardRef)((e,t)=>{let n=W(),r=Wn(),i=_(n.getItemTextProps(r),e);return(0,gr.jsx)(S.span,{...i,ref:t})}),_r.displayName=`ComboboxItemText`})))()}var yr,br,xr;function Sr(){return(Sr=t((()=>{A(),G(),yr=r(),j(),br=n(),xr=(0,yr.forwardRef)((e,t)=>{let n=W(),r=_(n.getLabelProps(),e);return(0,br.jsx)(S.label,{...r,ref:t})}),xr.displayName=`ComboboxLabel`})))()}var Cr,wr,Tr;function Er(){return(Er=t((()=>{A(),G(),Cr=r(),j(),wr=n(),Tr=(0,Cr.forwardRef)((e,t)=>{let n=W(),r=_(n.getListProps(),e);return(0,wr.jsx)(S.div,{...r,ref:t})}),Tr.displayName=`ComboboxList`})))()}var Dr,Or,kr;function Ar(){return(Ar=t((()=>{A(),we(),G(),Dr=r(),j(),Or=n(),kr=(0,Dr.forwardRef)((e,t)=>{let n=W(),r=je(),i=_(n.getPositionerProps(),e);return r.unmounted?null:(0,Or.jsx)(S.div,{...i,ref:t})}),kr.displayName=`ComboboxPositioner`})))()}var jr,Mr;function Nr(){return(Nr=t((()=>{be(),oe(),dt(),sn(),Qt(),jr=r(),D(),g(),Mr=e=>{let t=(0,jr.useId)(),{dir:n}=v(),{getRootNode:r}=ve(),i=ut(),a={id:t,ids:{label:i?.ids.label,input:i?.ids.control},disabled:i?.disabled,readOnly:i?.readOnly,required:i?.required,invalid:i?.invalid,dir:n,getRootNode:r,...e};return Zt(ae(on,a),re)}})))()}var Pr,Fr,Ir,Lr;function Rr(){return(Rr=t((()=>{C(),A(),L(),Ae(),we(),G(),Nr(),Pr=r(),j(),Fr=n(),Ir=(e,t)=>{let[n,r]=De(e),[i,a]=T()(r,`allowCustomValue.alwaysSubmitOnEnter.autoFocus.closeOnSelect.collection.composite.defaultHighlightedValue.defaultInputValue.defaultOpen.defaultValue.disabled.disableLayer.form.highlightedValue.id.ids.inputBehavior.inputValue.loading.invalid.loopFocus.multiple.name.navigate.onFocusOutside.onHighlightChange.onInputValueChange.onInteractOutside.onOpenChange.onPointerDownOutside.onSelect.onValueChange.open.openOnChange.openOnClick.openOnKeyPress.placeholder.positioning.readOnly.required.scrollToIndexFn.selectionBehavior.translations.value`.split(`.`)),o=Mr(i),s=Ne(_({present:o.open},n)),c=_(o.getRootProps(),a);return(0,Fr.jsx)(gn,{value:o,children:(0,Fr.jsx)(ke,{value:s,children:(0,Fr.jsx)(S.div,{...c,ref:t})})})},Lr=(0,Pr.forwardRef)(Ir)})))()}var zr,Br,Vr,Hr;function Ur(){return(Ur=t((()=>{C(),A(),L(),Ae(),we(),G(),zr=r(),j(),Br=n(),Vr=(e,t)=>{let[n,r]=De(e),[{value:i},a]=T()(r,[`value`]),o=Ne(_({present:i.open},n)),s=_(i.getRootProps(),a);return(0,Br.jsx)(gn,{value:i,children:(0,Br.jsx)(ke,{value:o,children:(0,Br.jsx)(S.div,{...s,ref:t})})})},Hr=(0,zr.forwardRef)(Vr)})))()}var Wr,Gr,Kr,qr;function Jr(){return(Jr=t((()=>{C(),A(),G(),Wr=r(),j(),Gr=n(),Kr=T(),qr=(0,Wr.forwardRef)((e,t)=>{let[n,r]=Kr(e,[`focusable`]),i=W(),a=_(i.getTriggerProps(n),r);return(0,Gr.jsx)(S.button,{...a,ref:t})}),qr.displayName=`ComboboxTrigger`})))()}var K;function Yr(){return(Yr=t((()=>{w(),bn(),wn(),kn(),jn(),Fn(),zn(),Xn(),Qn(),or(),ur(),mr(),vr(),Sr(),Er(),Ar(),Rr(),Ur(),Jr(),K=k({ClearTrigger:()=>yn,Content:()=>Cn,Context:()=>An,Control:()=>Pn,Empty:()=>On,Input:()=>Rn,Item:()=>Yn,ItemContext:()=>Zn,ItemGroup:()=>ar,ItemGroupLabel:()=>lr,ItemIndicator:()=>pr,ItemText:()=>_r,Label:()=>xr,List:()=>Tr,Positioner:()=>kr,Root:()=>Lr,RootProvider:()=>Hr,Trigger:()=>qr})})))()}var Xr,Zr,Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,q;function wi(){return(wi=t((()=>{Xr=`_root_iuw1c_45`,Zr=`_control_iuw1c_52`,Qr=`_input_iuw1c_63`,$r=`_iconButton_iuw1c_77`,ei=`_small_iuw1c_88`,ti=`_large_iuw1c_93`,ni=`_multiple_iuw1c_104`,ri=`_iconContainer_iuw1c_119`,ii=`_tags_iuw1c_123`,ai=`_startAdornment_iuw1c_175`,oi=`_clearButton_iuw1c_190`,si=`_trigger_iuw1c_218`,ci=`_positioner_iuw1c_251`,li=`_content_iuw1c_256`,ui=`_expand_iuw1c_463`,di=`_collapse_iuw1c_463`,fi=`_itemGroup_iuw1c_317`,pi=`_item_iuw1c_317`,mi=`_indicator_iuw1c_339`,hi=`_itemIcon_iuw1c_340`,gi=`_itemText_iuw1c_370`,_i=`_multipleContent_iuw1c_384`,vi=`_itemIndicator_iuw1c_395`,yi=`_createItem_iuw1c_404`,bi=`_noMatches_iuw1c_410`,xi=`_loading_iuw1c_411`,Si=`_disabled_iuw1c_418`,Ci=`_invalid_iuw1c_437`,q={root:Xr,control:Zr,input:Qr,iconButton:$r,small:ei,large:ti,multiple:ni,iconContainer:ri,tags:ii,startAdornment:ai,clearButton:oi,trigger:si,positioner:ci,content:li,expand:ui,collapse:di,itemGroup:fi,item:pi,indicator:mi,itemIcon:hi,itemText:gi,multipleContent:_i,itemIndicator:vi,createItem:yi,noMatches:bi,loading:xi,disabled:Si,invalid:Ci}})))()}var Ti,Ei,Di;function Oi(){return(Oi=t((()=>{Ti=i(),Yr(),ft(),wi(),s(),Ei=n(),Di=e=>{let t=(0,Ti.c)(11),{option:n,query:r,highlightMatch:i}=e,a;t[0]===n.icon?a=t[1]:(a=n.icon&&(0,Ei.jsx)(o,{className:q.itemIcon,icon:n.icon,"aria-hidden":`true`}),t[0]=n.icon,t[1]=a);let s;t[2]!==i||t[3]!==n.label||t[4]!==r?(s=i?(0,Ei.jsx)(pt,{query:r,text:n.label,ignoreCase:!0}):n.label,t[2]=i,t[3]=n.label,t[4]=r,t[5]=s):s=t[5];let c;t[6]===s?c=t[7]:(c=(0,Ei.jsx)(K.ItemText,{className:q.itemText,children:s}),t[6]=s,t[7]=c);let l;return t[8]!==a||t[9]!==c?(l=(0,Ei.jsxs)(Ei.Fragment,{children:[a,c]}),t[8]=a,t[9]=c,t[10]=l):l=t[10],l},Di.__docgenInfo={description:``,methods:[],displayName:`AutocompleteItemContent`,props:{option:{required:!0,tsType:{name:`DsAutocompleteOption`},description:``},query:{required:!0,tsType:{name:`string`},description:``},highlightMatch:{required:!0,tsType:{name:`boolean`},description:``}}}})))()}var ki,Ai,J,ji,Mi,Ni,Pi,Fi;function Ii(){return(Ii=t((()=>{ki=r(),Yr(),nt(),Nr(),hn(),mt(),Ai=e(a(),1),wi(),Oi(),s(),Ct(),J=n(),ji=`__ds-autocomplete-create__`,Mi=`,`,Ni=(e,t)=>e.toLocaleLowerCase()===t.toLocaleLowerCase(),Pi=(e,t)=>e.find(e=>Ni(e.label,t)),Fi=({id:e,options:t=[],value:n,loading:r=!1,size:i=`default`,style:a,className:s,placeholder:c,disabled:l=!1,invalid:u=!1,onValueChange:d,onCreate:f,onInputValueChange:ee,onOpenChange:p,locale:{loading:te=`Loading...`,noMatches:m=`No matching tags`,addTag:h=`Add tag...`,createTag:g=e=>`Create new tag '${e}'`,removeTag:ne=e=>`Remove ${e}`}={},highlightMatch:_=!0,showTrigger:v=!0,startAdornment:y})=>{let b=(0,ki.useId)(),[x,re]=(0,ki.useState)(``),[ie,S]=(0,ki.useState)(null),C=pn({sensitivity:`base`}),w=x.trim(),ae=w?t.filter(e=>C.contains(e.label,w)):t,T=f&&w&&!Pi(t,w)?{value:ji,label:w}:null,E=ot({items:T?[...ae,T]:ae,itemToString:e=>e.label,itemToValue:e=>e.value}),D=e=>{re(e),S(null),ee?.(e)},O=e=>{let r=[...n],i=[];for(let n of e){let e=n.trim(),a=e?Pi(t,e):void 0,o=a?.value??(f&&e?e:null);o===null||r.some(e=>Ni(e,o))||(a||i.push(e),r.push(o))}r.length!==n.length&&(i.forEach(e=>f?.(e)),d?.(r))},oe=e=>{d?.(n.filter(t=>t!==e))},se=Mr({id:e??b,collection:E,disabled:l,invalid:u,multiple:!0,value:n,inputValue:x,highlightedValue:ie,openOnClick:!0,loopFocus:!1,allowCustomValue:!0,selectionBehavior:`preserve`,onHighlightChange:e=>S(e.highlightedValue),onInputValueChange:e=>{if(!e.inputValue.includes(Mi)){D(e.inputValue);return}let t=e.inputValue.split(Mi),n=t.pop()??``;O(t),D(n.trimStart())},onValueChange:e=>{e.value.includes(ji)?O([w]):d?.(e.value),D(``)},onOpenChange:e=>{e.open||D(``),p?.(e.open)}}),k=e=>{e.key===`Enter`&&!ie?(e.preventDefault(),O([x]),D(``)):e.key===`Backspace`&&!x&&n.length?oe(n[n.length-1]):e.key===`Escape`&&D(``)},A=e=>{let t=e.clipboardData.getData(`text`);t.includes(Mi)&&(e.preventDefault(),O(`${x}${t}`.split(Mi)),D(``))},ce=e=>t.find(t=>t.value===e)?.label??e,le=T?E.items.slice(0,-1):E.items,ue=i===`small`?`small`:`medium`;return(0,J.jsxs)(K.RootProvider,{value:se,className:(0,Ai.default)(q.root,{[q.disabled]:l,[q.invalid]:u},s),style:a,lazyMount:!0,unmountOnExit:!0,children:[(0,J.jsxs)(K.Control,{className:(0,Ai.default)(q.control,q.multiple,i===`small`&&q.small,i===`large`&&q.large),children:[y&&(0,J.jsx)(`span`,{className:q.startAdornment,children:y}),(0,J.jsxs)(`div`,{className:q.tags,children:[n.map(e=>{let t=ce(e);return(0,J.jsx)(St,{label:t,size:`small`,disabled:l,locale:{deleteAriaLabel:ne(t)},onDelete:()=>oe(e)},e)}),(0,J.jsx)(K.Input,{className:q.input,placeholder:n.length?h:c??(f?`Search or create a tag`:`Search tags`),onKeyDown:k,onPaste:A})]}),v&&(0,J.jsx)(`div`,{className:q.iconContainer,children:(0,J.jsx)(K.Trigger,{className:q.trigger,"aria-label":`Toggle dropdown`,children:(0,J.jsx)(o,{icon:`keyboard_arrow_down`,size:ue})})})]}),(0,J.jsx)(ht,{children:(0,J.jsx)(K.Positioner,{className:q.positioner,children:(0,J.jsxs)(K.Content,{className:(0,Ai.default)(q.content,q.multipleContent),children:[r&&(0,J.jsx)(`div`,{className:q.loading,children:te}),!r&&E.items.length===0&&(0,J.jsx)(`div`,{className:q.noMatches,children:m}),!r&&le.length>0&&(0,J.jsx)(K.ItemGroup,{className:q.itemGroup,children:le.map(e=>(0,J.jsxs)(K.Item,{item:e,className:q.item,children:[(0,J.jsx)(Di,{option:e,query:w,highlightMatch:_}),(0,J.jsx)(K.ItemIndicator,{className:q.itemIndicator,children:(0,J.jsx)(o,{icon:`check`,size:`small`,"aria-hidden":`true`})})]},e.value))}),!r&&T&&(0,J.jsx)(K.Item,{item:T,className:(0,Ai.default)(q.item,q.createItem),children:(0,J.jsx)(K.ItemText,{className:q.itemText,children:g(T.label)})})]})})})]})},Fi.__docgenInfo={description:``,methods:[],displayName:`AutocompleteTags`,props:{options:{defaultValue:{value:`[]`,computed:!1},required:!1},loading:{defaultValue:{value:`false`,computed:!1},required:!1},size:{defaultValue:{value:`'default'`,computed:!1},required:!1},disabled:{defaultValue:{value:`false`,computed:!1},required:!1},invalid:{defaultValue:{value:`false`,computed:!1},required:!1},locale:{defaultValue:{value:`{}`,computed:!1},required:!1},highlightMatch:{defaultValue:{value:`true`,computed:!1},required:!1},showTrigger:{defaultValue:{value:`true`,computed:!1},required:!1}}}})))()}function Li(e){return e.label}function Ri(e){return e.value}var zi,Bi,Vi,Y,Hi,X;function Ui(){return(Ui=t((()=>{zi=i(),Bi=r(),Yr(),nt(),hn(),mt(),Vi=e(a(),1),wi(),s(),Oi(),Ii(),Y=n(),Hi=e=>{let t=(0,zi.c)(58),{id:n,options:r,loading:i,size:a,style:s,className:c,placeholder:l,disabled:u,invalid:d,onValueChange:f,onInputValueChange:ee,onOpenChange:p,locale:te,highlightMatch:m,showTrigger:h,startAdornment:g}=e,ne=r===void 0?[]:r,_=i!==void 0&&i,v=a===void 0?`default`:a,y=l===void 0?`Start typing to search...`:l,b=u!==void 0&&u,x=d!==void 0&&d,re;t[0]===te?re=t[1]:(re=te===void 0?{}:te,t[0]=te,t[1]=re);let{loading:ie,noMatches:S}=re,C=ie===void 0?`Loading...`:ie,w=S===void 0?`No matches found`:S,ae=m===void 0||m,T=h===void 0||h,[E,D]=(0,Bi.useState)(``),O;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(O={sensitivity:`base`},t[2]=O):O=t[2];let oe=pn(O),se=E?ne.filter(e=>oe.contains(e.label,E)):ne,k=ot({items:se,itemToString:Li,itemToValue:Ri}),A;t[3]===ee?A=t[4]:(A=e=>{D(e.inputValue),ee?.(e.inputValue)},t[3]=ee,t[4]=A);let ce=A,le;t[5]===f?le=t[6]:(le=e=>{let t=e.items[0];f?.(t?.value??``)},t[5]=f,t[6]=le);let ue=le,j;t[7]===p?j=t[8]:(j=e=>{p?.(e.open)},t[7]=p,t[8]=j);let de=j,fe;t[9]!==c||t[10]!==b||t[11]!==x?(fe=(0,Vi.default)(q.root,{[q.disabled]:b,[q.invalid]:x},c),t[9]=c,t[10]=b,t[11]=x,t[12]=fe):fe=t[12];let pe=fe,me=K,he=v===`small`&&q.small,M=v===`large`&&q.large,ge;t[13]!==he||t[14]!==M?(ge=(0,Vi.default)(q.control,he,M),t[13]=he,t[14]=M,t[15]=ge):ge=t[15];let N;t[16]===g?N=t[17]:(N=g&&(0,Y.jsx)(`span`,{className:q.startAdornment,children:g}),t[16]=g,t[17]=N);let _e;t[18]===y?_e=t[19]:(_e=(0,Y.jsx)(K.Input,{className:q.input,placeholder:y}),t[18]=y,t[19]=_e);let P;t[20]!==b||t[21]!==T||t[22]!==v?(P=(0,Y.jsx)(K.Context,{children:e=>(0,Y.jsxs)(`div`,{className:q.iconContainer,children:[e.inputValue&&!b&&(0,Y.jsx)(`button`,{type:`button`,className:q.clearButton,"aria-label":`Clear`,onClick:()=>{e.setValue([]),e.setInputValue(``)},children:(0,Y.jsx)(o,{icon:`close`,size:v===`small`?`small`:`medium`})}),T&&(0,Y.jsx)(K.Trigger,{className:q.trigger,"aria-label":`Toggle dropdown`,children:(0,Y.jsx)(o,{icon:`keyboard_arrow_down`,size:v===`small`?`small`:`medium`})})]})}),t[20]=b,t[21]=T,t[22]=v,t[23]=P):P=t[23];let ve;t[24]!==ge||t[25]!==N||t[26]!==_e||t[27]!==P?(ve=(0,Y.jsxs)(K.Control,{className:ge,children:[N,_e,P]}),t[24]=ge,t[25]=N,t[26]=_e,t[27]=P,t[28]=ve):ve=t[28];let ye=ht,F=K,be=q,xe=K,Se=q,I;t[29]!==_||t[30]!==C?(I=_&&(0,Y.jsx)(`div`,{className:q.loading,children:C}),t[29]=_,t[30]=C,t[31]=I):I=t[31];let Ce=!_&&k.items.length===0&&(0,Y.jsx)(`div`,{className:q.noMatches,children:w}),we=!_&&k.items.length>0&&(0,Y.jsx)(K.ItemGroup,{className:q.itemGroup,children:k.items.map(e=>(0,Y.jsx)(K.Item,{item:e,className:q.item,children:(0,Y.jsx)(Di,{option:e,query:E,highlightMatch:ae})},e.value))}),Te;t[32]!==xe.Content||t[33]!==Se.content||t[34]!==I||t[35]!==Ce||t[36]!==we?(Te=(0,Y.jsxs)(xe.Content,{className:Se.content,children:[I,Ce,we]}),t[32]=xe.Content,t[33]=Se.content,t[34]=I,t[35]=Ce,t[36]=we,t[37]=Te):Te=t[37];let Ee;t[38]!==F.Positioner||t[39]!==be.positioner||t[40]!==Te?(Ee=(0,Y.jsx)(F.Positioner,{className:be.positioner,children:Te}),t[38]=F.Positioner,t[39]=be.positioner,t[40]=Te,t[41]=Ee):Ee=t[41];let L;t[42]!==ye||t[43]!==Ee?(L=(0,Y.jsx)(ye,{children:Ee}),t[42]=ye,t[43]=Ee,t[44]=L):L=t[44];let De;return t[45]!==k||t[46]!==b||t[47]!==ce||t[48]!==de||t[49]!==ue||t[50]!==n||t[51]!==x||t[52]!==pe||t[53]!==s||t[54]!==me.Root||t[55]!==ve||t[56]!==L?(De=(0,Y.jsxs)(me.Root,{id:n,collection:k,className:pe,style:s,disabled:b,invalid:x,onInputValueChange:ce,onValueChange:ue,onOpenChange:de,closeOnSelect:!0,lazyMount:!0,unmountOnExit:!0,children:[ve,L]}),t[45]=k,t[46]=b,t[47]=ce,t[48]=de,t[49]=ue,t[50]=n,t[51]=x,t[52]=pe,t[53]=s,t[54]=me.Root,t[55]=ve,t[56]=L,t[57]=De):De=t[57],De},X=e=>{let t=(0,zi.c)(2),n;return t[0]===e?n=t[1]:(n=e.multiple?(0,Y.jsx)(Fi,{...e}):(0,Y.jsx)(Hi,{...e}),t[0]=e,t[1]=n),n},X.displayName=`DsAutocomplete`,X.__docgenInfo={description:``,methods:[],displayName:`DsAutocomplete`,props:{id:{required:!1,tsType:{name:`string`},description:`Unique identifier for the autocomplete component`},options:{required:!1,tsType:{name:`Array`,elements:[{name:`DsAutocompleteOption`}],raw:`DsAutocompleteOption[]`},description:`Options to display in the dropdown.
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
@default true`},startAdornment:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Content to display at the start of the input (e.g., a search icon).`},onInputValueChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Event handler called when the input value changes (on every keystroke)`},onOpenChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Event handler called when the dropdown opens or closes`}}}})))()}var Wi;function Gi(){return(Gi=t((()=>{Wi=[`small`,`default`,`large`]})))()}var Ki,qi;function Ji(){return(Ji=t((()=>{Ki=`_field_1f04r_1`,qi={field:Ki}})))()}var Z,Q,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa,oa,$,sa,ca,la,ua,da;function fa(){return(fa=t((()=>{Z=r(),_t(),s(),xt(),yt(),gt(),Ui(),Gi(),Ji(),Q=n(),Yi={title:`Components/Autocomplete`,component:X,parameters:{layout:`centered`},decorators:[e=>(0,Q.jsx)(`div`,{className:qi.field,children:(0,Q.jsx)(e,{})})],argTypes:{options:{control:`object`},size:{control:`select`,options:Wi},placeholder:{control:`text`},highlightMatch:{control:`boolean`},showTrigger:{control:`boolean`},loading:{control:`boolean`},disabled:{control:`boolean`},invalid:{control:`boolean`},locale:{control:`object`},startAdornment:{control:!1},multiple:{control:!1},value:{control:!1},onValueChange:{action:`valueChange`},onInputValueChange:{action:`inputValueChange`},onOpenChange:{action:`openChange`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},Xi={args:{placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},Zi={render:()=>(0,Q.jsx)(X,{showTrigger:!1,placeholder:`Start typing to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},Qi={args:{showTrigger:!1,startAdornment:(0,Q.jsx)(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries...`,options:[{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]}},$i={args:{placeholder:`Select a fruit...`,options:[{value:`apple`,label:`Apple`,icon:`nutrition`},{value:`banana`,label:`Banana`,icon:`nutrition`},{value:`cherry`,label:`Cherry`,icon:`nutrition`}]}},ea={render:()=>(0,Q.jsx)(X,{highlightMatch:!1,placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},ta={args:{loading:!0,placeholder:`Loading options...`,options:[]}},na={args:{disabled:!0,placeholder:`Disabled autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},ra={args:{invalid:!0,placeholder:`Invalid autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},ia={args:{locale:{loading:`Fetching...`,noMatches:`No matching options found`},placeholder:`Search or type...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},aa={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,Z.useState)([]),[r,i]=(0,Z.useState)(!1),a=async e=>{e?(i(!0),await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}].filter(t=>t.label.toLowerCase().includes(e.toLowerCase()))),i(!1)):n([])};return(0,Q.jsx)(X,{...e,options:t,loading:r,onInputValueChange:a,showTrigger:!1,startAdornment:(0,Q.jsx)(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries (async)...`,locale:{noMatches:`No results found`}})}},oa={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,Z.useState)([]),[r,i]=(0,Z.useState)(!0);return(0,Z.useEffect)(()=>{(async()=>{await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]),i(!1)})()},[]),(0,Q.jsx)(X,{...e,options:t,loading:r,placeholder:`Select a country...`})}},$={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=(0,Z.useState)([{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`},{value:`compliance`,label:`Compliance`},{value:`nightly`,label:`Nightly`}]),[n,r]=(0,Z.useState)([`production`,`security`]);return(0,Q.jsx)(X,{multiple:!0,options:e,value:n,onValueChange:r,onCreate:e=>t(t=>[...t,{value:e,label:e}])})}},sa={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=(0,Z.useState)([]);return(0,Q.jsx)(X,{multiple:!0,options:[{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`}],value:e,onValueChange:t})}},ca={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,Z.useState)(!1);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(vt,{onClick:()=>n(!0),children:`Assign owner`}),(0,Q.jsxs)(bt,{open:t,onOpenChange:n,columns:4,children:[(0,Q.jsxs)(bt.Header,{children:[(0,Q.jsx)(bt.Title,{children:`Assign owner`}),(0,Q.jsx)(bt.CloseTrigger,{})]}),(0,Q.jsx)(bt.Body,{children:(0,Q.jsx)(X,{...e,placeholder:`Search team members...`,options:[{value:`alice`,label:`Alice Cohen`},{value:`bob`,label:`Bob Levi`},{value:`carol`,label:`Carol Smith`}]})})]})]})}},la={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return(0,Q.jsxs)(z,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Large`}),(0,Q.jsx)(X,{options:e,size:`large`,placeholder:`Large autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Default`}),(0,Q.jsx)(X,{options:e,size:`default`,placeholder:`Default autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Small`}),(0,Q.jsx)(X,{options:e,size:`small`,placeholder:`Small autocomplete`})]}),Wi.map(t=>(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsxs)(R,{variant:`body-xs-reg`,color:`secondary`,children:[`Tags, `,t]}),(0,Q.jsx)(X,{multiple:!0,size:t,options:e,value:[`apple`,`banana`]})]},t))]})}},ua={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return(0,Q.jsxs)(z,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Disabled`}),(0,Q.jsx)(X,{options:e,disabled:!0,placeholder:`Disabled autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Invalid`}),(0,Q.jsx)(X,{options:e,invalid:!0,placeholder:`Invalid autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags`}),(0,Q.jsx)(X,{multiple:!0,options:e,value:[`apple`,`banana`,`cherry`]})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, disabled`}),(0,Q.jsx)(X,{multiple:!0,options:e,value:[`apple`,`banana`],disabled:!0})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, invalid`}),(0,Q.jsx)(X,{multiple:!0,options:e,value:[`apple`],invalid:!0})]})]})}},da=[`Default`,`SearchMode`,`WithStartAdornment`,`WithOptionIcons`,`WithoutHighlight`,`Loading`,`Disabled`,`Invalid`,`Localized`,`AsyncSearch`,`AsyncOptions`,`Tags`,`TagsSelectOnly`,`InsideModal`,`Sizes`,`States`],Xi.parameters={...Xi.parameters,docs:{...Xi.parameters?.docs,source:{originalSource:`{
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
}`,...Xi.parameters?.docs?.source},description:{story:`The default autocomplete opens its dropdown from the trigger arrow or by typing,
and highlights the matching text while the list is filtered. Reach for this when the
user should be able to both browse the full list and search within it.`,...Xi.parameters?.docs?.description}}},Zi.parameters={...Zi.parameters,docs:{...Zi.parameters?.docs,source:{originalSource:`{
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
}`,...Zi.parameters?.docs?.source},description:{story:`Search mode hides the trigger arrow so the list only opens while typing. Use it for
search-style inputs where a persistent dropdown affordance would imply a short, fixed list.`,...Zi.parameters?.docs?.description}}},Qi.parameters={...Qi.parameters,docs:{...Qi.parameters?.docs,source:{originalSource:`{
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
}`,...Qi.parameters?.docs?.source},description:{story:"A `startAdornment` renders content before the input — most often a search icon — to\nreinforce the search intent without adding a separate label.",...Qi.parameters?.docs?.description}}},$i.parameters={...$i.parameters,docs:{...$i.parameters?.docs,source:{originalSource:`{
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
}`,...$i.parameters?.docs?.source},description:{story:"Each option can carry an `icon` that renders alongside its label, useful for giving\noptions a recognizable visual anchor.",...$i.parameters?.docs?.description}}},ea.parameters={...ea.parameters,docs:{...ea.parameters?.docs,source:{originalSource:`{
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
}`,...ea.parameters?.docs?.source},description:{story:"Disable match highlighting when the emphasized `mark` styling would compete with the\noption content, or when matches are handled server-side and no local query is available.",...ea.parameters?.docs?.description}}},ta.parameters={...ta.parameters,docs:{...ta.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    placeholder: 'Loading options...',
    options: []
  }
}`,...ta.parameters?.docs?.source},description:{story:"While `loading` is true a loading message replaces the option list, signalling that\nresults are being fetched. Pair it with server-driven `options` (see AsyncSearch).",...ta.parameters?.docs?.description}}},na.parameters={...na.parameters,docs:{...na.parameters?.docs,source:{originalSource:`{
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
}`,...na.parameters?.docs?.source},description:{story:`The disabled state blocks all interaction and dims the control. Use it when the field
depends on another selection that has not been made yet.`,...na.parameters?.docs?.description}}},ra.parameters={...ra.parameters,docs:{...ra.parameters?.docs,source:{originalSource:`{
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
}`,...ra.parameters?.docs?.source},description:{story:`The invalid state applies an error border for use with external validation — the input
stays focusable so the user can correct their entry.`,...ra.parameters?.docs?.description}}},ia.parameters={...ia.parameters,docs:{...ia.parameters?.docs,source:{originalSource:`{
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
}`,...ia.parameters?.docs?.source},description:{story:"The `locale` prop overrides the loading and empty-state messages so the component can be\ntranslated. Only the strings passed are overridden; omitted keys keep their defaults.",...ia.parameters?.docs?.description}}},aa.parameters={...aa.parameters,docs:{...aa.parameters?.docs,source:{originalSource:`{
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
}`,...aa.parameters?.docs?.source},description:{story:"For server-driven search, keep the fetched results in local state and feed them back via\n`options` while toggling `loading`. This is the recommended pattern for large or remote\ndatasets that should not be filtered on the client.",...aa.parameters?.docs?.description}}},oa.parameters={...oa.parameters,docs:{...oa.parameters?.docs,source:{originalSource:`{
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
}`,...oa.parameters?.docs?.source},description:{story:"When the full option set is fetched once on mount, start in a `loading` state and swap in\nthe results when the request resolves. After that the component filters locally.",...oa.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:'Tags mode (`multiple`) collects several values as removable tags inside the field. Picking\nan option toggles it and keeps the list open. Pass `onCreate` to let users add tags that are\nnot in the list yet: type a name and press Enter or a comma, pick the "Create new tag" row, or\npaste a comma-separated list. Append created names to `options` so they stay selectable.',...$.parameters?.docs?.description}}},sa.parameters={...sa.parameters,docs:{...sa.parameters?.docs,source:{originalSource:`{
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
}`,...sa.parameters?.docs?.source},description:{story:"Without `onCreate`, tags mode only allows picking existing options. Use it where a value must\nalready exist elsewhere, such as filtering by tags that are defined on other records.",...sa.parameters?.docs?.description}}},ca.parameters={...ca.parameters,docs:{...ca.parameters?.docs,source:{originalSource:`{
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
}`,...ca.parameters?.docs?.source},description:{story:"DsAutocomplete can be placed inside a DsModal (or DsDialog). The dropdown opens over the\nmodal content, and its options stay exposed to assistive technology as a `listbox` of\n`option`s, so screen reader users can pick a value without any extra wiring.",...ca.parameters?.docs?.description}}},la.parameters={...la.parameters,docs:{...la.parameters?.docs,source:{originalSource:`{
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
}`,...la.parameters?.docs?.source}}},ua.parameters={...ua.parameters,docs:{...ua.parameters?.docs,source:{originalSource:`{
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
}`,...ua.parameters?.docs?.source},description:{story:`Visual comparison of the disabled, invalid and tags states side by side. Reference only —
behavior for each state is covered by the individual stories and browser tests.`,...ua.parameters?.docs?.description}}}})))()}fa();export{oa as AsyncOptions,aa as AsyncSearch,Xi as Default,na as Disabled,ca as InsideModal,ra as Invalid,ta as Loading,ia as Localized,Zi as SearchMode,la as Sizes,ua as States,$ as Tags,sa as TagsSelectOnly,$i as WithOptionIcons,Qi as WithStartAdornment,ea as WithoutHighlight,da as __namedExportsOrder,Yi as default};