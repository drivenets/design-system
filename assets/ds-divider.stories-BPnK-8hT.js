import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xCygeG6e.js";import{n,t as r}from"./ds-typography-CZvZzlqH.js";import{n as i,t as a}from"./ds-stack-D1RN0umv.js";import{n as o,t as s}from"./ds-divider-DH1xvsoz.js";var c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{c=`_showcaseContainer_77ty2_1`,l=`_showcaseTable_77ty2_6`,u=`_showcaseHeader_77ty2_11`,d=`_showcaseCell_77ty2_17`,f=`_showcaseCellBold_77ty2_23`,p=`_showcaseCellInline_77ty2_28`,m=`_showcaseCellDark_77ty2_32`,h=`_horizontalDemo_77ty2_37`,g=`_verticalDemo_77ty2_41`,_=`_horizontalDividerWrapper_77ty2_45`,v=`_verticalDividerContainer_77ty2_49`,y=`_verticalDividerContent_77ty2_56`,b={showcaseContainer:c,showcaseTable:l,showcaseHeader:u,showcaseCell:d,showcaseCellBold:f,showcaseCellInline:p,showcaseCellDark:m,horizontalDemo:h,verticalDemo:g,horizontalDividerWrapper:_,verticalDividerContainer:v,verticalDividerContent:y}})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{o(),i(),r(),x(),S=t(),C={title:`Components/Divider`,component:s,parameters:{layout:`centered`},args:{orientation:`horizontal`},argTypes:{orientation:{control:`radio`,options:[`horizontal`,`vertical`],description:`Controls orientation of the divider.`},component:{control:`select`,options:[`(default)`,`hr`,`div`,`span`],mapping:{"(default)":void 0,hr:`hr`,div:`div`,span:`span`},description:`Underlying element/component to render.`},style:{control:!1},className:{control:!1}}},w={render:e=>e.orientation===`vertical`?S.jsxs(a,{direction:`row`,gap:`var(--sm)`,alignItems:`center`,className:b.verticalDemo,children:[S.jsx(n,{variant:`body-md-reg`,children:`Left content`}),S.jsx(s,{...e}),S.jsx(n,{variant:`body-md-reg`,children:`Right content`})]}):S.jsxs(a,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,className:b.horizontalDemo,children:[S.jsx(n,{variant:`body-md-reg`,children:`Top content`}),S.jsx(s,{...e}),S.jsx(n,{variant:`body-md-reg`,children:`Bottom content`})]})},T={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>S.jsx(`div`,{className:b.showcaseContainer,children:S.jsxs(`table`,{className:b.showcaseTable,children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{className:b.showcaseHeader,children:`Variant`}),S.jsx(`th`,{className:b.showcaseHeader,children:`Preview`})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsxs(`td`,{className:b.showcaseCell,children:[S.jsx(`span`,{className:b.showcaseCellBold,children:`Horizontal`}),S.jsx(`span`,{className:b.showcaseCellInline,children:`default`})]}),S.jsx(`td`,{className:b.showcaseCell,children:S.jsx(`div`,{className:b.horizontalDividerWrapper,children:S.jsx(s,{})})})]}),S.jsxs(`tr`,{children:[S.jsxs(`td`,{className:b.showcaseCell,children:[S.jsx(`span`,{className:b.showcaseCellBold,children:`Vertical`}),S.jsx(`span`,{className:b.showcaseCellInline,children:`default`})]}),S.jsx(`td`,{className:b.showcaseCell,children:S.jsxs(`div`,{className:b.verticalDividerContainer,children:[S.jsx(`div`,{className:b.verticalDividerContent,children:`Left`}),S.jsx(s,{orientation:`vertical`}),S.jsx(`div`,{className:b.verticalDividerContent,children:`Right`})]})})]}),S.jsxs(`tr`,{children:[S.jsxs(`td`,{className:b.showcaseCell,children:[S.jsx(`span`,{className:b.showcaseCellBold,children:`Custom`}),S.jsx(`span`,{className:b.showcaseCellInline,children:`component="span"`})]}),S.jsx(`td`,{className:b.showcaseCell,children:S.jsx(`div`,{className:b.horizontalDividerWrapper,children:S.jsx(s,{component:`span`})})})]})]})]})})},E={args:{orientation:`horizontal`},render:e=>S.jsxs(a,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,className:b.horizontalDemo,children:[S.jsx(n,{variant:`body-md-reg`,children:`Above`}),S.jsx(s,{...e}),S.jsx(n,{variant:`body-md-reg`,children:`Below`})]})},D={args:{orientation:`vertical`},render:e=>S.jsxs(a,{direction:`row`,gap:`var(--sm)`,alignItems:`center`,className:b.verticalDemo,children:[S.jsx(n,{variant:`body-md-reg`,children:`Left`}),S.jsx(s,{...e}),S.jsx(n,{variant:`body-md-reg`,children:`Right`})]})},O={args:{orientation:`horizontal`,component:`span`},render:e=>S.jsxs(a,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,className:b.horizontalDemo,children:[S.jsx(n,{variant:`body-md-reg`,children:`Above`}),S.jsx(s,{...e}),S.jsx(n,{variant:`body-md-reg`,children:`Below`})]})},k=[`Default`,`Showcase`,`Horizontal`,`Vertical`,`WithCustomComponent`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => args.orientation === 'vertical' ? <DsStack direction="row" gap="var(--sm)" alignItems="center" className={styles.verticalDemo}>
                <DsTypography variant="body-md-reg">Left content</DsTypography>
                <DsDivider {...args} />
                <DsTypography variant="body-md-reg">Right content</DsTypography>
            </DsStack> : <DsStack direction="column" gap="var(--sm)" alignItems="center" className={styles.horizontalDemo}>
                <DsTypography variant="body-md-reg">Top content</DsTypography>
                <DsDivider {...args} />
                <DsTypography variant="body-md-reg">Bottom content</DsTypography>
            </DsStack>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => <div className={styles.showcaseContainer}>
            <table className={styles.showcaseTable}>
                <thead>
                    <tr>
                        <th className={styles.showcaseHeader}>Variant</th>
                        <th className={styles.showcaseHeader}>Preview</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td className={styles.showcaseCell}>
                            <span className={styles.showcaseCellBold}>Horizontal</span>
                            <span className={styles.showcaseCellInline}>default</span>
                        </td>
                        <td className={styles.showcaseCell}>
                            <div className={styles.horizontalDividerWrapper}>
                                <DsDivider />
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td className={styles.showcaseCell}>
                            <span className={styles.showcaseCellBold}>Vertical</span>
                            <span className={styles.showcaseCellInline}>default</span>
                        </td>
                        <td className={styles.showcaseCell}>
                            <div className={styles.verticalDividerContainer}>
                                <div className={styles.verticalDividerContent}>Left</div>
                                <DsDivider orientation="vertical" />
                                <div className={styles.verticalDividerContent}>Right</div>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td className={styles.showcaseCell}>
                            <span className={styles.showcaseCellBold}>Custom</span>
                            <span className={styles.showcaseCellInline}>component=&quot;span&quot;</span>
                        </td>
                        <td className={styles.showcaseCell}>
                            <div className={styles.horizontalDividerWrapper}>
                                <DsDivider component="span" />
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  render: args => <DsStack direction="column" gap="var(--sm)" alignItems="center" className={styles.horizontalDemo}>
            <DsTypography variant="body-md-reg">Above</DsTypography>
            <DsDivider {...args} />
            <DsTypography variant="body-md-reg">Below</DsTypography>
        </DsStack>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <DsStack direction="row" gap="var(--sm)" alignItems="center" className={styles.verticalDemo}>
            <DsTypography variant="body-md-reg">Left</DsTypography>
            <DsDivider {...args} />
            <DsTypography variant="body-md-reg">Right</DsTypography>
        </DsStack>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal',
    component: 'span'
  },
  render: args => <DsStack direction="column" gap="var(--sm)" alignItems="center" className={styles.horizontalDemo}>
            <DsTypography variant="body-md-reg">Above</DsTypography>
            <DsDivider {...args} />
            <DsTypography variant="body-md-reg">Below</DsTypography>
        </DsStack>
}`,...O.parameters?.docs?.source}}}})))()}A();export{w as Default,E as Horizontal,T as Showcase,D as Vertical,O as WithCustomComponent,k as __namedExportsOrder,C as default};