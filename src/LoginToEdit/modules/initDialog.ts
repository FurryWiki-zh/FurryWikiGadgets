import * as OPTIONS from '~/AjaxLogin/options.json';
import {type App as VueApp, createApp} from 'vue';
import LoginDialog from './LoginDialog.vue';
import {getMessage} from './i18n';

const {skin, wgAction, wgPageName} = mw.config.get();
const isCitizen: boolean = skin === 'citizen';
const loginURL: string = mw.util.getUrl('Special:UserLogin', {
	returnto: wgPageName,
});
const registerURL: string = mw.util.getUrl('Special:CreateAccount', {
	returnto: wgPageName,
});

const openDialog = (): void => {
	const root = document.createElement('div');
	document.body.append(root);

	let app: VueApp<Element> | null = null;
	let closed = false;
	const close = (): void => {
		if (closed) {
			return;
		}
		closed = true;
		app?.unmount();
		root.remove();
	};

	const login = (): void => {
		const $element: JQuery = $(OPTIONS.loginElementSelector);
		if ($element.length && mw.config.get(OPTIONS.configKey) === true) {
			$element.trigger('click');
		} else {
			location.href = loginURL;
		}
	};

	app = createApp(LoginDialog, {
		title: getMessage('DialogTitle'),
		message: getMessage('DialogMessage'),
		loginLabel: getMessage('Login'),
		registerLabel: getMessage('Register'),
		cancelLabel: getMessage('Cancel'),
		onLogin: login,
		onRegister: (): void => {
			location.href = registerURL;
		},
		onClose: close,
	});
	app.mount(root);
};

const initDialog = ($body: JQuery<HTMLBodyElement>): void => {
	const $caViewsource: JQuery = $body.find('#ca-viewsource');
	if ($caViewsource.length) {
		const editIcon: string = isCitizen ? '<span class="citizen-ui-icon mw-ui-icon-wikimedia-edit"></span>' : '';
		$caViewsource
			.attr('id', 'ca-edit')
			.find('a')
			.attr('aria-label', getMessage('DialogMessage'))
			.html(editIcon + (isCitizen ? `<span>${getMessage('Edit')}</span>` : getMessage('Edit')))
			.on('click', (event: JQuery.ClickEvent): void => {
				event.preventDefault();
				openDialog();
			});

		if (isCitizen) {
			$caViewsource
				.find('a')
				.removeClass('cdx-button--weight-quiet')
				.addClass('cdx-button--weight-primary cdx-button--action-progressive');
		}
	}

	if (['edit', 'submit'].includes(wgAction)) {
		openDialog();
	}
};

export {initDialog};
