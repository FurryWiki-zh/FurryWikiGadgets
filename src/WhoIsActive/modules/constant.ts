import type {TimeSpan, TimeSpanTone} from './types';

const CLASS_NAME: string = 'gadget-whoisactive';

/**
 * Maps the period since the last activity to the color of its indicator.
 *
 * Members are ordered from the most recent to the least recent, and every member
 * is colored from green to red following how inactive the user has become.
 */
const TONE_MAP: Record<TimeSpan, TimeSpanTone> = {
	OverAYear: 'error',
	ThisMonth: 'info',
	ThisSeason: 'purple',
	ThisSemiyear: 'orange',
	ThisWeek: 'success',
	ThisYear: 'warning',
};

const SYSTEM_SCRIPT_LIST: string[] = [
	'滥用过滤器',
	'Example',
	'External contributors',
	'Maintenance script',
	'MediaWiki default',
	'MediaWiki message delivery',
	'New user page',
];

export {CLASS_NAME, SYSTEM_SCRIPT_LIST, TONE_MAP};
