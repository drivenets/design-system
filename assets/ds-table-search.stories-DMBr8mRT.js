import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-DNl33Uiy.js";import{n as f,t}from"./runtime-CYU-3j_U.js";import{t as i}from"./react-DDri-pVZ.js";import{n as l,t as o}from"./ds-icon-DyosC_hg.js";import{n as s,t as c}from"./ds-stack-WzU1PcWg.js";import{a,n as u,t as d}from"./ds-table-BdA0HhZq.js";import{r}from"./ds-text-input.types-CdhEraYW.js";import{t as p}from"./ds-text-input-DC7HuwgM.js";import{t as m}from"./ds-smart-tabs-jnOAWYSL.js";import{t as h}from"./ds-smart-tabs-B7uX9Mqp.js";import{n as g,t as _}from"./story-decorators-B5XK1CK6.js";import{n as v,r as y,t as b}from"./story-data-HI7Ud63s.js";import{n as x,t as S}from"./components-HjJMpXBI.js";var C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),C=i(),o(),h(),s(),p(),u(),y(),g(),S(),a(),w=n(),f(),{fn:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Table/Search`,tags:[`visual`],component:d,parameters:{layout:`fullscreen`},args:{columns:b,data:v,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:T()},decorators:[_]},D={name:`Search — Global Input`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[n,f]=C.useState(``),t=C.useMemo(()=>{if(!n)return e.data;let f=n.toLowerCase();return e.data.filter(e=>Object.values(e).some(e=>String(e).toLowerCase().includes(f)))},[n,e.data]);return w.jsxs(c,{direction:`column`,gap:16,children:[w.jsx(c,{width:`300px`,children:w.jsx(r,{value:n,onValueChange:f,placeholder:`Search all columns...`,slots:{startAdornment:w.jsx(l,{icon:`search`,size:`small`})}})}),w.jsx(d,{...e,data:t})]})}},O={name:`Tabs — Status Filter`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[n,f]=C.useState([]),[t,i]=C.useState(`all`),l=e=>{i(e),f(e===`all`?[]:[{id:`status`,value:e}])},o=e=>{switch(e){case`relationship`:return`favorite`;case`complicated`:return`psychology`;default:return`person`}},s={accessorKey:`status`,header:`Status`,cell:e=>{let n=e.getValue(),f=o(n);return w.jsx(x,{icon:f,label:n})}},a=e.columns.map(e=>e.accessorKey===`status`?s:e);return w.jsxs(c,{direction:`column`,gap:16,flex:`1`,children:[w.jsxs(m,{activeTab:t,onTabClick:l,children:[w.jsx(m.Tab,{label:`All People`,value:`all`,icon:`groups`,color:`dark-blue`,content:v.length}),w.jsx(m.Tab,{label:`In a Relationship`,value:`relationship`,icon:`favorite`,color:`green`,content:v.filter(e=>e.status===`relationship`).length}),w.jsx(m.Tab,{label:`It's Complicated`,value:`complicated`,icon:`psychology`,color:`red`,content:v.filter(e=>e.status===`complicated`).length}),w.jsx(m.Tab,{label:`Single`,value:`single`,icon:`person`,color:`gray`,content:v.filter(e=>e.status===`single`).length})]}),w.jsx(d,{...e,columns:a,columnFilters:n,onColumnFiltersChange:f})]})}},k=[`AdvancedSearch`,`TabFilters`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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