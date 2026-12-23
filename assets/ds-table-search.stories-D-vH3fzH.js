import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xfREmob8.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-icon-D0Z3sbNl.js";import{n as s,t as c}from"./ds-stack-DplwO2x1.js";import{a as l,n as u,t as d}from"./ds-table-CSgugU6H.js";import{r as f}from"./ds-text-input.types-DFk0UzqT.js";import{t as p}from"./ds-text-input-CMlOmdn1.js";import{t as m}from"./ds-smart-tabs-Uv1CkO6g.js";import{t as h}from"./ds-smart-tabs-DAN6FhgP.js";import{n as g,t as _}from"./story-decorators-CB5hB9Rs.js";import{n as v,r as y,t as b}from"./story-data-BBj7WfKR.js";import{n as x,t as S}from"./components-DYROrVD8.js";var C,w,T,E,D,O,k;function A(){return(A=e((()=>{r(),C=i(),o(),h(),s(),p(),u(),y(),g(),S(),l(),w=t(),n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Table/Search`,tags:[`visual`],component:d,parameters:{layout:`fullscreen`},args:{columns:b,data:v,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:T()},decorators:[_]},D={name:`Search — Global Input`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=C.useState(``),r=C.useMemo(()=>{if(!t)return e.data;let n=t.toLowerCase();return e.data.filter(e=>Object.values(e).some(e=>String(e).toLowerCase().includes(n)))},[t,e.data]);return w.jsxs(c,{direction:`column`,gap:16,children:[w.jsx(c,{width:`300px`,children:w.jsx(f,{value:t,onValueChange:n,placeholder:`Search all columns...`,slots:{startAdornment:w.jsx(a,{icon:`search`,size:`small`})}})}),w.jsx(d,{...e,data:r})]})}},O={name:`Tabs — Status Filter`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=C.useState([]),[r,i]=C.useState(`all`),a=e=>{let t=e;i(t),n(t===`all`?[]:[{id:`status`,value:t}])},o=e=>{switch(e){case`relationship`:return`favorite`;case`complicated`:return`psychology`;default:return`person`}},s={accessorKey:`status`,header:`Status`,cell:e=>{let t=e.getValue(),n=o(t);return w.jsx(x,{icon:n,label:t})}},l=e.columns.map(e=>e.accessorKey===`status`?s:e);return w.jsxs(c,{direction:`column`,gap:16,flex:`1`,children:[w.jsxs(m,{activeTab:r,onTabClick:a,children:[w.jsx(m.Tab,{label:`All People`,value:`all`,icon:`groups`,color:`dark-blue`,content:v.length}),w.jsx(m.Tab,{label:`In a Relationship`,value:`relationship`,icon:`favorite`,color:`green`,content:v.filter(e=>e.status===`relationship`).length}),w.jsx(m.Tab,{label:`It's Complicated`,value:`complicated`,icon:`psychology`,color:`red`,content:v.filter(e=>e.status===`complicated`).length}),w.jsx(m.Tab,{label:`Single`,value:`single`,icon:`person`,color:`gray`,content:v.filter(e=>e.status===`single`).length})]}),w.jsx(d,{...e,columns:l,columnFilters:t,onColumnFiltersChange:n})]})}},k=[`AdvancedSearch`,`TabFilters`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	name: 'Search — Global Input',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [globalFilter, setGlobalFilter] = useState('');

		const filteredData = useMemo(() => {
			if (!globalFilter) {
				return args.data;
			}

			const lowercasedFilter = globalFilter.toLowerCase();

			return args.data.filter((row) => {
				return Object.values(row).some((value) => String(value).toLowerCase().includes(lowercasedFilter));
			});
		}, [globalFilter, args.data]);

		return (
			<DsStack direction="column" gap={16}>
				<DsStack width="300px">
					<DsTextInput
						value={globalFilter}
						onValueChange={setGlobalFilter}
						placeholder="Search all columns..."
						slots={{ startAdornment: <DsIcon icon="search" size="small" /> }}
					/>
				</DsStack>
				<DsTable {...args} data={filteredData} />
			</DsStack>
		);
	},
}`,...D.parameters?.docs?.source},description:{story:`Global search across every column, owned by the consumer. Keep the query in
state, derive the filtered rows, and pass them to \`data\` — the table stays a
pure presentational view of whatever rows you hand it.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	name: 'Tabs — Status Filter',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
		const [activeTab, setActiveTab] = useState<Status | 'all'>('all');

		const handleTabClick = (tabValue: string) => {
			const typedValue = tabValue as Status | 'all';
			setActiveTab(typedValue);
			if (typedValue === 'all') {
				setColumnFilters([]);
			} else {
				setColumnFilters([{ id: 'status', value: typedValue }]);
			}
		};

		const getStatusIcon = (status: Status): IconType => {
			switch (status) {
				case 'relationship':
					return 'favorite';
				case 'complicated':
					return 'psychology';
				default:
					return 'person';
			}
		};

		const statusColumnDef: DsColumnDef<Person> = {
			accessorKey: 'status',
			header: 'Status',
			cell: (info) => {
				const status = info.getValue() as Status;
				const icon = getStatusIcon(status);
				return <StatusItem icon={icon} label={status} />;
			},
		};

		const tableColumns = args.columns.map((col) =>
			(col as { accessorKey: string }).accessorKey === 'status' ? statusColumnDef : col,
		);

		return (
			<DsStack direction="column" gap={16} flex="1">
				<DsSmartTabs activeTab={activeTab} onTabClick={handleTabClick}>
					<DsSmartTabs.Tab
						label="All People"
						value="all"
						icon="groups"
						color="dark-blue"
						content={defaultData.length}
					/>
					<DsSmartTabs.Tab
						label="In a Relationship"
						value={'relationship'}
						icon="favorite"
						color="green"
						content={defaultData.filter((row) => row.status === 'relationship').length}
					/>
					<DsSmartTabs.Tab
						label="It's Complicated"
						value={'complicated'}
						icon="psychology"
						color="red"
						content={defaultData.filter((row) => row.status === 'complicated').length}
					/>
					<DsSmartTabs.Tab
						label="Single"
						value={'single'}
						icon="person"
						color="gray"
						content={defaultData.filter((row) => row.status === 'single').length}
					/>
				</DsSmartTabs>
				<DsTable
					{...args}
					columns={tableColumns}
					columnFilters={columnFilters}
					onColumnFiltersChange={setColumnFilters}
				/>
			</DsStack>
		);
	},
}`,...O.parameters?.docs?.source},description:{story:'Drive a column filter from a tab bar. `DsSmartTabs` owns the active tab; each\ntab maps to a `columnFilters` entry (or clears it for "All"). The table is\ncontrolled via `columnFilters` / `onColumnFiltersChange`.',...O.parameters?.docs?.description}}}})))()}A();export{D as AdvancedSearch,O as TabFilters,k as __namedExportsOrder,E as default};