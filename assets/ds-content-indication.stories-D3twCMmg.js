import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-6NzqTTuT.js";import{n as r,t as i}from"./classnames-CJSyFEpD.js";import{n as a,t as o}from"./ds-typography-DBGISOpQ.js";var s;function c(){return(c=t((()=>{s=[`empty`,`success`,`error`,`active`]})))()}var l,u,d,f,p,m,h;function g(){return(g=t((()=>{l=`_root_1bvto_1`,u=`_pulse_1bvto_9`,d=`_empty_1bvto_27`,f=`_success_1bvto_31`,p=`_error_1bvto_35`,m=`_active_1bvto_39`,h={root:l,pulse:u,empty:d,success:f,error:p,active:m}})))()}var _,v,y,b;function x(){return(x=t((()=>{_=r(),v=e(i(),1),g(),y=n(),b=e=>{let t=(0,_.c)(8),{ref:n,className:r,style:i,status:a,pulse:o}=e,s=a===void 0?`empty`:a,c=o!==void 0&&o,l=h[s],u;t[0]!==r||t[1]!==c||t[2]!==l?(u=(0,v.default)(h.root,l,{[h.pulse]:c},r),t[0]=r,t[1]=c,t[2]=l,t[3]=u):u=t[3];let d;return t[4]!==n||t[5]!==i||t[6]!==u?(d=(0,y.jsx)(`span`,{ref:n,className:u,style:i,"aria-hidden":`true`}),t[4]=n,t[5]=i,t[6]=u,t[7]=d):d=t[7],d},b.displayName=`DsContentIndication`,b.__docgenInfo={description:`@summary Status dot that marks whether a content area is empty, valid or has an error

Decorative (hidden from assistive tech): put the status in text on the parent. For a labelled status use \`DsStatusBadge\`.`,methods:[],displayName:`DsContentIndication`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLSpanElement`}],raw:`Ref<HTMLSpanElement>`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},status:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof contentIndicationStatuses)[number]`},description:"State of the content area the dot marks: `empty` has no content yet,\n`success` has valid content, `error` has invalid or incomplete content,\n`active` is highlighted.\n@default 'empty'",defaultValue:{value:`'empty'`,computed:!1}},pulse:{required:!1,tsType:{name:`boolean`},description:`Animates a ring that pulses out of the dot, to draw attention to something
that is happening right now. The ring does not move when the user prefers reduced motion.
@default false`,defaultValue:{value:`false`,computed:!1}}}}})))()}function S(){return(S=t((()=>{x()})))()}var C,w,T,E,D,O;function k(){return(k=t((()=>{C=`_list_o9atd_1`,w=`_item_o9atd_10`,T=`_statusText_o9atd_16`,E=`_matrix_o9atd_28`,D=`_matrixItem_o9atd_33`,O={list:C,item:w,statusText:T,matrix:E,matrixItem:D}})))()}var A,j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{o(),c(),S(),k(),A=n(),j={title:`Components/ContentIndication`,component:b,parameters:{layout:`centered`},argTypes:{status:{control:`select`,options:s},pulse:{control:`boolean`},className:{table:{disable:!0},control:!1},style:{table:{disable:!0},control:!1},ref:{table:{disable:!0},control:!1}}},M={args:{status:`empty`}},N={args:{status:`success`}},P={args:{status:`error`}},F={args:{status:`active`}},I={args:{status:`success`,pulse:!0}},L={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>(0,A.jsxs)(`ul`,{className:O.list,children:[(0,A.jsxs)(`li`,{className:O.item,children:[(0,A.jsx)(a,{variant:`body-sm-reg`,children:`General`}),(0,A.jsx)(b,{status:`success`}),(0,A.jsx)(`span`,{className:O.statusText,children:`, filled`})]}),(0,A.jsxs)(`li`,{className:O.item,children:[(0,A.jsx)(a,{variant:`body-sm-reg`,children:`Details`}),(0,A.jsx)(b,{status:`error`}),(0,A.jsx)(`span`,{className:O.statusText,children:`, error`})]}),(0,A.jsxs)(`li`,{className:O.item,children:[(0,A.jsx)(a,{variant:`body-sm-reg`,children:`Notes`}),(0,A.jsx)(b,{status:`empty`}),(0,A.jsx)(`span`,{className:O.statusText,children:`, empty`})]})]})},R={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>(0,A.jsx)(`div`,{className:O.matrix,children:s.map(e=>(0,A.jsxs)(`div`,{className:O.matrixItem,children:[(0,A.jsx)(b,{status:e}),(0,A.jsx)(a,{variant:`body-sm-reg`,color:`secondary`,children:e})]},e))})},z=[`Default`,`Success`,`Error`,`Active`,`Pulse`,`WithStatusText`,`AllStatuses`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'empty'
  }
}`,...M.parameters?.docs?.source},description:{story:`The neutral dot marks a content area that has no content yet. Showing it is
optional: either every sibling item shows a dot from the start, or none does
until it has content.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'success'
  }
}`,...N.parameters?.docs?.source},description:{story:`The content area has content and the content is valid.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...P.parameters?.docs?.source},description:{story:`The content area has content that is invalid or incomplete and needs attention.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'active'
  }
}`,...F.parameters?.docs?.source},description:{story:`The content area is highlighted.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'success',
    pulse: true
  }
}`,...I.parameters?.docs?.source},description:{story:"Set `pulse` to draw attention to something that is happening right now, such\nas a section that is receiving live updates. It works with every status.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => <ul className={styles.list}>
            <li className={styles.item}>
                <DsTypography variant="body-sm-reg">General</DsTypography>
                <DsContentIndication status="success" />
                <span className={styles.statusText}>, filled</span>
            </li>
            <li className={styles.item}>
                <DsTypography variant="body-sm-reg">Details</DsTypography>
                <DsContentIndication status="error" />
                <span className={styles.statusText}>, error</span>
            </li>
            <li className={styles.item}>
                <DsTypography variant="body-sm-reg">Notes</DsTypography>
                <DsContentIndication status="empty" />
                <span className={styles.statusText}>, empty</span>
            </li>
        </ul>
}`,...L.parameters?.docs?.source},description:{story:`The dot is hidden from assistive technology, so put the status in text next to it.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: ['!manifest'],
  parameters: {
    docs: {
      canvas: {
        sourceState: 'none'
      }
    }
  },
  render: () => <div className={styles.matrix}>
            {contentIndicationStatuses.map(status => <div key={status} className={styles.matrixItem}>
                    <DsContentIndication status={status} />
                    <DsTypography variant="body-sm-reg" color="secondary">
                        {status}
                    </DsTypography>
                </div>)}
        </div>
}`,...R.parameters?.docs?.source},description:{story:`Every status side by side for comparison.`,...R.parameters?.docs?.description}}}})))()}B();export{F as Active,R as AllStatuses,M as Default,P as Error,I as Pulse,N as Success,L as WithStatusText,z as __namedExportsOrder,j as default};