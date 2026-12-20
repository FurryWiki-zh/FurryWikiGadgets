// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

/*! Twinkle.js - twinkleclose.js */
import {createApp, h} from 'vue';
import TwCloseDialog from './ui/TwCloseDialog.vue';
import {getHeadingId} from 'ext.gadget.Util';
import {uls} from './ui/useUls';

(function twinkleclose() {
	const $body = $('body');
	/**
	 * twinkleclose.js: XFD closing module
	 * Mode of invocation: Links after section heading
	 * Active on: AfD dated archive pages
	 * Config directives in: TwinkleConfig
	 */
	Twinkle.close = () => {
		if (
			Twinkle.getPref('XfdClose') === 'hide' ||
			!/^福瑞百科([_ ]talk)?:存废讨论\/记录(?:\/\d+){3}$/.test(mw.config.get('wgPageName'))
		) {
			return;
		}
		mw.hook('wikipage.content').add((item) => {
			if (item.attr('id') === 'mw-content-text') {
				Twinkle.close.addLinks();
			}
		});
	};
	Twinkle.close.addLinks = () => {
		const spanTag = (color, content) => {
			const span = document.createElement('span');
			span.style.color = color;
			span.append(document.createTextNode(content));
			return span;
		};
		const $content = $body.find('#bodyContent');
		// Section anchors live on the heading element itself under Parsoid and on the inner
		// `.mw-headline` span under the legacy parser; getHeadingId handles both. TOC headings
		// (which are also h2 elements) must be excluded from the section numbering.
		const headings = $content
			.find('h1, h2, h3, h4, h5, h6')
			.filter((_index, element) => {
				const id = getHeadingId(element);
				return id !== '' && !id.startsWith('mw-toc') && element.closest('#toc, .toc, nav') === null;
			})
			.toArray();
		for (const [index, element] of headings.entries()) {
			element.dataset.section = String(index + 1);
		}
		// A NavFrame immediately following the heading indicates an archived discussion;
		// skip the `<section>` wrappers that the Parsoid parser adds around content
		const isFollowedByNavFrame = (heading) => {
			let next = (heading.closest('.mw-heading') ?? heading).nextElementSibling;
			while (next?.tagName === 'SECTION') {
				next = next.nextElementSibling;
			}
			return next?.classList.contains('NavFrame') ?? false;
		};
		const subscribeLinkSelector = '.ext-discussiontools-init-section-subscribe-link';
		const delNode = document.createElement('strong');
		const delLink = document.createElement('a');
		delLink.append(spanTag('Black', '['));
		delLink.append(spanTag('Red', uls('关闭讨论', '關閉討論')));
		delLink.append(spanTag('Black', ']'));
		delNode.append(delLink);
		for (const [index, current] of headings.entries()) {
			if (!current.matches('h2, h3') || isFollowedByNavFrame(current)) {
				continue;
			}
			if (current.matches('h2')) {
				// an h2 followed by any deeper heading is a parent section, not a page title
				const nextHeading = headings[index + 1];
				if (nextHeading?.matches('h3, h4, h5, h6')) {
					continue;
				}
			}
			// A page title heading carries exactly one link, pointing to that page
			const link = $(current).find(`a:not(${subscribeLinkSelector})`).get(0);
			if (!link) {
				continue;
			}
			const href = link.getAttribute('href') ?? '';
			// Page links are `/wiki/Page?…` in legacy output and `./Page?…` in Parsoid output;
			// both forms (including redlinks) carry the page title before the query string
			const match = href.match(/\/wiki\/([^?#]+)/) ?? href.match(/^\.\/([^?#]+)/);
			if (!match) {
				continue;
			}
			const title = match[1];
			let normalized;
			try {
				normalized = decodeURIComponent(title);
			} catch (error) {
				if (!(error instanceof URIError)) {
					throw error;
				}
				normalized = title;
			}
			normalized = normalized.replace(/_/g, ' '); // Normalize for using in interface and summary
			const pagenotexist = link.classList.contains('new');
			const {section} = current.dataset;
			if (section === undefined) {
				continue;
			}
			// The anchor node is the `.mw-headline` span in legacy output, the heading itself under Parsoid
			const node = current.querySelector('.mw-headline') ?? current;
			node.append(document.createTextNode(' '));
			const tmpNode = delNode.cloneNode(true);
			const anchor = tmpNode.firstChild;
			anchor.href = `#${section}`;
			$(anchor).on('click', () => {
				Twinkle.close.callback(normalized, section, pagenotexist);
				return false;
			});
			node.append(tmpNode);
		}
	};
	// Keep this synchronized with {{delh}}
	Twinkle.close.codes = [
		{
			key: uls('请求无效', '請求無效'),
			value: {
				ir: {
					label: uls('请求无效', '請求無效'),
					action: 'keep',
				},
				rep: {
					label: uls('重复提出，无效', '重複提出，無效'),
					action: 'keep',
				},
				ne: {
					label: uls('目标页面或文件不存在，无效', '目標頁面或檔案不存在，無效'),
					action: 'keep',
				},
				nq: {
					label: uls('提删者未获取提删资格，无效', '提刪者未取得提刪資格，無效'),
					action: 'keep',
				},
			},
		},
		{
			key: '保留',
			value: {
				k: {
					label: '保留',
					action: 'keep',
					adminonly: true,
				},
				sk: {
					label: '快速保留',
					action: 'keep',
				},
				tk: {
					label: uls('暂时保留，改挂维护模板（收录标准等）', '暫時保留，改掛維護模板（收錄標準等）'),
					value: uls('暂时保留', '暫時保留'),
					action: 'keep',
				},
				rr: {
					label: uls('请求理由消失', '請求理由消失'),
					action: 'keep',
					selected: Twinkle.getPref('XfdClose') === 'nonadminonly',
				},
				dan: {
					label: uls('删后重建', '刪後重建'),
					action: 'keep',
					adminonly: true,
				},
			},
		},
		{
			key: uls('删除', '刪除'),
			value: {
				d: {
					label: uls('删除', '刪除'),
					action: 'del',
					adminonly: true,
					selected: Twinkle.getPref('XfdClose') === 'all',
				},
				ic: {
					label: uls('图像因侵权被删', '圖像因侵權被刪'),
					action: 'del',
					adminonly: true,
				},
			},
		},
		{
			key: uls('快速删除', '快速刪除'),
			value: {
				sd: {
					label: uls('快速删除', '快速刪除'),
					action: 'del',
				},
				lssd: {
					label: uls('无来源或著作权信息，快速删除', '無來源或版權資訊，快速刪除'),
					action: 'del',
				},
				svg: {
					label: uls('已改用SVG图形，快速删除', '已改用SVG圖形，快速刪除'),
					action: 'del',
				},
				drep: {
					label: uls('多次被删除，条目锁定', '多次被刪除，條目鎖定'),
					action: 'del',
					adminonly: true,
				},
			},
		},
		{
			key: uls('其他处理方法', '其他處理方法'),
			value: {
				c: {
					label: uls('转交侵权', '轉交侵權'),
					action: 'noop',
				},
				r: {
					label: '重定向',
					action: 'keep',
					adminonly: true,
				},
				cr: {
					label: uls('分类重定向', '分類重定向'),
					action: 'keep',
					adminonly: true,
				},
				m: {
					label: uls('移动', '移動'),
					action: 'keep',
					adminonly: true,
				},
				merge: {
					label: uls('并入', '併入'),
					action: 'keep',
					adminonly: true,
				},
				mergeapproved: {
					label: uls('允许并入', '允許併入'),
					action: 'keep',
					adminonly: true,
				},
				nc: {
					label: uls('无共识暂时保留', '無共識暫時保留'),
					value: uls('无共识', '無共識'),
					action: 'keep',
				},
			},
		},
	];
	Twinkle.close.callback = (title, section, noop) => {
		const root = document.createElement('div');
		document.body.append(root);
		const groups = Twinkle.close.codes.map((group) => {
			return {
				label: group.key,
				items: Object.entries(group.value).map(([key, itemProperties]) => {
					return {
						value: key,
						label: `${key}：${itemProperties.label}`,
						action: itemProperties.action,
						disabled:
							(Twinkle.getPref('XfdClose') !== 'all' && itemProperties.adminonly) ||
							itemProperties.disabled,
						selected: itemProperties.selected,
					};
				}),
			};
		});
		const options = groups.flatMap((group) => {
			return group.items;
		});
		const defaultCode =
			options.find((item) => {
				return item.selected && !item.disabled;
			})?.value ??
			options.find((item) => {
				return !item.disabled;
			})?.value;
		const showTalkpage = new mw.Title(title).namespace % 2 === 0 && new mw.Title(title).namespace !== 2;
		const app = createApp({
			render: () => {
				return h(TwCloseDialog, {
					title,
					section,
					groups,
					defaultCode,
					initialNoop: noop,
					showTalkpage,
					footerLinks: [
						{text: '存废讨论设置', href: mw.util.getUrl('H:TW/PREF#close')},
						{text: 'Twinkle帮助', href: mw.util.getUrl('H:TW/DOC#close')},
						{text: uls('反馈意见', '回報意見'), href: mw.util.getUrl('HT:TW')},
					],
					onSubmit: (params, statusContainer) => {
						Twinkle.close.callback.evaluate(params, statusContainer);
					},
					onClose: () => {
						app.unmount();
						root.remove();
					},
				});
			},
		});
		app.mount(root);
	};
	Twinkle.close.callback.evaluate = (params, statusContainer) => {
		const {noop, messageData, code} = params;
		Morebits.status.init(statusContainer);
		Morebits.wiki.actionCompleted.notice = '操作完成';
		if (noop || messageData.action === 'noop') {
			Twinkle.close.callbacks.talkend(params);
		} else {
			switch (messageData.action) {
				case 'del':
					Twinkle.close.callbacks.del(params);
					break;
				case 'keep': {
					const wikiPage = new Morebits.wiki.page(params.title, '移除存废讨论模板');
					wikiPage.setCallbackParameters(params);
					wikiPage.load(Twinkle.close.callbacks.keep);
					break;
				}
				default:
					void mw.notify(`关闭存废讨论：未定义 ${code}`, {
						type: 'warn',
						tag: 'twinkleclose',
					});
			}
		}
	};
	Twinkle.close.callbacks = {
		del: (params) => {
			let query;
			let wikiApi;
			Morebits.wiki.addCheckpoint();
			const page = new Morebits.wiki.page(params.title, '删除页面');
			if (params.code === 'sd') {
				Twinkle.speedy.callbacks.parseWikitext(params.title, `{{delete|${params.sdreason}}}`, (reason) => {
					reason = prompt('输入删除理由，或点击确定以接受自动生成的：', reason);
					if (reason === null) {
						page.getStatusElement().warn('没有执行删除');
						Twinkle.close.callbacks.talkend(params);
					} else {
						page.setEditSummary(reason);
						page.setChangeTags(Twinkle.changeTags);
						page.deletePage(() => {
							page.getStatusElement().info('完成');
							Twinkle.close.callbacks.talkend(params);
						});
					}
				});
			} else {
				page.setEditSummary(`存废讨论通过：[[${mw.config.get('wgPageName')}#${params.title}]]`);
				page.setChangeTags(Twinkle.changeTags);
				page.deletePage(() => {
					page.getStatusElement().info('完成');
					Twinkle.close.callbacks.talkend(params);
				});
			}
			if (params.redirects) {
				query = {
					action: 'query',
					titles: params.title,
					prop: 'redirects',
					rdlimit: 'max', // 500 is max for normal users, 5000 for bots and sysops
				};

				wikiApi = new Morebits.wiki.api('正在获取重定向', query, Twinkle.close.callbacks.deleteRedirectsMain);
				wikiApi.params = params;
				wikiApi.post();
			}
			if (params.talkPage) {
				const pageTitle = mw.Title.newFromText(params.title);
				if (pageTitle && pageTitle.namespace % 2 === 0 && pageTitle.namespace !== 2) {
					pageTitle.namespace++; // now pageTitle is the talk page title!
					query = {
						action: 'query',
						titles: pageTitle.toText(),
					};
					wikiApi = new Morebits.wiki.api(
						'正在检查讨论页面是否存在',
						query,
						Twinkle.close.callbacks.deleteTalk
					);
					wikiApi.params = params;
					wikiApi.apiobj.params.talkPage = pageTitle.toText();
					wikiApi.post();
				}
			}
			Morebits.wiki.removeCheckpoint();
		},
		deleteRedirectsMain: (apiobj) => {
			const xml = apiobj.responseXML;
			const pages = $(xml)
				.find('rd')
				.map((_index, element) => {
					return $(element).attr('title');
				})
				.get();
			if (pages.length === 0) {
				return;
			}
			const redirectDeleter = new Morebits.batchOperation(
				uls('正在删除到 ', '正在刪除到 ') + apiobj.params.title + uls(' 的重定向', ' 的重新導向')
			);
			redirectDeleter.setOption('chunkSize', Twinkle.getPref('batchdeleteChunks'));
			redirectDeleter.setPageList(pages);
			redirectDeleter.run((pageName) => {
				const wikiPage = new Morebits.wiki.page(pageName, uls('正在删除 ', '正在刪除 ') + pageName);
				wikiPage.setEditSummary(
					`[[FWIKI:CSD#G5|G5]]：${uls('指向已删页面“', '指向已刪頁面「')}${apiobj.params.title}${uls(
						'”的重定向',
						'」的重新導向'
					)}`
				);
				wikiPage.setChangeTags(Twinkle.changeTags);
				wikiPage.deletePage(redirectDeleter.workerSuccess, redirectDeleter.workerFailure);
			});
		},
		deleteTalk: (apiobj) => {
			const xml = apiobj.responseXML;
			const exists = $(xml).find('page:not([missing])').length > 0;
			if (!exists) {
				// no talk page; forget about it
				return;
			}
			const page = new Morebits.wiki.page(
				apiobj.params.talkPage,
				uls('正在删除页面 ', '正在刪除頁面 ') + apiobj.params.title + uls(' 的讨论页', ' 的討論頁')
			);
			page.setEditSummary(
				`[[FWIKI:CSD#G5|G5]]：${uls('已删页面“', '已刪頁面「')}${apiobj.params.title}${uls(
					'”的[[Help:讨论页|讨论页]]',
					'」的[[Help:討論頁|討論頁]]'
				)}`
			);
			page.setChangeTags(Twinkle.changeTags);
			page.deletePage();
		},
		keep: (pageobj) => {
			const statelem = pageobj.getStatusElement();
			if (!pageobj.exists()) {
				statelem.error('页面不存在，可能已被删除');
				return;
			}
			const text = pageobj.getPageText();
			const params = pageobj.getCallbackParameters();
			const pagetitle = mw.Title.newFromText(params.title);
			if (pagetitle.getNamespaceId() % 2 === 0) {
				const talkpagetitle = new mw.Title(pagetitle.getMainText(), pagetitle.getNamespaceId() + 1);
				const talkpage = new Morebits.wiki.page(talkpagetitle.toString(), uls('标记讨论页', '標記討論頁'));
				const reason = params.messageData.value || params.messageData.label;
				const vfdkept = `{{Old vfd multi|${mw.config
					.get('wgPageName')
					.split('/')
					.slice(2)
					.join('/')}|${reason}}}\n`;
				talkpage.setPrependText(vfdkept);
				talkpage.setEditSummary(`[[${mw.config.get('wgPageName')}#${params.title}]]：${reason}`);
				talkpage.setChangeTags(Twinkle.changeTags);
				talkpage.setCreateOption('recreate');
				talkpage.prepend();
			}
			let newtext = text.replace(
				/<noinclude>\s*\{\{([rsaiftcmv]fd)(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*<\/noinclude>\s*/gi,
				''
			);
			newtext = newtext.replace(/\{\{([rsaiftcmv]fd)(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/gi, '');
			if (params.code !== 'tk') {
				newtext = newtext.replace(
					/{{(notability|fame|mair|知名度|重要性|显著性|顯著性|知名度不足|人物重要性|重要性不足|notable|收录标准|收录标准不足|收錄標準|收錄標準不足|重要|重要度)(\|(?:{{[^{}]*}}|[^{}])*)?}}\n*/gi,
					''
				);
				newtext = newtext.replace(
					/{{(substub|小小作品|cod|小小條目|小小条目)(\|(?:{{[^{}]*}}|[^{}])*)?}}\n*/gi,
					''
				);
			}
			if (params.code === 'mergeapproved') {
				const tag = '{{'
					.concat('subst:')
					.concat(`Merge approved/auto|discuss=${mw.config.get('wgPageName')}#${params.title}}}\n`);
				// Insert tag after short description or any hatnotes
				const wikiPage = new Morebits.wikitext.page(newtext);
				newtext = wikiPage.insertAfterTemplates(tag, Twinkle.hatnoteRegex).getText();
			}
			if (newtext === text) {
				statelem.warn('未找到存废讨论模板，可能已被移除');
				Twinkle.close.callbacks.talkend(params);
				return;
			}
			const editsummary = `存废讨论关闭：[[${mw.config.get('wgPageName')}#${params.title}]]`;
			pageobj.setPageText(newtext);
			pageobj.setEditSummary(editsummary);
			pageobj.setChangeTags(Twinkle.changeTags);
			pageobj.setCreateOption('nocreate');
			pageobj.save(Twinkle.close.callbacks.keepComplete);
		},
		keepComplete: (pageobj) => {
			const params = pageobj.getCallbackParameters();
			Twinkle.close.callbacks.talkend(params);
		},
		talkend: (params) => {
			const wikiPage = new Morebits.wiki.page(mw.config.get('wgPageName'), '关闭讨论');
			wikiPage.setCallbackParameters(params);
			wikiPage.setPageSection(params.section);
			wikiPage.load(Twinkle.close.callbacks.saveTalk);
		},
		saveTalk: (pageobj) => {
			const statelem = pageobj.getStatusElement();
			let text = pageobj.getPageText();
			const params = pageobj.getCallbackParameters();
			if (text.includes('{{delh')) {
				statelem.error('讨论已被关闭');
				return;
			}
			const sbegin = text.includes('<section begin=backlog />');
			const send = text.includes('<section end=backlog />');
			text = text.replace('\n<section begin=backlog />', '');
			text = text.replace('\n<section end=backlog />', '');
			const bar = text.split('\n----\n');
			const split = bar[0].split('\n');
			text = `${split[0]}\n{{delh|${params.code}}}\n`;
			text += split.slice(1).join('\n');
			const reason = params.messageData.value || params.messageData.label;
			text += `\n<hr>\n: ${reason}`;
			if (params.remark) {
				text += `：${Morebits.string.appendPunctuation(params.remark)}`;
			} else {
				text += '。';
			}
			if (!Morebits.userIsSysop) {
				text += '{{'.concat('subst:').concat('NAC}}');
			}
			text += '--~~'.concat('~~', '\n{{delf}}');
			if (bar[1]) {
				text += `\n----\n${bar.slice(1).join('\n----\n')}`;
			}
			if (send) {
				text += '\n<section end=backlog />';
			}
			if (sbegin) {
				// guaranteed to be at tne end?
				text += '\n<section begin=backlog />';
			}
			pageobj.setPageText(text);
			pageobj.setEditSummary(`/* ${params.title} */ ${reason}`);
			pageobj.setChangeTags(Twinkle.changeTags);
			pageobj.setCreateOption('nocreate');
			pageobj.save(Twinkle.close.callbacks.disableLink);
		},
		disableLink: (pageobj) => {
			const params = pageobj.getCallbackParameters();
			$(`strong a[href=#${params.section}] span`).css('color', '#808080');
		},
	};
	Twinkle.addInitCallback(Twinkle.close, 'close');
})();

export {};
