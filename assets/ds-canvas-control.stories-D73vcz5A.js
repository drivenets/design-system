import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-eLa0DYlm.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./classnames-CJSyFEpD.js";import{n as o,t as s}from"./ds-button-v3-Z38YrXCy.js";import{t as c}from"./ds-divider-7K2SS_Sb.js";import{t as l}from"./ds-divider-BDDFRfts.js";var u,d;function f(){return(f=t((()=>{u=`_root_qxg4y_1`,d={root:u}})))()}function p(e){let t=Array.from(e.currentTarget.querySelectorAll(_)),n=t.findIndex(t=>t===e.target);if(n===-1)return;let r=v(e.key,n,t.length);r!==void 0&&(e.preventDefault(),t[r]?.focus())}var m,h,g,_,v,y;function b(){return(b=t((()=>{m=i(),h=e(a(),1),f(),g=n(),_=`button:not(:disabled)`,v=(e,t,n)=>{switch(e){case`ArrowDown`:return(t+1)%n;case`ArrowUp`:return(t-1+n)%n;case`Home`:return 0;case`End`:return n-1;default:return}},y=e=>{let t=(0,m.c)(14),n,r,i,a,o;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5]):({ref:a,className:i,style:o,children:r,...n}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o);let s=p,c;t[6]===i?c=t[7]:(c=(0,h.default)(d.root,i),t[6]=i,t[7]=c);let l;return t[8]!==n||t[9]!==r||t[10]!==a||t[11]!==o||t[12]!==c?(l=(0,g.jsx)(`div`,{ref:a,role:`toolbar`,"aria-orientation":`vertical`,className:c,style:o,onKeyDown:s,...n,children:r}),t[8]=n,t[9]=r,t[10]=a,t[11]=o,t[12]=c,t[13]=l):l=t[13],l},y.displayName=`DsCanvasControl`,y.__docgenInfo={description:"@summary Vertical toolbar of icon-only actions that floats over a canvas, diagram or map\n\nUse it for the zoom, fit-to-screen and mode toggles of a canvas view. Pass\nicon-only tertiary small `DsButtonV3` children, each with an `aria-label`,\nand a horizontal `DsDivider` between groups. Show a toggle as on with the\nbutton's `selected` prop. ArrowUp, ArrowDown, Home and End move focus\nbetween the actions. The parent positions it, usually in a canvas corner.",methods:[],displayName:`DsCanvasControl`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:'Icon-only `DsButtonV3` actions (`variant="tertiary"`, `size="small"`), stacked\ntop to bottom. Put a horizontal `DsDivider` between groups of actions.'},"aria-label":{required:!1,tsType:{name:`string`},description:`Names the toolbar for assistive technology, for example "Canvas controls".`},"aria-labelledby":{required:!1,tsType:{name:`string`},description:``}}}})))()}function x(){return(x=t((()=>{b()})))()}var S,C,w,T,E,D,O,k;function A(){return(A=t((()=>{S=r(),o(),l(),x(),C=n(),w={title:`Components/CanvasControl`,component:y,parameters:{layout:`centered`},argTypes:{children:{control:!1,description:"Icon-only tertiary small `DsButtonV3` actions, with a `DsDivider` between groups"},"aria-label":{control:`text`,description:`Names the toolbar for assistive technology`},"aria-labelledby":{control:!1},className:{table:{disable:!0},control:!1},style:{table:{disable:!0},control:!1},ref:{table:{disable:!0},control:!1}}},T={args:{"aria-label":`Canvas controls`},render:e=>(0,C.jsxs)(y,{...e,children:[(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`add`,"aria-label":`Zoom in`}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`remove`,"aria-label":`Zoom out`})]})},E={args:{"aria-label":`Canvas controls`},render:e=>(0,C.jsxs)(y,{...e,children:[(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`add`,"aria-label":`Zoom in`}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`remove`,"aria-label":`Zoom out`}),(0,C.jsx)(c,{}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`fit_screen`,"aria-label":`Fit to screen`}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`swap_vert`,"aria-label":`Change direction`})]})},D={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=(0,S.useState)(!1),[n,r]=(0,S.useState)(!1);return(0,C.jsxs)(y,{"aria-label":`Canvas controls`,children:[(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:e?`visibility_off`:`visibility`,"aria-label":`Hide labels`,selected:e,onClick:()=>t(!e)}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`collapse_all`,"aria-label":`Collapse all`,selected:n,onClick:()=>r(!n)})]})}},O={args:{"aria-label":`Canvas controls`},render:e=>(0,C.jsxs)(y,{...e,children:[(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`add`,"aria-label":`Zoom in`}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`remove`,"aria-label":`Zoom out`,disabled:!0}),(0,C.jsx)(s,{variant:`tertiary`,size:`small`,icon:`fit_screen`,"aria-label":`Fit to screen`})]})},k=[`Default`,`Grouped`,`Toggles`,`DisabledAction`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Canvas controls'
  },
  render: args => <DsCanvasControl {...args}>
            <DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
            <DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" />
        </DsCanvasControl>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Canvas controls'
  },
  render: args => <DsCanvasControl {...args}>
            <DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
            <DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" />
            <DsDivider />
            <DsButtonV3 variant="tertiary" size="small" icon="fit_screen" aria-label="Fit to screen" />
            <DsButtonV3 variant="tertiary" size="small" icon="swap_vert" aria-label="Change direction" />
        </DsCanvasControl>
}`,...E.parameters?.docs?.source},description:{story:"Put a `DsDivider` between groups of related actions, such as zoom and fit.\nNever start or end the control with a divider.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: function Render() {
    const [labelsHidden, setLabelsHidden] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    return <DsCanvasControl aria-label="Canvas controls">
                <DsButtonV3 variant="tertiary" size="small" icon={labelsHidden ? 'visibility_off' : 'visibility'} aria-label="Hide labels" selected={labelsHidden} onClick={() => setLabelsHidden(!labelsHidden)} />
                <DsButtonV3 variant="tertiary" size="small" icon="collapse_all" aria-label="Collapse all" selected={collapsed} onClick={() => setCollapsed(!collapsed)} />
            </DsCanvasControl>;
  }
}`,...D.parameters?.docs?.source},description:{story:"For an action that switches a mode on and off, set the button's `selected`\nprop. It shows the on state and tells screen readers the button is pressed.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Canvas controls'
  },
  render: args => <DsCanvasControl {...args}>
            <DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
            <DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" disabled />
            <DsButtonV3 variant="tertiary" size="small" icon="fit_screen" aria-label="Fit to screen" />
        </DsCanvasControl>
}`,...O.parameters?.docs?.source},description:{story:`Disable an action that cannot run right now, such as zooming out at the
lowest zoom level. Arrow keys skip it.`,...O.parameters?.docs?.description}}}})))()}A();export{T as Default,O as DisabledAction,E as Grouped,D as Toggles,k as __namedExportsOrder,w as default};