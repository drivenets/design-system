import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CNHRy1cy.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-button-v3-B4b3TTpT.js";import{n as s,t as c}from"./ds-typography-DDeKpETy.js";import{n as l,t as u}from"./ds-stack-DRBKHxCm.js";import{n as d,t as f}from"./ds-table-Bkt_vdrr.js";import{n as p,t as m}from"./story-decorators-ClA7Hczc.js";import{n as h,r as g,t as _}from"./story-data-DTPn8zbZ.js";var v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),v=i(),d(),l(),a(),c(),g(),p(),y=t(),n(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Table/Expansion`,tags:[`visual`],component:f,parameters:{layout:`fullscreen`},args:{columns:_,data:h,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:b()},decorators:[m]},S={args:{data:h.slice(0,5),expandable:e=>e.firstName!==`Tanner`,renderExpandedRow:e=>y.jsxs(u,{direction:`column`,gap:8,children:[y.jsxs(u,{direction:`column`,gap:4,children:[y.jsxs(s,{variant:`heading4`,children:[`Expanded Details for `,e.firstName]}),y.jsxs(s,{variant:`body-sm-reg`,children:[`ID: `,e.id]}),y.jsxs(s,{variant:`body-sm-reg`,children:[`Full Name: `,e.firstName,` `,e.lastName]}),y.jsxs(s,{variant:`body-sm-reg`,children:[`Status: `,e.status]})]}),y.jsx(f,{columns:[{accessorKey:`id`,header:`ID`},{accessorKey:`firstName`,header:`First Name`},{accessorKey:`lastName`,header:`Last Name`}],data:h.slice(0,3)})]})}},C={args:{data:h.slice(0,5),expandable:!0,expandableColumnWidth:48,renderExpandedRow:e=>y.jsx(u,{direction:`column`,gap:4,children:y.jsxs(s,{variant:`body-sm-reg`,children:[`Details for `,e.firstName]})})}},w={args:{data:h.slice(0,5),expandable:!0,renderExpandedRow:e=>y.jsxs(s,{variant:`body-sm-reg`,children:[`Details for `,e.firstName,` `,e.lastName]}),locale:{expandRow:e=>`Expand row ${e.firstName} ${e.lastName}`,collapseRow:e=>`Collapse row ${e.firstName} ${e.lastName}`}},parameters:{docs:{source:{type:`code`}}}},T={args:{data:h.slice(0,5),expandable:e=>e.firstName!==`Tanner`,renderExpandedRow:e=>y.jsxs(u,{direction:`column`,gap:4,children:[y.jsxs(s,{variant:`heading4`,children:[`Expanded Details for `,e.firstName]}),y.jsxs(s,{variant:`body-sm-reg`,children:[`ID: `,e.id]}),y.jsxs(s,{variant:`body-sm-reg`,children:[`Full Name: `,e.firstName,` `,e.lastName]}),y.jsxs(s,{variant:`body-sm-reg`,children:[`Status: `,e.status]})]})},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=v.useRef(null),[n,r]=v.useState([]),i=e=>{t.current?.expandRow(e),r(t=>t.includes(e)?t:[...t,e])};return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Expanded rows: `,n.length>0?n.join(`, `):`None`]}),y.jsxs(u,{direction:`row`,gap:8,flexWrap:`wrap`,children:[y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>i(`2`),children:`Expand Kevin`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>i(`3`),children:`Expand John`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>i(`4`),children:`Expand Jane`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>{t.current?.expandAllRows();let e=h.slice(0,5).filter(e=>e.firstName!==`Tanner`).map(e=>e.id);r(e)},children:`Expand All`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>{t.current?.collapseAllRows(),r([])},children:`Collapse All`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>{let e=[`2`,`3`,`4`];t.current?.expandRows(e),r(e)},children:`Expand First 3 Expandable`})]}),y.jsx(f,{...e,ref:t})]})}},E={args:{data:h.slice(0,5),expandable:!0,renderExpandedRow:e=>y.jsxs(s,{variant:`body-sm-reg`,children:[`Details for `,e.firstName,` `,e.lastName]})},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=v.useRef(null),[n,r]=v.useState([]),[i,a]=v.useState(0);return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Saved expanded rows: `,n.length>0?n.join(`, `):`None`]}),y.jsxs(u,{direction:`row`,gap:8,children:[y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>{r(t.current?.getExpandedRowIds()??[]),a(e=>e+1)},children:`Leave page & return`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.expandRows(n),children:`Restore expanded rows`})]}),y.jsx(f,{...e,ref:t},i)]})}},D=[`Expandable`,`CustomExpanderColumnWidth`,`PerRowExpanderNames`,`ProgrammaticExpansion`,`PersistExpansion`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		expandable: (row) => row.firstName !== 'Tanner',
		renderExpandedRow: (row) => (
			<DsStack direction="column" gap={8}>
				<DsStack direction="column" gap={4}>
					<DsTypography variant="heading4">Expanded Details for {row.firstName}</DsTypography>
					<DsTypography variant="body-sm-reg">ID: {row.id}</DsTypography>
					<DsTypography variant="body-sm-reg">
						Full Name: {row.firstName} {row.lastName}
					</DsTypography>
					<DsTypography variant="body-sm-reg">Status: {row.status}</DsTypography>
				</DsStack>

				<DsTable
					columns={[
						{
							accessorKey: 'id',
							header: 'ID',
						},
						{
							accessorKey: 'firstName',
							header: 'First Name',
						},
						{
							accessorKey: 'lastName',
							header: 'Last Name',
						},
					]}
					data={defaultData.slice(0, 3)}
				/>
			</DsStack>
		),
	},
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		expandable: true,
		expandableColumnWidth: 48,
		renderExpandedRow: (row) => (
			<DsStack direction="column" gap={4}>
				<DsTypography variant="body-sm-reg">Details for {row.firstName}</DsTypography>
			</DsStack>
		),
	},
}`,...C.parameters?.docs?.source},description:{story:`The expander utility column is 36px by default. Pass a pixel width when the
chevron column needs more (or less) room. It is not user-resizable.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		expandable: true,
		renderExpandedRow: (row) => (
			<DsTypography variant="body-sm-reg">
				Details for {row.firstName} {row.lastName}
			</DsTypography>
		),
		locale: {
			expandRow: (row) => \`Expand row \${row.firstName} \${row.lastName}\`,
			collapseRow: (row) => \`Collapse row \${row.firstName} \${row.lastName}\`,
		},
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
}`,...w.parameters?.docs?.source},description:{story:"Name each expand button after its row, so screen reader users can tell the\nbuttons apart. `expandRow` and `collapseRow` in `locale` take a string, for\nexample a translation, or a function of the row.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		expandable: (row) => row.firstName !== 'Tanner',
		renderExpandedRow: (row) => (
			<DsStack direction="column" gap={4}>
				<DsTypography variant="heading4">Expanded Details for {row.firstName}</DsTypography>
				<DsTypography variant="body-sm-reg">ID: {row.id}</DsTypography>
				<DsTypography variant="body-sm-reg">
					Full Name: {row.firstName} {row.lastName}
				</DsTypography>
				<DsTypography variant="body-sm-reg">Status: {row.status}</DsTypography>
			</DsStack>
		),
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);
		const [expandedRows, setExpandedRows] = useState<string[]>([]);

		const expandRow = (rowId: string) => {
			tableRef.current?.expandRow(rowId);
			setExpandedRows((prev) => (prev.includes(rowId) ? prev : [...prev, rowId]));
		};

		const expandAllRows = () => {
			tableRef.current?.expandAllRows();
			const expandableRowIds = defaultData
				.slice(0, 5)
				.filter((row) => row.firstName !== 'Tanner')
				.map((row) => row.id);
			setExpandedRows(expandableRowIds);
		};

		const collapseAllRows = () => {
			tableRef.current?.collapseAllRows();
			setExpandedRows([]);
		};

		const expandFirstThreeRows = () => {
			const firstThreeIds = ['2', '3', '4'];
			tableRef.current?.expandRows(firstThreeIds);
			setExpandedRows(firstThreeIds);
		};

		return (
			<DsStack direction="column" gap={16}>
				<DsTypography variant="body-sm-reg" color="secondary">
					Expanded rows: {expandedRows.length > 0 ? expandedRows.join(', ') : 'None'}
				</DsTypography>

				<DsStack direction="row" gap={8} flexWrap="wrap">
					<DsButtonV3 variant="secondary" size="small" onClick={() => expandRow('2')}>
						Expand Kevin
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => expandRow('3')}>
						Expand John
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => expandRow('4')}>
						Expand Jane
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={expandAllRows}>
						Expand All
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={collapseAllRows}>
						Collapse All
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={expandFirstThreeRows}>
						Expand First 3 Expandable
					</DsButtonV3>
				</DsStack>

				<DsTable {...args} ref={tableRef} />
			</DsStack>
		);
	},
}`,...T.parameters?.docs?.source},description:{story:"Drive expansion imperatively through the table ref. `expandRow`, `expandRows`,\n`expandAllRows`, and `collapseAllRows` on `DsTableApi` let a parent expand or\ncollapse rows from outside the table.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		expandable: true,
		renderExpandedRow: (row) => (
			<DsTypography variant="body-sm-reg">
				Details for {row.firstName} {row.lastName}
			</DsTypography>
		),
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);
		const [savedRowIds, setSavedRowIds] = useState<string[]>([]);
		const [tableKey, setTableKey] = useState(0);

		const leaveAndReturn = () => {
			setSavedRowIds(tableRef.current?.getExpandedRowIds() ?? []);
			setTableKey((key) => key + 1);
		};

		return (
			<DsStack direction="column" gap={16}>
				<DsTypography variant="body-sm-reg" color="secondary">
					Saved expanded rows: {savedRowIds.length > 0 ? savedRowIds.join(', ') : 'None'}
				</DsTypography>

				<DsStack direction="row" gap={8}>
					<DsButtonV3 variant="secondary" size="small" onClick={leaveAndReturn}>
						Leave page & return
					</DsButtonV3>
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => tableRef.current?.expandRows(savedRowIds)}
					>
						Restore expanded rows
					</DsButtonV3>
				</DsStack>

				<DsTable key={tableKey} {...args} ref={tableRef} />
			</DsStack>
		);
	},
}`,...E.parameters?.docs?.source},description:{story:"Persist expansion across navigation. Read the current state with `getExpandedRowIds`,\nstore it (e.g. in an app store before navigating away), then restore it with `expandRows`\nafter the table remounts.",...E.parameters?.docs?.description}}}})))()}O();export{C as CustomExpanderColumnWidth,S as Expandable,w as PerRowExpanderNames,E as PersistExpansion,T as ProgrammaticExpansion,D as __namedExportsOrder,x as default};