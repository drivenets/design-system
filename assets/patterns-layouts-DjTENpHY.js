import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-_pN0oOTM.js";import{i as n,r}from"./react-CGCvvqCI.js";import{a as i,o as a,s as o}from"./blocks-CF-JW9YJ.js";function s(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(i,{title:`Guidelines/Layouts`}),`
`,l.jsx(t.h1,{id:`layouts`,children:`Layouts`}),`
`,l.jsx(t.p,{children:`Compose layouts from design-system primitives instead of bespoke CSS. Pick the right primitive
for the job:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-stack--docs`,children:l.jsx(t.code,{children:`DsStack`})}),` — 1D arrangement (form fields, toolbars, action
rows).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-grid--docs`,children:l.jsx(t.code,{children:`DsGrid`})}),` / `,l.jsx(t.code,{children:`DsGridItem`}),` — 2D structure on a 12-column grid
(page layouts, two-column forms).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-card--docs`,children:l.jsx(t.code,{children:`DsCard`})}),` — grouped surface with header/body/footer slots
(section grouping, side-panels).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.a,{href:`?path=/docs/design-system-divider--docs`,children:l.jsx(t.code,{children:`DsDivider`})}),` — horizontal or vertical separation between
sections.`]}),`
`]}),`
`,l.jsx(t.p,{children:`All layout props accept responsive values so a single tree adapts across breakpoints.`}),`
`,l.jsx(t.h2,{id:`when-to-use-which`,children:`When to use which`}),`
`,l.jsxs(t.table,{children:[l.jsx(t.thead,{children:l.jsxs(t.tr,{children:[l.jsx(t.th,{children:`Primitive`}),l.jsx(t.th,{children:`Use for`}),l.jsx(t.th,{children:`Key props`})]})}),l.jsxs(t.tbody,{children:[l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`DsStack`})}),l.jsx(t.td,{children:`Vertical stacks of form fields, horizontal rows of actions, anything flex-based`}),l.jsxs(t.td,{children:[l.jsx(t.code,{children:`direction`}),`, `,l.jsx(t.code,{children:`gap`}),`, `,l.jsx(t.code,{children:`alignItems`}),`, `,l.jsx(t.code,{children:`justifyContent`}),`, `,l.jsx(t.code,{children:`flexWrap`}),`, `,l.jsx(t.code,{children:`flex`}),`, `,l.jsx(t.code,{children:`width`})]})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`DsGrid`})}),l.jsx(t.td,{children:`Page layouts, side-by-side form columns, any 2D placement`}),l.jsxs(t.td,{children:[l.jsx(t.code,{children:`columns`}),` (2–12), `,l.jsx(t.code,{children:`rows`}),` (1–8), `,l.jsx(t.code,{children:`gutter`}),`, `,l.jsx(t.code,{children:`margin`})]})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`DsGridItem`})}),l.jsxs(t.td,{children:[`Cells inside `,l.jsx(t.code,{children:`DsGrid`})]}),l.jsxs(t.td,{children:[l.jsx(t.code,{children:`colSpan`}),`, `,l.jsx(t.code,{children:`colStart`}),`, `,l.jsx(t.code,{children:`rowSpan`}),`, `,l.jsx(t.code,{children:`rowStart`})]})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`DsCard`})}),l.jsx(t.td,{children:`Grouping a logical chunk (a section of a form, a summary panel, a selectable tile)`}),l.jsxs(t.td,{children:[l.jsx(t.code,{children:`size`}),`, `,l.jsx(t.code,{children:`selectable`}),`, `,l.jsx(t.code,{children:`selected`}),`, `,l.jsx(t.code,{children:`highlightSelected`}),`, `,l.jsx(t.code,{children:`disabled`})]})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`DsDivider`})}),l.jsx(t.td,{children:`Separating sections inside a stack or card`}),l.jsx(t.td,{children:l.jsx(t.code,{children:`orientation`})})]})]})]}),`
`,l.jsxs(t.p,{children:[`Reach for `,l.jsx(t.code,{children:`DsStack`}),` first. Only step up to `,l.jsx(t.code,{children:`DsGrid`}),` when you need two
dimensions or precise column alignment across rows.`]}),`
`,l.jsx(t.hr,{}),`
`,l.jsx(t.h2,{id:`composing-forms`,children:`Composing forms`}),`
`,l.jsxs(t.p,{children:[`Forms are stacks of `,l.jsx(t.a,{href:`?path=/docs/design-system-formcontrol-text--docs`,children:l.jsx(t.code,{children:`DsFormControl`})}),`s. Use `,l.jsx(t.code,{children:`DsStack`}),` for the column of fields
and for the action row; use `,l.jsx(t.code,{children:`DsGrid`}),` when fields pair up side-by-side; use`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.code,{children:`DsCard`}),` to group related fields into visually distinct sections.`]}),`
`,l.jsx(t.h3,{id:`single-column-form`,children:`Single-column form`}),`
`,l.jsx(t.p,{children:`The canonical pattern: a vertical stack of fields, a divider, then a right-aligned action row.`}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<form onSubmit={handleSubmit(onSubmit)}>
  <DsStack direction="column" gap="16px" width="320px">
      <DsFormControl label="Name" required>
          <DsFormControl.TextInput placeholder="Enter your name" />
      </DsFormControl>

      <DsFormControl label="Email" required>
          <DsFormControl.TextInput type="email" placeholder="Enter your email" />
      </DsFormControl>

      <DsFormControl label="Description">
          <DsFormControl.Textarea placeholder="Tell us more" />
      </DsFormControl>

      <DsDivider />

      <DsStack direction="row" justifyContent="flex-end" gap="8px">
          <DsButton schema="secondary" variant="ghost">Cancel</DsButton>
          <DsButton type="submit">Submit</DsButton>
      </DsStack>
  </DsStack>

</form>`}),`
`,l.jsx(t.h3,{id:`two-column-form`,children:`Two-column form`}),`
`,l.jsxs(t.p,{children:[`Pair related fields (first/last name, start/end date) with `,l.jsx(t.code,{children:`DsGrid`}),` and`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.code,{children:`DsGridItem colSpan={6}`}),`. Fields that should span the full row use
`,l.jsx(t.code,{children:`colSpan="full"`}),`.`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<DsGrid columns={12} gutter={16}>
  <DsGridItem colSpan={6}>
      <DsFormControl label="First name" required>
          <DsFormControl.TextInput />
      </DsFormControl>
  </DsGridItem>
  <DsGridItem colSpan={6}>
      <DsFormControl label="Last name" required>
          <DsFormControl.TextInput />
      </DsFormControl>
  </DsGridItem>

  <DsGridItem colSpan="full">
      <DsFormControl label="Email" required>
          <DsFormControl.TextInput type="email" />
      </DsFormControl>
  </DsGridItem>

</DsGrid>`}),`
`,l.jsx(t.h3,{id:`grouped-sections-with-dscard`,children:`Grouped sections with DsCard`}),`
`,l.jsxs(t.p,{children:[`Longer forms are easier to scan when related fields live inside a `,l.jsx(t.code,{children:`DsCard`}),`. Put the
section title in `,l.jsx(t.code,{children:`DsCard.Header`}),`, the fields in `,l.jsx(t.code,{children:`DsCard.Body`}),` (nested`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.code,{children:`DsStack`}),`), and actions in `,l.jsx(t.code,{children:`DsCard.Footer`}),`.`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<DsCard.Root>
  <DsCard.Header>
      <DsTypography variant="heading4">Account</DsTypography>
  </DsCard.Header>
  <DsCard.Body>
      <DsStack direction="column" gap="16px">
          <DsFormControl label="Email" required>
              <DsFormControl.TextInput type="email" />
          </DsFormControl>
          <DsFormControl label="Password" required>
              <DsFormControl.TextInput type="password" />
          </DsFormControl>
      </DsStack>
  </DsCard.Body>
  <DsCard.Footer>
      <DsStack direction="row" justifyContent="flex-end" gap="8px">
          <DsButton schema="secondary" variant="ghost">Cancel</DsButton>
          <DsButton type="submit">Save</DsButton>
      </DsStack>
  </DsCard.Footer>
</DsCard.Root>`}),`
`,l.jsxs(t.p,{children:[`For multi-section forms, stack several cards with `,l.jsx(t.code,{children:`DsStack direction="column" gap="24px"`}),`, or separate in-card sub-sections with a horizontal `,l.jsx(t.code,{children:`DsDivider`}),`.`]}),`
`,l.jsx(t.h3,{id:`do--dont`,children:`Do / don't`}),`
`,l.jsxs(t.table,{children:[l.jsx(t.thead,{children:l.jsxs(t.tr,{children:[l.jsx(t.th,{children:`Do`}),l.jsx(t.th,{children:`Don't`})]})}),l.jsxs(t.tbody,{children:[l.jsxs(t.tr,{children:[l.jsxs(t.td,{children:[`Wrap the form body in `,l.jsx(t.code,{children:`DsStack direction="column"`})]}),l.jsxs(t.td,{children:[`Use a raw `,l.jsx(t.code,{children:`div`}),` with inline flex styles`]})]}),l.jsxs(t.tr,{children:[l.jsxs(t.td,{children:[`Use `,l.jsx(t.code,{children:`DsFormControl`}),` for every field (labels, required state, messages)`]}),l.jsxs(t.td,{children:[`Render bare inputs with a manual `,l.jsx(t.code,{children:`label`}),` element`]})]}),l.jsxs(t.tr,{children:[l.jsxs(t.td,{children:[`Let `,l.jsx(t.code,{children:`DsGrid`}),` handle column math on a 12-col track`]}),l.jsx(t.td,{children:`Hand-roll percentage widths`})]}),l.jsxs(t.tr,{children:[l.jsxs(t.td,{children:[`Align submit buttons with `,l.jsx(t.code,{children:`DsStack justifyContent="flex-end"`})]}),l.jsxs(t.td,{children:[`Rely on `,l.jsx(t.code,{children:`text-align: right`}),` on a wrapper`]})]})]})]}),`
`,l.jsx(t.hr,{}),`
`,l.jsx(t.h2,{id:`responsiveness`,children:`Responsiveness`}),`
`,l.jsx(t.p,{children:`The design system targets two breakpoints, defined in`}),`
`,l.jsxs(t.p,{children:[l.jsx(t.code,{children:`src/utils/responsive.ts`}),`:`]}),`
`,l.jsxs(t.table,{children:[l.jsx(t.thead,{children:l.jsxs(t.tr,{children:[l.jsx(t.th,{children:`Breakpoint`}),l.jsx(t.th,{children:`Matches`})]})}),l.jsxs(t.tbody,{children:[l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`md`})}),l.jsxs(t.td,{children:[`narrow viewports (below `,l.jsx(t.code,{children:`--breakpoint-lg`}),`)`]})]}),l.jsxs(t.tr,{children:[l.jsx(t.td,{children:l.jsx(t.code,{children:`lg`})}),l.jsxs(t.td,{children:[`wide viewports (at or above `,l.jsx(t.code,{children:`--breakpoint-lg`}),`)`]})]})]})]}),`
`,l.jsxs(t.p,{children:[`Any layout prop declared as `,l.jsx(t.code,{children:`ResponsiveValue<T>`}),` accepts either a plain value or a
`,l.jsx(t.code,{children:`Partial<Record<'lg' | 'md', T>>`}),`. The wrapper resolves the right value for the current
breakpoint; the underlying component never sees the responsive object.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.code,{children:`DsStack`}),` and `,l.jsx(t.code,{children:`DsGrid`}),` / `,l.jsx(t.code,{children:`DsGridItem`}),` are both wrapped with
`,l.jsx(t.code,{children:`withResponsiveProps`}),`, so their layout props are already responsive-aware.`]}),`
`,l.jsx(t.h3,{id:`example-stack-that-becomes-a-row-on-wide-screens`,children:`Example: stack that becomes a row on wide screens`}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<DsStack
  direction={{ md: 'column', lg: 'row' }}
  gap={{ md: 8, lg: 24 }}
  alignItems="center"
>
  <DsCard.Root>{/* ... */}</DsCard.Root>
  <DsCard.Root>{/* ... */}</DsCard.Root>
</DsStack>`}),`
`,l.jsx(t.h3,{id:`example-two-column-form-that-collapses-on-narrow-screens`,children:`Example: two-column form that collapses on narrow screens`}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`<DsGrid columns={12} gutter={{ md: 8, lg: 16 }}>
  <DsGridItem colSpan={{ md: 'full', lg: 6 }}>
      <DsFormControl label="First name">
          <DsFormControl.TextInput />
      </DsFormControl>
  </DsGridItem>
  <DsGridItem colSpan={{ md: 'full', lg: 6 }}>
      <DsFormControl label="Last name">
          <DsFormControl.TextInput />
      </DsFormControl>
  </DsGridItem>
</DsGrid>`}),`
`,l.jsx(t.h3,{id:`when-props-arent-enough`,children:`When props aren't enough`}),`
`,l.jsxs(t.p,{children:[`For conditional rendering or logic that depends on the breakpoint, use the hooks exported from
`,l.jsx(t.code,{children:`responsive.ts`}),`:`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`import { useBreakpoint, useResponsiveValue } from '@drivenets/design-system';

const Toolbar = () => {
const bp = useBreakpoint(); // 'lg' | 'md'
const maxItems = useResponsiveValue({ md: 3, lg: 8 });

  return bp === 'lg' ? <WideToolbar max={maxItems} /> : <CompactToolbar max={maxItems} />;

};`}),`
`,l.jsxs(t.p,{children:[`To give a custom component responsive props without rewriting it, wrap it with
`,l.jsx(t.code,{children:`withResponsiveProps`}),`:`]}),`
`,l.jsx(a,{dark:!0,language:`tsx`,code:`
import type { ComponentProps } from 'react';
import { withResponsiveProps } from '@drivenets/design-system';

interface MyComponentProps {
size: 'large' | 'medium' | 'small' | 'tiny';
label: string;
}

const MyComponent = ({ size, label }: MyComponentProps) => (

<div className={\`my-component my-component--\${size}\`}>{label}</div>
);

export const MyResponsiveComponent = withResponsiveProps(MyComponent, ['size']);

// No need to redefine the props — withResponsiveProps rewrites the listed keys
// to accept responsive values, and the type is inferred automatically:
type MyResponsiveComponentProps = ComponentProps<typeof MyResponsiveComponent>;

// Consumers can now pass:

<MyResponsiveComponent label="Hello" size={{ md: 'small', lg: 'large' }} />`})]})}function c(e={}){let{wrapper:t}={...n(),...e.components};return t?l.jsx(t,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=t(),r(),o()})))()}u();export{c as default};