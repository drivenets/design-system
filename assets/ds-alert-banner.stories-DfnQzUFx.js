import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-wy9TnVXI.js";import{t as r}from"./react-Dl6wxFMh.js";import{n as i,t as a}from"./classnames-CJSyFEpD.js";import{n as o,t as s}from"./ds-icon-DlLO3xSc.js";import{n as c,t as l}from"./ds-typography-BOzPa9KC.js";import{n as u,t as d}from"./ds-button-v3-DSghs2fA.js";import{n as f,t as p}from"./ds-stack-0j7wFm_M.js";var m,h,g,_,v,y,b,x,S,C,w,T,ee,te,E;function ne(){return(ne=t((()=>{m=`_alertBanner_wpu4d_5`,h=`_inline_wpu4d_5`,g=`_title_wpu4d_17`,_=`_global_wpu4d_20`,v=`_description_wpu4d_30`,y=`_hidden_wpu4d_36`,b=`_icon_wpu4d_39`,x=`_actions_wpu4d_51`,S=`_closeButton_wpu4d_56`,C=`_infoNeutral_wpu4d_61`,w=`_infoBlue_wpu4d_68`,T=`_warning_wpu4d_75`,ee=`_error_wpu4d_82`,te=`_success_wpu4d_89`,E={alertBanner:m,inline:h,title:g,global:_,description:v,hidden:y,icon:b,actions:x,closeButton:S,infoNeutral:C,infoBlue:w,warning:T,error:ee,success:te}})))()}var D,O,k,A,j,M,N,P;function F(){return(F=t((()=>{D=i(),O=e(a(),1),ne(),s(),l(),k=n(),A=e=>{let t=(0,D.c)(20),{open:n,onOpenChange:r,inline:i,variant:a,icon:s,closable:c,className:l,style:u,children:d}=e,f=i!==void 0&&i,p=a===void 0?`info-blue`:a,m=c!==void 0&&c,h;t[0]===u?h=t[1]:(h=u===void 0?{}:u,t[0]=u,t[1]=h);let g=h,_;if(t[2]!==l||t[3]!==f||t[4]!==n||t[5]!==p){let e={"info-neutral":E.infoNeutral,"info-blue":E.infoBlue,warning:E.warning,error:E.error,success:E.success}[p];_=(0,O.default)(E.alertBanner,f&&E.inline,!f&&E.global,e,{[E.hidden]:!n},l),t[2]=l,t[3]=f,t[4]=n,t[5]=p,t[6]=_}else _=t[6];let v=_,y;t[7]===r?y=t[8]:(y=()=>{r(!1)},t[7]=r,t[8]=y);let b=y;if(!n)return null;let x;t[9]===s?x=t[10]:(x=s&&(0,k.jsx)(o,{className:E.icon,icon:s,size:`small`,filled:!0}),t[9]=s,t[10]=x);let S;t[11]!==m||t[12]!==b?(S=m&&(0,k.jsx)(`button`,{type:`button`,className:E.closeButton,onClick:b,"aria-label":`Close alert`,"data-close":!0,children:(0,k.jsx)(o,{icon:`close`,size:`small`})}),t[11]=m,t[12]=b,t[13]=S):S=t[13];let C;return t[14]!==v||t[15]!==d||t[16]!==g||t[17]!==x||t[18]!==S?(C=(0,k.jsxs)(`div`,{className:v,style:g,children:[x,d,S]}),t[14]=v,t[15]=d,t[16]=g,t[17]=x,t[18]=S,t[19]=C):C=t[19],C},j=e=>{let t=(0,D.c)(6),{style:n,className:r,children:i}=e,a;t[0]===r?a=t[1]:(a=(0,O.default)(E.title,r),t[0]=r,t[1]=a);let o;return t[2]!==i||t[3]!==n||t[4]!==a?(o=(0,k.jsx)(c,{style:n,className:a,variant:`body-md-md`,children:i}),t[2]=i,t[3]=n,t[4]=a,t[5]=o):o=t[5],o},M=e=>{let t=(0,D.c)(6),{style:n,className:r,children:i}=e,a;t[0]===r?a=t[1]:(a=(0,O.default)(E.description,r),t[0]=r,t[1]=a);let o;return t[2]!==i||t[3]!==n||t[4]!==a?(o=(0,k.jsx)(c,{style:n,className:a,variant:`body-sm-reg`,children:i}),t[2]=i,t[3]=n,t[4]=a,t[5]=o):o=t[5],o},N=e=>{let t=(0,D.c)(6),{style:n,className:r,children:i}=e,a;t[0]===r?a=t[1]:(a=(0,O.default)(E.actions,r),t[0]=r,t[1]=a);let o;return t[2]!==i||t[3]!==n||t[4]!==a?(o=(0,k.jsx)(`div`,{style:n,className:a,children:i}),t[2]=i,t[3]=n,t[4]=a,t[5]=o):o=t[5],o},j.displayName=`DsAlertBanner.Title`,M.displayName=`DsAlertBanner.Body`,N.displayName=`DsAlertBanner.Actions`,P=Object.assign(A,{displayName:`DsAlertBanner`,Title:j,Body:M,Actions:N}),A.__docgenInfo={description:"@summary Controlled banner for surfacing contextual status messages.\n\nRenders as an inline bordered card or a full-width global bar, with five\nseverity variants, an optional icon, and an optional close button. Compose the\ncontent with `DsAlertBanner.Title`, `DsAlertBanner.Body`, and `DsAlertBanner.Actions`.",methods:[],displayName:`DsAlertBannerRoot`,props:{open:{required:!0,tsType:{name:`boolean`},description:`Controls whether the alert banner is visible`},onOpenChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Callback fired when the alert banner should be closed`},inline:{required:!1,tsType:{name:`boolean`},description:`Whether the alert banner should be inline (normal document flow) instead of global (designed for top of the page)
@default false`,defaultValue:{value:`false`,computed:!1}},variant:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof alertBannerVariants)[number]`},description:`The variant of the alert banner
@default 'info-blue'`,defaultValue:{value:`'info-blue'`,computed:!1}},icon:{required:!1,tsType:{name:`union`,raw:`IconName | FunctionComponent<SVGProps<SVGSVGElement>>`,elements:[{name:`union`,raw:`MaterialIconName | CustomIconName`,elements:[{name:`unknown`},{name:`unknown`}]},{name:`FunctionComponent`,elements:[{name:`SVGProps`,elements:[{name:`SVGSVGElement`}],raw:`SVGProps<SVGSVGElement>`}],raw:`FunctionComponent<SVGProps<SVGSVGElement>>`}]},description:`Optional icon to display using DsIcon`},closable:{required:!1,tsType:{name:`boolean`},description:`Whether the alert banner can be closed with an X button`,defaultValue:{value:`false`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},style:{required:!1,tsType:{name:`ReactCSSProperties`,raw:`React.CSSProperties`},description:`Additional styles to apply to the component`,defaultValue:{value:`{}`,computed:!1}},children:{required:!1,tsType:{name:`ReactNode`},description:`Optional children to be rendered inside the component (typically action buttons)`}}}})))()}var I;function L(){return(L=t((()=>{I=[`info-neutral`,`info-blue`,`warning`,`error`,`success`]})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,re;function ie(){return(ie=t((()=>{R=r(),F(),L(),u(),f(),z=n(),{fn:B}=__STORYBOOK_MODULE_TEST__,V={title:`Components/AlertBanner`,component:P,parameters:{layout:`padded`},args:{open:!0,onOpenChange:B()},argTypes:{variant:{control:`select`,options:I},inline:{control:`boolean`},closable:{control:`boolean`},open:{control:`boolean`},icon:{control:`text`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},H={"info-neutral":`info`,"info-blue":`info`,warning:`warning`,error:`error`,success:`check_circle`},U={args:{inline:!0,variant:`info-blue`,icon:`info`},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Information`}),(0,z.jsx)(P.Body,{children:`This is a blue informational alert message.`})]})},W={args:{inline:!0,variant:`info-neutral`,icon:`info`},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Information`}),(0,z.jsx)(P.Body,{children:`This is an informational alert message.`})]})},G={args:{inline:!0,variant:`warning`,icon:`warning`},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Warning`}),(0,z.jsx)(P.Body,{children:`This is a warning alert message. Please pay attention.`})]})},K={args:{inline:!0,variant:`error`,icon:`error`},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Error`}),(0,z.jsx)(P.Body,{children:`Something went wrong. Please try again.`})]})},q={args:{inline:!0,variant:`success`,icon:`check_circle`},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Success`}),(0,z.jsx)(P.Body,{children:`Your action was completed successfully!`})]})},J={render:()=>(0,z.jsx)(P,{inline:!1,variant:`info-blue`,icon:`info`,closable:!0,open:!0,onOpenChange:()=>{},children:(0,z.jsx)(P.Body,{children:`A new version is available. Refresh to update.`})})},Y={args:{inline:!0,variant:`info-neutral`,icon:`info`,closable:!0},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Dismissible`}),(0,z.jsx)(P.Body,{children:`You can close this banner with the button on the right.`})]})},X={args:{inline:!0,variant:`warning`,icon:`warning`},render:e=>(0,z.jsxs)(P,{...e,children:[(0,z.jsx)(P.Title,{children:`Attention needed`}),(0,z.jsx)(P.Body,{children:`You successfully read this important alert message. Choose how you want to proceed.`}),(0,z.jsxs)(P.Actions,{children:[(0,z.jsx)(d,{variant:`secondary`,size:`small`,children:`Proceed`}),(0,z.jsx)(d,{variant:`tertiary`,size:`small`,children:`Skip`})]})]})},Z={args:{inline:!0,variant:`error`,icon:`error`,closable:!0},render:e=>(0,z.jsx)(P,{...e,children:(0,z.jsx)(P.Body,{children:`Something went wrong. Please try again.`})})},Q={parameters:{docs:{source:{type:`code`}}},render:e=>{let[t,n]=(0,R.useState)(!1);return(0,z.jsxs)(p,{direction:`column`,alignItems:`flex-start`,gap:`var(--standard)`,width:`400px`,children:[(0,z.jsx)(d,{variant:`secondary`,size:`small`,onClick:()=>n(!0),children:`Show alert banner`}),(0,z.jsxs)(P,{...e,open:t,onOpenChange:n,children:[(0,z.jsx)(P.Title,{children:`Attention needed`}),(0,z.jsx)(P.Body,{children:`Close this banner and use the button to bring it back.`})]})]})},args:{inline:!0,variant:`warning`,icon:`warning`,closable:!0}},$={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},args:{inline:!0,closable:!0},render:e=>(0,z.jsx)(p,{direction:`column`,alignItems:`flex-start`,gap:`var(--standard)`,width:`400px`,children:I.map(t=>(0,z.jsxs)(P,{...e,variant:t,icon:H[t],children:[(0,z.jsx)(P.Title,{children:t}),(0,z.jsxs)(P.Body,{children:[`Alert banner using the `,t,` variant.`]})]},t))})},re=[`Default`,`InfoNeutral`,`Warning`,`Error`,`Success`,`Global`,`Closable`,`WithActions`,`WithoutTitle`,`Controlled`,`AllVariants`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'info-blue',
    icon: 'info'
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Information</DsAlertBanner.Title>
            <DsAlertBanner.Body>This is a blue informational alert message.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...U.parameters?.docs?.source},description:{story:"The default inline banner: a bordered card that sits in normal document flow.\nCompose the message from `DsAlertBanner.Title` and `DsAlertBanner.Body`.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'info-neutral',
    icon: 'info'
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Information</DsAlertBanner.Title>
            <DsAlertBanner.Body>This is an informational alert message.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...W.parameters?.docs?.source},description:{story:`Low-emphasis informational tone. Use for neutral, non-urgent context that
should not compete with the primary content.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'warning',
    icon: 'warning'
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Warning</DsAlertBanner.Title>
            <DsAlertBanner.Body>This is a warning alert message. Please pay attention.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...G.parameters?.docs?.source},description:{story:`Use to flag something that needs attention but is not yet a failure — for
example an action with side effects or a soon-to-expire state.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'error',
    icon: 'error'
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Error</DsAlertBanner.Title>
            <DsAlertBanner.Body>Something went wrong. Please try again.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...K.parameters?.docs?.source},description:{story:`Use for failures the user must resolve, such as a rejected submission or a
blocked operation.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'success',
    icon: 'check_circle'
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Success</DsAlertBanner.Title>
            <DsAlertBanner.Body>Your action was completed successfully!</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...q.parameters?.docs?.source},description:{story:`Confirms that an action completed. Reserve for positive, terminal feedback so
the success tone stays meaningful.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <DsAlertBanner inline={false} variant="info-blue" icon="info" closable open onOpenChange={() => {}}>
            <DsAlertBanner.Body>A new version is available. Refresh to update.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...J.parameters?.docs?.source},description:{story:"Global layout (`inline: false`) is a full-width bar designed for the top of a\npage. The title is hidden and the body truncates, so lead with a concise\n`DsAlertBanner.Body`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'info-neutral',
    icon: 'info',
    closable: true
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Dismissible</DsAlertBanner.Title>
            <DsAlertBanner.Body>You can close this banner with the button on the right.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...Y.parameters?.docs?.source},description:{story:"Adding `closable` renders a close button that fires `onOpenChange(false)`.\nDrive the `open` prop from your own state to actually dismiss the banner (see\nthe Controlled story).",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'warning',
    icon: 'warning'
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Title>Attention needed</DsAlertBanner.Title>
            <DsAlertBanner.Body>
                You successfully read this important alert message. Choose how you want to proceed.
            </DsAlertBanner.Body>
            <DsAlertBanner.Actions>
                <DsButtonV3 variant="secondary" size="small">
                    Proceed
                </DsButtonV3>
                <DsButtonV3 variant="tertiary" size="small">
                    Skip
                </DsButtonV3>
            </DsAlertBanner.Actions>
        </DsAlertBanner>
}`,...X.parameters?.docs?.source},description:{story:"Attach follow-up actions with `DsAlertBanner.Actions`: a small `secondary`\nbutton for the main action first, then a small `tertiary` button for the other.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    variant: 'error',
    icon: 'error',
    closable: true
  },
  render: args => <DsAlertBanner {...args}>
            <DsAlertBanner.Body>Something went wrong. Please try again.</DsAlertBanner.Body>
        </DsAlertBanner>
}`,...Z.parameters?.docs?.source},description:{story:"Without a `Title`, the inline layout vertically centers the icon against a\nsingle-line body. Use for short, self-explanatory messages.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        type: 'code'
      }
    }
  },
  render: args => {
    const [open, setOpen] = useState(false);
    return <DsStack direction="column" alignItems="flex-start" gap="var(--standard)" width="400px">
                <DsButtonV3 variant="secondary" size="small" onClick={() => setOpen(true)}>
                    Show alert banner
                </DsButtonV3>
                <DsAlertBanner {...args} open={open} onOpenChange={setOpen}>
                    <DsAlertBanner.Title>Attention needed</DsAlertBanner.Title>
                    <DsAlertBanner.Body>Close this banner and use the button to bring it back.</DsAlertBanner.Body>
                </DsAlertBanner>
            </DsStack>;
  },
  args: {
    inline: true,
    variant: 'warning',
    icon: 'warning',
    closable: true
  }
}`,...Q.parameters?.docs?.source},description:{story:"`open` / `onOpenChange` form a controlled pair. Wire them to local state so the\nclose button hides the banner and a trigger can bring it back.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  args: {
    inline: true,
    closable: true
  },
  render: args => <DsStack direction="column" alignItems="flex-start" gap="var(--standard)" width="400px">
            {alertBannerVariants.map(variant => <DsAlertBanner key={variant} {...args} variant={variant} icon={variantIcons[variant]}>
                    <DsAlertBanner.Title>{variant}</DsAlertBanner.Title>
                    <DsAlertBanner.Body>Alert banner using the {variant} variant.</DsAlertBanner.Body>
                </DsAlertBanner>)}
        </DsStack>
}`,...$.parameters?.docs?.source},description:{story:`Visual reference of every variant in the inline layout. Not a usage example —
pick a single variant per banner in product code.`,...$.parameters?.docs?.description}}}})))()}ie();export{$ as AllVariants,Y as Closable,Q as Controlled,U as Default,K as Error,J as Global,W as InfoNeutral,q as Success,G as Warning,X as WithActions,Z as WithoutTitle,re as __namedExportsOrder,V as default};