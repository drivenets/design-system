import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Dv8CcsZY.js";import{n,t as r}from"./runtime-CYU-3j_U.js";import{t as i}from"./react-DDri-pVZ.js";import{n as a}from"./classnames-CkMYu7oP.js";import{n as ee,t as o}from"./ds-icon-Dv0FDW5r.js";import{n as s,t as te}from"./ds-button-v3-BC-rrvop.js";import{n as c,t as l}from"./ds-checkbox-CyvAV9V9.js";import{n as u,t as d}from"./ds-typography-eC4FJMwP.js";import{t as f}from"./ds-modal-CoxKXwk0.js";import{t as p}from"./ds-modal-D5V4ZtQR.js";import{r as ne}from"./ds-text-input.types-DiyHYHC_.js";import{t as m}from"./ds-text-input-DjIit2LA.js";import{n as re,t as h}from"./ds-button-D50WsiVI.js";import{t as g}from"./ds-date-input-DFYe64nf.js";import{t as _}from"./ds-date-input-B9xKKiA3.js";import{n as ie,t as ae}from"./ds-comment-bubble-BCrgwITF.js";import{i as oe,n as se,t as ce}from"./ds-comment-card-D-qLXXpO.js";import{t as v}from"./ds-drawer-CXyvdVHs.js";import{t as le}from"./ds-drawer-B9CvegMu.js";import{t as ue}from"./ds-tag-filter-p-mJf8Qq.js";import{t as de}from"./ds-tag-filter-i6FgOPP_.js";import{n as y,t as b}from"./ds-tabs-CH58PaE_.js";var x,S,C,w,et,T,E;function D(){return(D=e((()=>{x=`_searchInput_1txu9_1`,S=`_body_1txu9_5`,C=`_emptyState_1txu9_23`,w=`_emptyIcon_1txu9_36`,et=`_filterTagsToolbar_1txu9_40`,T=`_tagFilter_1txu9_45`,E={searchInput:x,body:S,emptyState:C,emptyIcon:w,filterTagsToolbar:et,tagFilter:T}})))()}var O;function k(){return(k=e((()=>{O=e=>{let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r)}})))()}var tt;function A(){return(A=e((()=>{tt=Object.freeze({title:`Filters`,status:`Status`,unresolved:`Unresolved`,resolved:`Resolved`,actionRequired:`Action required`,author:`Author`,noAuthors:`No authors available`,dateRange:`Date range`,date:`Date`,from:`From`,to:`To`,selectStartDate:`Select start date`,selectEndDate:`Select end date`,labels:`Labels`,label:`Label`,noLabels:`No labels available`,clearAll:`Clear all`,apply:`Apply`,close:`Close`,clearAllFilters:`Clear all filters`,removeFilter:`Delete tag`,showMore:`Show more`,showLess:`Show less`,dateRangeValue:(e,t)=>`${e??`...`} to ${t??`...`}`})})))()}var j,nt,rt,it;function M(){return(M=e((()=>{k(),A(),j={authors:[],labels:[],statuses:[]},nt=(e,t,n)=>e.filter(e=>{if(t.statuses.length>0){let r=[];if(e.isResolved?r.push(`resolved`):r.push(`unresolved`),n(e)&&r.push(`action-required`),!t.statuses.some(e=>r.includes(e)))return!1}if(t.authors.length>0&&!t.authors.includes(e.author.id))return!1;if(t.dateFrom){let n=O(t.dateFrom);if(e.createdAt<n)return!1}if(t.dateTo){let n=O(t.dateTo);if(n.setHours(23,59,59,999),e.createdAt>n)return!1}return!(t.labels.length>0&&(!e.labels||!t.labels.some(t=>e.labels?.includes(t))))}),rt=(e,t,n=tt)=>{let r={unresolved:n.unresolved,resolved:n.resolved,"action-required":n.actionRequired},i=[];return e.statuses.forEach(e=>{i.push({id:`status-${e}`,label:`${n.status}: ${r[e]}`,filterId:`statuses`,value:e})}),e.authors.forEach(e=>{let r=t.get(e)||e;i.push({id:`author-${e}`,label:`${n.author}: ${r}`,filterId:`authors`,value:e})}),(e.dateFrom||e.dateTo)&&i.push({id:`date-range`,label:`${n.date}: ${n.dateRangeValue(e.dateFrom,e.dateTo)}`,filterId:`date`,value:`range`}),e.labels.forEach(e=>{i.push({id:`label-${e}`,label:`${n.label}: ${e}`,filterId:`labels`,value:e})}),i},it=(e,t)=>{let n={...e};switch(t.filterId){case`statuses`:n.statuses=n.statuses.filter(e=>e!==t.value);break;case`authors`:n.authors=n.authors.filter(e=>e!==t.value);break;case`labels`:n.labels=n.labels.filter(e=>e!==t.value);break;case`date`:n.dateFrom=void 0,n.dateTo=void 0}return n}})))()}var N,P,F,I,L,at,R,ot,st,z,ct,B,V,lt,H;function U(){return(U=e((()=>{N=`_modal_1ip1h_1`,P=`_header_1ip1h_5`,F=`_headerLeft_1ip1h_12`,I=`_body_1ip1h_18`,L=`_tabs_1ip1h_24`,at=`_tabList_1ip1h_30`,R=`_tabContent_1ip1h_40`,ot=`_badge_1ip1h_52`,st=`_dot_1ip1h_59`,z=`_filterSection_1ip1h_66`,ct=`_dateField_1ip1h_72`,B=`_dateLabel_1ip1h_78`,V=`_emptyMessage_1ip1h_82`,lt=`_footer_1ip1h_86`,H={modal:N,header:P,headerLeft:F,body:I,tabs:L,tabList:at,tabContent:R,badge:ot,dot:st,filterSection:z,dateField:ct,dateLabel:B,emptyMessage:V,footer:lt}})))()}function ut(){return(ut=e((()=>{y()})))()}var dt,en,W,tn;function nn(){return(nn=e((()=>{dt=a(),en=i(),U(),p(),ut(),d(),l(),h(),o(),_(),W=t(),tn=e=>{let t=dt.c(150),{open:n,onOpenChange:r,filters:i,onFiltersChange:a,onApply:o,onClearAll:s,availableAuthors:te,availableLabels:l,locale:d}=e,[p,ne]=en.useState(`statuses`),m;t[0]!==i||t[1]!==a?(m=(e,t)=>{a({...i,statuses:t?[...i.statuses,e]:i.statuses.filter(t=>t!==e)})},t[0]=i,t[1]=a,t[2]=m):m=t[2];let h=m,_;t[3]!==i||t[4]!==a?(_=(e,t)=>{a({...i,authors:t?[...i.authors,e]:i.authors.filter(t=>t!==e)})},t[3]=i,t[4]=a,t[5]=_):_=t[5];let ie=_,ae;t[6]!==i||t[7]!==a?(ae=(e,t)=>{a({...i,labels:t?[...i.labels,e]:i.labels.filter(t=>t!==e)})},t[6]=i,t[7]=a,t[8]=ae):ae=t[8];let oe=ae,se;t[9]!==i||t[10]!==a?(se=e=>{a({...i,dateFrom:e||void 0})},t[9]=i,t[10]=a,t[11]=se):se=t[11];let ce=se,v;t[12]!==i||t[13]!==a?(v=e=>{a({...i,dateTo:e||void 0})},t[12]=i,t[13]=a,t[14]=v):v=t[14];let le=v,ue=+!!i.dateFrom+ +!!i.dateTo,de;t[15]!==i.authors.length||t[16]!==i.labels.length||t[17]!==i.statuses.length||t[18]!==ue?(de={statuses:i.statuses.length,authors:i.authors.length,dateRange:ue,labels:i.labels.length},t[15]=i.authors.length,t[16]=i.labels.length,t[17]=i.statuses.length,t[18]=ue,t[19]=de):de=t[19];let y=de,x,S,C,w,et,T,E,D,O,k,tt,A,j,nt,rt,it,M,N;t[20]===Symbol.for(`react.memo_cache_sentinel`)?(x=W.jsx(ee,{icon:`filter_list`,size:`small`}),t[20]=x):x=t[20],t[21]===d.title?S=t[22]:(S=W.jsxs(`div`,{className:H.headerLeft,children:[x,W.jsx(f.Title,{children:d.title})]}),t[21]=d.title,t[22]=S),t[23]===d.close?C=t[24]:(C=W.jsx(f.CloseTrigger,{locale:{close:d.close}}),t[23]=d.close,t[24]=C),t[25]!==C||t[26]!==S?(w=W.jsxs(f.Header,{className:H.header,children:[S,C]}),t[25]=C,t[26]=S,t[27]=w):w=t[27],t[28]===Symbol.for(`react.memo_cache_sentinel`)?(et=e=>{e&&ne(e)},t[28]=et):et=t[28],t[29]===d.status?T=t[30]:(T=W.jsx(u,{variant:`body-sm-md`,children:d.status}),t[29]=d.status,t[30]=T),t[31]===y.statuses?E=t[32]:(E=y.statuses>0&&W.jsxs(`div`,{className:H.badge,children:[W.jsx(`span`,{className:H.dot}),W.jsx(u,{variant:`body-sm-reg`,children:y.statuses})]}),t[31]=y.statuses,t[32]=E),t[33]!==T||t[34]!==E?(D=W.jsxs(b.Tab,{value:`statuses`,children:[T,E]}),t[33]=T,t[34]=E,t[35]=D):D=t[35],t[36]===d.author?O=t[37]:(O=W.jsx(u,{variant:`body-sm-md`,children:d.author}),t[36]=d.author,t[37]=O),t[38]===y.authors?k=t[39]:(k=y.authors>0&&W.jsxs(`div`,{className:H.badge,children:[W.jsx(`span`,{className:H.dot}),W.jsx(u,{variant:`body-sm-reg`,children:y.authors})]}),t[38]=y.authors,t[39]=k),t[40]!==O||t[41]!==k?(tt=W.jsxs(b.Tab,{value:`authors`,children:[O,k]}),t[40]=O,t[41]=k,t[42]=tt):tt=t[42],t[43]===d.dateRange?A=t[44]:(A=W.jsx(u,{variant:`body-sm-md`,children:d.dateRange}),t[43]=d.dateRange,t[44]=A),t[45]===y.dateRange?j=t[46]:(j=y.dateRange>0&&W.jsxs(`div`,{className:H.badge,children:[W.jsx(`span`,{className:H.dot}),W.jsx(u,{variant:`body-sm-reg`,children:y.dateRange})]}),t[45]=y.dateRange,t[46]=j),t[47]!==A||t[48]!==j?(nt=W.jsxs(b.Tab,{value:`dateRange`,children:[A,j]}),t[47]=A,t[48]=j,t[49]=nt):nt=t[49],t[50]===d.labels?rt=t[51]:(rt=W.jsx(u,{variant:`body-sm-md`,children:d.labels}),t[50]=d.labels,t[51]=rt),t[52]===y.labels?it=t[53]:(it=y.labels>0&&W.jsxs(`div`,{className:H.badge,children:[W.jsx(`span`,{className:H.dot}),W.jsx(u,{variant:`body-sm-reg`,children:y.labels})]}),t[52]=y.labels,t[53]=it),t[54]!==rt||t[55]!==it?(M=W.jsxs(b.Tab,{value:`labels`,children:[rt,it]}),t[54]=rt,t[55]=it,t[56]=M):M=t[56],t[57]!==D||t[58]!==tt||t[59]!==nt||t[60]!==M?(N=W.jsxs(b.List,{className:H.tabList,children:[D,tt,nt,M]}),t[57]=D,t[58]=tt,t[59]=nt,t[60]=M,t[61]=N):N=t[61];let P=d.unresolved,F,I,L;t[62]===i.statuses?F=t[63]:(F=i.statuses.includes(`unresolved`),t[62]=i.statuses,t[63]=F),t[64]===h?I=t[65]:(I=e=>h(`unresolved`,e===!0),t[64]=h,t[65]=I),t[66]!==d.unresolved||t[67]!==F||t[68]!==I?(L=W.jsx(c,{label:P,checked:F,onCheckedChange:I}),t[66]=d.unresolved,t[67]=F,t[68]=I,t[69]=L):L=t[69];let at=d.resolved,R,ot,st;t[70]===i.statuses?R=t[71]:(R=i.statuses.includes(`resolved`),t[70]=i.statuses,t[71]=R),t[72]===h?ot=t[73]:(ot=e=>h(`resolved`,e===!0),t[72]=h,t[73]=ot),t[74]!==d.resolved||t[75]!==R||t[76]!==ot?(st=W.jsx(c,{label:at,checked:R,onCheckedChange:ot}),t[74]=d.resolved,t[75]=R,t[76]=ot,t[77]=st):st=t[77];let z=d.actionRequired,ct,B,V,lt,U,ut,tn,nn,G,rn,an,on,sn,cn,ln,K,q,J,un,Y,X;return t[78]===i.statuses?ct=t[79]:(ct=i.statuses.includes(`action-required`),t[78]=i.statuses,t[79]=ct),t[80]===h?B=t[81]:(B=e=>h(`action-required`,e===!0),t[80]=h,t[81]=B),t[82]!==d.actionRequired||t[83]!==ct||t[84]!==B?(V=W.jsx(c,{label:z,checked:ct,onCheckedChange:B}),t[82]=d.actionRequired,t[83]=ct,t[84]=B,t[85]=V):V=t[85],t[86]!==L||t[87]!==st||t[88]!==V?(lt=W.jsx(b.Content,{value:`statuses`,className:H.tabContent,children:W.jsxs(`div`,{className:H.filterSection,children:[L,st,V]})}),t[86]=L,t[87]=st,t[88]=V,t[89]=lt):lt=t[89],t[90]!==te||t[91]!==i.authors||t[92]!==ie||t[93]!==d.noAuthors?(U=te.length===0?W.jsx(u,{variant:`body-sm-reg`,className:H.emptyMessage,children:d.noAuthors}):te.map(e=>W.jsx(c,{label:e.name,checked:i.authors.includes(e.id),onCheckedChange:t=>ie(e.id,t===!0)},e.id)),t[90]=te,t[91]=i.authors,t[92]=ie,t[93]=d.noAuthors,t[94]=U):U=t[94],t[95]===U?ut=t[96]:(ut=W.jsx(b.Content,{value:`authors`,className:H.tabContent,children:W.jsx(`div`,{className:H.filterSection,children:U})}),t[95]=U,t[96]=ut),t[97]===d.from?tn=t[98]:(tn=W.jsx(u,{variant:`body-sm-md`,className:H.dateLabel,children:d.from}),t[97]=d.from,t[98]=tn),t[99]!==i.dateFrom||t[100]!==i.dateTo||t[101]!==ce||t[102]!==d.selectStartDate?(nn=W.jsx(g,{value:i.dateFrom,onValueChange:ce,max:i.dateTo,placeholder:d.selectStartDate,disablePortal:!0}),t[99]=i.dateFrom,t[100]=i.dateTo,t[101]=ce,t[102]=d.selectStartDate,t[103]=nn):nn=t[103],t[104]!==tn||t[105]!==nn?(G=W.jsxs(`div`,{className:H.dateField,children:[tn,nn]}),t[104]=tn,t[105]=nn,t[106]=G):G=t[106],t[107]===d.to?rn=t[108]:(rn=W.jsx(u,{variant:`body-sm-md`,className:H.dateLabel,children:d.to}),t[107]=d.to,t[108]=rn),t[109]!==i.dateFrom||t[110]!==i.dateTo||t[111]!==le||t[112]!==d.selectEndDate?(an=W.jsx(g,{value:i.dateTo,onValueChange:le,min:i.dateFrom,placeholder:d.selectEndDate,disablePortal:!0}),t[109]=i.dateFrom,t[110]=i.dateTo,t[111]=le,t[112]=d.selectEndDate,t[113]=an):an=t[113],t[114]!==rn||t[115]!==an?(on=W.jsxs(`div`,{className:H.dateField,children:[rn,an]}),t[114]=rn,t[115]=an,t[116]=on):on=t[116],t[117]!==G||t[118]!==on?(sn=W.jsx(b.Content,{value:`dateRange`,className:H.tabContent,children:W.jsxs(`div`,{className:H.filterSection,children:[G,on]})}),t[117]=G,t[118]=on,t[119]=sn):sn=t[119],t[120]!==l||t[121]!==i.labels||t[122]!==oe||t[123]!==d.noLabels?(cn=l.length===0?W.jsx(u,{variant:`body-sm-reg`,className:H.emptyMessage,children:d.noLabels}):l.map(e=>W.jsx(c,{label:e,checked:i.labels.includes(e),onCheckedChange:t=>oe(e,t===!0)},e)),t[120]=l,t[121]=i.labels,t[122]=oe,t[123]=d.noLabels,t[124]=cn):cn=t[124],t[125]===cn?ln=t[126]:(ln=W.jsx(b.Content,{value:`labels`,className:H.tabContent,children:W.jsx(`div`,{className:H.filterSection,children:cn})}),t[125]=cn,t[126]=ln),t[127]!==p||t[128]!==N||t[129]!==lt||t[130]!==ut||t[131]!==sn||t[132]!==ln?(K=W.jsx(f.Body,{className:H.body,children:W.jsxs(b.Root,{value:p,onValueChange:et,orientation:`vertical`,className:H.tabs,children:[N,lt,ut,sn,ln]})}),t[127]=p,t[128]=N,t[129]=lt,t[130]=ut,t[131]=sn,t[132]=ln,t[133]=K):K=t[133],t[134]===Symbol.for(`react.memo_cache_sentinel`)?(q=W.jsx(ee,{icon:`close`,size:`tiny`}),t[134]=q):q=t[134],t[135]!==d.clearAll||t[136]!==s?(J=W.jsxs(re,{design:`v1.2`,variant:`filled`,buttonType:`secondary`,onClick:s,children:[q,d.clearAll]}),t[135]=d.clearAll,t[136]=s,t[137]=J):J=t[137],t[138]!==d.apply||t[139]!==o?(un=W.jsx(f.Actions,{children:W.jsx(re,{design:`v1.2`,variant:`filled`,buttonType:`primary`,onClick:o,children:d.apply})}),t[138]=d.apply,t[139]=o,t[140]=un):un=t[140],t[141]!==J||t[142]!==un?(Y=W.jsxs(f.Footer,{className:H.footer,children:[J,un]}),t[141]=J,t[142]=un,t[143]=Y):Y=t[143],t[144]!==r||t[145]!==n||t[146]!==w||t[147]!==K||t[148]!==Y?(X=W.jsxs(f,{open:n,onOpenChange:r,className:H.modal,children:[w,K,Y]}),t[144]=r,t[145]=n,t[146]=w,t[147]=K,t[148]=Y,t[149]=X):X=t[149],X},tn.__docgenInfo={description:``,methods:[],displayName:`CommentsFilterModal`,props:{open:{required:!0,tsType:{name:`boolean`},description:`Whether the filter modal is visible`},onOpenChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:"Called when the modal should open or close (e.g., backdrop click, close button,\nescape key). Receives the next `open` state."},filters:{required:!0,tsType:{name:`CommentsFilterState`},description:`Current filter state rendered by the modal inputs (controlled)`},onFiltersChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(filters: CommentsFilterState) => void`,signature:{arguments:[{type:{name:`CommentsFilterState`},name:`filters`}],return:{name:`void`}}},description:`Called whenever the user edits a filter input. Receives the next filter state.`},onApply:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the user confirms the current filter state via the Apply button.`},onClearAll:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the user resets all filters via the "Clear all" affordance.`},availableAuthors:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
	/**
	 * Stable author id, used as the filter value.
	 */
	id: string;
	/**
	 * Display name shown in the filter option.
	 */
	name: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:`Stable author id, used as the filter value.`},{key:`name`,value:{name:`string`,required:!0},description:`Display name shown in the filter option.`}]}}],raw:`Array<{
	/**
	 * Stable author id, used as the filter value.
	 */
	id: string;
	/**
	 * Display name shown in the filter option.
	 */
	name: string;
}>`},description:`All authors selectable in the "Authors" filter input. Typically derived from
the visible comment list.`},availableLabels:{required:!0,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`All labels selectable in the "Labels" filter input. Typically derived from
the visible comment list.`},locale:{required:!0,tsType:{name:`Required`,elements:[{name:`CommentsFiltersLocale`}],raw:`Required<CommentsFiltersLocale>`},description:``}}}})))()}function G(){return(G=e((()=>{nn()})))()}function rn(e){let[t,n]=e;return{id:t,name:n}}function an(e){return!e.isResolved}function on(e){return e.isActionRequired||!1}function sn(e){return!e.isResolved}function cn(e){return e.isResolved}var ln,K,q,J,un,Y;function X(){return(X=e((()=>{ln=a(),K=i(),D(),le(),ce(),h(),s(),o(),m(),de(),M(),A(),G(),q=t(),J=(e,t)=>e&&(()=>e(t)),un=Object.freeze({title:e=>`${String(e)} Comments`,close:`Close`,search:`Search`,clearSearch:`Clear search`,filter:`Filter`,showResolved:e=>`Show resolved (${String(e)})`,hideResolved:e=>`Hide resolved (${String(e)})`,noComments:`No comments yet`}),Y=e=>{let t=ln.c(57),n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,ie,ae,se,ce,le,de,y,b,x,S,C,w;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],h=t[14],g=t[15],_=t[16],ie=t[17],ae=t[18],se=t[19],ce=t[20],le=t[21],de=t[22],y=t[23],b=t[24],x=t[25],S=t[26],C=t[27],w=t[28]):({open:se,onOpenChange:m,comments:i,title:C,width:w,overflow:b,actionsVisibility:n,formatTimestamp:a,locale:o,showResolved:x,onShowResolvedChange:_,searchQuery:S,onSearchChange:g,selectedCommentId:de,onCommentClick:c,onResolveComment:h,onUnresolveComment:ae,onEdit:d,onToggleActionRequired:ie,onForward:f,onMarkUnread:p,onCopyLink:l,onDelete:u,noCommentsMessage:s,renderCardActions:ce,className:r,style:y,...le}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o,t[6]=s,t[7]=c,t[8]=l,t[9]=u,t[10]=d,t[11]=f,t[12]=p,t[13]=m,t[14]=h,t[15]=g,t[16]=_,t[17]=ie,t[18]=ae,t[19]=se,t[20]=ce,t[21]=le,t[22]=de,t[23]=y,t[24]=b,t[25]=x,t[26]=S,t[27]=C,t[28]=w);let et=b===void 0?`displayed`:b,T=x!==void 0&&x,D=S===void 0?``:S,O={...un,...o},k={...tt,...o?.filters},[A,M]=K.useState(!1),[N,P]=K.useState(j),[F,I]=K.useState(j),L=K.useRef(null),at=new Map,R=new Set;i.forEach(e=>{at.set(e.author.id,e.author.name),e.labels?.forEach(e=>R.add(e))});let ot=Array.from(at.entries()).map(rn),st=Array.from(R),z=i;if(T||(z=z.filter(an)),z=nt(z,F,on),D){let e=D.toLowerCase();z=z.filter(t=>{let n=t.messages.some(t=>t.content.toLowerCase().includes(e)),r=t.author.name.toLowerCase().includes(e),i=`#${String(t.numericId)}`.includes(e),a=[t.title,t.subtitle].some(t=>t?.toLowerCase().includes(e));return n||r||i||a})}let ct=i.filter(sn).length,B;t[29]===i?B=t[30]:(B=i.filter(cn),t[29]=i,t[30]=B);let V=B.length,lt=V>0&&_,H=rt(F,at,k),U;t[31]!==_||t[32]!==T?(U=()=>{_?.(!T)},t[31]=_,t[32]=T,t[33]=U):U=t[33];let ut=U,dt;t[34]===g?dt=t[35]:(dt=()=>{g?.(``),L.current?.focus()},t[34]=g,t[35]=dt);let en=dt,W;t[36]!==F||t[37]!==M||t[38]!==P?(W=()=>{P(F),M(!0)},t[36]=F,t[37]=M,t[38]=P,t[39]=W):W=t[39];let nn=W,G;t[40]!==N||t[41]!==M?(G=()=>{I(N),M(!1)},t[40]=N,t[41]=M,t[42]=G):G=t[42];let Y=G,X;t[43]!==M||t[44]!==P?(X=()=>{P(j),I(j),M(!1)},t[43]=M,t[44]=P,t[45]=X):X=t[45];let dn=X,er=e=>{let t=H.find(t=>t.id===e.id);if(t){let e=it(F,t);I(e)}},tr,nr;t[46]!==y||t[47]!==w?(tr={width:w,...y},t[46]=y,t[47]=w,t[48]=tr):tr=t[48],t[49]===Symbol.for(`react.memo_cache_sentinel`)?(nr=q.jsx(ee,{icon:`search`,size:`tiny`}),t[49]=nr):nr=t[49];let Z=D&&g&&q.jsx(te,{variant:`tertiary`,size:`tiny`,icon:`close`,"aria-label":O.clearSearch,onClick:en}),Q,$;t[50]===Z?Q=t[51]:(Q={startAdornment:nr,endAdornment:Z},t[50]=Z,t[51]=Q),t[52]===Symbol.for(`react.memo_cache_sentinel`)?($=q.jsx(ee,{icon:`filter_list`,size:`tiny`}),t[52]=$):$=t[52];let rr=v,ir=E,ar=z.length===0?q.jsx(`div`,{className:E.emptyState,children:s||q.jsxs(q.Fragment,{children:[q.jsx(ee,{icon:`chat_bubble_outline`,size:`large`,className:E.emptyIcon}),q.jsx(`span`,{children:O.noComments})]})}):z.map(e=>q.jsx(oe,{comment:e,overflow:et,actionsVisibility:n,formatTimestamp:a,locale:o?.card,slots:{actions:ce?.(e)},selected:e.id===de,onClick:()=>c?.(e),onResolve:J(h,e.id),onUnresolve:J(ae,e.id),onEdit:J(d,e.id),onToggleActionRequired:J(ie,e.id),onForward:J(f,e.id),onMarkUnread:J(p,e.id),onCopyLink:J(l,e.id),onDelete:J(u,e.id)},e.id)),or;return t[53]!==rr.Body||t[54]!==ir.body||t[55]!==ar?(or=q.jsx(rr.Body,{className:ir.body,children:ar}),t[53]=rr.Body,t[54]=ir.body,t[55]=ar,t[56]=or):or=t[56],q.jsxs(q.Fragment,{children:[q.jsxs(v,{...le,open:se,onOpenChange:m,position:`start`,columns:4,className:r,style:tr,children:[q.jsxs(v.Header,{children:[q.jsx(v.Title,{children:C??O.title(ct)}),q.jsx(v.CloseTrigger,{locale:{close:O.close}})]}),q.jsxs(v.Toolbar,{children:[q.jsx(ne,{ref:L,placeholder:O.search,value:D,onValueChange:g,className:E.searchInput,slots:Q}),q.jsx(re,{design:`v1.2`,buttonType:`tertiary`,size:`small`,"aria-label":O.filter,onClick:nn,children:$})]}),lt&&q.jsx(v.Toolbar,{children:q.jsx(re,{design:`v1.2`,buttonType:`tertiary`,size:`small`,onClick:ut,children:T?O.hideResolved(V):O.showResolved(V)})}),H.length>0&&q.jsx(v.Toolbar,{className:E.filterTagsToolbar,children:q.jsx(ue,{items:H.map(e=>({...e,slotProps:{tag:{locale:{deleteAriaLabel:k.removeFilter}}}})),locale:{clearButton:k.clearAllFilters,showMore:k.showMore,showLess:k.showLess},onClearAll:dn,onItemDelete:er,className:E.tagFilter})}),or]}),q.jsx(tn,{open:A,onOpenChange:M,filters:N,onFiltersChange:P,onApply:Y,onClearAll:dn,availableAuthors:ot,availableLabels:st,locale:k})]})},Y.displayName=`DsCommentsDrawer`,Y.__docgenInfo={description:``,methods:[],displayName:`DsCommentsDrawer`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLDivElement`}],raw:`Ref<HTMLDivElement>`},description:`Ref forwarded to the drawer root element`},open:{required:!0,tsType:{name:`boolean`},description:`Whether the drawer is visible`},onOpenChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:"Called when the drawer should open or close (e.g., backdrop click, close button,\nescape key). Receives the next `open` state."},comments:{required:!0,tsType:{name:`Array`,elements:[{name:`CommentData`}],raw:`CommentData[]`},description:`List of comment threads to render in the drawer`},title:{required:!1,tsType:{name:`ReactNode`},description:`Replaces the default title, which counts the unresolved comments.`},width:{required:!1,tsType:{name:`CSSProperties['width']`,raw:`CSSProperties['width']`},description:"Drawer width, in pixels or any CSS width. Use `100%` to fill the container.\nSpans 4 grid columns when omitted."},overflow:{required:!1,tsType:{name:`DsCommentCardProps['overflow']`,raw:`DsCommentCardProps['overflow']`},description:`Whether cards show the full first message or cut it off after a few lines.
@default 'displayed'`,defaultValue:{value:`'displayed'`,computed:!1}},actionsVisibility:{required:!1,tsType:{name:`DsCommentCardProps['actionsVisibility']`,raw:`DsCommentCardProps['actionsVisibility']`},description:"When the card actions are visible. `hover` also shows them on keyboard focus; use `always`\nfor touch users.\n@default 'hover'"},formatTimestamp:{required:!1,tsType:{name:`DsCommentCardProps['formatTimestamp']`,raw:`DsCommentCardProps['formatTimestamp']`},description:`Formats card times. Defaults to English relative time, e.g. "2h ago".`},locale:{required:!1,tsType:{name:`DsCommentsDrawerLocale`},description:``},showResolved:{required:!1,tsType:{name:`boolean`},description:`Whether resolved comments are currently included in the visible list.
@default false`,defaultValue:{value:`false`,computed:!1}},onShowResolvedChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(show: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`show`}],return:{name:`void`}}},description:`Called when the "show resolved" toggle changes. Receives the new boolean value.
The toggle renders only when passed.`},searchQuery:{required:!1,tsType:{name:`string`},description:`Current value of the search input (controlled)`,defaultValue:{value:`''`,computed:!1}},onSearchChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(query: string) => void`,signature:{arguments:[{type:{name:`string`},name:`query`}],return:{name:`void`}}},description:`Called when the search query changes. Receives the new query string.`},selectedCommentId:{required:!1,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:`Id of the comment rendered as selected, e.g. the thread open in a bubble.`},onCommentClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(comment: CommentData) => void`,signature:{arguments:[{type:{name:`CommentData`},name:`comment`}],return:{name:`void`}}},description:`Called when a comment card is clicked. Receives the full comment so consumers
can open the thread in a bubble or scroll to its anchor.`},onResolveComment:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(...args: Args) => unknown`,signature:{arguments:[{type:{name:`tuple`,raw:`[commentId: string]`,elements:[{name:`unknown`}]},name:`args`,rest:!0}],return:{name:`unknown`}}},description:`Called when a comment is resolved with its card resolve button. Receives the comment id.
Return a promise to show the button as pending until it settles.
For a resolved comment without \`onUnresolveComment\`, the button calls this instead.`},onUnresolveComment:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(...args: Args) => unknown`,signature:{arguments:[{type:{name:`tuple`,raw:`[commentId: string]`,elements:[{name:`unknown`}]},name:`args`,rest:!0}],return:{name:`unknown`}}},description:`Called when a resolved comment is unresolved with its card resolve button. Receives the
comment id. Return a promise to show the button as pending until it settles.`},onEdit:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(commentId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`commentId`}],return:{name:`void`}}},description:`Called when Edit is picked from a card overflow menu. Receives the comment id.
The item renders only when passed.`},onToggleActionRequired:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(commentId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`commentId`}],return:{name:`void`}}},description:`Called when a comment's action-required flag is toggled from its card overflow
menu. Receives the comment id.
The item renders only when passed.`},onForward:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(commentId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`commentId`}],return:{name:`void`}}},description:`Called when a comment is forwarded from its card overflow menu. Receives the
comment id.
The item renders only when passed.`},onMarkUnread:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(commentId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`commentId`}],return:{name:`void`}}},description:`Called when a comment is marked as unread from its card overflow menu. Receives
the comment id.
The item renders only when passed.`},onCopyLink:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(commentId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`commentId`}],return:{name:`void`}}},description:`Called when a link to the comment is copied from its card overflow menu.
Receives the comment id.
The item renders only when passed.`},onDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(commentId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`commentId`}],return:{name:`void`}}},description:`Called when a comment is deleted from its card overflow menu. Receives the
comment id.
The item renders only when passed.`},noCommentsMessage:{required:!1,tsType:{name:`ReactNode`},description:`Custom empty-state content shown when the comments list is empty after
applying filters and search. Defaults to a built-in placeholder when omitted.`},renderCardActions:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(comment: CommentData) => ReactNode`,signature:{arguments:[{type:{name:`CommentData`},name:`comment`}],return:{name:`ReactNode`}}},description:"Renders extra actions on a card, before the built-in ones. Clicking them does not call\n`onCommentClick`."},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class name applied to the drawer root`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Inline styles applied to the drawer root`}}}})))()}function dn(){return(dn=e((()=>{X()})))()}var er,tr;function nr(){return(nr=e((()=>{er=`_bubble_v06ki_1`,tr={bubble:er}})))()}var Z,Q,$,rr,ir,ar,or,sr,cr,lr,ur,dr,ei,ti,ni;function ri(){return(ri=e((()=>{r(),Z=i(),dn(),nr(),s(),ae(),ce(),Q=t(),n(),{fn:$}=__STORYBOOK_MODULE_TEST__,rr={id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},ir={id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},ar={id:`user-3`,name:`Jane S.`,avatarSrc:`https://i.pravatar.cc/40?img=3`},or=()=>[{id:`comment-1`,numericId:63,author:rr,createdAt:new Date(`2026-02-08T10:00:00Z`),isResolved:!1,labels:[`Bug`,`High Priority`],messages:[{id:`msg-1`,author:rr,content:`We need to review the resource allocation for this project before the next sprint.`,createdAt:new Date(`2026-02-08T10:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:ir,content:`Thanks for the feedback!`,createdAt:new Date(`2026-02-08T12:00:00Z`)}]},{id:`comment-2`,numericId:64,author:ir,createdAt:new Date(`2026-02-07T10:00:00Z`),isResolved:!1,labels:[`Feature Request`],messages:[{id:`msg-3`,author:ir,content:`Could we add a dark mode feature to improve usability in low-light environments?`,createdAt:new Date(`2026-02-07T10:00:00Z`),isInitialMessage:!0}]},{id:`comment-3`,numericId:65,author:ar,createdAt:new Date(`2026-02-06T10:00:00Z`),isResolved:!0,labels:[`Documentation`],messages:[{id:`msg-4`,author:ar,content:`The API documentation has been updated to reflect the new authentication flow.`,createdAt:new Date(`2026-02-06T10:00:00Z`),isInitialMessage:!0}]}],sr={title:`Components/Comments/CommentsDrawer`,component:Y,parameters:{layout:`fullscreen`,docs:{source:{type:`dynamic`},story:{height:`600px`}}},argTypes:{open:{control:`boolean`},showResolved:{control:`boolean`},searchQuery:{control:`text`},actionsVisibility:{control:`select`,options:se},comments:{table:{disable:!0}},className:{table:{disable:!0}},style:{table:{disable:!0}}},args:{onOpenChange:$(),onSearchChange:$(),onShowResolvedChange:$(),onCommentClick:$(),onResolveComment:$(),onUnresolveComment:$(),onEdit:$(),onDelete:$()}},cr={args:{open:!0,comments:[{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-08T10:00:00Z`),isResolved:!1,labels:[`Bug`,`High Priority`],messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project before the next sprint.`,createdAt:new Date(`2026-02-08T10:00:00Z`),isInitialMessage:!0}]},{id:`comment-2`,numericId:64,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},createdAt:new Date(`2026-02-07T10:00:00Z`),isResolved:!1,labels:[`Feature Request`],messages:[{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`Could we add a dark mode feature to improve usability in low-light environments?`,createdAt:new Date(`2026-02-07T10:00:00Z`),isInitialMessage:!0}]}]}},lr={args:{open:!0,comments:[]}},ur={args:{open:!0,comments:[],noCommentsMessage:`Nothing to see here!`}},dr={parameters:{docs:{source:{type:`code`}}},args:{open:!0},render:e=>Q.jsx(Y,{actionsVisibility:`always`,...e,title:`Notes (1)`,width:`100%`,overflow:`hidden`,renderCardActions:()=>Q.jsx(te,{variant:`tertiary`,size:`tiny`,icon:`keep`,"aria-label":`Pin comment`}),comments:[{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,title:`Core router replacement`,subtitle:`Migration workflow, step 4`,messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`That makes sense. I can help coordinate with the team.`,createdAt:new Date(`2026-02-09T11:00:00Z`)}]}]})},ei={parameters:{docs:{source:{type:`code`}}},args:{open:!0},render:e=>Q.jsx(Y,{...e,formatTimestamp:e=>e.toLocaleDateString(`de-DE`),locale:{title:e=>`${String(e)} Kommentare`,search:`Suchen`,filter:`Filtern`,card:{replyCount:e=>e===1?`1 Antwort`:`${String(e)} Antworten`},filters:{title:`Filter`,author:`Autor`,apply:`Anwenden`,clearAll:`Alle löschen`}},comments:[{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`That makes sense. I can help coordinate with the team.`,createdAt:new Date(`2026-02-09T11:00:00Z`)}]}]})},ti={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=Z.useState(!1),[n,r]=Z.useState(``),[i,a]=Z.useState(!1),[ee,o]=Z.useState(or()),[s,c]=Z.useState(null),[l,u]=Z.useState(null),[d,f]=Z.useState(``),p=ee.find(e=>e.id===s),ne=(e,t=null)=>{c(e),u(t),f(``)},m=(e,t)=>{o(n=>n.map(n=>({...n,messages:n.messages.map(n=>n.id===e?{...n,content:t}:n)})))},re=(e,t)=>{let n={id:`msg-${String(Date.now())}`,author:rr,content:t,createdAt:new Date};o(t=>t.map(t=>t.id===e?{...t,messages:[...t.messages,n]}:t)),f(``)},h=(e,t)=>{o(n=>n.map(n=>n.id===e?{...n,isResolved:t}:n))};return Q.jsxs(Q.Fragment,{children:[Q.jsx(te,{onClick:()=>t(!0),children:`Open comments drawer`}),Q.jsx(Y,{open:e,onOpenChange:t,comments:ee,searchQuery:n,onSearchChange:r,showResolved:i,onShowResolvedChange:a,selectedCommentId:s,onCommentClick:e=>ne(e.id),onResolveComment:e=>h(e,!0),onUnresolveComment:e=>h(e,!1),onEdit:e=>ne(e,ee.find(t=>t.id===e)?.messages[0]?.id),onToggleActionRequired:e=>{o(t=>t.map(t=>t.id===e?{...t,isActionRequired:!t.isActionRequired}:t))},onForward:$().mockName(`onForward`),onMarkUnread:$().mockName(`onMarkUnread`),onCopyLink:$().mockName(`onCopyLink`),onDelete:e=>{o(t=>t.filter(t=>t.id!==e))}}),e&&p&&Q.jsx(ie,{className:tr.bubble,comment:p,currentUser:rr,actionRequired:p.isActionRequired,value:d,onValueChange:f,onSend:e=>re(p.id,e),canModifyMessage:()=>!0,maxHeight:480,editingMessageId:l,onEditingMessageIdChange:u,onEditMessage:m,onResolve:()=>h(p.id,!0),onUnresolve:()=>h(p.id,!1),onClose:()=>c(null)})]})}},ni=[`Default`,`Empty`,`CustomEmptyMessage`,`Customized`,`Localized`,`Interactive`],cr.parameters={...cr.parameters,docs:{...cr.parameters?.docs,source:{originalSource:`{
	args: {
		open: true,
		comments: [
			{
				id: 'comment-1',
				numericId: 63,
				author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
				createdAt: new Date('2026-02-08T10:00:00Z'),
				isResolved: false,
				labels: ['Bug', 'High Priority'],
				messages: [
					{
						id: 'msg-1',
						author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
						content: 'We need to review the resource allocation for this project before the next sprint.',
						createdAt: new Date('2026-02-08T10:00:00Z'),
						isInitialMessage: true,
					},
				],
			},
			{
				id: 'comment-2',
				numericId: 64,
				author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
				createdAt: new Date('2026-02-07T10:00:00Z'),
				isResolved: false,
				labels: ['Feature Request'],
				messages: [
					{
						id: 'msg-2',
						author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
						content: 'Could we add a dark mode feature to improve usability in low-light environments?',
						createdAt: new Date('2026-02-07T10:00:00Z'),
						isInitialMessage: true,
					},
				],
			},
		],
	},
}`,...cr.parameters?.docs?.source},description:{story:"Open drawer listing comment cards. The header shows the count of currently visible\n(unresolved) comments. Drive `searchQuery` and `showResolved` as controlled props.",...cr.parameters?.docs?.description}}},lr.parameters={...lr.parameters,docs:{...lr.parameters?.docs,source:{originalSource:`{
	args: {
		open: true,
		comments: [],
	},
}`,...lr.parameters?.docs?.source},description:{story:`Empty state shown when there are no comments to display.`,...lr.parameters?.docs?.description}}},ur.parameters={...ur.parameters,docs:{...ur.parameters?.docs,source:{originalSource:`{
	args: {
		open: true,
		comments: [],
		noCommentsMessage: 'Nothing to see here!',
	},
}`,...ur.parameters?.docs?.source},description:{story:"Replace the built-in empty state with your own copy via `noCommentsMessage`.",...ur.parameters?.docs?.description}}},dr.parameters={...dr.parameters,docs:{...dr.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	args: {
		open: true,
	},
	render: (args) => (
		<DsCommentsDrawer
			actionsVisibility="always"
			{...args}
			title="Notes (1)"
			width="100%"
			overflow="hidden"
			renderCardActions={() => (
				<DsButtonV3 variant="tertiary" size="tiny" icon="keep" aria-label="Pin comment" />
			)}
			comments={[
				{
					id: 'comment-1',
					numericId: 63,
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					createdAt: new Date('2026-02-09T09:00:00Z'),
					isResolved: false,
					title: 'Core router replacement',
					subtitle: 'Migration workflow, step 4',
					messages: [
						{
							id: 'msg-1',
							author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
							content: 'We need to review the resource allocation for this project.',
							createdAt: new Date('2026-02-09T09:00:00Z'),
							isInitialMessage: true,
						},
						{
							id: 'msg-2',
							author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
							content: 'That makes sense. I can help coordinate with the team.',
							createdAt: new Date('2026-02-09T11:00:00Z'),
						},
					],
				},
			]}
		/>
	),
}`,...dr.parameters?.docs?.source},description:{story:'Fill a narrow container with `width="100%"`, shorten messages with `overflow="hidden"`, and add\nyour own card actions with `renderCardActions`.',...dr.parameters?.docs?.description}}},ei.parameters={...ei.parameters,docs:{...ei.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	args: {
		open: true,
	},
	render: (args) => (
		<DsCommentsDrawer
			{...args}
			formatTimestamp={(date) => date.toLocaleDateString('de-DE')}
			locale={{
				title: (count) => \`\${String(count)} Kommentare\`,
				search: 'Suchen',
				filter: 'Filtern',
				card: { replyCount: (count) => (count === 1 ? '1 Antwort' : \`\${String(count)} Antworten\`) },
				filters: {
					title: 'Filter',
					author: 'Autor',
					apply: 'Anwenden',
					clearAll: 'Alle löschen',
				},
			}}
			comments={[
				{
					id: 'comment-1',
					numericId: 63,
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					createdAt: new Date('2026-02-09T09:00:00Z'),
					isResolved: false,
					messages: [
						{
							id: 'msg-1',
							author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
							content: 'We need to review the resource allocation for this project.',
							createdAt: new Date('2026-02-09T09:00:00Z'),
							isInitialMessage: true,
						},
						{
							id: 'msg-2',
							author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
							content: 'That makes sense. I can help coordinate with the team.',
							createdAt: new Date('2026-02-09T11:00:00Z'),
						},
					],
				},
			]}
		/>
	),
}`,...ei.parameters?.docs?.source},description:{story:"Translate the drawer with `locale`, its cards with `locale.card` and the filters dialog with\n`locale.filters`.",...ei.parameters?.docs?.description}}},ti.parameters={...ti.parameters,docs:{...ti.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function InteractiveStory() {
		const [open, setOpen] = useState(false);
		const [searchQuery, setSearchQuery] = useState('');
		const [showResolved, setShowResolved] = useState(false);
		const [comments, setComments] = useState(createSampleComments());

		const [selectedCommentId, setSelectedCommentId] = useState<string | null>(null);

		const [editingMessageId, setEditingMessageId] = useState<string | null>(null);

		const [reply, setReply] = useState('');

		const selectedComment = comments.find((comment) => comment.id === selectedCommentId);

		const openComment = (commentId: string, messageId: string | null = null) => {
			setSelectedCommentId(commentId);
			setEditingMessageId(messageId);
			setReply('');
		};

		const saveMessage = (messageId: string, content: string) => {
			setComments((prev) =>
				prev.map((comment) => ({
					...comment,
					messages: comment.messages.map((message) =>
						message.id === messageId ? { ...message, content } : message,
					),
				})),
			);
		};

		const sendReply = (commentId: string, content: string) => {
			const message = {
				id: \`msg-\${String(Date.now())}\`,
				author: karen,
				content,
				createdAt: new Date(),
			};

			setComments((prev) =>
				prev.map((c) => (c.id === commentId ? { ...c, messages: [...c.messages, message] } : c)),
			);
			setReply('');
		};

		const setResolved = (commentId: string, isResolved: boolean) => {
			setComments((prev) => prev.map((c) => (c.id === commentId ? { ...c, isResolved } : c)));
		};

		const toggleActionRequired = (commentId: string) => {
			setComments((prev) =>
				prev.map((c) => (c.id === commentId ? { ...c, isActionRequired: !c.isActionRequired } : c)),
			);
		};

		const deleteComment = (commentId: string) => {
			setComments((prev) => prev.filter((c) => c.id !== commentId));
		};

		return (
			<>
				<DsButtonV3 onClick={() => setOpen(true)}>Open comments drawer</DsButtonV3>
				<DsCommentsDrawer
					open={open}
					onOpenChange={setOpen}
					comments={comments}
					searchQuery={searchQuery}
					onSearchChange={setSearchQuery}
					showResolved={showResolved}
					onShowResolvedChange={setShowResolved}
					selectedCommentId={selectedCommentId}
					onCommentClick={(comment) => openComment(comment.id)}
					onResolveComment={(commentId) => setResolved(commentId, true)}
					onUnresolveComment={(commentId) => setResolved(commentId, false)}
					onEdit={(commentId) =>
						openComment(commentId, comments.find((comment) => comment.id === commentId)?.messages[0]?.id)
					}
					onToggleActionRequired={toggleActionRequired}
					onForward={fn().mockName('onForward')}
					onMarkUnread={fn().mockName('onMarkUnread')}
					onCopyLink={fn().mockName('onCopyLink')}
					onDelete={deleteComment}
				/>
				{open && selectedComment && (
					<DsCommentBubble
						className={styles.bubble}
						comment={selectedComment}
						currentUser={karen}
						actionRequired={selectedComment.isActionRequired}
						value={reply}
						onValueChange={setReply}
						onSend={(content) => sendReply(selectedComment.id, content)}
						canModifyMessage={() => true}
						maxHeight={480}
						editingMessageId={editingMessageId}
						onEditingMessageIdChange={setEditingMessageId}
						onEditMessage={saveMessage}
						onResolve={() => setResolved(selectedComment.id, true)}
						onUnresolve={() => setResolved(selectedComment.id, false)}
						onClose={() => setSelectedCommentId(null)}
					/>
				)}
			</>
		);
	},
}`,...ti.parameters?.docs?.source},description:{story:`Fully controlled drawer opened from a trigger button, with live search, selection,
resolve and unresolve, action-required, delete, and show-resolved state. A clicked comment opens
in a bubble with a reply field, and Edit opens the editor of its first message.`,...ti.parameters?.docs?.description}}}})))()}ri();export{ur as CustomEmptyMessage,dr as Customized,cr as Default,lr as Empty,ti as Interactive,ei as Localized,ni as __namedExportsOrder,sr as default};