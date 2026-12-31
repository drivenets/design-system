import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e}from"./iframe-Dv8CcsZY.js";import{t}from"./react-DDri-pVZ.js";import{n as r,t as i}from"./ds-select-1HgosQNA.js";import{n as a,t as o}from"./ds-stack-BtOn75Xk.js";import{t as s}from"./ds-tag-64SB6UY_.js";import{t as c}from"./ds-tag-DfZmE-zK.js";import{n as l,t as u}from"./ds-status-badge-Bau5fHw_.js";var d;function f(){return(f=n((()=>{d=[`small`,`default`,`large`]})))()}var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{p=t(),r(),f(),c(),u(),a(),m=e(),h={title:`Components/Select`,component:i,parameters:{layout:`centered`,docs:{description:{component:"A dropdown for choosing one or many options from a list. Supports search, icons, custom option/value rendering, and single or multiple selection. Always controlled via `value` and `onValueChange`."}}},decorators:[n=>m.jsx(o,{width:`16rem`,children:m.jsx(n,{})})],argTypes:{size:{control:`select`,options:d,description:`Select size variant`},placeholder:{control:`text`,description:`Placeholder text when no option is selected`},multiple:{control:`boolean`,description:`Whether multiple selections are allowed`},clearable:{control:`boolean`,description:`Whether the selection can be cleared`},disabled:{control:`boolean`,description:`Whether the select is disabled`},options:{table:{disable:!0}},value:{table:{disable:!0}},onValueChange:{table:{disable:!0}},onClear:{table:{disable:!0}},className:{table:{disable:!0}},style:{table:{disable:!0}}}},g={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=p.useState(``);return m.jsx(i,{options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`},{value:`elderberry`,label:`Elderberry`}],value:n,onValueChange:e,clearable:!0,onClear:()=>e(``)})}},_={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=p.useState(``);return m.jsx(i,{options:[{value:`apple`,label:`Apple`,icon:`nutrition`},{value:`banana`,label:`Banana`,icon:`nutrition`},{value:`cherry`,label:`Cherry`,icon:`nutrition`}],value:n,onValueChange:e})}},v={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=p.useState(``);return m.jsx(i,{options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`,disabled:!0},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`,disabled:!0},{value:`elderberry`,label:`Elderberry`}],value:n,onValueChange:e})}},y={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=p.useState(``);return m.jsx(i,{options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`},{value:`elderberry`,label:`Elderberry`},{value:`fig`,label:`Fig`},{value:`grape`,label:`Grape`},{value:`honeydew`,label:`Honeydew`},{value:`kiwi`,label:`Kiwi`},{value:`lemon`,label:`Lemon`},{value:`mango`,label:`Mango`},{value:`nectarine`,label:`Nectarine`},{value:`orange`,label:`Orange`},{value:`papaya`,label:`Papaya`},{value:`quince`,label:`Quince`}],value:n,onValueChange:e})}},b={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=p.useState([]);return m.jsx(i,{multiple:!0,options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`},{value:`elderberry`,label:`Elderberry`}],value:n,onValueChange:e,clearable:!0,onClear:()=>e([])})}},x={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=p.useState(``);return m.jsx(i,{options:[{value:`us`,label:`United States`},{value:`gb`,label:`United Kingdom`},{value:`de`,label:`Germany`},{value:`jp`,label:`Japan`}],value:n,onValueChange:e,renderOption:n=>m.jsxs(o,{gap:`var(--2xs)`,alignItems:`center`,children:[m.jsx(s,{label:n.value.toUpperCase(),size:`small`}),n.label]})})}},S={parameters:{docs:{source:{type:`code`}}},render:function(){let n={"v1.0":{status:`active`,label:`Live`},"v2.3":{status:`pending`,label:`Pending`},"v3.6":{status:`draft`,label:`Draft`}},[e,t]=p.useState(``);return m.jsx(i,{options:[{value:`v1.0`,label:`v1.0`},{value:`v2.3`,label:`v2.3`},{value:`v3.6`,label:`v3.6`}],value:e,onValueChange:t,renderValue:e=>{let t=n[e.value];return m.jsxs(o,{gap:`var(--2xs)`,alignItems:`center`,children:[e.label,t&&m.jsx(l,{status:t.status,label:t.label,size:`small`,ghost:!0})]})}})}},C={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let n=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`}],[e,t]=p.useState(``);return m.jsx(o,{gap:`var(--standard)`,alignItems:`center`,children:d.map(r=>m.jsx(i,{size:r,options:n,value:e,onValueChange:t},r))})}},w=[`Default`,`WithIcons`,`WithDisabledOptions`,`WithSearch`,`MultiSelect`,`CustomRenderOption`,`CustomRenderValue`,`Sizes`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('');

		return (
			<DsSelect
				options={[
					{ value: 'apple', label: 'Apple' },
					{ value: 'banana', label: 'Banana' },
					{ value: 'cherry', label: 'Cherry' },
					{ value: 'date', label: 'Date' },
					{ value: 'elderberry', label: 'Elderberry' },
				]}
				value={value}
				onValueChange={setValue}
				clearable
				onClear={() => setValue('')}
			/>
		);
	},
}`,...g.parameters?.docs?.source},description:{story:"The default single-select with a clear affordance. The parent owns the\nselected `value`; pass `clearable` with `onClear` to allow resetting it.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('');

		return (
			<DsSelect
				options={[
					{ value: 'apple', label: 'Apple', icon: 'nutrition' },
					{ value: 'banana', label: 'Banana', icon: 'nutrition' },
					{ value: 'cherry', label: 'Cherry', icon: 'nutrition' },
				]}
				value={value}
				onValueChange={setValue}
			/>
		);
	},
}`,..._.parameters?.docs?.source},description:{story:"Attach an `icon` to each option to reinforce its meaning in the dropdown.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('');

		return (
			<DsSelect
				options={[
					{ value: 'apple', label: 'Apple' },
					{ value: 'banana', label: 'Banana', disabled: true },
					{ value: 'cherry', label: 'Cherry' },
					{ value: 'date', label: 'Date', disabled: true },
					{ value: 'elderberry', label: 'Elderberry' },
				]}
				value={value}
				onValueChange={setValue}
			/>
		);
	},
}`,...v.parameters?.docs?.source},description:{story:"Set `disabled` on an option to show it without letting users pick it, for\nexample a value that is already used elsewhere. Keyboard navigation skips it.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('');

		return (
			<DsSelect
				options={[
					{ value: 'apple', label: 'Apple' },
					{ value: 'banana', label: 'Banana' },
					{ value: 'cherry', label: 'Cherry' },
					{ value: 'date', label: 'Date' },
					{ value: 'elderberry', label: 'Elderberry' },
					{ value: 'fig', label: 'Fig' },
					{ value: 'grape', label: 'Grape' },
					{ value: 'honeydew', label: 'Honeydew' },
					{ value: 'kiwi', label: 'Kiwi' },
					{ value: 'lemon', label: 'Lemon' },
					{ value: 'mango', label: 'Mango' },
					{ value: 'nectarine', label: 'Nectarine' },
					{ value: 'orange', label: 'Orange' },
					{ value: 'papaya', label: 'Papaya' },
					{ value: 'quince', label: 'Quince' },
				]}
				value={value}
				onValueChange={setValue}
			/>
		);
	},
}`,...y.parameters?.docs?.source},description:{story:`A searchable single-select. The filter input appears automatically once the
option list passes the search threshold (more than 13 options), so users can
narrow a long list by typing.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState<string[]>([]);

		return (
			<DsSelect
				multiple
				options={[
					{ value: 'apple', label: 'Apple' },
					{ value: 'banana', label: 'Banana' },
					{ value: 'cherry', label: 'Cherry' },
					{ value: 'date', label: 'Date' },
					{ value: 'elderberry', label: 'Elderberry' },
				]}
				value={value}
				onValueChange={setValue}
				clearable
				onClear={() => setValue([])}
			/>
		);
	},
}`,...b.parameters?.docs?.source},description:{story:"Multi-select mode. Set `multiple` and hold the value as an array; selected\noptions render as chips inside the trigger.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('');

		return (
			<DsSelect
				options={[
					{ value: 'us', label: 'United States' },
					{ value: 'gb', label: 'United Kingdom' },
					{ value: 'de', label: 'Germany' },
					{ value: 'jp', label: 'Japan' },
				]}
				value={value}
				onValueChange={setValue}
				renderOption={(option) => (
					<DsStack gap="var(--2xs)" alignItems="center">
						<DsTag label={option.value.toUpperCase()} size="small" />
						{option.label}
					</DsStack>
				)}
			/>
		);
	},
}`,...x.parameters?.docs?.source},description:{story:"Customize how each dropdown option renders with `renderOption`. The string\n`label` is still used for search, chips, and accessibility.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const versionStatus: Record<string, { status: DsStatus; label: string }> = {
			'v1.0': { status: 'active', label: 'Live' },
			'v2.3': { status: 'pending', label: 'Pending' },
			'v3.6': { status: 'draft', label: 'Draft' },
		};
		const [value, setValue] = useState('');

		return (
			<DsSelect
				options={[
					{ value: 'v1.0', label: 'v1.0' },
					{ value: 'v2.3', label: 'v2.3' },
					{ value: 'v3.6', label: 'v3.6' },
				]}
				value={value}
				onValueChange={setValue}
				renderValue={(selected) => {
					const info = versionStatus[selected.value];

					return (
						<DsStack gap="var(--2xs)" alignItems="center">
							{selected.label}
							{info && <DsStatusBadge status={info.status} label={info.label} size="small" ghost />}
						</DsStack>
					);
				}}
			/>
		);
	},
}`,...S.parameters?.docs?.source},description:{story:"Customize the selected value shown in the trigger with `renderValue` — here a\nstatus badge next to the label communicates each version's state.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: {
			canvas: { sourceState: 'none' },
		},
	},
	render: function Render() {
		const options: DsSelectOption[] = [
			{ value: 'apple', label: 'Apple' },
			{ value: 'banana', label: 'Banana' },
			{ value: 'cherry', label: 'Cherry' },
		];
		const [value, setValue] = useState('');

		return (
			<DsStack gap="var(--standard)" alignItems="center">
				{selectSizes.map((size) => (
					<DsSelect key={size} size={size} options={options} value={value} onValueChange={setValue} />
				))}
			</DsStack>
		);
	},
}`,...C.parameters?.docs?.source},description:{story:`Size showcase. Not a usage example — see the individual stories for real code.`,...C.parameters?.docs?.description}}}})))()}T();export{x as CustomRenderOption,S as CustomRenderValue,g as Default,b as MultiSelect,C as Sizes,v as WithDisabledOptions,_ as WithIcons,y as WithSearch,w as __namedExportsOrder,h as default};