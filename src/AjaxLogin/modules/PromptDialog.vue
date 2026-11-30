<script setup lang="ts">
import {CdxDialog, CdxTextInput} from '@wikimedia/codex';
import {onMounted, ref} from 'vue';

const props = defineProps<{
	title: string;
	placeholder: string;
	cancelLabel: string;
	onAccept: (value: string) => void;
	onCancel: () => void;
}>();

const emit = defineEmits<{
	'update:open': [open: boolean];
}>();

const value = ref('');
const wrapper = ref<HTMLDivElement | null>(null);

onMounted((): void => {
	wrapper.value?.querySelector('input')?.focus();
});

const close = (): void => {
	emit('update:open', false);
};

const accept = (): void => {
	close();
	props.onAccept(value.value);
};

const cancel = (): void => {
	close();
	props.onCancel();
};

const handleOpenChange = (open: boolean): void => {
	emit('update:open', open);
	if (!open) {
		props.onCancel();
	}
};
</script>

<template>
	<cdx-dialog
		:open="true"
		:title="title"
		:default-action="{label: cancelLabel}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@default="cancel"
	>
		<div ref="wrapper">
			<cdx-text-input v-model="value" :placeholder="placeholder" @keyup.enter="accept" />
		</div>
	</cdx-dialog>
</template>
