import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DXxSnjdA.js";import{n,t as r}from"./ds-button-v3-NGWO2OQt.js";import{n as i,t as a}from"./ds-dap-header-logo-ef9VLS74.js";var o,s,c,l;function u(){return(u=e((()=>{o=`_surface_12buo_1`,s=`_topBarLogo_12buo_8`,c=`_homeLink_12buo_18`,l={surface:o,topBarLogo:s,homeLink:c}})))()}var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),a(),u(),d=t(),f={title:`Components/DapHeaderLogo`,component:i,parameters:{layout:`centered`},argTypes:{className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}}}},p={render:e=>d.jsx(i,{...e}),decorators:[e=>d.jsx(`div`,{className:l.surface,children:d.jsx(e,{})})]},m={args:{"aria-label":`DAP`},decorators:[e=>d.jsx(`div`,{className:l.surface,children:d.jsx(e,{})})]},h={render:()=>d.jsxs(`div`,{className:l.topBarLogo,children:[d.jsx(`a`,{href:`/`,"aria-label":`DAP home`,className:l.homeLink,children:d.jsx(i,{})}),d.jsx(r,{variant:`tertiary`,color:`light`,size:`large`,icon:`apps`,"aria-label":`Apps`})]})},g=[`Default`,`Labelled`,`InTopBar`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <DsDapHeaderLogo {...args} />,
  decorators: [Story => <div className={styles.surface}>
                <Story />
            </div>]
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'DAP'
  },
  decorators: [Story => <div className={styles.surface}>
                <Story />
            </div>]
}`,...m.parameters?.docs?.source},description:{story:"Pass `aria-label` when the logo stands alone and carries meaning.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className={styles.topBarLogo}>
            <a href="/" aria-label="DAP home" className={styles.homeLink}>
                <DsDapHeaderLogo />
            </a>
            <DsButtonV3 variant="tertiary" color="light" size="large" icon="apps" aria-label="Apps" />
        </div>
}`,...h.parameters?.docs?.source},description:{story:`The top bar's leftmost slot: the logo links home, and the apps button opens the app switcher.`,...h.parameters?.docs?.description}}}})))()}_();export{p as Default,h as InTopBar,m as Labelled,g as __namedExportsOrder,f as default};