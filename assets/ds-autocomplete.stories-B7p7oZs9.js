import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-C-QokMri.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./classnames-CJSyFEpD.js";import{n as o,t as s}from"./ds-icon-shXYqbCP.js";import{D as c,E as l,J as u,M as d,N as f,Q as ee,R as p,St as m,U as te,_ as h,a as g,at as ne,b as _,c as v,d as y,f as b,ft as x,i as S,it as re,l as C,m as w,n as T,o as ie,p as E,pt as D,r as O,rt as k,s as ae,st as oe,t as A,u as j,v as se,x as ce,xt as le,y as M}from"./runtime-EKapVJLp.js";import{C as ue,F as N,L as de,P as fe,c as pe,i as me,n as he,o as ge,r as P,t as _e,x as ve}from"./use-environment-context-CZL1whRg.js";import{H as ye,R as be,_ as xe,a as Se,b as Ce,c as we,d as Te,f as Ee,g as F,i as I,l as L,o as De,s as Oe,u as ke,v as Ae,y as je}from"./ds-tooltip-8zZ8DcPl.js";import{n as Me,t as Ne}from"./caret-CZ7XIk7M.js";import{r as Pe,t as Fe}from"./dismissable-layer-R2t28-mb.js";import{a as Ie,n as Le,r as Re,t as ze}from"./raf-NTfNtfh4.js";import{n as Be,r as Ve}from"./mutation-observer-CwHx5-0W.js";import{n as He,r as Ue,t as We}from"./navigate-BgPXhJti.js";import{n as Ge,t as Ke}from"./rendered-parts-jDxYhN7d.js";import{n as qe,t as Je}from"./scroll-ESH6XNd3.js";import{n as Ye,t as Xe}from"./equal-C5miH3d3.js";import{i as Ze,o as Qe,r as $e,s as et}from"./use-event-BBuEpjnq.js";import{c as tt,i as nt,n as rt,o as it,r as at,s as ot,t as st}from"./list-collection-D3qiRQAg.js";import{n as ct,t as lt}from"./dist-BqyBfCgN.js";import{t as ut}from"./cache-DTzaR0_O.js";import{n as dt,t as ft}from"./use-field-context-BrgKJW-5.js";import{n as pt,t as mt}from"./highlight-CW74Y_sr.js";import{n as ht,t as gt}from"./portal-Bv_4Yxkk.js";import{n as R,t as _t}from"./ds-typography-f4OtFaRZ.js";import{n as vt,t as yt}from"./ds-button-v3-B2Eal--K.js";import{n as bt,t as z}from"./ds-stack-CQLg5kNX.js";import{t as xt}from"./ds-modal-CMSapjVF.js";import{t as St}from"./ds-modal-DpACEnqO.js";import{t as Ct}from"./ds-tag-0z6QNCv0.js";import{t as wt}from"./ds-tag-D1QC8qfy.js";var Tt,B;function Et(){return(Et=t((()=>{m(),Tt=le(`combobox`).parts(`root`,`clearTrigger`,`content`,`control`,`input`,`item`,`itemGroup`,`itemGroupLabel`,`itemIndicator`,`itemText`,`label`,`list`,`positioner`,`trigger`),B=Tt.build()})))()}var Dt;function Ot(){return(Ot=t((()=>{tt(),Dt=e=>new ot(e),Dt.empty=()=>new ot({items:[]})})))()}var kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,V,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt;function Xt(){return(Xt=t((()=>{be(),Ne(),kt=e=>e.ids?.root??`combobox:${e.id}`,At=e=>e.ids?.label??`combobox:${e.id}:label`,jt=e=>e.ids?.control??`combobox:${e.id}:control`,Mt=e=>e.ids?.input??`combobox:${e.id}:input`,Nt=e=>e.ids?.content??`combobox:${e.id}:content`,Pt=e=>e.ids?.positioner??`combobox:${e.id}:popper`,Ft=e=>e.ids?.trigger??`combobox:${e.id}:toggle-btn`,It=e=>e.ids?.clearTrigger??`combobox:${e.id}:clear-btn`,Lt=(e,t)=>e.ids?.itemGroup?.(t)??`combobox:${e.id}:optgroup:${t}`,Rt=(e,t)=>e.ids?.itemGroupLabel?.(t)??`combobox:${e.id}:optgroup-label:${t}`,zt=(e,t)=>e.ids?.item?.(t)??`combobox:${e.id}:option:${t}`,Bt=e=>e.getById(kt(e)),V=e=>e.getById(Nt(e)),Vt=e=>e.getById(Mt(e)),Ht=e=>e.getById(Pt(e)),Ut=e=>e.getById(jt(e)),Wt=e=>e.getById(Ft(e)),Gt=e=>e.getById(It(e)),Kt=(e,t)=>{if(t==null)return null;let n=`[role=option][data-value="${CSS.escape(t)}"]`;return ye(V(e),n)},qt=e=>{let t=Vt(e);e.isActiveElement(t)||t?.focus({preventScroll:!0}),Me(t)},Jt=e=>{let t=Wt(e);e.isActiveElement(t)||t?.focus({preventScroll:!0})},Yt=e=>e.getById(At(e))})))()}var Zt;function Qt(){return(Qt=t((()=>{Zt={triggerLabel:`Toggle suggestions`,clearTriggerLabel:`Clear value`,resultsCount:e=>e===1?`1 result`:`${e} results`,noResults:`No results`,loading:`Loading results`,highlightedItem:({label:e,selected:t})=>t?`${e}, selected`:e}})))()}function $t(e,t){let{context:n,prop:r,state:i,send:a,scope:o,computed:s}=e,l=n.get(`rendered`),u=c(Zt,r(`translations`)),d=r(`collection`),f=!!r(`disabled`),p=s(`isInteractive`),m=!!r(`invalid`),te=!!r(`required`),h=!!r(`readOnly`),g=i.hasTag(`open`),_=!!r(`loading`),v=i.hasTag(`focused`),y=r(`composite`),b=n.get(`highlightedValue`),x=n.get(`currentPlacement`),S=x?Ce(x):void 0,C=F({...r(`positioning`),placement:x});function w(e){let t=d.getItemDisabled(e.item),r=d.getItemValue(e.item);return ce(r,()=>`[zag-js] No value found for item ${JSON.stringify(e.item)}`),{value:r,disabled:!!(f||t),highlighted:b===r,selected:n.get(`value`).includes(r)}}return{focused:v,open:g,loading:_,inputValue:n.get(`inputValue`),highlightedValue:b,highlightedItem:n.get(`highlightedItem`),value:n.get(`value`),valueAsString:s(`valueAsString`),hasSelectedItems:s(`hasSelectedItems`),selectedItems:s(`selectedItems`),collection:r(`collection`),multiple:!!r(`multiple`),disabled:!!f,syncSelectedItems(){a({type:`SELECTED_ITEMS.SYNC`})},reposition(e={}){a({type:`POSITIONING.SET`,options:e})},setHighlightValue(e){a({type:`HIGHLIGHTED_VALUE.SET`,value:e})},clearHighlightValue(){a({type:`HIGHLIGHTED_VALUE.CLEAR`})},selectValue(e){a({type:`ITEM.SELECT`,value:e})},setValue(e){a({type:`VALUE.SET`,value:e})},setInputValue(e,t=`script`){a({type:`INPUT_VALUE.SET`,value:e,src:t})},clearValue(e){a(e==null?{type:`VALUE.CLEAR`}:{type:`ITEM.CLEAR`,value:e})},focus(){Vt(o)?.focus()},setOpen(e,t=`script`){a({type:e?`OPEN`:`CLOSE`,src:t,replaces:`open`})},getRootProps(){return t.element({...B.root.attrs,dir:r(`dir`),id:kt(o),"data-invalid":N(m),"data-readonly":N(h)})},getLabelProps(){return t.label({...B.label.attrs,dir:r(`dir`),htmlFor:Mt(o),id:At(o),"data-readonly":N(h),"data-disabled":N(f),"data-invalid":N(m),"data-required":N(te),"data-focus":N(v),onClick(e){y||(e.preventDefault(),Wt(o)?.focus({preventScroll:!0}))}})},getControlProps(){return t.element({...B.control.attrs,dir:r(`dir`),id:jt(o),"data-state":g?`open`:`closed`,"data-focus":N(v),"data-disabled":N(f),"data-invalid":N(m)})},getPositionerProps(){return t.element({...B.positioner.attrs,dir:r(`dir`),id:Pt(o),style:C.floating})},getInputProps(){return t.input({...B.input.attrs,dir:r(`dir`),"aria-invalid":fe(m),"data-invalid":N(m),"data-autofocus":N(r(`autoFocus`)),name:r(`name`),form:r(`form`),disabled:f,required:r(`required`),autoComplete:`off`,autoCorrect:`off`,autoCapitalize:`none`,spellCheck:`false`,readOnly:h,placeholder:r(`placeholder`),id:Mt(o),type:`text`,role:`combobox`,defaultValue:n.get(`inputValue`),"aria-autocomplete":s(`autoComplete`)?`both`:`list`,"aria-controls":Nt(o),"aria-expanded":g,"data-state":g?`open`:`closed`,"aria-activedescendant":b?zt(o,b):void 0,onClick(e){e.defaultPrevented||r(`openOnClick`)&&p&&a({type:`INPUT.CLICK`,src:`input-click`})},onFocus(){f||a({type:`INPUT.FOCUS`})},onBlur(){f||a({type:`INPUT.BLUR`})},onChange(e){a({type:`INPUT.CHANGE`,value:e.currentTarget.value,src:`input-change`})},onKeyDown(e){if(e.defaultPrevented||!p||re(e)||(e.ctrlKey||e.shiftKey)&&e.key!==`Enter`)return;let t=r(`openOnKeyPress`),n=e.ctrlKey||e.metaKey||e.shiftKey;(0,{ArrowDown(e){(t||g)&&(a({type:e.altKey?`OPEN`:`INPUT.ARROW_DOWN`,keypress:!0,src:`arrow-key`}),e.preventDefault())},ArrowUp(){(t||g)&&(a({type:e.altKey?`CLOSE`:`INPUT.ARROW_UP`,keypress:!0,src:`arrow-key`}),e.preventDefault())},Home(e){n||(a({type:`INPUT.HOME`,keypress:!0}),g&&e.preventDefault())},End(e){n||(a({type:`INPUT.END`,keypress:!0}),g&&e.preventDefault())},Enter(e){a({type:`INPUT.ENTER`,keypress:!0,src:`item-select`,modifiers:He(e)});let t=b!=null,n=r(`alwaysSubmitOnEnter`),i=s(`isCustomValue`)&&!r(`allowCustomValue`);if(g&&!n&&(t||i)&&e.preventDefault(),b==null)return;let c=Kt(o,b);ue(c)&&r(`navigate`)?.({value:b,node:c,href:c.href,modifiers:He(e)})},Escape(){a({type:`INPUT.ESCAPE`,keypress:!0,src:`escape-key`}),e.preventDefault()}}[ee(e,{dir:r(`dir`)})])?.(e)}})},getTriggerProps(e={}){return t.button({...B.trigger.attrs,dir:r(`dir`),id:Ft(o),"aria-haspopup":y?`listbox`:`dialog`,type:`button`,tabIndex:e.focusable?void 0:-1,"aria-label":u.triggerLabel,"aria-expanded":g,"data-state":g?`open`:`closed`,"aria-controls":g?Nt(o):void 0,disabled:f,"data-invalid":N(m),"data-focusable":N(e.focusable),"data-readonly":N(h),"data-disabled":N(f),onFocus(){e.focusable&&a({type:`INPUT.FOCUS`,src:`trigger`})},onClick(e){e.defaultPrevented||p&&oe(e)&&a({type:`TRIGGER.CLICK`,src:`trigger-click`})},onPointerDown(e){p&&e.pointerType!==`touch`&&oe(e)&&(e.preventDefault(),queueMicrotask(()=>{qt(o)}))},onKeyDown(e){if(e.defaultPrevented||y)return;let t={ArrowDown(){a({type:`INPUT.ARROW_DOWN`,src:`arrow-key`})},ArrowUp(){a({type:`INPUT.ARROW_UP`,src:`arrow-key`})}}[ee(e,{dir:r(`dir`)})];t&&(t(e),e.preventDefault())}})},getContentProps(){return t.element({...B.content.attrs,dir:r(`dir`),id:Nt(o),role:y?`listbox`:`dialog`,tabIndex:-1,hidden:!g,"data-state":g?`open`:`closed`,"data-placement":x,"data-side":S,"aria-labelledby":l.label?At(o):void 0,"aria-multiselectable":r(`multiple`)&&y?!0:void 0,"aria-busy":y?fe(_):void 0,"data-empty":N(d.size===0),"data-loading":N(_),onPointerDown(e){oe(e)&&e.preventDefault()}})},getListProps(){return t.element({...B.list.attrs,role:y?void 0:`listbox`,"data-empty":N(d.size===0),"aria-labelledby":l.label?At(o):void 0,"aria-multiselectable":r(`multiple`)&&!y?!0:void 0,"aria-busy":y?void 0:fe(_),"data-loading":N(_)})},getClearTriggerProps(){return t.button({...B.clearTrigger.attrs,dir:r(`dir`),id:It(o),type:`button`,tabIndex:-1,disabled:f,"data-invalid":N(m),"aria-label":u.clearTriggerLabel,"aria-controls":Mt(o),hidden:!n.get(`value`).length,onPointerDown(e){oe(e)&&e.preventDefault()},onClick(e){e.defaultPrevented||p&&a({type:`VALUE.CLEAR`,src:`clear-trigger`})}})},getItemState:w,getItemProps(e){let n=w(e),i=n.value;return t.element({...B.item.attrs,dir:r(`dir`),id:zt(o,i),role:`option`,tabIndex:-1,"data-highlighted":N(n.highlighted),"data-state":n.selected?`checked`:`unchecked`,"aria-selected":n.selected,"aria-disabled":fe(n.disabled),"data-disabled":N(n.disabled),"data-value":n.value,onPointerMove(){n.disabled||$e()===`pointer`&&(n.highlighted||a({type:`ITEM.POINTER_MOVE`,value:i}))},onPointerLeave(){e.persistFocus||n.disabled||$e()===`pointer`&&a({type:`ITEM.POINTER_LEAVE`,value:i})},onClick(e){ne(e)||n.disabled||a({type:`ITEM.CLICK`,src:`item-select`,value:i,modifiers:He(e)})}})},getItemTextProps(e){let n=w(e);return t.element({...B.itemText.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,"data-disabled":N(n.disabled),"data-highlighted":N(n.highlighted)})},getItemIndicatorProps(e){let n=w(e);return t.element({"aria-hidden":!0,...B.itemIndicator.attrs,dir:r(`dir`),"data-state":n.selected?`checked`:`unchecked`,hidden:!n.selected})},getItemGroupProps(e){let{id:n}=e;return t.element({...B.itemGroup.attrs,dir:r(`dir`),id:Lt(o,n),"aria-labelledby":Rt(o,n),"data-empty":N(d.size===0),role:`group`})},getItemGroupLabelProps(e){let{htmlFor:n}=e;return t.element({...B.itemGroupLabel.attrs,dir:r(`dir`),id:Rt(o,n),role:`presentation`})}}}function en(){return(en=t((()=>{de(),k(),Ue(),ve(),Ze(),xe(),l(),Et(),Xt(),Qt()})))()}function tn(e){return(e.previousEvent||e).src}function nn(e){let t=c(Zt,e(`translations`));if(e(`loading`))return t.loading;let n=e(`collection`).size;return n===0?t.noResults:t.resultsCount(n)}var rn,an,on,H,U,sn,cn;function ln(){return(ln=t((()=>{h(),Fe(),Le(),Ue(),x(),Be(),Je(),Ne(),Ke(),Ze(),ct(),je(),te(),ge(),Xe(),d(),l(),Ot(),Xt(),Qt(),{guards:rn,createMachine:an,choose:on}=se(),{and:H,not:U}=rn,sn=1e3,cn=an({props({props:e}){return{loopFocus:!0,openOnClick:!1,defaultValue:[],defaultInputValue:``,closeOnSelect:!e.multiple,allowCustomValue:!1,alwaysSubmitOnEnter:!1,inputBehavior:`none`,selectionBehavior:e.multiple?`clear`:`replace`,openOnKeyPress:!0,openOnChange:!0,composite:!0,navigate(e){We(e.node,e.modifiers)},collection:Dt.empty(),...e,positioning:{placement:`bottom`,sameWidth:!0,...e.positioning}}},initialState({prop:e}){return e(`open`)||e(`defaultOpen`)?`open.suggesting`:`closed.idle`},refs(){return{liveRegion:null,resultsRegion:null,finalFocusFrame:ze.create(),highlightFrame:ze.create()}},effects:[`trackRenderedElements`],exit:[`cancelFinalFocus`,`cancelHighlightFrame`],context({prop:e,bindable:t,getContext:n,getEvent:r}){let i=e(`value`)??e(`defaultValue`)??[],a=e(`collection`).findMany(i);return{rendered:t(()=>({defaultValue:{label:!0}})),currentPlacement:t(()=>({defaultValue:void 0})),value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),isEqual:Ye,hash(e){return e.join(`,`)},onChange(t){let r=n(),i=e(`collection`),a=r.get(`selectedItemMap`),o=nt({values:t,collection:i,selectedItemMap:a}),s=e(`value`)??t,c=s===t?o:nt({values:s,collection:i,selectedItemMap:o.nextSelectedItemMap});r.set(`selectedItemMap`,c.nextSelectedItemMap),e(`onValueChange`)?.({value:t,items:o.selectedItems})}})),highlightedValue:t(()=>({defaultValue:e(`defaultHighlightedValue`)||null,value:e(`highlightedValue`),onChange(t){let n=e(`collection`).find(t);e(`onHighlightChange`)?.({highlightedValue:t,highlightedItem:n})}})),inputValue:t(()=>{let t=e(`inputValue`)||e(`defaultInputValue`),n=e(`value`)||e(`defaultValue`);if(!t.trim()&&!e(`multiple`)){let r=e(`collection`).stringifyMany(n);t=f(e(`selectionBehavior`),{preserve:t||r,replace:r,clear:``})}return{defaultValue:t,value:e(`inputValue`),onChange(t){let n=r(),i=(n.previousEvent||n).src;e(`onInputValueChange`)?.({inputValue:t,reason:i})}}}),highlightedItem:t(()=>{let t=e(`highlightedValue`);return{defaultValue:e(`collection`).find(t)}}),selectedItemMap:t(()=>({defaultValue:at({selectedItems:a,collection:e(`collection`)})}))}},computed:{isInputValueEmpty:({context:e})=>e.get(`inputValue`).length===0,isInteractive:({prop:e})=>!(e(`readOnly`)||e(`disabled`)),autoComplete:({prop:e})=>e(`inputBehavior`)===`autocomplete`,autoHighlight:({prop:e})=>e(`inputBehavior`)===`autohighlight`,hasSelectedItems:({context:e})=>e.get(`value`).length>0,selectedItems:({context:e,prop:t})=>it({values:e.get(`value`),collection:t(`collection`),selectedItemMap:e.get(`selectedItemMap`)}),valueAsString:({computed:e,prop:t})=>t(`collection`).stringifyItems(e(`selectedItems`)),isCustomValue:({context:e,computed:t})=>e.get(`inputValue`)!==t(`valueAsString`)},watch({context:e,prop:t,track:n,action:r,send:i}){n([()=>e.hash(`value`)],()=>{r([`syncSelectedItems`])}),n([()=>e.get(`inputValue`)],()=>{r([`syncInputValue`,`announceResults`])}),n([()=>e.get(`highlightedValue`)],()=>{r([`syncHighlightedItem`,`autofillInputValue`,`announceHighlightedItem`])}),n([()=>t(`open`)],()=>{r([`toggleVisibility`])}),n([()=>t(`collection`).toString()],()=>{i({type:`CHILDREN_CHANGE`}),r([`announceResults`])}),n([()=>t(`loading`)],()=>{r([`announceResults`])})},on:{"SELECTED_ITEMS.SYNC":{actions:[`syncSelectedItems`]},"HIGHLIGHTED_VALUE.SET":{actions:[`setHighlightedValue`]},"HIGHLIGHTED_VALUE.CLEAR":{actions:[`clearHighlightedValue`]},"ITEM.SELECT":{actions:[`selectItem`]},"ITEM.CLEAR":{actions:[`clearItem`]},"VALUE.SET":{actions:[`setValue`]},"INPUT_VALUE.SET":{actions:[`setInputValue`]},"POSITIONING.SET":{actions:[`reposition`]}},entry:on([{guard:`autoFocus`,actions:[`setInitialFocus`]}]),states:{closed:{tags:[`closed`],initial:`idle`,states:{idle:{tags:[`idle`],entry:[`scrollContentToTop`,`clearHighlightedValue`],on:{"CONTROLLED.OPEN":{target:`open.interacting`},"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.FOCUS":{target:`focused`},OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`invokeOnOpen`]}],"VALUE.CLEAR":{target:`focused`,actions:[`clearInputValue`,`clearSelectedItems`,`setInitialFocus`]}}},focused:{tags:[`focused`],entry:[`scrollContentToTop`,`clearHighlightedValue`],exit:[`cancelFinalFocus`],on:{"CONTROLLED.OPEN":[{guard:`isChangeEvent`,target:`open.suggesting`},{target:`open.interacting`}],"INPUT.CHANGE":[{guard:H(`isOpenControlled`,`openOnChange`),actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{guard:`openOnChange`,target:`open.suggesting`,actions:[`setInputValue`,`invokeOnOpen`,`highlightFirstItemIfNeeded`]},{actions:[`setInputValue`]}],"LAYER.INTERACT_OUTSIDE":{target:`idle`},"INPUT.ESCAPE":{guard:H(`isCustomValue`,U(`allowCustomValue`)),actions:[`revertInputValue`]},"INPUT.BLUR":{target:`idle`},"INPUT.CLICK":[{guard:`isOpenControlled`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstSelectedItem`,`invokeOnOpen`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`setInitialFocus`,`highlightFirstSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_DOWN":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightFirstOrSelectedItem`,`invokeOnOpen`]}],"INPUT.ARROW_UP":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`invokeOnOpen`]},{guard:`autoComplete`,target:`open.interacting`,actions:[`invokeOnOpen`]},{guard:`isOpenControlled`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]},{target:`open.interacting`,actions:[`highlightLastOrSelectedItem`,`invokeOnOpen`]}],OPEN:[{guard:`isOpenControlled`,actions:[`invokeOnOpen`]},{target:`open.interacting`,actions:[`invokeOnOpen`]}],"VALUE.CLEAR":{actions:[`clearInputValue`,`clearSelectedItems`]}}}}},open:{tags:[`open`,`focused`],entry:[`setInitialFocus`],exit:[`cancelHighlightFrame`],effects:[`trackFocusVisible`,`scrollToHighlightedItem`,`trackDismissableLayer`,`trackPlacement`,`trackLiveRegion`],on:{"CONTROLLED.CLOSE":[{guard:`restoreFocus`,target:`closed.focused`,actions:[`setFinalFocus`]},{target:`closed.idle`}],"INPUT.ENTER":[{guard:H(`isOpenControlled`,`isCustomValue`,U(`hasHighlightedItem`),U(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isCustomValue`,U(`hasHighlightedItem`),U(`allowCustomValue`)),target:`closed.focused`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isOpenControlled`,`closeOnSelect`),actions:[`selectHighlightedItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectHighlightedItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectHighlightedItem`]}],"ITEM.CLICK":[{guard:H(`isOpenControlled`,`closeOnSelect`),actions:[`selectItem`,`invokeOnClose`]},{guard:`closeOnSelect`,target:`closed.focused`,actions:[`selectItem`,`invokeOnClose`,`setFinalFocus`]},{actions:[`selectItem`]}],"TRIGGER.CLICK":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"LAYER.INTERACT_OUTSIDE":[{guard:H(`isOpenControlled`,`isCustomValue`,U(`allowCustomValue`)),actions:[`revertInputValue`,`invokeOnClose`]},{guard:H(`isCustomValue`,U(`allowCustomValue`)),target:`closed.idle`,actions:[`revertInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.idle`,actions:[`invokeOnClose`]}],CLOSE:[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}],"VALUE.CLEAR":[{guard:`isOpenControlled`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`scrollContentToTop`]},{target:`closed.focused`,actions:[`clearInputValue`,`clearSelectedItems`,`invokeOnClose`,`setFinalFocus`]}]},initial:`interacting`,states:{interacting:{on:{CHILDREN_CHANGE:[{guard:H(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{actions:[`scrollToHighlightedItem`]}],"INPUT.HOME":{actions:[`highlightFirstItem`]},"INPUT.END":{actions:[`highlightLastItem`]},"INPUT.ARROW_DOWN":[{guard:H(`autoComplete`,`isLastItemHighlighted`),actions:[`clearHighlightedValue`,`scrollContentToTop`]},{actions:[`highlightNextItem`]}],"INPUT.ARROW_UP":[{guard:H(`autoComplete`,`isFirstItemHighlighted`),actions:[`clearHighlightedValue`]},{actions:[`highlightPrevItem`]}],"INPUT.CHANGE":[{guard:`autoComplete`,target:`suggesting`,actions:[`setInputValue`,`scrollContentToTop`]},{target:`suggesting`,actions:[`clearHighlightedValue`,`setInputValue`,`scrollContentToTop`]}],"ITEM.POINTER_MOVE":{actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]},"LAYER.ESCAPE":[{guard:H(`isOpenControlled`,`autoComplete`),actions:[`syncInputValue`,`invokeOnClose`]},{guard:`autoComplete`,target:`closed.focused`,actions:[`syncInputValue`,`invokeOnClose`]},{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`,`setFinalFocus`]}]}},suggesting:{exit:[`cancelResultsAnnouncement`],on:{CHILDREN_CHANGE:[{guard:H(`isHighlightedItemRemoved`,`hasCollectionItems`,`autoHighlight`),actions:[`clearHighlightedValue`,`highlightFirstItem`]},{guard:`isHighlightedItemRemoved`,actions:[`clearHighlightedValue`]},{guard:`autoHighlight`,actions:[`highlightFirstItem`]}],"INPUT.ARROW_DOWN":{target:`interacting`,actions:[`highlightNextItem`]},"INPUT.ARROW_UP":{target:`interacting`,actions:[`highlightPrevItem`]},"INPUT.HOME":{target:`interacting`,actions:[`highlightFirstItem`]},"INPUT.END":{target:`interacting`,actions:[`highlightLastItem`]},"INPUT.CHANGE":{actions:[`setInputValue`,`scrollContentToTop`]},"LAYER.ESCAPE":[{guard:`isOpenControlled`,actions:[`invokeOnClose`]},{target:`closed.focused`,actions:[`invokeOnClose`]}],"ITEM.POINTER_MOVE":{target:`interacting`,actions:[`setHighlightedValue`]},"ITEM.POINTER_LEAVE":{actions:[`clearHighlightedValue`]}}}}}},implementations:{guards:{isInputValueEmpty:({computed:e})=>e(`isInputValueEmpty`),autoComplete:({computed:e,prop:t})=>e(`autoComplete`)&&!t(`multiple`),autoHighlight:({computed:e})=>e(`autoHighlight`),isFirstItemHighlighted:({prop:e,context:t})=>e(`collection`).firstValue===t.get(`highlightedValue`),isLastItemHighlighted:({prop:e,context:t})=>e(`collection`).lastValue===t.get(`highlightedValue`),isCustomValue:({computed:e})=>e(`isCustomValue`),allowCustomValue:({prop:e})=>!!e(`allowCustomValue`),hasHighlightedItem:({context:e})=>e.get(`highlightedValue`)!=null,closeOnSelect:({prop:e})=>!!e(`closeOnSelect`),isOpenControlled:({prop:e})=>e(`open`)!=null,openOnChange:({prop:e,context:t})=>{let n=e(`openOnChange`);return pe(n)?n:!!n?.({inputValue:t.get(`inputValue`)})},restoreFocus:({event:e})=>{let t=e.restoreFocus??e.previousEvent?.restoreFocus;return t==null||!!t},isChangeEvent:({event:e})=>e.previousEvent?.type===`INPUT.CHANGE`,autoFocus:({prop:e})=>!!e(`autoFocus`),isHighlightedItemRemoved:({prop:e,context:t})=>!e(`collection`).has(t.get(`highlightedValue`)),hasCollectionItems:({prop:e})=>e(`collection`).size>0},effects:{trackRenderedElements({context:e,scope:t}){return Ge({getContainerEl:()=>Bt(t),getRootNode:()=>t.getRootNode(),parts:{label:()=>Yt(t)},onChange:t=>e.set(`rendered`,t)})},trackFocusVisible({scope:e}){return et({root:e.getRootNode?.()})},trackDismissableLayer({send:e,prop:t,scope:n}){return t(`disableLayer`)?void 0:Pe(()=>V(n),{type:`listbox`,defer:!0,getRootNode:n.getRootNode,layerStyleTargets:[()=>Ht(n)],exclude:()=>[Vt(n),Wt(n),Gt(n)],onFocusOutside:t(`onFocusOutside`),onPointerDownOutside:t(`onPointerDownOutside`),onInteractOutside:t(`onInteractOutside`),onEscapeKeyDown(t){t.preventDefault(),t.stopPropagation(),e({type:`LAYER.ESCAPE`,src:`escape-key`})},onDismiss(){e({type:`LAYER.INTERACT_OUTSIDE`,src:`interact-outside`,restoreFocus:!1})}})},trackLiveRegion({refs:e,scope:t}){let n=()=>Bt(t),r=lt({level:`assertive`,document:t.getDoc(),root:n}),i=lt({level:`polite`,document:t.getDoc(),root:n});return e.set(`liveRegion`,r),e.set(`resultsRegion`,i),()=>{r.destroy(),i.destroy(),e.set(`liveRegion`,null),e.set(`resultsRegion`,null)}},trackPlacement({context:e,prop:t,scope:n}){return e.set(`currentPlacement`,t(`positioning`).placement),Ae(()=>Ut(n)||Wt(n),()=>Ht(n),{...t(`positioning`),defer:!0,onComplete(t){e.set(`currentPlacement`,t.placement)}})},scrollToHighlightedItem({context:e,prop:t,scope:n}){let r=Vt(n),i=[],a=r=>{if($e()===`pointer`)return;let a=e.get(`highlightedValue`);if(!a)return;let o=V(n),s=t(`scrollToIndexFn`);if(s){s({index:t(`collection`).indexOf(a),immediate:r,getElement:()=>Kt(n,a)});return}let c=Kt(n,a),l=Ie(()=>{qe(c,{rootEl:o})});i.push(l)},o=Ie(()=>{Qe(`virtual`),a(!0)});i.push(o);let s=Ve(r,{attributes:[`aria-activedescendant`],callback:()=>a(!1)});return i.push(s),()=>{i.forEach(e=>e())}}},actions:{reposition({context:e,prop:t,scope:n,event:r}){Ae(()=>Ut(n),()=>Ht(n),{...t(`positioning`),...r.options,defer:!0,listeners:!1,onComplete(t){e.set(`currentPlacement`,t.placement)}})},setHighlightedValue({context:e,event:t}){t.value!=null&&e.set(`highlightedValue`,t.value)},clearHighlightedValue({context:e}){e.set(`highlightedValue`,null)},selectHighlightedItem(e){let{context:t,event:n,prop:r}=e,i=r(`collection`),a=t.get(`highlightedValue`);if(!a||!i.has(a))return;let o=r(`multiple`)?p(t.get(`value`),a):[a];r(`onSelect`)?.({value:o,itemValue:a,modifiers:He(n.modifiers)}),t.set(`value`,o);let s=f(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i.stringifyMany(o),clear:``});t.set(`inputValue`,s)},scrollToHighlightedItem({context:e,prop:t,scope:n}){Re(()=>{let r=e.get(`highlightedValue`);if(r==null)return;let i=Kt(n,r),a=V(n),o=t(`scrollToIndexFn`);o?o({index:t(`collection`).indexOf(r),immediate:!0,getElement:()=>Kt(n,r)}):qe(i,{rootEl:a})})},selectItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=i(`multiple`)?p(t.get(`value`),n.value):[n.value];i(`onSelect`)?.({value:e,itemValue:n.value,modifiers:He(n.modifiers)}),t.set(`value`,e);let r=f(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},clearItem(e){let{context:t,event:n,flush:r,prop:i}=e;n.value!=null&&r(()=>{let e=u(t.get(`value`),n.value);t.set(`value`,e);let r=f(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(e),clear:``});t.set(`inputValue`,r)})},setInitialFocus({scope:e}){Ie(()=>{qt(e)})},setFinalFocus({scope:e,refs:t}){t.get(`finalFocusFrame`).request(()=>{Wt(e)?.dataset.focusable==null?qt(e):Jt(e)})},cancelFinalFocus({refs:e}){e.get(`finalFocusFrame`).cancel()},cancelHighlightFrame({refs:e}){e.get(`highlightFrame`).cancel()},syncInputValue({context:e,scope:t,event:n}){let r=Vt(t);r&&(r.value=e.get(`inputValue`),queueMicrotask(()=>{n.current().type!==`INPUT.CHANGE`&&Me(r)}))},setInputValue({context:e,event:t}){e.set(`inputValue`,t.value)},clearInputValue({context:e}){e.set(`inputValue`,``)},revertInputValue({context:e,prop:t,computed:n}){let r=t(`selectionBehavior`),i=f(r,{replace:n(`hasSelectedItems`)?n(`valueAsString`):``,preserve:e.get(`inputValue`),clear:``});e.set(`inputValue`,i)},setValue(e){let{context:t,flush:n,event:r,prop:i}=e;n(()=>{t.set(`value`,r.value);let e=f(i(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:i(`collection`).stringifyMany(r.value),clear:``});t.set(`inputValue`,e)})},clearSelectedItems(e){let{context:t,flush:n,prop:r}=e;n(()=>{t.set(`value`,[]);let e=f(r(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r(`collection`).stringifyMany([]),clear:``});t.set(`inputValue`,e)})},scrollContentToTop({prop:e,scope:t}){let n=e(`scrollToIndexFn`);if(n){let r=e(`collection`).firstValue;n({index:0,immediate:!0,getElement:()=>Kt(t,r)})}else{let e=V(t);if(!e)return;e.scrollTop=0}},invokeOnOpen({prop:e,event:t,context:n}){let r=tn(t);e(`onOpenChange`)?.({open:!0,reason:r,value:n.get(`value`)})},invokeOnClose({prop:e,event:t,context:n}){let r=tn(t);e(`onOpenChange`)?.({open:!1,reason:r,value:n.get(`value`)})},highlightFirstItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).firstValue;n&&e.set(`highlightedValue`,n)};V(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightFirstItemIfNeeded({computed:e,action:t}){e(`autoHighlight`)&&t([`highlightFirstItem`])},highlightLastItem({context:e,prop:t,scope:n,refs:r}){let i=()=>{let n=t(`collection`).lastValue;n&&e.set(`highlightedValue`,n)};V(n)?queueMicrotask(i):r.get(`highlightFrame`).request(i)},highlightNextItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?(n=i.getNextValue(r),!n&&t(`loopFocus`)&&(n=i.firstValue)):n=i.firstValue,n&&e.set(`highlightedValue`,n)},highlightPrevItem({context:e,prop:t}){let n=null,r=e.get(`highlightedValue`),i=t(`collection`);r?(n=i.getPreviousValue(r),!n&&t(`loopFocus`)&&(n=i.lastValue)):n=i.lastValue,n&&e.set(`highlightedValue`,n)},highlightFirstSelectedItem({context:e,prop:t,refs:n}){n.get(`highlightFrame`).request(()=>{let[n]=t(`collection`).sort(e.get(`value`));n&&e.set(`highlightedValue`,n)})},highlightFirstOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=null;r=n(`hasSelectedItems`)?t(`collection`).sort(e.get(`value`))[0]:t(`collection`).firstValue,r&&e.set(`highlightedValue`,r)})},highlightLastOrSelectedItem({context:e,prop:t,computed:n,refs:r}){r.get(`highlightFrame`).request(()=>{let r=t(`collection`),i=null;i=n(`hasSelectedItems`)?r.sort(e.get(`value`))[0]:r.lastValue,i&&e.set(`highlightedValue`,i)})},autofillInputValue({context:e,computed:t,prop:n,event:r,scope:i}){let a=Vt(i),o=n(`collection`);if(!t(`autoComplete`)||!a||!r.keypress)return;let s=o.stringify(e.get(`highlightedValue`));Ie(()=>{a.value=s||e.get(`inputValue`)})},syncSelectedItems(e){queueMicrotask(()=>{let{context:t,prop:n}=e,r=n(`collection`),i=t.get(`value`),a=t.get(`selectedItemMap`),o=nt({values:i,collection:r,selectedItemMap:a});t.set(`selectedItemMap`,o.nextSelectedItemMap);let s=f(n(`selectionBehavior`),{preserve:t.get(`inputValue`),replace:r.stringifyMany(i),clear:``});t.set(`inputValue`,s)})},syncHighlightedItem({context:e,prop:t}){let n=t(`collection`).find(e.get(`highlightedValue`));e.set(`highlightedItem`,n)},announceHighlightedItem({context:e,prop:t,refs:n}){if(!D())return;let r=e.get(`highlightedValue`),i=r?t(`collection`).stringifyItem(t(`collection`).find(r)):null;if(!i)return;let a=r?e.get(`value`).includes(r):!1,o=c(Zt,t(`translations`)).highlightedItem({label:i,selected:a});o&&n.get(`liveRegion`)?.announce(o)},announceResults({refs:e,prop:t}){e.get(`resultsRegion`)?.announce(nn(t),sn)},cancelResultsAnnouncement({refs:e}){e.get(`resultsRegion`)?.cancel()},toggleVisibility({event:e,send:t,prop:n}){t({type:n(`open`)?`CONTROLLED.OPEN`:`CONTROLLED.CLOSE`,previousEvent:e})}}}})})))()}var un;function dn(){return(dn=t((()=>{Et(),un=Tt.extendWith(`empty`)})))()}function fn(e){let{locale:t,...n}=e||{},r=pn(t||`en-US`,{usage:`search`,...n});function i(e){return e=e.normalize(`NFC`),r.resolvedOptions().ignorePunctuation&&(e=e.replace(/\p{P}/gu,``)),e}function a(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(0,t.length),t)===0)}function o(e,t){return t.length===0||(e=i(e),t=i(t),r.compare(e.slice(-t.length),t)===0)}function s(e,t){if(t.length===0)return!0;e=i(e),t=i(t);let n=0,a=t.length;for(;n+a<=e.length;n++){let i=e.slice(n,n+a);if(r.compare(t,i)===0)return!0}return!1}return{startsWith:a,endsWith:o,contains:s}}var pn;function mn(){return(mn=t((()=>{pn=ut(Intl.Collator)})))()}function hn(e){let t=v(),n=e.locale??t.locale;return(0,gn.useMemo)(()=>fn({...e,locale:n}),[n,e])}var gn;function _n(){return(_n=t((()=>{ae(),gn=r(),mn()})))()}var vn,W;function G(){return(G=t((()=>{me(),[vn,W]=P({name:`ComboboxContext`,hookName:`useComboboxContext`,providerName:`<ComboboxProvider />`})})))()}var yn,bn,xn;function Sn(){return(Sn=t((()=>{j(),G(),yn=r(),M(),bn=n(),xn=(0,yn.forwardRef)((e,t)=>{let n=W(),r=_(n.getClearTriggerProps(),e);return(0,bn.jsx)(C.button,{...r,ref:t})}),xn.displayName=`ComboboxClearTrigger`})))()}var Cn,wn,Tn;function En(){return(En=t((()=>{y(),j(),we(),Se(),G(),Cn=r(),M(),wn=n(),Tn=(0,Cn.forwardRef)((e,t)=>{let n=W(),r=De(),i=_(n.getContentProps(),r.getPresenceProps(),e),a=b(r.ref,t);return(0,wn.jsx)(Oe,{presence:r,children:(0,wn.jsx)(C.div,{...i,ref:a})})}),Tn.displayName=`ComboboxContent`})))()}var Dn,On,kn,An;function jn(){return(jn=t((()=>{j(),dn(),G(),Dn=r(),On=n(),kn=un.build(),An=(0,Dn.forwardRef)((e,t)=>W().collection.size===0?(0,On.jsx)(C.div,{...kn.empty.attrs,...e,role:`presentation`,ref:t}):null),An.displayName=`ComboboxEmpty`})))()}var Mn;function Nn(){return(Nn=t((()=>{G(),Mn=e=>e.children(W())})))()}var Pn,Fn,In;function Ln(){return(Ln=t((()=>{j(),G(),Pn=r(),M(),Fn=n(),In=(0,Pn.forwardRef)((e,t)=>{let n=W(),r=_(n.getControlProps(),e);return(0,Fn.jsx)(C.div,{...r,ref:t})}),In.displayName=`ComboboxControl`})))()}var Rn,zn,Bn;function Vn(){return(Vn=t((()=>{j(),ft(),G(),Rn=r(),M(),zn=n(),Bn=(0,Rn.forwardRef)((e,t)=>{let n=W(),r=_(n.getInputProps(),e),i=dt();return(0,zn.jsx)(C.input,{"aria-describedby":i?.ariaDescribedby,...r,ref:t})}),Bn.displayName=`ComboboxInput`})))()}var Hn,Un;function Wn(){return(Wn=t((()=>{me(),[Hn,Un]=P({name:`ComboboxItemContext`,hookName:`useComboboxItemContext`,providerName:`<ComboboxItemProvider />`})})))()}var Gn,Kn;function qn(){return(qn=t((()=>{me(),[Gn,Kn]=P({name:`ComboboxItemPropsContext`,hookName:`useComboboxItemPropsContext`,providerName:`<ComboboxItemPropsProvider />`})})))()}var Jn,Yn,Xn,Zn;function Qn(){return(Qn=t((()=>{w(),j(),G(),Wn(),qn(),Jn=r(),M(),Yn=n(),Xn=E(),Zn=(0,Jn.forwardRef)((e,t)=>{let[n,r]=Xn(e,[`item`,`persistFocus`]),i=W(),a=_(i.getItemProps(n),r),o=i.getItemState(n);return(0,Yn.jsx)(Gn,{value:n,children:(0,Yn.jsx)(Hn,{value:o,children:(0,Yn.jsx)(C.div,{...a,ref:t})})})}),Zn.displayName=`ComboboxItem`})))()}var $n;function er(){return(er=t((()=>{Wn(),$n=e=>e.children(Un())})))()}var tr,nr;function rr(){return(rr=t((()=>{me(),[tr,nr]=P({name:`ComboboxItemGroupPropsContext`,hookName:`useComboboxItemGroupPropsContext`,providerName:`<ComboboxItemGroupPropsProvider />`})})))()}var ir,ar,or,sr;function cr(){return(cr=t((()=>{w(),j(),G(),rr(),ir=r(),M(),ar=n(),or=E(),sr=(0,ir.forwardRef)((e,t)=>{let n=(0,ir.useId)(),[r,i]=or(e,[`id`]),a={id:n,...r},o=W(),s=_(o.getItemGroupProps(a),i);return(0,ar.jsx)(tr,{value:a,children:(0,ar.jsx)(C.div,{...s,ref:t})})}),sr.displayName=`ComboboxItemGroup`})))()}var lr,ur,dr;function fr(){return(fr=t((()=>{j(),G(),rr(),lr=r(),M(),ur=n(),dr=(0,lr.forwardRef)((e,t)=>{let n=W(),r=nr(),i=_(n.getItemGroupLabelProps({htmlFor:r.id}),e);return(0,ur.jsx)(C.div,{...i,ref:t})}),dr.displayName=`ComboboxItemGroupLabel`})))()}var pr,mr,hr;function gr(){return(gr=t((()=>{j(),G(),qn(),pr=r(),M(),mr=n(),hr=(0,pr.forwardRef)((e,t)=>{let n=W(),r=Kn(),i=_(n.getItemIndicatorProps(r),e);return(0,mr.jsx)(C.div,{...i,ref:t})}),hr.displayName=`ComboboxItemIndicator`})))()}var _r,vr,yr;function br(){return(br=t((()=>{j(),G(),qn(),_r=r(),M(),vr=n(),yr=(0,_r.forwardRef)((e,t)=>{let n=W(),r=Kn(),i=_(n.getItemTextProps(r),e);return(0,vr.jsx)(C.span,{...i,ref:t})}),yr.displayName=`ComboboxItemText`})))()}var xr,Sr,Cr;function wr(){return(wr=t((()=>{j(),G(),xr=r(),M(),Sr=n(),Cr=(0,xr.forwardRef)((e,t)=>{let n=W(),r=_(n.getLabelProps(),e);return(0,Sr.jsx)(C.label,{...r,ref:t})}),Cr.displayName=`ComboboxLabel`})))()}var Tr,Er,Dr;function Or(){return(Or=t((()=>{j(),G(),Tr=r(),M(),Er=n(),Dr=(0,Tr.forwardRef)((e,t)=>{let n=W(),r=_(n.getListProps(),e);return(0,Er.jsx)(C.div,{...r,ref:t})}),Dr.displayName=`ComboboxList`})))()}var kr,Ar,jr;function Mr(){return(Mr=t((()=>{j(),Se(),G(),kr=r(),M(),Ar=n(),jr=(0,kr.forwardRef)((e,t)=>{let n=W(),r=De(),i=_(n.getPositionerProps(),e);return r.unmounted?null:(0,Ar.jsx)(C.div,{...i,ref:t})}),jr.displayName=`ComboboxPositioner`})))()}var Nr,Pr;function Fr(){return(Fr=t((()=>{_e(),ae(),ft(),ln(),en(),Nr=r(),O(),g(),Pr=e=>{let t=(0,Nr.useId)(),{dir:n}=v(),{getRootNode:r}=he(),i=dt(),a={id:t,ids:{label:i?.ids.label,input:i?.ids.control},disabled:i?.disabled,readOnly:i?.readOnly,required:i?.required,invalid:i?.invalid,dir:n,getRootNode:r,...e};return $t(ie(cn,a),S)}})))()}var Ir,Lr,Rr,zr;function Br(){return(Br=t((()=>{w(),j(),Se(),Te(),L(),Fr(),G(),Ir=r(),M(),Lr=n(),Rr=(e,t)=>{let[n,r]=Ee(e),[i,a]=E()(r,`allowCustomValue.alwaysSubmitOnEnter.autoFocus.closeOnSelect.collection.composite.defaultHighlightedValue.defaultInputValue.defaultOpen.defaultValue.disabled.disableLayer.form.highlightedValue.id.ids.inputBehavior.inputValue.loading.invalid.loopFocus.multiple.name.navigate.onFocusOutside.onHighlightChange.onInputValueChange.onInteractOutside.onOpenChange.onPointerDownOutside.onSelect.onValueChange.open.openOnChange.openOnClick.openOnKeyPress.placeholder.positioning.readOnly.required.scrollToIndexFn.selectionBehavior.translations.value`.split(`.`)),o=Pr(i),s=ke(_({present:o.open},n)),c=_(o.getRootProps(),a);return(0,Lr.jsx)(vn,{value:o,children:(0,Lr.jsx)(I,{value:s,children:(0,Lr.jsx)(C.div,{...c,ref:t})})})},zr=(0,Ir.forwardRef)(Rr)})))()}var Vr,Hr,Ur,Wr;function Gr(){return(Gr=t((()=>{w(),j(),Se(),Te(),L(),G(),Vr=r(),M(),Hr=n(),Ur=(e,t)=>{let[n,r]=Ee(e),[{value:i},a]=E()(r,[`value`]),o=ke(_({present:i.open},n)),s=_(i.getRootProps(),a);return(0,Hr.jsx)(vn,{value:i,children:(0,Hr.jsx)(I,{value:o,children:(0,Hr.jsx)(C.div,{...s,ref:t})})})},Wr=(0,Vr.forwardRef)(Ur)})))()}var Kr,qr,Jr,Yr;function Xr(){return(Xr=t((()=>{w(),j(),G(),Kr=r(),M(),qr=n(),Jr=E(),Yr=(0,Kr.forwardRef)((e,t)=>{let[n,r]=Jr(e,[`focusable`]),i=W(),a=_(i.getTriggerProps(n),r);return(0,qr.jsx)(C.button,{...a,ref:t})}),Yr.displayName=`ComboboxTrigger`})))()}var K;function Zr(){return(Zr=t((()=>{T(),Sn(),En(),Nn(),Ln(),jn(),Vn(),Qn(),er(),cr(),fr(),gr(),br(),wr(),Or(),Mr(),Br(),Gr(),Xr(),K=A({ClearTrigger:()=>xn,Content:()=>Tn,Context:()=>Mn,Control:()=>In,Empty:()=>An,Input:()=>Bn,Item:()=>Zn,ItemContext:()=>$n,ItemGroup:()=>sr,ItemGroupLabel:()=>dr,ItemIndicator:()=>hr,ItemText:()=>yr,Label:()=>Cr,List:()=>Dr,Positioner:()=>jr,Root:()=>zr,RootProvider:()=>Wr,Trigger:()=>Yr})})))()}var Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,q;function Ei(){return(Ei=t((()=>{Qr=`_root_iuw1c_45`,$r=`_control_iuw1c_52`,ei=`_input_iuw1c_63`,ti=`_iconButton_iuw1c_77`,ni=`_small_iuw1c_88`,ri=`_large_iuw1c_93`,ii=`_multiple_iuw1c_104`,ai=`_iconContainer_iuw1c_119`,oi=`_tags_iuw1c_123`,si=`_startAdornment_iuw1c_175`,ci=`_clearButton_iuw1c_190`,li=`_trigger_iuw1c_218`,ui=`_positioner_iuw1c_251`,di=`_content_iuw1c_256`,fi=`_expand_iuw1c_463`,pi=`_collapse_iuw1c_463`,mi=`_itemGroup_iuw1c_317`,hi=`_item_iuw1c_317`,gi=`_indicator_iuw1c_339`,_i=`_itemIcon_iuw1c_340`,vi=`_itemText_iuw1c_370`,yi=`_multipleContent_iuw1c_384`,bi=`_itemIndicator_iuw1c_395`,xi=`_createItem_iuw1c_404`,Si=`_noMatches_iuw1c_410`,Ci=`_loading_iuw1c_411`,wi=`_disabled_iuw1c_418`,Ti=`_invalid_iuw1c_437`,q={root:Qr,control:$r,input:ei,iconButton:ti,small:ni,large:ri,multiple:ii,iconContainer:ai,tags:oi,startAdornment:si,clearButton:ci,trigger:li,positioner:ui,content:di,expand:fi,collapse:pi,itemGroup:mi,item:hi,indicator:gi,itemIcon:_i,itemText:vi,multipleContent:yi,itemIndicator:bi,createItem:xi,noMatches:Si,loading:Ci,disabled:wi,invalid:Ti}})))()}var Di,Oi,ki;function Ai(){return(Ai=t((()=>{Di=i(),Zr(),pt(),Ei(),s(),Oi=n(),ki=e=>{let t=(0,Di.c)(11),{option:n,query:r,highlightMatch:i}=e,a;t[0]===n.icon?a=t[1]:(a=n.icon&&(0,Oi.jsx)(o,{className:q.itemIcon,icon:n.icon,"aria-hidden":`true`}),t[0]=n.icon,t[1]=a);let s;t[2]!==i||t[3]!==n.label||t[4]!==r?(s=i?(0,Oi.jsx)(mt,{query:r,text:n.label,ignoreCase:!0}):n.label,t[2]=i,t[3]=n.label,t[4]=r,t[5]=s):s=t[5];let c;t[6]===s?c=t[7]:(c=(0,Oi.jsx)(K.ItemText,{className:q.itemText,children:s}),t[6]=s,t[7]=c);let l;return t[8]!==a||t[9]!==c?(l=(0,Oi.jsxs)(Oi.Fragment,{children:[a,c]}),t[8]=a,t[9]=c,t[10]=l):l=t[10],l},ki.__docgenInfo={description:``,methods:[],displayName:`AutocompleteItemContent`,props:{option:{required:!0,tsType:{name:`DsAutocompleteOption`},description:``},query:{required:!0,tsType:{name:`string`},description:``},highlightMatch:{required:!0,tsType:{name:`boolean`},description:``}}}})))()}var ji,Mi,J,Ni,Pi,Fi,Ii,Li;function Ri(){return(Ri=t((()=>{ji=r(),Zr(),rt(),Fr(),_n(),ht(),Mi=e(a(),1),Ei(),Ai(),s(),wt(),J=n(),Ni=`__ds-autocomplete-create__`,Pi=`,`,Fi=(e,t)=>e.toLocaleLowerCase()===t.toLocaleLowerCase(),Ii=(e,t)=>e.find(e=>Fi(e.label,t)),Li=({id:e,options:t=[],value:n,loading:r=!1,size:i=`default`,style:a,className:s,placeholder:c,disabled:l=!1,invalid:u=!1,onValueChange:d,onCreate:f,onInputValueChange:ee,onOpenChange:p,locale:{loading:m=`Loading...`,noMatches:te=`No matching tags`,addTag:h=`Add tag...`,createTag:g=e=>`Create new tag '${e}'`,removeTag:ne=e=>`Remove ${e}`}={},highlightMatch:_=!0,showTrigger:v=!0,startAdornment:y})=>{let b=(0,ji.useId)(),[x,S]=(0,ji.useState)(``),[re,C]=(0,ji.useState)(null),w=hn({sensitivity:`base`}),T=x.trim(),ie=T?t.filter(e=>w.contains(e.label,T)):t,E=f&&T&&!Ii(t,T)?{value:Ni,label:T}:null,D=st({items:E?[...ie,E]:ie,itemToString:e=>e.label,itemToValue:e=>e.value}),O=e=>{S(e),C(null),ee?.(e)},k=e=>{let r=[...n],i=[];for(let n of e){let e=n.trim(),a=e?Ii(t,e):void 0,o=a?.value??(f&&e?e:null);o===null||r.some(e=>Fi(e,o))||(a||i.push(e),r.push(o))}r.length!==n.length&&(i.forEach(e=>f?.(e)),d?.(r))},ae=e=>{d?.(n.filter(t=>t!==e))},oe=Pr({id:e??b,collection:D,disabled:l,invalid:u,multiple:!0,value:n,inputValue:x,highlightedValue:re,openOnClick:!0,loopFocus:!1,allowCustomValue:!0,selectionBehavior:`preserve`,onHighlightChange:e=>C(e.highlightedValue),onInputValueChange:e=>{if(!e.inputValue.includes(Pi)){O(e.inputValue);return}let t=e.inputValue.split(Pi),n=t.pop()??``;k(t),O(n.trimStart())},onValueChange:e=>{e.value.includes(Ni)?k([T]):d?.(e.value),O(``)},onOpenChange:e=>{e.open||O(``),p?.(e.open)}}),A=e=>{e.key===`Enter`&&!re?(e.preventDefault(),k([x]),O(``)):e.key===`Backspace`&&!x&&n.length?ae(n[n.length-1]):e.key===`Escape`&&O(``)},j=e=>{let t=e.clipboardData.getData(`text`);t.includes(Pi)&&(e.preventDefault(),k(`${x}${t}`.split(Pi)),O(``))},se=e=>t.find(t=>t.value===e)?.label??e,ce=E?D.items.slice(0,-1):D.items,le=i===`small`?`small`:`medium`;return(0,J.jsxs)(K.RootProvider,{value:oe,className:(0,Mi.default)(q.root,{[q.disabled]:l,[q.invalid]:u},s),style:a,lazyMount:!0,unmountOnExit:!0,children:[(0,J.jsxs)(K.Control,{className:(0,Mi.default)(q.control,q.multiple,i===`small`&&q.small,i===`large`&&q.large),children:[y&&(0,J.jsx)(`span`,{className:q.startAdornment,children:y}),(0,J.jsxs)(`div`,{className:q.tags,children:[n.map(e=>{let t=se(e);return(0,J.jsx)(Ct,{label:t,size:`small`,disabled:l,locale:{deleteAriaLabel:ne(t)},onDelete:()=>ae(e)},e)}),(0,J.jsx)(K.Input,{className:q.input,placeholder:n.length?h:c??(f?`Search or create a tag`:`Search tags`),onKeyDown:A,onPaste:j})]}),v&&(0,J.jsx)(`div`,{className:q.iconContainer,children:(0,J.jsx)(K.Trigger,{className:q.trigger,"aria-label":`Toggle dropdown`,children:(0,J.jsx)(o,{icon:`keyboard_arrow_down`,size:le})})})]}),(0,J.jsx)(gt,{children:(0,J.jsx)(K.Positioner,{className:q.positioner,children:(0,J.jsxs)(K.Content,{className:(0,Mi.default)(q.content,q.multipleContent),children:[r&&(0,J.jsx)(`div`,{className:q.loading,children:m}),!r&&D.items.length===0&&(0,J.jsx)(`div`,{className:q.noMatches,children:te}),!r&&ce.length>0&&(0,J.jsx)(K.ItemGroup,{className:q.itemGroup,children:ce.map(e=>(0,J.jsxs)(K.Item,{item:e,className:q.item,children:[(0,J.jsx)(ki,{option:e,query:T,highlightMatch:_}),(0,J.jsx)(K.ItemIndicator,{className:q.itemIndicator,children:(0,J.jsx)(o,{icon:`check`,size:`small`,"aria-hidden":`true`})})]},e.value))}),!r&&E&&(0,J.jsx)(K.Item,{item:E,className:(0,Mi.default)(q.item,q.createItem),children:(0,J.jsx)(K.ItemText,{className:q.itemText,children:g(E.label)})})]})})})]})},Li.__docgenInfo={description:``,methods:[],displayName:`AutocompleteTags`,props:{options:{defaultValue:{value:`[]`,computed:!1},required:!1},loading:{defaultValue:{value:`false`,computed:!1},required:!1},size:{defaultValue:{value:`'default'`,computed:!1},required:!1},disabled:{defaultValue:{value:`false`,computed:!1},required:!1},invalid:{defaultValue:{value:`false`,computed:!1},required:!1},locale:{defaultValue:{value:`{}`,computed:!1},required:!1},highlightMatch:{defaultValue:{value:`true`,computed:!1},required:!1},showTrigger:{defaultValue:{value:`true`,computed:!1},required:!1}}}})))()}function zi(e){return e.label}function Bi(e){return e.value}var Vi,Hi,Ui,Y,Wi,X;function Gi(){return(Gi=t((()=>{Vi=i(),Hi=r(),Zr(),rt(),_n(),ht(),Ui=e(a(),1),Ei(),s(),Ai(),Ri(),Y=n(),Wi=e=>{let t=(0,Vi.c)(58),{id:n,options:r,loading:i,size:a,style:s,className:c,placeholder:l,disabled:u,invalid:d,onValueChange:f,onInputValueChange:ee,onOpenChange:p,locale:m,highlightMatch:te,showTrigger:h,startAdornment:g}=e,ne=r===void 0?[]:r,_=i!==void 0&&i,v=a===void 0?`default`:a,y=l===void 0?`Start typing to search...`:l,b=u!==void 0&&u,x=d!==void 0&&d,S;t[0]===m?S=t[1]:(S=m===void 0?{}:m,t[0]=m,t[1]=S);let{loading:re,noMatches:C}=S,w=re===void 0?`Loading...`:re,T=C===void 0?`No matches found`:C,ie=te===void 0||te,E=h===void 0||h,[D,O]=(0,Hi.useState)(``),k;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(k={sensitivity:`base`},t[2]=k):k=t[2];let ae=hn(k),oe=D?ne.filter(e=>ae.contains(e.label,D)):ne,A=st({items:oe,itemToString:zi,itemToValue:Bi}),j;t[3]===ee?j=t[4]:(j=e=>{O(e.inputValue),ee?.(e.inputValue)},t[3]=ee,t[4]=j);let se=j,ce;t[5]===f?ce=t[6]:(ce=e=>{let t=e.items[0];f?.(t?.value??``)},t[5]=f,t[6]=ce);let le=ce,M;t[7]===p?M=t[8]:(M=e=>{p?.(e.open)},t[7]=p,t[8]=M);let ue=M,N;t[9]!==c||t[10]!==b||t[11]!==x?(N=(0,Ui.default)(q.root,{[q.disabled]:b,[q.invalid]:x},c),t[9]=c,t[10]=b,t[11]=x,t[12]=N):N=t[12];let de=N,fe=K,pe=v===`small`&&q.small,me=v===`large`&&q.large,he;t[13]!==pe||t[14]!==me?(he=(0,Ui.default)(q.control,pe,me),t[13]=pe,t[14]=me,t[15]=he):he=t[15];let ge;t[16]===g?ge=t[17]:(ge=g&&(0,Y.jsx)(`span`,{className:q.startAdornment,children:g}),t[16]=g,t[17]=ge);let P;t[18]===y?P=t[19]:(P=(0,Y.jsx)(K.Input,{className:q.input,placeholder:y}),t[18]=y,t[19]=P);let _e;t[20]!==b||t[21]!==E||t[22]!==v?(_e=(0,Y.jsx)(K.Context,{children:e=>(0,Y.jsxs)(`div`,{className:q.iconContainer,children:[e.inputValue&&!b&&(0,Y.jsx)(`button`,{type:`button`,className:q.clearButton,"aria-label":`Clear`,onClick:()=>{e.setValue([]),e.setInputValue(``)},children:(0,Y.jsx)(o,{icon:`close`,size:v===`small`?`small`:`medium`})}),E&&(0,Y.jsx)(K.Trigger,{className:q.trigger,"aria-label":`Toggle dropdown`,children:(0,Y.jsx)(o,{icon:`keyboard_arrow_down`,size:v===`small`?`small`:`medium`})})]})}),t[20]=b,t[21]=E,t[22]=v,t[23]=_e):_e=t[23];let ve;t[24]!==he||t[25]!==ge||t[26]!==P||t[27]!==_e?(ve=(0,Y.jsxs)(K.Control,{className:he,children:[ge,P,_e]}),t[24]=he,t[25]=ge,t[26]=P,t[27]=_e,t[28]=ve):ve=t[28];let ye=gt,be=K,xe=q,Se=K,Ce=q,we;t[29]!==_||t[30]!==w?(we=_&&(0,Y.jsx)(`div`,{className:q.loading,children:w}),t[29]=_,t[30]=w,t[31]=we):we=t[31];let Te=!_&&A.items.length===0&&(0,Y.jsx)(`div`,{className:q.noMatches,children:T}),Ee=!_&&A.items.length>0&&(0,Y.jsx)(K.ItemGroup,{className:q.itemGroup,children:A.items.map(e=>(0,Y.jsx)(K.Item,{item:e,className:q.item,children:(0,Y.jsx)(ki,{option:e,query:D,highlightMatch:ie})},e.value))}),F;t[32]!==Se.Content||t[33]!==Ce.content||t[34]!==we||t[35]!==Te||t[36]!==Ee?(F=(0,Y.jsxs)(Se.Content,{className:Ce.content,children:[we,Te,Ee]}),t[32]=Se.Content,t[33]=Ce.content,t[34]=we,t[35]=Te,t[36]=Ee,t[37]=F):F=t[37];let I;t[38]!==be.Positioner||t[39]!==xe.positioner||t[40]!==F?(I=(0,Y.jsx)(be.Positioner,{className:xe.positioner,children:F}),t[38]=be.Positioner,t[39]=xe.positioner,t[40]=F,t[41]=I):I=t[41];let L;t[42]!==ye||t[43]!==I?(L=(0,Y.jsx)(ye,{children:I}),t[42]=ye,t[43]=I,t[44]=L):L=t[44];let De;return t[45]!==A||t[46]!==b||t[47]!==se||t[48]!==ue||t[49]!==le||t[50]!==n||t[51]!==x||t[52]!==de||t[53]!==s||t[54]!==fe.Root||t[55]!==ve||t[56]!==L?(De=(0,Y.jsxs)(fe.Root,{id:n,collection:A,className:de,style:s,disabled:b,invalid:x,onInputValueChange:se,onValueChange:le,onOpenChange:ue,closeOnSelect:!0,lazyMount:!0,unmountOnExit:!0,children:[ve,L]}),t[45]=A,t[46]=b,t[47]=se,t[48]=ue,t[49]=le,t[50]=n,t[51]=x,t[52]=de,t[53]=s,t[54]=fe.Root,t[55]=ve,t[56]=L,t[57]=De):De=t[57],De},X=e=>{let t=(0,Vi.c)(2),n;return t[0]===e?n=t[1]:(n=e.multiple?(0,Y.jsx)(Li,{...e}):(0,Y.jsx)(Wi,{...e}),t[0]=e,t[1]=n),n},X.displayName=`DsAutocomplete`,X.__docgenInfo={description:``,methods:[],displayName:`DsAutocomplete`,props:{id:{required:!1,tsType:{name:`string`},description:`Unique identifier for the autocomplete component`},options:{required:!1,tsType:{name:`Array`,elements:[{name:`DsAutocompleteOption`}],raw:`DsAutocompleteOption[]`},description:`Options to display in the dropdown.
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
@default true`},startAdornment:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Content to display at the start of the input (e.g., a search icon).`},onInputValueChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Event handler called when the input value changes (on every keystroke)`},onOpenChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Event handler called when the dropdown opens or closes`}}}})))()}var Ki;function qi(){return(qi=t((()=>{Ki=[`small`,`default`,`large`]})))()}var Ji,Yi;function Xi(){return(Xi=t((()=>{Ji=`_field_1f04r_1`,Yi={field:Ji}})))()}var Z,Q,Zi,Qi,$i,ea,ta,na,$,ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa;function ma(){return(ma=t((()=>{Z=r(),vt(),s(),St(),bt(),_t(),Gi(),qi(),Xi(),Q=n(),Zi={title:`Components/Autocomplete`,component:X,parameters:{layout:`centered`},decorators:[e=>(0,Q.jsx)(`div`,{className:Yi.field,children:(0,Q.jsx)(e,{})})],argTypes:{options:{control:`object`},size:{control:`select`,options:Ki},placeholder:{control:`text`},highlightMatch:{control:`boolean`},showTrigger:{control:`boolean`},loading:{control:`boolean`},disabled:{control:`boolean`},invalid:{control:`boolean`},locale:{control:`object`},startAdornment:{control:!1},multiple:{control:!1},value:{control:!1},onValueChange:{action:`valueChange`},onInputValueChange:{action:`inputValueChange`},onOpenChange:{action:`openChange`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},Qi={args:{placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},$i={render:()=>(0,Q.jsx)(X,{showTrigger:!1,placeholder:`Start typing to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},ea={args:{showTrigger:!1,startAdornment:(0,Q.jsx)(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries...`,options:[{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]}},ta={args:{placeholder:`Select a fruit...`,options:[{value:`apple`,label:`Apple`,icon:`nutrition`},{value:`banana`,label:`Banana`,icon:`nutrition`},{value:`cherry`,label:`Cherry`,icon:`nutrition`}]}},na={render:()=>(0,Q.jsx)(X,{highlightMatch:!1,placeholder:`Select or type to search...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]})},$={args:{loading:!0,placeholder:`Loading options...`,options:[]}},ra={args:{disabled:!0,placeholder:`Disabled autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},ia={args:{invalid:!0,placeholder:`Invalid autocomplete`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},aa={args:{locale:{loading:`Fetching...`,noMatches:`No matching options found`},placeholder:`Search or type...`,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}]}},oa={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,Z.useState)([]),[r,i]=(0,Z.useState)(!1),a=async e=>{e?(i(!0),await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}].filter(t=>t.label.toLowerCase().includes(e.toLowerCase()))),i(!1)):n([])};return(0,Q.jsx)(X,{...e,options:t,loading:r,onInputValueChange:a,showTrigger:!1,startAdornment:(0,Q.jsx)(o,{icon:`search`,size:`medium`,"aria-label":`search icon`}),placeholder:`Search countries (async)...`,locale:{noMatches:`No results found`}})}},sa={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,Z.useState)([]),[r,i]=(0,Z.useState)(!0);return(0,Z.useEffect)(()=>{(async()=>{await new Promise(e=>setTimeout(e,150)),n([{value:`us`,label:`United States`},{value:`uk`,label:`United Kingdom`},{value:`ca`,label:`Canada`}]),i(!1)})()},[]),(0,Q.jsx)(X,{...e,options:t,loading:r,placeholder:`Select a country...`})}},ca={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=(0,Z.useState)([{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`},{value:`compliance`,label:`Compliance`},{value:`nightly`,label:`Nightly`}]),[n,r]=(0,Z.useState)([`production`,`security`]);return(0,Q.jsx)(X,{multiple:!0,options:e,value:n,onValueChange:r,onCreate:e=>t(t=>[...t,{value:e,label:e}])})}},la={parameters:{docs:{source:{type:`code`}}},render:()=>{let[e,t]=(0,Z.useState)([]);return(0,Q.jsx)(X,{multiple:!0,options:[{value:`production`,label:`Production`},{value:`staging`,label:`Staging`},{value:`security`,label:`Security`}],value:e,onValueChange:t})}},ua={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,Z.useState)(!1);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(yt,{onClick:()=>n(!0),children:`Assign owner`}),(0,Q.jsxs)(xt,{open:t,onOpenChange:n,columns:4,children:[(0,Q.jsxs)(xt.Header,{children:[(0,Q.jsx)(xt.Title,{children:`Assign owner`}),(0,Q.jsx)(xt.CloseTrigger,{})]}),(0,Q.jsx)(xt.Body,{children:(0,Q.jsx)(X,{...e,placeholder:`Search team members...`,options:[{value:`alice`,label:`Alice Cohen`},{value:`bob`,label:`Bob Levi`},{value:`carol`,label:`Carol Smith`}]})})]})]})}},da={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return(0,Q.jsxs)(z,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Large`}),(0,Q.jsx)(X,{options:e,size:`large`,placeholder:`Large autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Default`}),(0,Q.jsx)(X,{options:e,size:`default`,placeholder:`Default autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Small`}),(0,Q.jsx)(X,{options:e,size:`small`,placeholder:`Small autocomplete`})]}),Ki.map(t=>(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsxs)(R,{variant:`body-xs-reg`,color:`secondary`,children:[`Tags, `,t]}),(0,Q.jsx)(X,{multiple:!0,size:t,options:e,value:[`apple`,`banana`]})]},t))]})}},fa={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>{let e=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}];return(0,Q.jsxs)(z,{direction:`column`,gap:`var(--standard)`,width:`320px`,children:[(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Disabled`}),(0,Q.jsx)(X,{options:e,disabled:!0,placeholder:`Disabled autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Invalid`}),(0,Q.jsx)(X,{options:e,invalid:!0,placeholder:`Invalid autocomplete`})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags`}),(0,Q.jsx)(X,{multiple:!0,options:e,value:[`apple`,`banana`,`cherry`]})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, disabled`}),(0,Q.jsx)(X,{multiple:!0,options:e,value:[`apple`,`banana`],disabled:!0})]}),(0,Q.jsxs)(z,{direction:`column`,gap:`var(--2xs)`,children:[(0,Q.jsx)(R,{variant:`body-xs-reg`,color:`secondary`,children:`Tags, invalid`}),(0,Q.jsx)(X,{multiple:!0,options:e,value:[`apple`],invalid:!0})]})]})}},pa=[`Default`,`SearchMode`,`WithStartAdornment`,`WithOptionIcons`,`WithoutHighlight`,`Loading`,`Disabled`,`Invalid`,`Localized`,`AsyncSearch`,`AsyncOptions`,`Tags`,`TagsSelectOnly`,`InsideModal`,`Sizes`,`States`],Qi.parameters={...Qi.parameters,docs:{...Qi.parameters?.docs,source:{originalSource:`{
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
}`,...Qi.parameters?.docs?.source},description:{story:`The default autocomplete opens its dropdown from the trigger arrow or by typing,
and highlights the matching text while the list is filtered. Reach for this when the
user should be able to both browse the full list and search within it.`,...Qi.parameters?.docs?.description}}},$i.parameters={...$i.parameters,docs:{...$i.parameters?.docs,source:{originalSource:`{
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
}`,...$i.parameters?.docs?.source},description:{story:`Search mode hides the trigger arrow so the list only opens while typing. Use it for
search-style inputs where a persistent dropdown affordance would imply a short, fixed list.`,...$i.parameters?.docs?.description}}},ea.parameters={...ea.parameters,docs:{...ea.parameters?.docs,source:{originalSource:`{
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
}`,...ea.parameters?.docs?.source},description:{story:"A `startAdornment` renders content before the input — most often a search icon — to\nreinforce the search intent without adding a separate label.",...ea.parameters?.docs?.description}}},ta.parameters={...ta.parameters,docs:{...ta.parameters?.docs,source:{originalSource:`{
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
}`,...ta.parameters?.docs?.source},description:{story:"Each option can carry an `icon` that renders alongside its label, useful for giving\noptions a recognizable visual anchor.",...ta.parameters?.docs?.description}}},na.parameters={...na.parameters,docs:{...na.parameters?.docs,source:{originalSource:`{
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
}`,...na.parameters?.docs?.source},description:{story:"Disable match highlighting when the emphasized `mark` styling would compete with the\noption content, or when matches are handled server-side and no local query is available.",...na.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    placeholder: 'Loading options...',
    options: []
  }
}`,...$.parameters?.docs?.source},description:{story:"While `loading` is true a loading message replaces the option list, signalling that\nresults are being fetched. Pair it with server-driven `options` (see AsyncSearch).",...$.parameters?.docs?.description}}},ra.parameters={...ra.parameters,docs:{...ra.parameters?.docs,source:{originalSource:`{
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
}`,...ra.parameters?.docs?.source},description:{story:`The disabled state blocks all interaction and dims the control. Use it when the field
depends on another selection that has not been made yet.`,...ra.parameters?.docs?.description}}},ia.parameters={...ia.parameters,docs:{...ia.parameters?.docs,source:{originalSource:`{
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
}`,...ia.parameters?.docs?.source},description:{story:`The invalid state applies an error border for use with external validation — the input
stays focusable so the user can correct their entry.`,...ia.parameters?.docs?.description}}},aa.parameters={...aa.parameters,docs:{...aa.parameters?.docs,source:{originalSource:`{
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
}`,...aa.parameters?.docs?.source},description:{story:"The `locale` prop overrides the loading and empty-state messages so the component can be\ntranslated. Only the strings passed are overridden; omitted keys keep their defaults.",...aa.parameters?.docs?.description}}},oa.parameters={...oa.parameters,docs:{...oa.parameters?.docs,source:{originalSource:`{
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
}`,...oa.parameters?.docs?.source},description:{story:"For server-driven search, keep the fetched results in local state and feed them back via\n`options` while toggling `loading`. This is the recommended pattern for large or remote\ndatasets that should not be filtered on the client.",...oa.parameters?.docs?.description}}},sa.parameters={...sa.parameters,docs:{...sa.parameters?.docs,source:{originalSource:`{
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
}`,...sa.parameters?.docs?.source},description:{story:"When the full option set is fetched once on mount, start in a `loading` state and swap in\nthe results when the request resolves. After that the component filters locally.",...sa.parameters?.docs?.description}}},ca.parameters={...ca.parameters,docs:{...ca.parameters?.docs,source:{originalSource:`{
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
}`,...ca.parameters?.docs?.source},description:{story:'Tags mode (`multiple`) collects several values as removable tags inside the field. Picking\nan option toggles it and keeps the list open. Pass `onCreate` to let users add tags that are\nnot in the list yet: type a name and press Enter or a comma, pick the "Create new tag" row, or\npaste a comma-separated list. Append created names to `options` so they stay selectable.',...ca.parameters?.docs?.description}}},la.parameters={...la.parameters,docs:{...la.parameters?.docs,source:{originalSource:`{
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
}`,...la.parameters?.docs?.source},description:{story:"Without `onCreate`, tags mode only allows picking existing options. Use it where a value must\nalready exist elsewhere, such as filtering by tags that are defined on other records.",...la.parameters?.docs?.description}}},ua.parameters={...ua.parameters,docs:{...ua.parameters?.docs,source:{originalSource:`{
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
}`,...ua.parameters?.docs?.source},description:{story:"DsAutocomplete can be placed inside a DsModal (or DsDialog). The dropdown opens over the\nmodal content, and its options stay exposed to assistive technology as a `listbox` of\n`option`s, so screen reader users can pick a value without any extra wiring.",...ua.parameters?.docs?.description}}},da.parameters={...da.parameters,docs:{...da.parameters?.docs,source:{originalSource:`{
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
}`,...da.parameters?.docs?.source}}},fa.parameters={...fa.parameters,docs:{...fa.parameters?.docs,source:{originalSource:`{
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
}`,...fa.parameters?.docs?.source},description:{story:`Visual comparison of the disabled, invalid and tags states side by side. Reference only —
behavior for each state is covered by the individual stories and browser tests.`,...fa.parameters?.docs?.description}}}})))()}ma();export{sa as AsyncOptions,oa as AsyncSearch,Qi as Default,ra as Disabled,ua as InsideModal,ia as Invalid,$ as Loading,aa as Localized,$i as SearchMode,da as Sizes,fa as States,ca as Tags,la as TagsSelectOnly,ta as WithOptionIcons,ea as WithStartAdornment,na as WithoutHighlight,pa as __namedExportsOrder,Zi as default};