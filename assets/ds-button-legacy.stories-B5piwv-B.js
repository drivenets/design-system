var e=document.createElement(`style`);e.textContent=`._row_1hgwg_1{align-items:center;gap:20px;padding-bottom:20px;display:flex}._combinationsContainer_1hgwg_8{flex-direction:column;gap:20px;margin:20px;display:flex}._schemaContainer_1hgwg_15{border-bottom:1px solid var(--border);gap:20px;display:flex}._iconButton-small_1hgwg_21{width:26px;height:26px}._iconButton-medium_1hgwg_26{width:42px;height:42px}._iconButton-large_1hgwg_31{width:56px;height:56px}._schemaTitle_1hgwg_36{text-transform:capitalize;align-self:center;min-width:150px;margin:0;padding-bottom:8px;font-size:20px;font-weight:600}._variantContainer_1hgwg_46{flex-direction:column;gap:16px;display:flex}._variantTitle_1hgwg_52{color:var(--font-secondary);text-transform:capitalize;margin:0;font-size:16px;font-weight:500}._buttonShowcase_1hgwg_60{text-transform:capitalize}
/*$vite$:1*/`,document.head.appendChild(e);import{a as t,n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as r}from"./iframe-C5RFS9XI.js";import{n as i,t as a}from"./runtime-DrI35A4S.js";import{t as o}from"./classnames-D2X9qOfg.js";import{n as s,t as c}from"./ds-icon-DvPOlj6-.js";import{n as l,t as u}from"./ds-button-legacy-CjYj1cqs.js";var d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{d=`_row_1hgwg_1`,f=`_combinationsContainer_1hgwg_8`,p=`_schemaContainer_1hgwg_15`,m=`_schemaTitle_1hgwg_36`,h=`_variantContainer_1hgwg_46`,g=`_variantTitle_1hgwg_52`,_=`_buttonShowcase_1hgwg_60`,v={row:d,combinationsContainer:f,schemaContainer:p,"iconButton-small":`_iconButton-small_1hgwg_21`,"iconButton-medium":`_iconButton-medium_1hgwg_26`,"iconButton-large":`_iconButton-large_1hgwg_31`,schemaTitle:m,variantContainer:h,variantTitle:g,buttonShowcase:_}})))()}var b,x,S;function C(){return(C=n((()=>{b=[`primary`,`secondary`,`error`],x=[`filled`,`ghost`,`borderless`,`round`,`dashed`],S=[`large`,`medium`,`small`]})))()}var w,T,E,D,O,k,A,j;function M(){return(M=n((()=>{a(),w=t(o(),1),c(),y(),l(),C(),T=r(),i(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Components/ButtonLegacy (Deprecated)`,component:u,parameters:{layout:`centered`},tags:[`deprecated`],argTypes:{schema:{control:{type:`select`},options:b,description:`Button color schema`,table:{defaultValue:{summary:`primary`}}},variant:{control:{type:`select`},options:x,table:{defaultValue:{summary:`filled`}}},size:{control:{type:`select`},options:S,table:{defaultValue:{summary:`medium`}}}},args:{onClick:E()}},O=`Button Text`,k={args:{schema:`primary`,variant:`filled`,disabled:!1,children:O}},A={parameters:{layout:`fullscreen`},render:function(){let e=(e,t,n,r,i)=>T.jsx(`div`,{className:(0,w.default)(v.row),children:S.map(a=>T.jsxs(u,{className:(0,w.default)(v.buttonShowcase,{[v[`iconButton-${a}`]]:!i}),schema:e,variant:t,size:a,disabled:n,children:[r&&T.jsx(s,{icon:`add`,size:a},a),i&&T.jsxs(`span`,{children:[a,` Button`]})]},`${e}-${t}-${a}`))}),t=(t,n,r,i)=>T.jsxs(`div`,{className:(0,w.default)(v.variantContainer),children:[i&&T.jsx(`div`,{className:(0,w.default)(v.row),children:T.jsx(`h4`,{className:(0,w.default)(v.variantTitle),children:n})}),e(t,n,r,!1,!0),e(t,n,r,!0,!1),e(t,n,r,!0,!0)]},t+n);return T.jsxs(`div`,{className:(0,w.default)(v.combinationsContainer),children:[b.map(e=>T.jsxs(`div`,{className:(0,w.default)(v.schemaContainer),children:[T.jsx(`h3`,{className:(0,w.default)(v.schemaTitle),children:e}),x.map(n=>t(e,n,!1,e===`primary`))]},e)),T.jsxs(`div`,{className:(0,w.default)(v.schemaContainer),children:[T.jsx(`h3`,{className:(0,w.default)(v.schemaTitle),children:`Disabled`}),x.map(e=>t(`primary`,e,!0))]})]})}},j=[`DefaultButton`,`Showcase`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: {
		schema: 'primary',
		variant: 'filled',
		disabled: false,
		children: defaultButtonText,
	},
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	parameters: {
		layout: 'fullscreen',
	},
	render: function Render() {
		const renderButtonRow = (
			schema: ButtonSchema,
			variant: ButtonVariant,
			disabled?: boolean,
			showIcon?: boolean,
			showTitle?: boolean,
		) => {
			return (
				<div className={classNames(styles.row)}>
					{buttonSizes.map((size) => (
						<DsButtonLegacy
							className={classNames(styles.buttonShowcase, {
								[styles[\`iconButton-\${size}\`]]: !showTitle,
							})}
							key={\`\${schema}-\${variant}-\${size}\`}
							schema={schema}
							variant={variant}
							size={size}
							disabled={disabled}
						>
							{showIcon && <DsIcon key={size} icon="add" size={size} />}
							{showTitle && <span>{size} Button</span>}
						</DsButtonLegacy>
					))}
				</div>
			);
		};

		const renderButtonContainer = (
			schema: ButtonSchema,
			variant: ButtonVariant,
			disabled?: boolean,
			title?: boolean,
		) => {
			return (
				<div className={classNames(styles.variantContainer)} key={schema + variant}>
					{title && (
						<div className={classNames(styles.row)}>
							<h4 className={classNames(styles.variantTitle)}>{variant}</h4>
						</div>
					)}
					{renderButtonRow(schema, variant, disabled, false, true)}
					{renderButtonRow(schema, variant, disabled, true, false)}
					{renderButtonRow(schema, variant, disabled, true, true)}
				</div>
			);
		};

		return (
			<div className={classNames(styles.combinationsContainer)}>
				{buttonSchemas.map((schema) => (
					<div key={schema} className={classNames(styles.schemaContainer)}>
						<h3 className={classNames(styles.schemaTitle)}>{schema}</h3>

						{buttonVariants.map((variant) =>
							renderButtonContainer(schema, variant, false, schema === 'primary'),
						)}
					</div>
				))}
				<div className={classNames(styles.schemaContainer)}>
					<h3 className={classNames(styles.schemaTitle)}>Disabled</h3>

					{buttonVariants.map((variant) => renderButtonContainer('primary', variant, true))}
				</div>
			</div>
		);
	},
}`,...A.parameters?.docs?.source}}}})))()}M();export{k as DefaultButton,A as Showcase,j as __namedExportsOrder,D as default};