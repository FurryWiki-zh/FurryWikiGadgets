<script setup lang="ts">
import {CdxButton, CdxDialog} from '@wikimedia/codex';

const props = defineProps<{
	title: string;
	message: string;
	loginLabel: string;
	registerLabel: string;
	cancelLabel: string;
	onLogin: () => void;
	onRegister: () => void;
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

const login = (): void => {
	close();
	props.onLogin();
};

const register = (): void => {
	close();
	props.onRegister();
};
</script>

<template>
	<cdx-dialog
		:open="true"
		:title="title"
		:primary-action="{label: loginLabel, actionType: 'progressive'}"
		:default-action="{label: cancelLabel}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@default="close"
		@primary="login"
	>
		<p>{{ message }}</p>
		<div class="gadget-login-to-edit__actions">
			<cdx-button weight="normal" action="progressive" @click="register">{{ registerLabel }}</cdx-button>
		</div>
	</cdx-dialog>
</template>

<style scoped lang="less">
.gadget-login-to-edit__actions {
	margin-top: 0.75rem;
	display: flex;
	flex-flow: row wrap;
	place-content: space-between center;
	gap: 1em;
}
</style>
