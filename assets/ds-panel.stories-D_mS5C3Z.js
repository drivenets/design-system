import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e}from"./iframe-7GlpQ3Ue.js";import{t}from"./react-DDri-pVZ.js";import{n as r,t as u}from"./ds-typography-BL9tU01t.js";import{n as a,t as f}from"./ds-button-BI0gi6UT.js";import{n as s,t as l}from"./ds-panel-rFm6-130.js";import{c,i,n as d,o,t as p}from"./ds-stepper-zErGBpia.js";var m,h;function g(){return(g=n((()=>{m=`_draggableCanvas_t1fxc_1`,h={draggableCanvas:m}})))()}var _,v,y,b,x,S,C;function w(){return(w=n((()=>{_=t(),s(),f(),p(),u(),g(),v=e(),y={title:`Components/Panel`,component:l,parameters:{layout:`centered`}},b={parameters:{docs:{source:{type:`code`}}},render:function({variant:n}){let[e,t]=_.useState(!0);return v.jsxs(v.Fragment,{children:[!e&&v.jsx(a,{onClick:()=>t(!0),children:`Open Panel`}),v.jsxs(l,{open:e,onOpenChange:t,variant:n,children:[v.jsx(r,{variant:`body-md-reg`,children:`Panels hold any content you like.`}),v.jsx(r,{variant:`body-md-reg`,children:`Hover to reveal the collapse trigger.`}),v.jsx(a,{size:`small`,children:`Primary Action`})]})]})}},x={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=_.useState(!0);return v.jsxs(v.Fragment,{children:[!n&&v.jsx(a,{onClick:()=>e(!0),children:`Open Panel`}),v.jsxs(l,{open:n,onOpenChange:e,width:{lg:480,md:240},children:[v.jsx(r,{variant:`body-md-reg`,children:`This panel uses a responsive width.`}),v.jsx(r,{variant:`body-md-reg`,children:`Large screens: 480px. Medium screens: 240px.`}),v.jsx(a,{size:`small`,children:`Primary Action`})]})]})}},S={parameters:{docs:{source:{type:`code`}}},render:function(){let[n,e]=_.useState(`docked`),[t,r]=_.useState(0),u=n===`floating`,a=()=>{e(u?`docked`:`floating`)},f=[{label:`Configure network`,description:`Set up interfaces and routing policies`},{label:`Assign resources`,description:`Allocate compute and storage for the deployment`},{label:`Review & deploy`,description:`Verify configuration and launch`}];return v.jsx(`div`,{className:h.draggableCanvas,children:v.jsx(l,{open:!0,variant:n,draggable:u,disablePadding:u,slotProps:{collapseButton:{onClick:a,collapsed:u}},children:v.jsx(c,{count:f.length,activeStep:t,onStepChange:({step:n})=>r(n),variant:u?`single`:void 0,floating:u,children:f.map((n,e)=>v.jsx(o,{index:e,children:v.jsx(i,{index:e,label:n.label,description:n.description,actions:v.jsx(d,{children:e===f.length-1?`Deploy`:`Next`})})},e))})})})}},C=[`Default`,`Responsive`,`Draggable`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render({ variant }) {
		const [open, setOpen] = useState(true);

		return (
			<>
				{!open && <DsButton onClick={() => setOpen(true)}>Open Panel</DsButton>}

				<DsPanel open={open} onOpenChange={setOpen} variant={variant}>
					<DsTypography variant="body-md-reg">Panels hold any content you like.</DsTypography>

					<DsTypography variant="body-md-reg">Hover to reveal the collapse trigger.</DsTypography>

					<DsButton size="small">Primary Action</DsButton>
				</DsPanel>
			</>
		);
	},
}`,...b.parameters?.docs?.source},description:{story:`A collapsible panel that holds arbitrary content. Hover it to reveal the
collapse trigger; collapsing hides the body behind an "Open Panel" button.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [open, setOpen] = useState(true);

		return (
			<>
				{!open && <DsButton onClick={() => setOpen(true)}>Open Panel</DsButton>}

				<DsPanel open={open} onOpenChange={setOpen} width={{ lg: 480, md: 240 }}>
					<DsTypography variant="body-md-reg">This panel uses a responsive width.</DsTypography>
					<DsTypography variant="body-md-reg">Large screens: 480px. Medium screens: 240px.</DsTypography>

					<DsButton size="small">Primary Action</DsButton>
				</DsPanel>
			</>
		);
	},
}`,...x.parameters?.docs?.source},description:{story:"The `width` prop accepts a `ResponsiveValue` so the panel can widen on large\nscreens and narrow on medium ones without extra layout code.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [panelVariant, setPanelVariant] = useState<DsPanelVariant>('docked');
		const [activeStep, setActiveStep] = useState(0);

		const isFloating = panelVariant === 'floating';

		const togglePanelVariant = () => {
			setPanelVariant(isFloating ? 'docked' : 'floating');
		};

		const steps = [
			{ label: 'Configure network', description: 'Set up interfaces and routing policies' },
			{ label: 'Assign resources', description: 'Allocate compute and storage for the deployment' },
			{ label: 'Review & deploy', description: 'Verify configuration and launch' },
		];

		return (
			<div className={styles.draggableCanvas}>
				<DsPanel
					open
					variant={panelVariant}
					draggable={isFloating}
					disablePadding={isFloating}
					slotProps={{
						collapseButton: {
							onClick: togglePanelVariant,
							collapsed: isFloating,
						},
					}}
				>
					<DsStepper
						count={steps.length}
						activeStep={activeStep}
						onStepChange={({ step }) => setActiveStep(step)}
						variant={isFloating ? 'single' : undefined}
						floating={isFloating}
					>
						{steps.map((s, index) => (
							<DsStep index={index} key={index}>
								<DsStepContent
									index={index}
									label={s.label}
									description={s.description}
									actions={
										<DsNextStepButton>{index === steps.length - 1 ? 'Deploy' : 'Next'}</DsNextStepButton>
									}
								/>
							</DsStep>
						))}
					</DsStepper>
				</DsPanel>
			</div>
		);
	},
}`,...S.parameters?.docs?.source},description:{story:"Toggling the collapse button switches the panel between `docked` and\n`floating`. The floating variant is draggable and drops its inner padding so a\n`DsStepper` can bleed to the edges.",...S.parameters?.docs?.description}}}})))()}w();export{b as Default,S as Draggable,x as Responsive,C as __namedExportsOrder,y as default};