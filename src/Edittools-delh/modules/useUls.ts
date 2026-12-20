import {localize} from 'ext.gadget.i18n';

export const uls = (hans: string, hant: string = hans): string =>
	localize({'zh-hans': hans, 'zh-hant': hant, en: hans});
