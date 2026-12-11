import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C-QokMri.js";import{n,t as r}from"./ds-button-v3-B2Eal--K.js";import{n as i,t as a}from"./ds-stack-CQLg5kNX.js";import{a as o,n as s,t as c}from"./ds-table-HBSOEEf3.js";import{n as l,o as u,s as d,t as f}from"./story-decorators-C6Fulxbs.js";import{n as p,r as m,t as h}from"./story-data-DvgUgizk.js";var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{s(),i(),n(),m(),l(),d(),o(),g=t(),{fn:_}=__STORYBOOK_MODULE_TEST__,v=[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:250},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:250},{accessorKey:`age`,header:`Age (years)`,cell:e=>e.getValue(),size:200},{accessorKey:`visits`,header:`Number of Visits`,cell:e=>e.getValue(),size:250},{accessorKey:`status`,header:`Relationship Status`,cell:e=>e.getValue(),size:250},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:250}],y={title:`Components/Table`,tags:[`visual`],component:c,parameters:{layout:`fullscreen`},args:{columns:h,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:_()},decorators:[f]},b={args:{data:p}},x={args:{data:p,controls:(0,g.jsxs)(a,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,width:`100%`,children:[(0,g.jsx)(r,{variant:`secondary`,size:`small`,children:`RED version V2`}),(0,g.jsxs)(a,{direction:`row`,gap:8,alignItems:`center`,children:[(0,g.jsx)(r,{variant:`secondary`,size:`small`,children:`Import RED`}),(0,g.jsx)(r,{variant:`secondary`,size:`small`,children:`Export RED`}),(0,g.jsx)(r,{size:`small`,children:`Actions`})]})]})}},S={args:{data:[]}},C={args:{data:p,bordered:!1}},w={parameters:{docs:{description:{story:`When columns are wider than the container, the body and header scroll horizontally together while only the body scrolls vertically. The scrollbars are thin and become visible on hover.`}}},decorators:[e=>(0,g.jsx)(`div`,{className:u.horizontalScrollWrapper,children:(0,g.jsx)(e,{})})],args:{data:p,columns:v}},T=[`Default`,`WithControls`,`EmptyState`,`NoBorder`,`HorizontalScroll`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    data: defaultData
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    data: defaultData,
    controls: <DsStack direction="row" justifyContent="space-between" alignItems="center" width="100%">
                <DsButtonV3 variant="secondary" size="small">
                    RED version V2
                </DsButtonV3>
                <DsStack direction="row" gap={8} alignItems="center">
                    <DsButtonV3 variant="secondary" size="small">
                        Import RED
                    </DsButtonV3>
                    <DsButtonV3 variant="secondary" size="small">
                        Export RED
                    </DsButtonV3>
                    <DsButtonV3 size="small">Actions</DsButtonV3>
                </DsStack>
            </DsStack>
  }
}`,...x.parameters?.docs?.source},description:{story:`Pass arbitrary content to the pinned \`controls\` slot rendered above the header.
The consumer owns the layout; here a source selector sits on the left and action
buttons on the right. The controls bar stays fixed while the table scrolls.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    data: []
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    data: defaultData,
    bordered: false
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'When columns are wider than the container, the body and header scroll horizontally together while only the body scrolls vertically. The scrollbars are thin and become visible on hover.'
      }
    }
  },
  decorators: [Story => <div className={styles.horizontalScrollWrapper}>
                <Story />
            </div>],
  args: {
    data: defaultData,
    columns: horizontalScrollColumns
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{b as Default,S as EmptyState,w as HorizontalScroll,C as NoBorder,x as WithControls,T as __namedExportsOrder,y as default};