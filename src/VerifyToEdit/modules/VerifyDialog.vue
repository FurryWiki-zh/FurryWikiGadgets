<script setup lang="ts">
import {CdxButton, CdxDialog} from '@wikimedia/codex';

const props = defineProps<{
	title: string;
	message: string;
	verifyLabel: string;
	helpLabel: string;
	cancelLabel: string;
	onVerify: () => void;
	onHelp: () => void;
	onClose: () => void;
}>();

const close = (): void => {
	props.onClose();
};

const handleOpenChange = (open: boolean): void => {
	if (!open) {
		close();
	}
};

const verify = (): void => {
	close();
	props.onVerify();
};

const help = (): void => {
	close();
	props.onHelp();
};
</script>

<template>
	<cdx-dialog
		:open="true"
		:title="title"
		:primary-action="{label: verifyLabel, actionType: 'progressive'}"
		:default-action="{label: cancelLabel}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@default="close"
		@primary="verify"
	>
		<p>{{ message }}</p>
		<div class="gadget-verify-to-edit__actions">
			<cdx-button weight="normal" action="progressive" @click="help">{{ helpLabel }}</cdx-button>
		</div>
	</cdx-dialog>
</template>

<style scoped lang="less">
.gadget-verify-to-edit__actions {
	margin-top: 0.75rem;
	display: flex;
	flex-flow: row wrap;
	place-content: space-between center;
	gap: 1em;
}
</style>
