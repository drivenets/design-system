import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xfREmob8.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-icon-D0Z3sbNl.js";import{r as s,t as c}from"./ds-dropdown-menu-I-8kmkWd.js";import{i as l}from"./ds-avatar.types-BJJbNJJI.js";import{n as u,t as d}from"./ds-checkbox-BG5wQATu.js";import{t as f}from"./ds-radio-group-B1Yz-6Cz.js";import{n as p,t as m}from"./ds-typography-Co5PAjoh.js";import{n as h,t as g}from"./ds-stack-DplwO2x1.js";import{t as _}from"./ds-avatar-DYqyBOxL.js";import{r as v}from"./ds-text-input.types-DFk0UzqT.js";import{t as y}from"./ds-text-input-CMlOmdn1.js";import{n as b,t as x}from"./ds-button-DshH-td5.js";import"./ds-dropdown-menu.stories-DapDSBRD.js";import{t as S}from"./ds-radio-group-C4prIEvD.js";import{n as C,t as w}from"./ds-user-card-dFXNU0z3.js";function T(){return(T=e((()=>{C()})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{r(),E=i(),s(),o(),y(),d(),m(),h(),x(),S(),T(),_(),D=t(),n(),{fn:O}=__STORYBOOK_MODULE_TEST__,k={title:`Components/DropdownMenu`,component:c.Root,parameters:{layout:`centered`}},A={parameters:{docs:{description:{story:`A basic dropdown menu with action items. Each item can have an icon and onSelect handler. Items can be disabled. Use separators to divide different action groups.`}}},render:()=>{let e=O(),t=O(),n=O(),r=O();return D.jsxs(c.Root,{children:[D.jsxs(c.Trigger,{className:`trigger`,children:[D.jsx(`span`,{children:`Actions`}),D.jsx(a,{icon:`more_vert`})]}),D.jsxs(c.Content,{children:[D.jsxs(c.Item,{value:`edit`,onSelect:e,children:[D.jsx(a,{icon:`edit`}),D.jsx(`span`,{children:`Edit`})]}),D.jsxs(c.Item,{value:`duplicate`,onSelect:t,children:[D.jsx(a,{icon:`content_copy`}),D.jsx(`span`,{children:`Duplicate`})]}),D.jsxs(c.Item,{value:`share`,onSelect:n,children:[D.jsx(a,{icon:`share`}),D.jsx(`span`,{children:`Share`})]}),D.jsx(c.Separator,{}),D.jsxs(c.Item,{value:`delete`,onSelect:r,className:`danger`,children:[D.jsx(a,{icon:`delete`}),D.jsx(`span`,{children:`Delete`})]}),D.jsxs(c.Item,{value:`disabled`,disabled:!0,children:[D.jsx(a,{icon:`block`}),D.jsx(`span`,{children:`Disabled Option`})]})]})]})}},j={name:`Selectable List with Search`,parameters:{docs:{description:{story:`Dropdown with search functionality and selection tracking. Users can filter items and see which item is selected with a check indicator.`},source:{type:`code`}}},render:function(){let[e,t]=E.useState(``),[n,r]=E.useState(`option1`),i=[{value:`option1`,label:`Option 1`},{value:`option2`,label:`Option 2`},{value:`option3`,label:`Option 3`},{value:`option4`,label:`Option 4`}],o=i.find(e=>e.value===n)?.label,s=i.filter(t=>t.label.toLowerCase().includes(e.toLowerCase()));return D.jsxs(c.Root,{onSelect:r,positioning:{sameWidth:!0},children:[D.jsxs(c.Trigger,{className:`trigger fixedWidth`,children:[D.jsx(`span`,{children:o||`Select an option`}),D.jsx(a,{icon:`arrow_drop_down`})]}),D.jsxs(c.Content,{children:[D.jsx(c.Header,{children:D.jsx(v,{placeholder:`Search`,value:e,onValueChange:t,onKeyDown:e=>e.stopPropagation(),slots:{startAdornment:D.jsx(a,{icon:`search`,size:`tiny`})}})}),s.map(e=>D.jsxs(c.Item,{value:e.value,selected:n===e.value,children:[e.label,n===e.value&&D.jsx(c.ItemIndicator,{})]},e.value))]})]})}},M={name:`Checkbox List with Groups`,parameters:{docs:{description:{story:`Dropdown with checkbox items in collapsible groups. Uses DsCheckbox component for each item. Includes search and action buttons.`},source:{type:`code`}}},render:function(){let[e,t]=E.useState(!1),[n,r]=E.useState(``),[i,o]=E.useState(new Set([`item1`])),s=[{id:`item1`,label:`Menu text 1`,description:`Info Text`},{id:`item2`,label:`Menu text 2`,description:`Info Text`},{id:`item-error`,label:`Error item`,description:`Something went wrong`,variant:`error`}],l=[{id:`item3`,label:`Menu text 3`,description:`Info Text`},{id:`item4`,label:`Menu text 4`,description:`Info Text`},{id:`item5`,label:`Menu text 5`,description:`Info Text`},{id:`item6`,label:`Menu text 6`,description:`Info Text`},{id:`item7`,label:`Menu text 7`,description:`Info Text`}],d=s.filter(e=>e.label.toLowerCase().includes(n.toLowerCase())),f=l.filter(e=>e.label.toLowerCase().includes(n.toLowerCase())),m=e=>{let t=new Set(i);t.has(e)?t.delete(e):t.add(e),o(t)},h=O();return D.jsxs(c.Root,{open:e,onOpenChange:t,onSelect:m,positioning:{sameWidth:!0},preventCloseOnSelect:!0,children:[D.jsxs(c.Trigger,{className:`trigger fixedWidth`,children:[D.jsxs(`span`,{children:[`Multi Select (`,i.size,`)`]}),D.jsx(a,{icon:`arrow_drop_down`})]}),D.jsxs(c.Content,{children:[D.jsx(c.Header,{children:D.jsx(v,{placeholder:`Search`,value:n,onValueChange:r,onKeyDown:e=>e.stopPropagation(),slots:{startAdornment:D.jsx(a,{icon:`search`,size:`tiny`})}})}),d.map(e=>{let t=`variant`in e&&e.variant===`error`;return D.jsxs(c.Item,{value:e.id,variant:t?`error`:void 0,children:[t?D.jsx(a,{icon:`search`,size:`tiny`}):D.jsx(u,{tabIndex:-1,checked:i.has(e.id),onCheckedChange:()=>m(e.id)}),D.jsxs(g,{direction:`column`,gap:`var(--3xs)`,children:[D.jsx(p,{className:`item-label`,variant:`body-sm-reg`,color:t?`error`:void 0,children:e.label}),D.jsx(p,{className:`item-description`,variant:`body-xs-reg`,color:t?`error`:void 0,children:e.description})]})]},e.id)}),!!f.length&&D.jsxs(c.ItemGroup,{children:[D.jsx(c.ItemGroupLabel,{children:`Group Name`}),D.jsx(c.ItemGroupContent,{children:f.map(e=>D.jsxs(c.Item,{value:e.id,children:[D.jsx(u,{tabIndex:-1,checked:i.has(e.id),onCheckedChange:()=>m(e.id)}),D.jsxs(g,{direction:`column`,gap:`var(--3xs)`,children:[D.jsx(p,{className:`item-label`,variant:`body-sm-reg`,children:e.label}),D.jsx(p,{className:`item-description`,variant:`body-xs-reg`,children:e.description})]})]},e.id))})]}),D.jsxs(c.Actions,{children:[D.jsx(b,{design:`v1.2`,buttonType:`secondary`,size:`small`,onClick:()=>{t(!1),r(``)},children:`Cancel`}),D.jsx(b,{design:`v1.2`,buttonType:`primary`,size:`small`,onClick:h,children:`Apply`})]})]})]})}},N={name:`Collapsible Group (Controlled)`,parameters:{docs:{description:{story:`The collapsed state is controlled externally via props, and the onCollapsedChange callback is triggered when the user clicks the group label.`},source:{type:`code`}}},render:function(e){let[t,n]=E.useState(!1);return D.jsxs(c.Root,{positioning:{sameWidth:!0},children:[D.jsxs(c.Trigger,{className:`trigger fixedWidth`,children:[D.jsx(`span`,{children:`Controlled Group`}),D.jsx(a,{icon:`arrow_drop_down`})]}),D.jsx(c.Content,{children:D.jsxs(c.ItemGroup,{collapsed:t,onCollapsedChange:t=>{n(t),e.onCollapsedChange?.(t)},children:[D.jsx(c.ItemGroupLabel,{children:`Settings`}),D.jsxs(c.ItemGroupContent,{children:[D.jsxs(c.Item,{value:`profile`,children:[D.jsx(a,{icon:`person`}),D.jsx(`span`,{children:`Profile`})]}),D.jsxs(c.Item,{value:`preferences`,children:[D.jsx(a,{icon:`settings`}),D.jsx(`span`,{children:`Preferences`})]}),D.jsxs(c.Item,{value:`notifications`,children:[D.jsx(a,{icon:`notifications`}),D.jsx(`span`,{children:`Notifications`})]})]})]})})]})},args:{onCollapsedChange:O()}},P={name:`Radio List with Actions`,parameters:{docs:{description:{story:`Dropdown with radio items using DsRadioGroup. Single selection with search and action buttons. Blue background for selected items.`},source:{type:`code`}}},render:function(){let[e,t]=E.useState(!1),[n,r]=E.useState(``),[i,o]=E.useState(null),s=[{value:`option1`,label:`Menu text 1`,description:`Info Text`},{value:`option2`,label:`Menu text 2`,description:`Info Text`},{value:`option3`,label:`Menu text 3`,description:`Info Text`},{value:`option4`,label:`Menu text 4`,description:`Info Text`}].filter(e=>e.label.toLowerCase().includes(n.toLowerCase()));return D.jsxs(c.Root,{open:e,onOpenChange:t,onSelect:o,positioning:{sameWidth:!0},preventCloseOnSelect:!0,children:[D.jsxs(c.Trigger,{className:`trigger fixedWidth`,children:[D.jsx(`span`,{children:i||`Select an option`}),D.jsx(a,{icon:`arrow_drop_down`})]}),D.jsxs(c.Content,{children:[D.jsx(c.Header,{children:D.jsx(v,{placeholder:`Search`,value:n,onValueChange:r,onKeyDown:e=>e.stopPropagation(),slots:{startAdornment:D.jsx(a,{icon:`search`,size:`tiny`})}})}),D.jsx(f.Root,{className:`radio-group`,value:i,onValueChange:o,children:s.map(e=>D.jsxs(c.Item,{value:e.value,className:i===e.value?`radio-selected`:``,children:[D.jsx(f.Item,{value:e.value}),D.jsxs(g,{direction:`column`,gap:`var(--3xs)`,children:[D.jsx(p,{className:`item-label`,variant:`body-sm-reg`,children:e.label}),D.jsx(p,{className:`item-description`,variant:`body-xs-reg`,children:e.description})]})]},e.value))}),D.jsxs(c.Actions,{children:[D.jsx(b,{design:`v1.2`,variant:`danger`,size:`small`,onClick:()=>{o(``),t(!1),r(``)},children:`Reset`}),D.jsx(b,{design:`v1.2`,buttonType:`secondary`,size:`small`,onClick:()=>{t(!1),r(``)},children:`Cancel`}),D.jsx(b,{design:`v1.2`,buttonType:`primary`,size:`small`,onClick:()=>{t(!1)},children:`Apply`})]})]})]})}},F={parameters:{docs:{description:{story:'The User Menu composed pattern: a `DsUserCard` header identifying the signed-in user, a list of account actions, and a full-width logout action pinned in a sticky `Actions align="stretch"` slot. User Menu is not a component — it is this composition of `DsUserCard`, `DsDropdownMenu.Item`s, and `DsDropdownMenu.Actions`.'}}},render:()=>{let e=O(),t=O(),n=O();return D.jsxs(c.Root,{positioning:{placement:`bottom-end`},children:[D.jsx(c.Trigger,{asChild:!0,children:D.jsx(b,{design:`v1.2`,buttonType:`secondary`,children:D.jsx(l,{name:`Mockup Developer`,size:`sm`})})}),D.jsxs(c.Content,{children:[D.jsx(w,{name:`Mockup Developer`,subtitle:`developer@mock.local`}),D.jsxs(c.Item,{value:`profile`,onSelect:e,children:[D.jsx(a,{icon:`person`}),D.jsx(`span`,{children:`Profile`})]}),D.jsxs(c.Item,{value:`settings`,onSelect:t,children:[D.jsx(a,{icon:`settings`}),D.jsx(`span`,{children:`Settings`})]}),D.jsx(c.Actions,{align:`stretch`,children:D.jsxs(c.Item,{value:`logout`,onSelect:n,children:[D.jsx(a,{icon:`logout`}),D.jsx(`span`,{children:`Log out`})]})})]})]})}},I={parameters:{docs:{description:{story:`Action Menu pattern from Figma design system demonstrating nested submenus. Features both full-size button and icon button variants. Menu items can trigger submenus using TriggerItem with right arrow indicators. Includes separators and danger-styled items for risky actions.`}}},render:()=>{let e=O(),t=O(),n=O(),r=O(),i=O(),o=O();return D.jsxs(c.Root,{children:[D.jsx(c.Trigger,{asChild:!0,children:D.jsx(b,{design:`v1.2`,buttonType:`secondary`,children:D.jsx(a,{icon:`more_vert`})})}),D.jsxs(c.Content,{children:[D.jsxs(c.Item,{value:`edit`,onSelect:e,children:[D.jsx(a,{icon:`edit`}),D.jsx(`span`,{children:`Edit`})]}),D.jsxs(c.Item,{value:`duplicate`,onSelect:t,children:[D.jsx(a,{icon:`content_copy`}),D.jsx(`span`,{children:`Duplicate`})]}),D.jsxs(c.Root,{positioning:{placement:`right-start`},children:[D.jsxs(c.TriggerItem,{className:`action-menu-item`,children:[D.jsx(a,{icon:`share`}),D.jsx(`span`,{children:`Share`})]}),D.jsxs(c.Content,{children:[D.jsxs(c.Item,{value:`share-email`,onSelect:n,children:[D.jsx(a,{icon:`mail`}),D.jsx(`span`,{children:`Email`})]}),D.jsxs(c.Item,{value:`share-link`,onSelect:r,children:[D.jsx(a,{icon:`link`}),D.jsx(`span`,{children:`Copy Link`})]}),D.jsxs(c.Item,{value:`share-social`,onSelect:i,children:[D.jsx(a,{icon:`public`}),D.jsx(`span`,{children:`Social Media`})]})]})]}),D.jsx(c.Separator,{}),D.jsxs(c.Item,{value:`delete`,onSelect:o,className:`danger`,children:[D.jsx(a,{icon:`delete`}),D.jsx(`span`,{children:`Delete item`})]})]})]})}},L={name:`Nested Submenus (3 levels)`,parameters:{docs:{description:{story:'Submenus nest arbitrarily deep by nesting a `Root` + `TriggerItem` + `Content` inside a parent `Content`. Here a top-level "New" item opens a submenu whose "From Template" item opens a third-level submenu. Each nested `Root` needs its own `placement` (`right-start`) so the flyout opens beside its trigger.'}}},render:()=>{let e=O(),t=O(),n=O(),r=O(),i=O();return D.jsxs(c.Root,{children:[D.jsxs(c.Trigger,{className:`trigger`,children:[D.jsx(`span`,{children:`File`}),D.jsx(a,{icon:`arrow_drop_down`})]}),D.jsxs(c.Content,{children:[D.jsxs(c.Root,{positioning:{placement:`right-start`},children:[D.jsxs(c.TriggerItem,{className:`action-menu-item`,children:[D.jsx(a,{icon:`note_add`}),D.jsx(`span`,{children:`New`})]}),D.jsxs(c.Content,{children:[D.jsxs(c.Item,{value:`blank`,onSelect:e,children:[D.jsx(a,{icon:`description`}),D.jsx(`span`,{children:`Blank Document`})]}),D.jsxs(c.Root,{positioning:{placement:`right-start`},children:[D.jsxs(c.TriggerItem,{className:`action-menu-item`,children:[D.jsx(a,{icon:`dashboard`}),D.jsx(`span`,{children:`From Template`})]}),D.jsxs(c.Content,{children:[D.jsx(c.Item,{value:`template-resume`,onSelect:t,children:D.jsx(`span`,{children:`Resume`})}),D.jsx(c.Item,{value:`template-invoice`,onSelect:n,children:D.jsx(`span`,{children:`Invoice`})}),D.jsx(c.Item,{value:`template-letter`,onSelect:r,children:D.jsx(`span`,{children:`Letter`})})]})]})]})]}),D.jsxs(c.Item,{value:`open`,onSelect:i,children:[D.jsx(a,{icon:`folder_open`}),D.jsx(`span`,{children:`Open…`})]})]})]})}},R=[`Default`,`SelectableList`,`CheckboxList`,`CollapsibleGroupControlled`,`RadioList`,`UserMenu`,`ActionMenu`,`NestedSubmenus`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'A basic dropdown menu with action items. Each item can have an icon and onSelect handler. Items can be disabled. Use separators to divide different action groups.',
			},
		},
	},
	render: () => {
		const handleEdit = fn();
		const handleDuplicate = fn();
		const handleShare = fn();
		const handleDelete = fn();

		return (
			<DsDropdownMenu.Root>
				<DsDropdownMenu.Trigger className="trigger">
					<span>Actions</span>
					<DsIcon icon="more_vert" />
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Item value="edit" onSelect={handleEdit}>
						<DsIcon icon="edit" />
						<span>Edit</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Item value="duplicate" onSelect={handleDuplicate}>
						<DsIcon icon="content_copy" />
						<span>Duplicate</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Item value="share" onSelect={handleShare}>
						<DsIcon icon="share" />
						<span>Share</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Separator />
					<DsDropdownMenu.Item value="delete" onSelect={handleDelete} className="danger">
						<DsIcon icon="delete" />
						<span>Delete</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Item value="disabled" disabled>
						<DsIcon icon="block" />
						<span>Disabled Option</span>
					</DsDropdownMenu.Item>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	name: 'Selectable List with Search',
	parameters: {
		docs: {
			description: {
				story:
					'Dropdown with search functionality and selection tracking. Users can filter items and see which item is selected with a check indicator.',
			},
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [search, setSearch] = useState('');
		const [selected, setSelected] = useState<string | undefined>('option1');

		const options = [
			{ value: 'option1', label: 'Option 1' },
			{ value: 'option2', label: 'Option 2' },
			{ value: 'option3', label: 'Option 3' },
			{ value: 'option4', label: 'Option 4' },
		];

		const selectedOption = options.find((opt) => opt.value === selected)?.label;
		const filteredOptions = options.filter((opt) => opt.label.toLowerCase().includes(search.toLowerCase()));

		return (
			<DsDropdownMenu.Root onSelect={setSelected} positioning={{ sameWidth: true }}>
				<DsDropdownMenu.Trigger className="trigger fixedWidth">
					<span>{selectedOption || 'Select an option'}</span>
					<DsIcon icon="arrow_drop_down" />
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Header>
						<DsTextInput
							placeholder="Search"
							value={search}
							onValueChange={setSearch}
							onKeyDown={(e) => e.stopPropagation()}
							slots={{
								startAdornment: <DsIcon icon="search" size="tiny" />,
							}}
						/>
					</DsDropdownMenu.Header>
					{filteredOptions.map((option) => (
						<DsDropdownMenu.Item key={option.value} value={option.value} selected={selected === option.value}>
							{option.label}
							{selected === option.value && <DsDropdownMenu.ItemIndicator />}
						</DsDropdownMenu.Item>
					))}
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	name: 'Checkbox List with Groups',
	parameters: {
		docs: {
			description: {
				story:
					'Dropdown with checkbox items in collapsible groups. Uses DsCheckbox component for each item. Includes search and action buttons.',
			},
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [open, setOpen] = useState(false);
		const [search, setSearch] = useState('');
		const [selected, setSelected] = useState(new Set(['item1']));

		const items = [
			{ id: 'item1', label: 'Menu text 1', description: 'Info Text' },
			{ id: 'item2', label: 'Menu text 2', description: 'Info Text' },
			{
				id: 'item-error',
				label: 'Error item',
				description: 'Something went wrong',
				variant: 'error' as const,
			},
		];

		const groupedItems = [
			{ id: 'item3', label: 'Menu text 3', description: 'Info Text' },
			{ id: 'item4', label: 'Menu text 4', description: 'Info Text' },
			{ id: 'item5', label: 'Menu text 5', description: 'Info Text' },
			{ id: 'item6', label: 'Menu text 6', description: 'Info Text' },
			{ id: 'item7', label: 'Menu text 7', description: 'Info Text' },
		];

		const filteredItems = items.filter((item) => item.label.toLowerCase().includes(search.toLowerCase()));
		const filteredGroupedItems = groupedItems.filter((item) =>
			item.label.toLowerCase().includes(search.toLowerCase()),
		);

		const toggleSelection = (id: string) => {
			const newSelected = new Set(selected);
			if (newSelected.has(id)) {
				newSelected.delete(id);
			} else {
				newSelected.add(id);
			}
			setSelected(newSelected);
		};

		const handleApply = fn();

		const handleCancel = () => {
			setOpen(false);
			setSearch('');
		};

		return (
			<DsDropdownMenu.Root
				open={open}
				onOpenChange={setOpen}
				onSelect={toggleSelection}
				positioning={{ sameWidth: true }}
				preventCloseOnSelect
			>
				<DsDropdownMenu.Trigger className="trigger fixedWidth">
					<span>Multi Select ({selected.size})</span>
					<DsIcon icon="arrow_drop_down" />
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Header>
						<DsTextInput
							placeholder="Search"
							value={search}
							onValueChange={setSearch}
							onKeyDown={(e) => e.stopPropagation()}
							slots={{
								startAdornment: <DsIcon icon="search" size="tiny" />,
							}}
						/>
					</DsDropdownMenu.Header>
					{filteredItems.map((item) => {
						const isError = 'variant' in item && item.variant === 'error';

						return (
							<DsDropdownMenu.Item key={item.id} value={item.id} variant={isError ? 'error' : undefined}>
								{isError ? (
									<DsIcon icon="search" size="tiny" />
								) : (
									<DsCheckbox
										tabIndex={-1}
										checked={selected.has(item.id)}
										onCheckedChange={() => toggleSelection(item.id)}
									/>
								)}
								<DsStack direction="column" gap="var(--3xs)">
									<DsTypography
										className="item-label"
										variant="body-sm-reg"
										color={isError ? 'error' : undefined}
									>
										{item.label}
									</DsTypography>
									<DsTypography
										className="item-description"
										variant="body-xs-reg"
										color={isError ? 'error' : undefined}
									>
										{item.description}
									</DsTypography>
								</DsStack>
							</DsDropdownMenu.Item>
						);
					})}
					{!!filteredGroupedItems.length && (
						<DsDropdownMenu.ItemGroup>
							<DsDropdownMenu.ItemGroupLabel>Group Name</DsDropdownMenu.ItemGroupLabel>
							<DsDropdownMenu.ItemGroupContent>
								{filteredGroupedItems.map((item) => (
									<DsDropdownMenu.Item key={item.id} value={item.id}>
										<DsCheckbox
											tabIndex={-1}
											checked={selected.has(item.id)}
											onCheckedChange={() => toggleSelection(item.id)}
										/>
										<DsStack direction="column" gap="var(--3xs)">
											<DsTypography className="item-label" variant="body-sm-reg">
												{item.label}
											</DsTypography>
											<DsTypography className="item-description" variant="body-xs-reg">
												{item.description}
											</DsTypography>
										</DsStack>
									</DsDropdownMenu.Item>
								))}
							</DsDropdownMenu.ItemGroupContent>
						</DsDropdownMenu.ItemGroup>
					)}
					<DsDropdownMenu.Actions>
						<DsButton design="v1.2" buttonType="secondary" size="small" onClick={handleCancel}>
							Cancel
						</DsButton>
						<DsButton design="v1.2" buttonType="primary" size="small" onClick={handleApply}>
							Apply
						</DsButton>
					</DsDropdownMenu.Actions>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	name: 'Collapsible Group (Controlled)',
	parameters: {
		docs: {
			description: {
				story:
					'The collapsed state is controlled externally via props, and the onCollapsedChange callback is triggered when the user clicks the group label.',
			},
			source: { type: 'code' },
		},
	},
	render: function Render(args) {
		const [collapsed, setCollapsed] = useState(false);

		const handleCollapsedChange = (newCollapsed: boolean) => {
			setCollapsed(newCollapsed);
			args.onCollapsedChange?.(newCollapsed);
		};

		return (
			<DsDropdownMenu.Root positioning={{ sameWidth: true }}>
				<DsDropdownMenu.Trigger className="trigger fixedWidth">
					<span>Controlled Group</span>
					<DsIcon icon="arrow_drop_down" />
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.ItemGroup collapsed={collapsed} onCollapsedChange={handleCollapsedChange}>
						<DsDropdownMenu.ItemGroupLabel>Settings</DsDropdownMenu.ItemGroupLabel>
						<DsDropdownMenu.ItemGroupContent>
							<DsDropdownMenu.Item value="profile">
								<DsIcon icon="person" />
								<span>Profile</span>
							</DsDropdownMenu.Item>
							<DsDropdownMenu.Item value="preferences">
								<DsIcon icon="settings" />
								<span>Preferences</span>
							</DsDropdownMenu.Item>
							<DsDropdownMenu.Item value="notifications">
								<DsIcon icon="notifications" />
								<span>Notifications</span>
							</DsDropdownMenu.Item>
						</DsDropdownMenu.ItemGroupContent>
					</DsDropdownMenu.ItemGroup>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
	args: {
		onCollapsedChange: fn(),
	},
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	name: 'Radio List with Actions',
	parameters: {
		docs: {
			description: {
				story:
					'Dropdown with radio items using DsRadioGroup. Single selection with search and action buttons. Blue background for selected items.',
			},
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [open, setOpen] = useState(false);
		const [search, setSearch] = useState('');
		const [tempSelected, setTempSelected] = useState<string | null>(null);

		const options = [
			{ value: 'option1', label: 'Menu text 1', description: 'Info Text' },
			{ value: 'option2', label: 'Menu text 2', description: 'Info Text' },
			{ value: 'option3', label: 'Menu text 3', description: 'Info Text' },
			{ value: 'option4', label: 'Menu text 4', description: 'Info Text' },
		];

		const filteredOptions = options.filter((opt) => opt.label.toLowerCase().includes(search.toLowerCase()));

		const handleApply = () => {
			setOpen(false);
		};

		const handleCancel = () => {
			setOpen(false);
			setSearch('');
		};

		const handleReset = () => {
			setTempSelected('');
			setOpen(false);
			setSearch('');
		};

		return (
			<DsDropdownMenu.Root
				open={open}
				onOpenChange={setOpen}
				onSelect={setTempSelected}
				positioning={{ sameWidth: true }}
				preventCloseOnSelect
			>
				<DsDropdownMenu.Trigger className="trigger fixedWidth">
					<span>{tempSelected || 'Select an option'}</span>
					<DsIcon icon="arrow_drop_down" />
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Header>
						<DsTextInput
							placeholder="Search"
							value={search}
							onValueChange={setSearch}
							onKeyDown={(e) => e.stopPropagation()}
							slots={{
								startAdornment: <DsIcon icon="search" size="tiny" />,
							}}
						/>
					</DsDropdownMenu.Header>
					<DsRadioGroup.Root className="radio-group" value={tempSelected} onValueChange={setTempSelected}>
						{filteredOptions.map((option) => (
							<DsDropdownMenu.Item
								key={option.value}
								value={option.value}
								className={tempSelected === option.value ? 'radio-selected' : ''}
							>
								<DsRadioGroup.Item value={option.value} />
								<DsStack direction="column" gap="var(--3xs)">
									<DsTypography className="item-label" variant="body-sm-reg">
										{option.label}
									</DsTypography>
									<DsTypography className="item-description" variant="body-xs-reg">
										{option.description}
									</DsTypography>
								</DsStack>
							</DsDropdownMenu.Item>
						))}
					</DsRadioGroup.Root>
					<DsDropdownMenu.Actions>
						<DsButton design="v1.2" variant="danger" size="small" onClick={handleReset}>
							Reset
						</DsButton>
						<DsButton design="v1.2" buttonType="secondary" size="small" onClick={handleCancel}>
							Cancel
						</DsButton>
						<DsButton design="v1.2" buttonType="primary" size="small" onClick={handleApply}>
							Apply
						</DsButton>
					</DsDropdownMenu.Actions>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'The User Menu composed pattern: a \`DsUserCard\` header identifying the signed-in user, a list of account actions, and a full-width logout action pinned in a sticky \`Actions align="stretch"\` slot. User Menu is not a component — it is this composition of \`DsUserCard\`, \`DsDropdownMenu.Item\`s, and \`DsDropdownMenu.Actions\`.',
			},
		},
	},
	render: () => {
		const handleProfile = fn();
		const handleSettings = fn();
		const handleLogout = fn();

		return (
			<DsDropdownMenu.Root positioning={{ placement: 'bottom-end' }}>
				<DsDropdownMenu.Trigger asChild>
					<DsButton design="v1.2" buttonType="secondary">
						<DsAvatar name="Mockup Developer" size="sm" />
					</DsButton>
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsUserCard name="Mockup Developer" subtitle="developer@mock.local" />
					<DsDropdownMenu.Item value="profile" onSelect={handleProfile}>
						<DsIcon icon="person" />
						<span>Profile</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Item value="settings" onSelect={handleSettings}>
						<DsIcon icon="settings" />
						<span>Settings</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Actions align="stretch">
						<DsDropdownMenu.Item value="logout" onSelect={handleLogout}>
							<DsIcon icon="logout" />
							<span>Log out</span>
						</DsDropdownMenu.Item>
					</DsDropdownMenu.Actions>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Action Menu pattern from Figma design system demonstrating nested submenus. Features both full-size button and icon button variants. Menu items can trigger submenus using TriggerItem with right arrow indicators. Includes separators and danger-styled items for risky actions.',
			},
		},
	},
	render: () => {
		const handleEdit = fn();
		const handleDuplicate = fn();
		const handleShareEmail = fn();
		const handleShareLink = fn();
		const handleShareSocial = fn();
		const handleDelete = fn();

		return (
			<DsDropdownMenu.Root>
				<DsDropdownMenu.Trigger asChild>
					<DsButton design="v1.2" buttonType="secondary">
						<DsIcon icon="more_vert" />
					</DsButton>
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Item value="edit" onSelect={handleEdit}>
						<DsIcon icon="edit" />
						<span>Edit</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Item value="duplicate" onSelect={handleDuplicate}>
						<DsIcon icon="content_copy" />
						<span>Duplicate</span>
					</DsDropdownMenu.Item>
					<DsDropdownMenu.Root positioning={{ placement: 'right-start' }}>
						<DsDropdownMenu.TriggerItem className="action-menu-item">
							<DsIcon icon="share" />
							<span>Share</span>
						</DsDropdownMenu.TriggerItem>
						<DsDropdownMenu.Content>
							<DsDropdownMenu.Item value="share-email" onSelect={handleShareEmail}>
								<DsIcon icon="mail" />
								<span>Email</span>
							</DsDropdownMenu.Item>
							<DsDropdownMenu.Item value="share-link" onSelect={handleShareLink}>
								<DsIcon icon="link" />
								<span>Copy Link</span>
							</DsDropdownMenu.Item>
							<DsDropdownMenu.Item value="share-social" onSelect={handleShareSocial}>
								<DsIcon icon="public" />
								<span>Social Media</span>
							</DsDropdownMenu.Item>
						</DsDropdownMenu.Content>
					</DsDropdownMenu.Root>
					<DsDropdownMenu.Separator />
					<DsDropdownMenu.Item value="delete" onSelect={handleDelete} className="danger">
						<DsIcon icon="delete" />
						<span>Delete item</span>
					</DsDropdownMenu.Item>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	name: 'Nested Submenus (3 levels)',
	parameters: {
		docs: {
			description: {
				story:
					'Submenus nest arbitrarily deep by nesting a \`Root\` + \`TriggerItem\` + \`Content\` inside a parent \`Content\`. Here a top-level "New" item opens a submenu whose "From Template" item opens a third-level submenu. Each nested \`Root\` needs its own \`placement\` (\`right-start\`) so the flyout opens beside its trigger.',
			},
		},
	},
	render: () => {
		const handleBlank = fn();
		const handleResume = fn();
		const handleInvoice = fn();
		const handleLetter = fn();
		const handleOpen = fn();

		return (
			<DsDropdownMenu.Root>
				<DsDropdownMenu.Trigger className="trigger">
					<span>File</span>
					<DsIcon icon="arrow_drop_down" />
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Root positioning={{ placement: 'right-start' }}>
						<DsDropdownMenu.TriggerItem className="action-menu-item">
							<DsIcon icon="note_add" />
							<span>New</span>
						</DsDropdownMenu.TriggerItem>
						<DsDropdownMenu.Content>
							<DsDropdownMenu.Item value="blank" onSelect={handleBlank}>
								<DsIcon icon="description" />
								<span>Blank Document</span>
							</DsDropdownMenu.Item>
							<DsDropdownMenu.Root positioning={{ placement: 'right-start' }}>
								<DsDropdownMenu.TriggerItem className="action-menu-item">
									<DsIcon icon="dashboard" />
									<span>From Template</span>
								</DsDropdownMenu.TriggerItem>
								<DsDropdownMenu.Content>
									<DsDropdownMenu.Item value="template-resume" onSelect={handleResume}>
										<span>Resume</span>
									</DsDropdownMenu.Item>
									<DsDropdownMenu.Item value="template-invoice" onSelect={handleInvoice}>
										<span>Invoice</span>
									</DsDropdownMenu.Item>
									<DsDropdownMenu.Item value="template-letter" onSelect={handleLetter}>
										<span>Letter</span>
									</DsDropdownMenu.Item>
								</DsDropdownMenu.Content>
							</DsDropdownMenu.Root>
						</DsDropdownMenu.Content>
					</DsDropdownMenu.Root>
					<DsDropdownMenu.Item value="open" onSelect={handleOpen}>
						<DsIcon icon="folder_open" />
						<span>Open…</span>
					</DsDropdownMenu.Item>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	},
}`,...L.parameters?.docs?.source}}}})))()}z();export{I as ActionMenu,M as CheckboxList,N as CollapsibleGroupControlled,A as Default,L as NestedSubmenus,P as RadioList,j as SelectableList,F as UserMenu,R as __namedExportsOrder,k as default};