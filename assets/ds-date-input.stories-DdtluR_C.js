import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C-QokMri.js";import{t as n}from"./react-Dl6wxFMh.js";import{n as r,t as i}from"./ds-date-input-jMkUcni9.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{a=`_containerSingle_1e72f_1`,o=`_containerRange_1e72f_5`,s=`_helperText_1e72f_9`,c=`_errorText_1e72f_15`,l=`_infoContainer_1e72f_21`,u=`_buttonContainer_1e72f_27`,d={containerSingle:a,containerRange:o,helperText:s,errorText:c,infoContainer:l,buttonContainer:u}})))()}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{p=n(),r(),f(),m=t(),h={title:`Components/DateInput (Deprecated)`,component:i,parameters:{layout:`centered`,docs:{description:{component:"**Deprecated**: This component is deprecated. Please use `DsDatePicker` for single date selection or `DsDateRangePicker` for date range selection instead."}}},tags:[`deprecated`]},g={render:function(){let[e,t]=(0,p.useState)();return(0,m.jsx)(i,{className:d.containerSingle,value:e,onValueChange:t})}},_={render:function(){let[e,t]=(0,p.useState)();return(0,m.jsx)(i,{className:d.containerRange,value:e,onValueChange:t,range:!0})}},v={args:{className:d.containerSingle,defaultValue:`2024-12-25`}},y={args:{className:d.containerRange,defaultValue:[`2024-12-01`,`2024-12-31`],range:!0}},b={render:function(){let[e,t]=(0,p.useState)(),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),1).toISOString().split(`T`)[0],a=new Date(n.getFullYear(),n.getMonth()+3,0).toISOString().split(`T`)[0];return(0,m.jsxs)(`div`,{className:d.containerSingle,children:[(0,m.jsx)(i,{value:e,onValueChange:t,placeholder:`MM/DD/YYYY`,min:r,max:a}),(0,m.jsx)(`p`,{className:d.helperText,children:`Allowed: Current month to next 3 months only`})]})}},x={args:{className:d.containerSingle,value:`2024-12-25`,disabled:!0}},S={args:{className:d.containerSingle,value:`2024-12-25`,readOnly:!0}},C={render:function(){let[e,t]=(0,p.useState)();return(0,m.jsx)(i,{className:d.containerSingle,value:e,onValueChange:t,hideClearButton:!0})}},w={render:function(){let[e,t]=(0,p.useState)(),[n,r]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{className:d.containerSingle,children:[(0,m.jsx)(`div`,{className:d.buttonContainer,children:(0,m.jsxs)(`button`,{onClick:()=>r(!n),children:[n?`Close`:`Open`,` Calendar`]})}),(0,m.jsx)(i,{value:e,onValueChange:t,open:n,onOpenChange:r})]})}},T={render:function(){return(0,m.jsx)(`div`,{className:d.containerSingle,children:(0,m.jsx)(i,{defaultValue:`2024-12-25`})})}},E={render:function(){let[e,t]=(0,p.useState)();return(0,m.jsxs)(`div`,{className:d.containerRange,children:[(0,m.jsx)(i,{value:e,onValueChange:t,range:!0}),(0,m.jsxs)(`div`,{className:d.infoContainer,children:[(0,m.jsx)(`p`,{children:`Try typing: "12/01/2024 - 12/31/2024"`}),(0,m.jsx)(`p`,{children:`Validation happens on blur`}),(0,m.jsx)(`p`,{children:`Invalid format resets to empty`}),(0,m.jsxs)(`p`,{children:[`Current value: `,JSON.stringify(e)]})]})]})}},D=[`Default`,`RangeMode`,`WithDefaultValue`,`RangeWithDefaultValue`,`WithMinMax`,`Disabled`,`ReadOnly`,`HideClearButton`,`ControlledOpen`,`Uncontrolled`,`ManualTyping`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<string>();
    return <DsDateInput className={styles.containerSingle} value={value} onValueChange={setValue} />;
  }
}`,...g.parameters?.docs?.source},description:{story:`Basic single date input with default configuration`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<[string, string]>();
    return <DsDateInput className={styles.containerRange} value={value} onValueChange={setValue} range />;
  }
}`,..._.parameters?.docs?.source},description:{story:`Date range input - unified input field for start and end dates`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    className: styles.containerSingle,
    defaultValue: '2024-12-25'
  }
}`,...v.parameters?.docs?.source},description:{story:`Single date input with pre-filled value`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    className: styles.containerRange,
    defaultValue: ['2024-12-01', '2024-12-31'],
    range: true
  }
}`,...y.parameters?.docs?.source},description:{story:`Range input with pre-filled values`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<string>();
    const today = new Date();
    const minDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
    const maxDate = new Date(today.getFullYear(), today.getMonth() + 3, 0).toISOString().split('T')[0];
    return <div className={styles.containerSingle}>
                <DsDateInput value={value} onValueChange={setValue} placeholder="MM/DD/YYYY" min={minDate} max={maxDate} />
                <p className={styles.helperText}>Allowed: Current month to next 3 months only</p>
            </div>;
  }
}`,...b.parameters?.docs?.source},description:{story:`Date input with min and max constraints`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    className: styles.containerSingle,
    value: '2024-12-25',
    disabled: true
  }
}`,...x.parameters?.docs?.source},description:{story:`Disabled date input`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    className: styles.containerSingle,
    value: '2024-12-25',
    readOnly: true
  }
}`,...S.parameters?.docs?.source},description:{story:`Read-only date input`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<string>();
    return <DsDateInput className={styles.containerSingle} value={value} onValueChange={setValue} hideClearButton />;
  }
}`,...C.parameters?.docs?.source},description:{story:`Date input with hidden clear button`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<string>();
    const [open, setOpen] = useState(false);
    return <div className={styles.containerSingle}>
                <div className={styles.buttonContainer}>
                    <button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'} Calendar</button>
                </div>
                <DsDateInput value={value} onValueChange={setValue} open={open} onOpenChange={setOpen} />
            </div>;
  }
}`,...w.parameters?.docs?.source},description:{story:`Controlled open state`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <div className={styles.containerSingle}>
                <DsDateInput defaultValue="2024-12-25" />
            </div>;
  }
}`,...T.parameters?.docs?.source},description:{story:`Uncontrolled with defaultValue`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<[string, string]>();
    return <div className={styles.containerRange}>
                <DsDateInput value={value} onValueChange={setValue} range />
                <div className={styles.infoContainer}>
                    <p>Try typing: &#34;12/01/2024 - 12/31/2024&#34;</p>
                    <p>Validation happens on blur</p>
                    <p>Invalid format resets to empty</p>
                    <p>Current value: {JSON.stringify(value)}</p>
                </div>
            </div>;
  }
}`,...E.parameters?.docs?.source},description:{story:`Manual typing demonstration`,...E.parameters?.docs?.description}}}})))()}O();export{w as ControlledOpen,g as Default,x as Disabled,C as HideClearButton,E as ManualTyping,_ as RangeMode,y as RangeWithDefaultValue,S as ReadOnly,T as Uncontrolled,v as WithDefaultValue,b as WithMinMax,D as __namedExportsOrder,h as default};