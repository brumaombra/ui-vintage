import type { HugeiconsIconDefinition } from '../../../lib/common-types';

// Primitive value held by a MultiSelect option
export type MultiSelectValue = string | number;

// Option rendered by MultiSelect
export interface MultiSelectOption {
	value: MultiSelectValue;
	label: string;
	description?: string;
	icon?: HugeiconsIconDefinition;
	disabled?: boolean;
}
