import {type App as VueApp, createApp} from 'vue';
import {Clipboard} from 'ext.gadget.Clipboard';
import ShortURLDialog from './ShortURLDialog.vue';
import {addEventListenerWithRemover} from 'ext.gadget.Util';
import {copyText} from './copyText';
import {getMessage} from './i18n';
import {getShortDomains} from './util/getShortDomains';
import {tippy} from 'ext.gadget.Tippy';

interface CopyItem {
	label: string;
	text: string;
}

const {skin, wgUserName} = mw.config.get();
const domains = getShortDomains();

let clipboardInstance: ClipboardJS | undefined;
let headerLinkEventListener: ReturnType<typeof addEventListenerWithRemover> = {
	remove: (): void => {},
};
let portletLinkEventListener: ReturnType<typeof addEventListenerWithRemover> = {
	remove: (): void => {},
};

const showCopyDialog = (items: CopyItem[]): void => {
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

	app = createApp(ShortURLDialog, {
		title: getMessage('Share URL for the page'),
		items,
		copyLabel: getMessage('Copy'),
		closeLabel: getMessage('Close'),
		onCopy: copyText,
		onClose: close,
	});
	app.mount(root);
};

const addLink = (link: string, permaLink: string): void => {
	let portletLink: HTMLLIElement | null = document.querySelector('#t-shortlink');
	if (!portletLink) {
		const portletId: 'p-cactions' | 'p-tb' = document.querySelector('#p-cactions') ? 'p-cactions' : 'p-tb';
		portletLink = mw.util.addPortletLink(
			portletId,
			'#',
			getMessage('Share URL for the page'),
			't-shortlink',
			getMessage('Show URL')
		);
	}

	if (portletLink) {
		const portletLinkClickListener = (event: MouseEvent): void => {
			event.preventDefault();

			const items: CopyItem[] = [
				{label: getMessage('Page URL'), text: location.href},
				{label: getMessage('Permanent URL'), text: `https://${location.host}${permaLink}`},
			];

			if (wgUserName) {
				for (const [i, domain] of domains.entries()) {
					items[items.length] = {
						label: `${getMessage('Short URL')}${i + 1}`,
						text: `https://${domain}${link}`,
					}; // Replace Array#push to avoid core-js polyfilling
				}
			}

			showCopyDialog(items);
		};

		portletLinkEventListener.remove();
		portletLinkEventListener = addEventListenerWithRemover({
			target: (portletLink.firstElementChild ?? portletLink) as HTMLElement,
			type: 'click',
			listener: portletLinkClickListener,
		});

		const isCitizen: boolean = skin === 'citizen';
		if (isCitizen && !$(portletLink).find('#mw-ui-icon-wikimedia-shortlink').length) {
			const icon = document.createElement('span');
			icon.id = 'mw-ui-icon-wikimedia-shortlink';
			icon.className = 'citizen-ui-icon mw-ui-icon-link mw-ui-icon-wikimedia-link';
			$(portletLink).find('a').prepend(icon);
		}
	}

	let headerLink: HTMLAnchorElement | null = document.querySelector('#mw-indicator-shortURL a');
	if (!headerLink) {
		headerLink = document.createElement('a');
		headerLink.href = '#';
		headerLink.setAttribute(
			'aria-label',
			wgUserName ? getMessage('Short URL') : getMessage('Share URL for the page')
		);

		const icon = document.createElement('span');
		icon.className = 'gadget-short-link__icon';
		icon.textContent = wgUserName ? getMessage('Short URL') : getMessage('Share URL for the page');
		headerLink.append(icon);

		tippy(headerLink, {
			arrow: true,
			content: wgUserName ? getMessage('Short URL') : getMessage('Share URL for the page'),
			placement: 'bottom',
		});

		const headerElement = document.createElement('div');
		headerElement.className = 'mw-indicator';
		headerElement.id = 'mw-indicator-shortURL';
		headerElement.append(headerLink);

		document.querySelector('.mw-indicators')?.prepend(headerElement);
	}

	const fullLink: string = wgUserName ? `https://${domains[0]}${link}` : `https://${location.host}${permaLink}`;

	const notifyElement = document.createElement('span');
	notifyElement.append(getMessage('URL copied to clipboard'), document.createElement('br'));
	const notifyLink = document.createElement('a');
	notifyLink.href = '#';
	notifyLink.textContent = fullLink;
	notifyLink.addEventListener('click', (event: MouseEvent): void => {
		event.preventDefault();
		event.stopPropagation();
	});
	notifyElement.append(notifyLink);

	const headerLinkClickListener = (event: MouseEvent): void => {
		event.preventDefault();

		void mw.notify(notifyElement, {
			tag: 'shortURL',
			type: 'info',
		});
	};

	headerLinkEventListener.remove();
	headerLinkEventListener = addEventListenerWithRemover({
		target: headerLink,
		type: 'click',
		listener: headerLinkClickListener,
	});

	clipboardInstance?.destroy();
	clipboardInstance = new Clipboard(headerLink, {
		text: (): string => fullLink,
	});
};

export {addLink};
