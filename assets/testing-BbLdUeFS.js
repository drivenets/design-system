import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DXxSnjdA.js";import{i as n,r}from"./react-CGCvvqCI.js";import{a as i,s as a}from"./blocks-BvWr497K.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`Guidelines/Testing`}),`
`,c.jsx(t.h1,{id:`testing-with-jsdom`,children:`Testing with JSDOM`}),`
`,c.jsxs(t.p,{children:[`Components render and respond to user events in JSDOM-based test runners (Vitest or Jest with `,c.jsx(t.code,{children:`jsdom`}),`). JSDOM lacks a
few browser APIs the components use, so add these stubs to your test setup file:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// vitest.setup.ts or jest.setup.ts
window.matchMedia = (query: string) => ({
	matches: false,
	media: query,
	onchange: null,
	addEventListener: () => {},
	removeEventListener: () => {},
	addListener: () => {},
	removeListener: () => {},
	dispatchEvent: () => false,
});

globalThis.ResizeObserver = class {
	observe() {}
	unobserve() {}
	disconnect() {}
};

Element.prototype.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
`})}),`
`,c.jsx(t.p,{children:`Without them:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Components with responsive props (`,c.jsx(t.code,{children:`DsButton`}),`, `,c.jsx(t.code,{children:`DsStack`}),`, `,c.jsx(t.code,{children:`DsGrid`}),`, `,c.jsx(t.code,{children:`DsDrawer`}),`, `,c.jsx(t.code,{children:`DsPanel`}),` and anything built on
them, such as `,c.jsx(t.code,{children:`DsDatePicker`}),` and `,c.jsx(t.code,{children:`DsTable`}),`) throw `,c.jsx(t.code,{children:`window.matchMedia is not a function`}),` on render.`]}),`
`,c.jsxs(t.li,{children:[`Opening `,c.jsx(t.code,{children:`DsSelect`}),`, `,c.jsx(t.code,{children:`DsAutocomplete`}),` or another positioned overlay throws `,c.jsx(t.code,{children:`ResizeObserver is not defined`}),`, and so do
components that measure their content, such as `,c.jsx(t.code,{children:`DsTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DsSelect`}),` never commits the chosen option, and `,c.jsx(t.code,{children:`DsTimePicker`}),` throws when it opens (`,c.jsx(t.code,{children:`scrollTo`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DsCommentThread`}),` throws on render (`,c.jsx(t.code,{children:`scrollIntoView`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`older-jsdom-versions`,children:`Older JSDOM versions`}),`
`,c.jsx(t.p,{children:`Jest 29 and 30 ship jsdom 20 and 26.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Before jsdom 30 there is no `,c.jsx(t.code,{children:`CSS.escape`}),`. Keyboard navigation in `,c.jsx(t.code,{children:`DsAutocomplete`}),` and `,c.jsx(t.code,{children:`DsRadioGroup`}),`, and
`,c.jsx(t.code,{children:`DsTable`}),` column sizing, call it and throw `,c.jsx(t.code,{children:`CSS is not defined`}),`. `,c.jsx(t.code,{children:`@testing-library/jest-dom`}),` installs a polyfill;
without it, install `,c.jsx(t.code,{children:`css.escape`}),` and import it in your setup file.`]}),`
`,c.jsxs(t.li,{children:[`Before jsdom 27, highlighted option text is split, so `,c.jsx(t.code,{children:`DsAutocomplete`}),` options are named "Ban ana" instead of
"Banana". Match on text content instead
(`,c.jsx(t.code,{children:`getByRole('option', { name: (_name, element) => element.textContent.includes('Banana') })`}),`), or use jsdom 27 or
later.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`css-imports-in-jest`,children:`CSS imports in Jest`}),`
`,c.jsxs(t.p,{children:[`If a test imports `,c.jsx(t.code,{children:`@drivenets/design-system/index.min.css`}),`, map CSS files to a stub in Jest
(`,c.jsx(t.code,{children:`moduleNameMapper: { '\\\\.css$': '<rootDir>/style-stub.js' }`}),`). Vitest handles CSS imports on its own.`]}),`
`,c.jsx(t.h2,{id:`known-limitations`,children:`Known limitations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`JSDOM does no layout. Elements have no size, so a `,c.jsx(t.code,{children:`DsTable`}),` with `,c.jsx(t.code,{children:`virtualized`}),` set renders no data rows. Leave
`,c.jsx(t.code,{children:`virtualized`}),` off in tests that check rows.`]}),`
`,c.jsx(t.li,{children:`Truncation (tooltips on truncated text), overlay positioning and scroll behavior can't be asserted. Cover them in a
real browser (for example Vitest browser mode or Playwright).`}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`matchMedia`}),` stub never matches, so responsive props resolve to the `,c.jsx(t.code,{children:`md`}),` breakpoint. Return `,c.jsx(t.code,{children:`matches: true`}),` to
test `,c.jsx(t.code,{children:`lg`}),`.`]}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`DsSlider`}),` thumb appears one tick after render, so find it with `,c.jsx(t.code,{children:`findByRole('slider')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DsCodeInput`}),` logs JSDOM's "Not implemented: HTMLCanvasElement's getContext()" message. It is harmless.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`writing-tests`,children:`Writing tests`}),`
`,c.jsxs(t.p,{children:[`Query components by role and accessible name (`,c.jsx(t.code,{children:`getByRole('combobox')`}),`, `,c.jsx(t.code,{children:`getByRole('dialog', { name: 'Title' })`}),`) and
drive them with `,c.jsx(t.code,{children:`@testing-library/user-event`}),`. The design system runs its own scenarios with exactly this setup, on
jsdom 26 and the latest jsdom, in `,c.jsx(t.a,{href:`https://github.com/drivenets/design-system/tree/main/packages/design-system/tests/jsdom`,rel:`nofollow`,children:c.jsx(t.code,{children:`tests/jsdom`})}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};