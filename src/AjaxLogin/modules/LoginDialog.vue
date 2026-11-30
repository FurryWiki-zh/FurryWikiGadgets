<script setup lang="ts">
import {CdxCheckbox, CdxDialog, CdxTextInput} from '@wikimedia/codex';
import {generateSvgDataUrl} from 'ext.gadget.Util';
import {getMessage} from './i18n';
import qqLogoSvg from '../images/SimpleIconsQq.svg';
import {toRefs} from 'vue';

const props = defineProps<{
	state: {
		username: string;
		password: string;
		keepLogin: boolean;
		agreeTos: boolean;
	};
	hasQqConnect: boolean;
	onSubmit: () => void;
	onCancel: () => void;
	onQqClick: (event: MouseEvent) => void;
}>();

const emit = defineEmits<{
	'update:open': [open: boolean];
}>();

const {username, password, keepLogin, agreeTos} = toRefs(props.state);

const qqLoginUrl: string = `${mw.util.getUrl('Special:Userlogin')}?returnto=${encodeURIComponent(location.href)}`;
const qqIconDataUrl: string = generateSvgDataUrl(qqLogoSvg as string);
const passwordResetUrl: string = mw.util.getUrl('Special:PasswordReset');

const close = (): void => {
	emit('update:open', false);
};

const submit = (): void => {
	props.onSubmit();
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
		:title="getMessage('Login')"
		:primary-action="{label: getMessage('Login'), actionType: 'progressive'}"
		:default-action="{label: getMessage('Cancel')}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@default="cancel"
		@primary="submit"
	>
		<div class="gadget-ajax-login">
			<div class="gadget-ajax-login__inputs">
				<cdx-text-input v-model="username" :placeholder="getMessage('Username')" />
				<cdx-text-input
					v-model="password"
					input-type="password"
					:placeholder="getMessage('Password')"
					@keyup.enter="submit"
				/>
			</div>
			<div class="gadget-ajax-login__forgot">
				<a :href="passwordResetUrl" :title="getMessage('Reset password')">
					{{ getMessage('Forgot password?') }}
				</a>
			</div>
			<div class="gadget-ajax-login__remember">
				<cdx-checkbox v-model="keepLogin">{{ getMessage('Keep me logged in') }}</cdx-checkbox>
				<div class="gadget-ajax-login__help">{{ getMessage('SelectedOrNot') }}</div>
			</div>
			<div class="gadget-ajax-login__tos">
				<cdx-checkbox v-model="agreeTos">{{ getMessage('I agree with the relevant terms') }}</cdx-checkbox>
			</div>
			<!-- eslint-disable vue/no-v-html -->
			<div
				class="gadget-ajax-login__tos-label"
				v-html="getMessage('help for I agree with the relevant terms')"
			></div>
			<!-- eslint-enable vue/no-v-html -->
			<div v-if="hasQqConnect" class="gadget-ajax-login__qq">
				<span class="gadget-ajax-login__qq-or">{{ getMessage('Or') }}</span>
				<a
					class="gadget-ajax-login__qq-button"
					:href="qqLoginUrl"
					:title="getMessage('QQ login description')"
					@click="props.onQqClick"
				>
					<img :src="qqIconDataUrl" alt="QQ" width="20" height="20" />
					{{ getMessage('Login with QQ') }}
				</a>
			</div>
		</div>
	</cdx-dialog>
</template>

<style scoped lang="less">
.gadget-ajax-login {
	&__inputs {
		display: block;
		padding: 6px 0;

		.cdx-text-input {
			margin-bottom: 6px;
		}
	}

	&__forgot {
		float: right;
		font-size: 90%;
	}

	&__remember {
		margin-top: 6px;
		font-size: 90%;
	}

	&__help {
		color: #72777d;
		font-size: 90%;
	}

	&__tos {
		font-size: 90%;
	}

	&__tos-label {
		font-size: 90%;
		text-align: justify;
	}

	&__qq {
		display: block;
		text-align: center;
	}

	&__qq-or {
		color: #72777d;
		display: block;
		margin: 4px 0;
	}

	&__qq-button {
		background-color: #12b7f5;
		border: 1px solid #12b7f5;
		border-radius: 2px;
		color: #fff;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 5px 12px;
		font-weight: bold;
		font-size: 1em;
		line-height: 1.42857143;
		text-decoration: none;
		white-space: nowrap;
	}
}
</style>
