import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as g}from"./iframe-Dv8CcsZY.js";import{n as e,t}from"./runtime-CYU-3j_U.js";import{n as i,t as c}from"./ds-button-v3-BC-rrvop.js";import{n as f,t as p}from"./ds-stack-BtOn75Xk.js";import{a,n as l,t as u}from"./ds-table-BZWP5-5G.js";import{n as d,o,s,t as m}from"./story-decorators-CNCiEpBl.js";import{n as h,r,t as _}from"./story-data-CDfQr_Yr.js";var v,y,b,x,S,C,w,T,E,D;function O(){return(O=n((()=>{t(),l(),f(),i(),r(),d(),s(),a(),v=g(),e(),{fn:y}=__STORYBOOK_MODULE_TEST__,b=[{accessorKey:`firstName`,header:`First Name`,cell:n=>n.getValue(),size:250},{accessorKey:`lastName`,header:`Last Name`,cell:n=>n.getValue(),size:250},{accessorKey:`age`,header:`Age (years)`,cell:n=>n.getValue(),size:200},{accessorKey:`visits`,header:`Number of Visits`,cell:n=>n.getValue(),size:250},{accessorKey:`status`,header:`Relationship Status`,cell:n=>n.getValue(),size:250},{accessorKey:`progress`,header:`Profile Progress`,cell:n=>`${String(n.getValue())}%`,size:250}],x={title:`Components/Table`,tags:[`visual`],component:u,parameters:{layout:`fullscreen`},args:{columns:_,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:y()},decorators:[m]},S={args:{data:h}},C={args:{data:h,controls:v.jsxs(p,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,width:`100%`,children:[v.jsx(c,{variant:`secondary`,size:`small`,children:`RED version V2`}),v.jsxs(p,{direction:`row`,gap:8,alignItems:`center`,children:[v.jsx(c,{variant:`secondary`,size:`small`,children:`Import RED`}),v.jsx(c,{variant:`secondary`,size:`small`,children:`Export RED`}),v.jsx(c,{size:`small`,children:`Actions`})]})]})}},w={args:{data:[]}},T={args:{data:h,bordered:!1}},E={parameters:{docs:{description:{story:`When columns are wider than the container, the body and header scroll horizontally together while only the body scrolls vertically. The scrollbars are thin and become visible on hover.`}}},decorators:[n=>v.jsx(`div`,{className:o.horizontalScrollWrapper,children:v.jsx(n,{})})],args:{data:h,columns:b}},D=[`Default`,`WithControls`,`EmptyState`,`NoBorder`,`HorizontalScroll`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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