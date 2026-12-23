import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-jYofqBl4.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-button-v3-DXSmlmht.js";import{n as s,t as c}from"./ds-typography-DeKxdq39.js";import{n as l,t as u}from"./ds-stack-CP3NqCpu.js";import{n as d,t as f}from"./ds-table-BG6gUbKt.js";import{n as p,t as m}from"./story-decorators-BKwvr0yE.js";import{n as h,r as g,t as _}from"./story-data-CXj-QLEx.js";var v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),v=i(),d(),l(),a(),c(),g(),p(),y=t(),n(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Table/Selection`,tags:[`visual`],component:f,parameters:{layout:`fullscreen`,a11y:{test:`error`}},args:{columns:_,data:h,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:b()},decorators:[m]},S={args:{selectable:!0,onSelectionChange:b()}},C={args:{selectable:!0,selectableColumnWidth:48,onSelectionChange:b()}},w={args:{selectable:!0,defaultRowSelection:{1:!0,3:!0},onSelectionChange:b()}},T={args:{selectable:!0,onSelectionChange:b()},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=v.useState({2:!0,4:!0}),r=Object.keys(t).filter(e=>t[e]),i=t=>{n(t),e.onSelectionChange?.(t)};return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(u,{direction:`row`,gap:8,alignItems:`center`,flexWrap:`wrap`,children:[y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Selected rows: `,r.length>0?r.join(`, `):`None`]}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>n({2:!0,4:!0}),children:`Reset`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>n({}),children:`Clear`})]}),y.jsx(f,{...e,rowSelection:t,onSelectionChange:i})]})}},E={args:{selectable:!0,showSelectAllCheckbox:!1,stickyHeader:!0,onSelectionChange:b()},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=v.useRef(null),[n,r]=v.useState([]),i=e=>{r(Object.keys(e))};return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Selected rows: `,n.length>0?n.join(`, `):`None`]}),y.jsxs(u,{direction:`row`,gap:8,flexWrap:`wrap`,children:[y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.selectRow(`1`),children:`Select Row 1`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.selectRow(`2`),children:`Select Row 2`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.selectRow(`3`),children:`Select Row 3`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.selectAllRows(),children:`Select All`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.deselectAllRows(),children:`Deselect All`}),y.jsx(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.selectRows([`1`,`2`,`3`]),children:`Select First 3 Rows`})]}),y.jsx(f,{...e,ref:t,onSelectionChange:i})]})}},D={name:`Max N Selections`,args:{showSelectAllCheckbox:!1,onSelectionChange:b()},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=v.useState({}),r=Object.keys(t).filter(e=>t[e]).length,i=t=>{n(t),e.onSelectionChange?.(t)};return y.jsxs(u,{direction:`column`,gap:16,children:[y.jsxs(s,{variant:`body-sm-reg`,color:`secondary`,children:[`Selected: `,r,` / `,2]}),y.jsx(f,{...e,onSelectionChange:i,selectable:e=>t[e.id]||r<2})]})}},O=[`Selectable`,`CustomSelectColumnWidth`,`InitialSelection`,`ControlledSelection`,`ProgrammaticRowSelection`,`MaxSelectionLimit`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		selectable: true,
		onSelectionChange: fn(),
	},
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		selectable: true,
		selectableColumnWidth: 48,
		onSelectionChange: fn(),
	},
}`,...C.parameters?.docs?.source},description:{story:`The select utility column is 36px by default. Pass a pixel width when the
checkbox column needs more (or less) room. It is not user-resizable.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		selectable: true,
		defaultRowSelection: { '1': true, '3': true },
		onSelectionChange: fn(),
	},
}`,...w.parameters?.docs?.source},description:{story:"Start with some rows already selected while the table keeps its own selection.\n`defaultRowSelection` is read once on mount, so the rows show as selected on the\nfirst render; `onSelectionChange` reports what the user changes after that.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		selectable: true,
		onSelectionChange: fn(),
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({ '2': true, '4': true });
		const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);

		const handleSelectionChange = (selection: Record<string, boolean>) => {
			setRowSelection(selection);
			args.onSelectionChange?.(selection);
		};

		return (
			<DsStack direction="column" gap={16}>
				<DsStack direction="row" gap={8} alignItems="center" flexWrap="wrap">
					<DsTypography variant="body-sm-reg" color="secondary">
						Selected rows: {selectedIds.length > 0 ? selectedIds.join(', ') : 'None'}
					</DsTypography>
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => setRowSelection({ '2': true, '4': true })}
					>
						Reset
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => setRowSelection({})}>
						Clear
					</DsButtonV3>
				</DsStack>

				<DsTable {...args} rowSelection={rowSelection} onSelectionChange={handleSelectionChange} />
			</DsStack>
		);
	},
}`,...T.parameters?.docs?.source},description:{story:"Keep the selection in your own state with `rowSelection` and `onSelectionChange`,\nlike any controlled input. The table shows exactly the rows you pass, so selection\ncan be preset, restored, or changed from outside the table.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		selectable: true,
		showSelectAllCheckbox: false,
		stickyHeader: true,
		onSelectionChange: fn(),
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);
		const [selectedRows, setSelectedRows] = useState<string[]>([]);

		const handleSelectionChange = (selection: Record<string, boolean>) => {
			setSelectedRows(Object.keys(selection));
		};

		return (
			<DsStack direction="column" gap={16}>
				<DsTypography variant="body-sm-reg" color="secondary">
					Selected rows: {selectedRows.length > 0 ? selectedRows.join(', ') : 'None'}
				</DsTypography>

				<DsStack direction="row" gap={8} flexWrap="wrap">
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.selectRow('1')}>
						Select Row 1
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.selectRow('2')}>
						Select Row 2
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.selectRow('3')}>
						Select Row 3
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.selectAllRows()}>
						Select All
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.deselectAllRows()}>
						Deselect All
					</DsButtonV3>
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => tableRef.current?.selectRows(['1', '2', '3'])}
					>
						Select First 3 Rows
					</DsButtonV3>
				</DsStack>

				<DsTable {...args} ref={tableRef} onSelectionChange={handleSelectionChange} />
			</DsStack>
		);
	},
}`,...E.parameters?.docs?.source},description:{story:"Drive selection imperatively through the table ref. `selectRow`, `selectRows`,\n`selectAllRows`, and `deselectAllRows` on `DsTableApi` let a parent control\nselection from outside the table (toolbars, keyboard shortcuts, bulk flows).",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	name: 'Max N Selections',
	args: {
		showSelectAllCheckbox: false,
		onSelectionChange: fn(),
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
		const maxSelections = 2;

		const selectedCount = Object.keys(rowSelection).filter((id) => rowSelection[id]).length;

		const handleSelectionChange = (selection: Record<string, boolean>) => {
			setRowSelection(selection);
			args.onSelectionChange?.(selection);
		};

		return (
			<DsStack direction="column" gap={16}>
				<DsTypography variant="body-sm-reg" color="secondary">
					Selected: {selectedCount} / {maxSelections}
				</DsTypography>

				<DsTable
					{...args}
					onSelectionChange={handleSelectionChange}
					selectable={(rowData) => rowSelection[rowData.id] || selectedCount < maxSelections}
				/>
			</DsStack>
		);
	},
}`,...D.parameters?.docs?.source},description:{story:`Cap how many rows can be selected at once. Track selection in state and make
\`selectable\` a predicate: a row stays selectable only if it is already
selected or the count is under the limit, so the remaining checkboxes disable
once the cap is reached.`,...D.parameters?.docs?.description}}}})))()}k();export{T as ControlledSelection,C as CustomSelectColumnWidth,w as InitialSelection,D as MaxSelectionLimit,E as ProgrammaticRowSelection,S as Selectable,O as __namedExportsOrder,x as default};