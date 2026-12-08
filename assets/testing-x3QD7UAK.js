import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Cj9sBYmf.js";import{i as n,r}from"./react-8OPoRgPO.js";import{a as i,s as a}from"./blocks-CYtn826x.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guidelines/Testing`}),`
`,(0,c.jsx)(t.h1,{id:`testing-with-jsdom`,children:`Testing with JSDOM`}),`
`,(0,c.jsxs)(t.p,{children:[`Components render and respond to user events in JSDOM-based test runners (Vitest or Jest with `,(0,c.jsx)(t.code,{children:`jsdom`}),`). JSDOM lacks a
few browser APIs the components use, so add these stubs to your test setup file:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-typescript`,children:`// vitest.setup.ts or jest.setup.ts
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
`,(0,c.jsx)(t.p,{children:`Without them:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Components with responsive props (`,(0,c.jsx)(t.code,{children:`DsButton`}),`, `,(0,c.jsx)(t.code,{children:`DsStack`}),`, `,(0,c.jsx)(t.code,{children:`DsGrid`}),`, `,(0,c.jsx)(t.code,{children:`DsDrawer`}),`, `,(0,c.jsx)(t.code,{children:`DsPanel`}),` and anything built on
them, such as `,(0,c.jsx)(t.code,{children:`DsDatePicker`}),` and `,(0,c.jsx)(t.code,{children:`DsTable`}),`) throw `,(0,c.jsx)(t.code,{children:`window.matchMedia is not a function`}),` on render.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Opening `,(0,c.jsx)(t.code,{children:`DsSelect`}),`, `,(0,c.jsx)(t.code,{children:`DsAutocomplete`}),` or another positioned overlay throws `,(0,c.jsx)(t.code,{children:`ResizeObserver is not defined`}),`, and so do
components that measure their content, such as `,(0,c.jsx)(t.code,{children:`DsTable`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DsSelect`}),` never commits the chosen option, and `,(0,c.jsx)(t.code,{children:`DsTimePicker`}),` throws when it opens (`,(0,c.jsx)(t.code,{children:`scrollTo`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DsCommentThread`}),` throws on render (`,(0,c.jsx)(t.code,{children:`scrollIntoView`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`older-jsdom-versions`,children:`Older JSDOM versions`}),`
`,(0,c.jsx)(t.p,{children:`Jest 29 and 30 ship jsdom 20 and 26.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Before jsdom 30 there is no `,(0,c.jsx)(t.code,{children:`CSS.escape`}),`. Keyboard navigation in `,(0,c.jsx)(t.code,{children:`DsAutocomplete`}),` and `,(0,c.jsx)(t.code,{children:`DsRadioGroup`}),`, and
`,(0,c.jsx)(t.code,{children:`DsTable`}),` column sizing, call it and throw `,(0,c.jsx)(t.code,{children:`CSS is not defined`}),`. `,(0,c.jsx)(t.code,{children:`@testing-library/jest-dom`}),` installs a polyfill;
without it, install `,(0,c.jsx)(t.code,{children:`css.escape`}),` and import it in your setup file.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Before jsdom 27, highlighted option text is split, so `,(0,c.jsx)(t.code,{children:`DsAutocomplete`}),` options are named "Ban ana" instead of
"Banana". Match on text content instead
(`,(0,c.jsx)(t.code,{children:`getByRole('option', { name: (_name, element) => element.textContent.includes('Banana') })`}),`), or use jsdom 27 or
later.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`css-imports-in-jest`,children:`CSS imports in Jest`}),`
`,(0,c.jsxs)(t.p,{children:[`If a test imports `,(0,c.jsx)(t.code,{children:`@drivenets/design-system/index.min.css`}),`, map CSS files to a stub in Jest
(`,(0,c.jsx)(t.code,{children:`moduleNameMapper: { '\\\\.css$': '<rootDir>/style-stub.js' }`}),`). Vitest handles CSS imports on its own.`]}),`
`,(0,c.jsx)(t.h2,{id:`known-limitations`,children:`Known limitations`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`JSDOM does no layout. Elements have no size, so a `,(0,c.jsx)(t.code,{children:`DsTable`}),` with `,(0,c.jsx)(t.code,{children:`virtualized`}),` set renders no data rows. Leave
`,(0,c.jsx)(t.code,{children:`virtualized`}),` off in tests that check rows.`]}),`
`,(0,c.jsx)(t.li,{children:`Truncation (tooltips on truncated text), overlay positioning and scroll behavior can't be asserted. Cover them in a
real browser (for example Vitest browser mode or Playwright).`}),`
`,(0,c.jsxs)(t.li,{children:[`The `,(0,c.jsx)(t.code,{children:`matchMedia`}),` stub never matches, so responsive props resolve to the `,(0,c.jsx)(t.code,{children:`md`}),` breakpoint. Return `,(0,c.jsx)(t.code,{children:`matches: true`}),` to
test `,(0,c.jsx)(t.code,{children:`lg`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`The `,(0,c.jsx)(t.code,{children:`DsSlider`}),` thumb appears one tick after render, so find it with `,(0,c.jsx)(t.code,{children:`findByRole('slider')`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DsCodeInput`}),` logs JSDOM's "Not implemented: HTMLCanvasElement's getContext()" message. It is harmless.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`writing-tests`,children:`Writing tests`}),`
`,(0,c.jsxs)(t.p,{children:[`Query components by role and accessible name (`,(0,c.jsx)(t.code,{children:`getByRole('combobox')`}),`, `,(0,c.jsx)(t.code,{children:`getByRole('dialog', { name: 'Title' })`}),`) and
drive them with `,(0,c.jsx)(t.code,{children:`@testing-library/user-event`}),`. The design system runs its own scenarios with exactly this setup, on
jsdom 26 and the latest jsdom, in `,(0,c.jsx)(t.a,{href:`https://github.com/drivenets/design-system/tree/main/packages/design-system/tests/jsdom`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`tests/jsdom`})}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};