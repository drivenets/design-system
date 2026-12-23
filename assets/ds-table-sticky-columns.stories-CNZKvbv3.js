import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-jYofqBl4.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-typography-DeKxdq39.js";import{n as s,t as c}from"./ds-stack-CP3NqCpu.js";import{a as l,n as u,t as d}from"./ds-table-BG6gUbKt.js";import{n as f,t as p}from"./story-decorators-BKwvr0yE.js";import{n as m,r as h}from"./story-data-CXj-QLEx.js";import{n as g,t as _}from"./story-data-generator-CBcXUxqp.js";var v,y;function b(){return(b=e((()=>{v=`_wrapper_i6q70_1`,y={wrapper:v}})))()}var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{r(),x=i(),u(),s(),o(),h(),g(),f(),b(),l(),S=t(),n(),{fn:C}=__STORYBOOK_MODULE_TEST__,w=[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:180},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:180},{accessorKey:`age`,header:`Age`,cell:e=>e.getValue(),size:140},{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),size:160},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:200},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue(),size:160}],T={title:`Components/Table/Sticky Columns`,tags:[`visual`],component:d,parameters:{layout:`fullscreen`},args:{columns:w,data:m,onRowClick:C()},decorators:[e=>p(()=>S.jsx(`div`,{className:y.wrapper,children:S.jsx(e,{})}))]},E={args:{stickyColumns:{left:[`firstName`],right:[`status`]}}},D={args:{stickyColumns:{left:[`firstName`],right:[`status`]},selectable:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:C()},{icon:`download`,label:`Download`,onClick:C()}],secondaryRowActions:[{icon:`delete`,label:`Delete`,onClick:C()}]}},O={args:{columnDisplay:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:C()},{icon:`download`,label:`Download`,onClick:C()}]}},k={args:{columnDisplay:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:C()},{icon:`download`,label:`Download`,onClick:C()}]},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=x.useState({lastName:!1}),[r,i]=x.useState({left:[`firstName`,`lastName`]});return S.jsx(d,{...e,columnVisibility:t,onColumnVisibilityChange:n,stickyColumns:r,onStickyColumnsChange:i})}},A={args:{columns:[{id:`identity`,header:`Identity`,columns:[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:160},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:160}]},{id:`activity`,header:`Activity`,columns:[{accessorKey:`age`,header:`Age`,cell:e=>e.getValue(),size:140},{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),size:160},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:200}]},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue(),size:160}],columnDisplay:!0},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=x.useState({visits:!1}),[r,i]=x.useState({left:[`identity`]});return S.jsx(d,{...e,columnVisibility:t,onColumnVisibilityChange:n,stickyColumns:r,onStickyColumnsChange:i})}},j={args:{columns:[{id:`identity`,header:`Identity`,columns:[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:160},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:160}]},{id:`activity`,header:`Activity`,columns:[{accessorKey:`age`,header:`Age`,cell:e=>e.getValue(),size:140},{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),size:160},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:200}]},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue(),size:160}],stickyColumns:{left:[`identity`]}}},M={args:{resizableColumns:!0,stickyColumns:{left:[`firstName`,`lastName`],right:[`status`]}}},N={args:{virtualized:!0,selectable:!0,stickyColumns:{left:[`firstName`],right:[`status`]}},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=x.useState(()=>_(0,1e3,[]).data);return S.jsx(d,{...e,data:t})}},P={args:{stickyColumns:{left:[`firstName`]},expandable:!0},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=x.useRef(null);return x.useEffect(()=>{t.current?.expandRows([`1`])},[]),S.jsx(d,{...e,ref:t,renderExpandedRow:e=>S.jsxs(c,{direction:`column`,gap:`var(--xs)`,children:[S.jsxs(a,{variant:`body-sm-semi-bold`,children:[`Recent visits for `,e.firstName,` `,e.lastName]}),S.jsx(d,{columns:[{accessorKey:`firstName`,header:`First Name`,size:180},{accessorKey:`lastName`,header:`Last Name`,size:180},{accessorKey:`age`,header:`Age`,size:140},{accessorKey:`visits`,header:`Visits`,size:160},{accessorKey:`status`,header:`Status`,size:160}],data:m.slice(0,2),stickyColumns:{left:[`firstName`]}})]})})}},F={args:{expandable:!0,secondaryRowActions:[{icon:`delete`,label:`Delete`,onClick:C()}]},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=x.useRef(null);return x.useEffect(()=>{t.current?.expandRows([`1`])},[]),S.jsx(d,{...e,ref:t,renderExpandedRow:()=>S.jsx(d,{columns:w,data:m.slice(0,2),expandable:!0,renderExpandedRow:()=>null,secondaryRowActions:[{icon:`delete`,label:`Delete`,onClick:C()}],stickyUtilityColumns:{left:!1,right:!1}})})}},I={args:{stickyColumns:{left:[`firstName`]},reorderable:!0,onOrderChange:C()}},L=[`Default`,`WithRowActions`,`ColumnDisplay`,`ColumnDisplayWithSavedState`,`ColumnDisplayWithColumnGroups`,`ColumnGroups`,`Resizable`,`Virtualized`,`Expandable`,`StickyUtilityColumns`,`Reorderable`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		stickyColumns: { left: ['firstName'], right: ['status'] },
	},
}`,...E.parameters?.docs?.source},description:{story:"Keep key columns in view while the table scrolls horizontally. `left`\ncolumns stick to the left edge and `right` columns to the right edge, in\narray order. A divider shows on a sticky edge only while content is\nscrolled under it. Passing `stickyColumns` controls the state; omit it to\nlet the table keep its own. Sticky columns wider than the visible width are\nnot supported.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		stickyColumns: { left: ['firstName'], right: ['status'] },
		selectable: true,
		primaryRowActions: [
			{ icon: 'edit', label: 'Edit', onClick: fn() },
			{ icon: 'download', label: 'Download', onClick: fn() },
		],
		secondaryRowActions: [{ icon: 'delete', label: 'Delete', onClick: fn() }],
	},
}`,...D.parameters?.docs?.source},description:{story:`Utility columns are sticky by default: selection and expansion stay on the left
before the consumer columns, and row actions stay on the right after them.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		columnDisplay: true,
		primaryRowActions: [
			{ icon: 'edit', label: 'Edit', onClick: fn() },
			{ icon: 'download', label: 'Download', onClick: fn() },
		],
	},
}`,...O.parameters?.docs?.source},description:{story:`With \`columnDisplay\`, the Columns button in the header lists every column.
Its checkbox shows or hides the column, and the sticky toggle next to it
makes the column sticky on the left. The toggle appears on hover or focus
and stays visible while the column is sticky. A hidden sticky column stays listed in
\`stickyColumns\` and is sticky again once shown.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: {
		columnDisplay: true,
		primaryRowActions: [
			{ icon: 'edit', label: 'Edit', onClick: fn() },
			{ icon: 'download', label: 'Download', onClick: fn() },
		],
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({ lastName: false });
		const [stickyColumns, setStickyColumns] = useState<DsTableStickyColumns>({
			left: ['firstName', 'lastName'],
		});

		return (
			<DsTable
				{...args}
				columnVisibility={columnVisibility}
				onColumnVisibilityChange={setColumnVisibility}
				stickyColumns={stickyColumns}
				onStickyColumnsChange={setStickyColumns}
			/>
		);
	},
}`,...k.parameters?.docs?.source},description:{story:"Pass `columnVisibility` and `stickyColumns` with their callbacks to restore\nand persist the user's choice. Here First Name and Last Name start sticky,\nand Last Name starts hidden, so showing it again makes it sticky right away.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: {
		columns: [
			{
				id: 'identity',
				header: 'Identity',
				columns: [
					{
						accessorKey: 'firstName',
						header: 'First Name',
						cell: (info) => info.getValue<string>(),
						size: 160,
					},
					{
						accessorKey: 'lastName',
						header: 'Last Name',
						cell: (info) => info.getValue<string>(),
						size: 160,
					},
				],
			},
			{
				id: 'activity',
				header: 'Activity',
				columns: [
					{ accessorKey: 'age', header: 'Age', cell: (info) => info.getValue<number>(), size: 140 },
					{ accessorKey: 'visits', header: 'Visits', cell: (info) => info.getValue<number>(), size: 160 },
					{
						accessorKey: 'progress',
						header: 'Profile Progress',
						cell: (info) => \`\${String(info.getValue<number>())}%\`,
						size: 200,
					},
				],
			},
			{ accessorKey: 'status', header: 'Status', cell: (info) => info.getValue(), size: 160 },
		],
		columnDisplay: true,
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({ visits: false });
		const [stickyColumns, setStickyColumns] = useState<DsTableStickyColumns>({ left: ['identity'] });

		return (
			<DsTable
				{...args}
				columnVisibility={columnVisibility}
				onColumnVisibilityChange={setColumnVisibility}
				stickyColumns={stickyColumns}
				onStickyColumnsChange={setStickyColumns}
			/>
		);
	},
}`,...A.parameters?.docs?.source},description:{story:`With column groups, only the top-level rows (a group or an ungrouped
column) have a sticky toggle, because making any leaf sticky makes its whole
top-level group sticky. Here the Identity group starts sticky and Visits
starts hidden.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		columns: [
			{
				id: 'identity',
				header: 'Identity',
				columns: [
					{
						accessorKey: 'firstName',
						header: 'First Name',
						cell: (info) => info.getValue<string>(),
						size: 160,
					},
					{
						accessorKey: 'lastName',
						header: 'Last Name',
						cell: (info) => info.getValue<string>(),
						size: 160,
					},
				],
			},
			{
				id: 'activity',
				header: 'Activity',
				columns: [
					{ accessorKey: 'age', header: 'Age', cell: (info) => info.getValue<number>(), size: 140 },
					{ accessorKey: 'visits', header: 'Visits', cell: (info) => info.getValue<number>(), size: 160 },
					{
						accessorKey: 'progress',
						header: 'Profile Progress',
						cell: (info) => \`\${String(info.getValue<number>())}%\`,
						size: 200,
					},
				],
			},
			{ accessorKey: 'status', header: 'Status', cell: (info) => info.getValue(), size: 160 },
		],
		stickyColumns: { left: ['identity'] },
	},
}`,...j.parameters?.docs?.source},description:{story:`Listing a group id, or any leaf of a group, makes every leaf of that
top-level group sticky. The group header renders once and sticks with its leaves.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: {
		resizableColumns: true,
		stickyColumns: { left: ['firstName', 'lastName'], right: ['status'] },
	},
}`,...M.parameters?.docs?.source},description:{story:`Sticky columns stay resizable. Resizing one moves the sticky columns after
it live during the drag.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	args: {
		virtualized: true,
		selectable: true,
		stickyColumns: { left: ['firstName'], right: ['status'] },
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data] = useState(() => generatePersonData(0, 1_000, []).data);

		return <DsTable {...args} data={data} />;
	},
}`,...N.parameters?.docs?.source},description:{story:`Sticky columns work with virtualization and infinite scroll. A virtualized
table takes its height from its parent, so the parent needs a bounded
height.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	args: {
		stickyColumns: { left: ['firstName'] },
		expandable: true,
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);

		useEffect(() => {
			tableRef.current?.expandRows(['1']);
		}, []);

		return (
			<DsTable
				{...args}
				ref={tableRef}
				renderExpandedRow={(row) => (
					<DsStack direction="column" gap="var(--xs)">
						<DsTypography variant="body-sm-semi-bold">
							Recent visits for {row.firstName} {row.lastName}
						</DsTypography>
						<DsTable
							columns={[
								{ accessorKey: 'firstName', header: 'First Name', size: 180 },
								{ accessorKey: 'lastName', header: 'Last Name', size: 180 },
								{ accessorKey: 'age', header: 'Age', size: 140 },
								{ accessorKey: 'visits', header: 'Visits', size: 160 },
								{ accessorKey: 'status', header: 'Status', size: 160 },
							]}
							data={defaultData.slice(0, 2)}
							stickyColumns={{ left: ['firstName'] }}
						/>
					</DsStack>
				)}
			/>
		);
	},
}`,...P.parameters?.docs?.source},description:{story:`Expanded row content stays in the visible area while the table scrolls
horizontally, and its background spans the full row. A nested table fits the
visible width, scrolls on its own and keeps its own sticky columns.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: {
		expandable: true,
		secondaryRowActions: [{ icon: 'delete', label: 'Delete', onClick: fn() }],
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);

		useEffect(() => {
			tableRef.current?.expandRows(['1']);
		}, []);

		return (
			<DsTable
				{...args}
				ref={tableRef}
				renderExpandedRow={() => (
					<DsTable
						columns={wideColumns}
						data={defaultData.slice(0, 2)}
						expandable
						renderExpandedRow={() => null}
						secondaryRowActions={[{ icon: 'delete', label: 'Delete', onClick: fn() }]}
						stickyUtilityColumns={{ left: false, right: false }}
					/>
				)}
			/>
		);
	},
}`,...F.parameters?.docs?.source},description:{story:"`stickyUtilityColumns` lets the expander, select and reorder columns (`left`)\nor the row actions column (`right`) scroll with the content. Here a table\nnested in an expanded row turns both off, so its expander and row actions\nscroll with its cells. A side stays sticky while `stickyColumns` has columns\non it.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: {
		stickyColumns: { left: ['firstName'] },
		reorderable: true,
		onOrderChange: fn(),
	},
}`,...I.parameters?.docs?.source},description:{story:`Drag-to-reorder keeps working: the drag handle column is sticky left, before
the consumer sticky columns.`,...I.parameters?.docs?.description}}}})))()}R();export{O as ColumnDisplay,A as ColumnDisplayWithColumnGroups,k as ColumnDisplayWithSavedState,j as ColumnGroups,E as Default,P as Expandable,I as Reorderable,M as Resizable,F as StickyUtilityColumns,N as Virtualized,D as WithRowActions,L as __namedExportsOrder,T as default};