import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-DBEdYxeC.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./react-D_lY8FQD.js";import{t as o}from"./classnames-D2X9qOfg.js";import{n as s,t as c}from"./ds-icon-vmYUT0IS.js";import{n as l,t as u}from"./ds-button-v3-BYMNdjXM.js";import{n as d,t as f}from"./ds-typography-CZPH_QMz.js";import{n as p,t as m}from"./ds-stack-Bj_AGaVr.js";import{t as h}from"./ds-modal-e6au8Fg7.js";import{t as g}from"./ds-modal-CsXTTWw7.js";import{a as _,n as v,t as y}from"./ds-table-DOBIOqZA.js";import{r as b}from"./ds-text-input.types-C1AnxFis.js";import{t as x}from"./ds-text-input-BLDfM2Tp.js";import{n as S,t as ee}from"./ds-status-badge-DXg-ZoIj.js";import{n as te,t as ne}from"./ds-button-BsYjIorH.js";import{c as re,d as ie,i as ae,l as oe,n as se,o as ce,r as le,t as ue}from"./filters-XXyyZAR7.js";import{t as C}from"./ds-tag-filter-Cy3C9O70.js";import{t as de}from"./ds-tag-filter-DmDxR1g6.js";import{t as w}from"./ds-vertical-tabs-B7vAiPf2.js";import{t as et}from"./ds-vertical-tabs-BcYtPQEF.js";import{n as tt,o as T,s as nt,t as rt}from"./story-decorators-fiWTCqPg.js";var it,at,ot,E;function D(){return(D=t((()=>{it=`_avatar_gwtmy_1`,at=`_small_gwtmy_9`,ot=`_medium_gwtmy_13`,E={avatar:it,small:at,medium:ot}})))()}var O,k,A,j,M;function N(){return(N=t((()=>{O=e(o(),1),f(),D(),k=n(),A=[{bg:`#E3F2FD`,text:`#1976D2`},{bg:`#F3E5F5`,text:`#7B1FA2`},{bg:`#E8F5E9`,text:`#388E3C`}],j=e=>{let[t,n]=e.trim().split(` `);return t&&n?`${t[0]}${n[0]}`.toUpperCase():e.slice(0,2).toUpperCase()},M=({name:e,size:t=`small`,colorIndex:n=0})=>{let r=j(e),i=A[n%A.length];return k.jsx(`div`,{className:(0,O.default)(E.avatar,E[t]),style:{backgroundColor:i?.bg,color:i?.text},children:k.jsx(d,{variant:`body-xs-semi-bold`,children:r})})},M.__docgenInfo={description:``,methods:[],displayName:`UserAvatar`,props:{name:{required:!0,tsType:{name:`string`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'small' | 'medium'`,elements:[{name:`literal`,value:`'small'`},{name:`literal`,value:`'medium'`}]},description:``,defaultValue:{value:`'small'`,computed:!1}},colorIndex:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}}}}})))()}var P,F,I,L,R,z,st,ct,lt,ut,dt,en,B;function tn(){return(tn=t((()=>{P=`_container_1xmkv_1`,F=`_section_1xmkv_7`,I=`_header_1xmkv_14`,L=`_searchWrapper_1xmkv_20`,R=`_searchIcon_1xmkv_26`,z=`_searchInput_1xmkv_36`,st=`_editorList_1xmkv_40`,ct=`_editorItem_1xmkv_45`,lt=`_timeRangeOptions_1xmkv_51`,ut=`_radioOption_1xmkv_57`,dt=`_customDateRange_1xmkv_69`,en=`_dateInput_1xmkv_78`,B={container:P,section:F,header:I,searchWrapper:L,searchIcon:R,searchInput:z,editorList:st,editorItem:ct,timeRangeOptions:lt,radioOption:ut,customDateRange:dt,dateInput:en}})))()}var nn,V,rn,H;function an(){return(an=t((()=>{nn=a(),N(),re(),tn(),f(),ne(),c(),x(),V=n(),rn=[{value:`24h`,label:`24 hours`},{value:`week`,label:`Last week`},{value:`month`,label:`Last month`},{value:`3months`,label:`Last 3 months`},{value:`custom`,label:`Custom`}],H=({value:e,onChange:t,availableEditors:n})=>{let[r,i]=nn.useState(``),a=n.filter(e=>e.name.toLowerCase().includes(r.toLowerCase())).map(e=>({value:e.name,label:e.name,metadata:{colorIndex:e.colorIndex}})),o=a.filter(t=>e.editors.includes(t.value)),c=n=>{t({...e,editors:n.map(e=>e.value)})},l=n=>{t({...e,timeRange:n,...n!==`custom`&&{customFrom:void 0,customTo:void 0}})};return V.jsxs(`div`,{className:B.container,children:[V.jsxs(`div`,{className:B.section,children:[V.jsxs(`div`,{className:B.header,children:[V.jsx(d,{variant:`body-md-md`,children:`Editor`}),e.editors.length>0&&V.jsx(te,{design:`v1.2`,buttonType:`tertiary`,size:`small`,onClick:()=>{t({...e,editors:[]}),i(``)},children:`Clear`})]}),V.jsxs(`div`,{className:B.searchWrapper,children:[V.jsx(`div`,{className:B.searchIcon,children:V.jsx(s,{icon:`search`,size:`tiny`})}),V.jsx(b,{placeholder:`Search`,value:r,onValueChange:i,size:`default`,className:B.searchInput})]}),V.jsx(`div`,{className:B.editorList,children:V.jsx(oe,{items:a,selectedItems:o,onSelectionChange:c,renderer:e=>V.jsxs(`div`,{className:B.editorItem,children:[V.jsx(M,{name:e.label,size:`small`,colorIndex:e.metadata?.colorIndex||0}),V.jsx(d,{variant:`body-sm-reg`,children:e.label})]})})})]}),V.jsxs(`div`,{className:B.section,children:[V.jsxs(`div`,{className:B.header,children:[V.jsx(d,{variant:`body-md-md`,children:`Last edited`}),e.timeRange&&V.jsx(te,{design:`v1.2`,buttonType:`tertiary`,size:`small`,onClick:()=>{t({...e,timeRange:null,customFrom:void 0,customTo:void 0})},children:`Clear`})]}),V.jsx(`div`,{className:B.timeRangeOptions,children:rn.map(t=>V.jsxs(`label`,{className:B.radioOption,children:[V.jsx(`input`,{type:`radio`,name:`timeRange`,value:t.value,checked:e.timeRange===t.value,onChange:()=>l(t.value)}),V.jsx(d,{variant:`body-sm-reg`,children:t.label})]},t.value))}),e.timeRange===`custom`&&V.jsxs(`div`,{className:B.customDateRange,children:[V.jsxs(`div`,{className:B.dateInput,children:[V.jsx(d,{variant:`body-sm-reg`,children:`From`}),V.jsx(b,{type:`date`,value:e.customFrom||``,onValueChange:n=>t({...e,customFrom:n}),size:`default`})]}),V.jsxs(`div`,{className:B.dateInput,children:[V.jsx(d,{variant:`body-sm-reg`,children:`To`}),V.jsx(b,{type:`date`,value:e.customTo||``,onValueChange:n=>t({...e,customTo:n}),size:`default`})]})]})]})]})},H.__docgenInfo={description:``,methods:[],displayName:`LastEditedFilter`,props:{value:{required:!0,tsType:{name:`LastEditedFilterValue`},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(value: LastEditedFilterValue) => void`,signature:{arguments:[{type:{name:`LastEditedFilterValue`},name:`value`}],return:{name:`void`}}},description:``},availableEditors:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ name: string; colorIndex: number }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`colorIndex`,value:{name:`number`,required:!0}}]}}],raw:`Array<{ name: string; colorIndex: number }>`},description:``}}}})))()}var on,sn;function cn(){return(cn=t((()=>{on=`_container_7pp4u_1`,sn={container:on}})))()}var U,W;function ln(){return(ln=t((()=>{f(),N(),cn(),U=n(),W=({editor:e,timestamp:t,colorIndex:n=0})=>U.jsxs(`div`,{className:sn.container,children:[U.jsx(M,{name:e,size:`small`,colorIndex:n}),U.jsx(d,{variant:`body-sm-reg`,children:t})]}),W.__docgenInfo={description:``,methods:[],displayName:`LastEditedCell`,props:{editor:{required:!0,tsType:{name:`string`},description:``},timestamp:{required:!0,tsType:{name:`string`},description:``},colorIndex:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}}}}})))()}var G,un,dn,er,K,tr,nr,rr,ir,ar,q,J;function or(){return(or=t((()=>{ee(),c(),ue(),an(),ln(),G=n(),un=[{value:`active`,label:`Active`},{value:`running`,label:`Running`},{value:`pending`,label:`Pending`},{value:`draft`,label:`Draft`},{value:`inactive`,label:`Inactive`},{value:`warning`,label:`Warning`},{value:`failed`,label:`Failed`}],dn={active:`check_circle`,running:`change_circle`,pending:`pause_circle`,draft:`stylus_note`,inactive:`stop_circle`,warning:`warning`,failed:`cancel`},er=e=>dn[e],K=e=>{let t=er(e);return G.jsx(S,{icon:t,status:e,size:`small`})},tr=ce({id:`status`,label:`Status`,items:un,renderer:e=>K(e.value),chipLabelTemplate:e=>`Status: ${e.label}`,cellRenderer:e=>K(e)}),nr=ae({id:`runningCompleted`,label:`Running/Completed`,fields:{running:`Running`,completed:`Completed`},formatNumber:e=>e.toLocaleString(`en-US`),getRowValue:e=>e.getValue(`runningCompleted`)}),rr=[{name:`Marry Levin`,colorIndex:0},{name:`Emery Frank`,colorIndex:1},{name:`Ryan Franco`,colorIndex:2},{name:`Roger Dias`,colorIndex:0},{name:`Chance Booths`,colorIndex:1},{name:`Lindsey Westerner`,colorIndex:2},{name:`Ruben Stanton`,colorIndex:0},{name:`Erin Vertus`,colorIndex:1},{name:`Neil Sims`,colorIndex:2}],ir=(e,t,n)=>{let r=new Date;if(e===`custom`)return{from:t?new Date(t):null,to:n?new Date(n):null};if(!e)return{from:null,to:null};let i=new Date;switch(e){case`24h`:i.setHours(r.getHours()-24);break;case`week`:i.setDate(r.getDate()-7);break;case`month`:i.setMonth(r.getMonth()-1);break;case`3months`:i.setMonth(r.getMonth()-3)}return{from:i,to:r}},ar=e=>new Date(e),q=ie({id:`lastEdited`,label:`Last edited`,initialValue:{editors:[],timeRange:null,customFrom:void 0,customTo:void 0},filterFn:(e,t,n)=>{let r=e.getValue(t),{editors:i,timeRange:a,customFrom:o,customTo:s}=n,c=!0;i.length>0&&(c=i.includes(r.editor));let l=!0;if(a){let{from:e,to:t}=ir(a,o,s);if(e||t){let n=ar(r.timestamp);l=(!e||n>=e)&&(!t||n<=t)}}return c&&l},toChips:e=>{let t=[];if(e.editors.forEach(e=>{t.push({id:`editor-${e}`,label:`Editor: ${e}`,metadata:{key:`lastEdited`,type:`editor`,value:e}})}),e.timeRange){let n=``;switch(e.timeRange){case`24h`:n=`Last edited: Last 24 hours`;break;case`week`:n=`Last edited: Last week`;break;case`month`:n=`Last edited: Last month`;break;case`3months`:n=`Last edited: Last 3 months`;break;case`custom`:n=`Last edited: ${e.customFrom||`...`} to ${e.customTo||`...`}`}t.push({id:`timeRange`,label:n,metadata:{key:`lastEdited`,type:`timeRange`}})}return t},fromChip:(e,t)=>{let{type:n,value:r}=e.metadata||{};return n===`editor`?{...t,editors:t.editors.filter(e=>e!==r)}:n===`timeRange`?{...t,timeRange:null,customFrom:void 0,customTo:void 0}:t},getActiveFiltersCount:e=>{let t=e.editors.length;return e.timeRange&&(t+=1),t},renderFilter:(e,t)=>G.jsx(H,{value:e,onChange:t,availableEditors:rr}),cellRenderer:e=>G.jsx(W,{editor:e.editor,timestamp:e.timestamp,colorIndex:e.colorIndex})}),J=[tr,nr,q]})))()}var Y,X,sr,Z,cr,lr,ur,Q,$,dr;function ei(){return(ei=t((()=>{i(),Y=a(),c(),v(),_(),l(),g(),p(),et(),f(),de(),se(),or(),tt(),nt(),X=n(),r(),{fn:sr}=__STORYBOOK_MODULE_TEST__,Z=[{name:`Marry Levin`,colorIndex:0},{name:`Emery Frank`,colorIndex:1},{name:`Ryan Franco`,colorIndex:2},{name:`Roger Dias`,colorIndex:0},{name:`Lindsey Westerner`,colorIndex:1},{name:`Neil Sims`,colorIndex:2}],cr=[{id:`status`,accessorKey:`status`,header:`Status`,cell:e=>e.getValue()},{id:`name`,accessorKey:`name`,header:`Name`,cell:e=>e.getValue()},{id:`runningCompleted`,accessorKey:`runningCompleted`,header:`Running/completed`,cell:e=>{let t=e.getValue();return`${String(t.running)}/${String(t.completed)}`}},{id:`category`,accessorKey:`category`,header:`Category`,cell:e=>e.getValue()},{id:`version`,accessorKey:`version`,header:`Version`,cell:e=>e.getValue()},{id:`lastEdited`,accessorKey:`lastEdited`,header:`Last edited`}],lr=[{id:`1`,name:`Scheduled Config Backup`,status:`active`,runningCompleted:{running:3,completed:41},category:`Network Built`,version:`000.0003`,lastEdited:{editor:Z[0].name,timestamp:`2025-11-26T16:47:00`,colorIndex:Z[0].colorIndex}},{id:`2`,name:`Network Provisioning`,status:`running`,runningCompleted:{running:8,completed:14},category:`Network Built`,version:`000.0002`,lastEdited:{editor:Z[1].name,timestamp:`2025-11-26T15:32:00`,colorIndex:Z[1].colorIndex}},{id:`3`,name:`Service Provisioning`,status:`inactive`,runningCompleted:{running:0,completed:243},category:`Network Built`,version:`000.0033`,lastEdited:{editor:Z[2].name,timestamp:`2025-11-25T11:15:00`,colorIndex:Z[2].colorIndex}},{id:`4`,name:`Assign IPv4 Address`,status:`active`,runningCompleted:{running:14,completed:123},category:`Network Built`,version:`000.0001`,lastEdited:{editor:Z[3].name,timestamp:`2025-11-24T14:20:00`,colorIndex:Z[3].colorIndex}},{id:`5`,name:`Shutdown Decommissioned Device`,status:`active`,runningCompleted:{running:45,completed:45},category:`Optical Optimization`,version:`000.0022`,lastEdited:{editor:Z[4].name,timestamp:`2025-11-23T13:05:00`,colorIndex:Z[4].colorIndex}},{id:`6`,name:`Optical Power Level Calibration`,status:`draft`,runningCompleted:{running:99,completed:23},category:`Optical Optimization`,version:`000.0001`,lastEdited:{editor:Z[5].name,timestamp:`2025-11-20T09:30:00`,colorIndex:Z[5].colorIndex}},{id:`7`,name:`Deploy Layer 2 VPN Instance`,status:`pending`,runningCompleted:{running:49,completed:100},category:`Optical Optimization`,version:`000.0012`,lastEdited:{editor:Z[0].name,timestamp:`2025-11-18T12:45:00`,colorIndex:Z[0].colorIndex}},{id:`8`,name:`Initiate Scheduled Firmware Upgrade`,status:`active`,runningCompleted:{running:25,completed:75},category:`Service Provisioning`,version:`000.0010`,lastEdited:{editor:Z[1].name,timestamp:`2025-11-15T17:10:00`,colorIndex:Z[1].colorIndex}},{id:`9`,name:`Enable High Availability Mode`,status:`running`,runningCompleted:{running:77,completed:88},category:`Service Provisioning`,version:`000.0001`,lastEdited:{editor:Z[2].name,timestamp:`2025-11-10T10:22:00`,colorIndex:Z[2].colorIndex}},{id:`10`,name:`Audit Access Control Policies`,status:`active`,runningCompleted:{running:65,completed:200},category:`Service Provisioning`,version:`000.0001`,lastEdited:{editor:Z[3].name,timestamp:`2025-11-05T15:15:00`,colorIndex:Z[3].colorIndex}},{id:`11`,name:`Synchronize NTP Across Network Nodes`,status:`warning`,runningCompleted:{running:49,completed:142},category:`Service Provisioning`,version:`000.0001`,lastEdited:{editor:Z[4].name,timestamp:`2025-10-28T08:40:00`,colorIndex:Z[4].colorIndex}},{id:`12`,name:`Validate Optical Link Integrity`,status:`failed`,runningCompleted:{running:90,completed:300},category:`Network Built`,version:`000.0001`,lastEdited:{editor:Z[5].name,timestamp:`2025-10-15T16:47:00`,colorIndex:Z[5].colorIndex}}],ur={title:`Components/Table/Filters Panel`,component:y,tags:[`!manifest`,`visual`],parameters:{layout:`fullscreen`,docs:{description:{component:`
# Table Filters System

A plug-and-play filter system using the **Filter Adapter Pattern** that eliminates boilerplate and centralizes filter logic.

## Features

- **Plug-and-play**: Add filters by adding to config array
- **Type-safe**: Full TypeScript support
- **Automatic**: Chip generation, nav items, column enhancement
- **Reusable**: Generic adapters work across tables
- **Extensible**: Custom adapters for complex scenarios

## Quick Start

### 1. Define Filters (config file)

\`\`\`typescript
// my-filters.config.tsx
import { createCheckboxFilterAdapter, createDualRangeFilterAdapter } from '../filters';

export const statusFilter = createCheckboxFilterAdapter({
  id: 'status',
  label: 'Status',
  items: [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ],
});

export const rangeFilter = createDualRangeFilterAdapter({
  id: 'count',
  label: 'Count',
  fields: { count: 'Count' },
});

export const myFilters = [statusFilter, rangeFilter];
\`\`\`

### 2. Use in Component

\`\`\`typescript
import { useTableFilters } from '../filters/hooks/use-table-filters';
import { myFilters } from './my-filters.config';

function MyTable() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterNavItem>();

  const {
    columnFilters,       // For TanStack Table
    filterChips,         // For DsTagFilter
    filterNavItems,      // For filter navigation (FilterNavItem[])
    enhancedColumns,     // Columns with filters
    handlers,            // { applyFilters, clearAll, deleteChip }
    renderFilterContent, // Render function
  } = useTableFilters({
    filterAdapters: myFilters,
    baseColumns,
  });

  return (
    <>
      <DsButtonV3 variant="secondary" icon="filter_list" onClick={() => setIsModalOpen(true)} />

      {filterChips.length > 0 && (
        <DsTagFilter
          items={filterChips}
          onClearAll={handlers.clearAll}
          onItemDelete={handlers.deleteChip}
        />
      )}

      <DsTable
        columns={enhancedColumns}
        columnFilters={columnFilters}
        data={myData}
      />

      {/* See "Filter Modal Layout Pattern" section below for complete modal implementation */}
      <DsModal open={isModalOpen} onOpenChange={setIsModalOpen} columns={8}>
        {/* ... two-column layout with DsVerticalTabs ... */}
      </DsModal>
    </>
  );
}
\`\`\`

## Available Filter Types

### Checkbox Filter (Multi-select)
\`\`\`typescript
createCheckboxFilterAdapter({
  id: 'columnName',
  label: 'Display Label',
  items: [{ value: 'val1', label: 'Label 1' }],
  renderer?: (item) => <CustomComponent />,      // Optional
  chipLabelTemplate?: (item) => \`\${item.label}\`, // Optional
  cellRenderer?: (value) => <CustomCell />,      // Optional
});
\`\`\`

### Dual-Range Filter (Numeric ranges)
\`\`\`typescript
createDualRangeFilterAdapter({
  id: 'columnName',
  label: 'Display Label',
  fields: {
    field1: 'Field 1 Label',
    field2: 'Field 2 Label',
  },
  formatNumber?: (num) => num.toFixed(2),        // Optional
});
\`\`\`

### Custom Filter (Full control)
\`\`\`typescript
createCustomFilterAdapter({
  id: 'columnName',
  label: 'Display Label',
  initialValue: { /* your state */ },
  filterFn: (row, columnId, filterValue) => boolean,
  toChips: (value) => TagFilterItem[],
  fromChip: (chip, currentValue) => newValue,
  getActiveFiltersCount: (value) => number,              // 0 means none active
  renderFilter: (value, onChange) => ReactNode,
  cellRenderer?: (value) => ReactNode,           // Optional
});
\`\`\`

## What You Get Automatically

- Chip generation from filter state
- Filter nav items with active counts
- Column enhancement with filter functions
- State management across all filters
- Type-safe filtering
`}}},args:{columns:cr,data:lr,stickyHeader:!0,bordered:!0,fullWidth:!0,expandable:!1,onRowClick:sr()},decorators:[rt]},Q={name:`Toolbar — Filters Panel`,parameters:{docs:{source:{type:`code`},description:{story:`
### Interactive Filter Example

This story demonstrates the complete filter system with:

- **Status Filter**: Checkbox multi-select with custom rendering (status badges)
- **Running/Completed Filter**: Dual-range numeric filter
- **Category Filter**: Simple checkbox multi-select
- **Version Filter**: Checkbox with custom chip labels

#### Key Implementation Details:

1. **Filter Configuration** (see \`workflow-filters.config.tsx\`):
   - Centralized filter definitions
   - Custom renderers for status badges
   - Format functions for numbers

2. **Hook Usage**:
   \`\`\`typescript
   const {
     columnFilters,       // Pass to DsTable
     filterChips,         // Pass to DsTagFilter
     filterNavItems,      // Pass to DsVerticalTabs in modal
     enhancedColumns,     // Pass to DsTable (includes filter functions)
     handlers,            // { applyFilters, clearAll, deleteChip }
     renderFilterContent, // Render function for modal content
   } = useTableFilters({
     filterAdapters: workflowFilters,
     baseColumns: columns,
   });
   \`\`\`

3. **What's Handled Automatically**:
   - Filter state management
   - Chip generation and deletion
   - Nav item counts (updates in real-time)
   - Column enhancement with filter functions
   - Type-safe filter values

#### Filter Modal Layout Pattern:

The modal uses a two-column layout with DsModal + DsVerticalTabs:

\`\`\`tsx
// State for selected filter tab
const [selectedFilterId, setSelectedFilterId] = useState<string>(filterNavItems[0]?.id);

const handleValueChange = (value: string | null) => {
  if (value) setSelectedFilterId(value);
};

<DsModal open={open} onOpenChange={setOpen}>
  <DsModal.Header className={styles.filterHeader}>
    <div className={styles.headerLeft}>
      <DsIcon icon="filter_list" />
      <DsModal.Title>Filters</DsModal.Title>
    </div>
    <DsModal.CloseTrigger />
  </DsModal.Header>

  {/* Two-column body: nav (40%) + content (60%) */}
  <DsModal.Body className={styles.filterBody}>
    <DsVerticalTabs value={selectedFilterId} onValueChange={handleValueChange}>
      <DsVerticalTabs.List className={styles.filterNav}>
        {filterNavItems.map((item) => (
          <DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
            <DsTypography variant="body-sm-md">{item.label}</DsTypography>
            {!!item.count && (
              <div className={styles.filterTabBadge}>
                <span className={styles.filterTabDot} />
                <DsTypography variant="body-sm-reg">{item.count}</DsTypography>
              </div>
            )}
          </DsVerticalTabs.Tab>
        ))}
      </DsVerticalTabs.List>
      {filterNavItems.map((item) => (
        <DsVerticalTabs.Content key={item.id} value={item.id} className={styles.filterContent}>
          {renderFilterContent({ id: item.id })}
        </DsVerticalTabs.Content>
      ))}
    </DsVerticalTabs>
  </DsModal.Body>

  <DsModal.Footer className={styles.filterFooter}>
    <DsButtonV3 variant="secondary" onClick={handleClearAll}>Clear all</DsButtonV3>
    <DsModal.Actions>
      <DsButtonV3 onClick={handleApply}>Apply</DsButtonV3>
    </DsModal.Actions>
  </DsModal.Footer>
</DsModal>
\`\`\`

**Note**: DsVerticalTabs now uses compound components for maximum flexibility. You can customize tab content with labels, icons, badges, etc.

See the story code for complete implementation with styles.

#### Try It:
1. Click the filter icon to open the modal
2. Select filters in different categories
3. Notice the nav item counts update as you make changes
4. Click "Apply" to see filtered data and chips
5. Delete individual chips or clear all filters

#### Adding More Filters:
To add a new filter, just add one adapter to \`workflowFilters\` array. No other changes needed!
`}}},render:function(e){let{columnFilters:t,filterChips:n,filterNavItems:r,enhancedColumns:i,handlers:a,renderFilterContent:o}=le({filterAdapters:J,baseColumns:e.columns}),[c,l]=Y.useState(!1),[f,p]=Y.useState(r[0]?.id||``),g=e=>{e&&!f&&r.length>0&&p(r[0]?.id||``),l(e)},_=e=>{e&&p(e)},v=()=>{a.applyFilters(),l(!1)},b=()=>{a.clearAll(),l(!1)},x=({item:e})=>X.jsxs(X.Fragment,{children:[X.jsx(d,{variant:`body-sm-md`,className:T.filterTabLabel,children:e.label}),!!e.count&&X.jsxs(m,{direction:`row`,alignItems:`center`,gap:8,children:[X.jsx(`span`,{className:T.filterTabDot}),X.jsx(d,{variant:`body-sm-reg`,color:`secondary`,children:e.count})]})]});return X.jsxs(m,{direction:`column`,gap:16,flex:`1`,children:[X.jsx(m,{direction:`row`,justifyContent:`flex-end`,children:X.jsx(u,{variant:`secondary`,icon:`filter_list`,"aria-label":`Filter`,onClick:()=>l(!0)})}),n.length>0&&X.jsx(C,{items:n,onClearAll:b,onItemDelete:a.deleteChip}),X.jsx(y,{...e,columns:i,columnFilters:t}),X.jsxs(h,{className:T.filterModal,open:c,onOpenChange:g,children:[X.jsxs(h.Header,{className:T.filterHeader,children:[X.jsxs(m,{direction:`row`,alignItems:`center`,gap:8,children:[X.jsx(s,{icon:`filter_list`,size:`small`}),X.jsx(h.Title,{children:`Filters`})]}),X.jsx(h.CloseTrigger,{})]}),X.jsx(h.Body,{className:T.filterBody,children:X.jsxs(w,{className:T.filterTabs,value:f,onValueChange:_,children:[X.jsx(w.List,{className:T.filterTabList,children:r.map(e=>X.jsx(w.Tab,{value:e.id,disabled:e.disabled,children:X.jsx(x,{item:e})},e.id))}),r.map(e=>X.jsx(w.Content,{value:e.id,className:T.filterContent,children:o(e)},e.id))]})}),X.jsxs(h.Footer,{className:T.filterFooter,children:[X.jsx(u,{variant:`secondary`,icon:`close`,onClick:b,children:`Clear all`}),X.jsx(h.Actions,{children:X.jsx(u,{variant:`primary`,onClick:v,children:`Apply`})})]})]})]})}},$={name:`Toolbar — Controlled`,parameters:{docs:{source:{type:`code`},description:{story:`
### Controlled Mode Example

Demonstrates using \`useTableFilters\` in **controlled mode** where filter state is managed externally.

This is useful for:
- **URL-driven filtering**: Sync filters with URL params
- **Server-side filtering**: Send filters to API and refetch data
- **Cross-component state**: Share filter state with other components

\`\`\`typescript
const [appliedFilters, setAppliedFilters] = useState({});

const { filterChips, handlers } = useTableFilters({
  filterAdapters: workflowFilters,
  baseColumns: columns,
  appliedFilters,           // External state
  onFiltersChange: setAppliedFilters, // Callback to update state
});
\`\`\`

The debug panel below shows the current filter state as JSON.
`}}},render:function(e){let[t,n]=Y.useState({}),{columnFilters:r,filterChips:i,filterNavItems:a,enhancedColumns:o,handlers:c,renderFilterContent:l}=le({filterAdapters:J,baseColumns:e.columns,appliedFilters:t,onFiltersChange:n}),[f,p]=Y.useState(!1),[g,_]=Y.useState(a[0]?.id||``),v=e=>{e&&!g&&a.length>0&&_(a[0]?.id||``),p(e)},b=e=>{e&&_(e)},x=()=>{c.applyFilters(),p(!1)},S=()=>{c.clearAll(),p(!1)},ee=({item:e})=>X.jsxs(X.Fragment,{children:[X.jsx(d,{variant:`body-sm-md`,className:T.filterTabLabel,children:e.label}),!!e.count&&X.jsxs(m,{direction:`row`,alignItems:`center`,gap:8,children:[X.jsx(`span`,{className:T.filterTabDot}),X.jsx(d,{variant:`body-sm-reg`,color:`secondary`,children:e.count})]})]});return X.jsxs(m,{direction:`column`,gap:16,flex:`1`,children:[X.jsxs(m,{className:T.debugPanel,direction:`column`,gap:8,children:[X.jsx(d,{variant:`body-sm-md`,children:`External Filter State (controlled):`}),X.jsx(`pre`,{className:T.debugCode,children:JSON.stringify(t,null,2)||`{}`})]}),X.jsx(m,{direction:`row`,justifyContent:`flex-end`,children:X.jsx(u,{variant:`secondary`,icon:`filter_list`,"aria-label":`Filter`,onClick:()=>p(!0)})}),i.length>0&&X.jsx(C,{items:i,onClearAll:S,onItemDelete:c.deleteChip}),X.jsx(y,{...e,columns:o,columnFilters:r}),X.jsxs(h,{className:T.filterModal,open:f,onOpenChange:v,children:[X.jsxs(h.Header,{className:T.filterHeader,children:[X.jsxs(m,{direction:`row`,alignItems:`center`,gap:8,children:[X.jsx(s,{icon:`filter_list`,size:`small`}),X.jsx(h.Title,{children:`Filters`})]}),X.jsx(h.CloseTrigger,{})]}),X.jsx(h.Body,{className:T.filterBody,children:X.jsxs(w,{className:T.filterTabs,value:g,onValueChange:b,children:[X.jsx(w.List,{className:T.filterTabList,children:a.map(e=>X.jsx(w.Tab,{value:e.id,disabled:e.disabled,children:X.jsx(ee,{item:e})},e.id))}),a.map(e=>X.jsx(w.Content,{value:e.id,className:T.filterContent,children:l(e)},e.id))]})}),X.jsxs(h.Footer,{className:T.filterFooter,children:[X.jsx(u,{variant:`secondary`,icon:`close`,onClick:S,children:`Clear all`}),X.jsx(h.Actions,{children:X.jsx(u,{variant:`primary`,onClick:x,children:`Apply`})})]})]})]})}},dr=[`FiltersPanel`,`Controlled`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	name: 'Toolbar — Filters Panel',
	parameters: {
		docs: {
			source: { type: 'code' },
			description: {
				story: \`
### Interactive Filter Example

This story demonstrates the complete filter system with:

- **Status Filter**: Checkbox multi-select with custom rendering (status badges)
- **Running/Completed Filter**: Dual-range numeric filter
- **Category Filter**: Simple checkbox multi-select
- **Version Filter**: Checkbox with custom chip labels

#### Key Implementation Details:

1. **Filter Configuration** (see \\\`workflow-filters.config.tsx\\\`):
   - Centralized filter definitions
   - Custom renderers for status badges
   - Format functions for numbers

2. **Hook Usage**:
   \\\`\\\`\\\`typescript
   const {
     columnFilters,       // Pass to DsTable
     filterChips,         // Pass to DsTagFilter
     filterNavItems,      // Pass to DsVerticalTabs in modal
     enhancedColumns,     // Pass to DsTable (includes filter functions)
     handlers,            // { applyFilters, clearAll, deleteChip }
     renderFilterContent, // Render function for modal content
   } = useTableFilters({
     filterAdapters: workflowFilters,
     baseColumns: columns,
   });
   \\\`\\\`\\\`

3. **What's Handled Automatically**:
   - Filter state management
   - Chip generation and deletion
   - Nav item counts (updates in real-time)
   - Column enhancement with filter functions
   - Type-safe filter values

#### Filter Modal Layout Pattern:

The modal uses a two-column layout with DsModal + DsVerticalTabs:

\\\`\\\`\\\`tsx
// State for selected filter tab
const [selectedFilterId, setSelectedFilterId] = useState<string>(filterNavItems[0]?.id);

const handleValueChange = (value: string | null) => {
  if (value) setSelectedFilterId(value);
};

<DsModal open={open} onOpenChange={setOpen}>
  <DsModal.Header className={styles.filterHeader}>
    <div className={styles.headerLeft}>
      <DsIcon icon="filter_list" />
      <DsModal.Title>Filters</DsModal.Title>
    </div>
    <DsModal.CloseTrigger />
  </DsModal.Header>

  {/* Two-column body: nav (40%) + content (60%) */}
  <DsModal.Body className={styles.filterBody}>
    <DsVerticalTabs value={selectedFilterId} onValueChange={handleValueChange}>
      <DsVerticalTabs.List className={styles.filterNav}>
        {filterNavItems.map((item) => (
          <DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
            <DsTypography variant="body-sm-md">{item.label}</DsTypography>
            {!!item.count && (
              <div className={styles.filterTabBadge}>
                <span className={styles.filterTabDot} />
                <DsTypography variant="body-sm-reg">{item.count}</DsTypography>
              </div>
            )}
          </DsVerticalTabs.Tab>
        ))}
      </DsVerticalTabs.List>
      {filterNavItems.map((item) => (
        <DsVerticalTabs.Content key={item.id} value={item.id} className={styles.filterContent}>
          {renderFilterContent({ id: item.id })}
        </DsVerticalTabs.Content>
      ))}
    </DsVerticalTabs>
  </DsModal.Body>

  <DsModal.Footer className={styles.filterFooter}>
    <DsButtonV3 variant="secondary" onClick={handleClearAll}>Clear all</DsButtonV3>
    <DsModal.Actions>
      <DsButtonV3 onClick={handleApply}>Apply</DsButtonV3>
    </DsModal.Actions>
  </DsModal.Footer>
</DsModal>
\\\`\\\`\\\`

**Note**: DsVerticalTabs now uses compound components for maximum flexibility. You can customize tab content with labels, icons, badges, etc.

See the story code for complete implementation with styles.

#### Try It:
1. Click the filter icon to open the modal
2. Select filters in different categories
3. Notice the nav item counts update as you make changes
4. Click "Apply" to see filtered data and chips
5. Delete individual chips or clear all filters

#### Adding More Filters:
To add a new filter, just add one adapter to \\\`workflowFilters\\\` array. No other changes needed!
\`,
			},
		},
	},
	render: function Render(args) {
		// useTableFilters hook orchestrates all filter logic
		const { columnFilters, filterChips, filterNavItems, enhancedColumns, handlers, renderFilterContent } =
			useTableFilters({
				filterAdapters: workflowFilters,
				baseColumns: args.columns,
			});

		const [isOpen, setIsOpen] = useState(false);
		const [selectedFilterId, setSelectedFilterId] = useState(filterNavItems[0]?.id || '');

		// Set initial selected filter when modal opens
		const handleOpenChange = (open: boolean) => {
			if (open && !selectedFilterId && filterNavItems.length > 0) {
				setSelectedFilterId(filterNavItems[0]?.id || '');
			}
			setIsOpen(open);
		};

		const handleValueChange = (value: string | null) => {
			if (value) {
				setSelectedFilterId(value);
			}
		};

		const handleApply = () => {
			handlers.applyFilters();
			setIsOpen(false);
		};

		const handleClearAll = () => {
			handlers.clearAll();
			setIsOpen(false);
		};

		const TabLabel = ({ item }: { item: FilterNavItem }) => (
			<>
				<DsTypography variant="body-sm-md" className={styles.filterTabLabel}>
					{item.label}
				</DsTypography>
				{!!item.count && (
					<DsStack direction="row" alignItems="center" gap={8}>
						<span className={styles.filterTabDot} />
						<DsTypography variant="body-sm-reg" color="secondary">
							{item.count}
						</DsTypography>
					</DsStack>
				)}
			</>
		);

		return (
			<DsStack direction="column" gap={16} flex="1">
				<DsStack direction="row" justifyContent="flex-end">
					<DsButtonV3
						variant="secondary"
						icon="filter_list"
						aria-label="Filter"
						onClick={() => setIsOpen(true)}
					/>
				</DsStack>

				{filterChips.length > 0 && (
					<DsTagFilter items={filterChips} onClearAll={handleClearAll} onItemDelete={handlers.deleteChip} />
				)}

				<DsTable {...args} columns={enhancedColumns} columnFilters={columnFilters} />

				<DsModal className={styles.filterModal} open={isOpen} onOpenChange={handleOpenChange}>
					<DsModal.Header className={styles.filterHeader}>
						<DsStack direction="row" alignItems="center" gap={8}>
							<DsIcon icon="filter_list" size="small" />
							<DsModal.Title>Filters</DsModal.Title>
						</DsStack>
						<DsModal.CloseTrigger />
					</DsModal.Header>

					<DsModal.Body className={styles.filterBody}>
						<DsVerticalTabs
							className={styles.filterTabs}
							value={selectedFilterId}
							onValueChange={handleValueChange}
						>
							<DsVerticalTabs.List className={styles.filterTabList}>
								{filterNavItems.map((item) => (
									<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
										<TabLabel item={item} />
									</DsVerticalTabs.Tab>
								))}
							</DsVerticalTabs.List>
							{filterNavItems.map((item) => (
								<DsVerticalTabs.Content key={item.id} value={item.id} className={styles.filterContent}>
									{renderFilterContent(item)}
								</DsVerticalTabs.Content>
							))}
						</DsVerticalTabs>
					</DsModal.Body>

					<DsModal.Footer className={styles.filterFooter}>
						<DsButtonV3 variant="secondary" icon="close" onClick={handleClearAll}>
							Clear all
						</DsButtonV3>
						<DsModal.Actions>
							<DsButtonV3 variant="primary" onClick={handleApply}>
								Apply
							</DsButtonV3>
						</DsModal.Actions>
					</DsModal.Footer>
				</DsModal>
			</DsStack>
		);
	},
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	name: 'Toolbar — Controlled',
	parameters: {
		docs: {
			source: { type: 'code' },
			description: {
				story: \`
### Controlled Mode Example

Demonstrates using \\\`useTableFilters\\\` in **controlled mode** where filter state is managed externally.

This is useful for:
- **URL-driven filtering**: Sync filters with URL params
- **Server-side filtering**: Send filters to API and refetch data
- **Cross-component state**: Share filter state with other components

\\\`\\\`\\\`typescript
const [appliedFilters, setAppliedFilters] = useState({});

const { filterChips, handlers } = useTableFilters({
  filterAdapters: workflowFilters,
  baseColumns: columns,
  appliedFilters,           // External state
  onFiltersChange: setAppliedFilters, // Callback to update state
});
\\\`\\\`\\\`

The debug panel below shows the current filter state as JSON.
\`,
			},
		},
	},
	render: function Render(args) {
		// External filter state (controlled mode)
		const [appliedFilters, setAppliedFilters] = useState<Record<string, unknown>>({});

		const { columnFilters, filterChips, filterNavItems, enhancedColumns, handlers, renderFilterContent } =
			useTableFilters({
				filterAdapters: workflowFilters,
				baseColumns: args.columns,
				appliedFilters,
				onFiltersChange: setAppliedFilters,
			});

		const [isOpen, setIsOpen] = useState(false);
		const [selectedFilterId, setSelectedFilterId] = useState(filterNavItems[0]?.id || '');

		const handleOpenChange = (open: boolean) => {
			if (open && !selectedFilterId && filterNavItems.length > 0) {
				setSelectedFilterId(filterNavItems[0]?.id || '');
			}
			setIsOpen(open);
		};

		const handleValueChange = (value: string | null) => {
			if (value) {
				setSelectedFilterId(value);
			}
		};

		const handleApply = () => {
			handlers.applyFilters();
			setIsOpen(false);
		};

		const handleClearAll = () => {
			handlers.clearAll();
			setIsOpen(false);
		};

		const TabLabel = ({ item }: { item: FilterNavItem }) => (
			<>
				<DsTypography variant="body-sm-md" className={styles.filterTabLabel}>
					{item.label}
				</DsTypography>
				{!!item.count && (
					<DsStack direction="row" alignItems="center" gap={8}>
						<span className={styles.filterTabDot} />
						<DsTypography variant="body-sm-reg" color="secondary">
							{item.count}
						</DsTypography>
					</DsStack>
				)}
			</>
		);

		return (
			<DsStack direction="column" gap={16} flex="1">
				<DsStack className={styles.debugPanel} direction="column" gap={8}>
					<DsTypography variant="body-sm-md">External Filter State (controlled):</DsTypography>
					<pre className={styles.debugCode}>{JSON.stringify(appliedFilters, null, 2) || '{}'}</pre>
				</DsStack>

				<DsStack direction="row" justifyContent="flex-end">
					<DsButtonV3
						variant="secondary"
						icon="filter_list"
						aria-label="Filter"
						onClick={() => setIsOpen(true)}
					/>
				</DsStack>

				{filterChips.length > 0 && (
					<DsTagFilter items={filterChips} onClearAll={handleClearAll} onItemDelete={handlers.deleteChip} />
				)}

				<DsTable {...args} columns={enhancedColumns} columnFilters={columnFilters} />

				<DsModal className={styles.filterModal} open={isOpen} onOpenChange={handleOpenChange}>
					<DsModal.Header className={styles.filterHeader}>
						<DsStack direction="row" alignItems="center" gap={8}>
							<DsIcon icon="filter_list" size="small" />
							<DsModal.Title>Filters</DsModal.Title>
						</DsStack>
						<DsModal.CloseTrigger />
					</DsModal.Header>

					<DsModal.Body className={styles.filterBody}>
						<DsVerticalTabs
							className={styles.filterTabs}
							value={selectedFilterId}
							onValueChange={handleValueChange}
						>
							<DsVerticalTabs.List className={styles.filterTabList}>
								{filterNavItems.map((item) => (
									<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
										<TabLabel item={item} />
									</DsVerticalTabs.Tab>
								))}
							</DsVerticalTabs.List>
							{filterNavItems.map((item) => (
								<DsVerticalTabs.Content key={item.id} value={item.id} className={styles.filterContent}>
									{renderFilterContent(item)}
								</DsVerticalTabs.Content>
							))}
						</DsVerticalTabs>
					</DsModal.Body>

					<DsModal.Footer className={styles.filterFooter}>
						<DsButtonV3 variant="secondary" icon="close" onClick={handleClearAll}>
							Clear all
						</DsButtonV3>
						<DsModal.Actions>
							<DsButtonV3 variant="primary" onClick={handleApply}>
								Apply
							</DsButtonV3>
						</DsModal.Actions>
					</DsModal.Footer>
				</DsModal>
			</DsStack>
		);
	},
}`,...$.parameters?.docs?.source}}}})))()}ei();export{$ as Controlled,Q as FiltersPanel,dr as __namedExportsOrder,ur as default};