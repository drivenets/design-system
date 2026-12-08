import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-Cj9sBYmf.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./classnames-CJSyFEpD.js";import{n as o,t as s}from"./ds-typography-4qFj7jGr.js";import{t as c}from"./ds-tag-C8GOMZgz.js";import{t as l}from"./ds-tag-Ch1DWRz0.js";var u,d;function f(){return(f=t((()=>{u=[`och`,`odu`,`oms`,`ots`,`fbb-gpon`,`fbb-pon-access`,`fbb-pon-network`,`carrier-ethernet-customer`,`carrier-ethernet-infra`,`network-management`],d=[`deployed`,`planned`,`designed`]})))()}var p;function m(){return(m=t((()=>{p=15.2})))()}var h,g,_,v,y;function b(){return(b=t((()=>{h=`_technology_1w615_1`,g=`_line_1w615_39`,_=`_halo_1w615_68`,v=`_hitArea_1w615_69`,y={technology:h,line:g,halo:_,hitArea:v}})))()}function x(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0})))}var S,C,w,T,E,D;function O(){return(O=t((()=>{S=i(),C=e(a(),1),m(),b(),w=n(),T={width:59,height:p,viewBox:`0 0 59 ${String(p)}`,preserveAspectRatio:`none`},E=(e,t)=>e?`button`:t?`img`:void 0,D=e=>{let t=(0,S.c)(33),{ref:n,type:r,stage:i,path:a,selected:o,"aria-label":s,className:c,style:l,onClick:u}=e,d=r===void 0?`och`:r,f=i===void 0?`deployed`:i,p=o!==void 0&&o,m=!!u,h=!m&&!s,g=a??`M0.25 14.7C15.25 -4.5 49.75 20.5 58.75 0.5`,_=x,v;t[0]===c?v=t[1]:(v=(0,C.default)(y.technology,c),t[0]=c,t[1]=v);let b=a===void 0&&T,D=p||void 0,O=m||void 0,k=!!s,A;t[2]!==m||t[3]!==k?(A=E(m,k),t[2]=m,t[3]=k,t[4]=A):A=t[4];let j=m?0:void 0,M=m?void 0:`false`,N=h||void 0,P=p&&!h?!0:void 0,F=m?_:void 0,I;t[5]!==g||t[6]!==p?(I=p&&(0,w.jsx)(`path`,{className:y.halo,d:g}),t[5]=g,t[6]=p,t[7]=I):I=t[7];let L;t[8]===g?L=t[9]:(L=(0,w.jsx)(`path`,{className:y.line,d:g}),t[8]=g,t[9]=L);let R;t[10]!==g||t[11]!==m?(R=m&&(0,w.jsx)(`path`,{className:y.hitArea,d:g}),t[10]=g,t[11]=m,t[12]=R):R=t[12];let z;return t[13]!==s||t[14]!==u||t[15]!==n||t[16]!==f||t[17]!==l||t[18]!==j||t[19]!==M||t[20]!==N||t[21]!==P||t[22]!==F||t[23]!==I||t[24]!==L||t[25]!==R||t[26]!==v||t[27]!==b||t[28]!==D||t[29]!==O||t[30]!==A||t[31]!==d?(z=(0,w.jsxs)(`svg`,{ref:n,className:v,style:l,...b,"data-type":d,"data-stage":f,"data-selected":D,"data-interactive":O,role:A,tabIndex:j,focusable:M,"aria-label":s,"aria-hidden":N,"aria-current":P,onClick:u,onKeyDown:F,children:[I,L,R]}),t[13]=s,t[14]=u,t[15]=n,t[16]=f,t[17]=l,t[18]=j,t[19]=M,t[20]=N,t[21]=P,t[22]=F,t[23]=I,t[24]=L,t[25]=R,t[26]=v,t[27]=b,t[28]=D,t[29]=O,t[30]=A,t[31]=d,t[32]=z):z=t[32],z},D.displayName=`DsTechnology`,D.__docgenInfo={description:"@summary Line that shows which network technology carries one service path, e.g. between two locations on a map.\n\nThe color comes from `type` and the line pattern from `stage`. Without `path` it draws a small sample\ncurve for legends and filters; resizing that sample keeps the line thickness. It renders an `<svg>`,\nso it works on its own or nested inside another `<svg>`, and lets pointer events through everywhere\nexcept on a clickable line.",methods:[],displayName:`DsTechnology`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`SVGSVGElement`}],raw:`Ref<SVGSVGElement>`},description:``},type:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof technologyTypes)[number]`},description:`Technology the path belongs to. Sets the line color, which is fixed per type.
@default 'och'`,defaultValue:{value:`'och'`,computed:!1}},stage:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof technologyStages)[number]`},description:"Lifecycle stage of the path: `deployed` is solid, `planned` is dotted, `designed` is dashed.\n@default 'deployed'",defaultValue:{value:`'deployed'`,computed:!1}},path:{required:!1,tsType:{name:`string`},description:"SVG path data (the `d` attribute) of the line, in the pixel space of the element, e.g. a curve\nbetween two locations. Size and position the element with `className` or `style`, or render it\ninside a parent `<svg>` to share that parent's coordinates. Without it, a fixed-size sample\ncurve is drawn, for legends and filters."},selected:{required:!1,tsType:{name:`boolean`},description:`Shows the selected style (thicker line on a light halo) and marks the line with \`aria-current\`.
Render the selected line after the others so it is drawn on top.
@default false`,defaultValue:{value:`false`,computed:!1}},"aria-label":{required:!1,tsType:{name:`string`},description:'Accessible name, e.g. `"OCH service Haifa North to Tel Aviv, planned"`. Required with `onClick`.\nWithout it and without `onClick`, the line is hidden from assistive technology.'},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(event: MouseEvent<SVGSVGElement>) => void`,signature:{arguments:[{type:{name:`MouseEvent`,elements:[{name:`SVGSVGElement`}],raw:`MouseEvent<SVGSVGElement>`},name:`event`}],return:{name:`void`}}},description:`Makes the line a button: it reacts to hover and focus, is reachable with Tab and is activated
with a click, Enter or Space. The clickable area is wider than the visible line.`}}}})))()}function k(){return(k=t((()=>{O()})))()}var A,j,M,N,P;function F(){return(F=t((()=>{A=`_canvas_1ae4f_1`,j=`_legendSample_1ae4f_10`,M=`_matrix_1ae4f_15`,N=`_matrixRow_1ae4f_22`,P={canvas:A,legendSample:j,matrix:M,matrixRow:N}})))()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=t((()=>{I=r(),f(),k(),l(),s(),F(),L=n(),{fn:R}=__STORYBOOK_MODULE_TEST__,z={title:`Components/Technology`,component:D,parameters:{layout:`centered`},argTypes:{type:{control:`select`,options:u},stage:{control:`select`,options:d},path:{control:`text`},selected:{control:`boolean`},"aria-label":{control:`text`},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},onClick:{table:{disable:!0}}}},B={args:{type:`och`}},V={args:{type:`oms`,stage:`planned`}},H={args:{type:`fbb-gpon`,stage:`designed`}},U={args:{type:`ots`,selected:!0,"aria-label":`OTS link Haifa North to Tel Aviv`}},W={args:{type:`carrier-ethernet-customer`,"aria-label":`Carrier Ethernet service Haifa North to Tel Aviv`,onClick:R()}},G={render:e=>(0,L.jsx)(c,{label:`ODU`,slots:{icon:(0,L.jsx)(D,{...e,className:P.legendSample})}}),args:{type:`odu`}},K={render:e=>(0,L.jsx)(`svg`,{className:P.canvas,children:(0,L.jsx)(D,{...e})}),args:{type:`fbb-pon-network`,path:`M24 136 C120 16 216 16 336 96`,"aria-label":`PON network link, site A to site B`}},q={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,I.useState)(`och`),n=[{id:`och`,type:`och`,label:`OCH service, site A to site B`,path:`M24 136 C120 16 216 16 336 40`},{id:`odu`,type:`odu`,label:`ODU service, site A to site C`,path:`M24 136 C140 150 240 60 336 136`},{id:`oms`,type:`oms`,label:`OMS link, site D to site C`,path:`M24 24 C120 120 240 150 336 136`}].sort((t,n)=>Number(t.id===e)-Number(n.id===e));return(0,L.jsx)(`svg`,{className:P.canvas,children:n.map(n=>(0,L.jsx)(D,{type:n.type,path:n.path,selected:n.id===e,"aria-label":n.label,onClick:()=>t(n.id===e?null:n.id)},n.id))})}},J={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>(0,L.jsx)(`div`,{className:P.matrix,children:u.map(e=>(0,L.jsxs)(`div`,{className:P.matrixRow,children:[(0,L.jsx)(o,{variant:`body-xs-reg`,children:e}),d.map(t=>(0,L.jsx)(D,{type:e,stage:t},t)),d.map(t=>(0,L.jsx)(D,{type:e,stage:t,selected:!0},t)),(0,L.jsx)(D,{type:e,"aria-label":`${e} clickable`,onClick:()=>void 0})]},e))})},Y=[`Default`,`Planned`,`Designed`,`Selected`,`Clickable`,`InLegend`,`CustomPath`,`Selectable`,`AllVariants`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'och'
  }
}`,...B.parameters?.docs?.source},description:{story:"The sample curve of one technology, for legends and filters. The color is fixed per `type`.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'oms',
    stage: 'planned'
  }
}`,...V.parameters?.docs?.source},description:{story:`A dotted line marks a path that is planned but not deployed yet.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'fbb-gpon',
    stage: 'designed'
  }
}`,...H.parameters?.docs?.source},description:{story:`A dashed line marks a path that is still being designed.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'ots',
    selected: true,
    'aria-label': 'OTS link Haifa North to Tel Aviv'
  }
}`,...U.parameters?.docs?.source},description:{story:`The selected line is thicker and sits on a light halo, so it stands out from the lines around it.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'carrier-ethernet-customer',
    'aria-label': 'Carrier Ethernet service Haifa North to Tel Aviv',
    onClick: fn()
  }
}`,...W.parameters?.docs?.source},description:{story:"With `onClick` the line is a button: hover or focus it to see the feedback, activate it with a click,\nEnter or Space. Give it an `aria-label` that identifies the path.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => <DsTag label="ODU" slots={{
    icon: <DsTechnology {...args} className={styles.legendSample} />
  }} />,
  args: {
    type: 'odu'
  }
}`,...G.parameters?.docs?.source},description:{story:`Give the sample curve a size to fit it next to a label; the line keeps its thickness.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => <svg className={styles.canvas}>
            <DsTechnology {...args} />
        </svg>,
  args: {
    type: 'fbb-pon-network',
    path: 'M24 136 C120 16 216 16 336 96',
    'aria-label': 'PON network link, site A to site B'
  }
}`,...K.parameters?.docs?.source},description:{story:"Pass `path` to draw the line between two points. Inside a parent `<svg>` the path uses that parent's\ncoordinates, so many lines can share one canvas.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [selectedId, setSelectedId] = useState<string | null>('och');
    const lines = [{
      id: 'och',
      type: 'och',
      label: 'OCH service, site A to site B',
      path: 'M24 136 C120 16 216 16 336 40'
    }, {
      id: 'odu',
      type: 'odu',
      label: 'ODU service, site A to site C',
      path: 'M24 136 C140 150 240 60 336 136'
    }, {
      id: 'oms',
      type: 'oms',
      label: 'OMS link, site D to site C',
      path: 'M24 24 C120 120 240 150 336 136'
    }] as const;
    const ordered = [...lines].sort((a, b) => Number(a.id === selectedId) - Number(b.id === selectedId));
    return <svg className={styles.canvas}>
                {ordered.map(line => <DsTechnology key={line.id} type={line.type} path={line.path} selected={line.id === selectedId} aria-label={line.label} onClick={() => setSelectedId(line.id === selectedId ? null : line.id)} />)}
            </svg>;
  }
}`,...q.parameters?.docs?.source},description:{story:`Keep the selection in state and render the selected line last, so its halo covers the lines it
crosses.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => <div className={styles.matrix}>
            {technologyTypes.map(type => <div key={type} className={styles.matrixRow}>
                    <DsTypography variant="body-xs-reg">{type}</DsTypography>
                    {technologyStages.map(stage => <DsTechnology key={stage} type={type} stage={stage} />)}
                    {technologyStages.map(stage => <DsTechnology key={stage} type={type} stage={stage} selected />)}
                    <DsTechnology type={type} aria-label={\`\${type} clickable\`} onClick={() => undefined} />
                </div>)}
        </div>
}`,...J.parameters?.docs?.source}}}})))()}X();export{J as AllVariants,W as Clickable,K as CustomPath,B as Default,H as Designed,G as InLegend,V as Planned,q as Selectable,U as Selected,Y as __namedExportsOrder,z as default};