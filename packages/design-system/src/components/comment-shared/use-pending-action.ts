import { useRef, useState } from 'react';

export type CommentAction<Args extends unknown[] = []> = (...args: Args) => unknown;

const isPromiseLike = (value: unknown): value is PromiseLike<unknown> =>
	typeof value === 'object' && value !== null && 'then' in value && typeof value.then === 'function';

/**
 * Runs `action` and reports `pending` while the promise it returns is unsettled.
 * Resolves to `true` when the action succeeded (or returned no promise), `false` when it threw or rejected.
 */
export const usePendingAction = <Args extends unknown[]>(action: CommentAction<Args> | undefined) => {
	const [pending, setPending] = useState(false);
	const pendingRef = useRef(false);

	const run = async (...args: Args): Promise<boolean> => {
		if (!action || pendingRef.current) {
			return false;
		}

		pendingRef.current = true;

		try {
			const result = action(...args);

			if (isPromiseLike(result)) {
				setPending(true);
				await result;
			}

			return true;
		} catch {
			return false;
		} finally {
			pendingRef.current = false;
			setPending(false);
		}
	};

	return { pending, run };
};
