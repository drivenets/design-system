import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-wy9TnVXI.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-typography-BOzPa9KC.js";import{n as a,t as o}from"./ds-stack-0j7wFm_M.js";import{a as s,n as c,t as l}from"./ds-table-BdoT4yAn.js";import{n as u,t as d}from"./story-decorators-iI6pePEW.js";import{n as f,r as p}from"./story-data-CwiYrfWD.js";import{n as m,t as h}from"./story-data-generator-D6qJ9M0L.js";var g,_;function v(){return(v=e((()=>{g=`_wrapper_i6q70_1`,_={wrapper:g}})))()}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{y=n(),c(),a(),i(),p(),m(),u(),v(),s(),b=t(),{fn:x}=__STORYBOOK_MODULE_TEST__,S=[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:180},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:180},{accessorKey:`age`,header:`Age`,cell:e=>e.getValue(),size:140},{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),size:160},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:200},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue(),size:160}],C={title:`Components/Table/Sticky Columns`,tags:[`visual`],component:l,parameters:{layout:`fullscreen`},args:{columns:S,data:f,onRowClick:x()},decorators:[e=>d(()=>(0,b.jsx)(`div`,{className:_.wrapper,children:(0,b.jsx)(e,{})}))]},w={args:{stickyColumns:{left:[`firstName`],right:[`status`]}}},T={args:{stickyColumns:{left:[`firstName`],right:[`status`]},selectable:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:x()},{icon:`download`,label:`Download`,onClick:x()}],secondaryRowActions:[{icon:`delete`,label:`Delete`,onClick:x()}]}},E={args:{columnDisplay:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:x()},{icon:`download`,label:`Download`,onClick:x()}]}},D={args:{columnDisplay:!0,primaryRowActions:[{icon:`edit`,label:`Edit`,onClick:x()},{icon:`download`,label:`Download`,onClick:x()}]},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,y.useState)({lastName:!1}),[r,i]=(0,y.useState)({left:[`firstName`,`lastName`]});return(0,b.jsx)(l,{...e,columnVisibility:t,onColumnVisibilityChange:n,stickyColumns:r,onStickyColumnsChange:i})}},O={args:{columns:[{id:`identity`,header:`Identity`,columns:[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:160},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:160}]},{id:`activity`,header:`Activity`,columns:[{accessorKey:`age`,header:`Age`,cell:e=>e.getValue(),size:140},{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),size:160},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:200}]},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue(),size:160}],columnDisplay:!0},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,y.useState)({visits:!1}),[r,i]=(0,y.useState)({left:[`identity`]});return(0,b.jsx)(l,{...e,columnVisibility:t,onColumnVisibilityChange:n,stickyColumns:r,onStickyColumnsChange:i})}},k={args:{columns:[{id:`identity`,header:`Identity`,columns:[{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),size:160},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),size:160}]},{id:`activity`,header:`Activity`,columns:[{accessorKey:`age`,header:`Age`,cell:e=>e.getValue(),size:140},{accessorKey:`visits`,header:`Visits`,cell:e=>e.getValue(),size:160},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>`${String(e.getValue())}%`,size:200}]},{accessorKey:`status`,header:`Status`,cell:e=>e.getValue(),size:160}],stickyColumns:{left:[`identity`]}}},A={args:{resizableColumns:!0,stickyColumns:{left:[`firstName`,`lastName`],right:[`status`]}}},j={args:{virtualized:!0,selectable:!0,stickyColumns:{left:[`firstName`],right:[`status`]}},parameters:{docs:{source:{type:`code`}}},render:function(e){let[t]=(0,y.useState)(()=>h(0,1e3,[]).data);return(0,b.jsx)(l,{...e,data:t})}},M={args:{stickyColumns:{left:[`firstName`]},expandable:!0},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=(0,y.useRef)(null);return(0,y.useEffect)(()=>{t.current?.expandRows([`1`])},[]),(0,b.jsx)(l,{...e,ref:t,renderExpandedRow:e=>(0,b.jsxs)(o,{direction:`column`,gap:`var(--xs)`,children:[(0,b.jsxs)(r,{variant:`body-sm-semi-bold`,children:[`Recent visits for `,e.firstName,` `,e.lastName]}),(0,b.jsx)(l,{columns:[{accessorKey:`firstName`,header:`First Name`,size:180},{accessorKey:`lastName`,header:`Last Name`,size:180},{accessorKey:`age`,header:`Age`,size:140},{accessorKey:`visits`,header:`Visits`,size:160},{accessorKey:`status`,header:`Status`,size:160}],data:f.slice(0,2),stickyColumns:{left:[`firstName`]}})]})})}},N={args:{expandable:!0,secondaryRowActions:[{icon:`delete`,label:`Delete`,onClick:x()}]},parameters:{docs:{source:{type:`code`}}},render:function(e){let t=(0,y.useRef)(null);return(0,y.useEffect)(()=>{t.current?.expandRows([`1`])},[]),(0,b.jsx)(l,{...e,ref:t,renderExpandedRow:()=>(0,b.jsx)(l,{columns:S,data:f.slice(0,2),expandable:!0,renderExpandedRow:()=>null,secondaryRowActions:[{icon:`delete`,label:`Delete`,onClick:x()}],stickyUtilityColumns:{left:!1,right:!1}})})}},P={args:{stickyColumns:{left:[`firstName`]},reorderable:!0,onOrderChange:x()}},F=[`Default`,`WithRowActions`,`ColumnDisplay`,`ColumnDisplayWithSavedState`,`ColumnDisplayWithColumnGroups`,`ColumnGroups`,`Resizable`,`Virtualized`,`Expandable`,`StickyUtilityColumns`,`Reorderable`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    stickyColumns: {
      left: ['firstName'],
      right: ['status']
    }
  }
}`,...w.parameters?.docs?.source},description:{story:"Keep key columns in view while the table scrolls horizontally. `left`\ncolumns stick to the left edge and `right` columns to the right edge, in\narray order. A divider shows on a sticky edge only while content is\nscrolled under it. Passing `stickyColumns` controls the state; omit it to\nlet the table keep its own. Sticky columns wider than the visible width are\nnot supported.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    stickyColumns: {
      left: ['firstName'],
      right: ['status']
    },
    selectable: true,
    primaryRowActions: [{
      icon: 'edit',
      label: 'Edit',
      onClick: fn()
    }, {
      icon: 'download',
      label: 'Download',
      onClick: fn()
    }],
    secondaryRowActions: [{
      icon: 'delete',
      label: 'Delete',
      onClick: fn()
    }]
  }
}`,...T.parameters?.docs?.source},description:{story:`Utility columns are sticky by default: selection and expansion stay on the left
before the consumer columns, and row actions stay on the right after them.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    columnDisplay: true,
    primaryRowActions: [{
      icon: 'edit',
      label: 'Edit',
      onClick: fn()
    }, {
      icon: 'download',
      label: 'Download',
      onClick: fn()
    }]
  }
}`,...E.parameters?.docs?.source},description:{story:`With \`columnDisplay\`, the Columns button in the header lists every column.
Its checkbox shows or hides the column, and the sticky toggle next to it
makes the column sticky on the left. The toggle appears on hover or focus
and stays visible while the column is sticky. A hidden sticky column stays listed in
\`stickyColumns\` and is sticky again once shown.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    columnDisplay: true,
    primaryRowActions: [{
      icon: 'edit',
      label: 'Edit',
      onClick: fn()
    }, {
      icon: 'download',
      label: 'Download',
      onClick: fn()
    }]
  },
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({
      lastName: false
    });
    const [stickyColumns, setStickyColumns] = useState<DsTableStickyColumns>({
      left: ['firstName', 'lastName']
    });
    return <DsTable {...args} columnVisibility={columnVisibility} onColumnVisibilityChange={setColumnVisibility} stickyColumns={stickyColumns} onStickyColumnsChange={setStickyColumns} />;
  }
}`,...D.parameters?.docs?.source},description:{story:"Pass `columnVisibility` and `stickyColumns` with their callbacks to restore\nand persist the user's choice. Here First Name and Last Name start sticky,\nand Last Name starts hidden, so showing it again makes it sticky right away.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    columns: [{
      id: 'identity',
      header: 'Identity',
      columns: [{
        accessorKey: 'firstName',
        header: 'First Name',
        cell: info => info.getValue<string>(),
        size: 160
      }, {
        accessorKey: 'lastName',
        header: 'Last Name',
        cell: info => info.getValue<string>(),
        size: 160
      }]
    }, {
      id: 'activity',
      header: 'Activity',
      columns: [{
        accessorKey: 'age',
        header: 'Age',
        cell: info => info.getValue<number>(),
        size: 140
      }, {
        accessorKey: 'visits',
        header: 'Visits',
        cell: info => info.getValue<number>(),
        size: 160
      }, {
        accessorKey: 'progress',
        header: 'Profile Progress',
        cell: info => \`\${String(info.getValue<number>())}%\`,
        size: 200
      }]
    }, {
      accessorKey: 'status',
      header: 'Status',
      cell: info => info.getValue(),
      size: 160
    }],
    columnDisplay: true
  },
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({
      visits: false
    });
    const [stickyColumns, setStickyColumns] = useState<DsTableStickyColumns>({
      left: ['identity']
    });
    return <DsTable {...args} columnVisibility={columnVisibility} onColumnVisibilityChange={setColumnVisibility} stickyColumns={stickyColumns} onStickyColumnsChange={setStickyColumns} />;
  }
}`,...O.parameters?.docs?.source},description:{story:`With column groups, only the top-level rows (a group or an ungrouped
column) have a sticky toggle, because making any leaf sticky makes its whole
top-level group sticky. Here the Identity group starts sticky and Visits
starts hidden.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    columns: [{
      id: 'identity',
      header: 'Identity',
      columns: [{
        accessorKey: 'firstName',
        header: 'First Name',
        cell: info => info.getValue<string>(),
        size: 160
      }, {
        accessorKey: 'lastName',
        header: 'Last Name',
        cell: info => info.getValue<string>(),
        size: 160
      }]
    }, {
      id: 'activity',
      header: 'Activity',
      columns: [{
        accessorKey: 'age',
        header: 'Age',
        cell: info => info.getValue<number>(),
        size: 140
      }, {
        accessorKey: 'visits',
        header: 'Visits',
        cell: info => info.getValue<number>(),
        size: 160
      }, {
        accessorKey: 'progress',
        header: 'Profile Progress',
        cell: info => \`\${String(info.getValue<number>())}%\`,
        size: 200
      }]
    }, {
      accessorKey: 'status',
      header: 'Status',
      cell: info => info.getValue(),
      size: 160
    }],
    stickyColumns: {
      left: ['identity']
    }
  }
}`,...k.parameters?.docs?.source},description:{story:`Listing a group id, or any leaf of a group, makes every leaf of that
top-level group sticky. The group header renders once and sticks with its leaves.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    resizableColumns: true,
    stickyColumns: {
      left: ['firstName', 'lastName'],
      right: ['status']
    }
  }
}`,...A.parameters?.docs?.source},description:{story:`Sticky columns stay resizable. Resizing one moves the sticky columns after
it live during the drag.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    virtualized: true,
    selectable: true,
    stickyColumns: {
      left: ['firstName'],
      right: ['status']
    }
  },
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [data] = useState(() => generatePersonData(0, 1_000, []).data);
    return <DsTable {...args} data={data} />;
  }
}`,...j.parameters?.docs?.source},description:{story:`Sticky columns work with virtualization and infinite scroll. A virtualized
table takes its height from its parent, so the parent needs a bounded
height.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    stickyColumns: {
      left: ['firstName']
    },
    expandable: true
  },
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const tableRef = useRef<DsTableApi<Person>>(null);
    useEffect(() => {
      tableRef.current?.expandRows(['1']);
    }, []);
    return <DsTable {...args} ref={tableRef} renderExpandedRow={row => <DsStack direction="column" gap="var(--xs)">
                        <DsTypography variant="body-sm-semi-bold">
                            Recent visits for {row.firstName} {row.lastName}
                        </DsTypography>
                        <DsTable columns={[{
        accessorKey: 'firstName',
        header: 'First Name',
        size: 180
      }, {
        accessorKey: 'lastName',
        header: 'Last Name',
        size: 180
      }, {
        accessorKey: 'age',
        header: 'Age',
        size: 140
      }, {
        accessorKey: 'visits',
        header: 'Visits',
        size: 160
      }, {
        accessorKey: 'status',
        header: 'Status',
        size: 160
      }]} data={defaultData.slice(0, 2)} stickyColumns={{
        left: ['firstName']
      }} />
                    </DsStack>} />;
  }
}`,...M.parameters?.docs?.source},description:{story:`Expanded row content stays in the visible area while the table scrolls
horizontally, and its background spans the full row. A nested table fits the
visible width, scrolls on its own and keeps its own sticky columns.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    expandable: true,
    secondaryRowActions: [{
      icon: 'delete',
      label: 'Delete',
      onClick: fn()
    }]
  },
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const tableRef = useRef<DsTableApi<Person>>(null);
    useEffect(() => {
      tableRef.current?.expandRows(['1']);
    }, []);
    return <DsTable {...args} ref={tableRef} renderExpandedRow={() => <DsTable columns={wideColumns} data={defaultData.slice(0, 2)} expandable renderExpandedRow={() => null} secondaryRowActions={[{
      icon: 'delete',
      label: 'Delete',
      onClick: fn()
    }]} stickyUtilityColumns={{
      left: false,
      right: false
    }} />} />;
  }
}`,...N.parameters?.docs?.source},description:{story:"`stickyUtilityColumns` lets the expander, select and reorder columns (`left`)\nor the row actions column (`right`) scroll with the content. Here a table\nnested in an expanded row turns both off, so its expander and row actions\nscroll with its cells. A side stays sticky while `stickyColumns` has columns\non it.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    stickyColumns: {
      left: ['firstName']
    },
    reorderable: true,
    onOrderChange: fn()
  }
}`,...P.parameters?.docs?.source},description:{story:`Drag-to-reorder keeps working: the drag handle column is sticky left, before
the consumer sticky columns.`,...P.parameters?.docs?.description}}}})))()}I();export{E as ColumnDisplay,O as ColumnDisplayWithColumnGroups,D as ColumnDisplayWithSavedState,k as ColumnGroups,w as Default,M as Expandable,P as Reorderable,A as Resizable,N as StickyUtilityColumns,j as Virtualized,T as WithRowActions,F as __namedExportsOrder,C as default};