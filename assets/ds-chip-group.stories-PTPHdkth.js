import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-DBEdYxeC.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./classnames-D2X9qOfg.js";import{n as a,t as o}from"./ds-icon-vmYUT0IS.js";import{n as s,t as c}from"./ds-checkbox-CwO4Ynap.js";import{n as l,t as u}from"./ds-typography-CZPH_QMz.js";import{n as d,t as f}from"./ds-button-BsYjIorH.js";import{t as p}from"./ds-chip-BsqDzBXp.js";import{t as m}from"./ds-chip-CyrSAyh2.js";import{a as h,n as g,o as _,s as v,t as y}from"./dist-BXm7wJqK.js";import{n as b,t as x}from"./dist-DQxm14W5.js";var S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{S=`_container_357g0_1`,C=`_chipsWrapper_357g0_11`,w=`_hidden_357g0_20`,T=`_label_357g0_26`,E=`_expandChip_357g0_31`,D=`_dialog_357g0_35`,O=`_dialogContent_357g0_49`,k=`_itemCheckbox_357g0_55`,A={container:S,chipsWrapper:C,hidden:w,label:T,expandChip:E,dialog:D,dialogContent:O,itemCheckbox:k}})))()}var M,N;function P(){return(P=t((()=>{M=r(),N=({chipsWrapperRef:e,totalFilters:t})=>{let[n,r]=M.useState(t);return M.useLayoutEffect(()=>{let t=()=>{if(!e.current)return;let t=e.current,n=Array.from(t.children);if(n.length===0)return;let i=getComputedStyle(t),a=parseFloat(i.columnGap||i.gap||`0`)||8,o,s=0,c=0;for(o=0;o<n.length;o++){let e=n[o];if(!e)continue;let r=(e.offsetWidth===t.clientWidth?0:a)+e.offsetWidth;if(c+r>=t.clientWidth){if(++s>=2)break;c=r}else c+=r}let l=Math.max(1,s<2?o:o-1);r(l)},n=requestAnimationFrame(()=>{t()}),i=new ResizeObserver(()=>{requestAnimationFrame(()=>{t()})});return e.current&&i.observe(e.current),()=>{cancelAnimationFrame(n),i.disconnect()}},[e,t]),n}})))()}var F,I,L,R;function z(){return(z=t((()=>{F=r(),v(),b(),I=e(i(),1),j(),P(),u(),m(),c(),f(),o(),L=n(),R=({items:e,label:t=`Filtered by:`,onClearAll:n,onItemDelete:r,onItemSelect:i,className:o,style:c})=>{let[u,f]=F.useState(!1),m=F.useRef(null),v=F.useRef(null),b=N({chipsWrapperRef:v,totalFilters:e.length});if(e.length===0)return null;let S=e.length-b,C=S>0,w=()=>{f(!0)},T={};if(C&&m.current){let e=m.current.getBoundingClientRect();T={position:`fixed`,top:e.bottom+4,left:e.left}}return L.jsxs(`div`,{className:(0,I.default)(A.container,o),style:c,children:[t&&L.jsx(l,{variant:`body-sm-reg`,className:A.label,children:t}),L.jsxs(`div`,{ref:v,className:A.chipsWrapper,children:[e.map((e,t)=>L.jsx(p,{label:e.label,selected:e.selected,onClick:()=>i?.(e),onDelete:()=>r?.(e),className:(0,I.default)({[A.hidden]:t>=b})},e.id)),C&&L.jsx(p,{ref:m,label:`+${String(S)} ${S===1?`item`:`items`} show all`,onClick:w,className:A.expandChip})]}),n&&L.jsxs(d,{design:`v1.2`,buttonType:`tertiary`,variant:`ghost`,size:`small`,onClick:n,children:[L.jsx(a,{icon:`close`}),`Clear all`]}),L.jsxs(y,{open:u,onOpenChange:f,children:[L.jsx(x,{children:L.jsx(_,{})}),L.jsx(h,{children:L.jsx(g,{style:T,className:A.dialog,children:L.jsx(`div`,{className:A.dialogContent,children:e.filter((e,t)=>t>=b).map(e=>L.jsx(`div`,{className:A.itemCheckbox,children:L.jsx(s,{id:`chip-${e.id}`,checked:e.selected,onCheckedChange:()=>i?.(e),label:e.label})},e.id))})})})]})]})},R.displayName=`DsChipGroup`,R.__docgenInfo={description:"@deprecated This component is deprecated. Use `DsTagFilter` instead.\n@see {@link ../ds-tag-filter} for the replacement component.",methods:[],displayName:`DsChipGroup`,props:{items:{required:!0,tsType:{name:`Array`,elements:[{name:`ChipItem`}],raw:`ChipItem[]`},description:`Array of chip items to display`},label:{required:!1,tsType:{name:`string`},description:`Label text to display before the chips (e.g., "Filtered by:")
@default "Filtered by:"`,defaultValue:{value:`'Filtered by:'`,computed:!1}},onClearAll:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Callback when "Clear all" is clicked`},onItemDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: ChipItem) => void`,signature:{arguments:[{type:{name:`ChipItem`},name:`item`}],return:{name:`void`}}},description:`Callback when a chip is deleted/unchecked`},onItemSelect:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: ChipItem) => void`,signature:{arguments:[{type:{name:`ChipItem`},name:`item`}],return:{name:`void`}}},description:`Callback when a chip is selected`},className:{required:!1,tsType:{name:`string`},description:`Additional CSS class names`},style:{required:!1,tsType:{name:`CSSProperties`},description:`Additional styles to apply to the component`}}}})))()}var B,V,H,U,W;function G(){return(G=t((()=>{B=`_container_1rqpa_1`,V=`_controlsContainer_1rqpa_7`,H=`_addButton_1rqpa_12`,U=`_infoText_1rqpa_20`,W={container:B,controlsContainer:V,addButton:H,infoText:U}})))()}var K,q,J,Y,X,Z;function Q(){return(Q=t((()=>{K=r(),z(),G(),q=n(),J={title:`Components/ChipGroup (Deprecated)`,component:R,parameters:{layout:`padded`,docs:{description:{component:"**Deprecated**: This component is deprecated. Please use `DsTagFilter` instead. See the TagGroup stories for the replacement component."}}},tags:[`deprecated`],argTypes:{items:{control:`object`,description:`Array of chip items to display`},onClearAll:{action:`clear-all`,description:`Callback when "Clear all" is clicked`},onItemDelete:{action:`delete-item`,description:`Callback when item is deleted`}}},Y=[{id:`1`,label:`Status: Active`},{id:`2`,label:`Running: From 100 to 10,000`},{id:`3`,label:`Completed from 20,000 to 100,000`},{id:`4`,label:`Executor: Category 1, Layer 1 transporter`},{id:`5`,label:`Executor: Category 2, Layer 11 transporter`},{id:`6`,label:`Executor: Category 2, Layer 12 transporter`},{id:`7`,label:`Executor: Category 2, Layer 13 transporter`},{id:`8`,label:`Version: 000.0001-3`},{id:`9`,label:`Version: 000.0001-4`},{id:`10`,label:`Version: 000.0001-5`},{id:`11`,label:`Version: 000.0001-6`},{id:`12`,label:`Last editor: Mary Levin`},{id:`13`,label:`Last editor: Emery Franco`}],X={render:function(){let[e,t]=K.useState(Y);return q.jsxs(`div`,{className:W.container,children:[q.jsx(R,{items:e,onClearAll:()=>{t([])},onItemDelete:e=>{t(t=>t.filter(t=>t.id!==e.id))},onItemSelect:e=>{t(t=>t.map(t=>t.id===e.id?{...t,selected:!t.selected}:t))}}),q.jsxs(`div`,{className:W.controlsContainer,children:[q.jsx(`button`,{onClick:()=>{let e=`new-${String(Date.now())}`;t(t=>[...t,{id:e,label:`New Filter ${String(t.length+1)}`}])},className:W.addButton,children:`Add Filter`}),q.jsxs(`p`,{className:W.infoText,children:[`Total filters: `,e.length]}),q.jsxs(`p`,{className:W.infoText,children:[`Selected filters: [`,e.filter(e=>e.selected).map(e=>`"${e.label}"`).join(`, `),`]`]})]})]})}},Z=[`Default`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [filters, setFilters] = useState(sampleFilters);

		const handleClearAll = () => {
			setFilters([]);
		};

		const handleAddFilter = () => {
			const newId = \`new-\${String(Date.now())}\`;
			setFilters((prev) => [
				...prev,
				{
					id: newId,
					label: \`New Filter \${String(prev.length + 1)}\`,
				},
			]);
		};

		const handleFilterDelete = (filter: ChipItem) => {
			setFilters((prev) => prev.filter((f) => f.id !== filter.id));
		};

		const handleFilterSelect = (filter: ChipItem) => {
			setFilters((prev) => prev.map((f) => (f.id === filter.id ? { ...f, selected: !f.selected } : f)));
		};

		return (
			<div className={styles.container}>
				<DsChipGroup
					items={filters}
					onClearAll={handleClearAll}
					onItemDelete={handleFilterDelete}
					onItemSelect={handleFilterSelect}
				/>
				<div className={styles.controlsContainer}>
					<button onClick={handleAddFilter} className={styles.addButton}>
						Add Filter
					</button>
					<p className={styles.infoText}>Total filters: {filters.length}</p>
					<p className={styles.infoText}>
						Selected filters: [
						{filters
							.filter((filter) => filter.selected)
							.map((filter) => \`"\${filter.label}"\`)
							.join(', ')}
						]
					</p>
				</div>
			</div>
		);
	},
}`,...X.parameters?.docs?.source}}}})))()}Q();export{X as Default,Z as __namedExportsOrder,J as default};