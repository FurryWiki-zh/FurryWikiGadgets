import {type App as VueApp, createApp} from 'vue';
import {registerCloser, unregisterCloser} from '../dialogManager';
import PromptDialog from '../PromptDialog.vue';
import {getMessage} from '../i18n';

const oouiPrompt = (retypePassword: boolean): Promise<string | null> =>
	new Promise((resolve) => {
		const root = document.createElement('div');
		document.body.append(root);

		let app: VueApp<Element> | null = null;
		let settled = false;
		const settle = (value: string | null): void => {
			if (settled) {
				return;
			}
			settled = true;
			unregisterCloser(close);
			app?.unmount();
			root.remove();
			resolve(value);
		};

		const close = (): void => {
			settle(null);
		};
		registerCloser(close);

		app = createApp(PromptDialog, {
			title: retypePassword ? getMessage('Enter password') : getMessage('Enter 2FA verification code'),
			placeholder: retypePassword ? getMessage('New password') : getMessage('6-digit number'),
			cancelLabel: getMessage('Cancel'),
			onAccept: (value: string): void => {
				settle(value);
			},
			onCancel: (): void => {
				settle(null);
			},
		});
		app.mount(root);
	});

export {oouiPrompt};
