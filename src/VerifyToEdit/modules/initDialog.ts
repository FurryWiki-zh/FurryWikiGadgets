import {type App as VueApp, createApp} from 'vue';
import VerifyDialog from './VerifyDialog.vue';
import {getMessage} from './i18n';

const {skin, wgAction} = mw.config.get();
const isCitizen: boolean = skin === 'citizen';
const helpURL: string = mw.util.getUrl('Project:百科章程');
const verifyURL: string = mw.util.getUrl('Special:ConfirmEmail');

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

	app = createApp(VerifyDialog, {
		title: getMessage('DialogTitle'),
		message: getMessage('DialogMessage'),
		verifyLabel: getMessage('Verify'),
		helpLabel: getMessage('Help'),
		cancelLabel: getMessage('Cancel'),
		onVerify: (): void => {
			location.href = verifyURL;
		},
		onHelp: (): void => {
			location.href = helpURL;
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

	if (['edit', 'submit'].includes(wgAction) && !mw.config.get('wgUserEmailConfirmed')) {
		openDialog();
	}
};

export {initDialog};
