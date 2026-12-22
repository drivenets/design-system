import type {
	DsFilterCondition,
	DsFilterFieldCondition,
	DsFilterGroupValue,
	DsFilterRange,
} from '../ds-filters-bar.types';
import { isGroupPartFilled, isGroupValue } from '../group-field';

const AND = ' AND ';

const quote = (text: string) => `"${text.replace(/[\\"]/g, (char) => `\\${char}`)}"`;

const formatAtom = (value: string | number) => (typeof value === 'number' ? String(value) : quote(value));

const isRange = (
	value: DsFilterFieldCondition['value'],
): value is DsFilterRange<number> | DsFilterRange<string> => typeof value === 'object' && 'from' in value;

const serializeList = (path: string, operator: string, value: ReadonlyArray<string>): string => {
	const [only, ...others] = value;
	const negated = operator === '!=' || operator === 'NOT IN';

	if (!value.length) {
		return `${path} ${negated ? 'NOT IN' : 'IN'} ()`;
	}

	if (only !== undefined && !others.length && (operator === '=' || operator === '!=')) {
		return `${path} ${operator} ${formatAtom(only)}`;
	}

	return `${path} ${negated ? 'NOT IN' : 'IN'} (${value.map(formatAtom).join(', ')})`;
};

/**
 * One clause per filled part with its operator, as if each part were a subfield
 */
const serializeGroup = (field: string, value: DsFilterGroupValue): string => {
	const clauses = Object.entries(value).flatMap(([part, condition]) => {
		if (!isGroupPartFilled(condition)) {
			return [];
		}

		const path = `${field}.${part}`;
		const { operator, value: partValue } = condition;

		return [
			typeof partValue === 'string'
				? `${path} ${operator} ${formatAtom(partValue)}`
				: serializeList(path, operator, partValue),
		];
	});

	return clauses.length ? clauses.join(AND) : `${field} = ()`;
};

const serializeFieldCondition = (condition: DsFilterFieldCondition): string => {
	const { value, operator } = condition;
	const path = condition.subfield ? `${condition.field}.${condition.subfield}` : condition.field;

	if (isGroupValue(value)) {
		return serializeGroup(condition.field, value);
	}

	if (isRange(value)) {
		if (value.from === null && value.to === null) {
			return `${path} = ()`;
		}

		return [
			value.from === null ? '' : `${path} >= ${formatAtom(value.from)}`,
			value.to === null ? '' : `${path} <= ${formatAtom(value.to)}`,
		]
			.filter(Boolean)
			.join(AND);
	}

	if (typeof value !== 'object') {
		return `${path} ${operator} ${formatAtom(value)}`;
	}

	return serializeList(path, operator, value);
};

/**
 * Writes the conditions as query text, joined by `AND`. Nothing parses it back.
 */
export const serializeFilterQuery = (conditions: ReadonlyArray<DsFilterCondition>): string =>
	conditions
		.map((condition) =>
			condition.kind === 'search' ? quote(condition.text) : serializeFieldCondition(condition),
		)
		.filter(Boolean)
		.join(AND);
