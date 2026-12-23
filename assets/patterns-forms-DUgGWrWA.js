import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-xfREmob8.js";import{i as n,r}from"./react-CGCvvqCI.js";import{a as i,o as a,s as o}from"./blocks-Cifry1O4.js";function s(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(i,{title:`Guidelines/Forms`}),`
`,l.jsx(t.h1,{id:`forms`,children:`Forms`}),`
`,l.jsxs(t.p,{children:[`Forms in the design system are built with `,l.jsx(t.a,{href:`https://react-hook-form.com/`,rel:`nofollow`,children:l.jsx(t.code,{children:`react-hook-form`})}),` and
`,l.jsx(t.a,{href:`https://zod.dev/`,rel:`nofollow`,children:l.jsx(t.code,{children:`zod`})}),`, and every input is wrapped in
`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-text--docs`,children:l.jsx(t.code,{children:`DsFormControl`})}),` so labels, required indicators, and
validation messages render consistently. This page describes the canonical pattern; for a runnable
reference see the `,l.jsx(t.a,{href:`?path=/story/examples-sampleform--default`,children:l.jsx(t.code,{children:`Examples/SampleForm`})}),` story.`]}),`
`,l.jsx(t.h2,{id:`related-components`,children:`Related components`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-text--docs`,children:l.jsx(t.code,{children:`DsFormControl`})}),`
(`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-textarea--docs`,children:`Textarea`}),`,
`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-number--docs`,children:`Number`}),`,
`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-password--docs`,children:`Password`}),`,
`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-select--docs`,children:`Select`}),`,
`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-datepicker--docs`,children:`DatePicker`}),`,
`,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-timepicker--docs`,children:`TimePicker`}),`)`]}),`
`,l.jsx(t.li,{children:l.jsx(t.a,{href:`?path=/docs/design-system-textinput--docs`,children:l.jsx(t.code,{children:`DsTextInput`})})}),`
`,l.jsx(t.li,{children:l.jsx(t.a,{href:`?path=/docs/design-system-select--docs`,children:l.jsx(t.code,{children:`DsSelect`})})}),`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-datepicker--docs`,children:l.jsx(t.code,{children:`DsDatePicker`})}),` /
`,l.jsx(t.a,{href:`?path=/docs/design-system-daterangepicker--docs`,children:l.jsx(t.code,{children:`DsDateRangePicker`})}),` /
`,l.jsx(t.a,{href:`?path=/docs/design-system-timepicker--docs`,children:l.jsx(t.code,{children:`DsTimePicker`})})]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-radiogroup--docs`,children:l.jsx(t.code,{children:`DsRadioGroup`})}),` /
`,l.jsx(t.a,{href:`?path=/docs/design-system-checkbox--docs`,children:l.jsx(t.code,{children:`DsCheckbox`})})]}),`
`,l.jsx(t.li,{children:l.jsx(t.a,{href:`?path=/docs/design-system-buttonv3--docs`,children:l.jsx(t.code,{children:`DsButtonV3`})})}),`
`,l.jsx(t.li,{children:l.jsx(t.a,{href:`?path=/docs/design-system-typography--docs`,children:l.jsx(t.code,{children:`DsTypography`})})}),`
`]}),`
`,l.jsx(t.h2,{id:`stack`,children:`Stack`}),`
`,l.jsxs(t.table,{children:[l.jsx(t.thead,{children:l.jsxs(t.tr,{children:[l.jsx(t.th,{children:`Dependency`}),l.jsx(t.th,{children:`Why`})]})}),l.jsxs(t.tbody,{children:[l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`react-hook-form`})}),l.jsx(t.td,{children:`Uncontrolled-by-default form state with minimal re-renders`})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`zod`})}),l.jsx(t.td,{children:`Schema-first validation that also produces the form's TypeScript types`})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`@hookform/resolvers/zod`})}),l.jsxs(t.td,{children:[`Bridges a Zod schema into `,l.jsx(t.code,{children:`react-hook-form`}),`'s validation lifecycle`]})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`DsFormControl`})}),l.jsx(t.td,{children:`Unifies label, required marker, status, and message rendering for every field`})]})]})]}),`
`,l.jsx(t.h2,{id:`set-up-the-form`,children:`Set up the form`}),`
`,l.jsxs(t.p,{children:[`Call `,l.jsx(t.code,{children:`useForm`}),` with the Zod resolver, a complete `,l.jsx(t.code,{children:`defaultValues`}),` object, and `,l.jsx(t.code,{children:`mode: 'onChange'`}),`.`]}),`
`,l.jsxs(t.p,{children:[`Wrap the tree in `,l.jsx(t.code,{children:`FormProvider`}),` so nested components can read
context when needed.`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { sampleFormSchema, type SampleFormValues } from './sample-form-schema';

const defaultValues: Partial<SampleFormValues> = { name: '', email: ''};

const SampleForm = () => {

  const form = useForm<SampleFormValues>({
      resolver: zodResolver(sampleFormSchema),
      defaultValues,
      mode: 'onChange',
  });

  const { handleSubmit, control } = form;

  const onSubmit = (data: SampleFormValues) => {
      // ...submit side effect
  };

  return (
      <FormProvider {...form}>
          <form onSubmit={handleSubmit(onSubmit)}>{/* fields */}</form>
      </FormProvider>
  );

};`}),`
`,l.jsx(t.h2,{id:`define-the-schema`,children:`Define the schema`}),`
`,l.jsxs(t.p,{children:[`Co-locate the schema in a `,l.jsx(t.code,{children:`<form-name>-schema.ts`}),` file next to the component. The
schema doubles as the form's type (`,l.jsx(t.code,{children:`z.infer`}),`) and as the source of every error message,
which keeps copy aligned across validation and UI.`]}),`
`,l.jsx(a,{dark:!0,language:`typescript`,code:`
import { z } from 'zod';

const subscriptionTypes = ['basic', 'pro', 'enterprise'] as const;

export const sampleFormSchema = z.object({
name: z.string().min(1, 'Name is required'),
email: z.string().email('Invalid email address'),
description: z.string().min(20, 'Short description is required (min. 20 chars)'),
quantity: z
	.number('Quantity is required')
	.min(1, 'Quantity must be at least 1')
	.max(100, 'Quantity cannot exceed 100'),
birthDate: z.date('Birth date is required'),
eventStartDate: z.date('Event start date is required'),
eventEndDate: z.date('Event end date is required'),
acceptTerms: z.boolean().refine((v) => v, 'You must accept the terms and conditions'),
subscription: z.enum(subscriptionTypes, {
	error: () => 'Please select a subscription plan',
}),
contactMethod: z.string().nonempty('Please select a contact method'),
});

export type SampleFormValues = z.infer<typeof sampleFormSchema>;`}),`
`,l.jsxs(t.h2,{id:`bind-every-control-with-controller`,children:[`Bind every control with `,l.jsx(t.code,{children:`Controller`})]}),`
`,l.jsxs(t.p,{children:[`Prefer `,l.jsx(t.code,{children:`Controller`}),` over `,l.jsx(t.code,{children:`register`}),`. A single pattern keeps every
field consistent: `,l.jsx(t.code,{children:`Controller`}),` is the outer element, `,l.jsx(t.code,{children:`DsFormControl`}),` lives
inside the `,l.jsx(t.code,{children:`render`}),` callback reading status and message from `,l.jsx(t.code,{children:`fieldState`}),`,
and the input itself is driven by `,l.jsx(t.code,{children:`field`}),`.
Do `,l.jsx(t.strong,{children:`not`}),` gate the error message on `,l.jsx(t.code,{children:`fieldState.isTouched`}),`.`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<Controller
  name="name"
  control={control}
  render={({ field, fieldState }) => (
      <DsFormControl
          label="Name"
          required
          status="error"
          messageIcon="cancel"
          message={fieldState.error?.message}
      >
          <DsFormControl.TextInput placeholder="Enter your name" {...field} />
      </DsFormControl>
  )}
/>

<Controller
  name="description"
  control={control}
  render={({ field, fieldState }) => (
      <DsFormControl
          label="Description"
          required
          status="error"
          messageIcon="cancel"
          message={fieldState.error?.message}
      >
          <DsFormControl.Textarea placeholder="Enter your description" {...field} />
      </DsFormControl>
  )}
/>`}),`
`,l.jsxs(t.h2,{id:`let-field-drive-value-dirty-and-touched-state`,children:[`Let `,l.jsx(t.code,{children:`field`}),` drive value, dirty, and touched state`]}),`
`,l.jsxs(t.p,{children:[`With `,l.jsx(t.code,{children:`mode: 'onChange'`}),`, `,l.jsx(t.code,{children:`field.onChange(value)`}),` already updates the value,
marks the field dirty, and triggers validation; `,l.jsx(t.code,{children:`field.onBlur()`}),` marks the field
touched. Skip custom `,l.jsx(t.code,{children:`setValue`}),` wrappers — and whenever the control accepts standard
input semantics (`,l.jsx(t.code,{children:`value`}),` + `,l.jsx(t.code,{children:`onChange(event)`}),` + `,l.jsx(t.code,{children:`onBlur`}),`), spread `,l.jsx(t.code,{children:`{...field}`}),` into it.
A custom mapper is only needed when the control expects a different callback shape (`,l.jsx(t.code,{children:`onValueChange`}),`, `,l.jsx(t.code,{children:`onCheckedChange`}),`, a`,l.jsx(t.code,{children:`Date`}),` object, etc.).`]}),`
`,l.jsx(t.h2,{id:`date-fields`,children:`Date fields`}),`
`,l.jsxs(t.p,{children:[`Store dates as Date objects. Single-date pickers follow the same Controller-outer pattern
as any other field. `,l.jsx(t.a,{href:`?path=/docs/design-system-daterangepicker--docs`,children:l.jsx(t.code,{children:`DsDateRangePicker`})}),` is the
exception: it drives two form fields
simultaneously, so bind each field with `,l.jsx(t.code,{children:`useController`}),` and forward`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.code,{children:`field.value`}),` / `,l.jsx(t.code,{children:`field.onChange`}),` / `,l.jsx(t.code,{children:`field.onBlur`}),` through the range picker's
props and slots. Error state flows through
`,l.jsx(t.code,{children:`slotProps.startDateFormControl`}),` / `,l.jsx(t.code,{children:`slotProps.endDateFormControl`}),`;`,l.jsx(t.code,{children:`onBlur`}),` is
forwarded via `,l.jsx(t.code,{children:`slotProps.startDatePicker`}),` / `,l.jsx(t.code,{children:`slotProps.endDatePicker`}),`(
`,l.jsx(t.code,{children:`DsFormControl`}),` does not accept `,l.jsx(t.code,{children:`onBlur`}),`).`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`
<Controller
name="birthDate"
control={control}
render={({ field, fieldState }) => (
	<DsFormControl
		label="Birth Date"
		required
		status="error"
		messageIcon="cancel"
		message={fieldState.error?.message}
	>
		<DsFormControl.DatePicker {...field} />
	</DsFormControl>
)}
/>

const { field: eventStartField } = useController({ name: 'eventStartDate', control });
const { field: eventEndField } = useController({ name: 'eventEndDate', control });

<DsDateRangePicker
  value={[eventStartField.value, eventEndField.value]}
  onChange={([start, end]) => {
      eventStartField.onChange(start);
      eventEndField.onChange(end);
  }}
  slotProps={{
      startDatePicker: { onBlur: eventStartField.onBlur },
      endDatePicker:   { onBlur: eventEndField.onBlur },
      startDateFormControl: {
          required: true,
          status: 'error',
          messageIcon: 'cancel',
          message: errors.eventStartDate?.message,
      },
      endDateFormControl: {
          required: true,
          status: 'error',
          messageIcon: 'cancel',
          message: errors.eventEndDate?.message,
      },
  }}
/>`}),`
`,l.jsx(t.h2,{id:`grouped-controls-radio-checkbox`,children:`Grouped controls (radio, checkbox)`}),`
`,l.jsxs(t.p,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-radiogroup--docs`,children:l.jsx(t.code,{children:`DsRadioGroup`})}),` and
`,l.jsx(t.a,{href:`?path=/docs/design-system-checkbox--docs`,children:l.jsx(t.code,{children:`DsCheckbox`})}),` render their own labels, so they sit alongside —
not inside — `,l.jsx(t.code,{children:`DsFormControl`}),`. Wrap them in `,l.jsx(t.code,{children:`Controller`}),` just like any other field so RHF
owns value, dirty, and touched state. When you need to render an inline error message (for example below a
radio group), use `,l.jsx(t.a,{href:`?path=/docs/design-system-typography--docs`,children:l.jsx(t.code,{children:`DsTypography`})}),` and the
`,l.jsx(t.code,{children:`--background-error`}),` token — never inline styles or raw HTML elements.`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`
<Controller
  name="subscription"
  control={control}
  render={({ field, fieldState }) => (
      <>
          <DsRadioGroup.Root value={field.value ?? ''} onValueChange={field.onChange}>
              <DsRadioGroup.Item value="basic" label="Basic" />
              <DsRadioGroup.Item value="pro" label="Pro" />
              <DsRadioGroup.Item value="enterprise" label="Enterprise" />
          </DsRadioGroup.Root>
          {fieldState.isTouched && fieldState.error && (
              <DsTypography variant="body-xs-reg" style={{ color: 'var(--background-error)' }}>
                  {fieldState.error.message}
              </DsTypography>
          )}
      </>
  )}
/>

<Controller
  name="acceptTerms"
  control={control}
  render={({ field }) => (
      <DsCheckbox
          label="I accept the terms and conditions"
          checked={!!field.value}
          onCheckedChange={(checked) => field.onChange(checked === true)}
          onBlur={field.onBlur}
      />
  )}
/>`}),`
`,l.jsx(t.h2,{id:`submit-gating-and-reset`,children:`Submit gating and reset`}),`
`,l.jsx(t.p,{children:`Avoid disabling submit purely based on validation state. Users should be able to attempt submission and receive clear feedback about what needs fixing.`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsx(t.li,{children:`Disable submit when no meaningful action can occur (e.g. no changes in edit forms)`}),`
`,l.jsxs(t.li,{children:[`Always disable while submitting, and surface the in-flight state through
`,l.jsx(t.a,{href:`?path=/docs/design-system-buttonv3--docs`,children:l.jsx(t.code,{children:`DsButtonV3`})}),`'s `,l.jsx(t.code,{children:`loading`}),` prop so the button renders its
spinner in place of the label`]}),`
`,l.jsx(t.li,{children:`Do not gate submit on isValid`}),`
`]}),`
`,l.jsx(t.p,{children:`For edit/update forms, disable until the user has made changes:`}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<DsButtonV3 type="submit" disabled={!isDirty || isSubmitting} loading={isSubmitting}>
  Submit
</DsButtonV3>`}),`
`,l.jsx(t.p,{children:`For create forms, keep submit enabled and rely on validation on submit:`}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<DsButtonV3 type="submit" disabled={isSubmitting} loading={isSubmitting}>
  Submit
</DsButtonV3>`}),`
`,l.jsx(t.h2,{id:`checklist`,children:`Checklist`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Schema lives in a sibling `,l.jsx(t.code,{children:`<form-name>-schema.ts`}),` and drives both types and copy.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`useForm`}),` uses `,l.jsx(t.code,{children:`zodResolver`}),`, `,l.jsx(t.code,{children:`mode: 'onChange'`}),`, and a complete
`,l.jsx(t.code,{children:`defaultValues`}),` object.`]}),`
`,l.jsxs(t.li,{children:[`The form tree is wrapped in `,l.jsx(t.code,{children:`FormProvider`}),`.`]}),`
`,l.jsxs(t.li,{children:[`Every field is bound with `,l.jsx(t.code,{children:`Controller`}),` — never `,l.jsx(t.code,{children:`register`}),`. Reach for
`,l.jsx(t.code,{children:`useController`}),` only when one input drives multiple fields (for example
`,l.jsx(t.code,{children:`DsDateRangePicker`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`Controller`}),` is the outer element; `,l.jsx(t.code,{children:`DsFormControl`}),` lives inside
`,l.jsx(t.code,{children:`render`}),` and reads status/message from `,l.jsx(t.code,{children:`fieldState`}),`.`]}),`
`,l.jsxs(t.li,{children:[`Inline text (for example grouped-control error messages) uses `,l.jsx(t.code,{children:`DsTypography`}),` and
design tokens like `,l.jsx(t.code,{children:`{`}),`var(--background-error)`,l.jsx(t.code,{children:`}`}),` — no raw HTML or inline style colors.`]}),`
`,l.jsxs(t.li,{children:[`Inputs with standard `,l.jsx(t.code,{children:`value`}),`/`,l.jsx(t.code,{children:`onChange`}),`/`,l.jsx(t.code,{children:`onBlur`}),` semantics get
`,l.jsx(t.code,{children:`{...field}`}),` spread straight into them. Only map callbacks explicitly when the control
exposes a different shape (e.g. `,l.jsx(t.code,{children:`onValueChange`}),`, `,l.jsx(t.code,{children:`onCheckedChange`}),`, a`,l.jsx(t.code,{children:`Date`}),`
object) — no custom `,l.jsx(t.code,{children:`setValue`}),` helper.`]}),`
`,l.jsxs(t.li,{children:[`When one input writes to multiple fields at once (for example `,l.jsx(t.code,{children:`DsDateRangePicker`}),`),
create a `,l.jsx(t.code,{children:`useController`}),` per field and call each `,l.jsx(t.code,{children:`field.onChange`}),` in the
shared handler — do not reach for `,l.jsx(t.code,{children:`setValue`}),`. Forward `,l.jsx(t.code,{children:`field.onBlur`}),`
through the matching sub-component slot (e.g.
`,l.jsx(t.code,{children:`{`}),`slotProps.startDatePicker.onBlur`,l.jsx(t.code,{children:`}`}),`), not the form-control slot.`]}),`
`,l.jsxs(t.li,{children:[`Submit is `,l.jsx(t.strong,{children:`not`}),` gated on `,l.jsx(t.code,{children:`isValid`}),`.`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Edit forms: `,l.jsx(t.code,{children:`disabled={!isDirty || isSubmitting}`})]}),`
`,l.jsxs(t.li,{children:[`Create forms: `,l.jsx(t.code,{children:`disabled={isSubmitting}`})]}),`
`]}),`
`]}),`
`]})]})}function c(e={}){let{wrapper:t}={...n(),...e.components};return t?l.jsx(t,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=t(),r(),o()})))()}u();export{c as default};