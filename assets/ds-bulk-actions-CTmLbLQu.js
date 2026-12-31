import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-DNl33Uiy.js";import{t as r}from"./react-DDri-pVZ.js";import{n as i,t as a}from"./classnames-CkMYu7oP.js";import{n as o,t as s}from"./ds-icon-DyosC_hg.js";import{n as c,t as l}from"./ds-button-v3-Cpf36KKM.js";import{n as u,t as d}from"./ds-tooltip-NAFk7zG8.js";import{t as f}from"./ds-dropdown-menu-CLOL5dCE.js";import{n as p,t as m}from"./ds-typography-Bg33LPBV.js";import{n as h,t as g}from"./merge-refs-DHux3i5f.js";import{n as _,t as v}from"./ds-stack-WzU1PcWg.js";import{t as y}from"./ds-dropdown-menu-BasWNrmd.js";var b,x,S,ee,C,w,T,E,D,O,k,te,ne,re,A,j,M;function N(){return(N=t((()=>{b=`_bulkActionsContainer_3pdxv_1`,x=`_floating_3pdxv_9`,S=`_entering_3pdxv_19`,ee=`_slideUpFadeIn_3pdxv_174`,C=`_exiting_3pdxv_22`,w=`_slideDownFadeOut_3pdxv_174`,T=`_selectedCountContainer_3pdxv_26`,E=`_selectedCountBadge_3pdxv_38`,D=`_bulkActionsInfo_3pdxv_44`,O=`_bulkActionsActions_3pdxv_52`,k=`_measurementContainer_3pdxv_56`,te=`_menuTriggerAnchor_3pdxv_72`,ne=`_actionItem_3pdxv_76`,re=`_actionButton_3pdxv_95`,A=`_actionLabel_3pdxv_142`,j=`_dismissButton_3pdxv_151`,M={bulkActionsContainer:b,floating:x,entering:S,slideUpFadeIn:ee,exiting:C,slideDownFadeOut:w,selectedCountContainer:T,selectedCountBadge:E,bulkActionsInfo:D,bulkActionsActions:O,measurementContainer:k,menuTriggerAnchor:te,actionItem:ne,actionButton:re,actionLabel:A,dismissButton:j}})))()}var P,F,I,L,R,z,ie,B;function V(){return(V=t((()=>{P=r(),F=`--ds-bulk-actions-item-width`,I=e=>e===void 0||e===`fixed`?{mode:`fixed`}:e===`fit-content`?{mode:`fit-content`}:{mode:`custom`,buttonStyle:{[F]:`${String(e)}px`}},L=e=>`menu`in e&&e.menu!==void 0,R=e=>`menu`in e&&e.menu!==void 0,z=e=>P.isValidElement(e)&&typeof e.type==`function`&&`displayName`in e.type&&e.type.displayName===`DsBulkActions.Item`,ie=e=>{let t=[];return P.Children.forEach(e,e=>{z(e)?t.push(e):P.isValidElement(e)&&e.type===P.Fragment&&t.push(...ie(e.props.children))}),t},B=(e,t)=>{let{icon:n,label:r,disabled:i,"aria-label":a}=e;return L(e)?{value:`overflow-${String(t)}`,label:r,"aria-label":a,icon:n,disabled:i,menu:e.menu}:{value:`overflow-${String(t)}`,label:r,"aria-label":a,icon:n,disabled:i,onSelect:e.onClick}}})))()}var H,U,W,G;function K(){return(K=t((()=>{H=i(),U=e(a(),1),N(),s(),m(),W=n(),G=e=>{let t=H.c(28),n,r,i,a,s,c,l,u,d,f;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10]):({icon:i,label:a,onClick:s,disabled:r,className:n,style:u,itemWidth:d,ref:c,"aria-label":f,...l}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=s,t[6]=c,t[7]=l,t[8]=u,t[9]=d,t[10]=f);let m=d===void 0?`fixed`:d,h=f===void 0?a:f,g,_,v,y;return t[11]===n?g=t[12]:(g=(0,U.default)(M.actionButton,n),t[11]=n,t[12]=g),t[13]===i?_=t[14]:(_=W.jsx(o,{icon:i,size:`small`}),t[13]=i,t[14]=_),t[15]===a?v=t[16]:(v=W.jsx(p,{variant:`body-xs-md`,className:M.actionLabel,children:a}),t[15]=a,t[16]=v),t[17]!==h||t[18]!==r||t[19]!==m||t[20]!==s||t[21]!==c||t[22]!==l||t[23]!==u||t[24]!==g||t[25]!==_||t[26]!==v?(y=W.jsxs(`button`,{className:g,style:u,onClick:s,disabled:r,"aria-label":h,"data-item-width":m,...l,type:`button`,ref:c,children:[_,v]}),t[17]=h,t[18]=r,t[19]=m,t[20]=s,t[21]=c,t[22]=l,t[23]=u,t[24]=g,t[25]=_,t[26]=v,t[27]=y):y=t[27],y},G.__docgenInfo={description:``,methods:[],displayName:`ActionButton`,props:{icon:{required:!0,tsType:{name:`union`,raw:`IconName | FunctionComponent<SVGProps<SVGSVGElement>>`,elements:[{name:`union`,raw:`MaterialIconName | CustomIconName`,elements:[{name:`unknown`},{name:`unknown`}]},{name:`FunctionComponent`,elements:[{name:`SVGProps`,elements:[{name:`SVGSVGElement`}],raw:`SVGProps<SVGSVGElement>`}],raw:`FunctionComponent<SVGProps<SVGSVGElement>>`}]},description:``},label:{required:!0,tsType:{name:`string`},description:``},itemWidth:{required:!1,tsType:{name:`ItemWidthLayout['mode']`,raw:`ItemWidthLayout['mode']`},description:``,defaultValue:{value:`'fixed'`,computed:!1}},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLButtonElement`}],raw:`Ref<HTMLButtonElement>`},description:``},"aria-label":{defaultValue:{value:`label`,computed:!1},required:!1}},composes:[`Omit`]}})))()}function q(e){return R(e)&&e.menu.length>0&&!e.disabled?Y.jsxs(f.Root,{positioning:{placement:X},children:[Y.jsx(f.TriggerItem,{"aria-label":e[`aria-label`],children:Y.jsx(ae,{icon:e.icon,label:e.label})}),Y.jsx(f.Content,{children:Y.jsx(oe,{entries:e.menu})})]},e.value):Y.jsx(f.Item,{value:e.value,"aria-label":e[`aria-label`],disabled:e.disabled,variant:e.variant,onSelect:`onSelect`in e?e.onSelect:void 0,children:Y.jsx(ae,{icon:e.icon,label:e.label})},e.value)}var J,Y,X,ae,oe,se;function ce(){return(ce=t((()=>{J=i(),N(),V(),K(),y(),s(),d(),Y=n(),X=`right-start`,ae=e=>{let t=J.c(7),{icon:n,label:r}=e,i,a,s;return t[0]===n?i=t[1]:(i=n?Y.jsx(o,{icon:n}):null,t[0]=n,t[1]=i),t[2]===r?a=t[3]:(a=Y.jsx(`span`,{children:r}),t[2]=r,t[3]=a),t[4]!==i||t[5]!==a?(s=Y.jsxs(Y.Fragment,{children:[i,a]}),t[4]=i,t[5]=a,t[6]=s):s=t[6],s},oe=e=>{let t=J.c(4),{entries:n}=e,r,i;return t[0]===n?r=t[1]:(r=n.map(q),t[0]=n,t[1]=r),t[2]===r?i=t[3]:(i=Y.jsx(Y.Fragment,{children:r}),t[2]=r,t[3]=i),i},se=e=>{let t=J.c(10),{icon:n,label:r,"aria-label":i,disabled:a,itemWidth:o,buttonStyle:s}=e,c,l;return t[0]!==i||t[1]!==s||t[2]!==a||t[3]!==n||t[4]!==o||t[5]!==r?(c=Y.jsx(`span`,{className:M.menuTriggerAnchor,children:Y.jsx(f.Trigger,{asChild:!0,children:Y.jsx(G,{icon:n,label:r,"aria-label":i,disabled:a,itemWidth:o,style:s})})}),t[0]=i,t[1]=s,t[2]=a,t[3]=n,t[4]=o,t[5]=r,t[6]=c):c=t[6],t[7]!==r||t[8]!==c?(l=Y.jsx(u,{content:r,children:c}),t[7]=r,t[8]=c,t[9]=l):l=t[9],l},oe.__docgenInfo={description:``,methods:[],displayName:`MenuEntries`,props:{entries:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`DsBulkActionsMenuLeafEntry | DsBulkActionsMenuBranchEntry`,elements:[{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	onSelect?: () => void;
	menu?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	onSelect?: () => void;
	menu?: never;
}`,signature:{properties:[{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`menu`,value:{name:`never`,required:!1}}]}}]},{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,signature:{properties:[{key:`menu`,value:{name:`Array`,elements:[{name:`DsBulkActionsMenuEntry`}],raw:`DsBulkActionsMenuEntry[]`,required:!0},description:"Nested submenu entries. Mutually exclusive with `onSelect`."},{key:`onSelect`,value:{name:`never`,required:!1}}]}}]}]}],raw:`DsBulkActionsMenuEntry[]`},description:``}}},se.__docgenInfo={description:``,methods:[],displayName:`TooltipMenuTrigger`,props:{itemWidth:{required:!0,tsType:{name:`ItemWidthLayout['mode']`,raw:`ItemWidthLayout['mode']`},description:``},buttonStyle:{required:!1,tsType:{name:`CSSProperties`},description:``}}}})))()}function le(e,t){let{mode:n,buttonStyle:r}=I(e.props.width);return Z.jsx(`div`,{"data-overflow-measure":`item`,"data-item-width":n,className:M.actionItem,style:e.props.style,children:Z.jsx(G,{icon:e.props.icon,label:e.props.label,tabIndex:-1,itemWidth:n,style:r})},e.key??`measure-${String(t)}`)}var ue,Z,de,et;function tt(){return(tt=t((()=>{ue=i(),N(),V(),K(),ce(),y(),m(),Z=n(),de=e=>{let t=ue.c(10),{label:n,menuPlacement:r,entries:i}=e,a,o,s,c;return t[0]===r?a=t[1]:(a={placement:r},t[0]=r,t[1]=a),t[2]===n?o=t[3]:(o=Z.jsx(se,{icon:`more_horiz`,label:n,itemWidth:`fixed`}),t[2]=n,t[3]=o),t[4]===i?s=t[5]:(s=Z.jsx(f.Content,{children:Z.jsx(oe,{entries:i})}),t[4]=i,t[5]=s),t[6]!==a||t[7]!==o||t[8]!==s?(c=Z.jsx(`div`,{className:M.actionItem,children:Z.jsxs(f.Root,{positioning:a,children:[o,s]})}),t[6]=a,t[7]=o,t[8]=s,t[9]=c):c=t[9],c},et=e=>{let t=ue.c(11),{items:n,moreActionsLabel:r,itemsSelectedLabel:i,measureRef:a}=e,o,s,c,l;return t[0]===n?o=t[1]:(o=n.map(le),t[0]=n,t[1]=o),t[2]===r?s=t[3]:(s=Z.jsx(`div`,{"data-overflow-measure":`more`,className:M.actionItem,children:Z.jsx(G,{icon:`more_horiz`,label:r,tabIndex:-1})}),t[2]=r,t[3]=s),t[4]===i?c=t[5]:(c=Z.jsx(`div`,{"data-overflow-measure":`label`,children:Z.jsx(p,{variant:`body-md-semi-bold`,className:M.bulkActionsInfo,children:i})}),t[4]=i,t[5]=c),t[6]!==a||t[7]!==o||t[8]!==s||t[9]!==c?(l=Z.jsxs(`div`,{ref:a,className:M.measurementContainer,"aria-hidden":`true`,children:[o,s,c]}),t[6]=a,t[7]=o,t[8]=s,t[9]=c,t[10]=l):l=t[10],l},de.__docgenInfo={description:``,methods:[],displayName:`OverflowMore`,props:{label:{required:!0,tsType:{name:`string`},description:``},menuPlacement:{required:!0,tsType:{name:`bulkActionsMenuPlacements[number]`,raw:`(typeof bulkActionsMenuPlacements)[number]`},description:``},entries:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`DsBulkActionsMenuLeafEntry | DsBulkActionsMenuBranchEntry`,elements:[{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	onSelect?: () => void;
	menu?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	onSelect?: () => void;
	menu?: never;
}`,signature:{properties:[{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`menu`,value:{name:`never`,required:!1}}]}}]},{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,signature:{properties:[{key:`menu`,value:{name:`Array`,elements:[{name:`DsBulkActionsMenuEntry`}],raw:`DsBulkActionsMenuEntry[]`,required:!0},description:"Nested submenu entries. Mutually exclusive with `onSelect`."},{key:`onSelect`,value:{name:`never`,required:!1}}]}}]}]}],raw:`DsBulkActionsMenuEntry[]`},description:``}}},et.__docgenInfo={description:``,methods:[],displayName:`OverflowMeasure`,props:{items:{required:!0,tsType:{name:`Array`,elements:[{name:`ReactElement`,elements:[{name:`union`,raw:`DsBulkActionsItemClickProps | DsBulkActionsItemMenuProps`,elements:[{name:`intersection`,raw:`DsBulkActionsItemSharedProps & {
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Called when the action is activated. Mutually exclusive with \`menu\`.
	 */
	onClick: () => void;

	menu?: never;
}`,elements:[{name:`DsBulkActionsItemSharedProps`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Called when the action is activated. Mutually exclusive with \`menu\`.
	 */
	onClick: () => void;

	menu?: never;
}`,signature:{properties:[{key:`icon`,value:{name:`union`,raw:`IconName | FunctionComponent<SVGProps<SVGSVGElement>>`,elements:[{name:`union`,raw:`MaterialIconName | CustomIconName`,elements:[{name:`unknown`},{name:`unknown`}]},{name:`FunctionComponent`,elements:[{name:`SVGProps`,elements:[{name:`SVGSVGElement`}],raw:`SVGProps<SVGSVGElement>`}],raw:`FunctionComponent<SVGProps<SVGSVGElement>>`}],required:!0},description:`Icon displayed above the action label`},{key:`label`,value:{name:`string`,required:!0},description:"Action label under the icon. Truncates when `width` is `'fixed'` or a pixel length; full text in tooltip."},{key:`onClick`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0},description:"Called when the action is activated. Mutually exclusive with `menu`."},{key:`menu`,value:{name:`never`,required:!1}}]}}]},{name:`intersection`,raw:`DsBulkActionsItemSharedProps & {
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Declarative menu shown from this action. Mutually exclusive with \`onClick\`.
	 */
	menu: DsBulkActionsMenuEntry[];

	onClick?: never;
}`,elements:[{name:`DsBulkActionsItemSharedProps`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Declarative menu shown from this action. Mutually exclusive with \`onClick\`.
	 */
	menu: DsBulkActionsMenuEntry[];

	onClick?: never;
}`,signature:{properties:[{key:`icon`,value:{name:`union`,raw:`IconName | FunctionComponent<SVGProps<SVGSVGElement>>`,elements:[{name:`union`,raw:`MaterialIconName | CustomIconName`,elements:[{name:`unknown`},{name:`unknown`}]},{name:`FunctionComponent`,elements:[{name:`SVGProps`,elements:[{name:`SVGSVGElement`}],raw:`SVGProps<SVGSVGElement>`}],raw:`FunctionComponent<SVGProps<SVGSVGElement>>`}],required:!0},description:`Icon displayed above the action label`},{key:`label`,value:{name:`string`,required:!0},description:"Action label under the icon. Truncates when `width` is `'fixed'` or a pixel length; full text in tooltip."},{key:`menu`,value:{name:`Array`,elements:[{name:`union`,raw:`DsBulkActionsMenuLeafEntry | DsBulkActionsMenuBranchEntry`,elements:[{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	onSelect?: () => void;
	menu?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	onSelect?: () => void;
	menu?: never;
}`,signature:{properties:[{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`menu`,value:{name:`never`,required:!1}}]}}]},{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,signature:{properties:[{key:`menu`,value:{name:`Array`,elements:[{name:`DsBulkActionsMenuEntry`}],raw:`DsBulkActionsMenuEntry[]`,required:!0},description:"Nested submenu entries. Mutually exclusive with `onSelect`."},{key:`onSelect`,value:{name:`never`,required:!1}}]}}]}]}],raw:`DsBulkActionsMenuEntry[]`,required:!0},description:"Declarative menu shown from this action. Mutually exclusive with `onClick`."},{key:`onClick`,value:{name:`never`,required:!1}}]}}]}]}],raw:`ReactElement<DsBulkActionsItemProps>`}],raw:`ReactElement<DsBulkActionsItemProps>[]`},description:``},moreActionsLabel:{required:!0,tsType:{name:`string`},description:``},itemsSelectedLabel:{required:!0,tsType:{name:`string`},description:``},measureRef:{required:!0,tsType:{name:`RefObject`,elements:[{name:`union`,raw:`HTMLDivElement | null`,elements:[{name:`HTMLDivElement`},{name:`null`}]}],raw:`RefObject<HTMLDivElement | null>`},description:``}}}})))()}var nt,rt,it,at,ot,st,ct,lt;function ut(){return(ut=t((()=>{nt=.5,rt=1,it=3,at=2,ot=e=>e.reduce((e,t)=>e+t,0),st=({badgeWidth:e,dismissWidth:t,labelWidth:n,gap:r,hideLabel:i})=>{let a=i?at:it,o=i?0:n;return e+t+o+a*r},ct=(e,t)=>e<=t+nt,lt=({containerWidth:e,badgeWidth:t,dismissWidth:n,labelWidth:r,itemWidths:i,moreWidth:a,gap:o})=>{let s=i.length;if(s===0)return{visibleCount:0,showMore:!1,summaryLabelHidden:!1};let c={badgeWidth:t,dismissWidth:n,labelWidth:r,gap:o};if(ct(st({...c,hideLabel:!1})+ot(i),e))return{visibleCount:s,showMore:!1,summaryLabelHidden:!1};for(let t=s-1;t>=rt;t--){let n=ot(i.slice(0,t))+a;if(ct(st({...c,hideLabel:!1})+n,e))return{visibleCount:t,showMore:!0,summaryLabelHidden:!1}}return{visibleCount:rt,showMore:s>rt,summaryLabelHidden:!0}}})))()}function dt(e){return e.getBoundingClientRect().width}var en,tn,nn,rn,an,on,sn;function cn(){return(cn=t((()=>{en=i(),tn=r(),ut(),nn=e=>({visibleCount:e,showMore:!1,summaryLabelHidden:!1}),rn=(e,t)=>e.visibleCount===t.visibleCount&&e.showMore===t.showMore&&e.summaryLabelHidden===t.summaryLabelHidden,an=e=>e!==void 0&&e!==`auto`&&e!==`fit-content`&&e!==`max-content`&&e!==`min-content`&&e!==`none`,on=(e,t)=>an(t?.width)||an(t?.maxWidth)?!0:getComputedStyle(e).maxWidth!==`none`,sn=e=>{let t=en.c(13),{active:n,itemCount:r,style:i,containerRef:a,stackRef:o,badgeRef:s,dismissRef:c,measureRef:l}=e,u;t[0]===r?u=t[1]:(u=()=>nn(r),t[0]=r,t[1]=u);let[d,f]=tn.useState(u),p=i?.width,m=i?.maxWidth,h,g;return t[2]!==n||t[3]!==s||t[4]!==a||t[5]!==c||t[6]!==r||t[7]!==l||t[8]!==o||t[9]!==m||t[10]!==p?(h=()=>{if(!n)return;let e=a.current;if(!e)return;let t={width:p,maxWidth:m},i=0,u=()=>{if(!on(e,t)||r===0){f(e=>{let t=nn(r);return rn(e,t)?e:t});return}let n=o.current,i=s.current,a=c.current,u=l.current;if(!n||!i||!a||!u)return;let d=Array.from(u.querySelectorAll(`[data-overflow-measure="item"]`)).map(dt),p=u.querySelector(`[data-overflow-measure="more"]`),m=u.querySelector(`[data-overflow-measure="label"]`);if(!p||!m||d.length!==r)return;let h=parseFloat(getComputedStyle(n).columnGap||getComputedStyle(n).gap)||0,g=lt({containerWidth:e.getBoundingClientRect().width,badgeWidth:i.getBoundingClientRect().width,dismissWidth:a.getBoundingClientRect().width,labelWidth:m.getBoundingClientRect().width,itemWidths:d,moreWidth:p.getBoundingClientRect().width,gap:h});f(e=>rn(e,g)?e:g)};u();let d=new ResizeObserver(()=>{cancelAnimationFrame(i),i=requestAnimationFrame(u)});return d.observe(e),l.current&&d.observe(l.current),()=>{cancelAnimationFrame(i),d.disconnect()}},g=[n,s,a,c,r,l,o,m,p],t[2]=n,t[3]=s,t[4]=a,t[5]=c,t[6]=r,t[7]=l,t[8]=o,t[9]=m,t[10]=p,t[11]=h,t[12]=g):(h=t[11],g=t[12]),tn.useLayoutEffect(h,g),d}})))()}function ln(e,t){return B(e.props,t)}var un,Q,dn,$,er,tr,nr,rr;function ir(){return(ir=t((()=>{un=i(),Q=r(),dn=e(a(),1),N(),V(),K(),ce(),tt(),cn(),c(),y(),_(),d(),m(),g(),$=n(),er=300,tr=Q.createContext({menuPlacement:`bottom`}),nr=e=>{let t=un.c(19),{className:n,style:r,ref:i,width:a,icon:o,label:s,disabled:c,"aria-label":l}=e,{menuPlacement:d}=Q.useContext(tr),p;t[0]===a?p=t[1]:(p=I(a),t[0]=a,t[1]=p);let{mode:m,buttonStyle:h}=p,g,_,v;return t[2]===n?g=t[3]:(g=(0,dn.default)(M.actionItem,n),t[2]=n,t[3]=g),t[4]!==l||t[5]!==h||t[6]!==c||t[7]!==o||t[8]!==s||t[9]!==d||t[10]!==m||t[11]!==e?(_=L(e)?$.jsxs(f.Root,{positioning:{placement:d},children:[$.jsx(se,{icon:o,label:s,"aria-label":l,disabled:c,itemWidth:m,buttonStyle:h}),$.jsx(f.Content,{children:$.jsx(oe,{entries:e.menu})})]}):$.jsx(u,{content:s,children:$.jsx(G,{icon:o,label:s,"aria-label":l,onClick:e.onClick,disabled:c,itemWidth:m,style:h})}),t[4]=l,t[5]=h,t[6]=c,t[7]=o,t[8]=s,t[9]=d,t[10]=m,t[11]=e,t[12]=_):_=t[12],t[13]!==m||t[14]!==i||t[15]!==r||t[16]!==g||t[17]!==_?(v=$.jsx(`div`,{ref:i,className:g,style:r,"data-item-width":m,children:_}),t[13]=m,t[14]=i,t[15]=r,t[16]=g,t[17]=_,t[18]=v):v=t[18],v},rr=e=>{let t=un.c(55),{selectedCount:n,children:r,onClearSelection:i,placement:a,menuPlacement:o,locale:s,className:c,style:u,ref:d}=e,f=a===void 0?`static`:a,[m,g]=Q.useState(!1),[_,y]=Q.useState(``),b=f===`floating`,x=o??(b?`top`:`bottom`),S=s?.itemsSelectedLabel??`Items selected`,ee=s?.clearSelectionLabel??`Clear selection`,C=s?.moreActionsLabel??`More`,w=Q.useRef(null),T=Q.useRef(null),E=Q.useRef(null),D=Q.useRef(null),O=Q.useRef(null),k=ie(r),{visibleCount:te,showMore:ne,summaryLabelHidden:re}=sn({active:m,itemCount:k.length,style:u,containerRef:w,stackRef:T,badgeRef:E,dismissRef:D,measureRef:O}),A,j;if(t[0]!==b||t[1]!==m||t[2]!==n?(A=()=>{if(n>0)m||(g(!0),y(b?M.entering:``));else if(m){if(b){y(M.exiting);let e=setTimeout(()=>{g(!1),y(``)},er);return()=>clearTimeout(e)}g(!1),y(``)}},j=[n,m,b],t[0]=b,t[1]=m,t[2]=n,t[3]=A,t[4]=j):(A=t[3],j=t[4]),Q.useEffect(A,j),!m)return null;let N=Math.min(te,k.length),P=k.slice(0,N),F=k.slice(N).map(ln),I,L;t[5]===x?I=t[6]:(I={menuPlacement:x},t[5]=x,t[6]=I),t[7]!==w||t[8]!==d?(L=h(d,w),t[7]=w,t[8]=d,t[9]=L):L=t[9];let R=b&&M.floating,z=b&&_,B,V,H,U,W,G,K,q,J,Y,X;return t[10]!==c||t[11]!==R||t[12]!==z?(B=(0,dn.default)(M.bulkActionsContainer,R,z,c),t[10]=c,t[11]=R,t[12]=z,t[13]=B):B=t[13],t[14]===n?V=t[15]:(V=$.jsx(p,{variant:`heading1`,className:M.selectedCountBadge,children:n}),t[14]=n,t[15]=V),t[16]!==E||t[17]!==V?(H=$.jsx(`div`,{ref:E,className:M.selectedCountContainer,"aria-live":`polite`,"aria-atomic":`true`,children:V}),t[16]=E,t[17]=V,t[18]=H):H=t[18],t[19]!==S||t[20]!==re?(U=re?null:$.jsx(p,{variant:`body-md-semi-bold`,className:M.bulkActionsInfo,children:S}),t[19]=S,t[20]=re,t[21]=U):U=t[21],t[22]!==x||t[23]!==C||t[24]!==F||t[25]!==ne?(W=ne&&F.length>0?$.jsx(de,{label:C,menuPlacement:x,entries:F}):null,t[22]=x,t[23]=C,t[24]=F,t[25]=ne,t[26]=W):W=t[26],t[27]!==W||t[28]!==P?(G=$.jsxs(v,{direction:`row`,alignItems:`center`,justifyContent:`flex-end`,flex:`1 1 auto`,flexWrap:`nowrap`,className:M.bulkActionsActions,children:[P,W]}),t[27]=W,t[28]=P,t[29]=G):G=t[29],t[30]!==ee||t[31]!==D||t[32]!==i?(K=$.jsx(l,{ref:D,variant:`tertiary`,size:`medium`,icon:`close`,"aria-label":ee,className:M.dismissButton,onClick:i}),t[30]=ee,t[31]=D,t[32]=i,t[33]=K):K=t[33],t[34]!==T||t[35]!==H||t[36]!==U||t[37]!==G||t[38]!==K?(q=$.jsxs(v,{ref:T,direction:`row`,alignItems:`center`,gap:`var(--3xs)`,children:[H,U,G,K]}),t[34]=T,t[35]=H,t[36]=U,t[37]=G,t[38]=K,t[39]=q):q=t[39],t[40]!==k||t[41]!==S||t[42]!==O||t[43]!==C?(J=k.length>0?$.jsx(et,{items:k,moreActionsLabel:C,itemsSelectedLabel:S,measureRef:O}):null,t[40]=k,t[41]=S,t[42]=O,t[43]=C,t[44]=J):J=t[44],t[45]!==S||t[46]!==u||t[47]!==q||t[48]!==J||t[49]!==L||t[50]!==B?(Y=$.jsxs(`div`,{ref:L,role:`toolbar`,"aria-label":S,className:B,style:u,children:[q,J]}),t[45]=S,t[46]=u,t[47]=q,t[48]=J,t[49]=L,t[50]=B,t[51]=Y):Y=t[51],t[52]!==Y||t[53]!==I?(X=$.jsx(tr.Provider,{value:I,children:Y}),t[52]=Y,t[53]=I,t[54]=X):X=t[54],X},rr.displayName=`DsBulkActions`,nr.displayName=`DsBulkActions.Item`,rr.Item=nr,rr.__docgenInfo={description:`Floating or static toolbar for bulk operations on a selection.`,methods:[{name:`Item`,docblock:null,modifiers:[`static`],params:[{name:`props`,optional:!1,type:{name:`union`,raw:`DsBulkActionsItemClickProps | DsBulkActionsItemMenuProps`,elements:[{name:`intersection`,raw:`DsBulkActionsItemSharedProps & {
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Called when the action is activated. Mutually exclusive with \`menu\`.
	 */
	onClick: () => void;

	menu?: never;
}`,elements:[{name:`DsBulkActionsItemSharedProps`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Called when the action is activated. Mutually exclusive with \`menu\`.
	 */
	onClick: () => void;

	menu?: never;
}`,signature:{properties:[{key:`icon`,value:{name:`union`,raw:`IconName | FunctionComponent<SVGProps<SVGSVGElement>>`,elements:[{name:`union`,raw:`MaterialIconName | CustomIconName`,elements:[{name:`unknown`},{name:`unknown`}]},{name:`FunctionComponent`,elements:[{name:`SVGProps`,elements:[{name:`SVGSVGElement`}],raw:`SVGProps<SVGSVGElement>`}],raw:`FunctionComponent<SVGProps<SVGSVGElement>>`}],required:!0},description:`Icon displayed above the action label`},{key:`label`,value:{name:`string`,required:!0},description:"Action label under the icon. Truncates when `width` is `'fixed'` or a pixel length; full text in tooltip."},{key:`onClick`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0},description:"Called when the action is activated. Mutually exclusive with `menu`."},{key:`menu`,value:{name:`never`,required:!1}}]}}]},{name:`intersection`,raw:`DsBulkActionsItemSharedProps & {
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Declarative menu shown from this action. Mutually exclusive with \`onClick\`.
	 */
	menu: DsBulkActionsMenuEntry[];

	onClick?: never;
}`,elements:[{name:`DsBulkActionsItemSharedProps`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Icon displayed above the action label
	 */
	icon: IconType;

	/**
	 * Action label under the icon. Truncates when \`width\` is \`'fixed'\` or a pixel length; full text in tooltip.
	 */
	label: string;

	/**
	 * Declarative menu shown from this action. Mutually exclusive with \`onClick\`.
	 */
	menu: DsBulkActionsMenuEntry[];

	onClick?: never;
}`,signature:{properties:[{key:`icon`,value:{name:`union`,raw:`IconName | FunctionComponent<SVGProps<SVGSVGElement>>`,elements:[{name:`union`,raw:`MaterialIconName | CustomIconName`,elements:[{name:`unknown`},{name:`unknown`}]},{name:`FunctionComponent`,elements:[{name:`SVGProps`,elements:[{name:`SVGSVGElement`}],raw:`SVGProps<SVGSVGElement>`}],raw:`FunctionComponent<SVGProps<SVGSVGElement>>`}],required:!0},description:`Icon displayed above the action label`},{key:`label`,value:{name:`string`,required:!0},description:"Action label under the icon. Truncates when `width` is `'fixed'` or a pixel length; full text in tooltip."},{key:`menu`,value:{name:`Array`,elements:[{name:`union`,raw:`DsBulkActionsMenuLeafEntry | DsBulkActionsMenuBranchEntry`,elements:[{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	onSelect?: () => void;
	menu?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	onSelect?: () => void;
	menu?: never;
}`,signature:{properties:[{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`menu`,value:{name:`never`,required:!1}}]}}]},{name:`intersection`,raw:`DsBulkActionsMenuEntryBase & {
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,elements:[{name:`DsBulkActionsMenuEntryBase`},{name:`signature`,type:`object`,raw:`{
	/**
	 * Nested submenu entries. Mutually exclusive with \`onSelect\`.
	 */
	menu: DsBulkActionsMenuEntry[];
	onSelect?: never;
}`,signature:{properties:[{key:`menu`,value:{name:`Array`,elements:[{name:`DsBulkActionsMenuEntry`}],raw:`DsBulkActionsMenuEntry[]`,required:!0},description:"Nested submenu entries. Mutually exclusive with `onSelect`."},{key:`onSelect`,value:{name:`never`,required:!1}}]}}]}]}],raw:`DsBulkActionsMenuEntry[]`,required:!0},description:"Declarative menu shown from this action. Mutually exclusive with `onClick`."},{key:`onClick`,value:{name:`never`,required:!1}}]}}]}],alias:`DsBulkActionsItemProps`}}],returns:null}],displayName:`DsBulkActions`,props:{selectedCount:{required:!0,tsType:{name:`number`},description:`Number of selected items. The bar mounts at 1+ and unmounts when cleared to 0.`},children:{required:!1,tsType:{name:`ReactNode`},description:`Action slots rendered between the selection summary and the dismiss control`},onClearSelection:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the dismiss control is activated; should clear the selection`},placement:{required:!1,tsType:{name:`bulkActionsPlacements[number]`,raw:`(typeof bulkActionsPlacements)[number]`},description:"Placement of the toolbar. `floating` anchors to the bottom center of a positioned\nancestor; `static` leaves placement to the consumer via `className` / `style`.\n\nAction overflow (\"More\") only activates when the toolbar width is bounded via\n`style.width`, `style.maxWidth`, or a CSS `max-width`; a bare `width` set through\n`className` is not detected (the default `fit-content` width is indistinguishable).\n@default 'static'",defaultValue:{value:`'static'`,computed:!1}},menuPlacement:{required:!1,tsType:{name:`bulkActionsMenuPlacements[number]`,raw:`(typeof bulkActionsMenuPlacements)[number]`},description:"Flyout direction for `menu` items and the overflow More menu.\n@default 'top' when `placement=\"floating\"`, otherwise `'bottom'`"},locale:{required:!1,tsType:{name:`DsBulkActionsLocale`},description:`Localized strings for user-facing copy`},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:``}}}})))()}function ar(){return(ar=t((()=>{ir()})))()}export{rr as n,ir as r,ar as t};