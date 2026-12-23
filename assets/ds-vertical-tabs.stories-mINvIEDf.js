import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-jYofqBl4.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{n as i,t as a}from"./ds-typography-DeKxdq39.js";import{n as o,t as s}from"./ds-vertical-tabs-Ddr26uly.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{c=`_storyContainer_1rbny_5`,l=`_storyContainerShort_1rbny_11`,u=`_storyContainerMedium_1rbny_17`,d=`_tabItemLabel_1rbny_23`,f=`_tabItemCount_1rbny_31`,p=`_tabItemDot_1rbny_37`,m=`_tabItemCountText_1rbny_46`,h=`_interactiveFooter_1rbny_50`,g=`_interactiveText_1rbny_56`,_={storyContainer:c,storyContainerShort:l,storyContainerMedium:u,tabItemLabel:d,tabItemCount:f,tabItemDot:p,tabItemCountText:m,interactiveFooter:h,interactiveText:g}})))()}var y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{r(),o(),a(),v(),y=t(),n(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/VerticalTabs`,component:s,parameters:{layout:`centered`,docs:{description:{component:`
DsVerticalTabs is a compound component for creating flexible vertical tab navigation, providing full accessibility support.

## Usage Pattern

\`\`\`tsx
<DsVerticalTabs value={selected} onValueChange={handleChange}>
  <DsVerticalTabs.List>
    <DsVerticalTabs.Tab value="tab1">
      <DsTypography variant="body-sm-md">Tab 1</DsTypography>
      {/* Optional: badges, icons, etc. */}
    </DsVerticalTabs.Tab>
    <DsVerticalTabs.Tab value="tab2">Tab 2</DsVerticalTabs.Tab>
  </DsVerticalTabs.List>
  <DsVerticalTabs.Content value="tab1">Content 1</DsVerticalTabs.Content>
  <DsVerticalTabs.Content value="tab2">Content 2</DsVerticalTabs.Content>
</DsVerticalTabs>
\`\`\`
				`}}},argTypes:{value:{control:`text`,description:`Currently selected tab value (controlled)`},onValueChange:{action:`valueChange`,description:`Callback when tab selection changes`},className:{table:{disable:!0}},style:{table:{disable:!0}}}},S={args:{onValueChange:b()},render:e=>{let t=[{id:`status`,label:`Status`,count:2},{id:`running`,label:`Running/Completed`},{id:`category`,label:`Category`},{id:`version`,label:`Version`},{id:`lastEdited`,label:`Last edited`,count:5},{id:`lastRun`,label:`Last run`},{id:`nextRun`,label:`Next run`}];return y.jsx(`div`,{className:_.storyContainer,children:y.jsxs(s,{onValueChange:e.onValueChange,children:[y.jsx(s.List,{children:t.map(e=>y.jsxs(s.Tab,{value:e.id,disabled:e.disabled,children:[y.jsx(i,{variant:`body-sm-md`,className:_.tabItemLabel,children:e.label}),!!e.count&&y.jsxs(`div`,{className:_.tabItemCount,children:[y.jsx(`span`,{className:_.tabItemDot}),y.jsx(i,{variant:`body-sm-reg`,className:_.tabItemCountText,children:e.count})]})]},e.id))}),t.map(e=>y.jsxs(s.Content,{value:e.id,children:[`Selected tab content: `,e.id]},e.id))]})})},parameters:{docs:{source:{type:`code`}}}},C={args:{onValueChange:b()},render:e=>{let t=[{id:`status`,label:`Status`,count:2,disabled:!0},{id:`running`,label:`Running/Completed`},{id:`category`,label:`Category`},{id:`version`,label:`Version`},{id:`lastEdited`,label:`Last edited`,count:5}];return y.jsx(`div`,{className:_.storyContainer,children:y.jsxs(s,{onValueChange:e.onValueChange,children:[y.jsx(s.List,{children:t.map(e=>y.jsxs(s.Tab,{value:e.id,disabled:e.disabled,children:[y.jsx(i,{variant:`body-sm-md`,className:_.tabItemLabel,children:e.label}),!!e.count&&y.jsxs(`div`,{className:_.tabItemCount,children:[y.jsx(`span`,{className:_.tabItemDot}),y.jsx(i,{variant:`body-sm-reg`,className:_.tabItemCountText,children:e.count})]})]},e.id))}),t.map(e=>y.jsxs(s.Content,{value:e.id,children:[`Selected tab content: `,e.id]},e.id))]})})},parameters:{docs:{source:{type:`code`}}}},w={args:{onValueChange:b()},render:e=>{let t=[{id:`1`,label:`Very Long Navigation Item Label That Might Overflow`,count:99},{id:`2`,label:`Another Really Long Label For Testing Purposes`},{id:`3`,label:`Short`,count:1}];return y.jsx(`div`,{className:_.storyContainerShort,children:y.jsxs(s,{onValueChange:e.onValueChange,children:[y.jsx(s.List,{children:t.map(e=>y.jsxs(s.Tab,{value:e.id,disabled:e.disabled,children:[y.jsx(i,{variant:`body-sm-md`,className:_.tabItemLabel,children:e.label}),!!e.count&&y.jsxs(`div`,{className:_.tabItemCount,children:[y.jsx(`span`,{className:_.tabItemDot}),y.jsx(i,{variant:`body-sm-reg`,className:_.tabItemCountText,children:e.count})]})]},e.id))}),t.map(e=>y.jsxs(s.Content,{value:e.id,children:[`Selected tab content: `,e.id]},e.id))]})})},parameters:{docs:{source:{type:`code`}}}},T={args:{onValueChange:b()},render:e=>{let t=[{id:`status`,label:`Status`,count:999},{id:`category`,label:`Category`,count:1e3},{id:`version`,label:`Version`,count:12345}];return y.jsx(`div`,{className:_.storyContainerShort,children:y.jsxs(s,{onValueChange:e.onValueChange,children:[y.jsx(s.List,{children:t.map(e=>y.jsxs(s.Tab,{value:e.id,disabled:e.disabled,children:[y.jsx(i,{variant:`body-sm-md`,className:_.tabItemLabel,children:e.label}),!!e.count&&y.jsxs(`div`,{className:_.tabItemCount,children:[y.jsx(`span`,{className:_.tabItemDot}),y.jsx(i,{variant:`body-sm-reg`,className:_.tabItemCountText,children:e.count})]})]},e.id))}),t.map(e=>y.jsxs(s.Content,{value:e.id,children:[`Selected tab content: `,e.id]},e.id))]})})},parameters:{docs:{source:{type:`code`}}}},E=[`Default`,`WithDisabledItems`,`LongLabels`,`HighCounts`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		onValueChange: fn(),
	},
	render: (args) => {
		const items: TabItem[] = [
			{ id: 'status', label: 'Status', count: 2 },
			{ id: 'running', label: 'Running/Completed' },
			{ id: 'category', label: 'Category' },
			{ id: 'version', label: 'Version' },
			{ id: 'lastEdited', label: 'Last edited', count: 5 },
			{ id: 'lastRun', label: 'Last run' },
			{ id: 'nextRun', label: 'Next run' },
		];

		return (
			<div className={styles.storyContainer}>
				<DsVerticalTabs onValueChange={args.onValueChange}>
					<DsVerticalTabs.List>
						{items.map((item) => (
							<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
								<DsTypography variant="body-sm-md" className={styles.tabItemLabel}>
									{item.label}
								</DsTypography>
								{!!item.count && (
									<div className={styles.tabItemCount}>
										<span className={styles.tabItemDot} />
										<DsTypography variant="body-sm-reg" className={styles.tabItemCountText}>
											{item.count}
										</DsTypography>
									</div>
								)}
							</DsVerticalTabs.Tab>
						))}
					</DsVerticalTabs.List>
					{items.map((item) => (
						<DsVerticalTabs.Content key={item.id} value={item.id}>
							Selected tab content: {item.id}
						</DsVerticalTabs.Content>
					))}
				</DsVerticalTabs>
			</div>
		);
	},
	parameters: { docs: { source: { type: 'code' } } },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		onValueChange: fn(),
	},
	render: (args) => {
		const items: TabItem[] = [
			{ id: 'status', label: 'Status', count: 2, disabled: true },
			{ id: 'running', label: 'Running/Completed' },
			{ id: 'category', label: 'Category' },
			{ id: 'version', label: 'Version' },
			{ id: 'lastEdited', label: 'Last edited', count: 5 },
		];

		return (
			<div className={styles.storyContainer}>
				<DsVerticalTabs onValueChange={args.onValueChange}>
					<DsVerticalTabs.List>
						{items.map((item) => (
							<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
								<DsTypography variant="body-sm-md" className={styles.tabItemLabel}>
									{item.label}
								</DsTypography>
								{!!item.count && (
									<div className={styles.tabItemCount}>
										<span className={styles.tabItemDot} />
										<DsTypography variant="body-sm-reg" className={styles.tabItemCountText}>
											{item.count}
										</DsTypography>
									</div>
								)}
							</DsVerticalTabs.Tab>
						))}
					</DsVerticalTabs.List>
					{items.map((item) => (
						<DsVerticalTabs.Content key={item.id} value={item.id}>
							Selected tab content: {item.id}
						</DsVerticalTabs.Content>
					))}
				</DsVerticalTabs>
			</div>
		);
	},
	parameters: { docs: { source: { type: 'code' } } },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		onValueChange: fn(),
	},
	render: (args) => {
		const items: TabItem[] = [
			{ id: '1', label: 'Very Long Navigation Item Label That Might Overflow', count: 99 },
			{ id: '2', label: 'Another Really Long Label For Testing Purposes' },
			{ id: '3', label: 'Short', count: 1 },
		];

		return (
			<div className={styles.storyContainerShort}>
				<DsVerticalTabs onValueChange={args.onValueChange}>
					<DsVerticalTabs.List>
						{items.map((item) => (
							<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
								<DsTypography variant="body-sm-md" className={styles.tabItemLabel}>
									{item.label}
								</DsTypography>
								{!!item.count && (
									<div className={styles.tabItemCount}>
										<span className={styles.tabItemDot} />
										<DsTypography variant="body-sm-reg" className={styles.tabItemCountText}>
											{item.count}
										</DsTypography>
									</div>
								)}
							</DsVerticalTabs.Tab>
						))}
					</DsVerticalTabs.List>
					{items.map((item) => (
						<DsVerticalTabs.Content key={item.id} value={item.id}>
							Selected tab content: {item.id}
						</DsVerticalTabs.Content>
					))}
				</DsVerticalTabs>
			</div>
		);
	},
	parameters: { docs: { source: { type: 'code' } } },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		onValueChange: fn(),
	},
	render: (args) => {
		const items: TabItem[] = [
			{ id: 'status', label: 'Status', count: 999 },
			{ id: 'category', label: 'Category', count: 1000 },
			{ id: 'version', label: 'Version', count: 12345 },
		];

		return (
			<div className={styles.storyContainerShort}>
				<DsVerticalTabs onValueChange={args.onValueChange}>
					<DsVerticalTabs.List>
						{items.map((item) => (
							<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
								<DsTypography variant="body-sm-md" className={styles.tabItemLabel}>
									{item.label}
								</DsTypography>
								{!!item.count && (
									<div className={styles.tabItemCount}>
										<span className={styles.tabItemDot} />
										<DsTypography variant="body-sm-reg" className={styles.tabItemCountText}>
											{item.count}
										</DsTypography>
									</div>
								)}
							</DsVerticalTabs.Tab>
						))}
					</DsVerticalTabs.List>
					{items.map((item) => (
						<DsVerticalTabs.Content key={item.id} value={item.id}>
							Selected tab content: {item.id}
						</DsVerticalTabs.Content>
					))}
				</DsVerticalTabs>
			</div>
		);
	},
	parameters: { docs: { source: { type: 'code' } } },
}`,...T.parameters?.docs?.source}}}})))()}D();export{S as Default,T as HighCounts,w as LongLabels,C as WithDisabledItems,E as __namedExportsOrder,x as default};