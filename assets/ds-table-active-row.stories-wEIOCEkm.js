import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xfREmob8.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-button-v3-CbC7GlDp.js";import{n as s,t as c}from"./ds-typography-Co5PAjoh.js";import{n as l,t as u}from"./ds-stack-DplwO2x1.js";import{n as d,t as f}from"./ds-table-CSgugU6H.js";import{t as p}from"./ds-drawer-DymWZcyX.js";import{t as m}from"./ds-drawer-B1or5JO2.js";import{n as h,o as g,s as _,t as v}from"./story-decorators-CB5hB9Rs.js";import{n as y,r as b,t as x}from"./story-data-BBj7WfKR.js";import{i as S,t as C}from"./components-DYROrVD8.js";var w,T,E,D,O,k,A;function j(){return(j=e((()=>{r(),w=i(),m(),l(),a(),c(),d(),_(),b(),h(),C(),T=t(),n(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Components/Table/Active Row`,tags:[`visual`],component:f,parameters:{layout:`fullscreen`,docs:{source:{type:`dynamic`}}},args:{columns:x,data:y,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:E()},decorators:[v]},O={args:{data:y.slice(0,10),activeRowId:`3`}},k={name:`Active Row with Drawer`,args:{data:y.slice(0,10)},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=w.useState(null),r=t?.id,i=!!r,a=e=>{let t=r===e.id;n(t?null:e)};return T.jsxs(T.Fragment,{children:[T.jsx(f,{...e,activeRowId:r,onRowClick:a}),T.jsx(p,{open:i,onOpenChange:e=>{e||n(null)},columns:4,position:`end`,children:t&&T.jsx(`div`,{className:g.drawerContent,children:T.jsxs(u,{direction:`column`,gap:24,children:[T.jsxs(u,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,children:[T.jsx(s,{variant:`heading2`,children:`Person Details`}),T.jsx(o,{variant:`tertiary`,size:`small`,icon:`close`,"aria-label":`Close drawer`,onClick:()=>n(null)})]}),T.jsxs(u,{direction:`column`,gap:16,children:[T.jsxs(u,{direction:`column`,gap:4,children:[T.jsx(s,{variant:`body-sm-md`,color:`secondary`,children:`Full Name`}),T.jsxs(s,{variant:`body-md-reg`,children:[t.firstName,` `,t.lastName]})]}),T.jsxs(u,{direction:`column`,gap:4,children:[T.jsx(s,{variant:`body-sm-md`,color:`secondary`,children:`Age`}),T.jsxs(s,{variant:`body-md-reg`,children:[t.age,` years old`]})]}),T.jsxs(u,{direction:`column`,gap:4,children:[T.jsx(s,{variant:`body-sm-md`,color:`secondary`,children:`Visits`}),T.jsxs(s,{variant:`body-md-reg`,children:[t.visits,` visits`]})]}),T.jsxs(u,{direction:`column`,gap:4,children:[T.jsx(s,{variant:`body-sm-md`,color:`secondary`,children:`Status`}),T.jsx(s,{variant:`body-md-reg`,children:t.status.charAt(0).toUpperCase()+t.status.slice(1)})]}),T.jsxs(u,{direction:`column`,gap:4,children:[T.jsx(s,{variant:`body-sm-md`,color:`secondary`,children:`Profile Progress`}),T.jsx(S,{value:t.progress})]})]})]})})})]})}},A=[`ActiveRow`,`WithDrawerAndActiveRow`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		data: defaultData.slice(0, 10),
		activeRowId: '3',
	},
}`,...O.parameters?.docs?.source},description:{story:`Pass \`activeRowId\` to highlight a single row independently of selection. The
highlight persists until you change or clear the id — useful for marking the
record a side panel or detail view is currently showing.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	name: 'Active Row with Drawer',
	args: {
		data: defaultData.slice(0, 10),
	},
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

		const activeRowId = selectedPerson?.id;
		const isDrawerOpen = !!activeRowId;

		const handleRowClick = (person: Person) => {
			const isSameRow = activeRowId === person.id;

			setSelectedPerson(isSameRow ? null : person);
		};

		return (
			<>
				<DsTable {...args} activeRowId={activeRowId} onRowClick={handleRowClick} />

				<DsDrawer
					open={isDrawerOpen}
					onOpenChange={(open) => {
						if (!open) {
							setSelectedPerson(null);
						}
					}}
					columns={4}
					position="end"
				>
					{selectedPerson && (
						<div className={styles.drawerContent}>
							<DsStack direction="column" gap={24}>
								<DsStack direction="row" justifyContent="space-between" alignItems="center">
									<DsTypography variant="heading2">Person Details</DsTypography>
									<DsButtonV3
										variant="tertiary"
										size="small"
										icon="close"
										aria-label="Close drawer"
										onClick={() => setSelectedPerson(null)}
									/>
								</DsStack>

								<DsStack direction="column" gap={16}>
									<DsStack direction="column" gap={4}>
										<DsTypography variant="body-sm-md" color="secondary">
											Full Name
										</DsTypography>
										<DsTypography variant="body-md-reg">
											{selectedPerson.firstName} {selectedPerson.lastName}
										</DsTypography>
									</DsStack>

									<DsStack direction="column" gap={4}>
										<DsTypography variant="body-sm-md" color="secondary">
											Age
										</DsTypography>
										<DsTypography variant="body-md-reg">{selectedPerson.age} years old</DsTypography>
									</DsStack>

									<DsStack direction="column" gap={4}>
										<DsTypography variant="body-sm-md" color="secondary">
											Visits
										</DsTypography>
										<DsTypography variant="body-md-reg">{selectedPerson.visits} visits</DsTypography>
									</DsStack>

									<DsStack direction="column" gap={4}>
										<DsTypography variant="body-sm-md" color="secondary">
											Status
										</DsTypography>
										<DsTypography variant="body-md-reg">
											{selectedPerson.status.charAt(0).toUpperCase() + selectedPerson.status.slice(1)}
										</DsTypography>
									</DsStack>

									<DsStack direction="column" gap={4}>
										<DsTypography variant="body-sm-md" color="secondary">
											Profile Progress
										</DsTypography>
										<ProgressInfographic value={selectedPerson.progress} />
									</DsStack>
								</DsStack>
							</DsStack>
						</div>
					)}
				</DsDrawer>
			</>
		);
	},
}`,...k.parameters?.docs?.source},description:{story:"Pass `activeRowId` to keep a row highlighted independently of selection —\nideal for a master/detail layout where clicking a row opens a drawer. Track\nthe clicked record in state, derive `activeRowId` from it, and clear it when\nthe drawer closes. Clicking the active row again toggles the drawer shut.",...k.parameters?.docs?.description}}}})))()}j();export{O as ActiveRow,k as WithDrawerAndActiveRow,A as __namedExportsOrder,D as default};