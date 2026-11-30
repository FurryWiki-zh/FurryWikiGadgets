<script setup lang="ts">
import {CdxDialog} from '@wikimedia/codex';

const props = defineProps<{
	message: string;
	acceptLabel: string;
	cancelLabel: string;
	onAccept: () => void;
	onCancel: () => void;
}>();

const emit = defineEmits<{
	'update:open': [open: boolean];
}>();

const close = (): void => {
	emit('update:open', false);
};

const accept = (): void => {
	close();
	props.onAccept();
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
		title=""
		:hide-title="true"
		:primary-action="{label: acceptLabel, actionType: 'progressive'}"
		:default-action="{label: cancelLabel}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@default="cancel"
		@primary="accept"
	>
		<!-- The message is a localized, trusted HTML string from the gadget's own i18n. -->
		<!-- eslint-disable-next-line vue/no-v-html -->
		<div v-html="message"></div>
	</cdx-dialog>
</template>
