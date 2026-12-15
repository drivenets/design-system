import { createContext, useContext, useId, useState, type MouseEvent } from 'react';
import classNames from 'classnames';
import { Tabs } from '@ark-ui/react/tabs';
import { TooltipTriggerContext } from '../../utils/tooltip-trigger-context';
import type {
	DsVerticalTabsContentProps,
	DsVerticalTabsListProps,
	DsVerticalTabsRootProps,
	DsVerticalTabsTabProps,
} from './ds-vertical-tabs.types';
import styles from './ds-vertical-tabs.module.scss';

/**
 * Filled in by the tabs as they render. A tab wrapped in `DsTooltip` carries the tooltip's trigger
 * id, which Ark must also use to find it, and a disabled one there stays focusable but unselectable.
 */
interface TabsRegistry {
	triggerIds: Map<string, string>;
	blocked: Set<string>;
}

const TabsRegistryContext = createContext<TabsRegistry | null>(null);

const blockClick = (event: MouseEvent<HTMLButtonElement>) => {
	event.preventDefault();
};

/**
 * Design system vertical tabs component - compound component for flexible vertical navigation
 *
 * @example
 * ```tsx
 * <DsVerticalTabs value={selected} onValueChange={handleChange}>
 *   <DsVerticalTabs.List>
 *     <DsVerticalTabs.Tab value="status">
 *       <span>Status</span>
 *       <span className={styles.badge}>5</span>
 *     </DsVerticalTabs.Tab>
 *     <DsVerticalTabs.Tab value="date">Date</DsVerticalTabs.Tab>
 *   </DsVerticalTabs.List>
 *   <DsVerticalTabs.Content value="status">Status filters...</DsVerticalTabs.Content>
 *   <DsVerticalTabs.Content value="date">Date filters...</DsVerticalTabs.Content>
 * </DsVerticalTabs>
 * ```
 */
const DsVerticalTabsRoot = ({
	value,
	onValueChange,
	className,
	style,
	children,
}: DsVerticalTabsRootProps) => {
	const baseId = useId();
	const [registry] = useState<TabsRegistry>(() => ({ triggerIds: new Map(), blocked: new Set() }));
	const [ownValue, setOwnValue] = useState<string | null>(null);

	const handleValueChange = (details: { value: string | null }) => {
		if (details.value !== null && registry.blocked.has(details.value)) {
			return;
		}

		setOwnValue(details.value);
		onValueChange?.(details.value);
	};

	return (
		<TabsRegistryContext.Provider value={registry}>
			<Tabs.Root
				orientation="vertical"
				ids={{ trigger: (tab) => registry.triggerIds.get(tab) ?? `${baseId}-trigger-${tab}` }}
				// Always controlled, so a blocked tab never gets selected.
				value={value === undefined ? ownValue : value}
				onValueChange={handleValueChange}
				className={className}
				style={style}
			>
				{children}
			</Tabs.Root>
		</TabsRegistryContext.Provider>
	);
};

/**
 * Container for tab triggers
 */
const DsVerticalTabsList = ({ className, children }: DsVerticalTabsListProps) => {
	return <Tabs.List className={classNames(styles.tabList, className)}>{children}</Tabs.List>;
};

/**
 * Individual tab trigger - fully customizable content. Wrapped in `DsTooltip` while disabled, it
 * stays focusable so the tooltip can explain why.
 */
const DsVerticalTabsTab = ({
	value,
	disabled,
	className,
	children,
	id,
	'aria-describedby': ariaDescribedBy,
	...triggerProps
}: DsVerticalTabsTabProps) => {
	const registry = useContext(TabsRegistryContext);
	const tooltip = useContext(TooltipTriggerContext);
	const descriptionId = useId();
	// A natively disabled tab gets no hover or focus, so its tooltip could never open.
	const explainsDisabled = Boolean(disabled && id && id === tooltip?.triggerId);
	// Zag links the tooltip only while it is open; link a hidden copy instead, so it is always read once.
	const describedBy = explainsDisabled
		? [descriptionId, ariaDescribedBy === tooltip?.contentId ? undefined : ariaDescribedBy]
				.filter(Boolean)
				.join(' ')
		: ariaDescribedBy;

	if (registry) {
		if (id) {
			registry.triggerIds.set(value, id);
		} else {
			registry.triggerIds.delete(value);
		}

		if (explainsDisabled) {
			registry.blocked.add(value);
		} else {
			registry.blocked.delete(value);
		}
	}

	return (
		<Tabs.Trigger
			{...triggerProps}
			id={id}
			value={value}
			disabled={disabled && !explainsDisabled}
			aria-disabled={explainsDisabled || undefined}
			aria-describedby={describedBy}
			data-disabled={explainsDisabled ? '' : undefined}
			className={classNames(styles.tabItem, className)}
			onClickCapture={explainsDisabled ? blockClick : undefined}
		>
			{children}
			{explainsDisabled && (
				<span id={descriptionId} hidden>
					{tooltip?.content}
				</span>
			)}
		</Tabs.Trigger>
	);
};

/**
 * Tab content panel - displays when corresponding tab is active
 */
const DsVerticalTabsContent = ({ value, className, children }: DsVerticalTabsContentProps) => {
	return (
		<Tabs.Content value={value} className={className}>
			{children}
		</Tabs.Content>
	);
};

DsVerticalTabsList.displayName = 'DsVerticalTabs.List';
DsVerticalTabsTab.displayName = 'DsVerticalTabs.Tab';
DsVerticalTabsContent.displayName = 'DsVerticalTabs.Content';

const DsVerticalTabs = Object.assign(DsVerticalTabsRoot, {
	displayName: 'DsVerticalTabs',
	List: DsVerticalTabsList,
	Tab: DsVerticalTabsTab,
	Content: DsVerticalTabsContent,
});

export default DsVerticalTabs;
