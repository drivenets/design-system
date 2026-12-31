import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as i}from"./iframe-7GlpQ3Ue.js";import{n as r,t}from"./runtime-CYU-3j_U.js";import{t as e}from"./classnames-CkMYu7oP.js";import{n as o,t as s}from"./ds-icon-C1RcToW7.js";import{t as c}from"./ds-spinner-C9EjoU0d.js";import{t as l}from"./ds-spinner-CfUwJSC1.js";import{n as u,t as d}from"./ds-button-new-C5C5xDJD.js";var f,p,m;function h(){return(h=n((()=>{f=[`primary`,`secondary`,`secondary-light`,`tertiary`],p=[`filled`,`ghost`,`danger`,`dark`],m=[`large`,`medium`,`small`,`tiny`]})))()}var g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{g=`_showcaseContainer_1ll0g_1`,_=`_showcaseTable_1ll0g_7`,v=`_showcaseHeader_1ll0g_12`,y=`_showcaseCell_1ll0g_18`,b=`_showcaseCellBold_1ll0g_24`,x=`_showcaseCellInline_1ll0g_29`,S=`_showcaseCellDark_1ll0g_33`,C={showcaseContainer:g,showcaseTable:_,showcaseHeader:v,showcaseCell:y,showcaseCellBold:b,showcaseCellInline:x,showcaseCellDark:S}})))()}var T,E,D,O,k,A,j,M,N;function P(){return(P=n((()=>{t(),T=a(e(),1),s(),l(),u(),h(),w(),E=i(),r(),{fn:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/Button`,component:d,parameters:{layout:`centered`},argTypes:{buttonType:{control:{type:`select`},options:f,description:`Button type`,table:{defaultValue:{summary:`primary`}}},variant:{control:{type:`select`},options:p,table:{defaultValue:{summary:`filled`}}},size:{control:{type:`select`},options:m,table:{defaultValue:{summary:`medium`}}}},args:{onClick:D()}},k=`Button Text`,A={args:{buttonType:`primary`,variant:`filled`,size:`large`,disabled:!1,children:E.jsxs(E.Fragment,{children:[E.jsx(o,{icon:`check_circle`,size:`tiny`,"aria-hidden":`true`}),k,E.jsx(o,{icon:`keyboard_arrow_down`,size:`tiny`,"aria-hidden":`true`})]})}},j={args:{buttonType:`primary`,variant:`filled`,size:`large`,disabled:!1,children:E.jsxs(E.Fragment,{children:[E.jsx(c,{}),k,E.jsx(o,{icon:`keyboard_arrow_down`,size:`tiny`,"aria-hidden":`true`})]})}},M={parameters:{layout:`fullscreen`},render:function(){let a=E.jsxs(E.Fragment,{children:[E.jsx(o,{icon:`check_circle`,size:`tiny`}),k,E.jsx(o,{icon:`keyboard_arrow_down`,size:`tiny`})]}),n=E.jsx(o,{icon:`check_circle`,size:`tiny`}),i=[`primary-filled`,`primary-danger`,`secondary-filled`,`secondary-ghost`,`secondary-danger`,`tertiary-filled`,`tertiary-ghost`,`tertiary-danger`,`tertiary-dark`,`primary-dark`,`secondary-dark`,`secondary-light-dark`],r=[{label:`Primary`,buttonType:`primary`,icon:!1},{label:`Secondary`,buttonType:`secondary`,icon:!1},{label:`Secondary-Light`,buttonType:`secondary-light`,icon:!1,variant:`dark`},{label:`Tertiary`,buttonType:`tertiary`,icon:!1},{label:`Icon Primary`,buttonType:`primary`,icon:!0},{label:`Icon Secondary`,buttonType:`secondary`,icon:!0},{label:`Icon Tertiary`,buttonType:`tertiary`,icon:!0},{label:`Icon Primary Dark`,buttonType:`primary`,icon:!0,variant:`dark`},{label:`Icon Secondary Dark`,buttonType:`secondary`,icon:!0,variant:`dark`},{label:`Icon Tertiary Dark`,buttonType:`tertiary`,icon:!0,variant:`dark`}],t=p,e=m,s=[!1,!0];return E.jsx(`div`,{className:C.showcaseContainer,children:E.jsxs(`table`,{className:C.showcaseTable,children:[E.jsxs(`thead`,{children:[E.jsxs(`tr`,{children:[E.jsx(`th`,{className:C.showcaseHeader}),t.map(a=>E.jsx(`th`,{colSpan:e.length*s.length,className:C.showcaseHeader,children:a.charAt(0).toUpperCase()+a.slice(1)},a))]}),E.jsxs(`tr`,{children:[E.jsx(`th`,{className:C.showcaseHeader}),t.map(a=>e.map(n=>s.map(i=>E.jsx(`th`,{className:C.showcaseHeader,children:`${n}${i?` (disabled)`:``}`},`${a}-${n}-${i?`disabled`:`default`}`))))]})]}),E.jsx(`tbody`,{children:r.map(r=>E.jsxs(`tr`,{children:[E.jsx(`td`,{className:C.showcaseCellBold,children:r.label}),t.map(t=>e.map(e=>s.map(o=>((a,n)=>i.includes(`${a}-${n}`))(r.buttonType,t)?E.jsx(`td`,{className:(0,T.default)(C.showcaseCell,{[C.showcaseCellDark]:t===`dark`}),children:E.jsx(`div`,{className:C.showcaseCellInline,children:E.jsx(d,{buttonType:r.buttonType,variant:t,size:e,disabled:o,children:r.icon?n:a})})},`${r.label}-${t}-${e}-${o?`disabled`:`default`}`):E.jsx(`td`,{className:C.showcaseCell},`${r.label}-${t}-${e}-${o?`disabled`:`default`}`)))).flat()]},r.label))})]})})}},N=[`DefaultButton`,`WithSpinner`,`Showcase`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: {
		buttonType: 'primary',
		variant: 'filled',
		size: 'large',
		disabled: false,
		children: (
			<>
				<DsIcon icon="check_circle" size="tiny" aria-hidden="true" />
				{defaultButtonText}
				<DsIcon icon="keyboard_arrow_down" size="tiny" aria-hidden="true" />
			</>
		),
	},
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		buttonType: 'primary',
		variant: 'filled',
		size: 'large',
		disabled: false,
		children: (
			<>
				<DsSpinner />
				{defaultButtonText}
				<DsIcon icon="keyboard_arrow_down" size="tiny" aria-hidden="true" />
			</>
		),
	},
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	parameters: {
		layout: 'fullscreen',
	},
	render: function Render() {
		const defaultButtonChildren = (
			<>
				<DsIcon icon="check_circle" size="tiny" />
				{defaultButtonText}
				<DsIcon icon="keyboard_arrow_down" size="tiny" />
			</>
		);
		const iconButtonChildren = <DsIcon icon="check_circle" size="tiny" />;

		// Helper to check if a buttonType-variant combo is supported (based on SCSS class existence)
		const supportedCombos = [
			'primary-filled',
			// 'primary-ghost',
			'primary-danger',
			'secondary-filled',
			'secondary-ghost',
			'secondary-danger',
			'tertiary-filled',
			'tertiary-ghost',
			'tertiary-danger',
			'tertiary-dark',
			'primary-dark',
			'secondary-dark',
			'secondary-light-dark',
		];
		const isSupported = (buttonType: string, variant: string) =>
			supportedCombos.includes(\`\${buttonType}-\${variant}\`);

		const rowDefs = [
			{ label: 'Primary', buttonType: 'primary', icon: false },
			{ label: 'Secondary', buttonType: 'secondary', icon: false },
			{ label: 'Secondary-Light', buttonType: 'secondary-light', icon: false, variant: 'dark' },
			{ label: 'Tertiary', buttonType: 'tertiary', icon: false },
			{ label: 'Icon Primary', buttonType: 'primary', icon: true },
			{ label: 'Icon Secondary', buttonType: 'secondary', icon: true },
			{ label: 'Icon Tertiary', buttonType: 'tertiary', icon: true },
			{ label: 'Icon Primary Dark', buttonType: 'primary', icon: true, variant: 'dark' },
			{ label: 'Icon Secondary Dark', buttonType: 'secondary', icon: true, variant: 'dark' },
			{ label: 'Icon Tertiary Dark', buttonType: 'tertiary', icon: true, variant: 'dark' },
		];

		const variants = buttonVariants;
		const sizes = buttonSizes;
		const states = [false, true]; // false = default, true = disabled

		return (
			<div className={styles.showcaseContainer}>
				<table className={styles.showcaseTable}>
					<thead>
						<tr>
							<th className={styles.showcaseHeader}></th>
							{variants.map((variant) => (
								<th key={variant} colSpan={sizes.length * states.length} className={styles.showcaseHeader}>
									{variant.charAt(0).toUpperCase() + variant.slice(1)}
								</th>
							))}
						</tr>
						<tr>
							<th className={styles.showcaseHeader}></th>
							{variants.map((variant) =>
								sizes.map((size) =>
									states.map((disabled) => (
										<th
											key={\`\${variant}-\${size}-\${disabled ? 'disabled' : 'default'}\`}
											className={styles.showcaseHeader}
										>
											{\`\${size}\${disabled ? ' (disabled)' : ''}\`}
										</th>
									)),
								),
							)}
						</tr>
					</thead>
					<tbody>
						{rowDefs.map((row) => (
							<tr key={row.label}>
								<td className={styles.showcaseCellBold}>{row.label}</td>
								{variants
									.map((variant) =>
										sizes.map((size) =>
											states.map((disabled) => {
												if (!isSupported(row.buttonType, variant)) {
													return (
														<td
															key={\`\${row.label}-\${variant}-\${size}-\${disabled ? 'disabled' : 'default'}\`}
															className={styles.showcaseCell}
														></td>
													);
												}
												return (
													<td
														key={\`\${row.label}-\${variant}-\${size}-\${disabled ? 'disabled' : 'default'}\`}
														className={classNames(styles.showcaseCell, {
															[styles.showcaseCellDark]: variant === 'dark',
														})}
													>
														<div className={styles.showcaseCellInline}>
															<DsButtonNew
																buttonType={row.buttonType as (typeof buttonTypes)[number]}
																variant={variant}
																size={size}
																disabled={disabled}
															>
																{row.icon ? iconButtonChildren : defaultButtonChildren}
															</DsButtonNew>
														</div>
													</td>
												);
											}),
										),
									)
									.flat()}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		);
	},
}`,...M.parameters?.docs?.source}}}})))()}P();export{A as DefaultButton,M as Showcase,j as WithSpinner,N as __namedExportsOrder,O as default};