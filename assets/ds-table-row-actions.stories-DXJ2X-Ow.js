import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{n as r,t as i}from"./ds-table-CSgugU6H.js";import{n as a,o,r as s,s as c,t as l}from"./story-decorators-CB5hB9Rs.js";import{n as u,r as d,t as f}from"./story-data-BBj7WfKR.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),r(),d(),a(),c(),t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/Table/Row Actions`,tags:[`visual`],component:i,parameters:{layout:`fullscreen`},args:{columns:f,data:u,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:p()},decorators:[l]},h={args:{data:u.slice(0,5),reorderable:!0,onOrderChange:p()}},g={args:{data:u.slice(0,5),reorderable:!0,reorderableColumnWidth:80,onOrderChange:p()}},_=p(),v=p(),y={args:{onRowClick:p(),primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:_},{icon:`open_in_new`,label:`Open in New Window`,disabled:e=>e.firstName===`Tanner`,onClick:v}],secondaryRowActions:[{icon:`delete_outline`,label:`Delete`,tooltip:`Delete this row`,disabled:e=>e.status===`single`,className:o.destructiveAction,onClick:p()},{icon:`info`,label:`Details`,tooltip:`Show details`,onClick:p()},{icon:`call`,label:e=>`Call ${e.firstName}`,onClick:p()}]}},b={args:{columnDisplay:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:p()},{icon:`open_in_new`,label:`Open in New Window`,onClick:p()}],secondaryRowActions:[{icon:`delete_outline`,label:`Delete`,tooltip:`Delete this row`,className:o.destructiveAction,onClick:p()},{icon:`info`,label:`Details`,tooltip:`Show details`,onClick:p()}]}},x={decorators:[s],args:{resizableColumns:!0,columns:[{accessorKey:`id`,header:`Person ID`,size:100},{accessorKey:`firstName`,header:`First Name`,size:140},{accessorKey:`lastName`,header:`Last Name`,size:140},{accessorKey:`age`,header:`Age`},{accessorKey:`visits`,header:`Visits`},{accessorKey:`status`,header:`Status`,size:140},{accessorKey:`progress`,header:`Profile Progress`,size:60}],primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:p()},{icon:`open_in_new`,label:`Open in New Window`,onClick:p()}],secondaryRowActions:[{icon:`delete_outline`,label:`Delete`,tooltip:`Delete this row`,className:o.destructiveAction,onClick:p()},{icon:`info`,label:`Details`,tooltip:`Show details`,onClick:p()}]}},S={decorators:[s],args:{resizableColumns:!1,columns:[{accessorKey:`id`,header:`Person ID`,size:100},{accessorKey:`firstName`,header:`First Name`,size:140},{accessorKey:`lastName`,header:`Last Name`,size:140},{accessorKey:`age`,header:`Age`},{accessorKey:`visits`,header:`Visits`},{accessorKey:`status`,header:`Status`,size:140},{accessorKey:`progress`,header:`Profile Progress`,size:60}],primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:p()},{icon:`open_in_new`,label:`Open in New Window`,onClick:p()}],secondaryRowActions:[{icon:`delete_outline`,label:`Delete`,tooltip:`Delete this row`,className:o.destructiveAction,onClick:p()},{icon:`info`,label:`Details`,tooltip:`Show details`,onClick:p()}]}},C={parameters:{docs:{description:{story:"Row actions support a per-row `hidden: (row) => boolean` callback. Menus adapt to row state:\n\n- `single` rows show **Approve** and **Delete**.\n- `relationship` rows show **Archive** (Delete is hidden — cannot delete live records).\n- `complicated` rows hide **Open in New Window**.\n- **Edit** and **Details** are always visible."}}},args:{onRowClick:p(),primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:p()},{icon:`open_in_new`,label:`Open in New Window`,hidden:e=>e.status===`complicated`,onClick:p()}],secondaryRowActions:[{icon:`check_circle`,label:`Approve`,hidden:e=>e.status!==`single`,onClick:p()},{icon:`inventory_2`,label:`Archive`,hidden:e=>e.status!==`relationship`,onClick:p()},{icon:`delete_outline`,label:`Delete`,hidden:e=>e.status===`relationship`,className:o.destructiveAction,onClick:p()},{icon:`info`,label:`Details`,onClick:p()}]}},w={parameters:{docs:{description:{story:'Row actions support a per-row `disabled: (row) => boolean` callback. Unlike `hidden`, disabled items remain visible but are not interactive:\n\n- `Open in New Window` is disabled on rows where `firstName === "Tanner"`.\n- `Delete` is disabled on rows where `status === "single"`.\n- **Edit** and **Details** are always enabled.\n\nThe kebab trigger remains visible even when every secondary action on a row is disabled.'}}},args:{onRowClick:p(),primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:p()},{icon:`open_in_new`,label:`Open in New Window`,disabled:e=>e.firstName===`Tanner`,onClick:p()}],secondaryRowActions:[{icon:`delete_outline`,label:`Delete`,tooltip:`Delete this row`,disabled:e=>e.status===`single`,className:o.destructiveAction,onClick:p()},{icon:`info`,label:`Details`,tooltip:`Show details`,onClick:p()}]}},T={parameters:{docs:{description:{story:'A secondary action can declare `children` instead of `onClick` to open a cascading submenu. Children support the same `hidden`, `disabled`, `tooltip` and `className` options, and receive the row data in `onClick`:\n\n- `Review PR` opens `Visual` / `Code`.\n- `Filter by workflow` opens the filter scopes; `Custom` is hidden on rows where `status === "single"`.\n\nA parent whose children are all hidden is omitted from the menu.'}}},args:{onRowClick:p(),secondaryRowActions:[{icon:`edit`,label:`Edit`,onClick:p()},{icon:`code`,label:`Review PR`,children:[{label:`Visual`,onClick:p()},{label:`Code`,onClick:p()}]},{icon:`filter_list`,label:`Filter by workflow`,children:[{label:`All versions`,onClick:p()},{label:`Direct parents`,onClick:p()},{label:`All parents`,onClick:p()},{label:`Direct children`,onClick:p()},{label:`All children`,onClick:p()},{label:`Custom`,hidden:e=>e.status===`single`,onClick:p()}]}]}},E={parameters:{docs:{description:{story:'Pair `disabled` with `tooltip` to keep an unauthorized action visible while explaining why it is unavailable. The tooltip is shown on hover even when the item is disabled, and `tooltip` can be resolved per row:\n\n- `Delete` is disabled on rows where `status === "single"`, with a per-row reason.\n- `Review PR` (a submenu) is disabled on Tanner’s row; the submenu does not open.\n- `Details` is always enabled and shows a static tooltip.'}}},args:{onRowClick:p(),secondaryRowActions:[{icon:`delete_outline`,label:`Delete`,disabled:e=>e.status===`single`,tooltip:e=>e.status===`single`?`You don't have permission to delete ${e.firstName}`:void 0,className:o.destructiveAction,onClick:p()},{icon:`code`,label:`Review PR`,disabled:e=>e.firstName===`Tanner`,tooltip:e=>e.firstName===`Tanner`?`No open pull request`:void 0,children:[{label:`Visual`,onClick:p()},{label:`Code`,onClick:p()}]},{icon:`info`,label:`Details`,tooltip:`Show details`,onClick:p()}]}},D={args:{selectable:!0,actions:[{icon:`alarm`,label:`Notify`,onClick:p()},{icon:`folder_open`,label:`Folder`,onClick:p()},{icon:`delete_outline`,label:`Delete`,onClick:p()}]}},O=[`Reorderable`,`CustomReorderColumnWidth`,`WithRowActions`,`WithColumnDisplay`,`ResizableColumnsWithRowActions`,`NonResizableColumnsWithRowActions`,`WithConditionallyHiddenActions`,`WithConditionallyDisabledActions`,`WithNestedSecondaryActions`,`WithDisabledActionReasons`,`WithBulkActions`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		reorderable: true,
		onOrderChange: fn(),
	},
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 5),
		reorderable: true,
		reorderableColumnWidth: 80,
		onOrderChange: fn(),
	},
}`,...g.parameters?.docs?.source},description:{story:`The reorder utility column is 60px by default. Pass a pixel width when the
drag-handle column needs more (or less) room. It is not user-resizable.`,...g.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		onRowClick: fn(),
		primaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: editClickHandler,
			},
			{
				icon: 'open_in_new',
				label: 'Open in New Window',
				disabled: (data) => data.firstName === 'Tanner',
				onClick: openInNewWindowClickHandler,
			},
		],
		secondaryRowActions: [
			{
				icon: 'delete_outline',
				label: 'Delete',
				tooltip: 'Delete this row',
				disabled: (data) => data.status === 'single',
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'info',
				label: 'Details',
				tooltip: 'Show details',
				onClick: fn(),
			},
			{
				icon: 'call',
				label: (row) => \`Call \${row.firstName}\`,
				onClick: fn(),
			},
		],
	},
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		columnDisplay: true,
		primaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: fn(),
			},
			{
				icon: 'open_in_new',
				label: 'Open in New Window',
				onClick: fn(),
			},
		],
		secondaryRowActions: [
			{
				icon: 'delete_outline',
				label: 'Delete',
				tooltip: 'Delete this row',
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'info',
				label: 'Details',
				tooltip: 'Show details',
				onClick: fn(),
			},
		],
	},
}`,...b.parameters?.docs?.source},description:{story:`With row actions, the Columns button follows the row actions column at the end of the header row.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	decorators: [narrowContainerDecorator],
	args: {
		resizableColumns: true,
		columns: [
			{ accessorKey: 'id', header: 'Person ID', size: 100 },
			{ accessorKey: 'firstName', header: 'First Name', size: 140 },
			{ accessorKey: 'lastName', header: 'Last Name', size: 140 },
			{ accessorKey: 'age', header: 'Age' },
			{ accessorKey: 'visits', header: 'Visits' },
			{ accessorKey: 'status', header: 'Status', size: 140 },
			{ accessorKey: 'progress', header: 'Profile Progress', size: 60 },
		],
		primaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: fn(),
			},
			{
				icon: 'open_in_new',
				label: 'Open in New Window',
				onClick: fn(),
			},
		],
		secondaryRowActions: [
			{
				icon: 'delete_outline',
				label: 'Delete',
				tooltip: 'Delete this row',
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'info',
				label: 'Details',
				tooltip: 'Show details',
				onClick: fn(),
			},
		],
	},
}`,...x.parameters?.docs?.source},description:{story:`Row actions get their own trailing column sized to the declared actions, so they are never clipped. Drag the last column to its minimum: the actions keep their room.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	decorators: [narrowContainerDecorator],
	args: {
		resizableColumns: false,
		columns: [
			{ accessorKey: 'id', header: 'Person ID', size: 100 },
			{ accessorKey: 'firstName', header: 'First Name', size: 140 },
			{ accessorKey: 'lastName', header: 'Last Name', size: 140 },
			{ accessorKey: 'age', header: 'Age' },
			{ accessorKey: 'visits', header: 'Visits' },
			{ accessorKey: 'status', header: 'Status', size: 140 },
			{ accessorKey: 'progress', header: 'Profile Progress', size: 60 },
		],
		primaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: fn(),
			},
			{
				icon: 'open_in_new',
				label: 'Open in New Window',
				onClick: fn(),
			},
		],
		secondaryRowActions: [
			{
				icon: 'delete_outline',
				label: 'Delete',
				tooltip: 'Delete this row',
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'info',
				label: 'Details',
				tooltip: 'Show details',
				onClick: fn(),
			},
		],
	},
}`,...S.parameters?.docs?.source},description:{story:`Columns barely fit the container; the table scrolls horizontally instead of squeezing the row actions column.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Row actions support a per-row \`hidden: (row) => boolean\` callback. Menus adapt to row state:\\n\\n' +
					'- \`single\` rows show **Approve** and **Delete**.\\n' +
					'- \`relationship\` rows show **Archive** (Delete is hidden — cannot delete live records).\\n' +
					'- \`complicated\` rows hide **Open in New Window**.\\n' +
					'- **Edit** and **Details** are always visible.',
			},
		},
	},
	args: {
		onRowClick: fn(),
		primaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: fn(),
			},
			{
				icon: 'open_in_new',
				label: 'Open in New Window',
				// hidden on 'complicated' rows (e.g. cannot open a record in a bad state)
				hidden: (data) => data.status === 'complicated',
				onClick: fn(),
			},
		],
		secondaryRowActions: [
			{
				icon: 'check_circle',
				label: 'Approve',
				// only shown on 'single' rows (pending approval)
				hidden: (data) => data.status !== 'single',
				onClick: fn(),
			},
			{
				icon: 'inventory_2',
				label: 'Archive',
				// only shown on 'relationship' rows (live records)
				hidden: (data) => data.status !== 'relationship',
				onClick: fn(),
			},
			{
				icon: 'delete_outline',
				label: 'Delete',
				// hidden on 'relationship' rows (cannot delete live records)
				hidden: (data) => data.status === 'relationship',
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'info',
				label: 'Details',
				onClick: fn(),
			},
		],
	},
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Row actions support a per-row \`disabled: (row) => boolean\` callback. Unlike \`hidden\`, disabled items remain visible but are not interactive:\\n\\n' +
					'- \`Open in New Window\` is disabled on rows where \`firstName === "Tanner"\`.\\n' +
					'- \`Delete\` is disabled on rows where \`status === "single"\`.\\n' +
					'- **Edit** and **Details** are always enabled.\\n\\n' +
					'The kebab trigger remains visible even when every secondary action on a row is disabled.',
			},
		},
	},
	args: {
		onRowClick: fn(),
		primaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: fn(),
			},
			{
				icon: 'open_in_new',
				label: 'Open in New Window',
				// disabled on Tanner's row (item stays visible but greyed out)
				disabled: (data) => data.firstName === 'Tanner',
				onClick: fn(),
			},
		],
		secondaryRowActions: [
			{
				icon: 'delete_outline',
				label: 'Delete',
				tooltip: 'Delete this row',
				// disabled on 'single' rows (destructive action guarded)
				disabled: (data) => data.status === 'single',
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'info',
				label: 'Details',
				tooltip: 'Show details',
				onClick: fn(),
			},
		],
	},
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'A secondary action can declare \`children\` instead of \`onClick\` to open a cascading submenu. Children support the same \`hidden\`, \`disabled\`, \`tooltip\` and \`className\` options, and receive the row data in \`onClick\`:\\n\\n' +
					'- \`Review PR\` opens \`Visual\` / \`Code\`.\\n' +
					'- \`Filter by workflow\` opens the filter scopes; \`Custom\` is hidden on rows where \`status === "single"\`.\\n\\n' +
					'A parent whose children are all hidden is omitted from the menu.',
			},
		},
	},
	args: {
		onRowClick: fn(),
		secondaryRowActions: [
			{
				icon: 'edit',
				label: 'Edit',
				onClick: fn(),
			},
			{
				icon: 'code',
				label: 'Review PR',
				children: [
					{ label: 'Visual', onClick: fn() },
					{ label: 'Code', onClick: fn() },
				],
			},
			{
				icon: 'filter_list',
				label: 'Filter by workflow',
				children: [
					{ label: 'All versions', onClick: fn() },
					{ label: 'Direct parents', onClick: fn() },
					{ label: 'All parents', onClick: fn() },
					{ label: 'Direct children', onClick: fn() },
					{ label: 'All children', onClick: fn() },
					{
						label: 'Custom',
						hidden: (data) => data.status === 'single',
						onClick: fn(),
					},
				],
			},
		],
	},
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Pair \`disabled\` with \`tooltip\` to keep an unauthorized action visible while explaining why it is unavailable. The tooltip is shown on hover even when the item is disabled, and \`tooltip\` can be resolved per row:\\n\\n' +
					'- \`Delete\` is disabled on rows where \`status === "single"\`, with a per-row reason.\\n' +
					'- \`Review PR\` (a submenu) is disabled on Tanner’s row; the submenu does not open.\\n' +
					'- \`Details\` is always enabled and shows a static tooltip.',
			},
		},
	},
	args: {
		onRowClick: fn(),
		secondaryRowActions: [
			{
				icon: 'delete_outline',
				label: 'Delete',
				disabled: (data) => data.status === 'single',
				tooltip: (data) =>
					data.status === 'single' ? \`You don't have permission to delete \${data.firstName}\` : undefined,
				className: styles.destructiveAction,
				onClick: fn(),
			},
			{
				icon: 'code',
				label: 'Review PR',
				disabled: (data) => data.firstName === 'Tanner',
				tooltip: (data) => (data.firstName === 'Tanner' ? 'No open pull request' : undefined),
				children: [
					{ label: 'Visual', onClick: fn() },
					{ label: 'Code', onClick: fn() },
				],
			},
			{
				icon: 'info',
				label: 'Details',
				tooltip: 'Show details',
				onClick: fn(),
			},
		],
	},
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		selectable: true,
		actions: [
			{
				icon: 'alarm',
				label: 'Notify',
				onClick: fn(),
			},
			{
				icon: 'folder_open',
				label: 'Folder',
				onClick: fn(),
			},
			{
				icon: 'delete_outline',
				label: 'Delete',
				onClick: fn(),
			},
		],
	},
}`,...D.parameters?.docs?.source}}}})))()}k();export{g as CustomReorderColumnWidth,S as NonResizableColumnsWithRowActions,h as Reorderable,x as ResizableColumnsWithRowActions,D as WithBulkActions,b as WithColumnDisplay,w as WithConditionallyDisabledActions,C as WithConditionallyHiddenActions,E as WithDisabledActionReasons,T as WithNestedSecondaryActions,y as WithRowActions,O as __namedExportsOrder,m as default};