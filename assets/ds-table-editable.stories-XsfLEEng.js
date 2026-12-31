import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-7GlpQ3Ue.js";import{n,t as x}from"./runtime-CYU-3j_U.js";import{t as d}from"./react-DDri-pVZ.js";import{t as w}from"./ds-tag-BTpJP3aV.js";import{t as m}from"./ds-tag-DReVCx3o.js";import{a,n as u,t as f}from"./ds-table-B_NrtwOs.js";import{c,i,l,n as p,o,t as h}from"./cell-editors-nV-FRO6c.js";import{t as g}from"./ds-form-control-B1CHSpNN.js";import{t as _}from"./ds-form-control-BGPFPB_G.js";import{n as v,t as y}from"./story-decorators-DxvgCCiH.js";import{n as b,r}from"./story-data-bZd38YRj.js";import{i as S,o as C,s}from"./schemas-BXedRs-z.js";import{n as T,t as E}from"./story-notes-data-Bwb9waQR.js";import{n as D,t as O}from"./ds-table-editable.stories.module-8p58wO-e.js";var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{x(),k=d(),S(),u(),_(),m(),c(),h(),v(),r(),T(),D(),a(),A=t(),n(),{fn:j}=__STORYBOOK_MODULE_TEST__,M={title:`Components/Table/Editable`,tags:[`visual`],component:f,parameters:{layout:`fullscreen`},args:{stickyHeader:!0,bordered:!0,fullWidth:!0},decorators:[y]},N={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=k.useState(b),x=[{label:`Single`,value:`single`},{label:`Relationship`,value:`relationship`},{label:`Complicated`,value:`complicated`}],d={single:`Single`,relationship:`Relationship`,complicated:`Complicated`},m=[25,50,75,100],a=({cellContext:e})=>{let{value:t,setValue:n,error:x}=l({cellContext:e});return A.jsxs(g,{hideLabel:!0,label:`Profile Progress`,className:O.progressEditor,status:x?`error`:void 0,message:x??void 0,messageIcon:`cancel`,children:[A.jsx(`div`,{className:O.presetList,children:m.map(e=>A.jsx(w,{size:`small`,label:`${String(e)}%`,onClick:()=>n(e)},e))}),A.jsx(g.NumberInput,{value:t,min:0,max:100,onValueChange:n})]})},u=[{accessorKey:`id`,header:`ID`,size:60,cell:e=>A.jsx(`span`,{className:O.readOnlyCell,children:e.getValue()})},{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e,placeholder:`Enter first name`})},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e,placeholder:`Enter last name`})},{accessorKey:`age`,header:`Age`,size:100,cell:e=>e.getValue(),editCell:e=>A.jsx(i,{cellContext:e,min:0,max:120})},{accessorKey:`visits`,header:`Visits`,size:100,cell:e=>e.getValue(),editCell:e=>A.jsx(i,{cellContext:e,min:0}),editDisabled:e=>e.row.original.status===`complicated`?{reason:`Visits are locked while the status is “Complicated”.`}:e.row.original.age>=40},{accessorKey:`status`,header:`Status`,size:160,cell:e=>d[e.getValue()],editCell:e=>A.jsx(p,{cellContext:e,options:x})},{accessorKey:`progress`,header:`Profile Progress`,cell:e=>A.jsx(`span`,{className:O.tagDisplay,children:`${String(e.getValue())}%`}),editCell:e=>A.jsx(a,{cellContext:e})}];return A.jsx(f,{...e,data:t,columns:u,selectable:!0,onRowClick:j(),primaryRowActions:[{icon:`delete_outline`,label:`Delete`,onClick:j()}],secondaryRowActions:[{icon:`info`,label:`Details`,onClick:j()}],onCellEdit:(e,t,x)=>{n(n=>n.map(n=>n.id===e.id?{...n,[t]:x}:n))}})}},P={parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=k.useState(b),x=C({firstName:s().trim().min(1,`First name is required`).max(50,`Max 50 characters`),lastName:s().trim().min(1,`Last name is required`).max(50,`Max 50 characters`)}),d=(e,t)=>{let n=x.shape[e];if(!n)return null;let d=n.safeParse(t);return d.success?null:d.error.issues[0]?.message??null},w=[{accessorKey:`id`,header:`ID`,size:60,cell:e=>A.jsx(`span`,{className:O.readOnlyCell,children:e.getValue()})},{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e,placeholder:`Enter first name`})},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e,placeholder:`Enter last name`})}];return A.jsx(f,{...e,data:t,columns:w,onCellValidate:(e,t,n)=>d(t,n),onCellEdit:(e,t,x)=>{n(n=>n.map(n=>n.id===e.id?{...n,[t]:x}:n))}})}},F={name:`Validate on Async Save`,parameters:{docs:{source:{type:`code`}}},render:function(e){let[t,n]=k.useState(b),x=[{accessorKey:`id`,header:`ID`,size:60,cell:e=>A.jsx(`span`,{className:O.readOnlyCell,children:e.getValue()})},{accessorKey:`firstName`,header:`First Name`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e,placeholder:`Enter first name`})},{accessorKey:`lastName`,header:`Last Name`,cell:e=>e.getValue()}];return A.jsx(f,{...e,data:t,columns:x,onCellEdit:async(e,t,x,d)=>{let w=await((e,t)=>new Promise((n,x)=>{let d=setTimeout(()=>{let t=e.trim();t.length===0?n(`First name is required`):t.toLowerCase()===`taken`?n(`This name is already taken`):n(null)},900);t.addEventListener(`abort`,()=>{clearTimeout(d),x(new DOMException(`Aborted`,`AbortError`))})}))(x,d);if(w!==null)return w;n(n=>n.map(n=>n.id===e.id?{...n,[t]:x}:n))}})}},I={parameters:{docs:{source:{type:`code`}}},render:function(){let[e,t]=k.useState(()=>E(6));return A.jsx(f,{bordered:!0,fullWidth:!0,stickyHeader:!0,rowSize:`auto`,data:e,columns:[{accessorKey:`change`,header:`Change`,cell:e=>e.getValue(),size:140},{accessorKey:`owner`,header:`Owner`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e}),size:200},{accessorKey:`notes`,header:`Notes`,cell:e=>e.getValue(),editCell:e=>A.jsx(o,{cellContext:e}),size:420}],onCellEdit:(e,n,x)=>{t(t=>t.map(t=>t.id===e.id?{...t,[n]:x}:t))}})}},L=[`Editable`,`LiveValidation`,`ValidateOnAsyncSave`,`AutoRowHeight`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data, setData] = useState(defaultData);

		const statusOptions = [
			{ label: 'Single', value: 'single' },
			{ label: 'Relationship', value: 'relationship' },
			{ label: 'Complicated', value: 'complicated' },
		];

		const statusLabels: Record<Status, string> = {
			single: 'Single',
			relationship: 'Relationship',
			complicated: 'Complicated',
		};

		const progressPresets = [25, 50, 75, 100];

		const ProgressEditor = ({ cellContext }: { cellContext: DsCellContext<Person, number> }) => {
			const { value, setValue, error } = useCellEditor<Person, number>({ cellContext });

			return (
				<DsFormControl
					hideLabel
					label="Profile Progress"
					className={editableStyles.progressEditor}
					status={error ? 'error' : undefined}
					message={error ?? undefined}
					messageIcon="cancel"
				>
					<div className={editableStyles.presetList}>
						{progressPresets.map((preset) => (
							<DsTag
								key={preset}
								size="small"
								label={\`\${String(preset)}%\`}
								onClick={() => setValue(preset)}
							/>
						))}
					</div>
					<DsFormControl.NumberInput value={value} min={0} max={100} onValueChange={setValue} />
				</DsFormControl>
			);
		};

		const columns: DsColumnDef<Person>[] = [
			{
				accessorKey: 'id',
				header: 'ID',
				size: 60,
				cell: (info) => <span className={editableStyles.readOnlyCell}>{info.getValue() as string}</span>,
			},
			{
				accessorKey: 'firstName',
				header: 'First Name',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, string>) => (
					<DsTableEditCellText cellContext={info} placeholder="Enter first name" />
				),
			},
			{
				accessorKey: 'lastName',
				header: 'Last Name',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, string>) => (
					<DsTableEditCellText cellContext={info} placeholder="Enter last name" />
				),
			},
			{
				accessorKey: 'age',
				header: 'Age',
				size: 100,
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, number>) => (
					<DsTableEditCellNumber cellContext={info} min={0} max={120} />
				),
			},
			{
				accessorKey: 'visits',
				header: 'Visits',
				size: 100,
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, number>) => (
					<DsTableEditCellNumber cellContext={info} min={0} />
				),
				editDisabled: (info: DsCellContext<Person, number>) => {
					if (info.row.original.status === 'complicated') {
						return { reason: 'Visits are locked while the status is “Complicated”.' };
					}
					if (info.row.original.age >= 40) {
						return true;
					}
					return false;
				},
			},
			{
				accessorKey: 'status',
				header: 'Status',
				size: 160,
				cell: (info) => statusLabels[info.getValue() as Status],
				editCell: (info: DsCellContext<Person, string>) => (
					<DsTableEditCellSelect cellContext={info} options={statusOptions} />
				),
			},
			{
				accessorKey: 'progress',
				header: 'Profile Progress',
				cell: (info) => <span className={editableStyles.tagDisplay}>{\`\${String(info.getValue())}%\`}</span>,
				editCell: (info: DsCellContext<Person, number>) => <ProgressEditor cellContext={info} />,
			},
		];

		return (
			<DsTable
				{...args}
				data={data}
				columns={columns}
				selectable
				onRowClick={fn()}
				primaryRowActions={[{ icon: 'delete_outline', label: 'Delete', onClick: fn() }]}
				secondaryRowActions={[{ icon: 'info', label: 'Details', onClick: fn() }]}
				onCellEdit={(row, columnId, value) => {
					setData((rows) =>
						rows.map((person) => (person.id === row.id ? { ...person, [columnId]: value } : person)),
					);
				}}
			/>
		);
	},
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data, setData] = useState(defaultData);

		const personSchema = z.object({
			firstName: z.string().trim().min(1, 'First name is required').max(50, 'Max 50 characters'),
			lastName: z.string().trim().min(1, 'Last name is required').max(50, 'Max 50 characters'),
		});

		const validateField = (columnId: string, value: unknown): string | null => {
			const shape: Record<string, z.ZodTypeAny | undefined> = personSchema.shape;
			const fieldSchema = shape[columnId];
			if (!fieldSchema) {
				return null;
			}
			const result = fieldSchema.safeParse(value);
			return result.success ? null : (result.error.issues[0]?.message ?? null);
		};

		const columns: DsColumnDef<Person>[] = [
			{
				accessorKey: 'id',
				header: 'ID',
				size: 60,
				cell: (info) => <span className={editableStyles.readOnlyCell}>{info.getValue() as string}</span>,
			},
			{
				accessorKey: 'firstName',
				header: 'First Name',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, string>) => (
					<DsTableEditCellText cellContext={info} placeholder="Enter first name" />
				),
			},
			{
				accessorKey: 'lastName',
				header: 'Last Name',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, string>) => (
					<DsTableEditCellText cellContext={info} placeholder="Enter last name" />
				),
			},
		];

		return (
			<DsTable
				{...args}
				data={data}
				columns={columns}
				onCellValidate={(_row, columnId, value) => validateField(columnId, value)}
				onCellEdit={(row, columnId, value) => {
					setData((rows) =>
						rows.map((person) => (person.id === row.id ? { ...person, [columnId]: value } : person)),
					);
				}}
			/>
		);
	},
}`,...P.parameters?.docs?.source},description:{story:`\`onCellValidate\` runs synchronously on every keystroke. It shows an inline error
and disables the Confirm button until the value is valid.

Try clearing the first name to see the error appear as you type.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	name: 'Validate on Async Save',
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [data, setData] = useState(defaultData);

		const saveFirstName = (value: string, signal: AbortSignal): Promise<string | null> =>
			new Promise((resolve, reject) => {
				const timeout = setTimeout(() => {
					const trimmed = value.trim();
					if (trimmed.length === 0) {
						resolve('First name is required');
						return;
					}
					if (trimmed.toLowerCase() === 'taken') {
						resolve('This name is already taken');
						return;
					}
					resolve(null);
				}, 900);

				signal.addEventListener('abort', () => {
					clearTimeout(timeout);
					reject(new DOMException('Aborted', 'AbortError'));
				});
			});

		const columns: DsColumnDef<Person>[] = [
			{
				accessorKey: 'id',
				header: 'ID',
				size: 60,
				cell: (info) => <span className={editableStyles.readOnlyCell}>{info.getValue() as string}</span>,
			},
			{
				accessorKey: 'firstName',
				header: 'First Name',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<Person, string>) => (
					<DsTableEditCellText cellContext={info} placeholder="Enter first name" />
				),
			},
			{
				accessorKey: 'lastName',
				header: 'Last Name',
				cell: (info) => info.getValue(),
			},
		];

		return (
			<DsTable
				{...args}
				data={data}
				columns={columns}
				onCellEdit={async (row, columnId, value, signal) => {
					const error = await saveFirstName(value as string, signal);
					if (error !== null) {
						return error;
					}
					setData((rows) =>
						rows.map((person) => (person.id === row.id ? { ...person, [columnId]: value } : person)),
					);
				}}
			/>
		);
	},
}`,...F.parameters?.docs?.source},description:{story:"`onCellEdit` may be async: save inside it, resolve to an error `string` to keep\nthe cell open or `void`/`null` to commit. The editor locks while saving, and\n`signal` aborts if you Cancel/Escape. Try `taken` to see a server-side rejection.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const [data, setData] = useState(() => generateChangeNotes(6));

		const columns: DsColumnDef<ChangeNote>[] = [
			{ accessorKey: 'change', header: 'Change', cell: (info) => info.getValue(), size: 140 },
			{
				accessorKey: 'owner',
				header: 'Owner',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<ChangeNote, string>) => <DsTableEditCellText cellContext={info} />,
				size: 200,
			},
			{
				accessorKey: 'notes',
				header: 'Notes',
				cell: (info) => info.getValue(),
				editCell: (info: DsCellContext<ChangeNote, string>) => <DsTableEditCellText cellContext={info} />,
				size: 420,
			},
		];

		return (
			<DsTable
				bordered
				fullWidth
				stickyHeader
				rowSize="auto"
				data={data}
				columns={columns}
				onCellEdit={(row, columnId, value) => {
					setData((rows) => rows.map((note) => (note.id === row.id ? { ...note, [columnId]: value } : note)));
				}}
			/>
		);
	},
}`,...I.parameters?.docs?.source},description:{story:'Editable cells with `rowSize="auto"`. Long values wrap and grow the row.\nDouble-click a cell to edit it.',...I.parameters?.docs?.description}}}})))()}R();export{I as AutoRowHeight,N as Editable,P as LiveValidation,F as ValidateOnAsyncSave,L as __namedExportsOrder,M as default};