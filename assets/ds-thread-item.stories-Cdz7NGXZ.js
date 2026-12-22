import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C5RFS9XI.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{n as i,t as a}from"./ds-thread-item-DYIuztMQ.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),a(),o=t(),n(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Comments/ThreadItem`,component:i,parameters:{layout:`padded`},argTypes:{isCommentAuthorMessage:{control:`boolean`},canModify:{control:`boolean`},content:{control:`text`},className:{table:{disable:!0}}},args:{id:`msg-1`,author:{id:`user-1`,name:`Karen J.`,avatarSrc:`https://i.pravatar.cc/150?img=1`},content:`This is a sample message in the comment thread.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isCommentAuthorMessage:!0,canModify:!0,onEdit:s(),onDelete:s(),onMarkUnread:s(),onResolved:s()}},l={args:{isCommentAuthorMessage:!0}},u={args:{id:`msg-2`,isCommentAuthorMessage:!1,content:`This is my reply, so it appears aligned to the right.`}},d={args:{id:`msg-3`,content:`I think we should consider adjusting the timeline to ensure we have enough resources for the development phase. This will help us maintain quality standards and meet all the project requirements.`}},f={args:{id:`msg-4`,content:`Line 1: First line of the message
Line 2: Second line with more details
Line 3: Final line`}},p={args:{id:`msg-5`,author:{id:`user-2`,name:`John Doe`},content:`Message from a user without an avatar.`}},m={render:()=>o.jsx(i,{id:`msg-6`,author:{id:`user-2`,name:`John D.`,avatarSrc:`https://i.pravatar.cc/150?img=2`},content:`A reply the current viewer cannot modify.`,createdAt:new Date(`2026-02-09T09:00:00Z`),isCommentAuthorMessage:!1})},h=[`Default`,`CurrentUserMessage`,`LongMessage`,`MultilineMessage`,`NoAvatar`,`ReadOnly`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		isCommentAuthorMessage: true,
	},
}`,...l.parameters?.docs?.source},description:{story:"A message from the thread's comment author, left-aligned. With `canModify` the\nviewer sees the more-actions menu and resolve control.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		id: 'msg-2',
		isCommentAuthorMessage: false,
		content: 'This is my reply, so it appears aligned to the right.',
	},
}`,...u.parameters?.docs?.source},description:{story:"A message from the current viewer is right-aligned. Set `isCommentAuthorMessage`\nto `false` for replies that are not from the top-level comment author.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		id: 'msg-3',
		content:
			'I think we should consider adjusting the timeline to ensure we have enough resources for the development phase. This will help us maintain quality standards and meet all the project requirements.',
	},
}`,...d.parameters?.docs?.source},description:{story:`Long content wraps within the item's width.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		id: 'msg-4',
		content: 'Line 1: First line of the message\\nLine 2: Second line with more details\\nLine 3: Final line',
	},
}`,...f.parameters?.docs?.source},description:{story:`Multi-line content preserves its line breaks.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: {
		id: 'msg-5',
		author: { id: 'user-2', name: 'John Doe' },
		content: 'Message from a user without an avatar.',
	},
}`,...p.parameters?.docs?.source},description:{story:"When the author has no `avatarSrc`, the avatar falls back to initials derived\nfrom the name.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: () => (
		<DsThreadItem
			id="msg-6"
			author={{ id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/150?img=2' }}
			content="A reply the current viewer cannot modify."
			createdAt={new Date('2026-02-09T09:00:00Z')}
			isCommentAuthorMessage={false}
		/>
	),
}`,...m.parameters?.docs?.source},description:{story:"A read-only message: without `canModify` and action callbacks, neither the\nmore-actions menu nor the resolve control is rendered.",...m.parameters?.docs?.description}}}})))()}g();export{u as CurrentUserMessage,l as Default,d as LongMessage,f as MultilineMessage,p as NoAvatar,m as ReadOnly,h as __namedExportsOrder,c as default};