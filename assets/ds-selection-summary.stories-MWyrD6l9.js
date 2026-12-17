import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-BnujJXFs.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./classnames-CJSyFEpD.js";import{n as o,t as s}from"./ds-icon-CzgREBi1.js";import{n as c,t as l}from"./ds-tooltip-cx_Cn4WA.js";import{n as u,t as d}from"./ds-checkbox-lbbOf_iL.js";import{n as f,t as p}from"./ds-button-v3-CpzUslKa.js";import{t as m}from"./ds-tag-BR3tg1PN.js";import{t as h}from"./ds-tag-4SBGvJjW.js";import{n as g,t as _}from"./ds-technology-BqAkxvdb.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{v=`_selectionSummary_11xik_5`,y=`_header_11xik_17`,b=`_chevron_11xik_39`,x=`_label_11xik_54`,S=`_count_11xik_62`,C=`_items_11xik_87`,w=`_item_11xik_87`,T=`_visuallyHidden_11xik_111`,E={selectionSummary:v,header:y,chevron:b,label:x,count:S,items:C,item:w,visuallyHidden:T}})))()}function ee(e){return(0,j.jsx)(`li`,{className:E.item,children:e})}var O,k,A,j,M,N;function P(){return(P=t((()=>{O=i(),k=r(),A=e(a(),1),s(),D(),j=n(),M=Object.freeze({openLabel:e=>`Open ${e}`,selectedCount:e=>`${String(e)} selected`}),N=e=>{let t=(0,O.c)(26),{ref:n,label:r,count:i,disabled:a,locale:s,className:c,style:l,children:u,onOpen:d}=e,f=a!==void 0&&a,p=(0,k.useId)(),m;if(t[0]!==u||t[1]!==c||t[2]!==i||t[3]!==p||t[4]!==f||t[5]!==r||t[6]!==s||t[7]!==d||t[8]!==n||t[9]!==l){let{openLabel:e,selectedCount:a}={...M,...s},h=i!==void 0&&!f,g=k.Children.toArray(u),_;t[11]!==f||t[12]!==d?(_=e=>{f||d?.(e)},t[11]=f,t[12]=d,t[13]=_):_=t[13];let v=_,y;t[14]===c?y=t[15]:(y=(0,A.default)(E.selectionSummary,c),t[14]=c,t[15]=y);let b=e(r),x=h?p:void 0,S=f||void 0,C;t[16]===r?C=t[17]:(C=(0,j.jsx)(`span`,{className:E.label,children:r}),t[16]=r,t[17]=C);let w=h&&(0,j.jsxs)(`span`,{className:E.count,children:[(0,j.jsx)(`span`,{"aria-hidden":`true`,children:i}),(0,j.jsx)(`span`,{id:p,className:E.visuallyHidden,children:a(i)})]}),T;t[18]===Symbol.for(`react.memo_cache_sentinel`)?(T=(0,j.jsx)(o,{icon:`chevron_right`,size:`tiny`,className:E.chevron,"aria-hidden":`true`}),t[18]=T):T=t[18];let D;t[19]!==v||t[20]!==b||t[21]!==x||t[22]!==S||t[23]!==C||t[24]!==w?(D=(0,j.jsxs)(`button`,{type:`button`,className:E.header,"aria-label":b,"aria-describedby":x,"aria-disabled":S,onClick:v,children:[C,w,T]}),t[19]=v,t[20]=b,t[21]=x,t[22]=S,t[23]=C,t[24]=w,t[25]=D):D=t[25],m=(0,j.jsxs)(`div`,{ref:n,className:y,style:l,"data-disabled":f||void 0,children:[D,g.length>0&&(0,j.jsx)(`ul`,{className:E.items,children:k.Children.map(g,ee)})]}),t[0]=u,t[1]=c,t[2]=i,t[3]=p,t[4]=f,t[5]=r,t[6]=s,t[7]=d,t[8]=n,t[9]=l,t[10]=m}else m=t[10];return m},N.displayName=`DsSelectionSummary`,N.__docgenInfo={description:`@summary Row that sums up one selection: a label, how many values are selected, a button that opens the full list of values, and the selected values as tags.

Stack one per group of values, e.g. one per filter or per layer of a map. The row fills the width of
its container and grows when the tags wrap. It holds no state: opening the list of values and changing
the selection are up to the consumer. To pick the values themselves use a checkbox list, and for a
single choice use \`DsSelect\`.`,methods:[],displayName:`DsSelectionSummary`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``},label:{required:!0,tsType:{name:`string`},description:`Name of what is being selected, on one line. A longer name is cut with an ellipsis.`},count:{required:!1,tsType:{name:`number`},description:`Number of selected values, shown next to the label. Without it no count is shown.`},disabled:{required:!1,tsType:{name:`boolean`},description:`Greys out the header, hides the count and blocks opening. The header stays focusable, so screen
reader users still reach it. It does not reach the tags: pass \`disabled\` to each of them too.
@default false`,defaultValue:{value:`false`,computed:!1}},locale:{required:!1,tsType:{name:`SelectionSummaryLocale`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:"Selected values, one `DsTag` each, shown in a box under the header. Every direct child becomes\none list item; with no children only the header is shown. Give a tag `onDelete` to let the user\nremove its value."},onOpen:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(event: MouseEvent<HTMLButtonElement>) => void`,signature:{arguments:[{type:{name:`MouseEvent`,elements:[{name:`HTMLButtonElement`}],raw:`MouseEvent<HTMLButtonElement>`},name:`event`}],return:{name:`void`}}},description:`Called when the header is activated. Show the full list of values in response;
the component does not navigate on its own.`}}}})))()}function F(){return(F=t((()=>{P()})))()}var I,L,R,te,z;function ne(){return(ne=t((()=>{I=`_row_kci0h_1`,L=`_panel_kci0h_5`,R=`_back_kci0h_14`,te=`_tagIcon_kci0h_18`,z={row:I,panel:L,back:R,tagIcon:te}})))()}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,re;function ie(){return(ie=t((()=>{B=r(),F(),f(),d(),h(),_(),l(),ne(),V=n(),{fn:H}=__STORYBOOK_MODULE_TEST__,U={title:`Components/SelectionSummary`,component:N,parameters:{layout:`centered`},decorators:[(e,{parameters:t})=>(0,V.jsx)(`div`,{className:t.panel?z.panel:z.row,children:(0,V.jsx)(e,{})})],argTypes:{label:{control:`text`},count:{control:`number`},disabled:{control:`boolean`},children:{control:!1},locale:{control:!1},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},onOpen:{table:{disable:!0}}}},W={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,B.useState)([`IOF`,`TIE`]);return(0,V.jsx)(N,{label:`Cables`,count:e.length,onOpen:()=>{console.log(`Open the list of cables`)},children:e.map(e=>(0,V.jsx)(m,{label:e,locale:{deleteAriaLabel:`Remove ${e}`},onDelete:()=>{t(t=>t.filter(t=>t!==e))}},e))})}},G={args:{label:`Markets`,count:0,onOpen:H()}},K={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,B.useState)([`och`,`odu`,`oms`]);return(0,V.jsx)(N,{label:`Technology`,count:e.length,onOpen:()=>{console.log(`Open the list of technologies`)},children:e.map(e=>(0,V.jsx)(m,{label:e.toUpperCase(),slots:{icon:(0,V.jsx)(g,{type:e,className:z.tagIcon})},locale:{deleteAriaLabel:`Remove ${e.toUpperCase()}`},onDelete:()=>{t(t=>t.filter(t=>t!==e))}},e))})}},q={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,B.useState)([`OCH`,`ODU`,`OMS`,`OTS`,`FBB GPON`,`Carrier Ethernet customer network to network interface`]);return(0,V.jsx)(N,{label:`Technology`,count:e.length,onOpen:()=>{console.log(`Open the list of technologies`)},children:e.map(e=>(0,V.jsx)(c,{content:e,children:(0,V.jsx)(m,{label:e,locale:{deleteAriaLabel:`Remove ${e}`},onDelete:()=>{t(t=>t.filter(t=>t!==e))}})},e))})}},J={args:{label:`Planning status`,children:(0,V.jsx)(m,{label:`Planned`}),onOpen:H()}},Y={args:{label:`Markets`,count:1,children:(0,V.jsx)(m,{label:`Kansas`}),onOpen:H()}},X={args:{label:`Sites`,count:0,disabled:!0,onOpen:H()}},Z={args:{label:`Sites`,count:1,disabled:!0,children:(0,V.jsx)(m,{label:`Tier-1`,disabled:!0}),onOpen:H()}},Q={args:{label:`Sites`,count:1,children:(0,V.jsx)(m,{label:`Tier-1`}),locale:{openLabel:e=>`Show ${e} values`,selectedCount:e=>`${String(e)} chosen`},onOpen:H()}},$={parameters:{panel:!0,docs:{source:{type:`code`}}},render:function(){let e=[{id:`planning-status`,label:`Planning status`,values:[`Planned`,`Deployed`]},{id:`markets`,label:`Markets`,values:[`Kansas`,`Texas`,`Ohio`]},{id:`sites`,label:`Sites`,values:[`Tier-1`,`Tier-2`,`FST`,`SFU`]},{id:`cables`,label:`Cables`,values:[`IOF`,`TIE`,`Drop`]},{id:`technology`,label:`Technology`,values:[`OCH`,`ODU`]}],[t,n]=(0,B.useState)({"planning-status":[`Planned`],markets:[`Kansas`],sites:[`Tier-1`,`Tier-2`,`FST`,`SFU`],cables:[`IOF`,`TIE`]}),[r,i]=(0,B.useState)(),a=e=>t[e]??[],o=(e,t,r)=>{n(n=>{let i=(n[e]??[]).filter(e=>e!==t);return{...n,[e]:r?[...i,t]:i}})},s=e.find(e=>e.id===r);return s?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(p,{className:z.back,variant:`tertiary`,size:`small`,onClick:()=>{i(void 0)},children:`Back to layers`}),s.values.map(e=>(0,V.jsx)(u,{label:e,checked:a(s.id).includes(e),onCheckedChange:t=>{o(s.id,e,t===!0)}},e))]}):(0,V.jsx)(V.Fragment,{children:e.map(e=>(0,V.jsx)(N,{label:e.label,count:a(e.id).length,onOpen:()=>{i(e.id)},children:e.values.filter(t=>a(e.id).includes(t)).map(t=>(0,V.jsx)(m,{label:t,locale:{deleteAriaLabel:`Remove ${t}`},onDelete:()=>{o(e.id,t,!1)}},t))},e.id))})}},re=[`Default`,`Empty`,`WithIcons`,`ManyTags`,`WithoutCount`,`ReadOnlyTags`,`Disabled`,`DisabledWithTags`,`Localized`,`LayersPanel`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [selected, setSelected] = useState(['IOF', 'TIE']);
    return <DsSelectionSummary label="Cables" count={selected.length} onOpen={() => {
      console.log('Open the list of cables');
    }}>
                {selected.map(value => <DsTag key={value} label={value} locale={{
        deleteAriaLabel: \`Remove \${value}\`
      }} onDelete={() => {
        setSelected(current => current.filter(item => item !== value));
      }} />)}
            </DsSelectionSummary>;
  }
}`,...W.parameters?.docs?.source},description:{story:"Keep the selected values in state, render one `DsTag` per value and pass their number as `count`.\nThe header opens the full list of values; a tag with `onDelete` removes its value.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Markets',
    count: 0,
    onOpen: fn()
  }
}`,...G.parameters?.docs?.source},description:{story:`With nothing selected only the header is shown, so a stack of rows stays compact.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [selected, setSelected] = useState<TechnologyType[]>(['och', 'odu', 'oms']);
    return <DsSelectionSummary label="Technology" count={selected.length} onOpen={() => {
      console.log('Open the list of technologies');
    }}>
                {selected.map(type => <DsTag key={type} label={type.toUpperCase()} slots={{
        icon: <DsTechnology type={type} className={styles.tagIcon} />
      }} locale={{
        deleteAriaLabel: \`Remove \${type.toUpperCase()}\`
      }} onDelete={() => {
        setSelected(current => current.filter(item => item !== type));
      }} />)}
            </DsSelectionSummary>;
  }
}`,...K.parameters?.docs?.source},description:{story:"Lead a tag with an icon through its `slots.icon`, e.g. a `DsTechnology` sample that matches how the value is drawn.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [selected, setSelected] = useState(['OCH', 'ODU', 'OMS', 'OTS', 'FBB GPON', 'Carrier Ethernet customer network to network interface']);
    return <DsSelectionSummary label="Technology" count={selected.length} onOpen={() => {
      console.log('Open the list of technologies');
    }}>
                {selected.map(value => <DsTooltip key={value} content={value}>
                        <DsTag label={value} locale={{
          deleteAriaLabel: \`Remove \${value}\`
        }} onDelete={() => {
          setSelected(current => current.filter(item => item !== value));
        }} />
                    </DsTooltip>)}
            </DsSelectionSummary>;
  }
}`,...q.parameters?.docs?.source},description:{story:"Tags wrap onto more lines and the row grows. A tag wider than the row is cut with an ellipsis;\nwrap it in a `DsTooltip` so the full value can still be read.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Planning status',
    children: <DsTag label="Planned" />,
    onOpen: fn()
  }
}`,...J.parameters?.docs?.source},description:{story:"Leave `count` out when the number adds nothing, e.g. when one value at most can be selected.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Markets',
    count: 1,
    children: <DsTag label="Kansas" />,
    onOpen: fn()
  }
}`,...Y.parameters?.docs?.source},description:{story:"Tags without `onDelete` are read-only; the selection then changes only in the full list of values.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Sites',
    count: 0,
    disabled: true,
    onOpen: fn()
  }
}`,...X.parameters?.docs?.source},description:{story:`A selection that cannot be changed right now: the header cannot be activated and the count is hidden.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Sites',
    count: 1,
    disabled: true,
    children: <DsTag label="Tier-1" disabled />,
    onOpen: fn()
  }
}`,...Z.parameters?.docs?.source},description:{story:`A disabled row keeps showing what is selected. Disable the tags as well.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Sites',
    count: 1,
    children: <DsTag label="Tier-1" />,
    locale: {
      openLabel: label => \`Show \${label} values\`,
      selectedCount: count => \`\${String(count)} chosen\`
    },
    onOpen: fn()
  }
}`,...Q.parameters?.docs?.source},description:{story:"Pass `locale` functions to translate or reword what assistive technology announces for the header.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    panel: true,
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const layers = [{
      id: 'planning-status',
      label: 'Planning status',
      values: ['Planned', 'Deployed']
    }, {
      id: 'markets',
      label: 'Markets',
      values: ['Kansas', 'Texas', 'Ohio']
    }, {
      id: 'sites',
      label: 'Sites',
      values: ['Tier-1', 'Tier-2', 'FST', 'SFU']
    }, {
      id: 'cables',
      label: 'Cables',
      values: ['IOF', 'TIE', 'Drop']
    }, {
      id: 'technology',
      label: 'Technology',
      values: ['OCH', 'ODU']
    }];
    const [selected, setSelected] = useState<Record<string, string[]>>({
      'planning-status': ['Planned'],
      markets: ['Kansas'],
      sites: ['Tier-1', 'Tier-2', 'FST', 'SFU'],
      cables: ['IOF', 'TIE']
    });
    const [openLayerId, setOpenLayerId] = useState<string>();
    const selectedValues = (layerId: string) => selected[layerId] ?? [];
    const toggle = (layerId: string, value: string, checked: boolean) => {
      setSelected(current => {
        const others = (current[layerId] ?? []).filter(item => item !== value);
        return {
          ...current,
          [layerId]: checked ? [...others, value] : others
        };
      });
    };
    const openLayer = layers.find(layer => layer.id === openLayerId);
    if (openLayer) {
      return <>
                    <DsButtonV3 className={styles.back} variant="tertiary" size="small" onClick={() => {
          setOpenLayerId(undefined);
        }}>
                        Back to layers
                    </DsButtonV3>
                    {openLayer.values.map(value => <DsCheckbox key={value} label={value} checked={selectedValues(openLayer.id).includes(value)} onCheckedChange={checked => {
          toggle(openLayer.id, value, checked === true);
        }} />)}
                </>;
    }
    return <>
                {layers.map(layer => <DsSelectionSummary key={layer.id} label={layer.label} count={selectedValues(layer.id).length} onOpen={() => {
        setOpenLayerId(layer.id);
      }}>
                        {layer.values.filter(value => selectedValues(layer.id).includes(value)).map(value => <DsTag key={value} label={value} locale={{
          deleteAriaLabel: \`Remove \${value}\`
        }} onDelete={() => {
          toggle(layer.id, value, false);
        }} />)}
                    </DsSelectionSummary>)}
            </>;
  }
}`,...$.parameters?.docs?.source},description:{story:`A map layers panel with the list of values behind each row. The header opens the layer's values,
where the selection is made; the row then shows what is selected. Render one row per group from
a config and keep the selection of all groups in one state.`,...$.parameters?.docs?.description}}}})))()}ie();export{W as Default,X as Disabled,Z as DisabledWithTags,G as Empty,$ as LayersPanel,Q as Localized,q as ManyTags,Y as ReadOnlyTags,K as WithIcons,J as WithoutCount,re as __namedExportsOrder,U as default};