import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C7vewqAo.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-icon-DcSmfFNo.js";import{t as s}from"./ds-select-d9E0X8fB.js";import{n as c,t as l}from"./ds-typography-DwlQ-lFP.js";import{n as u,t as d}from"./ds-tag-Ch2A_0KR.js";import{t as f}from"./ds-select-Cj4WhDZT.js";var p,m,h;function g(){return(g=e((()=>{p=[`medium`,`small`],m=[`default`,`include`,`exclude`,`key-value`,`operator-filter`,`query-filter`],h=[`default`,`round`]})))()}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{r(),_=i(),u(),g(),o(),f(),l(),v=t(),n(),{fn:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Tag`,component:d,parameters:{layout:`centered`,docs:{description:{component:'\nA compact, labelled token for attributes, filters and selections.\n\n**`shape="round"` vs `DsChip`** — `DsChip` is the only other pill-shaped token in the system\nand it is **deprecated in favour of `DsTag`**, so there is no "pick by role" decision here:\n\n- Always reach for `DsTag`. `shape="round"` gives the pill radius (`9999px`, the same pill shape\n  `DsChip` used) on any variant at any size, so a round `DsTag` is the drop-in replacement when\n  migrating a `DsChip` — plus you keep the `key-value` / `operator-filter` / `query-filter`\n  variants, include/exclude, the warning dot and the expand chevron, none of which `DsChip` has.\n- Do not add new `DsChip` usages to get a pill, and do not fork a component for the radius.\n- `shape="default"` (4px) stays the default: use `round` only to match a surface whose other\n  tokens are already round.\n				'}}},argTypes:{label:{control:`text`,description:`The label text to display in the tag`},value:{control:`text`,description:"Value rendered after the label. Required for the `key-value`, `operator-filter` and `query-filter` variants"},size:{control:`select`,options:p,description:`Size of the tag`},variant:{control:`select`,options:m,description:`Variant of the tag`},shape:{control:`select`,options:h,description:"Border radius of the tag: `default` (4px) or `round` (pill)"},warning:{control:`boolean`,description:`Whether to render a trailing warning dot`},onExpandClick:{description:`Function called when the expand chevron is clicked. Providing it renders the chevron`},selected:{control:`boolean`,description:`Whether the tag is in a selected state`},disabled:{control:`boolean`,description:`Whether the tag is disabled`},onClick:{action:`changed`,description:`Function called when clicked`},className:{table:{disable:!0},control:!1},style:{table:{disable:!0},control:!1},ref:{table:{disable:!0},control:!1}}},x={args:{label:`Default Tag`}},S={args:{label:`Clickable Tag`,onClick:y()}},C={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=_.useState(!1),[n,r]=_.useState(!0);return e?v.jsx(c,{variant:`body-md-reg`,children:`Poof! Deleted!`}):v.jsx(d,{selected:n,label:`Controlled`,onDelete:()=>t(!0),onClick:()=>r(!n)})}},w={args:{label:`Include Tag`,variant:`include`,onDelete:y()}},T={args:{label:`Exclude Tag`,variant:`exclude`,onDelete:y()}},E={args:{label:`Small Tag`,size:`small`}},D={args:{variant:`key-value`,label:`Category`,value:`Networking`}},O={args:{variant:`key-value`,label:`Category`,value:`Networking`,selected:!0,onClick:y()}},k={args:{variant:`key-value`,label:`Category`,value:`Networking`,disabled:!0}},A={args:{variant:`key-value`,label:`Category`,value:`Networking`,onDelete:y()}},j={args:{variant:`key-value`,label:`Category`,value:`Networking`,size:`small`}},M={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=_.useState(`ne`);return v.jsx(d,{variant:`operator-filter`,label:`Latency`,value:`120 ms`,slots:{operator:v.jsx(s,{size:`small`,value:e,onValueChange:t,options:[{label:`=`,value:`eq`},{label:`≠`,value:`ne`},{label:`>`,value:`gt`},{label:`<`,value:`lt`}]})}})}},N={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=_.useState(`ne`);return v.jsx(d,{variant:`operator-filter`,label:`Latency`,value:`120 ms`,size:`small`,slots:{operator:v.jsx(s,{size:`small`,value:e,onValueChange:t,options:[{label:`=`,value:`eq`},{label:`≠`,value:`ne`},{label:`>`,value:`gt`},{label:`<`,value:`lt`}]})}})}},P={args:{variant:`operator-filter`,label:`Latency`,value:`120 ms`}},F={args:{variant:`query-filter`,label:`Region`,value:`us-east-1`}},I={args:{variant:`query-filter`,label:`Region`,value:`us-east-1`,size:`small`}},L={args:{variant:`key-value`,label:`Category`,value:`Networking`,shape:`round`}},R={args:{label:`Round Tag`,shape:`round`,size:`small`}},z={args:{variant:`query-filter`,label:`Region`,value:`us-east-1`,warning:!0}},B={args:{variant:`key-value`,label:`Threshold`,value:`95%`,warning:!0,locale:{warningAriaLabel:`Threshold is above the configured limit`}}},V={args:{variant:`operator-filter`,label:`Latency`,value:`120 ms`,onExpandClick:y()}},H={args:{label:`Expandable Tag`,size:`small`,warning:!0,onExpandClick:y()}},U={args:{label:`Disabled Tag`,selected:!0,disabled:!0,onClick:y(),onDelete:y()}},W={args:{label:`Custom Icon Tag`,variant:`include`,slots:{icon:v.jsx(a,{icon:`star`,size:`tiny`})}}},G=[`Default`,`Clickable`,`Controlled`,`Include`,`Exclude`,`Small`,`KeyValue`,`KeyValueSelected`,`KeyValueDisabled`,`KeyValueWithDelete`,`KeyValueSmall`,`OperatorFilter`,`OperatorFilterSmall`,`OperatorFilterWithoutOperator`,`QueryFilter`,`QueryFilterSmall`,`Round`,`RoundSmall`,`Warning`,`WarningLocalized`,`Expandable`,`ExpandableSmall`,`Disabled`,`CustomIcon`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Default Tag',
	},
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Clickable Tag',
		onClick: fn(),
	},
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [deleted, setDeleted] = useState(false);
		const [selected, setSelected] = useState(true);

		if (deleted) {
			return <DsTypography variant="body-md-reg">Poof! Deleted!</DsTypography>;
		}

		return (
			<DsTag
				selected={selected}
				label="Controlled"
				onDelete={() => setDeleted(true)}
				onClick={() => setSelected(!selected)}
			/>
		);
	},
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Include Tag',
		variant: 'include',
		onDelete: fn(),
	},
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Exclude Tag',
		variant: 'exclude',
		onDelete: fn(),
	},
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Small Tag',
		size: 'small',
	},
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Category',
		value: 'Networking',
	},
}`,...D.parameters?.docs?.source},description:{story:'Use the `key-value` variant to display a labeled attribute, e.g. `Category: Networking`.\nThe `label` is the bold key (`--font-main`); `value` is the secondary-colored value\n(`--font-secondary`). The colon is appended automatically — pass `label="Category"`, not\n`label="Category:"`.',...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Category',
		value: 'Networking',
		selected: true,
		onClick: fn(),
	},
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Category',
		value: 'Networking',
		disabled: true,
	},
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Category',
		value: 'Networking',
		onDelete: fn(),
	},
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Category',
		value: 'Networking',
		size: 'small',
	},
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [operator, setOperator] = useState('ne');

		return (
			<DsTag
				variant="operator-filter"
				label="Latency"
				value="120 ms"
				slots={{
					operator: (
						<DsSelect
							size="small"
							value={operator}
							onValueChange={setOperator}
							options={[
								{ label: '=', value: 'eq' },
								{ label: '≠', value: 'ne' },
								{ label: '>', value: 'gt' },
								{ label: '<', value: 'lt' },
							]}
						/>
					),
				}}
			/>
		);
	},
}`,...M.parameters?.docs?.source},description:{story:"Use the `operator-filter` variant for a `field ≠ value` filter chip. The comparison control is\nyours: pass a fully wired `DsSelect` (or `DsDropdownMenu`) through `slots.operator` so the tag\nstays a layout primitive and the operator set can follow the field's type. Clicks and keystrokes\ninside the slot never reach the tag's own `onClick` / delete shortcuts.\n\nThe tag cannot disable a node it does not own, so `disabled` leaves a slotted control live —\npass `disabled` to the control as well.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [operator, setOperator] = useState('ne');

		return (
			<DsTag
				variant="operator-filter"
				label="Latency"
				value="120 ms"
				size="small"
				slots={{
					operator: (
						<DsSelect
							size="small"
							value={operator}
							onValueChange={setOperator}
							options={[
								{ label: '=', value: 'eq' },
								{ label: '≠', value: 'ne' },
								{ label: '>', value: 'gt' },
								{ label: '<', value: 'lt' },
							]}
						/>
					),
				}}
			/>
		);
	},
}`,...N.parameters?.docs?.source},description:{story:'The same variant at `size="small"`. Size the slotted control to match — a `small` `DsSelect`\ninside a `small` tag.',...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'operator-filter',
		label: 'Latency',
		value: '120 ms',
	},
}`,...P.parameters?.docs?.source},description:{story:`\`slots.operator\` is optional. With no operator the tag renders no wrapper for it, so the layout
reserves no gap for a control that is not there — useful while the operator is still being
resolved, or for a filter whose comparison is implicit.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'query-filter',
		label: 'Region',
		value: 'us-east-1',
	},
}`,...F.parameters?.docs?.source},description:{story:"Use the `query-filter` variant for a drill-down path, e.g. `Region › Site`. The emphasis is\ninverted compared with `key-value`: the leaf (`value`) is the semi-bold segment the user is\nlooking at, and `label` is the regular-weight context it came from.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'query-filter',
		label: 'Region',
		value: 'us-east-1',
		size: 'small',
	},
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Category',
		value: 'Networking',
		shape: 'round',
	},
}`,...L.parameters?.docs?.source},description:{story:'`shape="round"` swaps the 4px radius for a pill on any variant at any size. Reach for it to match\na surface whose other tokens are round, or when migrating a deprecated `DsChip` — it is the same\npill shape that component used.',...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Round Tag',
		shape: 'round',
		size: 'small',
	},
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'query-filter',
		label: 'Region',
		value: 'us-east-1',
		warning: true,
	},
}`,...z.parameters?.docs?.source},description:{story:"`warning` marks a tag whose value needs attention — an out-of-range threshold, a filter that\nmatches nothing. The dot is presentation plus an accessible name only; wrap the tag in\n`DsTooltip` and own the copy yourself.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'key-value',
		label: 'Threshold',
		value: '95%',
		warning: true,
		locale: { warningAriaLabel: 'Threshold is above the configured limit' },
	},
}`,...B.parameters?.docs?.source},description:{story:`Override the dot's accessible name through \`locale.warningAriaLabel\` so screen-reader users hear
what is wrong instead of a bare "Warning".`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'operator-filter',
		label: 'Latency',
		value: '120 ms',
		onExpandClick: fn(),
	},
}`,...V.parameters?.docs?.source},description:{story:"Passing `onExpandClick` renders the chevron — the same contract as `onDelete`. The tag keeps no\nexpanded state, so the consumer decides what the chevron reveals; `disabled` suppresses it.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Expandable Tag',
		size: 'small',
		warning: true,
		onExpandClick: fn(),
	},
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Disabled Tag',
		selected: true,
		disabled: true,
		onClick: fn(),
		onDelete: fn(),
	},
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Custom Icon Tag',
		variant: 'include',
		slots: {
			icon: <DsIcon icon="star" size="tiny" />,
		},
	},
}`,...W.parameters?.docs?.source}}}})))()}K();export{S as Clickable,C as Controlled,W as CustomIcon,x as Default,U as Disabled,T as Exclude,V as Expandable,H as ExpandableSmall,w as Include,D as KeyValue,k as KeyValueDisabled,O as KeyValueSelected,j as KeyValueSmall,A as KeyValueWithDelete,M as OperatorFilter,N as OperatorFilterSmall,P as OperatorFilterWithoutOperator,F as QueryFilter,I as QueryFilterSmall,L as Round,R as RoundSmall,E as Small,z as Warning,B as WarningLocalized,G as __namedExportsOrder,b as default};