import type {
	DsFilterConditionOption,
	DsFilterDocument,
	DsFilterGroupPartValue,
	DsFilterGroupValue,
	DsFilterGroupPartOperator,
	DsFilterResolvedGroupField,
	DsFilterResolvedGroupPart,
	DsFilterTreeNode,
} from '../../ds-filters-bar.types';
import type { LoadStateLocale } from '../ds-filters-bar-load-state';

export interface GroupPartLocale extends LoadStateLocale {
	noMatches: string;
	/**
	 * Accessible name and placeholder of the option search. Receive the part label.
	 */
	search: (partLabel: string) => string;
	searchPlaceholder: (partLabel: string) => string;
	/**
	 * Helper text of a part whose parent is empty. Receives the parent's label.
	 */
	selectParentFirst: (parentLabel: string) => string;
	/**
	 * Accessible name of the operator select of a part that offers several operators. Receives the
	 * part label.
	 */
	partOperator: (partLabel: string) => string;
}

export interface GroupPartProps {
	group: DsFilterResolvedGroupField;
	part: DsFilterResolvedGroupPart;
	/**
	 * The whole group's value
	 */
	value: DsFilterGroupValue;
	/**
	 * The group's options snapshot, which names selected options a loaded list leaves out
	 */
	selectedOptions?: ReadonlyArray<DsFilterConditionOption>;
	/**
	 * Whether the part may load its options. Pass `false` while its dialog is closed.
	 */
	enabled: boolean;
	/**
	 * The document Save would produce now. The loader gets it with the group's condition holding
	 * the other parts.
	 */
	draft: DsFilterDocument;
	/**
	 * Id of the condition being edited. The loader's draft holds the group there, and keeps any
	 * other condition on the same group as it is.
	 */
	conditionId: string;
	/**
	 * Text the options are searched by, from a search input outside. Omit to let enum and tree
	 * parts show their own search input.
	 */
	search?: string;
	locale: GroupPartLocale;
	className?: string;
	/**
	 * Receives `undefined` when the part is cleared, and the options the part loaded, so their
	 * labels can be kept
	 */
	onValueChange: (value: DsFilterGroupPartValue | undefined, loaded: ReadonlyArray<DsFilterTreeNode>) => void;
	onOperatorChange: (operator: DsFilterGroupPartOperator) => void;
}
