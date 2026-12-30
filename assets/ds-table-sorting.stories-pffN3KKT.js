import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Cdd-R1AP.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-button-v3-hz08y6Hv.js";import{n as s,t as c}from"./ds-typography-CrZyGjox.js";import{n as l,t as u}from"./ds-stack-Ds0TFYYi.js";import{n as d,t as f}from"./ds-table-CCYYiz-2.js";import{n as p,t as m}from"./story-decorators-Dza17GRE.js";import{n as h,r as g,t as _}from"./story-data-tS99Jh22.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{r(),v=i(),d(),l(),a(),c(),g(),p(),y=t(),n(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Table/Sorting`,component:f,parameters:{layout:`fullscreen`},args:{columns:_,data:h,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:b()},decorators:[m]},S={args:{initialSorting:[{id:`age`,desc:!0}],onSortingChange:b()}},C={args:{initialSorting:[{id:`age`,desc:!0}],enableSortingRemoval:!1}},w={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=v.useState([{id:`lastName`,desc:!1}]),[r,i]=v.useState(!0),[a]=t;return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(u,{direction:`row`,gap:8,alignItems:`center`,children:[y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>i(e=>!e),children:r?`Unmount table`:`Mount table`}),y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Saved sort: `,a?`${a.id} ${a.desc?`desc`:`asc`}`:`None`]})]}),r&&y.jsx(f,{...e,initialSorting:t,onSortingChange:n})]})}},T={parameters:{docs:{source:{type:`code`}}},render:function(e){let t=v.useRef(null),[n,r]=v.useState([]),[i]=n;return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Current sort: `,i?`${i.id} ${i.desc?`desc`:`asc`}`:`None`]}),y.jsxs(u,{direction:`row`,gap:8,flexWrap:`wrap`,children:[y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([{id:`age`,desc:!0}]),children:`Sort by age, descending`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([{id:`firstName`,desc:!1}]),children:`Sort by first name, ascending`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([]),children:`Clear sort`})]}),y.jsx(f,{...e,ref:t,onSortingChange:r})]})}},E=[`InitialSorting`,`WithoutUnsortedState`,`SaveAndRestoreSorting`,`SetSortingWithRef`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		initialSorting: [{ id: 'age', desc: true }],
		onSortingChange: fn(),
	},
}`,...S.parameters?.docs?.source},description:{story:`Start the table with a sort, for example one the user saved earlier. The table reads
\`initialSorting\` once when it mounts and keeps owning the sort afterwards: clicking a header
changes it, and later changes to the prop are ignored.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		initialSorting: [{ id: 'age', desc: true }],
		enableSortingRemoval: false,
	},
}`,...C.parameters?.docs?.source},description:{story:"Set `enableSortingRemoval` to `false` when the table has a meaningful default order that the user\nshould not lose: header clicks then only switch between ascending and descending, and never\nreturn the table to unsorted.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [sorting, setSorting] = useState<SortingState>([{ id: 'lastName', desc: false }]);
		const [tableVisible, setTableVisible] = useState(true);
		const [savedSort] = sorting;

		return (
			<DsStack direction="column" gap={16}>
				<DsStack direction="row" gap={8} alignItems="center">
					<DsButtonV3 variant="secondary" size="small" onClick={() => setTableVisible((visible) => !visible)}>
						{tableVisible ? 'Unmount table' : 'Mount table'}
					</DsButtonV3>
					<DsTypography variant="body-sm-reg" color="secondary">
						Saved sort: {savedSort ? \`\${savedSort.id} \${savedSort.desc ? 'desc' : 'asc'}\` : 'None'}
					</DsTypography>
				</DsStack>

				{tableVisible && <DsTable {...args} initialSorting={sorting} onSortingChange={setSorting} />}
			</DsStack>
		);
	},
}`,...w.parameters?.docs?.source},description:{story:"Save the sort with `onSortingChange` and give it back to `initialSorting` the next time the\ntable mounts, so the sort survives the table being unmounted, for example when the user opens a\ndetail view and comes back.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);
		const [sorting, setSorting] = useState<SortingState>([]);
		const [currentSort] = sorting;

		return (
			<DsStack direction="column" gap={16}>
				<DsTypography variant="body-sm-reg" color="secondary">
					Current sort: {currentSort ? \`\${currentSort.id} \${currentSort.desc ? 'desc' : 'asc'}\` : 'None'}
				</DsTypography>

				<DsStack direction="row" gap={8} flexWrap="wrap">
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => tableRef.current?.setSorting([{ id: 'age', desc: true }])}
					>
						Sort by age, descending
					</DsButtonV3>
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => tableRef.current?.setSorting([{ id: 'firstName', desc: false }])}
					>
						Sort by first name, ascending
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.setSorting([])}>
						Clear sort
					</DsButtonV3>
				</DsStack>

				<DsTable {...args} ref={tableRef} onSortingChange={setSorting} />
			</DsStack>
		);
	},
}`,...T.parameters?.docs?.source},description:{story:"Change the sort of a table that is already mounted with `setSorting` on the `ref`, for example\nto apply a saved view. It behaves as if the user had clicked the headers, so `onSortingChange`\nis called and the next header click continues from the new sort. `getSorting` returns the\ncurrent sort.",...T.parameters?.docs?.description}}}})))()}D();export{S as InitialSorting,w as SaveAndRestoreSorting,T as SetSortingWithRef,C as WithoutUnsortedState,E as __namedExportsOrder,x as default};