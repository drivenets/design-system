import { useState, type ButtonHTMLAttributes, type ComponentType, type ReactNode } from 'react';
import classNames from 'classnames';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
	Link,
	RouterProvider,
} from '@tanstack/react-router';
import DsCatalogLayout from './ds-catalog-layout';
import { DsEmptyState } from '../ds-empty-state';
import { DsTypography } from '../ds-typography';
import { DsTextInput } from '../ds-text-input';
import { DsButtonV3 } from '../ds-button-v3';
import { DsSplitButton } from '../ds-split-button';
import { DsTable, type DsColumnDef } from '../ds-table';
import { DsAvatar } from '../ds-avatar';
import { DsBreadcrumb, type DsBreadcrumbItem } from '../ds-breadcrumb';
import { DsDapHeaderLogo } from '../ds-dap-header-logo';
import { DsIcon, type IconType } from '../ds-icon';
import { DsSmartTabs } from '../ds-smart-tabs';
import styles from './ds-catalog-layout.stories.module.scss';

const catalogBreadcrumbItems: DsBreadcrumbItem[] = [
	{ type: 'link', label: 'Automation', href: '/automation', icon: 'precision_manufacturing' },
	{ type: 'link', label: 'Planned executions', href: '/planned-executions', icon: 'event' },
];

const createCatalogLayoutStoryRouter = (Story: ComponentType, initialPath: string) => {
	const rootRoute = createRootRoute({
		component: () => <Story />,
	});

	const indexRoute = createRoute({
		getParentRoute: () => rootRoute,
		path: '/',
		component: () => null,
	});

	const automationRoute = createRoute({
		getParentRoute: () => rootRoute,
		path: '/automation',
		component: () => null,
	});

	const plannedExecutionsRoute = createRoute({
		getParentRoute: () => rootRoute,
		path: '/planned-executions',
		component: () => null,
	});

	return createRouter({
		routeTree: rootRoute.addChildren([indexRoute, automationRoute, plannedExecutionsRoute]),
		history: createMemoryHistory({ initialEntries: [initialPath] }),
		// Every router resets the window scroll to the top on render, which yanks the Autodocs
		// page back up each time a story mounts. A predicate returning false skips that reset.
		scrollRestoration: () => false,
	});
};

const withTanStackRouter = (Story: ComponentType, initialPath = '/planned-executions') => (
	<RouterProvider router={createCatalogLayoutStoryRouter(Story, initialPath)} />
);

type CatalogRow = { id: string; name: string; status: string };

const catalogColumns: DsColumnDef<CatalogRow>[] = [
	{ accessorKey: 'name', header: 'Name', cell: (info) => info.getValue() },
	{ accessorKey: 'status', header: 'Status', cell: (info) => info.getValue() },
];

const catalogData: CatalogRow[] = [
	{ id: '1', name: 'NE-001', status: 'Active' },
	{ id: '2', name: 'NE-002', status: 'Active' },
	{ id: '3', name: 'NE-003', status: 'Inactive' },
];

const refreshOptions = [
	{ label: '30s', value: '30' },
	{ label: '1m', value: '60' },
	{ label: '5m', value: '300' },
];

const meta: Meta<typeof DsCatalogLayout> = {
	title: 'Components/CatalogLayout',
	component: DsCatalogLayout,
	decorators: [(Story) => withTanStackRouter(Story, '/planned-executions')],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: `
Compound layout for data-heavy catalog pages (tables/lists). Provides the structural shell —
the regions and breakpoints — and lets consumers fill in app-specific content (top bar, side
menu items, table/list, empty state).

Start with the **Side Menu Pinned** story for the pin/unpin interaction, then **Default** for the
full region map.

**Regions**

- \`CatalogLayout\` — full-viewport flex column surface
- \`CatalogLayout.Header\` — slot for top bar navigation (full width)
- \`CatalogLayout.Body\` — horizontal row containing the optional side menu and the content column
- \`CatalogLayout.SideMenu\` — collapsible icon rail (60px); on hover, an absolute panel overlays at
  256px without shifting content; when \`pinned\`, the 256px panel pushes the content. Pass
  \`onPinnedChange\` to render the built-in pin/unpin button (top-right of the expanded panel).
- \`CatalogLayout.Content\` — content column with vertical 24px margin and horizontal margins of 24px
  (with side menu) or 40px (without). Vertical gap is 16px.
- \`CatalogLayout.ContentHeader\` — title row with optional trailing actions; optional children
  render as a content-header item below the title row (e.g. a smart tabs group).

Result regions (table/list), empty states, and side-menu items are intentionally consumer-owned.
				`,
			},
		},
	},
	argTypes: {
		fillParent: {
			control: 'boolean',
			description: 'Use 100% height (fill parent) instead of 100vh (fill viewport)',
		},
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
};

export default meta;

type Story = StoryObj<typeof DsCatalogLayout>;

const TopBarNavigation = () => (
	<div className={styles.topBar}>
		<div className={styles.topBarLeading}>
			<div className={styles.topBarLogo}>
				<Link to="/" aria-label="DAP home" className={styles.topBarHomeLink}>
					<DsDapHeaderLogo />
				</Link>
				<DsButtonV3 variant="tertiary" color="light" size="large" icon="apps" aria-label="Apps" />
			</div>
			<div className={styles.topBarBreadcrumbs}>
				<DsBreadcrumb items={catalogBreadcrumbItems} />
			</div>
		</div>
		<div className={styles.topBarTrailing}>
			<DsButtonV3 variant="primary" size="small" icon="special-netgen-s">
				NetGen
			</DsButtonV3>
			<div className={styles.topBarUserMenu}>
				<DsAvatar name="PH" size="regular" type="circle" />
				<DsIcon icon="keyboard_arrow_down" size="small" />
			</div>
		</div>
	</div>
);

TopBarNavigation.displayName = 'TopBarNavigation';

interface SideMenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	icon: IconType;
	label: string;
	selected?: boolean;
}

const SideMenuItem = ({ icon, label, selected = false, className, ...rest }: SideMenuItemProps) => (
	<button
		type="button"
		{...rest}
		className={classNames(styles.sideMenuItem, className)}
		aria-label={rest['aria-label'] ?? label}
		aria-current={selected ? 'page' : undefined}
		{...(selected ? { 'data-selected': '' } : {})}
	>
		<DsIcon icon={icon} size="small" />
		<DsTypography variant="body-sm-md" className={styles.sideMenuItemLabel}>
			{label}
		</DsTypography>
	</button>
);

SideMenuItem.displayName = 'SideMenuItem';

const SideMenuItems = () => (
	<>
		<SideMenuItem icon="readiness_score" label="Readiness" />
		<SideMenuItem icon="view_list" label="View list" />
		<SideMenuItem icon="input_circle" label="Inputs" />
		<SideMenuItem icon="calendar_today" label="Planned executions" selected />
		<SideMenuItem icon="autoplay" label="Autoplay" />
		<SideMenuItem icon="checklist" label="Checklist" />
		<SideMenuItem icon="help" label="Help" />
	</>
);

SideMenuItems.displayName = 'SideMenuItems';

const ContentHeaderActions = () => {
	const [refreshInterval, setRefreshInterval] = useState('30');

	return (
		<>
			<DsTextInput className={styles.contentHeaderSearch} placeholder="Search" />
			<DsButtonV3 variant="secondary" size="medium" icon="filter_list" aria-label="Filter" />
			<DsSplitButton
				slotProps={{
					button: { icon: 'refresh', 'aria-label': 'Refresh' },
					select: {
						options: refreshOptions,
						value: refreshInterval,
						onValueChange: (value) => value && setRefreshInterval(value),
						multiple: false,
					},
				}}
			/>
			<DsButtonV3 variant="secondary" size="medium" icon="add">
				New
			</DsButtonV3>
		</>
	);
};

ContentHeaderActions.displayName = 'ContentHeaderActions';

const SmartTabsItem = () => {
	const [activeTab, setActiveTab] = useState('all');

	return (
		<DsSmartTabs activeTab={activeTab} onTabClick={setActiveTab}>
			<DsSmartTabs.Tab label="All" value="all" icon="view_apps" color="dark-blue" content={728} />
			<DsSmartTabs.Tab label="Scheduled" value="scheduled" icon="alarm" color="gray" content={198} />
			<DsSmartTabs.Tab
				label="Recurrent active"
				value="recurrent-active"
				icon="event_repeat"
				color="gray"
				content={198}
			/>
		</DsSmartTabs>
	);
};

SmartTabsItem.displayName = 'SmartTabsItem';

const ResultsCard = ({ children }: { children: ReactNode }) => (
	<div className={styles.resultsCard}>{children}</div>
);

ResultsCard.displayName = 'ResultsCard';

/**
 * Full catalog page with side menu, content header (title, actions, smart tabs), and a results
 * table. Wire `pinned` / `onPinnedChange` on `SideMenu` to let users pin the expanded panel.
 */
export const Default: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render(args) {
		const [pinned, setPinned] = useState(false);

		return (
			<DsCatalogLayout {...args}>
				<DsCatalogLayout.Header>
					<TopBarNavigation />
				</DsCatalogLayout.Header>
				<DsCatalogLayout.Body>
					<DsCatalogLayout.SideMenu pinned={pinned} onPinnedChange={setPinned} className={styles.sideMenu}>
						<SideMenuItems />
					</DsCatalogLayout.SideMenu>
					<DsCatalogLayout.Content>
						<DsCatalogLayout.ContentHeader
							title={<DsTypography variant="heading3">Planned executions</DsTypography>}
							headerActions={<ContentHeaderActions />}
						>
							<SmartTabsItem />
						</DsCatalogLayout.ContentHeader>
						<ResultsCard>
							<DsTable columns={catalogColumns} data={catalogData} stickyHeader bordered fullWidth />
						</ResultsCard>
					</DsCatalogLayout.Content>
				</DsCatalogLayout.Body>
			</DsCatalogLayout>
		);
	},
};

/**
 * Same shell as the default catalog page, with an empty table. Pass `emptyState` to override
 * inference (here **no-matches** plus a clear-filters action, as after a server-side search).
 */
export const Empty: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render(args) {
		const [pinned, setPinned] = useState(false);

		return (
			<DsCatalogLayout {...args}>
				<DsCatalogLayout.Header>
					<TopBarNavigation />
				</DsCatalogLayout.Header>
				<DsCatalogLayout.Body>
					<DsCatalogLayout.SideMenu pinned={pinned} onPinnedChange={setPinned} className={styles.sideMenu}>
						<SideMenuItems />
					</DsCatalogLayout.SideMenu>
					<DsCatalogLayout.Content>
						<DsCatalogLayout.ContentHeader
							title={<DsTypography variant="heading3">Planned executions</DsTypography>}
							headerActions={<ContentHeaderActions />}
						>
							<SmartTabsItem />
						</DsCatalogLayout.ContentHeader>
						<ResultsCard>
							<DsTable
								columns={catalogColumns}
								data={[]}
								stickyHeader
								bordered
								fullWidth
								emptyState={
									<DsEmptyState
										variant="noMatches"
										action={
											<DsButtonV3 variant="primary" size="small">
												Clear filters
											</DsButtonV3>
										}
									/>
								}
							/>
						</ResultsCard>
					</DsCatalogLayout.Content>
				</DsCatalogLayout.Body>
			</DsCatalogLayout>
		);
	},
};

/**
 * Omit `SideMenu` when the page does not need section navigation. Content margins widen
 * automatically because the layout detects the absence of a side menu.
 */
export const WithoutSideMenu: Story = {
	render: (args) => (
		<DsCatalogLayout {...args}>
			<DsCatalogLayout.Header>
				<TopBarNavigation />
			</DsCatalogLayout.Header>
			<DsCatalogLayout.Body>
				<DsCatalogLayout.Content>
					<DsCatalogLayout.ContentHeader
						title={<DsTypography variant="heading3">Planned executions</DsTypography>}
						headerActions={<ContentHeaderActions />}
					/>
					<ResultsCard>
						<DsTable columns={catalogColumns} data={catalogData} stickyHeader bordered fullWidth />
					</ResultsCard>
				</DsCatalogLayout.Content>
			</DsCatalogLayout.Body>
		</DsCatalogLayout>
	),
};

/**
 * Start with `pinned` set to `true` to show the expanded side menu pushing content. Users can
 * toggle via the built-in pin button when `onPinnedChange` is provided.
 */
export const SideMenuPinned: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render(args) {
		const [pinned, setPinned] = useState(true);

		return (
			<DsCatalogLayout {...args}>
				<DsCatalogLayout.Header>
					<TopBarNavigation />
				</DsCatalogLayout.Header>
				<DsCatalogLayout.Body>
					<DsCatalogLayout.SideMenu pinned={pinned} onPinnedChange={setPinned} className={styles.sideMenu}>
						<SideMenuItems />
					</DsCatalogLayout.SideMenu>
					<DsCatalogLayout.Content>
						<DsCatalogLayout.ContentHeader
							title={<DsTypography variant="heading3">Pinned side menu</DsTypography>}
						/>
						<DsTypography variant="body-md-reg">
							When the side menu is pinned, the expanded panel pushes the content area to the right. Use the
							pin button in the top-right of the side menu (visible when expanded) to toggle the pinned state.
						</DsTypography>
					</DsCatalogLayout.Content>
				</DsCatalogLayout.Body>
			</DsCatalogLayout>
		);
	},
};

/**
 * Pass `locale` on `SideMenu` to customize the pin/unpin button `aria-label` strings for
 * localization.
 */
export const Locale: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render(args) {
		const [pinned, setPinned] = useState(false);

		return (
			<DsCatalogLayout {...args}>
				<DsCatalogLayout.Body>
					<DsCatalogLayout.SideMenu
						pinned={pinned}
						onPinnedChange={setPinned}
						className={styles.sideMenu}
						locale={{
							pinButtonLabel: 'Pin sidebar menu',
							unpinButtonLabel: 'Unpin sidebar menu',
						}}
					>
						<SideMenuItems />
					</DsCatalogLayout.SideMenu>
					<DsCatalogLayout.Content>
						<DsCatalogLayout.ContentHeader
							title={<DsTypography variant="heading3">Localized pin labels</DsTypography>}
						/>
						<DsTypography variant="body-md-reg">
							Hover or pin the side menu and inspect the pin button aria-label.
						</DsTypography>
					</DsCatalogLayout.Content>
				</DsCatalogLayout.Body>
			</DsCatalogLayout>
		);
	},
};

/**
 * Set `fillParent` when the layout lives inside an existing app shell that already manages
 * height, so the catalog fills its parent (`100%`) instead of the viewport (`100vh`).
 */
export const FillParent: Story = {
	args: {
		fillParent: true,
	},
	decorators: [
		(Story) => (
			<div className={styles.fillParentWrapper}>
				<Story />
			</div>
		),
	],
	render: (args) => (
		<DsCatalogLayout {...args}>
			<DsCatalogLayout.Header>
				<TopBarNavigation />
			</DsCatalogLayout.Header>
			<DsCatalogLayout.Body>
				<DsCatalogLayout.Content>
					<DsCatalogLayout.ContentHeader
						title={<DsTypography variant="heading3">Fill parent</DsTypography>}
					/>
					<DsTypography variant="body-md-reg">
						This catalog layout fills its parent container (400px) instead of the viewport.
					</DsTypography>
				</DsCatalogLayout.Content>
			</DsCatalogLayout.Body>
		</DsCatalogLayout>
	),
};

/**
 * Every sub-component is optional — compose only the regions your page needs. Here, only the
 * header and a minimal content column are used.
 */
export const HeaderOnly: Story = {
	render: (args) => (
		<DsCatalogLayout {...args}>
			<DsCatalogLayout.Header>
				<TopBarNavigation />
			</DsCatalogLayout.Header>
			<DsCatalogLayout.Body>
				<DsCatalogLayout.Content>
					<DsCatalogLayout.ContentHeader
						title={<DsTypography variant="heading3">Minimal layout</DsTypography>}
					/>
					<DsTypography variant="body-md-reg">
						All sub-components are optional. Use only the regions your page needs.
					</DsTypography>
				</DsCatalogLayout.Content>
			</DsCatalogLayout.Body>
		</DsCatalogLayout>
	),
};
