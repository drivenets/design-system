import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ixd5UdKN.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-typography-GyJ4ifyQ.js";import{n as a,t as o}from"./ds-button-v3-NTJYL6Z1.js";import{n as s,t as c}from"./ds-stack-CsoSO8_X.js";import{n as l,t as u}from"./ds-table-Dc1ZJM_X.js";import{n as d,t as f}from"./story-decorators-2bPMFA7Y.js";import{n as p,r as m,t as h}from"./story-data-CulVZd_v.js";var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{g=n(),l(),s(),a(),i(),m(),d(),_=t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Table/Sorting`,component:u,parameters:{layout:`fullscreen`},args:{columns:h,data:p,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:v()},decorators:[f]},b={args:{initialSorting:[{id:`age`,desc:!0}],onSortingChange:v()}},x={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=(0,g.useState)([{id:`lastName`,desc:!1}]),[i,a]=(0,g.useState)(!0),[s]=t;return(0,_.jsxs)(c,{direction:`column`,gap:16,children:[(0,_.jsxs)(c,{direction:`row`,gap:8,alignItems:`center`,children:[(0,_.jsx)(o,{variant:`secondary`,size:`small`,onClick:()=>a(e=>!e),children:i?`Unmount table`:`Mount table`}),(0,_.jsxs)(r,{variant:`body-sm-reg`,color:`secondary`,children:[`Saved sort: `,s?`${s.id} ${s.desc?`desc`:`asc`}`:`None`]})]}),i&&(0,_.jsx)(u,{...e,initialSorting:t,onSortingChange:n})]})}},S={parameters:{docs:{source:{type:`code`}}},render:function(e){let t=(0,g.useRef)(null),[n,i]=(0,g.useState)([]),[a]=n;return(0,_.jsxs)(c,{direction:`column`,gap:16,children:[(0,_.jsxs)(r,{variant:`body-sm-reg`,color:`secondary`,children:[`Current sort: `,a?`${a.id} ${a.desc?`desc`:`asc`}`:`None`]}),(0,_.jsxs)(c,{direction:`row`,gap:8,flexWrap:`wrap`,children:[(0,_.jsx)(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([{id:`age`,desc:!0}]),children:`Sort by age, descending`}),(0,_.jsx)(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([{id:`firstName`,desc:!1}]),children:`Sort by first name, ascending`}),(0,_.jsx)(o,{variant:`secondary`,size:`small`,onClick:()=>t.current?.setSorting([]),children:`Clear sort`})]}),(0,_.jsx)(u,{...e,ref:t,onSortingChange:i})]})}},C=[`InitialSorting`,`SaveAndRestoreSorting`,`SetSortingWithRef`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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