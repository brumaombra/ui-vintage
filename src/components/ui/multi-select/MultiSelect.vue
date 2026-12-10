<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { computed } from 'vue';
import Cancel01Icon from '@hugeicons/core-free-icons/Cancel01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { SelectItem, SelectItemText } from 'reka-ui';
import { useI18n } from 'vue-i18n';
import { cn } from '../../../lib/utils';
import type { HugeiconsIconDefinition } from '../../../lib/common-types';
import { Select, SelectContent, SelectItemContent, SelectSeparator, SelectTrigger } from '../select';
import type { MultiSelectOption, MultiSelectValue } from './types';

// Attributes (aria-labelledby, id...) go to the field, not the invisible root
defineOptions({
	inheritAttrs: false
});

// Props
const props = withDefaults(defineProps<{
	modelValue?: MultiSelectValue[];
	options: MultiSelectOption[];
	placeholder?: string;
	icon?: HugeiconsIconDefinition | null;
	clearable?: boolean;
	disabled?: boolean;
	size?: 'sm' | 'default';
	class?: HTMLAttributes['class'];
	contentClass?: HTMLAttributes['class'];
}>(), {
	modelValue: () => [],
	icon: null,
	clearable: true,
	disabled: false,
	size: 'default'
});

// Emits
const emits = defineEmits<{
	'update:modelValue': [value: MultiSelectValue[]];
}>();

const { t } = useI18n();

// Localized fallback, overridable via props
const placeholderText = computed(() => props.placeholder ?? t('uiVintage.multiSelect.placeholder'));

// Picked options, in the order of the list (not the order they were picked)
const selectedOptions = computed(() => props.options.filter(option => props.modelValue.includes(option.value)));

// Label of the first picked option, and how many more are picked
const firstLabel = computed(() => selectedOptions.value[0]?.label);
const moreCount = computed(() => Math.max(0, selectedOptions.value.length - 1));

// Hand the new selection back as a plain array
const handleUpdate = (value: unknown) => {
	emits('update:modelValue', Array.isArray(value) ? [...value] as MultiSelectValue[] : []);
};

// Clear the selection (the list stays open)
const handleClear = () => {
	emits('update:modelValue', []);
};
</script>

<template>
	<Select :model-value="props.modelValue" multiple :disabled="props.disabled" @update:model-value="handleUpdate">
		<!-- Field: the first picked label and a count of the others, or the placeholder -->
		<SelectTrigger v-bind="$attrs" :size="props.size" data-slot="multi-select" :class="cn('w-full', props.class)">
			<span data-slot="multi-select-value" class="flex min-w-0 flex-1 items-center gap-2 text-left">
				<HugeiconsIcon v-if="props.icon" :icon="props.icon" class="size-4" />
				<span class="min-w-0 truncate">{{ firstLabel ?? placeholderText }}</span>
				<span v-if="moreCount" :key="moreCount" data-slot="multi-select-count" class="inline-flex h-5 min-w-5 shrink-0 animate-uv-pop items-center justify-center rounded bg-primary px-1.5 text-[11px] font-bold text-primary-foreground tabular-nums">+{{ moreCount }}</span>
			</span>
		</SelectTrigger>

		<!-- Options: a check box on each row, the list stays open while picking -->
		<SelectContent :class="props.contentClass">
			<SelectItem v-for="option in props.options" :key="option.value" :value="option.value" :text-value="option.label" :disabled="option.disabled" data-slot="multi-select-item" class="group/multi-select-item relative flex w-full cursor-pointer items-center gap-3 rounded py-2.5 pr-3 pl-2 text-sm outline-hidden transition-colors duration-150 select-none focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50">
				<!-- Check box (drawn like Checkbox, driven by the state of the row) -->
				<span aria-hidden="true" class="relative inline-flex size-5 shrink-0 items-center justify-center rounded border border-input bg-secondary text-primary-foreground shadow-elevated-sm [transition:scale_320ms_var(--ease-spring),background-color_150ms_var(--ease-snappy),border-color_150ms_var(--ease-snappy)] group-active/multi-select-item:scale-[0.86] group-data-[state=checked]/multi-select-item:border-primary group-data-[state=checked]/multi-select-item:bg-primary">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="size-3.5">
						<path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" class="opacity-0 [stroke-dasharray:1_2] [stroke-dashoffset:1] [transition:stroke-dashoffset_120ms_var(--ease-snappy),opacity_90ms_var(--ease-snappy)_30ms] group-data-[state=checked]/multi-select-item:opacity-100 group-data-[state=checked]/multi-select-item:[stroke-dashoffset:0] group-data-[state=checked]/multi-select-item:[transition:stroke-dashoffset_380ms_var(--ease-out-expo)_40ms,opacity_60ms_linear_40ms]" />
					</svg>
				</span>

				<!-- Label (read by the typeahead), with its icon and description -->
				<SelectItemText class="sr-only">{{ option.label }}</SelectItemText>
				<SelectItemContent :icon="option.icon" :label="option.label" :description="option.description" />
			</SelectItem>

			<!-- Clear the selection -->
			<template v-if="props.clearable && selectedOptions.length">
				<SelectSeparator />
				<button type="button" data-slot="multi-select-clear" class="flex w-full cursor-pointer items-center gap-2 rounded px-2 py-2.5 text-sm font-semibold text-muted-foreground outline-hidden transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground" @click="handleClear">
					<HugeiconsIcon :icon="Cancel01Icon" class="size-4" />
					{{ t('uiVintage.buttons.clear') }}
				</button>
			</template>
		</SelectContent>
	</Select>
</template>
