import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-CsJ5a4W4.js";import{n as r,t as i}from"./classnames-CJSyFEpD.js";import{n as a,t as o}from"./ds-tooltip-ZFKHyyW-.js";import{n as s,t as c}from"./ds-typography-BSGbSQUL.js";import{n as l,t as u}from"./ds-stack-DHs-IgaY.js";import{n as d,t as f}from"./use-is-horizontally-overflowing-DvCeM4h_.js";var p,m,h,g,_,v,y;function b(){return(b=t((()=>{p=`_node_lalwc_1`,m=`_selected_lalwc_23`,h=`_overflow_lalwc_29`,g=`_pill_lalwc_36`,_=`_pillMuted_lalwc_43`,v=`_siteCode_lalwc_47`,y={node:p,selected:m,overflow:h,pill:g,pillMuted:_,siteCode:v}})))()}var x,S,C,w;function T(){return(T=t((()=>{x=r(),S=e(i(),1),f(),l(),o(),c(),b(),C=n(),w=e=>{let t=(0,x.c)(21),{ref:n,state:r,tier:i,siteCode:o,overflowLabel:c,className:l,style:f,"aria-label":p,onClick:m}=e,h=r===void 0?`default`:r,g=h===`overflow`,_=h===`selected`,v=h===`muted`,{ref:b,isOverflowing:w}=d(o),T;t[0]!==l||t[1]!==g||t[2]!==_?(T=(0,S.default)(y.node,{[y.selected]:_,[y.overflow]:g},l),t[0]=l,t[1]=g,t[2]=_,t[3]=T):T=t[3];let E=_?!0:void 0,D;t[4]!==v||t[5]!==g||t[6]!==w||t[7]!==_||t[8]!==c||t[9]!==o||t[10]!==b||t[11]!==i?(D=g?(0,C.jsx)(s,{variant:`body-sm-reg`,color:`secondary`,children:c}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(u,{direction:`row`,alignItems:`center`,justifyContent:`center`,className:(0,S.default)(y.pill,{[y.pillMuted]:v}),children:(0,C.jsx)(s,{variant:`body-xs-md`,color:v?`on-disabled`:`on-action`,children:i})}),(0,C.jsx)(`span`,{ref:b,className:y.siteCode,children:(0,C.jsx)(a,{content:w?o:void 0,children:(0,C.jsx)(s,{variant:`body-sm-bold`,color:_?`main`:`secondary`,children:o})})})]}),t[4]=v,t[5]=g,t[6]=w,t[7]=_,t[8]=c,t[9]=o,t[10]=b,t[11]=i,t[12]=D):D=t[12];let O;return t[13]!==p||t[14]!==m||t[15]!==n||t[16]!==f||t[17]!==T||t[18]!==E||t[19]!==D?(O=(0,C.jsx)(`button`,{ref:n,type:`button`,className:T,style:f,"aria-label":p,"aria-current":E,onClick:m,children:D}),t[13]=p,t[14]=m,t[15]=n,t[16]=f,t[17]=T,t[18]=E,t[19]=D,t[20]=O):O=t[20],O},w.__docgenInfo={description:``,methods:[],displayName:`DsSiteNode`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLButtonElement`}],raw:`Ref<HTMLButtonElement>`},description:``},state:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof siteNodeStates)[number]`},description:"Scope/selection state within the site hierarchy path.\n`overflow` renders a collapsed summary node (no tier/site code).",defaultValue:{value:`'default'`,computed:!1}},tier:{required:!1,tsType:{name:`string`},description:'Short tier label shown in the pill, e.g. `"T1"`. Ignored when `state="overflow"`.'},siteCode:{required:!1,tsType:{name:`string`},description:'Site identifier. Truncates with an ellipsis and reveals the full value in a\ntooltip when it overflows. Ignored when `state="overflow"`.'},overflowLabel:{required:!1,tsType:{name:`string`},description:'Summary label for the collapsed branch, e.g. `"+2 more"`. Only used when\n`state="overflow"`.'},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:`Overrides the accessible name. By default the node is named by its visible
content (tier + site code, or the overflow label); set this to give the
overflow node a more descriptive name, e.g. \`"Show 2 more sites"\`.`},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(event: MouseEvent<HTMLButtonElement>) => void`,signature:{arguments:[{type:{name:`MouseEvent`,elements:[{name:`HTMLButtonElement`}],raw:`MouseEvent<HTMLButtonElement>`},name:`event`}],return:{name:`void`}}},description:``}}}})))()}var E;function D(){return(D=t((()=>{E=[`default`,`selected`,`muted`,`overflow`]})))()}var O,k,A,j,M,N,P,F,I;function L(){return(L=t((()=>{T(),D(),l(),O=n(),k={title:`Components/SiteNode`,component:w,parameters:{layout:`centered`},argTypes:{state:{control:`select`,options:E,description:"Scope/selection state; `overflow` renders a collapsed summary node"},tier:{control:`text`,description:`Short tier label in the pill (e.g. "T1")`},siteCode:{control:`text`,description:`Site identifier; truncates with a tooltip when it overflows`},overflowLabel:{control:`text`,description:`Summary label for the collapsed branch (overflow only)`},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},onClick:{table:{disable:!0}}}},A={args:{state:`default`,tier:`T1`,siteCode:`OKCAOKLU`}},j={args:{state:`selected`,tier:`T1`,siteCode:`OKCAOKLU`}},M={args:{state:`muted`,tier:`T1`,siteCode:`OKCAOKLU`}},N={args:{state:`overflow`,overflowLabel:`+2 more`}},P={args:{state:`default`,tier:`T1`,siteCode:`OKCAOKLU-LONDON-01`}},F={tags:[`!manifest`],render:()=>(0,O.jsxs)(u,{direction:`row`,gap:`var(--standard)`,alignItems:`center`,children:[(0,O.jsx)(w,{state:`default`,tier:`T1`,siteCode:`OKCAOKLU`}),(0,O.jsx)(w,{state:`selected`,tier:`T1`,siteCode:`OKCAOKLU`}),(0,O.jsx)(w,{state:`muted`,tier:`T1`,siteCode:`OKCAOKLU`}),(0,O.jsx)(w,{state:`overflow`,overflowLabel:`+2 more`})]})},I=[`Default`,`Selected`,`Muted`,`Overflow`,`Truncated`,`AllStates`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'default',
    tier: 'T1',
    siteCode: 'OKCAOKLU'
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'selected',
    tier: 'T1',
    siteCode: 'OKCAOKLU'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'muted',
    tier: 'T1',
    siteCode: 'OKCAOKLU'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'overflow',
    overflowLabel: '+2 more'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'default',
    tier: 'T1',
    siteCode: 'OKCAOKLU-LONDON-01'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  render: () => <DsStack direction="row" gap="var(--standard)" alignItems="center">
            <DsSiteNode state="default" tier="T1" siteCode="OKCAOKLU" />
            <DsSiteNode state="selected" tier="T1" siteCode="OKCAOKLU" />
            <DsSiteNode state="muted" tier="T1" siteCode="OKCAOKLU" />
            <DsSiteNode state="overflow" overflowLabel="+2 more" />
        </DsStack>
}`,...F.parameters?.docs?.source}}}})))()}L();export{F as AllStates,A as Default,M as Muted,N as Overflow,j as Selected,P as Truncated,I as __namedExportsOrder,k as default};