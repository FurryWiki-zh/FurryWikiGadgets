import {type App as VueApp, createApp, reactive} from 'vue';
import {registerCloser, unregisterCloser} from '../dialogManager';
import LoginDialog from '../LoginDialog.vue';

interface LoginFormState {
	username: string;
	password: string;
	keepLogin: boolean;
	agreeTos: boolean;
}

interface GenerateElementsCallbacks {
	onSubmit: () => void;
	onCancel: () => void;
	onQqClick: (event: MouseEvent) => void;
}

const generateElements = (
	isAgreeTos: boolean,
	callbacks: GenerateElementsCallbacks
): {
	state: LoginFormState;
} => {
	const state = reactive<LoginFormState>({
		username: '',
		password: '',
		keepLogin: false,
		agreeTos: isAgreeTos,
	});

	// Check whether QQConnect is available (its AppId is public in extension.json)
	const hasQqConnect: boolean = Boolean(mw.config.get('wgQQConnectAppId'));

	const root = document.createElement('div');
	document.body.append(root);

	let app: VueApp<Element> | null = null;
	let closed = false;
	const close = (): void => {
		if (closed) {
			return;
		}
		closed = true;
		unregisterCloser(close);
		app?.unmount();
		root.remove();
	};
	registerCloser(close);

	app = createApp(LoginDialog, {
		state,
		hasQqConnect,
		onSubmit: callbacks.onSubmit,
		onCancel: callbacks.onCancel,
		onQqClick: callbacks.onQqClick,
	});
	app.mount(root);

	return {state};
};

export {type GenerateElementsCallbacks, type LoginFormState, generateElements};
