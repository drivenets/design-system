import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-xfREmob8.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{n as a,t as o}from"./classnames-D2X9qOfg.js";import{n as s,t as c}from"./ds-button-v3-CbC7GlDp.js";import{n as l,t as ee}from"./ds-tooltip-jgZfxrHB.js";import{n as u,t as d}from"./ds-stack-DplwO2x1.js";var f,p,m;function h(){return(h=t((()=>{f=[`primary`,`primary-subtle`,`secondary`,`tertiary`],p=[`default`,`error`,`light`],m=[`large`,`medium`,`small`,`tiny`]})))()}var g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{g=`_matrix_2qas9_1`,_=`_sectionTitle_2qas9_8`,v=`_columnHeaders_2qas9_18`,y=`_columnHeader_2qas9_18`,b=`_rowLabel_2qas9_35`,x=`_onDark_2qas9_45`,S=`_onDarkLabel_2qas9_51`,C=`_onDarkSectionTitle_2qas9_55`,w=`_sectionTitleSpaced_2qas9_59`,T=`_onDarkColumnHeader_2qas9_63`,E={matrix:g,sectionTitle:_,columnHeaders:v,columnHeader:y,rowLabel:b,onDark:x,onDarkLabel:S,onDarkSectionTitle:C,sectionTitleSpaced:w,onDarkColumnHeader:T}})))()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{i(),O=a(),k=e(o(),1),s(),h(),D(),u(),ee(),A=n(),r(),{fn:j}=__STORYBOOK_MODULE_TEST__,M={title:`Components/ButtonV3`,component:c,parameters:{layout:`centered`},argTypes:{color:{control:`select`,options:p},variant:{control:`select`,options:f},size:{control:`select`,options:m},loading:{control:`boolean`},disabled:{control:`boolean`},highEmphasis:{control:`boolean`},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}}},args:{onClick:j()}},N={args:{color:`default`,variant:`primary`,size:`medium`,icon:`check_circle`,children:`Button`}},P={color:`default`,size:`medium`,icon:`check_circle`,children:`Button`},F={args:{...P,variant:`primary`,loading:!0}},I={args:{...P,variant:`primary`,disabled:!0}},L={args:{color:`default`,variant:`primary`,size:`medium`,icon:`delete`,children:`Delete`,disabled:!0},render:e=>A.jsx(l,{content:`You need edit access to delete this item`,children:A.jsx(c,{...e})})},R={args:{color:`default`,size:`medium`,variant:`primary`,icon:`check_circle`,"aria-label":`Confirm`}},z={args:{...P,variant:`secondary`,selected:!0}},B={args:{...P,variant:`primary`,highEmphasis:!0}},V={args:{...P,color:`light`,variant:`primary`},decorators:[e=>A.jsx(`div`,{className:E.onDark,children:A.jsx(e,{})})]},H={render:()=>A.jsxs(d,{direction:`row`,alignItems:`center`,gap:`var(--sm)`,children:[A.jsx(c,{size:{lg:`large`,md:`small`},children:`lg: large / md: small`}),A.jsx(c,{size:{lg:`medium`,md:`tiny`},children:`lg: medium / md: tiny`}),A.jsx(c,{size:`medium`,children:`static: medium`})]})},U=e=>[...(e===`light`?f.filter(e=>e!==`primary-subtle`):f).map(e=>({label:e,loading:!1})),{label:`loading`,loading:!0}],W=[{label:`check circle`,icon:`check_circle`,variant:`primary`,color:`default`,loading:!1},{label:`info`,icon:`info`,variant:`secondary`,color:`default`,loading:!1},{label:`delete`,icon:`delete`,variant:`tertiary`,color:`error`,loading:!1},{label:`loading`,icon:`check_circle`,variant:`primary`,color:`default`,loading:!0}],G=[{label:`arrow down`,icon:`keyboard_arrow_down`,variant:`primary`,color:`light`,loading:!1},{label:`home`,icon:`home`,variant:`secondary`,color:`light`,loading:!1},{label:`info`,icon:`info`,variant:`tertiary`,color:`light`,loading:!1},{label:`loading`,icon:`info`,variant:`primary`,color:`light`,loading:!0}],K=e=>{let t=O.c(7),{color:n}=e,r=n===`light`,i;if(t[0]!==n||t[1]!==r){let e=U(n),a,o;t[3]===r?a=t[4]:(a=m.map(e=>A.jsx(`span`,{className:(0,k.default)(E.columnHeader,{[E.onDarkColumnHeader]:r}),children:e},e)),t[3]=r,t[4]=a),t[5]===a?o=t[6]:(o=A.jsx(`div`,{className:E.columnHeaders,children:a}),t[5]=a,t[6]=o),i=A.jsxs(d,{gap:`var(--sm)`,children:[o,e.map(e=>{let{label:t,loading:i}=e;return A.jsxs(d,{direction:`row`,alignItems:`center`,gap:`var(--sm)`,children:[A.jsx(`span`,{className:(0,k.default)(E.rowLabel,{[E.onDarkLabel]:r}),children:t}),m.map(e=>A.jsx(d,{direction:`row`,justifyContent:`center`,flex:1,children:A.jsx(c,{color:n,variant:i?`primary`:t,size:e,icon:`check_circle`,loading:i,children:e===`tiny`?void 0:`Button`})},e))]},t)})]}),t[0]=n,t[1]=r,t[2]=i}else i=t[2];return i},q=e=>{let t=O.c(12),{rows:n,isOnDark:r}=e,i=r!==void 0&&r,a,o,s,l;if(t[0]===i?a=t[1]:(a=m.map(e=>A.jsx(`span`,{className:(0,k.default)(E.columnHeader,{[E.onDarkColumnHeader]:i}),children:e},e)),t[0]=i,t[1]=a),t[2]===a?o=t[3]:(o=A.jsx(`div`,{className:E.columnHeaders,children:a}),t[2]=a,t[3]=o),t[4]!==i||t[5]!==n){let e;t[7]===i?e=t[8]:(e=e=>{let{label:t,icon:n,loading:r,variant:a,color:o}=e;return A.jsxs(d,{direction:`row`,alignItems:`center`,gap:`var(--sm)`,children:[A.jsx(`span`,{className:(0,k.default)(E.rowLabel,{[E.onDarkLabel]:i}),children:t}),m.map(e=>{let i=`${t} ${e}`;return A.jsx(d,{direction:`row`,justifyContent:`center`,flex:1,children:A.jsx(c,{color:o,variant:a,size:e,icon:n,loading:r,"aria-label":i})},e)})]},t)},t[7]=i,t[8]=e),s=n.map(e),t[4]=i,t[5]=n,t[6]=s}else s=t[6];return t[9]!==o||t[10]!==s?(l=A.jsxs(d,{gap:`var(--sm)`,children:[o,s]}),t[9]=o,t[10]=s,t[11]=l):l=t[11],l},J={tags:[`!manifest`],parameters:{layout:`fullscreen`,docs:{canvas:{sourceState:`none`}}},render:()=>A.jsxs(`div`,{className:E.matrix,children:[A.jsx(`p`,{className:E.sectionTitle,children:`Default`}),A.jsx(K,{color:`default`})]})},Y={tags:[`!manifest`],parameters:{layout:`fullscreen`,docs:{canvas:{sourceState:`none`}}},render:()=>A.jsxs(`div`,{className:E.matrix,children:[A.jsx(`p`,{className:E.sectionTitle,children:`Error`}),A.jsx(K,{color:`error`})]})},X={tags:[`!manifest`],parameters:{layout:`fullscreen`,docs:{canvas:{sourceState:`none`}}},render:()=>A.jsx(`div`,{className:E.matrix,children:A.jsxs(`div`,{className:E.onDark,children:[A.jsx(`p`,{className:(0,k.default)(E.sectionTitle,E.onDarkSectionTitle),children:`On Dark — Default`}),A.jsx(K,{color:`light`})]})})},Z={tags:[`!manifest`],parameters:{layout:`fullscreen`,docs:{canvas:{sourceState:`none`}}},render:()=>A.jsxs(`div`,{className:E.matrix,children:[A.jsx(`p`,{className:E.sectionTitle,children:`Icons — Default`}),A.jsx(q,{rows:W}),A.jsxs(`div`,{className:E.onDark,children:[A.jsx(`p`,{className:(0,k.default)(E.sectionTitle,E.onDarkSectionTitle,E.sectionTitleSpaced),children:`Icons — On Dark`}),A.jsx(q,{rows:G,isOnDark:!0})]})]})},Q=[`Default`,`Loading`,`Disabled`,`DisabledWithTooltip`,`IconOnly`,`Selected`,`HighEmphasis`,`OnDark`,`ResponsiveSize`,`MatrixDefault`,`MatrixError`,`MatrixOnDark`,`MatrixIcons`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'default',
		variant: 'primary',
		size: 'medium',
		icon: 'check_circle',
		children: 'Button',
	},
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: { ...baseArgs, variant: 'primary', loading: true },
}`,...F.parameters?.docs?.source},description:{story:`Shows a spinner in place of the icon and blocks interaction. Use while an
async action triggered by the button is in progress.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: { ...baseArgs, variant: 'primary', disabled: true },
}`,...I.parameters?.docs?.source},description:{story:`Non-interactive state for an action that is currently unavailable.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'default',
		variant: 'primary',
		size: 'medium',
		icon: 'delete',
		children: 'Delete',
		disabled: true,
	},
	render: (args) => (
		<DsTooltip content="You need edit access to delete this item">
			<DsButtonV3 {...args} />
		</DsTooltip>
	),
}`,...L.parameters?.docs?.source},description:{story:"Wrap a disabled button in `DsTooltip` to explain why it is unavailable. The button stays\nfocusable, so the tooltip opens on hover and keyboard focus.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'default',
		size: 'medium',
		variant: 'primary',
		icon: 'check_circle',
		'aria-label': 'Confirm',
	},
}`,...R.parameters?.docs?.source},description:{story:"Compact square layout rendered when an `icon` is set without children. Always\npass an `aria-label` so the action is announced to assistive technology.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	args: { ...baseArgs, variant: 'secondary', selected: true },
}`,...z.parameters?.docs?.source},description:{story:"Pressed / active state for toggle buttons and segmented controls. Reflected via\n`aria-pressed` for assistive technology.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	args: { ...baseArgs, variant: 'primary', highEmphasis: true },
}`,...B.parameters?.docs?.source},description:{story:`Raised corner radius (12px instead of 4px) for high-emphasis surfaces such as
Sign in, Landing, and NetGen. Only affects rounding — color and priority are
unchanged.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	args: { ...baseArgs, color: 'light', variant: 'primary' },
	decorators: [
		(Story) => (
			<div className={storyStyles.onDark}>
				<Story />
			</div>
		),
	],
}`,...V.parameters?.docs?.source},description:{story:`Palette tuned for dark-background surfaces. Use when the button sits on a dark
container rather than the default light UI.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: () => (
		<DsStack direction="row" alignItems="center" gap="var(--sm)">
			<DsButtonV3 size={{ lg: 'large', md: 'small' }}>lg: large / md: small</DsButtonV3>
			<DsButtonV3 size={{ lg: 'medium', md: 'tiny' }}>lg: medium / md: tiny</DsButtonV3>
			<DsButtonV3 size="medium">static: medium</DsButtonV3>
		</DsStack>
	),
}`,...H.parameters?.docs?.source},description:{story:"The `size` prop accepts a responsive object (`{ lg, md }`) as well as a static value.\nUse the object form to adapt the button size across breakpoints; the static form\nkeeps a single size everywhere.",...H.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		layout: 'fullscreen',
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={storyStyles.matrix}>
			<p className={storyStyles.sectionTitle}>Default</p>
			<MatrixGrid color="default" />
		</div>
	),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		layout: 'fullscreen',
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={storyStyles.matrix}>
			<p className={storyStyles.sectionTitle}>Error</p>
			<MatrixGrid color="error" />
		</div>
	),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		layout: 'fullscreen',
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={storyStyles.matrix}>
			<div className={storyStyles.onDark}>
				<p className={classNames(storyStyles.sectionTitle, storyStyles.onDarkSectionTitle)}>
					On Dark — Default
				</p>
				<MatrixGrid color="light" />
			</div>
		</div>
	),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		layout: 'fullscreen',
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={storyStyles.matrix}>
			<p className={storyStyles.sectionTitle}>Icons — Default</p>
			<IconMatrixGrid rows={defaultIconMatrixRows} />

			<div className={storyStyles.onDark}>
				<p
					className={classNames(
						storyStyles.sectionTitle,
						storyStyles.onDarkSectionTitle,
						storyStyles.sectionTitleSpaced,
					)}
				>
					Icons — On Dark
				</p>
				<IconMatrixGrid rows={onDarkIconMatrixRows} isOnDark />
			</div>
		</div>
	),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{N as Default,I as Disabled,L as DisabledWithTooltip,B as HighEmphasis,R as IconOnly,F as Loading,J as MatrixDefault,Y as MatrixError,Z as MatrixIcons,X as MatrixOnDark,V as OnDark,H as ResponsiveSize,z as Selected,Q as __namedExportsOrder,M as default};