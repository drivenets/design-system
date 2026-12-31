import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Dv8CcsZY.js";import{t as e}from"./react-DDri-pVZ.js";import{n as r}from"./classnames-CkMYu7oP.js";import{t as i}from"./ds-modal-CoxKXwk0.js";import{t as a}from"./ds-modal-D5V4ZtQR.js";import{n as o,t as s}from"./ds-button-D50WsiVI.js";var c,l,u,d;function f(){return(f=n((()=>{c=r(),a(),l=t(),u=n=>{let t=c.c(2),e;return t[0]===n?e=t[1]:(e=l.jsx(i,{columns:4,closeOnEscape:!0,closeOnInteractOutside:!0,...n}),t[0]=n,t[1]=e),e},d=Object.assign(u,{displayName:`DsConfirmation`,Header:i.Header,Title:i.Title,CloseTrigger:i.CloseTrigger,Body:i.Body,Footer:i.Footer,Actions:i.Actions}),u.__docgenInfo={description:``,methods:[],displayName:`DsConfirmationRoot`,props:{open:{required:!0,tsType:{name:`boolean`},description:`Whether the modal is open`},onOpenChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Callback when modal open state changes
@param open - whether the modal is open`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Additional CSS styles`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class name`},children:{required:!0,tsType:{name:`ReactNode`},description:`Modal body content`}}}})))()}var p,m,h,g,_,v;function y(){return(y=n((()=>{p=`_customBodyContainer_1i6r5_1`,m=`_customBodyText_1i6r5_7`,h=`_radioGroup_1i6r5_12`,g=`_radioLabel_1i6r5_18`,_=`_infoNote_1i6r5_25`,v={customBodyContainer:p,customBodyText:m,radioGroup:h,radioLabel:g,infoNote:_}})))()}var b,x,S,C,w,T,E,D;function O(){return(O=n((()=>{b=e(),f(),s(),y(),x=t(),S={title:`Components/Confirmation (Deprecated)`,component:d,tags:[`deprecated`],parameters:{docs:{description:{component:`@deprecated This component is deprecated. Use DsModal instead.
@see {@link ../ds-modal/ds-modal.stories} for examples of the replacement component.`}},layout:`centered`},argTypes:{open:{control:{type:`boolean`}}}},C={render:function(){let[n,t]=b.useState(!1);return x.jsxs(x.Fragment,{children:[x.jsx(o,{onClick:()=>t(!0),children:`Open Confirmation`}),x.jsxs(d,{open:n,onOpenChange:t,children:[x.jsxs(d.Header,{children:[x.jsx(d.Title,{children:`Confirm Action`}),x.jsx(d.CloseTrigger,{})]}),x.jsx(d.Body,{children:`Are you sure you want to proceed with this action?`}),x.jsx(d.Footer,{children:x.jsxs(d.Actions,{children:[x.jsx(o,{design:`v1.2`,buttonType:`secondary`,size:`large`,onClick:()=>{console.log(`Reject clicked`),t(!1)},children:`No`}),x.jsx(o,{design:`v1.2`,variant:`filled`,size:`large`,onClick:()=>{console.log(`Accept clicked`),t(!1)},children:`Yes`})]})})]})]})}},w={render:function(){let[n,t]=b.useState(!1);return x.jsxs(x.Fragment,{children:[x.jsx(o,{onClick:()=>t(!0),children:`Open Confirmation`}),x.jsxs(d,{open:n,onOpenChange:t,children:[x.jsxs(d.Header,{children:[x.jsx(d.Title,{children:`Save Changes`}),x.jsx(d.CloseTrigger,{})]}),x.jsx(d.Body,{children:`Do you want to save your changes before closing?`}),x.jsxs(d.Footer,{children:[x.jsx(o,{design:`v1.2`,buttonType:`tertiary`,size:`large`,onClick:()=>{console.log(`Cancel clicked`),t(!1)},children:`Cancel`}),x.jsxs(d.Actions,{children:[x.jsx(o,{design:`v1.2`,buttonType:`secondary`,size:`large`,onClick:()=>{console.log(`Discard clicked`),t(!1)},children:`Discard`}),x.jsx(o,{design:`v1.2`,variant:`filled`,size:`large`,onClick:()=>{console.log(`Save clicked`),t(!1)},children:`Save`})]})]})]})]})}},T={render:function(){let[n,t]=b.useState(!1);return x.jsxs(x.Fragment,{children:[x.jsx(o,{onClick:()=>t(!0),children:`Open Confirmation`}),x.jsxs(d,{open:n,onOpenChange:t,children:[x.jsxs(d.Header,{children:[x.jsx(d.Title,{children:`Delete Item`}),x.jsx(d.CloseTrigger,{})]}),x.jsx(d.Body,{children:`Are you sure you want to delete this item? This action cannot be undone.`}),x.jsx(d.Footer,{children:x.jsxs(d.Actions,{children:[x.jsx(o,{design:`v1.2`,buttonType:`secondary`,size:`large`,onClick:()=>{console.log(`Cancel clicked`),t(!1)},children:`Cancel`}),x.jsx(o,{design:`v1.2`,variant:`danger`,size:`large`,onClick:()=>{console.log(`Delete clicked`),t(!1)},children:`Delete`})]})})]})]})}},E={render:function(){let[n,t]=b.useState(!1),[e,r]=b.useState(`option1`);return x.jsxs(x.Fragment,{children:[x.jsx(o,{onClick:()=>t(!0),children:`Open Custom Confirmation`}),x.jsxs(d,{style:{maxBlockSize:`none`},open:n,onOpenChange:t,children:[x.jsxs(d.Header,{children:[x.jsx(d.Title,{children:`Advanced Configuration`}),x.jsx(d.CloseTrigger,{})]}),x.jsx(d.Body,{children:x.jsxs(`div`,{className:v.customBodyContainer,children:[x.jsx(`p`,{className:v.customBodyText,children:`Please select your preferred configuration option:`}),x.jsxs(`div`,{className:v.radioGroup,children:[x.jsxs(`label`,{className:v.radioLabel,children:[x.jsx(`input`,{type:`radio`,name:`config-option`,value:`option1`,checked:e===`option1`,onChange:n=>r(n.target.value)}),x.jsx(`span`,{children:`Standard configuration (recommended)`})]}),x.jsxs(`label`,{className:v.radioLabel,children:[x.jsx(`input`,{type:`radio`,name:`config-option`,value:`option2`,checked:e===`option2`,onChange:n=>r(n.target.value)}),x.jsx(`span`,{children:`Advanced configuration with custom settings`})]}),x.jsxs(`label`,{className:v.radioLabel,children:[x.jsx(`input`,{type:`radio`,name:`config-option`,value:`option3`,checked:e===`option3`,onChange:n=>r(n.target.value)}),x.jsx(`span`,{children:`Custom configuration (manual setup)`})]})]}),x.jsxs(`div`,{className:v.infoNote,children:[x.jsx(`strong`,{children:`Note:`}),` This action will apply the selected configuration to your current project. You can change this setting later in the project settings.`]})]})}),x.jsx(d.Footer,{children:x.jsxs(d.Actions,{children:[x.jsx(o,{design:`v1.2`,buttonType:`secondary`,size:`large`,onClick:()=>{console.log(`Cancel clicked`),t(!1)},children:`Cancel`}),x.jsx(o,{design:`v1.2`,variant:`filled`,size:`large`,onClick:()=>{console.log(`Apply configuration:`,e),t(!1)},children:`Apply Configuration`})]})})]})]})}},D=[`Default`,`WithCancel`,`Danger`,`CustomBody`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [open, setOpen] = useState(false);
		return (
			<>
				<DsButton onClick={() => setOpen(true)}>Open Confirmation</DsButton>
				<DsConfirmation open={open} onOpenChange={setOpen}>
					<DsConfirmation.Header>
						<DsConfirmation.Title>Confirm Action</DsConfirmation.Title>
						<DsConfirmation.CloseTrigger />
					</DsConfirmation.Header>
					<DsConfirmation.Body>Are you sure you want to proceed with this action?</DsConfirmation.Body>
					<DsConfirmation.Footer>
						<DsConfirmation.Actions>
							<DsButton
								design="v1.2"
								buttonType="secondary"
								size="large"
								onClick={() => {
									console.log('Reject clicked');
									setOpen(false);
								}}
							>
								No
							</DsButton>
							<DsButton
								design="v1.2"
								variant="filled"
								size="large"
								onClick={() => {
									console.log('Accept clicked');
									setOpen(false);
								}}
							>
								Yes
							</DsButton>
						</DsConfirmation.Actions>
					</DsConfirmation.Footer>
				</DsConfirmation>
			</>
		);
	},
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [open, setOpen] = useState(false);
		return (
			<>
				<DsButton onClick={() => setOpen(true)}>Open Confirmation</DsButton>
				<DsConfirmation open={open} onOpenChange={setOpen}>
					<DsConfirmation.Header>
						<DsConfirmation.Title>Save Changes</DsConfirmation.Title>
						<DsConfirmation.CloseTrigger />
					</DsConfirmation.Header>
					<DsConfirmation.Body>Do you want to save your changes before closing?</DsConfirmation.Body>
					<DsConfirmation.Footer>
						<DsButton
							design="v1.2"
							buttonType="tertiary"
							size="large"
							onClick={() => {
								console.log('Cancel clicked');
								setOpen(false);
							}}
						>
							Cancel
						</DsButton>
						<DsConfirmation.Actions>
							<DsButton
								design="v1.2"
								buttonType="secondary"
								size="large"
								onClick={() => {
									console.log('Discard clicked');
									setOpen(false);
								}}
							>
								Discard
							</DsButton>
							<DsButton
								design="v1.2"
								variant="filled"
								size="large"
								onClick={() => {
									console.log('Save clicked');
									setOpen(false);
								}}
							>
								Save
							</DsButton>
						</DsConfirmation.Actions>
					</DsConfirmation.Footer>
				</DsConfirmation>
			</>
		);
	},
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [open, setOpen] = useState(false);
		return (
			<>
				<DsButton onClick={() => setOpen(true)}>Open Confirmation</DsButton>
				<DsConfirmation open={open} onOpenChange={setOpen}>
					<DsConfirmation.Header>
						<DsConfirmation.Title>Delete Item</DsConfirmation.Title>
						<DsConfirmation.CloseTrigger />
					</DsConfirmation.Header>
					<DsConfirmation.Body>
						Are you sure you want to delete this item? This action cannot be undone.
					</DsConfirmation.Body>
					<DsConfirmation.Footer>
						<DsConfirmation.Actions>
							<DsButton
								design="v1.2"
								buttonType="secondary"
								size="large"
								onClick={() => {
									console.log('Cancel clicked');
									setOpen(false);
								}}
							>
								Cancel
							</DsButton>
							<DsButton
								design="v1.2"
								variant="danger"
								size="large"
								onClick={() => {
									console.log('Delete clicked');
									setOpen(false);
								}}
							>
								Delete
							</DsButton>
						</DsConfirmation.Actions>
					</DsConfirmation.Footer>
				</DsConfirmation>
			</>
		);
	},
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [open, setOpen] = useState(false);
		const [selectedOption, setSelectedOption] = useState('option1');

		return (
			<>
				<DsButton onClick={() => setOpen(true)}>Open Custom Confirmation</DsButton>
				<DsConfirmation style={{ maxBlockSize: 'none' }} open={open} onOpenChange={setOpen}>
					<DsConfirmation.Header>
						<DsConfirmation.Title>Advanced Configuration</DsConfirmation.Title>
						<DsConfirmation.CloseTrigger />
					</DsConfirmation.Header>
					<DsConfirmation.Body>
						<div className={styles.customBodyContainer}>
							<p className={styles.customBodyText}>Please select your preferred configuration option:</p>
							<div className={styles.radioGroup}>
								<label className={styles.radioLabel}>
									<input
										type="radio"
										name="config-option"
										value="option1"
										checked={selectedOption === 'option1'}
										onChange={(e) => setSelectedOption(e.target.value)}
									/>
									<span>Standard configuration (recommended)</span>
								</label>
								<label className={styles.radioLabel}>
									<input
										type="radio"
										name="config-option"
										value="option2"
										checked={selectedOption === 'option2'}
										onChange={(e) => setSelectedOption(e.target.value)}
									/>
									<span>Advanced configuration with custom settings</span>
								</label>
								<label className={styles.radioLabel}>
									<input
										type="radio"
										name="config-option"
										value="option3"
										checked={selectedOption === 'option3'}
										onChange={(e) => setSelectedOption(e.target.value)}
									/>
									<span>Custom configuration (manual setup)</span>
								</label>
							</div>
							<div className={styles.infoNote}>
								<strong>Note:</strong> This action will apply the selected configuration to your current
								project. You can change this setting later in the project settings.
							</div>
						</div>
					</DsConfirmation.Body>
					<DsConfirmation.Footer>
						<DsConfirmation.Actions>
							<DsButton
								design="v1.2"
								buttonType="secondary"
								size="large"
								onClick={() => {
									console.log('Cancel clicked');
									setOpen(false);
								}}
							>
								Cancel
							</DsButton>
							<DsButton
								design="v1.2"
								variant="filled"
								size="large"
								onClick={() => {
									console.log('Apply configuration:', selectedOption);
									setOpen(false);
								}}
							>
								Apply Configuration
							</DsButton>
						</DsConfirmation.Actions>
					</DsConfirmation.Footer>
				</DsConfirmation>
			</>
		);
	},
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as CustomBody,T as Danger,C as Default,w as WithCancel,D as __namedExportsOrder,S as default};