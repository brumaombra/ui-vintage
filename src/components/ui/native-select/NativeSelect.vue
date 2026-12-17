<script setup lang="ts">
import type { AcceptableValue } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit, useVModel } from '@vueuse/core';
import ArrowDown01Icon from '@hugeicons/core-free-icons/ArrowDown01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { cn } from '../../../lib/utils';
import { useFieldControlId } from '../field/field-context';

defineOptions({
	inheritAttrs: false
});

// Props
const props = defineProps<{ modelValue?: AcceptableValue | AcceptableValue[]; size?: 'default' | 'sm'; class?: HTMLAttributes['class'] }>();

// Emits
const emit = defineEmits<{
	'update:modelValue': AcceptableValue;
}>();

const modelValue = useVModel(props, 'modelValue', emit, {
	passive: true,
	defaultValue: ''
});

const delegatedProps = reactiveOmit(props, 'class', 'size');

// Let a surrounding Field label point to this control
const fieldControlId = useFieldControlId();
</script>

<template>
	<div class="group/native-select relative w-fit has-[select:disabled]:opacity-60" data-slot="native-select-wrapper">
		<select :id="fieldControlId" v-bind="{ ...$attrs, ...delegatedProps }" v-model="modelValue" data-slot="native-select" :class="cn(
			'uv-field w-full min-w-0 appearance-none rounded border border-input bg-secondary py-3 pr-10 pl-4 text-xs font-semibold text-foreground shadow-elevated-sm outline-none sm:text-sm',
			props.size === 'sm' ? 'h-10 py-2' : 'h-13',
			'selection:bg-primary selection:text-primary-foreground disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:animate-uv-shake',
			props.class
		)
			">
			<slot />
		</select>
		<HugeiconsIcon :icon="ArrowDown01Icon" class="text-muted-foreground pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 opacity-60 select-none" aria-hidden="true" data-slot="native-select-icon" />
	</div>
</template>