// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import {UTC8_OFFSET_MINUTES, normalizeExpiry} from './utc8';
import {createApp, h, reactive} from 'vue';
import TwProtectDialog from './ui/TwProtectDialog.vue';
import {api} from './api';
import {uls} from './ui/useUls';

/*! Twinkle.js - twinkleprotect.js */
(function twinkleprotect() {
	/**
	 * twinkleprotect.js: Protect/RPP module
	 * Mode of invocation: Tab ("PP"/"RPP")
	 * Active on: Non-special, non-MediaWiki pages
	 */
	// Note: a lot of code in this module is re-used/called by batchprotect.
	Twinkle.protect = () => {
		if (mw.config.get('wgNamespaceNumber') < 0 || mw.config.get('wgNamespaceNumber') === 8) {
			return;
		}
		Twinkle.addPortletLink(
			Twinkle.protect.callback,
			uls('保护', '保護'),
			'tw-rpp',
			Morebits.userIsSysop ? uls('保护页面', '保護頁面') : uls('请求保护页面', '請求保護頁面')
		);
	};
	// Holds reactive state displayed inside the Vue dialog
	let protectionInfo = null;
	Twinkle.protect.callback = () => {
		const root = document.createElement('div');
		document.body.append(root);
		protectionInfo = reactive({
			previousNotice: null,
			logLink: mw.util.getUrl('Special:Log', {
				action: 'view',
				page: mw.config.get('wgPageName'),
				type: 'protect',
			}),
			currentStatus: null,
		});
		const app = createApp({
			render: () => {
				return h(TwProtectDialog, {
					isSysop: Morebits.userIsSysop,
					pageExists: mw.config.get('wgArticleId') !== 0,
					isScribunto: mw.config.get('wgPageContentModel') === 'Scribunto',
					isTemplate,
					protectionInfo,
					title: Morebits.userIsSysop
						? uls('施行或请求保护页面', '施行或請求保護頁面')
						: uls('请求保护页面', '請求保護頁面'),
					footerLinks: [
						{text: uls('保护条例', '保護方針'), href: mw.util.getUrl('FWIKI:PROT')},
						{text: uls('保护设置', '保護設定'), href: mw.util.getUrl('H:TW/PREF#protect')},
						{text: uls('Twinkle帮助', 'Twinkle說明'), href: mw.util.getUrl('H:TW/DOC#protect')},
						{text: uls('反馈意见', '回報意見'), href: mw.util.getUrl('HT:TW')},
					],
					protectionLevels: Twinkle.protect.protectionLevels,
					protectionLengths: Twinkle.protect.protectionLengths,
					protectionTypesAdmin: Twinkle.protect.protectionTypesAdmin,
					protectionTypesCreateOnly: Twinkle.protect.protectionTypesCreateOnly,
					protectionTypesCreate: Twinkle.protect.protectionTypesCreate,
					protectionTags: Twinkle.protect.protectionTags,
					protectionPresetsInfo: Twinkle.protect.protectionPresetsInfo,
					onSubmit: (params, statusContainer, restore) => {
						Twinkle.protect.callback.evaluate(params, statusContainer, restore);
					},
					onClose: () => {
						app.unmount();
						root.remove();
					},
				});
			},
		});
		app.mount(root);
		// get current protection level asynchronously
		Twinkle.protect.fetchProtectionLevel();
	};
	// Customizable namespace and FlaggedRevs settings
	// In theory it'd be nice to have restrictionlevels defined here,
	// but those are only available via a siteinfo query
	// Limit template editor; a Twinkle restriction, not a site setting
	const isTemplate = mw.config.get('wgNamespaceNumber') === 10 || mw.config.get('wgNamespaceNumber') === 828;
	// Contains the current protection level in an object
	// Once filled, it will look something like:
	// { edit: { level: "sysop", expiry: <some date>, cascade: true }, ... }
	Twinkle.protect.currentProtectionLevels = {};
	Twinkle.protect.previousProtectionLevels = {};
	Twinkle.protect.fetchProtectionLevel = () => {
		const params = {
			format: 'json',
			indexpageids: true,
			action: 'query',
			list: 'logevents',
			letype: 'protect',
			letitle: mw.config.get('wgPageName'),
			prop: 'info',
			inprop: 'protection|watched',
			titles: mw.config.get('wgPageName'),
		};
		void api.get(params).then((protectData) => {
			const [pageid] = protectData.query.pageids;
			const page = protectData.query.pages[pageid];
			const current = {};
			const previous = {};
			// Save requested page's watched status for later in case needed when filing request
			Twinkle.protect.watched = page.watchlistexpiry || page.watched === '';
			for (const protection of page.protection) {
				if (protection.type !== 'aft') {
					current[protection.type] = {
						level: protection.level,
						expiry: protection.expiry,
						cascade: protection.cascade === '',
					};
				}
			}
			// Only use the log except unprotect
			if (protectData.query.logevents.length >= 1 && protectData.query.logevents[0].action !== 'unprotect') {
				[Twinkle.protect.previousProtectionLog] = protectData.query.logevents;
			} else if (protectData.query.logevents.length >= 2) {
				[, Twinkle.protect.previousProtectionLog] = protectData.query.logevents;
			}
			if (Twinkle.protect.previousProtectionLog) {
				for (const protection of Twinkle.protect.previousProtectionLog.params.details) {
					if (protection.type !== 'aft') {
						previous[protection.type] = {
							level: protection.level,
							expiry: protection.expiry,
							cascade: protection.cascade === '',
						};
					}
				}
			}
			// show the protection level and log info
			Twinkle.protect.hasProtectLog = !!protectData.query.logevents.length;
			Twinkle.protect.currentProtectionLevels = current;
			Twinkle.protect.previousProtectionLevels = previous;
			Twinkle.protect.callback.showLogAndCurrentProtectInfo();
		});
	};
	Twinkle.protect.callback.showLogAndCurrentProtectInfo = () => {
		const currentlyProtected = Object.keys(Twinkle.protect.currentProtectionLevels).length !== 0;
		if (Twinkle.protect.hasProtectLog) {
			protectionInfo.previousNotice = currentlyProtected
				? uls('先前保护', '先前保護')
				: `${uls('此页面曾在', '此頁面曾在')}${new Morebits.date(
						Twinkle.protect.previousProtectionLog.timestamp
					).calendar(UTC8_OFFSET_MINUTES)}` +
					`被${Twinkle.protect.previousProtectionLog.user}${uls(
						'保护',
						'保護'
					)}：${Twinkle.protect.formatProtectionDescription(Twinkle.protect.previousProtectionLevels)}`;
		} else {
			protectionInfo.previousNotice = null;
		}
		const description = Twinkle.protect.formatProtectionDescription(Twinkle.protect.currentProtectionLevels);
		protectionInfo.currentStatus = {
			severe: currentlyProtected,
			text: description,
		};
	};
	// NOTE: This list is used by batchprotect as well
	Twinkle.protect.protectionLevels = [
		{
			label: '全部',
			value: 'all',
		},
		{
			label: uls('仅允许自动确认用户', '僅允許自動確認使用者'),
			value: 'autoconfirmed',
		},
		{
			label: uls('仅模板编辑员和管理员', '僅模板編輯員和管理員'),
			value: 'templateeditor',
		},
		{
			label: uls('仅管理员', '僅管理員'),
			value: 'sysop',
			selected: true,
		},
		{
			label: uls('仅允许百科理事员', '僅允許百科理事員'),
			value: 'officialprotected',
		},
	];
	// default expiry selection is conditionally set in Twinkle.protect.callback.changePreset
	// NOTE: This list is used by batchprotect as well
	Twinkle.protect.protectionLengths = [
		{
			label: '1天',
			value: '1 day',
		},
		{
			label: '3天',
			value: '3 days',
		},
		{
			label: uls('1周', '1週'),
			value: '1 week',
		},
		{
			label: uls('2周', '2週'),
			value: '2 weeks',
		},
		{
			label: uls('1个月', '1個月'),
			value: '1 month',
		},
		{
			label: uls('3个月', '3個月'),
			value: '3 months',
		},
		{
			label: uls('6个月', '6個月'),
			value: '6 months',
		},
		{
			label: '1年',
			value: '1 year',
		},
		{
			label: uls('无限期', '無限期'),
			value: 'infinity',
		},
		{
			label: uls('自定义……', '自訂……'),
			value: 'custom',
		},
	];
	Twinkle.protect.protectionTypesAdmin = [
		{
			label: uls('解除保护', '解除保護'),
			value: 'unprotect',
		},
		{
			label: uls('全保护', '全保護'),
			list: [
				{
					label: uls('常规（全）', '常規（全）'),
					value: 'pp-protected',
				},
				{
					label: uls('争议、编辑战（全）', '爭議、編輯戰（全）'),
					value: 'pp-dispute',
				},
			],
		},
		{
			label: uls('模板保护', '模板保護'),
			list: [
				{
					label: uls('高风险模板（模板）', '高風險模板（模板）'),
					value: 'pp-template',
				},
			],
		},
		{
			label: uls('半保护', '半保護'),
			list: [
				{
					label: uls('常规（半）', '常規（半）'),
					value: 'pp-semi-protected',
				},
				{
					label: uls('持续破坏（半）', '持續破壞（半）'),
					value: 'pp-semi-vandalism',
				},
				{
					label: uls('违反生者传记条例（半）', '違反生者傳記方針（半）'),
					value: 'pp-semi-blp',
				},
				{
					label: uls('傀儡破坏（半）', '傀儡破壞（半）'),
					value: 'pp-semi-sock',
				},
				{
					label: uls('高风险模板（半）', '高風險模板（半）'),
					value: 'pp-semi-template',
				},
				{
					label: uls('被封禁用户滥用讨论页（半）', '被封禁使用者濫用討論頁（半）'),
					value: 'pp-semi-usertalk',
				},
			],
		},
		{
			label: uls('移动保护', '移動保護'),
			list: [
				{
					label: uls('常规（移动）', '常規（移動）'),
					value: 'pp-move',
				},
				{
					label: uls('争议、移动战（移动）', '爭議、移動戰（移動）'),
					value: 'pp-move-dispute',
				},
				{
					label: uls('移动破坏（移动）', '移動破壞（移動）'),
					value: 'pp-move-vandalism',
				},
				{
					label: uls('高风险页面（移动）', '高風險頁面（移動）'),
					value: 'pp-move-indef',
				},
			],
		},
	].filter(
		(
			// Filter for templates
			{label}
		) => {
			return isTemplate || (label !== '模板保护' && label !== '模板保護');
		}
	);
	Twinkle.protect.protectionTypesCreateOnly = [
		{
			label: uls('白纸保护', '白紙保護'),
			list: [
				{
					label: uls('常规（白纸）', '常規（白紙）'),
					value: 'pp-create',
				},
				{
					label: uls('多次重复创建（白纸）', '多次重複建立（白紙）'),
					value: 'pp-create-repeat',
				},
				{
					label: uls('持续破坏（白纸）', '持續破壞（白紙）'),
					value: 'pp-create-vandalism',
				},
				{
					label: uls('已封禁用户的用户页（白纸）', '已封禁使用者的使用者頁（白紙）'),
					value: 'pp-create-userpage',
				},
			],
		},
	];
	Twinkle.protect.protectionTypes = [
		...Twinkle.protect.protectionTypesAdmin,
		...Twinkle.protect.protectionTypesCreateOnly,
	];
	Twinkle.protect.protectionTypesCreate = [
		{
			label: '解除保护',
			value: 'unprotect',
		},
		...Twinkle.protect.protectionTypesCreateOnly,
	];
	// NOTICE: keep this synched with [[MediaWiki:Protect-dropdown]]
	// expiry will override any defaults
	Twinkle.protect.protectionPresetsInfo = {
		'pp-protected': {
			edit: 'sysop',
			move: 'sysop',
			reason: null,
		},
		'pp-dispute': {
			edit: 'sysop',
			move: 'sysop',
			reason: uls('编辑战', '編輯戰'),
		},
		'pp-template': {
			edit: 'templateeditor',
			move: 'templateeditor',
			expiry: 'infinity',
			reason: uls('[[FWIKI:HRT|高风险模板]]', '[[FWIKI:HRT|高風險模板]]'),
			template: 'noop',
		},
		'pp-vandalism': {
			edit: 'sysop',
			move: 'sysop',
			reason: uls('被自动确认用户破坏', '被自動確認使用者破壞'),
		},
		'pp-sock': {
			edit: 'sysop',
			move: 'sysop',
			reason: uls('持续的傀儡破坏', '持續的傀儡破壞'),
		},
		'pp-semi-vandalism': {
			edit: 'autoconfirmed',
			reason: uls('被新用户破坏', '被新使用者破壞'),
			template: 'pp-vandalism',
		},
		'pp-semi-blp': {
			edit: 'autoconfirmed',
			reason: uls('新用户违反生者传记条例', '新使用者違反生者傳記方針'),
		},
		'pp-semi-usertalk': {
			edit: 'autoconfirmed',
			reason: uls('被封禁用户滥用其讨论页', '被封禁使用者濫用其討論頁'),
		},
		'pp-semi-template': {
			// removed for now
			edit: 'autoconfirmed',
			expiry: 'infinity',
			reason: uls('[[FWIKI:HRT|高风险模板]]', '[[FWIKI:HRT|高風險模板]]'),
			template: 'noop',
		},
		'pp-semi-sock': {
			edit: 'autoconfirmed',
			reason: uls('持续的傀儡破坏', '持續的傀儡破壞'),
			template: 'pp-sock',
		},
		'pp-semi-protected': {
			edit: 'autoconfirmed',
			reason: null,
			template: 'pp-protected',
		},
		'pp-move': {
			move: 'sysop',
			reason: null,
		},
		'pp-move-dispute': {
			move: 'sysop',
			reason: uls('页面移动战', '頁面移動戰'),
		},
		'pp-move-vandalism': {
			move: 'sysop',
			reason: uls('移动破坏', '移動破壞'),
		},
		'pp-move-indef': {
			move: 'sysop',
			expiry: 'infinity',
			reason: uls('高风险页面', '高風險頁面'),
		},
		unprotect: {
			edit: 'all',
			move: 'all',
			create: 'all',
			reason: null,
			template: 'none',
		},
		'pp-create': {
			create: 'autoconfirmed',
			reason: null,
		},
		'pp-create-repeat': {
			create: 'autoconfirmed',
			reason: uls('多次重复创建', '多次重複建立'),
		},
		'pp-create-vandalism': {
			create: 'autoconfirmed',
			reason: uls('被新用户破坏', '被新使用者破壞'),
		},
		'pp-create-userpage': {
			create: 'sysop',
			expiry: 'infinity',
			reason: uls('被永久封禁的用户页', '被永久封禁的使用者頁面'),
		},
	};
	Twinkle.protect.protectionTags = [
		{
			label: uls('无（移除现有模板）', '無（移除現有模板）'),
			value: 'none',
		},
		{
			label: uls('无（不移除现有模板）', '無（不移除現有模板）'),
			value: 'noop',
		},
		{
			label: '通用模板',
			list: [
				{
					label: `{{pp-dispute}}: ${uls('争议', '爭議')}`,
					value: 'pp-dispute',
				},
				{
					label: `{{pp-vandalism}}: ${uls('破坏', '破壞')}`,
					value: 'pp-vandalism',
					selected: true,
				},
				{
					label: '{{pp-sock}}: 傀儡',
					value: 'pp-sock',
				},
				{
					label: `{{pp-template}}: ${uls('高风险模板', '高風險模板')}`,
					value: 'pp-template',
				},
				{
					label: `{{pp-protected}}: ${uls('常规', '常規')}`,
					value: 'pp-protected',
				},
			],
		},
		{
			label: uls('半保护模板', '半保護模板'),
			list: [
				{
					label: `{{pp-semi-usertalk}}: ${uls('封禁的用户', '封禁的使用者')}`,
					value: 'pp-semi-usertalk',
				},
				{
					label: `{{pp-semi-blp}}: ${uls('生者传记', '生者傳記')}`,
					value: 'pp-semi-blp',
				},
				{
					label: `{{pp-semi-indef}}: ${uls('长期', '長期')}`,
					value: 'pp-semi-indef',
				},
			],
		},
		{
			label: uls('移动保护模板', '移動保護模板'),
			list: [
				{
					label: `{{pp-move-dispute}}: ${uls('争议', '爭議')}`,
					value: 'pp-move-dispute',
				},
				{
					label: `{{pp-move-vandalism}}: ${uls('破坏', '破壞')}`,
					value: 'pp-move-vandalism',
				},
				{
					label: `{{pp-move-indef}}: ${uls('长期', '長期')}`,
					value: 'pp-move-indef',
				},
				{
					label: `{{pp-move}}: ${uls('常规', '常規')}`,
					value: 'pp-move',
				},
			],
		},
	];
	Twinkle.protect.callback.evaluate = (params, statusContainer, restore) => {
		const input = params;
		// Interpret absolute custom expiries (yyyymmddhhmm) as Beijing time (UTC+8)
		input.editexpiry = normalizeExpiry(input.editexpiry ?? '');
		input.moveexpiry = normalizeExpiry(input.moveexpiry ?? '');
		input.createexpiry = normalizeExpiry(input.createexpiry ?? '');
		let tagparams;
		if (
			input.actiontype === 'tag' ||
			(input.actiontype === 'protect' &&
				mw.config.get('wgArticleId') &&
				mw.config.get('wgPageContentModel') !== 'Scribunto')
		) {
			tagparams = {
				tag: input.tagtype,
				reason:
					(input.tagtype === 'pp-protected' ||
						input.tagtype === 'pp-semi-protected' ||
						input.tagtype === 'pp-move') &&
					input.protectReason
						? input.protectReason
						: null,
				showexpiry: input.actiontype === 'protect' ? input.showexpiry : null,
				small: input.small,
				noinclude: input.noinclude,
			};
			if (input.actiontype === 'protect') {
				if (input.editmodify) {
					tagparams.expiry = input.editexpiry;
				} else if (input.movemodify) {
					tagparams.expiry = input.moveexpiry;
				}
			}
		}
		const closeparams = {};
		if (input.close) {
			if (input.category === 'unprotect') {
				closeparams.type = 'unprotect';
			} else if (mw.config.get('wgArticleId')) {
				if (input.editmodify) {
					switch (input.editlevel) {
						case 'officialprotected':
							closeparams.type = 'officialprotected';
							closeparams.expiry = input.editexpiry;
							break;
						case 'sysop':
							closeparams.type = 'full';
							closeparams.expiry = input.editexpiry;
							break;
						case 'templateeditor':
							closeparams.type = 'temp';
							closeparams.expiry = input.editexpiry;
							break;
						case 'autoconfirmed':
							closeparams.type = 'semi';
							closeparams.expiry = input.editexpiry;
							break;
						// No default
					}
				} else if (
					input.movemodify &&
					['officialprotected', 'sysop', 'templateeditor'].includes(input.movelevel)
				) {
					closeparams.type = 'move';
					closeparams.expiry = input.moveexpiry;
				}
			} else if (input.createlevel !== 'all') {
				closeparams.type = 'salt';
				closeparams.expiry = input.createexpiry;
			}
		}
		switch (input.actiontype) {
			case 'protect': {
				// protect the page
				Morebits.wiki.actionCompleted.redirect = mw.config.get('wgPageName');
				Morebits.wiki.actionCompleted.notice = uls('保护完成', '保護完成');
				let statusInited = false;
				let thispage;
				const allDone = () => {
					if (thispage) {
						thispage.getStatusElement().info('完成');
					}
					if (tagparams) {
						Twinkle.protect.callbacks.taggingPageInitial(tagparams);
					}
					if (closeparams && closeparams.type) {
						const rppPage = new Morebits.wiki.page(
							'福瑞百科_talk:页面保护请求',
							uls('关闭请求', '關閉請求')
						);
						rppPage.setFollowRedirect(true);
						rppPage.setCallbackParameters(closeparams);
						rppPage.load(Twinkle.protect.callbacks.closeRequest);
					}
				};
				const protectIt = (next) => {
					thispage = new Morebits.wiki.page(mw.config.get('wgPageName'), uls('保护页面', '保護頁面'));
					if (mw.config.get('wgArticleId')) {
						if (input.editmodify) {
							thispage.setEditProtection(input.editlevel, input.editexpiry);
						}
						if (input.movemodify) {
							// Ensure a level has actually been chosen
							if (input.movelevel) {
								thispage.setMoveProtection(input.movelevel, input.moveexpiry);
							} else {
								void mw.notify(uls('您需要选择保护层级！', '您需要選擇保護層級！'), {
									type: 'warn',
									tag: 'twinkleprotect',
								});
								if (restore) {
									restore();
								}
								return;
							}
						}
						thispage.setWatchlist(Twinkle.getPref('watchProtectedPages'));
					} else {
						thispage.setCreateProtection(input.createlevel, input.createexpiry);
						thispage.setWatchlist(false);
					}
					if (input.protectReason) {
						thispage.setEditSummary(input.protectReason);
						thispage.setChangeTags(Twinkle.changeTags);
					} else {
						void mw.notify(
							uls(
								'您必须输入保护理由，这将被记录在保护日志中。',
								'您必須輸入保護理由，這將被記錄在保護日誌中。'
							),
							{
								type: 'warn',
								tag: 'twinkleprotect',
							}
						);
						if (restore) {
							restore();
						}
						return;
					}
					if (!statusInited) {
						Morebits.status.init(statusContainer);
						statusInited = true;
					}
					thispage.setChangeTags(Twinkle.changeTags);
					thispage.protect(next);
				};
				if (input.editmodify || input.movemodify || !mw.config.get('wgArticleId')) {
					protectIt(allDone);
				} else {
					void mw.notify(
						uls(
							'请告诉Twinkle要做什么！\n若您只是想标记该页，请选择上面的“用保护模板标记此页”选项。',
							'請告訴Twinkle要做什麼！\n若您只是想標記該頁，請選擇上面的「用保護模板標記此頁」選項。'
						),
						{
							type: 'warn',
							tag: 'twinkleprotect',
						}
					);
					if (restore) {
						restore();
					}
				}
				break;
			}
			case 'tag':
				// apply a protection template
				Morebits.status.init(statusContainer);
				Morebits.wiki.actionCompleted.redirect = mw.config.get('wgPageName');
				Morebits.wiki.actionCompleted.followRedirect = false;
				Morebits.wiki.actionCompleted.notice = uls('标记完成', '標記完成');
				Twinkle.protect.callbacks.taggingPageInitial(tagparams);
				break;
			case 'request': {
				// file request at RFPP
				let typename;
				let typereason;
				switch (input.category) {
					case 'pp-dispute':
					case 'pp-protected':
						typename = uls('全保护', '全保護');
						break;
					case 'pp-template':
						typename = uls('模板保护', '模板保護');
						break;
					case 'pp-vandalism':
					case 'pp-semi-disruptive':
					case 'pp-semi-unsourced':
					case 'pp-semi-vandalism':
					case 'pp-semi-usertalk':
					case 'pp-semi-template': // removed for now
					case 'pp-semi-sock':
					case 'pp-semi-blp':
					case 'pp-semi-protected':
						typename = uls('半保护', '半保護');
						break;
					case 'pp-move':
					case 'pp-move-dispute':
					case 'pp-move-indef':
					case 'pp-move-vandalism':
						typename = uls('移动保护', '移動保護');
						break;
					case 'pp-create':
					case 'pp-create-offensive':
					case 'pp-create-blp':
					case 'pp-create-salt':
					case 'pp-create-userpage':
					case 'pp-create-repeat':
					case 'pp-create-vandalism':
						typename = uls('白纸保护', '白紙保護');
						break;
					/* case 'unprotect': */
					/* falls through */
					default:
						typename = uls('解除保护', '解除保護');
						break;
				}
				switch (input.category) {
					case 'pp-dispute':
						typereason = uls('争议、编辑战', '爭議、編輯戰');
						break;
					case 'pp-vandalism':
					case 'pp-semi-vandalism':
					case 'pp-create-vandalism':
						typereason = uls('持续破坏', '持續破壞');
						break;
					case 'pp-template':
					case 'pp-semi-template':
						// removed for now
						typereason = uls('高风险模板', '高風險模板');
						break;
					case 'pp-create-userpage':
						typereason = uls('被永久封禁的用户页', '被永久封鎖的使用者頁面');
						break;
					case 'pp-semi-usertalk':
						typereason = uls('已封禁用户的讨论页', '已封鎖使用者的討論頁');
						break;
					case 'pp-semi-sock':
						typereason = uls('傀儡破坏', '傀儡破壞');
						break;
					case 'pp-semi-blp':
						typereason = uls('违反生者传记条例', '違反生者傳記方針');
						break;
					case 'pp-move-dispute':
						typereason = uls('争议、移动战', '爭議、移動戰');
						break;
					case 'pp-move-vandalism':
						typereason = uls('移动破坏', '移動破壞');
						break;
					case 'pp-move-indef':
						typereason = uls('高风险页面', '高風險頁面');
						break;
					case 'pp-create-repeat':
						typereason = uls('多次重复创建', '多次重複建立');
						break;
					default:
						typereason = '';
						break;
				}
				let reason = typereason;
				if (input.reason !== '') {
					if (typereason !== '') {
						reason += '：';
					}
					reason += input.reason;
				}
				if (reason !== '') {
					reason = Morebits.string.appendPunctuation(reason);
				}
				const rppparams = {
					reason,
					typename,
					category: input.category,
					expiry: input.expiry,
				};
				Morebits.status.init(statusContainer);
				const rppName = '福瑞百科_talk:页面保护请求';
				// Updating data for the action completed event
				Morebits.wiki.actionCompleted.redirect = rppName;
				Morebits.wiki.actionCompleted.notice = uls('提名完成，重定向到讨论页', '提名完成，重新導向到討論頁');
				const rppPage = new Morebits.wiki.page(rppName, uls('请求保护页面', '請求保護頁面'));
				rppPage.setFollowRedirect(true);
				rppPage.setCallbackParameters(rppparams);
				rppPage.load(Twinkle.protect.callbacks.fileRequest);
				break;
			}
			default:
				void mw.notify('twinkleprotect: 未知操作类型', {
					type: 'warn',
					tag: 'twinkleprotect',
				});
				break;
		}
	};
	Twinkle.protect.callbacks = {
		taggingPageInitial: (tagparams) => {
			if (tagparams.tag === 'noop') {
				Morebits.status.info(uls('应用保护模板', '應用保護模板'), uls('没什么要做的', '沒什麼要做的'));
				return;
			}
			const pageName = mw.config.get('wgPageName');
			const protectedPage = new Morebits.wiki.page(pageName, uls('标记页面', '標記頁面'));
			protectedPage.setCallbackParameters(tagparams);
			protectedPage.load(Twinkle.protect.callbacks.taggingPage);
		},
		getTaggedPage: (params, text) => {
			let tag;
			let summary;
			const oldtag_re =
				/(?:<noinclude>)?[ \t]*\{\{\s*(pp-[^{}]*?|protected|(?:t|v|s|p-|usertalk-v|usertalk-s|sb|move)protected(?:2)?|protected template|privacy protection)\s*?\}\}\s*(?:<\/noinclude>)?\s*/gi;
			const re_result = oldtag_re.exec(text);
			if (
				re_result &&
				(params.tag === 'none' ||
					confirm(
						uls('在页面上找到{{', '在頁面上找到{{') +
							re_result[1] +
							uls(
								'}}\n单击确定以移除，或单击取消以取消操作。',
								'}}\n點擊確定以移除，或點擊取消以取消操作。'
							)
					))
			) {
				text = text.replace(oldtag_re, '');
			}
			if (params.tag === 'none') {
				summary = uls('移除保护模板', '移除保護模板');
			} else {
				({tag} = params);
				if (params.reason) {
					tag += `|reason=${params.reason}`;
				}
				if (params.showexpiry && params.expiry && !Morebits.string.isInfinity(params.expiry)) {
					tag += '|expiry={{'.concat('subst:', `#time:c|${params.expiry}}}`);
				}
				if (params.small) {
					tag += '|small=yes';
				}
				if (/^\s*#(?:redirect|重定向|重新導向)/i.test(text)) {
					// redirect page
					// Only tag if no {{rcat shell}} is found
					if (
						text.match(
							/{{(?:Redirect[ _]category shell|Rcat[ _]shell|This[ _]is a redirect|多种类型重定向|多種類型重定向|多種類型重新導向|多种类型重新导向|R0|其他重定向|RCS|Redirect[ _]shell)/i
						)
					) {
						Morebits.status.info('已存在Redirect category shell', uls('没什么可做的', '沒什麼可做的'));
						return;
					}
					text = text.replace(
						/#(?:redirect|重定向|重新導向) ?(\[\[.*?\]\])(.*)/i,
						`#REDIRECT $1$2\n\n{{${tag}}}`
					);
				} else {
					if (params.noinclude) {
						tag = `<noinclude>{{${tag}}}</noinclude>`;
						// 只有表格需要单独加回车，其他情况加回车会破坏模板。
						if (text.indexOf('{|') === 0) {
							tag += '\n';
						}
					} else {
						tag = `{{${tag}}}\n`;
					}
					// Insert tag after short description or any hatnotes
					const wikiPage = new Morebits.wikitext.page(text);
					text = wikiPage.insertAfterTemplates(tag, Twinkle.hatnoteRegex).getText();
				}
				summary = `加入{{${params.tag}}}`;
			}
			return {
				text,
				summary,
			};
		},
		taggingPage: (protectedPage) => {
			const params = protectedPage.getCallbackParameters();
			const text = protectedPage.getPageText();
			const newVersion = Twinkle.protect.callbacks.getTaggedPage(params, text);
			if (newVersion === undefined) {
				protectedPage.getStatusElement().info('完成');
				return;
			}
			protectedPage.setEditSummary(newVersion.summary);
			protectedPage.setChangeTags(Twinkle.changeTags);
			protectedPage.setWatchlist(Twinkle.getPref('watchPPTaggedPages'));
			protectedPage.setPageText(newVersion.text);
			protectedPage.setCreateOption('nocreate');
			protectedPage.suppressProtectWarning(); // no need to let admins know they are editing through protection
			protectedPage.save();
		},
		fileRequest: (rppPage) => {
			const params = rppPage.getCallbackParameters();
			let text = rppPage.getPageText();
			const statusElement = rppPage.getStatusElement();
			const rppRe = new RegExp(
				`===\\s*(\\[\\[)?\\s*:?\\s*${Morebits.string.escapeRegExp(Morebits.pageNameNorm)}\\s*(\\]\\])?\\s*===`,
				'm'
			);
			const tag = rppRe.exec(text);
			const rppLink = document.createElement('a');
			rppLink.setAttribute('href', mw.util.getUrl(rppPage.getPageName()));
			rppLink.appendChild(document.createTextNode(rppPage.getPageName()));
			if (tag) {
				statusElement.error([
					rppLink,
					uls('已有对此页面的保护提名，取消操作。', '已有對此頁面的保護提名，取消操作。'),
				]);
				return;
			}
			let newtag = `=== [[:${Morebits.pageNameNorm}]] ===\n`;
			if (new RegExp(`^${mw.util.escapeRegExp(newtag).replace(/\s+/g, String.raw`\s*`)}`, 'm').test(text)) {
				statusElement.error([
					rppLink,
					uls('已有对此页面的保护提名，取消操作。', '已有對此頁面的保護提名，取消操作。'),
				]);
				return;
			}
			let words;
			switch (params.expiry) {
				case 'temporary':
					words = uls('临时', '臨時');
					break;
				case 'infinity':
					words = '永久';
					break;
				default:
					words = '';
					break;
			}
			words += params.typename;
			newtag += `* <span style="font-size: 90%">${uls('当前保护状态', '目前保護狀態')}：{{protection status|${
				/[=]/.test(Morebits.pageNameNorm) ? '1=' : ''
			}${Morebits.pageNameNorm}}}</span>\n`;
			newtag += `${
				uls('请求', '請求') +
				Morebits.string.toUpperCaseFirstChar(words) +
				(params.reason === '' ? '。' : `：${Morebits.string.formatReasonText(params.reason)}`)
			}--~~`.concat('~~');
			let reg;
			if (params.category === 'unprotect') {
				reg = /(==\s*请求解除保护\s*==)/;
			} else {
				reg = /({{\s*\/header\s*}})/;
			}
			const originalTextLength = text.length;
			text = text.replace(reg, `$1\n${newtag}\n`);
			if (text.length === originalTextLength) {
				const linknode = document.createElement('a');
				linknode.setAttribute('href', mw.util.getUrl('Help:Twinkle/修复RFPP'));
				linknode.appendChild(document.createTextNode(uls('如何修复RFPP', '如何修復RFPP')));
				statusElement.error([
					uls(
						'无法在FWIKI:RFPP上找到相关定位点标记，要修复此问题，请参见',
						'無法在FWIKI:RFPP上找到相關定位點標記，要修復此問題，請參見'
					),
					linknode,
					'。',
				]);
				return;
			}
			statusElement.status('加入新提名…');
			rppPage.setEditSummary(
				`/* ${Morebits.pageNameNorm} */ ${uls('请求对', '請求對')}[[${Morebits.pageNameNorm}]]${
					params.typename
				}`
			);
			rppPage.setChangeTags(Twinkle.changeTags);
			rppPage.setPageText(text);
			rppPage.setCreateOption('recreate');
			rppPage.save(() => {
				// Watch the page being requested
				const watchPref = Twinkle.getPref('watchRequestedPages');
				// action=watch has no way to rely on user preferences (T262912), so we do it manually.
				// The watchdefault pref appears to reliably return '1' (string),
				// but that's not consistent among prefs so might as well be "correct"
				const watch =
					watchPref !== 'no' &&
					(watchPref !== 'default' || !!Number.parseInt(mw.user.options.get('watchdefault'), 10));
				if (watch) {
					const watch_query = {
						action: 'watch',
						titles: mw.config.get('wgPageName'),
						token: mw.user.tokens.get('watchToken'),
					};
					// Only add the expiry if page is unwatched or already temporarily watched
					if (Twinkle.protect.watched !== true && watchPref !== 'default' && watchPref !== 'yes') {
						watch_query.expiry = watchPref;
					}
					new Morebits.wiki.api(
						uls('将请求保护的页面加入到监视列表', '將請求保護的頁面加入到監視清單'),
						watch_query
					).post();
				}
			});
		},
		closeRequest: (rppPage) => {
			const params = rppPage.getCallbackParameters();
			let text = rppPage.getPageText();
			const statusElement = rppPage.getStatusElement();
			const sections = text.split(/(?=\n==\s*请求解除保护\s*==)/);
			if (sections.length !== 2) {
				const linknode2 = document.createElement('a');
				linknode2.setAttribute('href', mw.util.getUrl('Help:Twinkle/修复RFPP'));
				linknode2.appendChild(document.createTextNode('如何修复RFPP'));
				statusElement.error([
					uls(
						'无法在FWIKI:RFPP上找到相关定位点标记，要修复此问题，请参见',
						'無法在FWIKI:RFPP上找到相關定位點標記，要修復此問題，請參見'
					),
					linknode2,
					'。',
				]);
				return;
			}
			let sectionText;
			let expiryText = '';
			if (params.type === 'unprotect') {
				[, sectionText] = sections;
			} else {
				[sectionText] = sections;
				// ISO timestamps are shown as Beijing wall-clock time; relative
				// values such as "1 week" pass through formatTime unchanged
				expiryText = /^\d{4}-\d{2}-\d{2}T/.test(params.expiry)
					? new Morebits.date(params.expiry).format('YYYY-MM-DD HH:mm', UTC8_OFFSET_MINUTES)
					: Morebits.string.formatTime(params.expiry);
			}
			const requestList = sectionText.split(/(?=\n===.+===\s*\n)/);
			let found = false;
			const rppRe = new RegExp(
				`===\\s*(\\[\\[)?\\s*:?\\s*${Morebits.pageNameRegex(Morebits.pageNameNorm)}\\s*(\\]\\])?\\s*===`,
				'm'
			);
			for (let request of requestList) {
				if (rppRe.exec(request)) {
					request = request.trimEnd();
					if (params.type === 'unprotect') {
						request += '\n: {{RFPP|isun}}。--~~'.concat('~~\n');
					} else {
						request += `\n: {{RFPP|${params.type}|${
							Morebits.string.isInfinity(params.expiry) ? 'infinity' : expiryText
						}}}。--~~`.concat('~~\n');
					}
					found = true;
					break;
				}
			}
			if (!found) {
				statusElement.warn(uls('没有找到相关的请求', '沒有找到相關的請求'));
				return;
			}
			if (params.type === 'unprotect') {
				text = sections[0] + requestList.join('');
			} else {
				text = requestList.join('') + sections[1];
			}
			let summary = '';
			if (params.type === 'unprotect') {
				[, sectionText] = sections;
			} else {
				[sectionText] = sections;
			}
			switch (params.type) {
				case 'semi':
					summary = uls('半保护', '半保護');
					break;
				case 'temp':
					summary = uls('模板保护', '模板保護');
					break;
				case 'ecp':
					summary = uls('延伸确认保护', '延伸確認保護');
					break;
				case 'full':
					summary = uls('全保护', '全保護');
					break;
				case 'officialprotected':
					summary = uls('百科理事员保护', '百科理事員保護');
					break;
				case 'move':
					summary = uls('移动保护', '移動保護');
					break;
				case 'salt':
					summary = uls('白纸保护', '白紙保護');
					break;
				case 'unprotect':
					summary = uls('解除保护', '解除保護');
					break;
				default:
					statusElement.warn(uls('未知保护类型', '未知保護類別'));
					return;
			}
			if (Morebits.string.isInfinity(params.expiry)) {
				summary = expiryText + summary;
			} else {
				summary += expiryText;
			}
			rppPage.setEditSummary(`/* ${Morebits.pageNameNorm} */ ${summary}`);
			rppPage.setChangeTags(Twinkle.changeTags);
			rppPage.setPageText(text);
			rppPage.save();
		},
	};
	Twinkle.protect.formatProtectionDescription = (protectionLevels) => {
		if (Object.keys(protectionLevels).length === 0) {
			return uls('无保护', '無保護');
		}
		const descriptions = [];
		for (const [type, settings] of Object.entries(protectionLevels)) {
			let label;
			switch (type) {
				case 'edit':
					label = uls('编辑', '編輯');
					break;
				case 'move':
					label = uls('移动', '移動');
					break;
				case 'create':
					label = uls('创建', '建立');
					break;
				case 'upload':
					label = uls('上传', '上傳');
					break;
				default:
					label = type;
					break;
			}
			let level;
			switch (settings.level) {
				case 'officialprotected':
					level = uls('仅允许百科理事员', '僅允許百科理事員');
					break;
				case 'autoconfirmed':
					level = uls('仅允许自动确认用户', '僅允許自動確認使用者');
					break;
				case 'templateeditor':
					level = uls('仅模板编辑员和管理员', '僅模板編輯員和管理員');
					break;
				case 'sysop':
					level = uls('仅管理员', '僅管理員');
					break;
				default:
					({level} = settings);
					break;
			}
			let description = `${label}：${level}`;
			if (Morebits.string.isInfinity(settings.expiry)) {
				description += uls('（无限期）', '（無限期）');
			} else {
				description += `${
					uls('（过期：', '（過期：') + new Morebits.date(settings.expiry).calendar(UTC8_OFFSET_MINUTES)
				}）`;
			}
			if (settings.cascade) {
				description += uls('（连锁）', '（連鎖）');
			}
			descriptions.push(description);
		}
		return descriptions.join(' ');
	};
	Twinkle.addInitCallback(Twinkle.protect, 'protect');
})();

export {};
