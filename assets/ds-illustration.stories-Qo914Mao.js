import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as r}from"./iframe-Dv8CcsZY.js";import{n as e,t}from"./ds-typography-eC4FJMwP.js";import{n as i,t as a}from"./ds-stack-BtOn75Xk.js";import{n as o,t as s}from"./ds-illustration-h-5U81xK.js";var c;function l(){return(l=n((()=>{c=[`configuration`,`device`,`done`,`empty-inbox`,`error`,`go-filter`,`no-connection`,`no-credit-card`,`no-device`,`no-documents`,`no-gps`,`no-images`,`no-items-cart`,`no-messages`,`no-search-result`,`no-tasks`,`site`]})))()}var u,d;function f(){return(f=n((()=>{u=`_showcase_1o2y5_1`,d={showcase:u}})))()}var p,m,h,g,_;function v(){return(v=n((()=>{t(),s(),l(),f(),i(),p=r(),m={title:`Components/Illustration`,component:o,parameters:{layout:`centered`},argTypes:{variant:{control:`select`,options:c},className:{table:{disable:!0}},style:{table:{disable:!0}},ref:{table:{disable:!0}},"aria-hidden":{table:{disable:!0}},"aria-label":{table:{disable:!0}}}},h={args:{variant:`no-tasks`}},g={tags:[`!manifest`],parameters:{layout:`fullscreen`,docs:{canvas:{sourceState:`none`}}},render:()=>p.jsx(`div`,{className:d.showcase,children:c.map(n=>p.jsxs(a,{direction:`column`,alignItems:`center`,gap:`var(--xs)`,children:[p.jsx(o,{variant:n}),p.jsx(e,{color:`secondary`,variant:`body-sm-reg`,children:n})]},n))})},_=[`Default`,`Showcase`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'no-tasks',
	},
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		layout: 'fullscreen',
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={styles.showcase}>
			{dsIllustrationVariants.map((variant) => (
				<DsStack key={variant} direction="column" alignItems="center" gap="var(--xs)">
					<DsIllustration variant={variant} />
					<DsTypography color="secondary" variant="body-sm-reg">
						{variant}
					</DsTypography>
				</DsStack>
			))}
		</div>
	),
}`,...g.parameters?.docs?.source},description:{story:"Every published tile. Visual catalog only — pick a `variant` in product code.",...g.parameters?.docs?.description}}}})))()}v();export{h as Default,g as Showcase,_ as __namedExportsOrder,m as default};