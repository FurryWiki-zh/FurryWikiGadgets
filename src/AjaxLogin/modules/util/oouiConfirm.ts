import {type App as VueApp, createApp} from 'vue';
import {registerCloser, unregisterCloser} from '../dialogManager';
import ConfirmDialog from '../ConfirmDialog.vue';

interface OouiConfirmOptions {
	message: string;
	acceptLabel: string;
	cancelLabel: string;
}

const oouiConfirm = (options: OouiConfirmOptions): Promise<boolean> =>
	new Promise((resolve) => {
		const root = document.createElement('div');
		document.body.append(root);

		let app: VueApp<Element> | null = null;
		let settled = false;
		const settle = (value: boolean): void => {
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
			settle(false);
		};
		registerCloser(close);

		app = createApp(ConfirmDialog, {
			message: options.message,
			acceptLabel: options.acceptLabel,
			cancelLabel: options.cancelLabel,
			onAccept: (): void => {
				settle(true);
			},
			onCancel: (): void => {
				settle(false);
			},
		});
		app.mount(root);
	});

export {type OouiConfirmOptions, oouiConfirm};
