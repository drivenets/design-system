import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-g1Kh3Emm.js";import{t as n}from"./react-D_lY8FQD.js";import{n as r,t as i}from"./ds-icon-DskFPOeV.js";import{r as a,t as o}from"./ds-dropdown-menu-y78Kzq5o.js";import{i as s}from"./ds-avatar.types-CjhF4IIp.js";import{n as c,t as l}from"./ds-checkbox-B7CdchUO.js";import{t as u}from"./ds-radio-group-BXeGD1kl.js";import{n as d,t as f}from"./ds-typography-C9VNzJw0.js";import{n as p,t as m}from"./ds-stack-ClygB9WS.js";import{t as h}from"./ds-avatar-lvsyHG01.js";import{r as g}from"./ds-text-input.types-a2qRKUdc.js";import{t as _}from"./ds-text-input-ldZ1dzD0.js";import{n as v,t as y}from"./ds-button-BtmuUph1.js";import"./ds-dropdown-menu.stories-DapDSBRD.js";import{t as b}from"./ds-radio-group-DEC1B2xQ.js";import{n as x,t as S}from"./ds-user-card-k-vdGIoR.js";function C(){return(C=e((()=>{x()})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{w=n(),a(),i(),_(),l(),f(),p(),y(),b(),C(),h(),T=t(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Components/DropdownMenu`,component:o.Root,parameters:{layout:`centered`}},O={parameters:{docs:{description:{story:`A basic dropdown menu with action items. Each item can have an icon and onSelect handler. Items can be disabled. Use separators to divide different action groups.`}}},render:()=>{let e=E(),t=E(),n=E(),i=E();return T.jsxs(o.Root,{children:[T.jsxs(o.Trigger,{className:`trigger`,children:[T.jsx(`span`,{children:`Actions`}),T.jsx(r,{icon:`more_vert`})]}),T.jsxs(o.Content,{children:[T.jsxs(o.Item,{value:`edit`,onSelect:e,children:[T.jsx(r,{icon:`edit`}),T.jsx(`span`,{children:`Edit`})]}),T.jsxs(o.Item,{value:`duplicate`,onSelect:t,children:[T.jsx(r,{icon:`content_copy`}),T.jsx(`span`,{children:`Duplicate`})]}),T.jsxs(o.Item,{value:`share`,onSelect:n,children:[T.jsx(r,{icon:`share`}),T.jsx(`span`,{children:`Share`})]}),T.jsx(o.Separator,{}),T.jsxs(o.Item,{value:`delete`,onSelect:i,className:`danger`,children:[T.jsx(r,{icon:`delete`}),T.jsx(`span`,{children:`Delete`})]}),T.jsxs(o.Item,{value:`disabled`,disabled:!0,children:[T.jsx(r,{icon:`block`}),T.jsx(`span`,{children:`Disabled Option`})]})]})]})}},k={name:`Selectable List with Search`,parameters:{docs:{description:{story:`Dropdown with search functionality and selection tracking. Users can filter items and see which item is selected with a check indicator.`},source:{type:`code`}}},render:function(){let[e,t]=w.useState(``),[n,i]=w.useState(`option1`),a=[{value:`option1`,label:`Option 1`},{value:`option2`,label:`Option 2`},{value:`option3`,label:`Option 3`},{value:`option4`,label:`Option 4`}],s=a.find(e=>e.value===n)?.label,c=a.filter(t=>t.label.toLowerCase().includes(e.toLowerCase()));return T.jsxs(o.Root,{onSelect:i,positioning:{sameWidth:!0},children:[T.jsxs(o.Trigger,{className:`trigger fixedWidth`,children:[T.jsx(`span`,{children:s||`Select an option`}),T.jsx(r,{icon:`arrow_drop_down`})]}),T.jsxs(o.Content,{children:[T.jsx(o.Header,{children:T.jsx(g,{placeholder:`Search`,value:e,onValueChange:t,onKeyDown:e=>e.stopPropagation(),slots:{startAdornment:T.jsx(r,{icon:`search`,size:`tiny`})}})}),c.map(e=>T.jsxs(o.Item,{value:e.value,selected:n===e.value,children:[e.label,n===e.value&&T.jsx(o.ItemIndicator,{})]},e.value))]})]})}},A={name:`Checkbox List with Groups`,parameters:{docs:{description:{story:`Dropdown with checkbox items in collapsible groups. Uses DsCheckbox component for each item. Includes search and action buttons.`},source:{type:`code`}}},render:function(){let[e,t]=w.useState(!1),[n,i]=w.useState(``),[a,s]=w.useState(new Set([`item1`])),l=[{id:`item1`,label:`Menu text 1`,description:`Info Text`},{id:`item2`,label:`Menu text 2`,description:`Info Text`},{id:`item-error`,label:`Error item`,description:`Something went wrong`,variant:`error`}],u=[{id:`item3`,label:`Menu text 3`,description:`Info Text`},{id:`item4`,label:`Menu text 4`,description:`Info Text`},{id:`item5`,label:`Menu text 5`,description:`Info Text`},{id:`item6`,label:`Menu text 6`,description:`Info Text`},{id:`item7`,label:`Menu text 7`,description:`Info Text`}],f=l.filter(e=>e.label.toLowerCase().includes(n.toLowerCase())),p=u.filter(e=>e.label.toLowerCase().includes(n.toLowerCase())),h=e=>{let t=new Set(a);t.has(e)?t.delete(e):t.add(e),s(t)},_=E();return T.jsxs(o.Root,{open:e,onOpenChange:t,onSelect:h,positioning:{sameWidth:!0},preventCloseOnSelect:!0,children:[T.jsxs(o.Trigger,{className:`trigger fixedWidth`,children:[T.jsxs(`span`,{children:[`Multi Select (`,a.size,`)`]}),T.jsx(r,{icon:`arrow_drop_down`})]}),T.jsxs(o.Content,{children:[T.jsx(o.Header,{children:T.jsx(g,{placeholder:`Search`,value:n,onValueChange:i,onKeyDown:e=>e.stopPropagation(),slots:{startAdornment:T.jsx(r,{icon:`search`,size:`tiny`})}})}),f.map(e=>{let t=`variant`in e&&e.variant===`error`;return T.jsxs(o.Item,{value:e.id,variant:t?`error`:void 0,children:[t?T.jsx(r,{icon:`search`,size:`tiny`}):T.jsx(c,{tabIndex:-1,checked:a.has(e.id),onCheckedChange:()=>h(e.id)}),T.jsxs(m,{direction:`column`,gap:`var(--3xs)`,children:[T.jsx(d,{className:`item-label`,variant:`body-sm-reg`,color:t?`error`:void 0,children:e.label}),T.jsx(d,{className:`item-description`,variant:`body-xs-reg`,color:t?`error`:void 0,children:e.description})]})]},e.id)}),!!p.length&&T.jsxs(o.ItemGroup,{children:[T.jsx(o.ItemGroupLabel,{children:`Group Name`}),T.jsx(o.ItemGroupContent,{children:p.map(e=>T.jsxs(o.Item,{value:e.id,children:[T.jsx(c,{tabIndex:-1,checked:a.has(e.id),onCheckedChange:()=>h(e.id)}),T.jsxs(m,{direction:`column`,gap:`var(--3xs)`,children:[T.jsx(d,{className:`item-label`,variant:`body-sm-reg`,children:e.label}),T.jsx(d,{className:`item-description`,variant:`body-xs-reg`,children:e.description})]})]},e.id))})]}),T.jsxs(o.Actions,{children:[T.jsx(v,{design:`v1.2`,buttonType:`secondary`,size:`small`,onClick:()=>{t(!1),i(``)},children:`Cancel`}),T.jsx(v,{design:`v1.2`,buttonType:`primary`,size:`small`,onClick:_,children:`Apply`})]})]})]})}},j={name:`Collapsible Group (Controlled)`,parameters:{docs:{description:{story:`The collapsed state is controlled externally via props, and the onCollapsedChange callback is triggered when the user clicks the group label.`},source:{type:`code`}}},render:function(e){let[t,n]=w.useState(!1);return T.jsxs(o.Root,{positioning:{sameWidth:!0},children:[T.jsxs(o.Trigger,{className:`trigger fixedWidth`,children:[T.jsx(`span`,{children:`Controlled Group`}),T.jsx(r,{icon:`arrow_drop_down`})]}),T.jsx(o.Content,{children:T.jsxs(o.ItemGroup,{collapsed:t,onCollapsedChange:t=>{n(t),e.onCollapsedChange?.(t)},children:[T.jsx(o.ItemGroupLabel,{children:`Settings`}),T.jsxs(o.ItemGroupContent,{children:[T.jsxs(o.Item,{value:`profile`,children:[T.jsx(r,{icon:`person`}),T.jsx(`span`,{children:`Profile`})]}),T.jsxs(o.Item,{value:`preferences`,children:[T.jsx(r,{icon:`settings`}),T.jsx(`span`,{children:`Preferences`})]}),T.jsxs(o.Item,{value:`notifications`,children:[T.jsx(r,{icon:`notifications`}),T.jsx(`span`,{children:`Notifications`})]})]})]})})]})},args:{onCollapsedChange:E()}},M={name:`Radio List with Actions`,parameters:{docs:{description:{story:`Dropdown with radio items using DsRadioGroup. Single selection with search and action buttons. Blue background for selected items.`},source:{type:`code`}}},render:function(){let[e,t]=w.useState(!1),[n,i]=w.useState(``),[a,s]=w.useState(null),c=[{value:`option1`,label:`Menu text 1`,description:`Info Text`},{value:`option2`,label:`Menu text 2`,description:`Info Text`},{value:`option3`,label:`Menu text 3`,description:`Info Text`},{value:`option4`,label:`Menu text 4`,description:`Info Text`}].filter(e=>e.label.toLowerCase().includes(n.toLowerCase()));return T.jsxs(o.Root,{open:e,onOpenChange:t,onSelect:s,positioning:{sameWidth:!0},preventCloseOnSelect:!0,children:[T.jsxs(o.Trigger,{className:`trigger fixedWidth`,children:[T.jsx(`span`,{children:a||`Select an option`}),T.jsx(r,{icon:`arrow_drop_down`})]}),T.jsxs(o.Content,{children:[T.jsx(o.Header,{children:T.jsx(g,{placeholder:`Search`,value:n,onValueChange:i,onKeyDown:e=>e.stopPropagation(),slots:{startAdornment:T.jsx(r,{icon:`search`,size:`tiny`})}})}),T.jsx(u.Root,{className:`radio-group`,value:a,onValueChange:s,children:c.map(e=>T.jsxs(o.Item,{value:e.value,className:a===e.value?`radio-selected`:``,children:[T.jsx(u.Item,{value:e.value}),T.jsxs(m,{direction:`column`,gap:`var(--3xs)`,children:[T.jsx(d,{className:`item-label`,variant:`body-sm-reg`,children:e.label}),T.jsx(d,{className:`item-description`,variant:`body-xs-reg`,children:e.description})]})]},e.value))}),T.jsxs(o.Actions,{children:[T.jsx(v,{design:`v1.2`,variant:`danger`,size:`small`,onClick:()=>{s(``),t(!1),i(``)},children:`Reset`}),T.jsx(v,{design:`v1.2`,buttonType:`secondary`,size:`small`,onClick:()=>{t(!1),i(``)},children:`Cancel`}),T.jsx(v,{design:`v1.2`,buttonType:`primary`,size:`small`,onClick:()=>{t(!1)},children:`Apply`})]})]})]})}},N={parameters:{docs:{description:{story:'The User Menu composed pattern: a `DsUserCard` header identifying the signed-in user, a list of account actions, and a full-width logout action pinned in a sticky `Actions align="stretch"` slot. User Menu is not a component — it is this composition of `DsUserCard`, `DsDropdownMenu.Item`s, and `DsDropdownMenu.Actions`.'}}},render:()=>{let e=E(),t=E(),n=E();return T.jsxs(o.Root,{positioning:{placement:`bottom-end`},children:[T.jsx(o.Trigger,{asChild:!0,children:T.jsx(v,{design:`v1.2`,buttonType:`secondary`,children:T.jsx(s,{name:`Mockup Developer`,size:`sm`})})}),T.jsxs(o.Content,{children:[T.jsx(S,{name:`Mockup Developer`,subtitle:`developer@mock.local`}),T.jsxs(o.Item,{value:`profile`,onSelect:e,children:[T.jsx(r,{icon:`person`}),T.jsx(`span`,{children:`Profile`})]}),T.jsxs(o.Item,{value:`settings`,onSelect:t,children:[T.jsx(r,{icon:`settings`}),T.jsx(`span`,{children:`Settings`})]}),T.jsx(o.Actions,{align:`stretch`,children:T.jsxs(o.Item,{value:`logout`,onSelect:n,children:[T.jsx(r,{icon:`logout`}),T.jsx(`span`,{children:`Log out`})]})})]})]})}},P={parameters:{docs:{description:{story:`Action Menu pattern from Figma design system demonstrating nested submenus. Features both full-size button and icon button variants. Menu items can trigger submenus using TriggerItem with right arrow indicators. Includes separators and danger-styled items for risky actions.`}}},render:()=>{let e=E(),t=E(),n=E(),i=E(),a=E(),s=E();return T.jsxs(o.Root,{children:[T.jsx(o.Trigger,{asChild:!0,children:T.jsx(v,{design:`v1.2`,buttonType:`secondary`,children:T.jsx(r,{icon:`more_vert`})})}),T.jsxs(o.Content,{children:[T.jsxs(o.Item,{value:`edit`,onSelect:e,children:[T.jsx(r,{icon:`edit`}),T.jsx(`span`,{children:`Edit`})]}),T.jsxs(o.Item,{value:`duplicate`,onSelect:t,children:[T.jsx(r,{icon:`content_copy`}),T.jsx(`span`,{children:`Duplicate`})]}),T.jsxs(o.Root,{positioning:{placement:`right-start`},children:[T.jsxs(o.TriggerItem,{className:`action-menu-item`,children:[T.jsx(r,{icon:`share`}),T.jsx(`span`,{children:`Share`})]}),T.jsxs(o.Content,{children:[T.jsxs(o.Item,{value:`share-email`,onSelect:n,children:[T.jsx(r,{icon:`mail`}),T.jsx(`span`,{children:`Email`})]}),T.jsxs(o.Item,{value:`share-link`,onSelect:i,children:[T.jsx(r,{icon:`link`}),T.jsx(`span`,{children:`Copy Link`})]}),T.jsxs(o.Item,{value:`share-social`,onSelect:a,children:[T.jsx(r,{icon:`public`}),T.jsx(`span`,{children:`Social Media`})]})]})]}),T.jsx(o.Separator,{}),T.jsxs(o.Item,{value:`delete`,onSelect:s,className:`danger`,children:[T.jsx(r,{icon:`delete`}),T.jsx(`span`,{children:`Delete item`})]})]})]})}},F={name:`Nested Submenus (3 levels)`,parameters:{docs:{description:{story:'Submenus nest arbitrarily deep by nesting a `Root` + `TriggerItem` + `Content` inside a parent `Content`. Here a top-level "New" item opens a submenu whose "From Template" item opens a third-level submenu. Each nested `Root` needs its own `placement` (`right-start`) so the flyout opens beside its trigger.'}}},render:()=>{let e=E(),t=E(),n=E(),i=E(),a=E();return T.jsxs(o.Root,{children:[T.jsxs(o.Trigger,{className:`trigger`,children:[T.jsx(`span`,{children:`File`}),T.jsx(r,{icon:`arrow_drop_down`})]}),T.jsxs(o.Content,{children:[T.jsxs(o.Root,{positioning:{placement:`right-start`},children:[T.jsxs(o.TriggerItem,{className:`action-menu-item`,children:[T.jsx(r,{icon:`note_add`}),T.jsx(`span`,{children:`New`})]}),T.jsxs(o.Content,{children:[T.jsxs(o.Item,{value:`blank`,onSelect:e,children:[T.jsx(r,{icon:`description`}),T.jsx(`span`,{children:`Blank Document`})]}),T.jsxs(o.Root,{positioning:{placement:`right-start`},children:[T.jsxs(o.TriggerItem,{className:`action-menu-item`,children:[T.jsx(r,{icon:`dashboard`}),T.jsx(`span`,{children:`From Template`})]}),T.jsxs(o.Content,{children:[T.jsx(o.Item,{value:`template-resume`,onSelect:t,children:T.jsx(`span`,{children:`Resume`})}),T.jsx(o.Item,{value:`template-invoice`,onSelect:n,children:T.jsx(`span`,{children:`Invoice`})}),T.jsx(o.Item,{value:`template-letter`,onSelect:i,children:T.jsx(`span`,{children:`Letter`})})]})]})]})]}),T.jsxs(o.Item,{value:`open`,onSelect:a,children:[T.jsx(r,{icon:`folder_open`}),T.jsx(`span`,{children:`Open…`})]})]})]})}},I=[`Default`,`SelectableList`,`CheckboxList`,`CollapsibleGroupControlled`,`RadioList`,`UserMenu`,`ActionMenu`,`NestedSubmenus`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'A basic dropdown menu with action items. Each item can have an icon and onSelect handler. Items can be disabled. Use separators to divide different action groups.'
      }
    }
  },
  render: () => {
    const handleEdit = fn();
    const handleDuplicate = fn();
    const handleShare = fn();
    const handleDelete = fn();
    return <DsDropdownMenu.Root>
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
            </DsDropdownMenu.Root>;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Selectable List with Search',
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with search functionality and selection tracking. Users can filter items and see which item is selected with a check indicator.'
      },
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<string | undefined>('option1');
    const options = [{
      value: 'option1',
      label: 'Option 1'
    }, {
      value: 'option2',
      label: 'Option 2'
    }, {
      value: 'option3',
      label: 'Option 3'
    }, {
      value: 'option4',
      label: 'Option 4'
    }];
    const selectedOption = options.find(opt => opt.value === selected)?.label;
    const filteredOptions = options.filter(opt => opt.label.toLowerCase().includes(search.toLowerCase()));
    return <DsDropdownMenu.Root onSelect={setSelected} positioning={{
      sameWidth: true
    }}>
                <DsDropdownMenu.Trigger className="trigger fixedWidth">
                    <span>{selectedOption || 'Select an option'}</span>
                    <DsIcon icon="arrow_drop_down" />
                </DsDropdownMenu.Trigger>
                <DsDropdownMenu.Content>
                    <DsDropdownMenu.Header>
                        <DsTextInput placeholder="Search" value={search} onValueChange={setSearch} onKeyDown={e => e.stopPropagation()} slots={{
            startAdornment: <DsIcon icon="search" size="tiny" />
          }} />
                    </DsDropdownMenu.Header>
                    {filteredOptions.map(option => <DsDropdownMenu.Item key={option.value} value={option.value} selected={selected === option.value}>
                            {option.label}
                            {selected === option.value && <DsDropdownMenu.ItemIndicator />}
                        </DsDropdownMenu.Item>)}
                </DsDropdownMenu.Content>
            </DsDropdownMenu.Root>;
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Checkbox List with Groups',
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with checkbox items in collapsible groups. Uses DsCheckbox component for each item. Includes search and action buttons.'
      },
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState(new Set(['item1']));
    const items = [{
      id: 'item1',
      label: 'Menu text 1',
      description: 'Info Text'
    }, {
      id: 'item2',
      label: 'Menu text 2',
      description: 'Info Text'
    }, {
      id: 'item-error',
      label: 'Error item',
      description: 'Something went wrong',
      variant: 'error' as const
    }];
    const groupedItems = [{
      id: 'item3',
      label: 'Menu text 3',
      description: 'Info Text'
    }, {
      id: 'item4',
      label: 'Menu text 4',
      description: 'Info Text'
    }, {
      id: 'item5',
      label: 'Menu text 5',
      description: 'Info Text'
    }, {
      id: 'item6',
      label: 'Menu text 6',
      description: 'Info Text'
    }, {
      id: 'item7',
      label: 'Menu text 7',
      description: 'Info Text'
    }];
    const filteredItems = items.filter(item => item.label.toLowerCase().includes(search.toLowerCase()));
    const filteredGroupedItems = groupedItems.filter(item => item.label.toLowerCase().includes(search.toLowerCase()));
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
    return <DsDropdownMenu.Root open={open} onOpenChange={setOpen} onSelect={toggleSelection} positioning={{
      sameWidth: true
    }} preventCloseOnSelect>
                <DsDropdownMenu.Trigger className="trigger fixedWidth">
                    <span>Multi Select ({selected.size})</span>
                    <DsIcon icon="arrow_drop_down" />
                </DsDropdownMenu.Trigger>
                <DsDropdownMenu.Content>
                    <DsDropdownMenu.Header>
                        <DsTextInput placeholder="Search" value={search} onValueChange={setSearch} onKeyDown={e => e.stopPropagation()} slots={{
            startAdornment: <DsIcon icon="search" size="tiny" />
          }} />
                    </DsDropdownMenu.Header>
                    {filteredItems.map(item => {
          const isError = 'variant' in item && item.variant === 'error';
          return <DsDropdownMenu.Item key={item.id} value={item.id} variant={isError ? 'error' : undefined}>
                                {isError ? <DsIcon icon="search" size="tiny" /> : <DsCheckbox tabIndex={-1} checked={selected.has(item.id)} onCheckedChange={() => toggleSelection(item.id)} />}
                                <DsStack direction="column" gap="var(--3xs)">
                                    <DsTypography className="item-label" variant="body-sm-reg" color={isError ? 'error' : undefined}>
                                        {item.label}
                                    </DsTypography>
                                    <DsTypography className="item-description" variant="body-xs-reg" color={isError ? 'error' : undefined}>
                                        {item.description}
                                    </DsTypography>
                                </DsStack>
                            </DsDropdownMenu.Item>;
        })}
                    {!!filteredGroupedItems.length && <DsDropdownMenu.ItemGroup>
                            <DsDropdownMenu.ItemGroupLabel>Group Name</DsDropdownMenu.ItemGroupLabel>
                            <DsDropdownMenu.ItemGroupContent>
                                {filteredGroupedItems.map(item => <DsDropdownMenu.Item key={item.id} value={item.id}>
                                        <DsCheckbox tabIndex={-1} checked={selected.has(item.id)} onCheckedChange={() => toggleSelection(item.id)} />
                                        <DsStack direction="column" gap="var(--3xs)">
                                            <DsTypography className="item-label" variant="body-sm-reg">
                                                {item.label}
                                            </DsTypography>
                                            <DsTypography className="item-description" variant="body-xs-reg">
                                                {item.description}
                                            </DsTypography>
                                        </DsStack>
                                    </DsDropdownMenu.Item>)}
                            </DsDropdownMenu.ItemGroupContent>
                        </DsDropdownMenu.ItemGroup>}
                    <DsDropdownMenu.Actions>
                        <DsButton design="v1.2" buttonType="secondary" size="small" onClick={handleCancel}>
                            Cancel
                        </DsButton>
                        <DsButton design="v1.2" buttonType="primary" size="small" onClick={handleApply}>
                            Apply
                        </DsButton>
                    </DsDropdownMenu.Actions>
                </DsDropdownMenu.Content>
            </DsDropdownMenu.Root>;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Collapsible Group (Controlled)',
  parameters: {
    docs: {
      description: {
        story: 'The collapsed state is controlled externally via props, and the onCollapsedChange callback is triggered when the user clicks the group label.'
      },
      source: {
        type: 'code'
      }
    }
  },
  render: function Render(args) {
    const [collapsed, setCollapsed] = useState(false);
    const handleCollapsedChange = (newCollapsed: boolean) => {
      setCollapsed(newCollapsed);
      args.onCollapsedChange?.(newCollapsed);
    };
    return <DsDropdownMenu.Root positioning={{
      sameWidth: true
    }}>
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
            </DsDropdownMenu.Root>;
  },
  args: {
    onCollapsedChange: fn()
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Radio List with Actions',
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with radio items using DsRadioGroup. Single selection with search and action buttons. Blue background for selected items.'
      },
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [tempSelected, setTempSelected] = useState<string | null>(null);
    const options = [{
      value: 'option1',
      label: 'Menu text 1',
      description: 'Info Text'
    }, {
      value: 'option2',
      label: 'Menu text 2',
      description: 'Info Text'
    }, {
      value: 'option3',
      label: 'Menu text 3',
      description: 'Info Text'
    }, {
      value: 'option4',
      label: 'Menu text 4',
      description: 'Info Text'
    }];
    const filteredOptions = options.filter(opt => opt.label.toLowerCase().includes(search.toLowerCase()));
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
    return <DsDropdownMenu.Root open={open} onOpenChange={setOpen} onSelect={setTempSelected} positioning={{
      sameWidth: true
    }} preventCloseOnSelect>
                <DsDropdownMenu.Trigger className="trigger fixedWidth">
                    <span>{tempSelected || 'Select an option'}</span>
                    <DsIcon icon="arrow_drop_down" />
                </DsDropdownMenu.Trigger>
                <DsDropdownMenu.Content>
                    <DsDropdownMenu.Header>
                        <DsTextInput placeholder="Search" value={search} onValueChange={setSearch} onKeyDown={e => e.stopPropagation()} slots={{
            startAdornment: <DsIcon icon="search" size="tiny" />
          }} />
                    </DsDropdownMenu.Header>
                    <DsRadioGroup.Root className="radio-group" value={tempSelected} onValueChange={setTempSelected}>
                        {filteredOptions.map(option => <DsDropdownMenu.Item key={option.value} value={option.value} className={tempSelected === option.value ? 'radio-selected' : ''}>
                                <DsRadioGroup.Item value={option.value} />
                                <DsStack direction="column" gap="var(--3xs)">
                                    <DsTypography className="item-label" variant="body-sm-reg">
                                        {option.label}
                                    </DsTypography>
                                    <DsTypography className="item-description" variant="body-xs-reg">
                                        {option.description}
                                    </DsTypography>
                                </DsStack>
                            </DsDropdownMenu.Item>)}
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
            </DsDropdownMenu.Root>;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'The User Menu composed pattern: a \`DsUserCard\` header identifying the signed-in user, a list of account actions, and a full-width logout action pinned in a sticky \`Actions align="stretch"\` slot. User Menu is not a component — it is this composition of \`DsUserCard\`, \`DsDropdownMenu.Item\`s, and \`DsDropdownMenu.Actions\`.'
      }
    }
  },
  render: () => {
    const handleProfile = fn();
    const handleSettings = fn();
    const handleLogout = fn();
    return <DsDropdownMenu.Root positioning={{
      placement: 'bottom-end'
    }}>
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
            </DsDropdownMenu.Root>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Action Menu pattern from Figma design system demonstrating nested submenus. Features both full-size button and icon button variants. Menu items can trigger submenus using TriggerItem with right arrow indicators. Includes separators and danger-styled items for risky actions.'
      }
    }
  },
  render: () => {
    const handleEdit = fn();
    const handleDuplicate = fn();
    const handleShareEmail = fn();
    const handleShareLink = fn();
    const handleShareSocial = fn();
    const handleDelete = fn();
    return <DsDropdownMenu.Root>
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
                    <DsDropdownMenu.Root positioning={{
          placement: 'right-start'
        }}>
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
            </DsDropdownMenu.Root>;
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Nested Submenus (3 levels)',
  parameters: {
    docs: {
      description: {
        story: 'Submenus nest arbitrarily deep by nesting a \`Root\` + \`TriggerItem\` + \`Content\` inside a parent \`Content\`. Here a top-level "New" item opens a submenu whose "From Template" item opens a third-level submenu. Each nested \`Root\` needs its own \`placement\` (\`right-start\`) so the flyout opens beside its trigger.'
      }
    }
  },
  render: () => {
    const handleBlank = fn();
    const handleResume = fn();
    const handleInvoice = fn();
    const handleLetter = fn();
    const handleOpen = fn();
    return <DsDropdownMenu.Root>
                <DsDropdownMenu.Trigger className="trigger">
                    <span>File</span>
                    <DsIcon icon="arrow_drop_down" />
                </DsDropdownMenu.Trigger>
                <DsDropdownMenu.Content>
                    <DsDropdownMenu.Root positioning={{
          placement: 'right-start'
        }}>
                        <DsDropdownMenu.TriggerItem className="action-menu-item">
                            <DsIcon icon="note_add" />
                            <span>New</span>
                        </DsDropdownMenu.TriggerItem>
                        <DsDropdownMenu.Content>
                            <DsDropdownMenu.Item value="blank" onSelect={handleBlank}>
                                <DsIcon icon="description" />
                                <span>Blank Document</span>
                            </DsDropdownMenu.Item>
                            <DsDropdownMenu.Root positioning={{
              placement: 'right-start'
            }}>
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
            </DsDropdownMenu.Root>;
  }
}`,...F.parameters?.docs?.source}}}})))()}L();export{P as ActionMenu,A as CheckboxList,j as CollapsibleGroupControlled,O as Default,F as NestedSubmenus,M as RadioList,k as SelectableList,N as UserMenu,I as __namedExportsOrder,D as default};