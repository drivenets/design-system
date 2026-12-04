import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-B-fjl7Zz.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-checkbox-BEncoggB.js";import{n as a,t as o}from"./ds-stack-Yibkx69O.js";import{n as s,t as c}from"./ds-pin-toggle-Deg_1NGJ.js";import{n as l,t as u}from"./ds-checkbox-group-DiEMXIet.js";var d,f;function p(){return(p=e((()=>{d=[`default`,`warning`],f=[`medium`,`large`]})))()}function m({value:e,allValues:t,onValueChange:n,isSelectable:r}){let i=r?t.filter(r):[...t],a=new Set(i),o=e.reduce((e,t)=>a.has(t)?e+1:e,0),s=i.length,c=`indeterminate`;return s===0||o===0?c=!1:o===s&&(c=!0),{selectAllState:c,selectedCount:o,selectableCount:s,onSelectAllChange:t=>{let r=e.filter(e=>!a.has(e));n(t===!0?[...r,...i]:r)}}}var h,g;function _(){return(_=e((()=>{h=`_filterList_1wnoe_1`,g={filterList:h}})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{v=n(),i(),u(),c(),a(),_(),p(),y=t(),b={title:`Components/Checkbox`,component:r,parameters:{layout:`centered`},argTypes:{variant:{control:`select`,options:d},size:{control:`select`,options:f,description:`Row padding for labelled checkboxes only — typography and control size are identical across sizes; an unlabelled checkbox is the bare 20px control`},checked:{control:`radio`,options:[!0,!1,`indeterminate`],description:'Controlled checked state. Accepts `true`, `false`, or `"indeterminate"`'},onCheckedChange:{description:`Callback invoked when the checked state changes`},label:{control:`text`,description:`Label for the checkbox`},labelInfo:{control:`text`,description:`Additional label info for the checkbox`},disabled:{control:`boolean`,description:`Disables the checkbox, preventing user interaction`},actions:{control:!1,description:`Trailing slot for interactive content, rendered outside the checkbox label`},className:{table:{disable:!0},control:!1},style:{table:{disable:!0},control:!1}}},x={args:{label:`Enable notifications`,labelInfo:`Receive email updates`}},S={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)(!1);return(0,y.jsx)(r,{label:`Enable notifications`,labelInfo:`Receive email updates`,checked:e,onCheckedChange:e=>{typeof e==`boolean`&&t(e)}})}},C={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)(`indeterminate`);return(0,y.jsx)(r,{label:`Enable notifications`,labelInfo:`Receive email updates`,checked:e,onCheckedChange:e=>t(e)})}},w={args:{label:`Enable notifications`,labelInfo:`Receive email updates`,disabled:!0,checked:!0}},T={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>(0,y.jsxs)(o,{gap:`var(--3xs)`,children:[(0,y.jsx)(r,{label:`Enable notifications`,labelInfo:`Receive email updates`,disabled:!0}),(0,y.jsx)(r,{label:`Enable notifications`,labelInfo:`Receive email updates`,disabled:!0,checked:!0}),(0,y.jsx)(r,{label:`Enable notifications`,labelInfo:`Receive email updates`,disabled:!0,checked:`indeterminate`})]})},E={args:{label:`Enable notifications`,labelInfo:`Receive email updates`,readOnly:!0,checked:!0}},D={args:{variant:`warning`,label:`Enable notifications`,labelInfo:`Receive email updates`}},O={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)(`indeterminate`);return(0,y.jsx)(r,{variant:`warning`,label:`Enable notifications`,labelInfo:`Receive email updates`,checked:e,onCheckedChange:e=>t(e)})}},k={args:{size:`large`,label:`Enable notifications`,labelInfo:`Receive email updates`}},A={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>(0,y.jsxs)(o,{gap:`var(--3xs)`,children:[(0,y.jsx)(r,{size:`medium`,label:`Medium`,labelInfo:`Receive email updates`}),(0,y.jsx)(r,{size:`large`,label:`Large`,labelInfo:`Receive email updates`})]})},j={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)(!1);return(0,y.jsx)(r,{label:`Enable notifications`,actions:(0,y.jsx)(s,{itemLabel:`notifications`,pinned:e,onPinnedChange:t})})}},M={args:{size:`large`,label:`Enable notifications`,labelInfo:`Receive email updates`,actions:(0,y.jsx)(s,{itemLabel:`notifications`,pinned:!0})}},N={parameters:{layout:`padded`,docs:{source:{type:`code`}}},render:function(){let e=[`ge-0/0/0`,`ge-0/0/1`,`ge-0/0/2`,`ge-0/0/3`,`xe-0/1/0`,`xe-0/1/1`,`xe-0/1/2`,`et-0/2/0`,`et-0/2/1`,`et-0/2/2`,`lo0`,`bundle-1`,`bundle-2`,`mgmt-0`,`mgmt-1`],[t,n]=(0,v.useState)([`xe-0/1/1`,`lo0`]),[i,a]=(0,v.useState)([]),o=e=>t.includes(e);return(0,y.jsx)(`div`,{className:g.filterList,children:(0,y.jsx)(l,{value:i,onValueChange:a,name:`interfaces`,children:e.map(e=>(0,y.jsx)(r,{label:e,value:e,actions:(0,y.jsx)(s,{itemLabel:e,pinned:o(e),onPinnedChange:t=>n(n=>t?[...n,e]:n.filter(t=>t!==e))})},e))})})}},P={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)([`react`]);return(0,y.jsx)(l,{orientation:`vertical`,value:e,onValueChange:t,name:`framework`,children:[{label:`React`,value:`react`},{label:`Solid`,value:`solid`},{label:`Vue`,value:`vue`}].map(e=>(0,y.jsx)(r,{label:e.label,value:e.value},e.value))})}},F={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,v.useState)([]),n=[{label:`React`,value:`react`},{label:`Solid`,value:`solid`},{label:`Vue`,value:`vue`}],{selectAllState:i,onSelectAllChange:a}=m({value:e,allValues:n.map(e=>e.value),onValueChange:t});return(0,y.jsxs)(o,{gap:`var(--3xs)`,children:[(0,y.jsx)(r,{label:`Select all`,checked:i,onCheckedChange:a}),(0,y.jsx)(l,{value:e,onValueChange:t,name:`framework`,children:n.map(e=>(0,y.jsx)(r,{label:e.label,value:e.value},e.value))})]})}},I=[`Default`,`Controlled`,`Indeterminate`,`Disabled`,`DisabledStates`,`ReadOnly`,`Warning`,`WarningIndeterminate`,`Large`,`Sizes`,`WithActions`,`LargeWithActions`,`PinnedFilterList`,`Group`,`SelectAll`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable notifications',
    labelInfo: 'Receive email updates'
  }
}`,...x.parameters?.docs?.source},description:{story:"Standalone checkbox with a primary label and supporting info text. Omit\n`checked` for uncontrolled usage; pair with `onCheckedChange` when the\nparent owns state.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [checked, setChecked] = useState(false);
    return <DsCheckbox label="Enable notifications" labelInfo="Receive email updates" checked={checked} onCheckedChange={newState => {
      if (typeof newState === 'boolean') {
        setChecked(newState);
      }
    }} />;
  }
}`,...S.parameters?.docs?.source},description:{story:"Controlled checkbox where the parent holds `checked` and updates it via\n`onCheckedChange`. Use this pattern for forms and settings that sync with\nexternal state.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [checked, setChecked] = useState<boolean | 'indeterminate'>('indeterminate');
    return <DsCheckbox label="Enable notifications" labelInfo="Receive email updates" checked={checked} onCheckedChange={newState => setChecked(newState)} />;
  }
}`,...C.parameters?.docs?.source},description:{story:`Controlled checkbox in indeterminate state. Use when a parent represents a
partial selection, such as a "select all" row with only some children
checked.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable notifications',
    labelInfo: 'Receive email updates',
    disabled: true,
    checked: true
  }
}`,...w.parameters?.docs?.source},description:{story:'Disabled checkbox that cannot be interacted with. Combine with `checked` or\n`checked="indeterminate"` to show how each visual state appears when inactive.',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => <DsStack gap="var(--3xs)">
            <DsCheckbox label="Enable notifications" labelInfo="Receive email updates" disabled />
            <DsCheckbox label="Enable notifications" labelInfo="Receive email updates" disabled checked />
            <DsCheckbox label="Enable notifications" labelInfo="Receive email updates" disabled checked="indeterminate" />
        </DsStack>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable notifications',
    labelInfo: 'Receive email updates',
    readOnly: true,
    checked: true
  }
}`,...E.parameters?.docs?.source},description:{story:`Read-only checkbox displays its state without allowing user changes. Use when
the value is informational and must not be toggled inline.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    label: 'Enable notifications',
    labelInfo: 'Receive email updates'
  }
}`,...D.parameters?.docs?.source},description:{story:`Warning variant for checkboxes that need elevated visual attention, such as
destructive or high-impact opt-ins.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [checked, setChecked] = useState<boolean | 'indeterminate'>('indeterminate');
    return <DsCheckbox variant="warning" label="Enable notifications" labelInfo="Receive email updates" checked={checked} onCheckedChange={newState => setChecked(newState)} />;
  }
}`,...O.parameters?.docs?.source},description:{story:`Warning variant in a controlled indeterminate state for partial selections
that also need elevated visual attention.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large',
    label: 'Enable notifications',
    labelInfo: 'Receive email updates'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => <DsStack gap="var(--3xs)">
            <DsCheckbox size="medium" label="Medium" labelInfo="Receive email updates" />
            <DsCheckbox size="large" label="Large" labelInfo="Receive email updates" />
        </DsStack>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [pinned, setPinned] = useState(false);
    return <DsCheckbox label="Enable notifications" actions={<DsPinToggle itemLabel="notifications" pinned={pinned} onPinnedChange={setPinned} />} />;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large',
    label: 'Enable notifications',
    labelInfo: 'Receive email updates',
    actions: <DsPinToggle itemLabel="notifications" pinned />
  }
}`,...M.parameters?.docs?.source},description:{story:"`actions` stays centred on the label row regardless of size or `labelInfo`, so\na pinned `large` row lines up with its unpinned neighbors.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const interfaces = ['ge-0/0/0', 'ge-0/0/1', 'ge-0/0/2', 'ge-0/0/3', 'xe-0/1/0', 'xe-0/1/1', 'xe-0/1/2', 'et-0/2/0', 'et-0/2/1', 'et-0/2/2', 'lo0', 'bundle-1', 'bundle-2', 'mgmt-0', 'mgmt-1'];
    const [pinned, setPinned] = useState<string[]>(['xe-0/1/1', 'lo0']);
    const [selected, setSelected] = useState<string[]>([]);
    const isPinned = (name: string) => pinned.includes(name);
    return <div className={styles.filterList}>
                <DsCheckboxGroup value={selected} onValueChange={setSelected} name="interfaces">
                    {interfaces.map(name => <DsCheckbox key={name} label={name} value={name} actions={<DsPinToggle itemLabel={name} pinned={isPinned(name)} onPinnedChange={next => setPinned(current => next ? [...current, name] : current.filter(pin => pin !== name))} />} />)}
                </DsCheckboxGroup>
            </div>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [value, setValue] = useState<string[]>(['react']);
    const frameworkItems = [{
      label: 'React',
      value: 'react'
    }, {
      label: 'Solid',
      value: 'solid'
    }, {
      label: 'Vue',
      value: 'vue'
    }];
    return <DsCheckboxGroup orientation="vertical" value={value} onValueChange={setValue} name="framework">
                {frameworkItems.map(item => <DsCheckbox key={item.value} label={item.label} value={item.value} />)}
            </DsCheckboxGroup>;
  }
}`,...P.parameters?.docs?.source},description:{story:"Multi-select checkbox group. Compose `DsCheckbox` children inside\n`DsCheckboxGroup`, pass each item a `value`, and control selection with\n`value` / `onValueChange` on the group.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [value, setValue] = useState<string[]>([]);
    const frameworkItems = [{
      label: 'React',
      value: 'react'
    }, {
      label: 'Solid',
      value: 'solid'
    }, {
      label: 'Vue',
      value: 'vue'
    }];
    const {
      selectAllState,
      onSelectAllChange
    } = useCheckboxSelectAll({
      value,
      allValues: frameworkItems.map(item => item.value),
      onValueChange: setValue
    });
    return <DsStack gap="var(--3xs)">
                <DsCheckbox label="Select all" checked={selectAllState} onCheckedChange={onSelectAllChange} />
                <DsCheckboxGroup value={value} onValueChange={setValue} name="framework">
                    {frameworkItems.map(item => <DsCheckbox key={item.value} label={item.label} value={item.value} />)}
                </DsCheckboxGroup>
            </DsStack>;
  }
}`,...F.parameters?.docs?.source},description:{story:"Select-all pattern for a checkbox group. Use `useCheckboxSelectAll` from\n`ds-checkbox-group` to derive the parent checkbox state and toggle every item.",...F.parameters?.docs?.description}}}})))()}L();export{S as Controlled,x as Default,w as Disabled,T as DisabledStates,P as Group,C as Indeterminate,k as Large,M as LargeWithActions,N as PinnedFilterList,E as ReadOnly,F as SelectAll,A as Sizes,D as Warning,O as WarningIndeterminate,j as WithActions,I as __namedExportsOrder,b as default};