import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as p}from"./iframe-7GlpQ3Ue.js";import{_,a,c,d,g,h,l,m,n as i,o,s,t,u}from"./ds-breadcrumb-FxK7GEcW.js";var f,r,e,v,y,b,x;function S(){return(S=n((()=>{_(),d(),c(),o(),m(),i(),f=p(),r=(n,p)=>{let _=l({component:()=>f.jsx(n,{})}),a=u({getParentRoute:()=>_,path:`/`,component:()=>null}),c=u({getParentRoute:()=>_,path:`/inventory`,component:()=>null}),d=u({getParentRoute:()=>_,path:`/inventory/catalog`,component:()=>null}),h=u({getParentRoute:()=>_,path:`/network`,component:()=>null}),m=u({getParentRoute:()=>_,path:`/network/vienna`,component:()=>null}),i=u({getParentRoute:()=>_,path:`/network/paris`,component:()=>null}),o=u({getParentRoute:()=>_,path:`/network/vienna/router-a`,component:()=>null}),t=u({getParentRoute:()=>_,path:`/network/vienna/switch-b`,component:()=>null});return s({routeTree:_.addChildren([a,c,d,h,m,i,o,t]),history:g({initialEntries:[p]}),scrollRestoration:()=>!1})},e=(n,p)=>{let _=r(n,p);return f.jsx(a,{router:_})},v={title:`Components/Breadcrumb`,component:t,parameters:{layout:`centered`},argTypes:{items:{control:!1},onSelect:{action:`select`},className:{table:{disable:!0}}}},y={parameters:{docs:{source:{type:`code`}}},decorators:[n=>e(n,`/inventory/catalog`)],render:function(n){let p=h();return f.jsx(t,{items:[{type:`link`,label:`Home`,href:`/`,icon:`home`},{type:`link`,label:`Inventory`,href:`/inventory`,icon:`settings`},{type:`link`,label:`Catalog`,href:`/inventory/catalog`,icon:`newspaper`}],onSelect:_=>{n.onSelect?.(_),p({to:_})}})}},b={parameters:{docs:{source:{type:`code`}}},decorators:[n=>e(n,`/network/vienna/router-a`)],render:function(n){let p=h();return f.jsx(t,{items:[{type:`link`,label:`Home`,href:`/`},{type:`link`,label:`Network Visibility`,href:`/network`},{type:`dropdown`,label:`Vienna HQ`,icon:`location_on`,options:[{label:`Vienna HQ`,href:`/network/vienna`},{label:`Paris Office`,href:`/network/paris`}]},{type:`dropdown`,label:`Router A`,icon:`device_hub`,options:[{label:`Router A`,href:`/network/vienna/router-a`},{label:`Switch B`,href:`/network/vienna/switch-b`}]}],onSelect:_=>{n.onSelect?.(_),p({to:_})}})}},x=[`Default`,`WithDropdown`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	decorators: [(Story) => withTanStackRouter(Story, '/inventory/catalog')],
	render: function Render(args) {
		const navigate = useNavigate();
		const items: DsBreadcrumbItem[] = [
			{ type: 'link', label: 'Home', href: '/', icon: 'home' },
			{ type: 'link', label: 'Inventory', href: '/inventory', icon: 'settings' },
			{ type: 'link', label: 'Catalog', href: '/inventory/catalog', icon: 'newspaper' },
		];

		return (
			<DsBreadcrumb
				items={items}
				onSelect={(href) => {
					args.onSelect?.(href);
					void navigate({ to: href });
				}}
			/>
		);
	},
}`,...y.parameters?.docs?.source},description:{story:`A standard link trail where the last segment is the current page. Icons on
earlier segments give quick visual anchors; clicking a parent link shortens
the trail to match the new location.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { source: { type: 'code' } } },
	decorators: [(Story) => withTanStackRouter(Story, '/network/vienna/router-a')],
	render: function Render(args) {
		const navigate = useNavigate();
		const items: DsBreadcrumbItem[] = [
			{ type: 'link', label: 'Home', href: '/' },
			{ type: 'link', label: 'Network Visibility', href: '/network' },
			{
				type: 'dropdown',
				label: 'Vienna HQ',
				icon: 'location_on',
				options: [
					{ label: 'Vienna HQ', href: '/network/vienna' },
					{ label: 'Paris Office', href: '/network/paris' },
				],
			},
			{
				type: 'dropdown',
				label: 'Router A',
				icon: 'device_hub',
				options: [
					{ label: 'Router A', href: '/network/vienna/router-a' },
					{ label: 'Switch B', href: '/network/vienna/switch-b' },
				],
			},
		];

		return (
			<DsBreadcrumb
				items={items}
				onSelect={(href) => {
					args.onSelect?.(href);
					void navigate({ to: href });
				}}
			/>
		);
	},
}`,...b.parameters?.docs?.source},description:{story:`Dropdown segments expose sibling destinations at a given depth — useful when
the user can land on any of several peers (sites, devices, folders) at the
same level. The trigger shows the option matching the current path.`,...b.parameters?.docs?.description}}}})))()}S();export{y as Default,b as WithDropdown,x as __namedExportsOrder,v as default};