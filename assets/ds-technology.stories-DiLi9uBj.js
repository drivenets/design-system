import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ixd5UdKN.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-typography-GyJ4ifyQ.js";import{t as a}from"./ds-tag-C_CozDMU.js";import{t as o}from"./ds-tag-BdsA6Zay.js";import{n as s,t as c}from"./ds-technology-DskMdnGq.js";var l,u;function d(){return(d=e((()=>{l=[`och`,`odu`,`oms`,`ots`,`fbb-gpon`,`fbb-pon-access`,`fbb-pon-network`,`carrier-ethernet-customer`,`carrier-ethernet-infra`,`network-management`],u=[`deployed`,`planned`,`designed`]})))()}var f,p,m,h,g;function _(){return(_=e((()=>{f=`_canvas_1ae4f_1`,p=`_legendSample_1ae4f_10`,m=`_matrix_1ae4f_15`,h=`_matrixRow_1ae4f_22`,g={canvas:f,legendSample:p,matrix:m,matrixRow:h}})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{v=n(),d(),c(),o(),i(),_(),y=t(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Technology`,component:s,parameters:{layout:`centered`},argTypes:{type:{control:`select`,options:l},stage:{control:`select`,options:u},path:{control:`text`},selected:{control:`boolean`},"aria-label":{control:`text`},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},onClick:{table:{disable:!0}}}},S={args:{type:`och`}},C={args:{type:`oms`,stage:`planned`}},w={args:{type:`fbb-gpon`,stage:`designed`}},T={args:{type:`ots`,selected:!0,"aria-label":`OTS link Haifa North to Tel Aviv`}},E={args:{type:`carrier-ethernet-customer`,"aria-label":`Carrier Ethernet service Haifa North to Tel Aviv`,onClick:b()}},D={render:e=>(0,y.jsx)(a,{label:`ODU`,slots:{icon:(0,y.jsx)(s,{...e,className:g.legendSample})}}),args:{type:`odu`}},O={render:e=>(0,y.jsx)(`svg`,{className:g.canvas,children:(0,y.jsx)(s,{...e})}),args:{type:`fbb-pon-network`,path:`M24 136 C120 16 216 16 336 96`,"aria-label":`PON network link, site A to site B`}},k={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)(`och`),n=[{id:`och`,type:`och`,label:`OCH service, site A to site B`,path:`M24 136 C120 16 216 16 336 40`},{id:`odu`,type:`odu`,label:`ODU service, site A to site C`,path:`M24 136 C140 150 240 60 336 136`},{id:`oms`,type:`oms`,label:`OMS link, site D to site C`,path:`M24 24 C120 120 240 150 336 136`}].sort((t,n)=>Number(t.id===e)-Number(n.id===e));return(0,y.jsx)(`svg`,{className:g.canvas,children:n.map(n=>(0,y.jsx)(s,{type:n.type,path:n.path,selected:n.id===e,"aria-label":n.label,onClick:()=>t(n.id===e?null:n.id)},n.id))})}},A={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>(0,y.jsx)(`div`,{className:g.matrix,children:l.map(e=>(0,y.jsxs)(`div`,{className:g.matrixRow,children:[(0,y.jsx)(r,{variant:`body-xs-reg`,children:e}),u.map(t=>(0,y.jsx)(s,{type:e,stage:t},t)),u.map(t=>(0,y.jsx)(s,{type:e,stage:t,selected:!0},t)),(0,y.jsx)(s,{type:e,"aria-label":`${e} clickable`,onClick:()=>void 0})]},e))})},j=[`Default`,`Planned`,`Designed`,`Selected`,`Clickable`,`InLegend`,`CustomPath`,`Selectable`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'och'
  }
}`,...S.parameters?.docs?.source},description:{story:"The sample curve of one technology, for legends and filters. The color is fixed per `type`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'oms',
    stage: 'planned'
  }
}`,...C.parameters?.docs?.source},description:{story:`A dotted line marks a path that is planned but not deployed yet.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'fbb-gpon',
    stage: 'designed'
  }
}`,...w.parameters?.docs?.source},description:{story:`A dashed line marks a path that is still being designed.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'ots',
    selected: true,
    'aria-label': 'OTS link Haifa North to Tel Aviv'
  }
}`,...T.parameters?.docs?.source},description:{story:`The selected line is thicker and sits on a light halo, so it stands out from the lines around it.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'carrier-ethernet-customer',
    'aria-label': 'Carrier Ethernet service Haifa North to Tel Aviv',
    onClick: fn()
  }
}`,...E.parameters?.docs?.source},description:{story:"With `onClick` the line is a button: hover or focus it to see the feedback, activate it with a click,\nEnter or Space. Give it an `aria-label` that identifies the path.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <DsTag label="ODU" slots={{
    icon: <DsTechnology {...args} className={styles.legendSample} />
  }} />,
  args: {
    type: 'odu'
  }
}`,...D.parameters?.docs?.source},description:{story:`Give the sample curve a size to fit it next to a label; the line keeps its thickness.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <svg className={styles.canvas}>
            <DsTechnology {...args} />
        </svg>,
  args: {
    type: 'fbb-pon-network',
    path: 'M24 136 C120 16 216 16 336 96',
    'aria-label': 'PON network link, site A to site B'
  }
}`,...O.parameters?.docs?.source},description:{story:"Pass `path` to draw the line between two points. Inside a parent `<svg>` the path uses that parent's\ncoordinates, so many lines can share one canvas.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`Keep the selection in state and render the selected line last, so its halo covers the lines it
crosses.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as AllVariants,E as Clickable,O as CustomPath,S as Default,w as Designed,D as InLegend,C as Planned,k as Selectable,T as Selected,j as __namedExportsOrder,x as default};