import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e}from"./iframe-DNl33Uiy.js";import{t}from"./react-DDri-pVZ.js";import{n as x,t as l}from"./ds-icon-DyosC_hg.js";import{n as _,t as b}from"./ds-button-v3-Cpf36KKM.js";import{n as s,t as c}from"./ds-tooltip-NAFk7zG8.js";import{i}from"./ds-avatar.types-7ABEqZBY.js";import{n as u,t as d}from"./ds-typography-Bg33LPBV.js";import{n as f,t as p}from"./ds-stack-WzU1PcWg.js";import{t as m}from"./ds-avatar-DCimDL68.js";import{t as h}from"./ds-divider-PGElIRbh.js";import{t as g}from"./ds-divider-B2iyoAXJ.js";import{a,i as v,n as y,o,r,t as S}from"./ds-popover.types-DIkpC6re.js";import{n as C,t as w}from"./ds-status-badge-v2-Cy_3LHx_.js";var T,E,D;function O(){return(O=n((()=>{T=`_image_7qe5r_1`,E=`_anchorField_7qe5r_8`,D={image:T,anchorField:E}})))()}var k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=n((()=>{k=t(),_(),l(),m(),g(),C(),f(),c(),d(),o(),S(),O(),A=e(),j=`data:image/svg+xml;utf8,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="352" height="200"><rect width="100%" height="100%" fill="#e5e8ed"/><text x="50%" y="50%" fill="#4c5f76" font-family="Roboto, sans-serif" font-size="16" text-anchor="middle" dominant-baseline="middle">Map preview</text></svg>`),M={title:`Components/Popover`,component:a.Root,parameters:{layout:`centered`,docs:{description:{component:"\n### Stacking\n\n`DsPopover.Panel` stacks at `z-index: 1000`, below `DsDrawer` and `DsModal` (1200). To open popovers above a drawer or modal, set `--z-index-popover` on `:root`:\n\n```css\n:root {\n	--z-index-popover: 1210;\n}\n```\n\nIt applies to every `DsPopover.Panel`, including the ones other DS components render, and to the `DsTable` column filter popover. `DsDatePicker` and `DsTimePicker` keep their own, higher tier.\n				"}}},args:{side:`bottom`,align:`center`,gutter:8,modal:!1,defaultOpen:!1},argTypes:{side:{control:`select`,options:v},align:{control:`select`,options:y},gutter:{control:`number`},modal:{control:`boolean`},openOn:{control:`inline-radio`,options:r},openDelay:{control:`number`},closeDelay:{control:`number`},matchAnchorWidth:{control:`boolean`},restoreFocus:{control:`boolean`},open:{table:{disable:!0}},onOpenChange:{table:{disable:!0}},getAnchorElement:{table:{disable:!0}},onOpenAutoFocus:{table:{disable:!0}},onCloseAutoFocus:{table:{disable:!0}},onInteractOutside:{table:{disable:!0}},children:{table:{disable:!0}}}},N={render:n=>A.jsxs(a.Root,{...n,children:[A.jsx(a.Trigger,{children:A.jsx(b,{variant:`secondary`,children:`Release lock`})}),A.jsxs(a.Panel,{children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`lock`,color:`action-secondary`}),actions:A.jsx(a.CloseTrigger,{}),children:`Release lock`}),A.jsxs(a.Content,{children:[A.jsx(a.ContentItem,{status:A.jsx(w,{phase:`active`,label:`Active`,size:`small`}),children:`Releases a physical lock on a device or asset, granting immediate access to the selected inventory item.`}),A.jsx(h,{}),A.jsx(a.ContentItem,{headline:`Last version: 2.3.4`,children:A.jsxs(p,{direction:`row`,alignItems:`center`,gap:`var(--xs)`,children:[A.jsx(i,{name:`John Smith`,size:`xsm`}),A.jsx(u,{variant:`body-xs-reg`,color:`secondary`,children:`John Smith • 23-May-2024 04:47 PM`})]})}),A.jsx(h,{}),A.jsxs(a.ContentItem,{headline:`Category`,children:[A.jsx(x,{icon:`sell`,size:`small`,color:`secondary`}),`DAP / Inventory / Physical`]})]}),A.jsx(a.Footer,{children:A.jsx(b,{variant:`secondary`,size:`small`,icon:`check_circle`,children:`Confirm`})})]})]})},P={render:n=>A.jsxs(a.Root,{...n,children:[A.jsx(a.Trigger,{children:A.jsx(b,{variant:`secondary`,children:`Set element status`})}),A.jsxs(a.Panel,{children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`account_tree`,color:`action-secondary`}),children:`Set element status`}),A.jsx(a.Content,{children:A.jsx(a.ContentItem,{status:A.jsx(w,{phase:`not-started`,label:`Node not connected`,size:`small`}),children:`This node has no outgoing connections. Link it to another node to continue the workflow.`})})]})]})},F={tags:[`deprecated`],render:()=>A.jsxs(a,{side:`top`,trigger:A.jsx(b,{variant:`secondary`,children:`Legacy call form`}),children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`lock`,color:`action-secondary`}),children:`Legacy call form`}),A.jsx(a.Content,{children:A.jsx(a.ContentItem,{children:`Still works after the rewrite — same one-liner, new panel styling.`})})]})},I={args:{openOn:`hover`,side:`right`,align:`start`},render:n=>A.jsxs(a.Root,{...n,children:[A.jsx(a.Trigger,{children:A.jsx(b,{variant:`secondary`,icon:`account_tree`,children:`Inventory`})}),A.jsxs(a.Panel,{width:280,children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`account_tree`,color:`action-secondary`}),children:`Inventory`}),A.jsx(a.Content,{children:A.jsx(a.ContentItem,{children:A.jsxs(p,{direction:`column`,gap:`var(--xs)`,children:[A.jsx(u,{variant:`body-md-link`,asChild:!0,children:A.jsx(`a`,{href:`#physical`,children:`Physical`})}),A.jsx(u,{variant:`body-md-link`,asChild:!0,children:A.jsx(`a`,{href:`#logical`,children:`Logical`})}),A.jsx(u,{variant:`body-md-link`,asChild:!0,children:A.jsx(`a`,{href:`#topology`,children:`Topology`})})]})})})]})]})},L={render:n=>A.jsxs(a.Root,{...n,children:[A.jsx(a.Trigger,{children:A.jsx(b,{variant:`secondary`,children:`London`})}),A.jsxs(a.Panel,{children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`location_on`,color:`action-secondary`}),children:`London`}),A.jsx(a.Content,{children:A.jsx(a.ContentItem,{children:A.jsx(`img`,{className:D.image,src:j,alt:`Map of London`})})})]})]})},R={args:{align:`start`,matchAnchorWidth:!0},render:n=>A.jsxs(a.Root,{...n,children:[A.jsx(a.Anchor,{children:A.jsxs(`div`,{className:D.anchorField,children:[A.jsx(u,{variant:`body-sm-reg`,color:`main`,children:`Query filter`}),A.jsx(a.Trigger,{children:A.jsx(b,{variant:`tertiary`,size:`small`,icon:`info`,"aria-label":`Filter details`})})]})}),A.jsxs(a.Panel,{children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`filter_alt`,color:`action-secondary`}),children:`Query filter`}),A.jsx(a.Content,{children:A.jsx(a.ContentItem,{children:`The panel positions against the field and matches its width. The info button only toggles open state.`})})]})]})},z={parameters:{docs:{source:{type:`code`}}},render:function(n){let[e,t]=k.useState(!1);return A.jsxs(a.Root,{...n,onOpenChange:t,children:[A.jsx(a.Trigger,{children:A.jsx(s,{content:`Provision edge · v2.3.4 · Active`,disabled:e,children:A.jsx(b,{variant:`secondary`,icon:`account_tree`,children:`Provision edge`})})}),A.jsxs(a.Panel,{children:[A.jsx(a.Header,{icon:A.jsx(x,{icon:`account_tree`,color:`action-secondary`}),actions:A.jsx(a.CloseTrigger,{}),children:`Provision edge`}),A.jsxs(a.Content,{children:[A.jsx(a.ContentItem,{status:A.jsx(w,{phase:`active`,label:`Active`,size:`small`}),children:`Provisions a new edge device and attaches it to the selected site, including the full description that the preview truncates.`}),A.jsx(h,{}),A.jsx(a.ContentItem,{headline:`Version`,children:`2.3.4 (latest)`})]}),A.jsx(a.Footer,{children:A.jsx(b,{variant:`secondary`,size:`small`,icon:`open_in_new`,children:`Open in catalog`})})]})]})}},B=[`WithContentItemsAndCTA`,`SingleContentItem`,`Legacy`,`HoverTrigger`,`WithImage`,`CustomAnchor`,`WithTooltip`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<DsPopover.Root {...args}>
			<DsPopover.Trigger>
				<DsButtonV3 variant="secondary">Release lock</DsButtonV3>
			</DsPopover.Trigger>
			<DsPopover.Panel>
				<DsPopover.Header
					icon={<DsIcon icon="lock" color="action-secondary" />}
					actions={<DsPopover.CloseTrigger />}
				>
					Release lock
				</DsPopover.Header>
				<DsPopover.Content>
					<DsPopover.ContentItem status={<DsStatusBadgeV2 phase="active" label="Active" size="small" />}>
						Releases a physical lock on a device or asset, granting immediate access to the selected inventory
						item.
					</DsPopover.ContentItem>
					<DsDivider />
					<DsPopover.ContentItem headline="Last version: 2.3.4">
						<DsStack direction="row" alignItems="center" gap="var(--xs)">
							<DsAvatar name="John Smith" size="xsm" />
							<DsTypography variant="body-xs-reg" color="secondary">
								John Smith &bull; 23-May-2024 04:47 PM
							</DsTypography>
						</DsStack>
					</DsPopover.ContentItem>
					<DsDivider />
					<DsPopover.ContentItem headline="Category">
						<DsIcon icon="sell" size="small" color="secondary" />
						DAP / Inventory / Physical
					</DsPopover.ContentItem>
				</DsPopover.Content>
				<DsPopover.Footer>
					<DsButtonV3 variant="secondary" size="small" icon="check_circle">
						Confirm
					</DsButtonV3>
				</DsPopover.Footer>
			</DsPopover.Panel>
		</DsPopover.Root>
	),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<DsPopover.Root {...args}>
			<DsPopover.Trigger>
				<DsButtonV3 variant="secondary">Set element status</DsButtonV3>
			</DsPopover.Trigger>
			<DsPopover.Panel>
				<DsPopover.Header icon={<DsIcon icon="account_tree" color="action-secondary" />}>
					Set element status
				</DsPopover.Header>
				<DsPopover.Content>
					<DsPopover.ContentItem
						status={<DsStatusBadgeV2 phase="not-started" label="Node not connected" size="small" />}
					>
						This node has no outgoing connections. Link it to another node to continue the workflow.
					</DsPopover.ContentItem>
				</DsPopover.Content>
			</DsPopover.Panel>
		</DsPopover.Root>
	),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	tags: ['deprecated'],
	render: () => (
		<DsPopover side="top" trigger={<DsButtonV3 variant="secondary">Legacy call form</DsButtonV3>}>
			<DsPopover.Header icon={<DsIcon icon="lock" color="action-secondary" />}>
				Legacy call form
			</DsPopover.Header>
			<DsPopover.Content>
				<DsPopover.ContentItem>
					Still works after the rewrite — same one-liner, new panel styling.
				</DsPopover.ContentItem>
			</DsPopover.Content>
		</DsPopover>
	),
}`,...F.parameters?.docs?.source},description:{story:"Legacy single-element call form (`@deprecated`). The old `trigger` / `side` /\n`align` API still compiles and runs — it now renders the new light panel.\nPrefer the compound API shown above.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: { openOn: 'hover', side: 'right', align: 'start' },
	render: (args) => (
		<DsPopover.Root {...args}>
			<DsPopover.Trigger>
				<DsButtonV3 variant="secondary" icon="account_tree">
					Inventory
				</DsButtonV3>
			</DsPopover.Trigger>
			<DsPopover.Panel width={280}>
				<DsPopover.Header icon={<DsIcon icon="account_tree" color="action-secondary" />}>
					Inventory
				</DsPopover.Header>
				<DsPopover.Content>
					<DsPopover.ContentItem>
						<DsStack direction="column" gap="var(--xs)">
							<DsTypography variant="body-md-link" asChild>
								<a href="#physical">Physical</a>
							</DsTypography>
							<DsTypography variant="body-md-link" asChild>
								<a href="#logical">Logical</a>
							</DsTypography>
							<DsTypography variant="body-md-link" asChild>
								<a href="#topology">Topology</a>
							</DsTypography>
						</DsStack>
					</DsPopover.ContentItem>
				</DsPopover.Content>
			</DsPopover.Panel>
		</DsPopover.Root>
	),
}`,...I.parameters?.docs?.source},description:{story:'`openOn="hover"` layers pointer intent on top of the click behavior: the panel\nopens after `openDelay`, survives the pointer crossing the `gutter` gap onto the\npanel itself, and closes `closeDelay` after the pointer leaves both.\n\nA click pins the panel: clicking the trigger of a hover-opened panel keeps it open,\nand a click-opened panel survives the pointer leaving. It then closes on Escape, an\noutside click, `DsPopover.CloseTrigger`, or another trigger click. Touch devices\nnever hover, so a tap opens and a second tap closes.\n\nUnder `openOn="hover"` the panel deliberately does not take focus on open — tab\nfrom the trigger to reach the links inside.',...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<DsPopover.Root {...args}>
			<DsPopover.Trigger>
				<DsButtonV3 variant="secondary">London</DsButtonV3>
			</DsPopover.Trigger>
			<DsPopover.Panel>
				<DsPopover.Header icon={<DsIcon icon="location_on" color="action-secondary" />}>
					London
				</DsPopover.Header>
				<DsPopover.Content>
					<DsPopover.ContentItem>
						<img className={styles.image} src={PLACEHOLDER_IMAGE} alt="Map of London" />
					</DsPopover.ContentItem>
				</DsPopover.Content>
			</DsPopover.Panel>
		</DsPopover.Root>
	),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: {
		align: 'start',
		matchAnchorWidth: true,
	},
	render: (args) => (
		<DsPopover.Root {...args}>
			<DsPopover.Anchor>
				<div className={styles.anchorField}>
					<DsTypography variant="body-sm-reg" color="main">
						Query filter
					</DsTypography>
					<DsPopover.Trigger>
						<DsButtonV3 variant="tertiary" size="small" icon="info" aria-label="Filter details" />
					</DsPopover.Trigger>
				</div>
			</DsPopover.Anchor>
			<DsPopover.Panel>
				<DsPopover.Header icon={<DsIcon icon="filter_alt" color="action-secondary" />}>
					Query filter
				</DsPopover.Header>
				<DsPopover.Content>
					<DsPopover.ContentItem>
						The panel positions against the field and matches its width. The info button only toggles open
						state.
					</DsPopover.ContentItem>
				</DsPopover.Content>
			</DsPopover.Panel>
		</DsPopover.Root>
	),
}`,...R.parameters?.docs?.source},description:{story:"When the trigger is not the positioning reference — for example a field with an\nend-adornment button — wrap the field in `DsPopover.Anchor` and set `matchAnchorWidth`\nso the panel lines up with the field rather than the button.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render(args) {
		const [open, setOpen] = useState(false);

		return (
			<DsPopover.Root {...args} onOpenChange={setOpen}>
				<DsPopover.Trigger>
					<DsTooltip content="Provision edge · v2.3.4 · Active" disabled={open}>
						<DsButtonV3 variant="secondary" icon="account_tree">
							Provision edge
						</DsButtonV3>
					</DsTooltip>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header
						icon={<DsIcon icon="account_tree" color="action-secondary" />}
						actions={<DsPopover.CloseTrigger />}
					>
						Provision edge
					</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem status={<DsStatusBadgeV2 phase="active" label="Active" size="small" />}>
							Provisions a new edge device and attaches it to the selected site, including the full
							description that the preview truncates.
						</DsPopover.ContentItem>
						<DsDivider />
						<DsPopover.ContentItem headline="Version">2.3.4 (latest)</DsPopover.ContentItem>
					</DsPopover.Content>
					<DsPopover.Footer>
						<DsButtonV3 variant="secondary" size="small" icon="open_in_new">
							Open in catalog
						</DsButtonV3>
					</DsPopover.Footer>
				</DsPopover.Panel>
			</DsPopover.Root>
		);
	},
}`,...z.parameters?.docs?.source},description:{story:"A tooltip and a popover can share one trigger: nest `DsTooltip` inside\n`DsPopover.Trigger`, around the trigger element. Hover shows a short preview; a click\nopens the full panel. Disable the tooltip while the panel is open so it does not\nreappear over it, and give the panel a `DsPopover.CloseTrigger` in the header `actions`.",...z.parameters?.docs?.description}}}})))()}V();export{R as CustomAnchor,I as HoverTrigger,F as Legacy,P as SingleContentItem,N as WithContentItemsAndCTA,L as WithImage,z as WithTooltip,B as __namedExportsOrder,M as default};