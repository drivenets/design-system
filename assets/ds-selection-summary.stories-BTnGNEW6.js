import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-DBEdYxeC.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./react-D_lY8FQD.js";import{n as o,t as s}from"./classnames-D2X9qOfg.js";import{n as ee,t as c}from"./ds-icon-vmYUT0IS.js";import{n as l,t as u}from"./ds-button-v3-BYMNdjXM.js";import{n as d,t as f}from"./ds-tooltip-Dv4NpI4Q.js";import{n as p,t as m}from"./ds-checkbox-CwO4Ynap.js";import{t as h}from"./ds-tag-8ZhDKbP_.js";import{t as g}from"./ds-tag-B_ZHSXj8.js";import{n as _,t as v}from"./ds-technology-Cvh3iBVK.js";var y,b,x,S,C,w,T,E,D;function O(){return(O=t((()=>{y=`_selectionSummary_11xik_5`,b=`_header_11xik_17`,x=`_chevron_11xik_39`,S=`_label_11xik_54`,C=`_count_11xik_62`,w=`_items_11xik_87`,T=`_item_11xik_87`,E=`_visuallyHidden_11xik_111`,D={selectionSummary:y,header:b,chevron:x,label:S,count:C,items:w,item:T,visuallyHidden:E}})))()}function te(e){return M.jsx(`li`,{className:D.item,children:e})}var k,A,j,M,N,P;function F(){return(F=t((()=>{k=o(),A=a(),j=e(s(),1),c(),O(),M=n(),N=Object.freeze({openLabel:e=>`Open ${e}`,selectedCount:e=>`${String(e)} selected`}),P=e=>{let t=k.c(26),{ref:n,label:r,count:i,disabled:a,locale:o,className:s,style:c,children:l,onOpen:u}=e,d=a!==void 0&&a,f=A.useId(),p;if(t[0]!==l||t[1]!==s||t[2]!==i||t[3]!==f||t[4]!==d||t[5]!==r||t[6]!==o||t[7]!==u||t[8]!==n||t[9]!==c){let{openLabel:e,selectedCount:a}={...N,...o},m=i!==void 0&&!d,h=A.Children.toArray(l),g;t[11]!==d||t[12]!==u?(g=e=>{d||u?.(e)},t[11]=d,t[12]=u,t[13]=g):g=t[13];let _=g,v;t[14]===s?v=t[15]:(v=(0,j.default)(D.selectionSummary,s),t[14]=s,t[15]=v);let y=e(r),b=m?f:void 0,x=d||void 0,S;t[16]===r?S=t[17]:(S=M.jsx(`span`,{className:D.label,children:r}),t[16]=r,t[17]=S);let C=m&&M.jsxs(`span`,{className:D.count,children:[M.jsx(`span`,{"aria-hidden":`true`,children:i}),M.jsx(`span`,{id:f,className:D.visuallyHidden,children:a(i)})]}),w,T;t[18]===Symbol.for(`react.memo_cache_sentinel`)?(w=M.jsx(ee,{icon:`chevron_right`,size:`tiny`,className:D.chevron,"aria-hidden":`true`}),t[18]=w):w=t[18],t[19]!==_||t[20]!==y||t[21]!==b||t[22]!==x||t[23]!==S||t[24]!==C?(T=M.jsxs(`button`,{type:`button`,className:D.header,"aria-label":y,"aria-describedby":b,"aria-disabled":x,onClick:_,children:[S,C,w]}),t[19]=_,t[20]=y,t[21]=b,t[22]=x,t[23]=S,t[24]=C,t[25]=T):T=t[25],p=M.jsxs(`div`,{ref:n,className:v,style:c,"data-disabled":d||void 0,children:[T,h.length>0&&M.jsx(`ul`,{className:D.items,children:A.Children.map(h,te)})]}),t[0]=l,t[1]=s,t[2]=i,t[3]=f,t[4]=d,t[5]=r,t[6]=o,t[7]=u,t[8]=n,t[9]=c,t[10]=p}else p=t[10];return p},P.displayName=`DsSelectionSummary`,P.__docgenInfo={description:`@summary Row that sums up one selection: a label, how many values are selected, a button that opens the full list of values, and the selected values as tags.

Stack one per group of values, e.g. one per filter or per layer of a map. The row fills the width of
its container and grows when the tags wrap. It holds no state: opening the list of values and changing
the selection are up to the consumer. To pick the values themselves use a checkbox list, and for a
single choice use \`DsSelect\`.`,methods:[],displayName:`DsSelectionSummary`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``},label:{required:!0,tsType:{name:`string`},description:`Name of what is being selected, on one line. A longer name is cut with an ellipsis.`},count:{required:!1,tsType:{name:`number`},description:`Number of selected values, shown next to the label. Without it no count is shown.`},disabled:{required:!1,tsType:{name:`boolean`},description:`Greys out the header, hides the count and blocks opening. The header stays focusable, so screen
reader users still reach it. It does not reach the tags: pass \`disabled\` to each of them too.
@default false`,defaultValue:{value:`false`,computed:!1}},locale:{required:!1,tsType:{name:`SelectionSummaryLocale`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:"Selected values, one `DsTag` each, shown in a box under the header. Every direct child becomes\none list item; with no children only the header is shown. Give a tag `onDelete` to let the user\nremove its value."},onOpen:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(event: MouseEvent<HTMLButtonElement>) => void`,signature:{arguments:[{type:{name:`MouseEvent`,elements:[{name:`HTMLButtonElement`}],raw:`MouseEvent<HTMLButtonElement>`},name:`event`}],return:{name:`void`}}},description:`Called when the header is activated. Show the full list of values in response;
the component does not navigate on its own.`}}}})))()}function ne(){return(ne=t((()=>{F()})))()}var re,ie,I,L,R;function z(){return(z=t((()=>{re=`_row_kci0h_1`,ie=`_panel_kci0h_5`,I=`_back_kci0h_14`,L=`_tagIcon_kci0h_18`,R={row:re,panel:ie,back:I,tagIcon:L}})))()}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ae;function oe(){return(oe=t((()=>{i(),B=a(),ne(),l(),m(),g(),v(),f(),z(),V=n(),r(),{fn:H}=__STORYBOOK_MODULE_TEST__,U={title:`Components/SelectionSummary`,component:P,parameters:{layout:`centered`},decorators:[(e,{parameters:t})=>V.jsx(`div`,{className:t.panel?R.panel:R.row,children:V.jsx(e,{})})],argTypes:{label:{control:`text`},count:{control:`number`},disabled:{control:`boolean`},children:{control:!1},locale:{control:!1},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},onOpen:{table:{disable:!0}}}},W={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=B.useState([`IOF`,`TIE`]);return V.jsx(P,{label:`Cables`,count:e.length,onOpen:()=>{console.log(`Open the list of cables`)},children:e.map(e=>V.jsx(h,{label:e,locale:{deleteAriaLabel:`Remove ${e}`},onDelete:()=>{t(t=>t.filter(t=>t!==e))}},e))})}},G={args:{label:`Markets`,count:0,onOpen:H()}},K={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=B.useState([`och`,`odu`,`oms`]);return V.jsx(P,{label:`Technology`,count:e.length,onOpen:()=>{console.log(`Open the list of technologies`)},children:e.map(e=>V.jsx(h,{label:e.toUpperCase(),slots:{icon:V.jsx(_,{type:e,className:R.tagIcon})},locale:{deleteAriaLabel:`Remove ${e.toUpperCase()}`},onDelete:()=>{t(t=>t.filter(t=>t!==e))}},e))})}},q={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=B.useState([`OCH`,`ODU`,`OMS`,`OTS`,`FBB GPON`,`Carrier Ethernet customer network to network interface`]);return V.jsx(P,{label:`Technology`,count:e.length,onOpen:()=>{console.log(`Open the list of technologies`)},children:e.map(e=>V.jsx(d,{content:e,children:V.jsx(h,{label:e,locale:{deleteAriaLabel:`Remove ${e}`},onDelete:()=>{t(t=>t.filter(t=>t!==e))}})},e))})}},J={args:{label:`Planning status`,children:V.jsx(h,{label:`Planned`}),onOpen:H()}},Y={args:{label:`Markets`,count:1,children:V.jsx(h,{label:`Kansas`}),onOpen:H()}},X={args:{label:`Sites`,count:0,disabled:!0,onOpen:H()}},Z={args:{label:`Sites`,count:1,disabled:!0,children:V.jsx(h,{label:`Tier-1`,disabled:!0}),onOpen:H()}},Q={args:{label:`Sites`,count:1,children:V.jsx(h,{label:`Tier-1`}),locale:{openLabel:e=>`Show ${e} values`,selectedCount:e=>`${String(e)} chosen`},onOpen:H()}},$={parameters:{panel:!0,docs:{source:{type:`code`}}},render:function(){let e=[{id:`planning-status`,label:`Planning status`,values:[`Planned`,`Deployed`]},{id:`markets`,label:`Markets`,values:[`Kansas`,`Texas`,`Ohio`]},{id:`sites`,label:`Sites`,values:[`Tier-1`,`Tier-2`,`FST`,`SFU`]},{id:`cables`,label:`Cables`,values:[`IOF`,`TIE`,`Drop`]},{id:`technology`,label:`Technology`,values:[`OCH`,`ODU`]}],[t,n]=B.useState({"planning-status":[`Planned`],markets:[`Kansas`],sites:[`Tier-1`,`Tier-2`,`FST`,`SFU`],cables:[`IOF`,`TIE`]}),[r,i]=B.useState(),a=e=>t[e]??[],o=(e,t,r)=>{n(n=>{let i=(n[e]??[]).filter(e=>e!==t);return{...n,[e]:r?[...i,t]:i}})},s=e.find(e=>e.id===r);return s?V.jsxs(V.Fragment,{children:[V.jsx(u,{className:R.back,variant:`tertiary`,size:`small`,onClick:()=>{i(void 0)},children:`Back to layers`}),s.values.map(e=>V.jsx(p,{label:e,checked:a(s.id).includes(e),onCheckedChange:t=>{o(s.id,e,t===!0)}},e))]}):V.jsx(V.Fragment,{children:e.map(e=>V.jsx(P,{label:e.label,count:a(e.id).length,onOpen:()=>{i(e.id)},children:e.values.filter(t=>a(e.id).includes(t)).map(t=>V.jsx(h,{label:t,locale:{deleteAriaLabel:`Remove ${t}`},onDelete:()=>{o(e.id,t,!1)}},t))},e.id))})}},ae=[`Default`,`Empty`,`WithIcons`,`ManyTags`,`WithoutCount`,`ReadOnlyTags`,`Disabled`,`DisabledWithTags`,`Localized`,`LayersPanel`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selected, setSelected] = useState(['IOF', 'TIE']);

		return (
			<DsSelectionSummary
				label="Cables"
				count={selected.length}
				onOpen={() => {
					console.log('Open the list of cables');
				}}
			>
				{selected.map((value) => (
					<DsTag
						key={value}
						label={value}
						locale={{ deleteAriaLabel: \`Remove \${value}\` }}
						onDelete={() => {
							setSelected((current) => current.filter((item) => item !== value));
						}}
					/>
				))}
			</DsSelectionSummary>
		);
	},
}`,...W.parameters?.docs?.source},description:{story:"Keep the selected values in state, render one `DsTag` per value and pass their number as `count`.\nThe header opens the full list of values; a tag with `onDelete` removes its value.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Markets',
		count: 0,
		onOpen: fn(),
	},
}`,...G.parameters?.docs?.source},description:{story:`With nothing selected only the header is shown, so a stack of rows stays compact.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selected, setSelected] = useState<TechnologyType[]>(['och', 'odu', 'oms']);

		return (
			<DsSelectionSummary
				label="Technology"
				count={selected.length}
				onOpen={() => {
					console.log('Open the list of technologies');
				}}
			>
				{selected.map((type) => (
					<DsTag
						key={type}
						label={type.toUpperCase()}
						slots={{ icon: <DsTechnology type={type} className={styles.tagIcon} /> }}
						locale={{ deleteAriaLabel: \`Remove \${type.toUpperCase()}\` }}
						onDelete={() => {
							setSelected((current) => current.filter((item) => item !== type));
						}}
					/>
				))}
			</DsSelectionSummary>
		);
	},
}`,...K.parameters?.docs?.source},description:{story:"Lead a tag with an icon through its `slots.icon`, e.g. a `DsTechnology` sample that matches how the value is drawn.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selected, setSelected] = useState([
			'OCH',
			'ODU',
			'OMS',
			'OTS',
			'FBB GPON',
			'Carrier Ethernet customer network to network interface',
		]);

		return (
			<DsSelectionSummary
				label="Technology"
				count={selected.length}
				onOpen={() => {
					console.log('Open the list of technologies');
				}}
			>
				{selected.map((value) => (
					<DsTooltip key={value} content={value}>
						<DsTag
							label={value}
							locale={{ deleteAriaLabel: \`Remove \${value}\` }}
							onDelete={() => {
								setSelected((current) => current.filter((item) => item !== value));
							}}
						/>
					</DsTooltip>
				))}
			</DsSelectionSummary>
		);
	},
}`,...q.parameters?.docs?.source},description:{story:"Tags wrap onto more lines and the row grows. A tag wider than the row is cut with an ellipsis;\nwrap it in a `DsTooltip` so the full value can still be read.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Planning status',
		children: <DsTag label="Planned" />,
		onOpen: fn(),
	},
}`,...J.parameters?.docs?.source},description:{story:"Leave `count` out when the number adds nothing, e.g. when one value at most can be selected.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Markets',
		count: 1,
		children: <DsTag label="Kansas" />,
		onOpen: fn(),
	},
}`,...Y.parameters?.docs?.source},description:{story:"Tags without `onDelete` are read-only; the selection then changes only in the full list of values.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Sites',
		count: 0,
		disabled: true,
		onOpen: fn(),
	},
}`,...X.parameters?.docs?.source},description:{story:`A selection that cannot be changed right now: the header cannot be activated and the count is hidden.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Sites',
		count: 1,
		disabled: true,
		children: <DsTag label="Tier-1" disabled />,
		onOpen: fn(),
	},
}`,...Z.parameters?.docs?.source},description:{story:`A disabled row keeps showing what is selected. Disable the tags as well.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Sites',
		count: 1,
		children: <DsTag label="Tier-1" />,
		locale: {
			openLabel: (label) => \`Show \${label} values\`,
			selectedCount: (count) => \`\${String(count)} chosen\`,
		},
		onOpen: fn(),
	},
}`,...Q.parameters?.docs?.source},description:{story:"Pass `locale` functions to translate or reword what assistive technology announces for the header.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	parameters: { panel: true, docs: { source: { type: 'code' } } },
	render: function Render() {
		const layers = [
			{ id: 'planning-status', label: 'Planning status', values: ['Planned', 'Deployed'] },
			{ id: 'markets', label: 'Markets', values: ['Kansas', 'Texas', 'Ohio'] },
			{ id: 'sites', label: 'Sites', values: ['Tier-1', 'Tier-2', 'FST', 'SFU'] },
			{ id: 'cables', label: 'Cables', values: ['IOF', 'TIE', 'Drop'] },
			{ id: 'technology', label: 'Technology', values: ['OCH', 'ODU'] },
		];

		const [selected, setSelected] = useState<Record<string, string[]>>({
			'planning-status': ['Planned'],
			markets: ['Kansas'],
			sites: ['Tier-1', 'Tier-2', 'FST', 'SFU'],
			cables: ['IOF', 'TIE'],
		});
		const [openLayerId, setOpenLayerId] = useState<string>();

		const selectedValues = (layerId: string) => selected[layerId] ?? [];

		const toggle = (layerId: string, value: string, checked: boolean) => {
			setSelected((current) => {
				const others = (current[layerId] ?? []).filter((item) => item !== value);

				return { ...current, [layerId]: checked ? [...others, value] : others };
			});
		};

		const openLayer = layers.find((layer) => layer.id === openLayerId);

		if (openLayer) {
			return (
				<>
					<DsButtonV3
						className={styles.back}
						variant="tertiary"
						size="small"
						onClick={() => {
							setOpenLayerId(undefined);
						}}
					>
						Back to layers
					</DsButtonV3>
					{openLayer.values.map((value) => (
						<DsCheckbox
							key={value}
							label={value}
							checked={selectedValues(openLayer.id).includes(value)}
							onCheckedChange={(checked) => {
								toggle(openLayer.id, value, checked === true);
							}}
						/>
					))}
				</>
			);
		}

		return (
			<>
				{layers.map((layer) => (
					<DsSelectionSummary
						key={layer.id}
						label={layer.label}
						count={selectedValues(layer.id).length}
						onOpen={() => {
							setOpenLayerId(layer.id);
						}}
					>
						{layer.values
							.filter((value) => selectedValues(layer.id).includes(value))
							.map((value) => (
								<DsTag
									key={value}
									label={value}
									locale={{ deleteAriaLabel: \`Remove \${value}\` }}
									onDelete={() => {
										toggle(layer.id, value, false);
									}}
								/>
							))}
					</DsSelectionSummary>
				))}
			</>
		);
	},
}`,...$.parameters?.docs?.source},description:{story:`A map layers panel with the list of values behind each row. The header opens the layer's values,
where the selection is made; the row then shows what is selected. Render one row per group from
a config and keep the selection of all groups in one state.`,...$.parameters?.docs?.description}}}})))()}oe();export{W as Default,X as Disabled,Z as DisabledWithTags,G as Empty,$ as LayersPanel,Q as Localized,q as ManyTags,Y as ReadOnlyTags,K as WithIcons,J as WithoutCount,ae as __namedExportsOrder,U as default};