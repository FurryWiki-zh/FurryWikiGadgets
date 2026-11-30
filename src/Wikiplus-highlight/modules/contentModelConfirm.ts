import {type App as VueApp, createApp} from 'vue';
import ContentModelConfirm from './ContentModelConfirm.vue';

/**
 * Show a two-choice confirmation dialog built with Codex and Vue.
 *
 * Mirrors the previous `OO.ui.confirm` call: the accept action resolves to `true`, while the reject
 * action (or closing the dialog) resolves to `false`.
 *
 * @param {string} message The message to display as the dialog title
 * @param {string} acceptLabel Label of the action that resolves to `true`
 * @param {string} rejectLabel Label of the action that resolves to `false`
 * @return {Promise<boolean>} Resolves to `true` when the accept action is chosen, `false` otherwise
 */
const contentModelConfirm = (message: string, acceptLabel: string, rejectLabel: string): Promise<boolean> =>
	new Promise((resolve) => {
		const root = document.createElement('div');
		document.body.append(root);

		let settled = false;
		const settle = (value: boolean): void => {
			if (settled) {
				return;
			}
			settled = true;
			app.unmount();
			root.remove();
			resolve(value);
		};

		const app: VueApp<Element> = createApp(ContentModelConfirm, {
			open: true,
			message,
			acceptLabel,
			rejectLabel,
			onConfirm: (): void => {
				settle(true);
			},
			onCancel: (): void => {
				settle(false);
			},
		});
		app.mount(root);
	});

export {contentModelConfirm};
