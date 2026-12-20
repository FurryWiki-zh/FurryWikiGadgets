import type {IndicatorTone} from './types';
import type {UserRights} from '~/MarkRights/modules/types';

const CLASS_NAME: string = 'gadget-markrights_userpage';

/**
 * Groups that are either implicitly granted to every registered user or already
 * marked by another gadget, hence there is no need to display them here.
 */
const IMPLICIT_GROUPS: string[] = ['*', 'user', 'autoconfirmed', 'bot'];

/**
 * Maps a user group to the visual tone of its indicator badge.
 *
 * User groups that are missing here fall back to the neutral gray tone.
 */
const TONE_MAP: Partial<Record<UserRights, IndicatorTone>> = {
	'interface-admin': 'sysop',
	'ipblock-exempt': 'confirmed',
	autoconfirmed: 'confirmed',
	autopatrolled: 'confirmed',
	bot: 'editor',
	checkuser: 'sysop',
	confirmed: 'confirmed',
	eventsponsor: 'patroller',
	flood: 'confirmed',
	importer: 'editor',
	'massmessage-sender': 'editor',
	patroller: 'patroller',
	responsibleoperator: 'steward',
	steward: 'steward',
	suppress: 'sysop',
	sysop: 'sysop',
	templateeditor: 'editor',
};

export {CLASS_NAME, IMPLICIT_GROUPS, TONE_MAP};
