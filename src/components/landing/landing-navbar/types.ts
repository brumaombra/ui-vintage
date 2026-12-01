import type { HugeiconsIconDefinition } from '../../../lib/common-types';

// A link of the navbar (paths are localized by the links, external URLs work too)
export interface LandingNavbarLink {
	id: string;
	label: string;
	to: string;
	icon?: HugeiconsIconDefinition | null;
	description?: string;
	newTab?: boolean;
	active?: boolean;
	menuOnly?: boolean;
}
