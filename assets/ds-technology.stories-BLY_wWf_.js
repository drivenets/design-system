import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C7vewqAo.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-typography-DwlQ-lFP.js";import{t as s}from"./ds-tag-Ch2A_0KR.js";import{t as c}from"./ds-tag-B3TLY8e2.js";import{n as l,t as u}from"./ds-technology-CoWVPql-.js";var d,f;function p(){return(p=e((()=>{d=[`och`,`odu`,`oms`,`ots`,`fbb-gpon`,`fbb-pon-access`,`fbb-pon-network`,`carrier-ethernet-customer`,`carrier-ethernet-infra`,`network-management`],f=[`deployed`,`planned`,`designed`]})))()}var m,h,g,_,v;function y(){return(y=e((()=>{m=`_canvas_1ae4f_1`,h=`_legendSample_1ae4f_10`,g=`_matrix_1ae4f_15`,_=`_matrixRow_1ae4f_22`,v={canvas:m,legendSample:h,matrix:g,matrixRow:_}})))()}var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),b=i(),p(),u(),c(),o(),y(),x=t(),n(),{fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Technology`,component:l,parameters:{layout:`centered`},argTypes:{type:{control:`select`,options:d},stage:{control:`select`,options:f},path:{control:`text`},selected:{control:`boolean`},"aria-label":{control:`text`},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},onClick:{table:{disable:!0}}}},w={args:{type:`och`}},T={args:{type:`oms`,stage:`planned`}},E={args:{type:`fbb-gpon`,stage:`designed`}},D={args:{type:`ots`,selected:!0,"aria-label":`OTS link Haifa North to Tel Aviv`}},O={args:{type:`carrier-ethernet-customer`,"aria-label":`Carrier Ethernet service Haifa North to Tel Aviv`,onClick:S()}},k={render:e=>x.jsx(s,{label:`ODU`,slots:{icon:x.jsx(l,{...e,className:v.legendSample})}}),args:{type:`odu`}},A={render:e=>x.jsx(`svg`,{className:v.canvas,children:x.jsx(l,{...e})}),args:{type:`fbb-pon-network`,path:`M24 136 C120 16 216 16 336 96`,"aria-label":`PON network link, site A to site B`}},j={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=b.useState(`och`),n=[{id:`och`,type:`och`,label:`OCH service, site A to site B`,path:`M24 136 C120 16 216 16 336 40`},{id:`odu`,type:`odu`,label:`ODU service, site A to site C`,path:`M24 136 C140 150 240 60 336 136`},{id:`oms`,type:`oms`,label:`OMS link, site D to site C`,path:`M24 24 C120 120 240 150 336 136`}].sort((t,n)=>Number(t.id===e)-Number(n.id===e));return x.jsx(`svg`,{className:v.canvas,children:n.map(n=>x.jsx(l,{type:n.type,path:n.path,selected:n.id===e,"aria-label":n.label,onClick:()=>t(n.id===e?null:n.id)},n.id))})}},M={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>x.jsx(`div`,{className:v.matrix,children:d.map(e=>x.jsxs(`div`,{className:v.matrixRow,children:[x.jsx(a,{variant:`body-xs-reg`,children:e}),f.map(t=>x.jsx(l,{type:e,stage:t},t)),f.map(t=>x.jsx(l,{type:e,stage:t,selected:!0},t)),x.jsx(l,{type:e,"aria-label":`${e} clickable`,onClick:()=>void 0})]},e))})},N=[`Default`,`Planned`,`Designed`,`Selected`,`Clickable`,`InLegend`,`CustomPath`,`Selectable`,`AllVariants`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'och',
	},
}`,...w.parameters?.docs?.source},description:{story:"The sample curve of one technology, for legends and filters. The color is fixed per `type`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'oms',
		stage: 'planned',
	},
}`,...T.parameters?.docs?.source},description:{story:`A dotted line marks a path that is planned but not deployed yet.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'fbb-gpon',
		stage: 'designed',
	},
}`,...E.parameters?.docs?.source},description:{story:`A dashed line marks a path that is still being designed.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'ots',
		selected: true,
		'aria-label': 'OTS link Haifa North to Tel Aviv',
	},
}`,...D.parameters?.docs?.source},description:{story:`The selected line is thicker and sits on a light halo, so it stands out from the lines around it.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'carrier-ethernet-customer',
		'aria-label': 'Carrier Ethernet service Haifa North to Tel Aviv',
		onClick: fn(),
	},
}`,...O.parameters?.docs?.source},description:{story:"With `onClick` the line is a button: hover or focus it to see the feedback, activate it with a click,\nEnter or Space. Give it an `aria-label` that identifies the path.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<DsTag label="ODU" slots={{ icon: <DsTechnology {...args} className={styles.legendSample} /> }} />
	),
	args: {
		type: 'odu',
	},
}`,...k.parameters?.docs?.source},description:{story:`Give the sample curve a size to fit it next to a label; the line keeps its thickness.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<svg className={styles.canvas}>
			<DsTechnology {...args} />
		</svg>
	),
	args: {
		type: 'fbb-pon-network',
		path: 'M24 136 C120 16 216 16 336 96',
		'aria-label': 'PON network link, site A to site B',
	},
}`,...A.parameters?.docs?.source},description:{story:"Pass `path` to draw the line between two points. Inside a parent `<svg>` the path uses that parent's\ncoordinates, so many lines can share one canvas.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selectedId, setSelectedId] = useState<string | null>('och');

		const lines = [
			{
				id: 'och',
				type: 'och',
				label: 'OCH service, site A to site B',
				path: 'M24 136 C120 16 216 16 336 40',
			},
			{
				id: 'odu',
				type: 'odu',
				label: 'ODU service, site A to site C',
				path: 'M24 136 C140 150 240 60 336 136',
			},
			{
				id: 'oms',
				type: 'oms',
				label: 'OMS link, site D to site C',
				path: 'M24 24 C120 120 240 150 336 136',
			},
		] as const;

		const ordered = [...lines].sort((a, b) => Number(a.id === selectedId) - Number(b.id === selectedId));

		return (
			<svg className={styles.canvas}>
				{ordered.map((line) => (
					<DsTechnology
						key={line.id}
						type={line.type}
						path={line.path}
						selected={line.id === selectedId}
						aria-label={line.label}
						onClick={() => setSelectedId(line.id === selectedId ? null : line.id)}
					/>
				))}
			</svg>
		);
	},
}`,...j.parameters?.docs?.source},description:{story:`Keep the selection in state and render the selected line last, so its halo covers the lines it
crosses.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: { docs: { canvas: { sourceState: 'none' } } },
	render: () => (
		<div className={styles.matrix}>
			{technologyTypes.map((type) => (
				<div key={type} className={styles.matrixRow}>
					<DsTypography variant="body-xs-reg">{type}</DsTypography>
					{technologyStages.map((stage) => (
						<DsTechnology key={stage} type={type} stage={stage} />
					))}
					{technologyStages.map((stage) => (
						<DsTechnology key={stage} type={type} stage={stage} selected />
					))}
					<DsTechnology type={type} aria-label={\`\${type} clickable\`} onClick={() => undefined} />
				</div>
			))}
		</div>
	),
}`,...M.parameters?.docs?.source}}}})))()}P();export{M as AllVariants,O as Clickable,A as CustomPath,w as Default,E as Designed,k as InLegend,T as Planned,j as Selectable,D as Selected,N as __namedExportsOrder,C as default};