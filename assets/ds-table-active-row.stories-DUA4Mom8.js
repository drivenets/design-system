import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C9ZMo4aP.js";import{t as n}from"./react-D_lY8FQD.js";import{n as r,t as i}from"./ds-button-v3-D6CDASQB.js";import{n as a,t as o}from"./ds-typography-CZ7kBy68.js";import{n as s,t as c}from"./ds-stack-BXRmSEZK.js";import{n as l,t as u}from"./ds-table-BIDFJmRr.js";import{t as d}from"./ds-drawer-C1h5iVV4.js";import{t as f}from"./ds-drawer-Cge8Rntw.js";import{n as p,o as m,s as h,t as g}from"./story-decorators-C8MpXYFC.js";import{n as _,r as v,t as y}from"./story-data-CXQV6oLD.js";import{i as b,t as x}from"./components-Dkg3-4dn.js";var S,C,w,T,E,D,O;function k(){return(k=e((()=>{S=n(),f(),s(),r(),o(),l(),h(),v(),p(),x(),C=t(),{fn:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Table/Active Row`,tags:[`visual`],component:u,parameters:{layout:`fullscreen`,docs:{source:{type:`dynamic`}}},args:{columns:y,data:_,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:w()},decorators:[g]},E={args:{data:_.slice(0,10),activeRowId:`3`}},D={name:`Active Row with Drawer`,args:{data:_.slice(0,10)},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=S.useState(null),r=t?.id,o=!!r,s=e=>{let t=r===e.id;n(t?null:e)};return C.jsxs(C.Fragment,{children:[C.jsx(u,{...e,activeRowId:r,onRowClick:s}),C.jsx(d,{open:o,onOpenChange:e=>{e||n(null)},columns:4,position:`end`,children:t&&C.jsx(`div`,{className:m.drawerContent,children:C.jsxs(c,{direction:`column`,gap:24,children:[C.jsxs(c,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,children:[C.jsx(a,{variant:`heading2`,children:`Person Details`}),C.jsx(i,{variant:`tertiary`,size:`small`,icon:`close`,"aria-label":`Close drawer`,onClick:()=>n(null)})]}),C.jsxs(c,{direction:`column`,gap:16,children:[C.jsxs(c,{direction:`column`,gap:4,children:[C.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Full Name`}),C.jsxs(a,{variant:`body-md-reg`,children:[t.firstName,` `,t.lastName]})]}),C.jsxs(c,{direction:`column`,gap:4,children:[C.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Age`}),C.jsxs(a,{variant:`body-md-reg`,children:[t.age,` years old`]})]}),C.jsxs(c,{direction:`column`,gap:4,children:[C.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Visits`}),C.jsxs(a,{variant:`body-md-reg`,children:[t.visits,` visits`]})]}),C.jsxs(c,{direction:`column`,gap:4,children:[C.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Status`}),C.jsx(a,{variant:`body-md-reg`,children:t.status.charAt(0).toUpperCase()+t.status.slice(1)})]}),C.jsxs(c,{direction:`column`,gap:4,children:[C.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Profile Progress`}),C.jsx(b,{value:t.progress})]})]})]})})})]})}},O=[`ActiveRow`,`WithDrawerAndActiveRow`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    data: defaultData.slice(0, 10),
    activeRowId: '3'
  }
}`,...E.parameters?.docs?.source},description:{story:`Pass \`activeRowId\` to highlight a single row independently of selection. The
highlight persists until you change or clear the id — useful for marking the
record a side panel or detail view is currently showing.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Active Row with Drawer',
  args: {
    data: defaultData.slice(0, 10)
  },
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
    const activeRowId = selectedPerson?.id;
    const isDrawerOpen = !!activeRowId;
    const handleRowClick = (person: Person) => {
      const isSameRow = activeRowId === person.id;
      setSelectedPerson(isSameRow ? null : person);
    };
    return <>
                <DsTable {...args} activeRowId={activeRowId} onRowClick={handleRowClick} />

                <DsDrawer open={isDrawerOpen} onOpenChange={open => {
        if (!open) {
          setSelectedPerson(null);
        }
      }} columns={4} position="end">
                    {selectedPerson && <div className={styles.drawerContent}>
                            <DsStack direction="column" gap={24}>
                                <DsStack direction="row" justifyContent="space-between" alignItems="center">
                                    <DsTypography variant="heading2">Person Details</DsTypography>
                                    <DsButtonV3 variant="tertiary" size="small" icon="close" aria-label="Close drawer" onClick={() => setSelectedPerson(null)} />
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
                        </div>}
                </DsDrawer>
            </>;
  }
}`,...D.parameters?.docs?.source},description:{story:"Pass `activeRowId` to keep a row highlighted independently of selection —\nideal for a master/detail layout where clicking a row opens a drawer. Track\nthe clicked record in state, derive `activeRowId` from it, and clear it when\nthe drawer closes. Clicking the active row again toggles the drawer shut.",...D.parameters?.docs?.description}}}})))()}k();export{E as ActiveRow,D as WithDrawerAndActiveRow,O as __namedExportsOrder,T as default};