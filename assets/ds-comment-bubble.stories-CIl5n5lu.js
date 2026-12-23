import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-jYofqBl4.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./react-D_lY8FQD.js";import{n as a,t as o}from"./ds-typography-DeKxdq39.js";import{n as s,t as c}from"./ds-stack-CP3NqCpu.js";import{n as l,t as u}from"./ds-comment-bubble-BfACQAFb.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{r(),d=i(),u(),s(),o(),f=t(),n(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},h=(e={})=>({id:`comment-1`,numericId:63,author:m,createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,messages:[{id:`msg-1`,author:m,content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`That makes sense. I can help coordinate with the team to identify blockers.`,createdAt:new Date(`2026-02-09T11:00:00Z`)}],...e}),g={title:`Components/Comments/CommentBubble`,component:l,parameters:{layout:`centered`},argTypes:{hideActionRequired:{control:`boolean`},actionRequired:{control:`boolean`},value:{control:`text`},comment:{table:{disable:!0}},currentUser:{table:{disable:!0}},className:{table:{disable:!0}},style:{table:{disable:!0}}},args:{referenceTag:`Resource allocation`,onSend:p(),onClose:p(),onValueChange:p(),onActionRequiredChange:p()}},_={args:{value:``}},v={args:{value:`This is a new comment...`}},y={args:{value:`This needs attention!`,actionRequired:!0}},b={args:{value:`This is a new comment...`,hideActionRequired:!0}},x={args:{onResolve:p(),onEdit:p(),onDelete:p(),currentUser:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},comment:{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0},{id:`msg-2`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`That makes sense. I can help coordinate with the team to identify blockers.`,createdAt:new Date(`2026-02-09T11:00:00Z`)}]}}},S={args:{onResolve:p(),onEdit:p(),onDelete:p(),actionRequired:!0,currentUser:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},comment:{id:`comment-1`,numericId:63,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},createdAt:new Date(`2026-02-09T09:00:00Z`),isResolved:!1,messages:[{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=1`},content:`We need to review the resource allocation for this project.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isInitialMessage:!0}]}}},C={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>f.jsxs(c,{gap:`var(--xl)`,alignItems:`flex-start`,children:[f.jsxs(c,{direction:`column`,gap:`var(--sm)`,children:[f.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Initial`}),f.jsx(l,{value:``})]}),f.jsxs(c,{direction:`column`,gap:`var(--sm)`,children:[f.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Typing`}),f.jsx(l,{value:`This is a comment...`})]}),f.jsxs(c,{direction:`column`,gap:`var(--sm)`,children:[f.jsx(a,{variant:`body-sm-md`,color:`secondary`,children:`Thread`}),f.jsx(l,{comment:h(),currentUser:m})]})]})},w=800,T={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=d.useState(``),[n,r]=d.useState(!1),[i,a]=d.useState(void 0),o=(e,n)=>{a(t=>{let i={id:`msg-${String(Date.now())}`,author:m,content:e,createdAt:new Date};return t?{...t,messages:[...t.messages,i]}:(r(n),{id:`comment-1`,numericId:63,author:m,createdAt:new Date,isResolved:!1,messages:[{...i,isInitialMessage:!0}]})}),t(``)},s=async(e,t)=>{await new Promise(e=>setTimeout(e,w)),a(n=>n&&{...n,messages:n.messages.map(n=>n.id===e?{...n,content:t}:n)})},c=e=>{a(t=>t&&{...t,messages:t.messages.filter(t=>t.id!==e)})},u=e=>{a(t=>t&&{...t,isResolved:e})};return f.jsx(l,{comment:i,currentUser:m,referenceTag:`Resource allocation`,value:e,onValueChange:t,actionRequired:n,onActionRequiredChange:r,onSend:o,onEditMessage:s,onDeleteMessage:c,onMessageMarkUnread:p(),onMessageResolved:p(),onClose:()=>{a(void 0),t(``),r(!1)},onResolve:()=>u(!0),onUnresolve:()=>u(!1),onEdit:p(),onToggleActionRequired:p(),onForward:p(),onMarkUnread:p(),onCopyLink:p(),onDelete:p()})}},E=[`Initial`,`Typing`,`TypingWithActionRequired`,`HiddenActionRequired`,`Thread`,`ThreadWithActionRequired`,`AllStates`,`Interactive`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		value: '',
	},
}`,..._.parameters?.docs?.source},description:{story:`Empty bubble for composing a new comment. The send button stays disabled until
the viewer types.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: {
		value: 'This is a new comment...',
	},
}`,...v.parameters?.docs?.source},description:{story:`As the viewer types, the bubble expands and reveals the action-required checkbox
and an enabled send button.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		value: 'This needs attention!',
		actionRequired: true,
	},
}`,...y.parameters?.docs?.source},description:{story:`The composer with the action-required flag checked.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		value: 'This is a new comment...',
		hideActionRequired: true,
	},
}`,...b.parameters?.docs?.source},description:{story:"Hide the action-required affordance entirely with `hideActionRequired` when the\nflow does not use it.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		onResolve: fn(),
		onEdit: fn(),
		onDelete: fn(),
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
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
					content: 'That makes sense. I can help coordinate with the team to identify blockers.',
					createdAt: new Date('2026-02-09T11:00:00Z'),
				},
			],
		},
	},
}`,...x.parameters?.docs?.source},description:{story:"Existing thread view. Pass a `comment` and the `currentUser` to render messages\nwith a reply composer.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		onResolve: fn(),
		onEdit: fn(),
		onDelete: fn(),
		actionRequired: true,
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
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
			],
		},
	},
}`,...S.parameters?.docs?.source},description:{story:`A thread flagged as requiring action shows the action-required treatment in the
header.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<DsStack gap="var(--xl)" alignItems="flex-start">
			<DsStack direction="column" gap="var(--sm)">
				<DsTypography variant="body-sm-md" color="secondary">
					Initial
				</DsTypography>
				<DsCommentBubble value="" />
			</DsStack>
			<DsStack direction="column" gap="var(--sm)">
				<DsTypography variant="body-sm-md" color="secondary">
					Typing
				</DsTypography>
				<DsCommentBubble value="This is a comment..." />
			</DsStack>
			<DsStack direction="column" gap="var(--sm)">
				<DsTypography variant="body-sm-md" color="secondary">
					Thread
				</DsTypography>
				<DsCommentBubble comment={createMockComment()} currentUser={currentUser} />
			</DsStack>
		</DsStack>
	),
}`,...C.parameters?.docs?.source},description:{story:`The main bubble states side by side for visual comparison.`,...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function InteractiveStory() {
		const [value, setValue] = useState('');
		const [actionRequired, setActionRequired] = useState(false);
		const [comment, setComment] = useState<CommentData | undefined>(undefined);

		const handleSend = (content: string, isActionRequired: boolean) => {
			setComment((prev) => {
				const message = {
					id: \`msg-\${String(Date.now())}\`,
					author: currentUser,
					content,
					createdAt: new Date(),
				};

				if (!prev) {
					setActionRequired(isActionRequired);
					return {
						id: 'comment-1',
						numericId: 63,
						author: currentUser,
						createdAt: new Date(),
						isResolved: false,
						messages: [{ ...message, isInitialMessage: true }],
					};
				}

				return { ...prev, messages: [...prev.messages, message] };
			});
			setValue('');
		};

		const handleEditMessage = async (messageId: string, newContent: string) => {
			await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_MS));

			setComment((prev) =>
				prev
					? {
							...prev,
							messages: prev.messages.map((msg) =>
								msg.id === messageId ? { ...msg, content: newContent } : msg,
							),
						}
					: prev,
			);
		};

		const handleDeleteMessage = (messageId: string) => {
			setComment((prev) =>
				prev ? { ...prev, messages: prev.messages.filter((msg) => msg.id !== messageId) } : prev,
			);
		};

		const handleResolvedChange = (isResolved: boolean) => {
			setComment((prev) => (prev ? { ...prev, isResolved } : prev));
		};

		const handleClose = () => {
			setComment(undefined);
			setValue('');
			setActionRequired(false);
		};

		return (
			<DsCommentBubble
				comment={comment}
				currentUser={currentUser}
				referenceTag="Resource allocation"
				value={value}
				onValueChange={setValue}
				actionRequired={actionRequired}
				onActionRequiredChange={setActionRequired}
				onSend={handleSend}
				onEditMessage={handleEditMessage}
				onDeleteMessage={handleDeleteMessage}
				onMessageMarkUnread={fn()}
				onMessageResolved={fn()}
				onClose={handleClose}
				onResolve={() => handleResolvedChange(true)}
				onUnresolve={() => handleResolvedChange(false)}
				onEdit={fn()}
				onToggleActionRequired={fn()}
				onForward={fn()}
				onMarkUnread={fn()}
				onCopyLink={fn()}
				onDelete={fn()}
			/>
		);
	},
}`,...T.parameters?.docs?.source},description:{story:`Fully interactive flow: type to compose, send to create a thread, then add replies,
edit (saving takes a moment) or delete messages, and resolve or unresolve the thread.`,...T.parameters?.docs?.description}}}})))()}D();export{C as AllStates,b as HiddenActionRequired,_ as Initial,T as Interactive,x as Thread,S as ThreadWithActionRequired,v as Typing,y as TypingWithActionRequired,E as __namedExportsOrder,g as default};