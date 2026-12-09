import { createContext } from 'react';

export const dropPositions = ['before', 'after'] as const;
export type DropPosition = (typeof dropPositions)[number];

export interface DropTarget {
	value: string;
	position: DropPosition;
	fromIndex: number;
	toIndex: number;
}

export interface DsListItemControlGroupContextValue {
	activeValue: string | null;
	drop: DropTarget | null;
	registerControl: (value: string, element: HTMLElement | null) => void;
	moveBy: (value: string, label: string, delta: number) => void;
}

export const DsListItemControlGroupContext = createContext<DsListItemControlGroupContextValue | null>(null);
