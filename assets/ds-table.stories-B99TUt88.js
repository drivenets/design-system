import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xfREmob8.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{n as i,t as a}from"./ds-button-v3-CbC7GlDp.js";import{n as o,t as s}from"./ds-stack-DplwO2x1.js";import{a as c,n as l,t as u}from"./ds-table-CSgugU6H.js";import{n as d,o as f,s as p,t as m}from"./story-decorators-CB5hB9Rs.js";import{n as h,r as g,t as _}from"./story-data-BBj7WfKR.js";var v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),l(),o(),i(),g(),d(),p(),c(),v=t(),n(),{fn:y}=__STORYBOOK_MODULE_TEST__,b=[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:250},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:250},{accessorKey:`age`,header:`Age (years)`,cell:e=>e.getValue(),size:200},{accessorKey:`visits`,header:`Number of Visits`,cell:e=>e.getValue(),size:250},{accessorKey:`status`,header:`Relationship Status`,cell:e=>e.getValue(),size:250},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:250}],x={title:`Components/Table`,tags:[`visual`],component:u,parameters:{layout:`fullscreen`},args:{columns:_,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:y()},decorators:[m]},S={args:{data:h}},C={args:{data:h,controls:v.jsxs(s,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,width:`100%`,children:[v.jsx(a,{variant:`secondary`,size:`small`,children:`RED version V2`}),v.jsxs(s,{direction:`row`,gap:8,alignItems:`center`,children:[v.jsx(a,{variant:`secondary`,size:`small`,children:`Import RED`}),v.jsx(a,{variant:`secondary`,size:`small`,children:`Export RED`}),v.jsx(a,{size:`small`,children:`Actions`})]})]})}},w={args:{data:[]}},T={args:{data:h,bordered:!1}},E={parameters:{docs:{description:{story:`When columns are wider than the container, the body and header scroll horizontally together while only the body scrolls vertically. The scrollbars are thin and become visible on hover.`}}},decorators:[e=>v.jsx(`div`,{className:f.horizontalScrollWrapper,children:v.jsx(e,{})})],args:{data:h,columns:b}},D=[`Default`,`WithControls`,`EmptyState`,`NoBorder`,`HorizontalScroll`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData,
	},
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData,
		controls: (
			<DsStack direction="row" justifyContent="space-between" alignItems="center" width="100%">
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
		),
	},
}`,...C.parameters?.docs?.source},description:{story:`Pass arbitrary content to the pinned \`controls\` slot rendered above the header.
The consumer owns the layout; here a source selector sits on the left and action
buttons on the right. The controls bar stays fixed while the table scrolls.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		data: [],
	},
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData,
		bordered: false,
	},
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'When columns are wider than the container, the body and header scroll horizontally together while only the body scrolls vertically. The scrollbars are thin and become visible on hover.',
			},
		},
	},
	decorators: [
		(Story) => (
			<div className={styles.horizontalScrollWrapper}>
				<Story />
			</div>
		),
	],
	args: {
		data: defaultData,
		columns: horizontalScrollColumns,
	},
}`,...E.parameters?.docs?.source}}}})))()}O();export{S as Default,w as EmptyState,E as HorizontalScroll,T as NoBorder,C as WithControls,D as __namedExportsOrder,x as default};