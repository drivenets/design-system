import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ixd5UdKN.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-icon-9NlqzxS2.js";import{n as a,t as o}from"./ds-button-v3-NTJYL6Z1.js";import{n as s,t as c}from"./ds-stack-CsoSO8_X.js";import{n as l,t as u}from"./ds-form-control-B3a6i-bN.js";import{n as d,t as f}from"./ds-form-control.types-CyufMGtf.js";var p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{p=n(),a(),i(),s(),l(),d(),m=t(),h={title:`Components/FormControl/Text`,component:u,parameters:{layout:`centered`,docs:{description:{component:`Form control wrapper that adds a label, description, validation status, and message around a text input.`}}},decorators:[e=>(0,m.jsx)(c,{width:`19rem`,children:(0,m.jsx)(e,{})})],argTypes:{status:{control:{type:`select`},options:f,description:`Form control color status`,table:{defaultValue:{summary:f[0]}}},label:{control:`text`,description:`Label for the form control`},required:{control:`boolean`,description:`Indicates if the field is required`},message:{control:`text`,description:`Message to display below the form control`},messageIcon:{control:`text`,description:`Icon to display in the message`},reserveMessageSpace:{control:`boolean`,description:`Keeps room for one line of message so the layout does not move`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},g={args:{label:`Input label`,required:!0,message:`This is a message`,children:(0,m.jsx)(u.TextInput,{placeholder:`Input`})}},_={args:{label:`Input label`,required:!0},render:e=>(0,m.jsxs)(u,{...e,children:[(0,m.jsx)(u.Description,{children:`Optional helper text that describes the field in up to two lines.`}),(0,m.jsx)(u.TextInput,{placeholder:`Search`,slots:{startAdornment:(0,m.jsx)(r,{icon:`search`,size:`tiny`})}})]})},v={args:{label:`Input label`,required:!0,slots:{endAdornment:(0,m.jsx)(o,{variant:`tertiary`,size:`small`,icon:`info`,"aria-label":`Help`})}},render:e=>(0,m.jsxs)(u,{...e,children:[(0,m.jsx)(u.Description,{children:`Optional helper text that describes the field in up to two lines.`}),(0,m.jsx)(u.TextInput,{placeholder:`Search`,slots:{startAdornment:(0,m.jsx)(r,{icon:`search`,size:`tiny`})}})]})},y={args:{label:`Input label`,required:!0,message:`This is a message`,children:(0,m.jsx)(u.TextInput,{placeholder:`Input`,slots:{startAdornment:(0,m.jsx)(r,{icon:`call`,size:`tiny`})}})}},b={args:{status:`success`,label:`Input label`,message:`This is a success caption under a text input.`,messageIcon:`check_circle`},render:e=>(0,m.jsxs)(u,{...e,children:[(0,m.jsx)(u.Description,{children:`Optional helper text that describes the field in up to two lines.`}),(0,m.jsx)(u.TextInput,{type:`text`,slots:{endAdornment:(0,m.jsx)(r,{icon:`visibility`,size:`tiny`})}})]})},x={args:{status:`error`,label:`Input label`,message:`This is an error caption under a text input.`,messageIcon:`error`},render:e=>(0,m.jsxs)(u,{...e,children:[(0,m.jsx)(u.Description,{children:`Optional helper text that describes the field in up to two lines.`}),(0,m.jsx)(u.TextInput,{slots:{startAdornment:(0,m.jsx)(r,{icon:`search`,size:`tiny`}),endAdornment:(0,m.jsx)(r,{icon:`error`,size:`tiny`})}})]})},S={args:{status:`warning`,label:`Input label`,message:`This is a warning caption under a text input.`,messageIcon:`info`},render:e=>(0,m.jsxs)(u,{...e,children:[(0,m.jsx)(u.Description,{children:`Optional helper text that describes the field in up to two lines.`}),(0,m.jsx)(u.TextInput,{})]})},C={args:{label:`Input label`,required:!0,children:(0,m.jsx)(u.TextInput,{placeholder:`Disabled Input`,disabled:!0})}},w={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,p.useState)(``),[n,r]=(0,p.useState)(``),i=e.length>0&&e.length<3?`Use at least 3 characters.`:void 0,a=n.length>0&&!n.includes(`@`)?`Enter a valid email address.`:void 0;return(0,m.jsxs)(c,{gap:`var(--xs)`,children:[(0,m.jsx)(u,{label:`Name`,status:i?`error`:void 0,message:i,messageIcon:`error`,reserveMessageSpace:!0,children:(0,m.jsx)(u.TextInput,{placeholder:`Type 1 or 2 characters`,value:e,onValueChange:t})}),(0,m.jsx)(u,{label:`Email`,status:a?`error`:void 0,message:a,messageIcon:`error`,reserveMessageSpace:!0,children:(0,m.jsx)(u.TextInput,{placeholder:`name@example.com`,value:n,onValueChange:r})}),(0,m.jsx)(o,{children:`Save`})]})}},T=[`Default`,`WithDescription`,`WithHelpIcon`,`WithIcon`,`Success`,`Error`,`Warning`,`Disabled`,`ReserveMessageSpace`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input label',
    required: true,
    message: 'This is a message',
    children: <DsFormControl.TextInput placeholder="Input" />
  }
}`,...g.parameters?.docs?.source},description:{story:`Baseline text field with a label, required marker, and a helper message.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input label',
    required: true
  },
  render: args => <DsFormControl {...args}>
            <DsFormControl.Description>
                Optional helper text that describes the field in up to two lines.
            </DsFormControl.Description>
            <DsFormControl.TextInput placeholder="Search" slots={{
      startAdornment: <DsIcon icon="search" size="tiny" />
    }} />
        </DsFormControl>
}`,..._.parameters?.docs?.source},description:{story:`Adds a description above the input to explain the field before the user types.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input label',
    required: true,
    slots: {
      endAdornment: <DsButtonV3 variant="tertiary" size="small" icon="info" aria-label="Help" />
    }
  },
  render: args => <DsFormControl {...args}>
            <DsFormControl.Description>
                Optional helper text that describes the field in up to two lines.
            </DsFormControl.Description>
            <DsFormControl.TextInput placeholder="Search" slots={{
      startAdornment: <DsIcon icon="search" size="tiny" />
    }} />
        </DsFormControl>
}`,...v.parameters?.docs?.source},description:{story:`Surfaces contextual help through an end-adornment button beside the field.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input label',
    required: true,
    message: 'This is a message',
    children: <DsFormControl.TextInput placeholder="Input" slots={{
      startAdornment: <DsIcon icon="call" size="tiny" />
    }} />
  }
}`,...y.parameters?.docs?.source},description:{story:`Decorates the input with a leading icon to hint at the expected content.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'success',
    label: 'Input label',
    message: 'This is a success caption under a text input.',
    messageIcon: 'check_circle'
  },
  render: args => <DsFormControl {...args}>
            <DsFormControl.Description>
                Optional helper text that describes the field in up to two lines.
            </DsFormControl.Description>
            <DsFormControl.TextInput type="text" slots={{
      endAdornment: <DsIcon icon="visibility" size="tiny" />
    }} />
        </DsFormControl>
}`,...b.parameters?.docs?.source},description:{story:`Success status confirms the entered value passed validation.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error',
    label: 'Input label',
    message: 'This is an error caption under a text input.',
    messageIcon: 'error'
  },
  render: args => <DsFormControl {...args}>
            <DsFormControl.Description>
                Optional helper text that describes the field in up to two lines.
            </DsFormControl.Description>
            <DsFormControl.TextInput slots={{
      startAdornment: <DsIcon icon="search" size="tiny" />,
      endAdornment: <DsIcon icon="error" size="tiny" />
    }} />
        </DsFormControl>
}`,...x.parameters?.docs?.source},description:{story:`Error status flags an invalid value and pairs the message with an error icon.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'warning',
    label: 'Input label',
    message: 'This is a warning caption under a text input.',
    messageIcon: 'info'
  },
  render: args => <DsFormControl {...args}>
            <DsFormControl.Description>
                Optional helper text that describes the field in up to two lines.
            </DsFormControl.Description>
            <DsFormControl.TextInput />
        </DsFormControl>
}`,...S.parameters?.docs?.source},description:{story:`Warning status highlights a value that needs attention without blocking submission.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input label',
    required: true,
    children: <DsFormControl.TextInput placeholder="Disabled Input" disabled />
  }
}`,...C.parameters?.docs?.source},description:{story:`Disabled state prevents interaction while keeping the field visible.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const nameError = name.length > 0 && name.length < 3 ? 'Use at least 3 characters.' : undefined;
    const emailError = email.length > 0 && !email.includes('@') ? 'Enter a valid email address.' : undefined;
    return <DsStack gap="var(--xs)">
                <DsFormControl label="Name" status={nameError ? 'error' : undefined} message={nameError} messageIcon="error" reserveMessageSpace>
                    <DsFormControl.TextInput placeholder="Type 1 or 2 characters" value={name} onValueChange={setName} />
                </DsFormControl>
                <DsFormControl label="Email" status={emailError ? 'error' : undefined} message={emailError} messageIcon="error" reserveMessageSpace>
                    <DsFormControl.TextInput placeholder="name@example.com" value={email} onValueChange={setEmail} />
                </DsFormControl>
                <DsButtonV3>Save</DsButtonV3>
            </DsStack>;
  }
}`,...w.parameters?.docs?.source},description:{story:"Validates as you type. `reserveMessageSpace` keeps room for the error, so the fields and button below stay still.",...w.parameters?.docs?.description}}}})))()}E();export{g as Default,C as Disabled,x as Error,w as ReserveMessageSpace,b as Success,S as Warning,_ as WithDescription,v as WithHelpIcon,y as WithIcon,T as __namedExportsOrder,h as default};