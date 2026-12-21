import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C5biDzMb.js";import{t as n}from"./react-D_lY8FQD.js";import{n as r,t as i}from"./ds-button-v3-EP7X8JqG.js";import{n as a,t as o}from"./ds-typography-D8xTYR0s.js";import{n as s,t as c}from"./ds-stack-Dm6Kibr_.js";import{n as l,t as u}from"./ds-table-DzesRDBC.js";import{n as d,t as f}from"./story-decorators-BWPNcHGX.js";import{n as p,r as m,t as h}from"./story-data-04nILpXW.js";var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{g=n(),l(),s(),r(),o(),m(),d(),_=t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Table/Sorting`,component:u,parameters:{layout:`fullscreen`},args:{columns:h,data:p,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:v()},decorators:[f]},b={args:{initialSorting:[{id:`age`,desc:!0}],onSortingChange:v()}},x={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=g.useState([{id:`lastName`,desc:!1}]),[r,o]=g.useState(!0),[s]=t;return _.jsxs(c,{direction:`column`,gap:16,children:[_.jsxs(c,{direction:`row`,gap:8,alignItems:`center`,children:[_.jsx(i,{variant:`secondary`,size:`small`,onClick:()=>o(e=>!e),children:r?`Unmount table`:`Mount table`}),_.jsxs(a,{variant:`body-sm-reg`,color:`secondary`,children:[`Saved sort: `,s?`${s.id} ${s.desc?`desc`:`asc`}`:`None`]})]}),r&&_.jsx(u,{...e,initialSorting:t,onSortingChange:n})]})}},S={parameters:{docs:{source:{type:`code`}}},render:function(e){let t=g.useRef(null),[n,r]=g.useState([]),[o]=n;return _.jsxs(c,{direction:`column`,gap:16,children:[_.jsxs(a,{variant:`body-sm-reg`,color:`secondary`,children:[`Current sort: `,o?`${o.id} ${o.desc?`desc`:`asc`}`:`None`]}),_.jsxs(c,{direction:`row`,gap:8,flexWrap:`wrap`,children:[_.jsx(i,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([{id:`age`,desc:!0}]),children:`Sort by age, descending`}),_.jsx(i,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([{id:`firstName`,desc:!1}]),children:`Sort by first name, ascending`}),_.jsx(i,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([]),children:`Clear sort`})]}),_.jsx(u,{...e,ref:t,onSortingChange:r})]})}},C=[`InitialSorting`,`SaveAndRestoreSorting`,`SetSortingWithRef`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    initialSorting: [{
      id: 'age',
      desc: true
    }],
    onSortingChange: fn()
  }
}`,...b.parameters?.docs?.source},description:{story:`Start the table with a sort, for example one the user saved earlier. The table reads
\`initialSorting\` once when it mounts and keeps owning the sort afterwards: clicking a header
changes it, and later changes to the prop are ignored.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [sorting, setSorting] = useState<SortingState>([{
      id: 'lastName',
      desc: false
    }]);
    const [tableVisible, setTableVisible] = useState(true);
    const [savedSort] = sorting;
    return <DsStack direction="column" gap={16}>
                <DsStack direction="row" gap={8} alignItems="center">
                    <DsButtonV3 variant="secondary" size="small" onClick={() => setTableVisible(visible => !visible)}>
                        {tableVisible ? 'Unmount table' : 'Mount table'}
                    </DsButtonV3>
                    <DsTypography variant="body-sm-reg" color="secondary">
                        Saved sort: {savedSort ? \`\${savedSort.id} \${savedSort.desc ? 'desc' : 'asc'}\` : 'None'}
                    </DsTypography>
                </DsStack>

                {tableVisible && <DsTable {...args} initialSorting={sorting} onSortingChange={setSorting} />}
            </DsStack>;
  }
}`,...x.parameters?.docs?.source},description:{story:"Save the sort with `onSortingChange` and give it back to `initialSorting` the next time the\ntable mounts, so the sort survives the table being unmounted, for example when the user opens a\ndetail view and comes back.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const tableRef = useRef<DsTableApi<Person>>(null);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [currentSort] = sorting;
    return <DsStack direction="column" gap={16}>
                <DsTypography variant="body-sm-reg" color="secondary">
                    Current sort: {currentSort ? \`\${currentSort.id} \${currentSort.desc ? 'desc' : 'asc'}\` : 'None'}
                </DsTypography>

                <DsStack direction="row" gap={8} flexWrap="wrap">
                    <DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.setSorting([{
          id: 'age',
          desc: true
        }])}>
                        Sort by age, descending
                    </DsButtonV3>
                    <DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.setSorting([{
          id: 'firstName',
          desc: false
        }])}>
                        Sort by first name, ascending
                    </DsButtonV3>
                    <DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.setSorting([])}>
                        Clear sort
                    </DsButtonV3>
                </DsStack>

                <DsTable {...args} ref={tableRef} onSortingChange={setSorting} />
            </DsStack>;
  }
}`,...S.parameters?.docs?.source},description:{story:"Change the sort of a table that is already mounted with `setSorting` on the `ref`, for example\nto apply a saved view. It behaves as if the user had clicked the headers, so `onSortingChange`\nis called and the next header click continues from the new sort. `getSorting` returns the\ncurrent sort.",...S.parameters?.docs?.description}}}})))()}w();export{b as InitialSorting,x as SaveAndRestoreSorting,S as SetSortingWithRef,C as __namedExportsOrder,y as default};