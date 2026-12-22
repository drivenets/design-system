import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-D-njbqn7.js";import{t as r}from"./react-D_lY8FQD.js";import{n as i,t as a}from"./classnames-D2X9qOfg.js";import{n as o,t as s}from"./ds-icon-CWzrLJf1.js";import{n as c,t as l}from"./ds-button-v3-DC0oON9O.js";import{C as u,G as d,H as f,K as p,M as m,R as h,U as g,V as _,X as v,a as y,bt as ee,c as b,d as x,f as te,g as ne,gt as re,h as ie,ht as ae,i as oe,lt as se,m as ce,n as le,o as ue,p as de,pt as et,r as tt,s as S,t as nt,v as rt}from"./runtime-Bfb3pZZW.js";import{A as it,C,T as at,k as ot,n as st,t as ct,w as lt}from"./use-environment-context-1FO7f5PZ.js";import{f as ut,h as dt,p as en,u as tn}from"./react-activity-DzXyxlDS.js";import{i as nn,n as rn,r as an,t as on}from"./render-strategy-Bd8YrA2W.js";import{a as sn,i as cn,n as ln,o as un,r as dn,t as er}from"./collapsible-content-DLSAaFs9.js";var tr,w;function T(){return(T=t((()=>{it(),[tr,w]=ot({name:`AccordionContext`,hookName:`useAccordionContext`,providerName:`<AccordionProvider />`})})))()}var nr;function rr(){return(rr=t((()=>{T(),nr=e=>e.children(w())})))()}var ir,ar;function E(){return(E=t((()=>{it(),[ir,ar]=ot({name:`AccordionItemContext`,hookName:`useAccordionItemContext`,providerName:`<AccordionItemProvider />`})})))()}var or,D;function O(){return(O=t((()=>{it(),[or,D]=ot({name:`AccordionItemPropsContext`,hookName:`useAccordionItemPropsContext`,providerName:`<AccordionItemPropsProvider />`})})))()}var sr,k,cr,lr;function ur(){return(ur=t((()=>{d(),sr=r(),te(),rn(),T(),E(),O(),cn(),k=n(),cr=x(),lr=sr.forwardRef((e,t)=>{let[n,r]=cr(e,[`value`,`disabled`]),i=w(),a=nn(),o=p(i.getItemProps(n),r),s=i.getItemState(n),c=i.getItemContentProps(n);return k.jsx(or,{value:n,children:k.jsx(ir,{value:s,children:k.jsx(dn,{ref:t,open:s.expanded,ids:{content:c.id},...a,...o})})})}),lr.displayName=`AccordionItem`})))()}var dr,ei,ti,ni;function ri(){return(ri=t((()=>{d(),dr=r(),te(),T(),O(),ln(),ei=n(),ti=x(),ni=dr.forwardRef((e,t)=>{let n=w(),r=D(),[,i]=ti(n.getItemContentProps(r),[`hidden`,`data-state`]),a=p(i,e);return ei.jsx(er,{ref:t,...a})}),ni.displayName=`AccordionItemContent`})))()}var ii;function ai(){return(ai=t((()=>{E(),ii=e=>e.children(ar())})))()}var oi,si,ci;function li(){return(li=t((()=>{d(),oi=r(),b(),T(),O(),si=n(),ci=oi.forwardRef((e,t)=>{let n=w(),r=D(),i=p(n.getItemIndicatorProps(r),e);return si.jsx(S.div,{...i,ref:t})}),ci.displayName=`AccordionItemIndicator`})))()}var ui,di,ea;function ta(){return(ta=t((()=>{d(),ui=r(),sn(),b(),T(),O(),di=n(),ea=ui.forwardRef((e,t)=>{let n=w(),r=D(),i=un(),a=n.getItemTriggerProps(r),o=p({...a,"aria-controls":i.isUnmounted?void 0:a[`aria-controls`]},e);return di.jsx(S.button,{...o,ref:t})}),ea.displayName=`AccordionItemTrigger`})))()}var na,A;function ra(){return(ra=t((()=>{ue(),na=y(`accordion`).parts(`root`,`item`,`itemTrigger`,`itemContent`,`itemIndicator`),A=na.build()})))()}var j,ia,M,N,aa,P,oa,sa,ca,la;function ua(){return(ua=t((()=>{at(),tn(),ae(),j=e=>e.ids?.root??`accordion:${e.id}`,ia=(e,t)=>e.ids?.item?.(t)??`accordion:${e.id}:item:${t}`,M=(e,t)=>e.ids?.itemContent?.(t)??`accordion:${e.id}:content:${t}`,N=(e,t)=>e.ids?.itemTrigger?.(t)??`accordion:${e.id}:trigger:${t}`,aa=e=>e.getById(j(e)),P=e=>{let t=`[data-controls]${lt(j(e))}:not([disabled])`;return dt(aa(e),t)},oa=e=>et(P(e)),sa=e=>re(P(e)),ca=(e,t)=>ut(P(e),N(e,t)),la=(e,t)=>en(P(e),N(e,t))})))()}function da(e,t){let{send:n,context:r,prop:i,scope:a,computed:o}=e,s=r.get(`focusedValue`),c=r.get(`value`),l=i(`multiple`);function u(e){return{expanded:c.includes(e.value),focused:s===e.value,disabled:!!(e.disabled??i(`disabled`))}}return{focusedValue:s,value:c,setValue:function(e){let t=e;!l&&t.length>1&&(t=[t[0]]),n({type:`VALUE.SET`,value:t})},getItemState:u,getRootProps(){return t.element({...A.root.attrs,dir:i(`dir`),id:j(a),"data-orientation":i(`orientation`)})},getItemProps(e){let n=u(e);return t.element({...A.item.attrs,dir:i(`dir`),id:ia(a,e.value),"data-state":n.expanded?`open`:`closed`,"data-focus":C(n.focused),"data-disabled":C(n.disabled),"data-orientation":i(`orientation`)})},getItemContentProps(e){let n=u(e);return t.element({...A.itemContent.attrs,dir:i(`dir`),role:`region`,id:M(a,e.value),"aria-labelledby":N(a,e.value),hidden:!n.expanded,"data-state":n.expanded?`open`:`closed`,"data-disabled":C(n.disabled),"data-focus":C(n.focused),"data-orientation":i(`orientation`)})},getItemIndicatorProps(e){let n=u(e);return t.element({...A.itemIndicator.attrs,dir:i(`dir`),"aria-hidden":!0,"data-state":n.expanded?`open`:`closed`,"data-disabled":C(n.disabled),"data-focus":C(n.focused),"data-orientation":i(`orientation`)})},getItemTriggerProps(e){let{value:r}=e,s=u(e);return t.button({...A.itemTrigger.attrs,type:`button`,dir:i(`dir`),id:N(a,r),"aria-controls":M(a,r),"data-controls":M(a,r),"aria-expanded":s.expanded,disabled:s.disabled,"data-orientation":i(`orientation`),"data-state":s.expanded?`open`:`closed`,"data-focus":C(s.focused),"data-ownedby":j(a),onFocus(){s.disabled||n({type:`TRIGGER.FOCUS`,value:r})},onBlur(){s.disabled||n({type:`TRIGGER.BLUR`})},onClick(e){s.disabled||(h()&&e.currentTarget.focus(),n({type:`TRIGGER.CLICK`,value:r}))},onKeyDown(e){if(e.defaultPrevented||s.disabled)return;let t={ArrowDown(){o(`isHorizontal`)||n({type:`GOTO.NEXT`,value:r})},ArrowUp(){o(`isHorizontal`)||n({type:`GOTO.PREV`,value:r})},ArrowRight(){o(`isHorizontal`)&&n({type:`GOTO.NEXT`,value:r})},ArrowLeft(){o(`isHorizontal`)&&n({type:`GOTO.PREV`,value:r})},Home(){n({type:`GOTO.FIRST`,value:r})},End(){n({type:`GOTO.LAST`,value:r})}}[rt(e,{dir:i(`dir`),orientation:i(`orientation`)})];t&&(t(e),e.preventDefault())}})}}}function eo(){return(eo=t((()=>{at(),u(),m(),ra(),ua()})))()}var to,no,ro;function io(){return(io=t((()=>{g(),ae(),ua(),{and:to,not:no}=_(),ro=f({props({props:e}){return{collapsible:!1,multiple:!1,orientation:`vertical`,defaultValue:[],...e}},initialState(){return`idle`},context({prop:e,bindable:t}){return{focusedValue:t(()=>({defaultValue:null,sync:!0,onChange(t){e(`onFocusChange`)?.({value:t})}})),value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),onChange(t){e(`onValueChange`)?.({value:t})}}))}},computed:{isHorizontal:({prop:e})=>e(`orientation`)===`horizontal`},on:{"VALUE.SET":{actions:[`setValue`]}},states:{idle:{on:{"TRIGGER.FOCUS":{target:`focused`,actions:[`setFocusedValue`]}}},focused:{on:{"GOTO.NEXT":{actions:[`focusNextTrigger`]},"GOTO.PREV":{actions:[`focusPrevTrigger`]},"TRIGGER.CLICK":[{guard:to(`isExpanded`,`canToggle`),actions:[`collapse`]},{guard:no(`isExpanded`),actions:[`expand`]}],"GOTO.FIRST":{actions:[`focusFirstTrigger`]},"GOTO.LAST":{actions:[`focusLastTrigger`]},"TRIGGER.BLUR":{target:`idle`,actions:[`clearFocusedValue`]}}}},implementations:{guards:{canToggle:({prop:e})=>!!e(`collapsible`)||!!e(`multiple`),isExpanded:({context:e,event:t})=>e.get(`value`).includes(t.value)},actions:{collapse({context:e,prop:t,event:n}){let r=t(`multiple`)?ee(e.get(`value`),n.value):[];e.set(`value`,r)},expand({context:e,prop:t,event:n}){let r=t(`multiple`)?se(e.get(`value`),n.value):[n.value];e.set(`value`,r)},focusFirstTrigger({scope:e}){oa(e)?.focus()},focusLastTrigger({scope:e}){sa(e)?.focus()},focusNextTrigger({context:e,scope:t}){let n=e.get(`focusedValue`);n&&ca(t,n)?.focus()},focusPrevTrigger({context:e,scope:t}){let n=e.get(`focusedValue`);n&&la(t,n)?.focus()},setFocusedValue({context:e,event:t}){e.set(`focusedValue`,t.value)},clearFocusedValue({context:e}){e.set(`focusedValue`,null)},setValue({context:e,event:t}){e.set(`value`,t.value)},coarseValue({context:e,prop:t}){!t(`multiple`)&&e.get(`value`).length>1&&(v(`The value of accordion should be a single value when multiple is false.`),e.set(`value`,[e.get(`value`)[0]]))}}}})})))()}var ao,oo;function so(){return(so=t((()=>{io(),eo(),de(),ie(),ao=r(),ct(),tt(),oo=e=>{let t=ao.useId(),{getRootNode:n}=st(),{dir:r}=oe(),i={id:t,dir:r,getRootNode:n,...e};return da(ne(ro,i),ce)}})))()}var co,F,lo,uo;function es(){return(es=t((()=>{d(),co=r(),te(),rn(),b(),so(),T(),F=n(),lo=x(),uo=co.forwardRef((e,t)=>{let[n,r]=an(e),[i,a]=lo(r,[`collapsible`,`defaultValue`,`disabled`,`id`,`ids`,`multiple`,`onFocusChange`,`onValueChange`,`orientation`,`value`]),o=oo(i),s=p(o.getRootProps(),a);return F.jsx(tr,{value:o,children:F.jsx(on,{value:n,children:F.jsx(S.div,{...s,ref:t})})})}),uo.displayName=`AccordionRoot`})))()}var ts,I,ns,rs;function is(){return(is=t((()=>{d(),ts=r(),te(),rn(),b(),T(),I=n(),ns=x(),rs=ts.forwardRef((e,t)=>{let[n,r]=an(e),[{value:i},a]=ns(r,[`value`]),o=p(i.getRootProps(),a);return I.jsx(tr,{value:i,children:I.jsx(on,{value:n,children:I.jsx(S.div,{...o,ref:t})})})}),rs.displayName=`AccordionRootProvider`})))()}var L;function as(){return(as=t((()=>{le(),rr(),ur(),ri(),ai(),li(),ta(),es(),is(),L=nt({Context:()=>nr,Item:()=>lr,ItemContent:()=>ni,ItemContext:()=>ii,ItemIndicator:()=>ci,ItemTrigger:()=>ea,Root:()=>uo,RootProvider:()=>rs})})))()}var os,ss,cs,ls,us,ds,ec,tc,nc,R;function rc(){return(rc=t((()=>{os=`_root_8jf5h_5`,ss=`_item_8jf5h_12`,cs=`_header_8jf5h_18`,ls=`_title_8jf5h_47`,us=`_endAdornment_8jf5h_62`,ds=`_chevron_8jf5h_81`,ec=`_content_8jf5h_93`,tc=`_expand_8jf5h_147`,nc=`_collapse_8jf5h_147`,R={root:os,item:ss,header:cs,title:ls,endAdornment:us,chevron:ds,content:ec,expand:tc,collapse:nc}})))()}var z,B,V,H,ic,ac,oc,sc,cc;function lc(){return(lc=t((()=>{z=i(),as(),E(),B=e(a(),1),s(),rc(),V=n(),H=e=>{let t=z.c(26),n,r,i,a,o,s,c,l,u,d;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10]):({ref:o,className:r,style:c,children:n,value:d,defaultValue:i,multiple:l,disabled:u,onValueChange:a,...s}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o,t[6]=s,t[7]=c,t[8]=l,t[9]=u,t[10]=d);let f=l===void 0||l,p=u!==void 0&&u,m,h,g;return t[11]===r?m=t[12]:(m=(0,B.default)(R.root,r),t[11]=r,t[12]=m),t[13]===a?h=t[14]:(h=e=>a?.(e.value),t[13]=a,t[14]=h),t[15]!==n||t[16]!==i||t[17]!==p||t[18]!==f||t[19]!==o||t[20]!==s||t[21]!==c||t[22]!==m||t[23]!==h||t[24]!==d?(g=V.jsx(L.Root,{...s,ref:o,className:m,style:c,value:d,defaultValue:i,multiple:f,disabled:p,collapsible:!0,lazyMount:!0,unmountOnExit:!0,onValueChange:h,children:n}),t[15]=n,t[16]=i,t[17]=p,t[18]=f,t[19]=o,t[20]=s,t[21]=c,t[22]=m,t[23]=h,t[24]=d,t[25]=g):g=t[25],g},ic=e=>{let t=z.c(18),n,r,i,a,o,s,c,l,u;return t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5],s=t[6],c=t[7]):({ref:a,className:r,style:s,children:n,value:c,disabled:i,...o}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o,t[6]=s,t[7]=c),t[8]===r?l=t[9]:(l=(0,B.default)(R.item,r),t[8]=r,t[9]=l),t[10]!==n||t[11]!==i||t[12]!==a||t[13]!==o||t[14]!==s||t[15]!==l||t[16]!==c?(u=V.jsx(L.Item,{...o,ref:a,className:l,style:s,value:c,disabled:i,children:n}),t[10]=n,t[11]=i,t[12]=a,t[13]=o,t[14]=s,t[15]=l,t[16]=c,t[17]=u):u=t[17],u},ac={ArrowDown:(e,t)=>(e+1)%t,ArrowUp:(e,t)=>(e-1+t)%t,Home:()=>0,End:(e,t)=>t-1},oc=e=>{let t=ac[e.key],n=e.currentTarget,r=n.dataset.ownedby;if(!t||!r)return;e.preventDefault();let i=Array.from(n.ownerDocument.querySelectorAll(`[data-controls][data-ownedby="${CSS.escape(r)}"]`));i[t(i.indexOf(n),i.length)]?.focus()},sc=e=>{let t=z.c(28),n,r,i,a,s,c,l;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],s=t[5],c=t[6],l=t[7]):({ref:s,className:r,style:l,children:n,endAdornment:i,onKeyDown:a,...c}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=s,t[6]=c,t[7]=l);let{disabled:u}=ar(),d;t[8]!==u||t[9]!==a?(d=e=>{a?.(e),u&&!e.defaultPrevented&&oc(e)},t[8]=u,t[9]=a,t[10]=d):d=t[10];let f=d,p;t[11]===r?p=t[12]:(p=(0,B.default)(R.header,r),t[11]=r,t[12]=p);let m=u||void 0,h=u?``:void 0,g,_,v,y;return t[13]===n?g=t[14]:(g=V.jsx(`span`,{className:R.title,children:n}),t[13]=n,t[14]=g),t[15]===i?_=t[16]:(_=i&&V.jsx(`span`,{className:R.endAdornment,children:i}),t[15]=i,t[16]=_),t[17]===Symbol.for(`react.memo_cache_sentinel`)?(v=V.jsx(o,{className:R.chevron,icon:`keyboard_arrow_right`,size:`small`,"aria-hidden":`true`}),t[17]=v):v=t[17],t[18]!==f||t[19]!==s||t[20]!==c||t[21]!==l||t[22]!==p||t[23]!==m||t[24]!==h||t[25]!==g||t[26]!==_?(y=V.jsxs(L.ItemTrigger,{...c,ref:s,className:p,style:l,disabled:!1,"aria-disabled":m,"data-disabled":h,onKeyDown:f,children:[g,_,v]}),t[18]=f,t[19]=s,t[20]=c,t[21]=l,t[22]=p,t[23]=m,t[24]=h,t[25]=g,t[26]=_,t[27]=y):y=t[27],y},cc=e=>{let t=z.c(14),n,r,i,a,o,s,c;return t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5]):({ref:i,className:r,style:o,children:n,...a}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o),t[6]===r?s=t[7]:(s=(0,B.default)(R.content,r),t[6]=r,t[7]=s),t[8]!==n||t[9]!==i||t[10]!==a||t[11]!==o||t[12]!==s?(c=V.jsx(L.ItemContent,{...a,ref:i,className:s,style:o,children:n}),t[8]=n,t[9]=i,t[10]=a,t[11]=o,t[12]=s,t[13]=c):c=t[13],c},H.displayName=`DsAccordion`,ic.displayName=`DsAccordion.Item`,sc.displayName=`DsAccordion.Trigger`,cc.displayName=`DsAccordion.Content`,H.Item=ic,H.Trigger=sc,H.Content=cc,ic.__docgenInfo={description:"One section of a `DsAccordion`: a header and the content it shows or hides.",methods:[],displayName:`DsAccordion.Item`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:"A `DsAccordion.Trigger` followed by a `DsAccordion.Content`."},value:{required:!0,tsType:{name:`string`},description:"Identifies the item in `value` and `defaultValue` of `DsAccordion`. Must be unique within the accordion."},disabled:{required:!1,tsType:{name:`boolean`},description:"Keeps the item in its current state: the header stays focusable but cannot be toggled.\nWhen not set, the item follows `disabled` of `DsAccordion`."}},composes:[`HTMLAttributes`]},sc.__docgenInfo={description:"Header row of a `DsAccordion.Item`. Opens and closes the item's content.",methods:[],displayName:`DsAccordion.Trigger`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLButtonElement`}],raw:`Ref<HTMLButtonElement>`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:`Header content. Kept on one line and truncated with an ellipsis. Must not contain interactive elements.`},endAdornment:{required:!1,tsType:{name:`ReactNode`},description:`Status or short meta shown before the chevron, such as an icon or a version label. Must not contain interactive elements.`}},composes:[`Omit`]},cc.__docgenInfo={description:"Content of a `DsAccordion.Item`, shown while the item is open.",methods:[],displayName:`DsAccordion.Content`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:`Content shown under the header while the item is open. It is not rendered while the item is closed.`}},composes:[`Omit`]},H.__docgenInfo={description:"@summary A list of header rows that each show or hide the content below them\n\nUse it to reveal secondary content on demand, or to group related items\nunder titled rows. Compose it from `DsAccordion.Item`, `DsAccordion.Trigger`\nand `DsAccordion.Content`. Items open independently unless `multiple` is\n`false`, and an accordion placed in the content of an item is nested under it.",methods:[{name:`Item`,docblock:null,modifiers:[`static`],params:[{name:`{
	ref,
	className,
	style,
	children,
	value,
	disabled,
	...rest
}: DsAccordionItemProps`,optional:!1,type:{name:`DsAccordionItemProps`,alias:`DsAccordionItemProps`}}],returns:null},{name:`Trigger`,docblock:null,modifiers:[`static`],params:[{name:`{
	ref,
	className,
	style,
	children,
	endAdornment,
	onKeyDown,
	...rest
}: DsAccordionTriggerProps`,optional:!1,type:{name:`DsAccordionTriggerProps`,alias:`DsAccordionTriggerProps`}}],returns:null},{name:`Content`,docblock:null,modifiers:[`static`],params:[{name:`{ ref, className, style, children, ...rest }: DsAccordionContentProps`,optional:!1,type:{name:`DsAccordionContentProps`,alias:`DsAccordionContentProps`}}],returns:null}],displayName:`DsAccordion`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:"`DsAccordion.Item` elements."},value:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:"Values of the open items (controlled). Pair with `onValueChange`."},defaultValue:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Values of the items that are open on first render (uncontrolled).`},multiple:{required:!1,tsType:{name:`boolean`},description:"Lets several items be open at once. Set to `false` so that opening an item closes the one that was open.\n@default true",defaultValue:{value:`true`,computed:!1}},disabled:{required:!1,tsType:{name:`boolean`},description:`Keeps every item in its current state: the headers cannot be toggled.
@default false`,defaultValue:{value:`false`,computed:!1}},onValueChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`value`}],return:{name:`void`}}},description:`Called with the values of the open items when the user opens or closes an item.`}},composes:[`Omit`]}})))()}function uc(){return(uc=t((()=>{lc()})))()}var dc,el;function tl(){return(tl=t((()=>{dc=`_wrapper_1a60o_1`,el={wrapper:dc}})))()}var nl,U,rl,W,G,K,q,J,Y,X,Z,Q,$,il;function al(){return(al=t((()=>{nl=r(),c(),s(),uc(),tl(),U=n(),rl={title:`Components/Accordion`,component:H,subcomponents:{"DsAccordion.Item":H.Item,"DsAccordion.Trigger":H.Trigger,"DsAccordion.Content":H.Content},parameters:{layout:`centered`},decorators:[e=>U.jsx(`div`,{className:el.wrapper,children:U.jsx(e,{})})],argTypes:{children:{control:!1,description:"`DsAccordion.Item` elements"},value:{control:`object`,description:`Values of the open items (controlled)`},defaultValue:{control:`object`,description:`Values of the items that are open on first render (uncontrolled)`},multiple:{control:`boolean`,description:`Lets several items be open at once`},disabled:{control:`boolean`,description:`Keeps every item in its current state`},onValueChange:{description:`Called with the values of the open items when the user opens or closes an item`},className:{table:{disable:!0},control:!1},style:{table:{disable:!0},control:!1},ref:{table:{disable:!0},control:!1}}},W={render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})},G={args:{defaultValue:[`resource-manager`]},render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})},K={render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{endAdornment:U.jsxs(U.Fragment,{children:[U.jsx(o,{icon:`deployed_code`,size:`small`,"aria-hidden":`true`}),`1.0.4`]}),children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})},q={render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{endAdornment:`1.0.4`,children:`Resource manager for the services that run on the primary and the standby cluster`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})},J={render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`resource-manager`,disabled:!0,children:[U.jsx(H.Trigger,{children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})},Y={args:{defaultValue:[`resource-manager`]},render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`resource-manager`,disabled:!0,children:[U.jsx(H.Trigger,{children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})},X={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=nl.useState([]);return U.jsxs(U.Fragment,{children:[U.jsx(l,{variant:`secondary`,size:`small`,onClick:()=>t([`resource-manager`]),children:`Show resource manager`}),U.jsx(H,{value:e,onValueChange:t,children:U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]})})]})}},Z={args:{defaultValue:[`resource-manager`]},render:e=>U.jsxs(H,{...e,children:[U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{endAdornment:`1.0.4`,children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]}),U.jsxs(H.Item,{value:`scheduler`,children:[U.jsx(H.Trigger,{endAdornment:`2.3.0`,children:`Scheduler`}),U.jsx(H.Content,{children:`Decides when and where each job runs.`})]}),U.jsxs(H.Item,{value:`telemetry-collector`,children:[U.jsx(H.Trigger,{endAdornment:`0.9.1`,children:`Telemetry collector`}),U.jsx(H.Content,{children:`Gathers metrics and logs from every node.`})]})]})},Q={args:{multiple:!1,defaultValue:[`resource-manager`]},render:e=>U.jsxs(H,{...e,children:[U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{endAdornment:`1.0.4`,children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]}),U.jsxs(H.Item,{value:`scheduler`,children:[U.jsx(H.Trigger,{endAdornment:`2.3.0`,children:`Scheduler`}),U.jsx(H.Content,{children:`Decides when and where each job runs.`})]}),U.jsxs(H.Item,{value:`telemetry-collector`,children:[U.jsx(H.Trigger,{endAdornment:`0.9.1`,children:`Telemetry collector`}),U.jsx(H.Content,{children:`Gathers metrics and logs from every node.`})]})]})},$={args:{defaultValue:[`packages`]},render:e=>U.jsx(H,{...e,children:U.jsxs(H.Item,{value:`packages`,children:[U.jsx(H.Trigger,{children:`Packages`}),U.jsx(H.Content,{children:U.jsxs(H,{defaultValue:[`resource-manager`],children:[U.jsxs(H.Item,{value:`resource-manager`,children:[U.jsx(H.Trigger,{endAdornment:`1.0.4`,children:`Resource manager`}),U.jsx(H.Content,{children:`Allocates compute, memory and storage to the services that run on the cluster.`})]}),U.jsxs(H.Item,{value:`scheduler`,children:[U.jsx(H.Trigger,{endAdornment:`2.3.0`,children:`Scheduler`}),U.jsx(H.Content,{children:`Decides when and where each job runs.`})]})]})})]})})},il=[`Default`,`DefaultOpen`,`WithEndAdornment`,`LongTitle`,`Disabled`,`DisabledOpen`,`Controlled`,`Stacked`,`SingleOpen`,`Nested`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager">
                <DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: ['resource-manager']
  },
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager">
                <DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...G.parameters?.docs?.source},description:{story:"List an item in `defaultValue` to start it open, when its content is what\nmost users come for and collapsing it is the exception.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager">
                <DsAccordion.Trigger endAdornment={<>
                            <DsIcon icon="deployed_code" size="small" aria-hidden="true" />
                            1.0.4
                        </>}>
                    Resource manager
                </DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...K.parameters?.docs?.source},description:{story:`Show a status icon or a short label, such as a version, before the chevron.
The adornment is part of the header button, so keep it free of actions.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager">
                <DsAccordion.Trigger endAdornment="1.0.4">
                    Resource manager for the services that run on the primary and the standby cluster
                </DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...q.parameters?.docs?.source},description:{story:`A long title stays on one line and ends with an ellipsis, so the header keeps its height.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager" disabled>
                <DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...J.parameters?.docs?.source},description:{story:"Disable an item for a section that exists but cannot be opened right now.\nIts header stays focusable, so keyboard and screen reader users can still find it.\nSet `disabled` on `DsAccordion` to disable every item.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: ['resource-manager']
  },
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager" disabled>
                <DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...Y.parameters?.docs?.source},description:{story:`A disabled item that is open keeps its content visible and cannot be closed.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [value, setValue] = useState<string[]>([]);
    return <>
                <DsButtonV3 variant="secondary" size="small" onClick={() => setValue(['resource-manager'])}>
                    Show resource manager
                </DsButtonV3>
                <DsAccordion value={value} onValueChange={setValue}>
                    <DsAccordion.Item value="resource-manager">
                        <DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
                        <DsAccordion.Content>
                            Allocates compute, memory and storage to the services that run on the cluster.
                        </DsAccordion.Content>
                    </DsAccordion.Item>
                </DsAccordion>
            </>;
  }
}`,...X.parameters?.docs?.source},description:{story:"Control the open items with `value` and `onValueChange` when something else\non the page needs to know them, or needs to open an item.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: ['resource-manager']
  },
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager">
                <DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
            <DsAccordion.Item value="scheduler">
                <DsAccordion.Trigger endAdornment="2.3.0">Scheduler</DsAccordion.Trigger>
                <DsAccordion.Content>Decides when and where each job runs.</DsAccordion.Content>
            </DsAccordion.Item>
            <DsAccordion.Item value="telemetry-collector">
                <DsAccordion.Trigger endAdornment="0.9.1">Telemetry collector</DsAccordion.Trigger>
                <DsAccordion.Content>Gathers metrics and logs from every node.</DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...Z.parameters?.docs?.source},description:{story:`Add several items to build a list of sections. Each one opens and closes on
its own, so opening a section does not close the others. Arrow Up, Arrow
Down, Home and End move focus between the headers.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: false,
    defaultValue: ['resource-manager']
  },
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="resource-manager">
                <DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
                <DsAccordion.Content>
                    Allocates compute, memory and storage to the services that run on the cluster.
                </DsAccordion.Content>
            </DsAccordion.Item>
            <DsAccordion.Item value="scheduler">
                <DsAccordion.Trigger endAdornment="2.3.0">Scheduler</DsAccordion.Trigger>
                <DsAccordion.Content>Decides when and where each job runs.</DsAccordion.Content>
            </DsAccordion.Item>
            <DsAccordion.Item value="telemetry-collector">
                <DsAccordion.Trigger endAdornment="0.9.1">Telemetry collector</DsAccordion.Trigger>
                <DsAccordion.Content>Gathers metrics and logs from every node.</DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...Q.parameters?.docs?.source},description:{story:"Set `multiple` to `false` when the sections compete for the same space, so\nthat opening one closes the one that was open.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: ['packages']
  },
  render: args => <DsAccordion {...args}>
            <DsAccordion.Item value="packages">
                <DsAccordion.Trigger>Packages</DsAccordion.Trigger>
                <DsAccordion.Content>
                    <DsAccordion defaultValue={['resource-manager']}>
                        <DsAccordion.Item value="resource-manager">
                            <DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
                            <DsAccordion.Content>
                                Allocates compute, memory and storage to the services that run on the cluster.
                            </DsAccordion.Content>
                        </DsAccordion.Item>
                        <DsAccordion.Item value="scheduler">
                            <DsAccordion.Trigger endAdornment="2.3.0">Scheduler</DsAccordion.Trigger>
                            <DsAccordion.Content>Decides when and where each job runs.</DsAccordion.Content>
                        </DsAccordion.Item>
                    </DsAccordion>
                </DsAccordion.Content>
            </DsAccordion.Item>
        </DsAccordion>
}`,...$.parameters?.docs?.source},description:{story:`Place an accordion in the content of an item to show a second level. The
nested accordion is indented under its parent.`,...$.parameters?.docs?.description}}}})))()}al();export{X as Controlled,W as Default,G as DefaultOpen,J as Disabled,Y as DisabledOpen,q as LongTitle,$ as Nested,Q as SingleOpen,Z as Stacked,K as WithEndAdornment,il as __namedExportsOrder,rl as default};