import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-C5RFS9XI.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./react-D_lY8FQD.js";import{n as o,t as s}from"./classnames-D2X9qOfg.js";import{i as c}from"./ds-avatar.types-BJ0MtRtj.js";import{n as l,t as u}from"./ds-typography-D1LEIMs6.js";import{n as d,t as f}from"./ds-stack-CbJH4fF6.js";import{t as p}from"./ds-avatar-DB-IS_fS.js";import{n as m,t as h}from"./ds-comment-bubble-CV6SBrcT.js";var g,_,v,y,b,x;function S(){return(S=t((()=>{g=`_indicator_qxksg_1`,_=`_actionRequired_qxksg_19`,v=`_placeholder_qxksg_24`,y=`_plusIcon_qxksg_24`,b=`_avatar_qxksg_44`,x={indicator:g,actionRequired:_,placeholder:v,plusIcon:y,avatar:b}})))()}var C,w,T,E;function D(){return(D=t((()=>{C=o(),w=e(s(),1),S(),p(),T=n(),E=e=>{let t=C.c(17),{type:n,avatarSrc:r,avatarName:i,onClick:a,ref:o,className:s,style:l}=e,u=n===void 0?`placeholder`:n,d=i===void 0?``:i,f=u===`placeholder`,p=u===`action-required`,m;t[0]===f?m=t[1]:(m=()=>f?`Add comment`:`View comment`,t[0]=f,t[1]=m);let h=m,g;t[2]!==s||t[3]!==p||t[4]!==f?(g=(0,w.default)(x.indicator,{[x.placeholder]:f,[x.actionRequired]:p},s),t[2]=s,t[3]=p,t[4]=f,t[5]=g):g=t[5];let _=h(),v,y;return t[6]!==d||t[7]!==r||t[8]!==f?(v=f?T.jsx(`span`,{className:x.plusIcon,children:`+`}):T.jsx(c,{src:r,name:d,size:`sm`,className:x.avatar}),t[6]=d,t[7]=r,t[8]=f,t[9]=v):v=t[9],t[10]!==a||t[11]!==o||t[12]!==l||t[13]!==g||t[14]!==_||t[15]!==v?(y=T.jsx(`button`,{ref:o,type:`button`,className:g,style:l,onClick:a,"aria-label":_,children:v}),t[10]=a,t[11]=o,t[12]=l,t[13]=g,t[14]=_,t[15]=v,t[16]=y):y=t[16],y},E.displayName=`DsCommentIndicator`,E.__docgenInfo={description:``,methods:[],displayName:`DsCommentIndicator`,props:{type:{required:!1,tsType:{name:`union`,raw:`'placeholder' | 'default' | 'action-required'`,elements:[{name:`literal`,value:`'placeholder'`},{name:`literal`,value:`'default'`},{name:`literal`,value:`'action-required'`}]},description:'Visual state of the indicator:\n- `placeholder`: dashed outline for "click here to add a comment" affordances\n- `default`: filled pin showing an existing comment\n- `action-required`: emphasized pin for comments flagged as requiring action\n@default default',defaultValue:{value:`'placeholder'`,computed:!1}},avatarSrc:{required:!1,tsType:{name:`string`},description:`Optional URL to the author's avatar image shown inside the pin`},avatarName:{required:!1,tsType:{name:`string`},description:"Author display name used to derive fallback avatar initials when `avatarSrc`\nis not provided",defaultValue:{value:`''`,computed:!1}},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the indicator is clicked (e.g., to open the comment bubble)`},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLButtonElement`}],raw:`Ref<HTMLButtonElement>`},description:`Ref forwarded to the indicator root button element`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class name applied to the indicator root`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Inline styles applied to the indicator root`}}}})))()}function O(){return(O=t((()=>{D()})))()}var k,A,j;function M(){return(M=t((()=>{k=`_indicatorWrapper_1keh7_1`,A=`_bubbleWrapper_1keh7_9`,j={indicatorWrapper:k,bubbleWrapper:A}})))()}var N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=t((()=>{i(),N=a(),O(),h(),d(),u(),M(),P=n(),r(),{fn:F}=__STORYBOOK_MODULE_TEST__,I={title:`Components/Comments/CommentIndicator`,component:E,parameters:{layout:`centered`},argTypes:{type:{control:`select`,options:[`placeholder`,`default`,`action-required`]},className:{table:{disable:!0}},style:{table:{disable:!0}}},args:{onClick:F()}},L={args:{type:`default`,avatarSrc:`https://i.pravatar.cc/40?img=1`}},R={args:{type:`placeholder`}},z={args:{type:`action-required`,avatarSrc:`https://i.pravatar.cc/40?img=2`}},B={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:()=>P.jsxs(f,{gap:`var(--2xl)`,alignItems:`flex-start`,children:[P.jsxs(f,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,children:[P.jsx(l,{variant:`body-sm-md`,color:`secondary`,children:`Placeholder`}),P.jsx(E,{type:`placeholder`,onClick:F()})]}),P.jsxs(f,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,children:[P.jsx(l,{variant:`body-sm-md`,color:`secondary`,children:`Default`}),P.jsx(E,{type:`default`,avatarSrc:`https://i.pravatar.cc/40?img=1`,onClick:F()})]}),P.jsxs(f,{direction:`column`,gap:`var(--sm)`,alignItems:`center`,children:[P.jsx(l,{variant:`body-sm-md`,color:`secondary`,children:`Action required`}),P.jsx(E,{type:`action-required`,avatarSrc:`https://i.pravatar.cc/40?img=2`,onClick:F()})]})]})},V={id:`user-1`,name:`You`,avatarSrc:`https://i.pravatar.cc/40?img=1`},H=()=>({id:`comment-1`,numericId:42,author:{id:`user-2`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},createdAt:new Date(Date.now()-864e5),isResolved:!1,messages:[{id:`msg-1`,author:{id:`user-2`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/40?img=2`},content:`This is the initial comment message.`,createdAt:new Date(Date.now()-864e5),isInitialMessage:!0},{id:`msg-2`,author:V,content:`Thank you for the feedback!`,createdAt:new Date(Date.now()-432e5)}]}),U={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=N.useState(!1),[n,r]=N.useState(``),[i,a]=N.useState(!1),[o,s]=N.useState(void 0);return P.jsxs(f,{direction:`column`,gap:`var(--standard)`,alignItems:`center`,children:[P.jsx(l,{variant:`body-sm-reg`,color:`secondary`,children:`Click the "+" indicator to open an empty bubble, then send a message to create a thread.`}),P.jsxs(`div`,{className:j.indicatorWrapper,children:[P.jsx(E,{type:`placeholder`,onClick:()=>t(e=>!e)}),e&&P.jsx(`div`,{className:j.bubbleWrapper,children:P.jsx(m,{comment:o,currentUser:V,referenceTag:`Resource allocation`,value:n,onValueChange:r,actionRequired:i,onActionRequiredChange:a,onSend:(e,t)=>{s(n=>{let r={id:`msg-${String(Date.now())}`,author:V,content:e,createdAt:new Date};return n?{...n,messages:[...n.messages,r]}:(a(t),{id:`comment-1`,numericId:42,author:V,createdAt:new Date,isResolved:!1,messages:[{...r,isInitialMessage:!0}]})}),r(``)},onClose:()=>{s(void 0),r(``),a(!1),t(!1)},onResolve:F(),onForward:F(),onMarkUnread:F(),onCopyLink:F(),onDelete:F()})})]})]})}},W={tags:[`!manifest`],parameters:{docs:{canvas:{sourceState:`none`}}},render:function(){let[e,t]=N.useState(!1),[n,r]=N.useState(``),[i,a]=N.useState(!1),[o,s]=N.useState(H());return P.jsxs(f,{direction:`column`,gap:`var(--standard)`,alignItems:`center`,children:[P.jsx(l,{variant:`body-sm-reg`,color:`secondary`,children:`Click the avatar indicator to view the existing thread and add replies.`}),P.jsxs(`div`,{className:j.indicatorWrapper,children:[P.jsx(E,{type:`default`,avatarSrc:o.author.avatarSrc,onClick:()=>t(e=>!e)}),e&&P.jsx(`div`,{className:j.bubbleWrapper,children:P.jsx(m,{comment:o,currentUser:V,referenceTag:`Resource allocation`,value:n,onValueChange:r,actionRequired:i,onActionRequiredChange:a,onSend:e=>{s(t=>({...t,messages:[...t.messages,{id:`msg-${String(Date.now())}`,author:V,content:e,createdAt:new Date}]})),r(``)},onClose:()=>t(!1),onResolve:F(),onForward:F(),onMarkUnread:F(),onCopyLink:F(),onDelete:F()})})]})]})}},G=[`Default`,`Placeholder`,`ActionRequired`,`AllTypes`,`WithEmptyBubble`,`WithExistingComments`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'default',
		avatarSrc: 'https://i.pravatar.cc/40?img=1',
	},
}`,...L.parameters?.docs?.source},description:{story:`Filled pin showing the avatar of an existing comment's author. Use when an entity
already has a comment thread and no action is pending.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'placeholder',
	},
}`,...R.parameters?.docs?.source},description:{story:`Dashed "+" affordance inviting the user to start a new comment. Typically revealed
on hover over an entity that supports comments.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'action-required',
		avatarSrc: 'https://i.pravatar.cc/40?img=2',
	},
}`,...z.parameters?.docs?.source},description:{story:`Emphasized pin for comments flagged as requiring action, so they stand out from
regular threads.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:`All indicator types side by side for visual comparison.`,...B.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`Integration demo: a placeholder indicator opens an empty bubble on click, then the
bubble transitions from typing to a live thread as messages are sent.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`Integration demo: a default indicator opens a bubble with an existing thread on
click. Replies append to the thread live.`,...W.parameters?.docs?.description}}}})))()}K();export{z as ActionRequired,B as AllTypes,L as Default,R as Placeholder,U as WithEmptyBubble,W as WithExistingComments,G as __namedExportsOrder,I as default};