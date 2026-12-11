import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C-QokMri.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-button-v3-B2Eal--K.js";import{n as a,t as o}from"./ds-stack-CQLg5kNX.js";import{a as s,n as c,t as l}from"./ds-table-HBSOEEf3.js";import{n as u,t as d}from"./story-decorators-C6Fulxbs.js";import{n as f,r as p}from"./story-data-DvgUgizk.js";var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{m=n(),c(),a(),r(),p(),u(),s(),h=t(),g=(e=!1)=>[{id:`identity`,header:`Identity`,meta:{group:{collapsible:!0,defaultCollapsed:e}},columns:[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),meta:{keepVisibleWhenCollapsed:!0}},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue()},{accessorKey:`age`,header:`Age`,cell:e=>e.getValue()}]},{id:`activity`,header:`Activity`,meta:{group:{collapsible:!0}},columns:[{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),meta:{keepVisibleWhenCollapsed:!0}},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue()},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`}]}],_={title:`Components/Table/Column Groups`,tags:[`visual`],component:l,parameters:{layout:`fullscreen`},args:{columns:g(),data:f,stickyHeader:!0,bordered:!0,fullWidth:!0,selectable:!0},decorators:[d]},v={args:{columns:g()}},y={args:{columns:g(!0)}},b={render:function(e){let[t,n]=(0,m.useState)([`activity`]);return(0,h.jsx)(l,{...e,collapsedColumnGroups:t,onCollapsedColumnGroupsChange:n})}},x={args:{columns:g(),controls:(0,h.jsxs)(o,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,width:`100%`,children:[(0,h.jsx)(i,{variant:`secondary`,size:`small`,children:`RED version V2`}),(0,h.jsxs)(o,{direction:`row`,gap:8,alignItems:`center`,children:[(0,h.jsx)(i,{variant:`secondary`,size:`small`,children:`Import RED`}),(0,h.jsx)(i,{variant:`secondary`,size:`small`,children:`Export RED`}),(0,h.jsx)(i,{size:`small`,children:`Actions`})]})]})}},S={args:{columnDisplay:!0,columns:[{id:`identity`,header:`Identity`,meta:{group:{collapsible:!0}},columns:[{accessorKey:`firstName`,header:`First Name`,enableHiding:!1,meta:{keepVisibleWhenCollapsed:!0}},{accessorKey:`lastName`,header:`Last Name`},{accessorKey:`age`,header:`Age`}]},{id:`activity`,header:`Activity`,meta:{group:{collapsible:!0}},columns:[{accessorKey:`visits`,header:`Visits`,meta:{keepVisibleWhenCollapsed:!0}},{accessorKey:`status`,header:`Status`},{accessorKey:`progress`,header:`Profile Progress`}]}]}},C=[`Default`,`InitiallyCollapsed`,`Controlled`,`WithControls`,`WithColumnDisplay`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    columns: buildColumns()
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    columns: buildColumns(true)
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [collapsed, setCollapsed] = useState<string[]>(['activity']);
    return <DsTable {...args} collapsedColumnGroups={collapsed} onCollapsedColumnGroupsChange={setCollapsed} />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    columns: buildColumns(),
    controls: <DsStack direction="row" justifyContent="space-between" alignItems="center" width="100%">
                <DsButtonV3 variant="secondary" size="small">
                    RED version V2
                </DsButtonV3>
                <DsStack direction="row" gap={8} alignItems="center">
                    <DsButtonV3 variant="secondary" size="small">
                        Import RED
                    </DsButtonV3>
                    <DsButtonV3 variant="secondary" size="small">
                        Export RED
                    </DsButtonV3>
                    <DsButtonV3 size="small">Actions</DsButtonV3>
                </DsStack>
            </DsStack>
  }
}`,...x.parameters?.docs?.source},description:{story:"The pinned `controls` slot renders above grouped, collapsible headers, confirming\nthe controls bar coexists with column groups and row selection.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    columnDisplay: true,
    columns: [{
      id: 'identity',
      header: 'Identity',
      meta: {
        group: {
          collapsible: true
        }
      },
      columns: [{
        accessorKey: 'firstName',
        header: 'First Name',
        enableHiding: false,
        meta: {
          keepVisibleWhenCollapsed: true
        }
      }, {
        accessorKey: 'lastName',
        header: 'Last Name'
      }, {
        accessorKey: 'age',
        header: 'Age'
      }]
    }, {
      id: 'activity',
      header: 'Activity',
      meta: {
        group: {
          collapsible: true
        }
      },
      columns: [{
        accessorKey: 'visits',
        header: 'Visits',
        meta: {
          keepVisibleWhenCollapsed: true
        }
      }, {
        accessorKey: 'status',
        header: 'Status'
      }, {
        accessorKey: 'progress',
        header: 'Profile Progress'
      }]
    }]
  }
}`,...S.parameters?.docs?.source},description:{story:`The Columns button sits at the end of the group headers row. Each group gets
a checkbox that toggles all of its columns and shows a partial state when
only some are visible. Columns with \`enableHiding: false\` are listed as locked.`,...S.parameters?.docs?.description}}}})))()}w();export{b as Controlled,v as Default,y as InitiallyCollapsed,S as WithColumnDisplay,x as WithControls,C as __namedExportsOrder,_ as default};