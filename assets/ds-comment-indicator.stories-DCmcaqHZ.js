import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-jnSMpHZ3.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./react-D_lY8FQD.js";import{n as o,t as s}from"./classnames-D2X9qOfg.js";import{n as c,t as l}from"./tooltip-trigger-context-CHfJW2Ak.js";import{n as u,t as d}from"./ds-tooltip-DK5X82dK.js";import{i as f}from"./ds-avatar.types-DMUoDEPF.js";import{n as p,t as m}from"./ds-typography-_FQxZiVx.js";import{n as h,t as g}from"./ds-stack-C8CcebJ6.js";import{t as _}from"./ds-avatar-BTf7MJ--.js";import{n as v,t as y}from"./ds-comment-bubble-C_Z3mXXt.js";var b,x,S,C,w,T,E;function D(){return(D=t((()=>{b=`_indicator_dj7gf_1`,x=`_actionRequired_dj7gf_23`,S=`_placeholder_dj7gf_28`,C=`_plusIcon_dj7gf_28`,w=`_avatar_dj7gf_48`,T=`_noAvatarTooltip_dj7gf_55`,E={indicator:b,actionRequired:x,placeholder:S,plusIcon:C,avatar:w,noAvatarTooltip:T}})))()}var O,k,A,j,M;function N(){return(N=t((()=>{O=o(),k=a(),A=e(s(),1),D(),_(),c(),j=n(),M=e=>{let t=O.c(25),n,r,i,a,o,s,c,u;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5],s=t[6],c=t[7],u=t[8]):({type:u,avatarSrc:r,avatarName:c,"aria-label":n,ref:a,className:i,style:s,...o}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o,t[6]=s,t[7]=c,t[8]=u);let d=c===void 0?``:c,p=k.useContext(l)!==null,m=u===`action-required`,h=!m&&u!=="default",g=n??(h?`Add comment`:`View comment`),_,v,y;return t[9]!==i||t[10]!==m||t[11]!==h?(_=(0,A.default)(E.indicator,{[E.placeholder]:h,[E.actionRequired]:m},i),t[9]=i,t[10]=m,t[11]=h,t[12]=_):_=t[12],t[13]!==d||t[14]!==r||t[15]!==p||t[16]!==h?(v=h?j.jsx(`span`,{className:E.plusIcon,children:`+`}):j.jsx(f,{src:r,name:d,size:`sm`,className:(0,A.default)(E.avatar,{[E.noAvatarTooltip]:p})}),t[13]=d,t[14]=r,t[15]=p,t[16]=h,t[17]=v):v=t[17],t[18]!==a||t[19]!==o||t[20]!==s||t[21]!==g||t[22]!==_||t[23]!==v?(y=j.jsx(`button`,{...o,"aria-label":g,ref:a,type:`button`,className:_,style:s,children:v}),t[18]=a,t[19]=o,t[20]=s,t[21]=g,t[22]=_,t[23]=v,t[24]=y):y=t[24],y},M.displayName=`DsCommentIndicator`,M.__docgenInfo={description:``,methods:[],displayName:`DsCommentIndicator`,props:{id:{required:!1,tsType:{name:`string`},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLButtonElement`}],raw:`Ref<HTMLButtonElement>`},description:`Ref forwarded to the indicator root button element`},dir:{required:!1,tsType:{name:`union`,raw:`'ltr' | 'rtl'`,elements:[{name:`literal`,value:`'ltr'`},{name:`literal`,value:`'rtl'`}]},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:``},"aria-haspopup":{required:!1,tsType:{name:`AriaAttributes['aria-haspopup']`,raw:`AriaAttributes['aria-haspopup']`},description:``},"aria-expanded":{required:!1,tsType:{name:`AriaAttributes['aria-expanded']`,raw:`AriaAttributes['aria-expanded']`},description:``},"aria-controls":{required:!1,tsType:{name:`string`},description:``},"aria-describedby":{required:!1,tsType:{name:`string`},description:``},"data-state":{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`DsAsChildTriggerProps['onClick']`,raw:`DsAsChildTriggerProps<HTMLButtonElement>['onClick']`},description:`Called when the indicator is clicked (e.g., to open the comment bubble)`},onPointerDown:{required:!1,tsType:{name:`PointerEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`PointerEventHandler<T>`},description:``},onPointerEnter:{required:!1,tsType:{name:`PointerEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`PointerEventHandler<T>`},description:``},onPointerLeave:{required:!1,tsType:{name:`PointerEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`PointerEventHandler<T>`},description:``},onPointerMove:{required:!1,tsType:{name:`PointerEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`PointerEventHandler<T>`},description:``},onPointerOver:{required:!1,tsType:{name:`PointerEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`PointerEventHandler<T>`},description:``},onPointerCancel:{required:!1,tsType:{name:`PointerEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`PointerEventHandler<T>`},description:``},onFocus:{required:!1,tsType:{name:`FocusEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`FocusEventHandler<T>`},description:``},onBlur:{required:!1,tsType:{name:`FocusEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`FocusEventHandler<T>`},description:``},onKeyDown:{required:!1,tsType:{name:`KeyboardEventHandler`,elements:[{name:`HTMLButtonElement`}],raw:`KeyboardEventHandler<T>`},description:``},type:{required:!1,tsType:{name:`union`,raw:`'placeholder' | 'default' | 'action-required'`,elements:[{name:`literal`,value:`'placeholder'`},{name:`literal`,value:`'default'`},{name:`literal`,value:`'action-required'`}]},description:'Visual state of the indicator:\n- `placeholder`: dashed outline for "click here to add a comment" affordances\n- `default`: filled pin showing an existing comment\n- `action-required`: emphasized pin for comments flagged as requiring action\n@default placeholder'},avatarSrc:{required:!1,tsType:{name:`string`},description:`Optional URL to the author's avatar image shown inside the pin`},avatarName:{required:!1,tsType:{name:`string`},description:"Author display name used to derive fallback avatar initials when `avatarSrc`\nis not provided",defaultValue:{value:`''`,computed:!1}},"aria-label":{required:!1,tsType:{name:`string`},description:"Accessible name.\n@default 'Add comment' for `placeholder`, otherwise 'View comment'"},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class name applied to the indicator root`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Inline styles applied to the indicator root`}},composes:[`Omit`]}})))()}function P(){return(P=t((()=>{N()})))()}var F,I,L;function R(){return(R=t((()=>{F=`_indicatorWrapper_1keh7_1`,I=`_bubbleWrapper_1keh7_9`,L={indicatorWrapper:F,bubbleWrapper:I}})))()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{i(),z=a(),P(),y(),h(),d(),m(),R(),B=n(),r(),{fn:V}=__STORYBOOK_MODULE_TEST__,H={title:`Components/Comments/CommentIndicator`,component:M,parameters:{layout:`centered`},argTypes:{type:{control:`select`,options:[`placeholder`,`default`,`action-required`]},className:{table:{disable:!0}},style:{table:{disable:!0}}},args:{onClick:V()}},U={args:{type:`default`,avatarSrc:`https://i.pravatar.cc/40?img=1`}},W={args:{type:`placeholder`}},G={args:{type:`action-required`,avatarSrc:`https://i.pravatar.cc/40?img=2`}},K={args:{type:`default`,avatarSrc:`https://i.pravatar.cc/40?img=1`},render:e=>B.jsx(u,{content:`2 unread replies`,children:B.jsx(M,{...e})})},q={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>B.jsxs(g,{gap:`var(--2xl)`,alignItems:`flex-start`,children:[B.jsxs(g,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,children:[B.jsx(p,{variant:`body-sm-md`,color:`secondary`,children:`Placeholder`}),B.jsx(M,{type:`placeholder`,onClick:V()})]}),B.jsxs(g,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,children:[B.jsx(p,{variant:`body-sm-md`,color:`secondary`,children:`Default`}),B.jsx(M,{type:`default`,avatarSrc:`https://i.pravatar.cc/40?img=1`,onClick:V()})]}),B.jsxs(g,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,children:[B.jsx(p,{variant:`body-sm-md`,color:`secondary`,children:`Action required`}),B.jsx(M,{type:`action-required`,avatarSrc:`https://i.pravatar.cc/40?img=2`,onClick:V()})]})]})},J={id:`user-1`,name:`You`,avatarSrc:`https://i.pravatar.cc/40?img=1`},Y=()=>({id:`comment-1`,numericId:42,author:{id:`user-2`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},createdAt:new Date(Date.now()-864e5),isResolved:!1,messages:[{id:`msg-1`,author:{id:`user-2`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`This is the initial comment message.`,createdAt:new Date(Date.now()-864e5),isInitialMessage:!0},{id:`msg-2`,author:J,content:`Thank you for the feedback!`,createdAt:new Date(Date.now()-432e5)}]}),X={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=z.useState(!1),[n,r]=z.useState(``),[i,a]=z.useState(!1),[o,s]=z.useState(void 0);return B.jsxs(g,{direction:`column`,gap:`var(--standard)`,alignItems:`center`,children:[B.jsx(p,{variant:`body-sm-reg`,color:`secondary`,children:`Click the "+" indicator to open an empty bubble, then send a message to create a thread.`}),B.jsxs(`div`,{className:L.indicatorWrapper,children:[B.jsx(M,{type:`placeholder`,onClick:()=>t(e=>!e)}),e&&B.jsx(`div`,{className:L.bubbleWrapper,children:B.jsx(v,{comment:o,currentUser:J,referenceTag:`Resource allocation`,value:n,onValueChange:r,actionRequired:i,onActionRequiredChange:a,onSend:(e,t)=>{s(n=>{let r={id:`msg-${String(Date.now())}`,author:J,content:e,createdAt:new Date};return n?{...n,messages:[...n.messages,r]}:(a(t),{id:`comment-1`,numericId:42,author:J,createdAt:new Date,isResolved:!1,messages:[{...r,isInitialMessage:!0}]})}),r(``)},onClose:()=>{s(void 0),r(``),a(!1),t(!1)},onResolve:V(),onForward:V(),onMarkUnread:V(),onCopyLink:V(),onDelete:V()})})]})]})}},Z={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=z.useState(!1),[n,r]=z.useState(``),[i,a]=z.useState(!1),[o,s]=z.useState(Y());return B.jsxs(g,{direction:`column`,gap:`var(--standard)`,alignItems:`center`,children:[B.jsx(p,{variant:`body-sm-reg`,color:`secondary`,children:`Click the avatar indicator to view the existing thread and add replies.`}),B.jsxs(`div`,{className:L.indicatorWrapper,children:[B.jsx(M,{type:`default`,avatarSrc:o.author.avatarSrc,onClick:()=>t(e=>!e)}),e&&B.jsx(`div`,{className:L.bubbleWrapper,children:B.jsx(v,{comment:o,currentUser:J,referenceTag:`Resource allocation`,value:n,onValueChange:r,actionRequired:i,onActionRequiredChange:a,onSend:e=>{s(t=>({...t,messages:[...t.messages,{id:`msg-${String(Date.now())}`,author:J,content:e,createdAt:new Date}]})),r(``)},onClose:()=>t(!1),onResolve:V(),onForward:V(),onMarkUnread:V(),onCopyLink:V(),onDelete:V()})})]})]})}},Q=[`Default`,`Placeholder`,`ActionRequired`,`WithTooltip`,`AllTypes`,`WithEmptyBubble`,`WithExistingComments`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'default',
		avatarSrc: 'https://i.pravatar.cc/40?img=1',
	},
}`,...U.parameters?.docs?.source},description:{story:`Filled pin showing the avatar of an existing comment's author. Use when an entity
already has a comment thread and no action is pending.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'placeholder',
	},
}`,...W.parameters?.docs?.source},description:{story:`Dashed "+" affordance inviting the user to start a new comment. Typically revealed
on hover over an entity that supports comments.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'action-required',
		avatarSrc: 'https://i.pravatar.cc/40?img=2',
	},
}`,...G.parameters?.docs?.source},description:{story:`Emphasized pin for comments flagged as requiring action, so they stand out from
regular threads.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'default',
		avatarSrc: 'https://i.pravatar.cc/40?img=1',
	},
	render: (args) => (
		<DsTooltip content="2 unread replies">
			<DsCommentIndicator {...args} />
		</DsTooltip>
	),
}`,...K.parameters?.docs?.source},description:{story:"Wrap the indicator in `DsTooltip` to show your own hint instead of the author's name.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<DsStack gap="var(--2xl)" alignItems="flex-start">
			<DsStack direction="column" gap="var(--sm)" alignItems="center">
				<DsTypography variant="body-sm-md" color="secondary">
					Placeholder
				</DsTypography>
				<DsCommentIndicator type="placeholder" onClick={fn()} />
			</DsStack>
			<DsStack direction="column" gap="var(--sm)" alignItems="center">
				<DsTypography variant="body-sm-md" color="secondary">
					Default
				</DsTypography>
				<DsCommentIndicator type="default" avatarSrc="https://i.pravatar.cc/40?img=1" onClick={fn()} />
			</DsStack>
			<DsStack direction="column" gap="var(--sm)" alignItems="center">
				<DsTypography variant="body-sm-md" color="secondary">
					Action required
				</DsTypography>
				<DsCommentIndicator
					type="action-required"
					avatarSrc="https://i.pravatar.cc/40?img=2"
					onClick={fn()}
				/>
			</DsStack>
		</DsStack>
	),
}`,...q.parameters?.docs?.source},description:{story:`All indicator types side by side for visual comparison.`,...q.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function WithEmptyBubbleStory() {
		const [isOpen, setIsOpen] = useState(false);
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
						numericId: 42,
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

		const handleClose = () => {
			setComment(undefined);
			setValue('');
			setActionRequired(false);
			setIsOpen(false);
		};

		return (
			<DsStack direction="column" gap="var(--standard)" alignItems="center">
				<DsTypography variant="body-sm-reg" color="secondary">
					{'Click the "+" indicator to open an empty bubble, then send a message to create a thread.'}
				</DsTypography>
				<div className={styles.indicatorWrapper}>
					<DsCommentIndicator type="placeholder" onClick={() => setIsOpen((open) => !open)} />
					{isOpen && (
						<div className={styles.bubbleWrapper}>
							<DsCommentBubble
								comment={comment}
								currentUser={currentUser}
								referenceTag="Resource allocation"
								value={value}
								onValueChange={setValue}
								actionRequired={actionRequired}
								onActionRequiredChange={setActionRequired}
								onSend={handleSend}
								onClose={handleClose}
								onResolve={fn()}
								onForward={fn()}
								onMarkUnread={fn()}
								onCopyLink={fn()}
								onDelete={fn()}
							/>
						</div>
					)}
				</div>
			</DsStack>
		);
	},
}`,...X.parameters?.docs?.source},description:{story:`Integration demo: a placeholder indicator opens an empty bubble on click, then the
bubble transitions from typing to a live thread as messages are sent.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function WithExistingCommentsStory() {
		const [isOpen, setIsOpen] = useState(false);
		const [value, setValue] = useState('');
		const [actionRequired, setActionRequired] = useState(false);
		const [comment, setComment] = useState(createMockComment());

		const handleSend = (content: string) => {
			setComment((prev) => ({
				...prev,
				messages: [
					...prev.messages,
					{ id: \`msg-\${String(Date.now())}\`, author: currentUser, content, createdAt: new Date() },
				],
			}));
			setValue('');
		};

		return (
			<DsStack direction="column" gap="var(--standard)" alignItems="center">
				<DsTypography variant="body-sm-reg" color="secondary">
					Click the avatar indicator to view the existing thread and add replies.
				</DsTypography>
				<div className={styles.indicatorWrapper}>
					<DsCommentIndicator
						type="default"
						avatarSrc={comment.author.avatarSrc}
						onClick={() => setIsOpen((open) => !open)}
					/>
					{isOpen && (
						<div className={styles.bubbleWrapper}>
							<DsCommentBubble
								comment={comment}
								currentUser={currentUser}
								referenceTag="Resource allocation"
								value={value}
								onValueChange={setValue}
								actionRequired={actionRequired}
								onActionRequiredChange={setActionRequired}
								onSend={handleSend}
								onClose={() => setIsOpen(false)}
								onResolve={fn()}
								onForward={fn()}
								onMarkUnread={fn()}
								onCopyLink={fn()}
								onDelete={fn()}
							/>
						</div>
					)}
				</div>
			</DsStack>
		);
	},
}`,...Z.parameters?.docs?.source},description:{story:`Integration demo: a default indicator opens a bubble with an existing thread on
click. Replies append to the thread live.`,...Z.parameters?.docs?.description}}}})))()}$();export{G as ActionRequired,q as AllTypes,U as Default,W as Placeholder,X as WithEmptyBubble,Z as WithExistingComments,K as WithTooltip,Q as __namedExportsOrder,H as default};