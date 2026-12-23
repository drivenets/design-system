import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xfREmob8.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a}from"./classnames-D2X9qOfg.js";import{n as ee,t as o}from"./ds-icon-D0Z3sbNl.js";import{n as s,t as te}from"./ds-button-v3-CbC7GlDp.js";import{n as ne,t as re}from"./ds-checkbox-BG5wQATu.js";import{n as c,t as l}from"./ds-typography-Co5PAjoh.js";import{t as u}from"./ds-modal-DMDOcbjP.js";import{t as d}from"./ds-modal-C_X2weCE.js";import{r as ie}from"./ds-text-input.types-DFk0UzqT.js";import{t as f}from"./ds-text-input-CMlOmdn1.js";import{n as ae,t as p}from"./ds-button-DshH-td5.js";import{t as oe}from"./ds-date-input-DJ6DBdmZ.js";import{t as se}from"./ds-date-input-RRZ7OWcv.js";import{n as ce,t as le}from"./ds-comment-bubble-SGJ0Fpet.js";import{i as ue,n as de,t as et}from"./ds-comment-card-BrjhKBh6.js";import{t as m}from"./ds-drawer-DymWZcyX.js";import{t as tt}from"./ds-drawer-B1or5JO2.js";import{t as nt}from"./ds-tag-filter-5fwUmnmj.js";import{t as rt}from"./ds-tag-filter-C3p6QYh7.js";import{n as h,t as g}from"./ds-tabs-bViwNOei.js";var it,_,v,y,b,x,S;function C(){return(C=e((()=>{it=`_searchInput_1txu9_1`,_=`_body_1txu9_5`,v=`_emptyState_1txu9_23`,y=`_emptyIcon_1txu9_36`,b=`_filterTagsToolbar_1txu9_40`,x=`_tagFilter_1txu9_45`,S={searchInput:it,body:_,emptyState:v,emptyIcon:y,filterTagsToolbar:b,tagFilter:x}})))()}var w;function at(){return(at=e((()=>{w=e=>{let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r)}})))()}var ot;function T(){return(T=e((()=>{ot=Object.freeze({title:`Filters`,status:`Status`,unresolved:`Unresolved`,resolved:`Resolved`,actionRequired:`Action required`,author:`Author`,noAuthors:`No authors available`,dateRange:`Date range`,date:`Date`,from:`From`,to:`To`,selectStartDate:`Select start date`,selectEndDate:`Select end date`,labels:`Labels`,label:`Label`,noLabels:`No labels available`,clearAll:`Clear all`,apply:`Apply`,close:`Close`,clearAllFilters:`Clear all filters`,removeFilter:`Delete tag`,showMore:`Show more`,showLess:`Show less`,dateRangeValue:(e,t)=>`${e??`...`} to ${t??`...`}`})})))()}var E,st,ct,lt;function D(){return(D=e((()=>{at(),T(),E={authors:[],labels:[],statuses:[]},st=(e,t,n)=>e.filter(e=>{if(t.statuses.length>0){let r=[];if(e.isResolved?r.push(`resolved`):r.push(`unresolved`),n(e)&&r.push(`action-required`),!t.statuses.some(e=>r.includes(e)))return!1}if(t.authors.length>0&&!t.authors.includes(e.author.id))return!1;if(t.dateFrom){let n=w(t.dateFrom);if(e.createdAt<n)return!1}if(t.dateTo){let n=w(t.dateTo);if(n.setHours(23,59,59,999),e.createdAt>n)return!1}return!(t.labels.length>0&&(!e.labels||!t.labels.some(t=>e.labels?.includes(t))))}),ct=(e,t,n=ot)=>{let r={unresolved:n.unresolved,resolved:n.resolved,"action-required":n.actionRequired},i=[];return e.statuses.forEach(e=>{i.push({id:`status-${e}`,label:`${n.status}: ${r[e]}`,filterId:`statuses`,value:e})}),e.authors.forEach(e=>{let r=t.get(e)||e;i.push({id:`author-${e}`,label:`${n.author}: ${r}`,filterId:`authors`,value:e})}),(e.dateFrom||e.dateTo)&&i.push({id:`date-range`,label:`${n.date}: ${n.dateRangeValue(e.dateFrom,e.dateTo)}`,filterId:`date`,value:`range`}),e.labels.forEach(e=>{i.push({id:`label-${e}`,label:`${n.label}: ${e}`,filterId:`labels`,value:e})}),i},lt=(e,t)=>{let n={...e};switch(t.filterId){case`statuses`:n.statuses=n.statuses.filter(e=>e!==t.value);break;case`authors`:n.authors=n.authors.filter(e=>e!==t.value);break;case`labels`:n.labels=n.labels.filter(e=>e!==t.value);break;case`date`:n.dateFrom=void 0,n.dateTo=void 0}return n}})))()}var O,k,A,j,M,ut,N,P,F,dt,I,L,R,z,B;function V(){return(V=e((()=>{O=`_modal_1ip1h_1`,k=`_header_1ip1h_5`,A=`_headerLeft_1ip1h_12`,j=`_body_1ip1h_18`,M=`_tabs_1ip1h_24`,ut=`_tabList_1ip1h_30`,N=`_tabContent_1ip1h_40`,P=`_badge_1ip1h_52`,F=`_dot_1ip1h_59`,dt=`_filterSection_1ip1h_66`,I=`_dateField_1ip1h_72`,L=`_dateLabel_1ip1h_78`,R=`_emptyMessage_1ip1h_82`,z=`_footer_1ip1h_86`,B={modal:O,header:k,headerLeft:A,body:j,tabs:M,tabList:ut,tabContent:N,badge:P,dot:F,filterSection:dt,dateField:I,dateLabel:L,emptyMessage:R,footer:z}})))()}function H(){return(H=e((()=>{h()})))()}var en,tn,U,W;function G(){return(G=e((()=>{en=a(),tn=i(),V(),d(),H(),l(),re(),p(),o(),se(),U=t(),W=e=>{let t=en.c(150),{open:n,onOpenChange:r,filters:i,onFiltersChange:a,onApply:o,onClearAll:s,availableAuthors:te,availableLabels:re,locale:l}=e,[d,ie]=tn.useState(`statuses`),f;t[0]!==i||t[1]!==a?(f=(e,t)=>{a({...i,statuses:t?[...i.statuses,e]:i.statuses.filter(t=>t!==e)})},t[0]=i,t[1]=a,t[2]=f):f=t[2];let p=f,se;t[3]!==i||t[4]!==a?(se=(e,t)=>{a({...i,authors:t?[...i.authors,e]:i.authors.filter(t=>t!==e)})},t[3]=i,t[4]=a,t[5]=se):se=t[5];let ce=se,le;t[6]!==i||t[7]!==a?(le=(e,t)=>{a({...i,labels:t?[...i.labels,e]:i.labels.filter(t=>t!==e)})},t[6]=i,t[7]=a,t[8]=le):le=t[8];let ue=le,de;t[9]!==i||t[10]!==a?(de=e=>{a({...i,dateFrom:e||void 0})},t[9]=i,t[10]=a,t[11]=de):de=t[11];let et=de,m;t[12]!==i||t[13]!==a?(m=e=>{a({...i,dateTo:e||void 0})},t[12]=i,t[13]=a,t[14]=m):m=t[14];let tt=m,nt=+!!i.dateFrom+ +!!i.dateTo,rt;t[15]!==i.authors.length||t[16]!==i.labels.length||t[17]!==i.statuses.length||t[18]!==nt?(rt={statuses:i.statuses.length,authors:i.authors.length,dateRange:nt,labels:i.labels.length},t[15]=i.authors.length,t[16]=i.labels.length,t[17]=i.statuses.length,t[18]=nt,t[19]=rt):rt=t[19];let h=rt,it,_,v,y,b,x,S,C,w,at,ot,T,E,st,ct,lt,D,O;t[20]===Symbol.for(`react.memo_cache_sentinel`)?(it=U.jsx(ee,{icon:`filter_list`,size:`small`}),t[20]=it):it=t[20],t[21]===l.title?_=t[22]:(_=U.jsxs(`div`,{className:B.headerLeft,children:[it,U.jsx(u.Title,{children:l.title})]}),t[21]=l.title,t[22]=_),t[23]===l.close?v=t[24]:(v=U.jsx(u.CloseTrigger,{locale:{close:l.close}}),t[23]=l.close,t[24]=v),t[25]!==v||t[26]!==_?(y=U.jsxs(u.Header,{className:B.header,children:[_,v]}),t[25]=v,t[26]=_,t[27]=y):y=t[27],t[28]===Symbol.for(`react.memo_cache_sentinel`)?(b=e=>{e&&ie(e)},t[28]=b):b=t[28],t[29]===l.status?x=t[30]:(x=U.jsx(c,{variant:`body-sm-md`,children:l.status}),t[29]=l.status,t[30]=x),t[31]===h.statuses?S=t[32]:(S=h.statuses>0&&U.jsxs(`div`,{className:B.badge,children:[U.jsx(`span`,{className:B.dot}),U.jsx(c,{variant:`body-sm-reg`,children:h.statuses})]}),t[31]=h.statuses,t[32]=S),t[33]!==x||t[34]!==S?(C=U.jsxs(g.Tab,{value:`statuses`,children:[x,S]}),t[33]=x,t[34]=S,t[35]=C):C=t[35],t[36]===l.author?w=t[37]:(w=U.jsx(c,{variant:`body-sm-md`,children:l.author}),t[36]=l.author,t[37]=w),t[38]===h.authors?at=t[39]:(at=h.authors>0&&U.jsxs(`div`,{className:B.badge,children:[U.jsx(`span`,{className:B.dot}),U.jsx(c,{variant:`body-sm-reg`,children:h.authors})]}),t[38]=h.authors,t[39]=at),t[40]!==w||t[41]!==at?(ot=U.jsxs(g.Tab,{value:`authors`,children:[w,at]}),t[40]=w,t[41]=at,t[42]=ot):ot=t[42],t[43]===l.dateRange?T=t[44]:(T=U.jsx(c,{variant:`body-sm-md`,children:l.dateRange}),t[43]=l.dateRange,t[44]=T),t[45]===h.dateRange?E=t[46]:(E=h.dateRange>0&&U.jsxs(`div`,{className:B.badge,children:[U.jsx(`span`,{className:B.dot}),U.jsx(c,{variant:`body-sm-reg`,children:h.dateRange})]}),t[45]=h.dateRange,t[46]=E),t[47]!==T||t[48]!==E?(st=U.jsxs(g.Tab,{value:`dateRange`,children:[T,E]}),t[47]=T,t[48]=E,t[49]=st):st=t[49],t[50]===l.labels?ct=t[51]:(ct=U.jsx(c,{variant:`body-sm-md`,children:l.labels}),t[50]=l.labels,t[51]=ct),t[52]===h.labels?lt=t[53]:(lt=h.labels>0&&U.jsxs(`div`,{className:B.badge,children:[U.jsx(`span`,{className:B.dot}),U.jsx(c,{variant:`body-sm-reg`,children:h.labels})]}),t[52]=h.labels,t[53]=lt),t[54]!==ct||t[55]!==lt?(D=U.jsxs(g.Tab,{value:`labels`,children:[ct,lt]}),t[54]=ct,t[55]=lt,t[56]=D):D=t[56],t[57]!==C||t[58]!==ot||t[59]!==st||t[60]!==D?(O=U.jsxs(g.List,{className:B.tabList,children:[C,ot,st,D]}),t[57]=C,t[58]=ot,t[59]=st,t[60]=D,t[61]=O):O=t[61];let k=l.unresolved,A,j,M;t[62]===i.statuses?A=t[63]:(A=i.statuses.includes(`unresolved`),t[62]=i.statuses,t[63]=A),t[64]===p?j=t[65]:(j=e=>p(`unresolved`,e===!0),t[64]=p,t[65]=j),t[66]!==l.unresolved||t[67]!==A||t[68]!==j?(M=U.jsx(ne,{label:k,checked:A,onCheckedChange:j}),t[66]=l.unresolved,t[67]=A,t[68]=j,t[69]=M):M=t[69];let ut=l.resolved,N,P,F;t[70]===i.statuses?N=t[71]:(N=i.statuses.includes(`resolved`),t[70]=i.statuses,t[71]=N),t[72]===p?P=t[73]:(P=e=>p(`resolved`,e===!0),t[72]=p,t[73]=P),t[74]!==l.resolved||t[75]!==N||t[76]!==P?(F=U.jsx(ne,{label:ut,checked:N,onCheckedChange:P}),t[74]=l.resolved,t[75]=N,t[76]=P,t[77]=F):F=t[77];let dt=l.actionRequired,I,L,R,z,V,H,W,G,K,nn,rn,an,on,sn,cn,q,J,Y,ln,X,un;return t[78]===i.statuses?I=t[79]:(I=i.statuses.includes(`action-required`),t[78]=i.statuses,t[79]=I),t[80]===p?L=t[81]:(L=e=>p(`action-required`,e===!0),t[80]=p,t[81]=L),t[82]!==l.actionRequired||t[83]!==I||t[84]!==L?(R=U.jsx(ne,{label:dt,checked:I,onCheckedChange:L}),t[82]=l.actionRequired,t[83]=I,t[84]=L,t[85]=R):R=t[85],t[86]!==M||t[87]!==F||t[88]!==R?(z=U.jsx(g.Content,{value:`statuses`,className:B.tabContent,children:U.jsxs(`div`,{className:B.filterSection,children:[M,F,R]})}),t[86]=M,t[87]=F,t[88]=R,t[89]=z):z=t[89],t[90]!==te||t[91]!==i.authors||t[92]!==ce||t[93]!==l.noAuthors?(V=te.length===0?U.jsx(c,{variant:`body-sm-reg`,className:B.emptyMessage,children:l.noAuthors}):te.map(e=>U.jsx(ne,{label:e.name,checked:i.authors.includes(e.id),onCheckedChange:t=>ce(e.id,t===!0)},e.id)),t[90]=te,t[91]=i.authors,t[92]=ce,t[93]=l.noAuthors,t[94]=V):V=t[94],t[95]===V?H=t[96]:(H=U.jsx(g.Content,{value:`authors`,className:B.tabContent,children:U.jsx(`div`,{className:B.filterSection,children:V})}),t[95]=V,t[96]=H),t[97]===l.from?W=t[98]:(W=U.jsx(c,{variant:`body-sm-md`,className:B.dateLabel,children:l.from}),t[97]=l.from,t[98]=W),t[99]!==i.dateFrom||t[100]!==i.dateTo||t[101]!==et||t[102]!==l.selectStartDate?(G=U.jsx(oe,{value:i.dateFrom,onValueChange:et,max:i.dateTo,placeholder:l.selectStartDate,disablePortal:!0}),t[99]=i.dateFrom,t[100]=i.dateTo,t[101]=et,t[102]=l.selectStartDate,t[103]=G):G=t[103],t[104]!==W||t[105]!==G?(K=U.jsxs(`div`,{className:B.dateField,children:[W,G]}),t[104]=W,t[105]=G,t[106]=K):K=t[106],t[107]===l.to?nn=t[108]:(nn=U.jsx(c,{variant:`body-sm-md`,className:B.dateLabel,children:l.to}),t[107]=l.to,t[108]=nn),t[109]!==i.dateFrom||t[110]!==i.dateTo||t[111]!==tt||t[112]!==l.selectEndDate?(rn=U.jsx(oe,{value:i.dateTo,onValueChange:tt,min:i.dateFrom,placeholder:l.selectEndDate,disablePortal:!0}),t[109]=i.dateFrom,t[110]=i.dateTo,t[111]=tt,t[112]=l.selectEndDate,t[113]=rn):rn=t[113],t[114]!==nn||t[115]!==rn?(an=U.jsxs(`div`,{className:B.dateField,children:[nn,rn]}),t[114]=nn,t[115]=rn,t[116]=an):an=t[116],t[117]!==K||t[118]!==an?(on=U.jsx(g.Content,{value:`dateRange`,className:B.tabContent,children:U.jsxs(`div`,{className:B.filterSection,children:[K,an]})}),t[117]=K,t[118]=an,t[119]=on):on=t[119],t[120]!==re||t[121]!==i.labels||t[122]!==ue||t[123]!==l.noLabels?(sn=re.length===0?U.jsx(c,{variant:`body-sm-reg`,className:B.emptyMessage,children:l.noLabels}):re.map(e=>U.jsx(ne,{label:e,checked:i.labels.includes(e),onCheckedChange:t=>ue(e,t===!0)},e)),t[120]=re,t[121]=i.labels,t[122]=ue,t[123]=l.noLabels,t[124]=sn):sn=t[124],t[125]===sn?cn=t[126]:(cn=U.jsx(g.Content,{value:`labels`,className:B.tabContent,children:U.jsx(`div`,{className:B.filterSection,children:sn})}),t[125]=sn,t[126]=cn),t[127]!==d||t[128]!==O||t[129]!==z||t[130]!==H||t[131]!==on||t[132]!==cn?(q=U.jsx(u.Body,{className:B.body,children:U.jsxs(g.Root,{value:d,onValueChange:b,orientation:`vertical`,className:B.tabs,children:[O,z,H,on,cn]})}),t[127]=d,t[128]=O,t[129]=z,t[130]=H,t[131]=on,t[132]=cn,t[133]=q):q=t[133],t[134]===Symbol.for(`react.memo_cache_sentinel`)?(J=U.jsx(ee,{icon:`close`,size:`tiny`}),t[134]=J):J=t[134],t[135]!==l.clearAll||t[136]!==s?(Y=U.jsxs(ae,{design:`v1.2`,variant:`filled`,buttonType:`secondary`,onClick:s,children:[J,l.clearAll]}),t[135]=l.clearAll,t[136]=s,t[137]=Y):Y=t[137],t[138]!==l.apply||t[139]!==o?(ln=U.jsx(u.Actions,{children:U.jsx(ae,{design:`v1.2`,variant:`filled`,buttonType:`primary`,onClick:o,children:l.apply})}),t[138]=l.apply,t[139]=o,t[140]=ln):ln=t[140],t[141]!==Y||t[142]!==ln?(X=U.jsxs(u.Footer,{className:B.footer,children:[Y,ln]}),t[141]=Y,t[142]=ln,t[143]=X):X=t[143],t[144]!==r||t[145]!==n||t[146]!==y||t[147]!==q||t[148]!==X?(un=U.jsxs(u,{open:n,onOpenChange:r,className:B.modal,children:[y,q,X]}),t[144]=r,t[145]=n,t[146]=y,t[147]=q,t[148]=X,t[149]=un):un=t[149],un},W.__docgenInfo={description:``,methods:[],displayName:`CommentsFilterModal`,props:{open:{required:!0,tsType:{name:`boolean`},description:`Whether the filter modal is visible`},onOpenChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:"Called when the modal should open or close (e.g., backdrop click, close button,\nescape key). Receives the next `open` state."},filters:{required:!0,tsType:{name:`CommentsFilterState`},description:`Current filter state rendered by the modal inputs (controlled)`},onFiltersChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(filters: CommentsFilterState) => void`,signature:{arguments:[{type:{name:`CommentsFilterState`},name:`filters`}],return:{name:`void`}}},description:`Called whenever the user edits a filter input. Receives the next filter state.`},onApply:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the user confirms the current filter state via the Apply button.`},onClearAll:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the user resets all filters via the "Clear all" affordance.`},availableAuthors:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
the visible comment list.`},locale:{required:!0,tsType:{name:`Required`,elements:[{name:`CommentsFiltersLocale`}],raw:`Required<CommentsFiltersLocale>`},description:``}}}})))()}function K(){return(K=e((()=>{G()})))()}function nn(e){let[t,n]=e;return{id:t,name:n}}function rn(e){return!e.isResolved}function an(e){return e.isActionRequired||!1}function on(e){return!e.isResolved}function sn(e){return e.isResolved}var cn,q,J,Y,ln,X;function un(){return(un=e((()=>{cn=a(),q=i(),C(),tt(),et(),p(),s(),o(),f(),rt(),D(),T(),K(),J=t(),Y=(e,t)=>e&&(()=>e(t)),ln=Object.freeze({title:e=>`${String(e)} Comments`,close:`Close`,search:`Search`,clearSearch:`Clear search`,filter:`Filter`,showResolved:e=>`Show resolved (${String(e)})`,hideResolved:e=>`Hide resolved (${String(e)})`,noComments:`No comments yet`}),X=e=>{let t=cn.c(28),{open:n,onOpenChange:r,comments:i,title:a,width:o,overflow:s,actionsVisibility:ne,formatTimestamp:re,locale:c,showResolved:l,onShowResolvedChange:u,searchQuery:d,onSearchChange:f,selectedCommentId:p,onCommentClick:oe,onResolveComment:se,onUnresolveComment:ce,onEdit:le,onToggleActionRequired:de,onForward:et,onMarkUnread:tt,onCopyLink:rt,onDelete:h,noCommentsMessage:g,renderCardActions:it,className:_,style:v}=e,y=s===void 0?`displayed`:s,b=l!==void 0&&l,x=d===void 0?``:d,C={...ln,...c},w={...ot,...c?.filters},[at,T]=q.useState(!1),[D,O]=q.useState(E),[k,A]=q.useState(E),j=q.useRef(null),M=new Map,ut=new Set;i.forEach(e=>{M.set(e.author.id,e.author.name),e.labels?.forEach(e=>ut.add(e))});let N=Array.from(M.entries()).map(nn),P=Array.from(ut),F=i;if(b||(F=F.filter(rn)),F=st(F,k,an),x){let e=x.toLowerCase();F=F.filter(t=>{let n=t.messages.some(t=>t.content.toLowerCase().includes(e)),r=t.author.name.toLowerCase().includes(e),i=`#${String(t.numericId)}`.includes(e),a=[t.title,t.subtitle].some(t=>t?.toLowerCase().includes(e));return n||r||i||a})}let dt=i.filter(on).length,I;t[0]===i?I=t[1]:(I=i.filter(sn),t[0]=i,t[1]=I);let L=I.length,R=L>0&&u,z=ct(k,M,w),B;t[2]!==u||t[3]!==b?(B=()=>{u?.(!b)},t[2]=u,t[3]=b,t[4]=B):B=t[4];let V=B,H;t[5]===f?H=t[6]:(H=()=>{f?.(``),j.current?.focus()},t[5]=f,t[6]=H);let en=H,tn;t[7]!==k||t[8]!==T||t[9]!==O?(tn=()=>{O(k),T(!0)},t[7]=k,t[8]=T,t[9]=O,t[10]=tn):tn=t[10];let U=tn,G;t[11]!==D||t[12]!==T?(G=()=>{A(D),T(!1)},t[11]=D,t[12]=T,t[13]=G):G=t[13];let K=G,X;t[14]!==T||t[15]!==O?(X=()=>{O(E),A(E),T(!1)},t[14]=T,t[15]=O,t[16]=X):X=t[16];let un=X,dn=e=>{let t=z.find(t=>t.id===e.id);if(t){let e=lt(k,t);A(e)}},er,tr;t[17]!==v||t[18]!==o?(er={width:o,...v},t[17]=v,t[18]=o,t[19]=er):er=t[19],t[20]===Symbol.for(`react.memo_cache_sentinel`)?(tr=J.jsx(ee,{icon:`search`,size:`tiny`}),t[20]=tr):tr=t[20];let nr=x&&f&&J.jsx(te,{variant:`tertiary`,size:`tiny`,icon:`close`,"aria-label":C.clearSearch,onClick:en}),Z,Q;t[21]===nr?Z=t[22]:(Z={startAdornment:tr,endAdornment:nr},t[21]=nr,t[22]=Z),t[23]===Symbol.for(`react.memo_cache_sentinel`)?(Q=J.jsx(ee,{icon:`filter_list`,size:`tiny`}),t[23]=Q):Q=t[23];let $=m,rr=S,ir=F.length===0?J.jsx(`div`,{className:S.emptyState,children:g||J.jsxs(J.Fragment,{children:[J.jsx(ee,{icon:`chat_bubble_outline`,size:`large`,className:S.emptyIcon}),J.jsx(`span`,{children:C.noComments})]})}):F.map(e=>J.jsx(ue,{comment:e,overflow:y,actionsVisibility:ne,formatTimestamp:re,locale:c?.card,slots:{actions:it?.(e)},selected:e.id===p,onClick:()=>oe?.(e),onResolve:Y(se,e.id),onUnresolve:Y(ce,e.id),onEdit:Y(le,e.id),onToggleActionRequired:Y(de,e.id),onForward:Y(et,e.id),onMarkUnread:Y(tt,e.id),onCopyLink:Y(rt,e.id),onDelete:Y(h,e.id)},e.id)),ar;return t[24]!==$.Body||t[25]!==rr.body||t[26]!==ir?(ar=J.jsx($.Body,{className:rr.body,children:ir}),t[24]=$.Body,t[25]=rr.body,t[26]=ir,t[27]=ar):ar=t[27],J.jsxs(J.Fragment,{children:[J.jsxs(m,{open:n,onOpenChange:r,position:`start`,columns:4,className:_,style:er,children:[J.jsxs(m.Header,{children:[J.jsx(m.Title,{children:a??C.title(dt)}),J.jsx(m.CloseTrigger,{locale:{close:C.close}})]}),J.jsxs(m.Toolbar,{children:[J.jsx(ie,{ref:j,placeholder:C.search,value:x,onValueChange:f,className:S.searchInput,slots:Z}),J.jsx(ae,{design:`v1.2`,buttonType:`tertiary`,size:`small`,"aria-label":C.filter,onClick:U,children:Q})]}),R&&J.jsx(m.Toolbar,{children:J.jsx(ae,{design:`v1.2`,buttonType:`tertiary`,size:`small`,onClick:V,children:b?C.hideResolved(L):C.showResolved(L)})}),z.length>0&&J.jsx(m.Toolbar,{className:S.filterTagsToolbar,children:J.jsx(nt,{items:z.map(e=>({...e,slotProps:{tag:{locale:{deleteAriaLabel:w.removeFilter}}}})),locale:{clearButton:w.clearAllFilters,showMore:w.showMore,showLess:w.showLess},onClearAll:un,onItemDelete:dn,className:S.tagFilter})}),ar]}),J.jsx(W,{open:at,onOpenChange:T,filters:D,onFiltersChange:O,onApply:K,onClearAll:un,availableAuthors:N,availableLabels:P,locale:w})]})},X.displayName=`DsCommentsDrawer`,X.__docgenInfo={description:``,methods:[],displayName:`DsCommentsDrawer`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLElement`}],raw:`Ref<HTMLElement>`},description:`Ref forwarded to the drawer root element`},open:{required:!0,tsType:{name:`boolean`},description:`Whether the drawer is visible`},onOpenChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:"Called when the drawer should open or close (e.g., backdrop click, close button,\nescape key). Receives the next `open` state."},comments:{required:!0,tsType:{name:`Array`,elements:[{name:`CommentData`}],raw:`CommentData[]`},description:`List of comment threads to render in the drawer`},title:{required:!1,tsType:{name:`ReactNode`},description:`Replaces the default title, which counts the unresolved comments.`},width:{required:!1,tsType:{name:`CSSProperties['width']`,raw:`CSSProperties['width']`},description:"Drawer width, in pixels or any CSS width. Use `100%` to fill the container.\nSpans 4 grid columns when omitted."},overflow:{required:!1,tsType:{name:`DsCommentCardProps['overflow']`,raw:`DsCommentCardProps['overflow']`},description:`Whether cards show the full first message or cut it off after a few lines.
@default 'displayed'`,defaultValue:{value:`'displayed'`,computed:!1}},actionsVisibility:{required:!1,tsType:{name:`DsCommentCardProps['actionsVisibility']`,raw:`DsCommentCardProps['actionsVisibility']`},description:"When the card actions are visible. Use `always` for touch and keyboard users.\n@default 'hover'"},formatTimestamp:{required:!1,tsType:{name:`DsCommentCardProps['formatTimestamp']`,raw:`DsCommentCardProps['formatTimestamp']`},description:`Formats card times. Defaults to English relative time, e.g. "2h ago".`},locale:{required:!1,tsType:{name:`DsCommentsDrawerLocale`},description:``},showResolved:{required:!1,tsType:{name:`boolean`},description:`Whether resolved comments are currently included in the visible list.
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
applying filters and search. Defaults to a built-in placeholder when omitted.`},renderCardActions:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(comment: CommentData) => ReactNode`,signature:{arguments:[{type:{name:`CommentData`},name:`comment`}],return:{name:`ReactNode`}}},description:"Renders extra actions on a card, before the built-in ones. They sit inside the card's\n`<button>`, so screen readers may not announce them separately."},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class name applied to the drawer root`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Inline styles applied to the drawer root`}}}})))()}function dn(){return(dn=e((()=>{un()})))()}var er,tr;function nr(){return(nr=e((()=>{er=`_bubble_v06ki_1`,tr={bubble:er}})))()}var Z,Q,$,rr,ir,ar,or,sr,cr,lr,ur,dr,ei,ti,ni;function ri(){return(ri=e((()=>{r(),Z=i(),dn(),nr(),s(),le(),et(),Q=t(),n(),{fn:$}=__STORYBOOK_MODULE_TEST__,rr={id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},ir={id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},ar={id:`user-3`,name:`Jane S.`,avatarSrc:`https://i.pravatar.cc/40?img=3`},or=()=>[{id:`comment-1`,numericId:63,author:rr,createdAt:new Date(`2026-02-08T10:00:00Z`),isResolved:!1,labels:[`Bug`,`High Priority`],messages:[{id:`msg-1`,author:rr,content:`We need to review the resource allocation for this project before the next sprint.`,createdAt:new Date(`2026-02-08T10:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:ir,content:`Thanks for the feedback!`,createdAt:new Date(`2026-02-08T12:00:00Z`)}]},{id:`comment-2`,numericId:64,author:ir,createdAt:new Date(`2026-02-07T10:00:00Z`),isResolved:!1,labels:[`Feature Request`],messages:[{id:`msg-3`,author:ir,content:`Could we add a dark mode feature to improve usability in low-light environments?`,createdAt:new Date(`2026-02-07T10:00:00Z`),isInitialMessage:!0}]},{id:`comment-3`,numericId:65,author:ar,createdAt:new Date(`2026-02-06T10:00:00Z`),isResolved:!0,labels:[`Documentation`],messages:[{id:`msg-4`,author:ar,content:`The API documentation has been updated to reflect the new authentication flow.`,createdAt:new Date(`2026-02-06T10:00:00Z`),isInitialMessage:!0}]}],sr={title:`Components/Comments/CommentsDrawer`,component:X,parameters:{layout:`fullscreen`,docs:{source:{type:`dynamic`},story:{height:`600px`}}},argTypes:{open:{control:`boolean`},showResolved:{control:`boolean`},searchQuery:{control:`text`},actionsVisibility:{control:`select`,options:de},comments:{table:{disable:!0}},className:{table:{disable:!0}},style:{table:{disable:!0}}},args:{onOpenChange:$(),onSearchChange:$(),onShowResolvedChange:$(),onCommentClick:$(),onResolveComment:$(),onUnresolveComment:$(),onEdit:$(),onDelete:$()}},cr={args:{open:!0,comments:[{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-08T10:00:00Z`),isResolved:!1,labels:[`Bug`,`High Priority`],messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project before the next sprint.`,createdAt:new Date(`2026-02-08T10:00:00Z`),isInitialMessage:!0}]},{id:`comment-2`,numericId:64,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},createdAt:new Date(`2026-02-07T10:00:00Z`),isResolved:!1,labels:[`Feature Request`],messages:[{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`Could we add a dark mode feature to improve usability in low-light environments?`,createdAt:new Date(`2026-02-07T10:00:00Z`),isInitialMessage:!0}]}]}},lr={args:{open:!0,comments:[]}},ur={args:{open:!0,comments:[],noCommentsMessage:`Nothing to see here!`}},dr={parameters:{docs:{source:{type:`code`}}},args:{open:!0},render:e=>Q.jsx(X,{actionsVisibility:`always`,...e,title:`Notes (1)`,width:`100%`,overflow:`hidden`,renderCardActions:()=>Q.jsx(te,{variant:`tertiary`,size:`tiny`,icon:`keep`,"aria-label":`Pin comment`}),comments:[{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,title:`Core router replacement`,subtitle:`Migration workflow, step 4`,messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`That makes sense. I can help coordinate with the team.`,createdAt:new Date(`2026-02-09T11:00:00Z`)}]}]})},ei={parameters:{docs:{source:{type:`code`}}},args:{open:!0},render:e=>Q.jsx(X,{...e,formatTimestamp:e=>e.toLocaleDateString(`de-DE`),locale:{title:e=>`${String(e)} Kommentare`,search:`Suchen`,filter:`Filtern`,card:{replyCount:e=>e===1?`1 Antwort`:`${String(e)} Antworten`},filters:{title:`Filter`,author:`Autor`,apply:`Anwenden`,clearAll:`Alle löschen`}},comments:[{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`That makes sense. I can help coordinate with the team.`,createdAt:new Date(`2026-02-09T11:00:00Z`)}]}]})},ti={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=Z.useState(!1),[n,r]=Z.useState(``),[i,a]=Z.useState(!1),[ee,o]=Z.useState(or()),[s,ne]=Z.useState(null),[re,c]=Z.useState(null),[l,u]=Z.useState(``),d=ee.find(e=>e.id===s),ie=(e,t=null)=>{ne(e),c(t),u(``)},f=(e,t)=>{o(n=>n.map(n=>({...n,messages:n.messages.map(n=>n.id===e?{...n,content:t}:n)})))},ae=(e,t)=>{let n={id:`msg-${String(Date.now())}`,author:rr,content:t,createdAt:new Date};o(t=>t.map(t=>t.id===e?{...t,messages:[...t.messages,n]}:t)),u(``)},p=(e,t)=>{o(n=>n.map(n=>n.id===e?{...n,isResolved:t}:n))};return Q.jsxs(Q.Fragment,{children:[Q.jsx(te,{onClick:()=>t(!0),children:`Open comments drawer`}),Q.jsx(X,{open:e,onOpenChange:t,comments:ee,searchQuery:n,onSearchChange:r,showResolved:i,onShowResolvedChange:a,selectedCommentId:s,onCommentClick:e=>ie(e.id),onResolveComment:e=>p(e,!0),onUnresolveComment:e=>p(e,!1),onEdit:e=>ie(e,ee.find(t=>t.id===e)?.messages[0]?.id),onToggleActionRequired:e=>{o(t=>t.map(t=>t.id===e?{...t,isActionRequired:!t.isActionRequired}:t))},onForward:$().mockName(`onForward`),onMarkUnread:$().mockName(`onMarkUnread`),onCopyLink:$().mockName(`onCopyLink`),onDelete:e=>{o(t=>t.filter(t=>t.id!==e))}}),e&&d&&Q.jsx(ce,{className:tr.bubble,comment:d,currentUser:rr,actionRequired:d.isActionRequired,value:l,onValueChange:u,onSend:e=>ae(d.id,e),canModifyMessage:()=>!0,maxHeight:480,editingMessageId:re,onEditingMessageIdChange:c,onEditMessage:f,onResolve:()=>p(d.id,!0),onUnresolve:()=>p(d.id,!1),onClose:()=>ne(null)})]})}},ni=[`Default`,`Empty`,`CustomEmptyMessage`,`Customized`,`Localized`,`Interactive`],cr.parameters={...cr.parameters,docs:{...cr.parameters?.docs,source:{originalSource:`{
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