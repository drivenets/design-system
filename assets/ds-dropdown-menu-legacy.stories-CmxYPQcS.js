import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C7vewqAo.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{n as i,t as a}from"./ds-icon-DcSmfFNo.js";import{n as o,r as s}from"./ds-dropdown-menu-CJOo61pm.js";import"./ds-dropdown-menu.stories-DapDSBRD.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{r(),s(),a(),c=t(),n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/DropdownMenuLegacy (Deprecated)`,component:o,parameters:{layout:`centered`},tags:[`deprecated`],argTypes:{children:{control:`text`,description:`Content to display inside the component`},contentGap:{control:`number`,description:`The gap between the trigger and dropdown content in pixels`}}},d={parameters:{docs:{description:{story:`Dropdown menu with a custom trigger styled to match the design. The menu items can include icons and can be disabled.`}}},args:{options:[{label:`Edit`,icon:`edit`,onClick:l()},{label:`Delete`,icon:`delete`,onClick:l()},{label:`Share`,icon:`share`,onClick:l()},{label:`Disabled Option`,icon:`block`,disabled:!0,onClick:l()}],contentGap:4},render:function(e){return c.jsx(o,{...e,children:c.jsxs(`div`,{className:`trigger`,role:`button`,children:[c.jsx(`span`,{className:`label`,children:`Actions`}),c.jsx(i,{className:`arrow`,icon:`more_vert`})]})})}},f={args:{options:[{label:`Rename`,onClick:l()},{label:`Duplicate`,onClick:l()},{label:`Archive`,onClick:l()}],contentGap:8},render:function(e){return c.jsx(o,{...e,children:c.jsxs(`div`,{className:`trigger`,role:`button`,children:[c.jsx(`span`,{className:`label`,children:`Options`}),c.jsx(i,{className:`arrow`,icon:`expand_more`})]})})}},p=[`Default`,`WithoutIcons`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Dropdown menu with a custom trigger styled to match the design. The menu items can include icons and can be disabled.',
			},
		},
	},
	args: {
		options: [
			{ label: 'Edit', icon: 'edit', onClick: fn() },
			{ label: 'Delete', icon: 'delete', onClick: fn() },
			{ label: 'Share', icon: 'share', onClick: fn() },
			{
				label: 'Disabled Option',
				icon: 'block',
				disabled: true,
				onClick: fn(),
			},
		],
		contentGap: 4,
	},
	render: function Render(args) {
		return (
			<DsDropdownMenuLegacy {...args}>
				<div className="trigger" role="button">
					<span className="label">Actions</span>
					<DsIcon className="arrow" icon="more_vert" />
				</div>
			</DsDropdownMenuLegacy>
		);
	},
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		options: [
			{ label: 'Rename', onClick: fn() },
			{ label: 'Duplicate', onClick: fn() },
			{ label: 'Archive', onClick: fn() },
		],
		contentGap: 8,
	},
	render: function Render(args) {
		return (
			<DsDropdownMenuLegacy {...args}>
				<div className="trigger" role="button">
					<span className="label">Options</span>
					<DsIcon className="arrow" icon="expand_more" />
				</div>
			</DsDropdownMenuLegacy>
		);
	},
}`,...f.parameters?.docs?.source},description:{story:"`options` items work without icons — pass just `label` and `onClick` for a\ncompact, text-only action list. `contentGap` sets the space between the trigger\nand the menu.",...f.parameters?.docs?.description}}}})))()}m();export{d as Default,f as WithoutIcons,p as __namedExportsOrder,u as default};