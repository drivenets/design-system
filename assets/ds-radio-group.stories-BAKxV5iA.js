import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DvkjGMJ1.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-radio-group-BYTGAo2N.js";import{n as a,t as o}from"./ds-typography-ylgG7ri7.js";import{n as s,t as c}from"./ds-stack-BMGDDYR6.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l=n(),r(),s(),o(),u=t(),d={title:`Components/RadioGroup`,component:i.Root,parameters:{layout:`centered`,docs:{description:{component:"A single-select group of radio options. Compose `Root` with `Item` children; each item submits its `value` when selected."}}}},f={render:()=>(0,u.jsxs)(i.Root,{defaultValue:`option2`,children:[(0,u.jsx)(i.Item,{value:`option1`,label:`Option 1`}),(0,u.jsx)(i.Item,{value:`option2`,label:`Option 2`}),(0,u.jsx)(i.Item,{value:`option3`,label:`Option 3`})]})},p={render:()=>(0,u.jsxs)(i.Root,{defaultValue:`option2`,children:[(0,u.jsx)(i.Item,{value:`option1`,label:`Disabled Option`,labelInfo:`This option is disabled`,disabled:!0}),(0,u.jsx)(i.Item,{value:`option2`,label:`Option 2`,labelInfo:`Available option`}),(0,u.jsx)(i.Item,{value:`option3`,label:`Option 3`})]})},m={render:()=>(0,u.jsxs)(i.Root,{defaultValue:`option2`,orientation:`horizontal`,children:[(0,u.jsx)(i.Item,{value:`option1`,label:`Option 1`,labelInfo:`Info text for option 1`}),(0,u.jsx)(i.Item,{value:`option2`,label:`Option 2`,labelInfo:`Info text for option 2`}),(0,u.jsx)(i.Item,{value:`option3`,label:`Option 3`,labelInfo:`Info text for option 3`})]})},h={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,l.useState)(`option2`);return(0,u.jsxs)(i.Root,{value:e,onValueChange:t,children:[(0,u.jsx)(i.Item,{value:`option1`,label:`Option 1`}),(0,u.jsx)(i.Item,{value:`option2`,label:`Option 2`}),(0,u.jsx)(i.Item,{value:`option3`,label:`Option 3`})]})}},g={render:()=>(0,u.jsxs)(i.Root,{defaultValue:`custom2`,children:[(0,u.jsx)(i.Item,{value:`custom1`,children:(0,u.jsxs)(c,{direction:`column`,children:[(0,u.jsx)(a,{variant:`body-sm-semi-bold`,children:`Custom Layout 1`}),(0,u.jsx)(a,{variant:`body-xs-reg`,color:`secondary`,children:`With custom composed content`})]})}),(0,u.jsx)(i.Item,{value:`custom2`,children:(0,u.jsxs)(c,{direction:`column`,children:[(0,u.jsx)(a,{variant:`body-sm-semi-bold`,children:`Custom Layout 2`}),(0,u.jsx)(a,{variant:`body-xs-reg`,color:`secondary`,children:`Complete control over rendering`})]})})]})},_=[`Default`,`WithDisabledItems`,`Horizontal`,`Controlled`,`CustomComposition`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <DsRadioGroup.Root defaultValue="option2">
            <DsRadioGroup.Item value="option1" label="Option 1" />
            <DsRadioGroup.Item value="option2" label="Option 2" />
            <DsRadioGroup.Item value="option3" label="Option 3" />
        </DsRadioGroup.Root>
}`,...f.parameters?.docs?.source},description:{story:"A basic radio group with labels. Seed the initial choice with `defaultValue`\nfor uncontrolled usage where the group manages its own state.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <DsRadioGroup.Root defaultValue="option2">
            <DsRadioGroup.Item value="option1" label="Disabled Option" labelInfo="This option is disabled" disabled />
            <DsRadioGroup.Item value="option2" label="Option 2" labelInfo="Available option" />
            <DsRadioGroup.Item value="option3" label="Option 3" />
        </DsRadioGroup.Root>
}`,...p.parameters?.docs?.source},description:{story:"Disable individual items with the `disabled` prop to prevent selecting an\nunavailable option. Use `labelInfo` for supporting text under a label.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <DsRadioGroup.Root defaultValue="option2" orientation="horizontal">
            <DsRadioGroup.Item value="option1" label="Option 1" labelInfo="Info text for option 1" />
            <DsRadioGroup.Item value="option2" label="Option 2" labelInfo="Info text for option 2" />
            <DsRadioGroup.Item value="option3" label="Option 3" labelInfo="Info text for option 3" />
        </DsRadioGroup.Root>
}`,...m.parameters?.docs?.source},description:{story:'Set `orientation="horizontal"` to lay the options out in a row. Use it for a\nfew short options where vertical space is tight.',...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [value, setValue] = useState<string | null>('option2');
    return <DsRadioGroup.Root value={value} onValueChange={setValue}>
                <DsRadioGroup.Item value="option1" label="Option 1" />
                <DsRadioGroup.Item value="option2" label="Option 2" />
                <DsRadioGroup.Item value="option3" label="Option 3" />
            </DsRadioGroup.Root>;
  }
}`,...h.parameters?.docs?.source},description:{story:"Controlled radio group where the parent owns the value via\n`value`/`onValueChange`. Use when other UI must react to the selection.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <DsRadioGroup.Root defaultValue="custom2">
            <DsRadioGroup.Item value="custom1">
                <DsStack direction="column">
                    <DsTypography variant="body-sm-semi-bold">Custom Layout 1</DsTypography>
                    <DsTypography variant="body-xs-reg" color="secondary">
                        With custom composed content
                    </DsTypography>
                </DsStack>
            </DsRadioGroup.Item>
            <DsRadioGroup.Item value="custom2">
                <DsStack direction="column">
                    <DsTypography variant="body-sm-semi-bold">Custom Layout 2</DsTypography>
                    <DsTypography variant="body-xs-reg" color="secondary">
                        Complete control over rendering
                    </DsTypography>
                </DsStack>
            </DsRadioGroup.Item>
        </DsRadioGroup.Root>
}`,...g.parameters?.docs?.source},description:{story:"For richer options, pass custom `children` to an `Item` instead of `label`.\nCompose layout with `DsStack` and `DsTypography` for full control over each row.",...g.parameters?.docs?.description}}}})))()}v();export{h as Controlled,g as CustomComposition,f as Default,m as Horizontal,p as WithDisabledItems,_ as __namedExportsOrder,d as default};