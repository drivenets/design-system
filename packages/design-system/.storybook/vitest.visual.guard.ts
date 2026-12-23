import { beforeEach } from 'vitest';

const GOOGLE_FONTS_HOST = 'fonts.googleapis.com';

// Without `DS_VISUAL_TESTS`, `main.ts` keeps the Google Fonts links and leaves out the screenshot annotations,
// so every visual test would pass without comparing anything.
beforeEach(() => {
	if (document.querySelector(`link[href*="${GOOGLE_FONTS_HOST}"]`)) {
		throw new Error('Visual tests need DS_VISUAL_TESTS=1. Run them via `pnpm test:visual`.');
	}
});
