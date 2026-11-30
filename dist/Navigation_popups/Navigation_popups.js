/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-popups.js}
 * @base {@link https://zh.wikipedia.org/w/index.php?title=User:Lupin/strings-draft&oldid=579996170}
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-navpop.css}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/Navigation_popups}
 * @license CC-BY-SA-4.0 {@link https://furrywiki.org.cn/wiki/H:CC-BY-SA-4.0}
 */
/**
 * +------------------------------------------------------------+
 * |            === WARNING: GLOBAL GADGET FILE ===             |
 * +------------------------------------------------------------+
 * |       All changes should be made in the repository,        |
 * |                otherwise they will be lost.                |
 * +------------------------------------------------------------+
 * |        Changes to this page may affect many users.         |
 * | Please discuss changes by opening an issue before editing. |
 * +------------------------------------------------------------+
 */
/* <nowiki> */

(() => {

"use strict";

// dist/Navigation_popups/Navigation_popups.js
//! src/Navigation_popups/modules/api.ts
var _templateObject;
var _templateObject2;
var _templateObject3;
var _templateObject4;
var _templateObject5;
var _templateObject6;
var _templateObject7;
var _templateObject8;
var _templateObject9;
var _templateObject0;
var _templateObject1;
var _templateObject10;
var _templateObject11;
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n2) {
    return void e(n2);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var n = 0, F = function() {
      };
      return { s: F, n: function() {
        return n >= r.length ? { done: true } : { done: false, value: r[n++] };
      }, e: function(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, u = false;
  return { s: function() {
    t = t.call(r);
  }, n: function() {
    var r2 = t.next();
    return a = r2.done, r2;
  }, e: function(r2) {
    u = true, o = r2;
  }, f: function() {
    try {
      a || null == t.return || t.return();
    } finally {
      if (u) throw o;
    }
  } };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _taggedTemplateLiteral(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var import_ext_gadget = require("ext.gadget.Util");
var api = (0, import_ext_gadget.initMwApi)("Navigation popups/1.0");
//! src/Navigation_popups/modules/string.ts
var message = {
  // summary data, searching etc.
  article: window.wgULS("条目", "條目"),
  category: window.wgULS("个分类", "個分類"),
  categories: window.wgULS("个分类", "個分類"),
  image: window.wgULS("个文件", "個檔案"),
  images: window.wgULS("个文件", "個檔案"),
  stub: "小作品",
  "section stub": window.wgULS("小章节", "小章節"),
  "Empty page": window.wgULS("空页面", "空頁面"),
  kB: window.wgULS("千字节<sub>（以1000为一进）</sub>", "千位元組<sub>（以1000為一進）</sub>"),
  bytes: window.wgULS("字节", "位元組"),
  day: "天",
  days: "天",
  hour: window.wgULS("小时", "小時"),
  hours: window.wgULS("小时", "小時"),
  minute: "分",
  minutes: "分",
  second: "秒",
  seconds: "秒",
  week: "周",
  weeks: "周",
  month: "月",
  months: "月",
  year: "年",
  years: "年",
  search: window.wgULS("搜索", "搜尋"),
  SearchHint: window.wgULS("搜索包含 %s 的页面", "搜尋包含 %s 的頁面"),
  web: "Bing",
  global: "全域",
  "more...": "更多……",
  // article-related actions and info
  // (some actions also apply to user pages)
  actions: window.wgULS("操作", "動作"),
  // /// view articles and view talk
  popupsMenu: "Popups",
  "disable previews": window.wgULS("禁用预览", "禁用預覽"),
  togglePreviewsHint: window.wgULS("切换本页 Popups 的预览开关", "切換本頁 Popups 的預覽開關"),
  "toggle previews": window.wgULS("切换预览开关", "切換預覽開關"),
  reset: window.wgULS("复位", "複位"),
  disable: "禁用 Popups",
  disablePopupsHint: window.wgULS("在本页禁用 Popups，刷新页面以重新启用。", "在本頁禁用 Popups，重新整理頁面以重新啟用。"),
  purgePopupsHint: window.wgULS("复位 Popups，清除所有缓存数据。", "複位 Popups，清除所有快取資料。"),
  PopupsHint: window.wgULS("复位 Popups，清除所有缓存数据。", "複位 Popups，清除所有快取資料。"),
  spacebar: "空格",
  view: window.wgULS("查看", "檢視"),
  "view article": window.wgULS("查看条目", "檢視條目"),
  viewHint: window.wgULS("前往 %s", "前往 %s"),
  talk: window.wgULS("讨论", "討論"),
  "talk page": window.wgULS("讨论页", "討論頁"),
  "this&nbsp;revision": window.wgULS("此修订版本", "此修訂版本"),
  "revision %s of %s": window.wgULS("页面 $2 的修订版本 $1", "頁面 $2 的修訂版本 $1"),
  "Revision %s of %s": window.wgULS("页面 $2 的修订版本 $1", "頁面 $2 的修訂版本 $1"),
  "the revision prior to revision %s of %s": window.wgULS("页面 $2 的修订版本 $1 之前的修订版本", "頁面 $2 的修訂版本 $1 之前的修訂版本"),
  "Toggle image size": window.wgULS("点击切换图片大小", "點擊切換圖片大小"),
  del: window.wgULS("删除", "删除"),
  // /// delete, protect, move
  delete: window.wgULS("删除", "删除"),
  deleteHint: window.wgULS("删除 %s", "删除 %s"),
  undeleteShort: window.wgULS("恢复", "恢復"),
  UndeleteHint: window.wgULS("恢复 %s", "恢復 %s"),
  protect: window.wgULS("保护", "保護"),
  protectHint: window.wgULS("保护 %s", "保護 %s"),
  unprotectShort: window.wgULS("解除", "解除"),
  unprotectHint: window.wgULS("解除对 %s 的保护", "解除對 %s 的保護"),
  move: window.wgULS("移动", "移動"),
  "move page": window.wgULS("移动页面", "移動頁面"),
  MovepageHint: window.wgULS("修改 %s 的标题", "修改 %s 的標題"),
  edit: window.wgULS("编辑", "編輯"),
  // /// edit articles and talk
  "edit article": window.wgULS("编辑条目", "編輯條目"),
  editHint: window.wgULS("修改 %s 的内容", "修改 %s 的內容"),
  "edit talk": window.wgULS("编辑讨论页", "編輯對話頁"),
  new: window.wgULS("新", "新"),
  "new topic": window.wgULS("新话题", "新話題"),
  newSectionHint: window.wgULS("在 %s 增加新的讨论话题", "在 %s 增加新的討論話題"),
  "null edit": window.wgULS("空编辑", "空編輯"),
  nullEditHint: window.wgULS("进行一次对 %s 的空编辑", "製造一次對 %s 的空編輯"),
  hist: window.wgULS("历史", "歷史"),
  // /// history, diffs, editors, related
  history: window.wgULS("历史", "歷史"),
  historyHint: window.wgULS("%s 的修订历史", "%s 的修訂歷史"),
  last: window.wgULS("之前", "之前"),
  // [[MediaWiki:Last]]
  lastEdit: window.wgULS("最近更改", "最近更改"),
  "show last edit": window.wgULS("最近一次更改", "最新一次修訂"),
  "Show the last edit": window.wgULS("显示最近一次更改的差异", "顯示最新一次修訂的差異"),
  lastContrib: window.wgULS("最近编辑", "最近編輯"),
  "last set of edits": window.wgULS("最近编辑", "最近編輯"),
  lastContribHint: window.wgULS("显示由最后一位编辑者造成的差异", "顯示由最後一位編輯者製造的差異"),
  cur: window.wgULS("当前", "當前"),
  diffCur: window.wgULS("与当前版本的差异", "與目前版本的差異"),
  "Show changes since revision %s": window.wgULS("显示自修订版本 %s 的差异", "顯示自修訂版本 %s 的差異"),
  "%s old": window.wgULS("%s 前的最后版本", "%s 前的最后版本"),
  // as in 4 weeks old
  oldEdit: window.wgULS("旧编辑", "舊編輯"),
  purge: window.wgULS("清除缓存", "清除快取"),
  purgeHint: window.wgULS("清除服务器中 %s 的缓存", "清除伺服器中 %s 的快取"),
  raw: window.wgULS("源代码", "原始碼"),
  rawHint: window.wgULS("查看 %s 的源代码", "檢視 %s 的原始碼"),
  render: window.wgULS("仅正文", "僅正文"),
  renderHint: window.wgULS("显示 %s 的纯HTML解析（仅正文内容）", "顯示 %s 的純HTML解析（僅正文內容）"),
  "Show the edit made to get revision": window.wgULS("显示编辑以得到修订版本", "顯示編輯以得到修訂版本"),
  sinceMe: window.wgULS("自我", "自我"),
  "changes since mine": window.wgULS("自我修订的差异", "自我修訂的差異"),
  sinceMeHint: window.wgULS("显示自我上次修改以来的差异", "顯示自我上次修改以來的差異"),
  "Couldn't find an edit by %s\nin the last %s edits to\n%s": window.wgULS("在 $3 最近 $2 次编辑中找不到 $1 做出的修改", "在 $3 最近 $2 次編輯中找不到 $1 做出的修改"),
  eds: window.wgULS("编辑", "編輯"),
  editors: window.wgULS("编辑者", "編輯者"),
  editorListHint: window.wgULS("列出编辑过 %s 的用户", "列出編輯過 %s 的使用者"),
  related: window.wgULS("相关", "相關"),
  relatedChanges: window.wgULS("相关更改", "相關更改"),
  "related changes": window.wgULS("相关更改", "相關更改"),
  RecentchangeslinkedHint: window.wgULS("显示相关 %s 的修改", "顯示相關 %s 的修改"),
  editOld: window.wgULS("编辑旧版", "編輯舊版"),
  // /// edit old version, or revert
  rv: window.wgULS("回退", "恢復"),
  revert: window.wgULS("回退", "恢復"),
  revertHint: window.wgULS("回退到 %s", "恢復到 %s"),
  undo: window.wgULS("撤销", "撤銷"),
  undoHint: window.wgULS("撤销这次编辑", "撤銷這次編輯"),
  defaultpopupRedlinkSummary: window.wgULS("移除到空页面[[%s]]的链接（Popups）", "移除到空頁面[[%s]]的連結（Popups）"),
  defaultpopupFixDabsSummary: window.wgULS("消歧义[[%s]]到[[%s]]（Popups）", "消歧義[[%s]]到[[%s]]（Popups）"),
  defaultpopupFixRedirsSummary: window.wgULS("忽略从[[%s]]到[[%s]]的重定向（Popups）", "忽略從[[%s]]到[[%s]]的重新導向（Popups）"),
  defaultpopupExtendedRevertSummary: window.wgULS("回退到$2在$1时编辑的修订版本$3（Popups）", "還原到$2在$1時製作的修訂版本$3（Popups）"),
  defaultpopupRevertToPreviousSummary: window.wgULS("回退到修订版本%s的上一个版本（Popups）", "還原到修訂版本%s的上一個版本（Popups）"),
  defaultpopupRevertSummary: window.wgULS("回退到修订版本%s（Popups）", "還原到修訂版本%s（Popups）"),
  defaultpopupQueriedRevertToPreviousSummary: window.wgULS("回退到修订版本$1的上一个版本，由$3在$2时编辑（Popups）", "還原到修訂版本$1的上一個版本，由$3在$2時製作（Popups）"),
  defaultpopupQueriedRevertSummary: window.wgULS("回退到$3在$2时编辑的修订版本$1（Popups）", "還原到$3在$2時製作的修訂版本$1（Popups）"),
  defaultpopupRmDabLinkSummary: window.wgULS("移除到消歧义页[[%s]]的链接（Popups）", "移除到消歧義頁[[%s]]的連結（Popups）"),
  Redirects: window.wgULS("重定向", "重定向"),
  // as in Redirects to ...
  // " to ": window.wgULS( "到","到" ),
  // as in Redirects to ...
  "Bypass redirect": window.wgULS("忽略重定向", "忽略重新導向"),
  "Fix this redirect": window.wgULS("修复重定向", "修復重新導向"),
  disambig: window.wgULS("消歧义", "消歧義"),
  // /// add or remove dab etc.
  disambigHint: window.wgULS("消歧义这个链接到 [[%s]]", "消歧義這個連結到 [[%s]]"),
  "Click to disambiguate this link to:": window.wgULS("点击以消歧义这个链接到：", "點擊以消歧義這個連結到："),
  "remove this link": window.wgULS("移除链接", "移除連結"),
  "remove all links to this page from this article": window.wgULS("移除此条目到这页的所有链接", "移除此條目到這頁的所有連結"),
  "remove all links to this disambig page from this article": window.wgULS("移除此条目到这消歧义的所有链接", "移除此條目到這消歧義的所有連結"),
  mainlink: window.wgULS("主链接", "主連結"),
  // /// links, watch, unwatch
  wikiLink: window.wgULS("个内部链接", "个內部連結"),
  wikiLinks: window.wgULS("个内部链接", "个內部連結"),
  "links here": window.wgULS("链入", "鏈入"),
  whatLinksHere: window.wgULS("链入页面", "鏈入頁面"),
  "what links here": window.wgULS("链入页面", "鏈入頁面"),
  WhatlinkshereHint: window.wgULS("显示链接到 %s 的页面", "顯示連結到 %s 的頁面"),
  unwatchShort: window.wgULS("取消", "取消"),
  watchThingy: window.wgULS("监视", "監視"),
  // called watchThingy because {}.watch is a function
  watchHint: window.wgULS("加入 %s 到我的监视列表", "加入 %s 到我的監視列表"),
  unwatchHint: window.wgULS("从我的监视列表移除 %s", "從我的監視列表移除 %s"),
  "Only found one editor: %s made %s edits": window.wgULS("仅找到一位编者：%s 制造了 %s 次编辑", "僅找到一位編者：%s 製造了 %s 次編輯"),
  "%s seems to be the last editor to the page %s": window.wgULS("%s 看上去是 %s 这页的最后一位编者", "%s 看上去是 %s 這頁的最後一位編者"),
  rss: window.wgULS("RSS", "RSS"),
  // diff previews
  "Diff truncated for performance reasons": window.wgULS("出于性能考虑，差异已被截断", "出於效能考慮，差異已被截斷"),
  "Old revision": window.wgULS("旧版本", "舊版本"),
  "New revision": window.wgULS("新版本", "新版本"),
  "Something went wrong :-(": window.wgULS("出问题了 :-(", "出問題了 :-("),
  "Empty revision, maybe non-existent": window.wgULS("空的修订，可能并不存在", "空的修訂，可能並不存在"),
  "Unknown date": window.wgULS("未知日期", "未知日期"),
  // other special previews
  "Empty category": window.wgULS("空的分类", "空的分類"),
  "Category members (%s shown)": window.wgULS("分类成员（%s 显示）", "分類成員（%s 顯示）"),
  "No image links found": window.wgULS("未找到文件链接", "未找到檔案連結"),
  "File links": window.wgULS("文件链接", "檔案連結"),
  "not commons": window.wgULS("维基共享中无此名称的文件。", "維基共享中無此名稱的檔案。"),
  "commons only": window.wgULS("此文件来自维基共享。", "此檔案來自維基共享。"),
  "No image found": window.wgULS("找不到文件", "找不到檔案"),
  "commons dupe": window.wgULS("维基共享中存在此文件的副本。", "維基共享中存在此檔案的副本。"),
  "commons conflict": window.wgULS("维基共享中存在此文件名称不同的副本。", "維基共享中存在此檔名稱不同的副本。"),
  // user-related actions and info
  user: window.wgULS("用户", "使用者"),
  // /// user page, talk, email, space
  "user&nbsp;page": window.wgULS("用户页", "使用者頁"),
  "user talk": window.wgULS("用户讨论", "使用者對話"),
  "edit user talk": window.wgULS("编辑用户讨论", "編輯使用者對話"),
  "leave comment": window.wgULS("留言", "留言"),
  email: window.wgULS("电邮", "電郵"),
  "email user": window.wgULS("电邮用户", "電郵使用者"),
  EmailuserHint: window.wgULS("给 %s 发送电子邮件", "給 %s 發送電子郵件"),
  space: window.wgULS("子页面", "子頁面"),
  // short form for userSpace link
  PrefixindexHint: window.wgULS("显示 %s 的用户页子页面", "顯示 %s 的使用者頁子頁面"),
  count: window.wgULS("统计", "統計"),
  // /// contributions, tree, log
  "edit counter": window.wgULS("编辑次数", "編輯次數"),
  katelinkHint: window.wgULS("%s 的编辑次数", "%s 的編輯次數"),
  contribs: window.wgULS("贡献", "貢獻"),
  contributions: window.wgULS("贡献", "貢獻"),
  deletedContribs: window.wgULS("已删除的贡献", "已刪除的貢獻"),
  ContributionsHint: window.wgULS("%s 的用户贡献", "%s 的使用者貢獻"),
  tree: window.wgULS("树", "樹"),
  contribsTreeHint: window.wgULS("根据名字空间查看 %s 的贡献", "根據命名空間檢視 %s 的貢獻"),
  log: window.wgULS("日志", "日誌"),
  "user log": window.wgULS("用户日志", "使用者日誌"),
  userLogHint: window.wgULS("显示 %s 的用户日志", "顯示 %s 的使用者日誌"),
  unblockShort: window.wgULS("解除", "解除"),
  block: window.wgULS("封禁", "封鎖"),
  "block user": window.wgULS("封禁用户", "封鎖使用者"),
  IpblocklistHint: window.wgULS("解封 %s", "解封 %s"),
  BlockipHint: window.wgULS("封禁 %s", "封鎖 %s"),
  "block log": window.wgULS("封禁日志", "封鎖日誌"),
  blockLogHint: window.wgULS("显示 %s 的封禁日志", "顯示 %s 的封鎖日誌"),
  protectLogHint: window.wgULS("显示 %s 的保护日志", "顯示 %s 的保護日誌"),
  pageLogHint: window.wgULS("显示 %s 的日志", "顯示 %s 的日誌"),
  deleteLogHint: window.wgULS("显示 %s 的删除日志", "顯示 %s 的刪除日誌"),
  "Invalid %s %s": window.wgULS("选项 %s 不可用：%s", "選項 %s 不可用：%s"),
  m: "小",
  // Autoediting
  "Enter a non-empty edit summary or press cancel to abort": window.wgULS("输入编辑摘要，或按取消中止操作", "輸入編輯摘要，或按取消中止操作"),
  "Failed to get revision information, please edit manually.\n\n": window.wgULS("获取修订版本信息失败，请手动修改。\n\n", "獲取修訂版本資訊失敗，請手動修改。\n\n"),
  "The %s button has been automatically clicked. Please wait for the next page to load.": window.wgULS("按钮 %s 已被自动点击，请等待下一个页面加载。", "按鈕 %s 已被自動點擊，請等待下一個頁面載入。"),
  "Could not find button %s. Please check the settings in your javascript file.": window.wgULS("找不到按钮 %s，请检查您 JavaScript 文件中的设置。", "找不到按鈕 %s，請檢查您 JavaScript 檔案中的設定。"),
  // Popups setup
  "Open full-size image": window.wgULS("查看全尺寸图像", "檢視全尺寸影像"),
  // 以下内容由 AnnAngela 补正
  bingSearchHint: window.wgULS("在 Bing 上搜索“%s”", "在 bing 上搜尋「%s」"),
  "enable previews": window.wgULS("启用预览", "啟用預覽"),
  "show preview": window.wgULS("禁用预览", "禁用預覽"),
  historyfeedHint: window.wgULS("该页面的近期更改 RSS feed", "該頁面的近期更改 RSS feed"),
  "send thanks": window.wgULS("发送感谢", "傳送感謝"),
  ThanksHint: window.wgULS("向该用户发送一封感谢消息", "向該使用者傳送一封感謝訊息"),
  "mark patrolled": window.wgULS("标记为已巡查", "標記為已巡查"),
  markpatrolledHint: window.wgULS("标记该编辑为已巡查", "標記該編輯為已巡查"),
  "Could not marked this edit as patrolled": window.wgULS("无法标记该编辑为已巡查", "無法標記該編輯為已巡查"),
  defaultpopupReviewedSummary: window.wgULS("标记从版本%s到%s间的编辑为已巡查", "標記從版本%s到%s間的編輯為已巡查"),
  "Image from Commons": window.wgULS("来自维基共享的图片", "來自維基共用的圖片"),
  "Description page": window.wgULS("图片描述页", "圖片描述頁"),
  "Alt text:": window.wgULS("替换文本（Alt）：", "替換文字（Alt）："),
  revdel: window.wgULS("历史版本被隐藏", "歷史版本被隱藏"),
  DeletedcontributionsHint: window.wgULS("用户%s的被删除编辑次数", "使用者%s的被刪除編輯次數"),
  "No backlinks found": window.wgULS("找不到链入页面", "找不到鏈入頁面"),
  " and more": window.wgULS("以及其他页面", "以及其他頁面"),
  "Download preview data": window.wgULS("下载预览数据", "下載預覽資料"),
  "Not a registered username": window.wgULS("非已注册的用户", "非已註冊的使用者"),
  BLOCKED: window.wgULS("被封禁", "被封鎖"),
  "Has blocks": window.wgULS("被部分封禁", "被部分封鎖"),
  " edits since: ": window.wgULS("次编辑，注册日期为", "次編輯，註冊日期為"),
  "last edit on ": window.wgULS("最后一次编辑于", "最後一次編輯於"),
  EmailUserHint: window.wgULS("给 %s 发送电子邮件", "給 %s 發送電子郵件"),
  RANGEBLOCKED: window.wgULS("IP段被封禁", "IP段被封鎖"),
  "IP user": window.wgULS("IP用户", "IP使用者"),
  "♀": "♀",
  "♂": "♂",
  HIDDEN: window.wgULS("全域隐藏", "全域隱藏"),
  LOCKED: window.wgULS("全域锁定", "全域鎖定"),
  "Invalid user": window.wgULS("非法用户名", "非法使用者名稱"),
  diff: window.wgULS("差异", "差異"),
  " to ": "至",
  autoedit_version: "np20140416",
  PrefixIndexHint: window.wgULS("显示用户%s的子页面", "顯示使用者%s的子頁面"),
  nullEditSummary: window.wgULS("进行一次零编辑", "進行一次零編輯"),
  // 用户组名称从系统消息获取
  "group-no-autoconfirmed": window.wgULS("非自动确认用户", "非自動確認使用者"),
  separator: "、",
  comma: "，"
};
//! src/Navigation_popups/modules/core.js
var popups = () => {
  const pg = {
    api: {},
    re: {},
    ns: {},
    string: {},
    wiki: {},
    user: {},
    misc: {},
    option: {},
    optionDefault: {},
    flag: {},
    cache: {},
    structures: {},
    timer: {},
    counter: {},
    current: {},
    fn: {},
    endoflist: null
  };
  if (window.pg && !(window.pg instanceof HTMLElement)) {
    return;
  }
  window.pg = pg;
  const setupTooltips = (container, remove, force, popData) => {
    log("setupTooltips, container=".concat(container, ", remove=").concat(remove));
    if (!container) {
      if (getValueOf("popupOnEditSelection") && document && document.editform && document.editform.wpTextbox1) {
        document.editform.wpTextbox1.onmouseup = doSelectionPopup;
      }
      container = defaultPopupsContainer();
    }
    if (!remove && !force && container.ranSetupTooltipsAlready) {
      return;
    }
    container.ranSetupTooltipsAlready = !remove;
    const anchors = container.querySelectorAll("a");
    setupTooltipsLoop(anchors, 0, 250, 100, remove, popData);
  };
  const defaultPopupsContainer = () => {
    if (getValueOf("popupOnlyArticleLinks")) {
      return document.querySelector(".skin-vector-2022 .vector-body") || document.querySelector("#mw_content") || document.querySelector("#content") || document.querySelector("#article") || document;
    }
    return document;
  };
  const setupTooltipsLoop = function setupTooltipsLoop2(anchors, begin, howmany, sleep, remove, popData, ...args) {
    log(simplePrintf("setupTooltipsLoop(%s,%s,%s,%s,%s)", [anchors, begin, howmany, sleep, remove, popData, ...args]));
    const finish = begin + howmany;
    const loopend = Math.min(finish, anchors.length);
    let j = loopend - begin;
    log("setupTooltips: anchors.length=".concat(anchors.length, ", begin=").concat(begin, ", howmany=").concat(howmany, ", loopend=").concat(loopend, ", remove=").concat(remove));
    const doTooltip = remove ? removeTooltip : addTooltip;
    if (j > 0) {
      do {
        const a = anchors[loopend - j];
        if (a === void 0 || !a || !a.href) {
          log("got null anchor at index ".concat(loopend) - j);
          continue;
        }
        doTooltip(a, popData);
      } while (--j);
    }
    if (finish < anchors.length) {
      setTimeout(() => {
        setupTooltipsLoop2(anchors, finish, howmany, sleep, remove, popData);
      }, sleep);
    } else {
      if (!remove && !getValueOf("popupTocLinks")) {
        rmTocTooltips();
      }
      pg.flag.finishedLoading = true;
    }
  };
  const rmTocTooltips = () => {
    const toc = document.querySelector("#toc");
    if (toc) {
      const tocLinks = toc.querySelectorAll("a");
      const tocLen = tocLinks.length;
      for (let j = 0; j < tocLen; ++j) {
        removeTooltip(tocLinks[j], true);
      }
    }
  };
  const addTooltip = (a, popData) => {
    if (!isPopupLink(a)) {
      return;
    }
    a.onmouseover = mouseOverWikiLink;
    a.onmouseout = mouseOutWikiLink;
    a.onmousedown = killPopup;
    a.hasPopup = true;
    a.popData = popData;
  };
  const removeTooltip = (a) => {
    if (!a.hasPopup) {
      return;
    }
    a.onmouseover = null;
    a.onmouseout = null;
    if (a.originalTitle) {
      a.title = a.originalTitle;
    }
    a.hasPopup = false;
  };
  const removeTitle = (a) => {
    a.originalTitle || (a.originalTitle = a.title);
    a.title = "";
  };
  const restoreTitle = (a) => {
    if (a.title || !a.originalTitle) {
      return;
    }
    a.title = a.originalTitle;
  };
  const registerHooks = (np) => {
    const popupMaxWidth = getValueOf("popupMaxWidth");
    if (typeof popupMaxWidth === "number") {
      const setMaxWidth = () => {
        np.mainDiv.style.maxWidth = "".concat(popupMaxWidth, "px");
        np.maxWidth = popupMaxWidth;
      };
      np.addHook(setMaxWidth, "unhide", "before");
    }
    np.addHook(addPopupShortcuts, "unhide", "after");
    np.addHook(rmPopupShortcuts, "hide", "before");
  };
  const removeModifierKeyListener = (a) => {
    document.removeEventListener("keydown", a.modifierKeyListener, false);
    document.removeEventListener("keyup", a.modifierKeyListener, false);
  };
  const mouseOverWikiLink = function mouseOverWikiLink3(evt) {
    if (!evt && window.event) {
      evt = window.event;
    }
    if (getValueOf("popupModifier")) {
      const action = getValueOf("popupModifierAction");
      const key = action === "disable" ? "keyup" : "keydown";
      const self = this;
      self.modifierKeyListener = (evt2) => {
        mouseOverWikiLink2(self, evt2);
      };
      document.addEventListener(key, self.modifierKeyListener, false);
    }
    return mouseOverWikiLink2(this, evt);
  };
  const footnoteTarget = (a) => {
    const aTitle = Title.fromAnchor(a);
    const anch = aTitle.anchor;
    if (!/^(cite_note-|_note-|endnote)/.test(anch)) {
      return false;
    }
    const lTitle = Title.fromURL(location.href);
    if (lTitle.toString(true) !== aTitle.toString(true)) {
      return false;
    }
    let el = document.querySelector("#".concat(anch));
    while (el && typeof el.nodeName === "string") {
      const nt = el.nodeName.toLowerCase();
      if (nt === "li") {
        return el;
      } else if (nt === "body") {
        return false;
      } else if (el.parentNode) {
        el = el.parentNode;
      } else {
        return false;
      }
    }
    return false;
  };
  const footnotePreview = (x, navpop) => {
    setPopupHTML("<hr>".concat(x.innerHTML), "popupPreview", navpop.idNumber);
  };
  const modifierPressed = (evt) => {
    const mod = getValueOf("popupModifier");
    if (!mod) {
      return false;
    }
    if (!evt && window.event) {
      evt = window.event;
    }
    return evt && mod && evt["".concat(mod.toLowerCase(), "Key")];
  };
  const isCorrectModifier = (_a, evt) => {
    if (!getValueOf("popupModifier")) {
      return true;
    }
    const action = getValueOf("popupModifierAction");
    return action === "enable" && modifierPressed(evt) || action === "disable" && !modifierPressed(evt);
  };
  const mouseOverWikiLink2 = (a, evt) => {
    if (!isCorrectModifier(a, evt)) {
      return;
    }
    if (getValueOf("removeTitles")) {
      removeTitle(a);
    }
    if (a === pg.current.link && a.navpopup && a.navpopup.isVisible()) {
      return;
    }
    pg.current.link = a;
    if (getValueOf("simplePopups") && !pg.option.popupStructure) {
      setDefault("popupStructure", "original");
    }
    const article = new Title().fromAnchor(a);
    pg.current.article = article;
    if (!a.navpopup) {
      a.navpopup = newNavpopup(a, article);
      pg.current.linksHash[a.href] = a.navpopup;
      pg.current.links.push(a);
    }
    if (a.navpopup.pending === null || a.navpopup.pending !== 0) {
      simplePopupContent(a, article);
    }
    a.navpopup.showSoonIfStable(a.navpopup.delay);
    clearInterval(pg.timer.checkPopupPosition);
    pg.timer.checkPopupPosition = setInterval(checkPopupPosition, 600);
    if (getValueOf("simplePopups") && getValueOf("popupPreviewButton") && !a.simpleNoMore) {
      const d = document.createElement("div");
      d.className = "popupPreviewButtonDiv";
      const s = document.createElement("span");
      d.append(s);
      s.className = "popupPreviewButton";
      s["on".concat(getValueOf("popupPreviewButtonEvent"))] = () => {
        a.simpleNoMore = true;
        d.style.display = "none";
        nonsimplePopupContent(a, article);
      };
      s.innerHTML = popupString("show preview");
      setPopupHTML(d, "popupPreview", a.navpopup.idNumber);
    }
    if (a.navpopup.pending !== 0) {
      nonsimplePopupContent(a, article);
    }
  };
  const simplePopupContent = (a, article) => {
    a.navpopup.hasPopupMenu = false;
    a.navpopup.setInnerHTML(popupHTML(a));
    fillEmptySpans({
      navpopup: a.navpopup
    });
    if (getValueOf("popupDraggable")) {
      let dragHandle = getValueOf("popupDragHandle") || null;
      if (dragHandle && dragHandle !== "all") {
        dragHandle += a.navpopup.idNumber;
      }
      setTimeout(() => {
        a.navpopup.makeDraggable(dragHandle);
      }, 150);
    }
    if (getValueOf("popupRedlinkRemoval") && a.className === "new") {
      setPopupHTML("<br>".concat(popupRedlinkHTML(article)), "popupRedlink", a.navpopup.idNumber);
    }
  };
  const debugData = (navpopup) => {
    if (getValueOf("popupDebugging") && navpopup.idNumber) {
      setPopupHTML("idNumber=".concat(navpopup.idNumber, ", pending=").concat(navpopup.pending), "popupError", navpopup.idNumber);
    }
  };
  const newNavpopup = (a, article) => {
    const navpopup = new Navpopup();
    navpopup.fuzz = 5;
    navpopup.delay = getValueOf("popupDelay") * 1e3;
    navpopup.idNumber = ++pg.idNumber;
    navpopup.parentAnchor = a;
    navpopup.parentPopup = a.popData && a.popData.owner;
    navpopup.article = article;
    registerHooks(navpopup);
    return navpopup;
  };
  const shouldShowNonSimple = (a) => {
    return !getValueOf("simplePopups") || a.simpleNoMore;
  };
  const shouldShow = (a, option) => {
    if (shouldShowNonSimple(a)) {
      return getValueOf(option);
    }
    return window[option] !== void 0 && window[option];
  };
  const nonsimplePopupContent = (a, article) => {
    let diff2;
    let history;
    const params = parseParams(a.href);
    const oldid = params.oldid === void 0 ? null : params.oldid;
    if (shouldShow(a, "popupPreviewDiffs")) {
      ({
        diff: diff2
      } = params);
    }
    if (shouldShow(a, "popupPreviewHistory")) {
      history = params.action === "history";
    }
    a.navpopup.pending = 0;
    const referenceElement = footnoteTarget(a);
    if (referenceElement) {
      footnotePreview(referenceElement, a.navpopup);
    } else if (diff2 || diff2 === 0) {
      loadDiff(article, oldid, diff2, a.navpopup);
    } else if (history) {
      loadAPIPreview("history", article, a.navpopup);
    } else if (shouldShowNonSimple(a) && pg.re.contribs.test(a.href)) {
      loadAPIPreview("contribs", article, a.navpopup);
    } else if (shouldShowNonSimple(a) && pg.re.backlinks.test(a.href)) {
      loadAPIPreview("backlinks", article, a.navpopup);
    } else if (
      // FIXME should be able to get all preview combinations with options
      article.namespaceId() === pg.nsImageId && (shouldShow(a, "imagePopupsForImages") || !anchorContainsImage(a))
    ) {
      loadAPIPreview("imagepagepreview", article, a.navpopup);
      loadImage(article, a.navpopup);
    } else {
      if (article.namespaceId() === pg.nsCategoryId && shouldShow(a, "popupCategoryMembers")) {
        loadAPIPreview("category", article, a.navpopup);
      } else if ((article.namespaceId() === pg.nsUserId || article.namespaceId() === pg.nsUsertalkId) && shouldShow(a, "popupUserInfo")) {
        loadAPIPreview("userinfo", article, a.navpopup);
      }
      if (shouldShowNonSimple(a)) {
        startArticlePreview(article, oldid, a.navpopup);
      }
    }
  };
  const pendingNavpopTask = (navpop) => {
    if (navpop && navpop.pending === null) {
      navpop.pending = 0;
    }
    ++navpop.pending;
    debugData(navpop);
  };
  const completedNavpopTask = (navpop) => {
    if (navpop && navpop.pending) {
      --navpop.pending;
    }
    debugData(navpop);
  };
  const startArticlePreview = (article, oldid, navpop) => {
    navpop.redir = 0;
    loadPreview(article, oldid, navpop);
  };
  const loadPreview = (article, oldid, navpop) => {
    if (!navpop.redir) {
      navpop.originalArticle = article;
    }
    article.oldid = oldid;
    loadAPIPreview("revision", article, navpop);
  };
  const loadPreviewFromRedir = (redirMatch, navpop) => {
    const target = new Title().fromWikiText(redirMatch[2]);
    if (navpop.article.anchor) {
      target.anchor = navpop.article.anchor;
    }
    navpop.redir++;
    navpop.redirTarget = target;
    const warnRedir = redirLink(target, navpop.article);
    setPopupHTML(warnRedir, "popupWarnRedir", navpop.idNumber);
    navpop.article = target;
    fillEmptySpans({
      redir: true,
      redirTarget: target,
      navpopup: navpop
    });
    return loadPreview(target, null, navpop);
  };
  const insertPreview = (download) => {
    if (!download.owner) {
      return;
    }
    const redirMatch = pg.re.redirect.exec(download.data);
    if (download.owner.redir === 0 && redirMatch) {
      loadPreviewFromRedir(redirMatch, download.owner);
      return;
    }
    if (download.owner.visible || !getValueOf("popupLazyPreviews")) {
      insertPreviewNow(download);
    } else {
      const id = download.owner.redir ? "PREVIEW_REDIR_HOOK" : "PREVIEW_HOOK";
      download.owner.addHook(() => {
        insertPreviewNow(download);
        return true;
      }, "unhide", "after", id);
    }
  };
  const insertPreviewNow = (download) => {
    if (!download.owner) {
      return;
    }
    const wikiText = download.data;
    const navpop = download.owner;
    const art = navpop.redirTarget || navpop.originalArticle;
    makeFixDabs(wikiText, navpop);
    if (getValueOf("popupSummaryData")) {
      getPageInfo(wikiText, download);
      setPopupTrailer(getPageInfo(wikiText, download), navpop.idNumber);
    }
    let imagePage = "";
    imagePage = art.namespaceId() === pg.nsImageId ? art.toString() : getValidImageFromWikiText(wikiText);
    if (imagePage) {
      loadImage(Title.fromWikiText(imagePage), navpop);
    }
    if (getValueOf("popupPreviews")) {
      insertArticlePreview(download, art, navpop);
    }
  };
  const insertArticlePreview = (download, art, navpop) => {
    if (download && typeof download.data === "string") {
      if (art.namespaceId() === pg.nsTemplateId && getValueOf("popupPreviewRawTemplates")) {
        const h = '<hr><span style="font-family: monospace;">'.concat(download.data.entify().split(String.raw(_templateObject || (_templateObject = _taggedTemplateLiteral(["\n"], ["\\n"])))).join(String.raw(_templateObject2 || (_templateObject2 = _taggedTemplateLiteral(["<br>\n"], ["<br>\\n"])))), "</span>");
        setPopupHTML(h, "popupPreview", navpop.idNumber);
      } else {
        const p = prepPreviewmaker(download.data, art, navpop);
        p.showPreview();
      }
    }
  };
  const prepPreviewmaker = (data, article, navpop) => {
    const d = anchorize(data, article.anchorString());
    const urlBase = joinPath([pg.wiki.articlebase, article.urlString()]);
    const p = new Previewmaker(d, urlBase, navpop);
    return p;
  };
  const anchorize = (d, anch) => {
    if (!anch) {
      return d;
    }
    const anchRe = new RegExp("(?:=+\\s*".concat(literalizeRegex(anch).replace(/[ _]/g, "[_ ]"), "\\s*=+|\\{\\{\\s*").concat(getValueOf("popupAnchorRegexp"), "\\s*(?:\\|[^|}]*)*?\\s*").concat(literalizeRegex(anch), "\\s*(?:\\|[^}]*)?}})"));
    const match = d.match(anchRe);
    if (match && match.length > 0 && match[0]) {
      return d.slice(Math.max(0, d.indexOf(match[0])));
    }
    const lines = d.split("\n");
    for (let i = 0; i < lines.length; ++i) {
      lines[i] = lines[i].replace(/\[{2}([^\]|]*?\|)?(.*?)]{2}/g, "$2").replace(/'''([^'])/g, "$1").replace(/''([^'])/g, "$1");
      if (anchRe.test(lines[i])) {
        return d.split("\n").slice(i).join("\n").replace(/^[^=]*/, "");
      }
    }
    return d;
  };
  const killPopup = function killPopup2() {
    removeModifierKeyListener(this);
    if (getValueOf("popupShortcutKeys")) {
      rmPopupShortcuts();
    }
    if (!pg) {
      return;
    }
    if (pg.current.link && pg.current.link.navpopup) {
      pg.current.link.navpopup.banish();
    }
    pg.current.link = null;
    abortAllDownloads();
    if (pg.timer.checkPopupPosition) {
      clearInterval(pg.timer.checkPopupPosition);
      pg.timer.checkPopupPosition = null;
    }
    return true;
  };
  class Drag {
    constructor() {
      this.startCondition = null;
      this.endHook = null;
    }
    /**
     * Gets an event in a cross-browser manner.
     *
     * @param {Event} e
     * @private
     */
    static fixE(e) {
      if (e === void 0) {
        e = window.event;
      }
      if (e.layerX === void 0) {
        e.layerX = e.offsetX;
      }
      if (e.layerY === void 0) {
        e.layerY = e.offsetY;
      }
      return e;
    }
    /**
     * Initialises the Drag instance by telling it which object you want to be draggable, and what
     * you want to drag it by.
     *
     * @param {DOMElement} o The "handle" by which <code>oRoot</code> is dragged.
     * @param {DOMElement} oRoot The object which moves when <code>o</code> is dragged, or <code>o</code> if omitted.
     */
    init(o, oRoot) {
      const self = this;
      this.obj = o;
      o.onmousedown = (e) => {
        self.start(e);
      };
      o.dragging = false;
      o.popups_draggable = true;
      o.hmode = true;
      o.vmode = true;
      o.root = oRoot || o;
      if (Number.isNaN(Number.parseInt(o.root.style.left, 10))) {
        o.root.style.left = "0px";
      }
      if (Number.isNaN(Number.parseInt(o.root.style.top, 10))) {
        o.root.style.top = "0px";
      }
      o.root.onthisStart = () => {
      };
      o.root.onthisEnd = () => {
      };
      o.root.onthis = () => {
      };
    }
    /**
     * Starts the drag.
     *
     * @private
     * @param {Event} e
     */
    start(e) {
      const o = this.obj;
      e = Drag.fixE(e);
      if (this.startCondition && !this.startCondition(e)) {
        return;
      }
      const y = Number.parseInt(o.vmode ? o.root.style.top : o.root.style.bottom, 10);
      const x = Number.parseInt(o.hmode ? o.root.style.left : o.root.style.right, 10);
      o.root.onthisStart(x, y);
      o.lastMouseX = e.clientX;
      o.lastMouseY = e.clientY;
      const self = this;
      o.onmousemoveDefault = document.onmousemove;
      o.dragging = true;
      document.onmousemove = (e2) => {
        self.drag(e2);
      };
      document.onmouseup = (e2) => {
        self.end(e2);
      };
      return false;
    }
    /**
     * Does the drag.
     *
     * @param {Event} e
     * @private
     */
    drag(e) {
      e = Drag.fixE(e);
      const o = this.obj;
      const ey = e.clientY;
      const ex = e.clientX;
      const y = Number.parseInt(o.vmode ? o.root.style.top : o.root.style.bottom, 10);
      const x = Number.parseInt(o.hmode ? o.root.style.left : o.root.style.right, 10);
      const nx = x + (ex - o.lastMouseX) * (o.hmode ? 1 : -1);
      const ny = y + (ey - o.lastMouseY) * (o.vmode ? 1 : -1);
      this.obj.root.style[o.hmode ? "left" : "right"] = "".concat(nx, "px");
      this.obj.root.style[o.vmode ? "top" : "bottom"] = "".concat(ny, "px");
      this.obj.lastMouseX = ex;
      this.obj.lastMouseY = ey;
      this.obj.root.onthis(nx, ny);
      return false;
    }
    /**
     * Ends the drag.
     *
     * @private
     */
    end() {
      document.onmousemove = this.obj.onmousemoveDefault;
      document.onmouseup = null;
      this.obj.dragging = false;
      if (this.endHook) {
        this.endHook(Number.parseInt(this.obj.root.style[this.obj.hmode ? "left" : "right"], 10), Number.parseInt(this.obj.root.style[this.obj.vmode ? "top" : "bottom"], 10));
      }
    }
  }
  pg.structures.original = {};
  pg.structures.original.popupLayout = () => {
    return ["popupError", "popupImage", "popupTopLinks", "popupTitle", "popupUserData", "popupData", "popupOtherLinks", "popupRedir", ["popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"], "popupMiscTools", ["popupRedlink"], "popupPrePreviewSep", "popupPreview", "popupSecondPreview", "popupPreviewMore", "popupPostPreview", "popupFixDab"];
  };
  pg.structures.original.popupRedirSpans = () => {
    return ["popupRedir", "popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"];
  };
  pg.structures.original.popupTitle = (x) => {
    log("defaultstructure.popupTitle");
    if (!getValueOf("popupNavLinks")) {
      return navlinkStringToHTML("<b><<mainlink>></b>", x.article, x.params);
    }
    return "";
  };
  pg.structures.original.popupTopLinks = (x) => {
    log("defaultstructure.popupTopLinks");
    if (getValueOf("popupNavLinks")) {
      return navLinksHTML(x.article, x.hint, x.params);
    }
    return "";
  };
  pg.structures.original.popupImage = (x) => {
    log("original.popupImage, x.article=".concat(x.article, ", x.navpop.idNumber=").concat(x.navpop.idNumber));
    return imageHTML(x.article, x.navpop.idNumber);
  };
  pg.structures.original.popupRedirTitle = pg.structures.original.popupTitle;
  pg.structures.original.popupRedirTopLinks = pg.structures.original.popupTopLinks;
  const copyStructure = (oldStructure, newStructure) => {
    pg.structures[newStructure] = {};
    for (const prop in pg.structures[oldStructure]) {
      if (!Object.hasOwn(pg.structures[oldStructure], prop)) {
        continue;
      }
      pg.structures[newStructure][prop] = pg.structures[oldStructure][prop];
    }
  };
  copyStructure("original", "nostalgia");
  pg.structures.nostalgia.popupTopLinks = (x) => {
    let str = "";
    str += "<b><<mainlink|shortcut= >></b>";
    str += "if(user){<br><<contribs|shortcut=c>>";
    str += "if(wikimedia){*<<count|shortcut=#>>}";
    str += "if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>}}";
    const editstr = "<<edit|shortcut=e>>";
    const editOldidStr = "if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{".concat(editstr, "}");
    const historystr = "<<history|shortcut=h>>";
    const watchstr = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
    str += "<br>if(talk){".concat(editOldidStr, "|<<new|shortcut=+>>*").concat(historystr, "*").concat(watchstr, "*<b><<article|shortcut=a>></b>|<<editArticle|edit>>}else{").concat(
      // not a talk page
      editOldidStr,
      "*"
    ).concat(historystr, "*").concat(watchstr, "*<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}");
    str += "<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>";
    str += "if(admin){<br>}else{*}<<move|shortcut=m>>";
    str += "if(admin){*<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d>>}";
    return navlinkStringToHTML(str, x.article, x.params);
  };
  pg.structures.nostalgia.popupRedirTopLinks = pg.structures.nostalgia.popupTopLinks;
  copyStructure("original", "fancy");
  pg.structures.fancy.popupTitle = (x) => {
    return navlinkStringToHTML("<font size=+0><<mainlink>></font>", x.article, x.params);
  };
  pg.structures.fancy.popupTopLinks = (x) => {
    const hist = "<<history|shortcut=h|hist>>|<<lastEdit|shortcut=/|last>>|<<editors|shortcut=E|eds>>";
    const watch = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
    const move = "<<move|shortcut=m|move>>";
    return navlinkStringToHTML("if(talk){<<edit|shortcut=e>>|<<new|shortcut=+|+>>*".concat(hist, "*<<article|shortcut=a>>|<<editArticle|edit>>*").concat(watch, "*").concat(move, "}else{<<edit|shortcut=e>>*").concat(hist, "*<<talk|shortcut=t|>>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>*").concat(watch, "*").concat(move, "}<br>"), x.article, x.params);
  };
  pg.structures.fancy.popupOtherLinks = (x) => {
    const admin = "<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d|del>>";
    let user = "<<contribs|shortcut=c>>if(wikimedia){|<<count|shortcut=#|#>>}";
    user += "if(ipuser){|<<arin>>}else{*<<email|shortcut=E|".concat(popupString("email"), ">>}if(admin){*<<block|shortcut=b>>}");
    const normal = "<<whatLinksHere|shortcut=l|links here>>*<<relatedChanges|shortcut=r|related>>";
    return navlinkStringToHTML("<br>if(user){".concat(user, "*}if(admin){").concat(admin, "if(user){<br>}else{*}}").concat(normal), x.article, x.params);
  };
  pg.structures.fancy.popupRedirTitle = pg.structures.fancy.popupTitle;
  pg.structures.fancy.popupRedirTopLinks = pg.structures.fancy.popupTopLinks;
  pg.structures.fancy.popupRedirOtherLinks = pg.structures.fancy.popupOtherLinks;
  copyStructure("fancy", "fancy2");
  pg.structures.fancy2.popupTopLinks = // hack out the <br> at the end and put one at the beginning
  (x) => {
    return "<br>".concat(pg.structures.fancy.popupTopLinks(x).replace(/<br>$/i, ""));
  };
  pg.structures.fancy2.popupLayout = () => {
    return ["popupError", "popupImage", "popupTitle", "popupUserData", "popupData", "popupTopLinks", "popupOtherLinks", "popupRedir", ["popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"], "popupMiscTools", ["popupRedlink"], "popupPrePreviewSep", "popupPreview", "popupSecondPreview", "popupPreviewMore", "popupPostPreview", "popupFixDab"];
  };
  copyStructure("original", "menus");
  pg.structures.menus.popupLayout = () => {
    return ["popupError", "popupImage", "popupTopLinks", "popupTitle", "popupOtherLinks", "popupRedir", ["popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"], "popupUserData", "popupData", "popupMiscTools", ["popupRedlink"], "popupPrePreviewSep", "popupPreview", "popupSecondPreview", "popupPreviewMore", "popupPostPreview", "popupFixDab"];
  };
  pg.structures.menus.popupTopLinks = (x, shorter) => {
    const s = [];
    const dropdiv = '<div class="popup_drop">';
    const enddiv = "</div>";
    let hist = "<<history|shortcut=h>>";
    if (!shorter) {
      hist = "<menurow>".concat(hist, "|<<historyfeed|rss>>|<<editors|shortcut=E>></menurow>");
    }
    const lastedit = "<<lastEdit|shortcut=/|show last edit>>";
    const thank = "if(diff){<<thank|send thanks>>}";
    const jsHistory = "<<lastContrib|last set of edits>><<sinceMe|changes since mine>>";
    const linkshere = "<<whatLinksHere|shortcut=l|what links here>>";
    const related = "<<relatedChanges|shortcut=r|related changes>>";
    const search = "<menurow><<search|shortcut=s>></menurow>";
    const watch = "<menurow><<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>></menurow>";
    const protect = "<menurow><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>></menurow>";
    const del = "<menurow><<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>></menurow>";
    const move = "<<move|shortcut=m|move page>>";
    const nullPurge = "<menurow><<nullEdit|shortcut=n|null edit>>|<<purge|shortcut=P>></menurow>";
    const viewOptions = "<menurow><<view|shortcut=v>>|<<render|shortcut=S>>|<<raw>></menurow>";
    const editRow = "if(oldid){<menurow><<edit|shortcut=e>>|<<editOld|shortcut=e|this&nbsp;revision>></menurow><menurow><<revert|shortcut=v>>|<<undo>></menurow>}else{<<edit|shortcut=e>>}";
    const markPatrolled = "if(rcid){<<markpatrolled|mark patrolled>>}";
    const newTopic = "if(talk){<<new|shortcut=+|new topic>>}";
    const protectDelete = "if(admin){".concat(protect).concat(del, "}");
    if (getValueOf("popupActionsMenu")) {
      s.push("<<mainlink>>*".concat(dropdiv).concat(menuTitle("actions")));
    } else {
      s.push("".concat(dropdiv, "<<mainlink>>"));
    }
    s.push("<menu>", editRow + markPatrolled + newTopic + hist + lastedit + thank);
    if (!shorter) {
      s.push(jsHistory);
    }
    s.push(move + linkshere + related);
    if (!shorter) {
      s.push(nullPurge + search);
    }
    if (!shorter) {
      s.push(viewOptions);
    }
    s.push("<hr>".concat(watch).concat(protectDelete), "<hr>if(talk){<<article|shortcut=a|view article>><<editArticle|edit article>>}else{<<talk|shortcut=t|talk page>><<editTalk|edit talk>><<newTalk|shortcut=+|new topic>>}</menu>".concat(enddiv));
    const email = "<<email|shortcut=E|email user>>";
    const contribs = "if(wikimedia){<menurow>}<<contribs|shortcut=c|contributions>>if(wikimedia){</menurow>}if(admin){<menurow><<deletedContribs>></menurow>}";
    s.push("if(user){*".concat(dropdiv).concat(menuTitle("user")), "<menu>", "<menurow><<userPage|shortcut=u|user&nbsp;page>>|<<userSpace|space>></menurow>", "<<userTalk|shortcut=t|user talk>><<editUserTalk|edit user talk>><<newUserTalk|shortcut=+|leave comment>>");
    if (shorter) {
      s.push("if(ipuser){}else{".concat(email, "}"));
    } else {
      s.push("if(ipuser){<<arin>>}else{".concat(email, "}"));
    }
    s.push("<hr>".concat(contribs, "<<userlog|shortcut=L|user log>>"), "if(wikimedia){<<count|shortcut=#|edit counter>>}", "if(admin){<menurow><<unblock|unblockShort>>|<<block|shortcut=b|block user>></menurow>}", "<<blocklog|shortcut=B|block log>>", "</menu>".concat(enddiv, "}"));
    if (getValueOf("popupSetupMenu") && !x.navpop.hasPopupMenu) {
      x.navpop.hasPopupMenu = true;
      s.push("*".concat(dropdiv).concat(menuTitle("popupsMenu"), "<menu>"), "<<togglePreviews|toggle previews>>", "<<purgePopups|reset>>", "<<disablePopups|disable>>", "</menu>".concat(enddiv));
    }
    return navlinkStringToHTML(s.join(""), x.article, x.params);
  };
  const menuTitle = (s) => {
    return '<a href="#" noPopup=1>'.concat(popupString(s), "</a>");
  };
  pg.structures.menus.popupRedirTitle = pg.structures.menus.popupTitle;
  pg.structures.menus.popupRedirTopLinks = pg.structures.menus.popupTopLinks;
  copyStructure("menus", "shortmenus");
  pg.structures.shortmenus.popupTopLinks = (x) => {
    return pg.structures.menus.popupTopLinks(x, true);
  };
  pg.structures.shortmenus.popupRedirTopLinks = pg.structures.shortmenus.popupTopLinks;
  pg.structures.lite = {};
  pg.structures.lite.popupLayout = () => {
    return ["popupTitle", "popupPreview"];
  };
  pg.structures.lite.popupTitle = (x) => {
    log("".concat(x.article, ": structures.lite.popupTitle"));
    return '<div><span class="popup_mainlink"><b>'.concat(x.article.toString(), "</b></span></div>");
  };
  const substitute = (data, cmdBody) => {
    const fromRe = new RegExp(cmdBody.from, cmdBody.flags);
    return data.replace(fromRe, cmdBody.to);
  };
  const execCmds = (data, cmdList) => {
    var _iterator = _createForOfIteratorHelper(cmdList), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        const element = _step.value;
        data = element.action(data, element);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return data;
  };
  const parseCmd = function parseCmd2(str) {
    if (str.length === 0) {
      return [];
    }
    let p = false;
    switch (str.charAt(0)) {
      case "s":
        p = parseSubstitute(str);
        break;
      default:
        return false;
    }
    if (p) {
      return [p, parseCmd2(p.remainder)];
    }
    return false;
  };
  const unEscape = (str, sep) => {
    return str.split("\\\\").join("\\").split("\\".concat(sep)).join(sep).split(String.raw(_templateObject3 || (_templateObject3 = _taggedTemplateLiteral(["\n"], ["\\n"])))).join("\n");
  };
  const parseSubstitute = (str) => {
    let from;
    let to;
    let flags;
    let tmp;
    if (str.length < 4) {
      return false;
    }
    const sep = str.charAt(1);
    str = str.slice(2);
    tmp = skipOver(str, sep);
    if (tmp) {
      from = tmp.segment;
      str = tmp.remainder;
    } else {
      return false;
    }
    tmp = skipOver(str, sep);
    if (tmp) {
      to = tmp.segment;
      str = tmp.remainder;
    } else {
      return false;
    }
    flags = "";
    if (str.length > 0) {
      tmp = skipOver(str, ";") || skipToEnd(str, ";");
      if (tmp) {
        flags = tmp.segment;
        str = tmp.remainder;
      }
    }
    return {
      action: substitute,
      from,
      to,
      flags,
      remainder: str
    };
  };
  const skipOver = (str, sep) => {
    const endSegment = findNext(str, sep);
    if (endSegment < 0) {
      return false;
    }
    const segment = unEscape(str.slice(0, Math.max(0, endSegment)), sep);
    return {
      segment,
      remainder: str.slice(Math.max(0, endSegment + 1))
    };
  };
  const skipToEnd = (str, _sep) => {
    return {
      segment: str,
      remainder: ""
    };
  };
  const findNext = (str, ch) => {
    for (let i = 0; i < str.length; ++i) {
      if (str.charAt(i) === "\\") {
        i += 2;
      }
      if (str.charAt(i) === ch) {
        return i;
      }
    }
    return -1;
  };
  const setCheckbox = (param, box) => {
    const val = mw.util.getParamValue(param);
    if (val) {
      switch (val) {
        case "1":
        case "yes":
        case "true":
          box.checked = true;
          break;
        case "0":
        case "no":
        case "false":
          box.checked = false;
      }
    }
  };
  const autoEdit = function autoEdit4() {
    setupPopups(() => {
      if (mw.util.getParamValue("autoimpl") !== popupString("autoedit_version")) {
        return false;
      }
      if (mw.util.getParamValue("autowatchlist") && mw.util.getParamValue("actoken") === autoClickToken()) {
        pg.fn.modifyWatchlist(mw.util.getParamValue("title"), mw.util.getParamValue("action"));
      }
      if (!document.editform) {
        return false;
      }
      if (autoEdit4.alreadyRan) {
        return false;
      }
      autoEdit4.alreadyRan = true;
      const cmdString = mw.util.getParamValue("autoedit");
      if (cmdString) {
        try {
          const editbox = document.editform.wpTextbox1;
          const cmdList = parseCmd(cmdString);
          const input = editbox.value;
          const output = execCmds(input, cmdList);
          editbox.value = output;
        } catch {
          return;
        }
      }
      setCheckbox("autominor", document.editform.wpMinoredit);
      setCheckbox("autowatch", document.editform.wpWatchthis);
      const rvid = mw.util.getParamValue("autorv");
      if (rvid) {
        const url = "".concat(pg.wiki.apiwikibase, "?action=query&format=json&formatversion=2&prop=revisions&revids=").concat(rvid);
        startDownload(url, null, autoEdit2);
      } else {
        autoEdit2();
      }
    });
  };
  const autoEdit2 = (d) => {
    let summary = mw.util.getParamValue("autosummary");
    let summaryprompt = mw.util.getParamValue("autosummaryprompt");
    let summarynotice = "";
    if (d && d.data && mw.util.getParamValue("autorv")) {
      const s = getRvSummary(summary, d.data);
      if (s === false) {
        summaryprompt = true;
        summarynotice = popupString("Failed to get revision information, please edit manually.\n\n");
        summary = simplePrintf(summary, [mw.util.getParamValue("autorv"), "(unknown)", "(unknown)"]);
      } else {
        summary = s;
      }
    }
    if (summaryprompt) {
      const txt = summarynotice + popupString("Enter a non-empty edit summary or press cancel to abort");
      const response = prompt(txt, summary);
      if (response) {
        summary = response;
      } else {
        return;
      }
    }
    if (summary) {
      document.editform.wpSummary.value = summary;
    }
    setTimeout(autoEdit3, 100);
  };
  const autoClickToken = () => {
    return mw.user.sessionId();
  };
  const autoEdit3 = () => {
    if (mw.util.getParamValue("actoken") !== autoClickToken()) {
      return;
    }
    const btn = mw.util.getParamValue("autoclick");
    if (btn) {
      if (document.editform && document.editform[btn]) {
        const button = document.editform[btn];
        const msg = tprintf("The %s button has been automatically clicked. Please wait for the next page to load.", [button.value]);
        bannerMessage(msg);
        document.title = "(".concat(document.title, ")");
        button.click();
      } else {
        void mw.notify(tprintf("Could not find button %s. Please check the settings in your javascript file.", [btn]), {
          tag: "popups",
          type: "error"
        });
      }
    }
  };
  const bannerMessage = (s) => {
    const headings = document.querySelectorAll("h1");
    if (headings) {
      const div = document.createElement("div");
      div.innerHTML = "<font size=+1><b>".concat(pg.escapeQuotesHTML(s), "</b></font>");
      headings[0].parentNode.insertBefore(div, headings[0]);
    }
  };
  const getRvSummary = (template, json) => {
    try {
      const o = getJsObj(json);
      const [edit] = anyChild(o.query.pages).revisions;
      const timestamp = edit.timestamp.split(/[A-Z]/g).join(" ").replace(/^ *| *$/g, "");
      return simplePrintf(template, [edit.revid, timestamp, edit.userhidden ? "(hidden)" : edit.user]);
    } catch {
      return false;
    }
  };
  class Downloader {
    constructor(url) {
      if (typeof XMLHttpRequest !== "undefined") {
        this.http = new XMLHttpRequest();
      }
      this.url = url;
      this.id = null;
      this.lastModified = null;
      this.callbackFunction = null;
      this.onFailure = null;
      this.aborted = false;
      this.method = "GET";
      this.async = true;
    }
    /**
     * Submits the http request.
     *
     * @param {*} x
     */
    send(x) {
      if (!this.http) {
        return null;
      }
      return this.http.send(x);
    }
    /* Aborts the download, setting the <code>aborted</code> field to true. */
    abort() {
      if (!this.http) {
        return null;
      }
      this.aborted = true;
      return this.http.abort();
    }
    /** Returns the downloaded data. */
    getData() {
      if (!this.http) {
        return null;
      }
      return this.http.responseText;
    }
    /** Prepares the download. */
    setTarget() {
      if (!this.http) {
        return null;
      }
      this.http.open(this.method, this.url, this.async);
      this.http.setRequestHeader("Api-User-Agent", pg.api.userAgent);
    }
    /** Gets the state of the download. */
    getReadyState() {
      if (!this.http) {
        return null;
      }
      return this.http.readyState;
    }
    /**
     * Starts the download.
     * Note that setTarget {@source Downloader#setTarget} must be run first
     */
    start() {
      if (!this.http) {
        return;
      }
      const self = this;
      pg.misc.downloadsInProgress[this.id] = self;
      this.http.send(null);
    }
    /**
     * Gets the 'Last-Modified' date from the download headers.
     * Should be run after the download completes.
     * Returns <code>null</code> on failure.
     *
     * @return {Date}
     */
    getLastModifiedDate() {
      if (!this.http) {
        return null;
      }
      let lastmod;
      try {
        lastmod = this.http.getResponseHeader("Last-Modified");
      } catch {
      }
      if (lastmod) {
        return new Date(lastmod);
      }
      return null;
    }
    /**
     * Sets the callback function.
     *
     * @param {Function} f callback function, called as <code>f(this)</code> on success
     */
    setCallback(f) {
      if (!this.http) {
        return;
      }
      this.http.onreadystatechange = f;
    }
    getStatus() {
      if (!this.http) {
        return null;
      }
      return this.http.status;
    }
  }
  new Downloader();
  pg.misc.downloadsInProgress = {};
  const newDownload = function newDownload2(url, id, callback, onfailure) {
    const d = new Downloader(url);
    if (!d.http) {
      return "ohdear";
    }
    d.id = id;
    d.setTarget();
    onfailure || (onfailure = 2);
    const f = function() {
      if (d.getReadyState() === 4) {
        delete pg.misc.downloadsInProgress[this.id];
        try {
          if (d.getStatus() === 200) {
            d.data = d.getData();
            d.lastModified = d.getLastModifiedDate();
            callback(d);
          } else if (typeof onfailure === "number") {
            if (onfailure > 0) {
              newDownload2(url, id, callback, onfailure - 1);
            }
          } else if (typeof onfailure === "function") {
            onfailure(d, url, id, callback);
          }
        } catch {
        }
      }
    };
    d.setCallback(f);
    return d;
  };
  const fakeDownload = (url, id, callback, data, lastModified, owner) => {
    const d = newDownload(url, callback);
    d.owner = owner;
    d.id = id;
    d.data = data;
    d.lastModified = lastModified;
    return callback(d);
  };
  const startDownload = (url, id, callback) => {
    const d = newDownload(url, id, callback);
    if (typeof d === "string") {
      return d;
    }
    d.start();
    return d;
  };
  const abortAllDownloads = () => {
    for (const x in pg.misc.downloadsInProgress) {
      if (!Object.hasOwn(pg.misc.downloadsInProgress, x)) {
        continue;
      }
      try {
        pg.misc.downloadsInProgress[x].aborted = true;
        pg.misc.downloadsInProgress[x].abort();
        delete pg.misc.downloadsInProgress[x];
      } catch {
      }
    }
  };
  const Insta = {};
  const setupLivePreview = () => {
    var _Insta$conf$user;
    let _b;
    Insta.conf = {
      baseUrl: "",
      user: {},
      wiki: {
        lang: pg.wiki.lang,
        interwiki: pg.wiki.interwiki,
        default_thumb_width: 180
      },
      paths: {
        articles: "".concat(pg.wiki.articlePath, "/"),
        // Only used for Insta previews with images. (not in popups)
        math: "/math/",
        images: "https://image.furrywiki.org.cn/",
        // 兽人百科中文站图片路径，或使用 mw.config.get('wgServer') + '/images/'
        images_fallback: "//commons.wikimedia.org/wiki/"
        // 回退到维基共享资源
      },
      locale: {
        user: mw.config.get("wgFormattedNamespaces")[pg.nsUserId],
        image: mw.config.get("wgFormattedNamespaces")[pg.nsImageId],
        category: mw.config.get("wgFormattedNamespaces")[pg.nsCategoryId],
        // shouldn't be used in popup previews, i think
        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      }
    };
    (_Insta$conf$user = Insta.conf.user).name || (_Insta$conf$user.name = "FurryWiki contributors");
    Insta.conf.user.signature = "[[".concat(Insta.conf.locale.user, ":").concat(Insta.conf.user.name, "|").concat(Insta.conf.user.name, "]]");
    Insta.BLOCK_IMAGE = new RegExp("^\\[\\[(?:File|Image|".concat(Insta.conf.locale.image, "):.*?\\|.*?(?:frame|thumbnail|thumb|none|right|left|center)"), "i");
  };
  Insta.dump = function(from, to) {
    if (typeof from === "string") {
      from = document.querySelector("#".concat(from));
    }
    if (typeof to === "string") {
      to = document.querySelector("#".concat(to));
    }
    to.innerHTML = this.convert(from.value);
  };
  Insta.convert = (wiki) => {
    const ll = typeof wiki === "string" ? wiki.replace(/\r/g, "").split(/\n/) : wiki;
    let o = "";
    let p = 0;
    let r;
    const remain = () => {
      return ll.length;
    };
    const sh = () => {
      return ll.shift();
    };
    const ps = (s) => {
      o += s;
    };
    const f = function f2(...args) {
      let i = 1;
      const a = args;
      let [f3] = a;
      let o2 = "";
      let c;
      let p2;
      for (; i < a.length; i++) {
        if ((p2 = f3.indexOf("?")) + 1) {
          c = f3.charAt(p2 + 1) === "?" ? 1 : 0;
          i -= c;
          o2 += f3.slice(0, Math.max(0, p2)) + (c ? "?" : a[i]);
          f3 = f3.slice(p2 + 1 + c);
        } else {
          break;
        }
      }
      return o2 + f3;
    };
    const html_entities = (s) => {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    };
    const htmlescape_text = (s) => {
      return s.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/:/g, "&#58;").replace(/\[/g, "&#91;").replace(/]/g, "&#93;");
    };
    const htmlescape_attr = (s) => {
      return htmlescape_text(s).replace(/'/g, "&#39;").replace(/"/g, "&quot;");
    };
    const str_imatch = (a, b) => {
      let i;
      let l;
      for (i = 0, l = Math.min(a.length, b.length); i < l; i++) {
        if (a.charAt(i) !== b.charAt(i)) {
          break;
        }
      }
      return i;
    };
    const compareLineStringOrReg = (c) => {
      return typeof c === "string" ? ll[0] && ll[0].slice(0, c.length) === c : r = ll[0] && ll[0].match(c);
    };
    const compareLineString = (c) => {
      return ll[0] === c;
    };
    const charAtPoint = (p2) => {
      return ll[0].charAt(p2);
    };
    const endl = (s) => {
      ps(s);
      sh();
    };
    const parse_list = () => {
      let prev = "";
      while (remain() && compareLineStringOrReg(/^([#*:;]+)(.*)$/)) {
        const l_match = r;
        sh();
        const ipos = str_imatch(prev, l_match[1]);
        for (let prevPos = prev.length - 1; prevPos >= ipos; prevPos--) {
          const pi = prev.charAt(prevPos);
          if (pi === "*") {
            ps("</ul>");
          } else if (pi === "#") {
            ps("</ol>");
          } else if (["", "*", "#"].indexOf(l_match[1].charAt(prevPos))) {
            ps("</dl>");
          }
        }
        for (let matchPos = ipos; matchPos < l_match[1].length; matchPos++) {
          const li = l_match[1].charAt(matchPos);
          if (li === "*") {
            ps("<ul>");
          } else if (li === "#") {
            ps("<ol>");
          } else if (["", "*", "#"].indexOf(prev.charAt(matchPos))) {
            ps("<dl>");
          }
        }
        switch (l_match[1].at(-1)) {
          case "*":
          case "#":
            ps("<li>".concat(parse_inline_nowiki(l_match[2])));
            break;
          case ";": {
            ps("<dt>");
            const dt_match = l_match[2].match(/(.*?)(:.*?)$/);
            if (dt_match) {
              ps(parse_inline_nowiki(dt_match[1]));
              ll.unshift(dt_match[2]);
            } else {
              ps(parse_inline_nowiki(l_match[2]));
            }
            break;
          }
          case ":":
            ps("<dd>".concat(parse_inline_nowiki(l_match[2])));
        }
        [, prev] = l_match;
      }
      for (let i = prev.length - 1; i >= 0; i--) {
        ps(f("</?>", prev.charAt(i) === "*" ? "ul" : prev.charAt(i) === "#" ? "ol" : "dl"));
      }
    };
    const parse_table = () => {
      endl(f("<table>", compareLineStringOrReg(/^{\|( .*)$/) ? r[1] : ""));
      for (; remain(); ) {
        if (compareLineStringOrReg("|")) {
          switch (charAtPoint(1)) {
            case "}":
              endl("</table>");
              return;
            case "-":
              endl(f("<tr>", compareLineStringOrReg(/\|-*(.*)/)[1]));
              break;
            default:
              parse_table_data();
          }
        } else if (compareLineStringOrReg("!")) {
          parse_table_data();
        } else {
          sh();
        }
      }
    };
    const parse_table_data = () => {
      let td_line;
      let match_i;
      const td_match = sh().match(/^(\|\+|\||!)((?:([^[|]*?)\|(?!\|))?(.*))$/);
      if (td_match[1] === "|+") {
        ps("<caption");
      } else {
        ps("<t".concat(td_match[1] === "|" ? "d" : "h"));
      }
      if (td_match[3]) {
        match_i = 4;
      } else {
        match_i = 2;
      }
      ps(">");
      if (td_match[1] === "|+") {
        ps(parse_inline_nowiki(td_match[match_i]));
      } else {
        td_line = td_match[match_i].split(td_match[1] === "|" ? "||" : /\|\||!!/);
        ps(parse_inline_nowiki(td_line.shift()));
        while (td_line.length > 0) {
          ll.unshift(td_match[1] + td_line.pop());
        }
      }
      let tc = 0;
      const td = [];
      while (remain()) {
        td.push(sh());
        if (compareLineStringOrReg("|")) {
          if (!tc) {
            break;
          } else if (charAtPoint(1) === "}") {
            tc--;
          }
        } else if (!tc && compareLineStringOrReg("!")) {
          break;
        } else if (compareLineStringOrReg("{|")) {
          tc++;
        }
      }
      if (td.length > 0) {
        ps(Insta.convert(td));
      }
    };
    const parse_pre = () => {
      ps("<pre>");
      do {
        endl("".concat(parse_inline_nowiki(ll[0].slice(1)), "\n"));
      } while (remain() && compareLineStringOrReg(" "));
      ps("</pre>");
    };
    const parse_block_image = () => {
      ps(parse_image(sh()));
    };
    const parse_image = (str) => {
      let tag = str.substring(str.indexOf(":") + 1, str.length - 2);
      let width;
      let attr = [];
      let filename;
      let caption = "";
      let thumb = 0;
      let frame = 0;
      let center = 0;
      let align = "";
      if (/\|/.test(tag)) {
        let nesting = 0;
        let last_attr;
        for (let i = tag.length - 1; i > 0; i--) {
          if (tag.charAt(i) === "|" && !nesting) {
            last_attr = tag.slice(i + 1);
            tag = tag.slice(0, Math.max(0, i));
            break;
          } else {
            switch (tag.slice(i - 1, i - 1 + 2)) {
              case "]]":
                nesting++;
                i--;
                break;
              case "[[":
                nesting--;
                i--;
            }
          }
        }
        attr = tag.split(/\s*\|\s*/);
        attr.push(last_attr);
        filename = attr.shift();
        let w_match;
        for (; attr.length > 0; attr.shift()) {
          w_match = attr[0].match(/^(\d*)(?:[px]*\d*)?px$/);
          if (w_match) {
            [, width] = w_match;
          } else {
            switch (attr[0]) {
              case "thumb":
              case "thumbnail":
                thumb = true;
                frame = true;
                break;
              case "frame":
                frame = true;
                break;
              case "none":
              case "right":
              case "left":
                center = false;
                [align] = attr;
                break;
              case "center":
                center = true;
                align = "none";
                break;
              default:
                if (attr.length === 1) {
                  [caption] = attr;
                }
            }
          }
        }
      } else {
        filename = tag;
      }
      return "";
    };
    const parse_inline_nowiki = (str) => {
      let start;
      let lastend = 0;
      let substart = 0;
      let nestlev = 0;
      let open;
      let close;
      let subloop;
      let html = "";
      while ((start = str.indexOf("<no".concat("wiki", ">"), substart)) !== -1) {
        html += parse_inline_wiki(str.substring(lastend, start));
        start += 8;
        substart = start;
        subloop = true;
        do {
          open = str.indexOf("<no".concat("wiki", ">"), substart);
          close = str.indexOf("</no".concat("wiki", ">"), substart);
          if (close <= open || open === -1) {
            if (close === -1) {
              return html + html_entities(str.slice(start));
            }
            substart = close + 9;
            if (nestlev) {
              nestlev--;
            } else {
              lastend = substart;
              html += html_entities(str.substring(start, lastend - 9));
              subloop = false;
            }
          } else {
            substart = open + 8;
            nestlev++;
          }
        } while (subloop);
      }
      return html + parse_inline_wiki(str.slice(lastend));
    };
    const parse_inline_images = (str) => {
      let start;
      let substart = 0;
      let nestlev = 0;
      let loop;
      let close;
      let open;
      let wiki2;
      let html;
      while ((start = str.indexOf("[[", substart)) !== -1) {
        if (new RegExp("^(Image|File|".concat(Insta.conf.locale.image, "):"), "i").test(str.slice(start + 2))) {
          loop = true;
          substart = start;
          do {
            substart += 2;
            close = str.indexOf("]]", substart);
            open = str.indexOf("[[", substart);
            if (close <= open || open === -1) {
              if (close === -1) {
                return str;
              }
              substart = close;
              if (nestlev) {
                nestlev--;
              } else {
                wiki2 = str.substring(start, close + 2);
                html = parse_image(wiki2);
                str = str.replace(wiki2, html);
                substart = start + html.length;
                loop = false;
              }
            } else {
              substart = open;
              nestlev++;
            }
          } while (loop);
        } else {
          break;
        }
      }
      return str;
    };
    const parse_inline_formatting = (str) => {
      let em;
      let st;
      let i;
      let li;
      let o2 = "";
      while ((i = str.indexOf("''", li)) + 1) {
        o2 += str.substring(li, i);
        li = i + 2;
        if (str.charAt(i + 2) === "'") {
          li++;
          st = !st;
          o2 += st ? "<strong>" : "</strong>";
        } else {
          em = !em;
          o2 += em ? "<em>" : "</em>";
        }
      }
      return o2 + str.slice(li);
    };
    const parse_inline_wiki = (str) => {
      str = parse_inline_images(str);
      str = parse_inline_formatting(str);
      str = str.replace(/<math>(.*?)<\/math>/gi, "");
      let date = /* @__PURE__ */ new Date();
      let minutes = date.getUTCMinutes();
      if (minutes < 10) {
        minutes = "0".concat(minutes);
      }
      date = f("?:?, ? ? ? (UTC)", date.getUTCHours(), minutes, date.getUTCDate(), Insta.conf.locale.months[date.getUTCMonth()], date.getUTCFullYear());
      return str.replace(/~{5}(?!~)/g, date).replace(/~{4}(?!~)/g, "".concat(Insta.conf.user.name, " ").concat(date)).replace(/~{3}(?!~)/g, Insta.conf.user.name).replace(new RegExp("\\[\\[:((?:".concat(Insta.conf.locale.category, "|Image|File|").concat(Insta.conf.locale.image, "|").concat(Insta.conf.wiki.interwiki, "):[^|]*?)\\]\\](\\w*)"), "gi"), (_$0, $1, $2) => {
        return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($1) + htmlescape_text($2));
      }).replace(new RegExp("\\[\\[(?:".concat(Insta.conf.locale.category, "|").concat(Insta.conf.wiki.interwiki, "):.*?\\]\\]"), "gi"), "").replace(new RegExp("\\[\\[:((?:".concat(Insta.conf.locale.category, "|Image|File|").concat(Insta.conf.locale.image, "|").concat(Insta.conf.wiki.interwiki, "):.*?)\\|([^\\]]+?)\\]\\](\\w*)"), "gi"), (_$0, $1, $2, $3) => {
        return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($2) + htmlescape_text($3));
      }).replace(/\[\[(\/[^|]*?)]]/g, (_$0, $1) => {
        return f("<a href='?'>?</a>", Insta.conf.baseUrl + htmlescape_attr($1), htmlescape_text($1));
      }).replace(/\[\[(\/.*?)\|(.+?)]]/g, (_$0, $1, $2) => {
        return f("<a href='?'>?</a>", Insta.conf.baseUrl + htmlescape_attr($1), htmlescape_text($2));
      }).replace(/\[\[([^[|]*?)]](\w*)/g, (_$0, $1, $2) => {
        return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($1) + htmlescape_text($2));
      }).replace(/\[\[([^[]*?)\|([^\]]+?)]](\w*)/g, (_$0, $1, $2, $3) => {
        return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($2) + htmlescape_text($3));
      }).replace(/\[\[([^\]]*?:)?(.*?)( *\(.*?\))?\|]]/g, (_$0, $1, $2, $3) => {
        return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1) + htmlescape_attr($2) + htmlescape_attr($3), htmlescape_text($2));
      }).replace(/\[(https?|news|ftp|mailto|gopher|irc):(\/*)([^\]]*?) (.*?)]/g, (_$0, $1, $2, $3, $4) => {
        return f("<a class='external' href='?:?'>?</a>", htmlescape_attr($1), htmlescape_attr($2) + htmlescape_attr($3), htmlescape_text($4));
      }).replace(/\[http:\/\/(.*?)]/g, (_$0, $1) => {
        return f("<a class='external' href='http://?'>[#]</a>", htmlescape_attr($1));
      }).replace(/\[(news|ftp|mailto|gopher|irc):(\/*)(.*?)]/g, (_$0, $1, $2, $3) => {
        return f("<a class='external' href='?:?'>?:?</a>", htmlescape_attr($1), htmlescape_attr($2) + htmlescape_attr($3), htmlescape_text($1), htmlescape_text($2) + htmlescape_text($3));
      }).replace(/(^| )(https?|news|ftp|mailto|gopher|irc):(\/*)([^ $]*[^ !$,.:;?])/g, (_$0, $1, $2, $3, $4) => {
        return f("?<a class='external' href='?:?'>?:?</a>", htmlescape_text($1), htmlescape_attr($2), htmlescape_attr($3) + htmlescape_attr($4), htmlescape_text($2), htmlescape_text($3) + htmlescape_text($4));
      }).replace("__NOTOC__", "").replace("__NOINDEX__", "").replace("__INDEX__", "").replace("__NOEDITSECTION__", "");
    };
    for (; remain(); ) {
      if (compareLineStringOrReg(/^(={1,6})(.*)\1(.*)$/)) {
        p = 0;
        endl(f("<h?>?</h?>?", r[1].length, parse_inline_nowiki(r[2]), r[1].length, r[3]));
      } else if (compareLineStringOrReg(/^[#*:;]/)) {
        p = 0;
        parse_list();
      } else if (compareLineStringOrReg(" ")) {
        p = 0;
        parse_pre();
      } else if (compareLineStringOrReg("{|")) {
        p = 0;
        parse_table();
      } else if (compareLineStringOrReg(/^----+$/)) {
        p = 0;
        endl("<hr>");
      } else if (compareLineStringOrReg(Insta.BLOCK_IMAGE)) {
        p = 0;
        parse_block_image();
      } else {
        if (compareLineString("")) {
          p = remain() > 1 && ll[1] === "";
          if (p) {
            endl("<p><br>");
          }
        } else {
          if (!p) {
            ps("<p>");
            p = 1;
          }
          ps("".concat(parse_inline_nowiki(ll[0]), " "));
        }
        sh();
      }
    }
    return o;
  };
  const wiki2html = (txt, baseurl) => {
    Insta.conf.baseUrl = baseurl;
    return Insta.convert(txt);
  };
  const popupFilterPageSize = (data) => {
    return formatBytes(data.length);
  };
  const popupFilterCountLinks = (data) => {
    const num = countLinks(data);
    return "".concat(String(num), "&nbsp;").concat(num === 1 ? popupString("wikiLink") : popupString("wikiLinks"));
  };
  const popupFilterCountImages = (data) => {
    const num = countImages(data);
    return "".concat(String(num), "&nbsp;").concat(num === 1 ? popupString("image") : popupString("images"));
  };
  const popupFilterCountCategories = (data) => {
    const num = countCategories(data);
    return "".concat(String(num), "&nbsp;").concat(num === 1 ? popupString("category") : popupString("categories"));
  };
  const popupFilterLastModified = (_data, download) => {
    const lastmod = download.lastModified;
    const now = /* @__PURE__ */ new Date();
    const age = now - lastmod;
    if (lastmod && getValueOf("popupLastModified")) {
      return tprintf("%s old", [formatAge(age)]).replace(/ /g, "&nbsp;");
    }
    return "";
  };
  const formatAge = (age) => {
    let a = 0 + age;
    const aa = a;
    const seclen = 1e3;
    const minlen = 60 * seclen;
    const hourlen = 60 * minlen;
    const daylen = 24 * hourlen;
    const weeklen = 7 * daylen;
    const numweeks = (a - a % weeklen) / weeklen;
    a -= numweeks * weeklen;
    const sweeks = addunit(numweeks, "week");
    const numdays = (a - a % daylen) / daylen;
    a -= numdays * daylen;
    const sdays = addunit(numdays, "day");
    const numhours = (a - a % hourlen) / hourlen;
    a -= numhours * hourlen;
    const shours = addunit(numhours, "hour");
    const nummins = (a - a % minlen) / minlen;
    a -= nummins * minlen;
    const smins = addunit(nummins, "minute");
    const numsecs = (a - a % seclen) / seclen;
    a -= numsecs * seclen;
    const ssecs = addunit(numsecs, "second");
    if (aa > 4 * weeklen) {
      return sweeks;
    }
    if (aa > weeklen) {
      return "".concat(sweeks, " ").concat(sdays);
    }
    if (aa > daylen) {
      return "".concat(sdays, " ").concat(shours);
    }
    if (aa > 6 * hourlen) {
      return shours;
    }
    if (aa > hourlen) {
      return "".concat(shours, " ").concat(smins);
    }
    if (aa > 10 * minlen) {
      return smins;
    }
    if (aa > minlen) {
      return "".concat(smins, " ").concat(ssecs);
    }
    return ssecs;
  };
  const addunit = (num, str) => {
    return "".concat(num, " ").concat(num === 1 ? popupString(str) : popupString("".concat(str, "s")));
  };
  const runPopupFilters = (list, data, download) => {
    const ret = [];
    var _iterator2 = _createForOfIteratorHelper(list), _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        const element = _step2.value;
        if (element && typeof element === "function") {
          const s = element(data, download, download.owner.article);
          if (s) {
            ret.push(s);
          }
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    return ret;
  };
  const getPageInfo = (data, download) => {
    if (!data || data.length === 0) {
      return popupString("Empty page");
    }
    const popupFilters = getValueOf("popupFilters") || [];
    const extraPopupFilters = getValueOf("extraPopupFilters") || [];
    const pageInfoArray = runPopupFilters([...popupFilters, ...extraPopupFilters], data, download);
    let pageInfo = pageInfoArray.join(", ");
    if (pageInfo !== "") {
      pageInfo = upcaseFirst(pageInfo);
    }
    return pageInfo;
  };
  const countLinks = (wikiText) => {
    return wikiText.split("[[").length - 1;
  };
  const countImages = (wikiText) => {
    return (wikiText.split(pg.re.image).length - 1) / (pg.re.imageBracketCount + 1);
  };
  const countCategories = (wikiText) => {
    return (wikiText.split(pg.re.category).length - 1) / (pg.re.categoryBracketCount + 1);
  };
  const popupFilterStubDetect = (data, _download, article) => {
    const counts = stubCount(data, article);
    if (counts.real) {
      return popupString("stub");
    }
    if (counts.sect) {
      return popupString("section stub");
    }
    return "";
  };
  const popupFilterDisambigDetect = (data, _download, article) => {
    if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
      return "";
    }
    return isDisambig(data, article) ? popupString("disambig") : "";
  };
  const formatBytes = (num) => {
    return num > 949 ? Math.round(num / 100) / 10 + popupString("kB") : "".concat(num, "&nbsp;").concat(popupString("bytes"));
  };
  const Stringwrapper = function Stringwrapper2() {
    this.indexOf = function(x) {
      return this.toString().indexOf(x);
    };
    this.toString = function() {
      return this.value;
    };
    this.split = function(x) {
      return this.toString().split(x);
    };
    this.substring = function(x, y) {
      if (y === void 0) {
        return this.toString().slice(Math.max(0, x));
      }
      return this.toString().substring(x, y);
    };
    this.split = function(x) {
      return this.toString().split(x);
    };
    this.replace = function(x, y) {
      return this.toString().replace(x, y);
    };
  };
  class Title extends Stringwrapper {
    constructor(val) {
      super();
      this.value = null;
      this.anchor = "";
      this.setUtf(val);
    }
    /**
     * Returns the canonical representation of the article title, optionally without anchor.
     *
     * @param {boolean} omitAnchor
     * @fixme Decide specs for anchor
     * @return String The article title and the anchor.
     */
    toString(omitAnchor) {
      return this.value + (!omitAnchor && this.anchor ? "#".concat(this.anchorString()) : "");
    }
    anchorString() {
      if (!this.anchor) {
        return "";
      }
      const split = this.anchor.split(/((?:\.[\dA-F]{2})+)/);
      const len = split.length;
      let value;
      for (let j = 1; j < len; j += 2) {
        value = split[j].split(".").join("%");
        try {
          value = decodeURIComponent(value);
        } catch {
        }
        split[j] = value.split("_").join(" ");
      }
      return split.join("");
    }
    urlAnchor() {
      const split = this.anchor.split("/((?:[%][0-9A-F]{2})+)/");
      const len = split.length;
      for (let j = 1; j < len; j += 2) {
        split[j] = split[j].split("%").join(".");
      }
      return split.join("");
    }
    anchorFromUtf(str) {
      this.anchor = encodeURIComponent(str.split(" ").join("_")).split("%3A").join(":").split("'").join("%27").split("%").join(".");
    }
    fromURL(h) {
      if (typeof h !== "string") {
        this.value = null;
        return this;
      }
      const splitted = h.split("?");
      splitted[0] = splitted[0].split("&").join("%26");
      h = splitted.join("?");
      const contribs = pg.re.contribs.exec(h);
      if (contribs) {
        if (contribs[1] === "title=") {
          contribs[3] = contribs[3].split("+").join(" ");
        }
        const u = new Title(contribs[3]);
        this.setUtf(Title.decodeNasties("".concat(mw.config.get("wgFormattedNamespaces")[pg.nsUserId], ":").concat(u.stripNamespace())));
        return this;
      }
      const email = pg.re.email.exec(h);
      if (email) {
        this.setUtf(Title.decodeNasties("".concat(mw.config.get("wgFormattedNamespaces")[pg.nsUserId], ":").concat(new Title(email[3]).stripNamespace())));
        return this;
      }
      const backlinks = pg.re.backlinks.exec(h);
      if (backlinks) {
        this.setUtf(Title.decodeNasties(new Title(backlinks[3])));
        return this;
      }
      const specialdiff = pg.re.specialdiff.exec(h);
      if (specialdiff) {
        this.setUtf(Title.decodeNasties(new Title("".concat(mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId], ":Diff"))));
        return this;
      }
      const m = pg.re.main.exec(h);
      if (m === null) {
        this.value = null;
      } else {
        const fromBotInterface = /\?(.+&)?title=/.test(h);
        if (fromBotInterface) {
          m[2] = m[2].split("+").join("_");
        }
        const extracted = m[2] + (m[3] ? "#".concat(m[3]) : "");
        if (pg.flag.isSafari && /%25[\dA-Fa-f]{2}/.test(extracted)) {
          this.setUtf(decodeURIComponent(unescape(extracted)));
        } else {
          this.setUtf(Title.decodeNasties(extracted));
        }
      }
      return this;
    }
    static decodeNasties(txt) {
      try {
        let ret = decodeURI(Title.decodeEscapes(txt));
        ret = ret.replace(/[ _]*$/, "");
        return ret;
      } catch {
        return txt;
      }
    }
    // Decode valid %-encodings, otherwise escape them
    static decodeEscapes(txt) {
      const split = txt.split(/((?:%[\dA-Fa-f]{2})+)/);
      const len = split.length;
      if (len === 1) {
        return split[0].replace(/%(?![\dA-Fa-f]{2})/g, "%25");
      }
      for (let i = 1; i < len; i += 2) {
        split[i] = decodeURIComponent(split[i]);
      }
      return split.join("");
    }
    fromAnchor(a) {
      if (!a) {
        this.value = null;
        return this;
      }
      return this.fromURL(a.href);
    }
    fromWikiText(txt) {
      txt = myDecodeURI(txt);
      this.setUtf(txt);
      return this;
    }
    hintValue() {
      if (!this.value) {
        return "";
      }
      return safeDecodeURI(this.value);
    }
    toUserName(withNs) {
      if (this.namespaceId() !== pg.nsUserId && this.namespaceId() !== pg.nsUsertalkId) {
        this.value = null;
        return;
      }
      this.value = (withNs ? "".concat(mw.config.get("wgFormattedNamespaces")[pg.nsUserId], ":") : "") + this.stripNamespace().split("/")[0];
    }
    userName(withNs) {
      const t = new Title(this.value);
      t.toUserName(withNs);
      if (t.value) {
        return t;
      }
      return null;
    }
    toTalkPage() {
      if (this.value === null) {
        return null;
      }
      const namespaceId = this.namespaceId();
      if (namespaceId >= 0 && namespaceId % 2 === 0) {
        const localizedNamespace = mw.config.get("wgFormattedNamespaces")[namespaceId + 1];
        if (localizedNamespace !== void 0) {
          this.value = localizedNamespace === "" ? this.stripNamespace() : "".concat(localizedNamespace.split(" ").join("_"), ":").concat(this.stripNamespace());
          return this.value;
        }
      }
      this.value = null;
      return null;
    }
    // Return canonical, localized namespace
    namespace() {
      return mw.config.get("wgFormattedNamespaces")[this.namespaceId()];
    }
    namespaceId() {
      const n = this.value.indexOf(":");
      if (n === -1) {
        return 0;
      }
      const namespaceId = mw.config.get("wgNamespaceIds")[this.value.slice(0, Math.max(0, n)).split(" ").join("_").toLowerCase()];
      if (namespaceId === void 0) {
        return 0;
      }
      return namespaceId;
    }
    talkPage() {
      const t = new Title(this.value);
      t.toTalkPage();
      if (t.value) {
        return t;
      }
      return null;
    }
    isTalkPage() {
      if (this.talkPage() === null) {
        return true;
      }
      return false;
    }
    toArticleFromTalkPage() {
      if (this.value === null) {
        return null;
      }
      const namespaceId = this.namespaceId();
      if (namespaceId >= 0 && namespaceId % 2 === 1) {
        const localizedNamespace = mw.config.get("wgFormattedNamespaces")[namespaceId - 1];
        if (localizedNamespace !== void 0) {
          this.value = localizedNamespace === "" ? this.stripNamespace() : "".concat(localizedNamespace.split(" ").join("_"), ":").concat(this.stripNamespace());
          return this.value;
        }
      }
      this.value = null;
      return null;
    }
    articleFromTalkPage() {
      const t = new Title(this.value);
      t.toArticleFromTalkPage();
      if (t.value) {
        return t;
      }
      return null;
    }
    articleFromTalkOrArticle() {
      const t = new Title(this.value);
      if (t.toArticleFromTalkPage()) {
        return t;
      }
      return this;
    }
    isIpUser() {
      return pg.re.ipUser.test(this.userName());
    }
    stripNamespace() {
      const n = this.value.indexOf(":");
      if (n === -1) {
        return this.value;
      }
      const namespaceId = this.namespaceId();
      if (namespaceId === pg.nsMainspaceId) {
        return this.value;
      }
      return this.value.slice(Math.max(0, n + 1));
    }
    setUtf(value) {
      if (!value) {
        this.value = "";
        return;
      }
      const anch = value.indexOf("#");
      if (anch === -1) {
        this.value = value.split("_").join(" ");
        this.anchor = "";
        return;
      }
      this.value = value.slice(0, Math.max(0, anch)).split("_").join(" ");
      this.anchor = value.slice(Math.max(0, anch + 1));
      this.ns = null;
    }
    setUrl(urlfrag) {
      const anch = urlfrag.indexOf("#");
      this.value = safeDecodeURI(urlfrag.slice(0, Math.max(0, anch)));
      this.anchor = this.value.slice(Math.max(0, anch + 1));
    }
    append(x) {
      this.setUtf(this.value + x);
    }
    urlString(x) {
      x || (x = {});
      let v = this.toString(true);
      if (!x.omitAnchor && this.anchor) {
        v += "#".concat(this.urlAnchor());
      }
      if (!x.keepSpaces) {
        v = v.split(" ").join("_");
      }
      return encodeURI(v).split("&").join("%26").split("?").join("%3F").split("+").join("%2B");
    }
    removeAnchor() {
      return new Title(this.toString(true));
    }
    toUrl() {
      return pg.wiki.titlebase + this.urlString();
    }
  }
  Title.fromURL = (h) => {
    return new Title().fromURL(h);
  };
  Title.fromAnchor = (a) => {
    return new Title().fromAnchor(a);
  };
  Title.fromWikiText = (txt) => {
    return new Title().fromWikiText(txt);
  };
  const parseParams = (url) => {
    const specialDiff = pg.re.specialdiff.exec(url);
    if (specialDiff) {
      const split = specialDiff[1].split("/");
      if (split.length === 1) {
        return {
          oldid: split[0],
          diff: "prev"
        };
      } else if (split.length === 2) {
        return {
          oldid: split[0],
          diff: split[1]
        };
      }
    }
    const ret = {};
    if (!url.includes("?")) {
      return ret;
    }
    [url] = url.split("#");
    const s = url.split("?").slice(1).join(",");
    const t = s.split("&");
    var _iterator3 = _createForOfIteratorHelper(t), _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
        const element = _step3.value;
        const z = element.split("=");
        z.push(null);
        [, ret[z[0]]] = z;
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if (ret.diff && ret.oldid === void 0) {
      ret.oldid = "prev";
    }
    if (ret.oldid && (ret.oldid === "prev" || ret.oldid === "next" || ret.oldid === "cur")) {
      const helper = ret.diff;
      ret.diff = ret.oldid;
      ret.oldid = helper;
    }
    return ret;
  };
  const myDecodeURI = (str) => {
    let ret;
    try {
      ret = decodeURI(str.toString());
    } catch {
      return str;
    }
    for (let i = 0; i < pg.misc.decodeExtras.length; ++i) {
      const {
        from
      } = pg.misc.decodeExtras[i];
      const {
        to
      } = pg.misc.decodeExtras[i];
      ret = ret.split(from).join(to);
    }
    return ret;
  };
  const safeDecodeURI = (str) => {
    const ret = myDecodeURI(str);
    return ret || str;
  };
  const isDisambig = (data, article) => {
    if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
      return false;
    }
    return !article.isTalkPage() && pg.re.disambig.test(data);
  };
  const stubCount = (data, article) => {
    if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
      return false;
    }
    let sectStub = 0;
    let realStub = 0;
    if (pg.re.stub.test(data)) {
      const s = data.split(pg.re.stub);
      for (let i = 1; i < s.length; i += 2) {
        if (s[i]) {
          ++sectStub;
        } else {
          ++realStub;
        }
      }
    }
    return {
      real: realStub,
      sect: sectStub
    };
  };
  const isValidImageName = (str) => {
    return !str.includes("{");
  };
  const isInStrippableNamespace = (article) => {
    return article.namespaceId() !== 0;
  };
  const isInMainNamespace = (article) => {
    return article.namespaceId() === 0;
  };
  const anchorContainsImage = (a) => {
    if (a === null) {
      return false;
    }
    const kids = a.childNodes;
    var _iterator4 = _createForOfIteratorHelper(kids), _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
        const kid = _step4.value;
        if (kid.nodeName === "IMG") {
          return true;
        }
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    return false;
  };
  const isPopupLink = (a) => {
    if (!markNopopupSpanLinks.done) {
      markNopopupSpanLinks();
    }
    if (a.inNopopupSpan) {
      return false;
    }
    if (a.onmousedown || a.getAttribute("nopopup")) {
      return false;
    }
    const h = a.href;
    if (h === "".concat(document.location.href, "#")) {
      return false;
    }
    if (!pg.re.basenames.test(h)) {
      return false;
    }
    if (!pg.re.urlNoPopup.test(h)) {
      return true;
    }
    return (pg.re.email.test(h) || pg.re.contribs.test(h) || pg.re.backlinks.test(h) || pg.re.specialdiff.test(h)) && !h.includes("&limit=");
  };
  const markNopopupSpanLinks = function markNopopupSpanLinks2() {
    if (!getValueOf("popupOnlyArticleLinks")) {
      fixVectorMenuPopups();
    }
    const $body = $("body");
    const s = $body.find(".nopopups").toArray();
    var _iterator5 = _createForOfIteratorHelper(s), _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
        const element = _step5.value;
        const as = element.querySelectorAll("a");
        var _iterator6 = _createForOfIteratorHelper(as), _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
            const a = _step6.value;
            a.inNopopupSpan = true;
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
    markNopopupSpanLinks2.done = true;
  };
  const fixVectorMenuPopups = () => {
    const $body = $("body");
    $body.find("nav.vector-menu h3:first a:first").prop("inNopopupSpan", true);
  };
  const getPageWithCaching = (url, onComplete, owner) => {
    log("getPageWithCaching, url=".concat(url));
    const i = findInPageCache(url);
    let d;
    if (i > -1) {
      d = fakeDownload(url, owner.idNumber, onComplete, pg.cache.pages[i].data, pg.cache.pages[i].lastModified, owner);
    } else {
      d = getPage(url, onComplete, owner);
      if (d && owner && owner.addDownload) {
        owner.addDownload(d);
        d.owner = owner;
      }
    }
  };
  const getPage = (url, onComplete, owner) => {
    log("getPage");
    const callback = (d) => {
      if (!d.aborted) {
        addPageToCache(d);
        onComplete(d);
      }
    };
    return startDownload(url, owner.idNumber, callback);
  };
  const findInPageCache = (url) => {
    for (let i = 0; i < pg.cache.pages.length; ++i) {
      if (url === pg.cache.pages[i].url) {
        return i;
      }
    }
    return -1;
  };
  const addPageToCache = (download) => {
    log("addPageToCache ".concat(download.url));
    const page = {
      url: download.url,
      data: download.data,
      lastModified: download.lastModified
    };
    return pg.cache.pages.push(page);
  };
  const getJsObj = (json) => {
    try {
      const json_ret = JSON.parse(json);
      if (json_ret.warnings) {
        for (let w = 0; w < json_ret.warnings.length; w++) {
          if (json_ret.warnings[w]["*"]) {
            log(json_ret.warnings[w]["*"]);
          } else {
            log(json_ret.warnings[w].warnings);
          }
        }
      } else if (json_ret.error) {
        errlog("".concat(json_ret.error.code, ": ").concat(json_ret.error.info));
      }
      return json_ret;
    } catch {
      errlog("Something went wrong with getJsObj, json=".concat(json));
      return 1;
    }
  };
  const anyChild = (obj) => {
    for (const p in obj) {
      if (!Object.hasOwn(obj, p)) {
        continue;
      }
      return obj[p];
    }
    return null;
  };
  const upcaseFirst = (str) => {
    if (typeof str !== "string" || str === "") {
      return;
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
  };
  const findInArray = (arr, foo) => {
    if (!arr || arr.length === 0) {
      return -1;
    }
    const len = arr.length;
    for (let i = 0; i < len; ++i) {
      if (arr[i] === foo) {
        return i;
      }
    }
    return -1;
  };
  const nextOne = (array, value) => {
    const i = findInArray(array, value);
    if (i < 0) {
      return null;
    }
    return array[i + 1];
  };
  const literalizeRegex = (str) => {
    return mw.util.escapeRegExp(str);
  };
  String.prototype.entify = function() {
    return this.split("&").join("&amp;").split("<").join("&lt;").split(">").join(
      "&gt;"
      /* +shy */
    ).split('"').join("&quot;");
  };
  const removeNulls = (val) => {
    return val !== null;
  };
  const joinPath = (list) => {
    return list.filter(removeNulls).join("/");
  };
  const simplePrintf = (str, subs) => {
    if (!str || !subs) {
      return str;
    }
    const ret = [];
    const s = str.split(/(%s|\$\d+)/);
    let i = 0;
    do {
      ret.push(s.shift());
      if (s.length === 0) {
        break;
      }
      const cmd = s.shift();
      if (cmd === "%s") {
        if (i < subs.length) {
          ret.push(subs[i]);
        } else {
          ret.push(cmd);
        }
        ++i;
      } else {
        const j = Number.parseInt(cmd.replace("$", ""), 10) - 1;
        if (j > -1 && j < subs.length) {
          ret.push(subs[j]);
        } else {
          ret.push(cmd);
        }
      }
    } while (s.length > 0);
    return ret.join("");
  };
  const isString = (x) => {
    return typeof x === "string" || x instanceof String;
  };
  const isNumber = (x) => {
    return typeof x === "number" || x instanceof Number;
  };
  const isRegExp = (x) => {
    return x instanceof RegExp;
  };
  const isArray = (x) => {
    return Array.isArray(x);
  };
  const isObject = (x) => {
    return x instanceof Object;
  };
  const isFunction = (x) => {
    return !isRegExp(x) && (typeof x === "function" || x instanceof Function);
  };
  const repeatString = (s, mult) => {
    let ret = "";
    for (let i = 0; i < mult; ++i) {
      ret += s;
    }
    return ret;
  };
  const zeroFill = (s, min) => {
    min || (min = 2);
    const t = s.toString();
    return repeatString("0", min - t.length) + t;
  };
  const map = (f, o) => {
    if (isArray(o)) {
      return map_array(f, o);
    }
    return map_object(f, o);
  };
  const map_array = (f, o) => {
    const ret = [];
    var _iterator7 = _createForOfIteratorHelper(o), _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
        const element = _step7.value;
        ret.push(f(element));
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    return ret;
  };
  const map_object = (f, o) => {
    const ret = {};
    for (const i in o) {
      if (!Object.hasOwn(o, i)) {
        continue;
      }
      ret[o] = f(o[i]);
    }
    return ret;
  };
  pg.escapeQuotesHTML = (text) => {
    return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  };
  pg.unescapeQuotesHTML = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };
  const retargetDab = (newTarget, oldTarget, friendlyCurrentArticleName, titleToEdit) => {
    log("retargetDab: newTarget=".concat(newTarget, " oldTarget=").concat(oldTarget));
    return changeLinkTargetLink({
      newTarget,
      text: newTarget.split(" ").join("&nbsp;"),
      hint: tprintf("disambigHint", [newTarget]),
      summary: simplePrintf(getValueOf("popupFixDabsSummary"), [friendlyCurrentArticleName, newTarget]),
      clickButton: getValueOf("popupDabsAutoClick"),
      minor: true,
      oldTarget,
      watch: getValueOf("popupWatchDisambiggedPages"),
      title: titleToEdit
    });
  };
  const listLinks = (wikitext, oldTarget, titleToEdit) => {
    const reg = /\[\[([^|]*?) *(\||]])/gi;
    let ret = [];
    const splitted = wikitext.split(reg);
    const omitRegex = /^[a-z]*:|^[Ss]pecial:|^[Ii]mage|^[Cc]ategory/;
    const friendlyCurrentArticleName = oldTarget.toString();
    const wikPos = getValueOf("popupDabWiktionary");
    for (let i = 1; i < splitted.length; i += 3) {
      if (typeof splitted[i] === "string" && splitted[i].length > 0 && !omitRegex.test(splitted[i])) {
        ret.push(retargetDab(splitted[i], oldTarget, friendlyCurrentArticleName, titleToEdit));
      }
    }
    ret = rmDupesFromSortedList(ret.sort());
    if (wikPos) {
      const wikTarget = "wiktionary:".concat(friendlyCurrentArticleName.replace(/^(.+)\s+\([^)]+\)\s*$/, "$1"));
      const meth = wikPos.toLowerCase() === "first" ? "unshift" : "push";
      ret[meth](retargetDab(wikTarget, oldTarget, friendlyCurrentArticleName, titleToEdit));
    }
    ret.push(changeLinkTargetLink({
      newTarget: null,
      text: popupString("remove this link").split(" ").join("&nbsp;"),
      hint: popupString("remove all links to this disambig page from this article"),
      clickButton: getValueOf("popupDabsAutoClick"),
      oldTarget,
      summary: simplePrintf(getValueOf("popupRmDabLinkSummary"), [friendlyCurrentArticleName]),
      watch: getValueOf("popupWatchDisambiggedPages"),
      title: titleToEdit
    }));
    return ret;
  };
  const rmDupesFromSortedList = (list) => {
    const ret = [];
    var _iterator8 = _createForOfIteratorHelper(list), _step8;
    try {
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done; ) {
        const element = _step8.value;
        if (ret.length === 0 || element !== ret.at(-1)) {
          ret.push(element);
        }
      }
    } catch (err) {
      _iterator8.e(err);
    } finally {
      _iterator8.f();
    }
    return ret;
  };
  const makeFixDab = (data, navpop) => {
    const titleToEdit = navpop.parentPopup && navpop.parentPopup.article.toString();
    const list = listLinks(data, navpop.originalArticle, titleToEdit);
    if (list.length === 0) {
      log("listLinks returned empty list");
      return null;
    }
    let html = "<hr>".concat(popupString("Click to disambiguate this link to:"), "<br>");
    html += list.join(", ");
    return html;
  };
  const makeFixDabs = (wikiText, navpop) => {
    if (getValueOf("popupFixDabs") && isDisambig(wikiText, navpop.article) && Title.fromURL(location.href).namespaceId() !== pg.nsSpecialId && navpop.article.talkPage()) {
      setPopupHTML(makeFixDab(wikiText, navpop), "popupFixDab", navpop.idNumber);
    }
  };
  const popupRedlinkHTML = (article) => {
    return changeLinkTargetLink({
      newTarget: null,
      text: popupString("remove this link").split(" ").join("&nbsp;"),
      hint: popupString("remove all links to this page from this article"),
      clickButton: getValueOf("popupRedlinkAutoClick"),
      oldTarget: article.toString(),
      summary: simplePrintf(getValueOf("popupRedlinkSummary"), [article.toString()])
    });
  };
  const setPopupHTML = function setPopupHTML2(str, elementId, popupId, onSuccess, append) {
    if (popupId === void 0) {
      popupId = pg.idNumber;
    }
    const popupElement = document.querySelector("#".concat(elementId).concat(popupId));
    if (popupElement) {
      if (!append) {
        popupElement.innerHTML = "";
      }
      if (isString(str)) {
        popupElement.innerHTML += str;
      } else {
        popupElement.append(str);
      }
      if (onSuccess) {
        onSuccess();
      }
      setTimeout(checkPopupPosition, 100);
      return true;
    }
    setTimeout(() => {
      setPopupHTML2(str, elementId, popupId, onSuccess);
    }, 600);
    return null;
  };
  const setPopupTrailer = (str, id) => {
    return setPopupHTML(str, "popupData", id);
  };
  const fillEmptySpans = (args) => {
    let redir = true;
    let rcid;
    if (typeof args !== "object" || args.redir === void 0 || !args.redir) {
      redir = false;
    }
    const a = args.navpopup.parentAnchor;
    let article;
    let hint;
    let oldid;
    let params = {};
    if (redir && typeof args.redirTarget === typeof {}) {
      article = args.redirTarget;
    } else {
      article = new Title().fromAnchor(a);
      hint = a.originalTitle || article.hintValue();
      params = parseParams(a.href);
      oldid = getValueOf("popupHistoricalLinks") ? params.oldid : null;
      ({
        rcid
      } = params);
    }
    const x = {
      article,
      hint,
      oldid,
      rcid,
      navpop: args.navpopup,
      params
    };
    const structure = pg.structures[getValueOf("popupStructure")];
    if (typeof structure !== "object") {
      setPopupHTML("popupError", "Unknown structure (this should never happen): ".concat(pg.option.popupStructure), args.navpopup.idNumber);
      return;
    }
    const spans = flatten(pg.misc.layout);
    const numspans = spans.length;
    const redirs = pg.misc.redirSpans;
    for (let i = 0; i < numspans; ++i) {
      const found = redirs && redirs.includes(spans[i]);
      if (found && !redir || !found && redir) {
        continue;
      }
      const structurefn = structure[spans[i]];
      if (structurefn === void 0) {
        continue;
      }
      let setfn = setPopupHTML;
      if (getValueOf("popupActiveNavlinks") && (spans[i].indexOf("popupTopLinks") === 0 || spans[i].indexOf("popupRedirTopLinks") === 0)) {
        setfn = setPopupTipsAndHTML;
      }
      switch (typeof structurefn) {
        case "function":
          log("running ".concat(spans[i], "({\n						article:").concat(x.article, ", hint:").concat(x.hint, ", oldid: ").concat(x.oldid, "})"));
          setfn(structurefn(x), spans[i], args.navpopup.idNumber);
          break;
        case "string":
          setfn(structurefn, spans[i], args.navpopup.idNumber);
          break;
        default:
          errlog("unknown thing with label ".concat(spans[i], " (span index was ").concat(i, ")"));
          break;
      }
    }
  };
  const flatten = function flatten2(list, start) {
    const ret = [];
    if (start === void 0) {
      start = 0;
    }
    for (let i = start; i < list.length; ++i) {
      if (typeof list[i] === typeof []) {
        return [...ret, ...flatten2(list[i]), ...flatten2(list, i + 1)];
      }
      ret.push(list[i]);
    }
    return ret;
  };
  const popupHTML = function popupHTML2(a) {
    getValueOf("popupStructure");
    const structure = pg.structures[pg.option.popupStructure];
    if (typeof structure !== "object") {
      pg.option.popupStructure = pg.optionDefault.popupStructure;
      return popupHTML2(a);
    }
    if (typeof structure.popupLayout !== "function") {
      return "Bad layout";
    }
    pg.misc.layout = structure.popupLayout();
    pg.misc.redirSpans = typeof structure.popupRedirSpans === "function" ? structure.popupRedirSpans() : [];
    return makeEmptySpans(pg.misc.layout, a.navpopup);
  };
  const makeEmptySpans = function makeEmptySpans2(list, navpop) {
    let ret = "";
    var _iterator9 = _createForOfIteratorHelper(list), _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done; ) {
        const element = _step9.value;
        if (typeof element === "string") {
          ret += emptySpanHTML(element, navpop.idNumber, "div");
        } else if (typeof element === typeof [] && element.length > 0) {
          ret = ret.split(/(<\/[^>]*?>$)/).join(makeEmptySpans2(element, navpop));
        } else if (typeof element === typeof {} && element.nodeType) {
          ret += emptySpanHTML(element.name, navpop.idNumber, element.nodeType);
        }
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
    return ret;
  };
  const emptySpanHTML = function emptySpanHTML2(name, id, tag, classname) {
    tag || (tag = "span");
    classname || (classname = emptySpanHTML2.classAliases[name]);
    classname || (classname = name);
    if (name === getValueOf("popupDragHandle")) {
      classname += " popupDragHandle";
    }
    return simplePrintf('<%s id="%s" class="%s"></%s>', [tag, name + id, classname, tag]);
  };
  emptySpanHTML.classAliases = {
    popupSecondPreview: "popupPreview"
  };
  const imageHTML = (_article, idNumber) => {
    return simplePrintf('<a id="popupImageLink$1"><img align="right" valign="top" id="popupImg$1" style="display:none"></img></a>', [idNumber]);
  };
  const popTipsSoonFn = (id, when, popData) => {
    when || (when = 250);
    const popTips = () => {
      setupTooltips(document.querySelector("#".concat(id)), false, true, popData);
    };
    return () => {
      setTimeout(popTips, when, popData);
    };
  };
  const setPopupTipsAndHTML = (html, divname, idnumber, popData) => {
    setPopupHTML(html, divname, idnumber, getValueOf("popupSubpopups") ? popTipsSoonFn(divname + idnumber, null, popData) : null);
  };
  const fuzzyCursorOffMenus = (_x, _y, _fuzz, parent) => {
    if (!parent) {
      return null;
    }
    const uls = parent.querySelectorAll("ul");
    var _iterator0 = _createForOfIteratorHelper(uls), _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done; ) {
        const ul = _step0.value;
        if (ul.className === "popup_menu" && ul.offsetWidth > 0) {
          return false;
        }
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
    return true;
  };
  const checkPopupPosition = () => {
    if (pg.current.link && pg.current.link.navpopup) {
      pg.current.link.navpopup.limitHorizontalPosition();
    }
  };
  const mouseOutWikiLink = function mouseOutWikiLink2() {
    const self = this;
    removeModifierKeyListener(self);
    if (self.navpopup === null || self.navpopup === void 0) {
      return;
    }
    if (!self.navpopup.isVisible()) {
      self.navpopup.banish();
      return;
    }
    restoreTitle(self);
    Navpopup.tracker.addHook(posCheckerHook(self.navpopup));
  };
  const posCheckerHook = (navpop) => {
    return () => {
      if (!navpop.isVisible()) {
        return true;
      }
      if (Navpopup.tracker.dirty) {
        return false;
      }
      const {
        x
      } = Navpopup.tracker;
      const {
        y
      } = Navpopup.tracker;
      const mouseOverNavpop = navpop.isWithin(x, y, navpop.fuzz, navpop.mainDiv) || !fuzzyCursorOffMenus(x, y, navpop.fuzz, navpop.mainDiv);
      let t = getValueOf("popupHideDelay");
      if (t) {
        t *= 1e3;
      }
      if (!t) {
        if (!mouseOverNavpop) {
          if (navpop.parentAnchor) {
            restoreTitle(navpop.parentAnchor);
          }
          navpop.banish();
          return true;
        }
        return false;
      }
      const d = Date.now();
      if (!navpop.mouseLeavingTime) {
        navpop.mouseLeavingTime = d;
        return false;
      }
      if (mouseOverNavpop) {
        navpop.mouseLeavingTime = null;
        return false;
      }
      if (d - navpop.mouseLeavingTime > t) {
        navpop.mouseLeavingTime = null;
        navpop.banish();
        return true;
      }
      return false;
    };
  };
  const runStopPopupTimer = (navpop) => {
    if (!navpop.stopPopupTimer) {
      navpop.stopPopupTimer = setInterval(posCheckerHook(navpop), 500);
      navpop.addHook(() => {
        clearInterval(navpop.stopPopupTimer);
      }, "hide", "before");
    }
  };
  class Previewmaker {
    constructor(wikiText, baseUrl, owner) {
      this.originalData = wikiText;
      this.baseUrl = baseUrl;
      this.owner = owner;
      this.maxCharacters = getValueOf("popupMaxPreviewCharacters");
      this.maxSentences = getValueOf("popupMaxPreviewSentences");
      this.setData();
    }
    setData() {
      const maxSize = Math.max(1e4, 2 * this.maxCharacters);
      this.data = this.originalData.slice(0, Math.max(0, maxSize));
    }
    /**
     * Remove HTML comments
     *
     * @private
     */
    killComments() {
      this.data = this.data.replace(/^<!--[^$]*?-->\n|\n<!--[^$]*?-->(?=\n)|<!--[^$]*?-->/g, "");
    }
    /**
     * @private
     */
    killDivs() {
      this.data = this.data.replace(/< *div[^>]* *>[\S\s]*?< *\/ *div *>/gi, "");
    }
    /**
     * @private
     */
    killGalleries() {
      this.data = this.data.replace(/< *gallery[^>]* *>[\S\s]*?< *\/ *gallery *>/gi, "");
    }
    /**
     * @param {Object} opening
     * @param {Object} closing
     * @param {Object} subopening
     * @param {Object} subclosing
     * @param {Object} repl
     * @private
     */
    kill(opening, closing, subopening, subclosing, repl) {
      let oldk = this.data;
      let k = Previewmaker.killStuff(this.data, opening, closing, subopening, subclosing, repl);
      while (k.length < oldk.length) {
        oldk = k;
        k = Previewmaker.killStuff(k, opening, closing, subopening, subclosing, repl);
      }
      this.data = k;
    }
    /**
     * @param {Object} txt
     * @param {Object} opening
     * @param {Object} closing
     * @param {Object} subopening
     * @param {Object} subclosing
     * @param {Object} repl
     * @private
     */
    static killStuff(txt, opening, closing, subopening, subclosing, repl) {
      const op = Previewmaker.makeRegexp(opening);
      const cl = Previewmaker.makeRegexp(closing, "^");
      const sb = subopening ? Previewmaker.makeRegexp(subopening, "^") : null;
      const sc = subclosing ? Previewmaker.makeRegexp(subclosing, "^") : cl;
      if (!op || !cl) {
        void mw.notify("Navigation Popups error: op or cl is null! something is wrong.", {
          tag: "popups",
          type: "error"
        });
        return;
      }
      if (!op.test(txt)) {
        return txt;
      }
      let ret = "";
      const opResult = op.exec(txt);
      ret = txt.slice(0, Math.max(0, opResult.index));
      txt = txt.slice(Math.max(0, opResult.index + opResult[0].length));
      let depth = 1;
      while (txt.length > 0) {
        let removal = 0;
        if (depth === 1 && cl.test(txt)) {
          depth--;
          removal = cl.exec(txt)[0].length;
        } else if (depth > 1 && sc.test(txt)) {
          depth--;
          removal = sc.exec(txt)[0].length;
        } else if (sb && sb.test(txt)) {
          depth++;
          removal = sb.exec(txt)[0].length;
        }
        removal || (removal = 1);
        txt = txt.slice(Math.max(0, removal));
        if (depth === 0) {
          break;
        }
      }
      return ret + (repl || "") + txt;
    }
    /**
     * @param {string|RegExp} x
     * @param {string|RegExp} prefix
     * @param {string|RegExp} suffix
     * @private
     */
    static makeRegexp(x, prefix, suffix) {
      prefix || (prefix = "");
      suffix || (suffix = "");
      let reStr = "";
      let flags = "";
      if (isString(x)) {
        reStr = prefix + literalizeRegex(x) + suffix;
      } else if (isRegExp(x)) {
        let s = x.toString().slice(1);
        const sp = s.split("/");
        flags = sp.at(-1);
        sp[sp.length - 1] = "";
        s = sp.join("/");
        s = s.slice(0, Math.max(0, s.length - 1));
        reStr = prefix + s + suffix;
      } else {
        log("makeRegexp failed");
      }
      log("makeRegexp: got reStr=".concat(reStr, ", flags=").concat(flags));
      return new RegExp(reStr, flags);
    }
    /**
     * @private
     */
    killBoxTemplates() {
      this.kill(/{{[^\s{|}]*?(float|box)[ _](begin|start)/i, /}}\s*/, "{{");
      this.kill(/{{[^\s{|}]*?(infobox|elementbox|frame)[ _]/i, /}}\s*/, "{{");
    }
    /**
     * @private
     */
    killTemplates() {
      this.kill("{{", "}}", "{", "}", " ");
    }
    /**
     * @private
     */
    killTables() {
      this.kill("{|", /\|}\s*/, "{|");
      this.kill(/<table.*?>/i, /<\/table.*?>/i, /<table.*?>/i);
      this.data = this.data.replace(/^\|.*$/gm, "");
    }
    /**
     * @private
     */
    killImages() {
      const forbiddenNamespaceAliases = [];
      for (var _i = 0, _Object$entries = Object.entries(mw.config.get("wgNamespaceIds")); _i < _Object$entries.length; _i++) {
        const [localizedNamespaceLc, namespaceId] = _Object$entries[_i];
        if (namespaceId !== pg.nsImageId && namespaceId !== pg.nsCategoryId) {
          return;
        }
        forbiddenNamespaceAliases.push(localizedNamespaceLc.split(" ").join("[ _]"));
      }
      this.kill(new RegExp("[[][[]\\s*(".concat(forbiddenNamespaceAliases.join("|"), ")\\s*:"), "i"), /]]\s*/, "[", "]");
    }
    /**
     * @private
     */
    killHTML() {
      this.kill(/<ref\b[^/>]*?>/i, /<\/ref>/i);
      this.data = this.data.replace(/(^|\n) *<.*/g, "\n");
      const splitted = this.data.split(/(<[\W\w]*?(?:>|$|(?=<)))/);
      const len = splitted.length;
      for (let i = 1; i < len; i += 2) {
        switch (splitted[i]) {
          case "<no".concat("wiki", ">"):
          case "</no".concat("wiki", ">"):
          case "<block".concat("quote", ">"):
          case "</block".concat("quote", ">"):
            break;
          default:
            splitted[i] = "";
        }
      }
      this.data = splitted.join("");
    }
    /**
     * @private
     */
    killChunks() {
      const italicChunkRegex = /((^|\n)\s*:*\s*''[^']([^']|'''|'[^']){20}(.|\n[^\n])*''[\s!.?]*\n)+/g;
      this.data = this.data.replace(italicChunkRegex, "\n");
    }
    /**
     * @private
     */
    mopup() {
      this.data = this.data.replace(/^-{4,}/gm, "");
      this.data = this.data.replace(/(^|\n) *:[^\n]*/g, "");
      this.data = this.data.replace(/^__[_a-z]*__ *$/gim, "");
    }
    /**
     * @private
     */
    firstBit() {
      let d = this.data;
      if (getValueOf("popupPreviewCutHeadings")) {
        this.data = this.data.replace(/\s*(==+[^=]*==+)\s*/g, "\n\n$1 ");
        this.data = this.data.replace(/([:;]) *\n{2,}/g, "$1\n");
        this.data = this.data.replace(/^\s*/, "");
        const stuff = /^([^\n]|\n\S)*/.exec(this.data);
        if (stuff) {
          [d] = stuff;
        }
        if (!getValueOf("popupPreviewFirstParOnly")) {
          d = this.data;
        }
        d = d.replace(/(==+[^=]*==+)\s*/g, "$1\n\n");
      }
      d = d.split(/([!.?]+["']*\s)/g);
      d[0] = d[0].replace(/^\s*/, "");
      const notSentenceEnds = /([^.][a-z]\. *[a-z]|etc|sic|dr|mr|mrs|ms|st|no|op|cit|\[[^\]]*|\s[a-z])$/i;
      d = this.fixSentenceEnds(d, notSentenceEnds);
      this.fullLength = d.join("").length;
      let n = this.maxSentences;
      let dd = Previewmaker.firstSentences(d, n);
      do {
        dd = Previewmaker.firstSentences(d, n);
        --n;
      } while (dd.length > this.maxCharacters && n !== 0);
      this.data = dd;
    }
    /**
     * @param {string} strs
     * @param {RegExp} reg
     * @private
     */
    fixSentenceEnds(strs, reg) {
      for (let i = 0; i < strs.length - 2; ++i) {
        if (reg.test(strs[i])) {
          const a = [];
          for (let j = 0; j < strs.length; ++j) {
            if (j < i) {
              a[j] = strs[j];
            }
            if (j === i) {
              a[i] = strs[i] + strs[i + 1] + strs[i + 2];
            }
            if (j > i + 2) {
              a[j - 2] = strs[j];
            }
          }
          return this.fixSentenceEnds(a, reg);
        }
      }
      return strs;
    }
    /**
     * @param {string[]} strs
     * @param {number} howmany
     * @private
     */
    static firstSentences(strs, howmany) {
      const t = strs.slice(0, 2 * howmany);
      return t.join("");
    }
    /**
     * @private
     */
    killBadWhitespace() {
      this.data = this.data.replace(/^ *'+ *$/gm, "");
    }
    /**
     * Runs the various methods to generate the preview.
     * The preview is stored in the <code>html</html> field.
     *
     * @private
     */
    makePreview() {
      if (this.owner.article.namespaceId() !== pg.nsTemplateId && this.owner.article.namespaceId() !== pg.nsImageId) {
        this.killComments();
        this.killDivs();
        this.killGalleries();
        this.killBoxTemplates();
        if (getValueOf("popupPreviewKillTemplates")) {
          this.killTemplates();
        } else {
          this.killMultilineTemplates();
        }
        this.killTables();
        this.killImages();
        this.killHTML();
        this.killChunks();
        this.mopup();
        this.firstBit();
        this.killBadWhitespace();
      } else {
        this.killHTML();
      }
      this.html = wiki2html(this.data, this.baseUrl);
      this.fixHTML();
      this.stripLongTemplates();
    }
    /**
     * @param {string} data
     * @private
     */
    static esWiki2HtmlPart(data) {
      const reLinks = /(?:\[\[([^\]|]*)(?:\|([^\]|]*))*]]([a-z]*))/gi;
      reLinks.lastIndex = 0;
      let match;
      let result = "";
      let postfixIndex = 0;
      while ((match = reLinks.exec(data)) !== null) {
        var _match$;
        result += "".concat(pg.escapeQuotesHTML(data.substring(postfixIndex, match.index)), '<a href="').concat(Insta.conf.paths.articles).concat(pg.escapeQuotesHTML(match[1]), '">').concat(pg.escapeQuotesHTML(((_match$ = match[2]) !== null && _match$ !== void 0 ? _match$ : match[1]) + match[3]), "</a>");
        postfixIndex = reLinks.lastIndex;
      }
      result += pg.escapeQuotesHTML(data.slice(Math.max(0, postfixIndex)));
      return result;
    }
    editSummaryPreview() {
      const reAes = /\/\* *(.*?) *\*\//g;
      reAes.lastIndex = 0;
      const match = reAes.exec(this.data);
      if (match) {
        const prefix = this.data.slice(0, Math.max(0, match.index - 1));
        const [, section] = match;
        const postfix = this.data.slice(Math.max(0, reAes.lastIndex));
        let start = "<span class='autocomment'>";
        let end = "</span>";
        if (prefix.length > 0) {
          start = "".concat(Previewmaker.esWiki2HtmlPart(prefix), " ").concat(start, "- ");
        }
        if (postfix.length > 0) {
          end = ": ".concat(end).concat(Previewmaker.esWiki2HtmlPart(postfix));
        }
        const t = new Title().fromURL(this.baseUrl);
        t.anchorFromUtf(section);
        const sectionLink = "".concat(Insta.conf.paths.articles + pg.escapeQuotesHTML(t.toString(true)), "#").concat(pg.escapeQuotesHTML(t.anchor));
        return "".concat(start, '<a href="').concat(sectionLink, '">&rarr;</a> ').concat(pg.escapeQuotesHTML(section)).concat(end);
      }
      return Previewmaker.esWiki2HtmlPart(this.data);
    }
    /**
     * Works around livepreview bugs.
     *
     * @private
     */
    fixHTML() {
      if (!this.html) {
        return;
      }
      let ret = this.html;
      ret = ret.replace(new RegExp('(<a href="'.concat(pg.wiki.articlePath, '/[^"]*)[?](.*?")'), "g"), "$1%3F$2");
      ret = ret.replace(new RegExp("(<a href='".concat(pg.wiki.articlePath, "/[^']*)[?](.*?')"), "g"), "$1%3F$2");
      this.html = ret;
    }
    /**
     * Generates the preview and displays it in the current popup.
     * Does nothing if the generated preview is invalid or consists of whitespace only.
     * Also activates wikilinks in the preview for subpopups if the popupSubpopups option is true.
     */
    showPreview() {
      this.makePreview();
      if (typeof this.html !== "string") {
        return;
      }
      if (/^\s*$/.test(this.html)) {
        return;
      }
      setPopupHTML("<hr>", "popupPrePreviewSep", this.owner.idNumber);
      setPopupTipsAndHTML(this.html, "popupPreview", this.owner.idNumber, {
        owner: this.owner
      });
      const more = this.fullLength > this.data.length ? this.moreLink() : "";
      setPopupHTML(more, "popupPreviewMore", this.owner.idNumber);
    }
    /**
     * @private
     */
    moreLink() {
      const a = document.createElement("a");
      a.className = "popupMoreLink";
      a.innerHTML = popupString("more...");
      const self = this;
      a.onclick = () => {
        self.maxCharacters += 2e3;
        self.maxSentences += 20;
        self.setData();
        self.showPreview();
      };
      return a;
    }
    /**
     * @private
     */
    stripLongTemplates() {
      this.html = this.html.replace(/^.{0,1000}{{[^}]*?(<(p|br)( \/)?>\s*){2,}([^{}]*?}})?/gi, "");
      this.html = this.html.split("\n").join(" ");
      this.html = this.html.replace(/{{[^}]*<pre>[^}]*}}/gi, "");
    }
    /**
     * @private
     */
    killMultilineTemplates() {
      this.kill("{{{", "}}}");
      this.kill(/\s*{{[^{}]*\n/, "}}", "{{");
    }
  }
  const loadAPIPreview = (queryType, article, navpop) => {
    const art = new Title(article).urlString();
    let url = "".concat(pg.wiki.apiwikibase, "?format=json&formatversion=2&action=query&");
    let htmlGenerator = () => {
      void mw.notify("invalid html generator", {
        tag: "popups",
        type: "error"
      });
    };
    let usernameart = "";
    switch (queryType) {
      case "history":
        url += "titles=".concat(art, "&prop=revisions&rvlimit=").concat(getValueOf("popupHistoryPreviewLimit"));
        htmlGenerator = APIhistoryPreviewHTML;
        break;
      case "category":
        url += "list=categorymembers&cmtitle=".concat(art);
        htmlGenerator = APIcategoryPreviewHTML;
        break;
      case "userinfo": {
        const username = new Title(article).userName();
        usernameart = encodeURIComponent(username);
        url += pg.re.ipUser.test(username) ? "list=blocks&bkprop=range|restrictions&bkip=".concat(usernameart) : "list=users|usercontribs&usprop=blockinfo|groups|editcount|registration|gender&ususers=".concat(usernameart, "&meta=globaluserinfo&guiprop=groups|unattached&guiuser=").concat(usernameart, "&uclimit=1&ucprop=timestamp&ucuser=").concat(usernameart);
        htmlGenerator = APIuserInfoPreviewHTML;
        break;
      }
      case "contribs":
        usernameart = encodeURIComponent(new Title(article).userName());
        url += "list=usercontribs&ucuser=".concat(usernameart, "&uclimit=").concat(getValueOf("popupContribsPreviewLimit"));
        htmlGenerator = APIcontribsPreviewHTML;
        break;
      case "imagepagepreview": {
        let trail = "";
        if (getValueOf("popupImageLinks")) {
          trail = "&list=imageusage&iutitle=".concat(art);
        }
        url += "titles=".concat(art, "&prop=revisions|imageinfo&rvprop=content").concat(trail);
        htmlGenerator = APIimagepagePreviewHTML;
        break;
      }
      case "backlinks":
        url += "list=backlinks&bltitle=".concat(art);
        htmlGenerator = APIbacklinksPreviewHTML;
        break;
      case "revision":
        url += article.oldid ? "revids=".concat(article.oldid) : "titles=".concat(article.removeAnchor().urlString());
        url += "&prop=revisions|pageprops|info|images|categories&rvprop=ids|timestamp|flags|comment|user|content&cllimit=max&imlimit=max";
        htmlGenerator = APIrevisionPreviewHTML;
        break;
    }
    pendingNavpopTask(navpop);
    const callback = (d) => {
      log("callback of API functions was hit");
      if (queryType === "userinfo") {
        fetchUserGroupNames(d.data).then(() => {
          showAPIPreview(queryType, htmlGenerator(article, d, navpop), navpop.idNumber, navpop, d);
        });
        return;
      }
      showAPIPreview(queryType, htmlGenerator(article, d, navpop), navpop.idNumber, navpop, d);
    };
    const go = () => {
      getPageWithCaching(url, callback, navpop);
      return true;
    };
    if (navpop.visible || !getValueOf("popupLazyDownloads")) {
      go();
    } else {
      navpop.addHook(go, "unhide", "before", "DOWNLOAD_".concat(queryType, "_QUERY_DATA"));
    }
  };
  const linkList = (list) => {
    list.sort((x, y) => {
      return x === y ? 0 : x < y ? -1 : 1;
    });
    const buf = [];
    var _iterator1 = _createForOfIteratorHelper(list), _step1;
    try {
      for (_iterator1.s(); !(_step1 = _iterator1.n()).done; ) {
        const element = _step1.value;
        buf.push(wikiLink({
          article: new Title(element),
          text: element.split(" ").join("&nbsp;"),
          action: "view"
        }));
      }
    } catch (err) {
      _iterator1.e(err);
    } finally {
      _iterator1.f();
    }
    return buf.join(", ");
  };
  const getTimeOffset = () => {
    const tz = mw.user.options.get("timecorrection");
    if (tz && tz.includes("|")) {
      return Number.parseInt(tz.split("|")[1], 10);
    }
    return 0;
  };
  const getTimeZone = () => {
    if (!pg.user.timeZone) {
      const tz = mw.user.options.get("timecorrection");
      pg.user.timeZone = "UTC";
      if (tz) {
        const tzComponents = tz.split("|");
        if (tzComponents.length === 3 && tzComponents[0] === "ZoneInfo") {
          [, , pg.user.timeZone] = tzComponents;
        } else {
          errlog("Unexpected timezone information: ".concat(tz));
        }
      }
    }
    return pg.user.timeZone;
  };
  const useTimeOffset = () => {
    if (Intl.DateTimeFormat.prototype.formatToParts === void 0) {
      return true;
    }
    const tz = mw.user.options.get("timecorrection");
    if (tz && !tz.includes("ZoneInfo|")) {
      return true;
    }
    return false;
  };
  const getLocales = () => {
    if (!pg.user.locales) {
      let userLanguage = document.querySelector("html").getAttribute("lang");
      if (getValueOf("popupLocale")) {
        userLanguage = getValueOf("popupLocale");
      } else if (userLanguage === "en") {
        userLanguage = getMWDateFormat() === "mdy" ? "en-US" : "en-GB";
      }
      pg.user.locales = Intl.DateTimeFormat.supportedLocalesOf([userLanguage, navigator.language]);
    }
    return pg.user.locales;
  };
  const getMWDateFormat = () => {
    return mw.user.options.get("date");
  };
  const editPreviewTable = (article, h, reallyContribs) => {
    let html = ["<table>"];
    let day;
    let curart = article;
    let page;
    let makeFirstColumnLinks;
    if (reallyContribs) {
      makeFirstColumnLinks = (currentRevision) => {
        let result = "(";
        result += '<a href="'.concat(pg.wiki.titlebase).concat(new Title(currentRevision.title).urlString(), "&diff=prev&oldid=").concat(currentRevision.revid, '">').concat(popupString("diff"), "</a>");
        result += "&nbsp;|&nbsp;";
        result += '<a href="'.concat(pg.wiki.titlebase).concat(new Title(currentRevision.title).urlString(), '&action=history">').concat(popupString("hist"), "</a>");
        result += ")";
        return result;
      };
    } else {
      const firstRevid = h[0].revid;
      makeFirstColumnLinks = (currentRevision) => {
        let result = "(";
        result += '<a href="'.concat(pg.wiki.titlebase).concat(new Title(curart).urlString(), "&diff=").concat(firstRevid, "&oldid=").concat(currentRevision.revid, '">').concat(popupString("cur"), "</a>");
        result += "&nbsp;|&nbsp;";
        result += '<a href="'.concat(pg.wiki.titlebase).concat(new Title(curart).urlString(), "&diff=prev&oldid=").concat(currentRevision.revid, '">').concat(popupString("last"), "</a>");
        result += ")";
        return result;
      };
    }
    var _iterator10 = _createForOfIteratorHelper(h.entries()), _step10;
    try {
      for (_iterator10.s(); !(_step10 = _iterator10.n()).done; ) {
        const [i, element] = _step10.value;
        if (reallyContribs) {
          page = element.title;
          curart = new Title(page);
        }
        const minor = element.minor ? "<b>m </b>" : "";
        const editDate = new Date(element.timestamp);
        let thisDay = formattedDate(editDate);
        const thisTime = formattedTime(editDate);
        if (thisDay === day) {
          thisDay = "";
        } else {
          day = thisDay;
        }
        if (thisDay) {
          html.push('<tr><td colspan=3><span class="popup_history_date">'.concat(thisDay, "</span></td></tr>"));
        }
        html.push('<tr class="popup_history_row_'.concat(i % 2 ? "odd" : "even", '">'), "<td>".concat(makeFirstColumnLinks(element), "</td>"), '<td><a href="'.concat(pg.wiki.titlebase).concat(new Title(curart).urlString(), "&oldid=").concat(element.revid, '">').concat(thisTime, "</a></td>"));
        let col3url = "";
        let col3txt = "";
        if (reallyContribs) {
          col3url = pg.wiki.titlebase + curart.urlString();
          col3txt = pg.escapeQuotesHTML(page);
        } else {
          const {
            user
          } = element;
          if (element.userhidden) {
            col3url = getValueOf("popupRevDelUrl");
            col3txt = pg.escapeQuotesHTML(popupString("revdel"));
          } else {
            col3url = pg.re.ipUser.test(user) ? "".concat(pg.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId], ":Contributions&target=").concat(new Title(user).urlString()) : "".concat(pg.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg.nsUserId], ":").concat(new Title(user).urlString());
            col3txt = pg.escapeQuotesHTML(user);
          }
        }
        html.push("<td>".concat(reallyContribs ? minor : "", '<a href="').concat(col3url, '">').concat(col3txt, "</a></td>"));
        let comment = "";
        const c = element.comment || element.content;
        if (c) {
          comment = new Previewmaker(c, new Title(curart).toUrl()).editSummaryPreview();
        } else if (element.commenthidden) {
          comment = popupString("revdel");
        }
        html.push("<td>".concat(reallyContribs ? "" : minor).concat(comment, "</td>"), "</tr>");
        html = [html.join("")];
      }
    } catch (err) {
      _iterator10.e(err);
    } finally {
      _iterator10.f();
    }
    html.push("</table>");
    return html.join("");
  };
  const adjustDate = (d, offset) => {
    const o = offset * 60 * 1e3;
    return new Date(+d + o);
  };
  const convertTimeZone = (date, timeZone) => {
    return new Date(date.toLocaleString("en-US", {
      timeZone
    }));
  };
  const formattedDateTime = (date) => {
    if (useTimeOffset()) {
      return "".concat(formattedDate(date), " ").concat(formattedTime(date));
    }
    if (getMWDateFormat() === "ISO 8601") {
      const d2 = convertTimeZone(date, getTimeZone());
      return "".concat(map(zeroFill, [d2.getFullYear(), d2.getMonth() + 1, d2.getDate()]).join("-"), "T").concat(map(zeroFill, [d2.getHours(), d2.getMinutes(), d2.getSeconds()]).join(":"));
    }
    const options = getValueOf("popupDateTimeFormatterOptions");
    options.timeZone = getTimeZone();
    return date.toLocaleString(getLocales(), options);
  };
  const formattedDate = (date) => {
    let d2;
    if (useTimeOffset()) {
      d2 = adjustDate(date, getTimeOffset());
      return map(zeroFill, [d2.getUTCFullYear(), d2.getUTCMonth() + 1, d2.getUTCDate()]).join("-");
    }
    if (getMWDateFormat() === "ISO 8601") {
      d2 = convertTimeZone(date, getTimeZone());
      return map(zeroFill, [d2.getFullYear(), d2.getMonth() + 1, d2.getDate()]).join("-");
    }
    const options = getValueOf("popupDateFormatterOptions");
    options.timeZone = getTimeZone();
    return date.toLocaleDateString(getLocales(), options);
  };
  const formattedTime = (date) => {
    let d2;
    if (useTimeOffset()) {
      d2 = adjustDate(date, getTimeOffset());
      return map(zeroFill, [d2.getUTCHours(), d2.getUTCMinutes(), d2.getUTCSeconds()]).join(":");
    }
    if (getMWDateFormat() === "ISO 8601") {
      d2 = convertTimeZone(date, getTimeZone());
      return map(zeroFill, [d2.getHours(), d2.getMinutes(), d2.getSeconds()]).join(":");
    }
    const options = getValueOf("popupTimeFormatterOptions");
    options.timeZone = getTimeZone();
    return date.toLocaleTimeString(getLocales(), options);
  };
  const fetchUserGroupNames = (userinfoResponse) => {
    const queryObj = getJsObj(userinfoResponse).query;
    const user = anyChild(queryObj.users);
    const messages = [];
    if (user.groups) {
      var _iterator11 = _createForOfIteratorHelper(user.groups), _step11;
      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done; ) {
          const groupName = _step11.value;
          if (!["*", "user", "autoconfirmed"].includes(groupName)) {
            messages.push("group-".concat(groupName, "-member"));
          }
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
    }
    if (queryObj.globaluserinfo && queryObj.globaluserinfo.groups) {
      var _iterator12 = _createForOfIteratorHelper(queryObj.globaluserinfo.groups), _step12;
      try {
        for (_iterator12.s(); !(_step12 = _iterator12.n()).done; ) {
          const groupName = _step12.value;
          messages.push("group-".concat(groupName, "-member"));
        }
      } catch (err) {
        _iterator12.e(err);
      } finally {
        _iterator12.f();
      }
    }
    return getMwApi().loadMessagesIfMissing(messages);
  };
  const showAPIPreview = (queryType, html, id, navpop, download) => {
    let target = "popupPreview";
    completedNavpopTask(navpop);
    switch (queryType) {
      case "imagelinks":
      case "category":
        target = "popupPostPreview";
        break;
      case "userinfo":
        target = "popupUserData";
        break;
      case "revision":
        insertPreview(download);
        return;
    }
    setPopupTipsAndHTML(html, target, id);
  };
  const APIrevisionPreviewHTML = (_article, download) => {
    try {
      const jsObj = getJsObj(download.data);
      const page = anyChild(jsObj.query.pages);
      if (page.missing) {
        download.owner = null;
        return;
      }
      const content = page && page.revisions && page.revisions[0].contentmodel === "wikitext" ? page.revisions[0].content : null;
      if (typeof content === "string") {
        download.data = content;
        download.lastModified = new Date(page.revisions[0].timestamp);
      }
    } catch {
      return "Revision preview failed :(";
    }
  };
  const APIbacklinksPreviewHTML = (_article, download) => {
    try {
      const jsObj = getJsObj(download.data);
      const list = jsObj.query.backlinks;
      let html = [];
      if (!list) {
        return popupString("No backlinks found");
      }
      var _iterator13 = _createForOfIteratorHelper(list), _step13;
      try {
        for (_iterator13.s(); !(_step13 = _iterator13.n()).done; ) {
          const element = _step13.value;
          const t = new Title(element.title);
          html.push('<a href="'.concat(pg.wiki.titlebase).concat(t.urlString(), '">').concat(t.toString().entify(), "</a>"));
        }
      } catch (err) {
        _iterator13.e(err);
      } finally {
        _iterator13.f();
      }
      html = html.join(", ");
      if (jsObj.continue && jsObj.continue.blcontinue) {
        html += popupString(" and more");
      }
      return html;
    } catch {
      return "backlinksPreviewHTML went wonky";
    }
  };
  pg.fn.APIsharedImagePagePreviewHTML = (obj) => {
    log("APIsharedImagePagePreviewHTML");
    const popupid = obj.requestid;
    if (obj.query && obj.query.pages) {
      const page = anyChild(obj.query.pages);
      const content = page && page.revisions && page.revisions[0].contentmodel === "wikitext" ? page.revisions[0].content : null;
      if (typeof content === "string" && pg && pg.current && pg.current.link && pg.current.link.navpopup) {
        const p = new Previewmaker(content, pg.current.link.navpopup.article, pg.current.link.navpopup);
        p.makePreview();
        setPopupHTML(p.html, "popupSecondPreview", popupid);
      }
    }
  };
  const APIimagepagePreviewHTML = (article, download, navpop) => {
    try {
      const jsObj = getJsObj(download.data);
      const page = anyChild(jsObj.query.pages);
      const content = page && page.revisions && page.revisions[0].contentmodel === "wikitext" ? page.revisions[0].content : null;
      let ret = "";
      let alt = "";
      try {
        [{
          alt
        }] = navpop.parentAnchor.childNodes;
      } catch {
      }
      if (alt) {
        ret = "".concat(ret, "<hr><b>").concat(popupString("Alt text:"), "</b> ").concat(pg.escapeQuotesHTML(alt));
      }
      if (typeof content === "string") {
        const p = prepPreviewmaker(content, article, navpop);
        p.makePreview();
        if (p.html) {
          ret += "<hr>".concat(p.html);
        }
        if (getValueOf("popupSummaryData")) {
          const info = getPageInfo(content, download);
          log(info);
          setPopupTrailer(info, navpop.idNumber);
        }
      }
      if (page && page.imagerepository === "shared") {
        const art = new Title(article);
        const encart = encodeURIComponent("File:".concat(art.stripNamespace()));
        const shared_url = "".concat(pg.wiki.apicommonsbase, "?format=json&formatversion=2&callback=pg.fn.APIsharedImagePagePreviewHTML&requestid=").concat(navpop.idNumber, "&action=query&prop=revisions&rvprop=content&titles=").concat(encart);
        ret = "".concat(ret, "<hr>").concat(popupString("Image from Commons"), ': <a href="').concat(pg.wiki.commonsbase, "?title=").concat(encart, '">').concat(popupString("Description page"), "</a>");
        mw.loader.load(shared_url);
      }
      showAPIPreview("imagelinks", APIimagelinksPreviewHTML(article, download), navpop.idNumber, download);
      return ret;
    } catch {
      return "API imagepage preview failed :(";
    }
  };
  const APIimagelinksPreviewHTML = (_article, download) => {
    try {
      const jsobj = getJsObj(download.data);
      const list = jsobj.query.imageusage;
      if (list) {
        const ret = [];
        var _iterator14 = _createForOfIteratorHelper(list), _step14;
        try {
          for (_iterator14.s(); !(_step14 = _iterator14.n()).done; ) {
            const element = _step14.value;
            ret.push(element.title);
          }
        } catch (err) {
          _iterator14.e(err);
        } finally {
          _iterator14.f();
        }
        if (ret.length === 0) {
          return popupString("No image links found");
        }
        return "<h2>".concat(popupString("File links"), "</h2>").concat(linkList(ret));
      }
      return popupString("No image links found");
    } catch {
      return "Image links preview generation failed :(";
    }
  };
  const APIcategoryPreviewHTML = (_article, download) => {
    try {
      const jsobj = getJsObj(download.data);
      const list = jsobj.query.categorymembers;
      let ret = [];
      var _iterator15 = _createForOfIteratorHelper(list), _step15;
      try {
        for (_iterator15.s(); !(_step15 = _iterator15.n()).done; ) {
          const element = _step15.value;
          ret.push(element.title);
        }
      } catch (err) {
        _iterator15.e(err);
      } finally {
        _iterator15.f();
      }
      if (ret.length === 0) {
        return popupString("Empty category");
      }
      ret = "<h2>".concat(tprintf("Category members (%s shown)", [ret.length]), "</h2>").concat(linkList(ret));
      if (jsobj.continue && jsobj.continue.cmcontinue) {
        ret += popupString(" and more");
      }
      return ret;
    } catch {
      return "Category preview failed :(";
    }
  };
  const APIuserInfoPreviewHTML = (_article, download) => {
    let ret = [];
    let queryobj = {};
    try {
      queryobj = getJsObj(download.data).query;
    } catch {
      return "Userinfo preview failed :(";
    }
    const user = anyChild(queryobj.users);
    if (user) {
      const {
        globaluserinfo
      } = queryobj;
      if (user.invalid === "") {
        ret.push(popupString("Invalid user"));
      } else if (user.missing === "") {
        ret.push(popupString("Not a registered username"));
      }
      if (user.blockedby) {
        if (user.blockpartial) {
          ret.push("<b>".concat(popupString("Has blocks"), "</b>"));
        } else {
          ret.push("<b>".concat(popupString("BLOCKED"), "</b>"));
        }
      }
      if (globaluserinfo && ("locked" in globaluserinfo || "hidden" in globaluserinfo)) {
        let lockedSulAccountIsAttachedToThis = true;
        for (let i = 0; globaluserinfo.unattached && i < globaluserinfo.unattached.length; i++) {
          if (globaluserinfo.unattached[i].wiki === mw.config.get("wgDBname")) {
            lockedSulAccountIsAttachedToThis = false;
            break;
          }
        }
        if (lockedSulAccountIsAttachedToThis) {
          if ("locked" in globaluserinfo) {
            ret.push("<b><i>".concat(popupString("LOCKED"), "</i></b>"));
          }
          if ("hidden" in globaluserinfo) {
            ret.push("<b><i>".concat(popupString("HIDDEN"), "</i></b>"));
          }
        }
      }
      if (getValueOf("popupShowGender") && user.gender) {
        switch (user.gender) {
          case "male":
            ret.push("".concat(popupString("he/him"), " · "));
            break;
          case "female":
            ret.push("".concat(popupString("she/her"), " · "));
            break;
        }
      }
      if (user.groups) {
        var _iterator16 = _createForOfIteratorHelper(user.groups), _step16;
        try {
          for (_iterator16.s(); !(_step16 = _iterator16.n()).done; ) {
            const groupName = _step16.value;
            if (!["*", "user", "autoconfirmed"].includes(groupName)) {
              ret.push(pg.escapeQuotesHTML(mw.message("group-".concat(groupName, "-member"), user.gender).text()));
            }
          }
        } catch (err) {
          _iterator16.e(err);
        } finally {
          _iterator16.f();
        }
      }
      if (globaluserinfo && globaluserinfo.groups) {
        var _iterator17 = _createForOfIteratorHelper(globaluserinfo.groups), _step17;
        try {
          for (_iterator17.s(); !(_step17 = _iterator17.n()).done; ) {
            const groupName = _step17.value;
            ret.push(
              // Messages that can be used here:
              // * see [[Special:PrefixIndex/MediaWiki:Group-]]
              // * for more information
              "<i>".concat(pg.escapeQuotesHTML(mw.message("group-".concat(groupName, "-member"), user.gender).text()), "</i>")
            );
          }
        } catch (err) {
          _iterator17.e(err);
        } finally {
          _iterator17.f();
        }
      }
      if (user.registration) {
        var _user$editcount;
        ret.push(pg.escapeQuotesHTML(((_user$editcount = user.editcount) !== null && _user$editcount !== void 0 ? _user$editcount : "0") + popupString(" edits since: ") + (user.registration ? formattedDate(new Date(user.registration)) : "")));
      }
    }
    if (queryobj.usercontribs && queryobj.usercontribs.length > 0) {
      ret.push(popupString("last edit on ") + formattedDate(new Date(queryobj.usercontribs[0].timestamp)));
    }
    if (queryobj.blocks) {
      ret.push(popupString("IP user"));
      for (let l = 0; l < queryobj.blocks.length; l++) {
        let rbstr = queryobj.blocks[l].rangestart === queryobj.blocks[l].rangeend ? "BLOCK" : "RANGEBLOCK";
        rbstr = Array.isArray(queryobj.blocks[l].restrictions) ? "".concat(rbstr, "ED") : "Has ".concat(rbstr.toLowerCase(), "s");
        ret.push("<b>".concat(popupString(rbstr), "</b>"));
      }
    }
    for (let m = 0; m < ret.length - 1; m++) {
      if (ret[m].length > 3 && ret[m].slice(Math.max(0, ret[m].length - 3)) === " · ") {
        ret[m] += ret[m + 1];
        ret.splice(m + 1, 1);
        m--;
      }
    }
    ret = "<hr>".concat(ret.join(", "));
    return ret;
  };
  const APIcontribsPreviewHTML = (article, download, navpop) => {
    return APIhistoryPreviewHTML(article, download, navpop, true);
  };
  const APIhistoryPreviewHTML = (article, download, _navpop, reallyContribs) => {
    try {
      const jsobj = getJsObj(download.data);
      let edits = [];
      edits = reallyContribs ? jsobj.query.usercontribs : anyChild(jsobj.query.pages).revisions;
      const ret = editPreviewTable(article, edits, reallyContribs);
      return ret;
    } catch {
      return "History preview failed :-(";
    }
  };
  const setupDebugging = () => {
    if (window.popupDebug) {
      window.log = (x) => {
        console.log(x);
      };
      window.errlog = (x) => {
        console.error("[Popups] ".concat(x));
      };
      log("Initializing logger");
    } else {
      window.log = () => {
      };
      window.errlog = () => {
      };
    }
  };
  const loadImage = (image, navpop) => {
    if (typeof image.stripNamespace !== "function") {
      void mw.notify("loadImages bad", {
        tag: "popups",
        type: "error"
      });
    }
    if (!getValueOf("popupImages")) {
      return;
    }
    if (!isValidImageName(image.toString())) {
      return false;
    }
    const art = image.urlString();
    let url = "".concat(pg.wiki.apiwikibase, "?format=json&formatversion=2&action=query");
    url += "&prop=imageinfo&iiprop=url|mime&iiurlwidth=".concat(getValueOf("popupImageSizeLarge"));
    url += "&titles=".concat(art);
    pendingNavpopTask(navpop);
    const callback = (d) => {
      popupsInsertImage(navpop.idNumber, navpop, d);
    };
    const go = () => {
      getPageWithCaching(url, callback, navpop);
      return true;
    };
    if (navpop.visible || !getValueOf("popupLazyDownloads")) {
      go();
    } else {
      navpop.addHook(go, "unhide", "after", "DOWNLOAD_IMAGE_QUERY_DATA");
    }
  };
  const popupsInsertImage = (id, _navpop, download) => {
    log("popupsInsertImage");
    let imageinfo;
    try {
      const jsObj = getJsObj(download.data);
      const imagepage = anyChild(jsObj.query.pages);
      if (imagepage.imageinfo === void 0) {
        return;
      }
      [imageinfo] = imagepage.imageinfo;
    } catch {
      log("popupsInsertImage failed :(");
      return;
    }
    const popupImage = document.querySelector("#popupImg".concat(id));
    if (!popupImage) {
      log("could not find insertion point for image");
      return;
    }
    popupImage.width = getValueOf("popupImageSize");
    popupImage.style.display = "inline";
    if (imageinfo.thumburl) {
      popupImage.src = imageinfo.thumburl;
    } else if (imageinfo.mime.indexOf("image") === 0) {
      popupImage.src = imageinfo.url;
      log("a thumb could not be found, using original image");
    } else {
      log("fullsize imagethumb, but not sure if it's an image");
    }
    const a = document.querySelector("#popupImageLink".concat(id));
    if (a === null) {
      return null;
    }
    switch (getValueOf("popupThumbAction")) {
      case "imagepage":
        if (pg.current.article.namespaceId() !== pg.nsImageId) {
          a.href = imageinfo.descriptionurl;
          popTipsSoonFn("popupImage".concat(id))();
          break;
        }
      /* falls through */
      case "sizetoggle":
        a.onclick = toggleSize;
        a.title = popupString("Toggle image size");
        return;
      case "linkfull":
        a.href = imageinfo.url;
        a.title = popupString("Open full-size image");
    }
  };
  const toggleSize = function toggleSize2() {
    const self = this;
    if (!self) {
      void mw.notify("self is null :/", {
        tag: "popups",
        type: "error"
      });
      return;
    }
    const img = self.firstChild;
    if (!img) {
      void mw.notify("img is null :/", {
        tag: "popups",
        type: "error"
      });
      return;
    }
    img.style.width = !img.style.width || img.style.width === "" ? "100%" : "";
  };
  const getValidImageFromWikiText = (wikiText) => {
    let matched;
    let match;
    const t = removeMatchesUnless(wikiText, /(<!--[\S\s]*?-->)/, 1, /^<!--[^[]*popup/i);
    while ((match = pg.re.image.exec(t)) !== null) {
      const m = match[2] || match[6];
      if (isValidImageName(m)) {
        matched = m;
        break;
      }
    }
    pg.re.image.lastIndex = 0;
    if (!matched) {
      return null;
    }
    return "".concat(mw.config.get("wgFormattedNamespaces")[pg.nsImageId], ":").concat(upcaseFirst(matched));
  };
  const removeMatchesUnless = (str, re1, parencount, re2) => {
    const split = str.split(re1);
    const c = parencount + 1;
    for (let i = 0; i < split.length; ++i) {
      if (i % c === 0 || re2.test(split[i])) {
        continue;
      }
      split[i] = "";
    }
    return split.join("");
  };
  const setNamespaces = () => {
    pg.nsSpecialId = -1;
    pg.nsMainspaceId = 0;
    pg.nsImageId = 6;
    pg.nsUserId = 2;
    pg.nsUsertalkId = 3;
    pg.nsCategoryId = 14;
    pg.nsTemplateId = 10;
  };
  const setRedirs = () => {
    const r = "redirect";
    const R = "REDIRECT";
    const redirLists = {
      ar: [R, "تحويل"],
      be: [r, "перанакіраваньне"],
      bg: [r, "пренасочване", "виж"],
      bs: [r, "Preusmjeri", "preusmjeri", "PREUSMJERI"],
      bn: [R, "পুনর্নির্দেশ"],
      cs: [R, "PŘESMĚRUJ"],
      cy: [r, "ail-cyfeirio"],
      de: [R, "WEITERLEITUNG"],
      el: [R, "ΑΝΑΚΑΤΕΥΘΥΝΣΗ"],
      eo: [R, "ALIDIREKTU", "ALIDIREKTI"],
      es: [R, "REDIRECCIÓN"],
      et: [r, "suuna"],
      ga: [r, "athsheoladh"],
      gl: [r, "REDIRECCIÓN", "REDIRECIONAMENTO"],
      he: [R, "הפניה"],
      hu: [R, "ÁTIRÁNYÍTÁS"],
      is: [r, "tilvísun", "TILVÍSUN"],
      it: [R, "RINVIA", "Rinvia"],
      ja: [R, "転送"],
      mk: [r, "пренасочување", "види"],
      nds: [r, "wiederleiden"],
      "nds-nl": [R, "DEURVERWIEZING", "DUURVERWIEZING"],
      nl: [R, "DOORVERWIJZING"],
      nn: [r, "omdiriger"],
      pl: [R, "PATRZ", "PRZEKIERUJ", "TAM"],
      pt: [R, "redir"],
      ru: [R, "ПЕРЕНАПРАВЛЕНИЕ", "ПЕРЕНАПР"],
      sk: [r, "presmeruj"],
      sr: [r, "Преусмери", "преусмери", "ПРЕУСМЕРИ", "Preusmeri", "preusmeri", "PREUSMERI"],
      tt: [R, "yünältü", "перенаправление", "перенапр"],
      uk: [R, "ПЕРЕНАПРАВЛЕННЯ", "ПЕРЕНАПР"],
      vi: [r, "đổi"],
      yi: [R, "ווייטערפירן"],
      zh: [R, "重定向"]
      // no comma
    };
    const redirList = redirLists[pg.wiki.lang] || [r, R];
    pg.re.redirect = new RegExp("^\\s*[#](".concat(redirList.join("|"), ").*?\\[{2}([^\\|\\]]*)(|[^\\]]*)?\\]{2}\\s*(.*)"), "i");
  };
  const setInterwiki = () => {
    if (pg.wiki.wikimedia) {
      pg.wiki.interwiki = "aa|ab|ace|af|ak|als|am|an|ang|ar|arc|arz|as|ast|av|ay|az|ba|bar|bat-smg|bcl|be|be-x-old|bg|bh|bi|bjn|bm|bn|bo|bpy|br|bs|bug|bxr|ca|cbk-zam|cdo|ce|ceb|ch|cho|chr|chy|ckb|co|cr|crh|cs|csb|cu|cv|cy|da|de|diq|dsb|dv|dz|ee|el|eml|en|eo|es|et|eu|ext|fa|ff|fi|fiu-vro|fj|fo|fr|frp|frr|fur|fy|ga|gag|gan|gd|gl|glk|gn|got|gu|gv|ha|hak|haw|he|hi|hif|ho|hr|hsb|ht|hu|hy|hz|ia|id|ie|ig|ii|ik|ilo|io|is|it|iu|ja|jbo|jv|ka|kaa|kab|kbd|kg|ki|kj|kk|kl|km|kn|ko|koi|kr|krc|ks|ksh|ku|kv|kw|ky|la|lad|lb|lbe|lg|li|lij|lmo|ln|lo|lt|ltg|lv|map-bms|mdf|mg|mh|mhr|mi|mk|ml|mn|mo|mr|mrj|ms|mt|mus|mwl|my|myv|mzn|na|nah|nap|nds|nds-nl|ne|new|ng|nl|nn|no|nov|nrm|nv|ny|oc|om|or|os|pa|pag|pam|pap|pcd|pdc|pfl|pi|pih|pl|pms|pnb|pnt|ps|pt|qu|rm|rmy|rn|ro|roa-rup|roa-tara|ru|rue|rw|sa|sah|sc|scn|sco|sd|se|sg|sh|si|simple|sk|sl|sm|sn|so|sq|sr|srn|ss|st|stq|su|sv|sw|szl|ta|te|tet|tg|th|ti|tk|tl|tn|to|tpi|tr|ts|tt|tum|tw|ty|udm|ug|uk|ur|uz|ve|vec|vi|vls|vo|wa|war|wo|wuu|xal|xh|yi|yo|za|zea|zh|zh-classical|zh-min-nan|zh-yue|zu";
      pg.re.interwiki = new RegExp("^".concat(pg.wiki.interwiki, ":"));
    } else {
      pg.wiki.interwiki = null;
      pg.re.interwiki = /^$/;
    }
  };
  const nsRe = (namespaceId) => {
    const imageNamespaceVariants = [];
    for (var _i2 = 0, _Object$entries2 = Object.entries(mw.config.get("wgNamespaceIds")); _i2 < _Object$entries2.length; _i2++) {
      const [_localizedNamespaceLc, _namespaceId] = _Object$entries2[_i2];
      if (_namespaceId !== namespaceId) {
        continue;
      }
      const localizedNamespaceLc = upcaseFirst(_localizedNamespaceLc);
      imageNamespaceVariants.push(mw.util.escapeRegExp(localizedNamespaceLc).split(" ").join("[ _]"), mw.util.escapeRegExp(encodeURI(localizedNamespaceLc)));
    }
    return "(?:".concat(imageNamespaceVariants.join("|"), ")");
  };
  const nsReImage = () => {
    return nsRe(pg.nsImageId);
  };
  const getEditboxSelection = () => {
    let editbox;
    try {
      editbox = document.editform.wpTextbox1;
    } catch {
      return;
    }
    if (document.selection) {
      return document.selection.createRange().text;
    }
    const selStart = editbox.selectionStart;
    const selEnd = editbox.selectionEnd;
    return editbox.value.substring(selStart, selEnd);
  };
  const doSelectionPopup = () => {
    const sel = getEditboxSelection();
    const open = sel.indexOf("[[");
    const pipe = sel.indexOf("|");
    const close = sel.indexOf("]]");
    if (open === -1 || pipe === -1 && close === -1) {
      return;
    }
    if (pipe !== -1 && open > pipe || close !== -1 && open > close) {
      return;
    }
    const article = new Title(sel.substring(open + 2, pipe < 0 ? close : pipe));
    if (getValueOf("popupOnEditSelection") === "boxpreview") {
      return doSeparateSelectionPopup(sel, article);
    }
    if (close > 0 && sel.slice(Math.max(0, close + 2)).includes("[[")) {
      return;
    }
    const a = document.createElement("a");
    a.href = pg.wiki.titlebase + article.urlString();
    mouseOverWikiLink2(a);
    if (a.navpopup) {
      a.navpopup.addHook(() => {
        runStopPopupTimer(a.navpopup);
      }, "unhide", "after");
    }
  };
  const doSeparateSelectionPopup = (str, article) => {
    let div = document.querySelector("#selectionPreview");
    if (!div) {
      div = document.createElement("div");
      div.id = "selectionPreview";
      try {
        const box = document.editform.wpTextbox1;
        box.parentNode.insertBefore(div, box);
      } catch {
        return;
      }
    }
    const p = prepPreviewmaker(str, article, newNavpopup(document.createElement("a"), article));
    p.makePreview();
    if (p.html) {
      div.innerHTML = p.html;
    }
    div.ranSetupTooltipsAlready = false;
    popTipsSoonFn("selectionPreview")();
  };
  class Mousetracker {
    constructor() {
      this.loopDelay = 400;
      this.timer = null;
      this.active = false;
      this.dirty = true;
      this.hooks = [];
    }
    /**
     * Adds a hook, to be called when we get events.
     *
     * @param {Function} f A function which is called as
     * <code>f(x,y)</code>. It should return <code>true</code> when it
     * wants to be removed, and <code>false</code> otherwise.
     */
    addHook(f) {
      this.hooks.push(f);
    }
    /**
     * Runs hooks, passing them the x
     * and y coords of the mouse.  Hook functions that return true are
     * passed to {@source Mousetracker#removeHooks} for removal.
     *
     * @private
     */
    runHooks() {
      if (!this.hooks || this.hooks.length === 0) {
        return;
      }
      let remove = false;
      const removeObj = {};
      const {
        x
      } = this;
      const {
        y
      } = this;
      const len = this.hooks.length;
      for (let i = 0; i < len; ++i) {
        if (this.hooks[i](x, y) === true) {
          remove = true;
          removeObj[i] = true;
        }
      }
      if (remove) {
        this.removeHooks(removeObj);
      }
    }
    /**
     * Removes hooks.
     *
     * @private
     * @param {Object} removeObj An object whose keys are the index
     * numbers of functions for removal, with values that evaluate to true
     */
    removeHooks(removeObj) {
      const newHooks = [];
      const len = this.hooks.length;
      for (let i = 0; i < len; ++i) {
        if (!removeObj[i]) {
          newHooks.push(this.hooks[i]);
        }
      }
      this.hooks = newHooks;
    }
    /**
     * Event listener for mouse wiggles.
     * We simply grab the event, set x and y and run the hooks.
     * This makes the cpu all hot and bothered :-(
     *
     * @private
     * @param {Event} e Mousemove event
     */
    track(e) {
      e || (e = window.event);
      let x;
      let y;
      if (e) {
        if (e.pageX) {
          x = e.pageX;
          y = e.pageY;
        } else if (e.clientX === void 0) {
          return;
        } else {
          let left;
          let top;
          const docElt = document.documentElement;
          if (docElt) {
            left = docElt.scrollLeft;
          }
          left || (left = document.querySelector("body").scrollLeft || document.scrollLeft || 0);
          if (docElt) {
            top = docElt.scrollTop;
          }
          top || (top = document.querySelector("body").scrollTop || document.scrollTop || 0);
          x = e.clientX + left;
          y = e.clientY + top;
        }
        this.setPosition(x, y);
      }
    }
    /**
     * Sets the x and y coordinates stored and takes appropriate action,
     * running hooks as appropriate.
     *
     * @param {Integer} x, y Screen coordinates to set
     * @param {number} x
     * @param {number} y
     */
    setPosition(x, y) {
      this.x = x;
      this.y = y;
      if (this.dirty || this.hooks.length === 0) {
        this.dirty = false;
        return;
      }
      if (typeof this.lastHook_x !== "number") {
        this.lastHook_x = -100;
        this.lastHook_y = -100;
      }
      let diff2 = (this.lastHook_x - x) * (this.lastHook_y - y);
      diff2 = diff2 >= 0 ? diff2 : -diff2;
      if (diff2 > 1) {
        this.lastHook_x = x;
        this.lastHook_y = y;
        if (this.dirty) {
          this.dirty = false;
        } else {
          this.runHooks();
        }
      }
    }
    /**
     * Sets things in motion, unless they are already that is, registering an event listener on
     * <code>document.onmousemove</code>. A half-hearted attempt is made to preserve the old event
     * listener if there is one.
     */
    enable() {
      if (this.active) {
        return;
      }
      this.active = true;
      this.savedListener = document.onmousemove;
      const self = this;
      document.onmousemove = (e) => {
        self.track(e);
      };
      if (this.loopDelay) {
        this.timer = setInterval(() => {
          self.runHooks();
        }, this.loopDelay);
      }
    }
    /**
     * Disables the tracker, removing the event listener.
     */
    disable() {
      if (!this.active) {
        return;
      }
      if (typeof this.savedListener === "function") {
        document.onmousemove = this.savedListener;
      } else {
        delete document.onmousemove;
      }
      if (this.timer) {
        clearInterval(this.timer);
      }
      this.active = false;
    }
  }
  class Navpopup {
    constructor() {
      this.uid = Navpopup.uid++;
      this.visible = false;
      this.noshow = false;
      this.hooks = {
        create: [],
        unhide: [],
        hide: []
      };
      this.hookIds = {};
      this.downloads = [];
      this.pending = null;
      this.fuzz = 5;
      this.constrained = true;
      this.width = 0;
      this.height = 0;
      this.mainDiv = null;
      this.createMainDiv();
    }
    /**
     * Retrieves the {@source #visible} attribute, indicating whether the popup is currently visible.
     *
     * @type boolean
     */
    isVisible() {
      return this.visible;
    }
    /**
     * Repositions popup using CSS style.
     *
     * @private
     * @param {integer} x x-coordinate (px)
     * @param {integer} y y-coordinate (px)
     * @param {boolean} noLimitHor Don't call {@source #limitHorizontalPosition}
     */
    reposition(x, y, noLimitHor) {
      log("reposition(".concat(x, ",").concat(y, ",").concat(noLimitHor, ")"));
      if (x !== void 0 && x !== null) {
        this.left = x;
      }
      if (y !== void 0 && y !== null) {
        this.top = y;
      }
      if (this.left !== void 0 && this.top !== void 0) {
        this.mainDiv.style.left = "".concat(this.left, "px");
        this.mainDiv.style.top = "".concat(this.top, "px");
      }
      if (!noLimitHor) {
        this.limitHorizontalPosition();
      }
    }
    /**
     * Prevents popups from being in silly locations. Hopefully.
     * Should not be run if {@source #constrained} is true.
     *
     * @private
     */
    limitHorizontalPosition() {
      if (!this.constrained || this.tooWide) {
        return;
      }
      this.updateDimensions();
      const x = this.left;
      const w = this.width;
      const cWidth = document.querySelector("body").clientWidth;
      if (x + w >= cWidth || x > 0 && this.maxWidth && this.width < this.maxWidth && this.height > this.width && x > cWidth - this.maxWidth) {
        this.mainDiv.style.left = "-10000px";
        this.mainDiv.style.width = "".concat(this.maxWidth, "px");
        const naturalWidth = Number.parseInt(this.mainDiv.offsetWidth, 10);
        let newLeft = cWidth - naturalWidth - 1;
        if (newLeft < 0) {
          newLeft = 0;
          this.tooWide = true;
        }
        log("limitHorizontalPosition: moving to (".concat(newLeft, ",").concat(this.top, "); naturalWidth=").concat(naturalWidth, ", clientWidth=").concat(cWidth));
        this.reposition(newLeft, null, true);
      }
    }
    /**
     * Brings popup to the top of the z-order.
     * We increment the {@source #highest} property of the contructor here.
     *
     * @private
     */
    raise() {
      this.mainDiv.style.zIndex = Navpopup.highest + 1;
      ++Navpopup.highest;
    }
    /**
     * Shows the popup provided {@source #noshow} is not true.
     * Updates the position, brings the popup to the top of the z-order and unhides it.
     */
    show() {
      if (this.noshow) {
        return;
      }
      this.reposition();
      this.raise();
      this.unhide();
    }
    /**
     * Checks to see if the mouse pointer has
     * stabilised (checking every <code>time</code>/2 milliseconds) and runs the
     * {@source #show} method if it has.
     *
     * @param {integer} time The minimum time (ms) before the popup may be shown.
     */
    showSoonIfStable(time) {
      log("showSoonIfStable, time=".concat(time));
      if (this.visible) {
        return;
      }
      this.noshow = false;
      this.stable_x = -1e4;
      this.stable_y = -1e4;
      const stableShow = () => {
        log("stableShow called");
        const new_x = Navpopup.tracker.x;
        const new_y = Navpopup.tracker.y;
        const dx = self.stable_x - new_x;
        const dy = self.stable_y - new_y;
        const fuzz2 = 0;
        if (dx * dx <= fuzz2 && dy * dy <= fuzz2) {
          log("mouse is stable");
          clearInterval(self.showSoonStableTimer);
          self.reposition(new_x + 2, new_y + 2);
          self.show();
          self.limitHorizontalPosition();
          return;
        }
        self.stable_x = new_x;
        self.stable_y = new_y;
      };
      const self = this;
      this.showSoonStableTimer = setInterval(stableShow, time / 2);
    }
    /**
     * Sets the {@source #noshow} flag and hides the popup. This should be called
     * when the mouse leaves the link before
     * (or after) it's actually been displayed.
     */
    banish() {
      log("banish called");
      this.noshow = true;
      if (this.showSoonStableTimer) {
        log("clearing showSoonStableTimer");
        clearInterval(this.showSoonStableTimer);
      }
      this.hide();
    }
    /**
     * Runs hooks added with {@source #addHook}.
     *
     * @private
     * @param {string} key Key name of the {@source #hooks} array - one of 'create', 'unhide', 'hide'
     * @param {string} when Controls exactly when the hook is run: either 'before' or 'after'
     */
    runHooks(key, when) {
      if (!this.hooks[key]) {
        return;
      }
      const keyHooks = this.hooks[key];
      const len = keyHooks.length;
      for (let i = 0; i < len; ++i) {
        if (keyHooks[i] && keyHooks[i].when === when && Reflect.apply(keyHooks[i].hook, this, [])) {
          if (keyHooks[i].hookId) {
            delete this.hookIds[keyHooks[i].hookId];
          }
          keyHooks[i] = null;
        }
      }
    }
    /**
     * Adds a hook to the popup. Hook functions are run with <code>this</code> set to refer to the
     * Navpopup instance, and no arguments.
     *
     * @param {Function} hook The hook function. Functions that return true are deleted.
     * @param {string} key Key name of the {@source #hooks} array - one of 'create', 'unhide', 'hide'
     * @param {string} when Controls exactly when the hook is run: either 'before' or 'after'
     * @param {string} uid A truthy string identifying the hook function; if it matches another hook
     * in this position, it won't be added again.
     */
    addHook(hook, key, when, uid) {
      when || (when = "after");
      if (!this.hooks[key]) {
        return;
      }
      let hookId;
      if (uid) {
        hookId = [key, when, uid].join("|");
        if (this.hookIds[hookId]) {
          return;
        }
        this.hookIds[hookId] = true;
      }
      this.hooks[key].push({
        hook,
        when,
        hookId
      });
    }
    /**
     * Creates the main DIV element, which contains all the actual popup content.
     * Runs hooks with key 'create'.
     *
     * @private
     */
    createMainDiv() {
      var _this$className;
      if (this.mainDiv) {
        return;
      }
      this.runHooks("create", "before");
      const mainDiv = document.createElement("div");
      const self = this;
      mainDiv.onclick = (e) => {
        self.onclickListener(e);
      };
      mainDiv.className = (_this$className = this.className) !== null && _this$className !== void 0 ? _this$className : "navpopup_maindiv";
      mainDiv.id = mainDiv.className + this.uid;
      mainDiv.style.position = "absolute";
      mainDiv.style.minWidth = "350px";
      mainDiv.style.display = "none";
      mainDiv.className = "navpopup";
      mainDiv.navpopup = this;
      this.mainDiv = mainDiv;
      document.querySelector("body").append(mainDiv);
      this.runHooks("create", "after");
    }
    /**
     * Calls the {@source #raise} method.
     *
     * @private
     */
    onclickListener() {
      this.raise();
    }
    /**
     * Makes the popup draggable, using a {@source Drag} object.
     *
     * @param {string} handleName
     * @private
     */
    makeDraggable(handleName) {
      if (!this.mainDiv) {
        this.createMainDiv();
      }
      const drag = new Drag();
      if (!handleName) {
        drag.startCondition = (e) => {
          try {
            if (!e.shiftKey) {
              return false;
            }
          } catch {
            return false;
          }
          return true;
        };
      }
      let dragHandle;
      if (handleName) {
        dragHandle = document.querySelector("#".concat(handleName));
      }
      dragHandle || (dragHandle = this.mainDiv);
      const self = this;
      drag.endHook = (x, y) => {
        Navpopup.tracker.dirty = true;
        self.reposition(x, y);
      };
      drag.init(dragHandle, this.mainDiv);
    }
    /**
     * Hides the popup using CSS. Runs hooks with key 'hide'.
     * Sets {@source #visible} appropriately.
     * {@source #banish} should be called externally instead of this method.
     *
     * @private
     */
    hide() {
      this.runHooks("hide", "before");
      this.abortDownloads();
      if (this.visible !== void 0 && this.visible) {
        this.mainDiv.style.display = "none";
        this.visible = false;
      }
      this.runHooks("hide", "after");
    }
    /**
     * Shows the popup using CSS. Runs hooks with key 'unhide'.
     * Sets {@source #visible} appropriately.   {@source #show} should be called externally instead of this method.
     *
     * @private
     */
    unhide() {
      this.runHooks("unhide", "before");
      if (this.visible !== void 0 && !this.visible) {
        this.mainDiv.style.display = "inline";
        this.visible = true;
      }
      this.runHooks("unhide", "after");
    }
    /**
     * Sets the <code>innerHTML</code> attribute of the main div containing the popup content.
     *
     * @param {string} html The HTML to set.
     */
    setInnerHTML(html) {
      this.mainDiv.innerHTML = html;
    }
    /**
     * Updates the {@source #width} and {@source #height} attributes with the CSS properties.
     *
     * @private
     */
    updateDimensions() {
      this.width = Number.parseInt(this.mainDiv.offsetWidth, 10);
      this.height = Number.parseInt(this.mainDiv.offsetHeight, 10);
    }
    /**
     * Checks if the point (x,y) is within {@source #fuzz} of the
     * {@source #mainDiv}.
     *
     * @param {integer} x x-coordinate (px)
     * @param {integer} y y-coordinate (px)
     * @type boolean
     */
    isWithin(x, y) {
      if (!this.visible) {
        return false;
      }
      this.updateDimensions();
      const fuzz = this.fuzz || 0;
      return x + fuzz >= this.left && x - fuzz <= this.left + this.width && y + fuzz >= this.top && y - fuzz <= this.top + this.height;
    }
    /**
     * Adds a download to {@source #downloads}.
     *
     * @param {Downloader} download
     */
    addDownload(download) {
      if (!download) {
        return;
      }
      this.downloads.push(download);
    }
    /**
     * Aborts the downloads listed in {@source #downloads}.
     *
     * @see Downloader#abort
     */
    abortDownloads() {
      var _iterator18 = _createForOfIteratorHelper(this.downloads), _step18;
      try {
        for (_iterator18.s(); !(_step18 = _iterator18.n()).done; ) {
          const d = _step18.value;
          if (d && d.abort) {
            d.abort();
          }
        }
      } catch (err) {
        _iterator18.e(err);
      } finally {
        _iterator18.f();
      }
      this.downloads = [];
    }
  }
  Navpopup.uid = 0;
  Navpopup.highest = 1e3;
  Navpopup.tracker = new Mousetracker();
  const delFmt = (x) => {
    if (x.length === 0) {
      return "";
    }
    return "<del class='popupDiff'>".concat(x.join(""), "</del>");
  };
  const insFmt = (x) => {
    if (x.length === 0) {
      return "";
    }
    return "<ins class='popupDiff'>".concat(x.join(""), "</ins>");
  };
  const countCrossings = (a, b, i, eject) => {
    if (!b[i].row && b[i].row !== 0) {
      return -1;
    }
    let count = 0;
    var _iterator19 = _createForOfIteratorHelper(a.entries()), _step19;
    try {
      for (_iterator19.s(); !(_step19 = _iterator19.n()).done; ) {
        const [j, element] = _step19.value;
        if (!element.row && element.row !== 0) {
          continue;
        }
        if ((j - b[i].row) * (i - element.row) > 0) {
          if (eject) {
            return true;
          }
          count++;
        }
      }
    } catch (err) {
      _iterator19.e(err);
    } finally {
      _iterator19.f();
    }
    return count;
  };
  const shortenDiffString = function shortenDiffString2(str, context) {
    const re = /(<del[\S\s]*?<\/del>|<ins[\S\s]*?<\/ins>)/;
    const splitted = str.split(re);
    let ret = [""];
    for (let i = 0; i < splitted.length; i += 2) {
      if (splitted[i].length < 2 * context) {
        ret[ret.length - 1] += splitted[i];
        if (i + 1 < splitted.length) {
          ret[ret.length - 1] += splitted[i + 1];
        }
        continue;
      } else {
        if (i > 0) {
          ret[ret.length - 1] += splitted[i].slice(0, Math.max(0, context));
        }
        if (i + 1 < splitted.length) {
          ret.push(splitted[i].slice(Math.max(0, splitted[i].length - context)) + splitted[i + 1]);
        }
      }
    }
    while (ret.length > 0 && !ret[0]) {
      ret = ret.slice(1);
    }
    return ret;
  };
  const diffString = (o, n) => {
    let i;
    const oSplitted = o.split(/\b/);
    const nSplitted = n.split(/\b/);
    for (i = 0; i < oSplitted.length; ++i) {
      oSplitted[i] = oSplitted[i].entify();
    }
    for (i = 0; i < nSplitted.length; ++i) {
      nSplitted[i] = nSplitted[i].entify();
    }
    const out = diff(oSplitted, nSplitted);
    let str = "";
    let acc = [];
    let maxOutputPair = 0;
    for (i = 0; i < out.n.length; ++i) {
      if (out.n[i].paired) {
        if (maxOutputPair > out.n[i].row) {
          out.o[out.n[i].row] = out.o[out.n[i].row].text;
          out.n[i] = out.n[i].text;
        }
        if (maxOutputPair < out.n[i].row) {
          maxOutputPair = out.n[i].row;
        }
      }
    }
    for (i = 0; i < out.o.length && !out.o[i].paired; ++i) {
      acc.push(out.o[i]);
    }
    str += delFmt(acc);
    acc = [];
    for (i = 0; i < out.n.length; ++i) {
      while (i < out.n.length && !out.n[i].paired) {
        acc.push(out.n[i++]);
      }
      str += insFmt(acc);
      acc = [];
      if (i < out.n.length) {
        str += out.n[i].text;
        let m = out.n[i].row + 1;
        while (m < out.o.length && !out.o[m].paired) {
          acc.push(out.o[m++]);
        }
        str += delFmt(acc);
        acc = [];
      }
    }
    return str;
  };
  const jsReservedProperties = new RegExp("^(constructor|prototype|__((define|lookup)[GS]etter)__|eval|hasOwnProperty|propertyIsEnumerable|to(Source|String|LocaleString)|(un)?watch|valueOf)$");
  const diffBugAlert = function diffBugAlert2(word) {
    if (!diffBugAlert2.list[word]) {
      diffBugAlert2.list[word] = 1;
      void mw.notify("Bad word: ".concat(word, "\n\nPlease report this bug."), {
        tag: "popups",
        type: "error"
      });
    }
  };
  diffBugAlert.list = {};
  const makeDiffHashtable = (src) => {
    const ret = {};
    for (let i = 0; i < src.length; i++) {
      var _src$i, _ret$_src$i;
      if (jsReservedProperties.test(src[i])) {
        src[i] += "<!-- -->";
      }
      (_ret$_src$i = ret[_src$i = src[i]]) !== null && _ret$_src$i !== void 0 ? _ret$_src$i : ret[_src$i] = [];
      try {
        ret[src[i]].push(i);
      } catch {
        diffBugAlert(src[i]);
      }
    }
    return ret;
  };
  const diff = (o, n) => {
    const ns = makeDiffHashtable(n);
    const os = makeDiffHashtable(o);
    let i;
    for (i in ns) {
      if (ns[i].length === 1 && os[i] && os[i].length === 1) {
        n[ns[i][0]] = {
          text: n[ns[i][0]],
          row: os[i][0],
          paired: true
        };
        o[os[i][0]] = {
          text: o[os[i][0]],
          row: ns[i][0],
          paired: true
        };
      }
    }
    for (i = 0; i < n.length - 1; i++) {
      if (n[i].paired && !n[i + 1].paired && n[i].row + 1 < o.length && !o[n[i].row + 1].paired && n[i + 1] === o[n[i].row + 1]) {
        n[i + 1] = {
          text: n[i + 1],
          row: n[i].row + 1,
          paired: true
        };
        o[n[i].row + 1] = {
          text: o[n[i].row + 1],
          row: i + 1,
          paired: true
        };
      }
    }
    for (i = n.length - 1; i > 0; i--) {
      if (n[i].paired && !n[i - 1].paired && n[i].row > 0 && !o[n[i].row - 1].paired && n[i - 1] === o[n[i].row - 1]) {
        n[i - 1] = {
          text: n[i - 1],
          row: n[i].row - 1,
          paired: true
        };
        o[n[i].row - 1] = {
          text: o[n[i].row - 1],
          row: i - 1,
          paired: true
        };
      }
    }
    return {
      o,
      n
    };
  };
  const setSiteInfo = () => {
    if (window.popupLocalDebug) {
      pg.wiki.hostname = "furrywiki.org.cn";
    } else {
      pg.wiki.hostname = location.hostname;
    }
    pg.wiki.wikimedia = /(wiki([mp]edia|source|books|news|quote|versity|species|voyage|data)|metawiki|wiktionary|mediawiki)\.org/.test(pg.wiki.hostname);
    pg.wiki.wikia = /\.wikia\.com$/i.test(pg.wiki.hostname);
    pg.wiki.isLocal = pg.wiki.hostname.startsWith("localhost");
    pg.wiki.commons = pg.wiki.wikimedia && pg.wiki.hostname !== "commons.wikimedia.org" ? "commons.wikimedia.org" : null;
    pg.wiki.lang = mw.config.get("wgContentLanguage");
    const port = location.port ? ":".concat(location.port) : "";
    pg.wiki.sitebase = pg.wiki.hostname + port;
  };
  const setUserInfo = () => {
    const params = {
      action: "query",
      list: "users",
      ususers: mw.config.get("wgUserName"),
      usprop: "rights"
    };
    pg.user.canReview = false;
    if (getValueOf("popupReview")) {
      getMwApi().get(params).done((data) => {
        const [{
          rights
        }] = data.query.users;
        pg.user.canReview = rights.includes("review");
      });
    }
  };
  const fetchSpecialPageNames = () => {
    const params = {
      action: "query",
      format: "json",
      formatversion: "2",
      meta: "siteinfo",
      siprop: "specialpagealiases",
      uselang: "content",
      // cache for an hour
      smaxage: 3600,
      maxage: 3600
    };
    return getMwApi().get(params).then((data) => {
      pg.wiki.specialpagealiases = data.query.specialpagealiases;
    });
  };
  const setTitleBase = () => {
    const protocol = window.popupLocalDebug ? "http:" : location.protocol;
    pg.wiki.articlePath = mw.config.get("wgArticlePath").replace(/\/\$1/, "");
    pg.wiki.botInterfacePath = mw.config.get("wgScript");
    pg.wiki.APIPath = "".concat(mw.config.get("wgScriptPath"), "/api.php");
    const titletail = "".concat(pg.wiki.botInterfacePath, "?title=");
    pg.wiki.titlebase = "".concat(protocol, "//").concat(pg.wiki.sitebase).concat(titletail);
    pg.wiki.wikibase = "".concat(protocol, "//").concat(pg.wiki.sitebase).concat(pg.wiki.botInterfacePath);
    pg.wiki.apiwikibase = "".concat(protocol, "//").concat(pg.wiki.sitebase).concat(pg.wiki.APIPath);
    pg.wiki.articlebase = "".concat(protocol, "//").concat(pg.wiki.sitebase).concat(pg.wiki.articlePath);
    pg.wiki.commonsbase = "".concat(protocol, "//").concat(pg.wiki.commons).concat(pg.wiki.botInterfacePath);
    pg.wiki.apicommonsbase = "".concat(protocol, "//").concat(pg.wiki.commons).concat(pg.wiki.APIPath);
    pg.re.basenames = new RegExp("^(".concat(map(literalizeRegex, [pg.wiki.titlebase, pg.wiki.articlebase]).join("|"), ")"));
  };
  const setMainRegex = () => {
    const reStart = "[^:]*://";
    let preTitles = "".concat(literalizeRegex(mw.config.get("wgScriptPath")), "/(?:index[.]php|wiki[.]phtml)[?]title=");
    preTitles += "|".concat(literalizeRegex("".concat(pg.wiki.articlePath, "/")));
    const reEnd = "(".concat(preTitles, ")([^&?#]*)[^#]*(?:#(.+))?");
    pg.re.main = new RegExp(reStart + literalizeRegex(pg.wiki.sitebase) + reEnd);
  };
  const buildSpecialPageGroup = (specialPageObj) => {
    const variants = [];
    variants.push(mw.util.escapeRegExp(specialPageObj.realname), mw.util.escapeRegExp(encodeURI(specialPageObj.realname)));
    var _iterator20 = _createForOfIteratorHelper(specialPageObj.aliases), _step20;
    try {
      for (_iterator20.s(); !(_step20 = _iterator20.n()).done; ) {
        const alias = _step20.value;
        variants.push(mw.util.escapeRegExp(alias), mw.util.escapeRegExp(encodeURI(alias)));
      }
    } catch (err) {
      _iterator20.e(err);
    } finally {
      _iterator20.f();
    }
    return variants.join("|");
  };
  const setRegexps = () => {
    setMainRegex();
    const sp = nsRe(pg.nsSpecialId);
    pg.re.urlNoPopup = new RegExp("((title=|/)".concat(sp, "(?:%3A|:)|section=[0-9]|^#$)"));
    var _iterator21 = _createForOfIteratorHelper(pg.wiki.specialpagealiases), _step21;
    try {
      for (_iterator21.s(); !(_step21 = _iterator21.n()).done; ) {
        const specialpage = _step21.value;
        switch (specialpage.realname) {
          case "Contributions":
            pg.re.contribs = new RegExp("(title=|/)".concat(sp, "(?:%3A|:)(?:").concat(buildSpecialPageGroup(specialpage), ")(&target=|/|/").concat(nsRe(pg.nsUserId), ":)(.*)"), "i");
            break;
          case "Diff":
            pg.re.specialdiff = new RegExp("/".concat(sp, "(?:%3A|:)(?:").concat(buildSpecialPageGroup(specialpage), ")/([^?#]*)"), "i");
            break;
          case "Emailuser":
            pg.re.email = new RegExp("(title=|/)".concat(sp, "(?:%3A|:)(?:").concat(buildSpecialPageGroup(specialpage), ")(&target=|/|/(?:").concat(nsRe(pg.nsUserId), ":)?)(.*)"), "i");
            break;
          case "Whatlinkshere":
            pg.re.backlinks = new RegExp("(title=|/)".concat(sp, "(?:%3A|:)(?:").concat(buildSpecialPageGroup(specialpage), ")(&target=|/)([^&]*)"), "i");
            break;
        }
      }
    } catch (err) {
      _iterator21.e(err);
    } finally {
      _iterator21.f();
    }
    const im = nsReImage();
    pg.re.image = new RegExp("(^|\\[\\[)".concat(im, ": *([^|\\]]*[^|\\] ])").concat(String.raw(_templateObject4 || (_templateObject4 = _taggedTemplateLiteral(["([^0-9]]*([0-9]+) *px)?|(?:\n *[|]?|[|]) *"], ["([^0-9\\]]*([0-9]+) *px)?|(?:\\n *[|]?|[|]) *"]))), "(").concat(getValueOf("popupImageVarsRegexp"), ") *= *(?:\\[\\[ *)?(?:").concat(im, ":)?").concat(String.raw(_templateObject5 || (_templateObject5 = _taggedTemplateLiteral(["([^|]*?)(?:]])? *[|]? *\n"], ["([^|]*?)(?:\\]\\])? *[|]? *\\n"])))), "img");
    pg.re.imageBracketCount = 6;
    pg.re.category = new RegExp("\\[\\[".concat(nsRe(pg.nsCategoryId), ": *([^|\\]]*[^|\\] ]) *"), "i");
    pg.re.categoryBracketCount = 1;
    pg.re.ipUser = /^(?::(?::|(?::[\dA-Fa-f]{1,4}){1,7})|[\dA-Fa-f]{1,4}(?::[\dA-Fa-f]{1,4}){0,6}::|[\dA-Fa-f]{1,4}(?::[\dA-Fa-f]{1,4}){7})|(((25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d))$/;
    pg.re.stub = new RegExp(getValueOf("popupStubRegexp"), "im");
    pg.re.disambig = new RegExp(getValueOf("popupDabRegexp"), "im");
    pg.re.oldid = /[&?]oldid=([^&]*)/;
    pg.re.diff = /[&?]diff=([^&]*)/;
  };
  const setupCache = () => {
    pg.cache.pages = [];
  };
  const setMisc = () => {
    pg.current.link = null;
    pg.current.links = [];
    pg.current.linksHash = {};
    setupCache();
    pg.timer.checkPopupPosition = null;
    pg.counter.loop = 0;
    pg.idNumber = 0;
    pg.misc.decodeExtras = [
      {
        from: "%2C",
        to: ","
      },
      {
        from: "_",
        to: " "
      },
      {
        from: "%24",
        to: "$"
      },
      {
        from: "%26",
        to: "&"
      }
      // no ,
    ];
  };
  const getMwApi = () => {
    if (!pg.api.client) {
      pg.api.userAgent = "Navigation popups/1.0";
      pg.api.client = api;
    }
    return pg.api.client;
  };
  const setupPopups = function setupPopups2(callback) {
    if (setupPopups2.completed) {
      if (typeof callback === "function") {
        callback();
      }
      return;
    }
    fetchSpecialPageNames().then(() => {
      setupDebugging();
      setSiteInfo();
      setTitleBase();
      setOptions();
      setUserInfo();
      setNamespaces();
      setInterwiki();
      setRegexps();
      setRedirs();
      setMisc();
      setupLivePreview();
      setupTooltips();
      log("In setupPopups(), just called setupTooltips()");
      Navpopup.tracker.enable();
      setupPopups2.completed = true;
      if (typeof callback === "function") {
        callback();
      }
    });
  };
  const defaultNavlinkSpec = () => {
    let str = "";
    str += "<b><<mainlink|shortcut= >></b>";
    if (getValueOf("popupLastEditLink")) {
      str += "*<<lastEdit|shortcut=/>>|<<lastContrib>>|<<sinceMe>>if(oldid){|<<oldEdit>>|<<diffCur>>}";
    }
    str += "if(user){<br><<contribs|shortcut=c>>*<<userlog|shortcut=L|log>>";
    str += "if(ipuser){*<<arin>>}if(wikimedia){*<<count|shortcut=#>>}";
    str += "if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>|<<blocklog|log>>}}";
    const editstr = "<<edit|shortcut=e>>";
    const editOldidStr = "if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{".concat(editstr, "}");
    const historystr = "<<history|shortcut=h>>|<<editors|shortcut=E|>>";
    const watchstr = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
    str += "<br>if(talk){".concat(editOldidStr, "|<<new|shortcut=+>>*").concat(historystr, "*").concat(watchstr, "*<b><<article|shortcut=a>></b>|<<editArticle|edit>>}else{").concat(
      // not a talk page
      editOldidStr,
      "*"
    ).concat(historystr, "*").concat(watchstr, "*<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}");
    str += "<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>*<<move|shortcut=m>>";
    str += "if(admin){<br><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>>*<<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>>}";
    return str;
  };
  const navLinksHTML = (article, _hint, params) => {
    const str = '<span class="popupNavLinks">'.concat(defaultNavlinkSpec(), "</span>");
    return navlinkStringToHTML(str, article, params);
  };
  const expandConditionalNavlinkString = function expandConditionalNavlinkString2(s, article, z, recursionCount) {
    const {
      oldid
    } = z;
    const {
      rcid
    } = z;
    const {
      diff: diff2
    } = z;
    if (typeof recursionCount !== "number") {
      recursionCount = 0;
    }
    const conditionalSplitRegex = /(;?\s*if\s*\(\s*(\w*)\s*\)\s*{([^{}]*)}(\s*else\s*{([^{}]*?)}|))/i;
    const splitted = s.split(conditionalSplitRegex);
    const numParens = 5;
    let [ret] = splitted;
    for (let i = 1; i < splitted.length; i = i + numParens + 1) {
      const testString = splitted[i + 2 - 1];
      const trueString = splitted[i + 3 - 1];
      let falseString = splitted[i + 5 - 1];
      if (falseString === void 0 || !falseString) {
        falseString = "";
      }
      let testResult;
      switch (testString) {
        case "user":
          testResult = !!article.userName();
          break;
        case "talk":
          testResult = !article.talkPage();
          break;
        case "admin":
          testResult = !!getValueOf("popupAdminLinks");
          break;
        case "oldid":
          testResult = !!(oldid !== void 0 && oldid);
          break;
        case "rcid":
          testResult = !!(rcid !== void 0 && rcid);
          break;
        case "ipuser":
          testResult = !!article.isIpUser();
          break;
        case "mainspace_en":
          testResult = isInMainNamespace(article) && pg.wiki.hostname === "en.wikipedia.org";
          break;
        case "wikimedia":
          testResult = !!pg.wiki.wikimedia;
          break;
        case "diff":
          testResult = !!(diff2 !== void 0 && diff2);
          break;
      }
      switch (testResult) {
        case null:
          ret += splitted[i];
          break;
        case true:
          ret += trueString;
          break;
        case false:
          ret += falseString;
          break;
      }
      ret += splitted[i + numParens];
    }
    if (conditionalSplitRegex.test(ret) && recursionCount < 10) {
      return expandConditionalNavlinkString2(ret, article, z, recursionCount + 1);
    }
    return ret;
  };
  const navlinkStringToArray = (s, article, params) => {
    s = expandConditionalNavlinkString(s, article, params);
    const splitted = s.split(/<<(.*?)>>/);
    const ret = [];
    var _iterator22 = _createForOfIteratorHelper(splitted.entries()), _step22;
    try {
      for (_iterator22.s(); !(_step22 = _iterator22.n()).done; ) {
        const [i, element] = _step22.value;
        if (i % 2) {
          const t = new navlinkTag();
          const ss = element.split("|");
          [t.id] = ss;
          for (let j = 1; j < ss.length; ++j) {
            const sss = ss[j].split("=");
            if (sss.length > 1) {
              [, t[sss[0]]] = sss;
            } else {
              t.text = popupString(sss[0]);
            }
          }
          t.article = article;
          const {
            oldid
          } = params;
          const {
            rcid
          } = params;
          const {
            diff: diff2
          } = params;
          if (oldid !== void 0 && oldid !== null) {
            t.oldid = oldid;
          }
          if (rcid !== void 0 && rcid !== null) {
            t.rcid = rcid;
          }
          if (diff2 !== void 0 && diff2 !== null) {
            t.diff = diff2;
          }
          if (!t.text && t.id !== "mainlink") {
            t.text = popupString(t.id);
          }
          ret.push(t);
        } else {
          ret.push(element);
        }
      }
    } catch (err) {
      _iterator22.e(err);
    } finally {
      _iterator22.f();
    }
    return ret;
  };
  const navlinkSubstituteHTML = (s) => {
    return s.split("*").join(getValueOf("popupNavLinkSeparator")).split("<menurow>").join('<li class="popup_menu_row">').split("</menurow>").join("</li>").split("<menu>").join('<ul class="popup_menu">').split("</menu>").join("</ul>");
  };
  const navlinkDepth = (magic, s) => {
    return s.split("<".concat(magic, ">")).length - s.split("</".concat(magic, ">")).length;
  };
  const navlinkStringToHTML = (s, article, params) => {
    const p = navlinkStringToArray(s, article, params);
    let html = "";
    let menudepth = 0;
    let menurowdepth = 0;
    var _iterator23 = _createForOfIteratorHelper(p), _step23;
    try {
      for (_iterator23.s(); !(_step23 = _iterator23.n()).done; ) {
        const element = _step23.value;
        if (typeof element === "string") {
          html += navlinkSubstituteHTML(element);
          menudepth += navlinkDepth("menu", element);
          menurowdepth += navlinkDepth("menurow", element);
        } else if (element.type !== void 0 && element.type === "navlinkTag") {
          html += menudepth > 0 && menurowdepth === 0 ? '<li class="popup_menu_item">'.concat(element.html(), "</li>") : element.html();
        }
      }
    } catch (err) {
      _iterator23.e(err);
    } finally {
      _iterator23.f();
    }
    return html;
  };
  class navlinkTag {
    constructor() {
      this.type = "navlinkTag";
    }
    html() {
      this.getNewWin();
      this.getPrintFunction();
      let html = "";
      let opening;
      let closing;
      const tagType = "span";
      if (tagType) {
        opening = "<".concat(tagType, ' class="popup_').concat(this.id, '">');
        closing = "</".concat(tagType, ">");
      } else {
        opening = "";
        closing = "";
      }
      if (typeof this.print === "function") {
        html = this.print(this);
        if (typeof html !== "string") {
          html = "";
        } else if (this.shortcut !== void 0) {
          html = addPopupShortcut(html, this.shortcut);
        }
      } else {
        errlog("Oh dear - invalid print function for a navlinkTag, id=".concat(this.id));
      }
      return opening + html + closing;
    }
    getNewWin() {
      getValueOf("popupLinksNewWindow");
      if (pg.option.popupLinksNewWindow[this.id] === void 0) {
        this.newWin = null;
      }
      this.newWin = pg.option.popupLinksNewWindow[this.id];
    }
    getPrintFunction() {
      if (typeof this.id !== "string" || typeof this.article !== typeof {}) {
        return;
      }
      this.noPopup = 1;
      switch (this.id) {
        case "contribs":
        case "history":
        case "whatLinksHere":
        case "userPage":
        case "userTalk":
        case "talk":
        case "article":
        case "lastEdit":
          this.noPopup = null;
      }
      switch (this.id) {
        case "email":
        case "contribs":
        case "block":
        case "unblock":
        case "userlog":
        case "userSpace":
        case "deletedContribs":
          this.article = this.article.userName();
      }
      switch (this.id) {
        case "userTalk":
        case "newUserTalk":
        case "editUserTalk":
        case "userPage":
        case "blocklog":
          this.article = this.article.userName(true);
        /* falls through */
        case "pagelog":
        case "deletelog":
        case "protectlog":
          delete this.oldid;
      }
      if (this.id !== "mainlink") {
        this.article = this.article.removeAnchor();
      }
      switch (this.id) {
        case "undelete":
          this.print = specialLink;
          this.specialpage = "Undelete";
          this.sep = "/";
          break;
        case "whatLinksHere":
          this.print = specialLink;
          this.specialpage = "Whatlinkshere";
          break;
        case "relatedChanges":
          this.print = specialLink;
          this.specialpage = "Recentchangeslinked";
          break;
        case "move":
          this.print = specialLink;
          this.specialpage = "Movepage";
          break;
        case "contribs":
          this.print = specialLink;
          this.specialpage = "Contributions";
          break;
        case "deletedContribs":
          this.print = specialLink;
          this.specialpage = "Deletedcontributions";
          break;
        case "email":
          this.print = specialLink;
          this.specialpage = "EmailUser";
          this.sep = "/";
          break;
        case "block":
          this.print = specialLink;
          this.specialpage = "Blockip";
          this.sep = "&ip=";
          break;
        case "unblock":
          this.print = specialLink;
          this.specialpage = "Ipblocklist";
          this.sep = "&action=unblock&ip=";
          break;
        case "userlog":
          this.print = specialLink;
          this.specialpage = "Log";
          this.sep = "&user=";
          break;
        case "blocklog":
          this.print = specialLink;
          this.specialpage = "Log";
          this.sep = "&type=block&page=";
          break;
        case "pagelog":
          this.print = specialLink;
          this.specialpage = "Log";
          this.sep = "&page=";
          break;
        case "protectlog":
          this.print = specialLink;
          this.specialpage = "Log";
          this.sep = "&type=protect&page=";
          break;
        case "deletelog":
          this.print = specialLink;
          this.specialpage = "Log";
          this.sep = "&type=delete&page=";
          break;
        case "userSpace":
          this.print = specialLink;
          this.specialpage = "PrefixIndex";
          this.sep = "&namespace=2&prefix=";
          break;
        case "search":
          this.print = specialLink;
          this.specialpage = "Search";
          this.sep = "&fulltext=Search&search=";
          break;
        case "thank":
          this.print = specialLink;
          this.specialpage = "Thanks";
          this.sep = "/";
          this.article.value = this.diff === "prev" ? this.oldid : this.diff;
          break;
        case "unwatch":
        case "watch":
          this.print = magicWatchLink;
          this.action = "".concat(this.id, "&autowatchlist=1&autoimpl=").concat(popupString("autoedit_version"), "&actoken=").concat(autoClickToken());
          break;
        case "history":
        case "historyfeed":
        case "unprotect":
        case "protect":
          this.print = wikiLink;
          this.action = this.id;
          break;
        case "delete":
          this.print = wikiLink;
          this.action = "delete";
          if (this.article.namespaceId() === pg.nsImageId) {
            const img = this.article.stripNamespace();
            this.action += "&image=".concat(img);
          }
          break;
        case "markpatrolled":
        case "edit":
          delete this.oldid;
        /* falls through */
        case "view":
        case "purge":
        case "render":
          this.print = wikiLink;
          this.action = this.id;
          break;
        case "raw":
          this.print = wikiLink;
          this.action = "raw";
          break;
        case "new":
          this.print = wikiLink;
          this.action = "edit&section=new";
          break;
        case "mainlink":
          if (this.text === void 0) {
            this.text = this.article.toString().entify();
          }
          if (getValueOf("popupSimplifyMainLink") && isInStrippableNamespace(this.article)) {
            const s = this.text.split("/");
            this.text = s.at(-1);
            if (this.text === "" && s.length > 1) {
              this.text = s.at(-2);
            }
          }
          this.print = titledWikiLink;
          if (this.title === void 0 && pg.current.link && pg.current.link.href !== void 0) {
            var _pg$current$link$orig;
            this.title = safeDecodeURI((_pg$current$link$orig = pg.current.link.originalTitle) !== null && _pg$current$link$orig !== void 0 ? _pg$current$link$orig : this.article);
            if (this.oldid !== void 0 && this.oldid) {
              this.title = tprintf("Revision %s of %s", [this.oldid, this.title]);
            }
          }
          this.action = "view";
          break;
        case "userPage":
        case "article":
        case "editArticle":
          delete this.oldid;
          this.article = this.article.articleFromTalkOrArticle();
          this.print = wikiLink;
          this.action = this.id.indexOf("edit") === 0 ? "edit" : "view";
          break;
        case "userTalk":
        case "talk":
          this.article = this.article.talkPage();
          delete this.oldid;
          this.print = wikiLink;
          this.action = "view";
          break;
        case "arin":
          this.print = arinLink;
          break;
        case "count":
          this.print = editCounterLink;
          break;
        case "editors":
          this.print = editorListLink;
          break;
        case "lastEdit":
          this.print = titledDiffLink;
          this.title = popupString("Show the last edit");
          this.from = "prev";
          this.to = "cur";
          break;
        case "oldEdit":
          this.print = titledDiffLink;
          this.title = "".concat(popupString("Show the edit made to get revision"), " ").concat(this.oldid);
          this.from = "prev";
          this.to = this.oldid;
          break;
        case "editOld":
          this.print = wikiLink;
          this.action = "edit";
          break;
        case "undo":
          this.print = wikiLink;
          this.action = "edit&undo=";
          break;
        case "revert":
          this.print = wikiLink;
          this.action = "revert";
          break;
        case "nullEdit":
          this.print = wikiLink;
          this.action = "nullEdit";
          break;
        case "diffCur":
          this.print = titledDiffLink;
          this.title = tprintf("Show changes since revision %s", [this.oldid]);
          this.from = this.oldid;
          this.to = "cur";
          break;
        case "editUserTalk":
        case "editTalk":
          delete this.oldid;
          this.article = this.article.talkPage();
          this.action = "edit";
          this.print = wikiLink;
          break;
        case "newUserTalk":
        case "newTalk":
          this.article = this.article.talkPage();
          this.action = "edit&section=new";
          this.print = wikiLink;
          break;
        case "lastContrib":
        case "sinceMe":
          this.print = magicHistoryLink;
          break;
        case "togglePreviews":
          this.text = popupString(pg.option.simplePopups ? "enable previews" : "disable previews");
        /* falls through */
        case "disablePopups":
        case "purgePopups":
          this.print = popupMenuLink;
          break;
        default:
          this.print = function() {
            return "Unknown navlink type: ".concat(this.id);
          };
      }
    }
  }
  const popupHandleKeypress = function popupHandleKeypress2(evt) {
    var _evt$keyCode;
    const keyCode = window.event ? window.event.keyCode : (_evt$keyCode = evt.keyCode) !== null && _evt$keyCode !== void 0 ? _evt$keyCode : evt.which;
    if (!keyCode || !pg.current.link || !pg.current.link.navpopup) {
      return;
    }
    if (keyCode === 27) {
      killPopup();
      return false;
    }
    const letter = String.fromCodePoint(keyCode);
    const links = pg.current.link.navpopup.mainDiv.querySelectorAll("A");
    let startLink = 0;
    let i;
    let j;
    if (popupHandleKeypress2.lastPopupLinkSelected) {
      for (i = 0; i < links.length; ++i) {
        if (links[i] === popupHandleKeypress2.lastPopupLinkSelected) {
          startLink = i;
        }
      }
    }
    for (j = 0; j < links.length; ++j) {
      i = (startLink + j + 1) % links.length;
      if (links[i].getAttribute("popupkey") === letter) {
        if (evt && evt.preventDefault) {
          evt.preventDefault();
        }
        links[i].focus();
        popupHandleKeypress2.lastPopupLinkSelected = links[i];
        return false;
      }
    }
    if (document.oldPopupOnkeypress) {
      return document.oldPopupOnkeypress(evt);
    }
    return true;
  };
  const addPopupShortcuts = () => {
    if (document.onkeypress !== popupHandleKeypress) {
      document.oldPopupOnkeypress = document.onkeypress;
    }
    document.onkeypress = popupHandleKeypress;
  };
  const rmPopupShortcuts = () => {
    popupHandleKeypress.lastPopupLinkSelected = null;
    try {
      if (document.oldPopupOnkeypress && document.oldPopupOnkeypress === popupHandleKeypress) {
        document.onkeypress = null;
        return;
      }
      document.onkeypress = document.oldPopupOnkeypress;
    } catch {
    }
  };
  const addLinkProperty = (html, property) => {
    const i = html.indexOf(">");
    if (i === -1) {
      return html;
    }
    return "".concat(html.slice(0, Math.max(0, i)), " ").concat(property).concat(html.slice(Math.max(0, i)));
  };
  const addPopupShortcut = (html, key) => {
    if (!getValueOf("popupShortcutKeys")) {
      return html;
    }
    const ret = addLinkProperty(html, 'popupkey="'.concat(key, '"'));
    if (key === " ") {
      key = popupString("spacebar");
    }
    return ret.replace(/^(.*?)(title=")(.*?)(".*)$/i, "$1$2$3 [".concat(key, "]$4"));
  };
  const loadDiff = (article, oldid, diff2, navpop) => {
    navpop.diffData = {
      oldRev: {},
      newRev: {}
    };
    const api2 = getMwApi();
    const params = {
      action: "compare",
      prop: ["ids", "title"],
      smaxage: 600,
      maxage: 600
    };
    if (article.title) {
      params.fromtitle = article.title;
    }
    switch (diff2) {
      case "cur":
        switch (oldid) {
          case null:
          case "":
          case "prev":
            params.torelative = "prev";
            break;
          default:
            params.fromrev = oldid;
            params.torelative = "cur";
            break;
        }
        break;
      case "prev":
        if (oldid) {
          params.fromrev = oldid;
        }
        params.torelative = "prev";
        break;
      case "next":
        params.fromrev = oldid || 0;
        params.torelative = "next";
        break;
      default:
        params.fromrev = oldid || 0;
        params.torev = diff2 || 0;
        break;
    }
    api2.get(params).then((data) => {
      navpop.diffData.oldRev.revid = data.compare.fromrevid;
      navpop.diffData.newRev.revid = data.compare.torevid;
      addReviewLink(navpop, "popupMiscTools");
      const go = () => {
        pendingNavpopTask(navpop);
        let url = "".concat(pg.wiki.apiwikibase, "?format=json&formatversion=2&action=query&");
        url += "revids=".concat(navpop.diffData.oldRev.revid, "|").concat(navpop.diffData.newRev.revid);
        url += "&prop=revisions&rvprop=ids|timestamp|content";
        getPageWithCaching(url, doneDiff, navpop);
        return true;
      };
      if (navpop.visible || !getValueOf("popupLazyDownloads")) {
        go();
      } else {
        navpop.addHook(go, "unhide", "before", "DOWNLOAD_DIFFS");
      }
    });
  };
  const addReviewLink = (navpop, target) => {
    if (!pg.user.canReview) {
      return;
    }
    if (navpop.diffData.newRev.revid <= navpop.diffData.oldRev.revid) {
      return;
    }
    const params = {
      action: "query",
      format: "json",
      formatversion: "2",
      prop: ["info", "flagged"],
      revids: navpop.diffData.oldRev.revid
    };
    getMwApi().get(params).then((data) => {
      const stable_revid = data.query.pages[0].flagged && data.query.pages[0].flagged.stable_revid || 0;
      if (stable_revid === navpop.diffData.oldRev.revid) {
        const a = document.createElement("a");
        a.innerHTML = popupString("mark patrolled");
        a.title = popupString("markpatrolledHint");
        a.onclick = () => {
          const params2 = {
            action: "review",
            comment: tprintf("defaultpopupReviewedSummary", [navpop.diffData.oldRev.revid, navpop.diffData.newRev.revid]),
            revid: navpop.diffData.newRev.revid
          };
          getMwApi().postWithToken("csrf", params2).done(() => {
            a.style.display = "none";
          }).fail(() => {
            void mw.notify(popupString("Could not marked this edit as patrolled"), {
              tag: "popups",
              type: "error"
            });
          });
        };
        setPopupHTML(a, target, navpop.idNumber, null, true);
      }
    });
  };
  const doneDiff = (download) => {
    if (!download.owner || !download.owner.diffData) {
      return;
    }
    const navpop = download.owner;
    completedNavpopTask(navpop);
    let pages;
    let revisions = [];
    try {
      ({
        pages
      } = getJsObj(download.data).query);
      var _iterator24 = _createForOfIteratorHelper(pages), _step24;
      try {
        for (_iterator24.s(); !(_step24 = _iterator24.n()).done; ) {
          const page = _step24.value;
          revisions = [...revisions, ...page.revisions];
        }
      } catch (err) {
        _iterator24.e(err);
      } finally {
        _iterator24.f();
      }
      for (var _i3 = 0, _revisions = revisions; _i3 < _revisions.length; _i3++) {
        const revision = _revisions[_i3];
        if (revision.revid === navpop.diffData.oldRev.revid) {
          navpop.diffData.oldRev.revision = revision;
        } else if (revision.revid === navpop.diffData.newRev.revid) {
          navpop.diffData.newRev.revision = revision;
        }
      }
    } catch {
      errlog("Could not get diff");
    }
    insertDiff(navpop);
  };
  const rmBoringLines = (a, b, context) => {
    if (context === void 0) {
      context = 2;
    }
    const aa = [];
    const aaa = [];
    const bb = [];
    const bbb = [];
    let i;
    let j;
    for (i = 0; i < a.length; ++i) {
      if (!a[i].paired) {
        aa[i] = 1;
      } else if (countCrossings(b, a, i, true)) {
        aa[i] = 1;
        bb[a[i].row] = 1;
      }
    }
    for (i = 0; i < b.length; ++i) {
      if (bb[i] === 1) {
        continue;
      }
      if (!b[i].paired) {
        bb[i] = 1;
      }
    }
    for (i = 0; i < b.length; ++i) {
      if (bb[i] === 1) {
        for (j = Math.max(0, i - context); j < Math.min(b.length, i + context); ++j) {
          if (!bb[j]) {
            bb[j] = 1;
            aa[b[j].row] = 0.5;
          }
        }
      }
    }
    for (i = 0; i < a.length; ++i) {
      if (aa[i] === 1) {
        for (j = Math.max(0, i - context); j < Math.min(a.length, i + context); ++j) {
          if (!aa[j]) {
            aa[j] = 1;
            bb[a[j].row] = 0.5;
          }
        }
      }
    }
    for (i = 0; i < bb.length; ++i) {
      if (bb[i] > 0) {
        if (b[i].paired) {
          bbb.push(b[i].text);
        } else {
          bbb.push(b[i]);
        }
      }
    }
    for (i = 0; i < aa.length; ++i) {
      if (aa[i] > 0) {
        if (a[i].paired) {
          aaa.push(a[i].text);
        } else {
          aaa.push(a[i]);
        }
      }
    }
    return {
      a: aaa,
      b: bbb
    };
  };
  const stripOuterCommonLines = (a, b, context) => {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) {
      ++i;
    }
    let j = a.length - 1;
    let k = b.length - 1;
    while (j >= 0 && k >= 0 && a[j] === b[k]) {
      --j;
      --k;
    }
    return {
      a: a.slice(Math.max(0, i - 1 - context), Math.min(a.length + 1, j + context + 1)),
      b: b.slice(Math.max(0, i - 1 - context), Math.min(b.length + 1, k + context + 1))
    };
  };
  const insertDiff = (navpop) => {
    let oldlines = navpop.diffData.oldRev.revision.content.split("\n");
    let newlines = navpop.diffData.newRev.revision.content.split("\n");
    let inner = stripOuterCommonLines(oldlines, newlines, getValueOf("popupDiffContextLines"));
    oldlines = inner.a;
    newlines = inner.b;
    let truncated = false;
    getValueOf("popupDiffMaxLines");
    if (oldlines.length > pg.option.popupDiffMaxLines || newlines.length > pg.option.popupDiffMaxLines) {
      truncated = true;
      inner = stripOuterCommonLines(oldlines.slice(0, pg.option.popupDiffMaxLines), newlines.slice(0, pg.option.popupDiffMaxLines), pg.option.popupDiffContextLines);
      oldlines = inner.a;
      newlines = inner.b;
    }
    const lineDiff = diff(oldlines, newlines);
    const lines2 = rmBoringLines(lineDiff.o, lineDiff.n);
    const oldlines2 = lines2.a;
    const newlines2 = lines2.b;
    let html = "<hr>";
    if (getValueOf("popupDiffDates")) {
      html += diffDatesTable(navpop);
      html += "<hr>";
    }
    html += shortenDiffString(diffString(oldlines2.join("\n"), newlines2.join("\n")), getValueOf("popupDiffContextCharacters")).join("<hr>");
    setPopupTipsAndHTML(html.split("\n").join("<br>") + (truncated ? "<hr><b>".concat(popupString("Diff truncated for performance reasons"), "</b>") : ""), "popupPreview", navpop.idNumber);
  };
  const diffDatesTable = (navpop) => {
    let html = '<table class="popup_diff_dates">';
    html += diffDatesTableRow(navpop.diffData.newRev.revision, tprintf("New revision"));
    html += diffDatesTableRow(navpop.diffData.oldRev.revision, tprintf("Old revision"));
    html += "</table>";
    return html;
  };
  const diffDatesTableRow = (revision, label) => {
    let txt = "";
    const lastModifiedDate = new Date(revision.timestamp);
    txt = formattedDateTime(lastModifiedDate);
    const revlink = generalLink({
      url: "".concat(mw.config.get("wgScript"), "?oldid=").concat(revision.revid),
      text: label,
      title: label
    });
    return simplePrintf("<tr><td>%s</td><td>%s</td></tr>", [revlink, txt]);
  };
  const titledDiffLink = (l) => {
    return titledWikiLink({
      article: l.article,
      action: "".concat(l.to, "&oldid=").concat(l.from),
      newWin: l.newWin,
      noPopup: l.noPopup,
      text: l.text,
      title: l.title,
      /* hack: no oldid here */
      actionName: "diff"
    });
  };
  const wikiLink = (l) => {
    if (!(typeof l.article === typeof {} && typeof l.action === "string" && typeof l.text === "string")) {
      return null;
    }
    if (l.oldid === void 0) {
      l.oldid = null;
    }
    const savedOldid = l.oldid;
    if (!/^(edit|view|revert|render)$|^raw/.test(l.action)) {
      l.oldid = null;
    }
    let hint = popupString("".concat(l.action, "Hint"));
    const oldidData = [l.oldid, safeDecodeURI(l.article)];
    let revisionString = tprintf("revision %s of %s", oldidData);
    log("revisionString=".concat(revisionString));
    switch (l.action) {
      case "edit&section=new":
        hint = popupString("newSectionHint");
        break;
      case "edit&undo=":
        if (l.diff && l.diff !== "prev" && savedOldid) {
          l.action += "".concat(l.diff, "&undoafter=").concat(savedOldid);
        } else if (savedOldid) {
          l.action += savedOldid;
        }
        hint = popupString("undoHint");
        break;
      case "raw&ctype=text/css":
        hint = popupString("rawHint");
        break;
      case "revert": {
        const p = parseParams(pg.current.link.href);
        l.action = "edit&autoclick=wpSave&actoken=".concat(autoClickToken(), "&autoimpl=").concat(popupString("autoedit_version"), "&autosummary=").concat(revertSummary(l.oldid, p.diff));
        if (p.diff === "prev") {
          l.action += "&direction=prev";
          revisionString = tprintf("the revision prior to revision %s of %s", oldidData);
        }
        if (getValueOf("popupRevertSummaryPrompt")) {
          l.action += "&autosummaryprompt=true";
        }
        if (getValueOf("popupMinorReverts")) {
          l.action += "&autominor=true";
        }
        log("revisionString is now ".concat(revisionString));
        break;
      }
      case "nullEdit":
        l.action = "edit&autoclick=wpSave&actoken=".concat(autoClickToken(), "&autoimpl=").concat(popupString("autoedit_version"), "&autosummary=null");
        break;
      case "historyfeed":
        l.action = "history&feed=rss";
        break;
      case "markpatrolled":
        l.action = "markpatrolled&rcid=".concat(l.rcid);
    }
    if (hint) {
      hint = l.oldid ? simplePrintf(hint, [revisionString]) : simplePrintf(hint, [safeDecodeURI(l.article)]);
    } else {
      hint = safeDecodeURI("".concat(l.article, "&action=").concat(l.action)) + l.oldid ? "&oldid=".concat(l.oldid) : "";
    }
    return titledWikiLink({
      article: l.article,
      action: l.action,
      text: l.text,
      newWin: l.newWin,
      title: hint,
      oldid: l.oldid,
      noPopup: l.noPopup,
      onclick: l.onclick
    });
  };
  const revertSummary = (oldid, diff2) => {
    let ret = "";
    ret = diff2 === "prev" ? getValueOf("popupQueriedRevertToPreviousSummary") : getValueOf("popupQueriedRevertSummary");
    return "".concat(ret, "&autorv=").concat(oldid);
  };
  const titledWikiLink = (l) => {
    if (l.article === void 0 || l.action === void 0) {
      errlog("got undefined article or action in titledWikiLink");
      return null;
    }
    const base = pg.wiki.titlebase + l.article.urlString();
    let url = base;
    if (l.actionName === void 0 || !l.actionName) {
      l.actionName = "action";
    }
    if (l.action !== "view") {
      url = "".concat(base, "&").concat(l.actionName, "=").concat(l.action);
    }
    if (l.oldid !== void 0 && l.oldid) {
      url += "&oldid=".concat(l.oldid);
    }
    let cssClass = pg.misc.defaultNavlinkClassname;
    if (l.className !== void 0 && l.className) {
      cssClass = l.className;
    }
    return generalNavLink({
      url,
      newWin: l.newWin,
      title: l.title === void 0 ? null : l.title,
      text: l.text === void 0 ? null : l.text,
      className: cssClass,
      noPopup: l.noPopup,
      onclick: l.onclick
    });
  };
  pg.fn.getLastContrib = (wikipage, newWin) => {
    getHistoryInfo(wikipage, (x) => {
      processLastContribInfo(x, {
        page: wikipage,
        newWin
      });
    });
  };
  const processLastContribInfo = (info, stuff) => {
    if (!info.edits || info.edits.length === 0) {
      void mw.notify("Popups: an odd thing happened. Please retry.", {
        tag: "popups",
        type: "error"
      });
      return;
    }
    if (!info.firstNewEditor) {
      void mw.notify(tprintf("Only found one editor: %s made %s edits", [info.edits[0].editor, info.edits.length]), {
        tag: "popups",
        type: "error"
      });
      return;
    }
    const newUrl = "".concat(pg.wiki.titlebase + new Title(stuff.page).urlString(), "&diff=cur&oldid=").concat(info.firstNewEditor.oldid);
    displayUrl(newUrl, stuff.newWin);
  };
  pg.fn.getDiffSinceMyEdit = (wikipage, newWin) => {
    getHistoryInfo(wikipage, (x) => {
      processDiffSinceMyEdit(x, {
        page: wikipage,
        newWin
      });
    });
  };
  const processDiffSinceMyEdit = (info, stuff) => {
    if (!info.edits || info.edits.length === 0) {
      void mw.notify("Popups: something fishy happened. Please try again.", {
        tag: "popups",
        type: "error"
      });
      return;
    }
    const friendlyName = stuff.page.split("_").join(" ");
    if (!info.myLastEdit) {
      void mw.notify(tprintf("Couldn't find an edit by %s\nin the last %s edits to\n%s", [info.userName, getValueOf("popupHistoryLimit"), friendlyName]), {
        tag: "popups",
        type: "error"
      });
      return;
    }
    if (info.myLastEdit.index === 0) {
      void mw.notify(tprintf("%s seems to be the last editor to the page %s", [info.userName, friendlyName]), {
        type: "error"
      });
      return;
    }
    const newUrl = "".concat(pg.wiki.titlebase + new Title(stuff.page).urlString(), "&diff=cur&oldid=").concat(info.myLastEdit.oldid);
    displayUrl(newUrl, stuff.newWin);
  };
  const displayUrl = (url, newWin) => {
    if (newWin) {
      window.open(url);
    } else {
      document.location = url;
    }
  };
  pg.fn.purgePopups = () => {
    processAllPopups(true);
    setupCache();
    pg.option = {};
    abortAllDownloads();
  };
  const processAllPopups = (nullify, banish) => {
    for (let i = 0; pg.current.links && i < pg.current.links.length; ++i) {
      if (!pg.current.links[i].navpopup) {
        continue;
      }
      if (nullify || banish) {
        pg.current.links[i].navpopup.banish();
      }
      pg.current.links[i].simpleNoMore = false;
      if (nullify) {
        pg.current.links[i].navpopup = null;
      }
    }
  };
  pg.fn.disablePopups = () => {
    processAllPopups(false, true);
    setupTooltips(null, true);
  };
  pg.fn.togglePreviews = () => {
    processAllPopups(true, true);
    pg.option.simplePopups = !pg.option.simplePopups;
    abortAllDownloads();
  };
  const magicWatchLink = function magicWatchLink2(l) {
    l.onclick = simplePrintf("pg.fn.modifyWatchlist('%s','%s');return false;", [l.article.toString(true).split("\\").join("\\\\").split("'").join(String.raw(_templateObject6 || (_templateObject6 = _taggedTemplateLiteral(["'"], ["\\'"])))), this.id]);
    return wikiLink(l);
  };
  pg.fn.modifyWatchlist = /* @__PURE__ */ (function() {
    var _ref = _asyncToGenerator(function* (title, action) {
      const reqData = {
        action: "watch",
        formatversion: "2",
        titles: title,
        uselang: mw.config.get("wgUserLanguage")
      };
      if (action === "unwatch") {
        reqData.unwatch = true;
      }
      const mwTitle = mw.Title.newFromText(title);
      let messageName;
      if (mwTitle && mwTitle.getNamespaceId() > 0 && mwTitle.getNamespaceId() % 2 === 1) {
        messageName = action === "watch" ? "addedwatchtext-talk" : "removedwatchtext-talk";
      } else {
        messageName = action === "watch" ? "addedwatchtext" : "removedwatchtext";
      }
      yield getMwApi().postWithToken("watch", reqData);
      yield getMwApi().loadMessagesIfMissing([messageName]);
      void mw.notify(mw.message(messageName, title).parseDom(), {
        tag: "popups"
      });
    });
    return function(_x2, _x3) {
      return _ref.apply(this, arguments);
    };
  })();
  const magicHistoryLink = (l) => {
    let jsUrl = "";
    let title = "";
    let onClick = "";
    switch (l.id) {
      case "lastContrib":
        onClick = simplePrintf("pg.fn.getLastContrib('%s',%s)", [l.article.toString(true).split("\\").join("\\\\").split("'").join(String.raw(_templateObject7 || (_templateObject7 = _taggedTemplateLiteral(["'"], ["\\'"])))), l.newWin]);
        title = popupString("lastContribHint");
        break;
      case "sinceMe":
        onClick = simplePrintf("pg.fn.getDiffSinceMyEdit('%s',%s)", [l.article.toString(true).split("\\").join("\\\\").split("'").join(String.raw(_templateObject8 || (_templateObject8 = _taggedTemplateLiteral(["'"], ["\\'"])))), l.newWin]);
        title = popupString("sinceMeHint");
        break;
    }
    jsUrl = "javascript:".concat(onClick);
    onClick += ";return false;";
    return generalNavLink({
      url: jsUrl,
      newWin: false,
      title,
      text: l.text,
      noPopup: l.noPopup,
      onclick: onClick
    });
  };
  const popupMenuLink = (l) => {
    const jsUrl = simplePrintf("javascript:pg.fn.%s()", [l.id]);
    const title = popupString(simplePrintf("%sHint", [l.id]));
    const onClick = simplePrintf("pg.fn.%s();return false;", [l.id]);
    return generalNavLink({
      url: jsUrl,
      newWin: false,
      title,
      text: l.text,
      noPopup: l.noPopup,
      onclick: onClick
    });
  };
  const specialLink = (l) => {
    var _l$sep;
    if (l.specialpage === void 0 || !l.specialpage) {
      return null;
    }
    const base = "".concat(pg.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId], ":").concat(l.specialpage);
    (_l$sep = l.sep) !== null && _l$sep !== void 0 ? _l$sep : l.sep = "&target=";
    let article = l.article.urlString({
      keepSpaces: l.specialpage === "Search"
    });
    let hint = popupString("".concat(l.specialpage, "Hint"));
    switch (l.specialpage) {
      case "Log":
        switch (l.sep) {
          case "&user=":
            hint = popupString("userLogHint");
            break;
          case "&type=block&page=":
            hint = popupString("blockLogHint");
            break;
          case "&page=":
            hint = popupString("pageLogHint");
            break;
          case "&type=protect&page=":
            hint = popupString("protectLogHint");
            break;
          case "&type=delete&page=":
            hint = popupString("deleteLogHint");
            break;
          default:
            log("Unknown log type, sep=".concat(l.sep));
            hint = "Missing hint (FIXME)";
        }
        break;
      case "PrefixIndex":
        article += "/";
        break;
    }
    hint = hint ? simplePrintf(hint, [safeDecodeURI(l.article)]) : safeDecodeURI("".concat(l.specialpage, ":").concat(l.article));
    const url = base + l.sep + article;
    return generalNavLink({
      url,
      title: hint,
      text: l.text,
      newWin: l.newWin,
      noPopup: l.noPopup
    });
  };
  const generalLink = (l) => {
    if (l.url === void 0) {
      return null;
    }
    const url = l.url.split('"').join("%22");
    let ret = '<a href="'.concat(url, '"');
    if (l.title !== void 0 && l.title) {
      ret += ' title="'.concat(pg.escapeQuotesHTML(l.title), '"');
    }
    if (l.onclick !== void 0 && l.onclick) {
      ret += ' onclick="'.concat(pg.escapeQuotesHTML(l.onclick), '"');
    }
    if (l.noPopup) {
      ret += " noPopup=1";
    }
    let newWin;
    if (l.newWin === void 0 || l.newWin === null) {
      newWin = getValueOf("popupNewWindows");
    } else {
      ({
        newWin
      } = l);
    }
    if (newWin) {
      ret += ' rel="noopener" target="_blank"';
    }
    if (l.className !== void 0 && l.className) {
      ret += ' class="'.concat(l.className, '"');
    }
    ret += ">";
    if (typeof l.text === "string") {
      ret += pg.escapeQuotesHTML(pg.unescapeQuotesHTML(l.text));
    }
    ret += "</a>";
    return ret;
  };
  const appendParamsToLink = (linkstr, params) => {
    const sp = linkstr.split(/(href="[^"]+?)"/i);
    if (sp.length < 2) {
      return null;
    }
    let ret = sp.shift() + sp.shift();
    ret += "&".concat(params, '"');
    ret += sp.join("");
    return ret;
  };
  const changeLinkTargetLink = (x) => {
    if (x.newTarget) {
      log("changeLinkTargetLink: newTarget=".concat(x.newTarget));
    }
    if (x.oldTarget !== decodeURIComponent(x.oldTarget)) {
      log("This might be an input problem: ".concat(x.oldTarget));
    }
    const cA = mw.util.escapeRegExp(x.oldTarget);
    let chs = cA.charAt(0).toUpperCase();
    chs = "[".concat(chs).concat(chs.toLowerCase(), "]");
    let currentArticleRegexBit = chs + cA.slice(1);
    currentArticleRegexBit = currentArticleRegexBit.split(/[ _]+|%20/g).join("(?:[_ ]+|%20)").split(String.raw(_templateObject9 || (_templateObject9 = _taggedTemplateLiteral(["("], ["\\("])))).join(String.raw(_templateObject0 || (_templateObject0 = _taggedTemplateLiteral(["(?:%28|()"], ["(?:%28|\\()"])))).split(String.raw(_templateObject1 || (_templateObject1 = _taggedTemplateLiteral([")"], ["\\)"])))).join(String.raw(_templateObject10 || (_templateObject10 = _taggedTemplateLiteral(["(?:%29|))"], ["(?:%29|\\))"]))));
    currentArticleRegexBit = "\\s*(".concat(currentArticleRegexBit, "(?:#[^\\[\\|]*)?)\\s*");
    const title = x.title || mw.config.get("wgPageName").split("_").join(" ");
    const lk = titledWikiLink({
      article: new Title(title),
      newWin: x.newWin,
      action: "edit",
      text: x.text,
      title: x.hint,
      className: "popup_change_title_link"
    });
    let cmd = "";
    if (x.newTarget) {
      const t = x.newTarget;
      const s = mw.util.escapeRegExp(x.newTarget);
      if (x.alsoChangeLabel) {
        cmd += "s~\\[\\[".concat(currentArticleRegexBit, "\\]\\]~[[").concat(t, "]]~g;");
        cmd += "s~\\[\\[".concat(currentArticleRegexBit, "[|]~[[").concat(t, "|~g;");
        cmd += "s~\\[\\[".concat(s, "\\|").concat(s, "\\]\\]~[[").concat(t, "]]~g");
      } else {
        cmd += "s~\\[\\[".concat(currentArticleRegexBit, "\\]\\]~[[").concat(t, "|$1]]~g;");
        cmd += "s~\\[\\[".concat(currentArticleRegexBit, "[|]~[[").concat(t, "|~g;");
        cmd += "s~\\[\\[".concat(s, "\\|").concat(s, "\\]\\]~[[").concat(t, "]]~g");
      }
    } else {
      cmd += "s~\\[\\[".concat(currentArticleRegexBit, "\\]\\]~$1~g;");
      cmd += "s~\\[\\[".concat(currentArticleRegexBit, "[|](.*?)\\]\\]~$2~g");
    }
    cmd = "autoedit=".concat(encodeURIComponent(cmd));
    cmd += "&autoclick=".concat(encodeURIComponent(x.clickButton), "&actoken=").concat(encodeURIComponent(autoClickToken()));
    cmd += x.minor === null ? "" : "&autominor=".concat(encodeURIComponent(x.minor));
    cmd += x.watch === null ? "" : "&autowatch=".concat(encodeURIComponent(x.watch));
    cmd += "&autosummary=".concat(encodeURIComponent(x.summary));
    cmd += "&autoimpl=".concat(encodeURIComponent(popupString("autoedit_version")));
    return appendParamsToLink(lk, cmd);
  };
  const redirLink = (redirMatch, article) => {
    let ret = "";
    if (getValueOf("popupAppendRedirNavLinks") && getValueOf("popupNavLinks")) {
      ret += "<hr>";
      if (getValueOf("popupFixRedirs") && autoEdit !== void 0 && autoEdit) {
        ret += popupString("Redirects to: (Fix ");
        log("redirLink: newTarget=".concat(redirMatch));
        ret += addPopupShortcut(changeLinkTargetLink({
          newTarget: redirMatch,
          text: popupString("target"),
          hint: popupString("Fix this redirect, changing just the link target"),
          summary: simplePrintf(getValueOf("popupFixRedirsSummary"), [article.toString(), redirMatch]),
          oldTarget: article.toString(),
          clickButton: getValueOf("popupRedirAutoClick"),
          minor: true,
          watch: getValueOf("popupWatchRedirredPages")
        }), "R");
        ret += popupString(" or ");
        ret += addPopupShortcut(changeLinkTargetLink({
          newTarget: redirMatch,
          text: popupString("target & label"),
          hint: popupString("Fix this redirect, changing the link target and label"),
          summary: simplePrintf(getValueOf("popupFixRedirsSummary"), [article.toString(), redirMatch]),
          oldTarget: article.toString(),
          clickButton: getValueOf("popupRedirAutoClick"),
          minor: true,
          watch: getValueOf("popupWatchRedirredPages"),
          alsoChangeLabel: true
        }), "R");
        ret += popupString(")");
      } else {
        ret += popupString("Redirects") + popupString(" to ");
      }
      return ret;
    }
    return "<br> ".concat(popupString("Redirects")).concat(popupString(" to ")).concat(titledWikiLink({
      article: new Title().fromWikiText(redirMatch),
      action: "view",
      text: safeDecodeURI(redirMatch),
      title: popupString("Bypass redirect")
    }));
  };
  const arinLink = (l) => {
    if (!saneLinkCheck(l)) {
      return null;
    }
    if (!l.article.isIpUser() || !pg.wiki.wikimedia) {
      return null;
    }
    const uN = l.article.userName();
    return generalNavLink({
      url: "http://ws.arin.net/cgi-bin/whois.pl?queryinput=".concat(encodeURIComponent(uN)),
      newWin: l.newWin,
      title: tprintf("Look up %s in ARIN whois database", [uN]),
      text: l.text,
      noPopup: 1
    });
  };
  const toolDbName = (cookieStyle) => {
    let ret = mw.config.get("wgDBname");
    if (!cookieStyle) {
      ret += "_p";
    }
    return ret;
  };
  const saneLinkCheck = (l) => {
    if (typeof l.article !== typeof {} || typeof l.text !== "string") {
      return false;
    }
    return true;
  };
  const editCounterLink = (l) => {
    if (!saneLinkCheck(l)) {
      return null;
    }
    if (!pg.wiki.wikimedia) {
      return null;
    }
    const uN = l.article.userName();
    const tool = getValueOf("popupEditCounterTool");
    let url;
    const defaultToolUrl = "//tools.wmflabs.org/supercount/index.php?user=$1&project=$2.$3";
    switch (tool) {
      case "custom":
        url = simplePrintf(getValueOf("popupEditCounterUrl"), [encodeURIComponent(uN), toolDbName()]);
        break;
      default: {
        const theWiki = pg.wiki.hostname.split(".");
        url = simplePrintf(defaultToolUrl, [encodeURIComponent(uN), theWiki[0], theWiki[1]]);
      }
    }
    return generalNavLink({
      url,
      title: tprintf("editCounterLinkHint", [uN]),
      newWin: l.newWin,
      text: l.text,
      noPopup: 1
    });
  };
  const editorListLink = (l) => {
    if (!saneLinkCheck(l)) {
      return null;
    }
    const article = l.article.articleFromTalkPage() || l.article;
    const url = "https://xtools.wmflabs.org/articleinfo/".concat(encodeURI(pg.wiki.hostname), "/").concat(article.urlString(), "?uselang=").concat(mw.config.get("wgUserLanguage"));
    return generalNavLink({
      url,
      title: tprintf("editorListHint", [article]),
      newWin: l.newWin,
      text: l.text,
      noPopup: 1
    });
  };
  const generalNavLink = (l) => {
    l.className = l.className === null ? "popupNavLink" : l.className;
    return generalLink(l);
  };
  const getHistoryInfo = (wikipage, whatNext) => {
    log("getHistoryInfo");
    getHistory(wikipage, whatNext ? (d) => {
      whatNext(processHistory(d));
    } : processHistory);
  };
  const getHistory = (wikipage, onComplete) => {
    log("getHistory");
    const url = "".concat(pg.wiki.apiwikibase, "?format=json&formatversion=2&action=query&prop=revisions&titles=").concat(new Title(wikipage).urlString(), "&rvlimit=").concat(getValueOf("popupHistoryLimit"));
    log("getHistory: url=".concat(url));
    return startDownload(url, "".concat(pg.idNumber, "history"), onComplete);
  };
  const processHistory = (download) => {
    const jsobj = getJsObj(download.data);
    try {
      const {
        revisions
      } = anyChild(jsobj.query.pages);
      const edits = [];
      var _iterator25 = _createForOfIteratorHelper(revisions), _step25;
      try {
        for (_iterator25.s(); !(_step25 = _iterator25.n()).done; ) {
          const revision = _step25.value;
          edits.push({
            oldid: revision.revid,
            editor: revision.user
          });
        }
      } catch (err) {
        _iterator25.e(err);
      } finally {
        _iterator25.f();
      }
      log("processed ".concat(edits.length, " edits"));
      return finishProcessHistory(edits, mw.config.get("wgUserName"));
    } catch {
      log("Something went wrong with JSON business");
      return finishProcessHistory([]);
    }
  };
  const finishProcessHistory = (edits, userName) => {
    const histInfo = {};
    histInfo.edits = edits;
    histInfo.userName = userName;
    for (let i = 0; i < edits.length; ++i) {
      if (histInfo.myLastEdit === void 0 && userName && edits[i].editor === userName) {
        histInfo.myLastEdit = {
          index: i,
          oldid: edits[i].oldid,
          previd: i === 0 ? null : edits[i - 1].oldid
        };
      }
      if (histInfo.firstNewEditor === void 0 && edits[i].editor !== edits[0].editor) {
        histInfo.firstNewEditor = {
          index: i,
          oldid: edits[i].oldid,
          previd: i === 0 ? null : edits[i - 1].oldid
        };
      }
    }
    return histInfo;
  };
  const defaultize = (x) => {
    var _pg$option, _pg$option$x;
    (_pg$option$x = (_pg$option = pg.option)[x]) !== null && _pg$option$x !== void 0 ? _pg$option$x : _pg$option[x] = window[x] === void 0 ? pg.optionDefault[x] : window[x];
  };
  const newOption = (x, def) => {
    pg.optionDefault[x] = def;
  };
  const setDefault = (x, def) => {
    return newOption(x, def);
  };
  const getValueOf = (varName) => {
    defaultize(varName);
    return pg.option[varName];
  };
  const setOptions = () => {
    let userIsSysop = false;
    if (mw.config.get("wgUserGroups")) {
      for (let g = 0; g < mw.config.get("wgUserGroups").length; ++g) {
        if (mw.config.get("wgUserGroups")[g] === "sysop") {
          userIsSysop = true;
        }
        if (mw.config.get("wgUserGroups")[g] === "steward") {
          userIsSysop = true;
        }
      }
    }
    newOption("popupDelay", 0.5);
    newOption("popupHideDelay", 0.5);
    newOption("simplePopups", false);
    newOption("popupStructure", "shortmenus");
    newOption("popupActionsMenu", true);
    newOption("popupSetupMenu", true);
    newOption("popupAdminLinks", userIsSysop);
    newOption("popupShortcutKeys", false);
    newOption("popupHistoricalLinks", true);
    newOption("popupOnlyArticleLinks", true);
    newOption("removeTitles", true);
    newOption("popupMaxWidth", 350);
    newOption("popupSimplifyMainLink", true);
    newOption("popupAppendRedirNavLinks", true);
    newOption("popupTocLinks", false);
    newOption("popupSubpopups", true);
    newOption(
      "popupDragHandle",
      false
      /* 'popupTopLinks' */
    );
    newOption("popupLazyPreviews", true);
    newOption("popupLazyDownloads", true);
    newOption("popupAllDabsStubs", false);
    newOption("popupDebugging", false);
    newOption("popupActiveNavlinks", true);
    newOption("popupModifier", false);
    newOption("popupModifierAction", "enable");
    newOption("popupDraggable", true);
    newOption("popupReview", false);
    newOption("popupLocale", false);
    newOption("popupDateTimeFormatterOptions", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    newOption("popupDateFormatterOptions", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    newOption("popupTimeFormatterOptions", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    newOption("popupImages", true);
    newOption("imagePopupsForImages", true);
    newOption("popupNeverGetThumbs", false);
    newOption("popupThumbAction", "imagepage");
    newOption("popupImageSize", 60);
    newOption("popupImageSizeLarge", 200);
    newOption("popupFixRedirs", false);
    newOption("popupRedirAutoClick", "wpDiff");
    newOption("popupFixDabs", false);
    newOption("popupDabsAutoClick", "wpDiff");
    newOption("popupRevertSummaryPrompt", false);
    newOption("popupMinorReverts", false);
    newOption("popupRedlinkRemoval", false);
    newOption("popupRedlinkAutoClick", "wpDiff");
    newOption("popupWatchDisambiggedPages", null);
    newOption("popupWatchRedirredPages", null);
    newOption("popupDabWiktionary", "last");
    newOption("popupNavLinks", true);
    newOption("popupNavLinkSeparator", " &sdot; ");
    newOption("popupLastEditLink", true);
    newOption("popupEditCounterTool", "supercount");
    newOption("popupEditCounterUrl", "");
    newOption("popupPreviews", true);
    newOption("popupSummaryData", true);
    newOption("popupMaxPreviewSentences", 5);
    newOption("popupMaxPreviewCharacters", 600);
    newOption("popupLastModified", true);
    newOption("popupPreviewKillTemplates", true);
    newOption("popupPreviewRawTemplates", true);
    newOption("popupPreviewFirstParOnly", true);
    newOption("popupPreviewCutHeadings", true);
    newOption("popupPreviewButton", false);
    newOption("popupPreviewButtonEvent", "click");
    newOption("popupPreviewDiffs", true);
    newOption("popupDiffMaxLines", 100);
    newOption("popupDiffContextLines", 2);
    newOption("popupDiffContextCharacters", 40);
    newOption("popupDiffDates", true);
    newOption("popupDiffDatePrinter", "toLocaleString");
    newOption("popupReviewedSummary", popupString("defaultpopupReviewedSummary"));
    newOption("popupFixDabsSummary", popupString("defaultpopupFixDabsSummary"));
    newOption("popupExtendedRevertSummary", popupString("defaultpopupExtendedRevertSummary"));
    newOption("popupRevertSummary", popupString("defaultpopupRevertSummary"));
    newOption("popupRevertToPreviousSummary", popupString("defaultpopupRevertToPreviousSummary"));
    newOption("popupQueriedRevertSummary", popupString("defaultpopupQueriedRevertSummary"));
    newOption("popupQueriedRevertToPreviousSummary", popupString("defaultpopupQueriedRevertToPreviousSummary"));
    newOption("popupFixRedirsSummary", popupString("defaultpopupFixRedirsSummary"));
    newOption("popupRedlinkSummary", popupString("defaultpopupRedlinkSummary"));
    newOption("popupRmDabLinkSummary", popupString("defaultpopupRmDabLinkSummary"));
    newOption("popupHistoryLimit", 50);
    newOption("popupFilters", [popupFilterStubDetect, popupFilterDisambigDetect, popupFilterPageSize, popupFilterCountLinks, popupFilterCountImages, popupFilterCountCategories, popupFilterLastModified]);
    newOption("extraPopupFilters", []);
    newOption("popupOnEditSelection", "cursor");
    newOption("popupPreviewHistory", true);
    newOption("popupImageLinks", true);
    newOption("popupCategoryMembers", true);
    newOption("popupUserInfo", true);
    newOption("popupHistoryPreviewLimit", 25);
    newOption("popupContribsPreviewLimit", 25);
    newOption("popupRevDelUrl", null);
    newOption("popupShowGender", true);
    newOption("popupNewWindows", false);
    newOption("popupLinksNewWindow", {
      lastContrib: true,
      sinceMe: true
    });
    newOption("popupDabRegexp", String.raw(_templateObject11 || (_templateObject11 = _taggedTemplateLiteral(["{{s*(d(ab|isamb(ig(uation)?)?)|(((geo|hn|road?|school|number)dis)|[234][lc][acw]|(road|ship)index))s*(|[^}]*)?}}|is a .*disambiguation.*page"], ["\\{\\{\\s*(d(ab|isamb(ig(uation)?)?)|(((geo|hn|road?|school|number)dis)|[234][lc][acw]|(road|ship)index))\\s*(\\|[^}]*)?\\}\\}|is a .*disambiguation.*page"]))));
    newOption("popupAnchorRegexp", "anchors?");
    newOption("popupStubRegexp", "(sect)?stub[}][}]|This .*-related article is a .*stub");
    newOption("popupImageVarsRegexp", "image|image_(?:file|skyline|name|flag|seal)|cover|badge|logo");
  };
  pg.string = {
    // summary data, searching etc.
    article: "article",
    category: "category",
    categories: "categories",
    image: "image",
    images: "images",
    stub: "stub",
    "section stub": "section stub",
    "Empty page": "Empty page",
    kB: "kB",
    bytes: "bytes",
    day: "day",
    days: "days",
    hour: "hour",
    hours: "hours",
    minute: "minute",
    minutes: "minutes",
    second: "second",
    seconds: "seconds",
    week: "week",
    weeks: "weeks",
    search: "search",
    SearchHint: "Find English Wikipedia articles containing %s",
    web: "web",
    global: "global",
    // article-related actions and info
    // (some actions also apply to user pages)
    actions: "actions",
    popupsMenu: "popups",
    togglePreviewsHint: "Toggle preview generation in popups on this page",
    "enable previews": "enable previews",
    "disable previews": "disable previews",
    "toggle previews": "toggle previews",
    "show preview": "show preview",
    reset: "reset",
    "more...": "more...",
    disable: "disable popups",
    disablePopupsHint: "Disable popups on this page. Reload page to re-enable.",
    historyfeedHint: "RSS feed of recent changes to this page",
    purgePopupsHint: "Reset popups, clearing all cached popup data.",
    PopupsHint: "Reset popups, clearing all cached popup data.",
    spacebar: "space",
    view: "view",
    "view article": "view article",
    viewHint: "Go to %s",
    talk: "talk",
    "talk page": "talk page",
    "this&nbsp;revision": "this&nbsp;revision",
    "revision %s of %s": "revision %s of %s",
    "Revision %s of %s": "Revision %s of %s",
    "the revision prior to revision %s of %s": "the revision prior to revision %s of %s",
    "Toggle image size": "Click to toggle image size",
    del: "del",
    delete: "delete",
    deleteHint: "Delete %s",
    undeleteShort: "un",
    UndeleteHint: "Show the deletion history for %s",
    protect: "protect",
    protectHint: "Restrict editing rights to %s",
    unprotectShort: "un",
    unprotectHint: "Allow %s to be edited by anyone again",
    "send thanks": "send thanks",
    ThanksHint: "Send a thank you notification to this user",
    move: "move",
    "move page": "move page",
    MovepageHint: "Change the title of %s",
    edit: "edit",
    "edit article": "edit article",
    editHint: "Change the content of %s",
    "edit talk": "edit talk",
    new: "new",
    "new topic": "new topic",
    newSectionHint: "Start a new section on %s",
    "null edit": "null edit",
    nullEditHint: "Submit an edit to %s, making no changes ",
    hist: "hist",
    history: "history",
    historyHint: "List the changes made to %s",
    last: "prev",
    lastEdit: "lastEdit",
    "mark patrolled": "mark patrolled",
    markpatrolledHint: "Mark this edit as patrolled",
    "Could not marked this edit as patrolled": "Could not marked this edit as patrolled",
    "show last edit": "most recent edit",
    "Show the last edit": "Show the effects of the most recent change",
    lastContrib: "lastContrib",
    "last set of edits": "latest edits",
    lastContribHint: "Show the net effect of changes made by the last editor",
    cur: "cur",
    diffCur: "diffCur",
    "Show changes since revision %s": "Show changes since revision %s",
    "%s old": "%s old",
    oldEdit: "oldEdit",
    purge: "purge",
    purgeHint: "Demand a fresh copy of %s",
    raw: "source",
    rawHint: "Download the source of %s",
    render: "simple",
    renderHint: "Show a plain HTML version of %s",
    "Show the edit made to get revision": "Show the edit made to get revision",
    sinceMe: "sinceMe",
    "changes since mine": "diff my edit",
    sinceMeHint: "Show changes since my last edit",
    "Couldn't find an edit by %s\nin the last %s edits to\n%s": "Couldn't find an edit by %s\nin the last %s edits to\n%s",
    eds: "eds",
    editors: "editors",
    editorListHint: "List the users who have edited %s",
    related: "related",
    relatedChanges: "relatedChanges",
    "related changes": "related changes",
    RecentchangeslinkedHint: "Show changes in articles related to %s",
    editOld: "editOld",
    rv: "rv",
    revert: "revert",
    revertHint: "Revert to %s",
    defaultpopupReviewedSummary: "Accepted by reviewing the [[Special:diff/%s/%s|difference]] between this version and previously accepted version using [[Project:Navigation_popups|popups]]",
    defaultpopupRedlinkSummary: "Removing link to empty page [[%s]] using [[Project:Navigation_popups|popups]]",
    defaultpopupFixDabsSummary: "Disambiguate [[%s]] to [[%s]] using [[Project:Navigation_popups|popups]]",
    defaultpopupFixRedirsSummary: "Redirect bypass from [[%s]] to [[%s]] using [[Project:Navigation_popups|popups]]",
    defaultpopupExtendedRevertSummary: "Revert to revision dated %s by %s, oldid %s using [[Project:Navigation_popups|popups]]",
    defaultpopupRevertToPreviousSummary: "Revert to the revision prior to revision %s using [[Project:Navigation_popups|popups]]",
    defaultpopupRevertSummary: "Revert to revision %s using [[Project:Navigation_popups|popups]]",
    defaultpopupQueriedRevertToPreviousSummary: "Revert to the revision prior to revision $1 dated $2 by $3 using [[Project:Navigation_popups|popups]]",
    defaultpopupQueriedRevertSummary: "Revert to revision $1 dated $2 by $3 using [[Project:Navigation_popups|popups]]",
    defaultpopupRmDabLinkSummary: "Remove link to dab page [[%s]] using [[Project:Navigation_popups|popups]]",
    Redirects: "Redirects",
    " to ": " to ",
    "Bypass redirect": "Bypass redirect",
    "Fix this redirect": "Fix this redirect",
    disambig: "disambig",
    disambigHint: "Disambiguate this link to [[%s]]",
    "Click to disambiguate this link to:": "Click to disambiguate this link to:",
    "remove this link": "remove this link",
    "remove all links to this page from this article": "remove all links to this page from this article",
    "remove all links to this disambig page from this article": "remove all links to this disambig page from this article",
    mainlink: "mainlink",
    wikiLink: "wikiLink",
    wikiLinks: "wikiLinks",
    "links here": "links here",
    whatLinksHere: "whatLinksHere",
    "what links here": "what links here",
    WhatlinkshereHint: "List the pages that are hyperlinked to %s",
    unwatchShort: "un",
    watchThingy: "watch",
    watchHint: "Add %s to my watchlist",
    unwatchHint: "Remove %s from my watchlist",
    "Only found one editor: %s made %s edits": "Only found one editor: %s made %s edits",
    "%s seems to be the last editor to the page %s": "%s seems to be the last editor to the page %s",
    rss: "rss",
    // diff previews
    "Diff truncated for performance reasons": "Diff truncated for performance reasons",
    "Old revision": "Old revision",
    "New revision": "New revision",
    "Something went wrong :-(": "Something went wrong :-(",
    "Empty revision, maybe non-existent": "Empty revision, maybe non-existent",
    "Unknown date": "Unknown date",
    // other special previews
    "Empty category": "Empty category",
    "Category members (%s shown)": "Category members (%s shown)",
    "No image links found": "No image links found",
    "File links": "File links",
    "No image found": "No image found",
    "Image from Commons": "Image from Commons",
    "Description page": "Description page",
    "Alt text:": "Alt text:",
    revdel: "Hidden revision",
    // user-related actions and info
    user: "user",
    "user&nbsp;page": "user&nbsp;page",
    "user talk": "user talk",
    "edit user talk": "edit user talk",
    "leave comment": "leave comment",
    email: "email",
    "email user": "email user",
    EmailuserHint: "Send an email to %s",
    space: "space",
    PrefixIndexHint: "Show pages in the userspace of %s",
    count: "count",
    "edit counter": "edit counter",
    editCounterLinkHint: "Count the contributions made by %s",
    contribs: "contribs",
    contributions: "contributions",
    deletedContribs: "deleted contributions",
    DeletedcontributionsHint: "List deleted edits made by %s",
    ContributionsHint: "List the contributions made by %s",
    log: "log",
    "user log": "user log",
    userLogHint: "Show %s's user log",
    arin: "ARIN lookup",
    "Look up %s in ARIN whois database": "Look up %s in the ARIN whois database",
    unblockShort: "un",
    block: "block",
    "block user": "block user",
    IpblocklistHint: "Unblock %s",
    BlockipHint: "Prevent %s from editing",
    "block log": "block log",
    blockLogHint: "Show the block log for %s",
    protectLogHint: "Show the protection log for %s",
    pageLogHint: "Show the page log for %s",
    deleteLogHint: "Show the deletion log for %s",
    "Invalid %s %s": "The option %s is invalid: %s",
    "No backlinks found": "No backlinks found",
    " and more": " and more",
    undo: "undo",
    undoHint: "undo this edit",
    "Download preview data": "Download preview data",
    "Invalid or IP user": "Invalid or IP user",
    "Not a registered username": "Not a registered username",
    BLOCKED: "BLOCKED",
    "Has blocks": "Has blocks",
    " edits since: ": " edits since: ",
    "last edit on ": "last edit on ",
    "he/him": "he/him",
    "she/her": "she/her",
    // Autoediting
    "Enter a non-empty edit summary or press cancel to abort": "Enter a non-empty edit summary or press cancel to abort",
    "Failed to get revision information, please edit manually.\n\n": "Failed to get revision information, please edit manually.\n\n",
    "The %s button has been automatically clicked. Please wait for the next page to load.": "The %s button has been automatically clicked. Please wait for the next page to load.",
    "Could not find button %s. Please check the settings in your javascript file.": "Could not find button %s. Please check the settings in your javascript file.",
    // Popups setup
    "Open full-size image": "Open full-size image",
    autoedit_version: "np20140416"
  };
  const popupString = (str) => {
    if (message !== void 0 && message && message[str]) {
      return message[str];
    }
    if (pg.string[str]) {
      return pg.string[str];
    }
    return str;
  };
  const tprintf = (str, subs) => {
    if (typeof subs !== typeof []) {
      subs = [subs];
    }
    return simplePrintf(popupString(str), subs);
  };
  if (document.readyState === "complete") {
    autoEdit();
  } else {
    $(window).on("load", autoEdit);
  }
  (() => {
    let once = true;
    const dynamicContentHandler = ($content) => {
      if ($content.attr("id") === "mw-content-text" && once) {
        once = false;
        return;
      }
      const registerHooksForVisibleNavpops = () => {
        for (let i = 0; pg.current.links && i < pg.current.links.length; i++) {
          const navpop = pg.current.links[i].navpopup;
          if (!navpop || !navpop.isVisible()) {
            continue;
          }
          Navpopup.tracker.addHook(posCheckerHook(navpop));
        }
      };
      const doIt = () => {
        registerHooksForVisibleNavpops();
        $content.each((_index, element) => {
          element.ranSetupTooltipsAlready = false;
          setupTooltips(element);
        });
      };
      setupPopups(doIt);
    };
    mw.hook("wikipage.content").add(dynamicContentHandler);
    mw.hook("ext.echo.overlay.beforeShowingOverlay").add(($overlay) => {
      dynamicContentHandler($overlay.find(".mw-echo-state"));
    });
  })();
};
//! src/Navigation_popups/Navigation_popups.ts
$(popups);

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL05hdmlnYXRpb25fcG9wdXBzL21vZHVsZXMvYXBpLnRzIiwgInNyYy9OYXZpZ2F0aW9uX3BvcHVwcy9tb2R1bGVzL3N0cmluZy50cyIsICJzcmMvTmF2aWdhdGlvbl9wb3B1cHMvbW9kdWxlcy9jb3JlLmpzIiwgInNyYy9OYXZpZ2F0aW9uX3BvcHVwcy9OYXZpZ2F0aW9uX3BvcHVwcy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHtpbml0TXdBcGl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5cbmNvbnN0IGFwaTogbXcuQXBpID0gaW5pdE13QXBpKCdOYXZpZ2F0aW9uIHBvcHVwcy8xLjAnKTtcblxuZXhwb3J0IHthcGl9O1xuIiwgIi8vIFRyYW5zbGF0YWJsZSBzdHJpbmdzXG5jb25zdCBtZXNzYWdlOiB7W2tleTogc3RyaW5nXTogc3RyaW5nfSA9IHtcblx0Ly8gc3VtbWFyeSBkYXRhLCBzZWFyY2hpbmcgZXRjLlxuXHRhcnRpY2xlOiB3aW5kb3cud2dVTFMoJ+adoeebricsICfmop3nm64nKSxcblx0Y2F0ZWdvcnk6IHdpbmRvdy53Z1VMUygn5Liq5YiG57G7JywgJ+WAi+WIhumhnicpLFxuXHRjYXRlZ29yaWVzOiB3aW5kb3cud2dVTFMoJ+S4quWIhuexuycsICflgIvliIbpoZ4nKSxcblx0aW1hZ2U6IHdpbmRvdy53Z1VMUygn5Liq5paH5Lu2JywgJ+WAi+aqlOahiCcpLFxuXHRpbWFnZXM6IHdpbmRvdy53Z1VMUygn5Liq5paH5Lu2JywgJ+WAi+aqlOahiCcpLFxuXHRzdHViOiAn5bCP5L2c5ZOBJyxcblx0J3NlY3Rpb24gc3R1Yic6IHdpbmRvdy53Z1VMUygn5bCP56ug6IqCJywgJ+Wwj+eroOevgCcpLFxuXHQnRW1wdHkgcGFnZSc6IHdpbmRvdy53Z1VMUygn56m66aG16Z2iJywgJ+epuumggemdoicpLFxuXHRrQjogd2luZG93LndnVUxTKCfljYPlrZfoioI8c3ViPu+8iOS7pTEwMDDkuLrkuIDov5vvvIk8L3N1Yj4nLCAn5Y2D5L2N5YWD57WEPHN1Yj7vvIjku6UxMDAw54K65LiA6YCy77yJPC9zdWI+JyksXG5cdGJ5dGVzOiB3aW5kb3cud2dVTFMoJ+Wtl+iKgicsICfkvY3lhYPntYQnKSxcblx0ZGF5OiAn5aSpJyxcblx0ZGF5czogJ+WkqScsXG5cdGhvdXI6IHdpbmRvdy53Z1VMUygn5bCP5pe2JywgJ+Wwj+aZgicpLFxuXHRob3Vyczogd2luZG93LndnVUxTKCflsI/ml7YnLCAn5bCP5pmCJyksXG5cdG1pbnV0ZTogJ+WIhicsXG5cdG1pbnV0ZXM6ICfliIYnLFxuXHRzZWNvbmQ6ICfnp5InLFxuXHRzZWNvbmRzOiAn56eSJyxcblx0d2VlazogJ+WRqCcsXG5cdHdlZWtzOiAn5ZGoJyxcblx0bW9udGg6ICfmnIgnLFxuXHRtb250aHM6ICfmnIgnLFxuXHR5ZWFyOiAn5bm0Jyxcblx0eWVhcnM6ICflubQnLFxuXHRzZWFyY2g6IHdpbmRvdy53Z1VMUygn5pCc57SiJywgJ+aQnOWwiycpLFxuXHRTZWFyY2hIaW50OiB3aW5kb3cud2dVTFMoJ+aQnOe0ouWMheWQqyAlcyDnmoTpobXpnaInLCAn5pCc5bCL5YyF5ZCrICVzIOeahOmggemdoicpLFxuXHR3ZWI6ICdCaW5nJyxcblx0Z2xvYmFsOiAn5YWo5Z+fJyxcblx0J21vcmUuLi4nOiAn5pu05aSa4oCm4oCmJyxcblx0Ly8gYXJ0aWNsZS1yZWxhdGVkIGFjdGlvbnMgYW5kIGluZm9cblx0Ly8gKHNvbWUgYWN0aW9ucyBhbHNvIGFwcGx5IHRvIHVzZXIgcGFnZXMpXG5cdGFjdGlvbnM6IHdpbmRvdy53Z1VMUygn5pON5L2cJywgJ+WLleS9nCcpLFxuXHQvLyAvLy8gdmlldyBhcnRpY2xlcyBhbmQgdmlldyB0YWxrXG5cdHBvcHVwc01lbnU6ICdQb3B1cHMnLFxuXHQnZGlzYWJsZSBwcmV2aWV3cyc6IHdpbmRvdy53Z1VMUygn56aB55So6aKE6KeIJywgJ+emgeeUqOmgkOimvScpLFxuXHR0b2dnbGVQcmV2aWV3c0hpbnQ6IHdpbmRvdy53Z1VMUygn5YiH5o2i5pys6aG1IFBvcHVwcyDnmoTpooTop4jlvIDlhbMnLCAn5YiH5o+b5pys6aCBIFBvcHVwcyDnmoTpoJDopr3plovpl5wnKSxcblx0J3RvZ2dsZSBwcmV2aWV3cyc6IHdpbmRvdy53Z1VMUygn5YiH5o2i6aKE6KeI5byA5YWzJywgJ+WIh+aPm+mgkOimvemWi+mXnCcpLFxuXHRyZXNldDogd2luZG93LndnVUxTKCflpI3kvY0nLCAn6KSH5L2NJyksXG5cdGRpc2FibGU6ICfnpoHnlKggUG9wdXBzJyxcblx0ZGlzYWJsZVBvcHVwc0hpbnQ6IHdpbmRvdy53Z1VMUyhcblx0XHQn5Zyo5pys6aG156aB55SoIFBvcHVwc++8jOWIt+aWsOmhtemdouS7pemHjeaWsOWQr+eUqOOAgicsXG5cdFx0J+WcqOacrOmggeemgeeUqCBQb3B1cHPvvIzph43mlrDmlbTnkIbpoIHpnaLku6Xph43mlrDllZ/nlKjjgIInXG5cdCksXG5cdHB1cmdlUG9wdXBzSGludDogd2luZG93LndnVUxTKCflpI3kvY0gUG9wdXBz77yM5riF6Zmk5omA5pyJ57yT5a2Y5pWw5o2u44CCJywgJ+ikh+S9jSBQb3B1cHPvvIzmuIXpmaTmiYDmnInlv6vlj5bos4fmlpnjgIInKSxcblx0UG9wdXBzSGludDogd2luZG93LndnVUxTKCflpI3kvY0gUG9wdXBz77yM5riF6Zmk5omA5pyJ57yT5a2Y5pWw5o2u44CCJywgJ+ikh+S9jSBQb3B1cHPvvIzmuIXpmaTmiYDmnInlv6vlj5bos4fmlpnjgIInKSxcblx0c3BhY2ViYXI6ICfnqbrmoLwnLFxuXHR2aWV3OiB3aW5kb3cud2dVTFMoJ+afpeeciycsICfmqqLoppYnKSxcblx0J3ZpZXcgYXJ0aWNsZSc6IHdpbmRvdy53Z1VMUygn5p+l55yL5p2h55uuJywgJ+aqouimluaineebricpLFxuXHR2aWV3SGludDogd2luZG93LndnVUxTKCfliY3lvoAgJXMnLCAn5YmN5b6AICVzJyksXG5cdHRhbGs6IHdpbmRvdy53Z1VMUygn6K6o6K66JywgJ+iojuirlicpLFxuXHQndGFsayBwYWdlJzogd2luZG93LndnVUxTKCforqjorrrpobUnLCAn6KiO6KuW6aCBJyksXG5cdCd0aGlzJm5ic3A7cmV2aXNpb24nOiB3aW5kb3cud2dVTFMoJ+atpOS/ruiuoueJiOacrCcsICfmraTkv67oqILniYjmnKwnKSxcblx0J3JldmlzaW9uICVzIG9mICVzJzogd2luZG93LndnVUxTKCfpobXpnaIgJDIg55qE5L+u6K6i54mI5pysICQxJywgJ+mggemdoiAkMiDnmoTkv67oqILniYjmnKwgJDEnKSxcblx0J1JldmlzaW9uICVzIG9mICVzJzogd2luZG93LndnVUxTKCfpobXpnaIgJDIg55qE5L+u6K6i54mI5pysICQxJywgJ+mggemdoiAkMiDnmoTkv67oqILniYjmnKwgJDEnKSxcblx0J3RoZSByZXZpc2lvbiBwcmlvciB0byByZXZpc2lvbiAlcyBvZiAlcyc6IHdpbmRvdy53Z1VMUyhcblx0XHQn6aG16Z2iICQyIOeahOS/ruiuoueJiOacrCAkMSDkuYvliY3nmoTkv67orqLniYjmnKwnLFxuXHRcdCfpoIHpnaIgJDIg55qE5L+u6KiC54mI5pysICQxIOS5i+WJjeeahOS/ruiogueJiOacrCdcblx0KSxcblx0J1RvZ2dsZSBpbWFnZSBzaXplJzogd2luZG93LndnVUxTKCfngrnlh7vliIfmjaLlm77niYflpKflsI8nLCAn6bue5pOK5YiH5o+b5ZyW54mH5aSn5bCPJyksXG5cdGRlbDogd2luZG93LndnVUxTKCfliKDpmaQnLCAn5Yig6ZmkJyksXG5cdC8vIC8vLyBkZWxldGUsIHByb3RlY3QsIG1vdmVcblx0ZGVsZXRlOiB3aW5kb3cud2dVTFMoJ+WIoOmZpCcsICfliKDpmaQnKSxcblx0ZGVsZXRlSGludDogd2luZG93LndnVUxTKCfliKDpmaQgJXMnLCAn5Yig6ZmkICVzJyksXG5cdHVuZGVsZXRlU2hvcnQ6IHdpbmRvdy53Z1VMUygn5oGi5aSNJywgJ+aBouW+qScpLFxuXHRVbmRlbGV0ZUhpbnQ6IHdpbmRvdy53Z1VMUygn5oGi5aSNICVzJywgJ+aBouW+qSAlcycpLFxuXHRwcm90ZWN0OiB3aW5kb3cud2dVTFMoJ+S/neaKpCcsICfkv53orbcnKSxcblx0cHJvdGVjdEhpbnQ6IHdpbmRvdy53Z1VMUygn5L+d5oqkICVzJywgJ+S/neittyAlcycpLFxuXHR1bnByb3RlY3RTaG9ydDogd2luZG93LndnVUxTKCfop6PpmaQnLCAn6Kej6ZmkJyksXG5cdHVucHJvdGVjdEhpbnQ6IHdpbmRvdy53Z1VMUygn6Kej6Zmk5a+5ICVzIOeahOS/neaKpCcsICfop6PpmaTlsI0gJXMg55qE5L+d6K23JyksXG5cdG1vdmU6IHdpbmRvdy53Z1VMUygn56e75YqoJywgJ+enu+WLlScpLFxuXHQnbW92ZSBwYWdlJzogd2luZG93LndnVUxTKCfnp7vliqjpobXpnaInLCAn56e75YuV6aCB6Z2iJyksXG5cdE1vdmVwYWdlSGludDogd2luZG93LndnVUxTKCfkv67mlLkgJXMg55qE5qCH6aKYJywgJ+S/ruaUuSAlcyDnmoTmqJnpoYwnKSxcblx0ZWRpdDogd2luZG93LndnVUxTKCfnvJbovpEnLCAn57eo6LyvJyksXG5cdC8vIC8vLyBlZGl0IGFydGljbGVzIGFuZCB0YWxrXG5cdCdlZGl0IGFydGljbGUnOiB3aW5kb3cud2dVTFMoJ+e8lui+keadoeebricsICfnt6jovK/mop3nm64nKSxcblx0ZWRpdEhpbnQ6IHdpbmRvdy53Z1VMUygn5L+u5pS5ICVzIOeahOWGheWuuScsICfkv67mlLkgJXMg55qE5YWn5a65JyksXG5cdCdlZGl0IHRhbGsnOiB3aW5kb3cud2dVTFMoJ+e8lui+keiuqOiuuumhtScsICfnt6jovK/lsI3oqbHpoIEnKSxcblx0bmV3OiB3aW5kb3cud2dVTFMoJ+aWsCcsICfmlrAnKSxcblx0J25ldyB0b3BpYyc6IHdpbmRvdy53Z1VMUygn5paw6K+d6aKYJywgJ+aWsOipsemhjCcpLFxuXHRuZXdTZWN0aW9uSGludDogd2luZG93LndnVUxTKCflnKggJXMg5aKe5Yqg5paw55qE6K6o6K666K+d6aKYJywgJ+WcqCAlcyDlop7liqDmlrDnmoToqI7oq5boqbHpoYwnKSxcblx0J251bGwgZWRpdCc6IHdpbmRvdy53Z1VMUygn56m657yW6L6RJywgJ+epuue3qOi8rycpLFxuXHRudWxsRWRpdEhpbnQ6IHdpbmRvdy53Z1VMUygn6L+b6KGM5LiA5qyh5a+5ICVzIOeahOepuue8lui+kScsICfoo73pgKDkuIDmrKHlsI0gJXMg55qE56m657eo6LyvJyksXG5cdGhpc3Q6IHdpbmRvdy53Z1VMUygn5Y6G5Y+yJywgJ+att+WPsicpLFxuXHQvLyAvLy8gaGlzdG9yeSwgZGlmZnMsIGVkaXRvcnMsIHJlbGF0ZWRcblx0aGlzdG9yeTogd2luZG93LndnVUxTKCfljoblj7InLCAn5q235Y+yJyksXG5cdGhpc3RvcnlIaW50OiB3aW5kb3cud2dVTFMoJyVzIOeahOS/ruiuouWOhuWPsicsICclcyDnmoTkv67oqILmrbflj7InKSxcblx0bGFzdDogd2luZG93LndnVUxTKCfkuYvliY0nLCAn5LmL5YmNJyksXG5cdC8vIFtbTWVkaWFXaWtpOkxhc3RdXVxuXHRsYXN0RWRpdDogd2luZG93LndnVUxTKCfmnIDov5Hmm7TmlLknLCAn5pyA6L+R5pu05pS5JyksXG5cdCdzaG93IGxhc3QgZWRpdCc6IHdpbmRvdy53Z1VMUygn5pyA6L+R5LiA5qyh5pu05pS5JywgJ+acgOaWsOS4gOasoeS/ruiogicpLFxuXHQnU2hvdyB0aGUgbGFzdCBlZGl0Jzogd2luZG93LndnVUxTKCfmmL7npLrmnIDov5HkuIDmrKHmm7TmlLnnmoTlt67lvIInLCAn6aGv56S65pyA5paw5LiA5qyh5L+u6KiC55qE5beu55WwJyksXG5cdGxhc3RDb250cmliOiB3aW5kb3cud2dVTFMoJ+acgOi/kee8lui+kScsICfmnIDov5Hnt6jovK8nKSxcblx0J2xhc3Qgc2V0IG9mIGVkaXRzJzogd2luZG93LndnVUxTKCfmnIDov5HnvJbovpEnLCAn5pyA6L+R57eo6LyvJyksXG5cdGxhc3RDb250cmliSGludDogd2luZG93LndnVUxTKCfmmL7npLrnlLHmnIDlkI7kuIDkvY3nvJbovpHogIXpgKDmiJDnmoTlt67lvIInLCAn6aGv56S655Sx5pyA5b6M5LiA5L2N57eo6Lyv6ICF6KO96YCg55qE5beu55WwJyksXG5cdGN1cjogd2luZG93LndnVUxTKCflvZPliY0nLCAn55W25YmNJyksXG5cdGRpZmZDdXI6IHdpbmRvdy53Z1VMUygn5LiO5b2T5YmN54mI5pys55qE5beu5byCJywgJ+iIh+ebruWJjeeJiOacrOeahOW3rueVsCcpLFxuXHQnU2hvdyBjaGFuZ2VzIHNpbmNlIHJldmlzaW9uICVzJzogd2luZG93LndnVUxTKCfmmL7npLroh6rkv67orqLniYjmnKwgJXMg55qE5beu5byCJywgJ+mhr+ekuuiHquS/ruiogueJiOacrCAlcyDnmoTlt67nlbAnKSxcblx0JyVzIG9sZCc6IHdpbmRvdy53Z1VMUygnJXMg5YmN55qE5pyA5ZCO54mI5pysJywgJyVzIOWJjeeahOacgOWQjueJiOacrCcpLFxuXHQvLyBhcyBpbiA0IHdlZWtzIG9sZFxuXHRvbGRFZGl0OiB3aW5kb3cud2dVTFMoJ+aXp+e8lui+kScsICfoiIrnt6jovK8nKSxcblx0cHVyZ2U6IHdpbmRvdy53Z1VMUygn5riF6Zmk57yT5a2YJywgJ+a4hemZpOW/q+WPlicpLFxuXHRwdXJnZUhpbnQ6IHdpbmRvdy53Z1VMUygn5riF6Zmk5pyN5Yqh5Zmo5LitICVzIOeahOe8k+WtmCcsICfmuIXpmaTkvLrmnI3lmajkuK0gJXMg55qE5b+r5Y+WJyksXG5cdHJhdzogd2luZG93LndnVUxTKCfmupDku6PnoIEnLCAn5Y6f5aeL56K8JyksXG5cdHJhd0hpbnQ6IHdpbmRvdy53Z1VMUygn5p+l55yLICVzIOeahOa6kOS7o+eggScsICfmqqLoppYgJXMg55qE5Y6f5aeL56K8JyksXG5cdHJlbmRlcjogd2luZG93LndnVUxTKCfku4XmraPmlocnLCAn5YOF5q2j5paHJyksXG5cdHJlbmRlckhpbnQ6IHdpbmRvdy53Z1VMUygn5pi+56S6ICVzIOeahOe6r0hUTUzop6PmnpDvvIjku4XmraPmloflhoXlrrnvvIknLCAn6aGv56S6ICVzIOeahOe0lEhUTUzop6PmnpDvvIjlg4XmraPmloflhaflrrnvvIknKSxcblx0J1Nob3cgdGhlIGVkaXQgbWFkZSB0byBnZXQgcmV2aXNpb24nOiB3aW5kb3cud2dVTFMoJ+aYvuekuue8lui+keS7peW+l+WIsOS/ruiuoueJiOacrCcsICfpoa/npLrnt6jovK/ku6XlvpfliLDkv67oqILniYjmnKwnKSxcblx0c2luY2VNZTogd2luZG93LndnVUxTKCfoh6rmiJEnLCAn6Ieq5oiRJyksXG5cdCdjaGFuZ2VzIHNpbmNlIG1pbmUnOiB3aW5kb3cud2dVTFMoJ+iHquaIkeS/ruiuoueahOW3ruW8gicsICfoh6rmiJHkv67oqILnmoTlt67nlbAnKSxcblx0c2luY2VNZUhpbnQ6IHdpbmRvdy53Z1VMUygn5pi+56S66Ieq5oiR5LiK5qyh5L+u5pS55Lul5p2l55qE5beu5byCJywgJ+mhr+ekuuiHquaIkeS4iuasoeS/ruaUueS7peS+hueahOW3rueVsCcpLFxuXHRcIkNvdWxkbid0IGZpbmQgYW4gZWRpdCBieSAlc1xcbmluIHRoZSBsYXN0ICVzIGVkaXRzIHRvXFxuJXNcIjogd2luZG93LndnVUxTKFxuXHRcdCflnKggJDMg5pyA6L+RICQyIOasoee8lui+keS4reaJvuS4jeWIsCAkMSDlgZrlh7rnmoTkv67mlLknLFxuXHRcdCflnKggJDMg5pyA6L+RICQyIOasoee3qOi8r+S4reaJvuS4jeWIsCAkMSDlgZrlh7rnmoTkv67mlLknXG5cdCksXG5cdGVkczogd2luZG93LndnVUxTKCfnvJbovpEnLCAn57eo6LyvJyksXG5cdGVkaXRvcnM6IHdpbmRvdy53Z1VMUygn57yW6L6R6ICFJywgJ+e3qOi8r+iAhScpLFxuXHRlZGl0b3JMaXN0SGludDogd2luZG93LndnVUxTKCfliJflh7rnvJbovpHov4cgJXMg55qE55So5oi3JywgJ+WIl+WHuue3qOi8r+mBjiAlcyDnmoTkvb/nlKjogIUnKSxcblx0cmVsYXRlZDogd2luZG93LndnVUxTKCfnm7jlhbMnLCAn55u46ZecJyksXG5cdHJlbGF0ZWRDaGFuZ2VzOiB3aW5kb3cud2dVTFMoJ+ebuOWFs+abtOaUuScsICfnm7jpl5zmm7TmlLknKSxcblx0J3JlbGF0ZWQgY2hhbmdlcyc6IHdpbmRvdy53Z1VMUygn55u45YWz5pu05pS5JywgJ+ebuOmXnOabtOaUuScpLFxuXHRSZWNlbnRjaGFuZ2VzbGlua2VkSGludDogd2luZG93LndnVUxTKCfmmL7npLrnm7jlhbMgJXMg55qE5L+u5pS5JywgJ+mhr+ekuuebuOmXnCAlcyDnmoTkv67mlLknKSxcblx0ZWRpdE9sZDogd2luZG93LndnVUxTKCfnvJbovpHml6fniYgnLCAn57eo6Lyv6IiK54mIJyksXG5cdC8vIC8vLyBlZGl0IG9sZCB2ZXJzaW9uLCBvciByZXZlcnRcblx0cnY6IHdpbmRvdy53Z1VMUygn5Zue6YCAJywgJ+aBouW+qScpLFxuXHRyZXZlcnQ6IHdpbmRvdy53Z1VMUygn5Zue6YCAJywgJ+aBouW+qScpLFxuXHRyZXZlcnRIaW50OiB3aW5kb3cud2dVTFMoJ+WbnumAgOWIsCAlcycsICfmgaLlvqnliLAgJXMnKSxcblx0dW5kbzogd2luZG93LndnVUxTKCfmkqTplIAnLCAn5pKk6Yq3JyksXG5cdHVuZG9IaW50OiB3aW5kb3cud2dVTFMoJ+aSpOmUgOi/measoee8lui+kScsICfmkqTpirfpgJnmrKHnt6jovK8nKSxcblx0ZGVmYXVsdHBvcHVwUmVkbGlua1N1bW1hcnk6IHdpbmRvdy53Z1VMUyhcblx0XHQn56e76Zmk5Yiw56m66aG16Z2iW1slc11d55qE6ZO+5o6l77yIUG9wdXBz77yJJyxcblx0XHQn56e76Zmk5Yiw56m66aCB6Z2iW1slc11d55qE6YCj57WQ77yIUG9wdXBz77yJJ1xuXHQpLFxuXHRkZWZhdWx0cG9wdXBGaXhEYWJzU3VtbWFyeTogd2luZG93LndnVUxTKCfmtojmrafkuYlbWyVzXV3liLBbWyVzXV3vvIhQb3B1cHPvvIknLCAn5raI5q2n576pW1slc11d5YiwW1slc11d77yIUG9wdXBz77yJJyksXG5cdGRlZmF1bHRwb3B1cEZpeFJlZGlyc1N1bW1hcnk6IHdpbmRvdy53Z1VMUyhcblx0XHQn5b+955Wl5LuOW1slc11d5YiwW1slc11d55qE6YeN5a6a5ZCR77yIUG9wdXBz77yJJyxcblx0XHQn5b+955Wl5b6eW1slc11d5YiwW1slc11d55qE6YeN5paw5bCO5ZCR77yIUG9wdXBz77yJJ1xuXHQpLFxuXHRkZWZhdWx0cG9wdXBFeHRlbmRlZFJldmVydFN1bW1hcnk6IHdpbmRvdy53Z1VMUyhcblx0XHQn5Zue6YCA5YiwJDLlnKgkMeaXtue8lui+keeahOS/ruiuoueJiOacrCQz77yIUG9wdXBz77yJJyxcblx0XHQn6YKE5Y6f5YiwJDLlnKgkMeaZguijveS9nOeahOS/ruiogueJiOacrCQz77yIUG9wdXBz77yJJ1xuXHQpLFxuXHRkZWZhdWx0cG9wdXBSZXZlcnRUb1ByZXZpb3VzU3VtbWFyeTogd2luZG93LndnVUxTKFxuXHRcdCflm57pgIDliLDkv67orqLniYjmnKwlc+eahOS4iuS4gOS4queJiOacrO+8iFBvcHVwc++8iScsXG5cdFx0J+mChOWOn+WIsOS/ruiogueJiOacrCVz55qE5LiK5LiA5YCL54mI5pys77yIUG9wdXBz77yJJ1xuXHQpLFxuXHRkZWZhdWx0cG9wdXBSZXZlcnRTdW1tYXJ5OiB3aW5kb3cud2dVTFMoJ+WbnumAgOWIsOS/ruiuoueJiOacrCVz77yIUG9wdXBz77yJJywgJ+mChOWOn+WIsOS/ruiogueJiOacrCVz77yIUG9wdXBz77yJJyksXG5cdGRlZmF1bHRwb3B1cFF1ZXJpZWRSZXZlcnRUb1ByZXZpb3VzU3VtbWFyeTogd2luZG93LndnVUxTKFxuXHRcdCflm57pgIDliLDkv67orqLniYjmnKwkMeeahOS4iuS4gOS4queJiOacrO+8jOeUsSQz5ZyoJDLml7bnvJbovpHvvIhQb3B1cHPvvIknLFxuXHRcdCfpgoTljp/liLDkv67oqILniYjmnKwkMeeahOS4iuS4gOWAi+eJiOacrO+8jOeUsSQz5ZyoJDLmmYLoo73kvZzvvIhQb3B1cHPvvIknXG5cdCksXG5cdGRlZmF1bHRwb3B1cFF1ZXJpZWRSZXZlcnRTdW1tYXJ5OiB3aW5kb3cud2dVTFMoXG5cdFx0J+WbnumAgOWIsCQz5ZyoJDLml7bnvJbovpHnmoTkv67orqLniYjmnKwkMe+8iFBvcHVwc++8iScsXG5cdFx0J+mChOWOn+WIsCQz5ZyoJDLmmYLoo73kvZznmoTkv67oqILniYjmnKwkMe+8iFBvcHVwc++8iSdcblx0KSxcblx0ZGVmYXVsdHBvcHVwUm1EYWJMaW5rU3VtbWFyeTogd2luZG93LndnVUxTKFxuXHRcdCfnp7vpmaTliLDmtojmrafkuYnpobVbWyVzXV3nmoTpk77mjqXvvIhQb3B1cHPvvIknLFxuXHRcdCfnp7vpmaTliLDmtojmrafnvqnpoIFbWyVzXV3nmoTpgKPntZDvvIhQb3B1cHPvvIknXG5cdCksXG5cdFJlZGlyZWN0czogd2luZG93LndnVUxTKCfph43lrprlkJEnLCAn6YeN5a6a5ZCRJyksXG5cdC8vIGFzIGluIFJlZGlyZWN0cyB0byAuLi5cblx0Ly8gXCIgdG8gXCI6IHdpbmRvdy53Z1VMUyggXCLliLBcIixcIuWIsFwiICksXG5cdC8vIGFzIGluIFJlZGlyZWN0cyB0byAuLi5cblx0J0J5cGFzcyByZWRpcmVjdCc6IHdpbmRvdy53Z1VMUygn5b+955Wl6YeN5a6a5ZCRJywgJ+W/veeVpemHjeaWsOWwjuWQkScpLFxuXHQnRml4IHRoaXMgcmVkaXJlY3QnOiB3aW5kb3cud2dVTFMoJ+S/ruWkjemHjeWumuWQkScsICfkv67lvqnph43mlrDlsI7lkJEnKSxcblx0ZGlzYW1iaWc6IHdpbmRvdy53Z1VMUygn5raI5q2n5LmJJywgJ+a2iOatp+e+qScpLFxuXHQvLyAvLy8gYWRkIG9yIHJlbW92ZSBkYWIgZXRjLlxuXHRkaXNhbWJpZ0hpbnQ6IHdpbmRvdy53Z1VMUygn5raI5q2n5LmJ6L+Z5Liq6ZO+5o6l5YiwIFtbJXNdXScsICfmtojmrafnvqnpgJnlgIvpgKPntZDliLAgW1slc11dJyksXG5cdCdDbGljayB0byBkaXNhbWJpZ3VhdGUgdGhpcyBsaW5rIHRvOic6IHdpbmRvdy53Z1VMUygn54K55Ye75Lul5raI5q2n5LmJ6L+Z5Liq6ZO+5o6l5Yiw77yaJywgJ+m7nuaTiuS7pea2iOatp+e+qemAmeWAi+mAo+e1kOWIsO+8micpLFxuXHQncmVtb3ZlIHRoaXMgbGluayc6IHdpbmRvdy53Z1VMUygn56e76Zmk6ZO+5o6lJywgJ+enu+mZpOmAo+e1kCcpLFxuXHQncmVtb3ZlIGFsbCBsaW5rcyB0byB0aGlzIHBhZ2UgZnJvbSB0aGlzIGFydGljbGUnOiB3aW5kb3cud2dVTFMoXG5cdFx0J+enu+mZpOatpOadoeebruWIsOi/memhteeahOaJgOaciemTvuaOpScsXG5cdFx0J+enu+mZpOatpOaineebruWIsOmAmemggeeahOaJgOaciemAo+e1kCdcblx0KSxcblx0J3JlbW92ZSBhbGwgbGlua3MgdG8gdGhpcyBkaXNhbWJpZyBwYWdlIGZyb20gdGhpcyBhcnRpY2xlJzogd2luZG93LndnVUxTKFxuXHRcdCfnp7vpmaTmraTmnaHnm67liLDov5nmtojmrafkuYnnmoTmiYDmnInpk77mjqUnLFxuXHRcdCfnp7vpmaTmraTmop3nm67liLDpgJnmtojmrafnvqnnmoTmiYDmnInpgKPntZAnXG5cdCksXG5cdG1haW5saW5rOiB3aW5kb3cud2dVTFMoJ+S4u+mTvuaOpScsICfkuLvpgKPntZAnKSxcblx0Ly8gLy8vIGxpbmtzLCB3YXRjaCwgdW53YXRjaFxuXHR3aWtpTGluazogd2luZG93LndnVUxTKCfkuKrlhoXpg6jpk77mjqUnLCAn5Liq5YWn6YOo6YCj57WQJyksXG5cdHdpa2lMaW5rczogd2luZG93LndnVUxTKCfkuKrlhoXpg6jpk77mjqUnLCAn5Liq5YWn6YOo6YCj57WQJyksXG5cdCdsaW5rcyBoZXJlJzogd2luZG93LndnVUxTKCfpk77lhaUnLCAn6Y+I5YWlJyksXG5cdHdoYXRMaW5rc0hlcmU6IHdpbmRvdy53Z1VMUygn6ZO+5YWl6aG16Z2iJywgJ+mPiOWFpemggemdoicpLFxuXHQnd2hhdCBsaW5rcyBoZXJlJzogd2luZG93LndnVUxTKCfpk77lhaXpobXpnaInLCAn6Y+I5YWl6aCB6Z2iJyksXG5cdFdoYXRsaW5rc2hlcmVIaW50OiB3aW5kb3cud2dVTFMoJ+aYvuekuumTvuaOpeWIsCAlcyDnmoTpobXpnaInLCAn6aGv56S66YCj57WQ5YiwICVzIOeahOmggemdoicpLFxuXHR1bndhdGNoU2hvcnQ6IHdpbmRvdy53Z1VMUygn5Y+W5raIJywgJ+WPlua2iCcpLFxuXHR3YXRjaFRoaW5neTogd2luZG93LndnVUxTKCfnm5Hop4YnLCAn55uj6KaWJyksXG5cdC8vIGNhbGxlZCB3YXRjaFRoaW5neSBiZWNhdXNlIHt9LndhdGNoIGlzIGEgZnVuY3Rpb25cblx0d2F0Y2hIaW50OiB3aW5kb3cud2dVTFMoJ+WKoOWFpSAlcyDliLDmiJHnmoTnm5Hop4bliJfooagnLCAn5Yqg5YWlICVzIOWIsOaIkeeahOebo+imluWIl+ihqCcpLFxuXHR1bndhdGNoSGludDogd2luZG93LndnVUxTKCfku47miJHnmoTnm5Hop4bliJfooajnp7vpmaQgJXMnLCAn5b6e5oiR55qE55uj6KaW5YiX6KGo56e76ZmkICVzJyksXG5cdCdPbmx5IGZvdW5kIG9uZSBlZGl0b3I6ICVzIG1hZGUgJXMgZWRpdHMnOiB3aW5kb3cud2dVTFMoXG5cdFx0J+S7heaJvuWIsOS4gOS9jee8luiAhe+8miVzIOWItumAoOS6hiAlcyDmrKHnvJbovpEnLFxuXHRcdCflg4Xmib7liLDkuIDkvY3nt6jogIXvvJolcyDoo73pgKDkuoYgJXMg5qyh57eo6LyvJ1xuXHQpLFxuXHQnJXMgc2VlbXMgdG8gYmUgdGhlIGxhc3QgZWRpdG9yIHRvIHRoZSBwYWdlICVzJzogd2luZG93LndnVUxTKFxuXHRcdCclcyDnnIvkuIrljrvmmK8gJXMg6L+Z6aG155qE5pyA5ZCO5LiA5L2N57yW6ICFJyxcblx0XHQnJXMg55yL5LiK5Y675pivICVzIOmAmemggeeahOacgOW+jOS4gOS9jee3qOiAhSdcblx0KSxcblx0cnNzOiB3aW5kb3cud2dVTFMoJ1JTUycsICdSU1MnKSxcblx0Ly8gZGlmZiBwcmV2aWV3c1xuXHQnRGlmZiB0cnVuY2F0ZWQgZm9yIHBlcmZvcm1hbmNlIHJlYXNvbnMnOiB3aW5kb3cud2dVTFMoJ+WHuuS6juaAp+iDveiAg+iZke+8jOW3ruW8guW3suiiq+aIquaWrScsICflh7rmlrzmlYjog73ogIPmha7vvIzlt67nlbDlt7LooqvmiKrmlrcnKSxcblx0J09sZCByZXZpc2lvbic6IHdpbmRvdy53Z1VMUygn5pen54mI5pysJywgJ+iIiueJiOacrCcpLFxuXHQnTmV3IHJldmlzaW9uJzogd2luZG93LndnVUxTKCfmlrDniYjmnKwnLCAn5paw54mI5pysJyksXG5cdCdTb21ldGhpbmcgd2VudCB3cm9uZyA6LSgnOiB3aW5kb3cud2dVTFMoJ+WHuumXrumimOS6hiA6LSgnLCAn5Ye65ZWP6aGM5LqGIDotKCcpLFxuXHQnRW1wdHkgcmV2aXNpb24sIG1heWJlIG5vbi1leGlzdGVudCc6IHdpbmRvdy53Z1VMUygn56m655qE5L+u6K6i77yM5Y+v6IO95bm25LiN5a2Y5ZyoJywgJ+epuueahOS/ruiogu+8jOWPr+iDveS4puS4jeWtmOWcqCcpLFxuXHQnVW5rbm93biBkYXRlJzogd2luZG93LndnVUxTKCfmnKrnn6Xml6XmnJ8nLCAn5pyq55+l5pel5pyfJyksXG5cdC8vIG90aGVyIHNwZWNpYWwgcHJldmlld3Ncblx0J0VtcHR5IGNhdGVnb3J5Jzogd2luZG93LndnVUxTKCfnqbrnmoTliIbnsbsnLCAn56m655qE5YiG6aGeJyksXG5cdCdDYXRlZ29yeSBtZW1iZXJzICglcyBzaG93biknOiB3aW5kb3cud2dVTFMoJ+WIhuexu+aIkOWRmO+8iCVzIOaYvuekuu+8iScsICfliIbpoZ7miJDlk6HvvIglcyDpoa/npLrvvIknKSxcblx0J05vIGltYWdlIGxpbmtzIGZvdW5kJzogd2luZG93LndnVUxTKCfmnKrmib7liLDmlofku7bpk77mjqUnLCAn5pyq5om+5Yiw5qqU5qGI6YCj57WQJyksXG5cdCdGaWxlIGxpbmtzJzogd2luZG93LndnVUxTKCfmlofku7bpk77mjqUnLCAn5qqU5qGI6YCj57WQJyksXG5cdCdub3QgY29tbW9ucyc6IHdpbmRvdy53Z1VMUygn57u05Z+65YWx5Lqr5Lit5peg5q2k5ZCN56ew55qE5paH5Lu244CCJywgJ+e2reWfuuWFseS6q+S4reeEoeatpOWQjeeoseeahOaqlOahiOOAgicpLFxuXHQnY29tbW9ucyBvbmx5Jzogd2luZG93LndnVUxTKCfmraTmlofku7bmnaXoh6rnu7Tln7rlhbHkuqvjgIInLCAn5q2k5qqU5qGI5L6G6Ieq57at5Z+65YWx5Lqr44CCJyksXG5cdCdObyBpbWFnZSBmb3VuZCc6IHdpbmRvdy53Z1VMUygn5om+5LiN5Yiw5paH5Lu2JywgJ+aJvuS4jeWIsOaqlOahiCcpLFxuXHQnY29tbW9ucyBkdXBlJzogd2luZG93LndnVUxTKCfnu7Tln7rlhbHkuqvkuK3lrZjlnKjmraTmlofku7bnmoTlia/mnKzjgIInLCAn57at5Z+65YWx5Lqr5Lit5a2Y5Zyo5q2k5qqU5qGI55qE5Ymv5pys44CCJyksXG5cdCdjb21tb25zIGNvbmZsaWN0Jzogd2luZG93LndnVUxTKCfnu7Tln7rlhbHkuqvkuK3lrZjlnKjmraTmlofku7blkI3np7DkuI3lkIznmoTlia/mnKzjgIInLCAn57at5Z+65YWx5Lqr5Lit5a2Y5Zyo5q2k5qqU5ZCN56ix5LiN5ZCM55qE5Ymv5pys44CCJyksXG5cdC8vIHVzZXItcmVsYXRlZCBhY3Rpb25zIGFuZCBpbmZvXG5cdHVzZXI6IHdpbmRvdy53Z1VMUygn55So5oi3JywgJ+S9v+eUqOiAhScpLFxuXHQvLyAvLy8gdXNlciBwYWdlLCB0YWxrLCBlbWFpbCwgc3BhY2Vcblx0J3VzZXImbmJzcDtwYWdlJzogd2luZG93LndnVUxTKCfnlKjmiLfpobUnLCAn5L2/55So6ICF6aCBJyksXG5cdCd1c2VyIHRhbGsnOiB3aW5kb3cud2dVTFMoJ+eUqOaIt+iuqOiuuicsICfkvb/nlKjogIXlsI3oqbEnKSxcblx0J2VkaXQgdXNlciB0YWxrJzogd2luZG93LndnVUxTKCfnvJbovpHnlKjmiLforqjorronLCAn57eo6Lyv5L2/55So6ICF5bCN6KmxJyksXG5cdCdsZWF2ZSBjb21tZW50Jzogd2luZG93LndnVUxTKCfnlZnoqIAnLCAn55WZ6KiAJyksXG5cdGVtYWlsOiB3aW5kb3cud2dVTFMoJ+eUtemCricsICfpm7vpg7UnKSxcblx0J2VtYWlsIHVzZXInOiB3aW5kb3cud2dVTFMoJ+eUtemCrueUqOaItycsICfpm7vpg7Xkvb/nlKjogIUnKSxcblx0RW1haWx1c2VySGludDogd2luZG93LndnVUxTKCfnu5kgJXMg5Y+R6YCB55S15a2Q6YKu5Lu2JywgJ+e1piAlcyDnmbzpgIHpm7vlrZDpg7Xku7YnKSxcblx0c3BhY2U6IHdpbmRvdy53Z1VMUygn5a2Q6aG16Z2iJywgJ+WtkOmggemdoicpLFxuXHQvLyBzaG9ydCBmb3JtIGZvciB1c2VyU3BhY2UgbGlua1xuXHRQcmVmaXhpbmRleEhpbnQ6IHdpbmRvdy53Z1VMUygn5pi+56S6ICVzIOeahOeUqOaIt+mhteWtkOmhtemdoicsICfpoa/npLogJXMg55qE5L2/55So6ICF6aCB5a2Q6aCB6Z2iJyksXG5cdGNvdW50OiB3aW5kb3cud2dVTFMoJ+e7n+iuoScsICfntbHoqIgnKSxcblx0Ly8gLy8vIGNvbnRyaWJ1dGlvbnMsIHRyZWUsIGxvZ1xuXHQnZWRpdCBjb3VudGVyJzogd2luZG93LndnVUxTKCfnvJbovpHmrKHmlbAnLCAn57eo6Lyv5qyh5pW4JyksXG5cdGthdGVsaW5rSGludDogd2luZG93LndnVUxTKCclcyDnmoTnvJbovpHmrKHmlbAnLCAnJXMg55qE57eo6Lyv5qyh5pW4JyksXG5cdGNvbnRyaWJzOiB3aW5kb3cud2dVTFMoJ+i0oeeMricsICfosqLnjbsnKSxcblx0Y29udHJpYnV0aW9uczogd2luZG93LndnVUxTKCfotKHnjK4nLCAn6LKi5427JyksXG5cdGRlbGV0ZWRDb250cmliczogd2luZG93LndnVUxTKCflt7LliKDpmaTnmoTotKHnjK4nLCAn5bey5Yiq6Zmk55qE6LKi5427JyksXG5cdENvbnRyaWJ1dGlvbnNIaW50OiB3aW5kb3cud2dVTFMoJyVzIOeahOeUqOaIt+i0oeeMricsICclcyDnmoTkvb/nlKjogIXosqLnjbsnKSxcblx0dHJlZTogd2luZG93LndnVUxTKCfmoJEnLCAn5qi5JyksXG5cdGNvbnRyaWJzVHJlZUhpbnQ6IHdpbmRvdy53Z1VMUygn5qC55o2u5ZCN5a2X56m66Ze05p+l55yLICVzIOeahOi0oeeMricsICfmoLnmk5rlkb3lkI3nqbrplpPmqqLoppYgJXMg55qE6LKi5427JyksXG5cdGxvZzogd2luZG93LndnVUxTKCfml6Xlv5cnLCAn5pel6KqMJyksXG5cdCd1c2VyIGxvZyc6IHdpbmRvdy53Z1VMUygn55So5oi35pel5b+XJywgJ+S9v+eUqOiAheaXpeiqjCcpLFxuXHR1c2VyTG9nSGludDogd2luZG93LndnVUxTKCfmmL7npLogJXMg55qE55So5oi35pel5b+XJywgJ+mhr+ekuiAlcyDnmoTkvb/nlKjogIXml6XoqownKSxcblx0dW5ibG9ja1Nob3J0OiB3aW5kb3cud2dVTFMoJ+ino+mZpCcsICfop6PpmaQnKSxcblx0YmxvY2s6IHdpbmRvdy53Z1VMUygn5bCB56aBJywgJ+WwgemOlicpLFxuXHQnYmxvY2sgdXNlcic6IHdpbmRvdy53Z1VMUygn5bCB56aB55So5oi3JywgJ+WwgemOluS9v+eUqOiAhScpLFxuXHRJcGJsb2NrbGlzdEhpbnQ6IHdpbmRvdy53Z1VMUygn6Kej5bCBICVzJywgJ+ino+WwgSAlcycpLFxuXHRCbG9ja2lwSGludDogd2luZG93LndnVUxTKCflsIHnpoEgJXMnLCAn5bCB6Y6WICVzJyksXG5cdCdibG9jayBsb2cnOiB3aW5kb3cud2dVTFMoJ+WwgeemgeaXpeW/lycsICflsIHpjpbml6XoqownKSxcblx0YmxvY2tMb2dIaW50OiB3aW5kb3cud2dVTFMoJ+aYvuekuiAlcyDnmoTlsIHnpoHml6Xlv5cnLCAn6aGv56S6ICVzIOeahOWwgemOluaXpeiqjCcpLFxuXHRwcm90ZWN0TG9nSGludDogd2luZG93LndnVUxTKCfmmL7npLogJXMg55qE5L+d5oqk5pel5b+XJywgJ+mhr+ekuiAlcyDnmoTkv53orbfml6XoqownKSxcblx0cGFnZUxvZ0hpbnQ6IHdpbmRvdy53Z1VMUygn5pi+56S6ICVzIOeahOaXpeW/lycsICfpoa/npLogJXMg55qE5pel6KqMJyksXG5cdGRlbGV0ZUxvZ0hpbnQ6IHdpbmRvdy53Z1VMUygn5pi+56S6ICVzIOeahOWIoOmZpOaXpeW/lycsICfpoa/npLogJXMg55qE5Yiq6Zmk5pel6KqMJyksXG5cdCdJbnZhbGlkICVzICVzJzogd2luZG93LndnVUxTKCfpgInpobkgJXMg5LiN5Y+v55So77yaJXMnLCAn6YG46aCFICVzIOS4jeWPr+eUqO+8miVzJyksXG5cdG06ICflsI8nLFxuXHQvLyBBdXRvZWRpdGluZ1xuXHQnRW50ZXIgYSBub24tZW1wdHkgZWRpdCBzdW1tYXJ5IG9yIHByZXNzIGNhbmNlbCB0byBhYm9ydCc6IHdpbmRvdy53Z1VMUyhcblx0XHQn6L6T5YWl57yW6L6R5pGY6KaB77yM5oiW5oyJ5Y+W5raI5Lit5q2i5pON5L2cJyxcblx0XHQn6Ly45YWl57eo6Lyv5pGY6KaB77yM5oiW5oyJ5Y+W5raI5Lit5q2i5pON5L2cJ1xuXHQpLFxuXHQnRmFpbGVkIHRvIGdldCByZXZpc2lvbiBpbmZvcm1hdGlvbiwgcGxlYXNlIGVkaXQgbWFudWFsbHkuXFxuXFxuJzogd2luZG93LndnVUxTKFxuXHRcdCfojrflj5bkv67orqLniYjmnKzkv6Hmga/lpLHotKXvvIzor7fmiYvliqjkv67mlLnjgIJcXG5cXG4nLFxuXHRcdCfnjbLlj5bkv67oqILniYjmnKzos4foqIrlpLHmlZfvvIzoq4vmiYvli5Xkv67mlLnjgIJcXG5cXG4nXG5cdCksXG5cdCdUaGUgJXMgYnV0dG9uIGhhcyBiZWVuIGF1dG9tYXRpY2FsbHkgY2xpY2tlZC4gUGxlYXNlIHdhaXQgZm9yIHRoZSBuZXh0IHBhZ2UgdG8gbG9hZC4nOiB3aW5kb3cud2dVTFMoXG5cdFx0J+aMiemSriAlcyDlt7Looqvoh6rliqjngrnlh7vvvIzor7fnrYnlvoXkuIvkuIDkuKrpobXpnaLliqDovb3jgIInLFxuXHRcdCfmjInpiJUgJXMg5bey6KKr6Ieq5YuV6bue5pOK77yM6KuL562J5b6F5LiL5LiA5YCL6aCB6Z2i6LyJ5YWl44CCJ1xuXHQpLFxuXHQnQ291bGQgbm90IGZpbmQgYnV0dG9uICVzLiBQbGVhc2UgY2hlY2sgdGhlIHNldHRpbmdzIGluIHlvdXIgamF2YXNjcmlwdCBmaWxlLic6IHdpbmRvdy53Z1VMUyhcblx0XHQn5om+5LiN5Yiw5oyJ6ZKuICVz77yM6K+35qOA5p+l5oKoIEphdmFTY3JpcHQg5paH5Lu25Lit55qE6K6+572u44CCJyxcblx0XHQn5om+5LiN5Yiw5oyJ6YiVICVz77yM6KuL5qqi5p+l5oKoIEphdmFTY3JpcHQg5qqU5qGI5Lit55qE6Kit5a6a44CCJ1xuXHQpLFxuXHQvLyBQb3B1cHMgc2V0dXBcblx0J09wZW4gZnVsbC1zaXplIGltYWdlJzogd2luZG93LndnVUxTKCfmn6XnnIvlhajlsLrlr7jlm77lg48nLCAn5qqi6KaW5YWo5bC65a+45b2x5YOPJyksXG5cdC8vIOS7peS4i+WGheWuueeUsSBBbm5BbmdlbGEg6KGl5q2jXG5cdGJpbmdTZWFyY2hIaW50OiB3aW5kb3cud2dVTFMoJ+WcqCBCaW5nIOS4iuaQnOe0ouKAnCVz4oCdJywgJ+WcqCBiaW5nIOS4iuaQnOWwi+OAjCVz44CNJyksXG5cdCdlbmFibGUgcHJldmlld3MnOiB3aW5kb3cud2dVTFMoJ+WQr+eUqOmihOiniCcsICfllZ/nlKjpoJDopr0nKSxcblx0J3Nob3cgcHJldmlldyc6IHdpbmRvdy53Z1VMUygn56aB55So6aKE6KeIJywgJ+emgeeUqOmgkOimvScpLFxuXHRoaXN0b3J5ZmVlZEhpbnQ6IHdpbmRvdy53Z1VMUygn6K+l6aG16Z2i55qE6L+R5pyf5pu05pS5IFJTUyBmZWVkJywgJ+ipsumggemdoueahOi/keacn+abtOaUuSBSU1MgZmVlZCcpLFxuXHQnc2VuZCB0aGFua3MnOiB3aW5kb3cud2dVTFMoJ+WPkemAgeaEn+iwoicsICflgrPpgIHmhJ/orJ0nKSxcblx0VGhhbmtzSGludDogd2luZG93LndnVUxTKCflkJHor6XnlKjmiLflj5HpgIHkuIDlsIHmhJ/osKLmtojmga8nLCAn5ZCR6Kmy5L2/55So6ICF5YKz6YCB5LiA5bCB5oSf6Kyd6KiK5oGvJyksXG5cdCdtYXJrIHBhdHJvbGxlZCc6IHdpbmRvdy53Z1VMUygn5qCH6K6w5Li65bey5beh5p+lJywgJ+aomeiomOeCuuW3suW3oeafpScpLFxuXHRtYXJrcGF0cm9sbGVkSGludDogd2luZG93LndnVUxTKCfmoIforrDor6XnvJbovpHkuLrlt7Llt6Hmn6UnLCAn5qiZ6KiY6Kmy57eo6Lyv54K65bey5beh5p+lJyksXG5cdCdDb3VsZCBub3QgbWFya2VkIHRoaXMgZWRpdCBhcyBwYXRyb2xsZWQnOiB3aW5kb3cud2dVTFMoJ+aXoOazleagh+iusOivpee8lui+keS4uuW3suW3oeafpScsICfnhKHms5XmqJnoqJjoqbLnt6jovK/ngrrlt7Llt6Hmn6UnKSxcblx0ZGVmYXVsdHBvcHVwUmV2aWV3ZWRTdW1tYXJ5OiB3aW5kb3cud2dVTFMoJ+agh+iusOS7jueJiOacrCVz5YiwJXPpl7TnmoTnvJbovpHkuLrlt7Llt6Hmn6UnLCAn5qiZ6KiY5b6e54mI5pysJXPliLAlc+mWk+eahOe3qOi8r+eCuuW3suW3oeafpScpLFxuXHQnSW1hZ2UgZnJvbSBDb21tb25zJzogd2luZG93LndnVUxTKCfmnaXoh6rnu7Tln7rlhbHkuqvnmoTlm77niYcnLCAn5L6G6Ieq57at5Z+65YWx55So55qE5ZyW54mHJyksXG5cdCdEZXNjcmlwdGlvbiBwYWdlJzogd2luZG93LndnVUxTKCflm77niYfmj4/ov7DpobUnLCAn5ZyW54mH5o+P6L+w6aCBJyksXG5cdCdBbHQgdGV4dDonOiB3aW5kb3cud2dVTFMoJ+abv+aNouaWh+acrO+8iEFsdO+8ie+8micsICfmm7/mj5vmloflrZfvvIhBbHTvvInvvJonKSxcblx0cmV2ZGVsOiB3aW5kb3cud2dVTFMoJ+WOhuWPsueJiOacrOiiq+makOiXjycsICfmrbflj7LniYjmnKzooqvpmrHol48nKSxcblx0RGVsZXRlZGNvbnRyaWJ1dGlvbnNIaW50OiB3aW5kb3cud2dVTFMoJ+eUqOaItyVz55qE6KKr5Yig6Zmk57yW6L6R5qyh5pWwJywgJ+S9v+eUqOiAhSVz55qE6KKr5Yiq6Zmk57eo6Lyv5qyh5pW4JyksXG5cdCdObyBiYWNrbGlua3MgZm91bmQnOiB3aW5kb3cud2dVTFMoJ+aJvuS4jeWIsOmTvuWFpemhtemdoicsICfmib7kuI3liLDpj4jlhaXpoIHpnaInKSxcblx0JyBhbmQgbW9yZSc6IHdpbmRvdy53Z1VMUygn5Lul5Y+K5YW25LuW6aG16Z2iJywgJ+S7peWPiuWFtuS7lumggemdoicpLFxuXHQnRG93bmxvYWQgcHJldmlldyBkYXRhJzogd2luZG93LndnVUxTKCfkuIvovb3pooTop4jmlbDmja4nLCAn5LiL6LyJ6aCQ6Ka96LOH5paZJyksXG5cdCdOb3QgYSByZWdpc3RlcmVkIHVzZXJuYW1lJzogd2luZG93LndnVUxTKCfpnZ7lt7Lms6jlhoznmoTnlKjmiLcnLCAn6Z2e5bey6Ki75YaK55qE5L2/55So6ICFJyksXG5cdEJMT0NLRUQ6IHdpbmRvdy53Z1VMUygn6KKr5bCB56aBJywgJ+iiq+WwgemOlicpLFxuXHQnSGFzIGJsb2Nrcyc6IHdpbmRvdy53Z1VMUygn6KKr6YOo5YiG5bCB56aBJywgJ+iiq+mDqOWIhuWwgemOlicpLFxuXHQnIGVkaXRzIHNpbmNlOiAnOiB3aW5kb3cud2dVTFMoJ+asoee8lui+ke+8jOazqOWGjOaXpeacn+S4uicsICfmrKHnt6jovK/vvIzoqLvlhorml6XmnJ/ngronKSxcblx0J2xhc3QgZWRpdCBvbiAnOiB3aW5kb3cud2dVTFMoJ+acgOWQjuS4gOasoee8lui+keS6jicsICfmnIDlvozkuIDmrKHnt6jovK/mlrwnKSxcblx0RW1haWxVc2VySGludDogd2luZG93LndnVUxTKCfnu5kgJXMg5Y+R6YCB55S15a2Q6YKu5Lu2JywgJ+e1piAlcyDnmbzpgIHpm7vlrZDpg7Xku7YnKSxcblx0UkFOR0VCTE9DS0VEOiB3aW5kb3cud2dVTFMoJ0lQ5q616KKr5bCB56aBJywgJ0lQ5q616KKr5bCB6Y6WJyksXG5cdCdJUCB1c2VyJzogd2luZG93LndnVUxTKCdJUOeUqOaItycsICdJUOS9v+eUqOiAhScpLFxuXHQn4pmAJzogJ+KZgCcsXG5cdCfimYInOiAn4pmCJyxcblx0SElEREVOOiB3aW5kb3cud2dVTFMoJ+WFqOWfn+makOiXjycsICflhajln5/pmrHol48nKSxcblx0TE9DS0VEOiB3aW5kb3cud2dVTFMoJ+WFqOWfn+mUgeWumicsICflhajln5/pjpblrponKSxcblx0J0ludmFsaWQgdXNlcic6IHdpbmRvdy53Z1VMUygn6Z2e5rOV55So5oi35ZCNJywgJ+mdnuazleS9v+eUqOiAheWQjeeosScpLFxuXHRkaWZmOiB3aW5kb3cud2dVTFMoJ+W3ruW8gicsICflt67nlbAnKSxcblx0JyB0byAnOiAn6IezJyxcblxuXHRhdXRvZWRpdF92ZXJzaW9uOiAnbnAyMDE0MDQxNicsXG5cdFByZWZpeEluZGV4SGludDogd2luZG93LndnVUxTKCfmmL7npLrnlKjmiLclc+eahOWtkOmhtemdoicsICfpoa/npLrkvb/nlKjogIUlc+eahOWtkOmggemdoicpLFxuXHRudWxsRWRpdFN1bW1hcnk6IHdpbmRvdy53Z1VMUygn6L+b6KGM5LiA5qyh6Zu257yW6L6RJywgJ+mAsuihjOS4gOasoembtue3qOi8rycpLFxuXHQvLyDnlKjmiLfnu4TlkI3np7Dku47ns7vnu5/mtojmga/ojrflj5Zcblx0J2dyb3VwLW5vLWF1dG9jb25maXJtZWQnOiB3aW5kb3cud2dVTFMoJ+mdnuiHquWKqOehruiupOeUqOaItycsICfpnZ7oh6rli5Xnorroqo3kvb/nlKjogIUnKSxcblx0c2VwYXJhdG9yOiAn44CBJyxcblx0Y29tbWE6ICfvvIwnLFxufTtcblxuZXhwb3J0IHttZXNzYWdlfTtcbiIsICIvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L2Jhbi10cy1jb21tZW50XG4vLyBAdHMtbm9jaGVja1xuaW1wb3J0IHthcGl9IGZyb20gJy4vYXBpJztcbmltcG9ydCB7bWVzc2FnZX0gZnJvbSAnLi9zdHJpbmcnO1xuXG5jb25zdCBwb3B1cHMgPSAoKSA9PiB7XG5cdC8vIFNUQVJURklMRTogbWFpbi5qc1xuXHQvLyBGaXggbGF0ZXJcblx0Ly8gR2xvYmFsc1xuXHQvL1xuXHQvLyBUcnlpbmcgdG8gc2hvdmUgYXMgbWFueSBvZiB0aGVzZSBhcyBwb3NzaWJsZSBpbnRvIHRoZSBwZyAocG9wdXAgZ2xvYmFscykgb2JqZWN0XG5cdGNvbnN0IHBnID0ge1xuXHRcdGFwaToge30sXG5cdFx0cmU6IHt9LFxuXHRcdG5zOiB7fSxcblx0XHRzdHJpbmc6IHt9LFxuXHRcdHdpa2k6IHt9LFxuXHRcdHVzZXI6IHt9LFxuXHRcdG1pc2M6IHt9LFxuXHRcdG9wdGlvbjoge30sXG5cdFx0b3B0aW9uRGVmYXVsdDoge30sXG5cdFx0ZmxhZzoge30sXG5cdFx0Y2FjaGU6IHt9LFxuXHRcdHN0cnVjdHVyZXM6IHt9LFxuXHRcdHRpbWVyOiB7fSxcblx0XHRjb3VudGVyOiB7fSxcblx0XHRjdXJyZW50OiB7fSxcblx0XHRmbjoge30sXG5cdFx0ZW5kb2ZsaXN0OiBudWxsLFxuXHR9O1xuXHQvKiBCYWlsIGlmIHRoZSBnYWRnZXQvc2NyaXB0IGlzIGJlaW5nIGxvYWRlZCB0d2ljZSAqL1xuXHQvKiBBbiBlbGVtZW50IHdpdGggaWQgXCJwZ1wiIHdvdWxkIGFkZCBhIHdpbmRvdy5wZyBwcm9wZXJ0eSwgaWdub3JlIHN1Y2ggcHJvcGVydHkgKi9cblx0aWYgKHdpbmRvdy5wZyAmJiAhKHdpbmRvdy5wZyBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSkge1xuXHRcdHJldHVybjtcblx0fVxuXHQvKiBFeHBvcnQgdG8gZ2xvYmFsIGNvbnRleHQgKi9cblx0d2luZG93LnBnID0gcGc7XG5cdC8vIEVOREZJTEU6IG1haW4uanNcblx0Ly8gU1RBUlRGSUxFOiBhY3Rpb25zLmpzXG5cdGNvbnN0IHNldHVwVG9vbHRpcHMgPSAoY29udGFpbmVyLCByZW1vdmUsIGZvcmNlLCBwb3BEYXRhKSA9PiB7XG5cdFx0bG9nKGBzZXR1cFRvb2x0aXBzLCBjb250YWluZXI9JHtjb250YWluZXJ9LCByZW1vdmU9JHtyZW1vdmV9YCk7XG5cdFx0aWYgKCFjb250YWluZXIpIHtcblx0XHRcdC8vIHRoZSBtYWluIGluaXRpYWwgY2FsbFxuXHRcdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwT25FZGl0U2VsZWN0aW9uJykgJiYgZG9jdW1lbnQgJiYgZG9jdW1lbnQuZWRpdGZvcm0gJiYgZG9jdW1lbnQuZWRpdGZvcm0ud3BUZXh0Ym94MSkge1xuXHRcdFx0XHRkb2N1bWVudC5lZGl0Zm9ybS53cFRleHRib3gxLm9ubW91c2V1cCA9IGRvU2VsZWN0aW9uUG9wdXA7XG5cdFx0XHR9XG5cdFx0XHQvLyBhcnRpY2xlL2NvbnRlbnQgaXMgYSBzdHJ1Y3R1cmUtZGVwZW5kZW50IHRoaW5nXG5cdFx0XHRjb250YWluZXIgPSBkZWZhdWx0UG9wdXBzQ29udGFpbmVyKCk7XG5cdFx0fVxuXHRcdGlmICghcmVtb3ZlICYmICFmb3JjZSAmJiBjb250YWluZXIucmFuU2V0dXBUb29sdGlwc0FscmVhZHkpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29udGFpbmVyLnJhblNldHVwVG9vbHRpcHNBbHJlYWR5ID0gIXJlbW92ZTtcblx0XHRjb25zdCBhbmNob3JzID0gY29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGwoJ2EnKTtcblx0XHRzZXR1cFRvb2x0aXBzTG9vcChhbmNob3JzLCAwLCAyNTAsIDEwMCwgcmVtb3ZlLCBwb3BEYXRhKTtcblx0fTtcblx0Y29uc3QgZGVmYXVsdFBvcHVwc0NvbnRhaW5lciA9ICgpID0+IHtcblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBPbmx5QXJ0aWNsZUxpbmtzJykpIHtcblx0XHRcdHJldHVybiAoXG5cdFx0XHRcdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5za2luLXZlY3Rvci0yMDIyIC52ZWN0b3ItYm9keScpIHx8XG5cdFx0XHRcdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNtd19jb250ZW50JykgfHxcblx0XHRcdFx0ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI2NvbnRlbnQnKSB8fFxuXHRcdFx0XHRkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjYXJ0aWNsZScpIHx8XG5cdFx0XHRcdGRvY3VtZW50XG5cdFx0XHQpO1xuXHRcdH1cblx0XHRyZXR1cm4gZG9jdW1lbnQ7XG5cdH07XG5cdGNvbnN0IHNldHVwVG9vbHRpcHNMb29wID0gZnVuY3Rpb24gc2V0dXBUb29sdGlwc0xvb3AoYW5jaG9ycywgYmVnaW4sIGhvd21hbnksIHNsZWVwLCByZW1vdmUsIHBvcERhdGEsIC4uLmFyZ3MpIHtcblx0XHRsb2coXG5cdFx0XHRzaW1wbGVQcmludGYoJ3NldHVwVG9vbHRpcHNMb29wKCVzLCVzLCVzLCVzLCVzKScsIFtcblx0XHRcdFx0YW5jaG9ycyxcblx0XHRcdFx0YmVnaW4sXG5cdFx0XHRcdGhvd21hbnksXG5cdFx0XHRcdHNsZWVwLFxuXHRcdFx0XHRyZW1vdmUsXG5cdFx0XHRcdHBvcERhdGEsXG5cdFx0XHRcdC4uLmFyZ3MsXG5cdFx0XHRdKVxuXHRcdCk7XG5cdFx0Y29uc3QgZmluaXNoID0gYmVnaW4gKyBob3dtYW55O1xuXHRcdGNvbnN0IGxvb3BlbmQgPSBNYXRoLm1pbihmaW5pc2gsIGFuY2hvcnMubGVuZ3RoKTtcblx0XHRsZXQgaiA9IGxvb3BlbmQgLSBiZWdpbjtcblx0XHRsb2coXG5cdFx0XHRgc2V0dXBUb29sdGlwczogYW5jaG9ycy5sZW5ndGg9JHthbmNob3JzLmxlbmd0aH0sIGJlZ2luPSR7YmVnaW59LCBob3dtYW55PSR7aG93bWFueX0sIGxvb3BlbmQ9JHtsb29wZW5kfSwgcmVtb3ZlPSR7cmVtb3ZlfWBcblx0XHQpO1xuXHRcdGNvbnN0IGRvVG9vbHRpcCA9IHJlbW92ZSA/IHJlbW92ZVRvb2x0aXAgOiBhZGRUb29sdGlwO1xuXHRcdC8vIHRyeSBhIGZhc3RlciAoPykgbG9vcCBjb25zdHJ1Y3Rcblx0XHRpZiAoaiA+IDApIHtcblx0XHRcdGRvIHtcblx0XHRcdFx0Y29uc3QgYSA9IGFuY2hvcnNbbG9vcGVuZCAtIGpdO1xuXHRcdFx0XHRpZiAoYSA9PT0gdW5kZWZpbmVkIHx8ICFhIHx8ICFhLmhyZWYpIHtcblx0XHRcdFx0XHRsb2coYGdvdCBudWxsIGFuY2hvciBhdCBpbmRleCAke2xvb3BlbmR9YCAtIGopO1xuXHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGRvVG9vbHRpcChhLCBwb3BEYXRhKTtcblx0XHRcdH0gd2hpbGUgKC0taik7XG5cdFx0fVxuXHRcdGlmIChmaW5pc2ggPCBhbmNob3JzLmxlbmd0aCkge1xuXHRcdFx0c2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRcdHNldHVwVG9vbHRpcHNMb29wKGFuY2hvcnMsIGZpbmlzaCwgaG93bWFueSwgc2xlZXAsIHJlbW92ZSwgcG9wRGF0YSk7XG5cdFx0XHR9LCBzbGVlcCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGlmICghcmVtb3ZlICYmICFnZXRWYWx1ZU9mKCdwb3B1cFRvY0xpbmtzJykpIHtcblx0XHRcdFx0cm1Ub2NUb29sdGlwcygpO1xuXHRcdFx0fVxuXHRcdFx0cGcuZmxhZy5maW5pc2hlZExvYWRpbmcgPSB0cnVlO1xuXHRcdH1cblx0fTtcblx0Ly8gZWxpbWluYXRlIHBvcHVwcyBmcm9tIHRoZSBUT0Ncblx0Ly8gVGhpcyBhbHNvIGtpbGxzIGFueSBvbmNsaWNrIHN0dWZmIHRoYXQgdXNlZCB0byBiZSBnb2luZyBvbiBpbiB0aGUgdG9jXG5cdGNvbnN0IHJtVG9jVG9vbHRpcHMgPSAoKSA9PiB7XG5cdFx0Y29uc3QgdG9jID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3RvYycpO1xuXHRcdGlmICh0b2MpIHtcblx0XHRcdGNvbnN0IHRvY0xpbmtzID0gdG9jLnF1ZXJ5U2VsZWN0b3JBbGwoJ2EnKTtcblx0XHRcdGNvbnN0IHRvY0xlbiA9IHRvY0xpbmtzLmxlbmd0aDtcblx0XHRcdGZvciAobGV0IGogPSAwOyBqIDwgdG9jTGVuOyArK2opIHtcblx0XHRcdFx0cmVtb3ZlVG9vbHRpcCh0b2NMaW5rc1tqXSwgdHJ1ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBhZGRUb29sdGlwID0gKGEsIHBvcERhdGEpID0+IHtcblx0XHRpZiAoIWlzUG9wdXBMaW5rKGEpKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGEub25tb3VzZW92ZXIgPSBtb3VzZU92ZXJXaWtpTGluaztcblx0XHRhLm9ubW91c2VvdXQgPSBtb3VzZU91dFdpa2lMaW5rO1xuXHRcdGEub25tb3VzZWRvd24gPSBraWxsUG9wdXA7XG5cdFx0YS5oYXNQb3B1cCA9IHRydWU7XG5cdFx0YS5wb3BEYXRhID0gcG9wRGF0YTtcblx0fTtcblx0Y29uc3QgcmVtb3ZlVG9vbHRpcCA9IChhKSA9PiB7XG5cdFx0aWYgKCFhLmhhc1BvcHVwKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGEub25tb3VzZW92ZXIgPSBudWxsO1xuXHRcdGEub25tb3VzZW91dCA9IG51bGw7XG5cdFx0aWYgKGEub3JpZ2luYWxUaXRsZSkge1xuXHRcdFx0YS50aXRsZSA9IGEub3JpZ2luYWxUaXRsZTtcblx0XHR9XG5cdFx0YS5oYXNQb3B1cCA9IGZhbHNlO1xuXHR9O1xuXHRjb25zdCByZW1vdmVUaXRsZSA9IChhKSA9PiB7XG5cdFx0YS5vcmlnaW5hbFRpdGxlIHx8PSBhLnRpdGxlO1xuXHRcdGEudGl0bGUgPSAnJztcblx0fTtcblx0Y29uc3QgcmVzdG9yZVRpdGxlID0gKGEpID0+IHtcblx0XHRpZiAoYS50aXRsZSB8fCAhYS5vcmlnaW5hbFRpdGxlKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGEudGl0bGUgPSBhLm9yaWdpbmFsVGl0bGU7XG5cdH07XG5cdGNvbnN0IHJlZ2lzdGVySG9va3MgPSAobnApID0+IHtcblx0XHRjb25zdCBwb3B1cE1heFdpZHRoID0gZ2V0VmFsdWVPZigncG9wdXBNYXhXaWR0aCcpO1xuXHRcdGlmICh0eXBlb2YgcG9wdXBNYXhXaWR0aCA9PT0gJ251bWJlcicpIHtcblx0XHRcdGNvbnN0IHNldE1heFdpZHRoID0gKCkgPT4ge1xuXHRcdFx0XHRucC5tYWluRGl2LnN0eWxlLm1heFdpZHRoID0gYCR7cG9wdXBNYXhXaWR0aH1weGA7XG5cdFx0XHRcdG5wLm1heFdpZHRoID0gcG9wdXBNYXhXaWR0aDtcblx0XHRcdH07XG5cdFx0XHRucC5hZGRIb29rKHNldE1heFdpZHRoLCAndW5oaWRlJywgJ2JlZm9yZScpO1xuXHRcdH1cblx0XHRucC5hZGRIb29rKGFkZFBvcHVwU2hvcnRjdXRzLCAndW5oaWRlJywgJ2FmdGVyJyk7XG5cdFx0bnAuYWRkSG9vayhybVBvcHVwU2hvcnRjdXRzLCAnaGlkZScsICdiZWZvcmUnKTtcblx0fTtcblx0Y29uc3QgcmVtb3ZlTW9kaWZpZXJLZXlMaXN0ZW5lciA9IChhKSA9PiB7XG5cdFx0Ly8gcmVtb3ZlIGxpc3RlbmVycyBmb3IgbW9kaWZpZXIga2V5IGlmIGFueSB0aGF0IHdlcmUgYWRkZWQgaW4gbW91c2VPdmVyV2lraUxpbmtcblx0XHRkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgYS5tb2RpZmllcktleUxpc3RlbmVyLCBmYWxzZSk7XG5cdFx0ZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCBhLm1vZGlmaWVyS2V5TGlzdGVuZXIsIGZhbHNlKTtcblx0fTtcblx0Y29uc3QgbW91c2VPdmVyV2lraUxpbmsgPSBmdW5jdGlvbiBtb3VzZU92ZXJXaWtpTGluayhldnQpIHtcblx0XHRpZiAoIWV2dCAmJiB3aW5kb3cuZXZlbnQpIHtcblx0XHRcdGV2dCA9IHdpbmRvdy5ldmVudDtcblx0XHR9XG5cdFx0Ly8gaWYgdGhlIG1vZGlmaWVyIGlzIG5lZWRlZCwgbGlzdGVuIGZvciBpdCxcblx0XHQvLyB3ZSB3aWxsIHJlbW92ZSB0aGUgbGlzdGVuZXIgd2hlbiB3ZSBtb3VzZW91dCBvZiB0aGlzIGxpbmsgb3Iga2lsbCBwb3B1cC5cblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBNb2RpZmllcicpKSB7XG5cdFx0XHQvLyBpZiBwb3B1cE1vZGlmaWVyQWN0aW9uID0gZW5hYmxlLCB3ZSBzaG91bGQgcG9wdXAgd2hlbiB0aGUgbW9kaWZpZXIgaXMgcHJlc3NlZFxuXHRcdFx0Ly8gaWYgcG9wdXBNb2RpZmllckFjdGlvbiA9IGRpc2FibGUsIHdlIHNob3VsZCBwb3B1cCB1bmxlc3MgdGhlIG1vZGlmaWVyIGlzIHByZXNzZWRcblx0XHRcdGNvbnN0IGFjdGlvbiA9IGdldFZhbHVlT2YoJ3BvcHVwTW9kaWZpZXJBY3Rpb24nKTtcblx0XHRcdGNvbnN0IGtleSA9IGFjdGlvbiA9PT0gJ2Rpc2FibGUnID8gJ2tleXVwJyA6ICdrZXlkb3duJztcblx0XHRcdGNvbnN0IHNlbGYgPSB0aGlzO1xuXHRcdFx0c2VsZi5tb2RpZmllcktleUxpc3RlbmVyID0gKGV2dCkgPT4ge1xuXHRcdFx0XHRtb3VzZU92ZXJXaWtpTGluazIoc2VsZiwgZXZ0KTtcblx0XHRcdH07XG5cdFx0XHRkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKGtleSwgc2VsZi5tb2RpZmllcktleUxpc3RlbmVyLCBmYWxzZSk7XG5cdFx0fVxuXHRcdHJldHVybiBtb3VzZU92ZXJXaWtpTGluazIodGhpcywgZXZ0KTtcblx0fTtcblx0LyoqXG5cdCAqIEdldHMgdGhlIHJlZmVyZW5jZXMgbGlzdCBpdGVtIHRoYXQgdGhlIHByb3ZpZGVkIGZvb3Rub3RlIGxpbmsgdGFyZ2V0cy4gVGhpc1xuXHQgKiBpcyB0eXBpY2FsbHkgYSBsaSBlbGVtZW50IHdpdGhpbiB0aGUgb2wucmVmZXJlbmNlcyBlbGVtZW50IGluc2lkZSB0aGUgcmVmbGlzdC5cblx0ICpcblx0ICogQHBhcmFtIHtFbGVtZW50fSBhIC0gQSBmb290bm90ZSBsaW5rLlxuXHQgKiBAcmV0dXJuIHtFbGVtZW50fGJvb2xlYW59IFRoZSB0YXJnZXRlZCBlbGVtZW50LCBvciBmYWxzZSBpZiBvbmUgY2FuJ3QgYmUgZm91bmQuXG5cdCAqL1xuXHRjb25zdCBmb290bm90ZVRhcmdldCA9IChhKSA9PiB7XG5cdFx0Y29uc3QgYVRpdGxlID0gVGl0bGUuZnJvbUFuY2hvcihhKTtcblx0XHQvLyBXZSB3YW50IFwiLjNBXCIgcmF0aGVyIHRoYW4gXCIlM0FcIiBvciBcIj9cIiBoZXJlLCBzbyB1c2UgdGhlIGFuY2hvciBwcm9wZXJ0eSBkaXJlY3RseVxuXHRcdGNvbnN0IGFuY2ggPSBhVGl0bGUuYW5jaG9yO1xuXHRcdGlmICghL14oY2l0ZV9ub3RlLXxfbm90ZS18ZW5kbm90ZSkvLnRlc3QoYW5jaCkpIHtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0Y29uc3QgbFRpdGxlID0gVGl0bGUuZnJvbVVSTChsb2NhdGlvbi5ocmVmKTtcblx0XHRpZiAobFRpdGxlLnRvU3RyaW5nKHRydWUpICE9PSBhVGl0bGUudG9TdHJpbmcodHJ1ZSkpIHtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0bGV0IGVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgIyR7YW5jaH1gKTtcblx0XHR3aGlsZSAoZWwgJiYgdHlwZW9mIGVsLm5vZGVOYW1lID09PSAnc3RyaW5nJykge1xuXHRcdFx0Y29uc3QgbnQgPSBlbC5ub2RlTmFtZS50b0xvd2VyQ2FzZSgpO1xuXHRcdFx0aWYgKG50ID09PSAnbGknKSB7XG5cdFx0XHRcdHJldHVybiBlbDtcblx0XHRcdH0gZWxzZSBpZiAobnQgPT09ICdib2R5Jykge1xuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHR9IGVsc2UgaWYgKGVsLnBhcmVudE5vZGUpIHtcblx0XHRcdFx0ZWwgPSBlbC5wYXJlbnROb2RlO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gZmFsc2U7XG5cdH07XG5cdGNvbnN0IGZvb3Rub3RlUHJldmlldyA9ICh4LCBuYXZwb3ApID0+IHtcblx0XHRzZXRQb3B1cEhUTUwoYDxocj4ke3guaW5uZXJIVE1MfWAsICdwb3B1cFByZXZpZXcnLCBuYXZwb3AuaWROdW1iZXIpO1xuXHR9O1xuXHRjb25zdCBtb2RpZmllclByZXNzZWQgPSAoZXZ0KSA9PiB7XG5cdFx0Y29uc3QgbW9kID0gZ2V0VmFsdWVPZigncG9wdXBNb2RpZmllcicpO1xuXHRcdGlmICghbW9kKSB7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHRcdGlmICghZXZ0ICYmIHdpbmRvdy5ldmVudCkge1xuXHRcdFx0ZXZ0ID0gd2luZG93LmV2ZW50O1xuXHRcdH1cblx0XHRyZXR1cm4gZXZ0ICYmIG1vZCAmJiBldnRbYCR7bW9kLnRvTG93ZXJDYXNlKCl9S2V5YF07XG5cdH07XG5cdC8vIENoZWNrcyBpZiB0aGUgY29ycmVjdCBtb2RpZmllciBwcmVzc2VkL3VucHJlc3NlZCBpZiBuZWVkZWRcblx0Y29uc3QgaXNDb3JyZWN0TW9kaWZpZXIgPSAoX2EsIGV2dCkgPT4ge1xuXHRcdGlmICghZ2V0VmFsdWVPZigncG9wdXBNb2RpZmllcicpKSB7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0Ly8gaWYgcG9wdXBNb2RpZmllckFjdGlvbiA9IGVuYWJsZSwgd2Ugc2hvdWxkIHBvcHVwIHdoZW4gdGhlIG1vZGlmaWVyIGlzIHByZXNzZWRcblx0XHQvLyBpZiBwb3B1cE1vZGlmaWVyQWN0aW9uID0gZGlzYWJsZSwgd2Ugc2hvdWxkIHBvcHVwIHVubGVzcyB0aGUgbW9kaWZpZXIgaXMgcHJlc3NlZFxuXHRcdGNvbnN0IGFjdGlvbiA9IGdldFZhbHVlT2YoJ3BvcHVwTW9kaWZpZXJBY3Rpb24nKTtcblx0XHRyZXR1cm4gKGFjdGlvbiA9PT0gJ2VuYWJsZScgJiYgbW9kaWZpZXJQcmVzc2VkKGV2dCkpIHx8IChhY3Rpb24gPT09ICdkaXNhYmxlJyAmJiAhbW9kaWZpZXJQcmVzc2VkKGV2dCkpO1xuXHR9O1xuXHRjb25zdCBtb3VzZU92ZXJXaWtpTGluazIgPSAoYSwgZXZ0KSA9PiB7XG5cdFx0aWYgKCFpc0NvcnJlY3RNb2RpZmllcihhLCBldnQpKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGlmIChnZXRWYWx1ZU9mKCdyZW1vdmVUaXRsZXMnKSkge1xuXHRcdFx0cmVtb3ZlVGl0bGUoYSk7XG5cdFx0fVxuXHRcdGlmIChhID09PSBwZy5jdXJyZW50LmxpbmsgJiYgYS5uYXZwb3B1cCAmJiBhLm5hdnBvcHVwLmlzVmlzaWJsZSgpKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdHBnLmN1cnJlbnQubGluayA9IGE7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3NpbXBsZVBvcHVwcycpICYmICFwZy5vcHRpb24ucG9wdXBTdHJ1Y3R1cmUpIHtcblx0XHRcdC8vIHJlc2V0ICpkZWZhdWx0IHZhbHVlKiBvZiBwb3B1cFN0cnVjdHVyZVxuXHRcdFx0c2V0RGVmYXVsdCgncG9wdXBTdHJ1Y3R1cmUnLCAnb3JpZ2luYWwnKTtcblx0XHR9XG5cdFx0Y29uc3QgYXJ0aWNsZSA9IG5ldyBUaXRsZSgpLmZyb21BbmNob3IoYSk7XG5cdFx0Ly8gc2V0IGdsb2JhbCB2YXJpYWJsZSAodWdoKSB0byBob2xkIGFydGljbGUgKHdpa2lwYWdlKVxuXHRcdHBnLmN1cnJlbnQuYXJ0aWNsZSA9IGFydGljbGU7XG5cdFx0aWYgKCFhLm5hdnBvcHVwKSB7XG5cdFx0XHRhLm5hdnBvcHVwID0gbmV3TmF2cG9wdXAoYSwgYXJ0aWNsZSk7XG5cdFx0XHRwZy5jdXJyZW50LmxpbmtzSGFzaFthLmhyZWZdID0gYS5uYXZwb3B1cDtcblx0XHRcdHBnLmN1cnJlbnQubGlua3MucHVzaChhKTtcblx0XHR9XG5cdFx0aWYgKGEubmF2cG9wdXAucGVuZGluZyA9PT0gbnVsbCB8fCBhLm5hdnBvcHVwLnBlbmRpbmcgIT09IDApIHtcblx0XHRcdC8vIGVpdGhlciBmcmVzaCBwb3B1cHMgb3IgdGhvc2Ugd2l0aCB1bmZpbnNoZWQgYnVzaW5lc3MgYXJlIHJlZG9uZSBmcm9tIHNjcmF0Y2hcblx0XHRcdHNpbXBsZVBvcHVwQ29udGVudChhLCBhcnRpY2xlKTtcblx0XHR9XG5cdFx0YS5uYXZwb3B1cC5zaG93U29vbklmU3RhYmxlKGEubmF2cG9wdXAuZGVsYXkpO1xuXHRcdGNsZWFySW50ZXJ2YWwocGcudGltZXIuY2hlY2tQb3B1cFBvc2l0aW9uKTtcblx0XHRwZy50aW1lci5jaGVja1BvcHVwUG9zaXRpb24gPSBzZXRJbnRlcnZhbChjaGVja1BvcHVwUG9zaXRpb24sIDYwMCk7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3NpbXBsZVBvcHVwcycpICYmIGdldFZhbHVlT2YoJ3BvcHVwUHJldmlld0J1dHRvbicpICYmICFhLnNpbXBsZU5vTW9yZSkge1xuXHRcdFx0Y29uc3QgZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRcdFx0ZC5jbGFzc05hbWUgPSAncG9wdXBQcmV2aWV3QnV0dG9uRGl2Jztcblx0XHRcdGNvbnN0IHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG5cdFx0XHRkLmFwcGVuZChzKTtcblx0XHRcdHMuY2xhc3NOYW1lID0gJ3BvcHVwUHJldmlld0J1dHRvbic7XG5cdFx0XHRzW2BvbiR7Z2V0VmFsdWVPZigncG9wdXBQcmV2aWV3QnV0dG9uRXZlbnQnKX1gXSA9ICgpID0+IHtcblx0XHRcdFx0YS5zaW1wbGVOb01vcmUgPSB0cnVlO1xuXHRcdFx0XHRkLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG5cdFx0XHRcdG5vbnNpbXBsZVBvcHVwQ29udGVudChhLCBhcnRpY2xlKTtcblx0XHRcdH07XG5cdFx0XHRzLmlubmVySFRNTCA9IHBvcHVwU3RyaW5nKCdzaG93IHByZXZpZXcnKTtcblx0XHRcdHNldFBvcHVwSFRNTChkLCAncG9wdXBQcmV2aWV3JywgYS5uYXZwb3B1cC5pZE51bWJlcik7XG5cdFx0fVxuXHRcdGlmIChhLm5hdnBvcHVwLnBlbmRpbmcgIT09IDApIHtcblx0XHRcdG5vbnNpbXBsZVBvcHVwQ29udGVudChhLCBhcnRpY2xlKTtcblx0XHR9XG5cdH07XG5cdC8vIHNpbXBsZVBvcHVwQ29udGVudDogdGhlIGNvbnRlbnQgdGhhdCBkbyBub3QgcmVxdWlyZSBhZGRpdGlvbmFsIGRvd25sb2FkXG5cdC8vIChpdCBpcyBzaG93biBldmVuIHdoZW4gc2ltcGxlUG9wdXBzIGlzIHRydWUpXG5cdGNvbnN0IHNpbXBsZVBvcHVwQ29udGVudCA9IChhLCBhcnRpY2xlKSA9PiB7XG5cdFx0LyogRklYTUUgaGFjayAqL1xuXHRcdGEubmF2cG9wdXAuaGFzUG9wdXBNZW51ID0gZmFsc2U7XG5cdFx0YS5uYXZwb3B1cC5zZXRJbm5lckhUTUwocG9wdXBIVE1MKGEpKTtcblx0XHRmaWxsRW1wdHlTcGFucyh7XG5cdFx0XHRuYXZwb3B1cDogYS5uYXZwb3B1cCxcblx0XHR9KTtcblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBEcmFnZ2FibGUnKSkge1xuXHRcdFx0bGV0IGRyYWdIYW5kbGUgPSBnZXRWYWx1ZU9mKCdwb3B1cERyYWdIYW5kbGUnKSB8fCBudWxsO1xuXHRcdFx0aWYgKGRyYWdIYW5kbGUgJiYgZHJhZ0hhbmRsZSAhPT0gJ2FsbCcpIHtcblx0XHRcdFx0ZHJhZ0hhbmRsZSArPSBhLm5hdnBvcHVwLmlkTnVtYmVyO1xuXHRcdFx0fVxuXHRcdFx0c2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRcdGEubmF2cG9wdXAubWFrZURyYWdnYWJsZShkcmFnSGFuZGxlKTtcblx0XHRcdH0sIDE1MCk7XG5cdFx0fVxuXHRcdGlmIChnZXRWYWx1ZU9mKCdwb3B1cFJlZGxpbmtSZW1vdmFsJykgJiYgYS5jbGFzc05hbWUgPT09ICduZXcnKSB7XG5cdFx0XHRzZXRQb3B1cEhUTUwoYDxicj4ke3BvcHVwUmVkbGlua0hUTUwoYXJ0aWNsZSl9YCwgJ3BvcHVwUmVkbGluaycsIGEubmF2cG9wdXAuaWROdW1iZXIpO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgZGVidWdEYXRhID0gKG5hdnBvcHVwKSA9PiB7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwRGVidWdnaW5nJykgJiYgbmF2cG9wdXAuaWROdW1iZXIpIHtcblx0XHRcdHNldFBvcHVwSFRNTChgaWROdW1iZXI9JHtuYXZwb3B1cC5pZE51bWJlcn0sIHBlbmRpbmc9JHtuYXZwb3B1cC5wZW5kaW5nfWAsICdwb3B1cEVycm9yJywgbmF2cG9wdXAuaWROdW1iZXIpO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgbmV3TmF2cG9wdXAgPSAoYSwgYXJ0aWNsZSkgPT4ge1xuXHRcdGNvbnN0IG5hdnBvcHVwID0gbmV3IE5hdnBvcHVwKCk7XG5cdFx0bmF2cG9wdXAuZnV6eiA9IDU7XG5cdFx0bmF2cG9wdXAuZGVsYXkgPSBnZXRWYWx1ZU9mKCdwb3B1cERlbGF5JykgKiAxMDAwO1xuXHRcdC8vIGluY3JlbWVudCBnbG9iYWwgY291bnRlciBub3dcblx0XHRuYXZwb3B1cC5pZE51bWJlciA9ICsrcGcuaWROdW1iZXI7XG5cdFx0bmF2cG9wdXAucGFyZW50QW5jaG9yID0gYTtcblx0XHRuYXZwb3B1cC5wYXJlbnRQb3B1cCA9IGEucG9wRGF0YSAmJiBhLnBvcERhdGEub3duZXI7XG5cdFx0bmF2cG9wdXAuYXJ0aWNsZSA9IGFydGljbGU7XG5cdFx0cmVnaXN0ZXJIb29rcyhuYXZwb3B1cCk7XG5cdFx0cmV0dXJuIG5hdnBvcHVwO1xuXHR9O1xuXHQvLyBTaG91bGQgd2Ugc2hvdyBub25zaW1wbGUgY29udGV4dD9cblx0Ly8gSWYgc2ltcGxlUG9wdXBzIGlzIHNldCB0byB0cnVlLCB0aGVuIHdlIGRvIG5vdCBzaG93IG5vbnNpbXBsZSBjb250ZXh0LFxuXHQvLyBidXQgaWYgYSBib3R0b20gXCJzaG93IHByZXZpZXdcIiB3YXMgY2xpY2tlZCB3ZSBkbyBzaG93IG5vbnNpbXBsZSBjb250ZXh0XG5cdGNvbnN0IHNob3VsZFNob3dOb25TaW1wbGUgPSAoYSkgPT4ge1xuXHRcdHJldHVybiAhZ2V0VmFsdWVPZignc2ltcGxlUG9wdXBzJykgfHwgYS5zaW1wbGVOb01vcmU7XG5cdH07XG5cdC8vIFNob3VsZCB3ZSBzaG93IG5vbnNpbXBsZSBjb250ZXh0IGdvdmVybiBieSB0aGUgb3B0aW9uIChlLmcuIHBvcHVwVXNlckluZm8pP1xuXHQvLyBJZiB0aGUgdXNlciBleHBsaWNpdGx5IGFza2VkIGZvciBub25zaW1wbGUgY29udGV4dCBieSBzZXR0aW5nIHRoZSBvcHRpb24gdG8gdHJ1ZSxcblx0Ly8gdGhlbiB3ZSBzaG93IGl0IGV2ZW4gaW4gbm9uc2ltcGxlIG1vZGUuXG5cdGNvbnN0IHNob3VsZFNob3cgPSAoYSwgb3B0aW9uKSA9PiB7XG5cdFx0aWYgKHNob3VsZFNob3dOb25TaW1wbGUoYSkpIHtcblx0XHRcdHJldHVybiBnZXRWYWx1ZU9mKG9wdGlvbik7XG5cdFx0fVxuXHRcdHJldHVybiB3aW5kb3dbb3B0aW9uXSAhPT0gdW5kZWZpbmVkICYmIHdpbmRvd1tvcHRpb25dO1xuXHR9O1xuXHRjb25zdCBub25zaW1wbGVQb3B1cENvbnRlbnQgPSAoYSwgYXJ0aWNsZSkgPT4ge1xuXHRcdGxldCBkaWZmO1xuXHRcdGxldCBoaXN0b3J5O1xuXHRcdGNvbnN0IHBhcmFtcyA9IHBhcnNlUGFyYW1zKGEuaHJlZik7XG5cdFx0Y29uc3Qgb2xkaWQgPSBwYXJhbXMub2xkaWQgPT09IHVuZGVmaW5lZCA/IG51bGwgOiBwYXJhbXMub2xkaWQ7XG5cdFx0aWYgKHNob3VsZFNob3coYSwgJ3BvcHVwUHJldmlld0RpZmZzJykpIHtcblx0XHRcdCh7ZGlmZn0gPSBwYXJhbXMpO1xuXHRcdH1cblx0XHRpZiAoc2hvdWxkU2hvdyhhLCAncG9wdXBQcmV2aWV3SGlzdG9yeScpKSB7XG5cdFx0XHRoaXN0b3J5ID0gcGFyYW1zLmFjdGlvbiA9PT0gJ2hpc3RvcnknO1xuXHRcdH1cblx0XHRhLm5hdnBvcHVwLnBlbmRpbmcgPSAwO1xuXHRcdGNvbnN0IHJlZmVyZW5jZUVsZW1lbnQgPSBmb290bm90ZVRhcmdldChhKTtcblx0XHRpZiAocmVmZXJlbmNlRWxlbWVudCkge1xuXHRcdFx0Zm9vdG5vdGVQcmV2aWV3KHJlZmVyZW5jZUVsZW1lbnQsIGEubmF2cG9wdXApO1xuXHRcdH0gZWxzZSBpZiAoZGlmZiB8fCBkaWZmID09PSAwKSB7XG5cdFx0XHRsb2FkRGlmZihhcnRpY2xlLCBvbGRpZCwgZGlmZiwgYS5uYXZwb3B1cCk7XG5cdFx0fSBlbHNlIGlmIChoaXN0b3J5KSB7XG5cdFx0XHRsb2FkQVBJUHJldmlldygnaGlzdG9yeScsIGFydGljbGUsIGEubmF2cG9wdXApO1xuXHRcdH0gZWxzZSBpZiAoc2hvdWxkU2hvd05vblNpbXBsZShhKSAmJiBwZy5yZS5jb250cmlicy50ZXN0KGEuaHJlZikpIHtcblx0XHRcdGxvYWRBUElQcmV2aWV3KCdjb250cmlicycsIGFydGljbGUsIGEubmF2cG9wdXApO1xuXHRcdH0gZWxzZSBpZiAoc2hvdWxkU2hvd05vblNpbXBsZShhKSAmJiBwZy5yZS5iYWNrbGlua3MudGVzdChhLmhyZWYpKSB7XG5cdFx0XHRsb2FkQVBJUHJldmlldygnYmFja2xpbmtzJywgYXJ0aWNsZSwgYS5uYXZwb3B1cCk7XG5cdFx0fSBlbHNlIGlmIChcblx0XHRcdC8vIEZJWE1FIHNob3VsZCBiZSBhYmxlIHRvIGdldCBhbGwgcHJldmlldyBjb21iaW5hdGlvbnMgd2l0aCBvcHRpb25zXG5cdFx0XHRhcnRpY2xlLm5hbWVzcGFjZUlkKCkgPT09IHBnLm5zSW1hZ2VJZCAmJlxuXHRcdFx0KHNob3VsZFNob3coYSwgJ2ltYWdlUG9wdXBzRm9ySW1hZ2VzJykgfHwgIWFuY2hvckNvbnRhaW5zSW1hZ2UoYSkpXG5cdFx0KSB7XG5cdFx0XHRsb2FkQVBJUHJldmlldygnaW1hZ2VwYWdlcHJldmlldycsIGFydGljbGUsIGEubmF2cG9wdXApO1xuXHRcdFx0bG9hZEltYWdlKGFydGljbGUsIGEubmF2cG9wdXApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpZiAoYXJ0aWNsZS5uYW1lc3BhY2VJZCgpID09PSBwZy5uc0NhdGVnb3J5SWQgJiYgc2hvdWxkU2hvdyhhLCAncG9wdXBDYXRlZ29yeU1lbWJlcnMnKSkge1xuXHRcdFx0XHRsb2FkQVBJUHJldmlldygnY2F0ZWdvcnknLCBhcnRpY2xlLCBhLm5hdnBvcHVwKTtcblx0XHRcdH0gZWxzZSBpZiAoXG5cdFx0XHRcdChhcnRpY2xlLm5hbWVzcGFjZUlkKCkgPT09IHBnLm5zVXNlcklkIHx8IGFydGljbGUubmFtZXNwYWNlSWQoKSA9PT0gcGcubnNVc2VydGFsa0lkKSAmJlxuXHRcdFx0XHRzaG91bGRTaG93KGEsICdwb3B1cFVzZXJJbmZvJylcblx0XHRcdCkge1xuXHRcdFx0XHRsb2FkQVBJUHJldmlldygndXNlcmluZm8nLCBhcnRpY2xlLCBhLm5hdnBvcHVwKTtcblx0XHRcdH1cblx0XHRcdGlmIChzaG91bGRTaG93Tm9uU2ltcGxlKGEpKSB7XG5cdFx0XHRcdHN0YXJ0QXJ0aWNsZVByZXZpZXcoYXJ0aWNsZSwgb2xkaWQsIGEubmF2cG9wdXApO1xuXHRcdFx0fVxuXHRcdH1cblx0fTtcblx0Y29uc3QgcGVuZGluZ05hdnBvcFRhc2sgPSAobmF2cG9wKSA9PiB7XG5cdFx0aWYgKG5hdnBvcCAmJiBuYXZwb3AucGVuZGluZyA9PT0gbnVsbCkge1xuXHRcdFx0bmF2cG9wLnBlbmRpbmcgPSAwO1xuXHRcdH1cblx0XHQrK25hdnBvcC5wZW5kaW5nO1xuXHRcdGRlYnVnRGF0YShuYXZwb3ApO1xuXHR9O1xuXHRjb25zdCBjb21wbGV0ZWROYXZwb3BUYXNrID0gKG5hdnBvcCkgPT4ge1xuXHRcdGlmIChuYXZwb3AgJiYgbmF2cG9wLnBlbmRpbmcpIHtcblx0XHRcdC0tbmF2cG9wLnBlbmRpbmc7XG5cdFx0fVxuXHRcdGRlYnVnRGF0YShuYXZwb3ApO1xuXHR9O1xuXHRjb25zdCBzdGFydEFydGljbGVQcmV2aWV3ID0gKGFydGljbGUsIG9sZGlkLCBuYXZwb3ApID0+IHtcblx0XHRuYXZwb3AucmVkaXIgPSAwO1xuXHRcdGxvYWRQcmV2aWV3KGFydGljbGUsIG9sZGlkLCBuYXZwb3ApO1xuXHR9O1xuXHRjb25zdCBsb2FkUHJldmlldyA9IChhcnRpY2xlLCBvbGRpZCwgbmF2cG9wKSA9PiB7XG5cdFx0aWYgKCFuYXZwb3AucmVkaXIpIHtcblx0XHRcdG5hdnBvcC5vcmlnaW5hbEFydGljbGUgPSBhcnRpY2xlO1xuXHRcdH1cblx0XHRhcnRpY2xlLm9sZGlkID0gb2xkaWQ7XG5cdFx0bG9hZEFQSVByZXZpZXcoJ3JldmlzaW9uJywgYXJ0aWNsZSwgbmF2cG9wKTtcblx0fTtcblx0Y29uc3QgbG9hZFByZXZpZXdGcm9tUmVkaXIgPSAocmVkaXJNYXRjaCwgbmF2cG9wKSA9PiB7XG5cdFx0Ly8gcmVkaXJNYXRjaCBpcyBhIHJlZ2V4IG1hdGNoXG5cdFx0Y29uc3QgdGFyZ2V0ID0gbmV3IFRpdGxlKCkuZnJvbVdpa2lUZXh0KHJlZGlyTWF0Y2hbMl0pO1xuXHRcdC8vIG92ZXJ3cml0ZSAob3IgYWRkKSBhbmNob3IgZnJvbSBvcmlnaW5hbCB0YXJnZXRcblx0XHQvLyBtZWRpYXdpa2kgZG9lcyBvdmVyd3JpdGVcblx0XHRpZiAobmF2cG9wLmFydGljbGUuYW5jaG9yKSB7XG5cdFx0XHR0YXJnZXQuYW5jaG9yID0gbmF2cG9wLmFydGljbGUuYW5jaG9yO1xuXHRcdH1cblx0XHRuYXZwb3AucmVkaXIrKztcblx0XHRuYXZwb3AucmVkaXJUYXJnZXQgPSB0YXJnZXQ7XG5cdFx0Y29uc3Qgd2FyblJlZGlyID0gcmVkaXJMaW5rKHRhcmdldCwgbmF2cG9wLmFydGljbGUpO1xuXHRcdHNldFBvcHVwSFRNTCh3YXJuUmVkaXIsICdwb3B1cFdhcm5SZWRpcicsIG5hdnBvcC5pZE51bWJlcik7XG5cdFx0bmF2cG9wLmFydGljbGUgPSB0YXJnZXQ7XG5cdFx0ZmlsbEVtcHR5U3BhbnMoe1xuXHRcdFx0cmVkaXI6IHRydWUsXG5cdFx0XHRyZWRpclRhcmdldDogdGFyZ2V0LFxuXHRcdFx0bmF2cG9wdXA6IG5hdnBvcCxcblx0XHR9KTtcblx0XHRyZXR1cm4gbG9hZFByZXZpZXcodGFyZ2V0LCBudWxsLCBuYXZwb3ApO1xuXHR9O1xuXHRjb25zdCBpbnNlcnRQcmV2aWV3ID0gKGRvd25sb2FkKSA9PiB7XG5cdFx0aWYgKCFkb3dubG9hZC5vd25lcikge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCByZWRpck1hdGNoID0gcGcucmUucmVkaXJlY3QuZXhlYyhkb3dubG9hZC5kYXRhKTtcblx0XHRpZiAoZG93bmxvYWQub3duZXIucmVkaXIgPT09IDAgJiYgcmVkaXJNYXRjaCkge1xuXHRcdFx0bG9hZFByZXZpZXdGcm9tUmVkaXIocmVkaXJNYXRjaCwgZG93bmxvYWQub3duZXIpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoZG93bmxvYWQub3duZXIudmlzaWJsZSB8fCAhZ2V0VmFsdWVPZigncG9wdXBMYXp5UHJldmlld3MnKSkge1xuXHRcdFx0aW5zZXJ0UHJldmlld05vdyhkb3dubG9hZCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNvbnN0IGlkID0gZG93bmxvYWQub3duZXIucmVkaXIgPyAnUFJFVklFV19SRURJUl9IT09LJyA6ICdQUkVWSUVXX0hPT0snO1xuXHRcdFx0ZG93bmxvYWQub3duZXIuYWRkSG9vayhcblx0XHRcdFx0KCkgPT4ge1xuXHRcdFx0XHRcdGluc2VydFByZXZpZXdOb3coZG93bmxvYWQpO1xuXHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHR9LFxuXHRcdFx0XHQndW5oaWRlJyxcblx0XHRcdFx0J2FmdGVyJyxcblx0XHRcdFx0aWRcblx0XHRcdCk7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBpbnNlcnRQcmV2aWV3Tm93ID0gKGRvd25sb2FkKSA9PiB7XG5cdFx0aWYgKCFkb3dubG9hZC5vd25lcikge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCB3aWtpVGV4dCA9IGRvd25sb2FkLmRhdGE7XG5cdFx0Y29uc3QgbmF2cG9wID0gZG93bmxvYWQub3duZXI7XG5cdFx0Y29uc3QgYXJ0ID0gbmF2cG9wLnJlZGlyVGFyZ2V0IHx8IG5hdnBvcC5vcmlnaW5hbEFydGljbGU7XG5cdFx0bWFrZUZpeERhYnMod2lraVRleHQsIG5hdnBvcCk7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwU3VtbWFyeURhdGEnKSkge1xuXHRcdFx0Z2V0UGFnZUluZm8od2lraVRleHQsIGRvd25sb2FkKTtcblx0XHRcdHNldFBvcHVwVHJhaWxlcihnZXRQYWdlSW5mbyh3aWtpVGV4dCwgZG93bmxvYWQpLCBuYXZwb3AuaWROdW1iZXIpO1xuXHRcdH1cblx0XHRsZXQgaW1hZ2VQYWdlID0gJyc7XG5cdFx0aW1hZ2VQYWdlID0gYXJ0Lm5hbWVzcGFjZUlkKCkgPT09IHBnLm5zSW1hZ2VJZCA/IGFydC50b1N0cmluZygpIDogZ2V0VmFsaWRJbWFnZUZyb21XaWtpVGV4dCh3aWtpVGV4dCk7XG5cdFx0aWYgKGltYWdlUGFnZSkge1xuXHRcdFx0bG9hZEltYWdlKFRpdGxlLmZyb21XaWtpVGV4dChpbWFnZVBhZ2UpLCBuYXZwb3ApO1xuXHRcdH1cblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBQcmV2aWV3cycpKSB7XG5cdFx0XHRpbnNlcnRBcnRpY2xlUHJldmlldyhkb3dubG9hZCwgYXJ0LCBuYXZwb3ApO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgaW5zZXJ0QXJ0aWNsZVByZXZpZXcgPSAoZG93bmxvYWQsIGFydCwgbmF2cG9wKSA9PiB7XG5cdFx0aWYgKGRvd25sb2FkICYmIHR5cGVvZiBkb3dubG9hZC5kYXRhID09PSB0eXBlb2YgJycpIHtcblx0XHRcdGlmIChhcnQubmFtZXNwYWNlSWQoKSA9PT0gcGcubnNUZW1wbGF0ZUlkICYmIGdldFZhbHVlT2YoJ3BvcHVwUHJldmlld1Jhd1RlbXBsYXRlcycpKSB7XG5cdFx0XHRcdC8vIEZJWE1FIGNvbXBhcmUvY29uc29saWRhdGUgd2l0aCBkaWZmIGVzY2FwaW5nIGNvZGUgZm9yIHdpa2l0ZXh0XG5cdFx0XHRcdGNvbnN0IGggPSBgPGhyPjxzcGFuIHN0eWxlPVwiZm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcIj4ke2Rvd25sb2FkLmRhdGFcblx0XHRcdFx0XHQuZW50aWZ5KClcblx0XHRcdFx0XHQuc3BsaXQoU3RyaW5nLnJhd2BcXG5gKVxuXHRcdFx0XHRcdC5qb2luKFN0cmluZy5yYXdgPGJyPlxcbmApfTwvc3Bhbj5gO1xuXHRcdFx0XHRzZXRQb3B1cEhUTUwoaCwgJ3BvcHVwUHJldmlldycsIG5hdnBvcC5pZE51bWJlcik7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRjb25zdCBwID0gcHJlcFByZXZpZXdtYWtlcihkb3dubG9hZC5kYXRhLCBhcnQsIG5hdnBvcCk7XG5cdFx0XHRcdHAuc2hvd1ByZXZpZXcoKTtcblx0XHRcdH1cblx0XHR9XG5cdH07XG5cdGNvbnN0IHByZXBQcmV2aWV3bWFrZXIgPSAoZGF0YSwgYXJ0aWNsZSwgbmF2cG9wKSA9PiB7XG5cdFx0Ly8gZGVhbCB3aXRoIHRyaWNrc3kgYW5jaG9yc1xuXHRcdGNvbnN0IGQgPSBhbmNob3JpemUoZGF0YSwgYXJ0aWNsZS5hbmNob3JTdHJpbmcoKSk7XG5cdFx0Y29uc3QgdXJsQmFzZSA9IGpvaW5QYXRoKFtwZy53aWtpLmFydGljbGViYXNlLCBhcnRpY2xlLnVybFN0cmluZygpXSk7XG5cdFx0Y29uc3QgcCA9IG5ldyBQcmV2aWV3bWFrZXIoZCwgdXJsQmFzZSwgbmF2cG9wKTtcblx0XHRyZXR1cm4gcDtcblx0fTtcblx0Ly8gVHJ5IHRvIGltaXRhdGUgdGhlIHdheSBtZWRpYXdpa2kgZ2VuZXJhdGVzIEhUTUwgYW5jaG9ycyBmcm9tIHNlY3Rpb24gdGl0bGVzXG5cdGNvbnN0IGFuY2hvcml6ZSA9IChkLCBhbmNoKSA9PiB7XG5cdFx0aWYgKCFhbmNoKSB7XG5cdFx0XHRyZXR1cm4gZDtcblx0XHR9XG5cdFx0Y29uc3QgYW5jaFJlID0gbmV3IFJlZ0V4cChcblx0XHRcdGAoPzo9K1xcXFxzKiR7bGl0ZXJhbGl6ZVJlZ2V4KGFuY2gpLnJlcGxhY2UoL1sgX10vZywgJ1tfIF0nKX1cXFxccyo9K3xcXFxce1xcXFx7XFxcXHMqJHtnZXRWYWx1ZU9mKFxuXHRcdFx0XHQncG9wdXBBbmNob3JSZWdleHAnXG5cdFx0XHQpfVxcXFxzKig/OlxcXFx8W158fV0qKSo/XFxcXHMqJHtsaXRlcmFsaXplUmVnZXgoYW5jaCl9XFxcXHMqKD86XFxcXHxbXn1dKik/fX0pYFxuXHRcdCk7XG5cdFx0Y29uc3QgbWF0Y2ggPSBkLm1hdGNoKGFuY2hSZSk7XG5cdFx0aWYgKG1hdGNoICYmIG1hdGNoLmxlbmd0aCA+IDAgJiYgbWF0Y2hbMF0pIHtcblx0XHRcdHJldHVybiBkLnNsaWNlKE1hdGgubWF4KDAsIGQuaW5kZXhPZihtYXRjaFswXSkpKTtcblx0XHR9XG5cdFx0Ly8gbm93IHRyeSB0byBkZWFsIHdpdGggPT09IGZvbyBbW2JhcnxiYXpdXSBib29tID09PSAtPiAjZm9vX2Jhel9ib29tXG5cdFx0Y29uc3QgbGluZXMgPSBkLnNwbGl0KCdcXG4nKTtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGxpbmVzLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRsaW5lc1tpXSA9IGxpbmVzW2ldXG5cdFx0XHRcdC5yZXBsYWNlKC9cXFt7Mn0oW15cXF18XSo/XFx8KT8oLio/KV17Mn0vZywgJyQyJylcblx0XHRcdFx0LnJlcGxhY2UoLycnJyhbXiddKS9nLCAnJDEnKVxuXHRcdFx0XHQucmVwbGFjZSgvJycoW14nXSkvZywgJyQxJyk7XG5cdFx0XHRpZiAoYW5jaFJlLnRlc3QobGluZXNbaV0pKSB7XG5cdFx0XHRcdHJldHVybiBkXG5cdFx0XHRcdFx0LnNwbGl0KCdcXG4nKVxuXHRcdFx0XHRcdC5zbGljZShpKVxuXHRcdFx0XHRcdC5qb2luKCdcXG4nKVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9eW149XSovLCAnJyk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiBkO1xuXHR9O1xuXHRjb25zdCBraWxsUG9wdXAgPSBmdW5jdGlvbiBraWxsUG9wdXAoKSB7XG5cdFx0cmVtb3ZlTW9kaWZpZXJLZXlMaXN0ZW5lcih0aGlzKTtcblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBTaG9ydGN1dEtleXMnKSkge1xuXHRcdFx0cm1Qb3B1cFNob3J0Y3V0cygpO1xuXHRcdH1cblx0XHRpZiAoIXBnKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGlmIChwZy5jdXJyZW50LmxpbmsgJiYgcGcuY3VycmVudC5saW5rLm5hdnBvcHVwKSB7XG5cdFx0XHRwZy5jdXJyZW50LmxpbmsubmF2cG9wdXAuYmFuaXNoKCk7XG5cdFx0fVxuXHRcdHBnLmN1cnJlbnQubGluayA9IG51bGw7XG5cdFx0YWJvcnRBbGxEb3dubG9hZHMoKTtcblx0XHRpZiAocGcudGltZXIuY2hlY2tQb3B1cFBvc2l0aW9uKSB7XG5cdFx0XHRjbGVhckludGVydmFsKHBnLnRpbWVyLmNoZWNrUG9wdXBQb3NpdGlvbik7XG5cdFx0XHRwZy50aW1lci5jaGVja1BvcHVwUG9zaXRpb24gPSBudWxsO1xuXHRcdH1cblx0XHRyZXR1cm4gdHJ1ZTsgLy8gcHJlc2VydmUgZGVmYXVsdCBhY3Rpb25cblx0fTtcblx0Ly8gRU5ERklMRTogYWN0aW9ucy5qc1xuXHQvLyBTVEFSVEZJTEU6IGRvbWRyYWcuanNcblx0LyoqXG5cdCAqIEBmaWxlb3ZlcnZpZXdcblx0ICogVGhlIHtAc291cmNlIERyYWd9IG9iamVjdCwgd2hpY2ggZW5hYmxlcyBvYmplY3RzIHRvIGJlIGRyYWdnZWQgYXJvdW5kLlxuXHQgKiA8cHJlPlxuXHQgKlxuXHQgKiBkb20tZHJhZy5qc1xuXHQgKiAwOS4yNS4yMDAxXG5cdCAqIHd3dy55b3VuZ3B1cC5uZXRcblx0ICpcblx0ICogMTAuMjguMjAwMSAtIGZpeGVkIG1pbm9yIGJ1ZyB3aGVyZSBldmVudHNcblx0ICpcblx0ICogc29tZXRpbWVzIGZpcmVkIG9mZiB0aGUgaGFuZGxlLCBub3QgdGhlIHJvb3QuXG5cdCAqIFBhcmVkIGRvd24sIHNvbWUgaG9va3MgYWRkZWQgYnkgTHVwaW5cblx0ICogQ29weXJpZ2h0IEFhcm9uIEJvb2RtYW4uXG5cdCAqIFNheWluZyBzdHVwaWQgdGhpbmdzIGRhaWx5IHNpbmNlIE1hcmNoIDIwMDEuXG5cdCAqIDwvcHJlPlxuXHQgKi9cblx0LyoqXG5cdCAqIENyZWF0ZXMgYSBuZXcgRHJhZyBvYmplY3QuIFRoaXMgaXMgdXNlZCB0byBtYWtlIHZhcmlvdXMgRE9NIGVsZW1lbnRzIGRyYWdnYWJsZS5cblx0ICpcblx0ICogQGNvbnN0cnVjdG9yXG5cdCAqL1xuXHRjbGFzcyBEcmFnIHtcblx0XHRjb25zdHJ1Y3RvcigpIHtcblx0XHRcdC8qKlxuXHRcdFx0ICogQ29uZGl0aW9uIHRvIGRldGVybWluZSB3aGV0aGVyIG9yIG5vdCB0byBkcmFnLiBUaGlzIGZ1bmN0aW9uIHNob3VsZCB0YWtlIG9uZSBwYXJhbWV0ZXIsXG5cdFx0XHQgKiBhbiBFdmVudC4gIFRvIGRpc2FibGUgdGhpcywgc2V0IGl0IHRvIDxjb2RlPm51bGw8L2NvZGU+LlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIEZ1bmN0aW9uXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuc3RhcnRDb25kaXRpb24gPSBudWxsO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBIb29rIHRvIGJlIHJ1biB3aGVuIHRoZSBkcmFnIGZpbmlzaGVzLiBUaGlzIGlzIHBhc3NlZCB0aGUgZmluYWwgY29vcmRpbmF0ZXMgb2YgdGhlXG5cdFx0XHQgKiBkcmFnZ2VkIG9iamVjdCAodHdvIGludGVnZXJzLCB4IGFuZCB5KS4gVG8gZGlzYWJsZXMgdGhpcywgc2V0IGl0IHRvIDxjb2RlPm51bGw8L2NvZGU+LlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIEZ1bmN0aW9uXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuZW5kSG9vayA9IG51bGw7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEdldHMgYW4gZXZlbnQgaW4gYSBjcm9zcy1icm93c2VyIG1hbm5lci5cblx0XHQgKlxuXHRcdCAqIEBwYXJhbSB7RXZlbnR9IGVcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdHN0YXRpYyBmaXhFKGUpIHtcblx0XHRcdGlmIChlID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0ZSA9IHdpbmRvdy5ldmVudDtcblx0XHRcdH1cblx0XHRcdGlmIChlLmxheWVyWCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdGUubGF5ZXJYID0gZS5vZmZzZXRYO1xuXHRcdFx0fVxuXHRcdFx0aWYgKGUubGF5ZXJZID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0ZS5sYXllclkgPSBlLm9mZnNldFk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogSW5pdGlhbGlzZXMgdGhlIERyYWcgaW5zdGFuY2UgYnkgdGVsbGluZyBpdCB3aGljaCBvYmplY3QgeW91IHdhbnQgdG8gYmUgZHJhZ2dhYmxlLCBhbmQgd2hhdFxuXHRcdCAqIHlvdSB3YW50IHRvIGRyYWcgaXQgYnkuXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge0RPTUVsZW1lbnR9IG8gVGhlIFwiaGFuZGxlXCIgYnkgd2hpY2ggPGNvZGU+b1Jvb3Q8L2NvZGU+IGlzIGRyYWdnZWQuXG5cdFx0ICogQHBhcmFtIHtET01FbGVtZW50fSBvUm9vdCBUaGUgb2JqZWN0IHdoaWNoIG1vdmVzIHdoZW4gPGNvZGU+bzwvY29kZT4gaXMgZHJhZ2dlZCwgb3IgPGNvZGU+bzwvY29kZT4gaWYgb21pdHRlZC5cblx0XHQgKi9cblx0XHRpbml0KG8sIG9Sb290KSB7XG5cdFx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRcdHRoaXMub2JqID0gbztcblx0XHRcdG8ub25tb3VzZWRvd24gPSAoZSkgPT4ge1xuXHRcdFx0XHRzZWxmLnN0YXJ0KGUpO1xuXHRcdFx0fTtcblx0XHRcdG8uZHJhZ2dpbmcgPSBmYWxzZTtcblx0XHRcdG8ucG9wdXBzX2RyYWdnYWJsZSA9IHRydWU7XG5cdFx0XHRvLmhtb2RlID0gdHJ1ZTtcblx0XHRcdG8udm1vZGUgPSB0cnVlO1xuXHRcdFx0by5yb290ID0gb1Jvb3QgfHwgbztcblx0XHRcdGlmIChOdW1iZXIuaXNOYU4oTnVtYmVyLnBhcnNlSW50KG8ucm9vdC5zdHlsZS5sZWZ0LCAxMCkpKSB7XG5cdFx0XHRcdG8ucm9vdC5zdHlsZS5sZWZ0ID0gJzBweCc7XG5cdFx0XHR9XG5cdFx0XHRpZiAoTnVtYmVyLmlzTmFOKE51bWJlci5wYXJzZUludChvLnJvb3Quc3R5bGUudG9wLCAxMCkpKSB7XG5cdFx0XHRcdG8ucm9vdC5zdHlsZS50b3AgPSAnMHB4Jztcblx0XHRcdH1cblx0XHRcdG8ucm9vdC5vbnRoaXNTdGFydCA9ICgpID0+IHt9O1xuXHRcdFx0by5yb290Lm9udGhpc0VuZCA9ICgpID0+IHt9O1xuXHRcdFx0by5yb290Lm9udGhpcyA9ICgpID0+IHt9O1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBTdGFydHMgdGhlIGRyYWcuXG5cdFx0ICpcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqIEBwYXJhbSB7RXZlbnR9IGVcblx0XHQgKi9cblx0XHRzdGFydChlKSB7XG5cdFx0XHRjb25zdCBvID0gdGhpcy5vYmo7IC8vID0gdGhpcztcblx0XHRcdGUgPSBEcmFnLmZpeEUoZSk7XG5cdFx0XHRpZiAodGhpcy5zdGFydENvbmRpdGlvbiAmJiAhdGhpcy5zdGFydENvbmRpdGlvbihlKSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRjb25zdCB5ID0gTnVtYmVyLnBhcnNlSW50KG8udm1vZGUgPyBvLnJvb3Quc3R5bGUudG9wIDogby5yb290LnN0eWxlLmJvdHRvbSwgMTApO1xuXHRcdFx0Y29uc3QgeCA9IE51bWJlci5wYXJzZUludChvLmhtb2RlID8gby5yb290LnN0eWxlLmxlZnQgOiBvLnJvb3Quc3R5bGUucmlnaHQsIDEwKTtcblx0XHRcdG8ucm9vdC5vbnRoaXNTdGFydCh4LCB5KTtcblx0XHRcdG8ubGFzdE1vdXNlWCA9IGUuY2xpZW50WDtcblx0XHRcdG8ubGFzdE1vdXNlWSA9IGUuY2xpZW50WTtcblx0XHRcdGNvbnN0IHNlbGYgPSB0aGlzO1xuXHRcdFx0by5vbm1vdXNlbW92ZURlZmF1bHQgPSBkb2N1bWVudC5vbm1vdXNlbW92ZTtcblx0XHRcdG8uZHJhZ2dpbmcgPSB0cnVlO1xuXHRcdFx0ZG9jdW1lbnQub25tb3VzZW1vdmUgPSAoZSkgPT4ge1xuXHRcdFx0XHRzZWxmLmRyYWcoZSk7XG5cdFx0XHR9O1xuXHRcdFx0ZG9jdW1lbnQub25tb3VzZXVwID0gKGUpID0+IHtcblx0XHRcdFx0c2VsZi5lbmQoZSk7XG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBEb2VzIHRoZSBkcmFnLlxuXHRcdCAqXG5cdFx0ICogQHBhcmFtIHtFdmVudH0gZVxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0ZHJhZyhlKSB7XG5cdFx0XHRlID0gRHJhZy5maXhFKGUpO1xuXHRcdFx0Y29uc3QgbyA9IHRoaXMub2JqO1xuXHRcdFx0Y29uc3QgZXkgPSBlLmNsaWVudFk7XG5cdFx0XHRjb25zdCBleCA9IGUuY2xpZW50WDtcblx0XHRcdGNvbnN0IHkgPSBOdW1iZXIucGFyc2VJbnQoby52bW9kZSA/IG8ucm9vdC5zdHlsZS50b3AgOiBvLnJvb3Quc3R5bGUuYm90dG9tLCAxMCk7XG5cdFx0XHRjb25zdCB4ID0gTnVtYmVyLnBhcnNlSW50KG8uaG1vZGUgPyBvLnJvb3Quc3R5bGUubGVmdCA6IG8ucm9vdC5zdHlsZS5yaWdodCwgMTApO1xuXHRcdFx0Y29uc3QgbnggPSB4ICsgKGV4IC0gby5sYXN0TW91c2VYKSAqIChvLmhtb2RlID8gMSA6IC0xKTtcblx0XHRcdGNvbnN0IG55ID0geSArIChleSAtIG8ubGFzdE1vdXNlWSkgKiAoby52bW9kZSA/IDEgOiAtMSk7XG5cdFx0XHR0aGlzLm9iai5yb290LnN0eWxlW28uaG1vZGUgPyAnbGVmdCcgOiAncmlnaHQnXSA9IGAke254fXB4YDtcblx0XHRcdHRoaXMub2JqLnJvb3Quc3R5bGVbby52bW9kZSA/ICd0b3AnIDogJ2JvdHRvbSddID0gYCR7bnl9cHhgO1xuXHRcdFx0dGhpcy5vYmoubGFzdE1vdXNlWCA9IGV4O1xuXHRcdFx0dGhpcy5vYmoubGFzdE1vdXNlWSA9IGV5O1xuXHRcdFx0dGhpcy5vYmoucm9vdC5vbnRoaXMobngsIG55KTtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogRW5kcyB0aGUgZHJhZy5cblx0XHQgKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0ZW5kKCkge1xuXHRcdFx0ZG9jdW1lbnQub25tb3VzZW1vdmUgPSB0aGlzLm9iai5vbm1vdXNlbW92ZURlZmF1bHQ7XG5cdFx0XHRkb2N1bWVudC5vbm1vdXNldXAgPSBudWxsO1xuXHRcdFx0dGhpcy5vYmouZHJhZ2dpbmcgPSBmYWxzZTtcblx0XHRcdGlmICh0aGlzLmVuZEhvb2spIHtcblx0XHRcdFx0dGhpcy5lbmRIb29rKFxuXHRcdFx0XHRcdE51bWJlci5wYXJzZUludCh0aGlzLm9iai5yb290LnN0eWxlW3RoaXMub2JqLmhtb2RlID8gJ2xlZnQnIDogJ3JpZ2h0J10sIDEwKSxcblx0XHRcdFx0XHROdW1iZXIucGFyc2VJbnQodGhpcy5vYmoucm9vdC5zdHlsZVt0aGlzLm9iai52bW9kZSA/ICd0b3AnIDogJ2JvdHRvbSddLCAxMClcblx0XHRcdFx0KTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0Ly8gRU5ERklMRTogZG9tZHJhZy5qc1xuXHQvLyBTVEFSVEZJTEU6IHN0cnVjdHVyZXMuanNcblx0cGcuc3RydWN0dXJlcy5vcmlnaW5hbCA9IHt9O1xuXHRwZy5zdHJ1Y3R1cmVzLm9yaWdpbmFsLnBvcHVwTGF5b3V0ID0gKCkgPT4ge1xuXHRcdHJldHVybiBbXG5cdFx0XHQncG9wdXBFcnJvcicsXG5cdFx0XHQncG9wdXBJbWFnZScsXG5cdFx0XHQncG9wdXBUb3BMaW5rcycsXG5cdFx0XHQncG9wdXBUaXRsZScsXG5cdFx0XHQncG9wdXBVc2VyRGF0YScsXG5cdFx0XHQncG9wdXBEYXRhJyxcblx0XHRcdCdwb3B1cE90aGVyTGlua3MnLFxuXHRcdFx0J3BvcHVwUmVkaXInLFxuXHRcdFx0Wydwb3B1cFdhcm5SZWRpcicsICdwb3B1cFJlZGlyVG9wTGlua3MnLCAncG9wdXBSZWRpclRpdGxlJywgJ3BvcHVwUmVkaXJEYXRhJywgJ3BvcHVwUmVkaXJPdGhlckxpbmtzJ10sXG5cdFx0XHQncG9wdXBNaXNjVG9vbHMnLFxuXHRcdFx0Wydwb3B1cFJlZGxpbmsnXSxcblx0XHRcdCdwb3B1cFByZVByZXZpZXdTZXAnLFxuXHRcdFx0J3BvcHVwUHJldmlldycsXG5cdFx0XHQncG9wdXBTZWNvbmRQcmV2aWV3Jyxcblx0XHRcdCdwb3B1cFByZXZpZXdNb3JlJyxcblx0XHRcdCdwb3B1cFBvc3RQcmV2aWV3Jyxcblx0XHRcdCdwb3B1cEZpeERhYicsXG5cdFx0XTtcblx0fTtcblx0cGcuc3RydWN0dXJlcy5vcmlnaW5hbC5wb3B1cFJlZGlyU3BhbnMgPSAoKSA9PiB7XG5cdFx0cmV0dXJuIFtcblx0XHRcdCdwb3B1cFJlZGlyJyxcblx0XHRcdCdwb3B1cFdhcm5SZWRpcicsXG5cdFx0XHQncG9wdXBSZWRpclRvcExpbmtzJyxcblx0XHRcdCdwb3B1cFJlZGlyVGl0bGUnLFxuXHRcdFx0J3BvcHVwUmVkaXJEYXRhJyxcblx0XHRcdCdwb3B1cFJlZGlyT3RoZXJMaW5rcycsXG5cdFx0XTtcblx0fTtcblx0cGcuc3RydWN0dXJlcy5vcmlnaW5hbC5wb3B1cFRpdGxlID0gKHgpID0+IHtcblx0XHRsb2coJ2RlZmF1bHRzdHJ1Y3R1cmUucG9wdXBUaXRsZScpO1xuXHRcdGlmICghZ2V0VmFsdWVPZigncG9wdXBOYXZMaW5rcycpKSB7XG5cdFx0XHRyZXR1cm4gbmF2bGlua1N0cmluZ1RvSFRNTCgnPGI+PDxtYWlubGluaz4+PC9iPicsIHguYXJ0aWNsZSwgeC5wYXJhbXMpO1xuXHRcdH1cblx0XHRyZXR1cm4gJyc7XG5cdH07XG5cdHBnLnN0cnVjdHVyZXMub3JpZ2luYWwucG9wdXBUb3BMaW5rcyA9ICh4KSA9PiB7XG5cdFx0bG9nKCdkZWZhdWx0c3RydWN0dXJlLnBvcHVwVG9wTGlua3MnKTtcblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBOYXZMaW5rcycpKSB7XG5cdFx0XHRyZXR1cm4gbmF2TGlua3NIVE1MKHguYXJ0aWNsZSwgeC5oaW50LCB4LnBhcmFtcyk7XG5cdFx0fVxuXHRcdHJldHVybiAnJztcblx0fTtcblx0cGcuc3RydWN0dXJlcy5vcmlnaW5hbC5wb3B1cEltYWdlID0gKHgpID0+IHtcblx0XHRsb2coYG9yaWdpbmFsLnBvcHVwSW1hZ2UsIHguYXJ0aWNsZT0ke3guYXJ0aWNsZX0sIHgubmF2cG9wLmlkTnVtYmVyPSR7eC5uYXZwb3AuaWROdW1iZXJ9YCk7XG5cdFx0cmV0dXJuIGltYWdlSFRNTCh4LmFydGljbGUsIHgubmF2cG9wLmlkTnVtYmVyKTtcblx0fTtcblx0cGcuc3RydWN0dXJlcy5vcmlnaW5hbC5wb3B1cFJlZGlyVGl0bGUgPSBwZy5zdHJ1Y3R1cmVzLm9yaWdpbmFsLnBvcHVwVGl0bGU7XG5cdHBnLnN0cnVjdHVyZXMub3JpZ2luYWwucG9wdXBSZWRpclRvcExpbmtzID0gcGcuc3RydWN0dXJlcy5vcmlnaW5hbC5wb3B1cFRvcExpbmtzO1xuXHRjb25zdCBjb3B5U3RydWN0dXJlID0gKG9sZFN0cnVjdHVyZSwgbmV3U3RydWN0dXJlKSA9PiB7XG5cdFx0cGcuc3RydWN0dXJlc1tuZXdTdHJ1Y3R1cmVdID0ge307XG5cdFx0Zm9yIChjb25zdCBwcm9wIGluIHBnLnN0cnVjdHVyZXNbb2xkU3RydWN0dXJlXSkge1xuXHRcdFx0aWYgKCFPYmplY3QuaGFzT3duKHBnLnN0cnVjdHVyZXNbb2xkU3RydWN0dXJlXSwgcHJvcCkpIHtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRwZy5zdHJ1Y3R1cmVzW25ld1N0cnVjdHVyZV1bcHJvcF0gPSBwZy5zdHJ1Y3R1cmVzW29sZFN0cnVjdHVyZV1bcHJvcF07XG5cdFx0fVxuXHR9O1xuXHRjb3B5U3RydWN0dXJlKCdvcmlnaW5hbCcsICdub3N0YWxnaWEnKTtcblx0cGcuc3RydWN0dXJlcy5ub3N0YWxnaWEucG9wdXBUb3BMaW5rcyA9ICh4KSA9PiB7XG5cdFx0bGV0IHN0ciA9ICcnO1xuXHRcdHN0ciArPSAnPGI+PDxtYWlubGlua3xzaG9ydGN1dD0gPj48L2I+Jztcblx0XHQvLyB1c2VyIGxpbmtzXG5cdFx0Ly8gY29udHJpYnMgLSBsb2cgLSBjb3VudCAtIGVtYWlsIC0gYmxvY2tcblx0XHQvLyBjb3VudCBvbmx5IGlmIGFwcGxpY2FibGU7IGJsb2NrIG9ubHkgaWYgcG9wdXBBZG1pbkxpbmtzXG5cdFx0c3RyICs9ICdpZih1c2VyKXs8YnI+PDxjb250cmlic3xzaG9ydGN1dD1jPj4nO1xuXHRcdHN0ciArPSAnaWYod2lraW1lZGlhKXsqPDxjb3VudHxzaG9ydGN1dD0jPj59Jztcblx0XHRzdHIgKz0gJ2lmKGlwdXNlcil7fWVsc2V7Kjw8ZW1haWx8c2hvcnRjdXQ9RT4+fWlmKGFkbWluKXsqPDxibG9ja3xzaG9ydGN1dD1iPj59fSc7XG5cdFx0Ly8gZWRpdGluZyBsaW5rc1xuXHRcdC8vIHRhbGtwYWdlICAgLT4gZWRpdHxuZXcgLSBoaXN0b3J5IC0gdW58d2F0Y2ggLSBhcnRpY2xlfGVkaXRcblx0XHQvLyBvdGhlciBwYWdlIC0+IGVkaXQgLSBoaXN0b3J5IC0gdW58d2F0Y2ggLSB0YWxrfGVkaXR8bmV3XG5cdFx0Y29uc3QgZWRpdHN0ciA9ICc8PGVkaXR8c2hvcnRjdXQ9ZT4+Jztcblx0XHRjb25zdCBlZGl0T2xkaWRTdHIgPSBgaWYob2xkaWQpezw8ZWRpdE9sZHxzaG9ydGN1dD1lPj58PDxyZXZlcnR8c2hvcnRjdXQ9dnxydj4+fDw8ZWRpdHxjdXI+Pn1lbHNleyR7ZWRpdHN0cn19YDtcblx0XHRjb25zdCBoaXN0b3J5c3RyID0gJzw8aGlzdG9yeXxzaG9ydGN1dD1oPj4nO1xuXHRcdGNvbnN0IHdhdGNoc3RyID0gJzw8dW53YXRjaHx1bndhdGNoU2hvcnQ+Pnw8PHdhdGNofHNob3J0Y3V0PXd8d2F0Y2hUaGluZ3k+Pic7XG5cdFx0c3RyICs9XG5cdFx0XHRgPGJyPmlmKHRhbGspeyR7ZWRpdE9sZGlkU3RyfXw8PG5ld3xzaG9ydGN1dD0rPj5gICtcblx0XHRcdGAqJHtoaXN0b3J5c3RyfSoke3dhdGNoc3RyfSpgICtcblx0XHRcdCc8Yj48PGFydGljbGV8c2hvcnRjdXQ9YT4+PC9iPnw8PGVkaXRBcnRpY2xlfGVkaXQ+PicgK1xuXHRcdFx0YH1lbHNleyR7XG5cdFx0XHRcdC8vIG5vdCBhIHRhbGsgcGFnZVxuXHRcdFx0XHRlZGl0T2xkaWRTdHJcblx0XHRcdH0qJHtoaXN0b3J5c3RyfSoke3dhdGNoc3RyfSpgICtcblx0XHRcdCc8Yj48PHRhbGt8c2hvcnRjdXQ9dD4+PC9iPnw8PGVkaXRUYWxrfGVkaXQ+Pnw8PG5ld1RhbGt8c2hvcnRjdXQ9K3xuZXc+Pn0nO1xuXHRcdC8vIG1pc2MgbGlua3Ncblx0XHRzdHIgKz0gJzxicj48PHdoYXRMaW5rc0hlcmV8c2hvcnRjdXQ9bD4+Kjw8cmVsYXRlZENoYW5nZXN8c2hvcnRjdXQ9cj4+Jztcblx0XHRzdHIgKz0gJ2lmKGFkbWluKXs8YnI+fWVsc2V7Kn08PG1vdmV8c2hvcnRjdXQ9bT4+Jztcblx0XHQvLyBhZG1pbiBsaW5rc1xuXHRcdHN0ciArPVxuXHRcdFx0J2lmKGFkbWluKXsqPDx1bnByb3RlY3R8dW5wcm90ZWN0U2hvcnQ+Pnw8PHByb3RlY3R8c2hvcnRjdXQ9cD4+KicgK1xuXHRcdFx0Jzw8dW5kZWxldGV8dW5kZWxldGVTaG9ydD4+fDw8ZGVsZXRlfHNob3J0Y3V0PWQ+Pn0nO1xuXHRcdHJldHVybiBuYXZsaW5rU3RyaW5nVG9IVE1MKHN0ciwgeC5hcnRpY2xlLCB4LnBhcmFtcyk7XG5cdH07XG5cdHBnLnN0cnVjdHVyZXMubm9zdGFsZ2lhLnBvcHVwUmVkaXJUb3BMaW5rcyA9IHBnLnN0cnVjdHVyZXMubm9zdGFsZ2lhLnBvcHVwVG9wTGlua3M7XG5cdC8qKiAtLSBmYW5jeSAtLSAqL1xuXHRjb3B5U3RydWN0dXJlKCdvcmlnaW5hbCcsICdmYW5jeScpO1xuXHRwZy5zdHJ1Y3R1cmVzLmZhbmN5LnBvcHVwVGl0bGUgPSAoeCkgPT4ge1xuXHRcdHJldHVybiBuYXZsaW5rU3RyaW5nVG9IVE1MKCc8Zm9udCBzaXplPSswPjw8bWFpbmxpbms+PjwvZm9udD4nLCB4LmFydGljbGUsIHgucGFyYW1zKTtcblx0fTtcblx0cGcuc3RydWN0dXJlcy5mYW5jeS5wb3B1cFRvcExpbmtzID0gKHgpID0+IHtcblx0XHRjb25zdCBoaXN0ID0gJzw8aGlzdG9yeXxzaG9ydGN1dD1ofGhpc3Q+Pnw8PGxhc3RFZGl0fHNob3J0Y3V0PS98bGFzdD4+fDw8ZWRpdG9yc3xzaG9ydGN1dD1FfGVkcz4+Jztcblx0XHRjb25zdCB3YXRjaCA9ICc8PHVud2F0Y2h8dW53YXRjaFNob3J0Pj58PDx3YXRjaHxzaG9ydGN1dD13fHdhdGNoVGhpbmd5Pj4nO1xuXHRcdGNvbnN0IG1vdmUgPSAnPDxtb3ZlfHNob3J0Y3V0PW18bW92ZT4+Jztcblx0XHRyZXR1cm4gbmF2bGlua1N0cmluZ1RvSFRNTChcblx0XHRcdCdpZih0YWxrKXsnICtcblx0XHRcdFx0YDw8ZWRpdHxzaG9ydGN1dD1lPj58PDxuZXd8c2hvcnRjdXQ9K3wrPj4qJHtoaXN0fSpgICtcblx0XHRcdFx0Jzw8YXJ0aWNsZXxzaG9ydGN1dD1hPj58PDxlZGl0QXJ0aWNsZXxlZGl0Pj4nICtcblx0XHRcdFx0YCoke3dhdGNofSoke21vdmV9fWVsc2V7PDxlZGl0fHNob3J0Y3V0PWU+Pioke2hpc3R9Kjw8dGFsa3xzaG9ydGN1dD10fD4+fDw8ZWRpdFRhbGt8ZWRpdD4+fDw8bmV3VGFsa3xzaG9ydGN1dD0rfG5ldz4+YCArXG5cdFx0XHRcdGAqJHt3YXRjaH0qJHttb3ZlfX08YnI+YCxcblx0XHRcdHguYXJ0aWNsZSxcblx0XHRcdHgucGFyYW1zXG5cdFx0KTtcblx0fTtcblx0cGcuc3RydWN0dXJlcy5mYW5jeS5wb3B1cE90aGVyTGlua3MgPSAoeCkgPT4ge1xuXHRcdGNvbnN0IGFkbWluID1cblx0XHRcdCc8PHVucHJvdGVjdHx1bnByb3RlY3RTaG9ydD4+fDw8cHJvdGVjdHxzaG9ydGN1dD1wPj4qPDx1bmRlbGV0ZXx1bmRlbGV0ZVNob3J0Pj58PDxkZWxldGV8c2hvcnRjdXQ9ZHxkZWw+Pic7XG5cdFx0bGV0IHVzZXIgPSAnPDxjb250cmlic3xzaG9ydGN1dD1jPj5pZih3aWtpbWVkaWEpe3w8PGNvdW50fHNob3J0Y3V0PSN8Iz4+fSc7XG5cdFx0dXNlciArPSBgaWYoaXB1c2VyKXt8PDxhcmluPj59ZWxzZXsqPDxlbWFpbHxzaG9ydGN1dD1FfCR7cG9wdXBTdHJpbmcoXG5cdFx0XHQnZW1haWwnXG5cdFx0KX0+Pn1pZihhZG1pbil7Kjw8YmxvY2t8c2hvcnRjdXQ9Yj4+fWA7XG5cdFx0Y29uc3Qgbm9ybWFsID0gJzw8d2hhdExpbmtzSGVyZXxzaG9ydGN1dD1sfGxpbmtzIGhlcmU+Pio8PHJlbGF0ZWRDaGFuZ2VzfHNob3J0Y3V0PXJ8cmVsYXRlZD4+Jztcblx0XHRyZXR1cm4gbmF2bGlua1N0cmluZ1RvSFRNTChcblx0XHRcdGA8YnI+aWYodXNlcil7JHt1c2VyfSp9aWYoYWRtaW4peyR7YWRtaW59aWYodXNlcil7PGJyPn1lbHNleyp9fSR7bm9ybWFsfWAsXG5cdFx0XHR4LmFydGljbGUsXG5cdFx0XHR4LnBhcmFtc1xuXHRcdCk7XG5cdH07XG5cdHBnLnN0cnVjdHVyZXMuZmFuY3kucG9wdXBSZWRpclRpdGxlID0gcGcuc3RydWN0dXJlcy5mYW5jeS5wb3B1cFRpdGxlO1xuXHRwZy5zdHJ1Y3R1cmVzLmZhbmN5LnBvcHVwUmVkaXJUb3BMaW5rcyA9IHBnLnN0cnVjdHVyZXMuZmFuY3kucG9wdXBUb3BMaW5rcztcblx0cGcuc3RydWN0dXJlcy5mYW5jeS5wb3B1cFJlZGlyT3RoZXJMaW5rcyA9IHBnLnN0cnVjdHVyZXMuZmFuY3kucG9wdXBPdGhlckxpbmtzO1xuXHQvKiogLS0gZmFuY3kyIC0tICovXG5cdC8vIGhhY2sgZm9yIE1hY0d5dmVyTWFnaWNcblx0Y29weVN0cnVjdHVyZSgnZmFuY3knLCAnZmFuY3kyJyk7XG5cdHBnLnN0cnVjdHVyZXMuZmFuY3kyLnBvcHVwVG9wTGlua3MgPSAvLyBoYWNrIG91dCB0aGUgPGJyPiBhdCB0aGUgZW5kIGFuZCBwdXQgb25lIGF0IHRoZSBiZWdpbm5pbmdcblx0XHQoeCkgPT4ge1xuXHRcdFx0cmV0dXJuIGA8YnI+JHtwZy5zdHJ1Y3R1cmVzLmZhbmN5LnBvcHVwVG9wTGlua3MoeCkucmVwbGFjZSgvPGJyPiQvaSwgJycpfWA7XG5cdFx0fTtcblx0cGcuc3RydWN0dXJlcy5mYW5jeTIucG9wdXBMYXlvdXQgPSAoKSA9PiB7XG5cdFx0cmV0dXJuIFtcblx0XHRcdCdwb3B1cEVycm9yJyxcblx0XHRcdCdwb3B1cEltYWdlJyxcblx0XHRcdCdwb3B1cFRpdGxlJyxcblx0XHRcdCdwb3B1cFVzZXJEYXRhJyxcblx0XHRcdCdwb3B1cERhdGEnLFxuXHRcdFx0J3BvcHVwVG9wTGlua3MnLFxuXHRcdFx0J3BvcHVwT3RoZXJMaW5rcycsXG5cdFx0XHQncG9wdXBSZWRpcicsXG5cdFx0XHRbJ3BvcHVwV2FyblJlZGlyJywgJ3BvcHVwUmVkaXJUb3BMaW5rcycsICdwb3B1cFJlZGlyVGl0bGUnLCAncG9wdXBSZWRpckRhdGEnLCAncG9wdXBSZWRpck90aGVyTGlua3MnXSxcblx0XHRcdCdwb3B1cE1pc2NUb29scycsXG5cdFx0XHRbJ3BvcHVwUmVkbGluayddLFxuXHRcdFx0J3BvcHVwUHJlUHJldmlld1NlcCcsXG5cdFx0XHQncG9wdXBQcmV2aWV3Jyxcblx0XHRcdCdwb3B1cFNlY29uZFByZXZpZXcnLFxuXHRcdFx0J3BvcHVwUHJldmlld01vcmUnLFxuXHRcdFx0J3BvcHVwUG9zdFByZXZpZXcnLFxuXHRcdFx0J3BvcHVwRml4RGFiJyxcblx0XHRdO1xuXHR9O1xuXHQvKiogLS0gbWVudXMgLS0gKi9cblx0Y29weVN0cnVjdHVyZSgnb3JpZ2luYWwnLCAnbWVudXMnKTtcblx0cGcuc3RydWN0dXJlcy5tZW51cy5wb3B1cExheW91dCA9ICgpID0+IHtcblx0XHRyZXR1cm4gW1xuXHRcdFx0J3BvcHVwRXJyb3InLFxuXHRcdFx0J3BvcHVwSW1hZ2UnLFxuXHRcdFx0J3BvcHVwVG9wTGlua3MnLFxuXHRcdFx0J3BvcHVwVGl0bGUnLFxuXHRcdFx0J3BvcHVwT3RoZXJMaW5rcycsXG5cdFx0XHQncG9wdXBSZWRpcicsXG5cdFx0XHRbJ3BvcHVwV2FyblJlZGlyJywgJ3BvcHVwUmVkaXJUb3BMaW5rcycsICdwb3B1cFJlZGlyVGl0bGUnLCAncG9wdXBSZWRpckRhdGEnLCAncG9wdXBSZWRpck90aGVyTGlua3MnXSxcblx0XHRcdCdwb3B1cFVzZXJEYXRhJyxcblx0XHRcdCdwb3B1cERhdGEnLFxuXHRcdFx0J3BvcHVwTWlzY1Rvb2xzJyxcblx0XHRcdFsncG9wdXBSZWRsaW5rJ10sXG5cdFx0XHQncG9wdXBQcmVQcmV2aWV3U2VwJyxcblx0XHRcdCdwb3B1cFByZXZpZXcnLFxuXHRcdFx0J3BvcHVwU2Vjb25kUHJldmlldycsXG5cdFx0XHQncG9wdXBQcmV2aWV3TW9yZScsXG5cdFx0XHQncG9wdXBQb3N0UHJldmlldycsXG5cdFx0XHQncG9wdXBGaXhEYWInLFxuXHRcdF07XG5cdH07XG5cdHBnLnN0cnVjdHVyZXMubWVudXMucG9wdXBUb3BMaW5rcyA9ICh4LCBzaG9ydGVyKSA9PiB7XG5cdFx0Ly8gRklYTUUgbWF5YmUgdGhpcyBzdHVmZiBzaG91bGQgYmUgY2FjaGVkXG5cdFx0Y29uc3QgcyA9IFtdO1xuXHRcdGNvbnN0IGRyb3BkaXYgPSAnPGRpdiBjbGFzcz1cInBvcHVwX2Ryb3BcIj4nO1xuXHRcdGNvbnN0IGVuZGRpdiA9ICc8L2Rpdj4nO1xuXHRcdGxldCBoaXN0ID0gJzw8aGlzdG9yeXxzaG9ydGN1dD1oPj4nO1xuXHRcdGlmICghc2hvcnRlcikge1xuXHRcdFx0aGlzdCA9IGA8bWVudXJvdz4ke2hpc3R9fDw8aGlzdG9yeWZlZWR8cnNzPj58PDxlZGl0b3JzfHNob3J0Y3V0PUU+PjwvbWVudXJvdz5gO1xuXHRcdH1cblx0XHRjb25zdCBsYXN0ZWRpdCA9ICc8PGxhc3RFZGl0fHNob3J0Y3V0PS98c2hvdyBsYXN0IGVkaXQ+Pic7XG5cdFx0Y29uc3QgdGhhbmsgPSAnaWYoZGlmZil7PDx0aGFua3xzZW5kIHRoYW5rcz4+fSc7XG5cdFx0Y29uc3QganNIaXN0b3J5ID0gJzw8bGFzdENvbnRyaWJ8bGFzdCBzZXQgb2YgZWRpdHM+Pjw8c2luY2VNZXxjaGFuZ2VzIHNpbmNlIG1pbmU+Pic7XG5cdFx0Y29uc3QgbGlua3NoZXJlID0gJzw8d2hhdExpbmtzSGVyZXxzaG9ydGN1dD1sfHdoYXQgbGlua3MgaGVyZT4+Jztcblx0XHRjb25zdCByZWxhdGVkID0gJzw8cmVsYXRlZENoYW5nZXN8c2hvcnRjdXQ9cnxyZWxhdGVkIGNoYW5nZXM+Pic7XG5cdFx0Y29uc3Qgc2VhcmNoID0gJzxtZW51cm93Pjw8c2VhcmNofHNob3J0Y3V0PXM+PjwvbWVudXJvdz4nO1xuXHRcdGNvbnN0IHdhdGNoID0gJzxtZW51cm93Pjw8dW53YXRjaHx1bndhdGNoU2hvcnQ+Pnw8PHdhdGNofHNob3J0Y3V0PXd8d2F0Y2hUaGluZ3k+PjwvbWVudXJvdz4nO1xuXHRcdGNvbnN0IHByb3RlY3QgPSAnPG1lbnVyb3c+PDx1bnByb3RlY3R8dW5wcm90ZWN0U2hvcnQ+Pnw8PHByb3RlY3R8c2hvcnRjdXQ9cD4+fDw8cHJvdGVjdGxvZ3xsb2c+PjwvbWVudXJvdz4nO1xuXHRcdGNvbnN0IGRlbCA9ICc8bWVudXJvdz48PHVuZGVsZXRlfHVuZGVsZXRlU2hvcnQ+Pnw8PGRlbGV0ZXxzaG9ydGN1dD1kPj58PDxkZWxldGVsb2d8bG9nPj48L21lbnVyb3c+Jztcblx0XHRjb25zdCBtb3ZlID0gJzw8bW92ZXxzaG9ydGN1dD1tfG1vdmUgcGFnZT4+Jztcblx0XHRjb25zdCBudWxsUHVyZ2UgPSAnPG1lbnVyb3c+PDxudWxsRWRpdHxzaG9ydGN1dD1ufG51bGwgZWRpdD4+fDw8cHVyZ2V8c2hvcnRjdXQ9UD4+PC9tZW51cm93Pic7XG5cdFx0Y29uc3Qgdmlld09wdGlvbnMgPSAnPG1lbnVyb3c+PDx2aWV3fHNob3J0Y3V0PXY+Pnw8PHJlbmRlcnxzaG9ydGN1dD1TPj58PDxyYXc+PjwvbWVudXJvdz4nO1xuXHRcdGNvbnN0IGVkaXRSb3cgPVxuXHRcdFx0J2lmKG9sZGlkKXsnICtcblx0XHRcdCc8bWVudXJvdz48PGVkaXR8c2hvcnRjdXQ9ZT4+fDw8ZWRpdE9sZHxzaG9ydGN1dD1lfHRoaXMmbmJzcDtyZXZpc2lvbj4+PC9tZW51cm93PicgK1xuXHRcdFx0JzxtZW51cm93Pjw8cmV2ZXJ0fHNob3J0Y3V0PXY+Pnw8PHVuZG8+PjwvbWVudXJvdz4nICtcblx0XHRcdCd9ZWxzZXs8PGVkaXR8c2hvcnRjdXQ9ZT4+fSc7XG5cdFx0Y29uc3QgbWFya1BhdHJvbGxlZCA9ICdpZihyY2lkKXs8PG1hcmtwYXRyb2xsZWR8bWFyayBwYXRyb2xsZWQ+Pn0nO1xuXHRcdGNvbnN0IG5ld1RvcGljID0gJ2lmKHRhbGspezw8bmV3fHNob3J0Y3V0PSt8bmV3IHRvcGljPj59Jztcblx0XHRjb25zdCBwcm90ZWN0RGVsZXRlID0gYGlmKGFkbWluKXske3Byb3RlY3R9JHtkZWx9fWA7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwQWN0aW9uc01lbnUnKSkge1xuXHRcdFx0cy5wdXNoKGA8PG1haW5saW5rPj4qJHtkcm9wZGl2fSR7bWVudVRpdGxlKCdhY3Rpb25zJyl9YCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHMucHVzaChgJHtkcm9wZGl2fTw8bWFpbmxpbms+PmApO1xuXHRcdH1cblx0XHRzLnB1c2goJzxtZW51PicsIGVkaXRSb3cgKyBtYXJrUGF0cm9sbGVkICsgbmV3VG9waWMgKyBoaXN0ICsgbGFzdGVkaXQgKyB0aGFuayk7XG5cdFx0aWYgKCFzaG9ydGVyKSB7XG5cdFx0XHRzLnB1c2goanNIaXN0b3J5KTtcblx0XHR9XG5cdFx0cy5wdXNoKG1vdmUgKyBsaW5rc2hlcmUgKyByZWxhdGVkKTtcblx0XHRpZiAoIXNob3J0ZXIpIHtcblx0XHRcdHMucHVzaChudWxsUHVyZ2UgKyBzZWFyY2gpO1xuXHRcdH1cblx0XHRpZiAoIXNob3J0ZXIpIHtcblx0XHRcdHMucHVzaCh2aWV3T3B0aW9ucyk7XG5cdFx0fVxuXHRcdHMucHVzaChcblx0XHRcdGA8aHI+JHt3YXRjaH0ke3Byb3RlY3REZWxldGV9YCxcblx0XHRcdCc8aHI+JyArXG5cdFx0XHRcdCdpZih0YWxrKXs8PGFydGljbGV8c2hvcnRjdXQ9YXx2aWV3IGFydGljbGU+Pjw8ZWRpdEFydGljbGV8ZWRpdCBhcnRpY2xlPj59JyArXG5cdFx0XHRcdCdlbHNlezw8dGFsa3xzaG9ydGN1dD10fHRhbGsgcGFnZT4+PDxlZGl0VGFsa3xlZGl0IHRhbGs+PicgK1xuXHRcdFx0XHRgPDxuZXdUYWxrfHNob3J0Y3V0PSt8bmV3IHRvcGljPj59PC9tZW51PiR7ZW5kZGl2fWBcblx0XHQpO1xuXHRcdC8vIHVzZXIgbWVudSBzdGFydHMgaGVyZVxuXHRcdGNvbnN0IGVtYWlsID0gJzw8ZW1haWx8c2hvcnRjdXQ9RXxlbWFpbCB1c2VyPj4nO1xuXHRcdGNvbnN0IGNvbnRyaWJzID1cblx0XHRcdCdpZih3aWtpbWVkaWEpezxtZW51cm93Pn08PGNvbnRyaWJzfHNob3J0Y3V0PWN8Y29udHJpYnV0aW9ucz4+aWYod2lraW1lZGlhKXs8L21lbnVyb3c+fScgK1xuXHRcdFx0J2lmKGFkbWluKXs8bWVudXJvdz48PGRlbGV0ZWRDb250cmlicz4+PC9tZW51cm93Pn0nO1xuXHRcdHMucHVzaChcblx0XHRcdGBpZih1c2VyKXsqJHtkcm9wZGl2fSR7bWVudVRpdGxlKCd1c2VyJyl9YCxcblx0XHRcdCc8bWVudT4nLFxuXHRcdFx0JzxtZW51cm93Pjw8dXNlclBhZ2V8c2hvcnRjdXQ9dXx1c2VyJm5ic3A7cGFnZT4+fDw8dXNlclNwYWNlfHNwYWNlPj48L21lbnVyb3c+Jyxcblx0XHRcdCc8PHVzZXJUYWxrfHNob3J0Y3V0PXR8dXNlciB0YWxrPj48PGVkaXRVc2VyVGFsa3xlZGl0IHVzZXIgdGFsaz4+JyArXG5cdFx0XHRcdCc8PG5ld1VzZXJUYWxrfHNob3J0Y3V0PSt8bGVhdmUgY29tbWVudD4+J1xuXHRcdCk7XG5cdFx0aWYgKHNob3J0ZXIpIHtcblx0XHRcdHMucHVzaChgaWYoaXB1c2VyKXt9ZWxzZXske2VtYWlsfX1gKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0cy5wdXNoKGBpZihpcHVzZXIpezw8YXJpbj4+fWVsc2V7JHtlbWFpbH19YCk7XG5cdFx0fVxuXHRcdHMucHVzaChcblx0XHRcdGA8aHI+JHtjb250cmlic308PHVzZXJsb2d8c2hvcnRjdXQ9THx1c2VyIGxvZz4+YCxcblx0XHRcdCdpZih3aWtpbWVkaWEpezw8Y291bnR8c2hvcnRjdXQ9I3xlZGl0IGNvdW50ZXI+Pn0nLFxuXHRcdFx0J2lmKGFkbWluKXs8bWVudXJvdz48PHVuYmxvY2t8dW5ibG9ja1Nob3J0Pj58PDxibG9ja3xzaG9ydGN1dD1ifGJsb2NrIHVzZXI+PjwvbWVudXJvdz59Jyxcblx0XHRcdCc8PGJsb2NrbG9nfHNob3J0Y3V0PUJ8YmxvY2sgbG9nPj4nLFxuXHRcdFx0YDwvbWVudT4ke2VuZGRpdn19YFxuXHRcdCk7XG5cdFx0Ly8gcG9wdXBzIG1lbnUgc3RhcnRzIGhlcmVcblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBTZXR1cE1lbnUnKSAmJiAheC5uYXZwb3AuaGFzUG9wdXBNZW51IC8qIEZJWE1FOiBoYWNrICovKSB7XG5cdFx0XHR4Lm5hdnBvcC5oYXNQb3B1cE1lbnUgPSB0cnVlO1xuXHRcdFx0cy5wdXNoKFxuXHRcdFx0XHRgKiR7ZHJvcGRpdn0ke21lbnVUaXRsZSgncG9wdXBzTWVudScpfTxtZW51PmAsXG5cdFx0XHRcdCc8PHRvZ2dsZVByZXZpZXdzfHRvZ2dsZSBwcmV2aWV3cz4+Jyxcblx0XHRcdFx0Jzw8cHVyZ2VQb3B1cHN8cmVzZXQ+PicsXG5cdFx0XHRcdCc8PGRpc2FibGVQb3B1cHN8ZGlzYWJsZT4+Jyxcblx0XHRcdFx0YDwvbWVudT4ke2VuZGRpdn1gXG5cdFx0XHQpO1xuXHRcdH1cblx0XHRyZXR1cm4gbmF2bGlua1N0cmluZ1RvSFRNTChzLmpvaW4oJycpLCB4LmFydGljbGUsIHgucGFyYW1zKTtcblx0fTtcblx0Y29uc3QgbWVudVRpdGxlID0gKHMpID0+IHtcblx0XHRyZXR1cm4gYDxhIGhyZWY9XCIjXCIgbm9Qb3B1cD0xPiR7cG9wdXBTdHJpbmcocyl9PC9hPmA7XG5cdH07XG5cdHBnLnN0cnVjdHVyZXMubWVudXMucG9wdXBSZWRpclRpdGxlID0gcGcuc3RydWN0dXJlcy5tZW51cy5wb3B1cFRpdGxlO1xuXHRwZy5zdHJ1Y3R1cmVzLm1lbnVzLnBvcHVwUmVkaXJUb3BMaW5rcyA9IHBnLnN0cnVjdHVyZXMubWVudXMucG9wdXBUb3BMaW5rcztcblx0Y29weVN0cnVjdHVyZSgnbWVudXMnLCAnc2hvcnRtZW51cycpO1xuXHRwZy5zdHJ1Y3R1cmVzLnNob3J0bWVudXMucG9wdXBUb3BMaW5rcyA9ICh4KSA9PiB7XG5cdFx0cmV0dXJuIHBnLnN0cnVjdHVyZXMubWVudXMucG9wdXBUb3BMaW5rcyh4LCB0cnVlKTtcblx0fTtcblx0cGcuc3RydWN0dXJlcy5zaG9ydG1lbnVzLnBvcHVwUmVkaXJUb3BMaW5rcyA9IHBnLnN0cnVjdHVyZXMuc2hvcnRtZW51cy5wb3B1cFRvcExpbmtzO1xuXHRwZy5zdHJ1Y3R1cmVzLmxpdGUgPSB7fTtcblx0cGcuc3RydWN0dXJlcy5saXRlLnBvcHVwTGF5b3V0ID0gKCkgPT4ge1xuXHRcdHJldHVybiBbJ3BvcHVwVGl0bGUnLCAncG9wdXBQcmV2aWV3J107XG5cdH07XG5cdHBnLnN0cnVjdHVyZXMubGl0ZS5wb3B1cFRpdGxlID0gKHgpID0+IHtcblx0XHRsb2coYCR7eC5hcnRpY2xlfTogc3RydWN0dXJlcy5saXRlLnBvcHVwVGl0bGVgKTtcblx0XHQvLyByZXR1cm4gbmF2bGlua1N0cmluZ1RvSFRNTCgnPGI+PDxtYWlubGluaz4+PC9iPicseC5hcnRpY2xlLHgucGFyYW1zKTtcblx0XHRyZXR1cm4gYDxkaXY+PHNwYW4gY2xhc3M9XCJwb3B1cF9tYWlubGlua1wiPjxiPiR7eC5hcnRpY2xlLnRvU3RyaW5nKCl9PC9iPjwvc3Bhbj48L2Rpdj5gO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBzdHJ1Y3R1cmVzLmpzXG5cdC8vIFNUQVJURklMRTogYXV0b2VkaXQuanNcblx0Y29uc3Qgc3Vic3RpdHV0ZSA9IChkYXRhLCBjbWRCb2R5KSA9PiB7XG5cdFx0Ly8gbXcubm90aWZ5KGBzdWJcXG5mcm9tOiAke2NtZEJvZHkuZnJvbX1cXG50bzogJHtjbWRCb2R5LnRvfVxcbmZsYWdzOiAke2NtZEJvZHkuZmxhZ3N9YCwge3RhZzogJ3BvcHVwcycsIHR5cGU6ICd3YXJuJ30pO1xuXHRcdGNvbnN0IGZyb21SZSA9IG5ldyBSZWdFeHAoY21kQm9keS5mcm9tLCBjbWRCb2R5LmZsYWdzKTtcblx0XHRyZXR1cm4gZGF0YS5yZXBsYWNlKGZyb21SZSwgY21kQm9keS50byk7XG5cdH07XG5cdGNvbnN0IGV4ZWNDbWRzID0gKGRhdGEsIGNtZExpc3QpID0+IHtcblx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgY21kTGlzdCkge1xuXHRcdFx0ZGF0YSA9IGVsZW1lbnQuYWN0aW9uKGRhdGEsIGVsZW1lbnQpO1xuXHRcdH1cblx0XHRyZXR1cm4gZGF0YTtcblx0fTtcblx0Y29uc3QgcGFyc2VDbWQgPSBmdW5jdGlvbiBwYXJzZUNtZChzdHIpIHtcblx0XHQvLyByZXR1cm5zIGEgbGlzdCBvZiBjb21tYW5kc1xuXHRcdGlmIChzdHIubGVuZ3RoID09PSAwKSB7XG5cdFx0XHRyZXR1cm4gW107XG5cdFx0fVxuXHRcdGxldCBwID0gZmFsc2U7XG5cdFx0c3dpdGNoIChzdHIuY2hhckF0KDApKSB7XG5cdFx0XHRjYXNlICdzJzpcblx0XHRcdFx0cCA9IHBhcnNlU3Vic3RpdHV0ZShzdHIpO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0aWYgKHApIHtcblx0XHRcdHJldHVybiBbcCwgcGFyc2VDbWQocC5yZW1haW5kZXIpXTtcblx0XHR9XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9O1xuXHQvLyBGSVhNRTogT25seSB1c2VkIG9uY2UgaGVyZSwgY29uZnVzaW5nIHdpdGggbmF0aXZlIChhbmQgbW9yZSB3aWRlbHktdXNlZCkgdW5lc2NhcGUsIHNob3VsZCBwcm9iYWJseSBiZSByZXBsYWNlZFxuXHQvLyBUaGVuIGFnYWluLCB1bmVzY2FwZSBpcyBzZW1pLXNvZnQtZGVwcmVjYXRlZCwgc28gd2Ugc2hvdWxkIGxvb2sgaW50byByZXBsYWNpbmcgdGhhdCB0b29cblx0Y29uc3QgdW5Fc2NhcGUgPSAoc3RyLCBzZXApID0+IHtcblx0XHRyZXR1cm4gc3RyXG5cdFx0XHQuc3BsaXQoJ1xcXFxcXFxcJylcblx0XHRcdC5qb2luKCdcXFxcJylcblx0XHRcdC5zcGxpdChgXFxcXCR7c2VwfWApXG5cdFx0XHQuam9pbihzZXApXG5cdFx0XHQuc3BsaXQoU3RyaW5nLnJhd2BcXG5gKVxuXHRcdFx0LmpvaW4oJ1xcbicpO1xuXHR9O1xuXHRjb25zdCBwYXJzZVN1YnN0aXR1dGUgPSAoc3RyKSA9PiB7XG5cdFx0Ly8gdGFrZXMgYSBzdHJpbmcgbGlrZSBzL2EvYi9mbGFncztvdGhlcmNtZHMgYW5kIHBhcnNlcyBpdFxuXHRcdGxldCBmcm9tO1xuXHRcdGxldCB0bztcblx0XHRsZXQgZmxhZ3M7XG5cdFx0bGV0IHRtcDtcblx0XHRpZiAoc3RyLmxlbmd0aCA8IDQpIHtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0Y29uc3Qgc2VwID0gc3RyLmNoYXJBdCgxKTtcblx0XHRzdHIgPSBzdHIuc2xpY2UoMik7XG5cdFx0dG1wID0gc2tpcE92ZXIoc3RyLCBzZXApO1xuXHRcdGlmICh0bXApIHtcblx0XHRcdGZyb20gPSB0bXAuc2VnbWVudDtcblx0XHRcdHN0ciA9IHRtcC5yZW1haW5kZXI7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0dG1wID0gc2tpcE92ZXIoc3RyLCBzZXApO1xuXHRcdGlmICh0bXApIHtcblx0XHRcdHRvID0gdG1wLnNlZ21lbnQ7XG5cdFx0XHRzdHIgPSB0bXAucmVtYWluZGVyO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHRcdGZsYWdzID0gJyc7XG5cdFx0aWYgKHN0ci5sZW5ndGggPiAwKSB7XG5cdFx0XHR0bXAgPSBza2lwT3ZlcihzdHIsICc7JykgfHwgc2tpcFRvRW5kKHN0ciwgJzsnKTtcblx0XHRcdGlmICh0bXApIHtcblx0XHRcdFx0ZmxhZ3MgPSB0bXAuc2VnbWVudDtcblx0XHRcdFx0c3RyID0gdG1wLnJlbWFpbmRlcjtcblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIHtcblx0XHRcdGFjdGlvbjogc3Vic3RpdHV0ZSxcblx0XHRcdGZyb20sXG5cdFx0XHR0byxcblx0XHRcdGZsYWdzLFxuXHRcdFx0cmVtYWluZGVyOiBzdHIsXG5cdFx0fTtcblx0fTtcblx0Y29uc3Qgc2tpcE92ZXIgPSAoc3RyLCBzZXApID0+IHtcblx0XHRjb25zdCBlbmRTZWdtZW50ID0gZmluZE5leHQoc3RyLCBzZXApO1xuXHRcdGlmIChlbmRTZWdtZW50IDwgMCkge1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHRjb25zdCBzZWdtZW50ID0gdW5Fc2NhcGUoc3RyLnNsaWNlKDAsIE1hdGgubWF4KDAsIGVuZFNlZ21lbnQpKSwgc2VwKTtcblx0XHRyZXR1cm4ge1xuXHRcdFx0c2VnbWVudCxcblx0XHRcdHJlbWFpbmRlcjogc3RyLnNsaWNlKE1hdGgubWF4KDAsIGVuZFNlZ21lbnQgKyAxKSksXG5cdFx0fTtcblx0fTtcblx0Y29uc3Qgc2tpcFRvRW5kID0gKHN0ciwgX3NlcCkgPT4ge1xuXHRcdHJldHVybiB7XG5cdFx0XHRzZWdtZW50OiBzdHIsXG5cdFx0XHRyZW1haW5kZXI6ICcnLFxuXHRcdH07XG5cdH07XG5cdGNvbnN0IGZpbmROZXh0ID0gKHN0ciwgY2gpID0+IHtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHN0ci5sZW5ndGg7ICsraSkge1xuXHRcdFx0aWYgKHN0ci5jaGFyQXQoaSkgPT09ICdcXFxcJykge1xuXHRcdFx0XHRpICs9IDI7XG5cdFx0XHR9XG5cdFx0XHRpZiAoc3RyLmNoYXJBdChpKSA9PT0gY2gpIHtcblx0XHRcdFx0cmV0dXJuIGk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiAtMTtcblx0fTtcblx0Y29uc3Qgc2V0Q2hlY2tib3ggPSAocGFyYW0sIGJveCkgPT4ge1xuXHRcdGNvbnN0IHZhbCA9IG13LnV0aWwuZ2V0UGFyYW1WYWx1ZShwYXJhbSk7XG5cdFx0aWYgKHZhbCkge1xuXHRcdFx0c3dpdGNoICh2YWwpIHtcblx0XHRcdFx0Y2FzZSAnMSc6XG5cdFx0XHRcdGNhc2UgJ3llcyc6XG5cdFx0XHRcdGNhc2UgJ3RydWUnOlxuXHRcdFx0XHRcdGJveC5jaGVja2VkID0gdHJ1ZTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnMCc6XG5cdFx0XHRcdGNhc2UgJ25vJzpcblx0XHRcdFx0Y2FzZSAnZmFsc2UnOlxuXHRcdFx0XHRcdGJveC5jaGVja2VkID0gZmFsc2U7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBhdXRvRWRpdCA9IGZ1bmN0aW9uIGF1dG9FZGl0KCkge1xuXHRcdHNldHVwUG9wdXBzKCgpID0+IHtcblx0XHRcdGlmIChtdy51dGlsLmdldFBhcmFtVmFsdWUoJ2F1dG9pbXBsJykgIT09IHBvcHVwU3RyaW5nKCdhdXRvZWRpdF92ZXJzaW9uJykpIHtcblx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgnYXV0b3dhdGNobGlzdCcpICYmIG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgnYWN0b2tlbicpID09PSBhdXRvQ2xpY2tUb2tlbigpKSB7XG5cdFx0XHRcdHBnLmZuLm1vZGlmeVdhdGNobGlzdChtdy51dGlsLmdldFBhcmFtVmFsdWUoJ3RpdGxlJyksIG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgnYWN0aW9uJykpO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCFkb2N1bWVudC5lZGl0Zm9ybSkge1xuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHR9XG5cdFx0XHRpZiAoYXV0b0VkaXQuYWxyZWFkeVJhbikge1xuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHR9XG5cdFx0XHRhdXRvRWRpdC5hbHJlYWR5UmFuID0gdHJ1ZTtcblx0XHRcdGNvbnN0IGNtZFN0cmluZyA9IG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgnYXV0b2VkaXQnKTtcblx0XHRcdGlmIChjbWRTdHJpbmcpIHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRjb25zdCBlZGl0Ym94ID0gZG9jdW1lbnQuZWRpdGZvcm0ud3BUZXh0Ym94MTtcblx0XHRcdFx0XHRjb25zdCBjbWRMaXN0ID0gcGFyc2VDbWQoY21kU3RyaW5nKTtcblx0XHRcdFx0XHRjb25zdCBpbnB1dCA9IGVkaXRib3gudmFsdWU7XG5cdFx0XHRcdFx0Y29uc3Qgb3V0cHV0ID0gZXhlY0NtZHMoaW5wdXQsIGNtZExpc3QpO1xuXHRcdFx0XHRcdGVkaXRib3gudmFsdWUgPSBvdXRwdXQ7XG5cdFx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0c2V0Q2hlY2tib3goJ2F1dG9taW5vcicsIGRvY3VtZW50LmVkaXRmb3JtLndwTWlub3JlZGl0KTtcblx0XHRcdHNldENoZWNrYm94KCdhdXRvd2F0Y2gnLCBkb2N1bWVudC5lZGl0Zm9ybS53cFdhdGNodGhpcyk7XG5cdFx0XHRjb25zdCBydmlkID0gbXcudXRpbC5nZXRQYXJhbVZhbHVlKCdhdXRvcnYnKTtcblx0XHRcdGlmIChydmlkKSB7XG5cdFx0XHRcdGNvbnN0IHVybCA9IGAke3BnLndpa2kuYXBpd2lraWJhc2V9P2FjdGlvbj1xdWVyeSZmb3JtYXQ9anNvbiZmb3JtYXR2ZXJzaW9uPTImcHJvcD1yZXZpc2lvbnMmcmV2aWRzPSR7cnZpZH1gO1xuXHRcdFx0XHRzdGFydERvd25sb2FkKHVybCwgbnVsbCwgYXV0b0VkaXQyKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGF1dG9FZGl0MigpO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBhdXRvRWRpdDIgPSAoZCkgPT4ge1xuXHRcdGxldCBzdW1tYXJ5ID0gbXcudXRpbC5nZXRQYXJhbVZhbHVlKCdhdXRvc3VtbWFyeScpO1xuXHRcdGxldCBzdW1tYXJ5cHJvbXB0ID0gbXcudXRpbC5nZXRQYXJhbVZhbHVlKCdhdXRvc3VtbWFyeXByb21wdCcpO1xuXHRcdGxldCBzdW1tYXJ5bm90aWNlID0gJyc7XG5cdFx0aWYgKGQgJiYgZC5kYXRhICYmIG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgnYXV0b3J2JykpIHtcblx0XHRcdGNvbnN0IHMgPSBnZXRSdlN1bW1hcnkoc3VtbWFyeSwgZC5kYXRhKTtcblx0XHRcdGlmIChzID09PSBmYWxzZSkge1xuXHRcdFx0XHRzdW1tYXJ5cHJvbXB0ID0gdHJ1ZTtcblx0XHRcdFx0c3VtbWFyeW5vdGljZSA9IHBvcHVwU3RyaW5nKCdGYWlsZWQgdG8gZ2V0IHJldmlzaW9uIGluZm9ybWF0aW9uLCBwbGVhc2UgZWRpdCBtYW51YWxseS5cXG5cXG4nKTtcblx0XHRcdFx0c3VtbWFyeSA9IHNpbXBsZVByaW50ZihzdW1tYXJ5LCBbbXcudXRpbC5nZXRQYXJhbVZhbHVlKCdhdXRvcnYnKSwgJyh1bmtub3duKScsICcodW5rbm93biknXSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRzdW1tYXJ5ID0gcztcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYgKHN1bW1hcnlwcm9tcHQpIHtcblx0XHRcdGNvbnN0IHR4dCA9IHN1bW1hcnlub3RpY2UgKyBwb3B1cFN0cmluZygnRW50ZXIgYSBub24tZW1wdHkgZWRpdCBzdW1tYXJ5IG9yIHByZXNzIGNhbmNlbCB0byBhYm9ydCcpO1xuXHRcdFx0Y29uc3QgcmVzcG9uc2UgPSBwcm9tcHQodHh0LCBzdW1tYXJ5KTtcblx0XHRcdGlmIChyZXNwb25zZSkge1xuXHRcdFx0XHRzdW1tYXJ5ID0gcmVzcG9uc2U7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmIChzdW1tYXJ5KSB7XG5cdFx0XHRkb2N1bWVudC5lZGl0Zm9ybS53cFN1bW1hcnkudmFsdWUgPSBzdW1tYXJ5O1xuXHRcdH1cblx0XHQvLyBBdHRlbXB0IHRvIGF2b2lkIHBvc3NpYmxlIHByZW1hdHVyZSBjbGlja2luZyBvZiB0aGUgc2F2ZSBidXR0b25cblx0XHQvLyAobWF5YmUgZGVsYXlzIGluIHVwZGF0ZXMgdG8gdGhlIERPTSBhcmUgdG8gYmxhbWU/PyBvciBhIHJlZCBoZXJyaW5nKVxuXHRcdHNldFRpbWVvdXQoYXV0b0VkaXQzLCAxMDApO1xuXHR9O1xuXHRjb25zdCBhdXRvQ2xpY2tUb2tlbiA9ICgpID0+IHtcblx0XHRyZXR1cm4gbXcudXNlci5zZXNzaW9uSWQoKTtcblx0fTtcblx0Y29uc3QgYXV0b0VkaXQzID0gKCkgPT4ge1xuXHRcdGlmIChtdy51dGlsLmdldFBhcmFtVmFsdWUoJ2FjdG9rZW4nKSAhPT0gYXV0b0NsaWNrVG9rZW4oKSkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCBidG4gPSBtdy51dGlsLmdldFBhcmFtVmFsdWUoJ2F1dG9jbGljaycpO1xuXHRcdGlmIChidG4pIHtcblx0XHRcdGlmIChkb2N1bWVudC5lZGl0Zm9ybSAmJiBkb2N1bWVudC5lZGl0Zm9ybVtidG5dKSB7XG5cdFx0XHRcdGNvbnN0IGJ1dHRvbiA9IGRvY3VtZW50LmVkaXRmb3JtW2J0bl07XG5cdFx0XHRcdGNvbnN0IG1zZyA9IHRwcmludGYoXG5cdFx0XHRcdFx0J1RoZSAlcyBidXR0b24gaGFzIGJlZW4gYXV0b21hdGljYWxseSBjbGlja2VkLiBQbGVhc2Ugd2FpdCBmb3IgdGhlIG5leHQgcGFnZSB0byBsb2FkLicsXG5cdFx0XHRcdFx0W2J1dHRvbi52YWx1ZV1cblx0XHRcdFx0KTtcblx0XHRcdFx0YmFubmVyTWVzc2FnZShtc2cpO1xuXHRcdFx0XHRkb2N1bWVudC50aXRsZSA9IGAoJHtkb2N1bWVudC50aXRsZX0pYDtcblx0XHRcdFx0YnV0dG9uLmNsaWNrKCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR2b2lkIG13Lm5vdGlmeShcblx0XHRcdFx0XHR0cHJpbnRmKCdDb3VsZCBub3QgZmluZCBidXR0b24gJXMuIFBsZWFzZSBjaGVjayB0aGUgc2V0dGluZ3MgaW4geW91ciBqYXZhc2NyaXB0IGZpbGUuJywgW2J0bl0pLFxuXHRcdFx0XHRcdHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnZXJyb3InfVxuXHRcdFx0XHQpO1xuXHRcdFx0fVxuXHRcdH1cblx0fTtcblx0Y29uc3QgYmFubmVyTWVzc2FnZSA9IChzKSA9PiB7XG5cdFx0Y29uc3QgaGVhZGluZ3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdoMScpO1xuXHRcdGlmIChoZWFkaW5ncykge1xuXHRcdFx0Y29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0XHRkaXYuaW5uZXJIVE1MID0gYDxmb250IHNpemU9KzE+PGI+JHtwZy5lc2NhcGVRdW90ZXNIVE1MKHMpfTwvYj48L2ZvbnQ+YDtcblx0XHRcdGhlYWRpbmdzWzBdLnBhcmVudE5vZGUuaW5zZXJ0QmVmb3JlKGRpdiwgaGVhZGluZ3NbMF0pO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgZ2V0UnZTdW1tYXJ5ID0gKHRlbXBsYXRlLCBqc29uKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IG8gPSBnZXRKc09iaihqc29uKTtcblx0XHRcdGNvbnN0IFtlZGl0XSA9IGFueUNoaWxkKG8ucXVlcnkucGFnZXMpLnJldmlzaW9ucztcblx0XHRcdGNvbnN0IHRpbWVzdGFtcCA9IGVkaXQudGltZXN0YW1wXG5cdFx0XHRcdC5zcGxpdCgvW0EtWl0vZylcblx0XHRcdFx0LmpvaW4oJyAnKVxuXHRcdFx0XHQucmVwbGFjZSgvXiAqfCAqJC9nLCAnJyk7XG5cdFx0XHRyZXR1cm4gc2ltcGxlUHJpbnRmKHRlbXBsYXRlLCBbZWRpdC5yZXZpZCwgdGltZXN0YW1wLCBlZGl0LnVzZXJoaWRkZW4gPyAnKGhpZGRlbiknIDogZWRpdC51c2VyXSk7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHR9O1xuXHQvLyBFTkRGSUxFOiBhdXRvZWRpdC5qc1xuXHQvLyBTVEFSVEZJTEU6IGRvd25sb2FkZXIuanNcblx0LyoqXG5cdCAqIEBmaWxlb3ZlcnZpZXdcblx0ICoge0Bzb3VyY2UgRG93bmxvYWRlcn0sIGEgeG1saHR0cHJlcXVlc3Qgd3JhcHBlciwgYW5kIGhlbHBlciBmdW5jdGlvbnMuXG5cdCAqL1xuXHQvKipcblx0ICogQ3JlYXRlcyBhIG5ldyBEb3dubG9hZGVyXG5cdCAqXG5cdCAqIEBjb25zdHJ1Y3RvclxuXHQgKiBAY2xhc3MgVGhlIERvd25sb2FkZXIgY2xhc3MuIENyZWF0ZSBhIG5ldyBpbnN0YW5jZSBvZiB0aGlzIGNsYXNzIHRvIGRvd25sb2FkIHN0dWZmLlxuXHQgKiBAcGFyYW0ge3N0cmluZ30gdXJsIFRoZSB1cmwgdG8gZG93bmxvYWQuIFRoaXMgY2FuIGJlIG9taXR0ZWQgYW5kIHN1cHBsaWVkIGxhdGVyLlxuXHQgKi9cblx0Y2xhc3MgRG93bmxvYWRlciB7XG5cdFx0Y29uc3RydWN0b3IodXJsKSB7XG5cdFx0XHRpZiAodHlwZW9mIFhNTEh0dHBSZXF1ZXN0ICE9PSAndW5kZWZpbmVkJykge1xuXHRcdFx0XHR0aGlzLmh0dHAgPSBuZXcgWE1MSHR0cFJlcXVlc3QoKTtcblx0XHRcdH1cblx0XHRcdC8qKlxuXHRcdFx0ICogVGhlIHVybCB0byBkb3dubG9hZFxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIFN0cmluZ1xuXHRcdFx0ICovXG5cdFx0XHR0aGlzLnVybCA9IHVybDtcblx0XHRcdC8qKlxuXHRcdFx0ICogQSB1bml2ZXJzYWxseSB1bmlxdWUgSUQgbnVtYmVyXG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgaW50ZWdlclxuXHRcdFx0ICovXG5cdFx0XHR0aGlzLmlkID0gbnVsbDtcblx0XHRcdC8qKlxuXHRcdFx0ICogTW9kaWZpY2F0aW9uIGRhdGUsIHRvIGJlIGN1bGxlZCBmcm9tIHRoZSBpbmNvbWluZyBoZWFkZXJzXG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgRGF0ZVxuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy5sYXN0TW9kaWZpZWQgPSBudWxsO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBXaGF0IHRvIGRvIHdoZW4gdGhlIGRvd25sb2FkIGNvbXBsZXRlcyBzdWNjZXNzZnVsbHlcblx0XHRcdCAqXG5cdFx0XHQgKiBAdHlwZSBGdW5jdGlvblxuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy5jYWxsYmFja0Z1bmN0aW9uID0gbnVsbDtcblx0XHRcdC8qKlxuXHRcdFx0ICogV2hhdCB0byBkbyBvbiBmYWlsdXJlXG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgRnVuY3Rpb25cblx0XHRcdCAqIEBwcml2YXRlXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMub25GYWlsdXJlID0gbnVsbDtcblx0XHRcdC8qKlxuXHRcdFx0ICogRmxhZyBzZXQgb24gPGNvZGU+YWJvcnQ8L2NvZGU+XG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgYm9vbGVhblxuXHRcdFx0ICovXG5cdFx0XHR0aGlzLmFib3J0ZWQgPSBmYWxzZTtcblx0XHRcdC8qKlxuXHRcdFx0ICogSFRUUCBtZXRob2QuIFNlZSBodHRwczovL3d3dy53My5vcmcvUHJvdG9jb2xzL3JmYzI2MTYvcmZjMjYxNi1zZWM5Lmh0bWwgZm9yXG5cdFx0XHQgKiBwb3NzaWJpbGl0aWVzLlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIFN0cmluZ1xuXHRcdFx0ICovXG5cdFx0XHR0aGlzLm1ldGhvZCA9ICdHRVQnO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBBc3luYyBmbGFnLlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIGJvb2xlYW5cblx0XHRcdCAqL1xuXHRcdFx0dGhpcy5hc3luYyA9IHRydWU7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFN1Ym1pdHMgdGhlIGh0dHAgcmVxdWVzdC5cblx0XHQgKlxuXHRcdCAqIEBwYXJhbSB7Kn0geFxuXHRcdCAqL1xuXHRcdHNlbmQoeCkge1xuXHRcdFx0aWYgKCF0aGlzLmh0dHApIHtcblx0XHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gdGhpcy5odHRwLnNlbmQoeCk7XG5cdFx0fVxuXHRcdC8qIEFib3J0cyB0aGUgZG93bmxvYWQsIHNldHRpbmcgdGhlIDxjb2RlPmFib3J0ZWQ8L2NvZGU+IGZpZWxkIHRvIHRydWUuICovXG5cdFx0YWJvcnQoKSB7XG5cdFx0XHRpZiAoIXRoaXMuaHR0cCkge1xuXHRcdFx0XHRyZXR1cm4gbnVsbDtcblx0XHRcdH1cblx0XHRcdHRoaXMuYWJvcnRlZCA9IHRydWU7XG5cdFx0XHRyZXR1cm4gdGhpcy5odHRwLmFib3J0KCk7XG5cdFx0fVxuXHRcdC8qKiBSZXR1cm5zIHRoZSBkb3dubG9hZGVkIGRhdGEuICovXG5cdFx0Z2V0RGF0YSgpIHtcblx0XHRcdGlmICghdGhpcy5odHRwKSB7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXMuaHR0cC5yZXNwb25zZVRleHQ7XG5cdFx0fVxuXHRcdC8qKiBQcmVwYXJlcyB0aGUgZG93bmxvYWQuICovXG5cdFx0c2V0VGFyZ2V0KCkge1xuXHRcdFx0aWYgKCF0aGlzLmh0dHApIHtcblx0XHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmh0dHAub3Blbih0aGlzLm1ldGhvZCwgdGhpcy51cmwsIHRoaXMuYXN5bmMpO1xuXHRcdFx0dGhpcy5odHRwLnNldFJlcXVlc3RIZWFkZXIoJ0FwaS1Vc2VyLUFnZW50JywgcGcuYXBpLnVzZXJBZ2VudCk7XG5cdFx0fVxuXHRcdC8qKiBHZXRzIHRoZSBzdGF0ZSBvZiB0aGUgZG93bmxvYWQuICovXG5cdFx0Z2V0UmVhZHlTdGF0ZSgpIHtcblx0XHRcdGlmICghdGhpcy5odHRwKSB7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXMuaHR0cC5yZWFkeVN0YXRlO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBTdGFydHMgdGhlIGRvd25sb2FkLlxuXHRcdCAqIE5vdGUgdGhhdCBzZXRUYXJnZXQge0Bzb3VyY2UgRG93bmxvYWRlciNzZXRUYXJnZXR9IG11c3QgYmUgcnVuIGZpcnN0XG5cdFx0ICovXG5cdFx0c3RhcnQoKSB7XG5cdFx0XHRpZiAoIXRoaXMuaHR0cCkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRcdHBnLm1pc2MuZG93bmxvYWRzSW5Qcm9ncmVzc1t0aGlzLmlkXSA9IHNlbGY7XG5cdFx0XHR0aGlzLmh0dHAuc2VuZChudWxsKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogR2V0cyB0aGUgJ0xhc3QtTW9kaWZpZWQnIGRhdGUgZnJvbSB0aGUgZG93bmxvYWQgaGVhZGVycy5cblx0XHQgKiBTaG91bGQgYmUgcnVuIGFmdGVyIHRoZSBkb3dubG9hZCBjb21wbGV0ZXMuXG5cdFx0ICogUmV0dXJucyA8Y29kZT5udWxsPC9jb2RlPiBvbiBmYWlsdXJlLlxuXHRcdCAqXG5cdFx0ICogQHJldHVybiB7RGF0ZX1cblx0XHQgKi9cblx0XHRnZXRMYXN0TW9kaWZpZWREYXRlKCkge1xuXHRcdFx0aWYgKCF0aGlzLmh0dHApIHtcblx0XHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0XHR9XG5cdFx0XHRsZXQgbGFzdG1vZDtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGxhc3Rtb2QgPSB0aGlzLmh0dHAuZ2V0UmVzcG9uc2VIZWFkZXIoJ0xhc3QtTW9kaWZpZWQnKTtcblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHQvKiBlbXB0eSAqL1xuXHRcdFx0fVxuXHRcdFx0aWYgKGxhc3Rtb2QpIHtcblx0XHRcdFx0cmV0dXJuIG5ldyBEYXRlKGxhc3Rtb2QpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFNldHMgdGhlIGNhbGxiYWNrIGZ1bmN0aW9uLlxuXHRcdCAqXG5cdFx0ICogQHBhcmFtIHtGdW5jdGlvbn0gZiBjYWxsYmFjayBmdW5jdGlvbiwgY2FsbGVkIGFzIDxjb2RlPmYodGhpcyk8L2NvZGU+IG9uIHN1Y2Nlc3Ncblx0XHQgKi9cblx0XHRzZXRDYWxsYmFjayhmKSB7XG5cdFx0XHRpZiAoIXRoaXMuaHR0cCkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmh0dHAub25yZWFkeXN0YXRlY2hhbmdlID0gZjtcblx0XHR9XG5cdFx0Z2V0U3RhdHVzKCkge1xuXHRcdFx0aWYgKCF0aGlzLmh0dHApIHtcblx0XHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gdGhpcy5odHRwLnN0YXR1cztcblx0XHR9XG5cdH1cblx0bmV3IERvd25sb2FkZXIoKTtcblx0cGcubWlzYy5kb3dubG9hZHNJblByb2dyZXNzID0ge307XG5cdC8vIGhlbHBlciBmdW5jdGlvbnNcblx0LyoqXG5cdCAqIENyZWF0ZXMgYSBuZXcge0Bzb3VyY2UgRG93bmxvYWRlcn0gYW5kIHByZXBhcmVzIGl0IGZvciBhY3Rpb24uXG5cdCAqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSB1cmwgVGhlIHVybCB0byBkb3dubG9hZFxuXHQgKiBAcGFyYW0ge2ludGVnZXJ9IGlkIFRoZSBJRCBvZiB0aGUge0Bzb3VyY2UgRG93bmxvYWRlcn0gb2JqZWN0XG5cdCAqIEBwYXJhbSB7RnVuY3Rpb259IGNhbGxiYWNrIFRoZSBjYWxsYmFjayBmdW5jdGlvbiBpbnZva2VkIG9uIHN1Y2Nlc3Ncblx0ICogQHBhcmFtIHtudW1iZXJ9IG9uZmFpbHVyZVxuXHQgKiBAcmV0dXJuIHtTdHJpbmcvRG93bmxvYWRlcn0gdGhlIHtAc291cmNlIERvd25sb2FkZXJ9IG9iamVjdCBjcmVhdGVkLCBvciAnb2hkZWFyJyBpZiBhbiB1bnN1cHBvcnRlZCBicm93c2VyXG5cdCAqL1xuXHRjb25zdCBuZXdEb3dubG9hZCA9IGZ1bmN0aW9uIG5ld0Rvd25sb2FkKHVybCwgaWQsIGNhbGxiYWNrLCBvbmZhaWx1cmUpIHtcblx0XHRjb25zdCBkID0gbmV3IERvd25sb2FkZXIodXJsKTtcblx0XHRpZiAoIWQuaHR0cCkge1xuXHRcdFx0cmV0dXJuICdvaGRlYXInO1xuXHRcdH1cblx0XHRkLmlkID0gaWQ7XG5cdFx0ZC5zZXRUYXJnZXQoKTtcblx0XHRvbmZhaWx1cmUgfHw9IDI7XG5cdFx0Y29uc3QgZiA9IGZ1bmN0aW9uICgpIHtcblx0XHRcdGlmIChkLmdldFJlYWR5U3RhdGUoKSA9PT0gNCkge1xuXHRcdFx0XHRkZWxldGUgcGcubWlzYy5kb3dubG9hZHNJblByb2dyZXNzW3RoaXMuaWRdO1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGlmIChkLmdldFN0YXR1cygpID09PSAyMDApIHtcblx0XHRcdFx0XHRcdGQuZGF0YSA9IGQuZ2V0RGF0YSgpO1xuXHRcdFx0XHRcdFx0ZC5sYXN0TW9kaWZpZWQgPSBkLmdldExhc3RNb2RpZmllZERhdGUoKTtcblx0XHRcdFx0XHRcdGNhbGxiYWNrKGQpO1xuXHRcdFx0XHRcdH0gZWxzZSBpZiAodHlwZW9mIG9uZmFpbHVyZSA9PT0gdHlwZW9mIDEpIHtcblx0XHRcdFx0XHRcdGlmIChvbmZhaWx1cmUgPiAwKSB7XG5cdFx0XHRcdFx0XHRcdC8vIHJldHJ5XG5cdFx0XHRcdFx0XHRcdG5ld0Rvd25sb2FkKHVybCwgaWQsIGNhbGxiYWNrLCBvbmZhaWx1cmUgLSAxKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9IGVsc2UgaWYgKHR5cGVvZiBvbmZhaWx1cmUgPT09ICdmdW5jdGlvbicpIHtcblx0XHRcdFx0XHRcdG9uZmFpbHVyZShkLCB1cmwsIGlkLCBjYWxsYmFjayk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGNhdGNoIHtcblx0XHRcdFx0XHQvKiBpZ25vcmUgaXQgKi9cblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH07XG5cdFx0ZC5zZXRDYWxsYmFjayhmKTtcblx0XHRyZXR1cm4gZDtcblx0fTtcblx0LyoqXG5cdCAqIFNpbXVsYXRlcyBhIGRvd25sb2FkIGZyb20gY2FjaGVkIGRhdGEuXG5cdCAqIFRoZSBzdXBwbGllZCBkYXRhIGlzIHB1dCBpbnRvIGEge0Bzb3VyY2UgRG93bmxvYWRlcn0gYXMgaWYgaXQgaGFkIGRvd25sb2FkZWQgaXQuXG5cdCAqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSB1cmwgVGhlIHVybC5cblx0ICogQHBhcmFtIHtpbnRlZ2VyfSBpZCBUaGUgSUQuXG5cdCAqIEBwYXJhbSB7RnVuY3Rpb259IGNhbGxiYWNrIFRoZSBjYWxsYmFjaywgd2hpY2ggaXMgaW52b2tlZCBpbW1lZGlhdGVseSBhcyA8Y29kZT5jYWxsYmFjayhkKTwvY29kZT4sXG5cdCAqIHdoZXJlIDxjb2RlPmQ8L2NvZGU+IGlzIHRoZSBuZXcge0Bzb3VyY2UgRG93bmxvYWRlcn0uXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBkYXRhIFRoZSAoY2FjaGVkKSBkYXRhLlxuXHQgKiBAcGFyYW0ge0RhdGV9IGxhc3RNb2RpZmllZCBUaGUgKGNhY2hlZCkgbGFzdCBtb2RpZmllZCBkYXRlLlxuXHQgKiBAcGFyYW0ge3N0cmluZ30gb3duZXJcblx0ICovXG5cdGNvbnN0IGZha2VEb3dubG9hZCA9ICh1cmwsIGlkLCBjYWxsYmFjaywgZGF0YSwgbGFzdE1vZGlmaWVkLCBvd25lcikgPT4ge1xuXHRcdGNvbnN0IGQgPSBuZXdEb3dubG9hZCh1cmwsIGNhbGxiYWNrKTtcblx0XHRkLm93bmVyID0gb3duZXI7XG5cdFx0ZC5pZCA9IGlkO1xuXHRcdGQuZGF0YSA9IGRhdGE7XG5cdFx0ZC5sYXN0TW9kaWZpZWQgPSBsYXN0TW9kaWZpZWQ7XG5cdFx0cmV0dXJuIGNhbGxiYWNrKGQpO1xuXHR9O1xuXHQvKipcblx0ICogU3RhcnRzIGEgZG93bmxvYWQuXG5cdCAqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSB1cmwgVGhlIHVybCB0byBkb3dubG9hZFxuXHQgKiBAcGFyYW0ge2ludGVnZXJ9IGlkIFRoZSBJRCBvZiB0aGUge0Bzb3VyY2UgRG93bmxvYWRlcn0gb2JqZWN0XG5cdCAqIEBwYXJhbSB7RnVuY3Rpb259IGNhbGxiYWNrIFRoZSBjYWxsYmFjayBmdW5jdGlvbiBpbnZva2VkIG9uIHN1Y2Nlc3Ncblx0ICogQHJldHVybiB7U3RyaW5nL0Rvd25sb2FkZXJ9IHRoZSB7QHNvdXJjZSBEb3dubG9hZGVyfSBvYmplY3QgY3JlYXRlZCwgb3IgJ29oZGVhcicgaWYgYW4gdW5zdXBwb3J0ZWQgYnJvd3NlclxuXHQgKi9cblx0Y29uc3Qgc3RhcnREb3dubG9hZCA9ICh1cmwsIGlkLCBjYWxsYmFjaykgPT4ge1xuXHRcdGNvbnN0IGQgPSBuZXdEb3dubG9hZCh1cmwsIGlkLCBjYWxsYmFjayk7XG5cdFx0aWYgKHR5cGVvZiBkID09PSB0eXBlb2YgJycpIHtcblx0XHRcdHJldHVybiBkO1xuXHRcdH1cblx0XHRkLnN0YXJ0KCk7XG5cdFx0cmV0dXJuIGQ7XG5cdH07XG5cdC8qKlxuXHQgKiBBYm9ydHMgYWxsIGRvd25sb2FkcyB3aGljaCBoYXZlIGJlZW4gc3RhcnRlZC5cblx0ICovXG5cdGNvbnN0IGFib3J0QWxsRG93bmxvYWRzID0gKCkgPT4ge1xuXHRcdGZvciAoY29uc3QgeCBpbiBwZy5taXNjLmRvd25sb2Fkc0luUHJvZ3Jlc3MpIHtcblx0XHRcdGlmICghT2JqZWN0Lmhhc093bihwZy5taXNjLmRvd25sb2Fkc0luUHJvZ3Jlc3MsIHgpKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0dHJ5IHtcblx0XHRcdFx0cGcubWlzYy5kb3dubG9hZHNJblByb2dyZXNzW3hdLmFib3J0ZWQgPSB0cnVlO1xuXHRcdFx0XHRwZy5taXNjLmRvd25sb2Fkc0luUHJvZ3Jlc3NbeF0uYWJvcnQoKTtcblx0XHRcdFx0ZGVsZXRlIHBnLm1pc2MuZG93bmxvYWRzSW5Qcm9ncmVzc1t4XTtcblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHQvKiBlbXB0eSAqL1xuXHRcdFx0fVxuXHRcdH1cblx0fTtcblx0Ly8gRU5ERklMRTogZG93bmxvYWRlci5qc1xuXHQvLyBTVEFSVEZJTEU6IGxpdmVwcmV2aWV3LmpzXG5cdC8vIFRPRE86IGxvY2F0aW9uIGlzIG9mdGVuIG5vdCBjb3JyZWN0IChlZyByZWxhdGl2ZSBsaW5rcyBpbiBwcmV2aWV3cylcblx0Ly8gTk9URTogcmVtb3ZlZCBtZDUgYW5kIGltYWdlIGFuZCBtYXRoIHBhcnNpbmcuIHdhcyBicm9rZW4sIGxvdHMgb2YgYnl0ZXMuXG5cdC8qKlxuXHQgKiBJbnN0YVZpZXcgLSBhIE1lZGlhd2lraSB0byBIVE1MIGNvbnZlcnRlciBpbiBKYXZhU2NyaXB0XG5cdCAqIFZlcnNpb24gMC42LjFcblx0ICogQ29weXJpZ2h0IChDKSBQZWRybyBGYXlvbGxlIDIwMDUtMjAwNlxuXHQgKiB7QGxpbmsgaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvVXNlcjpQaWxhZn1cblx0ICogRGlzdHJpYnV0ZWQgdW5kZXIgdGhlIEJTRCBsaWNlbnNlXG5cdCAqXG5cdCAqIENoYW5nZWxvZzpcblx0ICpcblx0ICogMC42LjFcblx0ICogLSBGaXhlZCBwcm9ibGVtIGNhdXNlZCBieSBcXHIgY2hhcmFjdGVyc1xuXHQgKiAtIEltcHJvdmVkIGlubGluZSBmb3JtYXR0aW5nIHBhcnNlclxuXHQgKlxuXHQgKiAwLjZcblx0ICogLSBDaGFuZ2VkIG5hbWUgdG8gSW5zdGFWaWV3XG5cdCAqIC0gU29tZSBtYWpvciBjb2RlIHJlb3JnYW5pemF0aW9ucyBhbmQgZmFjdG9yZWQgb3V0IHNvbWUgY29tbW9uIGZ1bmN0aW9uc1xuXHQgKiAtIEhhbmRsZWQgY29udmVyc2lvbiBvZiByZWxhdGl2ZSBsaW5rcyAoaS5lLiBbWy9mb29dXSlcblx0ICogLSBGaXhlZCBtaXNyZW5kZXJpbmcgb2YgYWRqYWNlbnQgZGVmaW5pdGlvbiBsaXN0IGl0ZW1zXG5cdCAqIC0gRml4ZWQgYnVnIGluIHRhYmxlIGhlYWRpbmdzIGhhbmRsaW5nXG5cdCAqIC0gQ2hhbmdlZCBkYXRlIGZvcm1hdCBpbiBzaWduYXR1cmVzIHRvIHJlZmxlY3QgTWVkaWF3aWtpJ3Ncblx0ICogLSBGaXhlZCBoYW5kbGluZyBvZiBbWzpJbWFnZTouLi5dXVxuXHQgKiAtIFVwZGF0ZWQgTUQ1IGZ1bmN0aW9uIChob3BlZnVsbHkgaXQgd2lsbCB3b3JrIHdpdGggVVRGLTgpXG5cdCAqIC0gRml4ZWQgYnVnIGluIGhhbmRsaW5nIG9mIGxpbmtzIGluc2lkZSBpbWFnZXNcblx0ICpcblx0ICogVG8gZG86XG5cdCAqIC0gQmV0dGVyIHN1cHBvcnQgZm9yIG1hdGggdGFnc1xuXHQgKiAtIEZ1bGwgc3VwcG9ydCBmb3Igbm93aWtpIHRhZ1xuXHQgKiAtIFBhcnNlci1iYXNlZCAoYXMgb3Bwb3NlZCB0byBSZWdFeHAtYmFzZWQpIGlubGluZSB3aWtpY29kZSBoYW5kbGluZyAobWFrZSBpdCBvbmUtcGFzcyBhbmRcblx0ICogICBidWxsZXQtcHJvb2YpXG5cdCAqIC0gU3VwcG9ydCBmb3IgdGVtcGxhdGVzICh0aHJvdWdoIEFKQVgpXG5cdCAqIC0gU3VwcG9ydCBmb3IgY29sb3VyZWQgbGlua3MgKEFKQVgpXG5cdCAqL1xuXHRjb25zdCBJbnN0YSA9IHt9O1xuXHRjb25zdCBzZXR1cExpdmVQcmV2aWV3ID0gKCkgPT4ge1xuXHRcdGxldCBfYjtcblx0XHQvLyBvcHRpb25zXG5cdFx0SW5zdGEuY29uZiA9IHtcblx0XHRcdGJhc2VVcmw6ICcnLFxuXHRcdFx0dXNlcjoge30sXG5cdFx0XHR3aWtpOiB7XG5cdFx0XHRcdGxhbmc6IHBnLndpa2kubGFuZyxcblx0XHRcdFx0aW50ZXJ3aWtpOiBwZy53aWtpLmludGVyd2lraSxcblx0XHRcdFx0ZGVmYXVsdF90aHVtYl93aWR0aDogMTgwLFxuXHRcdFx0fSxcblx0XHRcdHBhdGhzOiB7XG5cdFx0XHRcdGFydGljbGVzOiBgJHtwZy53aWtpLmFydGljbGVQYXRofS9gLFxuXHRcdFx0XHQvLyBPbmx5IHVzZWQgZm9yIEluc3RhIHByZXZpZXdzIHdpdGggaW1hZ2VzLiAobm90IGluIHBvcHVwcylcblx0XHRcdFx0bWF0aDogJy9tYXRoLycsXG5cdFx0XHRcdGltYWdlczogJ2h0dHBzOi8vaW1hZ2UuZnVycnl3aWtpLm9yZy5jbi8nLCAvLyDlhb3kurrnmb7np5HkuK3mlofnq5nlm77niYfot6/lvoTvvIzmiJbkvb/nlKggbXcuY29uZmlnLmdldCgnd2dTZXJ2ZXInKSArICcvaW1hZ2VzLydcblx0XHRcdFx0aW1hZ2VzX2ZhbGxiYWNrOiAnLy9jb21tb25zLndpa2ltZWRpYS5vcmcvd2lraS8nLCAvLyDlm57pgIDliLDnu7Tln7rlhbHkuqvotYTmupBcblx0XHRcdH0sXG5cdFx0XHRsb2NhbGU6IHtcblx0XHRcdFx0dXNlcjogbXcuY29uZmlnLmdldCgnd2dGb3JtYXR0ZWROYW1lc3BhY2VzJylbcGcubnNVc2VySWRdLFxuXHRcdFx0XHRpbWFnZTogbXcuY29uZmlnLmdldCgnd2dGb3JtYXR0ZWROYW1lc3BhY2VzJylbcGcubnNJbWFnZUlkXSxcblx0XHRcdFx0Y2F0ZWdvcnk6IG13LmNvbmZpZy5nZXQoJ3dnRm9ybWF0dGVkTmFtZXNwYWNlcycpW3BnLm5zQ2F0ZWdvcnlJZF0sXG5cdFx0XHRcdC8vIHNob3VsZG4ndCBiZSB1c2VkIGluIHBvcHVwIHByZXZpZXdzLCBpIHRoaW5rXG5cdFx0XHRcdG1vbnRoczogWydKYW4nLCAnRmViJywgJ01hcicsICdBcHInLCAnTWF5JywgJ0p1bicsICdKdWwnLCAnQXVnJywgJ1NlcCcsICdPY3QnLCAnTm92JywgJ0RlYyddLFxuXHRcdFx0fSxcblx0XHR9O1xuXHRcdC8vIG9wdGlvbnMgd2l0aCBkZWZhdWx0IHZhbHVlcyBvciBiYWNrcmVmZXJlbmNlc1xuXHRcdEluc3RhLmNvbmYudXNlci5uYW1lIHx8PSAnRnVycnlXaWtpIGNvbnRyaWJ1dG9ycyc7XG5cdFx0SW5zdGEuY29uZi51c2VyLnNpZ25hdHVyZSA9IGBbWyR7SW5zdGEuY29uZi5sb2NhbGUudXNlcn06JHtJbnN0YS5jb25mLnVzZXIubmFtZX18JHtJbnN0YS5jb25mLnVzZXIubmFtZX1dXWA7XG5cdFx0Ly8gZGVmaW5lIGNvbnN0YW50c1xuXHRcdEluc3RhLkJMT0NLX0lNQUdFID0gbmV3IFJlZ0V4cChcblx0XHRcdGBeXFxcXFtcXFxcWyg/OkZpbGV8SW1hZ2V8JHtJbnN0YS5jb25mLmxvY2FsZS5pbWFnZX0pOi4qP1xcXFx8Lio/KD86ZnJhbWV8dGh1bWJuYWlsfHRodW1ifG5vbmV8cmlnaHR8bGVmdHxjZW50ZXIpYCxcblx0XHRcdCdpJ1xuXHRcdCk7XG5cdH07XG5cdEluc3RhLmR1bXAgPSBmdW5jdGlvbiAoZnJvbSwgdG8pIHtcblx0XHRpZiAodHlwZW9mIGZyb20gPT09ICdzdHJpbmcnKSB7XG5cdFx0XHRmcm9tID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgIyR7ZnJvbX1gKTtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiB0byA9PT0gJ3N0cmluZycpIHtcblx0XHRcdHRvID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgIyR7dG99YCk7XG5cdFx0fVxuXHRcdHRvLmlubmVySFRNTCA9IHRoaXMuY29udmVydChmcm9tLnZhbHVlKTtcblx0fTtcblx0SW5zdGEuY29udmVydCA9ICh3aWtpKSA9PiB7XG5cdFx0Y29uc3QgbGwgPSB0eXBlb2Ygd2lraSA9PT0gJ3N0cmluZycgPyB3aWtpLnJlcGxhY2UoL1xcci9nLCAnJykuc3BsaXQoL1xcbi8pIDogd2lraTsgLy8gbGluZXMgb2Ygd2lraWNvZGVcblx0XHRsZXQgbyA9ICcnOyAvLyByZXN1bHQgb2YgcGFzc2luZyBhIHJlZ2V4cCB0byBjb21wYXJlTGluZVN0cmluZ09yUmVnKClcblx0XHRsZXQgcCA9IDA7XG5cdFx0bGV0IHI7XG5cdFx0Ly8gc29tZSBzaG9ydGhhbmRzXG5cdFx0Y29uc3QgcmVtYWluID0gKCkgPT4ge1xuXHRcdFx0cmV0dXJuIGxsLmxlbmd0aDtcblx0XHR9O1xuXHRcdGNvbnN0IHNoID0gKCkgPT4ge1xuXHRcdFx0cmV0dXJuIGxsLnNoaWZ0KCk7XG5cdFx0fTsgLy8gc2hpZnRcblx0XHRjb25zdCBwcyA9IChzKSA9PiB7XG5cdFx0XHRvICs9IHM7XG5cdFx0fTsgLy8gcHVzaFxuXG5cdFx0Ly8gc2ltaWxhciB0byBDJ3MgcHJpbnRmLCB1c2VzID8gYXMgcGxhY2Vob2xkZXJzLCA/PyB0byBlc2NhcGUgcXVlc3Rpb24gbWFya3Ncblx0XHRjb25zdCBmID0gZnVuY3Rpb24gZiguLi5hcmdzKSB7XG5cdFx0XHRsZXQgaSA9IDE7XG5cdFx0XHRjb25zdCBhID0gYXJncztcblx0XHRcdGxldCBbZl0gPSBhO1xuXHRcdFx0bGV0IG8gPSAnJztcblx0XHRcdGxldCBjO1xuXHRcdFx0bGV0IHA7XG5cdFx0XHRmb3IgKDsgaSA8IGEubGVuZ3RoOyBpKyspIHtcblx0XHRcdFx0aWYgKChwID0gZi5pbmRleE9mKCc/JykpICsgMSkge1xuXHRcdFx0XHRcdC8vIGFsbG93IGNoYXJhY3RlciBlc2NhcGluZ1xuXHRcdFx0XHRcdGMgPSBmLmNoYXJBdChwICsgMSkgPT09ICc/JyA/IDEgOiAwO1xuXHRcdFx0XHRcdGkgLT0gYztcblx0XHRcdFx0XHRvICs9IGYuc2xpY2UoMCwgTWF0aC5tYXgoMCwgcCkpICsgKGMgPyAnPycgOiBhW2ldKTtcblx0XHRcdFx0XHRmID0gZi5zbGljZShwICsgMSArIGMpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbyArIGY7XG5cdFx0fTtcblx0XHRjb25zdCBodG1sX2VudGl0aWVzID0gKHMpID0+IHtcblx0XHRcdHJldHVybiBzLnJlcGxhY2UoLyYvZywgJyZhbXA7JykucmVwbGFjZSgvPC9nLCAnJmx0OycpLnJlcGxhY2UoLz4vZywgJyZndDsnKTtcblx0XHR9O1xuXHRcdC8vIFdpa2kgdGV4dCBwYXJzaW5nIHRvIGh0bWwgaXMgYSBuaWdodG1hcmUuXG5cdFx0Ly8gVGhlIGJlbG93IGZ1bmN0aW9ucyBkZWxpYmVyYXRlbHkgZG9uJ3QgZXNjYXBlIHRoZSBhbXBlcnNhbmQgc2luY2UgdGhpcyB3b3VsZCBtYWtlIGl0IG1vcmVcblx0XHQvLyBkaWZmaWN1bHQsIGFuZCB3ZSBkb24ndCBhYnNvbHV0ZWx5IG5lZWQgdG8gZm9yIGhvdyB3ZSBuZWVkIGl0LiBUaGlzIG1lYW5zIHRoYXQgYW55XG5cdFx0Ly8gdW5lc2NhcGVkIGFtcGVyc2FuZHMgaW4gd2lraXRleHQgd2lsbCByZW1haW4gdW5lc2NhcGVkIGFuZCBjYW4gY2F1c2UgaW52YWxpZCBIVE1MLlxuXHRcdC8vIEJyb3dzZXJzIHNob3VsZCBhbGwgYmUgYWJsZSB0byBoYW5kbGUgaXQgdGhvdWdoLiBXZSBhbHNvIGVzY2FwZSBzaWduaWZpY2FudCB3aWtpbWFya3VwXG5cdFx0Ly8gY2hhcmFjdGVycyB0byBwcmV2ZW50IGZ1cnRoZXIgbWF0Y2hpbmcgb24gdGhlIHByb2Nlc3NlZCB0ZXh0LlxuXHRcdGNvbnN0IGh0bWxlc2NhcGVfdGV4dCA9IChzKSA9PiB7XG5cdFx0XHRyZXR1cm4gc1xuXHRcdFx0XHQucmVwbGFjZSgvPC9nLCAnJmx0OycpXG5cdFx0XHRcdC5yZXBsYWNlKC8+L2csICcmZ3Q7Jylcblx0XHRcdFx0LnJlcGxhY2UoLzovZywgJyYjNTg7Jylcblx0XHRcdFx0LnJlcGxhY2UoL1xcWy9nLCAnJiM5MTsnKVxuXHRcdFx0XHQucmVwbGFjZSgvXS9nLCAnJiM5MzsnKTtcblx0XHR9O1xuXHRcdGNvbnN0IGh0bWxlc2NhcGVfYXR0ciA9IChzKSA9PiB7XG5cdFx0XHRyZXR1cm4gaHRtbGVzY2FwZV90ZXh0KHMpLnJlcGxhY2UoLycvZywgJyYjMzk7JykucmVwbGFjZSgvXCIvZywgJyZxdW90OycpO1xuXHRcdH07XG5cdFx0Ly8gcmV0dXJuIHRoZSBmaXJzdCBub24gbWF0Y2hpbmcgY2hhcmFjdGVyIHBvc2l0aW9uIGJldHdlZW4gdHdvIHN0cmluZ3Ncblx0XHRjb25zdCBzdHJfaW1hdGNoID0gKGEsIGIpID0+IHtcblx0XHRcdGxldCBpO1xuXHRcdFx0bGV0IGw7XG5cdFx0XHRmb3IgKGkgPSAwLCBsID0gTWF0aC5taW4oYS5sZW5ndGgsIGIubGVuZ3RoKTsgaSA8IGw7IGkrKykge1xuXHRcdFx0XHRpZiAoYS5jaGFyQXQoaSkgIT09IGIuY2hhckF0KGkpKSB7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHJldHVybiBpO1xuXHRcdH07XG5cdFx0Ly8gY29tcGFyZSBjdXJyZW50IGxpbmUgYWdhaW5zdCBhIHN0cmluZyBvciByZWdleHBcblx0XHQvLyBpZiBwYXNzZWQgYSBzdHJpbmcgaXQgd2lsbCBjb21wYXJlIG9ubHkgdGhlIGZpcnN0IHN0cmluZy5sZW5ndGggY2hhcmFjdGVyc1xuXHRcdC8vIGlmIHBhc3NlZCBhIHJlZ2V4cCB0aGUgcmVzdWx0IGlzIHN0b3JlZCBpbiByXG5cdFx0Y29uc3QgY29tcGFyZUxpbmVTdHJpbmdPclJlZyA9IChjKSA9PiB7XG5cdFx0XHRyZXR1cm4gdHlwZW9mIGMgPT09ICdzdHJpbmcnID8gbGxbMF0gJiYgbGxbMF0uc2xpY2UoMCwgYy5sZW5ndGgpID09PSBjIDogKHIgPSBsbFswXSAmJiBsbFswXS5tYXRjaChjKSk7XG5cdFx0fTtcblx0XHRjb25zdCBjb21wYXJlTGluZVN0cmluZyA9IChjKSA9PiB7XG5cdFx0XHRyZXR1cm4gbGxbMF0gPT09IGM7XG5cdFx0fTsgLy8gY29tcGFyZSBjdXJyZW50IGxpbmUgYWdhaW5zdCBhIHN0cmluZ1xuXHRcdGNvbnN0IGNoYXJBdFBvaW50ID0gKHApID0+IHtcblx0XHRcdHJldHVybiBsbFswXS5jaGFyQXQocCk7XG5cdFx0fTsgLy8gcmV0dXJuIGNoYXIgYXQgcG9zIHBcblx0XHRjb25zdCBlbmRsID0gKHMpID0+IHtcblx0XHRcdHBzKHMpO1xuXHRcdFx0c2goKTtcblx0XHR9O1xuXHRcdGNvbnN0IHBhcnNlX2xpc3QgPSAoKSA9PiB7XG5cdFx0XHRsZXQgcHJldiA9ICcnO1xuXHRcdFx0d2hpbGUgKHJlbWFpbigpICYmIGNvbXBhcmVMaW5lU3RyaW5nT3JSZWcoL14oWyMqOjtdKykoLiopJC8pKSB7XG5cdFx0XHRcdGNvbnN0IGxfbWF0Y2ggPSByO1xuXHRcdFx0XHRzaCgpO1xuXHRcdFx0XHRjb25zdCBpcG9zID0gc3RyX2ltYXRjaChwcmV2LCBsX21hdGNoWzFdKTtcblx0XHRcdFx0Ly8gY2xvc2UgdW5jb250aW51ZWQgbGlzdHNcblx0XHRcdFx0Zm9yIChsZXQgcHJldlBvcyA9IHByZXYubGVuZ3RoIC0gMTsgcHJldlBvcyA+PSBpcG9zOyBwcmV2UG9zLS0pIHtcblx0XHRcdFx0XHRjb25zdCBwaSA9IHByZXYuY2hhckF0KHByZXZQb3MpO1xuXHRcdFx0XHRcdGlmIChwaSA9PT0gJyonKSB7XG5cdFx0XHRcdFx0XHRwcygnPC91bD4nKTtcblx0XHRcdFx0XHR9IGVsc2UgaWYgKHBpID09PSAnIycpIHtcblx0XHRcdFx0XHRcdHBzKCc8L29sPicpO1xuXHRcdFx0XHRcdH0gZWxzZSBpZiAoWycnLCAnKicsICcjJ10uaW5kZXhPZihsX21hdGNoWzFdLmNoYXJBdChwcmV2UG9zKSkpIHtcblx0XHRcdFx0XHRcdC8vIGNsb3NlIGEgZGwgb25seSBpZiB0aGUgbmV3IGl0ZW0gaXMgbm90IGEgZGwgaXRlbSAoOiwgOyBvciBlbXB0eSlcblx0XHRcdFx0XHRcdHBzKCc8L2RsPicpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHQvLyBvcGVuIG5ldyBsaXN0c1xuXHRcdFx0XHRmb3IgKGxldCBtYXRjaFBvcyA9IGlwb3M7IG1hdGNoUG9zIDwgbF9tYXRjaFsxXS5sZW5ndGg7IG1hdGNoUG9zKyspIHtcblx0XHRcdFx0XHRjb25zdCBsaSA9IGxfbWF0Y2hbMV0uY2hhckF0KG1hdGNoUG9zKTtcblx0XHRcdFx0XHRpZiAobGkgPT09ICcqJykge1xuXHRcdFx0XHRcdFx0cHMoJzx1bD4nKTtcblx0XHRcdFx0XHR9IGVsc2UgaWYgKGxpID09PSAnIycpIHtcblx0XHRcdFx0XHRcdHBzKCc8b2w+Jyk7XG5cdFx0XHRcdFx0fSBlbHNlIGlmIChbJycsICcqJywgJyMnXS5pbmRleE9mKHByZXYuY2hhckF0KG1hdGNoUG9zKSkpIHtcblx0XHRcdFx0XHRcdC8vIG9wZW4gYSBuZXcgZGwgb25seSBpZiB0aGUgcHJldiBpdGVtIGlzIG5vdCBhIGRsIGl0ZW0gKDosIDsgb3IgZW1wdHkpXG5cdFx0XHRcdFx0XHRwcygnPGRsPicpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRzd2l0Y2ggKGxfbWF0Y2hbMV0uYXQoLTEpKSB7XG5cdFx0XHRcdFx0Y2FzZSAnKic6XG5cdFx0XHRcdFx0Y2FzZSAnIyc6XG5cdFx0XHRcdFx0XHRwcyhgPGxpPiR7cGFyc2VfaW5saW5lX25vd2lraShsX21hdGNoWzJdKX1gKTtcblx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdGNhc2UgJzsnOiB7XG5cdFx0XHRcdFx0XHRwcygnPGR0PicpO1xuXHRcdFx0XHRcdFx0Y29uc3QgZHRfbWF0Y2ggPSBsX21hdGNoWzJdLm1hdGNoKC8oLio/KSg6Lio/KSQvKTtcblx0XHRcdFx0XHRcdC8vIGhhbmRsZSA7ZHQgOmRkIGZvcm1hdFxuXHRcdFx0XHRcdFx0aWYgKGR0X21hdGNoKSB7XG5cdFx0XHRcdFx0XHRcdHBzKHBhcnNlX2lubGluZV9ub3dpa2koZHRfbWF0Y2hbMV0pKTtcblx0XHRcdFx0XHRcdFx0bGwudW5zaGlmdChkdF9tYXRjaFsyXSk7XG5cdFx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0XHRwcyhwYXJzZV9pbmxpbmVfbm93aWtpKGxfbWF0Y2hbMl0pKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRjYXNlICc6Jzpcblx0XHRcdFx0XHRcdHBzKGA8ZGQ+JHtwYXJzZV9pbmxpbmVfbm93aWtpKGxfbWF0Y2hbMl0pfWApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdFssIHByZXZdID0gbF9tYXRjaDtcblx0XHRcdH1cblx0XHRcdC8vIGNsb3NlIHJlbWFpbmluZyBsaXN0c1xuXHRcdFx0Zm9yIChsZXQgaSA9IHByZXYubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcblx0XHRcdFx0cHMoZignPC8/PicsIHByZXYuY2hhckF0KGkpID09PSAnKicgPyAndWwnIDogcHJldi5jaGFyQXQoaSkgPT09ICcjJyA/ICdvbCcgOiAnZGwnKSk7XG5cdFx0XHR9XG5cdFx0fTtcblx0XHRjb25zdCBwYXJzZV90YWJsZSA9ICgpID0+IHtcblx0XHRcdGVuZGwoZignPHRhYmxlPicsIGNvbXBhcmVMaW5lU3RyaW5nT3JSZWcoL157XFx8KCAuKikkLykgPyByWzFdIDogJycpKTtcblx0XHRcdGZvciAoOyByZW1haW4oKTspIHtcblx0XHRcdFx0aWYgKGNvbXBhcmVMaW5lU3RyaW5nT3JSZWcoJ3wnKSkge1xuXHRcdFx0XHRcdHN3aXRjaCAoY2hhckF0UG9pbnQoMSkpIHtcblx0XHRcdFx0XHRcdGNhc2UgJ30nOlxuXHRcdFx0XHRcdFx0XHRlbmRsKCc8L3RhYmxlPicpO1xuXHRcdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0XHRjYXNlICctJzpcblx0XHRcdFx0XHRcdFx0ZW5kbChmKCc8dHI+JywgY29tcGFyZUxpbmVTdHJpbmdPclJlZygvXFx8LSooLiopLylbMV0pKTtcblx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdFx0XHRwYXJzZV90YWJsZV9kYXRhKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGVsc2UgaWYgKGNvbXBhcmVMaW5lU3RyaW5nT3JSZWcoJyEnKSkge1xuXHRcdFx0XHRcdHBhcnNlX3RhYmxlX2RhdGEoKTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRzaCgpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fTtcblx0XHRjb25zdCBwYXJzZV90YWJsZV9kYXRhID0gKCkgPT4ge1xuXHRcdFx0bGV0IHRkX2xpbmU7XG5cdFx0XHRsZXQgbWF0Y2hfaTtcblx0XHRcdC8vIDE6IFwifCtcIiwgJ3wnIG9yICcrJ1xuXHRcdFx0Ly8gMjogPz9cblx0XHRcdC8vIDM6IGF0dHJpYnV0ZXMgPz9cblx0XHRcdC8vIFRPRE86IGZpbmlzaCBjb21tZW50aW5nIHRoaXMgcmVnZXhwXG5cdFx0XHRjb25zdCB0ZF9tYXRjaCA9IHNoKCkubWF0Y2goL14oXFx8XFwrfFxcfHwhKSgoPzooW15bfF0qPylcXHwoPyFcXHwpKT8oLiopKSQvKTtcblx0XHRcdGlmICh0ZF9tYXRjaFsxXSA9PT0gJ3wrJykge1xuXHRcdFx0XHRwcygnPGNhcHRpb24nKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHBzKGA8dCR7dGRfbWF0Y2hbMV0gPT09ICd8JyA/ICdkJyA6ICdoJ31gKTtcblx0XHRcdH1cblx0XHRcdGlmICh0ZF9tYXRjaFszXSkge1xuXHRcdFx0XHQvLyBwcygnICcgKyB0ZF9tYXRjaFszXSlcblx0XHRcdFx0bWF0Y2hfaSA9IDQ7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRtYXRjaF9pID0gMjtcblx0XHRcdH1cblx0XHRcdHBzKCc+Jyk7XG5cdFx0XHRpZiAodGRfbWF0Y2hbMV0gPT09ICd8KycpIHtcblx0XHRcdFx0cHMocGFyc2VfaW5saW5lX25vd2lraSh0ZF9tYXRjaFttYXRjaF9pXSkpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Ly8gdXNlIHx8IG9yICEhIGFzIGEgY2VsbCBzZXBhcmF0b3IgZGVwZW5kaW5nIG9uIGNvbnRleHRcblx0XHRcdFx0Ly8gTk9URTogd2hlbiBzcGxpdCgpIGlzIHBhc3NlZCBhIHJlZ2V4cCBtYWtlIHN1cmUgdG8gdXNlIG5vbi1jYXB0dXJpbmcgYnJhY2tldHNcblx0XHRcdFx0dGRfbGluZSA9IHRkX21hdGNoW21hdGNoX2ldLnNwbGl0KHRkX21hdGNoWzFdID09PSAnfCcgPyAnfHwnIDogL1xcfFxcfHwhIS8pO1xuXHRcdFx0XHRwcyhwYXJzZV9pbmxpbmVfbm93aWtpKHRkX2xpbmUuc2hpZnQoKSkpO1xuXHRcdFx0XHR3aGlsZSAodGRfbGluZS5sZW5ndGggPiAwKSB7XG5cdFx0XHRcdFx0bGwudW5zaGlmdCh0ZF9tYXRjaFsxXSArIHRkX2xpbmUucG9wKCkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRsZXQgdGMgPSAwO1xuXHRcdFx0Y29uc3QgdGQgPSBbXTtcblx0XHRcdHdoaWxlIChyZW1haW4oKSkge1xuXHRcdFx0XHR0ZC5wdXNoKHNoKCkpO1xuXHRcdFx0XHRpZiAoY29tcGFyZUxpbmVTdHJpbmdPclJlZygnfCcpKSB7XG5cdFx0XHRcdFx0aWYgKCF0Yykge1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0fSBlbHNlIGlmIChjaGFyQXRQb2ludCgxKSA9PT0gJ30nKSB7XG5cdFx0XHRcdFx0XHQvLyB3ZSdyZSBhdCB0aGUgb3V0ZXItbW9zdCBsZXZlbCAobm8gbmVzdGVkIHRhYmxlcyksIHNraXAgdG8gdGQgcGFyc2Vcblx0XHRcdFx0XHRcdHRjLS07XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGVsc2UgaWYgKCF0YyAmJiBjb21wYXJlTGluZVN0cmluZ09yUmVnKCchJykpIHtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0fSBlbHNlIGlmIChjb21wYXJlTGluZVN0cmluZ09yUmVnKCd7fCcpKSB7XG5cdFx0XHRcdFx0dGMrKztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0aWYgKHRkLmxlbmd0aCA+IDApIHtcblx0XHRcdFx0cHMoSW5zdGEuY29udmVydCh0ZCkpO1xuXHRcdFx0fVxuXHRcdH07XG5cdFx0Y29uc3QgcGFyc2VfcHJlID0gKCkgPT4ge1xuXHRcdFx0cHMoJzxwcmU+Jyk7XG5cdFx0XHRkbyB7XG5cdFx0XHRcdGVuZGwoYCR7cGFyc2VfaW5saW5lX25vd2lraShsbFswXS5zbGljZSgxKSl9XFxuYCk7XG5cdFx0XHR9IHdoaWxlIChyZW1haW4oKSAmJiBjb21wYXJlTGluZVN0cmluZ09yUmVnKCcgJykpO1xuXHRcdFx0cHMoJzwvcHJlPicpO1xuXHRcdH07XG5cdFx0Y29uc3QgcGFyc2VfYmxvY2tfaW1hZ2UgPSAoKSA9PiB7XG5cdFx0XHRwcyhwYXJzZV9pbWFnZShzaCgpKSk7XG5cdFx0fTtcblx0XHRjb25zdCBwYXJzZV9pbWFnZSA9IChzdHIpID0+IHtcblx0XHRcdC8vIGdldCB3aGF0J3MgaW4gYmV0d2VlbiBcIltbSW1hZ2U6XCIgYW5kIFwiXV1cIlxuXHRcdFx0bGV0IHRhZyA9IHN0ci5zdWJzdHJpbmcoc3RyLmluZGV4T2YoJzonKSArIDEsIHN0ci5sZW5ndGggLSAyKTtcblx0XHRcdGxldCB3aWR0aDtcblx0XHRcdGxldCBhdHRyID0gW107XG5cdFx0XHRsZXQgZmlsZW5hbWU7XG5cdFx0XHRsZXQgY2FwdGlvbiA9ICcnO1xuXHRcdFx0bGV0IHRodW1iID0gMDtcblx0XHRcdGxldCBmcmFtZSA9IDA7XG5cdFx0XHRsZXQgY2VudGVyID0gMDtcblx0XHRcdGxldCBhbGlnbiA9ICcnO1xuXHRcdFx0aWYgKC9cXHwvLnRlc3QodGFnKSkge1xuXHRcdFx0XHQvLyBtYW5hZ2UgbmVzdGVkIGxpbmtzXG5cdFx0XHRcdGxldCBuZXN0aW5nID0gMDtcblx0XHRcdFx0bGV0IGxhc3RfYXR0cjtcblx0XHRcdFx0Zm9yIChsZXQgaSA9IHRhZy5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG5cdFx0XHRcdFx0aWYgKHRhZy5jaGFyQXQoaSkgPT09ICd8JyAmJiAhbmVzdGluZykge1xuXHRcdFx0XHRcdFx0bGFzdF9hdHRyID0gdGFnLnNsaWNlKGkgKyAxKTtcblx0XHRcdFx0XHRcdHRhZyA9IHRhZy5zbGljZSgwLCBNYXRoLm1heCgwLCBpKSk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0c3dpdGNoICh0YWcuc2xpY2UoaSAtIDEsIGkgLSAxICsgMikpIHtcblx0XHRcdFx0XHRcdFx0Y2FzZSAnXV0nOlxuXHRcdFx0XHRcdFx0XHRcdG5lc3RpbmcrKztcblx0XHRcdFx0XHRcdFx0XHRpLS07XG5cdFx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRcdGNhc2UgJ1tbJzpcblx0XHRcdFx0XHRcdFx0XHRuZXN0aW5nLS07XG5cdFx0XHRcdFx0XHRcdFx0aS0tO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRhdHRyID0gdGFnLnNwbGl0KC9cXHMqXFx8XFxzKi8pO1xuXHRcdFx0XHRhdHRyLnB1c2gobGFzdF9hdHRyKTtcblx0XHRcdFx0ZmlsZW5hbWUgPSBhdHRyLnNoaWZ0KCk7XG5cdFx0XHRcdGxldCB3X21hdGNoO1xuXHRcdFx0XHRmb3IgKDsgYXR0ci5sZW5ndGggPiAwOyBhdHRyLnNoaWZ0KCkpIHtcblx0XHRcdFx0XHR3X21hdGNoID0gYXR0clswXS5tYXRjaCgvXihcXGQqKSg/OltweF0qXFxkKik/cHgkLyk7XG5cdFx0XHRcdFx0aWYgKHdfbWF0Y2gpIHtcblx0XHRcdFx0XHRcdFssIHdpZHRoXSA9IHdfbWF0Y2g7XG5cdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdHN3aXRjaCAoYXR0clswXSkge1xuXHRcdFx0XHRcdFx0XHRjYXNlICd0aHVtYic6XG5cdFx0XHRcdFx0XHRcdGNhc2UgJ3RodW1ibmFpbCc6XG5cdFx0XHRcdFx0XHRcdFx0dGh1bWIgPSB0cnVlO1xuXHRcdFx0XHRcdFx0XHRcdGZyYW1lID0gdHJ1ZTtcblx0XHRcdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRcdFx0Y2FzZSAnZnJhbWUnOlxuXHRcdFx0XHRcdFx0XHRcdGZyYW1lID0gdHJ1ZTtcblx0XHRcdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRcdFx0Y2FzZSAnbm9uZSc6XG5cdFx0XHRcdFx0XHRcdGNhc2UgJ3JpZ2h0Jzpcblx0XHRcdFx0XHRcdFx0Y2FzZSAnbGVmdCc6XG5cdFx0XHRcdFx0XHRcdFx0Y2VudGVyID0gZmFsc2U7XG5cdFx0XHRcdFx0XHRcdFx0W2FsaWduXSA9IGF0dHI7XG5cdFx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRcdGNhc2UgJ2NlbnRlcic6XG5cdFx0XHRcdFx0XHRcdFx0Y2VudGVyID0gdHJ1ZTtcblx0XHRcdFx0XHRcdFx0XHRhbGlnbiA9ICdub25lJztcblx0XHRcdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRcdFx0ZGVmYXVsdDpcblx0XHRcdFx0XHRcdFx0XHRpZiAoYXR0ci5sZW5ndGggPT09IDEpIHtcblx0XHRcdFx0XHRcdFx0XHRcdFtjYXB0aW9uXSA9IGF0dHI7XG5cdFx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZmlsZW5hbWUgPSB0YWc7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gJyc7XG5cdFx0fTtcblx0XHRjb25zdCBwYXJzZV9pbmxpbmVfbm93aWtpID0gKHN0cikgPT4ge1xuXHRcdFx0bGV0IHN0YXJ0O1xuXHRcdFx0bGV0IGxhc3RlbmQgPSAwO1xuXHRcdFx0bGV0IHN1YnN0YXJ0ID0gMDtcblx0XHRcdGxldCBuZXN0bGV2ID0gMDtcblx0XHRcdGxldCBvcGVuO1xuXHRcdFx0bGV0IGNsb3NlO1xuXHRcdFx0bGV0IHN1Ymxvb3A7XG5cdFx0XHRsZXQgaHRtbCA9ICcnO1xuXHRcdFx0d2hpbGUgKChzdGFydCA9IHN0ci5pbmRleE9mKCc8bm8nLmNvbmNhdCgnd2lraScsICc+JyksIHN1YnN0YXJ0KSkgIT09IC0xKSB7XG5cdFx0XHRcdGh0bWwgKz0gcGFyc2VfaW5saW5lX3dpa2koc3RyLnN1YnN0cmluZyhsYXN0ZW5kLCBzdGFydCkpO1xuXHRcdFx0XHRzdGFydCArPSA4O1xuXHRcdFx0XHRzdWJzdGFydCA9IHN0YXJ0O1xuXHRcdFx0XHRzdWJsb29wID0gdHJ1ZTtcblx0XHRcdFx0ZG8ge1xuXHRcdFx0XHRcdG9wZW4gPSBzdHIuaW5kZXhPZignPG5vJy5jb25jYXQoJ3dpa2knLCAnPicpLCBzdWJzdGFydCk7XG5cdFx0XHRcdFx0Y2xvc2UgPSBzdHIuaW5kZXhPZignPC9ubycuY29uY2F0KCd3aWtpJywgJz4nKSwgc3Vic3RhcnQpO1xuXHRcdFx0XHRcdGlmIChjbG9zZSA8PSBvcGVuIHx8IG9wZW4gPT09IC0xKSB7XG5cdFx0XHRcdFx0XHRpZiAoY2xvc2UgPT09IC0xKSB7XG5cdFx0XHRcdFx0XHRcdHJldHVybiBodG1sICsgaHRtbF9lbnRpdGllcyhzdHIuc2xpY2Uoc3RhcnQpKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdHN1YnN0YXJ0ID0gY2xvc2UgKyA5O1xuXHRcdFx0XHRcdFx0aWYgKG5lc3RsZXYpIHtcblx0XHRcdFx0XHRcdFx0bmVzdGxldi0tO1xuXHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0bGFzdGVuZCA9IHN1YnN0YXJ0O1xuXHRcdFx0XHRcdFx0XHRodG1sICs9IGh0bWxfZW50aXRpZXMoc3RyLnN1YnN0cmluZyhzdGFydCwgbGFzdGVuZCAtIDkpKTtcblx0XHRcdFx0XHRcdFx0c3VibG9vcCA9IGZhbHNlO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRzdWJzdGFydCA9IG9wZW4gKyA4O1xuXHRcdFx0XHRcdFx0bmVzdGxldisrO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSB3aGlsZSAoc3VibG9vcCk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gaHRtbCArIHBhcnNlX2lubGluZV93aWtpKHN0ci5zbGljZShsYXN0ZW5kKSk7XG5cdFx0fTtcblx0XHRjb25zdCBwYXJzZV9pbmxpbmVfaW1hZ2VzID0gKHN0cikgPT4ge1xuXHRcdFx0bGV0IHN0YXJ0O1xuXHRcdFx0bGV0IHN1YnN0YXJ0ID0gMDtcblx0XHRcdGxldCBuZXN0bGV2ID0gMDtcblx0XHRcdGxldCBsb29wO1xuXHRcdFx0bGV0IGNsb3NlO1xuXHRcdFx0bGV0IG9wZW47XG5cdFx0XHRsZXQgd2lraTtcblx0XHRcdGxldCBodG1sO1xuXHRcdFx0d2hpbGUgKChzdGFydCA9IHN0ci5pbmRleE9mKCdbWycsIHN1YnN0YXJ0KSkgIT09IC0xKSB7XG5cdFx0XHRcdGlmIChuZXcgUmVnRXhwKGBeKEltYWdlfEZpbGV8JHtJbnN0YS5jb25mLmxvY2FsZS5pbWFnZX0pOmAsICdpJykudGVzdChzdHIuc2xpY2Uoc3RhcnQgKyAyKSkpIHtcblx0XHRcdFx0XHRsb29wID0gdHJ1ZTtcblx0XHRcdFx0XHRzdWJzdGFydCA9IHN0YXJ0O1xuXHRcdFx0XHRcdGRvIHtcblx0XHRcdFx0XHRcdHN1YnN0YXJ0ICs9IDI7XG5cdFx0XHRcdFx0XHRjbG9zZSA9IHN0ci5pbmRleE9mKCddXScsIHN1YnN0YXJ0KTtcblx0XHRcdFx0XHRcdG9wZW4gPSBzdHIuaW5kZXhPZignW1snLCBzdWJzdGFydCk7XG5cdFx0XHRcdFx0XHRpZiAoY2xvc2UgPD0gb3BlbiB8fCBvcGVuID09PSAtMSkge1xuXHRcdFx0XHRcdFx0XHRpZiAoY2xvc2UgPT09IC0xKSB7XG5cdFx0XHRcdFx0XHRcdFx0cmV0dXJuIHN0cjtcblx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0XHRzdWJzdGFydCA9IGNsb3NlO1xuXHRcdFx0XHRcdFx0XHRpZiAobmVzdGxldikge1xuXHRcdFx0XHRcdFx0XHRcdG5lc3RsZXYtLTtcblx0XHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0XHR3aWtpID0gc3RyLnN1YnN0cmluZyhzdGFydCwgY2xvc2UgKyAyKTtcblx0XHRcdFx0XHRcdFx0XHRodG1sID0gcGFyc2VfaW1hZ2Uod2lraSk7XG5cdFx0XHRcdFx0XHRcdFx0c3RyID0gc3RyLnJlcGxhY2Uod2lraSwgaHRtbCk7XG5cdFx0XHRcdFx0XHRcdFx0c3Vic3RhcnQgPSBzdGFydCArIGh0bWwubGVuZ3RoO1xuXHRcdFx0XHRcdFx0XHRcdGxvb3AgPSBmYWxzZTtcblx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0c3Vic3RhcnQgPSBvcGVuO1xuXHRcdFx0XHRcdFx0XHRuZXN0bGV2Kys7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fSB3aGlsZSAobG9vcCk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHJldHVybiBzdHI7XG5cdFx0fTtcblx0XHQvLyB0aGUgb3V0cHV0IG9mIHRoaXMgZnVuY3Rpb24gZG9lc24ndCByZXNwZWN0IHRoZSBGSUxPIHN0cnVjdHVyZSBvZiBIVE1MXG5cdFx0Ly8gYnV0IHNpbmNlIG1vc3QgYnJvd3NlcnMgY2FuIGhhbmRsZSBpdCBJJ2xsIHNhdmUgbXlzZWxmIHRoZSBoYXNzbGVcblx0XHRjb25zdCBwYXJzZV9pbmxpbmVfZm9ybWF0dGluZyA9IChzdHIpID0+IHtcblx0XHRcdGxldCBlbTtcblx0XHRcdGxldCBzdDtcblx0XHRcdGxldCBpO1xuXHRcdFx0bGV0IGxpO1xuXHRcdFx0bGV0IG8gPSAnJztcblx0XHRcdHdoaWxlICgoaSA9IHN0ci5pbmRleE9mKFwiJydcIiwgbGkpKSArIDEpIHtcblx0XHRcdFx0byArPSBzdHIuc3Vic3RyaW5nKGxpLCBpKTtcblx0XHRcdFx0bGkgPSBpICsgMjtcblx0XHRcdFx0aWYgKHN0ci5jaGFyQXQoaSArIDIpID09PSBcIidcIikge1xuXHRcdFx0XHRcdGxpKys7XG5cdFx0XHRcdFx0c3QgPSAhc3Q7XG5cdFx0XHRcdFx0byArPSBzdCA/ICc8c3Ryb25nPicgOiAnPC9zdHJvbmc+Jztcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRlbSA9ICFlbTtcblx0XHRcdFx0XHRvICs9IGVtID8gJzxlbT4nIDogJzwvZW0+Jztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG8gKyBzdHIuc2xpY2UobGkpO1xuXHRcdH07XG5cdFx0Y29uc3QgcGFyc2VfaW5saW5lX3dpa2kgPSAoc3RyKSA9PiB7XG5cdFx0XHRzdHIgPSBwYXJzZV9pbmxpbmVfaW1hZ2VzKHN0cik7XG5cdFx0XHRzdHIgPSBwYXJzZV9pbmxpbmVfZm9ybWF0dGluZyhzdHIpO1xuXHRcdFx0Ly8gbWF0aFxuXHRcdFx0c3RyID0gc3RyLnJlcGxhY2UoLzxtYXRoPiguKj8pPFxcL21hdGg+L2dpLCAnJyk7XG5cdFx0XHQvLyBCdWlsZCBhIE1lZGlhd2lraS1mb3JtYXR0ZWQgZGF0ZSBzdHJpbmdcblx0XHRcdGxldCBkYXRlID0gbmV3IERhdGUoKTtcblx0XHRcdGxldCBtaW51dGVzID0gZGF0ZS5nZXRVVENNaW51dGVzKCk7XG5cdFx0XHRpZiAobWludXRlcyA8IDEwKSB7XG5cdFx0XHRcdG1pbnV0ZXMgPSBgMCR7bWludXRlc31gO1xuXHRcdFx0fVxuXHRcdFx0ZGF0ZSA9IGYoXG5cdFx0XHRcdCc/Oj8sID8gPyA/IChVVEMpJyxcblx0XHRcdFx0ZGF0ZS5nZXRVVENIb3VycygpLFxuXHRcdFx0XHRtaW51dGVzLFxuXHRcdFx0XHRkYXRlLmdldFVUQ0RhdGUoKSxcblx0XHRcdFx0SW5zdGEuY29uZi5sb2NhbGUubW9udGhzW2RhdGUuZ2V0VVRDTW9udGgoKV0sXG5cdFx0XHRcdGRhdGUuZ2V0VVRDRnVsbFllYXIoKVxuXHRcdFx0KTtcblx0XHRcdC8vIHRleHQgZm9ybWF0dGluZ1xuXHRcdFx0cmV0dXJuIChcblx0XHRcdFx0c3RyXG5cdFx0XHRcdFx0Ly8gc2lnbmF0dXJlc1xuXHRcdFx0XHRcdC5yZXBsYWNlKC9+ezV9KD8hfikvZywgZGF0ZSlcblx0XHRcdFx0XHQucmVwbGFjZSgvfns0fSg/IX4pL2csIGAke0luc3RhLmNvbmYudXNlci5uYW1lfSAke2RhdGV9YClcblx0XHRcdFx0XHQucmVwbGFjZSgvfnszfSg/IX4pL2csIEluc3RhLmNvbmYudXNlci5uYW1lKVxuXHRcdFx0XHRcdC8vIFtbOkNhdGVnb3J5Oi4uLl1dLCBbWzpJbWFnZTouLi5dXSwgZXRjLi4uXG5cdFx0XHRcdFx0LnJlcGxhY2UoXG5cdFx0XHRcdFx0XHRuZXcgUmVnRXhwKFxuXHRcdFx0XHRcdFx0XHRgXFxcXFtcXFxcWzooKD86JHtJbnN0YS5jb25mLmxvY2FsZS5jYXRlZ29yeX18SW1hZ2V8RmlsZXwke0luc3RhLmNvbmYubG9jYWxlLmltYWdlfXwke0luc3RhLmNvbmYud2lraS5pbnRlcndpa2l9KTpbXnxdKj8pXFxcXF1cXFxcXShcXFxcdyopYCxcblx0XHRcdFx0XHRcdFx0J2dpJ1xuXHRcdFx0XHRcdFx0KSxcblx0XHRcdFx0XHRcdChfJDAsICQxLCAkMikgPT4ge1xuXHRcdFx0XHRcdFx0XHRyZXR1cm4gZihcblx0XHRcdFx0XHRcdFx0XHRcIjxhIGhyZWY9Jz8nPj88L2E+XCIsXG5cdFx0XHRcdFx0XHRcdFx0SW5zdGEuY29uZi5wYXRocy5hcnRpY2xlcyArIGh0bWxlc2NhcGVfYXR0cigkMSksXG5cdFx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQxKSArIGh0bWxlc2NhcGVfdGV4dCgkMilcblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHQpXG5cdFx0XHRcdFx0Ly8gcmVtb3ZlIHN0cmFpZ2h0IGNhdGVnb3J5IGFuZCBpbnRlcndpa2kgdGFnc1xuXHRcdFx0XHRcdC5yZXBsYWNlKFxuXHRcdFx0XHRcdFx0bmV3IFJlZ0V4cChcblx0XHRcdFx0XHRcdFx0YFxcXFxbXFxcXFsoPzoke0luc3RhLmNvbmYubG9jYWxlLmNhdGVnb3J5fXwke0luc3RhLmNvbmYud2lraS5pbnRlcndpa2l9KTouKj9cXFxcXVxcXFxdYCxcblx0XHRcdFx0XHRcdFx0J2dpJ1xuXHRcdFx0XHRcdFx0KSxcblx0XHRcdFx0XHRcdCcnXG5cdFx0XHRcdFx0KVxuXHRcdFx0XHRcdC8vIFtbOkNhdGVnb3J5Oi4uLnxMaW5rc11dLCBbWzpJbWFnZTouLi58TGlua3NdXSwgZXRjLi4uXG5cdFx0XHRcdFx0LnJlcGxhY2UoXG5cdFx0XHRcdFx0XHRuZXcgUmVnRXhwKFxuXHRcdFx0XHRcdFx0XHRgXFxcXFtcXFxcWzooKD86JHtJbnN0YS5jb25mLmxvY2FsZS5jYXRlZ29yeX18SW1hZ2V8RmlsZXwke0luc3RhLmNvbmYubG9jYWxlLmltYWdlfXwke0luc3RhLmNvbmYud2lraS5pbnRlcndpa2l9KTouKj8pXFxcXHwoW15cXFxcXV0rPylcXFxcXVxcXFxdKFxcXFx3KilgLFxuXHRcdFx0XHRcdFx0XHQnZ2knXG5cdFx0XHRcdFx0XHQpLFxuXHRcdFx0XHRcdFx0KF8kMCwgJDEsICQyLCAkMykgPT4ge1xuXHRcdFx0XHRcdFx0XHRyZXR1cm4gZihcblx0XHRcdFx0XHRcdFx0XHRcIjxhIGhyZWY9Jz8nPj88L2E+XCIsXG5cdFx0XHRcdFx0XHRcdFx0SW5zdGEuY29uZi5wYXRocy5hcnRpY2xlcyArIGh0bWxlc2NhcGVfYXR0cigkMSksXG5cdFx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQyKSArIGh0bWxlc2NhcGVfdGV4dCgkMylcblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHQpXG5cdFx0XHRcdFx0Ly8gW1svUmVsYXRpdmUgbGlua3NdXVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9cXFtcXFsoXFwvW158XSo/KV1dL2csIChfJDAsICQxKSA9PiB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZihcIjxhIGhyZWY9Jz8nPj88L2E+XCIsIEluc3RhLmNvbmYuYmFzZVVybCArIGh0bWxlc2NhcGVfYXR0cigkMSksIGh0bWxlc2NhcGVfdGV4dCgkMSkpO1xuXHRcdFx0XHRcdH0pXG5cdFx0XHRcdFx0Ly8gW1svUmVwbGFjZWR8UmVsYXRpdmUgbGlua3NdXVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9cXFtcXFsoXFwvLio/KVxcfCguKz8pXV0vZywgKF8kMCwgJDEsICQyKSA9PiB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZihcIjxhIGhyZWY9Jz8nPj88L2E+XCIsIEluc3RhLmNvbmYuYmFzZVVybCArIGh0bWxlc2NhcGVfYXR0cigkMSksIGh0bWxlc2NhcGVfdGV4dCgkMikpO1xuXHRcdFx0XHRcdH0pXG5cdFx0XHRcdFx0Ly8gW1tDb21tb24gbGlua3NdXVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9cXFtcXFsoW15bfF0qPyldXShcXHcqKS9nLCAoXyQwLCAkMSwgJDIpID0+IHtcblx0XHRcdFx0XHRcdHJldHVybiBmKFxuXHRcdFx0XHRcdFx0XHRcIjxhIGhyZWY9Jz8nPj88L2E+XCIsXG5cdFx0XHRcdFx0XHRcdEluc3RhLmNvbmYucGF0aHMuYXJ0aWNsZXMgKyBodG1sZXNjYXBlX2F0dHIoJDEpLFxuXHRcdFx0XHRcdFx0XHRodG1sZXNjYXBlX3RleHQoJDEpICsgaHRtbGVzY2FwZV90ZXh0KCQyKVxuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHRcdC8vIFtbUmVwbGFjZWR8TGlua3NdXVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9cXFtcXFsoW15bXSo/KVxcfChbXlxcXV0rPyldXShcXHcqKS9nLCAoXyQwLCAkMSwgJDIsICQzKSA9PiB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZihcblx0XHRcdFx0XHRcdFx0XCI8YSBocmVmPSc/Jz4/PC9hPlwiLFxuXHRcdFx0XHRcdFx0XHRJbnN0YS5jb25mLnBhdGhzLmFydGljbGVzICsgaHRtbGVzY2FwZV9hdHRyKCQxKSxcblx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQyKSArIGh0bWxlc2NhcGVfdGV4dCgkMylcblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0fSlcblx0XHRcdFx0XHQvLyBbW1N0cmlwcGVkOk5hbWVzcGFjZXxOYW1lc3BhY2VdXVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9cXFtcXFsoW15cXF1dKj86KT8oLio/KSggKlxcKC4qP1xcKSk/XFx8XV0vZywgKF8kMCwgJDEsICQyLCAkMykgPT4ge1xuXHRcdFx0XHRcdFx0cmV0dXJuIGYoXG5cdFx0XHRcdFx0XHRcdFwiPGEgaHJlZj0nPyc+PzwvYT5cIixcblx0XHRcdFx0XHRcdFx0SW5zdGEuY29uZi5wYXRocy5hcnRpY2xlcyArIGh0bWxlc2NhcGVfYXR0cigkMSkgKyBodG1sZXNjYXBlX2F0dHIoJDIpICsgaHRtbGVzY2FwZV9hdHRyKCQzKSxcblx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQyKVxuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHRcdC8vIEV4dGVybmFsIGxpbmtzXG5cdFx0XHRcdFx0LnJlcGxhY2UoL1xcWyhodHRwcz98bmV3c3xmdHB8bWFpbHRvfGdvcGhlcnxpcmMpOihcXC8qKShbXlxcXV0qPykgKC4qPyldL2csIChfJDAsICQxLCAkMiwgJDMsICQ0KSA9PiB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZihcblx0XHRcdFx0XHRcdFx0XCI8YSBjbGFzcz0nZXh0ZXJuYWwnIGhyZWY9Jz86Pyc+PzwvYT5cIixcblx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV9hdHRyKCQxKSxcblx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV9hdHRyKCQyKSArIGh0bWxlc2NhcGVfYXR0cigkMyksXG5cdFx0XHRcdFx0XHRcdGh0bWxlc2NhcGVfdGV4dCgkNClcblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0fSlcblx0XHRcdFx0XHQucmVwbGFjZSgvXFxbaHR0cDpcXC9cXC8oLio/KV0vZywgKF8kMCwgJDEpID0+IHtcblx0XHRcdFx0XHRcdHJldHVybiBmKFwiPGEgY2xhc3M9J2V4dGVybmFsJyBocmVmPSdodHRwOi8vPyc+WyNdPC9hPlwiLCBodG1sZXNjYXBlX2F0dHIoJDEpKTtcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHRcdC5yZXBsYWNlKC9cXFsobmV3c3xmdHB8bWFpbHRvfGdvcGhlcnxpcmMpOihcXC8qKSguKj8pXS9nLCAoXyQwLCAkMSwgJDIsICQzKSA9PiB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZihcblx0XHRcdFx0XHRcdFx0XCI8YSBjbGFzcz0nZXh0ZXJuYWwnIGhyZWY9Jz86Pyc+Pzo/PC9hPlwiLFxuXHRcdFx0XHRcdFx0XHRodG1sZXNjYXBlX2F0dHIoJDEpLFxuXHRcdFx0XHRcdFx0XHRodG1sZXNjYXBlX2F0dHIoJDIpICsgaHRtbGVzY2FwZV9hdHRyKCQzKSxcblx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQxKSxcblx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQyKSArIGh0bWxlc2NhcGVfdGV4dCgkMylcblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0fSlcblx0XHRcdFx0XHQucmVwbGFjZShcblx0XHRcdFx0XHRcdC8oXnwgKShodHRwcz98bmV3c3xmdHB8bWFpbHRvfGdvcGhlcnxpcmMpOihcXC8qKShbXiAkXSpbXiAhJCwuOjs/XSkvZyxcblx0XHRcdFx0XHRcdChfJDAsICQxLCAkMiwgJDMsICQ0KSA9PiB7XG5cdFx0XHRcdFx0XHRcdHJldHVybiBmKFxuXHRcdFx0XHRcdFx0XHRcdFwiPzxhIGNsYXNzPSdleHRlcm5hbCcgaHJlZj0nPzo/Jz4/Oj88L2E+XCIsXG5cdFx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQxKSxcblx0XHRcdFx0XHRcdFx0XHRodG1sZXNjYXBlX2F0dHIoJDIpLFxuXHRcdFx0XHRcdFx0XHRcdGh0bWxlc2NhcGVfYXR0cigkMykgKyBodG1sZXNjYXBlX2F0dHIoJDQpLFxuXHRcdFx0XHRcdFx0XHRcdGh0bWxlc2NhcGVfdGV4dCgkMiksXG5cdFx0XHRcdFx0XHRcdFx0aHRtbGVzY2FwZV90ZXh0KCQzKSArIGh0bWxlc2NhcGVfdGV4dCgkNClcblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHQpXG5cdFx0XHRcdFx0LnJlcGxhY2UoJ19fTk9UT0NfXycsICcnKVxuXHRcdFx0XHRcdC5yZXBsYWNlKCdfX05PSU5ERVhfXycsICcnKVxuXHRcdFx0XHRcdC5yZXBsYWNlKCdfX0lOREVYX18nLCAnJylcblx0XHRcdFx0XHQucmVwbGFjZSgnX19OT0VESVRTRUNUSU9OX18nLCAnJylcblx0XHRcdCk7XG5cdFx0fTtcblx0XHQvLyBiZWdpbiBwYXJzaW5nXG5cdFx0Zm9yICg7IHJlbWFpbigpOykge1xuXHRcdFx0aWYgKGNvbXBhcmVMaW5lU3RyaW5nT3JSZWcoL14oPXsxLDZ9KSguKilcXDEoLiopJC8pKSB7XG5cdFx0XHRcdHAgPSAwO1xuXHRcdFx0XHRlbmRsKGYoJzxoPz4/PC9oPz4/JywgclsxXS5sZW5ndGgsIHBhcnNlX2lubGluZV9ub3dpa2koclsyXSksIHJbMV0ubGVuZ3RoLCByWzNdKSk7XG5cdFx0XHR9IGVsc2UgaWYgKGNvbXBhcmVMaW5lU3RyaW5nT3JSZWcoL15bIyo6O10vKSkge1xuXHRcdFx0XHRwID0gMDtcblx0XHRcdFx0cGFyc2VfbGlzdCgpO1xuXHRcdFx0fSBlbHNlIGlmIChjb21wYXJlTGluZVN0cmluZ09yUmVnKCcgJykpIHtcblx0XHRcdFx0cCA9IDA7XG5cdFx0XHRcdHBhcnNlX3ByZSgpO1xuXHRcdFx0fSBlbHNlIGlmIChjb21wYXJlTGluZVN0cmluZ09yUmVnKCd7fCcpKSB7XG5cdFx0XHRcdHAgPSAwO1xuXHRcdFx0XHRwYXJzZV90YWJsZSgpO1xuXHRcdFx0fSBlbHNlIGlmIChjb21wYXJlTGluZVN0cmluZ09yUmVnKC9eLS0tLSskLykpIHtcblx0XHRcdFx0cCA9IDA7XG5cdFx0XHRcdGVuZGwoJzxocj4nKTtcblx0XHRcdH0gZWxzZSBpZiAoY29tcGFyZUxpbmVTdHJpbmdPclJlZyhJbnN0YS5CTE9DS19JTUFHRSkpIHtcblx0XHRcdFx0cCA9IDA7XG5cdFx0XHRcdHBhcnNlX2Jsb2NrX2ltYWdlKCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHQvLyBoYW5kbGUgcGFyYWdyYXBoc1xuXHRcdFx0XHRpZiAoY29tcGFyZUxpbmVTdHJpbmcoJycpKSB7XG5cdFx0XHRcdFx0cCA9IHJlbWFpbigpID4gMSAmJiBsbFsxXSA9PT0gJyc7XG5cdFx0XHRcdFx0aWYgKHApIHtcblx0XHRcdFx0XHRcdGVuZGwoJzxwPjxicj4nKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0aWYgKCFwKSB7XG5cdFx0XHRcdFx0XHRwcygnPHA+Jyk7XG5cdFx0XHRcdFx0XHRwID0gMTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0cHMoYCR7cGFyc2VfaW5saW5lX25vd2lraShsbFswXSl9IGApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHNoKCk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiBvO1xuXHR9O1xuXHRjb25zdCB3aWtpMmh0bWwgPSAodHh0LCBiYXNldXJsKSA9PiB7XG5cdFx0SW5zdGEuY29uZi5iYXNlVXJsID0gYmFzZXVybDtcblx0XHRyZXR1cm4gSW5zdGEuY29udmVydCh0eHQpO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBsaXZlcHJldmlldy5qc1xuXHQvLyBTVEFSVEZJTEU6IHBhZ2VpbmZvLmpzXG5cdGNvbnN0IHBvcHVwRmlsdGVyUGFnZVNpemUgPSAoZGF0YSkgPT4ge1xuXHRcdHJldHVybiBmb3JtYXRCeXRlcyhkYXRhLmxlbmd0aCk7XG5cdH07XG5cdGNvbnN0IHBvcHVwRmlsdGVyQ291bnRMaW5rcyA9IChkYXRhKSA9PiB7XG5cdFx0Y29uc3QgbnVtID0gY291bnRMaW5rcyhkYXRhKTtcblx0XHRyZXR1cm4gYCR7U3RyaW5nKG51bSl9Jm5ic3A7JHtudW0gPT09IDEgPyBwb3B1cFN0cmluZygnd2lraUxpbmsnKSA6IHBvcHVwU3RyaW5nKCd3aWtpTGlua3MnKX1gO1xuXHR9O1xuXHRjb25zdCBwb3B1cEZpbHRlckNvdW50SW1hZ2VzID0gKGRhdGEpID0+IHtcblx0XHRjb25zdCBudW0gPSBjb3VudEltYWdlcyhkYXRhKTtcblx0XHRyZXR1cm4gYCR7U3RyaW5nKG51bSl9Jm5ic3A7JHtudW0gPT09IDEgPyBwb3B1cFN0cmluZygnaW1hZ2UnKSA6IHBvcHVwU3RyaW5nKCdpbWFnZXMnKX1gO1xuXHR9O1xuXHRjb25zdCBwb3B1cEZpbHRlckNvdW50Q2F0ZWdvcmllcyA9IChkYXRhKSA9PiB7XG5cdFx0Y29uc3QgbnVtID0gY291bnRDYXRlZ29yaWVzKGRhdGEpO1xuXHRcdHJldHVybiBgJHtTdHJpbmcobnVtKX0mbmJzcDske251bSA9PT0gMSA/IHBvcHVwU3RyaW5nKCdjYXRlZ29yeScpIDogcG9wdXBTdHJpbmcoJ2NhdGVnb3JpZXMnKX1gO1xuXHR9O1xuXHRjb25zdCBwb3B1cEZpbHRlckxhc3RNb2RpZmllZCA9IChfZGF0YSwgZG93bmxvYWQpID0+IHtcblx0XHRjb25zdCBsYXN0bW9kID0gZG93bmxvYWQubGFzdE1vZGlmaWVkO1xuXHRcdGNvbnN0IG5vdyA9IG5ldyBEYXRlKCk7XG5cdFx0Y29uc3QgYWdlID0gbm93IC0gbGFzdG1vZDtcblx0XHRpZiAobGFzdG1vZCAmJiBnZXRWYWx1ZU9mKCdwb3B1cExhc3RNb2RpZmllZCcpKSB7XG5cdFx0XHRyZXR1cm4gdHByaW50ZignJXMgb2xkJywgW2Zvcm1hdEFnZShhZ2UpXSkucmVwbGFjZSgvIC9nLCAnJm5ic3A7Jyk7XG5cdFx0fVxuXHRcdHJldHVybiAnJztcblx0fTtcblx0Y29uc3QgZm9ybWF0QWdlID0gKGFnZSkgPT4ge1xuXHRcdC8vIGNvZXJjZSBpbnRvIGEgbnVtYmVyXG5cdFx0bGV0IGEgPSAwICsgYWdlO1xuXHRcdGNvbnN0IGFhID0gYTtcblx0XHRjb25zdCBzZWNsZW4gPSAxMDAwO1xuXHRcdGNvbnN0IG1pbmxlbiA9IDYwICogc2VjbGVuO1xuXHRcdGNvbnN0IGhvdXJsZW4gPSA2MCAqIG1pbmxlbjtcblx0XHRjb25zdCBkYXlsZW4gPSAyNCAqIGhvdXJsZW47XG5cdFx0Y29uc3Qgd2Vla2xlbiA9IDcgKiBkYXlsZW47XG5cdFx0Y29uc3QgbnVtd2Vla3MgPSAoYSAtIChhICUgd2Vla2xlbikpIC8gd2Vla2xlbjtcblx0XHRhIC09IG51bXdlZWtzICogd2Vla2xlbjtcblx0XHRjb25zdCBzd2Vla3MgPSBhZGR1bml0KG51bXdlZWtzLCAnd2VlaycpO1xuXHRcdGNvbnN0IG51bWRheXMgPSAoYSAtIChhICUgZGF5bGVuKSkgLyBkYXlsZW47XG5cdFx0YSAtPSBudW1kYXlzICogZGF5bGVuO1xuXHRcdGNvbnN0IHNkYXlzID0gYWRkdW5pdChudW1kYXlzLCAnZGF5Jyk7XG5cdFx0Y29uc3QgbnVtaG91cnMgPSAoYSAtIChhICUgaG91cmxlbikpIC8gaG91cmxlbjtcblx0XHRhIC09IG51bWhvdXJzICogaG91cmxlbjtcblx0XHRjb25zdCBzaG91cnMgPSBhZGR1bml0KG51bWhvdXJzLCAnaG91cicpO1xuXHRcdGNvbnN0IG51bW1pbnMgPSAoYSAtIChhICUgbWlubGVuKSkgLyBtaW5sZW47XG5cdFx0YSAtPSBudW1taW5zICogbWlubGVuO1xuXHRcdGNvbnN0IHNtaW5zID0gYWRkdW5pdChudW1taW5zLCAnbWludXRlJyk7XG5cdFx0Y29uc3QgbnVtc2VjcyA9IChhIC0gKGEgJSBzZWNsZW4pKSAvIHNlY2xlbjtcblx0XHRhIC09IG51bXNlY3MgKiBzZWNsZW47XG5cdFx0Y29uc3Qgc3NlY3MgPSBhZGR1bml0KG51bXNlY3MsICdzZWNvbmQnKTtcblx0XHRpZiAoYWEgPiA0ICogd2Vla2xlbikge1xuXHRcdFx0cmV0dXJuIHN3ZWVrcztcblx0XHR9XG5cdFx0aWYgKGFhID4gd2Vla2xlbikge1xuXHRcdFx0cmV0dXJuIGAke3N3ZWVrc30gJHtzZGF5c31gO1xuXHRcdH1cblx0XHRpZiAoYWEgPiBkYXlsZW4pIHtcblx0XHRcdHJldHVybiBgJHtzZGF5c30gJHtzaG91cnN9YDtcblx0XHR9XG5cdFx0aWYgKGFhID4gNiAqIGhvdXJsZW4pIHtcblx0XHRcdHJldHVybiBzaG91cnM7XG5cdFx0fVxuXHRcdGlmIChhYSA+IGhvdXJsZW4pIHtcblx0XHRcdHJldHVybiBgJHtzaG91cnN9ICR7c21pbnN9YDtcblx0XHR9XG5cdFx0aWYgKGFhID4gMTAgKiBtaW5sZW4pIHtcblx0XHRcdHJldHVybiBzbWlucztcblx0XHR9XG5cdFx0aWYgKGFhID4gbWlubGVuKSB7XG5cdFx0XHRyZXR1cm4gYCR7c21pbnN9ICR7c3NlY3N9YDtcblx0XHR9XG5cdFx0cmV0dXJuIHNzZWNzO1xuXHR9O1xuXHRjb25zdCBhZGR1bml0ID0gKG51bSwgc3RyKSA9PiB7XG5cdFx0cmV0dXJuIGAke251bX0gJHtudW0gPT09IDEgPyBwb3B1cFN0cmluZyhzdHIpIDogcG9wdXBTdHJpbmcoYCR7c3RyfXNgKX1gO1xuXHR9O1xuXHRjb25zdCBydW5Qb3B1cEZpbHRlcnMgPSAobGlzdCwgZGF0YSwgZG93bmxvYWQpID0+IHtcblx0XHRjb25zdCByZXQgPSBbXTtcblx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgbGlzdCkge1xuXHRcdFx0aWYgKGVsZW1lbnQgJiYgdHlwZW9mIGVsZW1lbnQgPT09ICdmdW5jdGlvbicpIHtcblx0XHRcdFx0Y29uc3QgcyA9IGVsZW1lbnQoZGF0YSwgZG93bmxvYWQsIGRvd25sb2FkLm93bmVyLmFydGljbGUpO1xuXHRcdFx0XHRpZiAocykge1xuXHRcdFx0XHRcdHJldC5wdXNoKHMpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IGdldFBhZ2VJbmZvID0gKGRhdGEsIGRvd25sb2FkKSA9PiB7XG5cdFx0aWYgKCFkYXRhIHx8IGRhdGEubGVuZ3RoID09PSAwKSB7XG5cdFx0XHRyZXR1cm4gcG9wdXBTdHJpbmcoJ0VtcHR5IHBhZ2UnKTtcblx0XHR9XG5cdFx0Y29uc3QgcG9wdXBGaWx0ZXJzID0gZ2V0VmFsdWVPZigncG9wdXBGaWx0ZXJzJykgfHwgW107XG5cdFx0Y29uc3QgZXh0cmFQb3B1cEZpbHRlcnMgPSBnZXRWYWx1ZU9mKCdleHRyYVBvcHVwRmlsdGVycycpIHx8IFtdO1xuXHRcdGNvbnN0IHBhZ2VJbmZvQXJyYXkgPSBydW5Qb3B1cEZpbHRlcnMoWy4uLnBvcHVwRmlsdGVycywgLi4uZXh0cmFQb3B1cEZpbHRlcnNdLCBkYXRhLCBkb3dubG9hZCk7XG5cdFx0bGV0IHBhZ2VJbmZvID0gcGFnZUluZm9BcnJheS5qb2luKCcsICcpO1xuXHRcdGlmIChwYWdlSW5mbyAhPT0gJycpIHtcblx0XHRcdHBhZ2VJbmZvID0gdXBjYXNlRmlyc3QocGFnZUluZm8pO1xuXHRcdH1cblx0XHRyZXR1cm4gcGFnZUluZm87XG5cdH07XG5cdC8vIHRoaXMgY291bGQgYmUgaW1wcm92ZWQhXG5cdGNvbnN0IGNvdW50TGlua3MgPSAod2lraVRleHQpID0+IHtcblx0XHRyZXR1cm4gd2lraVRleHQuc3BsaXQoJ1tbJykubGVuZ3RoIC0gMTtcblx0fTtcblx0Ly8gaWYgTiA9ICMgbWF0Y2hlcywgbiA9ICMgYnJhY2tldHMsIHRoZW5cblx0Ly8gU3RyaW5nLnNwbGl0KHJlZ2V4KSBpbnRlcnNwZXJzZXMgdGhlIE4rMSBzcGxpdCBlbGVtZW50c1xuXHQvLyB3aXRoIE5uIG90aGVyIGVsZW1lbnRzLiBTbyB0b3RhbCBsZW5ndGggaXNcblx0Ly8gTD0gTisxICsgTm4gPSBOKG4rMSkrMS4gU28gTj0oTC0xKS8obisxKS5cblx0Y29uc3QgY291bnRJbWFnZXMgPSAod2lraVRleHQpID0+IHtcblx0XHRyZXR1cm4gKHdpa2lUZXh0LnNwbGl0KHBnLnJlLmltYWdlKS5sZW5ndGggLSAxKSAvIChwZy5yZS5pbWFnZUJyYWNrZXRDb3VudCArIDEpO1xuXHR9O1xuXHRjb25zdCBjb3VudENhdGVnb3JpZXMgPSAod2lraVRleHQpID0+IHtcblx0XHRyZXR1cm4gKHdpa2lUZXh0LnNwbGl0KHBnLnJlLmNhdGVnb3J5KS5sZW5ndGggLSAxKSAvIChwZy5yZS5jYXRlZ29yeUJyYWNrZXRDb3VudCArIDEpO1xuXHR9O1xuXHRjb25zdCBwb3B1cEZpbHRlclN0dWJEZXRlY3QgPSAoZGF0YSwgX2Rvd25sb2FkLCBhcnRpY2xlKSA9PiB7XG5cdFx0Y29uc3QgY291bnRzID0gc3R1YkNvdW50KGRhdGEsIGFydGljbGUpO1xuXHRcdGlmIChjb3VudHMucmVhbCkge1xuXHRcdFx0cmV0dXJuIHBvcHVwU3RyaW5nKCdzdHViJyk7XG5cdFx0fVxuXHRcdGlmIChjb3VudHMuc2VjdCkge1xuXHRcdFx0cmV0dXJuIHBvcHVwU3RyaW5nKCdzZWN0aW9uIHN0dWInKTtcblx0XHR9XG5cdFx0cmV0dXJuICcnO1xuXHR9O1xuXHRjb25zdCBwb3B1cEZpbHRlckRpc2FtYmlnRGV0ZWN0ID0gKGRhdGEsIF9kb3dubG9hZCwgYXJ0aWNsZSkgPT4ge1xuXHRcdGlmICghZ2V0VmFsdWVPZigncG9wdXBBbGxEYWJzU3R1YnMnKSAmJiBhcnRpY2xlLm5hbWVzcGFjZSgpKSB7XG5cdFx0XHRyZXR1cm4gJyc7XG5cdFx0fVxuXHRcdHJldHVybiBpc0Rpc2FtYmlnKGRhdGEsIGFydGljbGUpID8gcG9wdXBTdHJpbmcoJ2Rpc2FtYmlnJykgOiAnJztcblx0fTtcblx0Y29uc3QgZm9ybWF0Qnl0ZXMgPSAobnVtKSA9PiB7XG5cdFx0cmV0dXJuIG51bSA+IDk0OSA/IE1hdGgucm91bmQobnVtIC8gMTAwKSAvIDEwICsgcG9wdXBTdHJpbmcoJ2tCJykgOiBgJHtudW19Jm5ic3A7JHtwb3B1cFN0cmluZygnYnl0ZXMnKX1gO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBwYWdlaW5mby5qc1xuXHQvLyBTVEFSVEZJTEU6IHRpdGxlcy5qc1xuXHQvKipcblx0ICogQGZpbGVvdmVydmlldyBEZWZpbmVzIHRoZSB7QHNvdXJjZSBUaXRsZX0gY2xhc3MsIGFuZCBhc3NvY2lhdGVkIGNydWZ0eSBmdW5jdGlvbnMuXG5cdCAqXG5cdCAqIDxjb2RlPlRpdGxlPC9jb2RlPiBkZWFscyB3aXRoIGFydGljbGUgdGl0bGVzIGFuZCB0aGVpciB2YXJpb3VzXG5cdCAqIGZvcm1zLiAge0Bzb3VyY2UgU3RyaW5nd3JhcHBlcn0gaXMgdGhlIHBhcmVudCBjbGFzcyBvZlxuXHQgKiA8Y29kZT5UaXRsZTwvY29kZT4sIHdoaWNoIGV4aXN0cyBzaW1wbHkgdG8gbWFrZSB0aGluZ3MgYSBsaXR0bGVcblx0ICogbmVhdGVyLlxuXHQgKi9cblx0LyoqXG5cdCAqIENyZWF0ZXMgYSBuZXcgU3RyaW5nd3JhcHBlci5cblx0ICpcblx0ICogQGNvbnN0cnVjdG9yXG5cdCAqXG5cdCAqIEBjbGFzcyB0aGUgU3RyaW5nd3JhcHBlciBjbGFzcy4gVGhpcyBiYXNlIGNsYXNzIGlzIG5vdCByZWFsbHlcblx0ICogdXNlZnVsIG9uIGl0cyBvd247IGl0IGp1c3Qgd3JhcHMgdmFyaW91cyBjb21tb24gc3RyaW5nIG9wZXJhdGlvbnMuXG5cdCAqL1xuXHRjb25zdCBTdHJpbmd3cmFwcGVyID0gZnVuY3Rpb24gU3RyaW5nd3JhcHBlcigpIHtcblx0XHQvKipcblx0XHQgKiBXcmFwcGVyIGZvciB0aGlzLnRvU3RyaW5nKCkuaW5kZXhPZigpXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge3N0cmluZ30geFxuXHRcdCAqIEB0eXBlIGludGVnZXJcblx0XHQgKi9cblx0XHR0aGlzLmluZGV4T2YgPSBmdW5jdGlvbiAoeCkge1xuXHRcdFx0cmV0dXJuIHRoaXMudG9TdHJpbmcoKS5pbmRleE9mKHgpO1xuXHRcdH07XG5cdFx0LyoqXG5cdFx0ICogUmV0dXJucyB0aGlzLnZhbHVlLlxuXHRcdCAqXG5cdFx0ICogQHR5cGUgU3RyaW5nXG5cdFx0ICovXG5cdFx0dGhpcy50b1N0cmluZyA9IGZ1bmN0aW9uICgpIHtcblx0XHRcdHJldHVybiB0aGlzLnZhbHVlO1xuXHRcdH07XG5cdFx0LyoqXG5cdFx0ICogV3JhcHBlciBmb3Ige0Bzb3VyY2UgU3RyaW5nI3BhcmVuU3BsaXR9IGFwcGxpZWQgdG8gdGhpcy50b1N0cmluZygpXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge1JlZ0V4cH0geFxuXHRcdCAqIEB0eXBlIEFycmF5XG5cdFx0ICovXG5cdFx0dGhpcy5zcGxpdCA9IGZ1bmN0aW9uICh4KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy50b1N0cmluZygpLnNwbGl0KHgpO1xuXHRcdH07XG5cdFx0LyoqXG5cdFx0ICogV3JhcHBlciBmb3IgdGhpcy50b1N0cmluZygpLnN1YnN0cmluZygpXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge3N0cmluZ30geFxuXHRcdCAqIEBwYXJhbSB7c3RyaW5nfSB5IChvcHRpb25hbClcblx0XHQgKiBAdHlwZSBTdHJpbmdcblx0XHQgKi9cblx0XHR0aGlzLnN1YnN0cmluZyA9IGZ1bmN0aW9uICh4LCB5KSB7XG5cdFx0XHRpZiAoeSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdHJldHVybiB0aGlzLnRvU3RyaW5nKCkuc2xpY2UoTWF0aC5tYXgoMCwgeCkpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXMudG9TdHJpbmcoKS5zdWJzdHJpbmcoeCwgeSk7XG5cdFx0fTtcblx0XHQvKipcblx0XHQgKiBXcmFwcGVyIGZvciB0aGlzLnRvU3RyaW5nKCkuc3BsaXQoKVxuXHRcdCAqXG5cdFx0ICogQHBhcmFtIHtzdHJpbmd9IHhcblx0XHQgKiBAdHlwZSBBcnJheVxuXHRcdCAqL1xuXHRcdHRoaXMuc3BsaXQgPSBmdW5jdGlvbiAoeCkge1xuXHRcdFx0cmV0dXJuIHRoaXMudG9TdHJpbmcoKS5zcGxpdCh4KTtcblx0XHR9O1xuXHRcdC8qKlxuXHRcdCAqIFdyYXBwZXIgZm9yIHRoaXMudG9TdHJpbmcoKS5yZXBsYWNlKClcblx0XHQgKlxuXHRcdCAqIEBwYXJhbSB7c3RyaW5nfSB4XG5cdFx0ICogQHBhcmFtIHtzdHJpbmd9IHlcblx0XHQgKiBAdHlwZSBTdHJpbmdcblx0XHQgKi9cblx0XHR0aGlzLnJlcGxhY2UgPSBmdW5jdGlvbiAoeCwgeSkge1xuXHRcdFx0cmV0dXJuIHRoaXMudG9TdHJpbmcoKS5yZXBsYWNlKHgsIHkpO1xuXHRcdH07XG5cdH07XG5cdC8qKlxuXHQgKiBDcmVhdGVzIGEgbmV3IDxjb2RlPlRpdGxlPC9jb2RlPi5cblx0ICpcblx0ICogQGNvbnN0cnVjdG9yXG5cdCAqXG5cdCAqIEBjbGFzcyBUaGUgVGl0bGUgY2xhc3MuIEhvbGRzIGFydGljbGUgdGl0bGVzIGFuZCBjb252ZXJ0cyB0aGVtIGludG9cblx0ICogdmFyaW91cyBmb3Jtcy4gQWxzbyBkZWFscyB3aXRoIGFuY2hvcnMsIGJ5IHdoaWNoIHdlIG1lYW4gdGhlIGJpdHNcblx0ICogb2YgdGhlIGFydGljbGUgVVJMIGFmdGVyIGEgIyBjaGFyYWN0ZXIsIHJlcHJlc2VudGluZyBsb2NhdGlvbnNcblx0ICogd2l0aGluIGFuIGFydGljbGUuXG5cdCAqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSB2YWx1ZSBUaGUgaW5pdGlhbCB2YWx1ZSB0byBhc3NpZ24gdG8gdGhlXG5cdCAqIGFydGljbGUuIFRoaXMgbXVzdCBiZSB0aGUgY2Fub25pY2FsIHRpdGxlIChzZWUge0BsaW5rXG5cdCAqIFRpdGxlI3ZhbHVlfS4gT21pdCB0aGlzIGluIHRoZSBjb25zdHJ1Y3RvciBhbmQgdXNlIGFub3RoZXIgZnVuY3Rpb25cblx0ICogdG8gc2V0IHRoZSB0aXRsZSBpZiB0aGlzIGlzIHVuYXZhaWxhYmxlLlxuXHQgKi9cblx0Y2xhc3MgVGl0bGUgZXh0ZW5kcyBTdHJpbmd3cmFwcGVyIHtcblx0XHRjb25zdHJ1Y3Rvcih2YWwpIHtcblx0XHRcdHN1cGVyKCk7XG5cdFx0XHQvKipcblx0XHRcdCAqIFRoZSBjYW5vbmljYWwgYXJ0aWNsZSB0aXRsZS4gVGhpcyBtdXN0IGJlIGluIFVURi04IHdpdGggbm9cblx0XHRcdCAqIGVudGl0aWVzLCBlc2NhcGluZyBvciBuYXN0aWVzLiBBbHNvLCB1bmRlcnNjb3JlcyBzaG91bGQgYmVcblx0XHRcdCAqIHJlcGxhY2VkIHdpdGggc3BhY2VzLlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIFN0cmluZ1xuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy52YWx1ZSA9IG51bGw7XG5cdFx0XHQvKipcblx0XHRcdCAqIFRoZSBjYW5vbmljYWwgZm9ybSBvZiB0aGUgYW5jaG9yLiBUaGlzIHNob3VsZCBiZSBleGFjdGx5IGFzXG5cdFx0XHQgKiBpdCBhcHBlYXJzIGluIHRoZSBVUkwsIGkuZS4gd2l0aCB0aGUgLkMzLjBBIGJpdHMgaW4uXG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgU3RyaW5nXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuYW5jaG9yID0gJyc7XG5cdFx0XHR0aGlzLnNldFV0Zih2YWwpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBSZXR1cm5zIHRoZSBjYW5vbmljYWwgcmVwcmVzZW50YXRpb24gb2YgdGhlIGFydGljbGUgdGl0bGUsIG9wdGlvbmFsbHkgd2l0aG91dCBhbmNob3IuXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge2Jvb2xlYW59IG9taXRBbmNob3Jcblx0XHQgKiBAZml4bWUgRGVjaWRlIHNwZWNzIGZvciBhbmNob3Jcblx0XHQgKiBAcmV0dXJuIFN0cmluZyBUaGUgYXJ0aWNsZSB0aXRsZSBhbmQgdGhlIGFuY2hvci5cblx0XHQgKi9cblx0XHR0b1N0cmluZyhvbWl0QW5jaG9yKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy52YWx1ZSArICghb21pdEFuY2hvciAmJiB0aGlzLmFuY2hvciA/IGAjJHt0aGlzLmFuY2hvclN0cmluZygpfWAgOiAnJyk7XG5cdFx0fVxuXHRcdGFuY2hvclN0cmluZygpIHtcblx0XHRcdGlmICghdGhpcy5hbmNob3IpIHtcblx0XHRcdFx0cmV0dXJuICcnO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3Qgc3BsaXQgPSB0aGlzLmFuY2hvci5zcGxpdCgvKCg/OlxcLltcXGRBLUZdezJ9KSspLyk7XG5cdFx0XHRjb25zdCBsZW4gPSBzcGxpdC5sZW5ndGg7XG5cdFx0XHRsZXQgdmFsdWU7XG5cdFx0XHRmb3IgKGxldCBqID0gMTsgaiA8IGxlbjsgaiArPSAyKSB7XG5cdFx0XHRcdC8vIEZJWE1FIHMvZGVjb2RlVVJJL2RlY29kZVVSSUNvbXBvbmVudC9nID9cblx0XHRcdFx0dmFsdWUgPSBzcGxpdFtqXS5zcGxpdCgnLicpLmpvaW4oJyUnKTtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHR2YWx1ZSA9IGRlY29kZVVSSUNvbXBvbmVudCh2YWx1ZSk7XG5cdFx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRcdC8vIGNhbm5vdCBkZWNvZGVcblx0XHRcdFx0fVxuXHRcdFx0XHRzcGxpdFtqXSA9IHZhbHVlLnNwbGl0KCdfJykuam9pbignICcpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHNwbGl0LmpvaW4oJycpO1xuXHRcdH1cblx0XHR1cmxBbmNob3IoKSB7XG5cdFx0XHRjb25zdCBzcGxpdCA9IHRoaXMuYW5jaG9yLnNwbGl0KCcvKCg/OlslXVswLTlBLUZdezJ9KSspLycpO1xuXHRcdFx0Y29uc3QgbGVuID0gc3BsaXQubGVuZ3RoO1xuXHRcdFx0Zm9yIChsZXQgaiA9IDE7IGogPCBsZW47IGogKz0gMikge1xuXHRcdFx0XHRzcGxpdFtqXSA9IHNwbGl0W2pdLnNwbGl0KCclJykuam9pbignLicpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHNwbGl0LmpvaW4oJycpO1xuXHRcdH1cblx0XHRhbmNob3JGcm9tVXRmKHN0cikge1xuXHRcdFx0dGhpcy5hbmNob3IgPSBlbmNvZGVVUklDb21wb25lbnQoc3RyLnNwbGl0KCcgJykuam9pbignXycpKVxuXHRcdFx0XHQuc3BsaXQoJyUzQScpXG5cdFx0XHRcdC5qb2luKCc6Jylcblx0XHRcdFx0LnNwbGl0KFwiJ1wiKVxuXHRcdFx0XHQuam9pbignJTI3Jylcblx0XHRcdFx0LnNwbGl0KCclJylcblx0XHRcdFx0LmpvaW4oJy4nKTtcblx0XHR9XG5cdFx0ZnJvbVVSTChoKSB7XG5cdFx0XHRpZiAodHlwZW9mIGggIT09ICdzdHJpbmcnKSB7XG5cdFx0XHRcdHRoaXMudmFsdWUgPSBudWxsO1xuXHRcdFx0XHRyZXR1cm4gdGhpcztcblx0XHRcdH1cblx0XHRcdC8vIE5PVEUgOiBwbGF5aW5nIHdpdGggZGVjb2RlVVJJLCBlbmNvZGVVUkksIGVzY2FwZSwgdW5lc2NhcGUsXG5cdFx0XHQvLyB3ZSBzZWVtIHRvIGJlIGFibGUgdG8gcmVwbGljYXRlIHRoZSBJRSBib3JrZWQgZW5jb2Rpbmdcblx0XHRcdC8vIElFIGRvZXNuJ3QgZG8gdGhpcyBuZXctZmFuZ2xlZCB1dGYtOCB0aGluZy5cblx0XHRcdC8vIGFuZCBpdCdzIHdvcnNlIHRoYW4gdGhhdC5cblx0XHRcdC8vIElFIHNlZW1zIHRvIHRyZWF0IHRoZSBxdWVyeSBzdHJpbmcgZGlmZmVyZW50bHkgdG8gdGhlIHJlc3Qgb2YgdGhlIHVybFxuXHRcdFx0Ly8gdGhlIHF1ZXJ5IGlzIHRyZWF0ZWQgYXMgYm9uYS1maWRlIHV0ZjgsIGJ1dCB0aGUgZmlyc3QgYml0IG9mIHRoZSB1cmwgaXMgcGlzc2VkIGFyb3VuZCB3aXRoXG5cdFx0XHQvLyB3ZSBmaXggdXAgJiBmb3IgYWxsIGJyb3dzZXJzLCBqdXN0IGluIGNhc2UuXG5cdFx0XHRjb25zdCBzcGxpdHRlZCA9IGguc3BsaXQoJz8nKTtcblx0XHRcdHNwbGl0dGVkWzBdID0gc3BsaXR0ZWRbMF0uc3BsaXQoJyYnKS5qb2luKCclMjYnKTtcblx0XHRcdGggPSBzcGxpdHRlZC5qb2luKCc/Jyk7XG5cdFx0XHRjb25zdCBjb250cmlicyA9IHBnLnJlLmNvbnRyaWJzLmV4ZWMoaCk7XG5cdFx0XHRpZiAoY29udHJpYnMpIHtcblx0XHRcdFx0aWYgKGNvbnRyaWJzWzFdID09PSAndGl0bGU9Jykge1xuXHRcdFx0XHRcdGNvbnRyaWJzWzNdID0gY29udHJpYnNbM10uc3BsaXQoJysnKS5qb2luKCcgJyk7XG5cdFx0XHRcdH1cblx0XHRcdFx0Y29uc3QgdSA9IG5ldyBUaXRsZShjb250cmlic1szXSk7XG5cdFx0XHRcdHRoaXMuc2V0VXRmKFxuXHRcdFx0XHRcdFRpdGxlLmRlY29kZU5hc3RpZXMoYCR7bXcuY29uZmlnLmdldCgnd2dGb3JtYXR0ZWROYW1lc3BhY2VzJylbcGcubnNVc2VySWRdfToke3Uuc3RyaXBOYW1lc3BhY2UoKX1gKVxuXHRcdFx0XHQpO1xuXHRcdFx0XHRyZXR1cm4gdGhpcztcblx0XHRcdH1cblx0XHRcdGNvbnN0IGVtYWlsID0gcGcucmUuZW1haWwuZXhlYyhoKTtcblx0XHRcdGlmIChlbWFpbCkge1xuXHRcdFx0XHR0aGlzLnNldFV0Zihcblx0XHRcdFx0XHRUaXRsZS5kZWNvZGVOYXN0aWVzKFxuXHRcdFx0XHRcdFx0YCR7bXcuY29uZmlnLmdldCgnd2dGb3JtYXR0ZWROYW1lc3BhY2VzJylbcGcubnNVc2VySWRdfToke25ldyBUaXRsZShlbWFpbFszXSkuc3RyaXBOYW1lc3BhY2UoKX1gXG5cdFx0XHRcdFx0KVxuXHRcdFx0XHQpO1xuXHRcdFx0XHRyZXR1cm4gdGhpcztcblx0XHRcdH1cblx0XHRcdGNvbnN0IGJhY2tsaW5rcyA9IHBnLnJlLmJhY2tsaW5rcy5leGVjKGgpO1xuXHRcdFx0aWYgKGJhY2tsaW5rcykge1xuXHRcdFx0XHR0aGlzLnNldFV0ZihUaXRsZS5kZWNvZGVOYXN0aWVzKG5ldyBUaXRsZShiYWNrbGlua3NbM10pKSk7XG5cdFx0XHRcdHJldHVybiB0aGlzO1xuXHRcdFx0fVxuXHRcdFx0Ly8gQSBkdW1teSB0aXRsZSBvYmplY3QgZm9yIGEgU3BlY2lhbDpEaWZmIGxpbmsuXG5cdFx0XHRjb25zdCBzcGVjaWFsZGlmZiA9IHBnLnJlLnNwZWNpYWxkaWZmLmV4ZWMoaCk7XG5cdFx0XHRpZiAoc3BlY2lhbGRpZmYpIHtcblx0XHRcdFx0dGhpcy5zZXRVdGYoXG5cdFx0XHRcdFx0VGl0bGUuZGVjb2RlTmFzdGllcyhuZXcgVGl0bGUoYCR7bXcuY29uZmlnLmdldCgnd2dGb3JtYXR0ZWROYW1lc3BhY2VzJylbcGcubnNTcGVjaWFsSWRdfTpEaWZmYCkpXG5cdFx0XHRcdCk7XG5cdFx0XHRcdHJldHVybiB0aGlzO1xuXHRcdFx0fVxuXHRcdFx0Ly8gbm8gbW9yZSBzcGVjaWFsIGNhc2VzIHRvIGNoZWNrIC0tXG5cdFx0XHQvLyBob3BlZnVsbHkgaXQncyBub3QgYSBkaXNndWlzZWQgdXNlci1yZWxhdGVkIG9yIHNwZWNpYWxseSB0cmVhdGVkIHNwZWNpYWwgcGFnZVxuXHRcdFx0Ly8gSW5jbHVkZXMgcmVmZXJlbmNlc1xuXHRcdFx0Y29uc3QgbSA9IHBnLnJlLm1haW4uZXhlYyhoKTtcblx0XHRcdGlmIChtID09PSBudWxsKSB7XG5cdFx0XHRcdHRoaXMudmFsdWUgPSBudWxsO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y29uc3QgZnJvbUJvdEludGVyZmFjZSA9IC9cXD8oLismKT90aXRsZT0vLnRlc3QoaCk7XG5cdFx0XHRcdGlmIChmcm9tQm90SW50ZXJmYWNlKSB7XG5cdFx0XHRcdFx0bVsyXSA9IG1bMl0uc3BsaXQoJysnKS5qb2luKCdfJyk7XG5cdFx0XHRcdH1cblx0XHRcdFx0Y29uc3QgZXh0cmFjdGVkID0gbVsyXSArIChtWzNdID8gYCMke21bM119YCA6ICcnKTtcblx0XHRcdFx0aWYgKHBnLmZsYWcuaXNTYWZhcmkgJiYgLyUyNVtcXGRBLUZhLWZdezJ9Ly50ZXN0KGV4dHJhY3RlZCkpIHtcblx0XHRcdFx0XHQvLyBGaXggU2FmYXJpIGlzc3VlXG5cdFx0XHRcdFx0Ly8gU2FmYXJpIHNvbWV0aW1lcyBlbmNvZGVzICUgYXMgJTI1IGluIFVURi04IGVuY29kZWQgc3RyaW5ncyBsaWtlICVFNSVBMyAtPiAlMjVFNSUyNUEzLlxuXHRcdFx0XHRcdHRoaXMuc2V0VXRmKGRlY29kZVVSSUNvbXBvbmVudCh1bmVzY2FwZShleHRyYWN0ZWQpKSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dGhpcy5zZXRVdGYoVGl0bGUuZGVjb2RlTmFzdGllcyhleHRyYWN0ZWQpKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXM7XG5cdFx0fVxuXHRcdHN0YXRpYyBkZWNvZGVOYXN0aWVzKHR4dCkge1xuXHRcdFx0Ly8gbXlEZWNvZGVVUkkgdXNlcyBkZWNvZGVFeHRyYXMsIHdoaWNoIHJlbW92ZXMgXyxcblx0XHRcdC8vIHRodXMgcnVpbmluZyBjaXRhdGlvbnMgcHJldmlld3MsIHdoaWNoIGFyZSBmb3JtYXRlZCBhcyBcImNpdGVfbm90ZS0xXCJcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGxldCByZXQgPSBkZWNvZGVVUkkoVGl0bGUuZGVjb2RlRXNjYXBlcyh0eHQpKTtcblx0XHRcdFx0cmV0ID0gcmV0LnJlcGxhY2UoL1sgX10qJC8sICcnKTtcblx0XHRcdFx0cmV0dXJuIHJldDtcblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRyZXR1cm4gdHh0OyAvLyBjYW5ub3QgZGVjb2RlXG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8vIERlY29kZSB2YWxpZCAlLWVuY29kaW5ncywgb3RoZXJ3aXNlIGVzY2FwZSB0aGVtXG5cdFx0c3RhdGljIGRlY29kZUVzY2FwZXModHh0KSB7XG5cdFx0XHRjb25zdCBzcGxpdCA9IHR4dC5zcGxpdCgvKCg/OiVbXFxkQS1GYS1mXXsyfSkrKS8pO1xuXHRcdFx0Y29uc3QgbGVuID0gc3BsaXQubGVuZ3RoO1xuXHRcdFx0Ly8gTm8gJS1lbmNvZGVkIGl0ZW1zIGZvdW5kLCBzbyByZXBsYWNlIHRoZSBsaXRlcmFsICVcblx0XHRcdGlmIChsZW4gPT09IDEpIHtcblx0XHRcdFx0cmV0dXJuIHNwbGl0WzBdLnJlcGxhY2UoLyUoPyFbXFxkQS1GYS1mXXsyfSkvZywgJyUyNScpO1xuXHRcdFx0fVxuXHRcdFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBsZW47IGkgKz0gMikge1xuXHRcdFx0XHRzcGxpdFtpXSA9IGRlY29kZVVSSUNvbXBvbmVudChzcGxpdFtpXSk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gc3BsaXQuam9pbignJyk7XG5cdFx0fVxuXHRcdGZyb21BbmNob3IoYSkge1xuXHRcdFx0aWYgKCFhKSB7XG5cdFx0XHRcdHRoaXMudmFsdWUgPSBudWxsO1xuXHRcdFx0XHRyZXR1cm4gdGhpcztcblx0XHRcdH1cblx0XHRcdHJldHVybiB0aGlzLmZyb21VUkwoYS5ocmVmKTtcblx0XHR9XG5cdFx0ZnJvbVdpa2lUZXh0KHR4dCkge1xuXHRcdFx0Ly8gRklYTUUgLSB0ZXN0aW5nIG5lZWRlZFxuXHRcdFx0dHh0ID0gbXlEZWNvZGVVUkkodHh0KTtcblx0XHRcdHRoaXMuc2V0VXRmKHR4dCk7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0aGludFZhbHVlKCkge1xuXHRcdFx0aWYgKCF0aGlzLnZhbHVlKSB7XG5cdFx0XHRcdHJldHVybiAnJztcblx0XHRcdH1cblx0XHRcdHJldHVybiBzYWZlRGVjb2RlVVJJKHRoaXMudmFsdWUpO1xuXHRcdH1cblx0XHR0b1VzZXJOYW1lKHdpdGhOcykge1xuXHRcdFx0aWYgKHRoaXMubmFtZXNwYWNlSWQoKSAhPT0gcGcubnNVc2VySWQgJiYgdGhpcy5uYW1lc3BhY2VJZCgpICE9PSBwZy5uc1VzZXJ0YWxrSWQpIHtcblx0XHRcdFx0dGhpcy52YWx1ZSA9IG51bGw7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdHRoaXMudmFsdWUgPVxuXHRcdFx0XHQod2l0aE5zID8gYCR7bXcuY29uZmlnLmdldCgnd2dGb3JtYXR0ZWROYW1lc3BhY2VzJylbcGcubnNVc2VySWRdfTpgIDogJycpICtcblx0XHRcdFx0dGhpcy5zdHJpcE5hbWVzcGFjZSgpLnNwbGl0KCcvJylbMF07XG5cdFx0fVxuXHRcdHVzZXJOYW1lKHdpdGhOcykge1xuXHRcdFx0Y29uc3QgdCA9IG5ldyBUaXRsZSh0aGlzLnZhbHVlKTtcblx0XHRcdHQudG9Vc2VyTmFtZSh3aXRoTnMpO1xuXHRcdFx0aWYgKHQudmFsdWUpIHtcblx0XHRcdFx0cmV0dXJuIHQ7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0dG9UYWxrUGFnZSgpIHtcblx0XHRcdC8vIGNvbnZlcnQgYXJ0aWNsZSB0byBhIHRhbGsgcGFnZSwgb3IgaWYgd2UgY2FuJ3QsIHJldHVybiBudWxsXG5cdFx0XHQvLyBJbiBvdGhlciB3b3JkczogcmV0dXJuIG51bGwgaWYgdGhpcyBBTFJFQURZIElTIGEgdGFsayBwYWdlXG5cdFx0XHQvLyBhbmQgcmV0dXJuIHRoZSBjb3JyZXNwb25kaW5nIHRhbGsgcGFnZSBvdGhlcndpc2Vcblx0XHRcdC8vXG5cdFx0XHQvLyBQZXIge0BsaW5rIGh0dHBzOi8vd3d3Lm1lZGlhd2lraS5vcmcvd2lraS9NYW51YWw6TmFtZXNwYWNlI1N1YmplY3RfYW5kX3RhbGtfbmFtZXNwYWNlc31cblx0XHRcdC8vICogQWxsIGRpc2N1c3Npb24gbmFtZXNwYWNlcyBoYXZlIG9kZC1pbnRlZ2VyIGluZGljZXNcblx0XHRcdC8vICogVGhlIGRpc2N1c3Npb24gbmFtZXNwYWNlIGluZGV4IGZvciBhIHNwZWNpZmljIG5hbWVzcGFjZSB3aXRoIGluZGV4IG4gaXMgbiArIDFcblx0XHRcdGlmICh0aGlzLnZhbHVlID09PSBudWxsKSB7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgbmFtZXNwYWNlSWQgPSB0aGlzLm5hbWVzcGFjZUlkKCk7XG5cdFx0XHRpZiAobmFtZXNwYWNlSWQgPj0gMCAmJiBuYW1lc3BhY2VJZCAlIDIgPT09IDApIHtcblx0XHRcdFx0Ly8gbm9uLXNwZWNpYWwgYW5kIHN1YmplY3QgbmFtZXNwYWNlXG5cdFx0XHRcdGNvbnN0IGxvY2FsaXplZE5hbWVzcGFjZSA9IG13LmNvbmZpZy5nZXQoJ3dnRm9ybWF0dGVkTmFtZXNwYWNlcycpW25hbWVzcGFjZUlkICsgMV07XG5cdFx0XHRcdGlmIChsb2NhbGl6ZWROYW1lc3BhY2UgIT09IHVuZGVmaW5lZCkge1xuXHRcdFx0XHRcdHRoaXMudmFsdWUgPVxuXHRcdFx0XHRcdFx0bG9jYWxpemVkTmFtZXNwYWNlID09PSAnJ1xuXHRcdFx0XHRcdFx0XHQ/IHRoaXMuc3RyaXBOYW1lc3BhY2UoKVxuXHRcdFx0XHRcdFx0XHQ6IGAke2xvY2FsaXplZE5hbWVzcGFjZS5zcGxpdCgnICcpLmpvaW4oJ18nKX06JHt0aGlzLnN0cmlwTmFtZXNwYWNlKCl9YDtcblx0XHRcdFx0XHRyZXR1cm4gdGhpcy52YWx1ZTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0dGhpcy52YWx1ZSA9IG51bGw7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0Ly8gUmV0dXJuIGNhbm9uaWNhbCwgbG9jYWxpemVkIG5hbWVzcGFjZVxuXHRcdG5hbWVzcGFjZSgpIHtcblx0XHRcdHJldHVybiBtdy5jb25maWcuZ2V0KCd3Z0Zvcm1hdHRlZE5hbWVzcGFjZXMnKVt0aGlzLm5hbWVzcGFjZUlkKCldO1xuXHRcdH1cblx0XHRuYW1lc3BhY2VJZCgpIHtcblx0XHRcdGNvbnN0IG4gPSB0aGlzLnZhbHVlLmluZGV4T2YoJzonKTtcblx0XHRcdGlmIChuID09PSAtMSkge1xuXHRcdFx0XHRyZXR1cm4gMDsgLy8gbWFpbnNwYWNlXG5cdFx0XHR9XG5cdFx0XHRjb25zdCBuYW1lc3BhY2VJZCA9XG5cdFx0XHRcdG13LmNvbmZpZy5nZXQoJ3dnTmFtZXNwYWNlSWRzJylbdGhpcy52YWx1ZS5zbGljZSgwLCBNYXRoLm1heCgwLCBuKSkuc3BsaXQoJyAnKS5qb2luKCdfJykudG9Mb3dlckNhc2UoKV07XG5cdFx0XHRpZiAobmFtZXNwYWNlSWQgPT09IHVuZGVmaW5lZCkge1xuXHRcdFx0XHRyZXR1cm4gMDsgLy8gbWFpbnNwYWNlXG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbmFtZXNwYWNlSWQ7XG5cdFx0fVxuXHRcdHRhbGtQYWdlKCkge1xuXHRcdFx0Y29uc3QgdCA9IG5ldyBUaXRsZSh0aGlzLnZhbHVlKTtcblx0XHRcdHQudG9UYWxrUGFnZSgpO1xuXHRcdFx0aWYgKHQudmFsdWUpIHtcblx0XHRcdFx0cmV0dXJuIHQ7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0aXNUYWxrUGFnZSgpIHtcblx0XHRcdGlmICh0aGlzLnRhbGtQYWdlKCkgPT09IG51bGwpIHtcblx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHRcdHRvQXJ0aWNsZUZyb21UYWxrUGFnZSgpIHtcblx0XHRcdC8vIGxhcmdlbHkgY29weS9wYXN0ZSBmcm9tIHRvVGFsa1BhZ2UgYWJvdmUuXG5cdFx0XHRpZiAodGhpcy52YWx1ZSA9PT0gbnVsbCkge1xuXHRcdFx0XHRyZXR1cm4gbnVsbDtcblx0XHRcdH1cblx0XHRcdGNvbnN0IG5hbWVzcGFjZUlkID0gdGhpcy5uYW1lc3BhY2VJZCgpO1xuXHRcdFx0aWYgKG5hbWVzcGFjZUlkID49IDAgJiYgbmFtZXNwYWNlSWQgJSAyID09PSAxKSB7XG5cdFx0XHRcdC8vIG5vbi1zcGVjaWFsIGFuZCB0YWxrIG5hbWVzcGFjZVxuXHRcdFx0XHRjb25zdCBsb2NhbGl6ZWROYW1lc3BhY2UgPSBtdy5jb25maWcuZ2V0KCd3Z0Zvcm1hdHRlZE5hbWVzcGFjZXMnKVtuYW1lc3BhY2VJZCAtIDFdO1xuXHRcdFx0XHRpZiAobG9jYWxpemVkTmFtZXNwYWNlICE9PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0XHR0aGlzLnZhbHVlID1cblx0XHRcdFx0XHRcdGxvY2FsaXplZE5hbWVzcGFjZSA9PT0gJydcblx0XHRcdFx0XHRcdFx0PyB0aGlzLnN0cmlwTmFtZXNwYWNlKClcblx0XHRcdFx0XHRcdFx0OiBgJHtsb2NhbGl6ZWROYW1lc3BhY2Uuc3BsaXQoJyAnKS5qb2luKCdfJyl9OiR7dGhpcy5zdHJpcE5hbWVzcGFjZSgpfWA7XG5cdFx0XHRcdFx0cmV0dXJuIHRoaXMudmFsdWU7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHRoaXMudmFsdWUgPSBudWxsO1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGFydGljbGVGcm9tVGFsa1BhZ2UoKSB7XG5cdFx0XHRjb25zdCB0ID0gbmV3IFRpdGxlKHRoaXMudmFsdWUpO1xuXHRcdFx0dC50b0FydGljbGVGcm9tVGFsa1BhZ2UoKTtcblx0XHRcdGlmICh0LnZhbHVlKSB7XG5cdFx0XHRcdHJldHVybiB0O1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGFydGljbGVGcm9tVGFsa09yQXJ0aWNsZSgpIHtcblx0XHRcdGNvbnN0IHQgPSBuZXcgVGl0bGUodGhpcy52YWx1ZSk7XG5cdFx0XHRpZiAodC50b0FydGljbGVGcm9tVGFsa1BhZ2UoKSkge1xuXHRcdFx0XHRyZXR1cm4gdDtcblx0XHRcdH1cblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHRpc0lwVXNlcigpIHtcblx0XHRcdHJldHVybiBwZy5yZS5pcFVzZXIudGVzdCh0aGlzLnVzZXJOYW1lKCkpO1xuXHRcdH1cblx0XHRzdHJpcE5hbWVzcGFjZSgpIHtcblx0XHRcdC8vIHJldHVybnMgYSBzdHJpbmcsIG5vdCBhIFRpdGxlXG5cdFx0XHRjb25zdCBuID0gdGhpcy52YWx1ZS5pbmRleE9mKCc6Jyk7XG5cdFx0XHRpZiAobiA9PT0gLTEpIHtcblx0XHRcdFx0cmV0dXJuIHRoaXMudmFsdWU7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBuYW1lc3BhY2VJZCA9IHRoaXMubmFtZXNwYWNlSWQoKTtcblx0XHRcdGlmIChuYW1lc3BhY2VJZCA9PT0gcGcubnNNYWluc3BhY2VJZCkge1xuXHRcdFx0XHRyZXR1cm4gdGhpcy52YWx1ZTtcblx0XHRcdH1cblx0XHRcdHJldHVybiB0aGlzLnZhbHVlLnNsaWNlKE1hdGgubWF4KDAsIG4gKyAxKSk7XG5cdFx0fVxuXHRcdHNldFV0Zih2YWx1ZSkge1xuXHRcdFx0aWYgKCF2YWx1ZSkge1xuXHRcdFx0XHR0aGlzLnZhbHVlID0gJyc7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGFuY2ggPSB2YWx1ZS5pbmRleE9mKCcjJyk7XG5cdFx0XHRpZiAoYW5jaCA9PT0gLTEpIHtcblx0XHRcdFx0dGhpcy52YWx1ZSA9IHZhbHVlLnNwbGl0KCdfJykuam9pbignICcpO1xuXHRcdFx0XHR0aGlzLmFuY2hvciA9ICcnO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHR0aGlzLnZhbHVlID0gdmFsdWUuc2xpY2UoMCwgTWF0aC5tYXgoMCwgYW5jaCkpLnNwbGl0KCdfJykuam9pbignICcpO1xuXHRcdFx0dGhpcy5hbmNob3IgPSB2YWx1ZS5zbGljZShNYXRoLm1heCgwLCBhbmNoICsgMSkpO1xuXHRcdFx0dGhpcy5ucyA9IG51bGw7IC8vIHdhaXQgdW50aWwgbmFtZXNwYWNlKCkgaXMgY2FsbGVkXG5cdFx0fVxuXHRcdHNldFVybCh1cmxmcmFnKSB7XG5cdFx0XHRjb25zdCBhbmNoID0gdXJsZnJhZy5pbmRleE9mKCcjJyk7XG5cdFx0XHR0aGlzLnZhbHVlID0gc2FmZURlY29kZVVSSSh1cmxmcmFnLnNsaWNlKDAsIE1hdGgubWF4KDAsIGFuY2gpKSk7XG5cdFx0XHR0aGlzLmFuY2hvciA9IHRoaXMudmFsdWUuc2xpY2UoTWF0aC5tYXgoMCwgYW5jaCArIDEpKTtcblx0XHR9XG5cdFx0YXBwZW5kKHgpIHtcblx0XHRcdHRoaXMuc2V0VXRmKHRoaXMudmFsdWUgKyB4KTtcblx0XHR9XG5cdFx0dXJsU3RyaW5nKHgpIHtcblx0XHRcdHggfHw9IHt9O1xuXHRcdFx0bGV0IHYgPSB0aGlzLnRvU3RyaW5nKHRydWUpO1xuXHRcdFx0aWYgKCF4Lm9taXRBbmNob3IgJiYgdGhpcy5hbmNob3IpIHtcblx0XHRcdFx0diArPSBgIyR7dGhpcy51cmxBbmNob3IoKX1gO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCF4LmtlZXBTcGFjZXMpIHtcblx0XHRcdFx0diA9IHYuc3BsaXQoJyAnKS5qb2luKCdfJyk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gZW5jb2RlVVJJKHYpLnNwbGl0KCcmJykuam9pbignJTI2Jykuc3BsaXQoJz8nKS5qb2luKCclM0YnKS5zcGxpdCgnKycpLmpvaW4oJyUyQicpO1xuXHRcdH1cblx0XHRyZW1vdmVBbmNob3IoKSB7XG5cdFx0XHRyZXR1cm4gbmV3IFRpdGxlKHRoaXMudG9TdHJpbmcodHJ1ZSkpO1xuXHRcdH1cblx0XHR0b1VybCgpIHtcblx0XHRcdHJldHVybiBwZy53aWtpLnRpdGxlYmFzZSArIHRoaXMudXJsU3RyaW5nKCk7XG5cdFx0fVxuXHR9XG5cdFRpdGxlLmZyb21VUkwgPSAoaCkgPT4ge1xuXHRcdHJldHVybiBuZXcgVGl0bGUoKS5mcm9tVVJMKGgpO1xuXHR9O1xuXHRUaXRsZS5mcm9tQW5jaG9yID0gKGEpID0+IHtcblx0XHRyZXR1cm4gbmV3IFRpdGxlKCkuZnJvbUFuY2hvcihhKTtcblx0fTtcblx0VGl0bGUuZnJvbVdpa2lUZXh0ID0gKHR4dCkgPT4ge1xuXHRcdHJldHVybiBuZXcgVGl0bGUoKS5mcm9tV2lraVRleHQodHh0KTtcblx0fTtcblx0Y29uc3QgcGFyc2VQYXJhbXMgPSAodXJsKSA9PiB7XG5cdFx0Y29uc3Qgc3BlY2lhbERpZmYgPSBwZy5yZS5zcGVjaWFsZGlmZi5leGVjKHVybCk7XG5cdFx0aWYgKHNwZWNpYWxEaWZmKSB7XG5cdFx0XHRjb25zdCBzcGxpdCA9IHNwZWNpYWxEaWZmWzFdLnNwbGl0KCcvJyk7XG5cdFx0XHRpZiAoc3BsaXQubGVuZ3RoID09PSAxKSB7XG5cdFx0XHRcdHJldHVybiB7XG5cdFx0XHRcdFx0b2xkaWQ6IHNwbGl0WzBdLFxuXHRcdFx0XHRcdGRpZmY6ICdwcmV2Jyxcblx0XHRcdFx0fTtcblx0XHRcdH0gZWxzZSBpZiAoc3BsaXQubGVuZ3RoID09PSAyKSB7XG5cdFx0XHRcdHJldHVybiB7XG5cdFx0XHRcdFx0b2xkaWQ6IHNwbGl0WzBdLFxuXHRcdFx0XHRcdGRpZmY6IHNwbGl0WzFdLFxuXHRcdFx0XHR9O1xuXHRcdFx0fVxuXHRcdH1cblx0XHRjb25zdCByZXQgPSB7fTtcblx0XHRpZiAoIXVybC5pbmNsdWRlcygnPycpKSB7XG5cdFx0XHRyZXR1cm4gcmV0O1xuXHRcdH1cblx0XHRbdXJsXSA9IHVybC5zcGxpdCgnIycpO1xuXHRcdGNvbnN0IHMgPSB1cmwuc3BsaXQoJz8nKS5zbGljZSgxKS5qb2luKCcsJyk7XG5cdFx0Y29uc3QgdCA9IHMuc3BsaXQoJyYnKTtcblx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgdCkge1xuXHRcdFx0Y29uc3QgeiA9IGVsZW1lbnQuc3BsaXQoJz0nKTtcblx0XHRcdHoucHVzaChudWxsKTtcblx0XHRcdFssIHJldFt6WzBdXV0gPSB6O1xuXHRcdH1cblx0XHQvLyBEaWZmIHJldmlzaW9uIHdpdGggbm8gb2xkaWQgaXMgaW50ZXJwcmV0ZWQgYXMgYSBkaWZmIHRvIHRoZSBwcmV2aW91cyByZXZpc2lvbiBieSBNZWRpYVdpa2lcblx0XHRpZiAocmV0LmRpZmYgJiYgcmV0Lm9sZGlkID09PSB1bmRlZmluZWQpIHtcblx0XHRcdHJldC5vbGRpZCA9ICdwcmV2Jztcblx0XHR9XG5cdFx0Ly8gRG9jdW1lbnRhdGlvbiBzZWVtcyB0byBzYXkgc29tZXRoaW5nIGRpZmZlcmVudCwgYnV0IG9sZGlkIGNhbiBhbHNvIGFjY2VwdCBwcmV2L25leHQsIGFuZFxuXHRcdC8vIEVjaG8gaXMgZW1pdHRpbmcgc3VjaCBVUkxzLiBTaW1wbGUgZml4dXAgZHVyaW5nIHBhcmFtZXRlciBkZWNvZGluZzpcblx0XHRpZiAocmV0Lm9sZGlkICYmIChyZXQub2xkaWQgPT09ICdwcmV2JyB8fCByZXQub2xkaWQgPT09ICduZXh0JyB8fCByZXQub2xkaWQgPT09ICdjdXInKSkge1xuXHRcdFx0Y29uc3QgaGVscGVyID0gcmV0LmRpZmY7XG5cdFx0XHRyZXQuZGlmZiA9IHJldC5vbGRpZDtcblx0XHRcdHJldC5vbGRpZCA9IGhlbHBlcjtcblx0XHR9XG5cdFx0cmV0dXJuIHJldDtcblx0fTtcblx0Ly8gKGEpIG15RGVjb2RlVVJJIChmaXJzdCBzdGFuZGFyZCBkZWNvZGVVUkksIHRoZW4gcGcucmUudXJsTm9Qb3B1cClcblx0Ly8gKGIpIGNoYW5nZSBzcGFjZXMgdG8gdW5kZXJzY29yZXNcblx0Ly8gKGMpIGVuY29kZVVSSSAoanVzdCB0aGUgc3RyYWlnaHQgb25lLCBubyBwZy5yZS51cmxOb1BvcHVwKVxuXHRjb25zdCBteURlY29kZVVSSSA9IChzdHIpID0+IHtcblx0XHRsZXQgcmV0O1xuXHRcdC8vIEZJWE1FIGRlY29kZVVSSUNvbXBvbmVudD8/XG5cdFx0dHJ5IHtcblx0XHRcdHJldCA9IGRlY29kZVVSSShzdHIudG9TdHJpbmcoKSk7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gc3RyO1xuXHRcdH1cblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHBnLm1pc2MuZGVjb2RlRXh0cmFzLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRjb25zdCB7ZnJvbX0gPSBwZy5taXNjLmRlY29kZUV4dHJhc1tpXTtcblx0XHRcdGNvbnN0IHt0b30gPSBwZy5taXNjLmRlY29kZUV4dHJhc1tpXTtcblx0XHRcdHJldCA9IHJldC5zcGxpdChmcm9tKS5qb2luKHRvKTtcblx0XHR9XG5cdFx0cmV0dXJuIHJldDtcblx0fTtcblx0Y29uc3Qgc2FmZURlY29kZVVSSSA9IChzdHIpID0+IHtcblx0XHRjb25zdCByZXQgPSBteURlY29kZVVSSShzdHIpO1xuXHRcdHJldHVybiByZXQgfHwgc3RyO1xuXHR9O1xuXHQvLyBURVNUUyAvL1xuXHRjb25zdCBpc0Rpc2FtYmlnID0gKGRhdGEsIGFydGljbGUpID0+IHtcblx0XHRpZiAoIWdldFZhbHVlT2YoJ3BvcHVwQWxsRGFic1N0dWJzJykgJiYgYXJ0aWNsZS5uYW1lc3BhY2UoKSkge1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHRyZXR1cm4gIWFydGljbGUuaXNUYWxrUGFnZSgpICYmIHBnLnJlLmRpc2FtYmlnLnRlc3QoZGF0YSk7XG5cdH07XG5cdGNvbnN0IHN0dWJDb3VudCA9IChkYXRhLCBhcnRpY2xlKSA9PiB7XG5cdFx0aWYgKCFnZXRWYWx1ZU9mKCdwb3B1cEFsbERhYnNTdHVicycpICYmIGFydGljbGUubmFtZXNwYWNlKCkpIHtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0bGV0IHNlY3RTdHViID0gMDtcblx0XHRsZXQgcmVhbFN0dWIgPSAwO1xuXHRcdGlmIChwZy5yZS5zdHViLnRlc3QoZGF0YSkpIHtcblx0XHRcdGNvbnN0IHMgPSBkYXRhLnNwbGl0KHBnLnJlLnN0dWIpO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBzLmxlbmd0aDsgaSArPSAyKSB7XG5cdFx0XHRcdGlmIChzW2ldKSB7XG5cdFx0XHRcdFx0KytzZWN0U3R1Yjtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHQrK3JlYWxTdHViO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiB7XG5cdFx0XHRyZWFsOiByZWFsU3R1Yixcblx0XHRcdHNlY3Q6IHNlY3RTdHViLFxuXHRcdH07XG5cdH07XG5cdGNvbnN0IGlzVmFsaWRJbWFnZU5hbWUgPSAoc3RyKSA9PiB7XG5cdFx0cmV0dXJuICFzdHIuaW5jbHVkZXMoJ3snKTtcblx0fTtcblx0Y29uc3QgaXNJblN0cmlwcGFibGVOYW1lc3BhY2UgPSAoYXJ0aWNsZSkgPT4ge1xuXHRcdHJldHVybiBhcnRpY2xlLm5hbWVzcGFjZUlkKCkgIT09IDA7XG5cdH07XG5cdGNvbnN0IGlzSW5NYWluTmFtZXNwYWNlID0gKGFydGljbGUpID0+IHtcblx0XHRyZXR1cm4gYXJ0aWNsZS5uYW1lc3BhY2VJZCgpID09PSAwO1xuXHR9O1xuXHRjb25zdCBhbmNob3JDb250YWluc0ltYWdlID0gKGEpID0+IHtcblx0XHQvLyBpdGVyYXRlIG92ZXIgY2hpbGRyZW4gb2YgYW5jaG9yIGFcblx0XHQvLyBzZWUgaWYgYW55IGFyZSBpbWFnZXNcblx0XHRpZiAoYSA9PT0gbnVsbCkge1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHRjb25zdCBraWRzID0gYS5jaGlsZE5vZGVzO1xuXHRcdGZvciAoY29uc3Qga2lkIG9mIGtpZHMpIHtcblx0XHRcdGlmIChraWQubm9kZU5hbWUgPT09ICdJTUcnKSB7XG5cdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gZmFsc2U7XG5cdH07XG5cdGNvbnN0IGlzUG9wdXBMaW5rID0gKGEpID0+IHtcblx0XHQvLyBOQiBmb3IgcGVyZm9ybWFuY2UgcmVhc29ucywgVE9DIGxpbmtzIGdlbmVyYWxseSByZXR1cm4gdHJ1ZVxuXHRcdC8vIHRoZXkgc2hvdWxkIGJlIHN0cmlwcGVkIG91dCBsYXRlclxuXHRcdGlmICghbWFya05vcG9wdXBTcGFuTGlua3MuZG9uZSkge1xuXHRcdFx0bWFya05vcG9wdXBTcGFuTGlua3MoKTtcblx0XHR9XG5cdFx0aWYgKGEuaW5Ob3BvcHVwU3Bhbikge1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHQvLyBGSVhNRSBpcyB0aGlzIGZhc3RlciBpbmxpbmU/XG5cdFx0aWYgKGEub25tb3VzZWRvd24gfHwgYS5nZXRBdHRyaWJ1dGUoJ25vcG9wdXAnKSkge1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHRjb25zdCBoID0gYS5ocmVmO1xuXHRcdGlmIChoID09PSBgJHtkb2N1bWVudC5sb2NhdGlvbi5ocmVmfSNgKSB7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHRcdGlmICghcGcucmUuYmFzZW5hbWVzLnRlc3QoaCkpIHtcblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9XG5cdFx0aWYgKCFwZy5yZS51cmxOb1BvcHVwLnRlc3QoaCkpIHtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHRyZXR1cm4gKFxuXHRcdFx0KHBnLnJlLmVtYWlsLnRlc3QoaCkgfHwgcGcucmUuY29udHJpYnMudGVzdChoKSB8fCBwZy5yZS5iYWNrbGlua3MudGVzdChoKSB8fCBwZy5yZS5zcGVjaWFsZGlmZi50ZXN0KGgpKSAmJlxuXHRcdFx0IWguaW5jbHVkZXMoJyZsaW1pdD0nKVxuXHRcdCk7XG5cdH07XG5cdGNvbnN0IG1hcmtOb3BvcHVwU3BhbkxpbmtzID0gZnVuY3Rpb24gbWFya05vcG9wdXBTcGFuTGlua3MoKSB7XG5cdFx0aWYgKCFnZXRWYWx1ZU9mKCdwb3B1cE9ubHlBcnRpY2xlTGlua3MnKSkge1xuXHRcdFx0Zml4VmVjdG9yTWVudVBvcHVwcygpO1xuXHRcdH1cblx0XHRjb25zdCAkYm9keSA9ICQoJ2JvZHknKTtcblx0XHRjb25zdCBzID0gJGJvZHkuZmluZCgnLm5vcG9wdXBzJykudG9BcnJheSgpO1xuXHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBzKSB7XG5cdFx0XHRjb25zdCBhcyA9IGVsZW1lbnQucXVlcnlTZWxlY3RvckFsbCgnYScpO1xuXHRcdFx0Zm9yIChjb25zdCBhIG9mIGFzKSB7XG5cdFx0XHRcdGEuaW5Ob3BvcHVwU3BhbiA9IHRydWU7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdG1hcmtOb3BvcHVwU3BhbkxpbmtzLmRvbmUgPSB0cnVlO1xuXHR9O1xuXHRjb25zdCBmaXhWZWN0b3JNZW51UG9wdXBzID0gKCkgPT4ge1xuXHRcdGNvbnN0ICRib2R5ID0gJCgnYm9keScpO1xuXHRcdCRib2R5LmZpbmQoJ25hdi52ZWN0b3ItbWVudSBoMzpmaXJzdCBhOmZpcnN0JykucHJvcCgnaW5Ob3BvcHVwU3BhbicsIHRydWUpO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiB0aXRsZXMuanNcblx0Ly8gU1RBUlRGSUxFOiBnZXRwYWdlLmpzXG5cdC8vIFdpa2ktc3BlY2lmaWMgZG93bmxvYWRpbmdcblx0Ly9cblx0Ly8gU2NoZW1hdGljIGZvciBhIGdldFdpa2kgY2FsbFxuXHQvL1xuXHQvLyAgICAgICAgICAgICBnZXRQYWdlV2l0aENhY2hpbmdcblx0Ly9cdFx0XHRcdFx0fFxuXHQvL1x0ICAgZmFsc2VcdFx0fFx0XHQgIHRydWVcblx0Ly8gZ2V0UGFnZTwtW2ZpbmRQaWN0dXJlSW5DYWNoZV0tPi1vbkNvbXBsZXRlKGEgZmFrZSBkb3dubG9hZClcblx0Ly8gICBcXC5cblx0Ly9cdCAoYXN5bmMpLT5hZGRQYWdlVG9DYWNoZShkb3dubG9hZCktPi1vbkNvbXBsZXRlKGRvd25sb2FkKVxuXHQvLyBjaGVjayBjYWNoZSB0byBzZWUgaWYgcGFnZSBleGlzdHNcblx0Y29uc3QgZ2V0UGFnZVdpdGhDYWNoaW5nID0gKHVybCwgb25Db21wbGV0ZSwgb3duZXIpID0+IHtcblx0XHRsb2coYGdldFBhZ2VXaXRoQ2FjaGluZywgdXJsPSR7dXJsfWApO1xuXHRcdGNvbnN0IGkgPSBmaW5kSW5QYWdlQ2FjaGUodXJsKTtcblx0XHRsZXQgZDtcblx0XHRpZiAoaSA+IC0xKSB7XG5cdFx0XHRkID0gZmFrZURvd25sb2FkKFxuXHRcdFx0XHR1cmwsXG5cdFx0XHRcdG93bmVyLmlkTnVtYmVyLFxuXHRcdFx0XHRvbkNvbXBsZXRlLFxuXHRcdFx0XHRwZy5jYWNoZS5wYWdlc1tpXS5kYXRhLFxuXHRcdFx0XHRwZy5jYWNoZS5wYWdlc1tpXS5sYXN0TW9kaWZpZWQsXG5cdFx0XHRcdG93bmVyXG5cdFx0XHQpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRkID0gZ2V0UGFnZSh1cmwsIG9uQ29tcGxldGUsIG93bmVyKTtcblx0XHRcdGlmIChkICYmIG93bmVyICYmIG93bmVyLmFkZERvd25sb2FkKSB7XG5cdFx0XHRcdG93bmVyLmFkZERvd25sb2FkKGQpO1xuXHRcdFx0XHRkLm93bmVyID0gb3duZXI7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBnZXRQYWdlID0gKHVybCwgb25Db21wbGV0ZSwgb3duZXIpID0+IHtcblx0XHRsb2coJ2dldFBhZ2UnKTtcblx0XHRjb25zdCBjYWxsYmFjayA9IChkKSA9PiB7XG5cdFx0XHRpZiAoIWQuYWJvcnRlZCkge1xuXHRcdFx0XHRhZGRQYWdlVG9DYWNoZShkKTtcblx0XHRcdFx0b25Db21wbGV0ZShkKTtcblx0XHRcdH1cblx0XHR9O1xuXHRcdHJldHVybiBzdGFydERvd25sb2FkKHVybCwgb3duZXIuaWROdW1iZXIsIGNhbGxiYWNrKTtcblx0fTtcblx0Y29uc3QgZmluZEluUGFnZUNhY2hlID0gKHVybCkgPT4ge1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgcGcuY2FjaGUucGFnZXMubGVuZ3RoOyArK2kpIHtcblx0XHRcdGlmICh1cmwgPT09IHBnLmNhY2hlLnBhZ2VzW2ldLnVybCkge1xuXHRcdFx0XHRyZXR1cm4gaTtcblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIC0xO1xuXHR9O1xuXHRjb25zdCBhZGRQYWdlVG9DYWNoZSA9IChkb3dubG9hZCkgPT4ge1xuXHRcdGxvZyhgYWRkUGFnZVRvQ2FjaGUgJHtkb3dubG9hZC51cmx9YCk7XG5cdFx0Y29uc3QgcGFnZSA9IHtcblx0XHRcdHVybDogZG93bmxvYWQudXJsLFxuXHRcdFx0ZGF0YTogZG93bmxvYWQuZGF0YSxcblx0XHRcdGxhc3RNb2RpZmllZDogZG93bmxvYWQubGFzdE1vZGlmaWVkLFxuXHRcdH07XG5cdFx0cmV0dXJuIHBnLmNhY2hlLnBhZ2VzLnB1c2gocGFnZSk7XG5cdH07XG5cdC8vIEVOREZJTEU6IGdldHBhZ2UuanNcblx0Ly8gU1RBUlRGSUxFOiB0b29scy5qc1xuXHQvLyBJRSBtYWRuZXNzIHdpdGggZW5jb2Rpbmdcblx0Ly8gPT09PT09PT09PT09PT09PT09PT09PT09XG5cdC8vXG5cdC8vIHN1cHBvc2UgdGhyb3VnaG91dCB0aGF0IHRoZSBwYWdlIGlzIGluIHV0ZjgsIGxpa2Ugd2lraXBlZGlhXG5cdC8vXG5cdC8vIGlmIGEgaXMgYW4gYW5jaG9yIERPTSBlbGVtZW50IGFuZCBhLmhyZWYgc2hvdWxkIGNvbnNpc3Qgb2Zcblx0Ly9cblx0Ly8gaHR0cDovL2hvc3QubmFtZS5oZXJlL3dpa2kvZm9vP2Jhcj1iYXpcblx0Ly9cblx0Ly8gdGhlbiBJRSBnaXZlcyBmb28gYXMgXCJsYXRpbjEtZW5jb2RlZFwiIHV0Zjg7IHdlIGhhdmUgZm9vID0gZGVjb2RlX3V0ZjgoZGVjb2RlVVJJKGZvb19pZSkpXG5cdC8vIGJ1dCBJRSBnaXZlcyBiYXI9YmF6IGNvcnJlY3RseSBhcyBwbGFpbiB1dGY4XG5cdC8vXG5cdC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXHQvL1xuXHQvLyBJRSdzIHhtbGh0dHAgZG9lc24ndCB1bmRlcnN0YW5kIHV0ZjggdXJscy4gSGF2ZSB0byB1c2UgZW5jb2RlVVJJIGhlcmUuXG5cdC8vXG5cdC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXHQvL1xuXHQvLyBzdW1tYXQgZWxzZVxuXHQvLyBTb3VyY2U6IGh0dHA6Ly9ha3R1ZWxsLmRlLnNlbGZodG1sLm9yZy9hcnRpa2VsL2phdmFzY3JpcHQvdXRmOGI2NC91dGY4Lmh0bVxuXHRjb25zdCBnZXRKc09iaiA9IChqc29uKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IGpzb25fcmV0ID0gSlNPTi5wYXJzZShqc29uKTtcblx0XHRcdGlmIChqc29uX3JldC53YXJuaW5ncykge1xuXHRcdFx0XHRmb3IgKGxldCB3ID0gMDsgdyA8IGpzb25fcmV0Lndhcm5pbmdzLmxlbmd0aDsgdysrKSB7XG5cdFx0XHRcdFx0aWYgKGpzb25fcmV0Lndhcm5pbmdzW3ddWycqJ10pIHtcblx0XHRcdFx0XHRcdGxvZyhqc29uX3JldC53YXJuaW5nc1t3XVsnKiddKTtcblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0bG9nKGpzb25fcmV0Lndhcm5pbmdzW3ddLndhcm5pbmdzKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSBpZiAoanNvbl9yZXQuZXJyb3IpIHtcblx0XHRcdFx0ZXJybG9nKGAke2pzb25fcmV0LmVycm9yLmNvZGV9OiAke2pzb25fcmV0LmVycm9yLmluZm99YCk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4ganNvbl9yZXQ7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRlcnJsb2coYFNvbWV0aGluZyB3ZW50IHdyb25nIHdpdGggZ2V0SnNPYmosIGpzb249JHtqc29ufWApO1xuXHRcdFx0cmV0dXJuIDE7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBhbnlDaGlsZCA9IChvYmopID0+IHtcblx0XHRmb3IgKGNvbnN0IHAgaW4gb2JqKSB7XG5cdFx0XHRpZiAoIU9iamVjdC5oYXNPd24ob2JqLCBwKSkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBvYmpbcF07XG5cdFx0fVxuXHRcdHJldHVybiBudWxsO1xuXHR9O1xuXHRjb25zdCB1cGNhc2VGaXJzdCA9IChzdHIpID0+IHtcblx0XHRpZiAodHlwZW9mIHN0ciAhPT0gdHlwZW9mICcnIHx8IHN0ciA9PT0gJycpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0cmV0dXJuIHN0ci5jaGFyQXQoMCkudG9VcHBlckNhc2UoKSArIHN0ci5zbGljZSgxKTtcblx0fTtcblx0Y29uc3QgZmluZEluQXJyYXkgPSAoYXJyLCBmb28pID0+IHtcblx0XHRpZiAoIWFyciB8fCBhcnIubGVuZ3RoID09PSAwKSB7XG5cdFx0XHRyZXR1cm4gLTE7XG5cdFx0fVxuXHRcdGNvbnN0IGxlbiA9IGFyci5sZW5ndGg7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBsZW47ICsraSkge1xuXHRcdFx0aWYgKGFycltpXSA9PT0gZm9vKSB7XG5cdFx0XHRcdHJldHVybiBpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gLTE7XG5cdH07XG5cdGNvbnN0IG5leHRPbmUgPSAoYXJyYXksIHZhbHVlKSA9PiB7XG5cdFx0Ly8gTkIgaWYgdGhlIGFycmF5IGhhcyB0d28gY29uc2VjdXRpdmUgZW50cmllcyBlcXVhbFxuXHRcdC8vXHR0aGVuIHRoaXMgd2lsbCBsb29wIG9uIHN1Y2Nlc3NpdmUgY2FsbHNcblx0XHRjb25zdCBpID0gZmluZEluQXJyYXkoYXJyYXksIHZhbHVlKTtcblx0XHRpZiAoaSA8IDApIHtcblx0XHRcdHJldHVybiBudWxsO1xuXHRcdH1cblx0XHRyZXR1cm4gYXJyYXlbaSArIDFdO1xuXHR9O1xuXHRjb25zdCBsaXRlcmFsaXplUmVnZXggPSAoc3RyKSA9PiB7XG5cdFx0cmV0dXJuIG13LnV0aWwuZXNjYXBlUmVnRXhwKHN0cik7XG5cdH07XG5cdFN0cmluZy5wcm90b3R5cGUuZW50aWZ5ID0gZnVuY3Rpb24gKCkge1xuXHRcdC8vIGxldCBzaHkgPSAnJnNoeTsnO1xuXHRcdHJldHVybiB0aGlzLnNwbGl0KCcmJylcblx0XHRcdC5qb2luKCcmYW1wOycpXG5cdFx0XHQuc3BsaXQoJzwnKVxuXHRcdFx0LmpvaW4oJyZsdDsnKVxuXHRcdFx0LnNwbGl0KCc+Jylcblx0XHRcdC5qb2luKCcmZ3Q7JyAvKiArc2h5ICovKVxuXHRcdFx0LnNwbGl0KCdcIicpXG5cdFx0XHQuam9pbignJnF1b3Q7Jyk7XG5cdH07XG5cdC8vIEFycmF5IGZpbHRlciBmdW5jdGlvblxuXHRjb25zdCByZW1vdmVOdWxscyA9ICh2YWwpID0+IHtcblx0XHRyZXR1cm4gdmFsICE9PSBudWxsO1xuXHR9O1xuXHRjb25zdCBqb2luUGF0aCA9IChsaXN0KSA9PiB7XG5cdFx0cmV0dXJuIGxpc3QuZmlsdGVyKHJlbW92ZU51bGxzKS5qb2luKCcvJyk7XG5cdH07XG5cdGNvbnN0IHNpbXBsZVByaW50ZiA9IChzdHIsIHN1YnMpID0+IHtcblx0XHRpZiAoIXN0ciB8fCAhc3Vicykge1xuXHRcdFx0cmV0dXJuIHN0cjtcblx0XHR9XG5cdFx0Y29uc3QgcmV0ID0gW107XG5cdFx0Y29uc3QgcyA9IHN0ci5zcGxpdCgvKCVzfFxcJFxcZCspLyk7XG5cdFx0bGV0IGkgPSAwO1xuXHRcdGRvIHtcblx0XHRcdHJldC5wdXNoKHMuc2hpZnQoKSk7XG5cdFx0XHRpZiAocy5sZW5ndGggPT09IDApIHtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBjbWQgPSBzLnNoaWZ0KCk7XG5cdFx0XHRpZiAoY21kID09PSAnJXMnKSB7XG5cdFx0XHRcdGlmIChpIDwgc3Vicy5sZW5ndGgpIHtcblx0XHRcdFx0XHRyZXQucHVzaChzdWJzW2ldKTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRyZXQucHVzaChjbWQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdCsraTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGNvbnN0IGogPSBOdW1iZXIucGFyc2VJbnQoY21kLnJlcGxhY2UoJyQnLCAnJyksIDEwKSAtIDE7XG5cdFx0XHRcdGlmIChqID4gLTEgJiYgaiA8IHN1YnMubGVuZ3RoKSB7XG5cdFx0XHRcdFx0cmV0LnB1c2goc3Vic1tqXSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0cmV0LnB1c2goY21kKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0gd2hpbGUgKHMubGVuZ3RoID4gMCk7XG5cdFx0cmV0dXJuIHJldC5qb2luKCcnKTtcblx0fTtcblx0Y29uc3QgaXNTdHJpbmcgPSAoeCkgPT4ge1xuXHRcdHJldHVybiB0eXBlb2YgeCA9PT0gJ3N0cmluZycgfHwgeCBpbnN0YW5jZW9mIFN0cmluZztcblx0fTtcblx0Y29uc3QgaXNOdW1iZXIgPSAoeCkgPT4ge1xuXHRcdHJldHVybiB0eXBlb2YgeCA9PT0gJ251bWJlcicgfHwgeCBpbnN0YW5jZW9mIE51bWJlcjtcblx0fTtcblx0Y29uc3QgaXNSZWdFeHAgPSAoeCkgPT4ge1xuXHRcdHJldHVybiB4IGluc3RhbmNlb2YgUmVnRXhwO1xuXHR9O1xuXHRjb25zdCBpc0FycmF5ID0gKHgpID0+IHtcblx0XHRyZXR1cm4gQXJyYXkuaXNBcnJheSh4KTtcblx0fTtcblx0Y29uc3QgaXNPYmplY3QgPSAoeCkgPT4ge1xuXHRcdHJldHVybiB4IGluc3RhbmNlb2YgT2JqZWN0O1xuXHR9O1xuXHRjb25zdCBpc0Z1bmN0aW9uID0gKHgpID0+IHtcblx0XHRyZXR1cm4gIWlzUmVnRXhwKHgpICYmICh0eXBlb2YgeCA9PT0gJ2Z1bmN0aW9uJyB8fCB4IGluc3RhbmNlb2YgRnVuY3Rpb24pO1xuXHR9O1xuXHRjb25zdCByZXBlYXRTdHJpbmcgPSAocywgbXVsdCkgPT4ge1xuXHRcdGxldCByZXQgPSAnJztcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IG11bHQ7ICsraSkge1xuXHRcdFx0cmV0ICs9IHM7XG5cdFx0fVxuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IHplcm9GaWxsID0gKHMsIG1pbikgPT4ge1xuXHRcdG1pbiB8fD0gMjtcblx0XHRjb25zdCB0ID0gcy50b1N0cmluZygpO1xuXHRcdHJldHVybiByZXBlYXRTdHJpbmcoJzAnLCBtaW4gLSB0Lmxlbmd0aCkgKyB0O1xuXHR9O1xuXHRjb25zdCBtYXAgPSAoZiwgbykgPT4ge1xuXHRcdGlmIChpc0FycmF5KG8pKSB7XG5cdFx0XHRyZXR1cm4gbWFwX2FycmF5KGYsIG8pO1xuXHRcdH1cblx0XHRyZXR1cm4gbWFwX29iamVjdChmLCBvKTtcblx0fTtcblx0Y29uc3QgbWFwX2FycmF5ID0gKGYsIG8pID0+IHtcblx0XHRjb25zdCByZXQgPSBbXTtcblx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2Ygbykge1xuXHRcdFx0cmV0LnB1c2goZihlbGVtZW50KSk7XG5cdFx0fVxuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IG1hcF9vYmplY3QgPSAoZiwgbykgPT4ge1xuXHRcdGNvbnN0IHJldCA9IHt9O1xuXHRcdGZvciAoY29uc3QgaSBpbiBvKSB7XG5cdFx0XHRpZiAoIU9iamVjdC5oYXNPd24obywgaSkpIHtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRyZXRbb10gPSBmKG9baV0pO1xuXHRcdH1cblx0XHRyZXR1cm4gcmV0O1xuXHR9O1xuXHRwZy5lc2NhcGVRdW90ZXNIVE1MID0gKHRleHQpID0+IHtcblx0XHRyZXR1cm4gdGV4dC5yZXBsYWNlKC8mL2csICcmYW1wOycpLnJlcGxhY2UoL1wiL2csICcmcXVvdDsnKS5yZXBsYWNlKC88L2csICcmbHQ7JykucmVwbGFjZSgvPi9nLCAnJmd0OycpO1xuXHR9O1xuXHRwZy51bmVzY2FwZVF1b3Rlc0hUTUwgPSAoaHRtbCkgPT4ge1xuXHRcdC8vIEZyb20ge0BsaW5rIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vYS83Mzk0Nzg3fVxuXHRcdC8vIFRoaXMgc2VlbXMgdG8gYmUgaW1wbGVtZW50ZWQgY29ycmVjdGx5IG9uIGFsbCBtYWpvciBicm93c2VycyBub3csIHNvIHdlXG5cdFx0Ly8gZG9uJ3QgaGF2ZSB0byBtYWtlIG91ciBvd24gZnVuY3Rpb24uXG5cdFx0Y29uc3QgdHh0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGV4dGFyZWEnKTtcblx0XHR0eHQuaW5uZXJIVE1MID0gaHRtbDtcblx0XHRyZXR1cm4gdHh0LnZhbHVlO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiB0b29scy5qc1xuXHQvLyBTVEFSVEZJTEU6IGRhYi5qc1xuXHQvLyBEYWItZml4aW5nIGNvZGVcblx0Ly9cblx0Y29uc3QgcmV0YXJnZXREYWIgPSAobmV3VGFyZ2V0LCBvbGRUYXJnZXQsIGZyaWVuZGx5Q3VycmVudEFydGljbGVOYW1lLCB0aXRsZVRvRWRpdCkgPT4ge1xuXHRcdGxvZyhgcmV0YXJnZXREYWI6IG5ld1RhcmdldD0ke25ld1RhcmdldH0gb2xkVGFyZ2V0PSR7b2xkVGFyZ2V0fWApO1xuXHRcdHJldHVybiBjaGFuZ2VMaW5rVGFyZ2V0TGluayh7XG5cdFx0XHRuZXdUYXJnZXQsXG5cdFx0XHR0ZXh0OiBuZXdUYXJnZXQuc3BsaXQoJyAnKS5qb2luKCcmbmJzcDsnKSxcblx0XHRcdGhpbnQ6IHRwcmludGYoJ2Rpc2FtYmlnSGludCcsIFtuZXdUYXJnZXRdKSxcblx0XHRcdHN1bW1hcnk6IHNpbXBsZVByaW50ZihnZXRWYWx1ZU9mKCdwb3B1cEZpeERhYnNTdW1tYXJ5JyksIFtmcmllbmRseUN1cnJlbnRBcnRpY2xlTmFtZSwgbmV3VGFyZ2V0XSksXG5cdFx0XHRjbGlja0J1dHRvbjogZ2V0VmFsdWVPZigncG9wdXBEYWJzQXV0b0NsaWNrJyksXG5cdFx0XHRtaW5vcjogdHJ1ZSxcblx0XHRcdG9sZFRhcmdldCxcblx0XHRcdHdhdGNoOiBnZXRWYWx1ZU9mKCdwb3B1cFdhdGNoRGlzYW1iaWdnZWRQYWdlcycpLFxuXHRcdFx0dGl0bGU6IHRpdGxlVG9FZGl0LFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBsaXN0TGlua3MgPSAod2lraXRleHQsIG9sZFRhcmdldCwgdGl0bGVUb0VkaXQpID0+IHtcblx0XHQvLyBtZWRpYXdpa2kgc3RyaXBzIHRyYWlsaW5nIHNwYWNlcywgc28gd2UgZG8gdGhlIHNhbWVcblx0XHQvLyB0ZXN0Y2FzZToge0BsaW5rIGh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93L2luZGV4LnBocD90aXRsZT1SYWRpYWwmb2xkaWQ9OTczNjU2MzN9XG5cdFx0Y29uc3QgcmVnID0gL1xcW1xcWyhbXnxdKj8pICooXFx8fF1dKS9naTtcblx0XHRsZXQgcmV0ID0gW107XG5cdFx0Y29uc3Qgc3BsaXR0ZWQgPSB3aWtpdGV4dC5zcGxpdChyZWcpO1xuXHRcdC8vIF5bYS16XSsgc2hvdWxkIG1hdGNoIGludGVyd2lraSBsaW5rcywgaG9wZWZ1bGx5IChjYXNlLWluc2Vuc2l0aXZlKVxuXHRcdC8vIGFuZCBeW2Etel0qIHNob3VsZCBtYXRjaCB0aG9zZSBhbmQgW1s6Q2F0ZWdvcnkuLi5dXSBzdHlsZSBsaW5rcyB0b29cblx0XHRjb25zdCBvbWl0UmVnZXggPSAvXlthLXpdKjp8XltTc11wZWNpYWw6fF5bSWldbWFnZXxeW0NjXWF0ZWdvcnkvO1xuXHRcdGNvbnN0IGZyaWVuZGx5Q3VycmVudEFydGljbGVOYW1lID0gb2xkVGFyZ2V0LnRvU3RyaW5nKCk7XG5cdFx0Y29uc3Qgd2lrUG9zID0gZ2V0VmFsdWVPZigncG9wdXBEYWJXaWt0aW9uYXJ5Jyk7XG5cdFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBzcGxpdHRlZC5sZW5ndGg7IGkgKz0gMykge1xuXHRcdFx0aWYgKHR5cGVvZiBzcGxpdHRlZFtpXSA9PT0gdHlwZW9mICdzdHJpbmcnICYmIHNwbGl0dGVkW2ldLmxlbmd0aCA+IDAgJiYgIW9taXRSZWdleC50ZXN0KHNwbGl0dGVkW2ldKSkge1xuXHRcdFx0XHRyZXQucHVzaChyZXRhcmdldERhYihzcGxpdHRlZFtpXSwgb2xkVGFyZ2V0LCBmcmllbmRseUN1cnJlbnRBcnRpY2xlTmFtZSwgdGl0bGVUb0VkaXQpKTtcblx0XHRcdH0gLyogaWYgKi9cblx0XHR9IC8qIGZvciBsb29wICovXG5cdFx0cmV0ID0gcm1EdXBlc0Zyb21Tb3J0ZWRMaXN0KHJldC5zb3J0KCkpO1xuXHRcdGlmICh3aWtQb3MpIHtcblx0XHRcdGNvbnN0IHdpa1RhcmdldCA9IGB3aWt0aW9uYXJ5OiR7ZnJpZW5kbHlDdXJyZW50QXJ0aWNsZU5hbWUucmVwbGFjZSgvXiguKylcXHMrXFwoW14pXStcXClcXHMqJC8sICckMScpfWA7XG5cdFx0XHRjb25zdCBtZXRoID0gd2lrUG9zLnRvTG93ZXJDYXNlKCkgPT09ICdmaXJzdCcgPyAndW5zaGlmdCcgOiAncHVzaCc7XG5cdFx0XHRyZXRbbWV0aF0ocmV0YXJnZXREYWIod2lrVGFyZ2V0LCBvbGRUYXJnZXQsIGZyaWVuZGx5Q3VycmVudEFydGljbGVOYW1lLCB0aXRsZVRvRWRpdCkpO1xuXHRcdH1cblx0XHRyZXQucHVzaChcblx0XHRcdGNoYW5nZUxpbmtUYXJnZXRMaW5rKHtcblx0XHRcdFx0bmV3VGFyZ2V0OiBudWxsLFxuXHRcdFx0XHR0ZXh0OiBwb3B1cFN0cmluZygncmVtb3ZlIHRoaXMgbGluaycpLnNwbGl0KCcgJykuam9pbignJm5ic3A7JyksXG5cdFx0XHRcdGhpbnQ6IHBvcHVwU3RyaW5nKCdyZW1vdmUgYWxsIGxpbmtzIHRvIHRoaXMgZGlzYW1iaWcgcGFnZSBmcm9tIHRoaXMgYXJ0aWNsZScpLFxuXHRcdFx0XHRjbGlja0J1dHRvbjogZ2V0VmFsdWVPZigncG9wdXBEYWJzQXV0b0NsaWNrJyksXG5cdFx0XHRcdG9sZFRhcmdldCxcblx0XHRcdFx0c3VtbWFyeTogc2ltcGxlUHJpbnRmKGdldFZhbHVlT2YoJ3BvcHVwUm1EYWJMaW5rU3VtbWFyeScpLCBbZnJpZW5kbHlDdXJyZW50QXJ0aWNsZU5hbWVdKSxcblx0XHRcdFx0d2F0Y2g6IGdldFZhbHVlT2YoJ3BvcHVwV2F0Y2hEaXNhbWJpZ2dlZFBhZ2VzJyksXG5cdFx0XHRcdHRpdGxlOiB0aXRsZVRvRWRpdCxcblx0XHRcdH0pXG5cdFx0KTtcblx0XHRyZXR1cm4gcmV0O1xuXHR9O1xuXHRjb25zdCBybUR1cGVzRnJvbVNvcnRlZExpc3QgPSAobGlzdCkgPT4ge1xuXHRcdGNvbnN0IHJldCA9IFtdO1xuXHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBsaXN0KSB7XG5cdFx0XHRpZiAocmV0Lmxlbmd0aCA9PT0gMCB8fCBlbGVtZW50ICE9PSByZXQuYXQoLTEpKSB7XG5cdFx0XHRcdHJldC5wdXNoKGVsZW1lbnQpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gcmV0O1xuXHR9O1xuXHRjb25zdCBtYWtlRml4RGFiID0gKGRhdGEsIG5hdnBvcCkgPT4ge1xuXHRcdC8vIGdyYWIgdGl0bGUgZnJvbSBwYXJlbnQgcG9wdXAgaWYgdGhlcmUgaXMgb25lOyBkZWZhdWx0IGV4aXN0cyBpbiBjaGFuZ2VMaW5rVGFyZ2V0TGlua1xuXHRcdGNvbnN0IHRpdGxlVG9FZGl0ID0gbmF2cG9wLnBhcmVudFBvcHVwICYmIG5hdnBvcC5wYXJlbnRQb3B1cC5hcnRpY2xlLnRvU3RyaW5nKCk7XG5cdFx0Y29uc3QgbGlzdCA9IGxpc3RMaW5rcyhkYXRhLCBuYXZwb3Aub3JpZ2luYWxBcnRpY2xlLCB0aXRsZVRvRWRpdCk7XG5cdFx0aWYgKGxpc3QubGVuZ3RoID09PSAwKSB7XG5cdFx0XHRsb2coJ2xpc3RMaW5rcyByZXR1cm5lZCBlbXB0eSBsaXN0Jyk7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0bGV0IGh0bWwgPSBgPGhyPiR7cG9wdXBTdHJpbmcoJ0NsaWNrIHRvIGRpc2FtYmlndWF0ZSB0aGlzIGxpbmsgdG86Jyl9PGJyPmA7XG5cdFx0aHRtbCArPSBsaXN0LmpvaW4oJywgJyk7XG5cdFx0cmV0dXJuIGh0bWw7XG5cdH07XG5cdGNvbnN0IG1ha2VGaXhEYWJzID0gKHdpa2lUZXh0LCBuYXZwb3ApID0+IHtcblx0XHRpZiAoXG5cdFx0XHRnZXRWYWx1ZU9mKCdwb3B1cEZpeERhYnMnKSAmJlxuXHRcdFx0aXNEaXNhbWJpZyh3aWtpVGV4dCwgbmF2cG9wLmFydGljbGUpICYmXG5cdFx0XHRUaXRsZS5mcm9tVVJMKGxvY2F0aW9uLmhyZWYpLm5hbWVzcGFjZUlkKCkgIT09IHBnLm5zU3BlY2lhbElkICYmXG5cdFx0XHRuYXZwb3AuYXJ0aWNsZS50YWxrUGFnZSgpXG5cdFx0KSB7XG5cdFx0XHRzZXRQb3B1cEhUTUwobWFrZUZpeERhYih3aWtpVGV4dCwgbmF2cG9wKSwgJ3BvcHVwRml4RGFiJywgbmF2cG9wLmlkTnVtYmVyKTtcblx0XHR9XG5cdH07XG5cdGNvbnN0IHBvcHVwUmVkbGlua0hUTUwgPSAoYXJ0aWNsZSkgPT4ge1xuXHRcdHJldHVybiBjaGFuZ2VMaW5rVGFyZ2V0TGluayh7XG5cdFx0XHRuZXdUYXJnZXQ6IG51bGwsXG5cdFx0XHR0ZXh0OiBwb3B1cFN0cmluZygncmVtb3ZlIHRoaXMgbGluaycpLnNwbGl0KCcgJykuam9pbignJm5ic3A7JyksXG5cdFx0XHRoaW50OiBwb3B1cFN0cmluZygncmVtb3ZlIGFsbCBsaW5rcyB0byB0aGlzIHBhZ2UgZnJvbSB0aGlzIGFydGljbGUnKSxcblx0XHRcdGNsaWNrQnV0dG9uOiBnZXRWYWx1ZU9mKCdwb3B1cFJlZGxpbmtBdXRvQ2xpY2snKSxcblx0XHRcdG9sZFRhcmdldDogYXJ0aWNsZS50b1N0cmluZygpLFxuXHRcdFx0c3VtbWFyeTogc2ltcGxlUHJpbnRmKGdldFZhbHVlT2YoJ3BvcHVwUmVkbGlua1N1bW1hcnknKSwgW2FydGljbGUudG9TdHJpbmcoKV0pLFxuXHRcdH0pO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBkYWIuanNcblx0Ly8gU1RBUlRGSUxFOiBodG1sb3V0cHV0LmpzXG5cdC8vIHRoaXMgaGFzIHRvIHVzZSBhIHRpbWVyIGxvb3AgYXMgd2UgZG9uJ3Qga25vdyBpZiB0aGUgRE9NIGVsZW1lbnQgZXhpc3RzIHdoZW4gd2Ugd2FudCB0byBzZXQgdGhlIHRleHRcblx0Y29uc3Qgc2V0UG9wdXBIVE1MID0gZnVuY3Rpb24gc2V0UG9wdXBIVE1MKHN0ciwgZWxlbWVudElkLCBwb3B1cElkLCBvblN1Y2Nlc3MsIGFwcGVuZCkge1xuXHRcdGlmIChwb3B1cElkID09PSB1bmRlZmluZWQpIHtcblx0XHRcdC8vIGNvbnNvbGUuZXJyb3IoJ1tQb3B1cHNdIHBvcHVwSWQgaXMgbm90IGRlZmluZWQgaW4gc2V0UG9wdXBIVE1MLCBodG1sPScrc3RyLnN1YnN0cmluZygwLDEwMCkpO1xuXHRcdFx0cG9wdXBJZCA9IHBnLmlkTnVtYmVyO1xuXHRcdH1cblx0XHRjb25zdCBwb3B1cEVsZW1lbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKGAjJHtlbGVtZW50SWR9JHtwb3B1cElkfWApO1xuXHRcdGlmIChwb3B1cEVsZW1lbnQpIHtcblx0XHRcdGlmICghYXBwZW5kKSB7XG5cdFx0XHRcdHBvcHVwRWxlbWVudC5pbm5lckhUTUwgPSAnJztcblx0XHRcdH1cblx0XHRcdGlmIChpc1N0cmluZyhzdHIpKSB7XG5cdFx0XHRcdHBvcHVwRWxlbWVudC5pbm5lckhUTUwgKz0gc3RyO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0cG9wdXBFbGVtZW50LmFwcGVuZChzdHIpO1xuXHRcdFx0fVxuXHRcdFx0aWYgKG9uU3VjY2Vzcykge1xuXHRcdFx0XHRvblN1Y2Nlc3MoKTtcblx0XHRcdH1cblx0XHRcdHNldFRpbWVvdXQoY2hlY2tQb3B1cFBvc2l0aW9uLCAxMDApO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdC8vIGNhbGwgdGhpcyBmdW5jdGlvbiBhZ2FpbiBpbiBhIGxpdHRsZSB3aGlsZS4uLlxuXHRcdHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdFx0c2V0UG9wdXBIVE1MKHN0ciwgZWxlbWVudElkLCBwb3B1cElkLCBvblN1Y2Nlc3MpO1xuXHRcdH0sIDYwMCk7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH07XG5cdGNvbnN0IHNldFBvcHVwVHJhaWxlciA9IChzdHIsIGlkKSA9PiB7XG5cdFx0cmV0dXJuIHNldFBvcHVwSFRNTChzdHIsICdwb3B1cERhdGEnLCBpZCk7XG5cdH07XG5cdC8vIGFyZ3MubmF2cG9wdXAgaXMgbWFuZGF0b3J5XG5cdC8vIG9wdGlvbmFsOiBhcmdzLnJlZGlyLCBhcmdzLnJlZGlyVGFyZ2V0XG5cdC8vIEZJWE1FOiB5ZSBnb2RzLCB0aGlzIGlzIHVnbHkgc3R1ZmZcblx0Y29uc3QgZmlsbEVtcHR5U3BhbnMgPSAoYXJncykgPT4ge1xuXHRcdC8vIGlmIHJlZGlyIGlzIHByZXNlbnQgYW5kIHRydWUgdGhlbiByZWRpclRhcmdldCBpcyBtYW5kYXRvcnlcblx0XHRsZXQgcmVkaXIgPSB0cnVlO1xuXHRcdGxldCByY2lkO1xuXHRcdGlmICh0eXBlb2YgYXJncyAhPT0gJ29iamVjdCcgfHwgYXJncy5yZWRpciA9PT0gdW5kZWZpbmVkIHx8ICFhcmdzLnJlZGlyKSB7XG5cdFx0XHRyZWRpciA9IGZhbHNlO1xuXHRcdH1cblx0XHRjb25zdCBhID0gYXJncy5uYXZwb3B1cC5wYXJlbnRBbmNob3I7XG5cdFx0bGV0IGFydGljbGU7XG5cdFx0bGV0IGhpbnQ7XG5cdFx0bGV0IG9sZGlkO1xuXHRcdGxldCBwYXJhbXMgPSB7fTtcblx0XHRpZiAocmVkaXIgJiYgdHlwZW9mIGFyZ3MucmVkaXJUYXJnZXQgPT09IHR5cGVvZiB7fSkge1xuXHRcdFx0YXJ0aWNsZSA9IGFyZ3MucmVkaXJUYXJnZXQ7XG5cdFx0XHQvLyBoaW50PWFydGljbGUuaGludFZhbHVlKCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGFydGljbGUgPSBuZXcgVGl0bGUoKS5mcm9tQW5jaG9yKGEpO1xuXHRcdFx0aGludCA9IGEub3JpZ2luYWxUaXRsZSB8fCBhcnRpY2xlLmhpbnRWYWx1ZSgpO1xuXHRcdFx0cGFyYW1zID0gcGFyc2VQYXJhbXMoYS5ocmVmKTtcblx0XHRcdG9sZGlkID0gZ2V0VmFsdWVPZigncG9wdXBIaXN0b3JpY2FsTGlua3MnKSA/IHBhcmFtcy5vbGRpZCA6IG51bGw7XG5cdFx0XHQoe3JjaWR9ID0gcGFyYW1zKTtcblx0XHR9XG5cdFx0Y29uc3QgeCA9IHtcblx0XHRcdGFydGljbGUsXG5cdFx0XHRoaW50LFxuXHRcdFx0b2xkaWQsXG5cdFx0XHRyY2lkLFxuXHRcdFx0bmF2cG9wOiBhcmdzLm5hdnBvcHVwLFxuXHRcdFx0cGFyYW1zLFxuXHRcdH07XG5cdFx0Y29uc3Qgc3RydWN0dXJlID0gcGcuc3RydWN0dXJlc1tnZXRWYWx1ZU9mKCdwb3B1cFN0cnVjdHVyZScpXTtcblx0XHRpZiAodHlwZW9mIHN0cnVjdHVyZSAhPT0gJ29iamVjdCcpIHtcblx0XHRcdHNldFBvcHVwSFRNTChcblx0XHRcdFx0J3BvcHVwRXJyb3InLFxuXHRcdFx0XHRgVW5rbm93biBzdHJ1Y3R1cmUgKHRoaXMgc2hvdWxkIG5ldmVyIGhhcHBlbik6ICR7cGcub3B0aW9uLnBvcHVwU3RydWN0dXJlfWAsXG5cdFx0XHRcdGFyZ3MubmF2cG9wdXAuaWROdW1iZXJcblx0XHRcdCk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IHNwYW5zID0gZmxhdHRlbihwZy5taXNjLmxheW91dCk7XG5cdFx0Y29uc3QgbnVtc3BhbnMgPSBzcGFucy5sZW5ndGg7XG5cdFx0Y29uc3QgcmVkaXJzID0gcGcubWlzYy5yZWRpclNwYW5zO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgbnVtc3BhbnM7ICsraSkge1xuXHRcdFx0Y29uc3QgZm91bmQgPSByZWRpcnMgJiYgcmVkaXJzLmluY2x1ZGVzKHNwYW5zW2ldKTtcblx0XHRcdC8vIGxvZygncmVkaXI9JyArIHJlZGlyICsgJywgZm91bmQ9JyArIGZvdW5kICsgJywgc3BhbnNbaV09JyArIHNwYW5zW2ldKTtcblx0XHRcdGlmICgoZm91bmQgJiYgIXJlZGlyKSB8fCAoIWZvdW5kICYmIHJlZGlyKSkge1xuXHRcdFx0XHQvLyBsb2coJ3NraXBwaW5nIHRoaXMgc2V0IG9mIHRoZSBsb29wJyk7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3Qgc3RydWN0dXJlZm4gPSBzdHJ1Y3R1cmVbc3BhbnNbaV1dO1xuXHRcdFx0aWYgKHN0cnVjdHVyZWZuID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0Ly8gbm90aGluZyB0byBkbyBmb3IgdGhpcyBzdHJ1Y3R1cmUgcGFydFxuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdGxldCBzZXRmbiA9IHNldFBvcHVwSFRNTDtcblx0XHRcdGlmIChcblx0XHRcdFx0Z2V0VmFsdWVPZigncG9wdXBBY3RpdmVOYXZsaW5rcycpICYmXG5cdFx0XHRcdChzcGFuc1tpXS5pbmRleE9mKCdwb3B1cFRvcExpbmtzJykgPT09IDAgfHwgc3BhbnNbaV0uaW5kZXhPZigncG9wdXBSZWRpclRvcExpbmtzJykgPT09IDApXG5cdFx0XHQpIHtcblx0XHRcdFx0c2V0Zm4gPSBzZXRQb3B1cFRpcHNBbmRIVE1MO1xuXHRcdFx0fVxuXHRcdFx0c3dpdGNoICh0eXBlb2Ygc3RydWN0dXJlZm4pIHtcblx0XHRcdFx0Y2FzZSAnZnVuY3Rpb24nOlxuXHRcdFx0XHRcdGxvZyhgcnVubmluZyAke3NwYW5zW2ldfSh7XG5cdFx0XHRcdFx0XHRhcnRpY2xlOiR7eC5hcnRpY2xlfSwgaGludDoke3guaGludH0sIG9sZGlkOiAke3gub2xkaWR9fSlgKTtcblx0XHRcdFx0XHRzZXRmbihzdHJ1Y3R1cmVmbih4KSwgc3BhbnNbaV0sIGFyZ3MubmF2cG9wdXAuaWROdW1iZXIpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdzdHJpbmcnOlxuXHRcdFx0XHRcdHNldGZuKHN0cnVjdHVyZWZuLCBzcGFuc1tpXSwgYXJncy5uYXZwb3B1cC5pZE51bWJlcik7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0ZXJybG9nKGB1bmtub3duIHRoaW5nIHdpdGggbGFiZWwgJHtzcGFuc1tpXX0gKHNwYW4gaW5kZXggd2FzICR7aX0pYCk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHQvLyBmbGF0dGVuIGFuIGFycmF5XG5cdGNvbnN0IGZsYXR0ZW4gPSBmdW5jdGlvbiBmbGF0dGVuKGxpc3QsIHN0YXJ0KSB7XG5cdFx0Y29uc3QgcmV0ID0gW107XG5cdFx0aWYgKHN0YXJ0ID09PSB1bmRlZmluZWQpIHtcblx0XHRcdHN0YXJ0ID0gMDtcblx0XHR9XG5cdFx0Zm9yIChsZXQgaSA9IHN0YXJ0OyBpIDwgbGlzdC5sZW5ndGg7ICsraSkge1xuXHRcdFx0aWYgKHR5cGVvZiBsaXN0W2ldID09PSB0eXBlb2YgW10pIHtcblx0XHRcdFx0cmV0dXJuIFsuLi5yZXQsIC4uLmZsYXR0ZW4obGlzdFtpXSksIC4uLmZsYXR0ZW4obGlzdCwgaSArIDEpXTtcblx0XHRcdH1cblx0XHRcdHJldC5wdXNoKGxpc3RbaV0pO1xuXHRcdH1cblx0XHRyZXR1cm4gcmV0O1xuXHR9O1xuXHQvLyBHZW5lcmF0ZSBodG1sIGZvciB3aG9sZSBwb3B1cFxuXHRjb25zdCBwb3B1cEhUTUwgPSBmdW5jdGlvbiBwb3B1cEhUTUwoYSkge1xuXHRcdGdldFZhbHVlT2YoJ3BvcHVwU3RydWN0dXJlJyk7XG5cdFx0Y29uc3Qgc3RydWN0dXJlID0gcGcuc3RydWN0dXJlc1twZy5vcHRpb24ucG9wdXBTdHJ1Y3R1cmVdO1xuXHRcdGlmICh0eXBlb2Ygc3RydWN0dXJlICE9PSAnb2JqZWN0Jykge1xuXHRcdFx0Ly8gcmV0dXJuICdVbmtub3duIHN0cnVjdHVyZTogJytwZy5vcHRpb24ucG9wdXBTdHJ1Y3R1cmU7XG5cdFx0XHQvLyBvdmVycmlkZSB1c2VyIGNob2ljZVxuXHRcdFx0cGcub3B0aW9uLnBvcHVwU3RydWN0dXJlID0gcGcub3B0aW9uRGVmYXVsdC5wb3B1cFN0cnVjdHVyZTtcblx0XHRcdHJldHVybiBwb3B1cEhUTUwoYSk7XG5cdFx0fVxuXHRcdGlmICh0eXBlb2Ygc3RydWN0dXJlLnBvcHVwTGF5b3V0ICE9PSAnZnVuY3Rpb24nKSB7XG5cdFx0XHRyZXR1cm4gJ0JhZCBsYXlvdXQnO1xuXHRcdH1cblx0XHRwZy5taXNjLmxheW91dCA9IHN0cnVjdHVyZS5wb3B1cExheW91dCgpO1xuXHRcdHBnLm1pc2MucmVkaXJTcGFucyA9IHR5cGVvZiBzdHJ1Y3R1cmUucG9wdXBSZWRpclNwYW5zID09PSAnZnVuY3Rpb24nID8gc3RydWN0dXJlLnBvcHVwUmVkaXJTcGFucygpIDogW107XG5cdFx0cmV0dXJuIG1ha2VFbXB0eVNwYW5zKHBnLm1pc2MubGF5b3V0LCBhLm5hdnBvcHVwKTtcblx0fTtcblx0Y29uc3QgbWFrZUVtcHR5U3BhbnMgPSBmdW5jdGlvbiBtYWtlRW1wdHlTcGFucyhsaXN0LCBuYXZwb3ApIHtcblx0XHRsZXQgcmV0ID0gJyc7XG5cdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mIGxpc3QpIHtcblx0XHRcdGlmICh0eXBlb2YgZWxlbWVudCA9PT0gdHlwZW9mICcnKSB7XG5cdFx0XHRcdHJldCArPSBlbXB0eVNwYW5IVE1MKGVsZW1lbnQsIG5hdnBvcC5pZE51bWJlciwgJ2RpdicpO1xuXHRcdFx0fSBlbHNlIGlmICh0eXBlb2YgZWxlbWVudCA9PT0gdHlwZW9mIFtdICYmIGVsZW1lbnQubGVuZ3RoID4gMCkge1xuXHRcdFx0XHRyZXQgPSByZXQuc3BsaXQoLyg8XFwvW14+XSo/PiQpLykuam9pbihtYWtlRW1wdHlTcGFucyhlbGVtZW50LCBuYXZwb3ApKTtcblx0XHRcdH0gZWxzZSBpZiAodHlwZW9mIGVsZW1lbnQgPT09IHR5cGVvZiB7fSAmJiBlbGVtZW50Lm5vZGVUeXBlKSB7XG5cdFx0XHRcdHJldCArPSBlbXB0eVNwYW5IVE1MKGVsZW1lbnQubmFtZSwgbmF2cG9wLmlkTnVtYmVyLCBlbGVtZW50Lm5vZGVUeXBlKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIHJldDtcblx0fTtcblx0Y29uc3QgZW1wdHlTcGFuSFRNTCA9IGZ1bmN0aW9uIGVtcHR5U3BhbkhUTUwobmFtZSwgaWQsIHRhZywgY2xhc3NuYW1lKSB7XG5cdFx0dGFnIHx8PSAnc3Bhbic7XG5cdFx0Y2xhc3NuYW1lIHx8PSBlbXB0eVNwYW5IVE1MLmNsYXNzQWxpYXNlc1tuYW1lXTtcblx0XHRjbGFzc25hbWUgfHw9IG5hbWU7XG5cdFx0aWYgKG5hbWUgPT09IGdldFZhbHVlT2YoJ3BvcHVwRHJhZ0hhbmRsZScpKSB7XG5cdFx0XHRjbGFzc25hbWUgKz0gJyBwb3B1cERyYWdIYW5kbGUnO1xuXHRcdH1cblx0XHRyZXR1cm4gc2ltcGxlUHJpbnRmKCc8JXMgaWQ9XCIlc1wiIGNsYXNzPVwiJXNcIj48LyVzPicsIFt0YWcsIG5hbWUgKyBpZCwgY2xhc3NuYW1lLCB0YWddKTtcblx0fTtcblx0ZW1wdHlTcGFuSFRNTC5jbGFzc0FsaWFzZXMgPSB7XG5cdFx0cG9wdXBTZWNvbmRQcmV2aWV3OiAncG9wdXBQcmV2aWV3Jyxcblx0fTtcblx0Ly8gZ2VuZXJhdGUgaHRtbCBmb3IgcG9wdXAgaW1hZ2Vcblx0Ly8gPGEgaWQ9XCJwb3B1cEltYWdlTGlua25cIj48aW1nIGlkPVwicG9wdXBJbWFnZW5cIj5cblx0Ly8gd2hlcmUgbj1pZE51bWJlclxuXHRjb25zdCBpbWFnZUhUTUwgPSAoX2FydGljbGUsIGlkTnVtYmVyKSA9PiB7XG5cdFx0cmV0dXJuIHNpbXBsZVByaW50Zihcblx0XHRcdCc8YSBpZD1cInBvcHVwSW1hZ2VMaW5rJDFcIj4nICtcblx0XHRcdFx0JzxpbWcgYWxpZ249XCJyaWdodFwiIHZhbGlnbj1cInRvcFwiIGlkPVwicG9wdXBJbWckMVwiIHN0eWxlPVwiZGlzcGxheTpub25lXCI+PC9pbWc+JyArXG5cdFx0XHRcdCc8L2E+Jyxcblx0XHRcdFtpZE51bWJlcl1cblx0XHQpO1xuXHR9O1xuXHRjb25zdCBwb3BUaXBzU29vbkZuID0gKGlkLCB3aGVuLCBwb3BEYXRhKSA9PiB7XG5cdFx0d2hlbiB8fD0gMjUwO1xuXHRcdGNvbnN0IHBvcFRpcHMgPSAoKSA9PiB7XG5cdFx0XHRzZXR1cFRvb2x0aXBzKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoYCMke2lkfWApLCBmYWxzZSwgdHJ1ZSwgcG9wRGF0YSk7XG5cdFx0fTtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0c2V0VGltZW91dChwb3BUaXBzLCB3aGVuLCBwb3BEYXRhKTtcblx0XHR9O1xuXHR9O1xuXHRjb25zdCBzZXRQb3B1cFRpcHNBbmRIVE1MID0gKGh0bWwsIGRpdm5hbWUsIGlkbnVtYmVyLCBwb3BEYXRhKSA9PiB7XG5cdFx0c2V0UG9wdXBIVE1MKFxuXHRcdFx0aHRtbCxcblx0XHRcdGRpdm5hbWUsXG5cdFx0XHRpZG51bWJlcixcblx0XHRcdGdldFZhbHVlT2YoJ3BvcHVwU3VicG9wdXBzJykgPyBwb3BUaXBzU29vbkZuKGRpdm5hbWUgKyBpZG51bWJlciwgbnVsbCwgcG9wRGF0YSkgOiBudWxsXG5cdFx0KTtcblx0fTtcblx0Ly8gRU5ERklMRTogaHRtbG91dHB1dC5qc1xuXHQvLyBTVEFSVEZJTEU6IG1vdXNlb3V0LmpzXG5cdC8vIGZ1enp5IGNoZWNrc1xuXHRjb25zdCBmdXp6eUN1cnNvck9mZk1lbnVzID0gKF94LCBfeSwgX2Z1enosIHBhcmVudCkgPT4ge1xuXHRcdGlmICghcGFyZW50KSB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0Y29uc3QgdWxzID0gcGFyZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ3VsJyk7XG5cdFx0Zm9yIChjb25zdCB1bCBvZiB1bHMpIHtcblx0XHRcdGlmICh1bC5jbGFzc05hbWUgPT09ICdwb3B1cF9tZW51JyAmJiB1bC5vZmZzZXRXaWR0aCA+IDApIHtcblx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0fSAvLyBlbHNlIHsgZG9jdW1lbnQudGl0bGUrPScuJzsgfVxuXHRcdH1cblx0XHRyZXR1cm4gdHJ1ZTtcblx0fTtcblx0Y29uc3QgY2hlY2tQb3B1cFBvc2l0aW9uID0gKCkgPT4ge1xuXHRcdC8vIHN0b3AgdGhlIHBvcHVwIHJ1bm5pbmcgb2ZmIHRoZSByaWdodCBvZiB0aGUgc2NyZWVuXG5cdFx0Ly8gRklYTUUgYXZvaWQgcGcuY3VycmVudC5saW5rXG5cdFx0aWYgKHBnLmN1cnJlbnQubGluayAmJiBwZy5jdXJyZW50LmxpbmsubmF2cG9wdXApIHtcblx0XHRcdHBnLmN1cnJlbnQubGluay5uYXZwb3B1cC5saW1pdEhvcml6b250YWxQb3NpdGlvbigpO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgbW91c2VPdXRXaWtpTGluayA9IGZ1bmN0aW9uIG1vdXNlT3V0V2lraUxpbmsoKSB7XG5cdFx0Ly8gY29uc29sZSAoJ21vdXNlT3V0V2lraUxpbmsnKTtcblx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRyZW1vdmVNb2RpZmllcktleUxpc3RlbmVyKHNlbGYpO1xuXHRcdGlmIChzZWxmLm5hdnBvcHVwID09PSBudWxsIHx8IHNlbGYubmF2cG9wdXAgPT09IHVuZGVmaW5lZCkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoIXNlbGYubmF2cG9wdXAuaXNWaXNpYmxlKCkpIHtcblx0XHRcdHNlbGYubmF2cG9wdXAuYmFuaXNoKCk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdHJlc3RvcmVUaXRsZShzZWxmKTtcblx0XHROYXZwb3B1cC50cmFja2VyLmFkZEhvb2socG9zQ2hlY2tlckhvb2soc2VsZi5uYXZwb3B1cCkpO1xuXHR9O1xuXHRjb25zdCBwb3NDaGVja2VySG9vayA9IChuYXZwb3ApID0+IHtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0aWYgKCFuYXZwb3AuaXNWaXNpYmxlKCkpIHtcblx0XHRcdFx0cmV0dXJuIHRydWU7IC8qIHJlbW92ZSB0aGlzIGhvb2sgKi9cblx0XHRcdH1cblx0XHRcdGlmIChOYXZwb3B1cC50cmFja2VyLmRpcnR5KSB7XG5cdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IHt4fSA9IE5hdnBvcHVwLnRyYWNrZXI7XG5cdFx0XHRjb25zdCB7eX0gPSBOYXZwb3B1cC50cmFja2VyO1xuXHRcdFx0Y29uc3QgbW91c2VPdmVyTmF2cG9wID1cblx0XHRcdFx0bmF2cG9wLmlzV2l0aGluKHgsIHksIG5hdnBvcC5mdXp6LCBuYXZwb3AubWFpbkRpdikgfHxcblx0XHRcdFx0IWZ1enp5Q3Vyc29yT2ZmTWVudXMoeCwgeSwgbmF2cG9wLmZ1enosIG5hdnBvcC5tYWluRGl2KTtcblx0XHRcdC8vIEZJWE1FIGl0J2QgYmUgcHJldHRpZXIgdG8gZG8gdGhpcyBpbnRlcm5hbCB0byB0aGUgTmF2cG9wdXAgb2JqZWN0c1xuXHRcdFx0bGV0IHQgPSBnZXRWYWx1ZU9mKCdwb3B1cEhpZGVEZWxheScpO1xuXHRcdFx0aWYgKHQpIHtcblx0XHRcdFx0dCAqPSAxMDAwO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCF0KSB7XG5cdFx0XHRcdGlmICghbW91c2VPdmVyTmF2cG9wKSB7XG5cdFx0XHRcdFx0aWYgKG5hdnBvcC5wYXJlbnRBbmNob3IpIHtcblx0XHRcdFx0XHRcdHJlc3RvcmVUaXRsZShuYXZwb3AucGFyZW50QW5jaG9yKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0bmF2cG9wLmJhbmlzaCgpO1xuXHRcdFx0XHRcdHJldHVybiB0cnVlOyAvKiByZW1vdmUgdGhpcyBob29rICovXG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0fVxuXHRcdFx0Ly8gd2UgaGF2ZSBhIGhpZGUgZGVsYXkgc2V0XG5cdFx0XHRjb25zdCBkID0gRGF0ZS5ub3coKTtcblx0XHRcdGlmICghbmF2cG9wLm1vdXNlTGVhdmluZ1RpbWUpIHtcblx0XHRcdFx0bmF2cG9wLm1vdXNlTGVhdmluZ1RpbWUgPSBkO1xuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHR9XG5cdFx0XHRpZiAobW91c2VPdmVyTmF2cG9wKSB7XG5cdFx0XHRcdG5hdnBvcC5tb3VzZUxlYXZpbmdUaW1lID0gbnVsbDtcblx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKGQgLSBuYXZwb3AubW91c2VMZWF2aW5nVGltZSA+IHQpIHtcblx0XHRcdFx0bmF2cG9wLm1vdXNlTGVhdmluZ1RpbWUgPSBudWxsO1xuXHRcdFx0XHRuYXZwb3AuYmFuaXNoKCk7XG5cdFx0XHRcdHJldHVybiB0cnVlOyAvKiByZW1vdmUgdGhpcyBob29rICovXG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fTtcblx0fTtcblx0Y29uc3QgcnVuU3RvcFBvcHVwVGltZXIgPSAobmF2cG9wKSA9PiB7XG5cdFx0Ly8gYXQgdGhpcyBwb2ludCwgd2Ugc2hvdWxkIGhhdmUgbGVmdCB0aGUgbGluayBidXQgcmVtYWluIHdpdGhpbiB0aGUgcG9wdXBcblx0XHQvLyBzbyB3ZSBjYWxsIHRoaXMgZnVuY3Rpb24gYWdhaW4gdW50aWwgd2UgbGVhdmUgdGhlIHBvcHVwLlxuXHRcdGlmICghbmF2cG9wLnN0b3BQb3B1cFRpbWVyKSB7XG5cdFx0XHRuYXZwb3Auc3RvcFBvcHVwVGltZXIgPSBzZXRJbnRlcnZhbChwb3NDaGVja2VySG9vayhuYXZwb3ApLCA1MDApO1xuXHRcdFx0bmF2cG9wLmFkZEhvb2soXG5cdFx0XHRcdCgpID0+IHtcblx0XHRcdFx0XHRjbGVhckludGVydmFsKG5hdnBvcC5zdG9wUG9wdXBUaW1lcik7XG5cdFx0XHRcdH0sXG5cdFx0XHRcdCdoaWRlJyxcblx0XHRcdFx0J2JlZm9yZSdcblx0XHRcdCk7XG5cdFx0fVxuXHR9O1xuXHQvLyBFTkRGSUxFOiBtb3VzZW91dC5qc1xuXHQvLyBTVEFSVEZJTEU6IHByZXZpZXdtYWtlci5qc1xuXHQvKipcblx0ICogQGZpbGVvdmVydmlld1xuXHQgKiBEZWZpbmVzIHRoZSB7QHNvdXJjZSBQcmV2aWV3bWFrZXJ9IG9iamVjdCwgd2hpY2ggZ2VuZXJhdGVzIHNob3J0IHByZXZpZXdzIGZyb20gd2lraSBtYXJrdXAuXG5cdCAqL1xuXHQvKipcblx0ICogQ3JlYXRlcyBhIG5ldyBQcmV2aWV3bWFrZXJcblx0ICpcblx0ICogQGNvbnN0cnVjdG9yXG5cdCAqIEBjbGFzcyBUaGUgUHJldmlld21ha2VyIGNsYXNzLiBVc2UgYW4gaW5zdGFuY2Ugb2YgdGhpcyB0byBnZW5lcmF0ZSBzaG9ydCBwcmV2aWV3cyBmcm9tIFdpa2l0ZXh0LlxuXHQgKiBAcGFyYW0ge3N0cmluZ30gd2lraVRleHQgVGhlIFdpa2l0ZXh0IHNvdXJjZSBvZiB0aGUgcGFnZSB3ZSB3aXNoIHRvIHByZXZpZXcuXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBiYXNlVXJsIFRoZSB1cmwgd2Ugc2hvdWxkIHByZXBlbmQgd2hlbiBjcmVhdGluZyByZWxhdGl2ZSB1cmxzLlxuXHQgKiBAcGFyYW0ge05hdnBvcHVwfSBvd25lciBUaGUgbmF2cG9wIGFzc29jaWF0ZWQgdG8gdGhpcyBwcmV2aWV3IGdlbmVyYXRvclxuXHQgKi9cblx0Y2xhc3MgUHJldmlld21ha2VyIHtcblx0XHRjb25zdHJ1Y3Rvcih3aWtpVGV4dCwgYmFzZVVybCwgb3duZXIpIHtcblx0XHRcdC8qKiBUaGUgd2lraXRleHQgd2hpY2ggaXMgbWFuaXB1bGF0ZWQgdG8gZ2VuZXJhdGUgdGhlIHByZXZpZXcuICovXG5cdFx0XHR0aGlzLm9yaWdpbmFsRGF0YSA9IHdpa2lUZXh0O1xuXHRcdFx0dGhpcy5iYXNlVXJsID0gYmFzZVVybDtcblx0XHRcdHRoaXMub3duZXIgPSBvd25lcjtcblx0XHRcdHRoaXMubWF4Q2hhcmFjdGVycyA9IGdldFZhbHVlT2YoJ3BvcHVwTWF4UHJldmlld0NoYXJhY3RlcnMnKTtcblx0XHRcdHRoaXMubWF4U2VudGVuY2VzID0gZ2V0VmFsdWVPZigncG9wdXBNYXhQcmV2aWV3U2VudGVuY2VzJyk7XG5cdFx0XHR0aGlzLnNldERhdGEoKTtcblx0XHR9XG5cdFx0c2V0RGF0YSgpIHtcblx0XHRcdGNvbnN0IG1heFNpemUgPSBNYXRoLm1heCgxZTQsIDIgKiB0aGlzLm1heENoYXJhY3RlcnMpO1xuXHRcdFx0dGhpcy5kYXRhID0gdGhpcy5vcmlnaW5hbERhdGEuc2xpY2UoMCwgTWF0aC5tYXgoMCwgbWF4U2l6ZSkpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBSZW1vdmUgSFRNTCBjb21tZW50c1xuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsQ29tbWVudHMoKSB7XG5cdFx0XHQvLyB0aGlzIGFsc28ga2lsbHMgb25lIHRyYWlsaW5nIG5ld2xpbmUsIGVnIFtbZGlhbXlvXV1cblx0XHRcdHRoaXMuZGF0YSA9IHRoaXMuZGF0YS5yZXBsYWNlKC9ePCEtLVteJF0qPy0tPlxcbnxcXG48IS0tW14kXSo/LS0+KD89XFxuKXw8IS0tW14kXSo/LS0+L2csICcnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsRGl2cygpIHtcblx0XHRcdC8vIHNheSBnb29kYnllLCBkaXZzIChjYW4gYmUgbmVzdGVkLCBzbyB1c2UgKiBub3QgKj8pXG5cdFx0XHR0aGlzLmRhdGEgPSB0aGlzLmRhdGEucmVwbGFjZSgvPCAqZGl2W14+XSogKj5bXFxTXFxzXSo/PCAqXFwvICpkaXYgKj4vZ2ksICcnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsR2FsbGVyaWVzKCkge1xuXHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoLzwgKmdhbGxlcnlbXj5dKiAqPltcXFNcXHNdKj88ICpcXC8gKmdhbGxlcnkgKj4vZ2ksICcnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHBhcmFtIHtPYmplY3R9IG9wZW5pbmdcblx0XHQgKiBAcGFyYW0ge09iamVjdH0gY2xvc2luZ1xuXHRcdCAqIEBwYXJhbSB7T2JqZWN0fSBzdWJvcGVuaW5nXG5cdFx0ICogQHBhcmFtIHtPYmplY3R9IHN1YmNsb3Npbmdcblx0XHQgKiBAcGFyYW0ge09iamVjdH0gcmVwbFxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0a2lsbChvcGVuaW5nLCBjbG9zaW5nLCBzdWJvcGVuaW5nLCBzdWJjbG9zaW5nLCByZXBsKSB7XG5cdFx0XHRsZXQgb2xkayA9IHRoaXMuZGF0YTtcblx0XHRcdGxldCBrID0gUHJldmlld21ha2VyLmtpbGxTdHVmZih0aGlzLmRhdGEsIG9wZW5pbmcsIGNsb3NpbmcsIHN1Ym9wZW5pbmcsIHN1YmNsb3NpbmcsIHJlcGwpO1xuXHRcdFx0d2hpbGUgKGsubGVuZ3RoIDwgb2xkay5sZW5ndGgpIHtcblx0XHRcdFx0b2xkayA9IGs7XG5cdFx0XHRcdGsgPSBQcmV2aWV3bWFrZXIua2lsbFN0dWZmKGssIG9wZW5pbmcsIGNsb3NpbmcsIHN1Ym9wZW5pbmcsIHN1YmNsb3NpbmcsIHJlcGwpO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5kYXRhID0gaztcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHBhcmFtIHtPYmplY3R9IHR4dFxuXHRcdCAqIEBwYXJhbSB7T2JqZWN0fSBvcGVuaW5nXG5cdFx0ICogQHBhcmFtIHtPYmplY3R9IGNsb3Npbmdcblx0XHQgKiBAcGFyYW0ge09iamVjdH0gc3Vib3BlbmluZ1xuXHRcdCAqIEBwYXJhbSB7T2JqZWN0fSBzdWJjbG9zaW5nXG5cdFx0ICogQHBhcmFtIHtPYmplY3R9IHJlcGxcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdHN0YXRpYyBraWxsU3R1ZmYodHh0LCBvcGVuaW5nLCBjbG9zaW5nLCBzdWJvcGVuaW5nLCBzdWJjbG9zaW5nLCByZXBsKSB7XG5cdFx0XHRjb25zdCBvcCA9IFByZXZpZXdtYWtlci5tYWtlUmVnZXhwKG9wZW5pbmcpO1xuXHRcdFx0Y29uc3QgY2wgPSBQcmV2aWV3bWFrZXIubWFrZVJlZ2V4cChjbG9zaW5nLCAnXicpO1xuXHRcdFx0Y29uc3Qgc2IgPSBzdWJvcGVuaW5nID8gUHJldmlld21ha2VyLm1ha2VSZWdleHAoc3Vib3BlbmluZywgJ14nKSA6IG51bGw7XG5cdFx0XHRjb25zdCBzYyA9IHN1YmNsb3NpbmcgPyBQcmV2aWV3bWFrZXIubWFrZVJlZ2V4cChzdWJjbG9zaW5nLCAnXicpIDogY2w7XG5cdFx0XHRpZiAoIW9wIHx8ICFjbCkge1xuXHRcdFx0XHR2b2lkIG13Lm5vdGlmeSgnTmF2aWdhdGlvbiBQb3B1cHMgZXJyb3I6IG9wIG9yIGNsIGlzIG51bGwhIHNvbWV0aGluZyBpcyB3cm9uZy4nLCB7XG5cdFx0XHRcdFx0dGFnOiAncG9wdXBzJyxcblx0XHRcdFx0XHR0eXBlOiAnZXJyb3InLFxuXHRcdFx0XHR9KTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCFvcC50ZXN0KHR4dCkpIHtcblx0XHRcdFx0cmV0dXJuIHR4dDtcblx0XHRcdH1cblx0XHRcdGxldCByZXQgPSAnJztcblx0XHRcdGNvbnN0IG9wUmVzdWx0ID0gb3AuZXhlYyh0eHQpO1xuXHRcdFx0cmV0ID0gdHh0LnNsaWNlKDAsIE1hdGgubWF4KDAsIG9wUmVzdWx0LmluZGV4KSk7XG5cdFx0XHR0eHQgPSB0eHQuc2xpY2UoTWF0aC5tYXgoMCwgb3BSZXN1bHQuaW5kZXggKyBvcFJlc3VsdFswXS5sZW5ndGgpKTtcblx0XHRcdGxldCBkZXB0aCA9IDE7XG5cdFx0XHR3aGlsZSAodHh0Lmxlbmd0aCA+IDApIHtcblx0XHRcdFx0bGV0IHJlbW92YWwgPSAwO1xuXHRcdFx0XHRpZiAoZGVwdGggPT09IDEgJiYgY2wudGVzdCh0eHQpKSB7XG5cdFx0XHRcdFx0ZGVwdGgtLTtcblx0XHRcdFx0XHRyZW1vdmFsID0gY2wuZXhlYyh0eHQpWzBdLmxlbmd0aDtcblx0XHRcdFx0fSBlbHNlIGlmIChkZXB0aCA+IDEgJiYgc2MudGVzdCh0eHQpKSB7XG5cdFx0XHRcdFx0ZGVwdGgtLTtcblx0XHRcdFx0XHRyZW1vdmFsID0gc2MuZXhlYyh0eHQpWzBdLmxlbmd0aDtcblx0XHRcdFx0fSBlbHNlIGlmIChzYiAmJiBzYi50ZXN0KHR4dCkpIHtcblx0XHRcdFx0XHRkZXB0aCsrO1xuXHRcdFx0XHRcdHJlbW92YWwgPSBzYi5leGVjKHR4dClbMF0ubGVuZ3RoO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJlbW92YWwgfHw9IDE7XG5cdFx0XHRcdHR4dCA9IHR4dC5zbGljZShNYXRoLm1heCgwLCByZW1vdmFsKSk7XG5cdFx0XHRcdGlmIChkZXB0aCA9PT0gMCkge1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gcmV0ICsgKHJlcGwgfHwgJycpICsgdHh0O1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcGFyYW0ge3N0cmluZ3xSZWdFeHB9IHhcblx0XHQgKiBAcGFyYW0ge3N0cmluZ3xSZWdFeHB9IHByZWZpeFxuXHRcdCAqIEBwYXJhbSB7c3RyaW5nfFJlZ0V4cH0gc3VmZml4XG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRzdGF0aWMgbWFrZVJlZ2V4cCh4LCBwcmVmaXgsIHN1ZmZpeCkge1xuXHRcdFx0cHJlZml4IHx8PSAnJztcblx0XHRcdHN1ZmZpeCB8fD0gJyc7XG5cdFx0XHRsZXQgcmVTdHIgPSAnJztcblx0XHRcdGxldCBmbGFncyA9ICcnO1xuXHRcdFx0aWYgKGlzU3RyaW5nKHgpKSB7XG5cdFx0XHRcdHJlU3RyID0gcHJlZml4ICsgbGl0ZXJhbGl6ZVJlZ2V4KHgpICsgc3VmZml4O1xuXHRcdFx0fSBlbHNlIGlmIChpc1JlZ0V4cCh4KSkge1xuXHRcdFx0XHRsZXQgcyA9IHgudG9TdHJpbmcoKS5zbGljZSgxKTtcblx0XHRcdFx0Y29uc3Qgc3AgPSBzLnNwbGl0KCcvJyk7XG5cdFx0XHRcdGZsYWdzID0gc3AuYXQoLTEpO1xuXHRcdFx0XHRzcFtzcC5sZW5ndGggLSAxXSA9ICcnO1xuXHRcdFx0XHRzID0gc3Auam9pbignLycpO1xuXHRcdFx0XHRzID0gcy5zbGljZSgwLCBNYXRoLm1heCgwLCBzLmxlbmd0aCAtIDEpKTtcblx0XHRcdFx0cmVTdHIgPSBwcmVmaXggKyBzICsgc3VmZml4O1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0bG9nKCdtYWtlUmVnZXhwIGZhaWxlZCcpO1xuXHRcdFx0fVxuXHRcdFx0bG9nKGBtYWtlUmVnZXhwOiBnb3QgcmVTdHI9JHtyZVN0cn0sIGZsYWdzPSR7ZmxhZ3N9YCk7XG5cdFx0XHRyZXR1cm4gbmV3IFJlZ0V4cChyZVN0ciwgZmxhZ3MpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdGtpbGxCb3hUZW1wbGF0ZXMoKSB7XG5cdFx0XHQvLyB0YXhvYm94IHJlbW92YWwuLi4gaW4gZmFjdCwgdGhlcmUncyBhIHNhdWRpcHJpbmNlYm94X2JlZ2luLCBzbyBsZXQncyBiZSBtb3JlIGdlbmVyYWxcblx0XHRcdC8vIGFsc28sIGhhdmUgZmxvYXRfYmVnaW4sIC4uLiBmbG9hdF9lbmRcblx0XHRcdHRoaXMua2lsbCgve3tbXlxcc3t8fV0qPyhmbG9hdHxib3gpWyBfXShiZWdpbnxzdGFydCkvaSwgL319XFxzKi8sICd7eycpO1xuXHRcdFx0Ly8gaW5mb2JveGVzIGV0Y1xuXHRcdFx0Ly8gZnJvbSBaeXh3OiBraWxsIGZyYW1lcyB0b29cblx0XHRcdHRoaXMua2lsbCgve3tbXlxcc3t8fV0qPyhpbmZvYm94fGVsZW1lbnRib3h8ZnJhbWUpWyBfXS9pLCAvfX1cXHMqLywgJ3t7Jyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0a2lsbFRlbXBsYXRlcygpIHtcblx0XHRcdHRoaXMua2lsbCgne3snLCAnfX0nLCAneycsICd9JywgJyAnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsVGFibGVzKCkge1xuXHRcdFx0Ly8gdGFibGVzIGFyZSBiYWQsIHRvb1xuXHRcdFx0Ly8gdGhpcyBjYW4gYmUgc2xvdywgYnV0IGl0J3MgYW4gaW5wcm92ZW1lbnQgb3ZlciBhIGJyb3dzZXIgaGFuZ1xuXHRcdFx0Ly8gdG9ydHVyZSB0ZXN0OiBbW0NvbXBhcmlzb25fb2ZfSW50ZWxfQ2VudHJhbF9Qcm9jZXNzaW5nX1VuaXRzXV1cblx0XHRcdHRoaXMua2lsbCgne3wnLCAvXFx8fVxccyovLCAne3wnKTtcblx0XHRcdHRoaXMua2lsbCgvPHRhYmxlLio/Pi9pLCAvPFxcL3RhYmxlLio/Pi9pLCAvPHRhYmxlLio/Pi9pKTtcblx0XHRcdC8vIHJlbW92ZSBsaW5lcyBzdGFydGluZyB3aXRoIGEgcGlwZSBmb3IgdGhlIGhlbGwgb2YgaXQgKD8pXG5cdFx0XHR0aGlzLmRhdGEgPSB0aGlzLmRhdGEucmVwbGFjZSgvXlxcfC4qJC9nbSwgJycpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdGtpbGxJbWFnZXMoKSB7XG5cdFx0XHRjb25zdCBmb3JiaWRkZW5OYW1lc3BhY2VBbGlhc2VzID0gW107XG5cdFx0XHRmb3IgKGNvbnN0IFtsb2NhbGl6ZWROYW1lc3BhY2VMYywgbmFtZXNwYWNlSWRdIG9mIE9iamVjdC5lbnRyaWVzKG13LmNvbmZpZy5nZXQoJ3dnTmFtZXNwYWNlSWRzJykpKSB7XG5cdFx0XHRcdGlmIChuYW1lc3BhY2VJZCAhPT0gcGcubnNJbWFnZUlkICYmIG5hbWVzcGFjZUlkICE9PSBwZy5uc0NhdGVnb3J5SWQpIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0Zm9yYmlkZGVuTmFtZXNwYWNlQWxpYXNlcy5wdXNoKGxvY2FsaXplZE5hbWVzcGFjZUxjLnNwbGl0KCcgJykuam9pbignWyBfXScpKTsgLy8gdG9kbzogZXNjYXBlIHJlZ2V4cCBmcmFnbWVudHMhXG5cdFx0XHR9XG5cdFx0XHQvLyBpbWFnZXMgYW5kIGNhdGVnb3JpZXMgYXJlIGEgbm9ub1xuXHRcdFx0dGhpcy5raWxsKG5ldyBSZWdFeHAoYFtbXVtbXVxcXFxzKigke2ZvcmJpZGRlbk5hbWVzcGFjZUFsaWFzZXMuam9pbignfCcpfSlcXFxccyo6YCwgJ2knKSwgL11dXFxzKi8sICdbJywgJ10nKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsSFRNTCgpIHtcblx0XHRcdC8vIGtpbGwgPHJlZiAuLi4+Li4uPC9yZWY+XG5cdFx0XHR0aGlzLmtpbGwoLzxyZWZcXGJbXi8+XSo/Pi9pLCAvPFxcL3JlZj4vaSk7XG5cdFx0XHQvLyBsZXQncyBhbHNvIGRlbGV0ZSBlbnRpcmUgbGluZXMgc3RhcnRpbmcgd2l0aCA8LiBpdCdzIHdvcnRoIGEgdHJ5LlxuXHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoLyhefFxcbikgKjwuKi9nLCAnXFxuJyk7XG5cdFx0XHQvLyBhbmQgdGhvc2UgcGVza3kgaHRtbCB0YWdzLCBidXQgbm90IG5vd2lraSBvciBibG9ja3F1b3RlIHRhZ3Ncblx0XHRcdGNvbnN0IHNwbGl0dGVkID0gdGhpcy5kYXRhLnNwbGl0KC8oPFtcXFdcXHddKj8oPzo+fCR8KD89PCkpKS8pO1xuXHRcdFx0Y29uc3QgbGVuID0gc3BsaXR0ZWQubGVuZ3RoO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBsZW47IGkgKz0gMikge1xuXHRcdFx0XHRzd2l0Y2ggKHNwbGl0dGVkW2ldKSB7XG5cdFx0XHRcdFx0Y2FzZSAnPG5vJy5jb25jYXQoJ3dpa2knLCAnPicpOlxuXHRcdFx0XHRcdGNhc2UgJzwvbm8nLmNvbmNhdCgnd2lraScsICc+Jyk6XG5cdFx0XHRcdFx0Y2FzZSAnPGJsb2NrJy5jb25jYXQoJ3F1b3RlJywgJz4nKTpcblx0XHRcdFx0XHRjYXNlICc8L2Jsb2NrJy5jb25jYXQoJ3F1b3RlJywgJz4nKTpcblx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0XHRzcGxpdHRlZFtpXSA9ICcnO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmRhdGEgPSBzcGxpdHRlZC5qb2luKCcnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsQ2h1bmtzKCkge1xuXHRcdFx0Ly8gaGV1cmlzdGljcyBhbGVydFxuXHRcdFx0Ly8gY2h1bmtzIG9mIGl0YWxpYyB0ZXh0PyB5b3UgY3JhenksIG1hbj9cblx0XHRcdGNvbnN0IGl0YWxpY0NodW5rUmVnZXggPSAvKChefFxcbilcXHMqOipcXHMqJydbXiddKFteJ118JycnfCdbXiddKXsyMH0oLnxcXG5bXlxcbl0pKicnW1xccyEuP10qXFxuKSsvZztcblx0XHRcdC8vIGtlZXAgc3R1ZmYgc2VwYXJhdGVkLCB0aG91Z2gsIHNvIHN0aWNrIGluIFxcbiAoZml4ZXMgW1tVbmlvbiBKYWNrXV0/XG5cdFx0XHR0aGlzLmRhdGEgPSB0aGlzLmRhdGEucmVwbGFjZShpdGFsaWNDaHVua1JlZ2V4LCAnXFxuJyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0bW9wdXAoKSB7XG5cdFx0XHQvLyB3ZSBzaW1wbHkgKmNhbid0KiBiZSBkb2luZyB3aXRoIGhvcml6b250YWwgcnVsZXMgcmlnaHQgbm93XG5cdFx0XHR0aGlzLmRhdGEgPSB0aGlzLmRhdGEucmVwbGFjZSgvXi17NCx9L2dtLCAnJyk7XG5cdFx0XHQvLyBubyBpbmRlbnRlZCBsaW5lc1xuXHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoLyhefFxcbikgKjpbXlxcbl0qL2csICcnKTtcblx0XHRcdC8vIHJlcGxhY2UgX19UT0NfXywgX19OT1RPQ19fIGFuZCB3aGF0ZXZlciBlbHNlIHRoZXJlIGlzXG5cdFx0XHQvLyB0aGlzJ2xsIHByb2JhYmx5IGRvXG5cdFx0XHR0aGlzLmRhdGEgPSB0aGlzLmRhdGEucmVwbGFjZSgvXl9fW19hLXpdKl9fICokL2dpbSwgJycpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdGZpcnN0Qml0KCkge1xuXHRcdFx0Ly8gZG9udCd0IGJlIGdpdmluJyBtZSBubyBzdWJzZXF1ZW50IHBhcmFncmFwaHMsIHlvdSBoZWFyIG1lP1xuXHRcdFx0Ly8gLyBmaXJzdCB3ZSBcIm5vcm1hbGl6ZVwiIHNlY3Rpb24gaGVhZGluZ3MsIHJlbW92aW5nIHdoaXRlc3BhY2UgYWZ0ZXIsIGFkZGluZyBiZWZvcmVcblx0XHRcdGxldCBkID0gdGhpcy5kYXRhO1xuXHRcdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwUHJldmlld0N1dEhlYWRpbmdzJykpIHtcblx0XHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoL1xccyooPT0rW149XSo9PSspXFxzKi9nLCAnXFxuXFxuJDEgJyk7XG5cdFx0XHRcdC8vIC8gdGhlbiB3ZSB3YW50IHRvIGdldCByaWQgb2YgcGFyYWdyYXBoIGJyZWFrcyB3aG9zZSB0ZXh0IGVuZHMgYmFkbHlcblx0XHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoLyhbOjtdKSAqXFxuezIsfS9nLCAnJDFcXG4nKTtcblx0XHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoL15cXHMqLywgJycpO1xuXHRcdFx0XHRjb25zdCBzdHVmZiA9IC9eKFteXFxuXXxcXG5cXFMpKi8uZXhlYyh0aGlzLmRhdGEpO1xuXHRcdFx0XHRpZiAoc3R1ZmYpIHtcblx0XHRcdFx0XHRbZF0gPSBzdHVmZjtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoIWdldFZhbHVlT2YoJ3BvcHVwUHJldmlld0ZpcnN0UGFyT25seScpKSB7XG5cdFx0XHRcdFx0ZCA9IHRoaXMuZGF0YTtcblx0XHRcdFx0fVxuXHRcdFx0XHQvLyAvIG5vdyBwdXQgXFxuXFxuIGFmdGVyIHNlY3Rpb25zIHNvIHRoYXQgYnVsbGV0cyBhbmQgbnVtYmVyZWQgbGlzdHMgd29ya1xuXHRcdFx0XHRkID0gZC5yZXBsYWNlKC8oPT0rW149XSo9PSspXFxzKi9nLCAnJDFcXG5cXG4nKTtcblx0XHRcdH1cblx0XHRcdC8vIFNwbGl0IHNlbnRlbmNlcy4gU3VwZXJmbHVvdXMgc2VudGVuY2VzIGFyZSBSSUdIVCBPVVQuXG5cdFx0XHQvLyBub3RlOiBleGFjdGx5IDEgc2V0IG9mIHBhcmVucyBoZXJlIG5lZWRlZCB0byBtYWtlIHRoZSBzbGljZSB3b3JrXG5cdFx0XHRkID0gZC5zcGxpdCgvKFshLj9dK1tcIiddKlxccykvZyk7XG5cdFx0XHQvLyBsZWFkaW5nIHNwYWNlIGlzIGJhZCwgbW1rYXk/XG5cdFx0XHRkWzBdID0gZFswXS5yZXBsYWNlKC9eXFxzKi8sICcnKTtcblx0XHRcdGNvbnN0IG5vdFNlbnRlbmNlRW5kcyA9IC8oW14uXVthLXpdXFwuICpbYS16XXxldGN8c2ljfGRyfG1yfG1yc3xtc3xzdHxub3xvcHxjaXR8XFxbW15cXF1dKnxcXHNbYS16XSkkL2k7XG5cdFx0XHRkID0gdGhpcy5maXhTZW50ZW5jZUVuZHMoZCwgbm90U2VudGVuY2VFbmRzKTtcblx0XHRcdHRoaXMuZnVsbExlbmd0aCA9IGQuam9pbignJykubGVuZ3RoO1xuXHRcdFx0bGV0IG4gPSB0aGlzLm1heFNlbnRlbmNlcztcblx0XHRcdGxldCBkZCA9IFByZXZpZXdtYWtlci5maXJzdFNlbnRlbmNlcyhkLCBuKTtcblx0XHRcdGRvIHtcblx0XHRcdFx0ZGQgPSBQcmV2aWV3bWFrZXIuZmlyc3RTZW50ZW5jZXMoZCwgbik7XG5cdFx0XHRcdC0tbjtcblx0XHRcdH0gd2hpbGUgKGRkLmxlbmd0aCA+IHRoaXMubWF4Q2hhcmFjdGVycyAmJiBuICE9PSAwKTtcblx0XHRcdHRoaXMuZGF0YSA9IGRkO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcGFyYW0ge3N0cmluZ30gc3Ryc1xuXHRcdCAqIEBwYXJhbSB7UmVnRXhwfSByZWdcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdGZpeFNlbnRlbmNlRW5kcyhzdHJzLCByZWcpIHtcblx0XHRcdC8vIHRha2UgYW4gYXJyYXkgb2Ygc3RyaW5ncywgc3Ryc1xuXHRcdFx0Ly8gam9pbiBzdHJzW2ldIHRvIHN0cnNbaSsxXSAmIHN0cnNbaSsyXSBpZiBzdHJzW2ldIG1hdGNoZXMgcmVnZXggcmVnXG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHN0cnMubGVuZ3RoIC0gMjsgKytpKSB7XG5cdFx0XHRcdGlmIChyZWcudGVzdChzdHJzW2ldKSkge1xuXHRcdFx0XHRcdGNvbnN0IGEgPSBbXTtcblx0XHRcdFx0XHRmb3IgKGxldCBqID0gMDsgaiA8IHN0cnMubGVuZ3RoOyArK2opIHtcblx0XHRcdFx0XHRcdGlmIChqIDwgaSkge1xuXHRcdFx0XHRcdFx0XHRhW2pdID0gc3Ryc1tqXTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdGlmIChqID09PSBpKSB7XG5cdFx0XHRcdFx0XHRcdGFbaV0gPSBzdHJzW2ldICsgc3Ryc1tpICsgMV0gKyBzdHJzW2kgKyAyXTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdGlmIChqID4gaSArIDIpIHtcblx0XHRcdFx0XHRcdFx0YVtqIC0gMl0gPSBzdHJzW2pdO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRyZXR1cm4gdGhpcy5maXhTZW50ZW5jZUVuZHMoYSwgcmVnKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHN0cnM7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEBwYXJhbSB7c3RyaW5nW119IHN0cnNcblx0XHQgKiBAcGFyYW0ge251bWJlcn0gaG93bWFueVxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0c3RhdGljIGZpcnN0U2VudGVuY2VzKHN0cnMsIGhvd21hbnkpIHtcblx0XHRcdGNvbnN0IHQgPSBzdHJzLnNsaWNlKDAsIDIgKiBob3dtYW55KTtcblx0XHRcdHJldHVybiB0LmpvaW4oJycpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdGtpbGxCYWRXaGl0ZXNwYWNlKCkge1xuXHRcdFx0Ly8gYWxzbyBjbGVhbnMgdXAgaXNvbGF0ZWQgJycnJ1xuXHRcdFx0dGhpcy5kYXRhID0gdGhpcy5kYXRhLnJlcGxhY2UoL14gKicrICokL2dtLCAnJyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFJ1bnMgdGhlIHZhcmlvdXMgbWV0aG9kcyB0byBnZW5lcmF0ZSB0aGUgcHJldmlldy5cblx0XHQgKiBUaGUgcHJldmlldyBpcyBzdG9yZWQgaW4gdGhlIDxjb2RlPmh0bWw8L2h0bWw+IGZpZWxkLlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRtYWtlUHJldmlldygpIHtcblx0XHRcdGlmIChcblx0XHRcdFx0dGhpcy5vd25lci5hcnRpY2xlLm5hbWVzcGFjZUlkKCkgIT09IHBnLm5zVGVtcGxhdGVJZCAmJlxuXHRcdFx0XHR0aGlzLm93bmVyLmFydGljbGUubmFtZXNwYWNlSWQoKSAhPT0gcGcubnNJbWFnZUlkXG5cdFx0XHQpIHtcblx0XHRcdFx0dGhpcy5raWxsQ29tbWVudHMoKTtcblx0XHRcdFx0dGhpcy5raWxsRGl2cygpO1xuXHRcdFx0XHR0aGlzLmtpbGxHYWxsZXJpZXMoKTtcblx0XHRcdFx0dGhpcy5raWxsQm94VGVtcGxhdGVzKCk7XG5cdFx0XHRcdGlmIChnZXRWYWx1ZU9mKCdwb3B1cFByZXZpZXdLaWxsVGVtcGxhdGVzJykpIHtcblx0XHRcdFx0XHR0aGlzLmtpbGxUZW1wbGF0ZXMoKTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR0aGlzLmtpbGxNdWx0aWxpbmVUZW1wbGF0ZXMoKTtcblx0XHRcdFx0fVxuXHRcdFx0XHR0aGlzLmtpbGxUYWJsZXMoKTtcblx0XHRcdFx0dGhpcy5raWxsSW1hZ2VzKCk7XG5cdFx0XHRcdHRoaXMua2lsbEhUTUwoKTtcblx0XHRcdFx0dGhpcy5raWxsQ2h1bmtzKCk7XG5cdFx0XHRcdHRoaXMubW9wdXAoKTtcblx0XHRcdFx0dGhpcy5maXJzdEJpdCgpO1xuXHRcdFx0XHR0aGlzLmtpbGxCYWRXaGl0ZXNwYWNlKCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0aGlzLmtpbGxIVE1MKCk7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmh0bWwgPSB3aWtpMmh0bWwodGhpcy5kYXRhLCB0aGlzLmJhc2VVcmwpOyAvLyBuZWVkcyBsaXZlcHJldmlld1xuXHRcdFx0dGhpcy5maXhIVE1MKCk7XG5cdFx0XHR0aGlzLnN0cmlwTG9uZ1RlbXBsYXRlcygpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBAcGFyYW0ge3N0cmluZ30gZGF0YVxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0c3RhdGljIGVzV2lraTJIdG1sUGFydChkYXRhKSB7XG5cdFx0XHRjb25zdCByZUxpbmtzID0gLyg/OlxcW1xcWyhbXlxcXXxdKikoPzpcXHwoW15cXF18XSopKSpdXShbYS16XSopKS9naTsgLy8gbWF0Y2ggYSB3aWtpbGlua1xuXHRcdFx0cmVMaW5rcy5sYXN0SW5kZXggPSAwOyAvLyByZXNldCByZWdleFxuXHRcdFx0bGV0IG1hdGNoO1xuXHRcdFx0bGV0IHJlc3VsdCA9ICcnO1xuXHRcdFx0bGV0IHBvc3RmaXhJbmRleCA9IDA7XG5cdFx0XHR3aGlsZSAoKG1hdGNoID0gcmVMaW5rcy5leGVjKGRhdGEpKSAhPT0gbnVsbCkge1xuXHRcdFx0XHQvLyBtYXRjaCBhbGwgd2lraWxpbmtzXG5cdFx0XHRcdC8vIEZJWE1FOiB0aGUgd2F5IHRoYXQgbGluayBpcyBidWlsdCBoZXJlIGlzbid0IHBlcmZlY3QuIEl0IGlzIGNsaWNrYWJsZSwgYnV0IHBvcHVwcyBwcmV2aWV3IHdvbid0IHJlY29nbml6ZSBpdCBpbiBzb21lIGNhc2VzLlxuXHRcdFx0XHRyZXN1bHQgKz0gYCR7cGcuZXNjYXBlUXVvdGVzSFRNTChkYXRhLnN1YnN0cmluZyhwb3N0Zml4SW5kZXgsIG1hdGNoLmluZGV4KSl9PGEgaHJlZj1cIiR7XG5cdFx0XHRcdFx0SW5zdGEuY29uZi5wYXRocy5hcnRpY2xlc1xuXHRcdFx0XHR9JHtwZy5lc2NhcGVRdW90ZXNIVE1MKG1hdGNoWzFdKX1cIj4ke3BnLmVzY2FwZVF1b3Rlc0hUTUwoKG1hdGNoWzJdID8/IG1hdGNoWzFdKSArIG1hdGNoWzNdKX08L2E+YDtcblx0XHRcdFx0cG9zdGZpeEluZGV4ID0gcmVMaW5rcy5sYXN0SW5kZXg7XG5cdFx0XHR9XG5cdFx0XHQvLyBhcHBlbmQgdGhlIHJlc3Rcblx0XHRcdHJlc3VsdCArPSBwZy5lc2NhcGVRdW90ZXNIVE1MKGRhdGEuc2xpY2UoTWF0aC5tYXgoMCwgcG9zdGZpeEluZGV4KSkpO1xuXHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHR9XG5cdFx0ZWRpdFN1bW1hcnlQcmV2aWV3KCkge1xuXHRcdFx0Y29uc3QgcmVBZXMgPSAvXFwvXFwqICooLio/KSAqXFwqXFwvL2c7IC8vIG1hdGNoIHRoZSBmaXJzdCBzZWN0aW9uIG1hcmtlclxuXHRcdFx0cmVBZXMubGFzdEluZGV4ID0gMDsgLy8gcmVzZXQgcmVnZXhcblx0XHRcdGNvbnN0IG1hdGNoID0gcmVBZXMuZXhlYyh0aGlzLmRhdGEpO1xuXHRcdFx0aWYgKG1hdGNoKSB7XG5cdFx0XHRcdC8vIHdlIGhhdmUgYSBzZWN0aW9uIGxpbmsuIFNwbGl0IGl0LCBwcm9jZXNzIGl0LCBjb21iaW5lIGl0LlxuXHRcdFx0XHRjb25zdCBwcmVmaXggPSB0aGlzLmRhdGEuc2xpY2UoMCwgTWF0aC5tYXgoMCwgbWF0Y2guaW5kZXggLSAxKSk7XG5cdFx0XHRcdGNvbnN0IFssIHNlY3Rpb25dID0gbWF0Y2g7XG5cdFx0XHRcdGNvbnN0IHBvc3RmaXggPSB0aGlzLmRhdGEuc2xpY2UoTWF0aC5tYXgoMCwgcmVBZXMubGFzdEluZGV4KSk7XG5cdFx0XHRcdGxldCBzdGFydCA9IFwiPHNwYW4gY2xhc3M9J2F1dG9jb21tZW50Jz5cIjtcblx0XHRcdFx0bGV0IGVuZCA9ICc8L3NwYW4+Jztcblx0XHRcdFx0aWYgKHByZWZpeC5sZW5ndGggPiAwKSB7XG5cdFx0XHRcdFx0c3RhcnQgPSBgJHtQcmV2aWV3bWFrZXIuZXNXaWtpMkh0bWxQYXJ0KHByZWZpeCl9ICR7c3RhcnR9LSBgO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChwb3N0Zml4Lmxlbmd0aCA+IDApIHtcblx0XHRcdFx0XHRlbmQgPSBgOiAke2VuZH0ke1ByZXZpZXdtYWtlci5lc1dpa2kySHRtbFBhcnQocG9zdGZpeCl9YDtcblx0XHRcdFx0fVxuXHRcdFx0XHRjb25zdCB0ID0gbmV3IFRpdGxlKCkuZnJvbVVSTCh0aGlzLmJhc2VVcmwpO1xuXHRcdFx0XHR0LmFuY2hvckZyb21VdGYoc2VjdGlvbik7XG5cdFx0XHRcdGNvbnN0IHNlY3Rpb25MaW5rID0gYCR7XG5cdFx0XHRcdFx0SW5zdGEuY29uZi5wYXRocy5hcnRpY2xlcyArIHBnLmVzY2FwZVF1b3Rlc0hUTUwodC50b1N0cmluZyh0cnVlKSlcblx0XHRcdFx0fSMke3BnLmVzY2FwZVF1b3Rlc0hUTUwodC5hbmNob3IpfWA7XG5cdFx0XHRcdHJldHVybiBgJHtzdGFydH08YSBocmVmPVwiJHtzZWN0aW9uTGlua31cIj4mcmFycjs8L2E+ICR7cGcuZXNjYXBlUXVvdGVzSFRNTChzZWN0aW9uKX0ke2VuZH1gO1xuXHRcdFx0fVxuXHRcdFx0Ly8gZWxzZSB0aGVyZSdzIG5vIHNlY3Rpb24gbGluaywgaHRtbGlmeSB0aGUgd2hvbGUgdGhpbmcuXG5cdFx0XHRyZXR1cm4gUHJldmlld21ha2VyLmVzV2lraTJIdG1sUGFydCh0aGlzLmRhdGEpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBXb3JrcyBhcm91bmQgbGl2ZXByZXZpZXcgYnVncy5cblx0XHQgKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0Zml4SFRNTCgpIHtcblx0XHRcdGlmICghdGhpcy5odG1sKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGxldCByZXQgPSB0aGlzLmh0bWw7XG5cdFx0XHQvLyBmaXggcXVlc3Rpb24gbWFya3MgaW4gd2lraSBsaW5rc1xuXHRcdFx0Ly8gbWF5YmUgdGhpcydsbCBicmVhayBzb21lIHN0dWZmIDotKFxuXHRcdFx0cmV0ID0gcmV0LnJlcGxhY2UobmV3IFJlZ0V4cChgKDxhIGhyZWY9XCIke3BnLndpa2kuYXJ0aWNsZVBhdGh9L1teXCJdKilbP10oLio/XCIpYCwgJ2cnKSwgJyQxJTNGJDInKTtcblx0XHRcdHJldCA9IHJldC5yZXBsYWNlKG5ldyBSZWdFeHAoYCg8YSBocmVmPScke3BnLndpa2kuYXJ0aWNsZVBhdGh9L1teJ10qKVs/XSguKj8nKWAsICdnJyksICckMSUzRiQyJyk7XG5cdFx0XHQvLyBGSVhNRSBmaXggdXAgJSB0b29cblx0XHRcdHRoaXMuaHRtbCA9IHJldDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogR2VuZXJhdGVzIHRoZSBwcmV2aWV3IGFuZCBkaXNwbGF5cyBpdCBpbiB0aGUgY3VycmVudCBwb3B1cC5cblx0XHQgKiBEb2VzIG5vdGhpbmcgaWYgdGhlIGdlbmVyYXRlZCBwcmV2aWV3IGlzIGludmFsaWQgb3IgY29uc2lzdHMgb2Ygd2hpdGVzcGFjZSBvbmx5LlxuXHRcdCAqIEFsc28gYWN0aXZhdGVzIHdpa2lsaW5rcyBpbiB0aGUgcHJldmlldyBmb3Igc3VicG9wdXBzIGlmIHRoZSBwb3B1cFN1YnBvcHVwcyBvcHRpb24gaXMgdHJ1ZS5cblx0XHQgKi9cblx0XHRzaG93UHJldmlldygpIHtcblx0XHRcdHRoaXMubWFrZVByZXZpZXcoKTtcblx0XHRcdGlmICh0eXBlb2YgdGhpcy5odG1sICE9PSB0eXBlb2YgJycpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0aWYgKC9eXFxzKiQvLnRlc3QodGhpcy5odG1sKSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRzZXRQb3B1cEhUTUwoJzxocj4nLCAncG9wdXBQcmVQcmV2aWV3U2VwJywgdGhpcy5vd25lci5pZE51bWJlcik7XG5cdFx0XHRzZXRQb3B1cFRpcHNBbmRIVE1MKHRoaXMuaHRtbCwgJ3BvcHVwUHJldmlldycsIHRoaXMub3duZXIuaWROdW1iZXIsIHtcblx0XHRcdFx0b3duZXI6IHRoaXMub3duZXIsXG5cdFx0XHR9KTtcblx0XHRcdGNvbnN0IG1vcmUgPSB0aGlzLmZ1bGxMZW5ndGggPiB0aGlzLmRhdGEubGVuZ3RoID8gdGhpcy5tb3JlTGluaygpIDogJyc7XG5cdFx0XHRzZXRQb3B1cEhUTUwobW9yZSwgJ3BvcHVwUHJldmlld01vcmUnLCB0aGlzLm93bmVyLmlkTnVtYmVyKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRtb3JlTGluaygpIHtcblx0XHRcdGNvbnN0IGEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJyk7XG5cdFx0XHRhLmNsYXNzTmFtZSA9ICdwb3B1cE1vcmVMaW5rJztcblx0XHRcdGEuaW5uZXJIVE1MID0gcG9wdXBTdHJpbmcoJ21vcmUuLi4nKTtcblx0XHRcdGNvbnN0IHNlbGYgPSB0aGlzO1xuXHRcdFx0YS5vbmNsaWNrID0gKCkgPT4ge1xuXHRcdFx0XHRzZWxmLm1heENoYXJhY3RlcnMgKz0gMjAwMDtcblx0XHRcdFx0c2VsZi5tYXhTZW50ZW5jZXMgKz0gMjA7XG5cdFx0XHRcdHNlbGYuc2V0RGF0YSgpO1xuXHRcdFx0XHRzZWxmLnNob3dQcmV2aWV3KCk7XG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIGE7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0c3RyaXBMb25nVGVtcGxhdGVzKCkge1xuXHRcdFx0Ly8gb3BlcmF0ZXMgb24gdGhlIEhUTUwhXG5cdFx0XHR0aGlzLmh0bWwgPSB0aGlzLmh0bWwucmVwbGFjZSgvXi57MCwxMDAwfXt7W159XSo/KDwocHxicikoIFxcLyk/PlxccyopezIsfShbXnt9XSo/fX0pPy9naSwgJycpO1xuXHRcdFx0dGhpcy5odG1sID0gdGhpcy5odG1sLnNwbGl0KCdcXG4nKS5qb2luKCcgJyk7IC8vIHdvcmthcm91bmQgZm9yIDxwcmU+IHRlbXBsYXRlc1xuXHRcdFx0dGhpcy5odG1sID0gdGhpcy5odG1sLnJlcGxhY2UoL3t7W159XSo8cHJlPltefV0qfX0vZ2ksICcnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRraWxsTXVsdGlsaW5lVGVtcGxhdGVzKCkge1xuXHRcdFx0dGhpcy5raWxsKCd7e3snLCAnfX19Jyk7XG5cdFx0XHR0aGlzLmtpbGwoL1xccyp7e1tee31dKlxcbi8sICd9fScsICd7eycpO1xuXHRcdH1cblx0fVxuXHQvLyBFTkRGSUxFOiBwcmV2aWV3bWFrZXIuanNcblx0Ly8gU1RBUlRGSUxFOiBxdWVyeXByZXZpZXcuanNcblx0Y29uc3QgbG9hZEFQSVByZXZpZXcgPSAocXVlcnlUeXBlLCBhcnRpY2xlLCBuYXZwb3ApID0+IHtcblx0XHRjb25zdCBhcnQgPSBuZXcgVGl0bGUoYXJ0aWNsZSkudXJsU3RyaW5nKCk7XG5cdFx0bGV0IHVybCA9IGAke3BnLndpa2kuYXBpd2lraWJhc2V9P2Zvcm1hdD1qc29uJmZvcm1hdHZlcnNpb249MiZhY3Rpb249cXVlcnkmYDtcblx0XHRsZXQgaHRtbEdlbmVyYXRvciA9ICgpID0+IC8qIGEsIGQgKi8ge1xuXHRcdFx0dm9pZCBtdy5ub3RpZnkoJ2ludmFsaWQgaHRtbCBnZW5lcmF0b3InLCB7dGFnOiAncG9wdXBzJywgdHlwZTogJ2Vycm9yJ30pO1xuXHRcdH07XG5cdFx0bGV0IHVzZXJuYW1lYXJ0ID0gJyc7XG5cdFx0c3dpdGNoIChxdWVyeVR5cGUpIHtcblx0XHRcdGNhc2UgJ2hpc3RvcnknOlxuXHRcdFx0XHR1cmwgKz0gYHRpdGxlcz0ke2FydH0mcHJvcD1yZXZpc2lvbnMmcnZsaW1pdD0ke2dldFZhbHVlT2YoJ3BvcHVwSGlzdG9yeVByZXZpZXdMaW1pdCcpfWA7XG5cdFx0XHRcdGh0bWxHZW5lcmF0b3IgPSBBUEloaXN0b3J5UHJldmlld0hUTUw7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSAnY2F0ZWdvcnknOlxuXHRcdFx0XHR1cmwgKz0gYGxpc3Q9Y2F0ZWdvcnltZW1iZXJzJmNtdGl0bGU9JHthcnR9YDtcblx0XHRcdFx0aHRtbEdlbmVyYXRvciA9IEFQSWNhdGVnb3J5UHJldmlld0hUTUw7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSAndXNlcmluZm8nOiB7XG5cdFx0XHRcdGNvbnN0IHVzZXJuYW1lID0gbmV3IFRpdGxlKGFydGljbGUpLnVzZXJOYW1lKCk7XG5cdFx0XHRcdHVzZXJuYW1lYXJ0ID0gZW5jb2RlVVJJQ29tcG9uZW50KHVzZXJuYW1lKTtcblx0XHRcdFx0dXJsICs9IHBnLnJlLmlwVXNlci50ZXN0KHVzZXJuYW1lKVxuXHRcdFx0XHRcdD8gYGxpc3Q9YmxvY2tzJmJrcHJvcD1yYW5nZXxyZXN0cmljdGlvbnMmYmtpcD0ke3VzZXJuYW1lYXJ0fWBcblx0XHRcdFx0XHQ6IGBsaXN0PXVzZXJzfHVzZXJjb250cmlicyZ1c3Byb3A9YmxvY2tpbmZvfGdyb3Vwc3xlZGl0Y291bnR8cmVnaXN0cmF0aW9ufGdlbmRlciZ1c3VzZXJzPSR7dXNlcm5hbWVhcnR9Jm1ldGE9Z2xvYmFsdXNlcmluZm8mZ3VpcHJvcD1ncm91cHN8dW5hdHRhY2hlZCZndWl1c2VyPSR7dXNlcm5hbWVhcnR9JnVjbGltaXQ9MSZ1Y3Byb3A9dGltZXN0YW1wJnVjdXNlcj0ke3VzZXJuYW1lYXJ0fWA7XG5cdFx0XHRcdGh0bWxHZW5lcmF0b3IgPSBBUEl1c2VySW5mb1ByZXZpZXdIVE1MO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdH1cblx0XHRcdGNhc2UgJ2NvbnRyaWJzJzpcblx0XHRcdFx0dXNlcm5hbWVhcnQgPSBlbmNvZGVVUklDb21wb25lbnQobmV3IFRpdGxlKGFydGljbGUpLnVzZXJOYW1lKCkpO1xuXHRcdFx0XHR1cmwgKz0gYGxpc3Q9dXNlcmNvbnRyaWJzJnVjdXNlcj0ke3VzZXJuYW1lYXJ0fSZ1Y2xpbWl0PSR7Z2V0VmFsdWVPZigncG9wdXBDb250cmlic1ByZXZpZXdMaW1pdCcpfWA7XG5cdFx0XHRcdGh0bWxHZW5lcmF0b3IgPSBBUEljb250cmlic1ByZXZpZXdIVE1MO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgJ2ltYWdlcGFnZXByZXZpZXcnOiB7XG5cdFx0XHRcdGxldCB0cmFpbCA9ICcnO1xuXHRcdFx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBJbWFnZUxpbmtzJykpIHtcblx0XHRcdFx0XHR0cmFpbCA9IGAmbGlzdD1pbWFnZXVzYWdlJml1dGl0bGU9JHthcnR9YDtcblx0XHRcdFx0fVxuXHRcdFx0XHR1cmwgKz0gYHRpdGxlcz0ke2FydH0mcHJvcD1yZXZpc2lvbnN8aW1hZ2VpbmZvJnJ2cHJvcD1jb250ZW50JHt0cmFpbH1gO1xuXHRcdFx0XHRodG1sR2VuZXJhdG9yID0gQVBJaW1hZ2VwYWdlUHJldmlld0hUTUw7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0Y2FzZSAnYmFja2xpbmtzJzpcblx0XHRcdFx0dXJsICs9IGBsaXN0PWJhY2tsaW5rcyZibHRpdGxlPSR7YXJ0fWA7XG5cdFx0XHRcdGh0bWxHZW5lcmF0b3IgPSBBUEliYWNrbGlua3NQcmV2aWV3SFRNTDtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICdyZXZpc2lvbic6XG5cdFx0XHRcdHVybCArPSBhcnRpY2xlLm9sZGlkID8gYHJldmlkcz0ke2FydGljbGUub2xkaWR9YCA6IGB0aXRsZXM9JHthcnRpY2xlLnJlbW92ZUFuY2hvcigpLnVybFN0cmluZygpfWA7XG5cdFx0XHRcdHVybCArPVxuXHRcdFx0XHRcdCcmcHJvcD1yZXZpc2lvbnN8cGFnZXByb3BzfGluZm98aW1hZ2VzfGNhdGVnb3JpZXMmcnZwcm9wPWlkc3x0aW1lc3RhbXB8ZmxhZ3N8Y29tbWVudHx1c2VyfGNvbnRlbnQmY2xsaW1pdD1tYXgmaW1saW1pdD1tYXgnO1xuXHRcdFx0XHRodG1sR2VuZXJhdG9yID0gQVBJcmV2aXNpb25QcmV2aWV3SFRNTDtcblx0XHRcdFx0YnJlYWs7XG5cdFx0fVxuXHRcdHBlbmRpbmdOYXZwb3BUYXNrKG5hdnBvcCk7XG5cdFx0Y29uc3QgY2FsbGJhY2sgPSAoZCkgPT4ge1xuXHRcdFx0bG9nKCdjYWxsYmFjayBvZiBBUEkgZnVuY3Rpb25zIHdhcyBoaXQnKTtcblx0XHRcdGlmIChxdWVyeVR5cGUgPT09ICd1c2VyaW5mbycpIHtcblx0XHRcdFx0Ly8gV2UgbmVlZCB0byBkbyBhbm90aGVyIEFQSSByZXF1ZXN0XG5cdFx0XHRcdGZldGNoVXNlckdyb3VwTmFtZXMoZC5kYXRhKS50aGVuKCgpID0+IHtcblx0XHRcdFx0XHRzaG93QVBJUHJldmlldyhxdWVyeVR5cGUsIGh0bWxHZW5lcmF0b3IoYXJ0aWNsZSwgZCwgbmF2cG9wKSwgbmF2cG9wLmlkTnVtYmVyLCBuYXZwb3AsIGQpO1xuXHRcdFx0XHR9KTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0c2hvd0FQSVByZXZpZXcocXVlcnlUeXBlLCBodG1sR2VuZXJhdG9yKGFydGljbGUsIGQsIG5hdnBvcCksIG5hdnBvcC5pZE51bWJlciwgbmF2cG9wLCBkKTtcblx0XHR9O1xuXHRcdGNvbnN0IGdvID0gKCkgPT4ge1xuXHRcdFx0Z2V0UGFnZVdpdGhDYWNoaW5nKHVybCwgY2FsbGJhY2ssIG5hdnBvcCk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9O1xuXHRcdGlmIChuYXZwb3AudmlzaWJsZSB8fCAhZ2V0VmFsdWVPZigncG9wdXBMYXp5RG93bmxvYWRzJykpIHtcblx0XHRcdGdvKCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdG5hdnBvcC5hZGRIb29rKGdvLCAndW5oaWRlJywgJ2JlZm9yZScsIGBET1dOTE9BRF8ke3F1ZXJ5VHlwZX1fUVVFUllfREFUQWApO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgbGlua0xpc3QgPSAobGlzdCkgPT4ge1xuXHRcdGxpc3Quc29ydCgoeCwgeSkgPT4ge1xuXHRcdFx0cmV0dXJuIHggPT09IHkgPyAwIDogeCA8IHkgPyAtMSA6IDE7XG5cdFx0fSk7XG5cdFx0Y29uc3QgYnVmID0gW107XG5cdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mIGxpc3QpIHtcblx0XHRcdGJ1Zi5wdXNoKFxuXHRcdFx0XHR3aWtpTGluayh7XG5cdFx0XHRcdFx0YXJ0aWNsZTogbmV3IFRpdGxlKGVsZW1lbnQpLFxuXHRcdFx0XHRcdHRleHQ6IGVsZW1lbnQuc3BsaXQoJyAnKS5qb2luKCcmbmJzcDsnKSxcblx0XHRcdFx0XHRhY3Rpb246ICd2aWV3Jyxcblx0XHRcdFx0fSlcblx0XHRcdCk7XG5cdFx0fVxuXHRcdHJldHVybiBidWYuam9pbignLCAnKTtcblx0fTtcblx0Y29uc3QgZ2V0VGltZU9mZnNldCA9ICgpID0+IHtcblx0XHRjb25zdCB0eiA9IG13LnVzZXIub3B0aW9ucy5nZXQoJ3RpbWVjb3JyZWN0aW9uJyk7XG5cdFx0aWYgKHR6ICYmIHR6LmluY2x1ZGVzKCd8JykpIHtcblx0XHRcdC8vIE5ldyBmb3JtYXRcblx0XHRcdHJldHVybiBOdW1iZXIucGFyc2VJbnQodHouc3BsaXQoJ3wnKVsxXSwgMTApO1xuXHRcdH1cblx0XHRyZXR1cm4gMDtcblx0fTtcblx0Y29uc3QgZ2V0VGltZVpvbmUgPSAoKSA9PiB7XG5cdFx0aWYgKCFwZy51c2VyLnRpbWVab25lKSB7XG5cdFx0XHRjb25zdCB0eiA9IG13LnVzZXIub3B0aW9ucy5nZXQoJ3RpbWVjb3JyZWN0aW9uJyk7XG5cdFx0XHRwZy51c2VyLnRpbWVab25lID0gJ1VUQyc7XG5cdFx0XHRpZiAodHopIHtcblx0XHRcdFx0Y29uc3QgdHpDb21wb25lbnRzID0gdHouc3BsaXQoJ3wnKTtcblx0XHRcdFx0aWYgKHR6Q29tcG9uZW50cy5sZW5ndGggPT09IDMgJiYgdHpDb21wb25lbnRzWzBdID09PSAnWm9uZUluZm8nKSB7XG5cdFx0XHRcdFx0WywgLCBwZy51c2VyLnRpbWVab25lXSA9IHR6Q29tcG9uZW50cztcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRlcnJsb2coYFVuZXhwZWN0ZWQgdGltZXpvbmUgaW5mb3JtYXRpb246ICR7dHp9YCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIHBnLnVzZXIudGltZVpvbmU7XG5cdH07XG5cdC8qKlxuXHQgKiBTaG91bGQgd2UgdXNlIGFuIG9mZnNldCBvciBjYW4gd2UgdXNlIHByb3BlciB0aW1lem9uZXNcblx0ICovXG5cdGNvbnN0IHVzZVRpbWVPZmZzZXQgPSAoKSA9PiB7XG5cdFx0aWYgKEludGwuRGF0ZVRpbWVGb3JtYXQucHJvdG90eXBlLmZvcm1hdFRvUGFydHMgPT09IHVuZGVmaW5lZCkge1xuXHRcdFx0Ly8gSUUgMTFcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHRjb25zdCB0eiA9IG13LnVzZXIub3B0aW9ucy5nZXQoJ3RpbWVjb3JyZWN0aW9uJyk7XG5cdFx0aWYgKHR6ICYmICF0ei5pbmNsdWRlcygnWm9uZUluZm98JykpIHtcblx0XHRcdC8vIFN5c3RlbXwgRGVmYXVsdCBzeXN0ZW0gdGltZSwgZGVmYXVsdCBmb3IgdXNlcnMgd2hvIGRpZG4ndCBjb25maWd1cmUgdGltZXpvbmVcblx0XHRcdC8vIE9mZnNldHwgTWFudWFsIGRlZmluZWQgb2Zmc2V0IGJ5IHVzZXJcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHRyZXR1cm4gZmFsc2U7XG5cdH07XG5cdC8qKlxuXHQgKiBBcnJheSBvZiBsb2NhbGVzIGZvciB0aGUgcHVycG9zZSBvZiBqYXZhc2NyaXB0IGxvY2FsZSBiYXNlZCBmb3JtYXR0aW5nXG5cdCAqIEZpbHRlcnMgZG93biB0byB0aG9zZSBzdXBwb3J0ZWQgYnkgdGhlIGJyb3dzZXIuIEVtcHR5IFtdID09PSBTeXN0ZW0ncyBkZWZhdWx0IGxvY2FsZVxuXHQgKi9cblx0Y29uc3QgZ2V0TG9jYWxlcyA9ICgpID0+IHtcblx0XHRpZiAoIXBnLnVzZXIubG9jYWxlcykge1xuXHRcdFx0bGV0IHVzZXJMYW5ndWFnZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ2h0bWwnKS5nZXRBdHRyaWJ1dGUoJ2xhbmcnKTsgLy8gbWFrZSBzdXJlIHdlIGhhdmUgSFRNTCBsb2NhbGVcblx0XHRcdGlmIChnZXRWYWx1ZU9mKCdwb3B1cExvY2FsZScpKSB7XG5cdFx0XHRcdHVzZXJMYW5ndWFnZSA9IGdldFZhbHVlT2YoJ3BvcHVwTG9jYWxlJyk7XG5cdFx0XHR9IGVsc2UgaWYgKHVzZXJMYW5ndWFnZSA9PT0gJ2VuJykge1xuXHRcdFx0XHQvLyBlbi53cCB0ZW5kcyB0byB0cmVhdCB0aGlzIGFzIGludGVybmF0aW9uYWwgZW5nbGlzaCAvIHVuc3BlY2lmaWVkXG5cdFx0XHRcdC8vIGJ1dCB3ZSBoYXZlIG1vcmUgc3BlY2lmaWMgc2V0dGluZ3MgaW4gdXNlciBvcHRpb25zXG5cdFx0XHRcdHVzZXJMYW5ndWFnZSA9IGdldE1XRGF0ZUZvcm1hdCgpID09PSAnbWR5JyA/ICdlbi1VUycgOiAnZW4tR0InO1xuXHRcdFx0fVxuXHRcdFx0cGcudXNlci5sb2NhbGVzID0gSW50bC5EYXRlVGltZUZvcm1hdC5zdXBwb3J0ZWRMb2NhbGVzT2YoW3VzZXJMYW5ndWFnZSwgbmF2aWdhdG9yLmxhbmd1YWdlXSk7XG5cdFx0fVxuXHRcdHJldHVybiBwZy51c2VyLmxvY2FsZXM7XG5cdH07XG5cdC8qKlxuXHQgKiBSZXRyaWV2ZSBjb25maWd1cmVkIE1XIGRhdGUgZm9ybWF0IGZvciB0aGlzIHVzZXJcblx0ICogVGhlc2UgY2FuIGJlXG5cdCAqIGRlZmF1bHRcblx0ICogZG15OiB0aW1lLCBkbXlcblx0ICogbWR5OiB0aW1lLCBtZHlcblx0ICogeW1kOiB0aW1lLCB5bWRcblx0ICogZG15dDogZG15LCB0aW1lXG5cdCAqIGRteXRzOiBkbXksIHRpbWUgKyBzZWNvbmRzXG5cdCAqIElTTyA4NjAxOiBZWVlZLU1NLUREVGhoOm1tOnNzIChsb2NhbCB0aW1lKVxuXHQgKlxuXHQgKiBUaGlzIGlzbid0IHRvbyB1c2VmdWwgZm9yIHVzLCBhcyBKUyBkb2Vzbid0IGhhdmUgZm9ybWF0dGVycyB0byBtYXRjaCB0aGVzZSBwcml2YXRlIHNwZWNpZmllcnNcblx0ICovXG5cdGNvbnN0IGdldE1XRGF0ZUZvcm1hdCA9ICgpID0+IHtcblx0XHRyZXR1cm4gbXcudXNlci5vcHRpb25zLmdldCgnZGF0ZScpO1xuXHR9O1xuXHQvKipcblx0ICogQ3JlYXRlcyBhIEhUTUwgdGFibGUgdGhhdCdzIHNob3duIGluIHRoZSBoaXN0b3J5IGFuZCB1c2VyLWNvbnRyaWJzIHBvcHVwcy5cblx0ICpcblx0ICogQHBhcmFtIHtzdHJpbmd9IGFydGljbGVcblx0ICogQHBhcmFtIHtPYmplY3RbXX0gaCAtIGEgbGlzdCBvZiByZXZpc2lvbnMsIHJldHVybmVkIGZyb20gdGhlIEFQSVxuXHQgKiBAcGFyYW0ge2Jvb2xlYW59IHJlYWxseUNvbnRyaWJzIC0gdHJ1ZSBvbmx5IGlmIHdlJ3JlIGRpc3BsYXlpbmcgdXNlciBjb250cmlidXRpb25zXG5cdCAqL1xuXHRjb25zdCBlZGl0UHJldmlld1RhYmxlID0gKGFydGljbGUsIGgsIHJlYWxseUNvbnRyaWJzKSA9PiB7XG5cdFx0bGV0IGh0bWwgPSBbJzx0YWJsZT4nXTtcblx0XHRsZXQgZGF5O1xuXHRcdGxldCBjdXJhcnQgPSBhcnRpY2xlO1xuXHRcdGxldCBwYWdlO1xuXHRcdGxldCBtYWtlRmlyc3RDb2x1bW5MaW5rcztcblx0XHRpZiAocmVhbGx5Q29udHJpYnMpIHtcblx0XHRcdC8vIFdlJ3JlIHNob3dpbmcgdXNlciBjb250cmlidXRpb25zLCBzbyBtYWtlIChkaWZmIHwgaGlzdCkgbGlua3Ncblx0XHRcdG1ha2VGaXJzdENvbHVtbkxpbmtzID0gKGN1cnJlbnRSZXZpc2lvbikgPT4ge1xuXHRcdFx0XHRsZXQgcmVzdWx0ID0gJygnO1xuXHRcdFx0XHRyZXN1bHQgKz1cblx0XHRcdFx0XHRgPGEgaHJlZj1cIiR7cGcud2lraS50aXRsZWJhc2V9JHtuZXcgVGl0bGUoY3VycmVudFJldmlzaW9uLnRpdGxlKS51cmxTdHJpbmcoKX0mZGlmZj1wcmV2YCArXG5cdFx0XHRcdFx0YCZvbGRpZD0ke2N1cnJlbnRSZXZpc2lvbi5yZXZpZH1cIj4ke3BvcHVwU3RyaW5nKCdkaWZmJyl9PC9hPmA7XG5cdFx0XHRcdHJlc3VsdCArPSAnJm5ic3A7fCZuYnNwOyc7XG5cdFx0XHRcdHJlc3VsdCArPSBgPGEgaHJlZj1cIiR7cGcud2lraS50aXRsZWJhc2V9JHtuZXcgVGl0bGUoXG5cdFx0XHRcdFx0Y3VycmVudFJldmlzaW9uLnRpdGxlXG5cdFx0XHRcdCkudXJsU3RyaW5nKCl9JmFjdGlvbj1oaXN0b3J5XCI+JHtwb3B1cFN0cmluZygnaGlzdCcpfTwvYT5gO1xuXHRcdFx0XHRyZXN1bHQgKz0gJyknO1xuXHRcdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdFx0fTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Ly8gSXQncyBhIHJlZ3VsYXIgaGlzdG9yeSBwYWdlLCBzbyBtYWtlIChjdXIgfCBsYXN0KSBsaW5rc1xuXHRcdFx0Y29uc3QgZmlyc3RSZXZpZCA9IGhbMF0ucmV2aWQ7XG5cdFx0XHRtYWtlRmlyc3RDb2x1bW5MaW5rcyA9IChjdXJyZW50UmV2aXNpb24pID0+IHtcblx0XHRcdFx0bGV0IHJlc3VsdCA9ICcoJztcblx0XHRcdFx0cmVzdWx0ICs9IGA8YSBocmVmPVwiJHtwZy53aWtpLnRpdGxlYmFzZX0ke25ldyBUaXRsZShjdXJhcnQpLnVybFN0cmluZygpfSZkaWZmPSR7Zmlyc3RSZXZpZH0mb2xkaWQ9JHtcblx0XHRcdFx0XHRjdXJyZW50UmV2aXNpb24ucmV2aWRcblx0XHRcdFx0fVwiPiR7cG9wdXBTdHJpbmcoJ2N1cicpfTwvYT5gO1xuXHRcdFx0XHRyZXN1bHQgKz0gJyZuYnNwO3wmbmJzcDsnO1xuXHRcdFx0XHRyZXN1bHQgKz0gYDxhIGhyZWY9XCIke3BnLndpa2kudGl0bGViYXNlfSR7bmV3IFRpdGxlKGN1cmFydCkudXJsU3RyaW5nKCl9JmRpZmY9cHJldiZvbGRpZD0ke1xuXHRcdFx0XHRcdGN1cnJlbnRSZXZpc2lvbi5yZXZpZFxuXHRcdFx0XHR9XCI+JHtwb3B1cFN0cmluZygnbGFzdCcpfTwvYT5gO1xuXHRcdFx0XHRyZXN1bHQgKz0gJyknO1xuXHRcdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0Zm9yIChjb25zdCBbaSwgZWxlbWVudF0gb2YgaC5lbnRyaWVzKCkpIHtcblx0XHRcdGlmIChyZWFsbHlDb250cmlicykge1xuXHRcdFx0XHRwYWdlID0gZWxlbWVudC50aXRsZTtcblx0XHRcdFx0Y3VyYXJ0ID0gbmV3IFRpdGxlKHBhZ2UpO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgbWlub3IgPSBlbGVtZW50Lm1pbm9yID8gJzxiPm0gPC9iPicgOiAnJztcblx0XHRcdGNvbnN0IGVkaXREYXRlID0gbmV3IERhdGUoZWxlbWVudC50aW1lc3RhbXApO1xuXHRcdFx0bGV0IHRoaXNEYXkgPSBmb3JtYXR0ZWREYXRlKGVkaXREYXRlKTtcblx0XHRcdGNvbnN0IHRoaXNUaW1lID0gZm9ybWF0dGVkVGltZShlZGl0RGF0ZSk7XG5cdFx0XHRpZiAodGhpc0RheSA9PT0gZGF5KSB7XG5cdFx0XHRcdHRoaXNEYXkgPSAnJztcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGRheSA9IHRoaXNEYXk7XG5cdFx0XHR9XG5cdFx0XHRpZiAodGhpc0RheSkge1xuXHRcdFx0XHRodG1sLnB1c2goYDx0cj48dGQgY29sc3Bhbj0zPjxzcGFuIGNsYXNzPVwicG9wdXBfaGlzdG9yeV9kYXRlXCI+JHt0aGlzRGF5fTwvc3Bhbj48L3RkPjwvdHI+YCk7XG5cdFx0XHR9XG5cdFx0XHRodG1sLnB1c2goXG5cdFx0XHRcdGA8dHIgY2xhc3M9XCJwb3B1cF9oaXN0b3J5X3Jvd18ke2kgJSAyID8gJ29kZCcgOiAnZXZlbid9XCI+YCxcblx0XHRcdFx0YDx0ZD4ke21ha2VGaXJzdENvbHVtbkxpbmtzKGVsZW1lbnQpfTwvdGQ+YCxcblx0XHRcdFx0Jzx0ZD4nICtcblx0XHRcdFx0XHRgPGEgaHJlZj1cIiR7cGcud2lraS50aXRsZWJhc2V9JHtuZXcgVGl0bGUoY3VyYXJ0KS51cmxTdHJpbmcoKX0mb2xkaWQ9JHtcblx0XHRcdFx0XHRcdGVsZW1lbnQucmV2aWRcblx0XHRcdFx0XHR9XCI+JHt0aGlzVGltZX08L2E+PC90ZD5gXG5cdFx0XHQpO1xuXHRcdFx0bGV0IGNvbDN1cmwgPSAnJztcblx0XHRcdGxldCBjb2wzdHh0ID0gJyc7XG5cdFx0XHRpZiAocmVhbGx5Q29udHJpYnMpIHtcblx0XHRcdFx0Y29sM3VybCA9IHBnLndpa2kudGl0bGViYXNlICsgY3VyYXJ0LnVybFN0cmluZygpO1xuXHRcdFx0XHRjb2wzdHh0ID0gcGcuZXNjYXBlUXVvdGVzSFRNTChwYWdlKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGNvbnN0IHt1c2VyfSA9IGVsZW1lbnQ7XG5cdFx0XHRcdGlmIChlbGVtZW50LnVzZXJoaWRkZW4pIHtcblx0XHRcdFx0XHRjb2wzdXJsID0gZ2V0VmFsdWVPZigncG9wdXBSZXZEZWxVcmwnKTtcblx0XHRcdFx0XHRjb2wzdHh0ID0gcGcuZXNjYXBlUXVvdGVzSFRNTChwb3B1cFN0cmluZygncmV2ZGVsJykpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGNvbDN1cmwgPSBwZy5yZS5pcFVzZXIudGVzdCh1c2VyKVxuXHRcdFx0XHRcdFx0PyBgJHtcblx0XHRcdFx0XHRcdFx0XHRwZy53aWtpLnRpdGxlYmFzZSArIG13LmNvbmZpZy5nZXQoJ3dnRm9ybWF0dGVkTmFtZXNwYWNlcycpW3BnLm5zU3BlY2lhbElkXVxuXHRcdFx0XHRcdFx0XHR9OkNvbnRyaWJ1dGlvbnMmdGFyZ2V0PSR7bmV3IFRpdGxlKHVzZXIpLnVybFN0cmluZygpfWBcblx0XHRcdFx0XHRcdDogYCR7cGcud2lraS50aXRsZWJhc2UgKyBtdy5jb25maWcuZ2V0KCd3Z0Zvcm1hdHRlZE5hbWVzcGFjZXMnKVtwZy5uc1VzZXJJZF19OiR7bmV3IFRpdGxlKFxuXHRcdFx0XHRcdFx0XHRcdHVzZXJcblx0XHRcdFx0XHRcdFx0KS51cmxTdHJpbmcoKX1gO1xuXHRcdFx0XHRcdGNvbDN0eHQgPSBwZy5lc2NhcGVRdW90ZXNIVE1MKHVzZXIpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRodG1sLnB1c2goYDx0ZD4ke3JlYWxseUNvbnRyaWJzID8gbWlub3IgOiAnJ308YSBocmVmPVwiJHtjb2wzdXJsfVwiPiR7Y29sM3R4dH08L2E+PC90ZD5gKTtcblx0XHRcdGxldCBjb21tZW50ID0gJyc7XG5cdFx0XHRjb25zdCBjID0gZWxlbWVudC5jb21tZW50IHx8IGVsZW1lbnQuY29udGVudDtcblx0XHRcdGlmIChjKSB7XG5cdFx0XHRcdGNvbW1lbnQgPSBuZXcgUHJldmlld21ha2VyKGMsIG5ldyBUaXRsZShjdXJhcnQpLnRvVXJsKCkpLmVkaXRTdW1tYXJ5UHJldmlldygpO1xuXHRcdFx0fSBlbHNlIGlmIChlbGVtZW50LmNvbW1lbnRoaWRkZW4pIHtcblx0XHRcdFx0Y29tbWVudCA9IHBvcHVwU3RyaW5nKCdyZXZkZWwnKTtcblx0XHRcdH1cblx0XHRcdGh0bWwucHVzaChgPHRkPiR7cmVhbGx5Q29udHJpYnMgPyAnJyA6IG1pbm9yfSR7Y29tbWVudH08L3RkPmAsICc8L3RyPicpO1xuXHRcdFx0aHRtbCA9IFtodG1sLmpvaW4oJycpXTtcblx0XHR9XG5cdFx0aHRtbC5wdXNoKCc8L3RhYmxlPicpO1xuXHRcdHJldHVybiBodG1sLmpvaW4oJycpO1xuXHR9O1xuXHRjb25zdCBhZGp1c3REYXRlID0gKGQsIG9mZnNldCkgPT4ge1xuXHRcdC8vIG9mZnNldCBpcyBpbiBtaW51dGVzXG5cdFx0Y29uc3QgbyA9IG9mZnNldCAqIDYwICogMTAwMDtcblx0XHRyZXR1cm4gbmV3IERhdGUoK2QgKyBvKTtcblx0fTtcblx0LyoqXG5cdCAqIFRoaXMgcmVsaWVzIG9uIHRoZSBEYXRlIHBhcnNlciB1bmRlcnN0YW5kaW5nIGVuLVVTIGRhdGVzLFxuXHQgKiB3aGljaCBpcyBwcmV0dHkgc2FmZSBhc3N1bXB0aW9uLCBidXQgbm90IHBlcmZlY3QuXG5cdCAqXG5cdCAqIEBwYXJhbSB7RGF0ZX0gZGF0ZVxuXHQgKiBAcGFyYW0ge3N0cmluZ30gdGltZVpvbmVcblx0ICovXG5cdGNvbnN0IGNvbnZlcnRUaW1lWm9uZSA9IChkYXRlLCB0aW1lWm9uZSkgPT4ge1xuXHRcdHJldHVybiBuZXcgRGF0ZShkYXRlLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycsIHt0aW1lWm9uZX0pKTtcblx0fTtcblx0Y29uc3QgZm9ybWF0dGVkRGF0ZVRpbWUgPSAoZGF0ZSkgPT4ge1xuXHRcdC8vIGZhbGxiYWNrIGZvciBJRTExIGFuZCB1bmtub3duIHRpbWV6b25lc1xuXHRcdGlmICh1c2VUaW1lT2Zmc2V0KCkpIHtcblx0XHRcdHJldHVybiBgJHtmb3JtYXR0ZWREYXRlKGRhdGUpfSAke2Zvcm1hdHRlZFRpbWUoZGF0ZSl9YDtcblx0XHR9XG5cdFx0aWYgKGdldE1XRGF0ZUZvcm1hdCgpID09PSAnSVNPIDg2MDEnKSB7XG5cdFx0XHRjb25zdCBkMiA9IGNvbnZlcnRUaW1lWm9uZShkYXRlLCBnZXRUaW1lWm9uZSgpKTtcblx0XHRcdHJldHVybiBgJHttYXAoemVyb0ZpbGwsIFtkMi5nZXRGdWxsWWVhcigpLCBkMi5nZXRNb250aCgpICsgMSwgZDIuZ2V0RGF0ZSgpXSkuam9pbignLScpfVQke21hcCh6ZXJvRmlsbCwgW1xuXHRcdFx0XHRkMi5nZXRIb3VycygpLFxuXHRcdFx0XHRkMi5nZXRNaW51dGVzKCksXG5cdFx0XHRcdGQyLmdldFNlY29uZHMoKSxcblx0XHRcdF0pLmpvaW4oJzonKX1gO1xuXHRcdH1cblx0XHRjb25zdCBvcHRpb25zID0gZ2V0VmFsdWVPZigncG9wdXBEYXRlVGltZUZvcm1hdHRlck9wdGlvbnMnKTtcblx0XHRvcHRpb25zLnRpbWVab25lID0gZ2V0VGltZVpvbmUoKTtcblx0XHRyZXR1cm4gZGF0ZS50b0xvY2FsZVN0cmluZyhnZXRMb2NhbGVzKCksIG9wdGlvbnMpO1xuXHR9O1xuXHRjb25zdCBmb3JtYXR0ZWREYXRlID0gKGRhdGUpID0+IHtcblx0XHRsZXQgZDI7XG5cdFx0Ly8gZmFsbGJhY2sgZm9yIElFMTEgYW5kIHVua25vd24gdGltZXpvbmVzXG5cdFx0aWYgKHVzZVRpbWVPZmZzZXQoKSkge1xuXHRcdFx0Ly8gd2UgYWRqdXN0IHRoZSBVVEMgdGltZSwgc28gd2UgcHJpbnQgdGhlIGFkanVzdGVkIFVUQywgYnV0IG5vdCByZWFsbHkgVVRDIHZhbHVlc1xuXHRcdFx0ZDIgPSBhZGp1c3REYXRlKGRhdGUsIGdldFRpbWVPZmZzZXQoKSk7XG5cdFx0XHRyZXR1cm4gbWFwKHplcm9GaWxsLCBbZDIuZ2V0VVRDRnVsbFllYXIoKSwgZDIuZ2V0VVRDTW9udGgoKSArIDEsIGQyLmdldFVUQ0RhdGUoKV0pLmpvaW4oJy0nKTtcblx0XHR9XG5cdFx0aWYgKGdldE1XRGF0ZUZvcm1hdCgpID09PSAnSVNPIDg2MDEnKSB7XG5cdFx0XHRkMiA9IGNvbnZlcnRUaW1lWm9uZShkYXRlLCBnZXRUaW1lWm9uZSgpKTtcblx0XHRcdHJldHVybiBtYXAoemVyb0ZpbGwsIFtkMi5nZXRGdWxsWWVhcigpLCBkMi5nZXRNb250aCgpICsgMSwgZDIuZ2V0RGF0ZSgpXSkuam9pbignLScpO1xuXHRcdH1cblx0XHRjb25zdCBvcHRpb25zID0gZ2V0VmFsdWVPZigncG9wdXBEYXRlRm9ybWF0dGVyT3B0aW9ucycpO1xuXHRcdG9wdGlvbnMudGltZVpvbmUgPSBnZXRUaW1lWm9uZSgpO1xuXHRcdHJldHVybiBkYXRlLnRvTG9jYWxlRGF0ZVN0cmluZyhnZXRMb2NhbGVzKCksIG9wdGlvbnMpO1xuXHR9O1xuXHRjb25zdCBmb3JtYXR0ZWRUaW1lID0gKGRhdGUpID0+IHtcblx0XHRsZXQgZDI7XG5cdFx0Ly8gZmFsbGJhY2sgZm9yIElFMTEgYW5kIHVua25vd24gdGltZXpvbmVzXG5cdFx0aWYgKHVzZVRpbWVPZmZzZXQoKSkge1xuXHRcdFx0Ly8gd2UgYWRqdXN0IHRoZSBVVEMgdGltZSwgc28gd2UgcHJpbnQgdGhlIGFkanVzdGVkIFVUQywgYnV0IG5vdCByZWFsbHkgVVRDIHZhbHVlc1xuXHRcdFx0ZDIgPSBhZGp1c3REYXRlKGRhdGUsIGdldFRpbWVPZmZzZXQoKSk7XG5cdFx0XHRyZXR1cm4gbWFwKHplcm9GaWxsLCBbZDIuZ2V0VVRDSG91cnMoKSwgZDIuZ2V0VVRDTWludXRlcygpLCBkMi5nZXRVVENTZWNvbmRzKCldKS5qb2luKCc6Jyk7XG5cdFx0fVxuXHRcdGlmIChnZXRNV0RhdGVGb3JtYXQoKSA9PT0gJ0lTTyA4NjAxJykge1xuXHRcdFx0ZDIgPSBjb252ZXJ0VGltZVpvbmUoZGF0ZSwgZ2V0VGltZVpvbmUoKSk7XG5cdFx0XHRyZXR1cm4gbWFwKHplcm9GaWxsLCBbZDIuZ2V0SG91cnMoKSwgZDIuZ2V0TWludXRlcygpLCBkMi5nZXRTZWNvbmRzKCldKS5qb2luKCc6Jyk7XG5cdFx0fVxuXHRcdGNvbnN0IG9wdGlvbnMgPSBnZXRWYWx1ZU9mKCdwb3B1cFRpbWVGb3JtYXR0ZXJPcHRpb25zJyk7XG5cdFx0b3B0aW9ucy50aW1lWm9uZSA9IGdldFRpbWVab25lKCk7XG5cdFx0cmV0dXJuIGRhdGUudG9Mb2NhbGVUaW1lU3RyaW5nKGdldExvY2FsZXMoKSwgb3B0aW9ucyk7XG5cdH07XG5cdC8vIEdldCB0aGUgcHJvcGVyIGdyb3VwbmFtZXMgZm9yIHRoZSB0ZWNobmljYWxncm91cHNcblx0Y29uc3QgZmV0Y2hVc2VyR3JvdXBOYW1lcyA9ICh1c2VyaW5mb1Jlc3BvbnNlKSA9PiB7XG5cdFx0Y29uc3QgcXVlcnlPYmogPSBnZXRKc09iaih1c2VyaW5mb1Jlc3BvbnNlKS5xdWVyeTtcblx0XHRjb25zdCB1c2VyID0gYW55Q2hpbGQocXVlcnlPYmoudXNlcnMpO1xuXHRcdGNvbnN0IG1lc3NhZ2VzID0gW107XG5cdFx0aWYgKHVzZXIuZ3JvdXBzKSB7XG5cdFx0XHRmb3IgKGNvbnN0IGdyb3VwTmFtZSBvZiB1c2VyLmdyb3Vwcykge1xuXHRcdFx0XHRpZiAoIVsnKicsICd1c2VyJywgJ2F1dG9jb25maXJtZWQnXS5pbmNsdWRlcyhncm91cE5hbWUpKSB7XG5cdFx0XHRcdFx0bWVzc2FnZXMucHVzaChgZ3JvdXAtJHtncm91cE5hbWV9LW1lbWJlcmApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmIChxdWVyeU9iai5nbG9iYWx1c2VyaW5mbyAmJiBxdWVyeU9iai5nbG9iYWx1c2VyaW5mby5ncm91cHMpIHtcblx0XHRcdGZvciAoY29uc3QgZ3JvdXBOYW1lIG9mIHF1ZXJ5T2JqLmdsb2JhbHVzZXJpbmZvLmdyb3Vwcykge1xuXHRcdFx0XHRtZXNzYWdlcy5wdXNoKGBncm91cC0ke2dyb3VwTmFtZX0tbWVtYmVyYCk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiBnZXRNd0FwaSgpLmxvYWRNZXNzYWdlc0lmTWlzc2luZyhtZXNzYWdlcyk7XG5cdH07XG5cdGNvbnN0IHNob3dBUElQcmV2aWV3ID0gKHF1ZXJ5VHlwZSwgaHRtbCwgaWQsIG5hdnBvcCwgZG93bmxvYWQpID0+IHtcblx0XHQvLyBESjogZG9uZVxuXHRcdGxldCB0YXJnZXQgPSAncG9wdXBQcmV2aWV3Jztcblx0XHRjb21wbGV0ZWROYXZwb3BUYXNrKG5hdnBvcCk7XG5cdFx0c3dpdGNoIChxdWVyeVR5cGUpIHtcblx0XHRcdGNhc2UgJ2ltYWdlbGlua3MnOlxuXHRcdFx0Y2FzZSAnY2F0ZWdvcnknOlxuXHRcdFx0XHR0YXJnZXQgPSAncG9wdXBQb3N0UHJldmlldyc7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSAndXNlcmluZm8nOlxuXHRcdFx0XHR0YXJnZXQgPSAncG9wdXBVc2VyRGF0YSc7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSAncmV2aXNpb24nOlxuXHRcdFx0XHRpbnNlcnRQcmV2aWV3KGRvd25sb2FkKTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRzZXRQb3B1cFRpcHNBbmRIVE1MKGh0bWwsIHRhcmdldCwgaWQpO1xuXHR9O1xuXHRjb25zdCBBUElyZXZpc2lvblByZXZpZXdIVE1MID0gKF9hcnRpY2xlLCBkb3dubG9hZCkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBqc09iaiA9IGdldEpzT2JqKGRvd25sb2FkLmRhdGEpO1xuXHRcdFx0Y29uc3QgcGFnZSA9IGFueUNoaWxkKGpzT2JqLnF1ZXJ5LnBhZ2VzKTtcblx0XHRcdGlmIChwYWdlLm1pc3NpbmcpIHtcblx0XHRcdFx0Ly8gVE9ETyB3ZSBuZWVkIHRvIGZpeCB0aGlzIHByb3BlciBsYXRlciBvblxuXHRcdFx0XHRkb3dubG9hZC5vd25lciA9IG51bGw7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGNvbnRlbnQgPVxuXHRcdFx0XHRwYWdlICYmIHBhZ2UucmV2aXNpb25zICYmIHBhZ2UucmV2aXNpb25zWzBdLmNvbnRlbnRtb2RlbCA9PT0gJ3dpa2l0ZXh0J1xuXHRcdFx0XHRcdD8gcGFnZS5yZXZpc2lvbnNbMF0uY29udGVudFxuXHRcdFx0XHRcdDogbnVsbDtcblx0XHRcdGlmICh0eXBlb2YgY29udGVudCA9PT0gJ3N0cmluZycpIHtcblx0XHRcdFx0ZG93bmxvYWQuZGF0YSA9IGNvbnRlbnQ7XG5cdFx0XHRcdGRvd25sb2FkLmxhc3RNb2RpZmllZCA9IG5ldyBEYXRlKHBhZ2UucmV2aXNpb25zWzBdLnRpbWVzdGFtcCk7XG5cdFx0XHR9XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gJ1JldmlzaW9uIHByZXZpZXcgZmFpbGVkIDooJztcblx0XHR9XG5cdH07XG5cdGNvbnN0IEFQSWJhY2tsaW5rc1ByZXZpZXdIVE1MID0gKF9hcnRpY2xlLCBkb3dubG9hZCAvKiAsIG5hdnBvcCAqLykgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBqc09iaiA9IGdldEpzT2JqKGRvd25sb2FkLmRhdGEpO1xuXHRcdFx0Y29uc3QgbGlzdCA9IGpzT2JqLnF1ZXJ5LmJhY2tsaW5rcztcblx0XHRcdGxldCBodG1sID0gW107XG5cdFx0XHRpZiAoIWxpc3QpIHtcblx0XHRcdFx0cmV0dXJuIHBvcHVwU3RyaW5nKCdObyBiYWNrbGlua3MgZm91bmQnKTtcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBsaXN0KSB7XG5cdFx0XHRcdGNvbnN0IHQgPSBuZXcgVGl0bGUoZWxlbWVudC50aXRsZSk7XG5cdFx0XHRcdGh0bWwucHVzaChgPGEgaHJlZj1cIiR7cGcud2lraS50aXRsZWJhc2V9JHt0LnVybFN0cmluZygpfVwiPiR7dC50b1N0cmluZygpLmVudGlmeSgpfTwvYT5gKTtcblx0XHRcdH1cblx0XHRcdGh0bWwgPSBodG1sLmpvaW4oJywgJyk7XG5cdFx0XHRpZiAoanNPYmouY29udGludWUgJiYganNPYmouY29udGludWUuYmxjb250aW51ZSkge1xuXHRcdFx0XHRodG1sICs9IHBvcHVwU3RyaW5nKCcgYW5kIG1vcmUnKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBodG1sO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0cmV0dXJuICdiYWNrbGlua3NQcmV2aWV3SFRNTCB3ZW50IHdvbmt5Jztcblx0XHR9XG5cdH07XG5cdHBnLmZuLkFQSXNoYXJlZEltYWdlUGFnZVByZXZpZXdIVE1MID0gKG9iaikgPT4ge1xuXHRcdGxvZygnQVBJc2hhcmVkSW1hZ2VQYWdlUHJldmlld0hUTUwnKTtcblx0XHRjb25zdCBwb3B1cGlkID0gb2JqLnJlcXVlc3RpZDtcblx0XHRpZiAob2JqLnF1ZXJ5ICYmIG9iai5xdWVyeS5wYWdlcykge1xuXHRcdFx0Y29uc3QgcGFnZSA9IGFueUNoaWxkKG9iai5xdWVyeS5wYWdlcyk7XG5cdFx0XHRjb25zdCBjb250ZW50ID1cblx0XHRcdFx0cGFnZSAmJiBwYWdlLnJldmlzaW9ucyAmJiBwYWdlLnJldmlzaW9uc1swXS5jb250ZW50bW9kZWwgPT09ICd3aWtpdGV4dCdcblx0XHRcdFx0XHQ/IHBhZ2UucmV2aXNpb25zWzBdLmNvbnRlbnRcblx0XHRcdFx0XHQ6IG51bGw7XG5cdFx0XHRpZiAodHlwZW9mIGNvbnRlbnQgPT09ICdzdHJpbmcnICYmIHBnICYmIHBnLmN1cnJlbnQgJiYgcGcuY3VycmVudC5saW5rICYmIHBnLmN1cnJlbnQubGluay5uYXZwb3B1cCkge1xuXHRcdFx0XHQvKiBOb3QgZW50aXJlbHkgc2FmZSwgYnV0IHRoZSBiZXN0IHdlIGNhbiBkbyAqL1xuXHRcdFx0XHRjb25zdCBwID0gbmV3IFByZXZpZXdtYWtlcihjb250ZW50LCBwZy5jdXJyZW50LmxpbmsubmF2cG9wdXAuYXJ0aWNsZSwgcGcuY3VycmVudC5saW5rLm5hdnBvcHVwKTtcblx0XHRcdFx0cC5tYWtlUHJldmlldygpO1xuXHRcdFx0XHRzZXRQb3B1cEhUTUwocC5odG1sLCAncG9wdXBTZWNvbmRQcmV2aWV3JywgcG9wdXBpZCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBBUElpbWFnZXBhZ2VQcmV2aWV3SFRNTCA9IChhcnRpY2xlLCBkb3dubG9hZCwgbmF2cG9wKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IGpzT2JqID0gZ2V0SnNPYmooZG93bmxvYWQuZGF0YSk7XG5cdFx0XHRjb25zdCBwYWdlID0gYW55Q2hpbGQoanNPYmoucXVlcnkucGFnZXMpO1xuXHRcdFx0Y29uc3QgY29udGVudCA9XG5cdFx0XHRcdHBhZ2UgJiYgcGFnZS5yZXZpc2lvbnMgJiYgcGFnZS5yZXZpc2lvbnNbMF0uY29udGVudG1vZGVsID09PSAnd2lraXRleHQnXG5cdFx0XHRcdFx0PyBwYWdlLnJldmlzaW9uc1swXS5jb250ZW50XG5cdFx0XHRcdFx0OiBudWxsO1xuXHRcdFx0bGV0IHJldCA9ICcnO1xuXHRcdFx0bGV0IGFsdCA9ICcnO1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0W3thbHR9XSA9IG5hdnBvcC5wYXJlbnRBbmNob3IuY2hpbGROb2Rlcztcblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHQvKiBlbXB0eSAqL1xuXHRcdFx0fVxuXHRcdFx0aWYgKGFsdCkge1xuXHRcdFx0XHRyZXQgPSBgJHtyZXR9PGhyPjxiPiR7cG9wdXBTdHJpbmcoJ0FsdCB0ZXh0OicpfTwvYj4gJHtwZy5lc2NhcGVRdW90ZXNIVE1MKGFsdCl9YDtcblx0XHRcdH1cblx0XHRcdGlmICh0eXBlb2YgY29udGVudCA9PT0gJ3N0cmluZycpIHtcblx0XHRcdFx0Y29uc3QgcCA9IHByZXBQcmV2aWV3bWFrZXIoY29udGVudCwgYXJ0aWNsZSwgbmF2cG9wKTtcblx0XHRcdFx0cC5tYWtlUHJldmlldygpO1xuXHRcdFx0XHRpZiAocC5odG1sKSB7XG5cdFx0XHRcdFx0cmV0ICs9IGA8aHI+JHtwLmh0bWx9YDtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBTdW1tYXJ5RGF0YScpKSB7XG5cdFx0XHRcdFx0Y29uc3QgaW5mbyA9IGdldFBhZ2VJbmZvKGNvbnRlbnQsIGRvd25sb2FkKTtcblx0XHRcdFx0XHRsb2coaW5mbyk7XG5cdFx0XHRcdFx0c2V0UG9wdXBUcmFpbGVyKGluZm8sIG5hdnBvcC5pZE51bWJlcik7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmIChwYWdlICYmIHBhZ2UuaW1hZ2VyZXBvc2l0b3J5ID09PSAnc2hhcmVkJykge1xuXHRcdFx0XHRjb25zdCBhcnQgPSBuZXcgVGl0bGUoYXJ0aWNsZSk7XG5cdFx0XHRcdGNvbnN0IGVuY2FydCA9IGVuY29kZVVSSUNvbXBvbmVudChgRmlsZToke2FydC5zdHJpcE5hbWVzcGFjZSgpfWApO1xuXHRcdFx0XHRjb25zdCBzaGFyZWRfdXJsID1cblx0XHRcdFx0XHRgJHtwZy53aWtpLmFwaWNvbW1vbnNiYXNlfT9mb3JtYXQ9anNvbiZmb3JtYXR2ZXJzaW9uPTJgICtcblx0XHRcdFx0XHQnJmNhbGxiYWNrPXBnLmZuLkFQSXNoYXJlZEltYWdlUGFnZVByZXZpZXdIVE1MJyArXG5cdFx0XHRcdFx0YCZyZXF1ZXN0aWQ9JHtuYXZwb3AuaWROdW1iZXJ9JmFjdGlvbj1xdWVyeSZwcm9wPXJldmlzaW9ucyZydnByb3A9Y29udGVudCZ0aXRsZXM9JHtlbmNhcnR9YDtcblx0XHRcdFx0cmV0ID0gYCR7cmV0fTxocj4ke3BvcHVwU3RyaW5nKCdJbWFnZSBmcm9tIENvbW1vbnMnKX06IDxhIGhyZWY9XCIke1xuXHRcdFx0XHRcdHBnLndpa2kuY29tbW9uc2Jhc2Vcblx0XHRcdFx0fT90aXRsZT0ke2VuY2FydH1cIj4ke3BvcHVwU3RyaW5nKCdEZXNjcmlwdGlvbiBwYWdlJyl9PC9hPmA7XG5cdFx0XHRcdG13LmxvYWRlci5sb2FkKHNoYXJlZF91cmwpO1xuXHRcdFx0fVxuXHRcdFx0c2hvd0FQSVByZXZpZXcoJ2ltYWdlbGlua3MnLCBBUElpbWFnZWxpbmtzUHJldmlld0hUTUwoYXJ0aWNsZSwgZG93bmxvYWQpLCBuYXZwb3AuaWROdW1iZXIsIGRvd25sb2FkKTtcblx0XHRcdHJldHVybiByZXQ7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gJ0FQSSBpbWFnZXBhZ2UgcHJldmlldyBmYWlsZWQgOignO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgQVBJaW1hZ2VsaW5rc1ByZXZpZXdIVE1MID0gKF9hcnRpY2xlLCBkb3dubG9hZCkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBqc29iaiA9IGdldEpzT2JqKGRvd25sb2FkLmRhdGEpO1xuXHRcdFx0Y29uc3QgbGlzdCA9IGpzb2JqLnF1ZXJ5LmltYWdldXNhZ2U7XG5cdFx0XHRpZiAobGlzdCkge1xuXHRcdFx0XHRjb25zdCByZXQgPSBbXTtcblx0XHRcdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mIGxpc3QpIHtcblx0XHRcdFx0XHRyZXQucHVzaChlbGVtZW50LnRpdGxlKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAocmV0Lmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0XHRcdHJldHVybiBwb3B1cFN0cmluZygnTm8gaW1hZ2UgbGlua3MgZm91bmQnKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gYDxoMj4ke3BvcHVwU3RyaW5nKCdGaWxlIGxpbmtzJyl9PC9oMj4ke2xpbmtMaXN0KHJldCl9YDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBwb3B1cFN0cmluZygnTm8gaW1hZ2UgbGlua3MgZm91bmQnKTtcblx0XHR9IGNhdGNoIHtcblx0XHRcdHJldHVybiAnSW1hZ2UgbGlua3MgcHJldmlldyBnZW5lcmF0aW9uIGZhaWxlZCA6KCc7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBBUEljYXRlZ29yeVByZXZpZXdIVE1MID0gKF9hcnRpY2xlLCBkb3dubG9hZCkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBqc29iaiA9IGdldEpzT2JqKGRvd25sb2FkLmRhdGEpO1xuXHRcdFx0Y29uc3QgbGlzdCA9IGpzb2JqLnF1ZXJ5LmNhdGVnb3J5bWVtYmVycztcblx0XHRcdGxldCByZXQgPSBbXTtcblx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBsaXN0KSB7XG5cdFx0XHRcdHJldC5wdXNoKGVsZW1lbnQudGl0bGUpO1xuXHRcdFx0fVxuXHRcdFx0aWYgKHJldC5sZW5ndGggPT09IDApIHtcblx0XHRcdFx0cmV0dXJuIHBvcHVwU3RyaW5nKCdFbXB0eSBjYXRlZ29yeScpO1xuXHRcdFx0fVxuXHRcdFx0cmV0ID0gYDxoMj4ke3RwcmludGYoJ0NhdGVnb3J5IG1lbWJlcnMgKCVzIHNob3duKScsIFtyZXQubGVuZ3RoXSl9PC9oMj4ke2xpbmtMaXN0KHJldCl9YDtcblx0XHRcdGlmIChqc29iai5jb250aW51ZSAmJiBqc29iai5jb250aW51ZS5jbWNvbnRpbnVlKSB7XG5cdFx0XHRcdHJldCArPSBwb3B1cFN0cmluZygnIGFuZCBtb3JlJyk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gcmV0O1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0cmV0dXJuICdDYXRlZ29yeSBwcmV2aWV3IGZhaWxlZCA6KCc7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBBUEl1c2VySW5mb1ByZXZpZXdIVE1MID0gKF9hcnRpY2xlLCBkb3dubG9hZCkgPT4ge1xuXHRcdGxldCByZXQgPSBbXTtcblx0XHRsZXQgcXVlcnlvYmogPSB7fTtcblx0XHR0cnkge1xuXHRcdFx0cXVlcnlvYmogPSBnZXRKc09iaihkb3dubG9hZC5kYXRhKS5xdWVyeTtcblx0XHR9IGNhdGNoIHtcblx0XHRcdHJldHVybiAnVXNlcmluZm8gcHJldmlldyBmYWlsZWQgOignO1xuXHRcdH1cblx0XHRjb25zdCB1c2VyID0gYW55Q2hpbGQocXVlcnlvYmoudXNlcnMpO1xuXHRcdGlmICh1c2VyKSB7XG5cdFx0XHRjb25zdCB7Z2xvYmFsdXNlcmluZm99ID0gcXVlcnlvYmo7XG5cdFx0XHRpZiAodXNlci5pbnZhbGlkID09PSAnJykge1xuXHRcdFx0XHRyZXQucHVzaChwb3B1cFN0cmluZygnSW52YWxpZCB1c2VyJykpO1xuXHRcdFx0fSBlbHNlIGlmICh1c2VyLm1pc3NpbmcgPT09ICcnKSB7XG5cdFx0XHRcdHJldC5wdXNoKHBvcHVwU3RyaW5nKCdOb3QgYSByZWdpc3RlcmVkIHVzZXJuYW1lJykpO1xuXHRcdFx0fVxuXHRcdFx0aWYgKHVzZXIuYmxvY2tlZGJ5KSB7XG5cdFx0XHRcdGlmICh1c2VyLmJsb2NrcGFydGlhbCkge1xuXHRcdFx0XHRcdHJldC5wdXNoKGA8Yj4ke3BvcHVwU3RyaW5nKCdIYXMgYmxvY2tzJyl9PC9iPmApO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdHJldC5wdXNoKGA8Yj4ke3BvcHVwU3RyaW5nKCdCTE9DS0VEJyl9PC9iPmApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRpZiAoZ2xvYmFsdXNlcmluZm8gJiYgKCdsb2NrZWQnIGluIGdsb2JhbHVzZXJpbmZvIHx8ICdoaWRkZW4nIGluIGdsb2JhbHVzZXJpbmZvKSkge1xuXHRcdFx0XHRsZXQgbG9ja2VkU3VsQWNjb3VudElzQXR0YWNoZWRUb1RoaXMgPSB0cnVlO1xuXHRcdFx0XHRmb3IgKGxldCBpID0gMDsgZ2xvYmFsdXNlcmluZm8udW5hdHRhY2hlZCAmJiBpIDwgZ2xvYmFsdXNlcmluZm8udW5hdHRhY2hlZC5sZW5ndGg7IGkrKykge1xuXHRcdFx0XHRcdGlmIChnbG9iYWx1c2VyaW5mby51bmF0dGFjaGVkW2ldLndpa2kgPT09IG13LmNvbmZpZy5nZXQoJ3dnREJuYW1lJykpIHtcblx0XHRcdFx0XHRcdGxvY2tlZFN1bEFjY291bnRJc0F0dGFjaGVkVG9UaGlzID0gZmFsc2U7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKGxvY2tlZFN1bEFjY291bnRJc0F0dGFjaGVkVG9UaGlzKSB7XG5cdFx0XHRcdFx0aWYgKCdsb2NrZWQnIGluIGdsb2JhbHVzZXJpbmZvKSB7XG5cdFx0XHRcdFx0XHRyZXQucHVzaChgPGI+PGk+JHtwb3B1cFN0cmluZygnTE9DS0VEJyl9PC9pPjwvYj5gKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKCdoaWRkZW4nIGluIGdsb2JhbHVzZXJpbmZvKSB7XG5cdFx0XHRcdFx0XHRyZXQucHVzaChgPGI+PGk+JHtwb3B1cFN0cmluZygnSElEREVOJyl9PC9pPjwvYj5gKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmIChnZXRWYWx1ZU9mKCdwb3B1cFNob3dHZW5kZXInKSAmJiB1c2VyLmdlbmRlcikge1xuXHRcdFx0XHRzd2l0Y2ggKHVzZXIuZ2VuZGVyKSB7XG5cdFx0XHRcdFx0Y2FzZSAnbWFsZSc6XG5cdFx0XHRcdFx0XHRyZXQucHVzaChgJHtwb3B1cFN0cmluZygnaGUvaGltJyl9IMK3IGApO1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0Y2FzZSAnZmVtYWxlJzpcblx0XHRcdFx0XHRcdHJldC5wdXNoKGAke3BvcHVwU3RyaW5nKCdzaGUvaGVyJyl9IMK3IGApO1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmICh1c2VyLmdyb3Vwcykge1xuXHRcdFx0XHRmb3IgKGNvbnN0IGdyb3VwTmFtZSBvZiB1c2VyLmdyb3Vwcykge1xuXHRcdFx0XHRcdGlmICghWycqJywgJ3VzZXInLCAnYXV0b2NvbmZpcm1lZCddLmluY2x1ZGVzKGdyb3VwTmFtZSkpIHtcblx0XHRcdFx0XHRcdC8vIE1lc3NhZ2VzIHRoYXQgY2FuIGJlIHVzZWQgaGVyZTpcblx0XHRcdFx0XHRcdC8vICogc2VlIFtbU3BlY2lhbDpQcmVmaXhJbmRleC9NZWRpYVdpa2k6R3JvdXAtXV1cblx0XHRcdFx0XHRcdC8vICogZm9yIG1vcmUgaW5mb3JtYXRpb25cblx0XHRcdFx0XHRcdHJldC5wdXNoKHBnLmVzY2FwZVF1b3Rlc0hUTUwobXcubWVzc2FnZShgZ3JvdXAtJHtncm91cE5hbWV9LW1lbWJlcmAsIHVzZXIuZ2VuZGVyKS50ZXh0KCkpKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmIChnbG9iYWx1c2VyaW5mbyAmJiBnbG9iYWx1c2VyaW5mby5ncm91cHMpIHtcblx0XHRcdFx0Zm9yIChjb25zdCBncm91cE5hbWUgb2YgZ2xvYmFsdXNlcmluZm8uZ3JvdXBzKSB7XG5cdFx0XHRcdFx0cmV0LnB1c2goXG5cdFx0XHRcdFx0XHQvLyBNZXNzYWdlcyB0aGF0IGNhbiBiZSB1c2VkIGhlcmU6XG5cdFx0XHRcdFx0XHQvLyAqIHNlZSBbW1NwZWNpYWw6UHJlZml4SW5kZXgvTWVkaWFXaWtpOkdyb3VwLV1dXG5cdFx0XHRcdFx0XHQvLyAqIGZvciBtb3JlIGluZm9ybWF0aW9uXG5cdFx0XHRcdFx0XHRgPGk+JHtwZy5lc2NhcGVRdW90ZXNIVE1MKG13Lm1lc3NhZ2UoYGdyb3VwLSR7Z3JvdXBOYW1lfS1tZW1iZXJgLCB1c2VyLmdlbmRlcikudGV4dCgpKX08L2k+YFxuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmICh1c2VyLnJlZ2lzdHJhdGlvbikge1xuXHRcdFx0XHRyZXQucHVzaChcblx0XHRcdFx0XHRwZy5lc2NhcGVRdW90ZXNIVE1MKFxuXHRcdFx0XHRcdFx0KHVzZXIuZWRpdGNvdW50ID8/ICcwJykgK1xuXHRcdFx0XHRcdFx0XHRwb3B1cFN0cmluZygnIGVkaXRzIHNpbmNlOiAnKSArXG5cdFx0XHRcdFx0XHRcdCh1c2VyLnJlZ2lzdHJhdGlvbiA/IGZvcm1hdHRlZERhdGUobmV3IERhdGUodXNlci5yZWdpc3RyYXRpb24pKSA6ICcnKVxuXHRcdFx0XHRcdClcblx0XHRcdFx0KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYgKHF1ZXJ5b2JqLnVzZXJjb250cmlicyAmJiBxdWVyeW9iai51c2VyY29udHJpYnMubGVuZ3RoID4gMCkge1xuXHRcdFx0cmV0LnB1c2gocG9wdXBTdHJpbmcoJ2xhc3QgZWRpdCBvbiAnKSArIGZvcm1hdHRlZERhdGUobmV3IERhdGUocXVlcnlvYmoudXNlcmNvbnRyaWJzWzBdLnRpbWVzdGFtcCkpKTtcblx0XHR9XG5cdFx0aWYgKHF1ZXJ5b2JqLmJsb2Nrcykge1xuXHRcdFx0cmV0LnB1c2gocG9wdXBTdHJpbmcoJ0lQIHVzZXInKSk7IC8vIHdlIG9ubHkgcmVxdWVzdCBsaXN0PWJsb2NrcyBmb3IgSVBzXG5cdFx0XHRmb3IgKGxldCBsID0gMDsgbCA8IHF1ZXJ5b2JqLmJsb2Nrcy5sZW5ndGg7IGwrKykge1xuXHRcdFx0XHRsZXQgcmJzdHIgPSBxdWVyeW9iai5ibG9ja3NbbF0ucmFuZ2VzdGFydCA9PT0gcXVlcnlvYmouYmxvY2tzW2xdLnJhbmdlZW5kID8gJ0JMT0NLJyA6ICdSQU5HRUJMT0NLJztcblx0XHRcdFx0cmJzdHIgPSBBcnJheS5pc0FycmF5KHF1ZXJ5b2JqLmJsb2Nrc1tsXS5yZXN0cmljdGlvbnMpID8gYCR7cmJzdHJ9RURgIDogYEhhcyAke3Jic3RyLnRvTG93ZXJDYXNlKCl9c2A7XG5cdFx0XHRcdHJldC5wdXNoKGA8Yj4ke3BvcHVwU3RyaW5nKHJic3RyKX08L2I+YCk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8vIGlmIGFueSBlbGVtZW50IG9mIHJldCBlbmRzIHdpdGggJyDCtyAnLCBtZXJnZSBpdCB3aXRoIHRoZSBuZXh0IGVsZW1lbnQgdG8gYXZvaWRcblx0XHQvLyB0aGUgLmpvaW4oJywgJykgY2FsbCBpbnNlcnRpbmcgYSBjb21tYSBhZnRlciBpdFxuXHRcdGZvciAobGV0IG0gPSAwOyBtIDwgcmV0Lmxlbmd0aCAtIDE7IG0rKykge1xuXHRcdFx0aWYgKHJldFttXS5sZW5ndGggPiAzICYmIHJldFttXS5zbGljZShNYXRoLm1heCgwLCByZXRbbV0ubGVuZ3RoIC0gMykpID09PSAnIMK3ICcpIHtcblx0XHRcdFx0cmV0W21dICs9IHJldFttICsgMV07XG5cdFx0XHRcdHJldC5zcGxpY2UobSArIDEsIDEpOyAvLyBkZWxldGUgZWxlbWVudCBhdCBpbmRleCBtKzFcblx0XHRcdFx0bS0tO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXQgPSBgPGhyPiR7cmV0LmpvaW4oJywgJyl9YDtcblx0XHRyZXR1cm4gcmV0O1xuXHR9O1xuXHRjb25zdCBBUEljb250cmlic1ByZXZpZXdIVE1MID0gKGFydGljbGUsIGRvd25sb2FkLCBuYXZwb3ApID0+IHtcblx0XHRyZXR1cm4gQVBJaGlzdG9yeVByZXZpZXdIVE1MKGFydGljbGUsIGRvd25sb2FkLCBuYXZwb3AsIHRydWUpO1xuXHR9O1xuXHRjb25zdCBBUEloaXN0b3J5UHJldmlld0hUTUwgPSAoYXJ0aWNsZSwgZG93bmxvYWQsIF9uYXZwb3AsIHJlYWxseUNvbnRyaWJzKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IGpzb2JqID0gZ2V0SnNPYmooZG93bmxvYWQuZGF0YSk7XG5cdFx0XHRsZXQgZWRpdHMgPSBbXTtcblx0XHRcdGVkaXRzID0gcmVhbGx5Q29udHJpYnMgPyBqc29iai5xdWVyeS51c2VyY29udHJpYnMgOiBhbnlDaGlsZChqc29iai5xdWVyeS5wYWdlcykucmV2aXNpb25zO1xuXHRcdFx0Y29uc3QgcmV0ID0gZWRpdFByZXZpZXdUYWJsZShhcnRpY2xlLCBlZGl0cywgcmVhbGx5Q29udHJpYnMpO1xuXHRcdFx0cmV0dXJuIHJldDtcblx0XHR9IGNhdGNoIHtcblx0XHRcdHJldHVybiAnSGlzdG9yeSBwcmV2aWV3IGZhaWxlZCA6LSgnO1xuXHRcdH1cblx0fTtcblx0Ly8gRU5ERklMRTogcXVlcnlwcmV2aWV3LmpzXG5cdC8vIFNUQVJURklMRTogZGVidWcuanNcblx0Ly8gRGVidWdnaW5nIGZ1bmN0aW9uc1xuXHRjb25zdCBzZXR1cERlYnVnZ2luZyA9ICgpID0+IHtcblx0XHRpZiAod2luZG93LnBvcHVwRGVidWcpIHtcblx0XHRcdC8vIHBvcHVwRGVidWcgaXMgc2V0IGZyb20gLnZlcnNpb25cblx0XHRcdHdpbmRvdy5sb2cgPSAoeCkgPT4ge1xuXHRcdFx0XHQvLyBpZiAoZyBNc2cgIT09ICcnKSB7IGdNc2cgKz0gJ1xcbic7IGdNc2crPXRpbWUoKSArICcgJyArIHg7IH1cblx0XHRcdFx0Y29uc29sZS5sb2coeCk7XG5cdFx0XHR9O1xuXHRcdFx0d2luZG93LmVycmxvZyA9ICh4KSA9PiB7XG5cdFx0XHRcdGNvbnNvbGUuZXJyb3IoYFtQb3B1cHNdICR7eH1gKTtcblx0XHRcdH07XG5cdFx0XHRsb2coJ0luaXRpYWxpemluZyBsb2dnZXInKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0d2luZG93LmxvZyA9ICgpID0+IHt9O1xuXHRcdFx0d2luZG93LmVycmxvZyA9ICgpID0+IHt9O1xuXHRcdH1cblx0fTtcblx0Ly8gRU5ERklMRTogZGVidWcuanNcblx0Ly8gU1RBUlRGSUxFOiBpbWFnZXMuanNcblx0Ly8gbG9hZCBpbWFnZSBvZiB0eXBlIFRpdGxlLlxuXHRjb25zdCBsb2FkSW1hZ2UgPSAoaW1hZ2UsIG5hdnBvcCkgPT4ge1xuXHRcdGlmICh0eXBlb2YgaW1hZ2Uuc3RyaXBOYW1lc3BhY2UgIT09ICdmdW5jdGlvbicpIHtcblx0XHRcdHZvaWQgbXcubm90aWZ5KCdsb2FkSW1hZ2VzIGJhZCcsIHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnZXJyb3InfSk7XG5cdFx0fVxuXHRcdC8vIEFQSSBjYWxsIHRvIHJldHJpZXZlIGltYWdlIGluZm8uXG5cdFx0aWYgKCFnZXRWYWx1ZU9mKCdwb3B1cEltYWdlcycpKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGlmICghaXNWYWxpZEltYWdlTmFtZShpbWFnZS50b1N0cmluZygpKSkge1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHRjb25zdCBhcnQgPSBpbWFnZS51cmxTdHJpbmcoKTtcblx0XHRsZXQgdXJsID0gYCR7cGcud2lraS5hcGl3aWtpYmFzZX0/Zm9ybWF0PWpzb24mZm9ybWF0dmVyc2lvbj0yJmFjdGlvbj1xdWVyeWA7XG5cdFx0dXJsICs9IGAmcHJvcD1pbWFnZWluZm8maWlwcm9wPXVybHxtaW1lJmlpdXJsd2lkdGg9JHtnZXRWYWx1ZU9mKCdwb3B1cEltYWdlU2l6ZUxhcmdlJyl9YDtcblx0XHR1cmwgKz0gYCZ0aXRsZXM9JHthcnR9YDtcblx0XHRwZW5kaW5nTmF2cG9wVGFzayhuYXZwb3ApO1xuXHRcdGNvbnN0IGNhbGxiYWNrID0gKGQpID0+IHtcblx0XHRcdHBvcHVwc0luc2VydEltYWdlKG5hdnBvcC5pZE51bWJlciwgbmF2cG9wLCBkKTtcblx0XHR9O1xuXHRcdGNvbnN0IGdvID0gKCkgPT4ge1xuXHRcdFx0Z2V0UGFnZVdpdGhDYWNoaW5nKHVybCwgY2FsbGJhY2ssIG5hdnBvcCk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9O1xuXHRcdGlmIChuYXZwb3AudmlzaWJsZSB8fCAhZ2V0VmFsdWVPZigncG9wdXBMYXp5RG93bmxvYWRzJykpIHtcblx0XHRcdGdvKCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdG5hdnBvcC5hZGRIb29rKGdvLCAndW5oaWRlJywgJ2FmdGVyJywgJ0RPV05MT0FEX0lNQUdFX1FVRVJZX0RBVEEnKTtcblx0XHR9XG5cdH07XG5cdGNvbnN0IHBvcHVwc0luc2VydEltYWdlID0gKGlkLCBfbmF2cG9wLCBkb3dubG9hZCkgPT4ge1xuXHRcdGxvZygncG9wdXBzSW5zZXJ0SW1hZ2UnKTtcblx0XHRsZXQgaW1hZ2VpbmZvO1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBqc09iaiA9IGdldEpzT2JqKGRvd25sb2FkLmRhdGEpO1xuXHRcdFx0Y29uc3QgaW1hZ2VwYWdlID0gYW55Q2hpbGQoanNPYmoucXVlcnkucGFnZXMpO1xuXHRcdFx0aWYgKGltYWdlcGFnZS5pbWFnZWluZm8gPT09IHVuZGVmaW5lZCkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRbaW1hZ2VpbmZvXSA9IGltYWdlcGFnZS5pbWFnZWluZm87XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRsb2coJ3BvcHVwc0luc2VydEltYWdlIGZhaWxlZCA6KCcpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCBwb3B1cEltYWdlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgI3BvcHVwSW1nJHtpZH1gKTtcblx0XHRpZiAoIXBvcHVwSW1hZ2UpIHtcblx0XHRcdGxvZygnY291bGQgbm90IGZpbmQgaW5zZXJ0aW9uIHBvaW50IGZvciBpbWFnZScpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRwb3B1cEltYWdlLndpZHRoID0gZ2V0VmFsdWVPZigncG9wdXBJbWFnZVNpemUnKTtcblx0XHRwb3B1cEltYWdlLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lJztcblx0XHQvLyBTZXQgdGhlIHNvdXJjZSBmb3IgdGhlIGltYWdlLlxuXHRcdGlmIChpbWFnZWluZm8udGh1bWJ1cmwpIHtcblx0XHRcdHBvcHVwSW1hZ2Uuc3JjID0gaW1hZ2VpbmZvLnRodW1idXJsO1xuXHRcdH0gZWxzZSBpZiAoaW1hZ2VpbmZvLm1pbWUuaW5kZXhPZignaW1hZ2UnKSA9PT0gMCkge1xuXHRcdFx0cG9wdXBJbWFnZS5zcmMgPSBpbWFnZWluZm8udXJsO1xuXHRcdFx0bG9nKCdhIHRodW1iIGNvdWxkIG5vdCBiZSBmb3VuZCwgdXNpbmcgb3JpZ2luYWwgaW1hZ2UnKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0bG9nKFwiZnVsbHNpemUgaW1hZ2V0aHVtYiwgYnV0IG5vdCBzdXJlIGlmIGl0J3MgYW4gaW1hZ2VcIik7XG5cdFx0fVxuXHRcdGNvbnN0IGEgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKGAjcG9wdXBJbWFnZUxpbmske2lkfWApO1xuXHRcdGlmIChhID09PSBudWxsKSB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0Ly8gRGV0ZXJtaW5lIHRoZSBhY3Rpb24gb2YgdGhlIHN1cnJvdWRpbmcgaW1hZ2VsaW5rLlxuXHRcdHN3aXRjaCAoZ2V0VmFsdWVPZigncG9wdXBUaHVtYkFjdGlvbicpKSB7XG5cdFx0XHRjYXNlICdpbWFnZXBhZ2UnOlxuXHRcdFx0XHRpZiAocGcuY3VycmVudC5hcnRpY2xlLm5hbWVzcGFjZUlkKCkgIT09IHBnLm5zSW1hZ2VJZCkge1xuXHRcdFx0XHRcdGEuaHJlZiA9IGltYWdlaW5mby5kZXNjcmlwdGlvbnVybDtcblx0XHRcdFx0XHQvLyBGSVhNRTogdW5yZWxpYWJsZSBwZy5pZE51bWJlclxuXHRcdFx0XHRcdHBvcFRpcHNTb29uRm4oYHBvcHVwSW1hZ2Uke2lkfWApKCk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdH1cblx0XHRcdC8qIGZhbGxzIHRocm91Z2ggKi9cblx0XHRcdGNhc2UgJ3NpemV0b2dnbGUnOlxuXHRcdFx0XHRhLm9uY2xpY2sgPSB0b2dnbGVTaXplO1xuXHRcdFx0XHRhLnRpdGxlID0gcG9wdXBTdHJpbmcoJ1RvZ2dsZSBpbWFnZSBzaXplJyk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdGNhc2UgJ2xpbmtmdWxsJzpcblx0XHRcdFx0YS5ocmVmID0gaW1hZ2VpbmZvLnVybDtcblx0XHRcdFx0YS50aXRsZSA9IHBvcHVwU3RyaW5nKCdPcGVuIGZ1bGwtc2l6ZSBpbWFnZScpO1xuXHRcdH1cblx0fTtcblx0Ly8gVG9nZ2xlcyB0aGUgaW1hZ2UgYmV0d2VlbiBpbmxpbmUgc21hbGwgYW5kIG5hdnBvcCBmdWxsd2lkdGguXG5cdC8vIEl0J3MgdGhlIHNhbWUgaW1hZ2UsIG5vIGFjdHVhbCBzaXplY2hhbmdlIG9jY3Vycywgb25seSBkaXNwbGF5IHdpZHRoLlxuXHRjb25zdCB0b2dnbGVTaXplID0gZnVuY3Rpb24gdG9nZ2xlU2l6ZSgpIHtcblx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRpZiAoIXNlbGYpIHtcblx0XHRcdHZvaWQgbXcubm90aWZ5KCdzZWxmIGlzIG51bGwgOi8nLCB7dGFnOiAncG9wdXBzJywgdHlwZTogJ2Vycm9yJ30pO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCBpbWcgPSBzZWxmLmZpcnN0Q2hpbGQ7XG5cdFx0aWYgKCFpbWcpIHtcblx0XHRcdHZvaWQgbXcubm90aWZ5KCdpbWcgaXMgbnVsbCA6LycsIHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnZXJyb3InfSk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGltZy5zdHlsZS53aWR0aCA9ICFpbWcuc3R5bGUud2lkdGggfHwgaW1nLnN0eWxlLndpZHRoID09PSAnJyA/ICcxMDAlJyA6ICcnO1xuXHR9O1xuXHQvLyBSZXR1cm5zIG9uZSB0aXRsZSBvZiBhbiBpbWFnZSBmcm9tIHdpa2lUZXh0LlxuXHRjb25zdCBnZXRWYWxpZEltYWdlRnJvbVdpa2lUZXh0ID0gKHdpa2lUZXh0KSA9PiB7XG5cdFx0Ly8gbmIgaW4gcGcucmUuaW1hZ2Ugd2UncmUgaW50ZXJlc3RlZCBpbiB0aGUgc2Vjb25kIGJyYWNrZXRlZCBleHByZXNzaW9uXG5cdFx0Ly8gdGhpcyBtYXkgY2hhbmdlIGlmIHRoZSByZWdleCBjaGFuZ2VzIDotKFxuXHRcdC8vIGxldCBtYXRjaD1wZy5yZS5pbWFnZS5leGVjKHdpa2lUZXh0KTtcblx0XHRsZXQgbWF0Y2hlZDtcblx0XHRsZXQgbWF0Y2g7XG5cdFx0Ly8gc3RyaXAgaHRtbCBjb21tZW50cywgdXNlZCBieSBldmlsIGJvdHMgOi0oXG5cdFx0Y29uc3QgdCA9IHJlbW92ZU1hdGNoZXNVbmxlc3Mod2lraVRleHQsIC8oPCEtLVtcXFNcXHNdKj8tLT4pLywgMSwgL148IS0tW15bXSpwb3B1cC9pKTtcblx0XHR3aGlsZSAoKG1hdGNoID0gcGcucmUuaW1hZ2UuZXhlYyh0KSkgIT09IG51bGwpIHtcblx0XHRcdC8vIG5vdyBmaW5kIGEgc2FuZSBpbWFnZSBuYW1lIC0gZXhjbHVkZSB0ZW1wbGF0ZXMgYnkgc2Vla2luZyB7XG5cdFx0XHRjb25zdCBtID0gbWF0Y2hbMl0gfHwgbWF0Y2hbNl07XG5cdFx0XHRpZiAoaXNWYWxpZEltYWdlTmFtZShtKSkge1xuXHRcdFx0XHRtYXRjaGVkID0gbTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHBnLnJlLmltYWdlLmxhc3RJbmRleCA9IDA7XG5cdFx0aWYgKCFtYXRjaGVkKSB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0cmV0dXJuIGAke213LmNvbmZpZy5nZXQoJ3dnRm9ybWF0dGVkTmFtZXNwYWNlcycpW3BnLm5zSW1hZ2VJZF19OiR7dXBjYXNlRmlyc3QobWF0Y2hlZCl9YDtcblx0fTtcblx0Y29uc3QgcmVtb3ZlTWF0Y2hlc1VubGVzcyA9IChzdHIsIHJlMSwgcGFyZW5jb3VudCwgcmUyKSA9PiB7XG5cdFx0Y29uc3Qgc3BsaXQgPSBzdHIuc3BsaXQocmUxKTtcblx0XHRjb25zdCBjID0gcGFyZW5jb3VudCArIDE7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzcGxpdC5sZW5ndGg7ICsraSkge1xuXHRcdFx0aWYgKGkgJSBjID09PSAwIHx8IHJlMi50ZXN0KHNwbGl0W2ldKSkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdHNwbGl0W2ldID0gJyc7XG5cdFx0fVxuXHRcdHJldHVybiBzcGxpdC5qb2luKCcnKTtcblx0fTtcblx0Ly8gRU5ERklMRTogaW1hZ2VzLmpzXG5cdC8vIFNUQVJURklMRTogbmFtZXNwYWNlcy5qc1xuXHQvLyBTZXQgdXAgbmFtZXNwYWNlcyBhbmQgb3RoZXIgbm9uLXN0cmluZ3MuanMgbG9jYWxpemF0aW9uXG5cdC8vIChjdXJyZW50bHkgdGhhdCBtZWFucyByZWRpcnMgdG9vKVxuXHRjb25zdCBzZXROYW1lc3BhY2VzID0gKCkgPT4ge1xuXHRcdHBnLm5zU3BlY2lhbElkID0gLTE7XG5cdFx0cGcubnNNYWluc3BhY2VJZCA9IDA7XG5cdFx0cGcubnNJbWFnZUlkID0gNjtcblx0XHRwZy5uc1VzZXJJZCA9IDI7XG5cdFx0cGcubnNVc2VydGFsa0lkID0gMztcblx0XHRwZy5uc0NhdGVnb3J5SWQgPSAxNDtcblx0XHRwZy5uc1RlbXBsYXRlSWQgPSAxMDtcblx0fTtcblx0Y29uc3Qgc2V0UmVkaXJzID0gKCkgPT4ge1xuXHRcdGNvbnN0IHIgPSAncmVkaXJlY3QnO1xuXHRcdGNvbnN0IFIgPSAnUkVESVJFQ1QnO1xuXHRcdGNvbnN0IHJlZGlyTGlzdHMgPSB7XG5cdFx0XHRhcjogW1IsICfYqtit2YjZitmEJ10sXG5cdFx0XHRiZTogW3IsICfQv9C10YDQsNC90LDQutGW0YDQsNCy0LDQvdGM0L3QtSddLFxuXHRcdFx0Ymc6IFtyLCAn0L/RgNC10L3QsNGB0L7Rh9Cy0LDQvdC1JywgJ9Cy0LjQtiddLFxuXHRcdFx0YnM6IFtyLCAnUHJldXNtamVyaScsICdwcmV1c21qZXJpJywgJ1BSRVVTTUpFUkknXSxcblx0XHRcdGJuOiBbUiwgJ+CmquCngeCmqOCmsOCnjeCmqOCmv+CmsOCnjeCmpuCnh+CmtiddLFxuXHRcdFx0Y3M6IFtSLCAnUMWYRVNNxJpSVUonXSxcblx0XHRcdGN5OiBbciwgJ2FpbC1jeWZlaXJpbyddLFxuXHRcdFx0ZGU6IFtSLCAnV0VJVEVSTEVJVFVORyddLFxuXHRcdFx0ZWw6IFtSLCAnzpHOnc6RzprOkc6kzpXOpc6YzqXOnc6jzpcnXSxcblx0XHRcdGVvOiBbUiwgJ0FMSURJUkVLVFUnLCAnQUxJRElSRUtUSSddLFxuXHRcdFx0ZXM6IFtSLCAnUkVESVJFQ0NJw5NOJ10sXG5cdFx0XHRldDogW3IsICdzdXVuYSddLFxuXHRcdFx0Z2E6IFtyLCAnYXRoc2hlb2xhZGgnXSxcblx0XHRcdGdsOiBbciwgJ1JFRElSRUNDScOTTicsICdSRURJUkVDSU9OQU1FTlRPJ10sXG5cdFx0XHRoZTogW1IsICfXlNek16DXmdeUJ10sXG5cdFx0XHRodTogW1IsICfDgVRJUsOBTlnDjVTDgVMnXSxcblx0XHRcdGlzOiBbciwgJ3RpbHbDrXN1bicsICdUSUxWw41TVU4nXSxcblx0XHRcdGl0OiBbUiwgJ1JJTlZJQScsICdSaW52aWEnXSxcblx0XHRcdGphOiBbUiwgJ+i7oumAgSddLFxuXHRcdFx0bWs6IFtyLCAn0L/RgNC10L3QsNGB0L7Rh9GD0LLQsNGa0LUnLCAn0LLQuNC00LgnXSxcblx0XHRcdG5kczogW3IsICd3aWVkZXJsZWlkZW4nXSxcblx0XHRcdCduZHMtbmwnOiBbUiwgJ0RFVVJWRVJXSUVaSU5HJywgJ0RVVVJWRVJXSUVaSU5HJ10sXG5cdFx0XHRubDogW1IsICdET09SVkVSV0lKWklORyddLFxuXHRcdFx0bm46IFtyLCAnb21kaXJpZ2VyJ10sXG5cdFx0XHRwbDogW1IsICdQQVRSWicsICdQUlpFS0lFUlVKJywgJ1RBTSddLFxuXHRcdFx0cHQ6IFtSLCAncmVkaXInXSxcblx0XHRcdHJ1OiBbUiwgJ9Cf0JXQoNCV0J3QkNCf0KDQkNCS0JvQldCd0JjQlScsICfQn9CV0KDQldCd0JDQn9CgJ10sXG5cdFx0XHRzazogW3IsICdwcmVzbWVydWonXSxcblx0XHRcdHNyOiBbciwgJ9Cf0YDQtdGD0YHQvNC10YDQuCcsICfQv9GA0LXRg9GB0LzQtdGA0LgnLCAn0J/QoNCV0KPQodCc0JXQoNCYJywgJ1ByZXVzbWVyaScsICdwcmV1c21lcmknLCAnUFJFVVNNRVJJJ10sXG5cdFx0XHR0dDogW1IsICd5w7xuw6RsdMO8JywgJ9C/0LXRgNC10L3QsNC/0YDQsNCy0LvQtdC90LjQtScsICfQv9C10YDQtdC90LDQv9GAJ10sXG5cdFx0XHR1azogW1IsICfQn9CV0KDQldCd0JDQn9Cg0JDQktCb0JXQndCd0K8nLCAn0J/QldCg0JXQndCQ0J/QoCddLFxuXHRcdFx0dmk6IFtyLCAnxJHhu5VpJ10sXG5cdFx0XHR5aTogW1IsICfXldeV15nXmdeY16LXqNek15nXqNefJ10sXG5cdFx0XHR6aDogW1IsICfph43lrprlkJEnXSwgLy8gbm8gY29tbWFcblx0XHR9O1xuXHRcdGNvbnN0IHJlZGlyTGlzdCA9IHJlZGlyTGlzdHNbcGcud2lraS5sYW5nXSB8fCBbciwgUl07XG5cdFx0Ly8gTWVkaWF3aWtpIGlzIHZlcnkgdG9sZXJhbnQgYWJvdXQgd2hhdCBjb21lcyBhZnRlciB0aGUgI3JlZGlyZWN0IGF0IHRoZSBzdGFydFxuXHRcdHBnLnJlLnJlZGlyZWN0ID0gbmV3IFJlZ0V4cChcblx0XHRcdGBeXFxcXHMqWyNdKCR7cmVkaXJMaXN0LmpvaW4oJ3wnKX0pLio/XFxcXFt7Mn0oW15cXFxcfFxcXFxdXSopKHxbXlxcXFxdXSopP1xcXFxdezJ9XFxcXHMqKC4qKWAsXG5cdFx0XHQnaSdcblx0XHQpO1xuXHR9O1xuXHRjb25zdCBzZXRJbnRlcndpa2kgPSAoKSA9PiB7XG5cdFx0aWYgKHBnLndpa2kud2lraW1lZGlhKSB7XG5cdFx0XHQvLyBGcm9tIHtAbGluayBodHRwczovL21ldGEud2lraW1lZGlhLm9yZy93aWtpL0xpc3Rfb2ZfV2lraXBlZGlhc31cblx0XHRcdC8vIHtAbGluayBodHRwczovL2VuLndpa2lwZWRpYS5vcmcvdy9hcGkucGhwP2FjdGlvbj1zaXRlbWF0cml4JmZvcm1hdD1qc29uJnNtdHlwZT1sYW5ndWFnZSZzbWxhbmdwcm9wPWNvZGUmZm9ybWF0dmVyc2lvbj0yfVxuXHRcdFx0cGcud2lraS5pbnRlcndpa2kgPVxuXHRcdFx0XHQnYWF8YWJ8YWNlfGFmfGFrfGFsc3xhbXxhbnxhbmd8YXJ8YXJjfGFyenxhc3xhc3R8YXZ8YXl8YXp8YmF8YmFyfGJhdC1zbWd8YmNsfGJlfGJlLXgtb2xkfGJnfGJofGJpfGJqbnxibXxibnxib3xicHl8YnJ8YnN8YnVnfGJ4cnxjYXxjYmstemFtfGNkb3xjZXxjZWJ8Y2h8Y2hvfGNocnxjaHl8Y2tifGNvfGNyfGNyaHxjc3xjc2J8Y3V8Y3Z8Y3l8ZGF8ZGV8ZGlxfGRzYnxkdnxkenxlZXxlbHxlbWx8ZW58ZW98ZXN8ZXR8ZXV8ZXh0fGZhfGZmfGZpfGZpdS12cm98Zmp8Zm98ZnJ8ZnJwfGZycnxmdXJ8Znl8Z2F8Z2FnfGdhbnxnZHxnbHxnbGt8Z258Z290fGd1fGd2fGhhfGhha3xoYXd8aGV8aGl8aGlmfGhvfGhyfGhzYnxodHxodXxoeXxoenxpYXxpZHxpZXxpZ3xpaXxpa3xpbG98aW98aXN8aXR8aXV8amF8amJvfGp2fGthfGthYXxrYWJ8a2JkfGtnfGtpfGtqfGtrfGtsfGttfGtufGtvfGtvaXxrcnxrcmN8a3N8a3NofGt1fGt2fGt3fGt5fGxhfGxhZHxsYnxsYmV8bGd8bGl8bGlqfGxtb3xsbnxsb3xsdHxsdGd8bHZ8bWFwLWJtc3xtZGZ8bWd8bWh8bWhyfG1pfG1rfG1sfG1ufG1vfG1yfG1yanxtc3xtdHxtdXN8bXdsfG15fG15dnxtem58bmF8bmFofG5hcHxuZHN8bmRzLW5sfG5lfG5ld3xuZ3xubHxubnxub3xub3Z8bnJtfG52fG55fG9jfG9tfG9yfG9zfHBhfHBhZ3xwYW18cGFwfHBjZHxwZGN8cGZsfHBpfHBpaHxwbHxwbXN8cG5ifHBudHxwc3xwdHxxdXxybXxybXl8cm58cm98cm9hLXJ1cHxyb2EtdGFyYXxydXxydWV8cnd8c2F8c2FofHNjfHNjbnxzY298c2R8c2V8c2d8c2h8c2l8c2ltcGxlfHNrfHNsfHNtfHNufHNvfHNxfHNyfHNybnxzc3xzdHxzdHF8c3V8c3Z8c3d8c3psfHRhfHRlfHRldHx0Z3x0aHx0aXx0a3x0bHx0bnx0b3x0cGl8dHJ8dHN8dHR8dHVtfHR3fHR5fHVkbXx1Z3x1a3x1cnx1enx2ZXx2ZWN8dml8dmxzfHZvfHdhfHdhcnx3b3x3dXV8eGFsfHhofHlpfHlvfHphfHplYXx6aHx6aC1jbGFzc2ljYWx8emgtbWluLW5hbnx6aC15dWV8enUnO1xuXHRcdFx0cGcucmUuaW50ZXJ3aWtpID0gbmV3IFJlZ0V4cChgXiR7cGcud2lraS5pbnRlcndpa2l9OmApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRwZy53aWtpLmludGVyd2lraSA9IG51bGw7XG5cdFx0XHRwZy5yZS5pbnRlcndpa2kgPSAvXiQvO1xuXHRcdH1cblx0fTtcblx0Ly8gcmV0dXJuIGEgcmVnZXhwIHBhdHRlcm4gbWF0Y2hpbmcgYWxsIHZhcmlhbnRzIHRvIHdyaXRlIHRoZSBnaXZlbiBuYW1lc3BhY2Vcblx0Y29uc3QgbnNSZSA9IChuYW1lc3BhY2VJZCkgPT4ge1xuXHRcdGNvbnN0IGltYWdlTmFtZXNwYWNlVmFyaWFudHMgPSBbXTtcblx0XHRmb3IgKGNvbnN0IFtfbG9jYWxpemVkTmFtZXNwYWNlTGMsIF9uYW1lc3BhY2VJZF0gb2YgT2JqZWN0LmVudHJpZXMobXcuY29uZmlnLmdldCgnd2dOYW1lc3BhY2VJZHMnKSkpIHtcblx0XHRcdGlmIChfbmFtZXNwYWNlSWQgIT09IG5hbWVzcGFjZUlkKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgbG9jYWxpemVkTmFtZXNwYWNlTGMgPSB1cGNhc2VGaXJzdChfbG9jYWxpemVkTmFtZXNwYWNlTGMpO1xuXHRcdFx0aW1hZ2VOYW1lc3BhY2VWYXJpYW50cy5wdXNoKFxuXHRcdFx0XHRtdy51dGlsLmVzY2FwZVJlZ0V4cChsb2NhbGl6ZWROYW1lc3BhY2VMYykuc3BsaXQoJyAnKS5qb2luKCdbIF9dJyksXG5cdFx0XHRcdG13LnV0aWwuZXNjYXBlUmVnRXhwKGVuY29kZVVSSShsb2NhbGl6ZWROYW1lc3BhY2VMYykpXG5cdFx0XHQpO1xuXHRcdH1cblx0XHRyZXR1cm4gYCg/OiR7aW1hZ2VOYW1lc3BhY2VWYXJpYW50cy5qb2luKCd8Jyl9KWA7XG5cdH07XG5cdGNvbnN0IG5zUmVJbWFnZSA9ICgpID0+IHtcblx0XHRyZXR1cm4gbnNSZShwZy5uc0ltYWdlSWQpO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBuYW1lc3BhY2VzLmpzXG5cdC8vIFNUQVJURklMRTogc2VscG9wLmpzXG5cdGNvbnN0IGdldEVkaXRib3hTZWxlY3Rpb24gPSAoKSA9PiB7XG5cdFx0Ly8gc2VlIHtAbGluayBodHRwOi8vd3d3LndlYmd1cnVzZm9ydW0uY29tLzgvMTIvMH1cblx0XHRsZXQgZWRpdGJveDtcblx0XHR0cnkge1xuXHRcdFx0ZWRpdGJveCA9IGRvY3VtZW50LmVkaXRmb3JtLndwVGV4dGJveDE7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdC8vIElFLCBPcGVyYVxuXHRcdGlmIChkb2N1bWVudC5zZWxlY3Rpb24pIHtcblx0XHRcdHJldHVybiBkb2N1bWVudC5zZWxlY3Rpb24uY3JlYXRlUmFuZ2UoKS50ZXh0O1xuXHRcdH1cblx0XHQvLyBNb3ppbGxhXG5cdFx0Y29uc3Qgc2VsU3RhcnQgPSBlZGl0Ym94LnNlbGVjdGlvblN0YXJ0O1xuXHRcdGNvbnN0IHNlbEVuZCA9IGVkaXRib3guc2VsZWN0aW9uRW5kO1xuXHRcdHJldHVybiBlZGl0Ym94LnZhbHVlLnN1YnN0cmluZyhzZWxTdGFydCwgc2VsRW5kKTtcblx0fTtcblx0Y29uc3QgZG9TZWxlY3Rpb25Qb3B1cCA9ICgpID0+IHtcblx0XHQvLyBwb3B1cCBpZiB0aGUgc2VsZWN0aW9uIGxvb2tzIGxpa2UgW1tmb298YW55dGhpbmcgYWZ0ZXJ3YXJkcyBhdCBhbGxcblx0XHQvLyBvciBbW2Zvb3xiYXJdXXRleHQgd2l0aG91dCAnXV0nXG5cdFx0Ly8gb3IgW1tmb298YmFyXV1cblx0XHRjb25zdCBzZWwgPSBnZXRFZGl0Ym94U2VsZWN0aW9uKCk7XG5cdFx0Y29uc3Qgb3BlbiA9IHNlbC5pbmRleE9mKCdbWycpO1xuXHRcdGNvbnN0IHBpcGUgPSBzZWwuaW5kZXhPZignfCcpO1xuXHRcdGNvbnN0IGNsb3NlID0gc2VsLmluZGV4T2YoJ11dJyk7XG5cdFx0aWYgKG9wZW4gPT09IC0xIHx8IChwaXBlID09PSAtMSAmJiBjbG9zZSA9PT0gLTEpKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGlmICgocGlwZSAhPT0gLTEgJiYgb3BlbiA+IHBpcGUpIHx8IChjbG9zZSAhPT0gLTEgJiYgb3BlbiA+IGNsb3NlKSkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCBhcnRpY2xlID0gbmV3IFRpdGxlKHNlbC5zdWJzdHJpbmcob3BlbiArIDIsIHBpcGUgPCAwID8gY2xvc2UgOiBwaXBlKSk7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwT25FZGl0U2VsZWN0aW9uJykgPT09ICdib3hwcmV2aWV3Jykge1xuXHRcdFx0cmV0dXJuIGRvU2VwYXJhdGVTZWxlY3Rpb25Qb3B1cChzZWwsIGFydGljbGUpO1xuXHRcdH1cblx0XHRpZiAoY2xvc2UgPiAwICYmIHNlbC5zbGljZShNYXRoLm1heCgwLCBjbG9zZSArIDIpKS5pbmNsdWRlcygnW1snKSkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpO1xuXHRcdGEuaHJlZiA9IHBnLndpa2kudGl0bGViYXNlICsgYXJ0aWNsZS51cmxTdHJpbmcoKTtcblx0XHRtb3VzZU92ZXJXaWtpTGluazIoYSk7XG5cdFx0aWYgKGEubmF2cG9wdXApIHtcblx0XHRcdGEubmF2cG9wdXAuYWRkSG9vayhcblx0XHRcdFx0KCkgPT4ge1xuXHRcdFx0XHRcdHJ1blN0b3BQb3B1cFRpbWVyKGEubmF2cG9wdXApO1xuXHRcdFx0XHR9LFxuXHRcdFx0XHQndW5oaWRlJyxcblx0XHRcdFx0J2FmdGVyJ1xuXHRcdFx0KTtcblx0XHR9XG5cdH07XG5cdGNvbnN0IGRvU2VwYXJhdGVTZWxlY3Rpb25Qb3B1cCA9IChzdHIsIGFydGljbGUpID0+IHtcblx0XHRsZXQgZGl2ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3NlbGVjdGlvblByZXZpZXcnKTtcblx0XHRpZiAoIWRpdikge1xuXHRcdFx0ZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0XHRkaXYuaWQgPSAnc2VsZWN0aW9uUHJldmlldyc7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRjb25zdCBib3ggPSBkb2N1bWVudC5lZGl0Zm9ybS53cFRleHRib3gxO1xuXHRcdFx0XHRib3gucGFyZW50Tm9kZS5pbnNlcnRCZWZvcmUoZGl2LCBib3gpO1xuXHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHR9XG5cdFx0Y29uc3QgcCA9IHByZXBQcmV2aWV3bWFrZXIoc3RyLCBhcnRpY2xlLCBuZXdOYXZwb3B1cChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJyksIGFydGljbGUpKTtcblx0XHRwLm1ha2VQcmV2aWV3KCk7XG5cdFx0aWYgKHAuaHRtbCkge1xuXHRcdFx0ZGl2LmlubmVySFRNTCA9IHAuaHRtbDtcblx0XHR9XG5cdFx0ZGl2LnJhblNldHVwVG9vbHRpcHNBbHJlYWR5ID0gZmFsc2U7XG5cdFx0cG9wVGlwc1Nvb25Gbignc2VsZWN0aW9uUHJldmlldycpKCk7XG5cdH07XG5cdC8vIEVOREZJTEU6IHNlbHBvcC5qc1xuXHQvLyBTVEFSVEZJTEU6IG5hdnBvcHVwLmpzXG5cdC8qKlxuXHQgKiBAZmlsZW92ZXJ2aWV3ICBEZWZpbmVzIHR3byBjbGFzc2VzOiB7QHNvdXJjZSBOYXZwb3B1cH0gYW5kIHtAc291cmNlIE1vdXNldHJhY2tlcn0uXG5cdCAqXG5cdCAqIDxjb2RlPk5hdnBvcHVwPC9jb2RlPiBkZXNjcmliZXMgcG9wdXBzOiB3aGVuIHRoZXkgYXBwZWFyLCB3aGVyZSwgd2hhdFxuXHQgKiB0aGV5IGxvb2sgbGlrZSBhbmQgc28gb24uXG5cdCAqXG5cdCAqIDxjb2RlPk1vdXNldHJhY2tlcjwvY29kZT4gXCJjYXB0dXJlc1wiIHRoZSBtb3VzZSB1c2luZ1xuXHQgKiA8Y29kZT5kb2N1bWVudC5vbm1vdXNlbW92ZTwvY29kZT4uXG5cdCAqL1xuXHQvKipcblx0ICogQ3JlYXRlcyBhIG5ldyBNb3VzZXRyYWNrZXIuXG5cdCAqXG5cdCAqIEBjb25zdHJ1Y3RvclxuXHQgKiBAY2xhc3MgVGhlIE1vdXNldHJhY2tlciBjbGFzcy4gVGhpcyBtb25pdG9ycyBtb3VzZSBtb3ZlbWVudHMgYW5kIG1hbmFnZXMgYXNzb2NpYXRlZCBob29rcy5cblx0ICovXG5cdGNsYXNzIE1vdXNldHJhY2tlciB7XG5cdFx0Y29uc3RydWN0b3IoKSB7XG5cdFx0XHQvKipcblx0XHRcdCAqIEludGVydmFsIHRvIHJlZ3VsYXJseSBydW4gdGhlIGhvb2tzIGFueXdheSwgaW4gbWlsbGlzZWNvbmRzLlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIEludGVnZXJcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy5sb29wRGVsYXkgPSA0MDA7XG5cdFx0XHQvKipcblx0XHRcdCAqIFRpbWVyIGZvciB0aGUgbG9vcC5cblx0XHRcdCAqXG5cdFx0XHQgKiBAdHlwZSBUaW1lclxuXHRcdFx0ICovXG5cdFx0XHR0aGlzLnRpbWVyID0gbnVsbDtcblx0XHRcdC8qKlxuXHRcdFx0ICogRmxhZyAtIGFyZSB3ZSBzd2l0Y2hlZCBvbj9cblx0XHRcdCAqXG5cdFx0XHQgKiBAdHlwZSBCb29sZWFuXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHQvKipcblx0XHRcdCAqIEZsYWcgLSBhcmUgd2UgcHJvYmFibHkgaW5hY2N1cmF0ZSwgaS5lLiBub3QgcmVmbGVjdGluZyB0aGUgYWN0dWFsIG1vdXNlIHBvc2l0aW9uP1xuXHRcdFx0ICovXG5cdFx0XHR0aGlzLmRpcnR5ID0gdHJ1ZTtcblx0XHRcdC8qKlxuXHRcdFx0ICogQXJyYXkgb2YgaG9vayBmdW5jdGlvbnMuXG5cdFx0XHQgKlxuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqIEB0eXBlIEFycmF5XG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuaG9va3MgPSBbXTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQWRkcyBhIGhvb2ssIHRvIGJlIGNhbGxlZCB3aGVuIHdlIGdldCBldmVudHMuXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge0Z1bmN0aW9ufSBmIEEgZnVuY3Rpb24gd2hpY2ggaXMgY2FsbGVkIGFzXG5cdFx0ICogPGNvZGU+Zih4LHkpPC9jb2RlPi4gSXQgc2hvdWxkIHJldHVybiA8Y29kZT50cnVlPC9jb2RlPiB3aGVuIGl0XG5cdFx0ICogd2FudHMgdG8gYmUgcmVtb3ZlZCwgYW5kIDxjb2RlPmZhbHNlPC9jb2RlPiBvdGhlcndpc2UuXG5cdFx0ICovXG5cdFx0YWRkSG9vayhmKSB7XG5cdFx0XHR0aGlzLmhvb2tzLnB1c2goZik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFJ1bnMgaG9va3MsIHBhc3NpbmcgdGhlbSB0aGUgeFxuXHRcdCAqIGFuZCB5IGNvb3JkcyBvZiB0aGUgbW91c2UuICBIb29rIGZ1bmN0aW9ucyB0aGF0IHJldHVybiB0cnVlIGFyZVxuXHRcdCAqIHBhc3NlZCB0byB7QHNvdXJjZSBNb3VzZXRyYWNrZXIjcmVtb3ZlSG9va3N9IGZvciByZW1vdmFsLlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRydW5Ib29rcygpIHtcblx0XHRcdGlmICghdGhpcy5ob29rcyB8fCB0aGlzLmhvb2tzLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHQvLyBsb2coJ01vdXNldHJhY2tlci5ydW5Ib29rczsgd2UgZ290IHNvbWUgaG9va3MgdG8gcnVuJyk7XG5cdFx0XHRsZXQgcmVtb3ZlID0gZmFsc2U7XG5cdFx0XHRjb25zdCByZW1vdmVPYmogPSB7fTtcblx0XHRcdC8vIHRoaXMgbWV0aG9kIGdldHMgY2FsbGVkIGEgTE9UIC1cblx0XHRcdC8vIHByZS1jYWNoZSBzb21lIHZhcmlhYmxlc1xuXHRcdFx0Y29uc3Qge3h9ID0gdGhpcztcblx0XHRcdGNvbnN0IHt5fSA9IHRoaXM7XG5cdFx0XHRjb25zdCBsZW4gPSB0aGlzLmhvb2tzLmxlbmd0aDtcblx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyArK2kpIHtcblx0XHRcdFx0Ly8gfiBydW4gdGhlIGhvb2sgZnVuY3Rpb24sIGFuZCByZW1vdmUgaXQgaWYgaXQgcmV0dXJucyB0cnVlXG5cdFx0XHRcdGlmICh0aGlzLmhvb2tzW2ldKHgsIHkpID09PSB0cnVlKSB7XG5cdFx0XHRcdFx0cmVtb3ZlID0gdHJ1ZTtcblx0XHRcdFx0XHRyZW1vdmVPYmpbaV0gPSB0cnVlO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRpZiAocmVtb3ZlKSB7XG5cdFx0XHRcdHRoaXMucmVtb3ZlSG9va3MocmVtb3ZlT2JqKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogUmVtb3ZlcyBob29rcy5cblx0XHQgKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICogQHBhcmFtIHtPYmplY3R9IHJlbW92ZU9iaiBBbiBvYmplY3Qgd2hvc2Uga2V5cyBhcmUgdGhlIGluZGV4XG5cdFx0ICogbnVtYmVycyBvZiBmdW5jdGlvbnMgZm9yIHJlbW92YWwsIHdpdGggdmFsdWVzIHRoYXQgZXZhbHVhdGUgdG8gdHJ1ZVxuXHRcdCAqL1xuXHRcdHJlbW92ZUhvb2tzKHJlbW92ZU9iaikge1xuXHRcdFx0Y29uc3QgbmV3SG9va3MgPSBbXTtcblx0XHRcdGNvbnN0IGxlbiA9IHRoaXMuaG9va3MubGVuZ3RoO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBsZW47ICsraSkge1xuXHRcdFx0XHRpZiAoIXJlbW92ZU9ialtpXSkge1xuXHRcdFx0XHRcdG5ld0hvb2tzLnB1c2godGhpcy5ob29rc1tpXSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHRoaXMuaG9va3MgPSBuZXdIb29rcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogRXZlbnQgbGlzdGVuZXIgZm9yIG1vdXNlIHdpZ2dsZXMuXG5cdFx0ICogV2Ugc2ltcGx5IGdyYWIgdGhlIGV2ZW50LCBzZXQgeCBhbmQgeSBhbmQgcnVuIHRoZSBob29rcy5cblx0XHQgKiBUaGlzIG1ha2VzIHRoZSBjcHUgYWxsIGhvdCBhbmQgYm90aGVyZWQgOi0oXG5cdFx0ICpcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqIEBwYXJhbSB7RXZlbnR9IGUgTW91c2Vtb3ZlIGV2ZW50XG5cdFx0ICovXG5cdFx0dHJhY2soZSkge1xuXHRcdFx0Ly8gfiBBcHBhcmVudGx5IHRoaXMgaXMgbmVlZGVkIGluIElFLlxuXHRcdFx0ZSB8fD0gd2luZG93LmV2ZW50O1xuXHRcdFx0bGV0IHg7XG5cdFx0XHRsZXQgeTtcblx0XHRcdGlmIChlKSB7XG5cdFx0XHRcdGlmIChlLnBhZ2VYKSB7XG5cdFx0XHRcdFx0eCA9IGUucGFnZVg7XG5cdFx0XHRcdFx0eSA9IGUucGFnZVk7XG5cdFx0XHRcdH0gZWxzZSBpZiAoZS5jbGllbnRYID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0bGV0IGxlZnQ7XG5cdFx0XHRcdFx0bGV0IHRvcDtcblx0XHRcdFx0XHRjb25zdCBkb2NFbHQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ7XG5cdFx0XHRcdFx0aWYgKGRvY0VsdCkge1xuXHRcdFx0XHRcdFx0bGVmdCA9IGRvY0VsdC5zY3JvbGxMZWZ0O1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRsZWZ0IHx8PSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdib2R5Jykuc2Nyb2xsTGVmdCB8fCBkb2N1bWVudC5zY3JvbGxMZWZ0IHx8IDA7XG5cdFx0XHRcdFx0aWYgKGRvY0VsdCkge1xuXHRcdFx0XHRcdFx0dG9wID0gZG9jRWx0LnNjcm9sbFRvcDtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dG9wIHx8PSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdib2R5Jykuc2Nyb2xsVG9wIHx8IGRvY3VtZW50LnNjcm9sbFRvcCB8fCAwO1xuXHRcdFx0XHRcdHggPSBlLmNsaWVudFggKyBsZWZ0O1xuXHRcdFx0XHRcdHkgPSBlLmNsaWVudFkgKyB0b3A7XG5cdFx0XHRcdH1cblx0XHRcdFx0dGhpcy5zZXRQb3NpdGlvbih4LCB5KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogU2V0cyB0aGUgeCBhbmQgeSBjb29yZGluYXRlcyBzdG9yZWQgYW5kIHRha2VzIGFwcHJvcHJpYXRlIGFjdGlvbixcblx0XHQgKiBydW5uaW5nIGhvb2tzIGFzIGFwcHJvcHJpYXRlLlxuXHRcdCAqXG5cdFx0ICogQHBhcmFtIHtJbnRlZ2VyfSB4LCB5IFNjcmVlbiBjb29yZGluYXRlcyB0byBzZXRcblx0XHQgKiBAcGFyYW0ge251bWJlcn0geFxuXHRcdCAqIEBwYXJhbSB7bnVtYmVyfSB5XG5cdFx0ICovXG5cdFx0c2V0UG9zaXRpb24oeCwgeSkge1xuXHRcdFx0dGhpcy54ID0geDtcblx0XHRcdHRoaXMueSA9IHk7XG5cdFx0XHRpZiAodGhpcy5kaXJ0eSB8fCB0aGlzLmhvb2tzLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0XHR0aGlzLmRpcnR5ID0gZmFsc2U7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGlmICh0eXBlb2YgdGhpcy5sYXN0SG9va194ICE9PSAnbnVtYmVyJykge1xuXHRcdFx0XHR0aGlzLmxhc3RIb29rX3ggPSAtMTAwO1xuXHRcdFx0XHR0aGlzLmxhc3RIb29rX3kgPSAtMTAwO1xuXHRcdFx0fVxuXHRcdFx0bGV0IGRpZmYgPSAodGhpcy5sYXN0SG9va194IC0geCkgKiAodGhpcy5sYXN0SG9va195IC0geSk7XG5cdFx0XHRkaWZmID0gZGlmZiA+PSAwID8gZGlmZiA6IC1kaWZmO1xuXHRcdFx0aWYgKGRpZmYgPiAxKSB7XG5cdFx0XHRcdHRoaXMubGFzdEhvb2tfeCA9IHg7XG5cdFx0XHRcdHRoaXMubGFzdEhvb2tfeSA9IHk7XG5cdFx0XHRcdGlmICh0aGlzLmRpcnR5KSB7XG5cdFx0XHRcdFx0dGhpcy5kaXJ0eSA9IGZhbHNlO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdHRoaXMucnVuSG9va3MoKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0XHQvKipcblx0XHQgKiBTZXRzIHRoaW5ncyBpbiBtb3Rpb24sIHVubGVzcyB0aGV5IGFyZSBhbHJlYWR5IHRoYXQgaXMsIHJlZ2lzdGVyaW5nIGFuIGV2ZW50IGxpc3RlbmVyIG9uXG5cdFx0ICogPGNvZGU+ZG9jdW1lbnQub25tb3VzZW1vdmU8L2NvZGU+LiBBIGhhbGYtaGVhcnRlZCBhdHRlbXB0IGlzIG1hZGUgdG8gcHJlc2VydmUgdGhlIG9sZCBldmVudFxuXHRcdCAqIGxpc3RlbmVyIGlmIHRoZXJlIGlzIG9uZS5cblx0XHQgKi9cblx0XHRlbmFibGUoKSB7XG5cdFx0XHRpZiAodGhpcy5hY3RpdmUpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5hY3RpdmUgPSB0cnVlO1xuXHRcdFx0Ly8gfiBTYXZlIHRoZSBjdXJyZW50IGxpc3RlbmVyIGZvciBtb3VzZW1vdmUgZXZlbnRzLiBUaGlzIGlzbid0IHRvb1xuXHRcdFx0Ly8gfiByb2J1c3QsIG9mIGNvdXJzZS5cblx0XHRcdHRoaXMuc2F2ZWRMaXN0ZW5lciA9IGRvY3VtZW50Lm9ubW91c2Vtb3ZlO1xuXHRcdFx0Ly8gfiBHb3R0YSBzYXZlIEB0dHt0aGlzfSBhZ2FpbiBmb3IgdGhlIGNsb3N1cmUsIGFuZCB1c2UgYXBwbHkgZm9yXG5cdFx0XHQvLyB+IHRoZSBtZW1iZXIgZnVuY3Rpb24uXG5cdFx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRcdGRvY3VtZW50Lm9ubW91c2Vtb3ZlID0gKGUpID0+IHtcblx0XHRcdFx0c2VsZi50cmFjayhlKTtcblx0XHRcdH07XG5cdFx0XHRpZiAodGhpcy5sb29wRGVsYXkpIHtcblx0XHRcdFx0dGhpcy50aW1lciA9IHNldEludGVydmFsKCgpID0+IHtcblx0XHRcdFx0XHQvLyBsb2coJ2xvb3AgZGVsYXkgaW4gbW91c2V0cmFja2VyIGlzIHdvcmtpbmcnKTtcblx0XHRcdFx0XHRzZWxmLnJ1bkhvb2tzKCk7XG5cdFx0XHRcdH0sIHRoaXMubG9vcERlbGF5KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogRGlzYWJsZXMgdGhlIHRyYWNrZXIsIHJlbW92aW5nIHRoZSBldmVudCBsaXN0ZW5lci5cblx0XHQgKi9cblx0XHRkaXNhYmxlKCkge1xuXHRcdFx0aWYgKCF0aGlzLmFjdGl2ZSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAodHlwZW9mIHRoaXMuc2F2ZWRMaXN0ZW5lciA9PT0gJ2Z1bmN0aW9uJykge1xuXHRcdFx0XHRkb2N1bWVudC5vbm1vdXNlbW92ZSA9IHRoaXMuc2F2ZWRMaXN0ZW5lcjtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGRlbGV0ZSBkb2N1bWVudC5vbm1vdXNlbW92ZTtcblx0XHRcdH1cblx0XHRcdGlmICh0aGlzLnRpbWVyKSB7XG5cdFx0XHRcdGNsZWFySW50ZXJ2YWwodGhpcy50aW1lcik7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmFjdGl2ZSA9IGZhbHNlO1xuXHRcdH1cblx0fVxuXHQvKipcblx0ICogQ3JlYXRlcyBhIG5ldyBOYXZwb3B1cC5cblx0ICogR2V0cyBhIFVJRCBmb3IgdGhlIHBvcHVwIGFuZFxuXHQgKlxuXHQgKiBAcGFyYW0gaW5pdCBDb250cnVjdG9yIG9iamVjdC4gSWYgPGNvZGU+aW5pdC5kcmFnZ2FibGU8L2NvZGU+IGlzIHRydWUgb3IgYWJzZW50LCB0aGUgcG9wdXAgYmVjb21lcyBkcmFnZ2FibGUuXG5cdCAqIEBjb25zdHJ1Y3RvclxuXHQgKiBAY2xhc3MgVGhlIE5hdnBvcHVwIGNsYXNzLiBUaGlzIGdlbmVyYXRlcyBwb3B1cCBoaW50cywgYW5kIGRvZXMgc29tZSBtYW5hZ2VtZW50IG9mIHRoZW0uXG5cdCAqL1xuXHRjbGFzcyBOYXZwb3B1cCB7XG5cdFx0Y29uc3RydWN0b3IoKSB7XG5cdFx0XHQvLyBtdy5ub3RpZnkoJ25ldyBOYXZwb3B1cChpbml0KScsIHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnd2Fybid9KTtcblx0XHRcdC8qKlxuXHRcdFx0ICogVUlEIGZvciBlYWNoIE5hdnBvcHVwIGluc3RhbmNlLlxuXHRcdFx0ICogUmVhZC1vbmx5LlxuXHRcdFx0ICpcblx0XHRcdCAqIEB0eXBlIGludGVnZXJcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy51aWQgPSBOYXZwb3B1cC51aWQrKztcblx0XHRcdC8qKlxuXHRcdFx0ICogUmVhZC1vbmx5IGZsYWcgZm9yIGN1cnJlbnQgdmlzaWJpbGl0eSBvZiB0aGUgcG9wdXAuXG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgYm9vbGVhblxuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy52aXNpYmxlID0gZmFsc2U7XG5cdFx0XHQvKipcblx0XHRcdCAqIEZsYWcgdG8gYmUgc2V0IHdoZW4gd2Ugd2FudCB0byBjYW5jZWwgYSBwcmV2aW91cyByZXF1ZXN0IHRvXG5cdFx0XHQgKiBzaG93IHRoZSBwb3B1cCBpbiBhIGxpdHRsZSB3aGlsZS5cblx0XHRcdCAqXG5cdFx0XHQgKiBAcHJpdmF0ZVxuXHRcdFx0ICogQHR5cGUgYm9vbGVhblxuXHRcdFx0ICovXG5cdFx0XHR0aGlzLm5vc2hvdyA9IGZhbHNlO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBDYXRlZ29yaXNlZCBsaXN0IG9mIGhvb2tzLlxuXHRcdFx0ICpcblx0XHRcdCAqIEBzZWUgI3J1bkhvb2tzXG5cdFx0XHQgKiBAc2VlICNhZGRIb29rXG5cdFx0XHQgKiBAcHJpdmF0ZVxuXHRcdFx0ICogQHR5cGUgT2JqZWN0XG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuaG9va3MgPSB7XG5cdFx0XHRcdGNyZWF0ZTogW10sXG5cdFx0XHRcdHVuaGlkZTogW10sXG5cdFx0XHRcdGhpZGU6IFtdLFxuXHRcdFx0fTtcblx0XHRcdC8qKlxuXHRcdFx0ICogbGlzdCBvZiB1bmlxdWUgSURzIG9mIGhvb2sgZnVuY3Rpb25zLCB0byBhdm9pZCBkdXBsaWNhdGVzXG5cdFx0XHQgKlxuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqL1xuXHRcdFx0dGhpcy5ob29rSWRzID0ge307XG5cdFx0XHQvKipcblx0XHRcdCAqIExpc3Qgb2YgZG93bmxvYWRzIGFzc29jaWF0ZWQgd2l0aCB0aGUgcG9wdXAuXG5cdFx0XHQgKlxuXHRcdFx0ICogQHByaXZhdGVcblx0XHRcdCAqIEB0eXBlIEFycmF5XG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuZG93bmxvYWRzID0gW107XG5cdFx0XHQvKipcblx0XHRcdCAqIE51bWJlciBvZiB1bmNvbXBsZXRlZCBkb3dubG9hZHMuXG5cdFx0XHQgKlxuXHRcdFx0ICogQHR5cGUgaW50ZWdlclxuXHRcdFx0ICovXG5cdFx0XHR0aGlzLnBlbmRpbmcgPSBudWxsO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBUb2xlcmFuY2UgaW4gcGl4ZWxzIHdoZW4gZGV0ZWN0aW5nIHdoZXRoZXIgdGhlIG1vdXNlIGhhcyBsZWZ0IHRoZSBwb3B1cC5cblx0XHRcdCAqXG5cdFx0XHQgKiBAdHlwZSBpbnRlZ2VyXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuZnV6eiA9IDU7XG5cdFx0XHQvKipcblx0XHRcdCAqIEZsYWcgdG8gdG9nZ2xlIHJ1bm5pbmcge0Bzb3VyY2UgI2xpbWl0SG9yaXpvbnRhbFBvc2l0aW9ufSB0byByZWd1bGF0ZSB0aGUgcG9wdXAncyBwb3NpdGlvbi5cblx0XHRcdCAqXG5cdFx0XHQgKiBAdHlwZSBib29sZWFuXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuY29uc3RyYWluZWQgPSB0cnVlO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBUaGUgcG9wdXAgd2lkdGggaW4gcGl4ZWxzLlxuXHRcdFx0ICpcblx0XHRcdCAqIEBwcml2YXRlXG5cdFx0XHQgKiBAdHlwZSBpbnRlZ2VyXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMud2lkdGggPSAwO1xuXHRcdFx0LyoqXG5cdFx0XHQgKiBUaGUgcG9wdXAgd2lkdGggaW4gcGl4ZWxzLlxuXHRcdFx0ICpcblx0XHRcdCAqIEBwcml2YXRlXG5cdFx0XHQgKiBAdHlwZSBpbnRlZ2VyXG5cdFx0XHQgKi9cblx0XHRcdHRoaXMuaGVpZ2h0ID0gMDtcblx0XHRcdC8qKlxuXHRcdFx0ICogVGhlIG1haW4gY29udGVudCBESVYgZWxlbWVudC5cblx0XHRcdCAqXG5cdFx0XHQgKiBAdHlwZSBIVE1MRGl2RWxlbWVudFxuXHRcdFx0ICovXG5cdFx0XHR0aGlzLm1haW5EaXYgPSBudWxsO1xuXHRcdFx0dGhpcy5jcmVhdGVNYWluRGl2KCk7XG5cdFx0XHQvL1x0aWYgKCFpbml0IHx8IHR5cGVvZiBpbml0LnBvcHVwc19kcmFnZ2FibGU9PSd1bmRlZmluZWQnIHx8IGluaXQucG9wdXBzX2RyYWdnYWJsZSkge1xuXHRcdFx0Ly9cdFx0dGhpcy5tYWtlRHJhZ2dhYmxlKHRydWUpO1xuXHRcdFx0Ly9cdH1cblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogUmV0cmlldmVzIHRoZSB7QHNvdXJjZSAjdmlzaWJsZX0gYXR0cmlidXRlLCBpbmRpY2F0aW5nIHdoZXRoZXIgdGhlIHBvcHVwIGlzIGN1cnJlbnRseSB2aXNpYmxlLlxuXHRcdCAqXG5cdFx0ICogQHR5cGUgYm9vbGVhblxuXHRcdCAqL1xuXHRcdGlzVmlzaWJsZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLnZpc2libGU7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFJlcG9zaXRpb25zIHBvcHVwIHVzaW5nIENTUyBzdHlsZS5cblx0XHQgKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICogQHBhcmFtIHtpbnRlZ2VyfSB4IHgtY29vcmRpbmF0ZSAocHgpXG5cdFx0ICogQHBhcmFtIHtpbnRlZ2VyfSB5IHktY29vcmRpbmF0ZSAocHgpXG5cdFx0ICogQHBhcmFtIHtib29sZWFufSBub0xpbWl0SG9yIERvbid0IGNhbGwge0Bzb3VyY2UgI2xpbWl0SG9yaXpvbnRhbFBvc2l0aW9ufVxuXHRcdCAqL1xuXHRcdHJlcG9zaXRpb24oeCwgeSwgbm9MaW1pdEhvcikge1xuXHRcdFx0bG9nKGByZXBvc2l0aW9uKCR7eH0sJHt5fSwke25vTGltaXRIb3J9KWApO1xuXHRcdFx0aWYgKHggIT09IHVuZGVmaW5lZCAmJiB4ICE9PSBudWxsKSB7XG5cdFx0XHRcdHRoaXMubGVmdCA9IHg7XG5cdFx0XHR9XG5cdFx0XHRpZiAoeSAhPT0gdW5kZWZpbmVkICYmIHkgIT09IG51bGwpIHtcblx0XHRcdFx0dGhpcy50b3AgPSB5O1xuXHRcdFx0fVxuXHRcdFx0aWYgKHRoaXMubGVmdCAhPT0gdW5kZWZpbmVkICYmIHRoaXMudG9wICE9PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0dGhpcy5tYWluRGl2LnN0eWxlLmxlZnQgPSBgJHt0aGlzLmxlZnR9cHhgO1xuXHRcdFx0XHR0aGlzLm1haW5EaXYuc3R5bGUudG9wID0gYCR7dGhpcy50b3B9cHhgO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCFub0xpbWl0SG9yKSB7XG5cdFx0XHRcdHRoaXMubGltaXRIb3Jpem9udGFsUG9zaXRpb24oKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogUHJldmVudHMgcG9wdXBzIGZyb20gYmVpbmcgaW4gc2lsbHkgbG9jYXRpb25zLiBIb3BlZnVsbHkuXG5cdFx0ICogU2hvdWxkIG5vdCBiZSBydW4gaWYge0Bzb3VyY2UgI2NvbnN0cmFpbmVkfSBpcyB0cnVlLlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRsaW1pdEhvcml6b250YWxQb3NpdGlvbigpIHtcblx0XHRcdGlmICghdGhpcy5jb25zdHJhaW5lZCB8fCB0aGlzLnRvb1dpZGUpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy51cGRhdGVEaW1lbnNpb25zKCk7XG5cdFx0XHRjb25zdCB4ID0gdGhpcy5sZWZ0O1xuXHRcdFx0Y29uc3QgdyA9IHRoaXMud2lkdGg7XG5cdFx0XHRjb25zdCBjV2lkdGggPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdib2R5JykuY2xpZW50V2lkdGg7XG5cdFx0XHQvL1x0bG9nKCdsaW1pdEhvcml6b250YWxQb3NpdGlvbjogeD0nK3grXG5cdFx0XHQvL1x0XHRcdCcsIHRoaXMubGVmdD0nICsgdGhpcy5sZWZ0ICtcblx0XHRcdC8vXHRcdFx0JywgdGhpcy53aWR0aD0nICsgdGhpcy53aWR0aCArXG5cdFx0XHQvL1x0XHRcdCcsIGNXaWR0aD0nICsgY1dpZHRoKTtcblx0XHRcdGlmIChcblx0XHRcdFx0eCArIHcgPj0gY1dpZHRoIHx8XG5cdFx0XHRcdCh4ID4gMCAmJlxuXHRcdFx0XHRcdHRoaXMubWF4V2lkdGggJiZcblx0XHRcdFx0XHR0aGlzLndpZHRoIDwgdGhpcy5tYXhXaWR0aCAmJlxuXHRcdFx0XHRcdHRoaXMuaGVpZ2h0ID4gdGhpcy53aWR0aCAmJlxuXHRcdFx0XHRcdHggPiBjV2lkdGggLSB0aGlzLm1heFdpZHRoKVxuXHRcdFx0KSB7XG5cdFx0XHRcdC8vIFRoaXMgaXMgYSB2ZXJ5IG5hc3R5IGhhY2suIFRoZXJlIGhhcyB0byBiZSBhIGJldHRlciB3YXkhXG5cdFx0XHRcdC8vIFdlIGZpbmQgdGhlIFwibmF0dXJhbFwiIHdpZHRoIG9mIHRoZSBkaXYgYnkgcG9zaXRpb25pbmcgaXQgYXQgdGhlIGZhciBsZWZ0XG5cdFx0XHRcdC8vIHRoZW4gcmVzZXQgaXQgc28gdGhhdCBpdCBzaG91bGQgYmUgZmx1c2ggcmlnaHQgKHdlbGwsIG5lYXJseSlcblx0XHRcdFx0dGhpcy5tYWluRGl2LnN0eWxlLmxlZnQgPSAnLTEwMDAwcHgnO1xuXHRcdFx0XHR0aGlzLm1haW5EaXYuc3R5bGUud2lkdGggPSBgJHt0aGlzLm1heFdpZHRofXB4YDtcblx0XHRcdFx0Y29uc3QgbmF0dXJhbFdpZHRoID0gTnVtYmVyLnBhcnNlSW50KHRoaXMubWFpbkRpdi5vZmZzZXRXaWR0aCwgMTApO1xuXHRcdFx0XHRsZXQgbmV3TGVmdCA9IGNXaWR0aCAtIG5hdHVyYWxXaWR0aCAtIDE7XG5cdFx0XHRcdGlmIChuZXdMZWZ0IDwgMCkge1xuXHRcdFx0XHRcdG5ld0xlZnQgPSAwO1xuXHRcdFx0XHRcdHRoaXMudG9vV2lkZSA9IHRydWU7XG5cdFx0XHRcdH0gLy8gc3RpbGwgdW5zdGFibGUgZm9yIHJlYWxseSB3aWRlIHBvcHVwcz9cblx0XHRcdFx0bG9nKFxuXHRcdFx0XHRcdGBsaW1pdEhvcml6b250YWxQb3NpdGlvbjogbW92aW5nIHRvICgke25ld0xlZnR9LCR7dGhpcy50b3B9KTtgICtcblx0XHRcdFx0XHRcdGAgbmF0dXJhbFdpZHRoPSR7bmF0dXJhbFdpZHRofSwgY2xpZW50V2lkdGg9JHtjV2lkdGh9YFxuXHRcdFx0XHQpO1xuXHRcdFx0XHR0aGlzLnJlcG9zaXRpb24obmV3TGVmdCwgbnVsbCwgdHJ1ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEJyaW5ncyBwb3B1cCB0byB0aGUgdG9wIG9mIHRoZSB6LW9yZGVyLlxuXHRcdCAqIFdlIGluY3JlbWVudCB0aGUge0Bzb3VyY2UgI2hpZ2hlc3R9IHByb3BlcnR5IG9mIHRoZSBjb250cnVjdG9yIGhlcmUuXG5cdFx0ICpcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdHJhaXNlKCkge1xuXHRcdFx0dGhpcy5tYWluRGl2LnN0eWxlLnpJbmRleCA9IE5hdnBvcHVwLmhpZ2hlc3QgKyAxO1xuXHRcdFx0KytOYXZwb3B1cC5oaWdoZXN0O1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBTaG93cyB0aGUgcG9wdXAgcHJvdmlkZWQge0Bzb3VyY2UgI25vc2hvd30gaXMgbm90IHRydWUuXG5cdFx0ICogVXBkYXRlcyB0aGUgcG9zaXRpb24sIGJyaW5ncyB0aGUgcG9wdXAgdG8gdGhlIHRvcCBvZiB0aGUgei1vcmRlciBhbmQgdW5oaWRlcyBpdC5cblx0XHQgKi9cblx0XHRzaG93KCkge1xuXHRcdFx0Ly8gZG9jdW1lbnQudGl0bGUrPSdzJztcblx0XHRcdGlmICh0aGlzLm5vc2hvdykge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHQvLyBkb2N1bWVudC50aXRsZSs9J3QnO1xuXHRcdFx0dGhpcy5yZXBvc2l0aW9uKCk7XG5cdFx0XHR0aGlzLnJhaXNlKCk7XG5cdFx0XHR0aGlzLnVuaGlkZSgpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBDaGVja3MgdG8gc2VlIGlmIHRoZSBtb3VzZSBwb2ludGVyIGhhc1xuXHRcdCAqIHN0YWJpbGlzZWQgKGNoZWNraW5nIGV2ZXJ5IDxjb2RlPnRpbWU8L2NvZGU+LzIgbWlsbGlzZWNvbmRzKSBhbmQgcnVucyB0aGVcblx0XHQgKiB7QHNvdXJjZSAjc2hvd30gbWV0aG9kIGlmIGl0IGhhcy5cblx0XHQgKlxuXHRcdCAqIEBwYXJhbSB7aW50ZWdlcn0gdGltZSBUaGUgbWluaW11bSB0aW1lIChtcykgYmVmb3JlIHRoZSBwb3B1cCBtYXkgYmUgc2hvd24uXG5cdFx0ICovXG5cdFx0c2hvd1Nvb25JZlN0YWJsZSh0aW1lKSB7XG5cdFx0XHRsb2coYHNob3dTb29uSWZTdGFibGUsIHRpbWU9JHt0aW1lfWApO1xuXHRcdFx0aWYgKHRoaXMudmlzaWJsZSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHR0aGlzLm5vc2hvdyA9IGZhbHNlO1xuXHRcdFx0Ly8gfiBpbml0aWFsaXplIHRoZXNlIHZhcmlhYmxlcyBzbyB0aGF0IHdlIG5ldmVyIHJ1biBAdHR7c2hvd30gYWZ0ZXJcblx0XHRcdC8vIH4ganVzdCBoYWxmIHRoZSB0aW1lXG5cdFx0XHR0aGlzLnN0YWJsZV94ID0gLTFlNDtcblx0XHRcdHRoaXMuc3RhYmxlX3kgPSAtMWU0O1xuXHRcdFx0Y29uc3Qgc3RhYmxlU2hvdyA9ICgpID0+IHtcblx0XHRcdFx0bG9nKCdzdGFibGVTaG93IGNhbGxlZCcpO1xuXHRcdFx0XHRjb25zdCBuZXdfeCA9IE5hdnBvcHVwLnRyYWNrZXIueDtcblx0XHRcdFx0Y29uc3QgbmV3X3kgPSBOYXZwb3B1cC50cmFja2VyLnk7XG5cdFx0XHRcdGNvbnN0IGR4ID0gc2VsZi5zdGFibGVfeCAtIG5ld194O1xuXHRcdFx0XHRjb25zdCBkeSA9IHNlbGYuc3RhYmxlX3kgLSBuZXdfeTtcblx0XHRcdFx0Y29uc3QgZnV6ejIgPSAwOyAvLyBzYXZlZFRoaXMuZnV6eiAqIHNhdmVkVGhpcy5mdXp6O1xuXHRcdFx0XHQvLyBkb2N1bWVudC50aXRsZSArPSAnWycgKyBbc2F2ZWRUaGlzLnN0YWJsZV94LG5ld194LCBzYXZlZFRoaXMuc3RhYmxlX3ksbmV3X3ksIGR4LCBkeSwgZnV6ejJdLmpvaW4oJywnKSArICddICc7XG5cdFx0XHRcdGlmIChkeCAqIGR4IDw9IGZ1enoyICYmIGR5ICogZHkgPD0gZnV6ejIpIHtcblx0XHRcdFx0XHRsb2coJ21vdXNlIGlzIHN0YWJsZScpO1xuXHRcdFx0XHRcdGNsZWFySW50ZXJ2YWwoc2VsZi5zaG93U29vblN0YWJsZVRpbWVyKTtcblx0XHRcdFx0XHRzZWxmLnJlcG9zaXRpb24obmV3X3ggKyAyLCBuZXdfeSArIDIpO1xuXHRcdFx0XHRcdHNlbGYuc2hvdygpO1xuXHRcdFx0XHRcdHNlbGYubGltaXRIb3Jpem9udGFsUG9zaXRpb24oKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0c2VsZi5zdGFibGVfeCA9IG5ld194O1xuXHRcdFx0XHRzZWxmLnN0YWJsZV95ID0gbmV3X3k7XG5cdFx0XHR9O1xuXHRcdFx0Y29uc3Qgc2VsZiA9IHRoaXM7XG5cdFx0XHR0aGlzLnNob3dTb29uU3RhYmxlVGltZXIgPSBzZXRJbnRlcnZhbChzdGFibGVTaG93LCB0aW1lIC8gMik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFNldHMgdGhlIHtAc291cmNlICNub3Nob3d9IGZsYWcgYW5kIGhpZGVzIHRoZSBwb3B1cC4gVGhpcyBzaG91bGQgYmUgY2FsbGVkXG5cdFx0ICogd2hlbiB0aGUgbW91c2UgbGVhdmVzIHRoZSBsaW5rIGJlZm9yZVxuXHRcdCAqIChvciBhZnRlcikgaXQncyBhY3R1YWxseSBiZWVuIGRpc3BsYXllZC5cblx0XHQgKi9cblx0XHRiYW5pc2goKSB7XG5cdFx0XHRsb2coJ2JhbmlzaCBjYWxsZWQnKTtcblx0XHRcdC8vIGhpZGUgYW5kIHByZXZlbnQgc2hvd2luZyB3aXRoIHNob3dTb29uIGluIHRoZSBmdXR1cmVcblx0XHRcdHRoaXMubm9zaG93ID0gdHJ1ZTtcblx0XHRcdGlmICh0aGlzLnNob3dTb29uU3RhYmxlVGltZXIpIHtcblx0XHRcdFx0bG9nKCdjbGVhcmluZyBzaG93U29vblN0YWJsZVRpbWVyJyk7XG5cdFx0XHRcdGNsZWFySW50ZXJ2YWwodGhpcy5zaG93U29vblN0YWJsZVRpbWVyKTtcblx0XHRcdH1cblx0XHRcdHRoaXMuaGlkZSgpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBSdW5zIGhvb2tzIGFkZGVkIHdpdGgge0Bzb3VyY2UgI2FkZEhvb2t9LlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKiBAcGFyYW0ge3N0cmluZ30ga2V5IEtleSBuYW1lIG9mIHRoZSB7QHNvdXJjZSAjaG9va3N9IGFycmF5IC0gb25lIG9mICdjcmVhdGUnLCAndW5oaWRlJywgJ2hpZGUnXG5cdFx0ICogQHBhcmFtIHtzdHJpbmd9IHdoZW4gQ29udHJvbHMgZXhhY3RseSB3aGVuIHRoZSBob29rIGlzIHJ1bjogZWl0aGVyICdiZWZvcmUnIG9yICdhZnRlcidcblx0XHQgKi9cblx0XHRydW5Ib29rcyhrZXksIHdoZW4pIHtcblx0XHRcdGlmICghdGhpcy5ob29rc1trZXldKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGtleUhvb2tzID0gdGhpcy5ob29rc1trZXldO1xuXHRcdFx0Y29uc3QgbGVuID0ga2V5SG9va3MubGVuZ3RoO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBsZW47ICsraSkge1xuXHRcdFx0XHRpZiAoa2V5SG9va3NbaV0gJiYga2V5SG9va3NbaV0ud2hlbiA9PT0gd2hlbiAmJiBSZWZsZWN0LmFwcGx5KGtleUhvb2tzW2ldLmhvb2ssIHRoaXMsIFtdKSkge1xuXHRcdFx0XHRcdC8vIHJlbW92ZSB0aGUgaG9va1xuXHRcdFx0XHRcdGlmIChrZXlIb29rc1tpXS5ob29rSWQpIHtcblx0XHRcdFx0XHRcdGRlbGV0ZSB0aGlzLmhvb2tJZHNba2V5SG9va3NbaV0uaG9va0lkXTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0a2V5SG9va3NbaV0gPSBudWxsO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEFkZHMgYSBob29rIHRvIHRoZSBwb3B1cC4gSG9vayBmdW5jdGlvbnMgYXJlIHJ1biB3aXRoIDxjb2RlPnRoaXM8L2NvZGU+IHNldCB0byByZWZlciB0byB0aGVcblx0XHQgKiBOYXZwb3B1cCBpbnN0YW5jZSwgYW5kIG5vIGFyZ3VtZW50cy5cblx0XHQgKlxuXHRcdCAqIEBwYXJhbSB7RnVuY3Rpb259IGhvb2sgVGhlIGhvb2sgZnVuY3Rpb24uIEZ1bmN0aW9ucyB0aGF0IHJldHVybiB0cnVlIGFyZSBkZWxldGVkLlxuXHRcdCAqIEBwYXJhbSB7c3RyaW5nfSBrZXkgS2V5IG5hbWUgb2YgdGhlIHtAc291cmNlICNob29rc30gYXJyYXkgLSBvbmUgb2YgJ2NyZWF0ZScsICd1bmhpZGUnLCAnaGlkZSdcblx0XHQgKiBAcGFyYW0ge3N0cmluZ30gd2hlbiBDb250cm9scyBleGFjdGx5IHdoZW4gdGhlIGhvb2sgaXMgcnVuOiBlaXRoZXIgJ2JlZm9yZScgb3IgJ2FmdGVyJ1xuXHRcdCAqIEBwYXJhbSB7c3RyaW5nfSB1aWQgQSB0cnV0aHkgc3RyaW5nIGlkZW50aWZ5aW5nIHRoZSBob29rIGZ1bmN0aW9uOyBpZiBpdCBtYXRjaGVzIGFub3RoZXIgaG9va1xuXHRcdCAqIGluIHRoaXMgcG9zaXRpb24sIGl0IHdvbid0IGJlIGFkZGVkIGFnYWluLlxuXHRcdCAqL1xuXHRcdGFkZEhvb2soaG9vaywga2V5LCB3aGVuLCB1aWQpIHtcblx0XHRcdHdoZW4gfHw9ICdhZnRlcic7XG5cdFx0XHRpZiAoIXRoaXMuaG9va3Nba2V5XSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHQvLyBpZiB1aWQgaXMgc3BlY2lmaWVkLCBkb24ndCBhZGQgZHVwbGljYXRlc1xuXHRcdFx0bGV0IGhvb2tJZDtcblx0XHRcdGlmICh1aWQpIHtcblx0XHRcdFx0aG9va0lkID0gW2tleSwgd2hlbiwgdWlkXS5qb2luKCd8Jyk7XG5cdFx0XHRcdGlmICh0aGlzLmhvb2tJZHNbaG9va0lkXSkge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHR0aGlzLmhvb2tJZHNbaG9va0lkXSA9IHRydWU7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmhvb2tzW2tleV0ucHVzaCh7XG5cdFx0XHRcdGhvb2ssXG5cdFx0XHRcdHdoZW4sXG5cdFx0XHRcdGhvb2tJZCxcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBDcmVhdGVzIHRoZSBtYWluIERJViBlbGVtZW50LCB3aGljaCBjb250YWlucyBhbGwgdGhlIGFjdHVhbCBwb3B1cCBjb250ZW50LlxuXHRcdCAqIFJ1bnMgaG9va3Mgd2l0aCBrZXkgJ2NyZWF0ZScuXG5cdFx0ICpcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdGNyZWF0ZU1haW5EaXYoKSB7XG5cdFx0XHRpZiAodGhpcy5tYWluRGl2KSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdHRoaXMucnVuSG9va3MoJ2NyZWF0ZScsICdiZWZvcmUnKTtcblx0XHRcdGNvbnN0IG1haW5EaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRcdGNvbnN0IHNlbGYgPSB0aGlzO1xuXHRcdFx0bWFpbkRpdi5vbmNsaWNrID0gKGUpID0+IHtcblx0XHRcdFx0c2VsZi5vbmNsaWNrTGlzdGVuZXIoZSk7XG5cdFx0XHR9O1xuXHRcdFx0bWFpbkRpdi5jbGFzc05hbWUgPSB0aGlzLmNsYXNzTmFtZSA/PyAnbmF2cG9wdXBfbWFpbmRpdic7XG5cdFx0XHRtYWluRGl2LmlkID0gbWFpbkRpdi5jbGFzc05hbWUgKyB0aGlzLnVpZDtcblx0XHRcdG1haW5EaXYuc3R5bGUucG9zaXRpb24gPSAnYWJzb2x1dGUnO1xuXHRcdFx0bWFpbkRpdi5zdHlsZS5taW5XaWR0aCA9ICczNTBweCc7XG5cdFx0XHRtYWluRGl2LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG5cdFx0XHRtYWluRGl2LmNsYXNzTmFtZSA9ICduYXZwb3B1cCc7XG5cdFx0XHQvLyBlYXN5IGFjY2VzcyB0byBqYXZhc2NyaXB0IG9iamVjdCB0aHJvdWdoIERPTSBmdW5jdGlvbnNcblx0XHRcdG1haW5EaXYubmF2cG9wdXAgPSB0aGlzO1xuXHRcdFx0dGhpcy5tYWluRGl2ID0gbWFpbkRpdjtcblx0XHRcdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ2JvZHknKS5hcHBlbmQobWFpbkRpdik7XG5cdFx0XHR0aGlzLnJ1bkhvb2tzKCdjcmVhdGUnLCAnYWZ0ZXInKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogQ2FsbHMgdGhlIHtAc291cmNlICNyYWlzZX0gbWV0aG9kLlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRvbmNsaWNrTGlzdGVuZXIoKSB7XG5cdFx0XHR0aGlzLnJhaXNlKCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIE1ha2VzIHRoZSBwb3B1cCBkcmFnZ2FibGUsIHVzaW5nIGEge0Bzb3VyY2UgRHJhZ30gb2JqZWN0LlxuXHRcdCAqXG5cdFx0ICogQHBhcmFtIHtzdHJpbmd9IGhhbmRsZU5hbWVcblx0XHQgKiBAcHJpdmF0ZVxuXHRcdCAqL1xuXHRcdG1ha2VEcmFnZ2FibGUoaGFuZGxlTmFtZSkge1xuXHRcdFx0aWYgKCF0aGlzLm1haW5EaXYpIHtcblx0XHRcdFx0dGhpcy5jcmVhdGVNYWluRGl2KCk7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBkcmFnID0gbmV3IERyYWcoKTtcblx0XHRcdGlmICghaGFuZGxlTmFtZSkge1xuXHRcdFx0XHRkcmFnLnN0YXJ0Q29uZGl0aW9uID0gKGUpID0+IHtcblx0XHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdFx0aWYgKCFlLnNoaWZ0S2V5KSB7XG5cdFx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9IGNhdGNoIHtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0XHRsZXQgZHJhZ0hhbmRsZTtcblx0XHRcdGlmIChoYW5kbGVOYW1lKSB7XG5cdFx0XHRcdGRyYWdIYW5kbGUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKGAjJHtoYW5kbGVOYW1lfWApO1xuXHRcdFx0fVxuXHRcdFx0ZHJhZ0hhbmRsZSB8fD0gdGhpcy5tYWluRGl2O1xuXHRcdFx0Y29uc3Qgc2VsZiA9IHRoaXM7XG5cdFx0XHRkcmFnLmVuZEhvb2sgPSAoeCwgeSkgPT4ge1xuXHRcdFx0XHROYXZwb3B1cC50cmFja2VyLmRpcnR5ID0gdHJ1ZTtcblx0XHRcdFx0c2VsZi5yZXBvc2l0aW9uKHgsIHkpO1xuXHRcdFx0fTtcblx0XHRcdGRyYWcuaW5pdChkcmFnSGFuZGxlLCB0aGlzLm1haW5EaXYpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBIaWRlcyB0aGUgcG9wdXAgdXNpbmcgQ1NTLiBSdW5zIGhvb2tzIHdpdGgga2V5ICdoaWRlJy5cblx0XHQgKiBTZXRzIHtAc291cmNlICN2aXNpYmxlfSBhcHByb3ByaWF0ZWx5LlxuXHRcdCAqIHtAc291cmNlICNiYW5pc2h9IHNob3VsZCBiZSBjYWxsZWQgZXh0ZXJuYWxseSBpbnN0ZWFkIG9mIHRoaXMgbWV0aG9kLlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHRoaWRlKCkge1xuXHRcdFx0dGhpcy5ydW5Ib29rcygnaGlkZScsICdiZWZvcmUnKTtcblx0XHRcdHRoaXMuYWJvcnREb3dubG9hZHMoKTtcblx0XHRcdGlmICh0aGlzLnZpc2libGUgIT09IHVuZGVmaW5lZCAmJiB0aGlzLnZpc2libGUpIHtcblx0XHRcdFx0dGhpcy5tYWluRGl2LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG5cdFx0XHRcdHRoaXMudmlzaWJsZSA9IGZhbHNlO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5ydW5Ib29rcygnaGlkZScsICdhZnRlcicpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBTaG93cyB0aGUgcG9wdXAgdXNpbmcgQ1NTLiBSdW5zIGhvb2tzIHdpdGgga2V5ICd1bmhpZGUnLlxuXHRcdCAqIFNldHMge0Bzb3VyY2UgI3Zpc2libGV9IGFwcHJvcHJpYXRlbHkuICAge0Bzb3VyY2UgI3Nob3d9IHNob3VsZCBiZSBjYWxsZWQgZXh0ZXJuYWxseSBpbnN0ZWFkIG9mIHRoaXMgbWV0aG9kLlxuXHRcdCAqXG5cdFx0ICogQHByaXZhdGVcblx0XHQgKi9cblx0XHR1bmhpZGUoKSB7XG5cdFx0XHR0aGlzLnJ1bkhvb2tzKCd1bmhpZGUnLCAnYmVmb3JlJyk7XG5cdFx0XHRpZiAodGhpcy52aXNpYmxlICE9PSB1bmRlZmluZWQgJiYgIXRoaXMudmlzaWJsZSkge1xuXHRcdFx0XHR0aGlzLm1haW5EaXYuc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUnO1xuXHRcdFx0XHR0aGlzLnZpc2libGUgPSB0cnVlO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5ydW5Ib29rcygndW5oaWRlJywgJ2FmdGVyJyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIFNldHMgdGhlIDxjb2RlPmlubmVySFRNTDwvY29kZT4gYXR0cmlidXRlIG9mIHRoZSBtYWluIGRpdiBjb250YWluaW5nIHRoZSBwb3B1cCBjb250ZW50LlxuXHRcdCAqXG5cdFx0ICogQHBhcmFtIHtzdHJpbmd9IGh0bWwgVGhlIEhUTUwgdG8gc2V0LlxuXHRcdCAqL1xuXHRcdHNldElubmVySFRNTChodG1sKSB7XG5cdFx0XHR0aGlzLm1haW5EaXYuaW5uZXJIVE1MID0gaHRtbDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0ICogVXBkYXRlcyB0aGUge0Bzb3VyY2UgI3dpZHRofSBhbmQge0Bzb3VyY2UgI2hlaWdodH0gYXR0cmlidXRlcyB3aXRoIHRoZSBDU1MgcHJvcGVydGllcy5cblx0XHQgKlxuXHRcdCAqIEBwcml2YXRlXG5cdFx0ICovXG5cdFx0dXBkYXRlRGltZW5zaW9ucygpIHtcblx0XHRcdHRoaXMud2lkdGggPSBOdW1iZXIucGFyc2VJbnQodGhpcy5tYWluRGl2Lm9mZnNldFdpZHRoLCAxMCk7XG5cdFx0XHR0aGlzLmhlaWdodCA9IE51bWJlci5wYXJzZUludCh0aGlzLm1haW5EaXYub2Zmc2V0SGVpZ2h0LCAxMCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIENoZWNrcyBpZiB0aGUgcG9pbnQgKHgseSkgaXMgd2l0aGluIHtAc291cmNlICNmdXp6fSBvZiB0aGVcblx0XHQgKiB7QHNvdXJjZSAjbWFpbkRpdn0uXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge2ludGVnZXJ9IHggeC1jb29yZGluYXRlIChweClcblx0XHQgKiBAcGFyYW0ge2ludGVnZXJ9IHkgeS1jb29yZGluYXRlIChweClcblx0XHQgKiBAdHlwZSBib29sZWFuXG5cdFx0ICovXG5cdFx0aXNXaXRoaW4oeCwgeSkge1xuXHRcdFx0Ly8gfiBJZiB3ZSdyZSBub3QgZXZlbiB2aXNpYmxlLCBubyBwb2ludCBzaG91bGQgYmUgY29uc2lkZXJlZCBhc1xuXHRcdFx0Ly8gfiBiZWluZyB3aXRoaW4gdGhlIHBvcHVwLlxuXHRcdFx0aWYgKCF0aGlzLnZpc2libGUpIHtcblx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy51cGRhdGVEaW1lbnNpb25zKCk7XG5cdFx0XHRjb25zdCBmdXp6ID0gdGhpcy5mdXp6IHx8IDA7XG5cdFx0XHQvLyB+IFVzZSBhIHNpbXBsZSBib3ggbWV0cmljIGhlcmUuXG5cdFx0XHRyZXR1cm4gKFxuXHRcdFx0XHR4ICsgZnV6eiA+PSB0aGlzLmxlZnQgJiZcblx0XHRcdFx0eCAtIGZ1enogPD0gdGhpcy5sZWZ0ICsgdGhpcy53aWR0aCAmJlxuXHRcdFx0XHR5ICsgZnV6eiA+PSB0aGlzLnRvcCAmJlxuXHRcdFx0XHR5IC0gZnV6eiA8PSB0aGlzLnRvcCArIHRoaXMuaGVpZ2h0XG5cdFx0XHQpO1xuXHRcdH1cblx0XHQvKipcblx0XHQgKiBBZGRzIGEgZG93bmxvYWQgdG8ge0Bzb3VyY2UgI2Rvd25sb2Fkc30uXG5cdFx0ICpcblx0XHQgKiBAcGFyYW0ge0Rvd25sb2FkZXJ9IGRvd25sb2FkXG5cdFx0ICovXG5cdFx0YWRkRG93bmxvYWQoZG93bmxvYWQpIHtcblx0XHRcdGlmICghZG93bmxvYWQpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5kb3dubG9hZHMucHVzaChkb3dubG9hZCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCAqIEFib3J0cyB0aGUgZG93bmxvYWRzIGxpc3RlZCBpbiB7QHNvdXJjZSAjZG93bmxvYWRzfS5cblx0XHQgKlxuXHRcdCAqIEBzZWUgRG93bmxvYWRlciNhYm9ydFxuXHRcdCAqL1xuXHRcdGFib3J0RG93bmxvYWRzKCkge1xuXHRcdFx0Zm9yIChjb25zdCBkIG9mIHRoaXMuZG93bmxvYWRzKSB7XG5cdFx0XHRcdGlmIChkICYmIGQuYWJvcnQpIHtcblx0XHRcdFx0XHRkLmFib3J0KCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHRoaXMuZG93bmxvYWRzID0gW107XG5cdFx0fVxuXHR9XG5cdC8qKlxuXHQgKiBBIFVJRCBmb3IgZWFjaCBOYXZwb3B1cC4gVGhpcyBjb25zdHJ1Y3RvciBwcm9wZXJ0eSBpcyBqdXN0IGEgY291bnRlci5cblx0ICpcblx0ICogQHR5cGUgaW50ZWdlclxuXHQgKiBAcHJpdmF0ZVxuXHQgKi9cblx0TmF2cG9wdXAudWlkID0gMDtcblx0LyoqXG5cdCAqIENvdW50ZXIgaW5kaWNhdGluZyB0aGUgei1vcmRlciBvZiB0aGUgXCJoaWdoZXN0XCIgcG9wdXAuXG5cdCAqIFdlIHN0YXJ0IHRoZSB6LWluZGV4IGF0IDEwMDAgc28gdGhhdCBwb3B1cHMgYXJlIGFib3ZlIGV2ZXJ5dGhpbmdcblx0ICogZWxzZSBvbiB0aGUgc2NyZWVuLlxuXHQgKlxuXHQgKiBAcHJpdmF0ZVxuXHQgKiBAdHlwZSBpbnRlZ2VyXG5cdCAqL1xuXHROYXZwb3B1cC5oaWdoZXN0ID0gMTAwMDtcblx0LyoqXG5cdCAqIEEge0Bzb3VyY2UgTW91c2V0cmFja2VyfSBpbnN0YW5jZSB3aGljaCBpcyBhIHByb3BlcnR5IG9mIHRoZSBjb25zdHJ1Y3RvciAocHNldWRvLWdsb2JhbCkuXG5cdCAqL1xuXHROYXZwb3B1cC50cmFja2VyID0gbmV3IE1vdXNldHJhY2tlcigpO1xuXHQvLyBFTkRGSUxFOiBuYXZwb3B1cC5qc1xuXHQvLyBTVEFSVEZJTEU6IGRpZmYuanNcblx0LyoqXG5cdCAqIEphdmFzY3JpcHQgRGlmZiBBbGdvcml0aG0gQnkgSm9obiBSZXNpZyAoaHR0cDovL2Vqb2huLm9yZy8pIGFuZCBMdXBpblxuXHQgKlxuXHQgKiBNb3JlIEluZm86IGh0dHA6Ly9lam9obi5vcmcvcHJvamVjdHMvamF2YXNjcmlwdC1kaWZmLWFsZ29yaXRobS9cblx0ICpcblx0ICogQHBhcmFtIHtzdHJpbmdbXX0geFxuXHQgKi9cblx0Y29uc3QgZGVsRm10ID0gKHgpID0+IHtcblx0XHRpZiAoeC5sZW5ndGggPT09IDApIHtcblx0XHRcdHJldHVybiAnJztcblx0XHR9XG5cdFx0cmV0dXJuIGA8ZGVsIGNsYXNzPSdwb3B1cERpZmYnPiR7eC5qb2luKCcnKX08L2RlbD5gO1xuXHR9O1xuXHRjb25zdCBpbnNGbXQgPSAoeCkgPT4ge1xuXHRcdGlmICh4Lmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0cmV0dXJuICcnO1xuXHRcdH1cblx0XHRyZXR1cm4gYDxpbnMgY2xhc3M9J3BvcHVwRGlmZic+JHt4LmpvaW4oJycpfTwvaW5zPmA7XG5cdH07XG5cdGNvbnN0IGNvdW50Q3Jvc3NpbmdzID0gKGEsIGIsIGksIGVqZWN0KSA9PiB7XG5cdFx0Ly8gY291bnQgdGhlIGNyb3NzaW5ncyBvbiB0aGUgZWRnZSBzdGFydGluZyBhdCBiW2ldXG5cdFx0aWYgKCFiW2ldLnJvdyAmJiBiW2ldLnJvdyAhPT0gMCkge1xuXHRcdFx0cmV0dXJuIC0xO1xuXHRcdH1cblx0XHRsZXQgY291bnQgPSAwO1xuXHRcdGZvciAoY29uc3QgW2osIGVsZW1lbnRdIG9mIGEuZW50cmllcygpKSB7XG5cdFx0XHRpZiAoIWVsZW1lbnQucm93ICYmIGVsZW1lbnQucm93ICE9PSAwKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKChqIC0gYltpXS5yb3cpICogKGkgLSBlbGVtZW50LnJvdykgPiAwKSB7XG5cdFx0XHRcdGlmIChlamVjdCkge1xuXHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGNvdW50Kys7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiBjb3VudDtcblx0fTtcblx0Y29uc3Qgc2hvcnRlbkRpZmZTdHJpbmcgPSBmdW5jdGlvbiBzaG9ydGVuRGlmZlN0cmluZyhzdHIsIGNvbnRleHQpIHtcblx0XHRjb25zdCByZSA9IC8oPGRlbFtcXFNcXHNdKj88XFwvZGVsPnw8aW5zW1xcU1xcc10qPzxcXC9pbnM+KS87XG5cdFx0Y29uc3Qgc3BsaXR0ZWQgPSBzdHIuc3BsaXQocmUpO1xuXHRcdGxldCByZXQgPSBbJyddO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgc3BsaXR0ZWQubGVuZ3RoOyBpICs9IDIpIHtcblx0XHRcdGlmIChzcGxpdHRlZFtpXS5sZW5ndGggPCAyICogY29udGV4dCkge1xuXHRcdFx0XHRyZXRbcmV0Lmxlbmd0aCAtIDFdICs9IHNwbGl0dGVkW2ldO1xuXHRcdFx0XHRpZiAoaSArIDEgPCBzcGxpdHRlZC5sZW5ndGgpIHtcblx0XHRcdFx0XHRyZXRbcmV0Lmxlbmd0aCAtIDFdICs9IHNwbGl0dGVkW2kgKyAxXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGlmIChpID4gMCkge1xuXHRcdFx0XHRcdHJldFtyZXQubGVuZ3RoIC0gMV0gKz0gc3BsaXR0ZWRbaV0uc2xpY2UoMCwgTWF0aC5tYXgoMCwgY29udGV4dCkpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChpICsgMSA8IHNwbGl0dGVkLmxlbmd0aCkge1xuXHRcdFx0XHRcdHJldC5wdXNoKHNwbGl0dGVkW2ldLnNsaWNlKE1hdGgubWF4KDAsIHNwbGl0dGVkW2ldLmxlbmd0aCAtIGNvbnRleHQpKSArIHNwbGl0dGVkW2kgKyAxXSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0d2hpbGUgKHJldC5sZW5ndGggPiAwICYmICFyZXRbMF0pIHtcblx0XHRcdHJldCA9IHJldC5zbGljZSgxKTtcblx0XHR9XG5cdFx0cmV0dXJuIHJldDtcblx0fTtcblx0Y29uc3QgZGlmZlN0cmluZyA9IChvLCBuKSA9PiB7XG5cdFx0Ly8gIFdlIG5lZWQgdG8gc3BsaXQgdGhlIHN0cmluZ3MgbyBhbmQgbiBmaXJzdCwgYW5kIGVudGlmeSgpIHRoZSBwYXJ0c1xuXHRcdC8vICBpbmRpdmlkdWFsbHksIHNvIHRoYXQgdGhlIEhUTUwgZW50aXRpZXMgYXJlIG5ldmVyIGN1dCBhcGFydC4gKEF4ZWxCb2xkdClcblx0XHRsZXQgaTtcblx0XHRjb25zdCBvU3BsaXR0ZWQgPSBvLnNwbGl0KC9cXGIvKTtcblx0XHRjb25zdCBuU3BsaXR0ZWQgPSBuLnNwbGl0KC9cXGIvKTtcblx0XHRmb3IgKGkgPSAwOyBpIDwgb1NwbGl0dGVkLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRvU3BsaXR0ZWRbaV0gPSBvU3BsaXR0ZWRbaV0uZW50aWZ5KCk7XG5cdFx0fVxuXHRcdGZvciAoaSA9IDA7IGkgPCBuU3BsaXR0ZWQubGVuZ3RoOyArK2kpIHtcblx0XHRcdG5TcGxpdHRlZFtpXSA9IG5TcGxpdHRlZFtpXS5lbnRpZnkoKTtcblx0XHR9XG5cdFx0Y29uc3Qgb3V0ID0gZGlmZihvU3BsaXR0ZWQsIG5TcGxpdHRlZCk7XG5cdFx0bGV0IHN0ciA9ICcnO1xuXHRcdGxldCBhY2MgPSBbXTsgLy8gYWNjdW11bGF0b3IgZm9yIHByZXR0aWVyIG91dHB1dFxuXG5cdFx0Ly8gY3Jvc3NpbmcgcGFpcmluZ3MgLS0gZWcgJ0EgQicgdnMgJ0IgQScgLS0gY2F1c2UgcHJvYmxlbXMsIHNvIGxldCdzIGlyb24gdGhlbSBvdXRcblx0XHQvLyB0aGlzIGRvZXNuJ3QgYWx3YXlzIGRvIHRoaW5ncyBvcHRpbWFsbHkgYnV0IGl0IHNob3VsZCBiZSBmYXN0IGVub3VnaFxuXHRcdGxldCBtYXhPdXRwdXRQYWlyID0gMDtcblx0XHRmb3IgKGkgPSAwOyBpIDwgb3V0Lm4ubGVuZ3RoOyArK2kpIHtcblx0XHRcdGlmIChvdXQubltpXS5wYWlyZWQpIHtcblx0XHRcdFx0aWYgKG1heE91dHB1dFBhaXIgPiBvdXQubltpXS5yb3cpIHtcblx0XHRcdFx0XHQvLyB0YW5nbGUgLSBkZWxldGUgcGFpcmluZ1xuXHRcdFx0XHRcdG91dC5vW291dC5uW2ldLnJvd10gPSBvdXQub1tvdXQubltpXS5yb3ddLnRleHQ7XG5cdFx0XHRcdFx0b3V0Lm5baV0gPSBvdXQubltpXS50ZXh0O1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChtYXhPdXRwdXRQYWlyIDwgb3V0Lm5baV0ucm93KSB7XG5cdFx0XHRcdFx0bWF4T3V0cHV0UGFpciA9IG91dC5uW2ldLnJvdztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0XHQvLyBvdXRwdXQgdGhlIHN0dWZmIHByZWNlZGluZyB0aGUgZmlyc3QgcGFpcmVkIG9sZCBsaW5lXG5cdFx0Zm9yIChpID0gMDsgaSA8IG91dC5vLmxlbmd0aCAmJiAhb3V0Lm9baV0ucGFpcmVkOyArK2kpIHtcblx0XHRcdGFjYy5wdXNoKG91dC5vW2ldKTtcblx0XHR9XG5cdFx0c3RyICs9IGRlbEZtdChhY2MpO1xuXHRcdGFjYyA9IFtdO1xuXHRcdC8vIG1haW4gbG9vcFxuXHRcdGZvciAoaSA9IDA7IGkgPCBvdXQubi5sZW5ndGg7ICsraSkge1xuXHRcdFx0Ly8gb3V0cHV0IHVucGFpcmVkIG5ldyBcImxpbmVzXCJcblx0XHRcdHdoaWxlIChpIDwgb3V0Lm4ubGVuZ3RoICYmICFvdXQubltpXS5wYWlyZWQpIHtcblx0XHRcdFx0YWNjLnB1c2gob3V0Lm5baSsrXSk7XG5cdFx0XHR9XG5cdFx0XHRzdHIgKz0gaW5zRm10KGFjYyk7XG5cdFx0XHRhY2MgPSBbXTtcblx0XHRcdGlmIChpIDwgb3V0Lm4ubGVuZ3RoKSB7XG5cdFx0XHRcdC8vIHRoaXMgbmV3IFwibGluZVwiIGlzIHBhaXJlZCB3aXRoIHRoZSAob3V0Lm5baV0ucm93KXRoIG9sZCBcImxpbmVcIlxuXHRcdFx0XHRzdHIgKz0gb3V0Lm5baV0udGV4dDtcblx0XHRcdFx0Ly8gb3V0cHV0IHVucGFpcmVkIG9sZCByb3dzIHN0YXJ0aW5nIGFmdGVyIHRoaXMgbmV3IGxpbmUncyBwYXJ0bmVyXG5cdFx0XHRcdGxldCBtID0gb3V0Lm5baV0ucm93ICsgMTtcblx0XHRcdFx0d2hpbGUgKG0gPCBvdXQuby5sZW5ndGggJiYgIW91dC5vW21dLnBhaXJlZCkge1xuXHRcdFx0XHRcdGFjYy5wdXNoKG91dC5vW20rK10pO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHN0ciArPSBkZWxGbXQoYWNjKTtcblx0XHRcdFx0YWNjID0gW107XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiBzdHI7XG5cdH07XG5cdC8vIHNlZSB7QGxpbmsgaHR0cDovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi9kb2NzL0NvcmVfSmF2YVNjcmlwdF8xLjVfUmVmZXJlbmNlOkdsb2JhbF9PYmplY3RzOk9iamVjdH1cblx0Ly8gRklYTUU6IHVzZSBvYmouaGFzT3duUHJvcGVydHkgaW5zdGVhZCBvZiB0aGlzIGtsdWRnZSFcblx0Y29uc3QganNSZXNlcnZlZFByb3BlcnRpZXMgPSBuZXcgUmVnRXhwKFxuXHRcdCdeKGNvbnN0cnVjdG9yfHByb3RvdHlwZXxfXygoZGVmaW5lfGxvb2t1cClbR1NdZXR0ZXIpX18nICtcblx0XHRcdCd8ZXZhbHxoYXNPd25Qcm9wZXJ0eXxwcm9wZXJ0eUlzRW51bWVyYWJsZScgK1xuXHRcdFx0J3x0byhTb3VyY2V8U3RyaW5nfExvY2FsZVN0cmluZyl8KHVuKT93YXRjaHx2YWx1ZU9mKSQnXG5cdCk7XG5cdGNvbnN0IGRpZmZCdWdBbGVydCA9IGZ1bmN0aW9uIGRpZmZCdWdBbGVydCh3b3JkKSB7XG5cdFx0aWYgKCFkaWZmQnVnQWxlcnQubGlzdFt3b3JkXSkge1xuXHRcdFx0ZGlmZkJ1Z0FsZXJ0Lmxpc3Rbd29yZF0gPSAxO1xuXHRcdFx0dm9pZCBtdy5ub3RpZnkoYEJhZCB3b3JkOiAke3dvcmR9XFxuXFxuUGxlYXNlIHJlcG9ydCB0aGlzIGJ1Zy5gLCB7dGFnOiAncG9wdXBzJywgdHlwZTogJ2Vycm9yJ30pO1xuXHRcdH1cblx0fTtcblx0ZGlmZkJ1Z0FsZXJ0Lmxpc3QgPSB7fTtcblx0Y29uc3QgbWFrZURpZmZIYXNodGFibGUgPSAoc3JjKSA9PiB7XG5cdFx0Y29uc3QgcmV0ID0ge307XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzcmMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGlmIChqc1Jlc2VydmVkUHJvcGVydGllcy50ZXN0KHNyY1tpXSkpIHtcblx0XHRcdFx0c3JjW2ldICs9ICc8IS0tIC0tPic7XG5cdFx0XHR9XG5cdFx0XHRyZXRbc3JjW2ldXSA/Pz0gW107XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRyZXRbc3JjW2ldXS5wdXNoKGkpO1xuXHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdGRpZmZCdWdBbGVydChzcmNbaV0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gcmV0O1xuXHR9O1xuXHRjb25zdCBkaWZmID0gKG8sIG4pID0+IHtcblx0XHQvLyBwYXNzIDE6IG1ha2UgaGFzaHRhYmxlIG5zIHdpdGggbmV3IHJvd3MgYXMga2V5c1xuXHRcdGNvbnN0IG5zID0gbWFrZURpZmZIYXNodGFibGUobik7XG5cdFx0Ly8gcGFzcyAyOiBtYWtlIGhhc2h0YWJsZSBvcyB3aXRoIG9sZCByb3dzIGFzIGtleXNcblx0XHRjb25zdCBvcyA9IG1ha2VEaWZmSGFzaHRhYmxlKG8pO1xuXHRcdC8vIHBhc3MgMzogcGFpciB1bmlxdWUgbmV3IHJvd3MgYW5kIG1hdGNoaW5nIHVuaXF1ZSBvbGQgcm93c1xuXHRcdGxldCBpO1xuXHRcdGZvciAoaSBpbiBucykge1xuXHRcdFx0aWYgKG5zW2ldLmxlbmd0aCA9PT0gMSAmJiBvc1tpXSAmJiBvc1tpXS5sZW5ndGggPT09IDEpIHtcblx0XHRcdFx0bltuc1tpXVswXV0gPSB7XG5cdFx0XHRcdFx0dGV4dDogbltuc1tpXVswXV0sXG5cdFx0XHRcdFx0cm93OiBvc1tpXVswXSxcblx0XHRcdFx0XHRwYWlyZWQ6IHRydWUsXG5cdFx0XHRcdH07XG5cdFx0XHRcdG9bb3NbaV1bMF1dID0ge1xuXHRcdFx0XHRcdHRleHQ6IG9bb3NbaV1bMF1dLFxuXHRcdFx0XHRcdHJvdzogbnNbaV1bMF0sXG5cdFx0XHRcdFx0cGFpcmVkOiB0cnVlLFxuXHRcdFx0XHR9O1xuXHRcdFx0fVxuXHRcdH1cblx0XHQvLyBwYXNzIDQ6IHBhaXIgbWF0Y2hpbmcgcm93cyBpbW1lZGlhdGVseSBmb2xsb3dpbmcgcGFpcmVkIHJvd3MgKG5vdCBuZWNlc3NhcmlseSB1bmlxdWUpXG5cdFx0Zm9yIChpID0gMDsgaSA8IG4ubGVuZ3RoIC0gMTsgaSsrKSB7XG5cdFx0XHRpZiAoXG5cdFx0XHRcdG5baV0ucGFpcmVkICYmXG5cdFx0XHRcdCFuW2kgKyAxXS5wYWlyZWQgJiZcblx0XHRcdFx0bltpXS5yb3cgKyAxIDwgby5sZW5ndGggJiZcblx0XHRcdFx0IW9bbltpXS5yb3cgKyAxXS5wYWlyZWQgJiZcblx0XHRcdFx0bltpICsgMV0gPT09IG9bbltpXS5yb3cgKyAxXVxuXHRcdFx0KSB7XG5cdFx0XHRcdG5baSArIDFdID0ge1xuXHRcdFx0XHRcdHRleHQ6IG5baSArIDFdLFxuXHRcdFx0XHRcdHJvdzogbltpXS5yb3cgKyAxLFxuXHRcdFx0XHRcdHBhaXJlZDogdHJ1ZSxcblx0XHRcdFx0fTtcblx0XHRcdFx0b1tuW2ldLnJvdyArIDFdID0ge1xuXHRcdFx0XHRcdHRleHQ6IG9bbltpXS5yb3cgKyAxXSxcblx0XHRcdFx0XHRyb3c6IGkgKyAxLFxuXHRcdFx0XHRcdHBhaXJlZDogdHJ1ZSxcblx0XHRcdFx0fTtcblx0XHRcdH1cblx0XHR9XG5cdFx0Ly8gcGFzcyA1OiBwYWlyIG1hdGNoaW5nIHJvd3MgaW1tZWRpYXRlbHkgcHJlY2VkaW5nIHBhaXJlZCByb3dzIChub3QgbmVjZXNzYXJpbHkgdW5pcXVlKVxuXHRcdGZvciAoaSA9IG4ubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuXHRcdFx0aWYgKFxuXHRcdFx0XHRuW2ldLnBhaXJlZCAmJlxuXHRcdFx0XHQhbltpIC0gMV0ucGFpcmVkICYmXG5cdFx0XHRcdG5baV0ucm93ID4gMCAmJlxuXHRcdFx0XHQhb1tuW2ldLnJvdyAtIDFdLnBhaXJlZCAmJlxuXHRcdFx0XHRuW2kgLSAxXSA9PT0gb1tuW2ldLnJvdyAtIDFdXG5cdFx0XHQpIHtcblx0XHRcdFx0bltpIC0gMV0gPSB7XG5cdFx0XHRcdFx0dGV4dDogbltpIC0gMV0sXG5cdFx0XHRcdFx0cm93OiBuW2ldLnJvdyAtIDEsXG5cdFx0XHRcdFx0cGFpcmVkOiB0cnVlLFxuXHRcdFx0XHR9O1xuXHRcdFx0XHRvW25baV0ucm93IC0gMV0gPSB7XG5cdFx0XHRcdFx0dGV4dDogb1tuW2ldLnJvdyAtIDFdLFxuXHRcdFx0XHRcdHJvdzogaSAtIDEsXG5cdFx0XHRcdFx0cGFpcmVkOiB0cnVlLFxuXHRcdFx0XHR9O1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4ge1xuXHRcdFx0byxcblx0XHRcdG4sXG5cdFx0fTtcblx0fTtcblx0Ly8gRU5ERklMRTogZGlmZi5qc1xuXHQvLyBTVEFSVEZJTEU6IGluaXQuanNcblx0Y29uc3Qgc2V0U2l0ZUluZm8gPSAoKSA9PiB7XG5cdFx0aWYgKHdpbmRvdy5wb3B1cExvY2FsRGVidWcpIHtcblx0XHRcdHBnLndpa2kuaG9zdG5hbWUgPSAnZnVycnl3aWtpLm9yZy5jbic7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHBnLndpa2kuaG9zdG5hbWUgPSBsb2NhdGlvbi5ob3N0bmFtZTsgLy8gdXNlIGluIHByZWZlcmVuY2UgdG8gbG9jYXRpb24uaG9zdG5hbWUgZm9yIGZsZXhpYmlsaXR5ICg/KVxuXHRcdH1cblx0XHRwZy53aWtpLndpa2ltZWRpYSA9XG5cdFx0XHQvKHdpa2koW21wXWVkaWF8c291cmNlfGJvb2tzfG5ld3N8cXVvdGV8dmVyc2l0eXxzcGVjaWVzfHZveWFnZXxkYXRhKXxtZXRhd2lraXx3aWt0aW9uYXJ5fG1lZGlhd2lraSlcXC5vcmcvLnRlc3QoXG5cdFx0XHRcdHBnLndpa2kuaG9zdG5hbWVcblx0XHRcdCk7XG5cdFx0cGcud2lraS53aWtpYSA9IC9cXC53aWtpYVxcLmNvbSQvaS50ZXN0KHBnLndpa2kuaG9zdG5hbWUpO1xuXHRcdHBnLndpa2kuaXNMb2NhbCA9IHBnLndpa2kuaG9zdG5hbWUuc3RhcnRzV2l0aCgnbG9jYWxob3N0Jyk7XG5cdFx0cGcud2lraS5jb21tb25zID1cblx0XHRcdHBnLndpa2kud2lraW1lZGlhICYmIHBnLndpa2kuaG9zdG5hbWUgIT09ICdjb21tb25zLndpa2ltZWRpYS5vcmcnID8gJ2NvbW1vbnMud2lraW1lZGlhLm9yZycgOiBudWxsO1xuXHRcdHBnLndpa2kubGFuZyA9IG13LmNvbmZpZy5nZXQoJ3dnQ29udGVudExhbmd1YWdlJyk7XG5cdFx0Y29uc3QgcG9ydCA9IGxvY2F0aW9uLnBvcnQgPyBgOiR7bG9jYXRpb24ucG9ydH1gIDogJyc7XG5cdFx0cGcud2lraS5zaXRlYmFzZSA9IHBnLndpa2kuaG9zdG5hbWUgKyBwb3J0O1xuXHR9O1xuXHRjb25zdCBzZXRVc2VySW5mbyA9ICgpID0+IHtcblx0XHRjb25zdCBwYXJhbXMgPSB7XG5cdFx0XHRhY3Rpb246ICdxdWVyeScsXG5cdFx0XHRsaXN0OiAndXNlcnMnLFxuXHRcdFx0dXN1c2VyczogbXcuY29uZmlnLmdldCgnd2dVc2VyTmFtZScpLFxuXHRcdFx0dXNwcm9wOiAncmlnaHRzJyxcblx0XHR9O1xuXHRcdHBnLnVzZXIuY2FuUmV2aWV3ID0gZmFsc2U7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwUmV2aWV3JykpIHtcblx0XHRcdGdldE13QXBpKClcblx0XHRcdFx0LmdldChwYXJhbXMpXG5cdFx0XHRcdC5kb25lKChkYXRhKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgW3tyaWdodHN9XSA9IGRhdGEucXVlcnkudXNlcnM7XG5cdFx0XHRcdFx0cGcudXNlci5jYW5SZXZpZXcgPSByaWdodHMuaW5jbHVkZXMoJ3JldmlldycpOyAvLyBUT0RPOiBTaG91bGQgaXQgYmUgYSBnZXRWYWx1ZU9mKCdSZXZpZXdSaWdodCcpID9cblx0XHRcdFx0fSk7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBmZXRjaFNwZWNpYWxQYWdlTmFtZXMgPSAoKSA9PiB7XG5cdFx0Y29uc3QgcGFyYW1zID0ge1xuXHRcdFx0YWN0aW9uOiAncXVlcnknLFxuXHRcdFx0Zm9ybWF0OiAnanNvbicsXG5cdFx0XHRmb3JtYXR2ZXJzaW9uOiAnMicsXG5cdFx0XHRtZXRhOiAnc2l0ZWluZm8nLFxuXHRcdFx0c2lwcm9wOiAnc3BlY2lhbHBhZ2VhbGlhc2VzJyxcblx0XHRcdHVzZWxhbmc6ICdjb250ZW50Jyxcblx0XHRcdC8vIGNhY2hlIGZvciBhbiBob3VyXG5cdFx0XHRzbWF4YWdlOiAzNjAwLFxuXHRcdFx0bWF4YWdlOiAzNjAwLFxuXHRcdH07XG5cdFx0cmV0dXJuIGdldE13QXBpKClcblx0XHRcdC5nZXQocGFyYW1zKVxuXHRcdFx0LnRoZW4oKGRhdGEpID0+IHtcblx0XHRcdFx0cGcud2lraS5zcGVjaWFscGFnZWFsaWFzZXMgPSBkYXRhLnF1ZXJ5LnNwZWNpYWxwYWdlYWxpYXNlcztcblx0XHRcdH0pO1xuXHR9O1xuXHRjb25zdCBzZXRUaXRsZUJhc2UgPSAoKSA9PiB7XG5cdFx0Y29uc3QgcHJvdG9jb2wgPSB3aW5kb3cucG9wdXBMb2NhbERlYnVnID8gJ2h0dHA6JyA6IGxvY2F0aW9uLnByb3RvY29sO1xuXHRcdHBnLndpa2kuYXJ0aWNsZVBhdGggPSBtdy5jb25maWcuZ2V0KCd3Z0FydGljbGVQYXRoJykucmVwbGFjZSgvXFwvXFwkMS8sICcnKTsgLy8gYXMgaW4gaHR0cDovL3NvbWUudGhpbmcuY29tL3dpa2kvQXJ0aWNsZVxuXHRcdHBnLndpa2kuYm90SW50ZXJmYWNlUGF0aCA9IG13LmNvbmZpZy5nZXQoJ3dnU2NyaXB0Jyk7XG5cdFx0cGcud2lraS5BUElQYXRoID0gYCR7bXcuY29uZmlnLmdldCgnd2dTY3JpcHRQYXRoJyl9L2FwaS5waHBgO1xuXHRcdC8vIGRlZmF1bHQgbWVkaWF3aWtpIHNldHRpbmcgaXMgcGF0aHMgbGlrZSBodHRwOi8vc29tZS50aGluZy5jb20vYXJ0aWNsZVBhdGgvaW5kZXgucGhwP3RpdGxlPWZvb1xuXHRcdGNvbnN0IHRpdGxldGFpbCA9IGAke3BnLndpa2kuYm90SW50ZXJmYWNlUGF0aH0/dGl0bGU9YDtcblx0XHQvLyBsZXQgdGl0bGV0YWlsMiA9IGpvaW5QYXRoKFtwZy53aWtpLmJvdEludGVyZmFjZVBhdGgsICd3aWtpLnBodG1sP3RpdGxlPSddKTtcblx0XHQvLyBvdGhlciBzaXRlcyBtYXkgbmVlZCB0byBhZGQgY29kZSBoZXJlIHRvIHNldCB0aXRsZXRhaWwgZGVwZW5kaW5nIG9uIGhvdyB0aGVpciB1cmxzIHdvcmtcblx0XHRwZy53aWtpLnRpdGxlYmFzZSA9IGAke3Byb3RvY29sfS8vJHtwZy53aWtpLnNpdGViYXNlfSR7dGl0bGV0YWlsfWA7XG5cdFx0Ly8gcGcud2lraS50aXRsZWJhc2UyICA9IHByb3RvY29sICsgJy8vJyArIGpvaW5QYXRoKFtwZy53aWtpLnNpdGViYXNlLCB0aXRsZXRhaWwyXSk7XG5cdFx0cGcud2lraS53aWtpYmFzZSA9IGAke3Byb3RvY29sfS8vJHtwZy53aWtpLnNpdGViYXNlfSR7cGcud2lraS5ib3RJbnRlcmZhY2VQYXRofWA7XG5cdFx0cGcud2lraS5hcGl3aWtpYmFzZSA9IGAke3Byb3RvY29sfS8vJHtwZy53aWtpLnNpdGViYXNlfSR7cGcud2lraS5BUElQYXRofWA7XG5cdFx0cGcud2lraS5hcnRpY2xlYmFzZSA9IGAke3Byb3RvY29sfS8vJHtwZy53aWtpLnNpdGViYXNlfSR7cGcud2lraS5hcnRpY2xlUGF0aH1gO1xuXHRcdHBnLndpa2kuY29tbW9uc2Jhc2UgPSBgJHtwcm90b2NvbH0vLyR7cGcud2lraS5jb21tb25zfSR7cGcud2lraS5ib3RJbnRlcmZhY2VQYXRofWA7XG5cdFx0cGcud2lraS5hcGljb21tb25zYmFzZSA9IGAke3Byb3RvY29sfS8vJHtwZy53aWtpLmNvbW1vbnN9JHtwZy53aWtpLkFQSVBhdGh9YDtcblx0XHRwZy5yZS5iYXNlbmFtZXMgPSBuZXcgUmVnRXhwKGBeKCR7bWFwKGxpdGVyYWxpemVSZWdleCwgW3BnLndpa2kudGl0bGViYXNlLCBwZy53aWtpLmFydGljbGViYXNlXSkuam9pbignfCcpfSlgKTtcblx0fTtcblx0Ly8gR2xvYmFsIHJlZ2V4cHNcblx0Y29uc3Qgc2V0TWFpblJlZ2V4ID0gKCkgPT4ge1xuXHRcdGNvbnN0IHJlU3RhcnQgPSAnW146XSo6Ly8nO1xuXHRcdGxldCBwcmVUaXRsZXMgPSBgJHtsaXRlcmFsaXplUmVnZXgobXcuY29uZmlnLmdldCgnd2dTY3JpcHRQYXRoJykpfS8oPzppbmRleFsuXXBocHx3aWtpWy5dcGh0bWwpWz9ddGl0bGU9YDtcblx0XHRwcmVUaXRsZXMgKz0gYHwke2xpdGVyYWxpemVSZWdleChgJHtwZy53aWtpLmFydGljbGVQYXRofS9gKX1gO1xuXHRcdGNvbnN0IHJlRW5kID0gYCgke3ByZVRpdGxlc30pKFteJj8jXSopW14jXSooPzojKC4rKSk/YDtcblx0XHRwZy5yZS5tYWluID0gbmV3IFJlZ0V4cChyZVN0YXJ0ICsgbGl0ZXJhbGl6ZVJlZ2V4KHBnLndpa2kuc2l0ZWJhc2UpICsgcmVFbmQpO1xuXHR9O1xuXHRjb25zdCBidWlsZFNwZWNpYWxQYWdlR3JvdXAgPSAoc3BlY2lhbFBhZ2VPYmopID0+IHtcblx0XHRjb25zdCB2YXJpYW50cyA9IFtdO1xuXHRcdHZhcmlhbnRzLnB1c2goXG5cdFx0XHRtdy51dGlsLmVzY2FwZVJlZ0V4cChzcGVjaWFsUGFnZU9iai5yZWFsbmFtZSksXG5cdFx0XHRtdy51dGlsLmVzY2FwZVJlZ0V4cChlbmNvZGVVUkkoc3BlY2lhbFBhZ2VPYmoucmVhbG5hbWUpKVxuXHRcdCk7XG5cdFx0Zm9yIChjb25zdCBhbGlhcyBvZiBzcGVjaWFsUGFnZU9iai5hbGlhc2VzKSB7XG5cdFx0XHR2YXJpYW50cy5wdXNoKG13LnV0aWwuZXNjYXBlUmVnRXhwKGFsaWFzKSwgbXcudXRpbC5lc2NhcGVSZWdFeHAoZW5jb2RlVVJJKGFsaWFzKSkpO1xuXHRcdH1cblx0XHRyZXR1cm4gdmFyaWFudHMuam9pbignfCcpO1xuXHR9O1xuXHRjb25zdCBzZXRSZWdleHBzID0gKCkgPT4ge1xuXHRcdHNldE1haW5SZWdleCgpO1xuXHRcdGNvbnN0IHNwID0gbnNSZShwZy5uc1NwZWNpYWxJZCk7XG5cdFx0cGcucmUudXJsTm9Qb3B1cCA9IG5ldyBSZWdFeHAoYCgodGl0bGU9fC8pJHtzcH0oPzolM0F8Oil8c2VjdGlvbj1bMC05XXxeIyQpYCk7XG5cdFx0Zm9yIChjb25zdCBzcGVjaWFscGFnZSBvZiBwZy53aWtpLnNwZWNpYWxwYWdlYWxpYXNlcykge1xuXHRcdFx0c3dpdGNoIChzcGVjaWFscGFnZS5yZWFsbmFtZSkge1xuXHRcdFx0XHRjYXNlICdDb250cmlidXRpb25zJzpcblx0XHRcdFx0XHRwZy5yZS5jb250cmlicyA9IG5ldyBSZWdFeHAoXG5cdFx0XHRcdFx0XHRgKHRpdGxlPXwvKSR7c3B9KD86JTNBfDopKD86JHtidWlsZFNwZWNpYWxQYWdlR3JvdXAoc3BlY2lhbHBhZ2UpfSlgICtcblx0XHRcdFx0XHRcdFx0YCgmdGFyZ2V0PXwvfC8ke25zUmUocGcubnNVc2VySWQpfTopKC4qKWAsXG5cdFx0XHRcdFx0XHQnaSdcblx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdEaWZmJzpcblx0XHRcdFx0XHRwZy5yZS5zcGVjaWFsZGlmZiA9IG5ldyBSZWdFeHAoXG5cdFx0XHRcdFx0XHRgLyR7c3B9KD86JTNBfDopKD86JHtidWlsZFNwZWNpYWxQYWdlR3JvdXAoc3BlY2lhbHBhZ2UpfSkvKFtePyNdKilgLFxuXHRcdFx0XHRcdFx0J2knXG5cdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnRW1haWx1c2VyJzpcblx0XHRcdFx0XHRwZy5yZS5lbWFpbCA9IG5ldyBSZWdFeHAoXG5cdFx0XHRcdFx0XHRgKHRpdGxlPXwvKSR7c3B9KD86JTNBfDopKD86JHtidWlsZFNwZWNpYWxQYWdlR3JvdXAoc3BlY2lhbHBhZ2UpfSlgICtcblx0XHRcdFx0XHRcdFx0YCgmdGFyZ2V0PXwvfC8oPzoke25zUmUocGcubnNVc2VySWQpfTopPykoLiopYCxcblx0XHRcdFx0XHRcdCdpJ1xuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ1doYXRsaW5rc2hlcmUnOlxuXHRcdFx0XHRcdHBnLnJlLmJhY2tsaW5rcyA9IG5ldyBSZWdFeHAoXG5cdFx0XHRcdFx0XHRgKHRpdGxlPXwvKSR7c3B9KD86JTNBfDopKD86JHtidWlsZFNwZWNpYWxQYWdlR3JvdXAoc3BlY2lhbHBhZ2UpfSkoJnRhcmdldD18LykoW14mXSopYCxcblx0XHRcdFx0XHRcdCdpJ1xuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNvbnN0IGltID0gbnNSZUltYWdlKCk7XG5cdFx0Ly8gbm90ZTogdHJpZXMgdG8gZ2V0IGltYWdlcyBpbiBpbmZvYm94IHRlbXBsYXRlcyB0b28sIGUuZy4gbW92aWUgcGFnZXMsIGFsYnVtIHBhZ2VzIGV0Y1xuXHRcdC8vXHRcdFx0XHRcdCAgKF58XFxbXFxbKWltYWdlOiAqKFtefFxcXV0qW158XFxdIF0pICpcblx0XHQvL1x0XHRcdFx0XHQgIChefFxcW1xcWylpbWFnZTogKihbXnxcXF1dKltefFxcXSBdKShbXjAtOVxcXV0qKFswLTldKykgKnB4KT9cblx0XHQvL1x0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHQkNCA9IDEyMCBhcyBpbiAxMjBweFxuXHRcdHBnLnJlLmltYWdlID0gbmV3IFJlZ0V4cChcblx0XHRcdGAoXnxcXFxcW1xcXFxbKSR7aW19OiAqKFtefFxcXFxdXSpbXnxcXFxcXSBdKSR7U3RyaW5nLnJhd2AoW14wLTlcXF1dKihbMC05XSspICpweCk/fCg/OlxcbiAqW3xdP3xbfF0pICpgfSgke2dldFZhbHVlT2YoJ3BvcHVwSW1hZ2VWYXJzUmVnZXhwJyl9KWAgK1xuXHRcdFx0XHRgICo9ICooPzpcXFxcW1xcXFxbICopPyg/OiR7aW19Oik/JHtTdHJpbmcucmF3YChbXnxdKj8pKD86XFxdXFxdKT8gKlt8XT8gKlxcbmB9YCxcblx0XHRcdCdpbWcnXG5cdFx0KTtcblx0XHRwZy5yZS5pbWFnZUJyYWNrZXRDb3VudCA9IDY7XG5cdFx0cGcucmUuY2F0ZWdvcnkgPSBuZXcgUmVnRXhwKGBcXFxcW1xcXFxbJHtuc1JlKHBnLm5zQ2F0ZWdvcnlJZCl9OiAqKFtefFxcXFxdXSpbXnxcXFxcXSBdKSAqYCwgJ2knKTtcblx0XHRwZy5yZS5jYXRlZ29yeUJyYWNrZXRDb3VudCA9IDE7XG5cdFx0Ly8gSVB2NiB8IElQdjRcblx0XHRwZy5yZS5pcFVzZXIgPVxuXHRcdFx0L14oPzo6KD86OnwoPzo6W1xcZEEtRmEtZl17MSw0fSl7MSw3fSl8W1xcZEEtRmEtZl17MSw0fSg/OjpbXFxkQS1GYS1mXXsxLDR9KXswLDZ9Ojp8W1xcZEEtRmEtZl17MSw0fSg/OjpbXFxkQS1GYS1mXXsxLDR9KXs3fSl8KCgoMjVbMC01XXwyWzAtNF1cXGR8MVxcZFxcZHxbMS05XVxcZHxcXGQpXFwuKXszfSgyNVswLTVdfDJbMC00XVxcZHwxXFxkXFxkfFsxLTldXFxkfFxcZCkpJC87XG5cdFx0cGcucmUuc3R1YiA9IG5ldyBSZWdFeHAoZ2V0VmFsdWVPZigncG9wdXBTdHViUmVnZXhwJyksICdpbScpO1xuXHRcdHBnLnJlLmRpc2FtYmlnID0gbmV3IFJlZ0V4cChnZXRWYWx1ZU9mKCdwb3B1cERhYlJlZ2V4cCcpLCAnaW0nKTtcblx0XHQvLyBGSVhNRSByZXBsYWNlIHdpdGggZ2VuZXJhbCBwYXJhbWV0ZXIgcGFyc2luZyBmdW5jdGlvbiwgdGhpcyBpcyBkYWZ0XG5cdFx0cGcucmUub2xkaWQgPSAvWyY/XW9sZGlkPShbXiZdKikvO1xuXHRcdHBnLnJlLmRpZmYgPSAvWyY/XWRpZmY9KFteJl0qKS87XG5cdH07XG5cdC8vIG1pc2NlbGxhbnlcblx0Y29uc3Qgc2V0dXBDYWNoZSA9ICgpID0+IHtcblx0XHQvLyBwYWdlIGNhY2hpbmdcblx0XHRwZy5jYWNoZS5wYWdlcyA9IFtdO1xuXHR9O1xuXHRjb25zdCBzZXRNaXNjID0gKCkgPT4ge1xuXHRcdHBnLmN1cnJlbnQubGluayA9IG51bGw7XG5cdFx0cGcuY3VycmVudC5saW5rcyA9IFtdO1xuXHRcdHBnLmN1cnJlbnQubGlua3NIYXNoID0ge307XG5cdFx0c2V0dXBDYWNoZSgpO1xuXHRcdHBnLnRpbWVyLmNoZWNrUG9wdXBQb3NpdGlvbiA9IG51bGw7XG5cdFx0cGcuY291bnRlci5sb29wID0gMDtcblx0XHQvLyBpZHMgY2hhbmdlIHdpdGggZWFjaCBwb3B1cDogcG9wdXBJbWFnZTAsIHBvcHVwSW1hZ2UxIGV0Y1xuXHRcdHBnLmlkTnVtYmVyID0gMDtcblx0XHQvLyBmb3IgbXlEZWNvZGVVUklcblx0XHRwZy5taXNjLmRlY29kZUV4dHJhcyA9IFtcblx0XHRcdHtmcm9tOiAnJTJDJywgdG86ICcsJ30sXG5cdFx0XHR7ZnJvbTogJ18nLCB0bzogJyAnfSxcblx0XHRcdHtmcm9tOiAnJTI0JywgdG86ICckJ30sXG5cdFx0XHR7ZnJvbTogJyUyNicsIHRvOiAnJid9LCAvLyBubyAsXG5cdFx0XTtcblx0fTtcblx0Y29uc3QgZ2V0TXdBcGkgPSAoKSA9PiB7XG5cdFx0aWYgKCFwZy5hcGkuY2xpZW50KSB7XG5cdFx0XHRwZy5hcGkudXNlckFnZW50ID0gJ05hdmlnYXRpb24gcG9wdXBzLzEuMCc7XG5cdFx0XHRwZy5hcGkuY2xpZW50ID0gYXBpO1xuXHRcdH1cblx0XHRyZXR1cm4gcGcuYXBpLmNsaWVudDtcblx0fTtcblx0Ly8gV2UgbmVlZCBhIGNhbGxiYWNrIHNpbmNlIHRoaXMgbWlnaHQgZW5kIHVwIGFzeW5jaHJvbm91cyBiZWNhdXNlIG9mXG5cdC8vIHRoZSBtdy5sb2FkZXIudXNpbmcoKSBjYWxsLlxuXHRjb25zdCBzZXR1cFBvcHVwcyA9IGZ1bmN0aW9uIHNldHVwUG9wdXBzKGNhbGxiYWNrKSB7XG5cdFx0aWYgKHNldHVwUG9wdXBzLmNvbXBsZXRlZCkge1xuXHRcdFx0aWYgKHR5cGVvZiBjYWxsYmFjayA9PT0gJ2Z1bmN0aW9uJykge1xuXHRcdFx0XHRjYWxsYmFjaygpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHQvLyBUaGVzZSBkZXBlbmRlbmNpZXMgc2hvdWxkIGFsc2UgYmUgZW5mb3JjZWQgZnJvbSB0aGUgZ2FkZ2V0LFxuXHRcdC8vIGJ1dCBub3QgZXZlcnlvbmUgbG9hZHMgdGhpcyBhcyBhIGdhZGdldCwgc28gZG91YmxlIGNoZWNrXG5cdFx0ZmV0Y2hTcGVjaWFsUGFnZU5hbWVzKCkudGhlbigoKSA9PiB7XG5cdFx0XHQvLyBOQiB0cmFuc2xhdGFibGUgc3RyaW5ncyBzaG91bGQgYmUgc2V0IHVwIGZpcnN0IChzdHJpbmdzLmpzKVxuXHRcdFx0Ly8gYmFzaWNzXG5cdFx0XHRzZXR1cERlYnVnZ2luZygpO1xuXHRcdFx0c2V0U2l0ZUluZm8oKTtcblx0XHRcdHNldFRpdGxlQmFzZSgpO1xuXHRcdFx0c2V0T3B0aW9ucygpOyAvLyBzZWUgb3B0aW9ucy5qc1xuXHRcdFx0c2V0VXNlckluZm8oKTtcblx0XHRcdC8vIG5hbWVzcGFjZXMgZXRjXG5cdFx0XHRzZXROYW1lc3BhY2VzKCk7XG5cdFx0XHRzZXRJbnRlcndpa2koKTtcblx0XHRcdC8vIHJlZ2V4cHNcblx0XHRcdHNldFJlZ2V4cHMoKTtcblx0XHRcdHNldFJlZGlycygpO1xuXHRcdFx0Ly8gb3RoZXIgc3R1ZmZcblx0XHRcdHNldE1pc2MoKTtcblx0XHRcdHNldHVwTGl2ZVByZXZpZXcoKTtcblx0XHRcdC8vIG1haW4gZGVhbCBoZXJlXG5cdFx0XHRzZXR1cFRvb2x0aXBzKCk7XG5cdFx0XHRsb2coJ0luIHNldHVwUG9wdXBzKCksIGp1c3QgY2FsbGVkIHNldHVwVG9vbHRpcHMoKScpO1xuXHRcdFx0TmF2cG9wdXAudHJhY2tlci5lbmFibGUoKTtcblx0XHRcdHNldHVwUG9wdXBzLmNvbXBsZXRlZCA9IHRydWU7XG5cdFx0XHRpZiAodHlwZW9mIGNhbGxiYWNrID09PSAnZnVuY3Rpb24nKSB7XG5cdFx0XHRcdGNhbGxiYWNrKCk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH07XG5cdC8vIEVOREZJTEU6IGluaXQuanNcblx0Ly8gU1RBUlRGSUxFOiBuYXZsaW5rcy5qc1xuXHQvLyBuYXZsaW5rcy4uLiBsZXQgdGhlIGZ1biBiZWdpblxuXHQvL1xuXHRjb25zdCBkZWZhdWx0TmF2bGlua1NwZWMgPSAoKSA9PiB7XG5cdFx0bGV0IHN0ciA9ICcnO1xuXHRcdHN0ciArPSAnPGI+PDxtYWlubGlua3xzaG9ydGN1dD0gPj48L2I+Jztcblx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBMYXN0RWRpdExpbmsnKSkge1xuXHRcdFx0c3RyICs9ICcqPDxsYXN0RWRpdHxzaG9ydGN1dD0vPj58PDxsYXN0Q29udHJpYj4+fDw8c2luY2VNZT4+aWYob2xkaWQpe3w8PG9sZEVkaXQ+Pnw8PGRpZmZDdXI+Pn0nO1xuXHRcdH1cblx0XHQvLyB1c2VyIGxpbmtzXG5cdFx0Ly8gY29udHJpYnMgLSBsb2cgLSBjb3VudCAtIGVtYWlsIC0gYmxvY2tcblx0XHQvLyBjb3VudCBvbmx5IGlmIGFwcGxpY2FibGU7IGJsb2NrIG9ubHkgaWYgcG9wdXBBZG1pbkxpbmtzXG5cdFx0c3RyICs9ICdpZih1c2VyKXs8YnI+PDxjb250cmlic3xzaG9ydGN1dD1jPj4qPDx1c2VybG9nfHNob3J0Y3V0PUx8bG9nPj4nO1xuXHRcdHN0ciArPSAnaWYoaXB1c2VyKXsqPDxhcmluPj59aWYod2lraW1lZGlhKXsqPDxjb3VudHxzaG9ydGN1dD0jPj59Jztcblx0XHRzdHIgKz0gJ2lmKGlwdXNlcil7fWVsc2V7Kjw8ZW1haWx8c2hvcnRjdXQ9RT4+fWlmKGFkbWluKXsqPDxibG9ja3xzaG9ydGN1dD1iPj58PDxibG9ja2xvZ3xsb2c+Pn19Jztcblx0XHQvLyBlZGl0aW5nIGxpbmtzXG5cdFx0Ly8gdGFsa3BhZ2UgICAtPiBlZGl0fG5ldyAtIGhpc3RvcnkgLSB1bnx3YXRjaCAtIGFydGljbGV8ZWRpdFxuXHRcdC8vIG90aGVyIHBhZ2UgLT4gZWRpdCAtIGhpc3RvcnkgLSB1bnx3YXRjaCAtIHRhbGt8ZWRpdHxuZXdcblx0XHRjb25zdCBlZGl0c3RyID0gJzw8ZWRpdHxzaG9ydGN1dD1lPj4nO1xuXHRcdGNvbnN0IGVkaXRPbGRpZFN0ciA9IGBpZihvbGRpZCl7PDxlZGl0T2xkfHNob3J0Y3V0PWU+Pnw8PHJldmVydHxzaG9ydGN1dD12fHJ2Pj58PDxlZGl0fGN1cj4+fWVsc2V7JHtlZGl0c3RyfX1gO1xuXHRcdGNvbnN0IGhpc3RvcnlzdHIgPSAnPDxoaXN0b3J5fHNob3J0Y3V0PWg+Pnw8PGVkaXRvcnN8c2hvcnRjdXQ9RXw+Pic7XG5cdFx0Y29uc3Qgd2F0Y2hzdHIgPSAnPDx1bndhdGNofHVud2F0Y2hTaG9ydD4+fDw8d2F0Y2h8c2hvcnRjdXQ9d3x3YXRjaFRoaW5neT4+Jztcblx0XHRzdHIgKz1cblx0XHRcdGA8YnI+aWYodGFsayl7JHtlZGl0T2xkaWRTdHJ9fDw8bmV3fHNob3J0Y3V0PSs+PmAgK1xuXHRcdFx0YCoke2hpc3RvcnlzdHJ9KiR7d2F0Y2hzdHJ9KmAgK1xuXHRcdFx0JzxiPjw8YXJ0aWNsZXxzaG9ydGN1dD1hPj48L2I+fDw8ZWRpdEFydGljbGV8ZWRpdD4+JyArXG5cdFx0XHRgfWVsc2V7JHtcblx0XHRcdFx0Ly8gbm90IGEgdGFsayBwYWdlXG5cdFx0XHRcdGVkaXRPbGRpZFN0clxuXHRcdFx0fSoke2hpc3RvcnlzdHJ9KiR7d2F0Y2hzdHJ9KmAgK1xuXHRcdFx0JzxiPjw8dGFsa3xzaG9ydGN1dD10Pj48L2I+fDw8ZWRpdFRhbGt8ZWRpdD4+fDw8bmV3VGFsa3xzaG9ydGN1dD0rfG5ldz4+fSc7XG5cdFx0Ly8gbWlzYyBsaW5rc1xuXHRcdHN0ciArPSAnPGJyPjw8d2hhdExpbmtzSGVyZXxzaG9ydGN1dD1sPj4qPDxyZWxhdGVkQ2hhbmdlc3xzaG9ydGN1dD1yPj4qPDxtb3ZlfHNob3J0Y3V0PW0+Pic7XG5cdFx0Ly8gYWRtaW4gbGlua3Ncblx0XHRzdHIgKz1cblx0XHRcdCdpZihhZG1pbil7PGJyPjw8dW5wcm90ZWN0fHVucHJvdGVjdFNob3J0Pj58PDxwcm90ZWN0fHNob3J0Y3V0PXA+Pnw8PHByb3RlY3Rsb2d8bG9nPj4qJyArXG5cdFx0XHQnPDx1bmRlbGV0ZXx1bmRlbGV0ZVNob3J0Pj58PDxkZWxldGV8c2hvcnRjdXQ9ZD4+fDw8ZGVsZXRlbG9nfGxvZz4+fSc7XG5cdFx0cmV0dXJuIHN0cjtcblx0fTtcblx0Y29uc3QgbmF2TGlua3NIVE1MID0gKGFydGljbGUsIF9oaW50LCBwYXJhbXMpID0+IHtcblx0XHQvLyBvbGRpZCwgcmNpZCkge1xuXHRcdGNvbnN0IHN0ciA9IGA8c3BhbiBjbGFzcz1cInBvcHVwTmF2TGlua3NcIj4ke2RlZmF1bHROYXZsaW5rU3BlYygpfTwvc3Bhbj5gO1xuXHRcdC8vIEJBTVxuXHRcdHJldHVybiBuYXZsaW5rU3RyaW5nVG9IVE1MKHN0ciwgYXJ0aWNsZSwgcGFyYW1zKTtcblx0fTtcblx0Y29uc3QgZXhwYW5kQ29uZGl0aW9uYWxOYXZsaW5rU3RyaW5nID0gZnVuY3Rpb24gZXhwYW5kQ29uZGl0aW9uYWxOYXZsaW5rU3RyaW5nKHMsIGFydGljbGUsIHosIHJlY3Vyc2lvbkNvdW50KSB7XG5cdFx0Y29uc3Qge29sZGlkfSA9IHo7XG5cdFx0Y29uc3Qge3JjaWR9ID0gejtcblx0XHRjb25zdCB7ZGlmZn0gPSB6O1xuXHRcdC8vIG5lc3RlZCBjb25kaXRpb25hbHMgKHVwIHRvIDEwIGRlZXApIGFyZSBvaywgaG9wZWZ1bGx5ISAod29yayBmcm9tIHRoZSBpbnNpZGUgb3V0KVxuXHRcdGlmICh0eXBlb2YgcmVjdXJzaW9uQ291bnQgIT09IHR5cGVvZiAwKSB7XG5cdFx0XHRyZWN1cnNpb25Db3VudCA9IDA7XG5cdFx0fVxuXHRcdC8vICgxXHQgaWZcdFxcXFwoXHQoMlx0MilcdFxcXFwpXHQgIHsoM1x0Myl9ICAoNCAgIGVsc2VcdCAgeyg1XHQgNSl9ICA0KTEpXG5cdFx0Y29uc3QgY29uZGl0aW9uYWxTcGxpdFJlZ2V4ID0gLyg7P1xccyppZlxccypcXChcXHMqKFxcdyopXFxzKlxcKVxccyp7KFtee31dKil9KFxccyplbHNlXFxzKnsoW157fV0qPyl9fCkpL2k7XG5cdFx0Y29uc3Qgc3BsaXR0ZWQgPSBzLnNwbGl0KGNvbmRpdGlvbmFsU3BsaXRSZWdleCk7XG5cdFx0Ly8gJDE6IHdob2xlIGNvbmRpdGlvbmFsXG5cdFx0Ly8gJDI6IHRlc3QgY29uZGl0aW9uXG5cdFx0Ly8gJDM6IHRydWUgZXhwYW5zaW9uXG5cdFx0Ly8gJDQ6IGVsc2UgY2xhdXNlIChwb3NzaWJseSBlbXB0eSlcblx0XHQvLyAkNTogZmFsc2UgZXhwYW5zaW9uIChwb3NzaWJseSBudWxsKVxuXHRcdGNvbnN0IG51bVBhcmVucyA9IDU7XG5cdFx0bGV0IFtyZXRdID0gc3BsaXR0ZWQ7XG5cdFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBzcGxpdHRlZC5sZW5ndGg7IGkgPSBpICsgbnVtUGFyZW5zICsgMSkge1xuXHRcdFx0Y29uc3QgdGVzdFN0cmluZyA9IHNwbGl0dGVkW2kgKyAyIC0gMV07XG5cdFx0XHRjb25zdCB0cnVlU3RyaW5nID0gc3BsaXR0ZWRbaSArIDMgLSAxXTtcblx0XHRcdGxldCBmYWxzZVN0cmluZyA9IHNwbGl0dGVkW2kgKyA1IC0gMV07XG5cdFx0XHRpZiAoZmFsc2VTdHJpbmcgPT09IHVuZGVmaW5lZCB8fCAhZmFsc2VTdHJpbmcpIHtcblx0XHRcdFx0ZmFsc2VTdHJpbmcgPSAnJztcblx0XHRcdH1cblx0XHRcdGxldCB0ZXN0UmVzdWx0O1xuXHRcdFx0c3dpdGNoICh0ZXN0U3RyaW5nKSB7XG5cdFx0XHRcdGNhc2UgJ3VzZXInOlxuXHRcdFx0XHRcdHRlc3RSZXN1bHQgPSAhIWFydGljbGUudXNlck5hbWUoKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAndGFsayc6XG5cdFx0XHRcdFx0dGVzdFJlc3VsdCA9ICFhcnRpY2xlLnRhbGtQYWdlKCk7IC8vIHRhbGtQYWdlIGNvbnZlcnRzIF9hcnRpY2xlc18gdG8gdGFsa1BhZ2VzXG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2FkbWluJzpcblx0XHRcdFx0XHR0ZXN0UmVzdWx0ID0gISFnZXRWYWx1ZU9mKCdwb3B1cEFkbWluTGlua3MnKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnb2xkaWQnOlxuXHRcdFx0XHRcdHRlc3RSZXN1bHQgPSAhIShvbGRpZCAhPT0gdW5kZWZpbmVkICYmIG9sZGlkKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAncmNpZCc6XG5cdFx0XHRcdFx0dGVzdFJlc3VsdCA9ICEhKHJjaWQgIT09IHVuZGVmaW5lZCAmJiByY2lkKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnaXB1c2VyJzpcblx0XHRcdFx0XHR0ZXN0UmVzdWx0ID0gISFhcnRpY2xlLmlzSXBVc2VyKCk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ21haW5zcGFjZV9lbic6XG5cdFx0XHRcdFx0dGVzdFJlc3VsdCA9IGlzSW5NYWluTmFtZXNwYWNlKGFydGljbGUpICYmIHBnLndpa2kuaG9zdG5hbWUgPT09ICdlbi53aWtpcGVkaWEub3JnJztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnd2lraW1lZGlhJzpcblx0XHRcdFx0XHR0ZXN0UmVzdWx0ID0gISFwZy53aWtpLndpa2ltZWRpYTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnZGlmZic6XG5cdFx0XHRcdFx0dGVzdFJlc3VsdCA9ICEhKGRpZmYgIT09IHVuZGVmaW5lZCAmJiBkaWZmKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdH1cblx0XHRcdHN3aXRjaCAodGVzdFJlc3VsdCkge1xuXHRcdFx0XHRjYXNlIG51bGw6XG5cdFx0XHRcdFx0cmV0ICs9IHNwbGl0dGVkW2ldO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIHRydWU6XG5cdFx0XHRcdFx0cmV0ICs9IHRydWVTdHJpbmc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgZmFsc2U6XG5cdFx0XHRcdFx0cmV0ICs9IGZhbHNlU3RyaW5nO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0Ly8gYXBwZW5kIG5vbi1jb25kaXRpb25hbCBzdHJpbmdcblx0XHRcdHJldCArPSBzcGxpdHRlZFtpICsgbnVtUGFyZW5zXTtcblx0XHR9XG5cdFx0aWYgKGNvbmRpdGlvbmFsU3BsaXRSZWdleC50ZXN0KHJldCkgJiYgcmVjdXJzaW9uQ291bnQgPCAxMCkge1xuXHRcdFx0cmV0dXJuIGV4cGFuZENvbmRpdGlvbmFsTmF2bGlua1N0cmluZyhyZXQsIGFydGljbGUsIHosIHJlY3Vyc2lvbkNvdW50ICsgMSk7XG5cdFx0fVxuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IG5hdmxpbmtTdHJpbmdUb0FycmF5ID0gKHMsIGFydGljbGUsIHBhcmFtcykgPT4ge1xuXHRcdHMgPSBleHBhbmRDb25kaXRpb25hbE5hdmxpbmtTdHJpbmcocywgYXJ0aWNsZSwgcGFyYW1zKTtcblx0XHRjb25zdCBzcGxpdHRlZCA9IHMuc3BsaXQoLzw8KC4qPyk+Pi8pO1xuXHRcdGNvbnN0IHJldCA9IFtdO1xuXHRcdGZvciAoY29uc3QgW2ksIGVsZW1lbnRdIG9mIHNwbGl0dGVkLmVudHJpZXMoKSkge1xuXHRcdFx0aWYgKGkgJSAyKSB7XG5cdFx0XHRcdC8vIGkgb2RkLCBzbyBzIGlzIGEgdGFnXG5cdFx0XHRcdGNvbnN0IHQgPSBuZXcgbmF2bGlua1RhZygpO1xuXHRcdFx0XHRjb25zdCBzcyA9IGVsZW1lbnQuc3BsaXQoJ3wnKTtcblx0XHRcdFx0W3QuaWRdID0gc3M7XG5cdFx0XHRcdGZvciAobGV0IGogPSAxOyBqIDwgc3MubGVuZ3RoOyArK2opIHtcblx0XHRcdFx0XHRjb25zdCBzc3MgPSBzc1tqXS5zcGxpdCgnPScpO1xuXHRcdFx0XHRcdGlmIChzc3MubGVuZ3RoID4gMSkge1xuXHRcdFx0XHRcdFx0WywgdFtzc3NbMF1dXSA9IHNzcztcblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0Ly8gbm8gYXNzaWdubWVudCAobm8gXCI9XCIpLCBzbyB0cmVhdCB0aGlzIGFzIGEgdGl0bGUgKG92ZXJ3cml0aW5nIHRoZSBsYXN0IG9uZSlcblx0XHRcdFx0XHRcdHQudGV4dCA9IHBvcHVwU3RyaW5nKHNzc1swXSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHQuYXJ0aWNsZSA9IGFydGljbGU7XG5cdFx0XHRcdGNvbnN0IHtvbGRpZH0gPSBwYXJhbXM7XG5cdFx0XHRcdGNvbnN0IHtyY2lkfSA9IHBhcmFtcztcblx0XHRcdFx0Y29uc3Qge2RpZmZ9ID0gcGFyYW1zO1xuXHRcdFx0XHRpZiAob2xkaWQgIT09IHVuZGVmaW5lZCAmJiBvbGRpZCAhPT0gbnVsbCkge1xuXHRcdFx0XHRcdHQub2xkaWQgPSBvbGRpZDtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAocmNpZCAhPT0gdW5kZWZpbmVkICYmIHJjaWQgIT09IG51bGwpIHtcblx0XHRcdFx0XHR0LnJjaWQgPSByY2lkO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChkaWZmICE9PSB1bmRlZmluZWQgJiYgZGlmZiAhPT0gbnVsbCkge1xuXHRcdFx0XHRcdHQuZGlmZiA9IGRpZmY7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKCF0LnRleHQgJiYgdC5pZCAhPT0gJ21haW5saW5rJykge1xuXHRcdFx0XHRcdHQudGV4dCA9IHBvcHVwU3RyaW5nKHQuaWQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldC5wdXNoKHQpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Ly8gcGxhaW4gSFRNTFxuXHRcdFx0XHRyZXQucHVzaChlbGVtZW50KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIHJldDtcblx0fTtcblx0Y29uc3QgbmF2bGlua1N1YnN0aXR1dGVIVE1MID0gKHMpID0+IHtcblx0XHRyZXR1cm4gc1xuXHRcdFx0LnNwbGl0KCcqJylcblx0XHRcdC5qb2luKGdldFZhbHVlT2YoJ3BvcHVwTmF2TGlua1NlcGFyYXRvcicpKVxuXHRcdFx0LnNwbGl0KCc8bWVudXJvdz4nKVxuXHRcdFx0LmpvaW4oJzxsaSBjbGFzcz1cInBvcHVwX21lbnVfcm93XCI+Jylcblx0XHRcdC5zcGxpdCgnPC9tZW51cm93PicpXG5cdFx0XHQuam9pbignPC9saT4nKVxuXHRcdFx0LnNwbGl0KCc8bWVudT4nKVxuXHRcdFx0LmpvaW4oJzx1bCBjbGFzcz1cInBvcHVwX21lbnVcIj4nKVxuXHRcdFx0LnNwbGl0KCc8L21lbnU+Jylcblx0XHRcdC5qb2luKCc8L3VsPicpO1xuXHR9O1xuXHRjb25zdCBuYXZsaW5rRGVwdGggPSAobWFnaWMsIHMpID0+IHtcblx0XHRyZXR1cm4gcy5zcGxpdChgPCR7bWFnaWN9PmApLmxlbmd0aCAtIHMuc3BsaXQoYDwvJHttYWdpY30+YCkubGVuZ3RoO1xuXHR9O1xuXHQvLyBuYXZsaW5rU3RyaW5nOiAqIGJlY29tZXMgdGhlIHNlcGFyYXRvclxuXHQvL1x0XHRcdFx0PDxmb298YmFyPWJhenxmdWJhcj4+IGJlY29tZXMgYSBmb28tbGluayB3aXRoIGF0dHJpYnV0ZSBiYXI9J2Jheidcblx0Ly9cdFx0XHRcdFx0XHRcdFx0XHQgIGFuZCB2aXNpYmxlIHRleHQgJ2Z1YmFyJ1xuXHQvL1x0XHRcdFx0aWYodGVzdCl7Li4ufSBhbmQgaWYodGVzdCl7Li4ufWVsc2V7Li4ufSB3b3JrIHRvbyAobmVzdGVkIG9rKVxuXHRjb25zdCBuYXZsaW5rU3RyaW5nVG9IVE1MID0gKHMsIGFydGljbGUsIHBhcmFtcykgPT4ge1xuXHRcdC8vIGxpbWl0QWxlcnQobmF2bGlua1N0cmluZ1RvSFRNTCwgNSwgJ25hdmxpbmtTdHJpbmdUb0hUTUxcXG4nICsgYXJ0aWNsZSArICdcXG4nICsgKHR5cGVvZiBhcnRpY2xlKSk7XG5cdFx0Y29uc3QgcCA9IG5hdmxpbmtTdHJpbmdUb0FycmF5KHMsIGFydGljbGUsIHBhcmFtcyk7XG5cdFx0bGV0IGh0bWwgPSAnJztcblx0XHRsZXQgbWVudWRlcHRoID0gMDsgLy8gbmVzdGVkIG1lbnVzIG5vdCBjdXJyZW50bHkgYWxsb3dlZCwgYnV0IGRvZXNuJ3QgZG8gYW55IGhhcm0gdG8gY29kZSBmb3IgaXRcblx0XHRsZXQgbWVudXJvd2RlcHRoID0gMDtcblx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgcCkge1xuXHRcdFx0aWYgKHR5cGVvZiBlbGVtZW50ID09PSB0eXBlb2YgJycpIHtcblx0XHRcdFx0aHRtbCArPSBuYXZsaW5rU3Vic3RpdHV0ZUhUTUwoZWxlbWVudCk7XG5cdFx0XHRcdG1lbnVkZXB0aCArPSBuYXZsaW5rRGVwdGgoJ21lbnUnLCBlbGVtZW50KTtcblx0XHRcdFx0bWVudXJvd2RlcHRoICs9IG5hdmxpbmtEZXB0aCgnbWVudXJvdycsIGVsZW1lbnQpO1xuXHRcdFx0XHQvL1x0XHRcdGlmIChtZW51ZGVwdGggPT09IDApIHtcblx0XHRcdFx0Ly9cdFx0XHRcdHRhZ1R5cGU9J3NwYW4nO1xuXHRcdFx0XHQvL1x0XHRcdH0gZWxzZSBpZiAobWVudXJvd2RlcHRoID09PSAwKSB7XG5cdFx0XHRcdC8vXHRcdFx0XHR0YWdUeXBlPSdsaSc7XG5cdFx0XHRcdC8vXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Ly9cdFx0XHRcdHRhZ1R5cGUgPSBudWxsO1xuXHRcdFx0XHQvL1x0XHRcdH1cblx0XHRcdH0gZWxzZSBpZiAoZWxlbWVudC50eXBlICE9PSB1bmRlZmluZWQgJiYgZWxlbWVudC50eXBlID09PSAnbmF2bGlua1RhZycpIHtcblx0XHRcdFx0aHRtbCArPVxuXHRcdFx0XHRcdG1lbnVkZXB0aCA+IDAgJiYgbWVudXJvd2RlcHRoID09PSAwXG5cdFx0XHRcdFx0XHQ/IGA8bGkgY2xhc3M9XCJwb3B1cF9tZW51X2l0ZW1cIj4ke2VsZW1lbnQuaHRtbCgpfTwvbGk+YFxuXHRcdFx0XHRcdFx0OiBlbGVtZW50Lmh0bWwoKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIGh0bWw7XG5cdH07XG5cdGNsYXNzIG5hdmxpbmtUYWcge1xuXHRcdGNvbnN0cnVjdG9yKCkge1xuXHRcdFx0dGhpcy50eXBlID0gJ25hdmxpbmtUYWcnO1xuXHRcdH1cblx0XHRodG1sKCkge1xuXHRcdFx0dGhpcy5nZXROZXdXaW4oKTtcblx0XHRcdHRoaXMuZ2V0UHJpbnRGdW5jdGlvbigpO1xuXHRcdFx0bGV0IGh0bWwgPSAnJztcblx0XHRcdGxldCBvcGVuaW5nO1xuXHRcdFx0bGV0IGNsb3Npbmc7XG5cdFx0XHRjb25zdCB0YWdUeXBlID0gJ3NwYW4nO1xuXHRcdFx0aWYgKHRhZ1R5cGUpIHtcblx0XHRcdFx0b3BlbmluZyA9IGA8JHt0YWdUeXBlfSBjbGFzcz1cInBvcHVwXyR7dGhpcy5pZH1cIj5gO1xuXHRcdFx0XHRjbG9zaW5nID0gYDwvJHt0YWdUeXBlfT5gO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0b3BlbmluZyA9ICcnO1xuXHRcdFx0XHRjbG9zaW5nID0gJyc7XG5cdFx0XHR9XG5cdFx0XHRpZiAodHlwZW9mIHRoaXMucHJpbnQgPT09ICdmdW5jdGlvbicpIHtcblx0XHRcdFx0aHRtbCA9IHRoaXMucHJpbnQodGhpcyk7XG5cdFx0XHRcdGlmICh0eXBlb2YgaHRtbCAhPT0gdHlwZW9mICcnKSB7XG5cdFx0XHRcdFx0aHRtbCA9ICcnO1xuXHRcdFx0XHR9IGVsc2UgaWYgKHRoaXMuc2hvcnRjdXQgIT09IHVuZGVmaW5lZCkge1xuXHRcdFx0XHRcdGh0bWwgPSBhZGRQb3B1cFNob3J0Y3V0KGh0bWwsIHRoaXMuc2hvcnRjdXQpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRlcnJsb2coYE9oIGRlYXIgLSBpbnZhbGlkIHByaW50IGZ1bmN0aW9uIGZvciBhIG5hdmxpbmtUYWcsIGlkPSR7dGhpcy5pZH1gKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBvcGVuaW5nICsgaHRtbCArIGNsb3Npbmc7XG5cdFx0fVxuXHRcdGdldE5ld1dpbigpIHtcblx0XHRcdGdldFZhbHVlT2YoJ3BvcHVwTGlua3NOZXdXaW5kb3cnKTtcblx0XHRcdGlmIChwZy5vcHRpb24ucG9wdXBMaW5rc05ld1dpbmRvd1t0aGlzLmlkXSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdHRoaXMubmV3V2luID0gbnVsbDtcblx0XHRcdH1cblx0XHRcdHRoaXMubmV3V2luID0gcGcub3B0aW9uLnBvcHVwTGlua3NOZXdXaW5kb3dbdGhpcy5pZF07XG5cdFx0fVxuXHRcdGdldFByaW50RnVuY3Rpb24oKSB7XG5cdFx0XHQvLyB0aGluayBhYm91dCB0aGlzIHNvbWUgbW9yZVxuXHRcdFx0Ly8gdGhpcy5pZCBhbmQgdGhpcy5hcnRpY2xlIHNob3VsZCBhbHJlYWR5IGJlIGRlZmluZWRcblx0XHRcdGlmICh0eXBlb2YgdGhpcy5pZCAhPT0gdHlwZW9mICcnIHx8IHR5cGVvZiB0aGlzLmFydGljbGUgIT09IHR5cGVvZiB7fSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHR0aGlzLm5vUG9wdXAgPSAxO1xuXHRcdFx0c3dpdGNoICh0aGlzLmlkKSB7XG5cdFx0XHRcdGNhc2UgJ2NvbnRyaWJzJzpcblx0XHRcdFx0Y2FzZSAnaGlzdG9yeSc6XG5cdFx0XHRcdGNhc2UgJ3doYXRMaW5rc0hlcmUnOlxuXHRcdFx0XHRjYXNlICd1c2VyUGFnZSc6XG5cdFx0XHRcdGNhc2UgJ3VzZXJUYWxrJzpcblx0XHRcdFx0Y2FzZSAndGFsayc6XG5cdFx0XHRcdGNhc2UgJ2FydGljbGUnOlxuXHRcdFx0XHRjYXNlICdsYXN0RWRpdCc6XG5cdFx0XHRcdFx0dGhpcy5ub1BvcHVwID0gbnVsbDtcblx0XHRcdH1cblx0XHRcdHN3aXRjaCAodGhpcy5pZCkge1xuXHRcdFx0XHRjYXNlICdlbWFpbCc6XG5cdFx0XHRcdGNhc2UgJ2NvbnRyaWJzJzpcblx0XHRcdFx0Y2FzZSAnYmxvY2snOlxuXHRcdFx0XHRjYXNlICd1bmJsb2NrJzpcblx0XHRcdFx0Y2FzZSAndXNlcmxvZyc6XG5cdFx0XHRcdGNhc2UgJ3VzZXJTcGFjZSc6XG5cdFx0XHRcdGNhc2UgJ2RlbGV0ZWRDb250cmlicyc6XG5cdFx0XHRcdFx0dGhpcy5hcnRpY2xlID0gdGhpcy5hcnRpY2xlLnVzZXJOYW1lKCk7XG5cdFx0XHR9XG5cdFx0XHRzd2l0Y2ggKHRoaXMuaWQpIHtcblx0XHRcdFx0Y2FzZSAndXNlclRhbGsnOlxuXHRcdFx0XHRjYXNlICduZXdVc2VyVGFsayc6XG5cdFx0XHRcdGNhc2UgJ2VkaXRVc2VyVGFsayc6XG5cdFx0XHRcdGNhc2UgJ3VzZXJQYWdlJzpcblx0XHRcdFx0Y2FzZSAnYmxvY2tsb2cnOlxuXHRcdFx0XHRcdHRoaXMuYXJ0aWNsZSA9IHRoaXMuYXJ0aWNsZS51c2VyTmFtZSh0cnVlKTtcblx0XHRcdFx0LyogZmFsbHMgdGhyb3VnaCAqL1xuXHRcdFx0XHRjYXNlICdwYWdlbG9nJzpcblx0XHRcdFx0Y2FzZSAnZGVsZXRlbG9nJzpcblx0XHRcdFx0Y2FzZSAncHJvdGVjdGxvZyc6XG5cdFx0XHRcdFx0ZGVsZXRlIHRoaXMub2xkaWQ7XG5cdFx0XHR9XG5cdFx0XHRpZiAodGhpcy5pZCAhPT0gJ21haW5saW5rJykge1xuXHRcdFx0XHQvLyBGSVhNRSBhbmNob3IgaGFuZGxpbmcgc2hvdWxkIGJlIGRvbmUgZGlmZmVyZW50bHkgd2l0aCBUaXRsZSBvYmplY3Rcblx0XHRcdFx0dGhpcy5hcnRpY2xlID0gdGhpcy5hcnRpY2xlLnJlbW92ZUFuY2hvcigpO1xuXHRcdFx0XHQvLyBpZiAodHlwZW9mIHRoaXMudGV4dD09J3VuZGVmaW5lZCcpIHsgdGhpcy50ZXh0PXBvcHVwU3RyaW5nKHRoaXMuaWQpOyB9XG5cdFx0XHR9XG5cdFx0XHRzd2l0Y2ggKHRoaXMuaWQpIHtcblx0XHRcdFx0Y2FzZSAndW5kZWxldGUnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBzcGVjaWFsTGluaztcblx0XHRcdFx0XHR0aGlzLnNwZWNpYWxwYWdlID0gJ1VuZGVsZXRlJztcblx0XHRcdFx0XHR0aGlzLnNlcCA9ICcvJztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnd2hhdExpbmtzSGVyZSc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnV2hhdGxpbmtzaGVyZSc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3JlbGF0ZWRDaGFuZ2VzJzpcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gc3BlY2lhbExpbms7XG5cdFx0XHRcdFx0dGhpcy5zcGVjaWFscGFnZSA9ICdSZWNlbnRjaGFuZ2VzbGlua2VkJztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnbW92ZSc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnTW92ZXBhZ2UnO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdjb250cmlicyc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnQ29udHJpYnV0aW9ucyc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2RlbGV0ZWRDb250cmlicyc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnRGVsZXRlZGNvbnRyaWJ1dGlvbnMnO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdlbWFpbCc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnRW1haWxVc2VyJztcblx0XHRcdFx0XHR0aGlzLnNlcCA9ICcvJztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnYmxvY2snOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBzcGVjaWFsTGluaztcblx0XHRcdFx0XHR0aGlzLnNwZWNpYWxwYWdlID0gJ0Jsb2NraXAnO1xuXHRcdFx0XHRcdHRoaXMuc2VwID0gJyZpcD0nO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICd1bmJsb2NrJzpcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gc3BlY2lhbExpbms7XG5cdFx0XHRcdFx0dGhpcy5zcGVjaWFscGFnZSA9ICdJcGJsb2NrbGlzdCc7XG5cdFx0XHRcdFx0dGhpcy5zZXAgPSAnJmFjdGlvbj11bmJsb2NrJmlwPSc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3VzZXJsb2cnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBzcGVjaWFsTGluaztcblx0XHRcdFx0XHR0aGlzLnNwZWNpYWxwYWdlID0gJ0xvZyc7XG5cdFx0XHRcdFx0dGhpcy5zZXAgPSAnJnVzZXI9Jztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnYmxvY2tsb2cnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBzcGVjaWFsTGluaztcblx0XHRcdFx0XHR0aGlzLnNwZWNpYWxwYWdlID0gJ0xvZyc7XG5cdFx0XHRcdFx0dGhpcy5zZXAgPSAnJnR5cGU9YmxvY2smcGFnZT0nO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdwYWdlbG9nJzpcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gc3BlY2lhbExpbms7XG5cdFx0XHRcdFx0dGhpcy5zcGVjaWFscGFnZSA9ICdMb2cnO1xuXHRcdFx0XHRcdHRoaXMuc2VwID0gJyZwYWdlPSc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3Byb3RlY3Rsb2cnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBzcGVjaWFsTGluaztcblx0XHRcdFx0XHR0aGlzLnNwZWNpYWxwYWdlID0gJ0xvZyc7XG5cdFx0XHRcdFx0dGhpcy5zZXAgPSAnJnR5cGU9cHJvdGVjdCZwYWdlPSc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2RlbGV0ZWxvZyc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnTG9nJztcblx0XHRcdFx0XHR0aGlzLnNlcCA9ICcmdHlwZT1kZWxldGUmcGFnZT0nO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICd1c2VyU3BhY2UnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBzcGVjaWFsTGluaztcblx0XHRcdFx0XHR0aGlzLnNwZWNpYWxwYWdlID0gJ1ByZWZpeEluZGV4Jztcblx0XHRcdFx0XHR0aGlzLnNlcCA9ICcmbmFtZXNwYWNlPTImcHJlZml4PSc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3NlYXJjaCc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnU2VhcmNoJztcblx0XHRcdFx0XHR0aGlzLnNlcCA9ICcmZnVsbHRleHQ9U2VhcmNoJnNlYXJjaD0nO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICd0aGFuayc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHNwZWNpYWxMaW5rO1xuXHRcdFx0XHRcdHRoaXMuc3BlY2lhbHBhZ2UgPSAnVGhhbmtzJztcblx0XHRcdFx0XHR0aGlzLnNlcCA9ICcvJztcblx0XHRcdFx0XHR0aGlzLmFydGljbGUudmFsdWUgPSB0aGlzLmRpZmYgPT09ICdwcmV2JyA/IHRoaXMub2xkaWQgOiB0aGlzLmRpZmY7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3Vud2F0Y2gnOlxuXHRcdFx0XHRjYXNlICd3YXRjaCc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IG1hZ2ljV2F0Y2hMaW5rO1xuXHRcdFx0XHRcdHRoaXMuYWN0aW9uID0gYCR7dGhpcy5pZH0mYXV0b3dhdGNobGlzdD0xJmF1dG9pbXBsPSR7cG9wdXBTdHJpbmcoXG5cdFx0XHRcdFx0XHQnYXV0b2VkaXRfdmVyc2lvbidcblx0XHRcdFx0XHQpfSZhY3Rva2VuPSR7YXV0b0NsaWNrVG9rZW4oKX1gO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdoaXN0b3J5Jzpcblx0XHRcdFx0Y2FzZSAnaGlzdG9yeWZlZWQnOlxuXHRcdFx0XHRjYXNlICd1bnByb3RlY3QnOlxuXHRcdFx0XHRjYXNlICdwcm90ZWN0Jzpcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gd2lraUxpbms7XG5cdFx0XHRcdFx0dGhpcy5hY3Rpb24gPSB0aGlzLmlkO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdkZWxldGUnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB3aWtpTGluaztcblx0XHRcdFx0XHR0aGlzLmFjdGlvbiA9ICdkZWxldGUnO1xuXHRcdFx0XHRcdGlmICh0aGlzLmFydGljbGUubmFtZXNwYWNlSWQoKSA9PT0gcGcubnNJbWFnZUlkKSB7XG5cdFx0XHRcdFx0XHRjb25zdCBpbWcgPSB0aGlzLmFydGljbGUuc3RyaXBOYW1lc3BhY2UoKTtcblx0XHRcdFx0XHRcdHRoaXMuYWN0aW9uICs9IGAmaW1hZ2U9JHtpbWd9YDtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ21hcmtwYXRyb2xsZWQnOlxuXHRcdFx0XHRjYXNlICdlZGl0Jzpcblx0XHRcdFx0XHQvLyBlZGl0T2xkIHNob3VsZCBrZWVwIHRoZSBvbGRpZCwgYnV0IGVkaXQgc2hvdWxkIG5vdC5cblx0XHRcdFx0XHRkZWxldGUgdGhpcy5vbGRpZDtcblx0XHRcdFx0LyogZmFsbHMgdGhyb3VnaCAqL1xuXHRcdFx0XHRjYXNlICd2aWV3Jzpcblx0XHRcdFx0Y2FzZSAncHVyZ2UnOlxuXHRcdFx0XHRjYXNlICdyZW5kZXInOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB3aWtpTGluaztcblx0XHRcdFx0XHR0aGlzLmFjdGlvbiA9IHRoaXMuaWQ7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3Jhdyc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHdpa2lMaW5rO1xuXHRcdFx0XHRcdHRoaXMuYWN0aW9uID0gJ3Jhdyc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ25ldyc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHdpa2lMaW5rO1xuXHRcdFx0XHRcdHRoaXMuYWN0aW9uID0gJ2VkaXQmc2VjdGlvbj1uZXcnO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdtYWlubGluayc6XG5cdFx0XHRcdFx0aWYgKHRoaXMudGV4dCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdFx0XHR0aGlzLnRleHQgPSB0aGlzLmFydGljbGUudG9TdHJpbmcoKS5lbnRpZnkoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwU2ltcGxpZnlNYWluTGluaycpICYmIGlzSW5TdHJpcHBhYmxlTmFtZXNwYWNlKHRoaXMuYXJ0aWNsZSkpIHtcblx0XHRcdFx0XHRcdC8vIG9ubHkgc2hvdyB0aGUgL3N1YnBhZ2UgcGFydCBvZiB0aGUgdGl0bGUgdGV4dFxuXHRcdFx0XHRcdFx0Y29uc3QgcyA9IHRoaXMudGV4dC5zcGxpdCgnLycpO1xuXHRcdFx0XHRcdFx0dGhpcy50ZXh0ID0gcy5hdCgtMSk7XG5cdFx0XHRcdFx0XHRpZiAodGhpcy50ZXh0ID09PSAnJyAmJiBzLmxlbmd0aCA+IDEpIHtcblx0XHRcdFx0XHRcdFx0dGhpcy50ZXh0ID0gcy5hdCgtMik7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB0aXRsZWRXaWtpTGluaztcblx0XHRcdFx0XHRpZiAodGhpcy50aXRsZSA9PT0gdW5kZWZpbmVkICYmIHBnLmN1cnJlbnQubGluayAmJiBwZy5jdXJyZW50LmxpbmsuaHJlZiAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdFx0XHR0aGlzLnRpdGxlID0gc2FmZURlY29kZVVSSShwZy5jdXJyZW50Lmxpbmsub3JpZ2luYWxUaXRsZSA/PyB0aGlzLmFydGljbGUpO1xuXHRcdFx0XHRcdFx0aWYgKHRoaXMub2xkaWQgIT09IHVuZGVmaW5lZCAmJiB0aGlzLm9sZGlkKSB7XG5cdFx0XHRcdFx0XHRcdHRoaXMudGl0bGUgPSB0cHJpbnRmKCdSZXZpc2lvbiAlcyBvZiAlcycsIFt0aGlzLm9sZGlkLCB0aGlzLnRpdGxlXSk7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHRoaXMuYWN0aW9uID0gJ3ZpZXcnO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICd1c2VyUGFnZSc6XG5cdFx0XHRcdGNhc2UgJ2FydGljbGUnOlxuXHRcdFx0XHRjYXNlICdlZGl0QXJ0aWNsZSc6XG5cdFx0XHRcdFx0ZGVsZXRlIHRoaXMub2xkaWQ7XG5cdFx0XHRcdFx0Ly8gbXcubm90aWZ5KGAke3RoaXMuaWR9XFxuJHt0aGlzLmFydGljbGV9XFxuJHt0eXBlb2YgdGhpcy5hcnRpY2xlfWAsIHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnd2Fybid9KTtcblx0XHRcdFx0XHR0aGlzLmFydGljbGUgPSB0aGlzLmFydGljbGUuYXJ0aWNsZUZyb21UYWxrT3JBcnRpY2xlKCk7XG5cdFx0XHRcdFx0Ly8gbXcubm90aWZ5KGAke3RoaXMuaWR9XFxuJHt0aGlzLmFydGljbGV9XFxuJHt0eXBlb2YgdGhpcy5hcnRpY2xlfWAsIHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnd2Fybid9KTtcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gd2lraUxpbms7XG5cdFx0XHRcdFx0dGhpcy5hY3Rpb24gPSB0aGlzLmlkLmluZGV4T2YoJ2VkaXQnKSA9PT0gMCA/ICdlZGl0JyA6ICd2aWV3Jztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAndXNlclRhbGsnOlxuXHRcdFx0XHRjYXNlICd0YWxrJzpcblx0XHRcdFx0XHR0aGlzLmFydGljbGUgPSB0aGlzLmFydGljbGUudGFsa1BhZ2UoKTtcblx0XHRcdFx0XHRkZWxldGUgdGhpcy5vbGRpZDtcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gd2lraUxpbms7XG5cdFx0XHRcdFx0dGhpcy5hY3Rpb24gPSAndmlldyc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2FyaW4nOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBhcmluTGluaztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnY291bnQnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBlZGl0Q291bnRlckxpbms7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2VkaXRvcnMnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSBlZGl0b3JMaXN0TGluaztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnbGFzdEVkaXQnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB0aXRsZWREaWZmTGluaztcblx0XHRcdFx0XHR0aGlzLnRpdGxlID0gcG9wdXBTdHJpbmcoJ1Nob3cgdGhlIGxhc3QgZWRpdCcpO1xuXHRcdFx0XHRcdHRoaXMuZnJvbSA9ICdwcmV2Jztcblx0XHRcdFx0XHR0aGlzLnRvID0gJ2N1cic7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ29sZEVkaXQnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB0aXRsZWREaWZmTGluaztcblx0XHRcdFx0XHR0aGlzLnRpdGxlID0gYCR7cG9wdXBTdHJpbmcoJ1Nob3cgdGhlIGVkaXQgbWFkZSB0byBnZXQgcmV2aXNpb24nKX0gJHt0aGlzLm9sZGlkfWA7XG5cdFx0XHRcdFx0dGhpcy5mcm9tID0gJ3ByZXYnO1xuXHRcdFx0XHRcdHRoaXMudG8gPSB0aGlzLm9sZGlkO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdlZGl0T2xkJzpcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gd2lraUxpbms7XG5cdFx0XHRcdFx0dGhpcy5hY3Rpb24gPSAnZWRpdCc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3VuZG8nOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB3aWtpTGluaztcblx0XHRcdFx0XHR0aGlzLmFjdGlvbiA9ICdlZGl0JnVuZG89Jztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAncmV2ZXJ0Jzpcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gd2lraUxpbms7XG5cdFx0XHRcdFx0dGhpcy5hY3Rpb24gPSAncmV2ZXJ0Jztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnbnVsbEVkaXQnOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB3aWtpTGluaztcblx0XHRcdFx0XHR0aGlzLmFjdGlvbiA9ICdudWxsRWRpdCc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2RpZmZDdXInOlxuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB0aXRsZWREaWZmTGluaztcblx0XHRcdFx0XHR0aGlzLnRpdGxlID0gdHByaW50ZignU2hvdyBjaGFuZ2VzIHNpbmNlIHJldmlzaW9uICVzJywgW3RoaXMub2xkaWRdKTtcblx0XHRcdFx0XHR0aGlzLmZyb20gPSB0aGlzLm9sZGlkO1xuXHRcdFx0XHRcdHRoaXMudG8gPSAnY3VyJztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnZWRpdFVzZXJUYWxrJzpcblx0XHRcdFx0Y2FzZSAnZWRpdFRhbGsnOlxuXHRcdFx0XHRcdGRlbGV0ZSB0aGlzLm9sZGlkO1xuXHRcdFx0XHRcdHRoaXMuYXJ0aWNsZSA9IHRoaXMuYXJ0aWNsZS50YWxrUGFnZSgpO1xuXHRcdFx0XHRcdHRoaXMuYWN0aW9uID0gJ2VkaXQnO1xuXHRcdFx0XHRcdHRoaXMucHJpbnQgPSB3aWtpTGluaztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnbmV3VXNlclRhbGsnOlxuXHRcdFx0XHRjYXNlICduZXdUYWxrJzpcblx0XHRcdFx0XHR0aGlzLmFydGljbGUgPSB0aGlzLmFydGljbGUudGFsa1BhZ2UoKTtcblx0XHRcdFx0XHR0aGlzLmFjdGlvbiA9ICdlZGl0JnNlY3Rpb249bmV3Jztcblx0XHRcdFx0XHR0aGlzLnByaW50ID0gd2lraUxpbms7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2xhc3RDb250cmliJzpcblx0XHRcdFx0Y2FzZSAnc2luY2VNZSc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IG1hZ2ljSGlzdG9yeUxpbms7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ3RvZ2dsZVByZXZpZXdzJzpcblx0XHRcdFx0XHR0aGlzLnRleHQgPSBwb3B1cFN0cmluZyhwZy5vcHRpb24uc2ltcGxlUG9wdXBzID8gJ2VuYWJsZSBwcmV2aWV3cycgOiAnZGlzYWJsZSBwcmV2aWV3cycpO1xuXHRcdFx0XHQvKiBmYWxscyB0aHJvdWdoICovXG5cdFx0XHRcdGNhc2UgJ2Rpc2FibGVQb3B1cHMnOlxuXHRcdFx0XHRjYXNlICdwdXJnZVBvcHVwcyc6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IHBvcHVwTWVudUxpbms7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0dGhpcy5wcmludCA9IGZ1bmN0aW9uICgpIHtcblx0XHRcdFx0XHRcdHJldHVybiBgVW5rbm93biBuYXZsaW5rIHR5cGU6ICR7dGhpcy5pZH1gO1xuXHRcdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdC8vXG5cdC8vICBlbmQgbmF2bGlua3Ncblx0Ly8gRU5ERklMRTogbmF2bGlua3MuanNcblx0Ly8gU1RBUlRGSUxFOiBzaG9ydGN1dGtleXMuanNcblx0Y29uc3QgcG9wdXBIYW5kbGVLZXlwcmVzcyA9IGZ1bmN0aW9uIHBvcHVwSGFuZGxlS2V5cHJlc3MoZXZ0KSB7XG5cdFx0Y29uc3Qga2V5Q29kZSA9IHdpbmRvdy5ldmVudCA/IHdpbmRvdy5ldmVudC5rZXlDb2RlIDogKGV2dC5rZXlDb2RlID8/IGV2dC53aGljaCk7XG5cdFx0aWYgKCFrZXlDb2RlIHx8ICFwZy5jdXJyZW50LmxpbmsgfHwgIXBnLmN1cnJlbnQubGluay5uYXZwb3B1cCkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoa2V5Q29kZSA9PT0gMjcpIHtcblx0XHRcdC8vIGVzY2FwZVxuXHRcdFx0a2lsbFBvcHVwKCk7XG5cdFx0XHRyZXR1cm4gZmFsc2U7IC8vIHN3YWxsb3cga2V5cHJlc3Ncblx0XHR9XG5cdFx0Y29uc3QgbGV0dGVyID0gU3RyaW5nLmZyb21Db2RlUG9pbnQoa2V5Q29kZSk7XG5cdFx0Y29uc3QgbGlua3MgPSBwZy5jdXJyZW50LmxpbmsubmF2cG9wdXAubWFpbkRpdi5xdWVyeVNlbGVjdG9yQWxsKCdBJyk7XG5cdFx0bGV0IHN0YXJ0TGluayA9IDA7XG5cdFx0bGV0IGk7XG5cdFx0bGV0IGo7XG5cdFx0aWYgKHBvcHVwSGFuZGxlS2V5cHJlc3MubGFzdFBvcHVwTGlua1NlbGVjdGVkKSB7XG5cdFx0XHRmb3IgKGkgPSAwOyBpIDwgbGlua3MubGVuZ3RoOyArK2kpIHtcblx0XHRcdFx0aWYgKGxpbmtzW2ldID09PSBwb3B1cEhhbmRsZUtleXByZXNzLmxhc3RQb3B1cExpbmtTZWxlY3RlZCkge1xuXHRcdFx0XHRcdHN0YXJ0TGluayA9IGk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0Zm9yIChqID0gMDsgaiA8IGxpbmtzLmxlbmd0aDsgKytqKSB7XG5cdFx0XHRpID0gKHN0YXJ0TGluayArIGogKyAxKSAlIGxpbmtzLmxlbmd0aDtcblx0XHRcdGlmIChsaW5rc1tpXS5nZXRBdHRyaWJ1dGUoJ3BvcHVwa2V5JykgPT09IGxldHRlcikge1xuXHRcdFx0XHRpZiAoZXZ0ICYmIGV2dC5wcmV2ZW50RGVmYXVsdCkge1xuXHRcdFx0XHRcdGV2dC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGxpbmtzW2ldLmZvY3VzKCk7XG5cdFx0XHRcdHBvcHVwSGFuZGxlS2V5cHJlc3MubGFzdFBvcHVwTGlua1NlbGVjdGVkID0gbGlua3NbaV07XG5cdFx0XHRcdHJldHVybiBmYWxzZTsgLy8gc3dhbGxvdyBrZXlwcmVzc1xuXHRcdFx0fVxuXHRcdH1cblx0XHQvLyBwYXNzIGtleXByZXNzIG9uXG5cdFx0aWYgKGRvY3VtZW50Lm9sZFBvcHVwT25rZXlwcmVzcykge1xuXHRcdFx0cmV0dXJuIGRvY3VtZW50Lm9sZFBvcHVwT25rZXlwcmVzcyhldnQpO1xuXHRcdH1cblx0XHRyZXR1cm4gdHJ1ZTtcblx0fTtcblx0Y29uc3QgYWRkUG9wdXBTaG9ydGN1dHMgPSAoKSA9PiB7XG5cdFx0aWYgKGRvY3VtZW50Lm9ua2V5cHJlc3MgIT09IHBvcHVwSGFuZGxlS2V5cHJlc3MpIHtcblx0XHRcdGRvY3VtZW50Lm9sZFBvcHVwT25rZXlwcmVzcyA9IGRvY3VtZW50Lm9ua2V5cHJlc3M7XG5cdFx0fVxuXHRcdGRvY3VtZW50Lm9ua2V5cHJlc3MgPSBwb3B1cEhhbmRsZUtleXByZXNzO1xuXHR9O1xuXHRjb25zdCBybVBvcHVwU2hvcnRjdXRzID0gKCkgPT4ge1xuXHRcdHBvcHVwSGFuZGxlS2V5cHJlc3MubGFzdFBvcHVwTGlua1NlbGVjdGVkID0gbnVsbDtcblx0XHR0cnkge1xuXHRcdFx0aWYgKGRvY3VtZW50Lm9sZFBvcHVwT25rZXlwcmVzcyAmJiBkb2N1bWVudC5vbGRQb3B1cE9ua2V5cHJlc3MgPT09IHBvcHVwSGFuZGxlS2V5cHJlc3MpIHtcblx0XHRcdFx0Ly8gcGFuaWNcblx0XHRcdFx0ZG9jdW1lbnQub25rZXlwcmVzcyA9IG51bGw7IC8vICgpID0+IHt9O1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRkb2N1bWVudC5vbmtleXByZXNzID0gZG9jdW1lbnQub2xkUG9wdXBPbmtleXByZXNzO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0LyogSUUgZ29lcyBoZXJlICovXG5cdFx0fVxuXHR9O1xuXHRjb25zdCBhZGRMaW5rUHJvcGVydHkgPSAoaHRtbCwgcHJvcGVydHkpID0+IHtcblx0XHQvLyB0YWtlIFwiPGEgaHJlZj0uLi4+Li4uPC9hPiBhbmQgYWRkIGEgcHJvcGVydHlcblx0XHQvLyBub3Qgc29waGlzdGljYXRlZCBhdCBhbGwsIGVhc2lseSBicm9rZW5cblx0XHRjb25zdCBpID0gaHRtbC5pbmRleE9mKCc+Jyk7XG5cdFx0aWYgKGkgPT09IC0xKSB7XG5cdFx0XHRyZXR1cm4gaHRtbDtcblx0XHR9XG5cdFx0cmV0dXJuIGAke2h0bWwuc2xpY2UoMCwgTWF0aC5tYXgoMCwgaSkpfSAke3Byb3BlcnR5fSR7aHRtbC5zbGljZShNYXRoLm1heCgwLCBpKSl9YDtcblx0fTtcblx0Y29uc3QgYWRkUG9wdXBTaG9ydGN1dCA9IChodG1sLCBrZXkpID0+IHtcblx0XHRpZiAoIWdldFZhbHVlT2YoJ3BvcHVwU2hvcnRjdXRLZXlzJykpIHtcblx0XHRcdHJldHVybiBodG1sO1xuXHRcdH1cblx0XHRjb25zdCByZXQgPSBhZGRMaW5rUHJvcGVydHkoaHRtbCwgYHBvcHVwa2V5PVwiJHtrZXl9XCJgKTtcblx0XHRpZiAoa2V5ID09PSAnICcpIHtcblx0XHRcdGtleSA9IHBvcHVwU3RyaW5nKCdzcGFjZWJhcicpO1xuXHRcdH1cblx0XHRyZXR1cm4gcmV0LnJlcGxhY2UoL14oLio/KSh0aXRsZT1cIikoLio/KShcIi4qKSQvaSwgYCQxJDIkMyBbJHtrZXl9XSQ0YCk7XG5cdH07XG5cdC8vIEVOREZJTEU6IHNob3J0Y3V0a2V5cy5qc1xuXHQvLyBTVEFSVEZJTEU6IGRpZmZwcmV2aWV3LmpzXG5cdC8vIGxldHMganVtcCB0aHJvdWdoIGhvb3BzIHRvIGZpbmQgdGhlIHJldiBpZHMgd2UgbmVlZCB0byByZXRyaWV2ZVxuXHRjb25zdCBsb2FkRGlmZiA9IChhcnRpY2xlLCBvbGRpZCwgZGlmZiwgbmF2cG9wKSA9PiB7XG5cdFx0bmF2cG9wLmRpZmZEYXRhID0ge1xuXHRcdFx0b2xkUmV2OiB7fSxcblx0XHRcdG5ld1Jldjoge30sXG5cdFx0fTtcblx0XHRjb25zdCBhcGkgPSBnZXRNd0FwaSgpO1xuXHRcdGNvbnN0IHBhcmFtcyA9IHtcblx0XHRcdGFjdGlvbjogJ2NvbXBhcmUnLFxuXHRcdFx0cHJvcDogWydpZHMnLCAndGl0bGUnXSxcblx0XHRcdHNtYXhhZ2U6IDYwMCxcblx0XHRcdG1heGFnZTogNjAwLFxuXHRcdH07XG5cdFx0aWYgKGFydGljbGUudGl0bGUpIHtcblx0XHRcdHBhcmFtcy5mcm9tdGl0bGUgPSBhcnRpY2xlLnRpdGxlO1xuXHRcdH1cblx0XHRzd2l0Y2ggKGRpZmYpIHtcblx0XHRcdGNhc2UgJ2N1cic6XG5cdFx0XHRcdHN3aXRjaCAob2xkaWQpIHtcblx0XHRcdFx0XHRjYXNlIG51bGw6XG5cdFx0XHRcdFx0Y2FzZSAnJzpcblx0XHRcdFx0XHRjYXNlICdwcmV2Jzpcblx0XHRcdFx0XHRcdC8vIHRoaXMgY2FuIG9ubHkgd29yayBpZiB3ZSBoYXZlIHRoZSB0aXRsZVxuXHRcdFx0XHRcdFx0Ly8gY3VyIC0+IHByZXZcblx0XHRcdFx0XHRcdHBhcmFtcy50b3JlbGF0aXZlID0gJ3ByZXYnO1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0ZGVmYXVsdDpcblx0XHRcdFx0XHRcdHBhcmFtcy5mcm9tcmV2ID0gb2xkaWQ7XG5cdFx0XHRcdFx0XHRwYXJhbXMudG9yZWxhdGl2ZSA9ICdjdXInO1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdH1cblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICdwcmV2Jzpcblx0XHRcdFx0aWYgKG9sZGlkKSB7XG5cdFx0XHRcdFx0cGFyYW1zLmZyb21yZXYgPSBvbGRpZDtcblx0XHRcdFx0fVxuXHRcdFx0XHRwYXJhbXMudG9yZWxhdGl2ZSA9ICdwcmV2Jztcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICduZXh0Jzpcblx0XHRcdFx0cGFyYW1zLmZyb21yZXYgPSBvbGRpZCB8fCAwO1xuXHRcdFx0XHRwYXJhbXMudG9yZWxhdGl2ZSA9ICduZXh0Jztcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRwYXJhbXMuZnJvbXJldiA9IG9sZGlkIHx8IDA7XG5cdFx0XHRcdHBhcmFtcy50b3JldiA9IGRpZmYgfHwgMDtcblx0XHRcdFx0YnJlYWs7XG5cdFx0fVxuXHRcdGFwaS5nZXQocGFyYW1zKS50aGVuKChkYXRhKSA9PiB7XG5cdFx0XHRuYXZwb3AuZGlmZkRhdGEub2xkUmV2LnJldmlkID0gZGF0YS5jb21wYXJlLmZyb21yZXZpZDtcblx0XHRcdG5hdnBvcC5kaWZmRGF0YS5uZXdSZXYucmV2aWQgPSBkYXRhLmNvbXBhcmUudG9yZXZpZDtcblx0XHRcdGFkZFJldmlld0xpbmsobmF2cG9wLCAncG9wdXBNaXNjVG9vbHMnKTtcblx0XHRcdGNvbnN0IGdvID0gKCkgPT4ge1xuXHRcdFx0XHRwZW5kaW5nTmF2cG9wVGFzayhuYXZwb3ApO1xuXHRcdFx0XHRsZXQgdXJsID0gYCR7cGcud2lraS5hcGl3aWtpYmFzZX0/Zm9ybWF0PWpzb24mZm9ybWF0dmVyc2lvbj0yJmFjdGlvbj1xdWVyeSZgO1xuXHRcdFx0XHR1cmwgKz0gYHJldmlkcz0ke25hdnBvcC5kaWZmRGF0YS5vbGRSZXYucmV2aWR9fCR7bmF2cG9wLmRpZmZEYXRhLm5ld1Jldi5yZXZpZH1gO1xuXHRcdFx0XHR1cmwgKz0gJyZwcm9wPXJldmlzaW9ucyZydnByb3A9aWRzfHRpbWVzdGFtcHxjb250ZW50Jztcblx0XHRcdFx0Z2V0UGFnZVdpdGhDYWNoaW5nKHVybCwgZG9uZURpZmYsIG5hdnBvcCk7XG5cdFx0XHRcdHJldHVybiB0cnVlOyAvLyByZW1vdmUgaG9vayBvbmNlIHJ1blxuXHRcdFx0fTtcblx0XHRcdGlmIChuYXZwb3AudmlzaWJsZSB8fCAhZ2V0VmFsdWVPZigncG9wdXBMYXp5RG93bmxvYWRzJykpIHtcblx0XHRcdFx0Z28oKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdG5hdnBvcC5hZGRIb29rKGdvLCAndW5oaWRlJywgJ2JlZm9yZScsICdET1dOTE9BRF9ESUZGUycpO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHR9O1xuXHQvLyBQdXQgYSBcIm1hcmsgcGF0cm9sbGVkXCIgbGluayB0byBhbiBlbGVtZW50IHRhcmdldFxuXHQvLyBUT0RPOiBBbGxvdyBwYXRyb2wgYSByZXZpc2lvbiwgYXMgd2VsbCBhcyBhIGRpZmZcblx0Y29uc3QgYWRkUmV2aWV3TGluayA9IChuYXZwb3AsIHRhcmdldCkgPT4ge1xuXHRcdGlmICghcGcudXNlci5jYW5SZXZpZXcpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Ly8gSWYgJ25ld1JldicgaXMgb2xkZXIgdGhhbiAnb2xkUmV2JyB0aGFuIGl0IGNvdWxkIGJlIGNvbmZ1c2luZywgc28gd2UgZG8gbm90IHNob3cgdGhlIHJldmlldyBsaW5rLlxuXHRcdGlmIChuYXZwb3AuZGlmZkRhdGEubmV3UmV2LnJldmlkIDw9IG5hdnBvcC5kaWZmRGF0YS5vbGRSZXYucmV2aWQpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29uc3QgcGFyYW1zID0ge1xuXHRcdFx0YWN0aW9uOiAncXVlcnknLFxuXHRcdFx0Zm9ybWF0OiAnanNvbicsXG5cdFx0XHRmb3JtYXR2ZXJzaW9uOiAnMicsXG5cdFx0XHRwcm9wOiBbJ2luZm8nLCAnZmxhZ2dlZCddLFxuXHRcdFx0cmV2aWRzOiBuYXZwb3AuZGlmZkRhdGEub2xkUmV2LnJldmlkLFxuXHRcdH07XG5cdFx0Z2V0TXdBcGkoKVxuXHRcdFx0LmdldChwYXJhbXMpXG5cdFx0XHQudGhlbigoZGF0YSkgPT4ge1xuXHRcdFx0XHRjb25zdCBzdGFibGVfcmV2aWQgPSAoZGF0YS5xdWVyeS5wYWdlc1swXS5mbGFnZ2VkICYmIGRhdGEucXVlcnkucGFnZXNbMF0uZmxhZ2dlZC5zdGFibGVfcmV2aWQpIHx8IDA7XG5cdFx0XHRcdC8vIFRoZSBkaWZmIGNhbiBiZSByZXZpZXdlZCBpZiB0aGUgb2xkIHZlcnNpb24gaXMgdGhlIGxhc3QgcmV2aWV3ZWQgdmVyc2lvblxuXHRcdFx0XHQvLyBUT0RPOiBPdGhlciBwb3NzaWJsZSBjb25kaXRpb25zIHRoYXQgd2UgbWF5IHdhbnQgdG8gaW1wbGVtZW50IGluc3RlYWQgb2YgdGhpcyBvbmU6XG5cdFx0XHRcdC8vIC0gb2xkIHZlcnNpb24gaXMgcGF0cm9sbGVkIGFuZCB0aGUgbmV3IHZlcnNpb24gaXMgbm90IHBhdHJvbGxlZFxuXHRcdFx0XHQvLyAtIG9sZCB2ZXJzaW9uIGlzIHBhdHJvbGxlZCBhbmQgdGhlIG5ldyB2ZXJzaW9uIGlzIG1vcmUgcmVjZW50IHRoYW4gdGhlIGxhc3QgcmV2aWV3ZWQgdmVyc2lvblxuXHRcdFx0XHRpZiAoc3RhYmxlX3JldmlkID09PSBuYXZwb3AuZGlmZkRhdGEub2xkUmV2LnJldmlkKSB7XG5cdFx0XHRcdFx0Y29uc3QgYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKTtcblx0XHRcdFx0XHRhLmlubmVySFRNTCA9IHBvcHVwU3RyaW5nKCdtYXJrIHBhdHJvbGxlZCcpO1xuXHRcdFx0XHRcdGEudGl0bGUgPSBwb3B1cFN0cmluZygnbWFya3BhdHJvbGxlZEhpbnQnKTtcblx0XHRcdFx0XHRhLm9uY2xpY2sgPSAoKSA9PiB7XG5cdFx0XHRcdFx0XHRjb25zdCBwYXJhbXMgPSB7XG5cdFx0XHRcdFx0XHRcdGFjdGlvbjogJ3JldmlldycsXG5cdFx0XHRcdFx0XHRcdGNvbW1lbnQ6IHRwcmludGYoJ2RlZmF1bHRwb3B1cFJldmlld2VkU3VtbWFyeScsIFtcblx0XHRcdFx0XHRcdFx0XHRuYXZwb3AuZGlmZkRhdGEub2xkUmV2LnJldmlkLFxuXHRcdFx0XHRcdFx0XHRcdG5hdnBvcC5kaWZmRGF0YS5uZXdSZXYucmV2aWQsXG5cdFx0XHRcdFx0XHRcdF0pLFxuXHRcdFx0XHRcdFx0XHRyZXZpZDogbmF2cG9wLmRpZmZEYXRhLm5ld1Jldi5yZXZpZCxcblx0XHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0XHRnZXRNd0FwaSgpXG5cdFx0XHRcdFx0XHRcdC5wb3N0V2l0aFRva2VuKCdjc3JmJywgcGFyYW1zKVxuXHRcdFx0XHRcdFx0XHQuZG9uZSgoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdFx0YS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuXHRcdFx0XHRcdFx0XHRcdC8vIFRPRE86IFVwZGF0ZSBjdXJyZW50IHBhZ2UgYW5kIG90aGVyIGFscmVhZHkgY29uc3RydWN0ZWQgcG9wdXBzXG5cdFx0XHRcdFx0XHRcdH0pXG5cdFx0XHRcdFx0XHRcdC5mYWlsKCgpID0+IHtcblx0XHRcdFx0XHRcdFx0XHR2b2lkIG13Lm5vdGlmeShwb3B1cFN0cmluZygnQ291bGQgbm90IG1hcmtlZCB0aGlzIGVkaXQgYXMgcGF0cm9sbGVkJyksIHtcblx0XHRcdFx0XHRcdFx0XHRcdHRhZzogJ3BvcHVwcycsXG5cdFx0XHRcdFx0XHRcdFx0XHR0eXBlOiAnZXJyb3InLFxuXHRcdFx0XHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdHNldFBvcHVwSFRNTChhLCB0YXJnZXQsIG5hdnBvcC5pZE51bWJlciwgbnVsbCwgdHJ1ZSk7XG5cdFx0XHRcdH1cblx0XHRcdH0pO1xuXHR9O1xuXHRjb25zdCBkb25lRGlmZiA9IChkb3dubG9hZCkgPT4ge1xuXHRcdGlmICghZG93bmxvYWQub3duZXIgfHwgIWRvd25sb2FkLm93bmVyLmRpZmZEYXRhKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IG5hdnBvcCA9IGRvd25sb2FkLm93bmVyO1xuXHRcdGNvbXBsZXRlZE5hdnBvcFRhc2sobmF2cG9wKTtcblx0XHRsZXQgcGFnZXM7XG5cdFx0bGV0IHJldmlzaW9ucyA9IFtdO1xuXHRcdHRyeSB7XG5cdFx0XHQvLyBQcm9jZXNzIHRoZSBkb3dubG9hZHNcblx0XHRcdCh7cGFnZXN9ID0gZ2V0SnNPYmooZG93bmxvYWQuZGF0YSkucXVlcnkpO1xuXHRcdFx0Zm9yIChjb25zdCBwYWdlIG9mIHBhZ2VzKSB7XG5cdFx0XHRcdHJldmlzaW9ucyA9IFsuLi5yZXZpc2lvbnMsIC4uLnBhZ2UucmV2aXNpb25zXTtcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3QgcmV2aXNpb24gb2YgcmV2aXNpb25zKSB7XG5cdFx0XHRcdGlmIChyZXZpc2lvbi5yZXZpZCA9PT0gbmF2cG9wLmRpZmZEYXRhLm9sZFJldi5yZXZpZCkge1xuXHRcdFx0XHRcdG5hdnBvcC5kaWZmRGF0YS5vbGRSZXYucmV2aXNpb24gPSByZXZpc2lvbjtcblx0XHRcdFx0fSBlbHNlIGlmIChyZXZpc2lvbi5yZXZpZCA9PT0gbmF2cG9wLmRpZmZEYXRhLm5ld1Jldi5yZXZpZCkge1xuXHRcdFx0XHRcdG5hdnBvcC5kaWZmRGF0YS5uZXdSZXYucmV2aXNpb24gPSByZXZpc2lvbjtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0gY2F0Y2gge1xuXHRcdFx0ZXJybG9nKCdDb3VsZCBub3QgZ2V0IGRpZmYnKTtcblx0XHR9XG5cdFx0aW5zZXJ0RGlmZihuYXZwb3ApO1xuXHR9O1xuXHRjb25zdCBybUJvcmluZ0xpbmVzID0gKGEsIGIsIGNvbnRleHQpID0+IHtcblx0XHRpZiAoY29udGV4dCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRjb250ZXh0ID0gMjtcblx0XHR9XG5cdFx0Ly8gdGhpcyBpcyBmYWlybHkgc2xvdy4uLiBpIHRoaW5rIGl0J3MgcXVpY2tlciB0aGFuIGRvaW5nIGEgd29yZC1iYXNlZCBkaWZmIGZyb20gdGhlIG9mZiwgdGhvdWdoXG5cdFx0Y29uc3QgYWEgPSBbXTtcblx0XHRjb25zdCBhYWEgPSBbXTtcblx0XHRjb25zdCBiYiA9IFtdO1xuXHRcdGNvbnN0IGJiYiA9IFtdO1xuXHRcdGxldCBpO1xuXHRcdGxldCBqO1xuXHRcdC8vIGZpcnN0LCBnYXRoZXIgYWxsIGRpc2Nvbm5lY3RlZCBub2RlcyBpbiBhIGFuZCBhbGwgY3Jvc3Npbmcgbm9kZXMgaW4gYSBhbmQgYlxuXHRcdGZvciAoaSA9IDA7IGkgPCBhLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRpZiAoIWFbaV0ucGFpcmVkKSB7XG5cdFx0XHRcdGFhW2ldID0gMTtcblx0XHRcdH0gZWxzZSBpZiAoY291bnRDcm9zc2luZ3MoYiwgYSwgaSwgdHJ1ZSkpIHtcblx0XHRcdFx0YWFbaV0gPSAxO1xuXHRcdFx0XHRiYlthW2ldLnJvd10gPSAxO1xuXHRcdFx0fVxuXHRcdH1cblx0XHQvLyBwaWNrIHVwIHJlbWFpbmluZyBkaXNjb25uZWN0ZWQgbm9kZXMgaW4gYlxuXHRcdGZvciAoaSA9IDA7IGkgPCBiLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRpZiAoYmJbaV0gPT09IDEpIHtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIWJbaV0ucGFpcmVkKSB7XG5cdFx0XHRcdGJiW2ldID0gMTtcblx0XHRcdH1cblx0XHR9XG5cdFx0Ly8gYW5vdGhlciBwYXNzIHRvIGdhdGhlciBjb250ZXh0OiB3ZSB3YW50IHRoZSBuZWlnaGJvdXJzIG9mIGluY2x1ZGVkIG5vZGVzIHdoaWNoIGFyZSBub3Rcblx0XHQvLyB5ZXQgaW5jbHVkZWQgd2UgaGF2ZSB0byBhZGQgaW4gcGFydG5lcnMgb2YgdGhlc2Ugbm9kZXMsIGJ1dCB3ZSBkb24ndCB3YW50IHRvIGFkZCBjb250ZXh0XG5cdFx0Ly8gZm9yICp0aG9zZSogbm9kZXMgaW4gdGhlIG5leHQgcGFzc1xuXHRcdGZvciAoaSA9IDA7IGkgPCBiLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRpZiAoYmJbaV0gPT09IDEpIHtcblx0XHRcdFx0Zm9yIChqID0gTWF0aC5tYXgoMCwgaSAtIGNvbnRleHQpOyBqIDwgTWF0aC5taW4oYi5sZW5ndGgsIGkgKyBjb250ZXh0KTsgKytqKSB7XG5cdFx0XHRcdFx0aWYgKCFiYltqXSkge1xuXHRcdFx0XHRcdFx0YmJbal0gPSAxO1xuXHRcdFx0XHRcdFx0YWFbYltqXS5yb3ddID0gMC41O1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0XHRmb3IgKGkgPSAwOyBpIDwgYS5sZW5ndGg7ICsraSkge1xuXHRcdFx0aWYgKGFhW2ldID09PSAxKSB7XG5cdFx0XHRcdGZvciAoaiA9IE1hdGgubWF4KDAsIGkgLSBjb250ZXh0KTsgaiA8IE1hdGgubWluKGEubGVuZ3RoLCBpICsgY29udGV4dCk7ICsraikge1xuXHRcdFx0XHRcdGlmICghYWFbal0pIHtcblx0XHRcdFx0XHRcdGFhW2pdID0gMTtcblx0XHRcdFx0XHRcdGJiW2Fbal0ucm93XSA9IDAuNTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0Zm9yIChpID0gMDsgaSA8IGJiLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRpZiAoYmJbaV0gPiAwKSB7XG5cdFx0XHRcdC8vIGl0J3MgYSByb3cgd2UgbmVlZFxuXHRcdFx0XHRpZiAoYltpXS5wYWlyZWQpIHtcblx0XHRcdFx0XHRiYmIucHVzaChiW2ldLnRleHQpOyAvLyBqb2luZWQ7IHBhcnRuZXIgc2hvdWxkIGJlIGluIGFhXG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0YmJiLnB1c2goYltpXSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0Zm9yIChpID0gMDsgaSA8IGFhLmxlbmd0aDsgKytpKSB7XG5cdFx0XHRpZiAoYWFbaV0gPiAwKSB7XG5cdFx0XHRcdC8vIGl0J3MgYSByb3cgd2UgbmVlZFxuXHRcdFx0XHRpZiAoYVtpXS5wYWlyZWQpIHtcblx0XHRcdFx0XHRhYWEucHVzaChhW2ldLnRleHQpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdC8vIGpvaW5lZDsgcGFydG5lciBzaG91bGQgYmUgaW4gYWFcblx0XHRcdFx0XHRhYWEucHVzaChhW2ldKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4ge1xuXHRcdFx0YTogYWFhLFxuXHRcdFx0YjogYmJiLFxuXHRcdH07XG5cdH07XG5cdGNvbnN0IHN0cmlwT3V0ZXJDb21tb25MaW5lcyA9IChhLCBiLCBjb250ZXh0KSA9PiB7XG5cdFx0bGV0IGkgPSAwO1xuXHRcdHdoaWxlIChpIDwgYS5sZW5ndGggJiYgaSA8IGIubGVuZ3RoICYmIGFbaV0gPT09IGJbaV0pIHtcblx0XHRcdCsraTtcblx0XHR9XG5cdFx0bGV0IGogPSBhLmxlbmd0aCAtIDE7XG5cdFx0bGV0IGsgPSBiLmxlbmd0aCAtIDE7XG5cdFx0d2hpbGUgKGogPj0gMCAmJiBrID49IDAgJiYgYVtqXSA9PT0gYltrXSkge1xuXHRcdFx0LS1qO1xuXHRcdFx0LS1rO1xuXHRcdH1cblx0XHRyZXR1cm4ge1xuXHRcdFx0YTogYS5zbGljZShNYXRoLm1heCgwLCBpIC0gMSAtIGNvbnRleHQpLCBNYXRoLm1pbihhLmxlbmd0aCArIDEsIGogKyBjb250ZXh0ICsgMSkpLFxuXHRcdFx0YjogYi5zbGljZShNYXRoLm1heCgwLCBpIC0gMSAtIGNvbnRleHQpLCBNYXRoLm1pbihiLmxlbmd0aCArIDEsIGsgKyBjb250ZXh0ICsgMSkpLFxuXHRcdH07XG5cdH07XG5cdGNvbnN0IGluc2VydERpZmYgPSAobmF2cG9wKSA9PiB7XG5cdFx0Ly8gZm9yIHNwZWVkIHJlYXNvbnMsIHdlIGZpcnN0IGRvIGEgbGluZS1iYXNlZCBkaWZmLCBkaXNjYXJkIHN0dWZmIHRoYXQgc2VlbXMgYm9yaW5nLCB0aGVuXG5cdFx0Ly8gZG8gYSB3b3JkLWJhc2VkIGRpZmZcblx0XHQvLyBGSVhNRTogc29tZXRpbWVzIHRoaXMgZ2l2ZXMgbWlzbGVhZGluZyBkaWZmcyBhcyBkaXN0YW50IGNodW5rcyBhcmUgc3F1YXNoZWQgdG9nZXRoZXJcblx0XHRsZXQgb2xkbGluZXMgPSBuYXZwb3AuZGlmZkRhdGEub2xkUmV2LnJldmlzaW9uLmNvbnRlbnQuc3BsaXQoJ1xcbicpO1xuXHRcdGxldCBuZXdsaW5lcyA9IG5hdnBvcC5kaWZmRGF0YS5uZXdSZXYucmV2aXNpb24uY29udGVudC5zcGxpdCgnXFxuJyk7XG5cdFx0bGV0IGlubmVyID0gc3RyaXBPdXRlckNvbW1vbkxpbmVzKG9sZGxpbmVzLCBuZXdsaW5lcywgZ2V0VmFsdWVPZigncG9wdXBEaWZmQ29udGV4dExpbmVzJykpO1xuXHRcdG9sZGxpbmVzID0gaW5uZXIuYTtcblx0XHRuZXdsaW5lcyA9IGlubmVyLmI7XG5cdFx0bGV0IHRydW5jYXRlZCA9IGZhbHNlO1xuXHRcdGdldFZhbHVlT2YoJ3BvcHVwRGlmZk1heExpbmVzJyk7XG5cdFx0aWYgKG9sZGxpbmVzLmxlbmd0aCA+IHBnLm9wdGlvbi5wb3B1cERpZmZNYXhMaW5lcyB8fCBuZXdsaW5lcy5sZW5ndGggPiBwZy5vcHRpb24ucG9wdXBEaWZmTWF4TGluZXMpIHtcblx0XHRcdC8vIHRydW5jYXRlXG5cdFx0XHR0cnVuY2F0ZWQgPSB0cnVlO1xuXHRcdFx0aW5uZXIgPSBzdHJpcE91dGVyQ29tbW9uTGluZXMoXG5cdFx0XHRcdG9sZGxpbmVzLnNsaWNlKDAsIHBnLm9wdGlvbi5wb3B1cERpZmZNYXhMaW5lcyksXG5cdFx0XHRcdG5ld2xpbmVzLnNsaWNlKDAsIHBnLm9wdGlvbi5wb3B1cERpZmZNYXhMaW5lcyksXG5cdFx0XHRcdHBnLm9wdGlvbi5wb3B1cERpZmZDb250ZXh0TGluZXNcblx0XHRcdCk7XG5cdFx0XHRvbGRsaW5lcyA9IGlubmVyLmE7XG5cdFx0XHRuZXdsaW5lcyA9IGlubmVyLmI7XG5cdFx0fVxuXHRcdGNvbnN0IGxpbmVEaWZmID0gZGlmZihvbGRsaW5lcywgbmV3bGluZXMpO1xuXHRcdGNvbnN0IGxpbmVzMiA9IHJtQm9yaW5nTGluZXMobGluZURpZmYubywgbGluZURpZmYubik7XG5cdFx0Y29uc3Qgb2xkbGluZXMyID0gbGluZXMyLmE7XG5cdFx0Y29uc3QgbmV3bGluZXMyID0gbGluZXMyLmI7XG5cdFx0bGV0IGh0bWwgPSAnPGhyPic7XG5cdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwRGlmZkRhdGVzJykpIHtcblx0XHRcdGh0bWwgKz0gZGlmZkRhdGVzVGFibGUobmF2cG9wKTtcblx0XHRcdGh0bWwgKz0gJzxocj4nO1xuXHRcdH1cblx0XHRodG1sICs9IHNob3J0ZW5EaWZmU3RyaW5nKFxuXHRcdFx0ZGlmZlN0cmluZyhvbGRsaW5lczIuam9pbignXFxuJyksIG5ld2xpbmVzMi5qb2luKCdcXG4nKSksXG5cdFx0XHRnZXRWYWx1ZU9mKCdwb3B1cERpZmZDb250ZXh0Q2hhcmFjdGVycycpXG5cdFx0KS5qb2luKCc8aHI+Jyk7XG5cdFx0c2V0UG9wdXBUaXBzQW5kSFRNTChcblx0XHRcdGh0bWwuc3BsaXQoJ1xcbicpLmpvaW4oJzxicj4nKSArXG5cdFx0XHRcdCh0cnVuY2F0ZWQgPyBgPGhyPjxiPiR7cG9wdXBTdHJpbmcoJ0RpZmYgdHJ1bmNhdGVkIGZvciBwZXJmb3JtYW5jZSByZWFzb25zJyl9PC9iPmAgOiAnJyksXG5cdFx0XHQncG9wdXBQcmV2aWV3Jyxcblx0XHRcdG5hdnBvcC5pZE51bWJlclxuXHRcdCk7XG5cdH07XG5cdGNvbnN0IGRpZmZEYXRlc1RhYmxlID0gKG5hdnBvcCkgPT4ge1xuXHRcdGxldCBodG1sID0gJzx0YWJsZSBjbGFzcz1cInBvcHVwX2RpZmZfZGF0ZXNcIj4nO1xuXHRcdGh0bWwgKz0gZGlmZkRhdGVzVGFibGVSb3cobmF2cG9wLmRpZmZEYXRhLm5ld1Jldi5yZXZpc2lvbiwgdHByaW50ZignTmV3IHJldmlzaW9uJykpO1xuXHRcdGh0bWwgKz0gZGlmZkRhdGVzVGFibGVSb3cobmF2cG9wLmRpZmZEYXRhLm9sZFJldi5yZXZpc2lvbiwgdHByaW50ZignT2xkIHJldmlzaW9uJykpO1xuXHRcdGh0bWwgKz0gJzwvdGFibGU+Jztcblx0XHRyZXR1cm4gaHRtbDtcblx0fTtcblx0Y29uc3QgZGlmZkRhdGVzVGFibGVSb3cgPSAocmV2aXNpb24sIGxhYmVsKSA9PiB7XG5cdFx0bGV0IHR4dCA9ICcnO1xuXHRcdGNvbnN0IGxhc3RNb2RpZmllZERhdGUgPSBuZXcgRGF0ZShyZXZpc2lvbi50aW1lc3RhbXApO1xuXHRcdHR4dCA9IGZvcm1hdHRlZERhdGVUaW1lKGxhc3RNb2RpZmllZERhdGUpO1xuXHRcdGNvbnN0IHJldmxpbmsgPSBnZW5lcmFsTGluayh7XG5cdFx0XHR1cmw6IGAke213LmNvbmZpZy5nZXQoJ3dnU2NyaXB0Jyl9P29sZGlkPSR7cmV2aXNpb24ucmV2aWR9YCxcblx0XHRcdHRleHQ6IGxhYmVsLFxuXHRcdFx0dGl0bGU6IGxhYmVsLFxuXHRcdH0pO1xuXHRcdHJldHVybiBzaW1wbGVQcmludGYoJzx0cj48dGQ+JXM8L3RkPjx0ZD4lczwvdGQ+PC90cj4nLCBbcmV2bGluaywgdHh0XSk7XG5cdH07XG5cdC8vIEVOREZJTEU6IGRpZmZwcmV2aWV3LmpzXG5cdC8vIFNUQVJURklMRTogbGlua3MuanNcblx0Ly8gTElOSyBHRU5FUkFUSU9OIC8vXG5cdC8vIHRpdGxlZERpZmZMaW5rIC0tPiB0aXRsZWRXaWtpTGluayAtLT4gZ2VuZXJhbExpbmtcblx0Ly8gd2lraUxpbmtcdCAgIC0tPiB0aXRsZWRXaWtpTGluayAtLT4gZ2VuZXJhbExpbmtcblx0Ly8gZWRpdENvdW50ZXJMaW5rIC0tPiBnZW5lcmFsTGlua1xuXHQvLyBUT0RPIE1ha2UgdGhlc2UgZnVuY3Rpb25zIHJldHVybiBFbGVtZW50IG9iamVjdHMsIG5vdCBqdXN0IHJhdyBIVE1MIHN0cmluZ3MuXG5cdGNvbnN0IHRpdGxlZERpZmZMaW5rID0gKGwpID0+IHtcblx0XHRyZXR1cm4gdGl0bGVkV2lraUxpbmsoe1xuXHRcdFx0YXJ0aWNsZTogbC5hcnRpY2xlLFxuXHRcdFx0YWN0aW9uOiBgJHtsLnRvfSZvbGRpZD0ke2wuZnJvbX1gLFxuXHRcdFx0bmV3V2luOiBsLm5ld1dpbixcblx0XHRcdG5vUG9wdXA6IGwubm9Qb3B1cCxcblx0XHRcdHRleHQ6IGwudGV4dCxcblx0XHRcdHRpdGxlOiBsLnRpdGxlLFxuXHRcdFx0LyogaGFjazogbm8gb2xkaWQgaGVyZSAqL1xuXHRcdFx0YWN0aW9uTmFtZTogJ2RpZmYnLFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCB3aWtpTGluayA9IChsKSA9PiB7XG5cdFx0Ly8ge2FydGljbGU6YXJ0aWNsZSwgYWN0aW9uOmFjdGlvbiwgdGV4dDp0ZXh0LCBvbGRpZCwgbmV3aWR9KSB7XG5cdFx0aWYgKCEodHlwZW9mIGwuYXJ0aWNsZSA9PT0gdHlwZW9mIHt9ICYmIHR5cGVvZiBsLmFjdGlvbiA9PT0gdHlwZW9mICcnICYmIHR5cGVvZiBsLnRleHQgPT09IHR5cGVvZiAnJykpIHtcblx0XHRcdHJldHVybiBudWxsO1xuXHRcdH1cblx0XHRpZiAobC5vbGRpZCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRsLm9sZGlkID0gbnVsbDtcblx0XHR9XG5cdFx0Y29uc3Qgc2F2ZWRPbGRpZCA9IGwub2xkaWQ7XG5cdFx0aWYgKCEvXihlZGl0fHZpZXd8cmV2ZXJ0fHJlbmRlcikkfF5yYXcvLnRlc3QobC5hY3Rpb24pKSB7XG5cdFx0XHRsLm9sZGlkID0gbnVsbDtcblx0XHR9XG5cdFx0bGV0IGhpbnQgPSBwb3B1cFN0cmluZyhgJHtsLmFjdGlvbn1IaW50YCk7IC8vIHJldmVydEhpbnQgZXRjIGV0YyBldGNcblx0XHRjb25zdCBvbGRpZERhdGEgPSBbbC5vbGRpZCwgc2FmZURlY29kZVVSSShsLmFydGljbGUpXTtcblx0XHRsZXQgcmV2aXNpb25TdHJpbmcgPSB0cHJpbnRmKCdyZXZpc2lvbiAlcyBvZiAlcycsIG9sZGlkRGF0YSk7XG5cdFx0bG9nKGByZXZpc2lvblN0cmluZz0ke3JldmlzaW9uU3RyaW5nfWApO1xuXHRcdHN3aXRjaCAobC5hY3Rpb24pIHtcblx0XHRcdGNhc2UgJ2VkaXQmc2VjdGlvbj1uZXcnOlxuXHRcdFx0XHRoaW50ID0gcG9wdXBTdHJpbmcoJ25ld1NlY3Rpb25IaW50Jyk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSAnZWRpdCZ1bmRvPSc6XG5cdFx0XHRcdGlmIChsLmRpZmYgJiYgbC5kaWZmICE9PSAncHJldicgJiYgc2F2ZWRPbGRpZCkge1xuXHRcdFx0XHRcdGwuYWN0aW9uICs9IGAke2wuZGlmZn0mdW5kb2FmdGVyPSR7c2F2ZWRPbGRpZH1gO1xuXHRcdFx0XHR9IGVsc2UgaWYgKHNhdmVkT2xkaWQpIHtcblx0XHRcdFx0XHRsLmFjdGlvbiArPSBzYXZlZE9sZGlkO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGhpbnQgPSBwb3B1cFN0cmluZygndW5kb0hpbnQnKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICdyYXcmY3R5cGU9dGV4dC9jc3MnOlxuXHRcdFx0XHRoaW50ID0gcG9wdXBTdHJpbmcoJ3Jhd0hpbnQnKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICdyZXZlcnQnOiB7XG5cdFx0XHRcdGNvbnN0IHAgPSBwYXJzZVBhcmFtcyhwZy5jdXJyZW50LmxpbmsuaHJlZik7XG5cdFx0XHRcdGwuYWN0aW9uID0gYGVkaXQmYXV0b2NsaWNrPXdwU2F2ZSZhY3Rva2VuPSR7YXV0b0NsaWNrVG9rZW4oKX0mYXV0b2ltcGw9JHtwb3B1cFN0cmluZyhcblx0XHRcdFx0XHQnYXV0b2VkaXRfdmVyc2lvbidcblx0XHRcdFx0KX0mYXV0b3N1bW1hcnk9JHtyZXZlcnRTdW1tYXJ5KGwub2xkaWQsIHAuZGlmZil9YDtcblx0XHRcdFx0aWYgKHAuZGlmZiA9PT0gJ3ByZXYnKSB7XG5cdFx0XHRcdFx0bC5hY3Rpb24gKz0gJyZkaXJlY3Rpb249cHJldic7XG5cdFx0XHRcdFx0cmV2aXNpb25TdHJpbmcgPSB0cHJpbnRmKCd0aGUgcmV2aXNpb24gcHJpb3IgdG8gcmV2aXNpb24gJXMgb2YgJXMnLCBvbGRpZERhdGEpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChnZXRWYWx1ZU9mKCdwb3B1cFJldmVydFN1bW1hcnlQcm9tcHQnKSkge1xuXHRcdFx0XHRcdGwuYWN0aW9uICs9ICcmYXV0b3N1bW1hcnlwcm9tcHQ9dHJ1ZSc7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKGdldFZhbHVlT2YoJ3BvcHVwTWlub3JSZXZlcnRzJykpIHtcblx0XHRcdFx0XHRsLmFjdGlvbiArPSAnJmF1dG9taW5vcj10cnVlJztcblx0XHRcdFx0fVxuXHRcdFx0XHRsb2coYHJldmlzaW9uU3RyaW5nIGlzIG5vdyAke3JldmlzaW9uU3RyaW5nfWApO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdH1cblx0XHRcdGNhc2UgJ251bGxFZGl0Jzpcblx0XHRcdFx0bC5hY3Rpb24gPSBgZWRpdCZhdXRvY2xpY2s9d3BTYXZlJmFjdG9rZW49JHthdXRvQ2xpY2tUb2tlbigpfSZhdXRvaW1wbD0ke3BvcHVwU3RyaW5nKFxuXHRcdFx0XHRcdCdhdXRvZWRpdF92ZXJzaW9uJ1xuXHRcdFx0XHQpfSZhdXRvc3VtbWFyeT1udWxsYDtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICdoaXN0b3J5ZmVlZCc6XG5cdFx0XHRcdGwuYWN0aW9uID0gJ2hpc3RvcnkmZmVlZD1yc3MnO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgJ21hcmtwYXRyb2xsZWQnOlxuXHRcdFx0XHRsLmFjdGlvbiA9IGBtYXJrcGF0cm9sbGVkJnJjaWQ9JHtsLnJjaWR9YDtcblx0XHR9XG5cdFx0aWYgKGhpbnQpIHtcblx0XHRcdGhpbnQgPSBsLm9sZGlkID8gc2ltcGxlUHJpbnRmKGhpbnQsIFtyZXZpc2lvblN0cmluZ10pIDogc2ltcGxlUHJpbnRmKGhpbnQsIFtzYWZlRGVjb2RlVVJJKGwuYXJ0aWNsZSldKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aGludCA9IHNhZmVEZWNvZGVVUkkoYCR7bC5hcnRpY2xlfSZhY3Rpb249JHtsLmFjdGlvbn1gKSArIGwub2xkaWQgPyBgJm9sZGlkPSR7bC5vbGRpZH1gIDogJyc7XG5cdFx0fVxuXHRcdHJldHVybiB0aXRsZWRXaWtpTGluayh7XG5cdFx0XHRhcnRpY2xlOiBsLmFydGljbGUsXG5cdFx0XHRhY3Rpb246IGwuYWN0aW9uLFxuXHRcdFx0dGV4dDogbC50ZXh0LFxuXHRcdFx0bmV3V2luOiBsLm5ld1dpbixcblx0XHRcdHRpdGxlOiBoaW50LFxuXHRcdFx0b2xkaWQ6IGwub2xkaWQsXG5cdFx0XHRub1BvcHVwOiBsLm5vUG9wdXAsXG5cdFx0XHRvbmNsaWNrOiBsLm9uY2xpY2ssXG5cdFx0fSk7XG5cdH07XG5cdGNvbnN0IHJldmVydFN1bW1hcnkgPSAob2xkaWQsIGRpZmYpID0+IHtcblx0XHRsZXQgcmV0ID0gJyc7XG5cdFx0cmV0ID1cblx0XHRcdGRpZmYgPT09ICdwcmV2J1xuXHRcdFx0XHQ/IGdldFZhbHVlT2YoJ3BvcHVwUXVlcmllZFJldmVydFRvUHJldmlvdXNTdW1tYXJ5Jylcblx0XHRcdFx0OiBnZXRWYWx1ZU9mKCdwb3B1cFF1ZXJpZWRSZXZlcnRTdW1tYXJ5Jyk7XG5cdFx0cmV0dXJuIGAke3JldH0mYXV0b3J2PSR7b2xkaWR9YDtcblx0fTtcblx0Y29uc3QgdGl0bGVkV2lraUxpbmsgPSAobCkgPT4ge1xuXHRcdC8vIHBvc3NpYmxlIHByb3BlcnRpZXMgb2YgYXJndW1lbnQ6XG5cdFx0Ly8gYXJ0aWNsZSwgYWN0aW9uLCB0ZXh0LCB0aXRsZSwgb2xkaWQsIGFjdGlvbk5hbWUsIGNsYXNzTmFtZSwgbm9Qb3B1cFxuXHRcdC8vIG9sZGlkID0gbnVsbCBpcyBmaW5lIGhlcmVcblx0XHQvLyBhcnRpY2xlIGFuZCBhY3Rpb24gYXJlIG1hbmRhdG9yeSBhcmdzXG5cdFx0aWYgKGwuYXJ0aWNsZSA9PT0gdW5kZWZpbmVkIHx8IGwuYWN0aW9uID09PSB1bmRlZmluZWQpIHtcblx0XHRcdGVycmxvZygnZ290IHVuZGVmaW5lZCBhcnRpY2xlIG9yIGFjdGlvbiBpbiB0aXRsZWRXaWtpTGluaycpO1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGNvbnN0IGJhc2UgPSBwZy53aWtpLnRpdGxlYmFzZSArIGwuYXJ0aWNsZS51cmxTdHJpbmcoKTtcblx0XHRsZXQgdXJsID0gYmFzZTtcblx0XHRpZiAobC5hY3Rpb25OYW1lID09PSB1bmRlZmluZWQgfHwgIWwuYWN0aW9uTmFtZSkge1xuXHRcdFx0bC5hY3Rpb25OYW1lID0gJ2FjdGlvbic7XG5cdFx0fVxuXHRcdC8vIG5vIG5lZWQgdG8gYWRkICZhY3Rpb249dmlldywgYW5kIHRoaXMgY29uZnVzZXMgYW5jaG9yc1xuXHRcdGlmIChsLmFjdGlvbiAhPT0gJ3ZpZXcnKSB7XG5cdFx0XHR1cmwgPSBgJHtiYXNlfSYke2wuYWN0aW9uTmFtZX09JHtsLmFjdGlvbn1gO1xuXHRcdH1cblx0XHRpZiAobC5vbGRpZCAhPT0gdW5kZWZpbmVkICYmIGwub2xkaWQpIHtcblx0XHRcdHVybCArPSBgJm9sZGlkPSR7bC5vbGRpZH1gO1xuXHRcdH1cblx0XHRsZXQgY3NzQ2xhc3MgPSBwZy5taXNjLmRlZmF1bHROYXZsaW5rQ2xhc3NuYW1lO1xuXHRcdGlmIChsLmNsYXNzTmFtZSAhPT0gdW5kZWZpbmVkICYmIGwuY2xhc3NOYW1lKSB7XG5cdFx0XHRjc3NDbGFzcyA9IGwuY2xhc3NOYW1lO1xuXHRcdH1cblx0XHRyZXR1cm4gZ2VuZXJhbE5hdkxpbmsoe1xuXHRcdFx0dXJsLFxuXHRcdFx0bmV3V2luOiBsLm5ld1dpbixcblx0XHRcdHRpdGxlOiBsLnRpdGxlID09PSB1bmRlZmluZWQgPyBudWxsIDogbC50aXRsZSxcblx0XHRcdHRleHQ6IGwudGV4dCA9PT0gdW5kZWZpbmVkID8gbnVsbCA6IGwudGV4dCxcblx0XHRcdGNsYXNzTmFtZTogY3NzQ2xhc3MsXG5cdFx0XHRub1BvcHVwOiBsLm5vUG9wdXAsXG5cdFx0XHRvbmNsaWNrOiBsLm9uY2xpY2ssXG5cdFx0fSk7XG5cdH07XG5cdHBnLmZuLmdldExhc3RDb250cmliID0gKHdpa2lwYWdlLCBuZXdXaW4pID0+IHtcblx0XHRnZXRIaXN0b3J5SW5mbyh3aWtpcGFnZSwgKHgpID0+IHtcblx0XHRcdHByb2Nlc3NMYXN0Q29udHJpYkluZm8oeCwge3BhZ2U6IHdpa2lwYWdlLCBuZXdXaW59KTtcblx0XHR9KTtcblx0fTtcblx0Y29uc3QgcHJvY2Vzc0xhc3RDb250cmliSW5mbyA9IChpbmZvLCBzdHVmZikgPT4ge1xuXHRcdGlmICghaW5mby5lZGl0cyB8fCBpbmZvLmVkaXRzLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0dm9pZCBtdy5ub3RpZnkoJ1BvcHVwczogYW4gb2RkIHRoaW5nIGhhcHBlbmVkLiBQbGVhc2UgcmV0cnkuJywge3RhZzogJ3BvcHVwcycsIHR5cGU6ICdlcnJvcid9KTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aWYgKCFpbmZvLmZpcnN0TmV3RWRpdG9yKSB7XG5cdFx0XHR2b2lkIG13Lm5vdGlmeShcblx0XHRcdFx0dHByaW50ZignT25seSBmb3VuZCBvbmUgZWRpdG9yOiAlcyBtYWRlICVzIGVkaXRzJywgW2luZm8uZWRpdHNbMF0uZWRpdG9yLCBpbmZvLmVkaXRzLmxlbmd0aF0pLFxuXHRcdFx0XHR7XG5cdFx0XHRcdFx0dGFnOiAncG9wdXBzJyxcblx0XHRcdFx0XHR0eXBlOiAnZXJyb3InLFxuXHRcdFx0XHR9XG5cdFx0XHQpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjb25zdCBuZXdVcmwgPSBgJHtwZy53aWtpLnRpdGxlYmFzZSArIG5ldyBUaXRsZShzdHVmZi5wYWdlKS51cmxTdHJpbmcoKX0mZGlmZj1jdXImb2xkaWQ9JHtcblx0XHRcdGluZm8uZmlyc3ROZXdFZGl0b3Iub2xkaWRcblx0XHR9YDtcblx0XHRkaXNwbGF5VXJsKG5ld1VybCwgc3R1ZmYubmV3V2luKTtcblx0fTtcblx0cGcuZm4uZ2V0RGlmZlNpbmNlTXlFZGl0ID0gKHdpa2lwYWdlLCBuZXdXaW4pID0+IHtcblx0XHRnZXRIaXN0b3J5SW5mbyh3aWtpcGFnZSwgKHgpID0+IHtcblx0XHRcdHByb2Nlc3NEaWZmU2luY2VNeUVkaXQoeCwge3BhZ2U6IHdpa2lwYWdlLCBuZXdXaW59KTtcblx0XHR9KTtcblx0fTtcblx0Y29uc3QgcHJvY2Vzc0RpZmZTaW5jZU15RWRpdCA9IChpbmZvLCBzdHVmZikgPT4ge1xuXHRcdGlmICghaW5mby5lZGl0cyB8fCBpbmZvLmVkaXRzLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0dm9pZCBtdy5ub3RpZnkoJ1BvcHVwczogc29tZXRoaW5nIGZpc2h5IGhhcHBlbmVkLiBQbGVhc2UgdHJ5IGFnYWluLicsIHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnZXJyb3InfSk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IGZyaWVuZGx5TmFtZSA9IHN0dWZmLnBhZ2Uuc3BsaXQoJ18nKS5qb2luKCcgJyk7XG5cdFx0aWYgKCFpbmZvLm15TGFzdEVkaXQpIHtcblx0XHRcdHZvaWQgbXcubm90aWZ5KFxuXHRcdFx0XHR0cHJpbnRmKFwiQ291bGRuJ3QgZmluZCBhbiBlZGl0IGJ5ICVzXFxuaW4gdGhlIGxhc3QgJXMgZWRpdHMgdG9cXG4lc1wiLCBbXG5cdFx0XHRcdFx0aW5mby51c2VyTmFtZSxcblx0XHRcdFx0XHRnZXRWYWx1ZU9mKCdwb3B1cEhpc3RvcnlMaW1pdCcpLFxuXHRcdFx0XHRcdGZyaWVuZGx5TmFtZSxcblx0XHRcdFx0XSksXG5cdFx0XHRcdHt0YWc6ICdwb3B1cHMnLCB0eXBlOiAnZXJyb3InfVxuXHRcdFx0KTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aWYgKGluZm8ubXlMYXN0RWRpdC5pbmRleCA9PT0gMCkge1xuXHRcdFx0dm9pZCBtdy5ub3RpZnkodHByaW50ZignJXMgc2VlbXMgdG8gYmUgdGhlIGxhc3QgZWRpdG9yIHRvIHRoZSBwYWdlICVzJywgW2luZm8udXNlck5hbWUsIGZyaWVuZGx5TmFtZV0pLCB7XG5cdFx0XHRcdHR5cGU6ICdlcnJvcicsXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29uc3QgbmV3VXJsID0gYCR7cGcud2lraS50aXRsZWJhc2UgKyBuZXcgVGl0bGUoc3R1ZmYucGFnZSkudXJsU3RyaW5nKCl9JmRpZmY9Y3VyJm9sZGlkPSR7XG5cdFx0XHRpbmZvLm15TGFzdEVkaXQub2xkaWRcblx0XHR9YDtcblx0XHRkaXNwbGF5VXJsKG5ld1VybCwgc3R1ZmYubmV3V2luKTtcblx0fTtcblx0Y29uc3QgZGlzcGxheVVybCA9ICh1cmwsIG5ld1dpbikgPT4ge1xuXHRcdGlmIChuZXdXaW4pIHtcblx0XHRcdHdpbmRvdy5vcGVuKHVybCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGRvY3VtZW50LmxvY2F0aW9uID0gdXJsO1xuXHRcdH1cblx0fTtcblx0cGcuZm4ucHVyZ2VQb3B1cHMgPSAoKSA9PiB7XG5cdFx0cHJvY2Vzc0FsbFBvcHVwcyh0cnVlKTtcblx0XHRzZXR1cENhY2hlKCk7IC8vIGRlbGV0ZXMgYWxsIGNhY2hlZCBpdGVtcyAobm90IGJyb3dzZXIgY2FjaGVkLCB0aG91Z2guLi4pXG5cdFx0cGcub3B0aW9uID0ge307XG5cdFx0YWJvcnRBbGxEb3dubG9hZHMoKTtcblx0fTtcblx0Y29uc3QgcHJvY2Vzc0FsbFBvcHVwcyA9IChudWxsaWZ5LCBiYW5pc2gpID0+IHtcblx0XHRmb3IgKGxldCBpID0gMDsgcGcuY3VycmVudC5saW5rcyAmJiBpIDwgcGcuY3VycmVudC5saW5rcy5sZW5ndGg7ICsraSkge1xuXHRcdFx0aWYgKCFwZy5jdXJyZW50LmxpbmtzW2ldLm5hdnBvcHVwKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKG51bGxpZnkgfHwgYmFuaXNoKSB7XG5cdFx0XHRcdHBnLmN1cnJlbnQubGlua3NbaV0ubmF2cG9wdXAuYmFuaXNoKCk7XG5cdFx0XHR9XG5cdFx0XHRwZy5jdXJyZW50LmxpbmtzW2ldLnNpbXBsZU5vTW9yZSA9IGZhbHNlO1xuXHRcdFx0aWYgKG51bGxpZnkpIHtcblx0XHRcdFx0cGcuY3VycmVudC5saW5rc1tpXS5uYXZwb3B1cCA9IG51bGw7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRwZy5mbi5kaXNhYmxlUG9wdXBzID0gKCkgPT4ge1xuXHRcdHByb2Nlc3NBbGxQb3B1cHMoZmFsc2UsIHRydWUpO1xuXHRcdHNldHVwVG9vbHRpcHMobnVsbCwgdHJ1ZSk7XG5cdH07XG5cdHBnLmZuLnRvZ2dsZVByZXZpZXdzID0gKCkgPT4ge1xuXHRcdHByb2Nlc3NBbGxQb3B1cHModHJ1ZSwgdHJ1ZSk7XG5cdFx0cGcub3B0aW9uLnNpbXBsZVBvcHVwcyA9ICFwZy5vcHRpb24uc2ltcGxlUG9wdXBzO1xuXHRcdGFib3J0QWxsRG93bmxvYWRzKCk7XG5cdH07XG5cdGNvbnN0IG1hZ2ljV2F0Y2hMaW5rID0gZnVuY3Rpb24gbWFnaWNXYXRjaExpbmsobCkge1xuXHRcdC8vIFl1Y2shISBXb3VsZCByZXF1aXJlIGEgdGhvcm91Z2ggcmVkZXNpZ24gdG8gYWRkIHRoaXMgYXMgYSBjbGljayBldmVudCB0aG91Z2ggLi4uXG5cdFx0bC5vbmNsaWNrID0gc2ltcGxlUHJpbnRmKFwicGcuZm4ubW9kaWZ5V2F0Y2hsaXN0KCclcycsJyVzJyk7cmV0dXJuIGZhbHNlO1wiLCBbXG5cdFx0XHRsLmFydGljbGVcblx0XHRcdFx0LnRvU3RyaW5nKHRydWUpXG5cdFx0XHRcdC5zcGxpdCgnXFxcXCcpXG5cdFx0XHRcdC5qb2luKCdcXFxcXFxcXCcpXG5cdFx0XHRcdC5zcGxpdChcIidcIilcblx0XHRcdFx0LmpvaW4oU3RyaW5nLnJhd2BcXCdgKSxcblx0XHRcdHRoaXMuaWQsXG5cdFx0XSk7XG5cdFx0cmV0dXJuIHdpa2lMaW5rKGwpO1xuXHR9O1xuXHRwZy5mbi5tb2RpZnlXYXRjaGxpc3QgPSBhc3luYyAodGl0bGUsIGFjdGlvbikgPT4ge1xuXHRcdGNvbnN0IHJlcURhdGEgPSB7XG5cdFx0XHRhY3Rpb246ICd3YXRjaCcsXG5cdFx0XHRmb3JtYXR2ZXJzaW9uOiAnMicsXG5cdFx0XHR0aXRsZXM6IHRpdGxlLFxuXHRcdFx0dXNlbGFuZzogbXcuY29uZmlnLmdldCgnd2dVc2VyTGFuZ3VhZ2UnKSxcblx0XHR9O1xuXHRcdGlmIChhY3Rpb24gPT09ICd1bndhdGNoJykge1xuXHRcdFx0cmVxRGF0YS51bndhdGNoID0gdHJ1ZTtcblx0XHR9XG5cdFx0Ly8gTG9hZCB0aGUgQWRkZWR3YXRjaHRleHQgb3IgUmVtb3ZlZHdhdGNodGV4dCBtZXNzYWdlIGFuZCBzaG93IGl0XG5cdFx0Y29uc3QgbXdUaXRsZSA9IG13LlRpdGxlLm5ld0Zyb21UZXh0KHRpdGxlKTtcblx0XHRsZXQgbWVzc2FnZU5hbWU7XG5cdFx0aWYgKG13VGl0bGUgJiYgbXdUaXRsZS5nZXROYW1lc3BhY2VJZCgpID4gMCAmJiBtd1RpdGxlLmdldE5hbWVzcGFjZUlkKCkgJSAyID09PSAxKSB7XG5cdFx0XHRtZXNzYWdlTmFtZSA9IGFjdGlvbiA9PT0gJ3dhdGNoJyA/ICdhZGRlZHdhdGNodGV4dC10YWxrJyA6ICdyZW1vdmVkd2F0Y2h0ZXh0LXRhbGsnO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRtZXNzYWdlTmFtZSA9IGFjdGlvbiA9PT0gJ3dhdGNoJyA/ICdhZGRlZHdhdGNodGV4dCcgOiAncmVtb3ZlZHdhdGNodGV4dCc7XG5cdFx0fVxuXHRcdGF3YWl0IGdldE13QXBpKCkucG9zdFdpdGhUb2tlbignd2F0Y2gnLCByZXFEYXRhKTtcblx0XHRhd2FpdCBnZXRNd0FwaSgpLmxvYWRNZXNzYWdlc0lmTWlzc2luZyhbbWVzc2FnZU5hbWVdKTtcblx0XHQvLyBNZXNzYWdlcyB0aGF0IGNhbiBiZSB1c2VkIGhlcmU6XG5cdFx0Ly8gKiBzZWUgc3RyaW5nLmpzXG5cdFx0Ly8gKiBmb3IgbW9yZSBpbmZvcm1hdGlvblxuXHRcdHZvaWQgbXcubm90aWZ5KG13Lm1lc3NhZ2UobWVzc2FnZU5hbWUsIHRpdGxlKS5wYXJzZURvbSgpLCB7dGFnOiAncG9wdXBzJ30pO1xuXHR9O1xuXHRjb25zdCBtYWdpY0hpc3RvcnlMaW5rID0gKGwpID0+IHtcblx0XHQvLyBGSVhNRSB1c2Ugb25jbGljayBjaGFuZ2UgaHJlZiB0cmljayB0byBzb3J0IHRoaXMgb3V0IGluc3RlYWQgb2Ygd2luZG93Lm9wZW5cblx0XHRsZXQganNVcmwgPSAnJztcblx0XHRsZXQgdGl0bGUgPSAnJztcblx0XHRsZXQgb25DbGljayA9ICcnO1xuXHRcdHN3aXRjaCAobC5pZCkge1xuXHRcdFx0Y2FzZSAnbGFzdENvbnRyaWInOlxuXHRcdFx0XHRvbkNsaWNrID0gc2ltcGxlUHJpbnRmKFwicGcuZm4uZ2V0TGFzdENvbnRyaWIoJyVzJywlcylcIiwgW1xuXHRcdFx0XHRcdGwuYXJ0aWNsZVxuXHRcdFx0XHRcdFx0LnRvU3RyaW5nKHRydWUpXG5cdFx0XHRcdFx0XHQuc3BsaXQoJ1xcXFwnKVxuXHRcdFx0XHRcdFx0LmpvaW4oJ1xcXFxcXFxcJylcblx0XHRcdFx0XHRcdC5zcGxpdChcIidcIilcblx0XHRcdFx0XHRcdC5qb2luKFN0cmluZy5yYXdgXFwnYCksXG5cdFx0XHRcdFx0bC5uZXdXaW4sXG5cdFx0XHRcdF0pO1xuXHRcdFx0XHR0aXRsZSA9IHBvcHVwU3RyaW5nKCdsYXN0Q29udHJpYkhpbnQnKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlICdzaW5jZU1lJzpcblx0XHRcdFx0b25DbGljayA9IHNpbXBsZVByaW50ZihcInBnLmZuLmdldERpZmZTaW5jZU15RWRpdCgnJXMnLCVzKVwiLCBbXG5cdFx0XHRcdFx0bC5hcnRpY2xlXG5cdFx0XHRcdFx0XHQudG9TdHJpbmcodHJ1ZSlcblx0XHRcdFx0XHRcdC5zcGxpdCgnXFxcXCcpXG5cdFx0XHRcdFx0XHQuam9pbignXFxcXFxcXFwnKVxuXHRcdFx0XHRcdFx0LnNwbGl0KFwiJ1wiKVxuXHRcdFx0XHRcdFx0LmpvaW4oU3RyaW5nLnJhd2BcXCdgKSxcblx0XHRcdFx0XHRsLm5ld1dpbixcblx0XHRcdFx0XSk7XG5cdFx0XHRcdHRpdGxlID0gcG9wdXBTdHJpbmcoJ3NpbmNlTWVIaW50Jyk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdH1cblx0XHRqc1VybCA9IGBqYXZhc2NyaXB0OiR7b25DbGlja31gOyAvLyBqc2hpbnQgaWdub3JlOmxpbmVcblx0XHRvbkNsaWNrICs9ICc7cmV0dXJuIGZhbHNlOyc7XG5cdFx0cmV0dXJuIGdlbmVyYWxOYXZMaW5rKHtcblx0XHRcdHVybDoganNVcmwsXG5cdFx0XHRuZXdXaW46IGZhbHNlLFxuXHRcdFx0dGl0bGUsXG5cdFx0XHR0ZXh0OiBsLnRleHQsXG5cdFx0XHRub1BvcHVwOiBsLm5vUG9wdXAsXG5cdFx0XHRvbmNsaWNrOiBvbkNsaWNrLFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBwb3B1cE1lbnVMaW5rID0gKGwpID0+IHtcblx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tc2NyaXB0LXVybFxuXHRcdGNvbnN0IGpzVXJsID0gc2ltcGxlUHJpbnRmKCdqYXZhc2NyaXB0OnBnLmZuLiVzKCknLCBbbC5pZF0pOyAvLyBqc2hpbnQgaWdub3JlOmxpbmVcblx0XHRjb25zdCB0aXRsZSA9IHBvcHVwU3RyaW5nKHNpbXBsZVByaW50ZignJXNIaW50JywgW2wuaWRdKSk7XG5cdFx0Y29uc3Qgb25DbGljayA9IHNpbXBsZVByaW50ZigncGcuZm4uJXMoKTtyZXR1cm4gZmFsc2U7JywgW2wuaWRdKTtcblx0XHRyZXR1cm4gZ2VuZXJhbE5hdkxpbmsoe1xuXHRcdFx0dXJsOiBqc1VybCxcblx0XHRcdG5ld1dpbjogZmFsc2UsXG5cdFx0XHR0aXRsZSxcblx0XHRcdHRleHQ6IGwudGV4dCxcblx0XHRcdG5vUG9wdXA6IGwubm9Qb3B1cCxcblx0XHRcdG9uY2xpY2s6IG9uQ2xpY2ssXG5cdFx0fSk7XG5cdH07XG5cdGNvbnN0IHNwZWNpYWxMaW5rID0gKGwpID0+IHtcblx0XHQvLyBwcm9wZXJ0aWVzOiBhcnRpY2xlLCBzcGVjaWFscGFnZSwgdGV4dCwgc2VwXG5cdFx0aWYgKGwuc3BlY2lhbHBhZ2UgPT09IHVuZGVmaW5lZCB8fCAhbC5zcGVjaWFscGFnZSkge1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGNvbnN0IGJhc2UgPSBgJHtwZy53aWtpLnRpdGxlYmFzZSArIG13LmNvbmZpZy5nZXQoJ3dnRm9ybWF0dGVkTmFtZXNwYWNlcycpW3BnLm5zU3BlY2lhbElkXX06JHtsLnNwZWNpYWxwYWdlfWA7XG5cdFx0bC5zZXAgPz89ICcmdGFyZ2V0PSc7XG5cdFx0bGV0IGFydGljbGUgPSBsLmFydGljbGUudXJsU3RyaW5nKHtcblx0XHRcdGtlZXBTcGFjZXM6IGwuc3BlY2lhbHBhZ2UgPT09ICdTZWFyY2gnLFxuXHRcdH0pO1xuXHRcdGxldCBoaW50ID0gcG9wdXBTdHJpbmcoYCR7bC5zcGVjaWFscGFnZX1IaW50YCk7XG5cdFx0c3dpdGNoIChsLnNwZWNpYWxwYWdlKSB7XG5cdFx0XHRjYXNlICdMb2cnOlxuXHRcdFx0XHRzd2l0Y2ggKGwuc2VwKSB7XG5cdFx0XHRcdFx0Y2FzZSAnJnVzZXI9Jzpcblx0XHRcdFx0XHRcdGhpbnQgPSBwb3B1cFN0cmluZygndXNlckxvZ0hpbnQnKTtcblx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdGNhc2UgJyZ0eXBlPWJsb2NrJnBhZ2U9Jzpcblx0XHRcdFx0XHRcdGhpbnQgPSBwb3B1cFN0cmluZygnYmxvY2tMb2dIaW50Jyk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRjYXNlICcmcGFnZT0nOlxuXHRcdFx0XHRcdFx0aGludCA9IHBvcHVwU3RyaW5nKCdwYWdlTG9nSGludCcpO1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0Y2FzZSAnJnR5cGU9cHJvdGVjdCZwYWdlPSc6XG5cdFx0XHRcdFx0XHRoaW50ID0gcG9wdXBTdHJpbmcoJ3Byb3RlY3RMb2dIaW50Jyk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRjYXNlICcmdHlwZT1kZWxldGUmcGFnZT0nOlxuXHRcdFx0XHRcdFx0aGludCA9IHBvcHVwU3RyaW5nKCdkZWxldGVMb2dIaW50Jyk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdFx0bG9nKGBVbmtub3duIGxvZyB0eXBlLCBzZXA9JHtsLnNlcH1gKTtcblx0XHRcdFx0XHRcdGhpbnQgPSAnTWlzc2luZyBoaW50IChGSVhNRSknO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSAnUHJlZml4SW5kZXgnOlxuXHRcdFx0XHRhcnRpY2xlICs9ICcvJztcblx0XHRcdFx0YnJlYWs7XG5cdFx0fVxuXHRcdGhpbnQgPSBoaW50ID8gc2ltcGxlUHJpbnRmKGhpbnQsIFtzYWZlRGVjb2RlVVJJKGwuYXJ0aWNsZSldKSA6IHNhZmVEZWNvZGVVUkkoYCR7bC5zcGVjaWFscGFnZX06JHtsLmFydGljbGV9YCk7XG5cdFx0Y29uc3QgdXJsID0gYmFzZSArIGwuc2VwICsgYXJ0aWNsZTtcblx0XHRyZXR1cm4gZ2VuZXJhbE5hdkxpbmsoe1xuXHRcdFx0dXJsLFxuXHRcdFx0dGl0bGU6IGhpbnQsXG5cdFx0XHR0ZXh0OiBsLnRleHQsXG5cdFx0XHRuZXdXaW46IGwubmV3V2luLFxuXHRcdFx0bm9Qb3B1cDogbC5ub1BvcHVwLFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBnZW5lcmFsTGluayA9IChsKSA9PiB7XG5cdFx0Ly8gbC51cmwsIGwudGV4dCwgbC50aXRsZSwgbC5uZXdXaW4sIGwuY2xhc3NOYW1lLCBsLm5vUG9wdXAsIGwub25jbGlja1xuXHRcdGlmIChsLnVybCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0Ly8gb25seSBxdW90YXRpb24gbWFya3MgaW4gdGhlIHVybCBjYW4gc2NyZXcgdXMgdXAgbm93Li4uIEkgdGhpbmtcblx0XHRjb25zdCB1cmwgPSBsLnVybC5zcGxpdCgnXCInKS5qb2luKCclMjInKTtcblx0XHRsZXQgcmV0ID0gYDxhIGhyZWY9XCIke3VybH1cImA7XG5cdFx0aWYgKGwudGl0bGUgIT09IHVuZGVmaW5lZCAmJiBsLnRpdGxlKSB7XG5cdFx0XHRyZXQgKz0gYCB0aXRsZT1cIiR7cGcuZXNjYXBlUXVvdGVzSFRNTChsLnRpdGxlKX1cImA7XG5cdFx0fVxuXHRcdGlmIChsLm9uY2xpY2sgIT09IHVuZGVmaW5lZCAmJiBsLm9uY2xpY2spIHtcblx0XHRcdHJldCArPSBgIG9uY2xpY2s9XCIke3BnLmVzY2FwZVF1b3Rlc0hUTUwobC5vbmNsaWNrKX1cImA7XG5cdFx0fVxuXHRcdGlmIChsLm5vUG9wdXApIHtcblx0XHRcdHJldCArPSAnIG5vUG9wdXA9MSc7XG5cdFx0fVxuXHRcdGxldCBuZXdXaW47XG5cdFx0aWYgKGwubmV3V2luID09PSB1bmRlZmluZWQgfHwgbC5uZXdXaW4gPT09IG51bGwpIHtcblx0XHRcdG5ld1dpbiA9IGdldFZhbHVlT2YoJ3BvcHVwTmV3V2luZG93cycpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHQoe25ld1dpbn0gPSBsKTtcblx0XHR9XG5cdFx0aWYgKG5ld1dpbikge1xuXHRcdFx0cmV0ICs9ICcgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIic7XG5cdFx0fVxuXHRcdGlmIChsLmNsYXNzTmFtZSAhPT0gdW5kZWZpbmVkICYmIGwuY2xhc3NOYW1lKSB7XG5cdFx0XHRyZXQgKz0gYCBjbGFzcz1cIiR7bC5jbGFzc05hbWV9XCJgO1xuXHRcdH1cblx0XHRyZXQgKz0gJz4nO1xuXHRcdGlmICh0eXBlb2YgbC50ZXh0ID09PSB0eXBlb2YgJycpIHtcblx0XHRcdC8vIFdlIG5lZWQgdG8gSFRNTC1lc2NhcGUgdGhpcyB0byBhdm9pZCBYU1MsIGJ1dCB3ZSBhbHNvIHdhbnQgdG9cblx0XHRcdC8vIGRpc3BsYXkgYW55IGV4aXN0aW5nIEhUTUwgZW50aXRpZXMgY29ycmVjdGx5LCBzbyB1bmVzY2FwZSBpdCBmaXJzdC5cblx0XHRcdC8vIEZvciBleGFtcGxlLCB0aGUgZGlzcGxheSB0ZXh0IG9mIHRoZSB1c2VyIHBhZ2UgbWVudSBpdGVtIGlzIGRlZmluZWRcblx0XHRcdC8vIGFzIFwidXNlciZuYnNwO3BhZ2VcIiwgc28gd2UgbmVlZCB0byB1bmVzY2FwZSBmaXJzdCB0byBhdm9pZCBpdCBiZWluZ1xuXHRcdFx0Ly8gZXNjYXBlZCB0byBcInVzZXImYW1wO25ic3A7cGFnZVwiLlxuXHRcdFx0cmV0ICs9IHBnLmVzY2FwZVF1b3Rlc0hUTUwocGcudW5lc2NhcGVRdW90ZXNIVE1MKGwudGV4dCkpO1xuXHRcdH1cblx0XHRyZXQgKz0gJzwvYT4nO1xuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IGFwcGVuZFBhcmFtc1RvTGluayA9IChsaW5rc3RyLCBwYXJhbXMpID0+IHtcblx0XHRjb25zdCBzcCA9IGxpbmtzdHIuc3BsaXQoLyhocmVmPVwiW15cIl0rPylcIi9pKTtcblx0XHRpZiAoc3AubGVuZ3RoIDwgMikge1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGxldCByZXQgPSBzcC5zaGlmdCgpICsgc3Auc2hpZnQoKTtcblx0XHRyZXQgKz0gYCYke3BhcmFtc31cImA7XG5cdFx0cmV0ICs9IHNwLmpvaW4oJycpO1xuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IGNoYW5nZUxpbmtUYXJnZXRMaW5rID0gKHgpID0+IHtcblx0XHQvLyBuZXdUYXJnZXQsIHRleHQsIGhpbnQsIHN1bW1hcnksIGNsaWNrQnV0dG9uLCBtaW5vciwgdGl0bGUgKG9wdGlvbmFsKSwgYWxzb0NoYW5nZUxhYmVsIHtcblx0XHRpZiAoeC5uZXdUYXJnZXQpIHtcblx0XHRcdGxvZyhgY2hhbmdlTGlua1RhcmdldExpbms6IG5ld1RhcmdldD0ke3gubmV3VGFyZ2V0fWApO1xuXHRcdH1cblx0XHRpZiAoeC5vbGRUYXJnZXQgIT09IGRlY29kZVVSSUNvbXBvbmVudCh4Lm9sZFRhcmdldCkpIHtcblx0XHRcdGxvZyhgVGhpcyBtaWdodCBiZSBhbiBpbnB1dCBwcm9ibGVtOiAke3gub2xkVGFyZ2V0fWApO1xuXHRcdH1cblx0XHQvLyBGSVhNRTogZmlyc3QgY2hhcmFjdGVyIG9mIHBhZ2UgdGl0bGUgYXMgd2VsbCBhcyBuYW1lc3BhY2Ugc2hvdWxkIGJlIGNhc2UgaW5zZW5zaXRpdmVcblx0XHQvLyBlZyBbWzpjYXRlZ29yeTpYMV1dIGFuZCBbWzpDYXRlZ29yeTpYMV1dIGFyZSBlcXVpdmFsZW50XG5cdFx0Ly8gdGhpcydsbCBicmVhayBpZiBjaGFyQXQoMCkgaXMgbmFzdHlcblx0XHRjb25zdCBjQSA9IG13LnV0aWwuZXNjYXBlUmVnRXhwKHgub2xkVGFyZ2V0KTtcblx0XHRsZXQgY2hzID0gY0EuY2hhckF0KDApLnRvVXBwZXJDYXNlKCk7XG5cdFx0Y2hzID0gYFske2Noc30ke2Nocy50b0xvd2VyQ2FzZSgpfV1gO1xuXHRcdGxldCBjdXJyZW50QXJ0aWNsZVJlZ2V4Qml0ID0gY2hzICsgY0Euc2xpY2UoMSk7XG5cdFx0Y3VycmVudEFydGljbGVSZWdleEJpdCA9IGN1cnJlbnRBcnRpY2xlUmVnZXhCaXRcblx0XHRcdC5zcGxpdCgvWyBfXSt8JTIwL2cpXG5cdFx0XHQuam9pbignKD86W18gXSt8JTIwKScpXG5cdFx0XHQuc3BsaXQoU3RyaW5nLnJhd2BcXChgKVxuXHRcdFx0LmpvaW4oU3RyaW5nLnJhd2AoPzolMjh8XFwoKWApXG5cdFx0XHQuc3BsaXQoU3RyaW5nLnJhd2BcXClgKVxuXHRcdFx0LmpvaW4oU3RyaW5nLnJhd2AoPzolMjl8XFwpKWApOyAvLyB3aHkgZG9lcyB0aGlzIG5lZWQgdG8gbWF0Y2ggZW5jb2RlZCBzdHJpbmdzID8gbGlua3MgaW4gdGhlIGRvY3VtZW50ID9cblxuXHRcdC8vIGxlYWRpbmcgYW5kIHRyYWlsaW5nIHNwYWNlIHNob3VsZCBiZSBpZ25vcmVkLCBhbmQgYW5jaG9yIGJpdHMgb3B0aW9uYWw6XG5cdFx0Y3VycmVudEFydGljbGVSZWdleEJpdCA9IGBcXFxccyooJHtjdXJyZW50QXJ0aWNsZVJlZ2V4Qml0fSg/OiNbXlxcXFxbXFxcXHxdKik/KVxcXFxzKmA7XG5cdFx0Ly8gZS5nLiBDb21wdXRlciAoYXJjaGFpYykgLT4gXFxzKihbQ2Ndb21wdXRlcltfIF0oPzolMjUyOHxcXCgpYXJjaGFpYyg/OiUyNTI4fFxcKSkpXFxzKlxuXHRcdC8vIGF1dG9lZGl0PXN+XFxbXFxbKFtDY11hZClcXF1cXF1+W1tDb21wdXRlci1haWRlZCUyMGRlc2lnbnwkMV1dfmc7c35cXFtcXFsoW0NjXUFEKVt8XX5bW0NvbXB1dGVyLWFpZGVkJTIwZGVzaWdufH5nXG5cdFx0Y29uc3QgdGl0bGUgPSB4LnRpdGxlIHx8IG13LmNvbmZpZy5nZXQoJ3dnUGFnZU5hbWUnKS5zcGxpdCgnXycpLmpvaW4oJyAnKTtcblx0XHRjb25zdCBsayA9IHRpdGxlZFdpa2lMaW5rKHtcblx0XHRcdGFydGljbGU6IG5ldyBUaXRsZSh0aXRsZSksXG5cdFx0XHRuZXdXaW46IHgubmV3V2luLFxuXHRcdFx0YWN0aW9uOiAnZWRpdCcsXG5cdFx0XHR0ZXh0OiB4LnRleHQsXG5cdFx0XHR0aXRsZTogeC5oaW50LFxuXHRcdFx0Y2xhc3NOYW1lOiAncG9wdXBfY2hhbmdlX3RpdGxlX2xpbmsnLFxuXHRcdH0pO1xuXHRcdGxldCBjbWQgPSAnJztcblx0XHRpZiAoeC5uZXdUYXJnZXQpIHtcblx0XHRcdC8vIGVzY2FwZSAnJicgYW5kIG90aGVyIG5hc3RpZXNcblx0XHRcdGNvbnN0IHQgPSB4Lm5ld1RhcmdldDtcblx0XHRcdGNvbnN0IHMgPSBtdy51dGlsLmVzY2FwZVJlZ0V4cCh4Lm5ld1RhcmdldCk7XG5cdFx0XHRpZiAoeC5hbHNvQ2hhbmdlTGFiZWwpIHtcblx0XHRcdFx0Y21kICs9IGBzflxcXFxbXFxcXFske2N1cnJlbnRBcnRpY2xlUmVnZXhCaXR9XFxcXF1cXFxcXX5bWyR7dH1dXX5nO2A7XG5cdFx0XHRcdGNtZCArPSBgc35cXFxcW1xcXFxbJHtjdXJyZW50QXJ0aWNsZVJlZ2V4Qml0fVt8XX5bWyR7dH18fmc7YDtcblx0XHRcdFx0Y21kICs9IGBzflxcXFxbXFxcXFske3N9XFxcXHwke3N9XFxcXF1cXFxcXX5bWyR7dH1dXX5nYDtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGNtZCArPSBgc35cXFxcW1xcXFxbJHtjdXJyZW50QXJ0aWNsZVJlZ2V4Qml0fVxcXFxdXFxcXF1+W1ske3R9fCQxXV1+ZztgO1xuXHRcdFx0XHRjbWQgKz0gYHN+XFxcXFtcXFxcWyR7Y3VycmVudEFydGljbGVSZWdleEJpdH1bfF1+W1ske3R9fH5nO2A7XG5cdFx0XHRcdGNtZCArPSBgc35cXFxcW1xcXFxbJHtzfVxcXFx8JHtzfVxcXFxdXFxcXF1+W1ske3R9XV1+Z2A7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNtZCArPSBgc35cXFxcW1xcXFxbJHtjdXJyZW50QXJ0aWNsZVJlZ2V4Qml0fVxcXFxdXFxcXF1+JDF+ZztgO1xuXHRcdFx0Y21kICs9IGBzflxcXFxbXFxcXFske2N1cnJlbnRBcnRpY2xlUmVnZXhCaXR9W3xdKC4qPylcXFxcXVxcXFxdfiQyfmdgO1xuXHRcdH1cblx0XHQvLyBCdWlsZCBxdWVyeVxuXHRcdGNtZCA9IGBhdXRvZWRpdD0ke2VuY29kZVVSSUNvbXBvbmVudChjbWQpfWA7XG5cdFx0Y21kICs9IGAmYXV0b2NsaWNrPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHguY2xpY2tCdXR0b24pfSZhY3Rva2VuPSR7ZW5jb2RlVVJJQ29tcG9uZW50KGF1dG9DbGlja1Rva2VuKCkpfWA7XG5cdFx0Y21kICs9IHgubWlub3IgPT09IG51bGwgPyAnJyA6IGAmYXV0b21pbm9yPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHgubWlub3IpfWA7XG5cdFx0Y21kICs9IHgud2F0Y2ggPT09IG51bGwgPyAnJyA6IGAmYXV0b3dhdGNoPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHgud2F0Y2gpfWA7XG5cdFx0Y21kICs9IGAmYXV0b3N1bW1hcnk9JHtlbmNvZGVVUklDb21wb25lbnQoeC5zdW1tYXJ5KX1gO1xuXHRcdGNtZCArPSBgJmF1dG9pbXBsPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHBvcHVwU3RyaW5nKCdhdXRvZWRpdF92ZXJzaW9uJykpfWA7XG5cdFx0cmV0dXJuIGFwcGVuZFBhcmFtc1RvTGluayhsaywgY21kKTtcblx0fTtcblx0Y29uc3QgcmVkaXJMaW5rID0gKHJlZGlyTWF0Y2gsIGFydGljbGUpID0+IHtcblx0XHQvLyBOQiByZWRpck1hdGNoIGlzIGluIHdpa2lUZXh0XG5cdFx0bGV0IHJldCA9ICcnO1xuXHRcdGlmIChnZXRWYWx1ZU9mKCdwb3B1cEFwcGVuZFJlZGlyTmF2TGlua3MnKSAmJiBnZXRWYWx1ZU9mKCdwb3B1cE5hdkxpbmtzJykpIHtcblx0XHRcdHJldCArPSAnPGhyPic7XG5cdFx0XHRpZiAoZ2V0VmFsdWVPZigncG9wdXBGaXhSZWRpcnMnKSAmJiBhdXRvRWRpdCAhPT0gdW5kZWZpbmVkICYmIGF1dG9FZGl0KSB7XG5cdFx0XHRcdHJldCArPSBwb3B1cFN0cmluZygnUmVkaXJlY3RzIHRvOiAoRml4ICcpO1xuXHRcdFx0XHRsb2coYHJlZGlyTGluazogbmV3VGFyZ2V0PSR7cmVkaXJNYXRjaH1gKTtcblx0XHRcdFx0cmV0ICs9IGFkZFBvcHVwU2hvcnRjdXQoXG5cdFx0XHRcdFx0Y2hhbmdlTGlua1RhcmdldExpbmsoe1xuXHRcdFx0XHRcdFx0bmV3VGFyZ2V0OiByZWRpck1hdGNoLFxuXHRcdFx0XHRcdFx0dGV4dDogcG9wdXBTdHJpbmcoJ3RhcmdldCcpLFxuXHRcdFx0XHRcdFx0aGludDogcG9wdXBTdHJpbmcoJ0ZpeCB0aGlzIHJlZGlyZWN0LCBjaGFuZ2luZyBqdXN0IHRoZSBsaW5rIHRhcmdldCcpLFxuXHRcdFx0XHRcdFx0c3VtbWFyeTogc2ltcGxlUHJpbnRmKGdldFZhbHVlT2YoJ3BvcHVwRml4UmVkaXJzU3VtbWFyeScpLCBbYXJ0aWNsZS50b1N0cmluZygpLCByZWRpck1hdGNoXSksXG5cdFx0XHRcdFx0XHRvbGRUYXJnZXQ6IGFydGljbGUudG9TdHJpbmcoKSxcblx0XHRcdFx0XHRcdGNsaWNrQnV0dG9uOiBnZXRWYWx1ZU9mKCdwb3B1cFJlZGlyQXV0b0NsaWNrJyksXG5cdFx0XHRcdFx0XHRtaW5vcjogdHJ1ZSxcblx0XHRcdFx0XHRcdHdhdGNoOiBnZXRWYWx1ZU9mKCdwb3B1cFdhdGNoUmVkaXJyZWRQYWdlcycpLFxuXHRcdFx0XHRcdH0pLFxuXHRcdFx0XHRcdCdSJ1xuXHRcdFx0XHQpO1xuXHRcdFx0XHRyZXQgKz0gcG9wdXBTdHJpbmcoJyBvciAnKTtcblx0XHRcdFx0cmV0ICs9IGFkZFBvcHVwU2hvcnRjdXQoXG5cdFx0XHRcdFx0Y2hhbmdlTGlua1RhcmdldExpbmsoe1xuXHRcdFx0XHRcdFx0bmV3VGFyZ2V0OiByZWRpck1hdGNoLFxuXHRcdFx0XHRcdFx0dGV4dDogcG9wdXBTdHJpbmcoJ3RhcmdldCAmIGxhYmVsJyksXG5cdFx0XHRcdFx0XHRoaW50OiBwb3B1cFN0cmluZygnRml4IHRoaXMgcmVkaXJlY3QsIGNoYW5naW5nIHRoZSBsaW5rIHRhcmdldCBhbmQgbGFiZWwnKSxcblx0XHRcdFx0XHRcdHN1bW1hcnk6IHNpbXBsZVByaW50ZihnZXRWYWx1ZU9mKCdwb3B1cEZpeFJlZGlyc1N1bW1hcnknKSwgW2FydGljbGUudG9TdHJpbmcoKSwgcmVkaXJNYXRjaF0pLFxuXHRcdFx0XHRcdFx0b2xkVGFyZ2V0OiBhcnRpY2xlLnRvU3RyaW5nKCksXG5cdFx0XHRcdFx0XHRjbGlja0J1dHRvbjogZ2V0VmFsdWVPZigncG9wdXBSZWRpckF1dG9DbGljaycpLFxuXHRcdFx0XHRcdFx0bWlub3I6IHRydWUsXG5cdFx0XHRcdFx0XHR3YXRjaDogZ2V0VmFsdWVPZigncG9wdXBXYXRjaFJlZGlycmVkUGFnZXMnKSxcblx0XHRcdFx0XHRcdGFsc29DaGFuZ2VMYWJlbDogdHJ1ZSxcblx0XHRcdFx0XHR9KSxcblx0XHRcdFx0XHQnUidcblx0XHRcdFx0KTtcblx0XHRcdFx0cmV0ICs9IHBvcHVwU3RyaW5nKCcpJyk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRyZXQgKz0gcG9wdXBTdHJpbmcoJ1JlZGlyZWN0cycpICsgcG9wdXBTdHJpbmcoJyB0byAnKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiByZXQ7XG5cdFx0fVxuXHRcdHJldHVybiBgPGJyPiAke3BvcHVwU3RyaW5nKCdSZWRpcmVjdHMnKX0ke3BvcHVwU3RyaW5nKCcgdG8gJyl9JHt0aXRsZWRXaWtpTGluayh7XG5cdFx0XHRhcnRpY2xlOiBuZXcgVGl0bGUoKS5mcm9tV2lraVRleHQocmVkaXJNYXRjaCksXG5cdFx0XHRhY3Rpb246ICd2aWV3JyAvKiBGSVhNRTogbmV3V2luICovLFxuXHRcdFx0dGV4dDogc2FmZURlY29kZVVSSShyZWRpck1hdGNoKSxcblx0XHRcdHRpdGxlOiBwb3B1cFN0cmluZygnQnlwYXNzIHJlZGlyZWN0JyksXG5cdFx0fSl9YDtcblx0fTtcblx0Y29uc3QgYXJpbkxpbmsgPSAobCkgPT4ge1xuXHRcdGlmICghc2FuZUxpbmtDaGVjayhsKSkge1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGlmICghbC5hcnRpY2xlLmlzSXBVc2VyKCkgfHwgIXBnLndpa2kud2lraW1lZGlhKSB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0Y29uc3QgdU4gPSBsLmFydGljbGUudXNlck5hbWUoKTtcblx0XHRyZXR1cm4gZ2VuZXJhbE5hdkxpbmsoe1xuXHRcdFx0dXJsOiBgaHR0cDovL3dzLmFyaW4ubmV0L2NnaS1iaW4vd2hvaXMucGw/cXVlcnlpbnB1dD0ke2VuY29kZVVSSUNvbXBvbmVudCh1Til9YCxcblx0XHRcdG5ld1dpbjogbC5uZXdXaW4sXG5cdFx0XHR0aXRsZTogdHByaW50ZignTG9vayB1cCAlcyBpbiBBUklOIHdob2lzIGRhdGFiYXNlJywgW3VOXSksXG5cdFx0XHR0ZXh0OiBsLnRleHQsXG5cdFx0XHRub1BvcHVwOiAxLFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCB0b29sRGJOYW1lID0gKGNvb2tpZVN0eWxlKSA9PiB7XG5cdFx0bGV0IHJldCA9IG13LmNvbmZpZy5nZXQoJ3dnREJuYW1lJyk7XG5cdFx0aWYgKCFjb29raWVTdHlsZSkge1xuXHRcdFx0cmV0ICs9ICdfcCc7XG5cdFx0fVxuXHRcdHJldHVybiByZXQ7XG5cdH07XG5cdGNvbnN0IHNhbmVMaW5rQ2hlY2sgPSAobCkgPT4ge1xuXHRcdGlmICh0eXBlb2YgbC5hcnRpY2xlICE9PSB0eXBlb2Yge30gfHwgdHlwZW9mIGwudGV4dCAhPT0gdHlwZW9mICcnKSB7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHRcdHJldHVybiB0cnVlO1xuXHR9O1xuXHRjb25zdCBlZGl0Q291bnRlckxpbmsgPSAobCkgPT4ge1xuXHRcdGlmICghc2FuZUxpbmtDaGVjayhsKSkge1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdGlmICghcGcud2lraS53aWtpbWVkaWEpIHtcblx0XHRcdHJldHVybiBudWxsO1xuXHRcdH1cblx0XHRjb25zdCB1TiA9IGwuYXJ0aWNsZS51c2VyTmFtZSgpO1xuXHRcdGNvbnN0IHRvb2wgPSBnZXRWYWx1ZU9mKCdwb3B1cEVkaXRDb3VudGVyVG9vbCcpO1xuXHRcdGxldCB1cmw7XG5cdFx0Y29uc3QgZGVmYXVsdFRvb2xVcmwgPSAnLy90b29scy53bWZsYWJzLm9yZy9zdXBlcmNvdW50L2luZGV4LnBocD91c2VyPSQxJnByb2plY3Q9JDIuJDMnO1xuXHRcdHN3aXRjaCAodG9vbCkge1xuXHRcdFx0Y2FzZSAnY3VzdG9tJzpcblx0XHRcdFx0dXJsID0gc2ltcGxlUHJpbnRmKGdldFZhbHVlT2YoJ3BvcHVwRWRpdENvdW50ZXJVcmwnKSwgW2VuY29kZVVSSUNvbXBvbmVudCh1TiksIHRvb2xEYk5hbWUoKV0pO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGRlZmF1bHQ6IHtcblx0XHRcdFx0Y29uc3QgdGhlV2lraSA9IHBnLndpa2kuaG9zdG5hbWUuc3BsaXQoJy4nKTtcblx0XHRcdFx0dXJsID0gc2ltcGxlUHJpbnRmKGRlZmF1bHRUb29sVXJsLCBbZW5jb2RlVVJJQ29tcG9uZW50KHVOKSwgdGhlV2lraVswXSwgdGhlV2lraVsxXV0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gZ2VuZXJhbE5hdkxpbmsoe1xuXHRcdFx0dXJsLFxuXHRcdFx0dGl0bGU6IHRwcmludGYoJ2VkaXRDb3VudGVyTGlua0hpbnQnLCBbdU5dKSxcblx0XHRcdG5ld1dpbjogbC5uZXdXaW4sXG5cdFx0XHR0ZXh0OiBsLnRleHQsXG5cdFx0XHRub1BvcHVwOiAxLFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBlZGl0b3JMaXN0TGluayA9IChsKSA9PiB7XG5cdFx0aWYgKCFzYW5lTGlua0NoZWNrKGwpKSB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0Y29uc3QgYXJ0aWNsZSA9IGwuYXJ0aWNsZS5hcnRpY2xlRnJvbVRhbGtQYWdlKCkgfHwgbC5hcnRpY2xlO1xuXHRcdGNvbnN0IHVybCA9IGBodHRwczovL3h0b29scy53bWZsYWJzLm9yZy9hcnRpY2xlaW5mby8ke2VuY29kZVVSSShcblx0XHRcdHBnLndpa2kuaG9zdG5hbWVcblx0XHQpfS8ke2FydGljbGUudXJsU3RyaW5nKCl9P3VzZWxhbmc9JHttdy5jb25maWcuZ2V0KCd3Z1VzZXJMYW5ndWFnZScpfWA7XG5cdFx0cmV0dXJuIGdlbmVyYWxOYXZMaW5rKHtcblx0XHRcdHVybCxcblx0XHRcdHRpdGxlOiB0cHJpbnRmKCdlZGl0b3JMaXN0SGludCcsIFthcnRpY2xlXSksXG5cdFx0XHRuZXdXaW46IGwubmV3V2luLFxuXHRcdFx0dGV4dDogbC50ZXh0LFxuXHRcdFx0bm9Qb3B1cDogMSxcblx0XHR9KTtcblx0fTtcblx0Y29uc3QgZ2VuZXJhbE5hdkxpbmsgPSAobCkgPT4ge1xuXHRcdGwuY2xhc3NOYW1lID0gbC5jbGFzc05hbWUgPT09IG51bGwgPyAncG9wdXBOYXZMaW5rJyA6IGwuY2xhc3NOYW1lO1xuXHRcdHJldHVybiBnZW5lcmFsTGluayhsKTtcblx0fTtcblx0Ly8gbWFnaWMgaGlzdG9yeSBsaW5rc1xuXHQvL1xuXHRjb25zdCBnZXRIaXN0b3J5SW5mbyA9ICh3aWtpcGFnZSwgd2hhdE5leHQpID0+IHtcblx0XHRsb2coJ2dldEhpc3RvcnlJbmZvJyk7XG5cdFx0Z2V0SGlzdG9yeShcblx0XHRcdHdpa2lwYWdlLFxuXHRcdFx0d2hhdE5leHRcblx0XHRcdFx0PyAoZCkgPT4ge1xuXHRcdFx0XHRcdFx0d2hhdE5leHQocHJvY2Vzc0hpc3RvcnkoZCkpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0OiBwcm9jZXNzSGlzdG9yeVxuXHRcdCk7XG5cdH07XG5cdC8vIEZJWE1FIGVsaW1pbmF0ZSBwZy5pZE51bWJlciAuLi4gaG93PyA6LShcblx0Y29uc3QgZ2V0SGlzdG9yeSA9ICh3aWtpcGFnZSwgb25Db21wbGV0ZSkgPT4ge1xuXHRcdGxvZygnZ2V0SGlzdG9yeScpO1xuXHRcdGNvbnN0IHVybCA9IGAke3BnLndpa2kuYXBpd2lraWJhc2V9P2Zvcm1hdD1qc29uJmZvcm1hdHZlcnNpb249MiZhY3Rpb249cXVlcnkmcHJvcD1yZXZpc2lvbnMmdGl0bGVzPSR7bmV3IFRpdGxlKFxuXHRcdFx0d2lraXBhZ2Vcblx0XHQpLnVybFN0cmluZygpfSZydmxpbWl0PSR7Z2V0VmFsdWVPZigncG9wdXBIaXN0b3J5TGltaXQnKX1gO1xuXHRcdGxvZyhgZ2V0SGlzdG9yeTogdXJsPSR7dXJsfWApO1xuXHRcdHJldHVybiBzdGFydERvd25sb2FkKHVybCwgYCR7cGcuaWROdW1iZXJ9aGlzdG9yeWAsIG9uQ29tcGxldGUpO1xuXHR9O1xuXHRjb25zdCBwcm9jZXNzSGlzdG9yeSA9IChkb3dubG9hZCkgPT4ge1xuXHRcdGNvbnN0IGpzb2JqID0gZ2V0SnNPYmooZG93bmxvYWQuZGF0YSk7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IHtyZXZpc2lvbnN9ID0gYW55Q2hpbGQoanNvYmoucXVlcnkucGFnZXMpO1xuXHRcdFx0Y29uc3QgZWRpdHMgPSBbXTtcblx0XHRcdGZvciAoY29uc3QgcmV2aXNpb24gb2YgcmV2aXNpb25zKSB7XG5cdFx0XHRcdGVkaXRzLnB1c2goe1xuXHRcdFx0XHRcdG9sZGlkOiByZXZpc2lvbi5yZXZpZCxcblx0XHRcdFx0XHRlZGl0b3I6IHJldmlzaW9uLnVzZXIsXG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdFx0bG9nKGBwcm9jZXNzZWQgJHtlZGl0cy5sZW5ndGh9IGVkaXRzYCk7XG5cdFx0XHRyZXR1cm4gZmluaXNoUHJvY2Vzc0hpc3RvcnkoZWRpdHMsIG13LmNvbmZpZy5nZXQoJ3dnVXNlck5hbWUnKSk7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRsb2coJ1NvbWV0aGluZyB3ZW50IHdyb25nIHdpdGggSlNPTiBidXNpbmVzcycpO1xuXHRcdFx0cmV0dXJuIGZpbmlzaFByb2Nlc3NIaXN0b3J5KFtdKTtcblx0XHR9XG5cdH07XG5cdGNvbnN0IGZpbmlzaFByb2Nlc3NIaXN0b3J5ID0gKGVkaXRzLCB1c2VyTmFtZSkgPT4ge1xuXHRcdGNvbnN0IGhpc3RJbmZvID0ge307XG5cdFx0aGlzdEluZm8uZWRpdHMgPSBlZGl0cztcblx0XHRoaXN0SW5mby51c2VyTmFtZSA9IHVzZXJOYW1lO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgZWRpdHMubGVuZ3RoOyArK2kpIHtcblx0XHRcdGlmIChoaXN0SW5mby5teUxhc3RFZGl0ID09PSB1bmRlZmluZWQgJiYgdXNlck5hbWUgJiYgZWRpdHNbaV0uZWRpdG9yID09PSB1c2VyTmFtZSkge1xuXHRcdFx0XHRoaXN0SW5mby5teUxhc3RFZGl0ID0ge1xuXHRcdFx0XHRcdGluZGV4OiBpLFxuXHRcdFx0XHRcdG9sZGlkOiBlZGl0c1tpXS5vbGRpZCxcblx0XHRcdFx0XHRwcmV2aWQ6IGkgPT09IDAgPyBudWxsIDogZWRpdHNbaSAtIDFdLm9sZGlkLFxuXHRcdFx0XHR9O1xuXHRcdFx0fVxuXHRcdFx0aWYgKGhpc3RJbmZvLmZpcnN0TmV3RWRpdG9yID09PSB1bmRlZmluZWQgJiYgZWRpdHNbaV0uZWRpdG9yICE9PSBlZGl0c1swXS5lZGl0b3IpIHtcblx0XHRcdFx0aGlzdEluZm8uZmlyc3ROZXdFZGl0b3IgPSB7XG5cdFx0XHRcdFx0aW5kZXg6IGksXG5cdFx0XHRcdFx0b2xkaWQ6IGVkaXRzW2ldLm9sZGlkLFxuXHRcdFx0XHRcdHByZXZpZDogaSA9PT0gMCA/IG51bGwgOiBlZGl0c1tpIC0gMV0ub2xkaWQsXG5cdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8vIHBnLm1pc2MuaGlzdG9yeUluZm89aGlzdEluZm87XG5cdFx0cmV0dXJuIGhpc3RJbmZvO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBsaW5rcy5qc1xuXHQvLyBTVEFSVEZJTEU6IG9wdGlvbnMuanNcblx0Ly8gb3B0aW9uc1xuXHQvLyBjaGVjayBmb3IgZXhpc3RpbmcgdmFsdWUsIGVsc2UgdXNlIGRlZmF1bHRcblx0Y29uc3QgZGVmYXVsdGl6ZSA9ICh4KSA9PiB7XG5cdFx0cGcub3B0aW9uW3hdID8/PSB3aW5kb3dbeF0gPT09IHVuZGVmaW5lZCA/IHBnLm9wdGlvbkRlZmF1bHRbeF0gOiB3aW5kb3dbeF07XG5cdH07XG5cdGNvbnN0IG5ld09wdGlvbiA9ICh4LCBkZWYpID0+IHtcblx0XHRwZy5vcHRpb25EZWZhdWx0W3hdID0gZGVmO1xuXHR9O1xuXHRjb25zdCBzZXREZWZhdWx0ID0gKHgsIGRlZikgPT4ge1xuXHRcdHJldHVybiBuZXdPcHRpb24oeCwgZGVmKTtcblx0fTtcblx0Y29uc3QgZ2V0VmFsdWVPZiA9ICh2YXJOYW1lKSA9PiB7XG5cdFx0ZGVmYXVsdGl6ZSh2YXJOYW1lKTtcblx0XHRyZXR1cm4gcGcub3B0aW9uW3Zhck5hbWVdO1xuXHR9O1xuXHRjb25zdCBzZXRPcHRpb25zID0gKCkgPT4ge1xuXHRcdC8vIHVzZXItc2V0dGFibGUgcGFyYW1ldGVycyBhbmQgZGVmYXVsdHNcblx0XHRsZXQgdXNlcklzU3lzb3AgPSBmYWxzZTtcblx0XHRpZiAobXcuY29uZmlnLmdldCgnd2dVc2VyR3JvdXBzJykpIHtcblx0XHRcdGZvciAobGV0IGcgPSAwOyBnIDwgbXcuY29uZmlnLmdldCgnd2dVc2VyR3JvdXBzJykubGVuZ3RoOyArK2cpIHtcblx0XHRcdFx0aWYgKG13LmNvbmZpZy5nZXQoJ3dnVXNlckdyb3VwcycpW2ddID09PSAnc3lzb3AnKSB7XG5cdFx0XHRcdFx0dXNlcklzU3lzb3AgPSB0cnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChtdy5jb25maWcuZ2V0KCd3Z1VzZXJHcm91cHMnKVtnXSA9PT0gJ3N0ZXdhcmQnKSB7XG5cdFx0XHRcdFx0dXNlcklzU3lzb3AgPSB0cnVlO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8vIEJhc2ljIG9wdGlvbnNcblx0XHRuZXdPcHRpb24oJ3BvcHVwRGVsYXknLCAwLjUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBIaWRlRGVsYXknLCAwLjUpO1xuXHRcdG5ld09wdGlvbignc2ltcGxlUG9wdXBzJywgZmFsc2UpO1xuXHRcdG5ld09wdGlvbigncG9wdXBTdHJ1Y3R1cmUnLCAnc2hvcnRtZW51cycpOyAvLyBzZWUgbGF0ZXIgLSBkZWZhdWx0IGZvciBwb3B1cFN0cnVjdHVyZSBpcyAnb3JpZ2luYWwnIGlmIHNpbXBsZVBvcHVwcyBpcyB0cnVlXG5cdFx0bmV3T3B0aW9uKCdwb3B1cEFjdGlvbnNNZW51JywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFNldHVwTWVudScsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBBZG1pbkxpbmtzJywgdXNlcklzU3lzb3ApO1xuXHRcdG5ld09wdGlvbigncG9wdXBTaG9ydGN1dEtleXMnLCBmYWxzZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cEhpc3RvcmljYWxMaW5rcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBPbmx5QXJ0aWNsZUxpbmtzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdyZW1vdmVUaXRsZXMnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwTWF4V2lkdGgnLCAzNTApO1xuXHRcdG5ld09wdGlvbigncG9wdXBTaW1wbGlmeU1haW5MaW5rJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cEFwcGVuZFJlZGlyTmF2TGlua3MnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwVG9jTGlua3MnLCBmYWxzZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFN1YnBvcHVwcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBEcmFnSGFuZGxlJywgZmFsc2UgLyogJ3BvcHVwVG9wTGlua3MnICovKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwTGF6eVByZXZpZXdzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cExhenlEb3dubG9hZHMnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwQWxsRGFic1N0dWJzJywgZmFsc2UpO1xuXHRcdG5ld09wdGlvbigncG9wdXBEZWJ1Z2dpbmcnLCBmYWxzZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cEFjdGl2ZU5hdmxpbmtzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cE1vZGlmaWVyJywgZmFsc2UpOyAvLyBjdHJsLCBzaGlmdCwgYWx0IG9yIG1ldGFcblx0XHRuZXdPcHRpb24oJ3BvcHVwTW9kaWZpZXJBY3Rpb24nLCAnZW5hYmxlJyk7IC8vIG9yICdkaXNhYmxlJ1xuXHRcdG5ld09wdGlvbigncG9wdXBEcmFnZ2FibGUnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwUmV2aWV3JywgZmFsc2UpO1xuXHRcdG5ld09wdGlvbigncG9wdXBMb2NhbGUnLCBmYWxzZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cERhdGVUaW1lRm9ybWF0dGVyT3B0aW9ucycsIHtcblx0XHRcdHllYXI6ICdudW1lcmljJyxcblx0XHRcdG1vbnRoOiAnbG9uZycsXG5cdFx0XHRkYXk6ICdudW1lcmljJyxcblx0XHRcdGhvdXIxMjogZmFsc2UsXG5cdFx0XHRob3VyOiAnMi1kaWdpdCcsXG5cdFx0XHRtaW51dGU6ICcyLWRpZ2l0Jyxcblx0XHRcdHNlY29uZDogJzItZGlnaXQnLFxuXHRcdH0pO1xuXHRcdG5ld09wdGlvbigncG9wdXBEYXRlRm9ybWF0dGVyT3B0aW9ucycsIHtcblx0XHRcdHllYXI6ICdudW1lcmljJyxcblx0XHRcdG1vbnRoOiAnbG9uZycsXG5cdFx0XHRkYXk6ICdudW1lcmljJyxcblx0XHR9KTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwVGltZUZvcm1hdHRlck9wdGlvbnMnLCB7XG5cdFx0XHRob3VyMTI6IGZhbHNlLFxuXHRcdFx0aG91cjogJzItZGlnaXQnLFxuXHRcdFx0bWludXRlOiAnMi1kaWdpdCcsXG5cdFx0XHRzZWNvbmQ6ICcyLWRpZ2l0Jyxcblx0XHR9KTtcblx0XHQvLyBpbWFnZXNcblx0XHRuZXdPcHRpb24oJ3BvcHVwSW1hZ2VzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdpbWFnZVBvcHVwc0ZvckltYWdlcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBOZXZlckdldFRodW1icycsIGZhbHNlKTtcblx0XHQvLyBuZXdPcHRpb24oJ3BvcHVwSW1hZ2VzVG9nZ2xlU2l6ZScsICAgICAgIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBUaHVtYkFjdGlvbicsICdpbWFnZXBhZ2UnKTsgLy8gJ3NpemV0b2dnbGUnKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwSW1hZ2VTaXplJywgNjApO1xuXHRcdG5ld09wdGlvbigncG9wdXBJbWFnZVNpemVMYXJnZScsIDIwMCk7XG5cdFx0Ly8gcmVkaXJzLCBkYWJzLCByZXZlcnNpb25cblx0XHRuZXdPcHRpb24oJ3BvcHVwRml4UmVkaXJzJywgZmFsc2UpO1xuXHRcdG5ld09wdGlvbigncG9wdXBSZWRpckF1dG9DbGljaycsICd3cERpZmYnKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwRml4RGFicycsIGZhbHNlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwRGFic0F1dG9DbGljaycsICd3cERpZmYnKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwUmV2ZXJ0U3VtbWFyeVByb21wdCcsIGZhbHNlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwTWlub3JSZXZlcnRzJywgZmFsc2UpO1xuXHRcdG5ld09wdGlvbigncG9wdXBSZWRsaW5rUmVtb3ZhbCcsIGZhbHNlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwUmVkbGlua0F1dG9DbGljaycsICd3cERpZmYnKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwV2F0Y2hEaXNhbWJpZ2dlZFBhZ2VzJywgbnVsbCk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFdhdGNoUmVkaXJyZWRQYWdlcycsIG51bGwpO1xuXHRcdG5ld09wdGlvbigncG9wdXBEYWJXaWt0aW9uYXJ5JywgJ2xhc3QnKTtcblx0XHQvLyBuYXZsaW5rc1xuXHRcdG5ld09wdGlvbigncG9wdXBOYXZMaW5rcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBOYXZMaW5rU2VwYXJhdG9yJywgJyAmc2RvdDsgJyk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cExhc3RFZGl0TGluaycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBFZGl0Q291bnRlclRvb2wnLCAnc3VwZXJjb3VudCcpO1xuXHRcdG5ld09wdGlvbigncG9wdXBFZGl0Q291bnRlclVybCcsICcnKTtcblx0XHQvLyBwcmV2aWV3cyBldGNcblx0XHRuZXdPcHRpb24oJ3BvcHVwUHJldmlld3MnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwU3VtbWFyeURhdGEnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwTWF4UHJldmlld1NlbnRlbmNlcycsIDUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBNYXhQcmV2aWV3Q2hhcmFjdGVycycsIDYwMCk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cExhc3RNb2RpZmllZCcsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBQcmV2aWV3S2lsbFRlbXBsYXRlcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBQcmV2aWV3UmF3VGVtcGxhdGVzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFByZXZpZXdGaXJzdFBhck9ubHknLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwUHJldmlld0N1dEhlYWRpbmdzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFByZXZpZXdCdXR0b24nLCBmYWxzZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFByZXZpZXdCdXR0b25FdmVudCcsICdjbGljaycpO1xuXHRcdC8vIGRpZmZzXG5cdFx0bmV3T3B0aW9uKCdwb3B1cFByZXZpZXdEaWZmcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBEaWZmTWF4TGluZXMnLCAxMDApO1xuXHRcdG5ld09wdGlvbigncG9wdXBEaWZmQ29udGV4dExpbmVzJywgMik7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cERpZmZDb250ZXh0Q2hhcmFjdGVycycsIDQwKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwRGlmZkRhdGVzJywgdHJ1ZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cERpZmZEYXRlUHJpbnRlcicsICd0b0xvY2FsZVN0cmluZycpOyAvLyBubyBsb25nZXIgaW4gdXNlXG5cblx0XHQvLyBlZGl0IHN1bW1hcmllcy4gR29kLCB0aGVzZSBhcmUgdWdseS5cblx0XHRuZXdPcHRpb24oJ3BvcHVwUmV2aWV3ZWRTdW1tYXJ5JywgcG9wdXBTdHJpbmcoJ2RlZmF1bHRwb3B1cFJldmlld2VkU3VtbWFyeScpKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwRml4RGFic1N1bW1hcnknLCBwb3B1cFN0cmluZygnZGVmYXVsdHBvcHVwRml4RGFic1N1bW1hcnknKSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cEV4dGVuZGVkUmV2ZXJ0U3VtbWFyeScsIHBvcHVwU3RyaW5nKCdkZWZhdWx0cG9wdXBFeHRlbmRlZFJldmVydFN1bW1hcnknKSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFJldmVydFN1bW1hcnknLCBwb3B1cFN0cmluZygnZGVmYXVsdHBvcHVwUmV2ZXJ0U3VtbWFyeScpKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwUmV2ZXJ0VG9QcmV2aW91c1N1bW1hcnknLCBwb3B1cFN0cmluZygnZGVmYXVsdHBvcHVwUmV2ZXJ0VG9QcmV2aW91c1N1bW1hcnknKSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFF1ZXJpZWRSZXZlcnRTdW1tYXJ5JywgcG9wdXBTdHJpbmcoJ2RlZmF1bHRwb3B1cFF1ZXJpZWRSZXZlcnRTdW1tYXJ5JykpO1xuXHRcdG5ld09wdGlvbigncG9wdXBRdWVyaWVkUmV2ZXJ0VG9QcmV2aW91c1N1bW1hcnknLCBwb3B1cFN0cmluZygnZGVmYXVsdHBvcHVwUXVlcmllZFJldmVydFRvUHJldmlvdXNTdW1tYXJ5JykpO1xuXHRcdG5ld09wdGlvbigncG9wdXBGaXhSZWRpcnNTdW1tYXJ5JywgcG9wdXBTdHJpbmcoJ2RlZmF1bHRwb3B1cEZpeFJlZGlyc1N1bW1hcnknKSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFJlZGxpbmtTdW1tYXJ5JywgcG9wdXBTdHJpbmcoJ2RlZmF1bHRwb3B1cFJlZGxpbmtTdW1tYXJ5JykpO1xuXHRcdG5ld09wdGlvbigncG9wdXBSbURhYkxpbmtTdW1tYXJ5JywgcG9wdXBTdHJpbmcoJ2RlZmF1bHRwb3B1cFJtRGFiTGlua1N1bW1hcnknKSk7XG5cdFx0Ly8gbWlzY1xuXHRcdG5ld09wdGlvbigncG9wdXBIaXN0b3J5TGltaXQnLCA1MCk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cEZpbHRlcnMnLCBbXG5cdFx0XHRwb3B1cEZpbHRlclN0dWJEZXRlY3QsXG5cdFx0XHRwb3B1cEZpbHRlckRpc2FtYmlnRGV0ZWN0LFxuXHRcdFx0cG9wdXBGaWx0ZXJQYWdlU2l6ZSxcblx0XHRcdHBvcHVwRmlsdGVyQ291bnRMaW5rcyxcblx0XHRcdHBvcHVwRmlsdGVyQ291bnRJbWFnZXMsXG5cdFx0XHRwb3B1cEZpbHRlckNvdW50Q2F0ZWdvcmllcyxcblx0XHRcdHBvcHVwRmlsdGVyTGFzdE1vZGlmaWVkLFxuXHRcdF0pO1xuXHRcdG5ld09wdGlvbignZXh0cmFQb3B1cEZpbHRlcnMnLCBbXSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cE9uRWRpdFNlbGVjdGlvbicsICdjdXJzb3InKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwUHJldmlld0hpc3RvcnknLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwSW1hZ2VMaW5rcycsIHRydWUpO1xuXHRcdG5ld09wdGlvbigncG9wdXBDYXRlZ29yeU1lbWJlcnMnLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwVXNlckluZm8nLCB0cnVlKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwSGlzdG9yeVByZXZpZXdMaW1pdCcsIDI1KTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwQ29udHJpYnNQcmV2aWV3TGltaXQnLCAyNSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cFJldkRlbFVybCcsIG51bGwpOyAvLyDnp7vpmaTmjIflkJFlbndpa2nnmoTpk77mjqVcblx0XHRuZXdPcHRpb24oJ3BvcHVwU2hvd0dlbmRlcicsIHRydWUpO1xuXHRcdC8vIG5ldyB3aW5kb3dzXG5cdFx0bmV3T3B0aW9uKCdwb3B1cE5ld1dpbmRvd3MnLCBmYWxzZSk7XG5cdFx0bmV3T3B0aW9uKCdwb3B1cExpbmtzTmV3V2luZG93Jywge2xhc3RDb250cmliOiB0cnVlLCBzaW5jZU1lOiB0cnVlfSk7XG5cdFx0Ly8gcmVnZXhwc1xuXHRcdG5ld09wdGlvbihcblx0XHRcdCdwb3B1cERhYlJlZ2V4cCcsXG5cdFx0XHRTdHJpbmcucmF3YFxce1xce1xccyooZChhYnxpc2FtYihpZyh1YXRpb24pPyk/KXwoKChnZW98aG58cm9hZD98c2Nob29sfG51bWJlcilkaXMpfFsyMzRdW2xjXVthY3ddfChyb2FkfHNoaXApaW5kZXgpKVxccyooXFx8W159XSopP1xcfVxcfXxpcyBhIC4qZGlzYW1iaWd1YXRpb24uKnBhZ2VgXG5cdFx0KTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwQW5jaG9yUmVnZXhwJywgJ2FuY2hvcnM/Jyk7IC8vIGhvdyB0byBpZGVudGlmeSBhbiBhbmNob3JzIHRlbXBsYXRlXG5cdFx0bmV3T3B0aW9uKCdwb3B1cFN0dWJSZWdleHAnLCAnKHNlY3QpP3N0dWJbfV1bfV18VGhpcyAuKi1yZWxhdGVkIGFydGljbGUgaXMgYSAuKnN0dWInKTtcblx0XHRuZXdPcHRpb24oJ3BvcHVwSW1hZ2VWYXJzUmVnZXhwJywgJ2ltYWdlfGltYWdlXyg/OmZpbGV8c2t5bGluZXxuYW1lfGZsYWd8c2VhbCl8Y292ZXJ8YmFkZ2V8bG9nbycpO1xuXHR9O1xuXHQvLyBFTkRGSUxFOiBvcHRpb25zLmpzXG5cdC8vIFNUQVJURklMRTogc3RyaW5ncy5qc1xuXHQvLyBUcmFuc2xhdGFibGUgc3RyaW5nc1xuXHQvL1xuXHQvLyBTZWUgaW5zdHJ1Y3Rpb25zIGF0XG5cdC8vIHtAbGluayBodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9XaWtpcGVkaWE6VG9vbHMvTmF2aWdhdGlvbl9wb3B1cHMvVHJhbnNsYXRpb259XG5cdHBnLnN0cmluZyA9IHtcblx0XHQvLyBzdW1tYXJ5IGRhdGEsIHNlYXJjaGluZyBldGMuXG5cdFx0YXJ0aWNsZTogJ2FydGljbGUnLFxuXHRcdGNhdGVnb3J5OiAnY2F0ZWdvcnknLFxuXHRcdGNhdGVnb3JpZXM6ICdjYXRlZ29yaWVzJyxcblx0XHRpbWFnZTogJ2ltYWdlJyxcblx0XHRpbWFnZXM6ICdpbWFnZXMnLFxuXHRcdHN0dWI6ICdzdHViJyxcblx0XHQnc2VjdGlvbiBzdHViJzogJ3NlY3Rpb24gc3R1YicsXG5cdFx0J0VtcHR5IHBhZ2UnOiAnRW1wdHkgcGFnZScsXG5cdFx0a0I6ICdrQicsXG5cdFx0Ynl0ZXM6ICdieXRlcycsXG5cdFx0ZGF5OiAnZGF5Jyxcblx0XHRkYXlzOiAnZGF5cycsXG5cdFx0aG91cjogJ2hvdXInLFxuXHRcdGhvdXJzOiAnaG91cnMnLFxuXHRcdG1pbnV0ZTogJ21pbnV0ZScsXG5cdFx0bWludXRlczogJ21pbnV0ZXMnLFxuXHRcdHNlY29uZDogJ3NlY29uZCcsXG5cdFx0c2Vjb25kczogJ3NlY29uZHMnLFxuXHRcdHdlZWs6ICd3ZWVrJyxcblx0XHR3ZWVrczogJ3dlZWtzJyxcblx0XHRzZWFyY2g6ICdzZWFyY2gnLFxuXHRcdFNlYXJjaEhpbnQ6ICdGaW5kIEVuZ2xpc2ggV2lraXBlZGlhIGFydGljbGVzIGNvbnRhaW5pbmcgJXMnLFxuXHRcdHdlYjogJ3dlYicsXG5cdFx0Z2xvYmFsOiAnZ2xvYmFsJyxcblx0XHQvLyBhcnRpY2xlLXJlbGF0ZWQgYWN0aW9ucyBhbmQgaW5mb1xuXHRcdC8vIChzb21lIGFjdGlvbnMgYWxzbyBhcHBseSB0byB1c2VyIHBhZ2VzKVxuXHRcdGFjdGlvbnM6ICdhY3Rpb25zJyxcblx0XHRwb3B1cHNNZW51OiAncG9wdXBzJyxcblx0XHR0b2dnbGVQcmV2aWV3c0hpbnQ6ICdUb2dnbGUgcHJldmlldyBnZW5lcmF0aW9uIGluIHBvcHVwcyBvbiB0aGlzIHBhZ2UnLFxuXHRcdCdlbmFibGUgcHJldmlld3MnOiAnZW5hYmxlIHByZXZpZXdzJyxcblx0XHQnZGlzYWJsZSBwcmV2aWV3cyc6ICdkaXNhYmxlIHByZXZpZXdzJyxcblx0XHQndG9nZ2xlIHByZXZpZXdzJzogJ3RvZ2dsZSBwcmV2aWV3cycsXG5cdFx0J3Nob3cgcHJldmlldyc6ICdzaG93IHByZXZpZXcnLFxuXHRcdHJlc2V0OiAncmVzZXQnLFxuXHRcdCdtb3JlLi4uJzogJ21vcmUuLi4nLFxuXHRcdGRpc2FibGU6ICdkaXNhYmxlIHBvcHVwcycsXG5cdFx0ZGlzYWJsZVBvcHVwc0hpbnQ6ICdEaXNhYmxlIHBvcHVwcyBvbiB0aGlzIHBhZ2UuIFJlbG9hZCBwYWdlIHRvIHJlLWVuYWJsZS4nLFxuXHRcdGhpc3RvcnlmZWVkSGludDogJ1JTUyBmZWVkIG9mIHJlY2VudCBjaGFuZ2VzIHRvIHRoaXMgcGFnZScsXG5cdFx0cHVyZ2VQb3B1cHNIaW50OiAnUmVzZXQgcG9wdXBzLCBjbGVhcmluZyBhbGwgY2FjaGVkIHBvcHVwIGRhdGEuJyxcblx0XHRQb3B1cHNIaW50OiAnUmVzZXQgcG9wdXBzLCBjbGVhcmluZyBhbGwgY2FjaGVkIHBvcHVwIGRhdGEuJyxcblx0XHRzcGFjZWJhcjogJ3NwYWNlJyxcblx0XHR2aWV3OiAndmlldycsXG5cdFx0J3ZpZXcgYXJ0aWNsZSc6ICd2aWV3IGFydGljbGUnLFxuXHRcdHZpZXdIaW50OiAnR28gdG8gJXMnLFxuXHRcdHRhbGs6ICd0YWxrJyxcblx0XHQndGFsayBwYWdlJzogJ3RhbGsgcGFnZScsXG5cdFx0J3RoaXMmbmJzcDtyZXZpc2lvbic6ICd0aGlzJm5ic3A7cmV2aXNpb24nLFxuXHRcdCdyZXZpc2lvbiAlcyBvZiAlcyc6ICdyZXZpc2lvbiAlcyBvZiAlcycsXG5cdFx0J1JldmlzaW9uICVzIG9mICVzJzogJ1JldmlzaW9uICVzIG9mICVzJyxcblx0XHQndGhlIHJldmlzaW9uIHByaW9yIHRvIHJldmlzaW9uICVzIG9mICVzJzogJ3RoZSByZXZpc2lvbiBwcmlvciB0byByZXZpc2lvbiAlcyBvZiAlcycsXG5cdFx0J1RvZ2dsZSBpbWFnZSBzaXplJzogJ0NsaWNrIHRvIHRvZ2dsZSBpbWFnZSBzaXplJyxcblx0XHRkZWw6ICdkZWwnLFxuXHRcdGRlbGV0ZTogJ2RlbGV0ZScsXG5cdFx0ZGVsZXRlSGludDogJ0RlbGV0ZSAlcycsXG5cdFx0dW5kZWxldGVTaG9ydDogJ3VuJyxcblx0XHRVbmRlbGV0ZUhpbnQ6ICdTaG93IHRoZSBkZWxldGlvbiBoaXN0b3J5IGZvciAlcycsXG5cdFx0cHJvdGVjdDogJ3Byb3RlY3QnLFxuXHRcdHByb3RlY3RIaW50OiAnUmVzdHJpY3QgZWRpdGluZyByaWdodHMgdG8gJXMnLFxuXHRcdHVucHJvdGVjdFNob3J0OiAndW4nLFxuXHRcdHVucHJvdGVjdEhpbnQ6ICdBbGxvdyAlcyB0byBiZSBlZGl0ZWQgYnkgYW55b25lIGFnYWluJyxcblx0XHQnc2VuZCB0aGFua3MnOiAnc2VuZCB0aGFua3MnLFxuXHRcdFRoYW5rc0hpbnQ6ICdTZW5kIGEgdGhhbmsgeW91IG5vdGlmaWNhdGlvbiB0byB0aGlzIHVzZXInLFxuXHRcdG1vdmU6ICdtb3ZlJyxcblx0XHQnbW92ZSBwYWdlJzogJ21vdmUgcGFnZScsXG5cdFx0TW92ZXBhZ2VIaW50OiAnQ2hhbmdlIHRoZSB0aXRsZSBvZiAlcycsXG5cdFx0ZWRpdDogJ2VkaXQnLFxuXHRcdCdlZGl0IGFydGljbGUnOiAnZWRpdCBhcnRpY2xlJyxcblx0XHRlZGl0SGludDogJ0NoYW5nZSB0aGUgY29udGVudCBvZiAlcycsXG5cdFx0J2VkaXQgdGFsayc6ICdlZGl0IHRhbGsnLFxuXHRcdG5ldzogJ25ldycsXG5cdFx0J25ldyB0b3BpYyc6ICduZXcgdG9waWMnLFxuXHRcdG5ld1NlY3Rpb25IaW50OiAnU3RhcnQgYSBuZXcgc2VjdGlvbiBvbiAlcycsXG5cdFx0J251bGwgZWRpdCc6ICdudWxsIGVkaXQnLFxuXHRcdG51bGxFZGl0SGludDogJ1N1Ym1pdCBhbiBlZGl0IHRvICVzLCBtYWtpbmcgbm8gY2hhbmdlcyAnLFxuXHRcdGhpc3Q6ICdoaXN0Jyxcblx0XHRoaXN0b3J5OiAnaGlzdG9yeScsXG5cdFx0aGlzdG9yeUhpbnQ6ICdMaXN0IHRoZSBjaGFuZ2VzIG1hZGUgdG8gJXMnLFxuXHRcdGxhc3Q6ICdwcmV2Jyxcblx0XHRsYXN0RWRpdDogJ2xhc3RFZGl0Jyxcblx0XHQnbWFyayBwYXRyb2xsZWQnOiAnbWFyayBwYXRyb2xsZWQnLFxuXHRcdG1hcmtwYXRyb2xsZWRIaW50OiAnTWFyayB0aGlzIGVkaXQgYXMgcGF0cm9sbGVkJyxcblx0XHQnQ291bGQgbm90IG1hcmtlZCB0aGlzIGVkaXQgYXMgcGF0cm9sbGVkJzogJ0NvdWxkIG5vdCBtYXJrZWQgdGhpcyBlZGl0IGFzIHBhdHJvbGxlZCcsXG5cdFx0J3Nob3cgbGFzdCBlZGl0JzogJ21vc3QgcmVjZW50IGVkaXQnLFxuXHRcdCdTaG93IHRoZSBsYXN0IGVkaXQnOiAnU2hvdyB0aGUgZWZmZWN0cyBvZiB0aGUgbW9zdCByZWNlbnQgY2hhbmdlJyxcblx0XHRsYXN0Q29udHJpYjogJ2xhc3RDb250cmliJyxcblx0XHQnbGFzdCBzZXQgb2YgZWRpdHMnOiAnbGF0ZXN0IGVkaXRzJyxcblx0XHRsYXN0Q29udHJpYkhpbnQ6ICdTaG93IHRoZSBuZXQgZWZmZWN0IG9mIGNoYW5nZXMgbWFkZSBieSB0aGUgbGFzdCBlZGl0b3InLFxuXHRcdGN1cjogJ2N1cicsXG5cdFx0ZGlmZkN1cjogJ2RpZmZDdXInLFxuXHRcdCdTaG93IGNoYW5nZXMgc2luY2UgcmV2aXNpb24gJXMnOiAnU2hvdyBjaGFuZ2VzIHNpbmNlIHJldmlzaW9uICVzJyxcblx0XHQnJXMgb2xkJzogJyVzIG9sZCcsXG5cdFx0b2xkRWRpdDogJ29sZEVkaXQnLFxuXHRcdHB1cmdlOiAncHVyZ2UnLFxuXHRcdHB1cmdlSGludDogJ0RlbWFuZCBhIGZyZXNoIGNvcHkgb2YgJXMnLFxuXHRcdHJhdzogJ3NvdXJjZScsXG5cdFx0cmF3SGludDogJ0Rvd25sb2FkIHRoZSBzb3VyY2Ugb2YgJXMnLFxuXHRcdHJlbmRlcjogJ3NpbXBsZScsXG5cdFx0cmVuZGVySGludDogJ1Nob3cgYSBwbGFpbiBIVE1MIHZlcnNpb24gb2YgJXMnLFxuXHRcdCdTaG93IHRoZSBlZGl0IG1hZGUgdG8gZ2V0IHJldmlzaW9uJzogJ1Nob3cgdGhlIGVkaXQgbWFkZSB0byBnZXQgcmV2aXNpb24nLFxuXHRcdHNpbmNlTWU6ICdzaW5jZU1lJyxcblx0XHQnY2hhbmdlcyBzaW5jZSBtaW5lJzogJ2RpZmYgbXkgZWRpdCcsXG5cdFx0c2luY2VNZUhpbnQ6ICdTaG93IGNoYW5nZXMgc2luY2UgbXkgbGFzdCBlZGl0Jyxcblx0XHRcIkNvdWxkbid0IGZpbmQgYW4gZWRpdCBieSAlc1xcbmluIHRoZSBsYXN0ICVzIGVkaXRzIHRvXFxuJXNcIjpcblx0XHRcdFwiQ291bGRuJ3QgZmluZCBhbiBlZGl0IGJ5ICVzXFxuaW4gdGhlIGxhc3QgJXMgZWRpdHMgdG9cXG4lc1wiLFxuXHRcdGVkczogJ2VkcycsXG5cdFx0ZWRpdG9yczogJ2VkaXRvcnMnLFxuXHRcdGVkaXRvckxpc3RIaW50OiAnTGlzdCB0aGUgdXNlcnMgd2hvIGhhdmUgZWRpdGVkICVzJyxcblx0XHRyZWxhdGVkOiAncmVsYXRlZCcsXG5cdFx0cmVsYXRlZENoYW5nZXM6ICdyZWxhdGVkQ2hhbmdlcycsXG5cdFx0J3JlbGF0ZWQgY2hhbmdlcyc6ICdyZWxhdGVkIGNoYW5nZXMnLFxuXHRcdFJlY2VudGNoYW5nZXNsaW5rZWRIaW50OiAnU2hvdyBjaGFuZ2VzIGluIGFydGljbGVzIHJlbGF0ZWQgdG8gJXMnLFxuXHRcdGVkaXRPbGQ6ICdlZGl0T2xkJyxcblx0XHRydjogJ3J2Jyxcblx0XHRyZXZlcnQ6ICdyZXZlcnQnLFxuXHRcdHJldmVydEhpbnQ6ICdSZXZlcnQgdG8gJXMnLFxuXHRcdGRlZmF1bHRwb3B1cFJldmlld2VkU3VtbWFyeTpcblx0XHRcdCdBY2NlcHRlZCBieSByZXZpZXdpbmcgdGhlIFtbU3BlY2lhbDpkaWZmLyVzLyVzfGRpZmZlcmVuY2VdXSBiZXR3ZWVuIHRoaXMgdmVyc2lvbiBhbmQgcHJldmlvdXNseSBhY2NlcHRlZCB2ZXJzaW9uIHVzaW5nIFtbUHJvamVjdDpOYXZpZ2F0aW9uX3BvcHVwc3xwb3B1cHNdXScsXG5cdFx0ZGVmYXVsdHBvcHVwUmVkbGlua1N1bW1hcnk6ICdSZW1vdmluZyBsaW5rIHRvIGVtcHR5IHBhZ2UgW1slc11dIHVzaW5nIFtbUHJvamVjdDpOYXZpZ2F0aW9uX3BvcHVwc3xwb3B1cHNdXScsXG5cdFx0ZGVmYXVsdHBvcHVwRml4RGFic1N1bW1hcnk6ICdEaXNhbWJpZ3VhdGUgW1slc11dIHRvIFtbJXNdXSB1c2luZyBbW1Byb2plY3Q6TmF2aWdhdGlvbl9wb3B1cHN8cG9wdXBzXV0nLFxuXHRcdGRlZmF1bHRwb3B1cEZpeFJlZGlyc1N1bW1hcnk6XG5cdFx0XHQnUmVkaXJlY3QgYnlwYXNzIGZyb20gW1slc11dIHRvIFtbJXNdXSB1c2luZyBbW1Byb2plY3Q6TmF2aWdhdGlvbl9wb3B1cHN8cG9wdXBzXV0nLFxuXHRcdGRlZmF1bHRwb3B1cEV4dGVuZGVkUmV2ZXJ0U3VtbWFyeTpcblx0XHRcdCdSZXZlcnQgdG8gcmV2aXNpb24gZGF0ZWQgJXMgYnkgJXMsIG9sZGlkICVzIHVzaW5nIFtbUHJvamVjdDpOYXZpZ2F0aW9uX3BvcHVwc3xwb3B1cHNdXScsXG5cdFx0ZGVmYXVsdHBvcHVwUmV2ZXJ0VG9QcmV2aW91c1N1bW1hcnk6XG5cdFx0XHQnUmV2ZXJ0IHRvIHRoZSByZXZpc2lvbiBwcmlvciB0byByZXZpc2lvbiAlcyB1c2luZyBbW1Byb2plY3Q6TmF2aWdhdGlvbl9wb3B1cHN8cG9wdXBzXV0nLFxuXHRcdGRlZmF1bHRwb3B1cFJldmVydFN1bW1hcnk6ICdSZXZlcnQgdG8gcmV2aXNpb24gJXMgdXNpbmcgW1tQcm9qZWN0Ok5hdmlnYXRpb25fcG9wdXBzfHBvcHVwc11dJyxcblx0XHRkZWZhdWx0cG9wdXBRdWVyaWVkUmV2ZXJ0VG9QcmV2aW91c1N1bW1hcnk6XG5cdFx0XHQnUmV2ZXJ0IHRvIHRoZSByZXZpc2lvbiBwcmlvciB0byByZXZpc2lvbiAkMSBkYXRlZCAkMiBieSAkMyB1c2luZyBbW1Byb2plY3Q6TmF2aWdhdGlvbl9wb3B1cHN8cG9wdXBzXV0nLFxuXHRcdGRlZmF1bHRwb3B1cFF1ZXJpZWRSZXZlcnRTdW1tYXJ5OlxuXHRcdFx0J1JldmVydCB0byByZXZpc2lvbiAkMSBkYXRlZCAkMiBieSAkMyB1c2luZyBbW1Byb2plY3Q6TmF2aWdhdGlvbl9wb3B1cHN8cG9wdXBzXV0nLFxuXHRcdGRlZmF1bHRwb3B1cFJtRGFiTGlua1N1bW1hcnk6ICdSZW1vdmUgbGluayB0byBkYWIgcGFnZSBbWyVzXV0gdXNpbmcgW1tQcm9qZWN0Ok5hdmlnYXRpb25fcG9wdXBzfHBvcHVwc11dJyxcblx0XHRSZWRpcmVjdHM6ICdSZWRpcmVjdHMnLFxuXHRcdCcgdG8gJzogJyB0byAnLFxuXHRcdCdCeXBhc3MgcmVkaXJlY3QnOiAnQnlwYXNzIHJlZGlyZWN0Jyxcblx0XHQnRml4IHRoaXMgcmVkaXJlY3QnOiAnRml4IHRoaXMgcmVkaXJlY3QnLFxuXHRcdGRpc2FtYmlnOiAnZGlzYW1iaWcnLFxuXHRcdGRpc2FtYmlnSGludDogJ0Rpc2FtYmlndWF0ZSB0aGlzIGxpbmsgdG8gW1slc11dJyxcblx0XHQnQ2xpY2sgdG8gZGlzYW1iaWd1YXRlIHRoaXMgbGluayB0bzonOiAnQ2xpY2sgdG8gZGlzYW1iaWd1YXRlIHRoaXMgbGluayB0bzonLFxuXHRcdCdyZW1vdmUgdGhpcyBsaW5rJzogJ3JlbW92ZSB0aGlzIGxpbmsnLFxuXHRcdCdyZW1vdmUgYWxsIGxpbmtzIHRvIHRoaXMgcGFnZSBmcm9tIHRoaXMgYXJ0aWNsZSc6ICdyZW1vdmUgYWxsIGxpbmtzIHRvIHRoaXMgcGFnZSBmcm9tIHRoaXMgYXJ0aWNsZScsXG5cdFx0J3JlbW92ZSBhbGwgbGlua3MgdG8gdGhpcyBkaXNhbWJpZyBwYWdlIGZyb20gdGhpcyBhcnRpY2xlJzpcblx0XHRcdCdyZW1vdmUgYWxsIGxpbmtzIHRvIHRoaXMgZGlzYW1iaWcgcGFnZSBmcm9tIHRoaXMgYXJ0aWNsZScsXG5cdFx0bWFpbmxpbms6ICdtYWlubGluaycsXG5cdFx0d2lraUxpbms6ICd3aWtpTGluaycsXG5cdFx0d2lraUxpbmtzOiAnd2lraUxpbmtzJyxcblx0XHQnbGlua3MgaGVyZSc6ICdsaW5rcyBoZXJlJyxcblx0XHR3aGF0TGlua3NIZXJlOiAnd2hhdExpbmtzSGVyZScsXG5cdFx0J3doYXQgbGlua3MgaGVyZSc6ICd3aGF0IGxpbmtzIGhlcmUnLFxuXHRcdFdoYXRsaW5rc2hlcmVIaW50OiAnTGlzdCB0aGUgcGFnZXMgdGhhdCBhcmUgaHlwZXJsaW5rZWQgdG8gJXMnLFxuXHRcdHVud2F0Y2hTaG9ydDogJ3VuJyxcblx0XHR3YXRjaFRoaW5neTogJ3dhdGNoJyxcblx0XHR3YXRjaEhpbnQ6ICdBZGQgJXMgdG8gbXkgd2F0Y2hsaXN0Jyxcblx0XHR1bndhdGNoSGludDogJ1JlbW92ZSAlcyBmcm9tIG15IHdhdGNobGlzdCcsXG5cdFx0J09ubHkgZm91bmQgb25lIGVkaXRvcjogJXMgbWFkZSAlcyBlZGl0cyc6ICdPbmx5IGZvdW5kIG9uZSBlZGl0b3I6ICVzIG1hZGUgJXMgZWRpdHMnLFxuXHRcdCclcyBzZWVtcyB0byBiZSB0aGUgbGFzdCBlZGl0b3IgdG8gdGhlIHBhZ2UgJXMnOiAnJXMgc2VlbXMgdG8gYmUgdGhlIGxhc3QgZWRpdG9yIHRvIHRoZSBwYWdlICVzJyxcblx0XHRyc3M6ICdyc3MnLFxuXHRcdC8vIGRpZmYgcHJldmlld3Ncblx0XHQnRGlmZiB0cnVuY2F0ZWQgZm9yIHBlcmZvcm1hbmNlIHJlYXNvbnMnOiAnRGlmZiB0cnVuY2F0ZWQgZm9yIHBlcmZvcm1hbmNlIHJlYXNvbnMnLFxuXHRcdCdPbGQgcmV2aXNpb24nOiAnT2xkIHJldmlzaW9uJyxcblx0XHQnTmV3IHJldmlzaW9uJzogJ05ldyByZXZpc2lvbicsXG5cdFx0J1NvbWV0aGluZyB3ZW50IHdyb25nIDotKCc6ICdTb21ldGhpbmcgd2VudCB3cm9uZyA6LSgnLFxuXHRcdCdFbXB0eSByZXZpc2lvbiwgbWF5YmUgbm9uLWV4aXN0ZW50JzogJ0VtcHR5IHJldmlzaW9uLCBtYXliZSBub24tZXhpc3RlbnQnLFxuXHRcdCdVbmtub3duIGRhdGUnOiAnVW5rbm93biBkYXRlJyxcblx0XHQvLyBvdGhlciBzcGVjaWFsIHByZXZpZXdzXG5cdFx0J0VtcHR5IGNhdGVnb3J5JzogJ0VtcHR5IGNhdGVnb3J5Jyxcblx0XHQnQ2F0ZWdvcnkgbWVtYmVycyAoJXMgc2hvd24pJzogJ0NhdGVnb3J5IG1lbWJlcnMgKCVzIHNob3duKScsXG5cdFx0J05vIGltYWdlIGxpbmtzIGZvdW5kJzogJ05vIGltYWdlIGxpbmtzIGZvdW5kJyxcblx0XHQnRmlsZSBsaW5rcyc6ICdGaWxlIGxpbmtzJyxcblx0XHQnTm8gaW1hZ2UgZm91bmQnOiAnTm8gaW1hZ2UgZm91bmQnLFxuXHRcdCdJbWFnZSBmcm9tIENvbW1vbnMnOiAnSW1hZ2UgZnJvbSBDb21tb25zJyxcblx0XHQnRGVzY3JpcHRpb24gcGFnZSc6ICdEZXNjcmlwdGlvbiBwYWdlJyxcblx0XHQnQWx0IHRleHQ6JzogJ0FsdCB0ZXh0OicsXG5cdFx0cmV2ZGVsOiAnSGlkZGVuIHJldmlzaW9uJyxcblx0XHQvLyB1c2VyLXJlbGF0ZWQgYWN0aW9ucyBhbmQgaW5mb1xuXHRcdHVzZXI6ICd1c2VyJyxcblx0XHQndXNlciZuYnNwO3BhZ2UnOiAndXNlciZuYnNwO3BhZ2UnLFxuXHRcdCd1c2VyIHRhbGsnOiAndXNlciB0YWxrJyxcblx0XHQnZWRpdCB1c2VyIHRhbGsnOiAnZWRpdCB1c2VyIHRhbGsnLFxuXHRcdCdsZWF2ZSBjb21tZW50JzogJ2xlYXZlIGNvbW1lbnQnLFxuXHRcdGVtYWlsOiAnZW1haWwnLFxuXHRcdCdlbWFpbCB1c2VyJzogJ2VtYWlsIHVzZXInLFxuXHRcdEVtYWlsdXNlckhpbnQ6ICdTZW5kIGFuIGVtYWlsIHRvICVzJyxcblx0XHRzcGFjZTogJ3NwYWNlJyxcblx0XHRQcmVmaXhJbmRleEhpbnQ6ICdTaG93IHBhZ2VzIGluIHRoZSB1c2Vyc3BhY2Ugb2YgJXMnLFxuXHRcdGNvdW50OiAnY291bnQnLFxuXHRcdCdlZGl0IGNvdW50ZXInOiAnZWRpdCBjb3VudGVyJyxcblx0XHRlZGl0Q291bnRlckxpbmtIaW50OiAnQ291bnQgdGhlIGNvbnRyaWJ1dGlvbnMgbWFkZSBieSAlcycsXG5cdFx0Y29udHJpYnM6ICdjb250cmlicycsXG5cdFx0Y29udHJpYnV0aW9uczogJ2NvbnRyaWJ1dGlvbnMnLFxuXHRcdGRlbGV0ZWRDb250cmliczogJ2RlbGV0ZWQgY29udHJpYnV0aW9ucycsXG5cdFx0RGVsZXRlZGNvbnRyaWJ1dGlvbnNIaW50OiAnTGlzdCBkZWxldGVkIGVkaXRzIG1hZGUgYnkgJXMnLFxuXHRcdENvbnRyaWJ1dGlvbnNIaW50OiAnTGlzdCB0aGUgY29udHJpYnV0aW9ucyBtYWRlIGJ5ICVzJyxcblx0XHRsb2c6ICdsb2cnLFxuXHRcdCd1c2VyIGxvZyc6ICd1c2VyIGxvZycsXG5cdFx0dXNlckxvZ0hpbnQ6IFwiU2hvdyAlcydzIHVzZXIgbG9nXCIsXG5cdFx0YXJpbjogJ0FSSU4gbG9va3VwJyxcblx0XHQnTG9vayB1cCAlcyBpbiBBUklOIHdob2lzIGRhdGFiYXNlJzogJ0xvb2sgdXAgJXMgaW4gdGhlIEFSSU4gd2hvaXMgZGF0YWJhc2UnLFxuXHRcdHVuYmxvY2tTaG9ydDogJ3VuJyxcblx0XHRibG9jazogJ2Jsb2NrJyxcblx0XHQnYmxvY2sgdXNlcic6ICdibG9jayB1c2VyJyxcblx0XHRJcGJsb2NrbGlzdEhpbnQ6ICdVbmJsb2NrICVzJyxcblx0XHRCbG9ja2lwSGludDogJ1ByZXZlbnQgJXMgZnJvbSBlZGl0aW5nJyxcblx0XHQnYmxvY2sgbG9nJzogJ2Jsb2NrIGxvZycsXG5cdFx0YmxvY2tMb2dIaW50OiAnU2hvdyB0aGUgYmxvY2sgbG9nIGZvciAlcycsXG5cdFx0cHJvdGVjdExvZ0hpbnQ6ICdTaG93IHRoZSBwcm90ZWN0aW9uIGxvZyBmb3IgJXMnLFxuXHRcdHBhZ2VMb2dIaW50OiAnU2hvdyB0aGUgcGFnZSBsb2cgZm9yICVzJyxcblx0XHRkZWxldGVMb2dIaW50OiAnU2hvdyB0aGUgZGVsZXRpb24gbG9nIGZvciAlcycsXG5cdFx0J0ludmFsaWQgJXMgJXMnOiAnVGhlIG9wdGlvbiAlcyBpcyBpbnZhbGlkOiAlcycsXG5cdFx0J05vIGJhY2tsaW5rcyBmb3VuZCc6ICdObyBiYWNrbGlua3MgZm91bmQnLFxuXHRcdCcgYW5kIG1vcmUnOiAnIGFuZCBtb3JlJyxcblx0XHR1bmRvOiAndW5kbycsXG5cdFx0dW5kb0hpbnQ6ICd1bmRvIHRoaXMgZWRpdCcsXG5cdFx0J0Rvd25sb2FkIHByZXZpZXcgZGF0YSc6ICdEb3dubG9hZCBwcmV2aWV3IGRhdGEnLFxuXHRcdCdJbnZhbGlkIG9yIElQIHVzZXInOiAnSW52YWxpZCBvciBJUCB1c2VyJyxcblx0XHQnTm90IGEgcmVnaXN0ZXJlZCB1c2VybmFtZSc6ICdOb3QgYSByZWdpc3RlcmVkIHVzZXJuYW1lJyxcblx0XHRCTE9DS0VEOiAnQkxPQ0tFRCcsXG5cdFx0J0hhcyBibG9ja3MnOiAnSGFzIGJsb2NrcycsXG5cdFx0JyBlZGl0cyBzaW5jZTogJzogJyBlZGl0cyBzaW5jZTogJyxcblx0XHQnbGFzdCBlZGl0IG9uICc6ICdsYXN0IGVkaXQgb24gJyxcblx0XHQnaGUvaGltJzogJ2hlL2hpbScsXG5cdFx0J3NoZS9oZXInOiAnc2hlL2hlcicsXG5cdFx0Ly8gQXV0b2VkaXRpbmdcblx0XHQnRW50ZXIgYSBub24tZW1wdHkgZWRpdCBzdW1tYXJ5IG9yIHByZXNzIGNhbmNlbCB0byBhYm9ydCc6XG5cdFx0XHQnRW50ZXIgYSBub24tZW1wdHkgZWRpdCBzdW1tYXJ5IG9yIHByZXNzIGNhbmNlbCB0byBhYm9ydCcsXG5cdFx0J0ZhaWxlZCB0byBnZXQgcmV2aXNpb24gaW5mb3JtYXRpb24sIHBsZWFzZSBlZGl0IG1hbnVhbGx5Llxcblxcbic6XG5cdFx0XHQnRmFpbGVkIHRvIGdldCByZXZpc2lvbiBpbmZvcm1hdGlvbiwgcGxlYXNlIGVkaXQgbWFudWFsbHkuXFxuXFxuJyxcblx0XHQnVGhlICVzIGJ1dHRvbiBoYXMgYmVlbiBhdXRvbWF0aWNhbGx5IGNsaWNrZWQuIFBsZWFzZSB3YWl0IGZvciB0aGUgbmV4dCBwYWdlIHRvIGxvYWQuJzpcblx0XHRcdCdUaGUgJXMgYnV0dG9uIGhhcyBiZWVuIGF1dG9tYXRpY2FsbHkgY2xpY2tlZC4gUGxlYXNlIHdhaXQgZm9yIHRoZSBuZXh0IHBhZ2UgdG8gbG9hZC4nLFxuXHRcdCdDb3VsZCBub3QgZmluZCBidXR0b24gJXMuIFBsZWFzZSBjaGVjayB0aGUgc2V0dGluZ3MgaW4geW91ciBqYXZhc2NyaXB0IGZpbGUuJzpcblx0XHRcdCdDb3VsZCBub3QgZmluZCBidXR0b24gJXMuIFBsZWFzZSBjaGVjayB0aGUgc2V0dGluZ3MgaW4geW91ciBqYXZhc2NyaXB0IGZpbGUuJyxcblx0XHQvLyBQb3B1cHMgc2V0dXBcblx0XHQnT3BlbiBmdWxsLXNpemUgaW1hZ2UnOiAnT3BlbiBmdWxsLXNpemUgaW1hZ2UnLFxuXHRcdGF1dG9lZGl0X3ZlcnNpb246ICducDIwMTQwNDE2Jyxcblx0fTtcblx0Y29uc3QgcG9wdXBTdHJpbmcgPSAoc3RyKSA9PiB7XG5cdFx0aWYgKG1lc3NhZ2UgIT09IHVuZGVmaW5lZCAmJiBtZXNzYWdlICYmIG1lc3NhZ2Vbc3RyXSkge1xuXHRcdFx0cmV0dXJuIG1lc3NhZ2Vbc3RyXTtcblx0XHR9XG5cdFx0aWYgKHBnLnN0cmluZ1tzdHJdKSB7XG5cdFx0XHRyZXR1cm4gcGcuc3RyaW5nW3N0cl07XG5cdFx0fVxuXHRcdHJldHVybiBzdHI7XG5cdH07XG5cdGNvbnN0IHRwcmludGYgPSAoc3RyLCBzdWJzKSA9PiB7XG5cdFx0aWYgKHR5cGVvZiBzdWJzICE9PSB0eXBlb2YgW10pIHtcblx0XHRcdHN1YnMgPSBbc3Vic107XG5cdFx0fVxuXHRcdHJldHVybiBzaW1wbGVQcmludGYocG9wdXBTdHJpbmcoc3RyKSwgc3Vicyk7XG5cdH07XG5cdC8vIEVOREZJTEU6IHN0cmluZ3MuanNcblx0Ly8gU1RBUlRGSUxFOiBydW4uanNcblx0Ly8gUnVuIHRoaW5nc1xuXHQvLyBGb3Igc29tZSByZWFzb24gcG9wdXBzIHJlcXVpcmVzIGEgZnVsbHkgbG9hZGVkIHBhZ2UgalF1ZXJ5LnJlYWR5KC4uLikgY2F1c2VzIHByb2JsZW1zIGZvciBzb21lLlxuXHQvLyBUaGUgb2xkIGFkZE9ubG9hZEhvb2sgZGlkIHNvbWV0aGluZyBzaW1pbGFyIHRvIHRoZSBiZWxvd1xuXHRpZiAoZG9jdW1lbnQucmVhZHlTdGF0ZSA9PT0gJ2NvbXBsZXRlJykge1xuXHRcdGF1dG9FZGl0KCk7XG5cdH0gZWxzZSB7XG5cdFx0Ly8gd2lsbCBzZXR1cCBwb3B1cHNcblx0XHQkKHdpbmRvdykub24oJ2xvYWQnLCBhdXRvRWRpdCk7XG5cdH1cblx0Ly8gU3VwcG9ydCBmb3IgTWVkaWFXaWtpJ3MgbGl2ZSBwcmV2aWV3LCBWaXN1YWxFZGl0b3IncyBzYXZlcyBhbmQgRWNobydzIGZseW91dC5cblx0KCgpID0+IHtcblx0XHRsZXQgb25jZSA9IHRydWU7XG5cdFx0Y29uc3QgZHluYW1pY0NvbnRlbnRIYW5kbGVyID0gKCRjb250ZW50KSA9PiB7XG5cdFx0XHQvLyBUcnkgdG8gZGV0ZWN0IHRoZSBob29rIGZpcmVkIG9uIGluaXRpYWwgcGFnZSBsb2FkIGFuZCBkaXNyZWdhcmRcblx0XHRcdC8vIGl0LCB3ZSBhbHJlYWR5IGhvb2sgdG8gb25sb2FkIChwb3NzaWJseSB0byBkaWZmZXJlbnQgcGFydHMgb2Zcblx0XHRcdC8vIHBhZ2UgLSBpdCdzIGNvbmZpZ3VyYWJsZSkgYW5kIHJ1bm5pbmcgdHdpY2UgbWlnaHQgYmUgYmFkLiBVZ2x5Li4uXG5cdFx0XHRpZiAoJGNvbnRlbnQuYXR0cignaWQnKSA9PT0gJ213LWNvbnRlbnQtdGV4dCcgJiYgb25jZSkge1xuXHRcdFx0XHRvbmNlID0gZmFsc2U7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGNvbnN0IHJlZ2lzdGVySG9va3NGb3JWaXNpYmxlTmF2cG9wcyA9ICgpID0+IHtcblx0XHRcdFx0Zm9yIChsZXQgaSA9IDA7IHBnLmN1cnJlbnQubGlua3MgJiYgaSA8IHBnLmN1cnJlbnQubGlua3MubGVuZ3RoOyBpKyspIHtcblx0XHRcdFx0XHRjb25zdCBuYXZwb3AgPSBwZy5jdXJyZW50LmxpbmtzW2ldLm5hdnBvcHVwO1xuXHRcdFx0XHRcdGlmICghbmF2cG9wIHx8ICFuYXZwb3AuaXNWaXNpYmxlKCkpIHtcblx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHROYXZwb3B1cC50cmFja2VyLmFkZEhvb2socG9zQ2hlY2tlckhvb2sobmF2cG9wKSk7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cdFx0XHRjb25zdCBkb0l0ID0gKCkgPT4ge1xuXHRcdFx0XHRyZWdpc3Rlckhvb2tzRm9yVmlzaWJsZU5hdnBvcHMoKTtcblx0XHRcdFx0JGNvbnRlbnQuZWFjaCgoX2luZGV4LCBlbGVtZW50KSA9PiB7XG5cdFx0XHRcdFx0ZWxlbWVudC5yYW5TZXR1cFRvb2x0aXBzQWxyZWFkeSA9IGZhbHNlO1xuXHRcdFx0XHRcdHNldHVwVG9vbHRpcHMoZWxlbWVudCk7XG5cdFx0XHRcdH0pO1xuXHRcdFx0fTtcblx0XHRcdHNldHVwUG9wdXBzKGRvSXQpO1xuXHRcdH07XG5cdFx0Ly8gVGhpcyBob29rIGlzIGFsc28gZmlyZWQgYWZ0ZXIgcGFnZSBsb2FkLlxuXHRcdG13Lmhvb2soJ3dpa2lwYWdlLmNvbnRlbnQnKS5hZGQoZHluYW1pY0NvbnRlbnRIYW5kbGVyKTtcblx0XHRtdy5ob29rKCdleHQuZWNoby5vdmVybGF5LmJlZm9yZVNob3dpbmdPdmVybGF5JykuYWRkKCgkb3ZlcmxheSkgPT4ge1xuXHRcdFx0ZHluYW1pY0NvbnRlbnRIYW5kbGVyKCRvdmVybGF5LmZpbmQoJy5tdy1lY2hvLXN0YXRlJykpO1xuXHRcdH0pO1xuXHR9KSgpO1xuXHQvLyBFTkRGSUxFOiBydW4uanNcbn07XG5cbmV4cG9ydCB7cG9wdXBzfTtcbiIsICJpbXBvcnQgJy4vTmF2aWdhdGlvbl9wb3B1cHMubGVzcyc7XG5pbXBvcnQge3BvcHVwc30gZnJvbSAnLi9tb2R1bGVzL2NvcmUnO1xuXG4kKHBvcHVwcyk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFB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LENBQUM7TUFDRjtBQUNBOEIsa0JBQVlpaUMsSUFBSTtJQUNqQjtBQUVBdmlDLE9BQUcwd0IsS0FBSyxrQkFBa0IsRUFBRWdTLElBQUlOLHFCQUFxQjtBQUNyRHBpQyxPQUFHMHdCLEtBQUssdUNBQXVDLEVBQUVnUyxJQUFLQyxjQUFhO0FBQ2xFUCw0QkFBc0JPLFNBQVM5dUIsS0FBSyxnQkFBZ0IsQ0FBQztJQUN0RCxDQUFDO0VBQ0YsR0FBRztBQUVKOztBQy85UEFELEVBQUV4cUIsTUFBTTsiLAogICJuYW1lcyI6IFsiaW1wb3J0X2V4dF9nYWRnZXQiLCAicmVxdWlyZSIsICJhcGkiLCAiaW5pdE13QXBpIiwgIm1lc3NhZ2UiLCAiYXJ0aWNsZSIsICJ3aW5kb3ciLCAid2dVTFMiLCAiY2F0ZWdvcnkiLCAiY2F0ZWdvcmllcyIsICJpbWFnZSIsICJpbWFnZXMiLCAic3R1YiIsICJrQiIsICJieXRlcyIsICJkYXkiLCAiZGF5cyIsICJob3VyIiwgImhvdXJzIiwgIm1pbnV0ZSIsICJtaW51dGVzIiwgInNlY29uZCIsICJzZWNvbmRzIiwgIndlZWsiLCAid2Vla3MiLCAibW9udGgiLCAibW9udGhzIiwgInllYXIiLCAieWVhcnMiLCAic2VhcmNoIiwgIlNlYXJjaEhpbnQiLCAid2ViIiwgImdsb2JhbCIsICJhY3Rpb25zIiwgInBvcHVwc01lbnUiLCAidG9nZ2xlUHJldmlld3NIaW50IiwgInJlc2V0IiwgImRpc2FibGUiLCAiZGlzYWJsZVBvcHVwc0hpbnQiLCAicHVyZ2VQb3B1cHNIaW50IiwgIlBvcHVwc0hpbnQiLCAic3BhY2ViYXIiLCAidmlldyIsICJ2aWV3SGludCIsICJ0YWxrIiwgImRlbCIsICJkZWxldGUiLCAiZGVsZXRlSGludCIsICJ1bmRlbGV0ZVNob3J0IiwgIlVuZGVsZXRlSGludCIsICJwcm90ZWN0IiwgInByb3RlY3RIaW50IiwgInVucHJvdGVjdFNob3J0IiwgInVucHJvdGVjdEhpbnQiLCAibW92ZSIsICJNb3ZlcGFnZUhpbnQiLCAiZWRpdCIsICJlZGl0SGludCIsICJuZXciLCAibmV3U2VjdGlvbkhpbnQiLCAibnVsbEVkaXRIaW50IiwgImhpc3QiLCAiaGlzdG9yeSIsICJoaXN0b3J5SGludCIsICJsYXN0IiwgImxhc3RFZGl0IiwgImxhc3RDb250cmliIiwgImxhc3RDb250cmliSGludCIsICJjdXIiLCAiZGlmZkN1ciIsICJvbGRFZGl0IiwgInB1cmdlIiwgInB1cmdlSGludCIsICJyYXciLCAicmF3SGludCIsICJyZW5kZXIiLCAicmVuZGVySGludCIsICJzaW5jZU1lIiwgInNpbmNlTWVIaW50IiwgImVkcyIsICJlZGl0b3JzIiwgImVkaXRvckxpc3RIaW50IiwgInJlbGF0ZWQiLCAicmVsYXRlZENoYW5nZXMiLCAiUmVjZW50Y2hhbmdlc2xpbmtlZEhpbnQiLCAiZWRpdE9sZCIsICJydiIsICJyZXZlcnQiLCAicmV2ZXJ0SGludCIsICJ1bmRvIiwgInVuZG9IaW50IiwgImRlZmF1bHRwb3B1cFJlZGxpbmtTdW1tYXJ5IiwgImRlZmF1bHRwb3B1cEZpeERhYnNTdW1tYXJ5IiwgImRlZmF1bHRwb3B1cEZpeFJlZGlyc1N1bW1hcnkiLCAiZGVmYXVsdHBvcHVwRXh0ZW5kZWRSZXZlcnRTdW1tYXJ5IiwgImRlZmF1bHRwb3B1cFJldmVydFRvUHJldmlvdXNTdW1tYXJ5IiwgImRlZmF1bHRwb3B1cFJldmVydFN1bW1hcnkiLCAiZGVmYXVsdHBvcHVwUXVlcmllZFJldmVydFRvUHJldmlvdXNTdW1tYXJ5IiwgImRlZmF1bHRwb3B1cFF1ZXJpZWRSZXZlcnRTdW1tYXJ5IiwgImRlZmF1bHRwb3B1cFJtRGFiTGlua1N1bW1hcnkiLCAiUmVkaXJlY3RzIiwgImRpc2FtYmlnIiwgImRpc2FtYmlnSGludCIsICJtYWlubGluayIsICJ3aWtpTGluayIsICJ3aWtpTGlua3MiLCAid2hhdExpbmtzSGVyZSIsICJXaGF0bGlua3NoZXJlSGludCIsICJ1bndhdGNoU2hvcnQiLCAid2F0Y2hUaGluZ3kiLCAid2F0Y2hIaW50IiwgInVud2F0Y2hIaW50IiwgInJzcyIsICJ1c2VyIiwgImVtYWlsIiwgIkVtYWlsdXNlckhpbnQiLCAic3BhY2UiLCAiUHJlZml4aW5kZXhIaW50IiwgImNvdW50IiwgImthdGVsaW5rSGludCIsICJjb250cmlicyIsICJjb250cmlidXRpb25zIiwgImRlbGV0ZWRDb250cmlicyIsICJDb250cmlidXRpb25zSGludCIsICJ0cmVlIiwgImNvbnRyaWJzVHJlZUhpbnQiLCAibG9nIiwgInVzZXJMb2dIaW50IiwgInVuYmxvY2tTaG9ydCIsICJibG9jayIsICJJcGJsb2NrbGlzdEhpbnQiLCAiQmxvY2tpcEhpbnQiLCAiYmxvY2tMb2dIaW50IiwgInByb3RlY3RMb2dIaW50IiwgInBhZ2VMb2dIaW50IiwgImRlbGV0ZUxvZ0hpbnQiLCAibSIsICJiaW5nU2VhcmNoSGludCIsICJoaXN0b3J5ZmVlZEhpbnQiLCAiVGhhbmtzSGludCIsICJtYXJrcGF0cm9sbGVkSGludCIsICJkZWZhdWx0cG9wdXBSZXZpZXdlZFN1bW1hcnkiLCAicmV2ZGVsIiwgIkRlbGV0ZWRjb250cmlidXRpb25zSGludCIsICJCTE9DS0VEIiwgIkVtYWlsVXNlckhpbnQiLCAiUkFOR0VCTE9DS0VEIiwgIkhJRERFTiIsICJMT0NLRUQiLCAiZGlmZiIsICJhdXRvZWRpdF92ZXJzaW9uIiwgIlByZWZpeEluZGV4SGludCIsICJudWxsRWRpdFN1bW1hcnkiLCAic2VwYXJhdG9yIiwgImNvbW1hIiwgInBvcHVwcyIsICJwZyIsICJyZSIsICJucyIsICJzdHJpbmciLCAid2lraSIsICJtaXNjIiwgIm9wdGlvbiIsICJvcHRpb25EZWZhdWx0IiwgImZsYWciLCAiY2FjaGUiLCAic3RydWN0dXJlcyIsICJ0aW1lciIsICJjb3VudGVyIiwgImN1cnJlbnQiLCAiZm4iLCAiZW5kb2ZsaXN0IiwgIkhUTUxFbGVtZW50IiwgInNldHVwVG9vbHRpcHMiLCAiY29udGFpbmVyIiwgInJlbW92ZSIsICJmb3JjZSIsICJwb3BEYXRhIiwgImNvbmNhdCIsICJnZXRWYWx1ZU9mIiwgImRvY3VtZW50IiwgImVkaXRmb3JtIiwgIndwVGV4dGJveDEiLCAib25tb3VzZXVwIiwgImRvU2VsZWN0aW9uUG9wdXAiLCAiZGVmYXVsdFBvcHVwc0NvbnRhaW5lciIsICJyYW5TZXR1cFRvb2x0aXBzQWxyZWFkeSIsICJhbmNob3JzIiwgInF1ZXJ5U2VsZWN0b3JBbGwiLCAic2V0dXBUb29sdGlwc0xvb3AiLCAicXVlcnlTZWxlY3RvciIsICJzZXR1cFRvb2x0aXBzTG9vcDIiLCAiYmVnaW4iLCAiaG93bWFueSIsICJzbGVlcCIsICJhcmdzIiwgInNpbXBsZVByaW50ZiIsICJmaW5pc2giLCAibG9vcGVuZCIsICJNYXRoIiwgIm1pbiIsICJsZW5ndGgiLCAiaiIsICJkb1Rvb2x0aXAiLCAicmVtb3ZlVG9vbHRpcCIsICJhZGRUb29sdGlwIiwgImEiLCAiaHJlZiIsICJzZXRUaW1lb3V0IiwgInJtVG9jVG9vbHRpcHMiLCAiZmluaXNoZWRMb2FkaW5nIiwgInRvYyIsICJ0b2NMaW5rcyIsICJ0b2NMZW4iLCAiaXNQb3B1cExpbmsiLCAib25tb3VzZW92ZXIiLCAibW91c2VPdmVyV2lraUxpbmsiLCAib25tb3VzZW91dCIsICJtb3VzZU91dFdpa2lMaW5rIiwgIm9ubW91c2Vkb3duIiwgImtpbGxQb3B1cCIsICJoYXNQb3B1cCIsICJvcmlnaW5hbFRpdGxlIiwgInRpdGxlIiwgInJlbW92ZVRpdGxlIiwgInJlc3RvcmVUaXRsZSIsICJyZWdpc3Rlckhvb2tzIiwgIm5wIiwgInBvcHVwTWF4V2lkdGgiLCAic2V0TWF4V2lkdGgiLCAibWFpbkRpdiIsICJzdHlsZSIsICJtYXhXaWR0aCIsICJhZGRIb29rIiwgImFkZFBvcHVwU2hvcnRjdXRzIiwgInJtUG9wdXBTaG9ydGN1dHMiLCAicmVtb3ZlTW9kaWZpZXJLZXlMaXN0ZW5lciIsICJyZW1vdmVFdmVudExpc3RlbmVyIiwgIm1vZGlmaWVyS2V5TGlzdGVuZXIiLCAibW91c2VPdmVyV2lraUxpbmszIiwgImV2dCIsICJldmVudCIsICJhY3Rpb24iLCAia2V5IiwgInNlbGYiLCAiZXZ0MiIsICJtb3VzZU92ZXJXaWtpTGluazIiLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJmb290bm90ZVRhcmdldCIsICJhVGl0bGUiLCAiVGl0bGUiLCAiZnJvbUFuY2hvciIsICJhbmNoIiwgImFuY2hvciIsICJ0ZXN0IiwgImxUaXRsZSIsICJmcm9tVVJMIiwgImxvY2F0aW9uIiwgInRvU3RyaW5nIiwgImVsIiwgIm5vZGVOYW1lIiwgIm50IiwgInRvTG93ZXJDYXNlIiwgInBhcmVudE5vZGUiLCAiZm9vdG5vdGVQcmV2aWV3IiwgIngiLCAibmF2cG9wIiwgInNldFBvcHVwSFRNTCIsICJpbm5lckhUTUwiLCAiaWROdW1iZXIiLCAibW9kaWZpZXJQcmVzc2VkIiwgIm1vZCIsICJpc0NvcnJlY3RNb2RpZmllciIsICJfYSIsICJsaW5rIiwgIm5hdnBvcHVwIiwgImlzVmlzaWJsZSIsICJwb3B1cFN0cnVjdHVyZSIsICJzZXREZWZhdWx0IiwgIm5ld05hdnBvcHVwIiwgImxpbmtzSGFzaCIsICJsaW5rcyIsICJwdXNoIiwgInBlbmRpbmciLCAic2ltcGxlUG9wdXBDb250ZW50IiwgInNob3dTb29uSWZTdGFibGUiLCAiZGVsYXkiLCAiY2xlYXJJbnRlcnZhbCIsICJjaGVja1BvcHVwUG9zaXRpb24iLCAic2V0SW50ZXJ2YWwiLCAic2ltcGxlTm9Nb3JlIiwgImQiLCAiY3JlYXRlRWxlbWVudCIsICJjbGFzc05hbWUiLCAicyIsICJhcHBlbmQiLCAiZGlzcGxheSIsICJub25zaW1wbGVQb3B1cENvbnRlbnQiLCAicG9wdXBTdHJpbmciLCAiaGFzUG9wdXBNZW51IiwgInNldElubmVySFRNTCIsICJwb3B1cEhUTUwiLCAiZmlsbEVtcHR5U3BhbnMiLCAiZHJhZ0hhbmRsZSIsICJtYWtlRHJhZ2dhYmxlIiwgInBvcHVwUmVkbGlua0hUTUwiLCAiZGVidWdEYXRhIiwgIk5hdnBvcHVwIiwgImZ1enoiLCAicGFyZW50QW5jaG9yIiwgInBhcmVudFBvcHVwIiwgIm93bmVyIiwgInNob3VsZFNob3dOb25TaW1wbGUiLCAic2hvdWxkU2hvdyIsICJkaWZmMiIsICJwYXJhbXMiLCAicGFyc2VQYXJhbXMiLCAib2xkaWQiLCAicmVmZXJlbmNlRWxlbWVudCIsICJsb2FkRGlmZiIsICJsb2FkQVBJUHJldmlldyIsICJiYWNrbGlua3MiLCAibmFtZXNwYWNlSWQiLCAibnNJbWFnZUlkIiwgImFuY2hvckNvbnRhaW5zSW1hZ2UiLCAibG9hZEltYWdlIiwgIm5zQ2F0ZWdvcnlJZCIsICJuc1VzZXJJZCIsICJuc1VzZXJ0YWxrSWQiLCAic3RhcnRBcnRpY2xlUHJldmlldyIsICJwZW5kaW5nTmF2cG9wVGFzayIsICJjb21wbGV0ZWROYXZwb3BUYXNrIiwgInJlZGlyIiwgImxvYWRQcmV2aWV3IiwgIm9yaWdpbmFsQXJ0aWNsZSIsICJsb2FkUHJldmlld0Zyb21SZWRpciIsICJyZWRpck1hdGNoIiwgInRhcmdldCIsICJmcm9tV2lraVRleHQiLCAicmVkaXJUYXJnZXQiLCAid2FyblJlZGlyIiwgInJlZGlyTGluayIsICJpbnNlcnRQcmV2aWV3IiwgImRvd25sb2FkIiwgInJlZGlyZWN0IiwgImV4ZWMiLCAiZGF0YSIsICJ2aXNpYmxlIiwgImluc2VydFByZXZpZXdOb3ciLCAiaWQiLCAid2lraVRleHQiLCAiYXJ0IiwgIm1ha2VGaXhEYWJzIiwgImdldFBhZ2VJbmZvIiwgInNldFBvcHVwVHJhaWxlciIsICJpbWFnZVBhZ2UiLCAiZ2V0VmFsaWRJbWFnZUZyb21XaWtpVGV4dCIsICJpbnNlcnRBcnRpY2xlUHJldmlldyIsICJuc1RlbXBsYXRlSWQiLCAiaCIsICJlbnRpZnkiLCAic3BsaXQiLCAiU3RyaW5nIiwgIl90ZW1wbGF0ZU9iamVjdCIsICJfdGFnZ2VkVGVtcGxhdGVMaXRlcmFsIiwgImpvaW4iLCAiX3RlbXBsYXRlT2JqZWN0MiIsICJwIiwgInByZXBQcmV2aWV3bWFrZXIiLCAic2hvd1ByZXZpZXciLCAiYW5jaG9yaXplIiwgImFuY2hvclN0cmluZyIsICJ1cmxCYXNlIiwgImpvaW5QYXRoIiwgImFydGljbGViYXNlIiwgInVybFN0cmluZyIsICJQcmV2aWV3bWFrZXIiLCAiYW5jaFJlIiwgIlJlZ0V4cCIsICJsaXRlcmFsaXplUmVnZXgiLCAicmVwbGFjZSIsICJtYXRjaCIsICJzbGljZSIsICJtYXgiLCAiaW5kZXhPZiIsICJsaW5lcyIsICJpIiwgImtpbGxQb3B1cDIiLCAiYmFuaXNoIiwgImFib3J0QWxsRG93bmxvYWRzIiwgIkRyYWciLCAiY29uc3RydWN0b3IiLCAic3RhcnRDb25kaXRpb24iLCAiZW5kSG9vayIsICJmaXhFIiwgImUiLCAibGF5ZXJYIiwgIm9mZnNldFgiLCAibGF5ZXJZIiwgIm9mZnNldFkiLCAiaW5pdCIsICJvIiwgIm9Sb290IiwgIm9iaiIsICJzdGFydCIsICJkcmFnZ2luZyIsICJwb3B1cHNfZHJhZ2dhYmxlIiwgImhtb2RlIiwgInZtb2RlIiwgInJvb3QiLCAiTnVtYmVyIiwgImlzTmFOIiwgInBhcnNlSW50IiwgImxlZnQiLCAidG9wIiwgIm9udGhpc1N0YXJ0IiwgIm9udGhpc0VuZCIsICJvbnRoaXMiLCAieSIsICJib3R0b20iLCAicmlnaHQiLCAibGFzdE1vdXNlWCIsICJjbGllbnRYIiwgImxhc3RNb3VzZVkiLCAiY2xpZW50WSIsICJvbm1vdXNlbW92ZURlZmF1bHQiLCAib25tb3VzZW1vdmUiLCAiZTIiLCAiZHJhZyIsICJlbmQiLCAiZXkiLCAiZXgiLCAibngiLCAibnkiLCAib3JpZ2luYWwiLCAicG9wdXBMYXlvdXQiLCAicG9wdXBSZWRpclNwYW5zIiwgInBvcHVwVGl0bGUiLCAibmF2bGlua1N0cmluZ1RvSFRNTCIsICJwb3B1cFRvcExpbmtzIiwgIm5hdkxpbmtzSFRNTCIsICJoaW50IiwgInBvcHVwSW1hZ2UiLCAiaW1hZ2VIVE1MIiwgInBvcHVwUmVkaXJUaXRsZSIsICJwb3B1cFJlZGlyVG9wTGlua3MiLCAiY29weVN0cnVjdHVyZSIsICJvbGRTdHJ1Y3R1cmUiLCAibmV3U3RydWN0dXJlIiwgInByb3AiLCAiT2JqZWN0IiwgImhhc093biIsICJub3N0YWxnaWEiLCAic3RyIiwgImVkaXRzdHIiLCAiZWRpdE9sZGlkU3RyIiwgImhpc3RvcnlzdHIiLCAid2F0Y2hzdHIiLCAiZmFuY3kiLCAid2F0Y2giLCAicG9wdXBPdGhlckxpbmtzIiwgImFkbWluIiwgIm5vcm1hbCIsICJwb3B1cFJlZGlyT3RoZXJMaW5rcyIsICJmYW5jeTIiLCAibWVudXMiLCAic2hvcnRlciIsICJkcm9wZGl2IiwgImVuZGRpdiIsICJsYXN0ZWRpdCIsICJ0aGFuayIsICJqc0hpc3RvcnkiLCAibGlua3NoZXJlIiwgIm51bGxQdXJnZSIsICJ2aWV3T3B0aW9ucyIsICJlZGl0Um93IiwgIm1hcmtQYXRyb2xsZWQiLCAibmV3VG9waWMiLCAicHJvdGVjdERlbGV0ZSIsICJtZW51VGl0bGUiLCAic2hvcnRtZW51cyIsICJsaXRlIiwgInN1YnN0aXR1dGUiLCAiY21kQm9keSIsICJmcm9tUmUiLCAiZnJvbSIsICJmbGFncyIsICJ0byIsICJleGVjQ21kcyIsICJjbWRMaXN0IiwgIl9pdGVyYXRvciIsICJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsICJfc3RlcCIsICJuIiwgImRvbmUiLCAiZWxlbWVudCIsICJ2YWx1ZSIsICJlcnIiLCAiZiIsICJwYXJzZUNtZCIsICJwYXJzZUNtZDIiLCAiY2hhckF0IiwgInBhcnNlU3Vic3RpdHV0ZSIsICJyZW1haW5kZXIiLCAidW5Fc2NhcGUiLCAic2VwIiwgIl90ZW1wbGF0ZU9iamVjdDMiLCAidG1wIiwgInNraXBPdmVyIiwgInNlZ21lbnQiLCAic2tpcFRvRW5kIiwgImVuZFNlZ21lbnQiLCAiZmluZE5leHQiLCAiX3NlcCIsICJjaCIsICJzZXRDaGVja2JveCIsICJwYXJhbSIsICJib3giLCAidmFsIiwgIm13IiwgInV0aWwiLCAiZ2V0UGFyYW1WYWx1ZSIsICJjaGVja2VkIiwgImF1dG9FZGl0IiwgImF1dG9FZGl0NCIsICJzZXR1cFBvcHVwcyIsICJhdXRvQ2xpY2tUb2tlbiIsICJtb2RpZnlXYXRjaGxpc3QiLCAiYWxyZWFkeVJhbiIsICJjbWRTdHJpbmciLCAiZWRpdGJveCIsICJpbnB1dCIsICJvdXRwdXQiLCAid3BNaW5vcmVkaXQiLCAid3BXYXRjaHRoaXMiLCAicnZpZCIsICJ1cmwiLCAiYXBpd2lraWJhc2UiLCAic3RhcnREb3dubG9hZCIsICJhdXRvRWRpdDIiLCAic3VtbWFyeSIsICJzdW1tYXJ5cHJvbXB0IiwgInN1bW1hcnlub3RpY2UiLCAiZ2V0UnZTdW1tYXJ5IiwgInR4dCIsICJyZXNwb25zZSIsICJwcm9tcHQiLCAid3BTdW1tYXJ5IiwgImF1dG9FZGl0MyIsICJzZXNzaW9uSWQiLCAiYnRuIiwgImJ1dHRvbiIsICJtc2ciLCAidHByaW50ZiIsICJiYW5uZXJNZXNzYWdlIiwgImNsaWNrIiwgIm5vdGlmeSIsICJ0YWciLCAidHlwZSIsICJoZWFkaW5ncyIsICJkaXYiLCAiZXNjYXBlUXVvdGVzSFRNTCIsICJpbnNlcnRCZWZvcmUiLCAidGVtcGxhdGUiLCAianNvbiIsICJnZXRKc09iaiIsICJhbnlDaGlsZCIsICJxdWVyeSIsICJwYWdlcyIsICJyZXZpc2lvbnMiLCAidGltZXN0YW1wIiwgInJldmlkIiwgInVzZXJoaWRkZW4iLCAiRG93bmxvYWRlciIsICJYTUxIdHRwUmVxdWVzdCIsICJodHRwIiwgImxhc3RNb2RpZmllZCIsICJjYWxsYmFja0Z1bmN0aW9uIiwgIm9uRmFpbHVyZSIsICJhYm9ydGVkIiwgIm1ldGhvZCIsICJhc3luYyIsICJzZW5kIiwgImFib3J0IiwgImdldERhdGEiLCAicmVzcG9uc2VUZXh0IiwgInNldFRhcmdldCIsICJvcGVuIiwgInNldFJlcXVlc3RIZWFkZXIiLCAidXNlckFnZW50IiwgImdldFJlYWR5U3RhdGUiLCAicmVhZHlTdGF0ZSIsICJkb3dubG9hZHNJblByb2dyZXNzIiwgImdldExhc3RNb2RpZmllZERhdGUiLCAibGFzdG1vZCIsICJnZXRSZXNwb25zZUhlYWRlciIsICJEYXRlIiwgInNldENhbGxiYWNrIiwgIm9ucmVhZHlzdGF0ZWNoYW5nZSIsICJnZXRTdGF0dXMiLCAic3RhdHVzIiwgIm5ld0Rvd25sb2FkIiwgIm5ld0Rvd25sb2FkMiIsICJjYWxsYmFjayIsICJvbmZhaWx1cmUiLCAiZmFrZURvd25sb2FkIiwgIkluc3RhIiwgInNldHVwTGl2ZVByZXZpZXciLCAiX0luc3RhJGNvbmYkdXNlciIsICJfYiIsICJjb25mIiwgImJhc2VVcmwiLCAibGFuZyIsICJpbnRlcndpa2kiLCAiZGVmYXVsdF90aHVtYl93aWR0aCIsICJwYXRocyIsICJhcnRpY2xlcyIsICJhcnRpY2xlUGF0aCIsICJtYXRoIiwgImltYWdlc19mYWxsYmFjayIsICJsb2NhbGUiLCAiY29uZmlnIiwgImdldCIsICJuYW1lIiwgInNpZ25hdHVyZSIsICJCTE9DS19JTUFHRSIsICJkdW1wIiwgImNvbnZlcnQiLCAibGwiLCAiciIsICJyZW1haW4iLCAic2giLCAic2hpZnQiLCAicHMiLCAiZjIiLCAiZjMiLCAibzIiLCAiYyIsICJwMiIsICJodG1sX2VudGl0aWVzIiwgImh0bWxlc2NhcGVfdGV4dCIsICJodG1sZXNjYXBlX2F0dHIiLCAic3RyX2ltYXRjaCIsICJiIiwgImwiLCAiY29tcGFyZUxpbmVTdHJpbmdPclJlZyIsICJjb21wYXJlTGluZVN0cmluZyIsICJjaGFyQXRQb2ludCIsICJlbmRsIiwgInBhcnNlX2xpc3QiLCAicHJldiIsICJsX21hdGNoIiwgImlwb3MiLCAicHJldlBvcyIsICJwaSIsICJtYXRjaFBvcyIsICJsaSIsICJhdCIsICJwYXJzZV9pbmxpbmVfbm93aWtpIiwgImR0X21hdGNoIiwgInVuc2hpZnQiLCAicGFyc2VfdGFibGUiLCAicGFyc2VfdGFibGVfZGF0YSIsICJ0ZF9saW5lIiwgIm1hdGNoX2kiLCAidGRfbWF0Y2giLCAicG9wIiwgInRjIiwgInRkIiwgInBhcnNlX3ByZSIsICJwYXJzZV9ibG9ja19pbWFnZSIsICJwYXJzZV9pbWFnZSIsICJzdWJzdHJpbmciLCAid2lkdGgiLCAiYXR0ciIsICJmaWxlbmFtZSIsICJjYXB0aW9uIiwgInRodW1iIiwgImZyYW1lIiwgImNlbnRlciIsICJhbGlnbiIsICJuZXN0aW5nIiwgImxhc3RfYXR0ciIsICJ3X21hdGNoIiwgImxhc3RlbmQiLCAic3Vic3RhcnQiLCAibmVzdGxldiIsICJjbG9zZSIsICJzdWJsb29wIiwgImh0bWwiLCAicGFyc2VfaW5saW5lX3dpa2kiLCAicGFyc2VfaW5saW5lX2ltYWdlcyIsICJsb29wIiwgIndpa2kyIiwgInBhcnNlX2lubGluZV9mb3JtYXR0aW5nIiwgImVtIiwgInN0IiwgImRhdGUiLCAiZ2V0VVRDTWludXRlcyIsICJnZXRVVENIb3VycyIsICJnZXRVVENEYXRlIiwgImdldFVUQ01vbnRoIiwgImdldFVUQ0Z1bGxZZWFyIiwgIl8kMCIsICIkMSIsICIkMiIsICIkMyIsICIkNCIsICJ3aWtpMmh0bWwiLCAiYmFzZXVybCIsICJwb3B1cEZpbHRlclBhZ2VTaXplIiwgImZvcm1hdEJ5dGVzIiwgInBvcHVwRmlsdGVyQ291bnRMaW5rcyIsICJudW0iLCAiY291bnRMaW5rcyIsICJwb3B1cEZpbHRlckNvdW50SW1hZ2VzIiwgImNvdW50SW1hZ2VzIiwgInBvcHVwRmlsdGVyQ291bnRDYXRlZ29yaWVzIiwgImNvdW50Q2F0ZWdvcmllcyIsICJwb3B1cEZpbHRlckxhc3RNb2RpZmllZCIsICJfZGF0YSIsICJub3ciLCAiYWdlIiwgImZvcm1hdEFnZSIsICJhYSIsICJzZWNsZW4iLCAibWlubGVuIiwgImhvdXJsZW4iLCAiZGF5bGVuIiwgIndlZWtsZW4iLCAibnVtd2Vla3MiLCAic3dlZWtzIiwgImFkZHVuaXQiLCAibnVtZGF5cyIsICJzZGF5cyIsICJudW1ob3VycyIsICJzaG91cnMiLCAibnVtbWlucyIsICJzbWlucyIsICJudW1zZWNzIiwgInNzZWNzIiwgInJ1blBvcHVwRmlsdGVycyIsICJsaXN0IiwgInJldCIsICJfaXRlcmF0b3IyIiwgIl9zdGVwMiIsICJwb3B1cEZpbHRlcnMiLCAiZXh0cmFQb3B1cEZpbHRlcnMiLCAicGFnZUluZm9BcnJheSIsICJwYWdlSW5mbyIsICJ1cGNhc2VGaXJzdCIsICJpbWFnZUJyYWNrZXRDb3VudCIsICJjYXRlZ29yeUJyYWNrZXRDb3VudCIsICJwb3B1cEZpbHRlclN0dWJEZXRlY3QiLCAiX2Rvd25sb2FkIiwgImNvdW50cyIsICJzdHViQ291bnQiLCAicmVhbCIsICJzZWN0IiwgInBvcHVwRmlsdGVyRGlzYW1iaWdEZXRlY3QiLCAibmFtZXNwYWNlIiwgImlzRGlzYW1iaWciLCAicm91bmQiLCAiU3RyaW5nd3JhcHBlciIsICJTdHJpbmd3cmFwcGVyMiIsICJzZXRVdGYiLCAib21pdEFuY2hvciIsICJsZW4iLCAiZGVjb2RlVVJJQ29tcG9uZW50IiwgInVybEFuY2hvciIsICJhbmNob3JGcm9tVXRmIiwgImVuY29kZVVSSUNvbXBvbmVudCIsICJzcGxpdHRlZCIsICJ1IiwgImRlY29kZU5hc3RpZXMiLCAic3RyaXBOYW1lc3BhY2UiLCAic3BlY2lhbGRpZmYiLCAibnNTcGVjaWFsSWQiLCAibWFpbiIsICJmcm9tQm90SW50ZXJmYWNlIiwgImV4dHJhY3RlZCIsICJpc1NhZmFyaSIsICJ1bmVzY2FwZSIsICJkZWNvZGVVUkkiLCAiZGVjb2RlRXNjYXBlcyIsICJteURlY29kZVVSSSIsICJoaW50VmFsdWUiLCAic2FmZURlY29kZVVSSSIsICJ0b1VzZXJOYW1lIiwgIndpdGhOcyIsICJ1c2VyTmFtZSIsICJ0IiwgInRvVGFsa1BhZ2UiLCAibG9jYWxpemVkTmFtZXNwYWNlIiwgInRhbGtQYWdlIiwgImlzVGFsa1BhZ2UiLCAidG9BcnRpY2xlRnJvbVRhbGtQYWdlIiwgImFydGljbGVGcm9tVGFsa1BhZ2UiLCAiYXJ0aWNsZUZyb21UYWxrT3JBcnRpY2xlIiwgImlzSXBVc2VyIiwgImlwVXNlciIsICJuc01haW5zcGFjZUlkIiwgInNldFVybCIsICJ1cmxmcmFnIiwgInYiLCAia2VlcFNwYWNlcyIsICJlbmNvZGVVUkkiLCAicmVtb3ZlQW5jaG9yIiwgInRvVXJsIiwgInRpdGxlYmFzZSIsICJzcGVjaWFsRGlmZiIsICJpbmNsdWRlcyIsICJfaXRlcmF0b3IzIiwgIl9zdGVwMyIsICJ6IiwgImhlbHBlciIsICJkZWNvZGVFeHRyYXMiLCAic2VjdFN0dWIiLCAicmVhbFN0dWIiLCAiaXNWYWxpZEltYWdlTmFtZSIsICJpc0luU3RyaXBwYWJsZU5hbWVzcGFjZSIsICJpc0luTWFpbk5hbWVzcGFjZSIsICJraWRzIiwgImNoaWxkTm9kZXMiLCAiX2l0ZXJhdG9yNCIsICJfc3RlcDQiLCAia2lkIiwgIm1hcmtOb3BvcHVwU3BhbkxpbmtzIiwgImluTm9wb3B1cFNwYW4iLCAiZ2V0QXR0cmlidXRlIiwgImJhc2VuYW1lcyIsICJ1cmxOb1BvcHVwIiwgIm1hcmtOb3BvcHVwU3BhbkxpbmtzMiIsICJmaXhWZWN0b3JNZW51UG9wdXBzIiwgIiRib2R5IiwgIiQiLCAiZmluZCIsICJ0b0FycmF5IiwgIl9pdGVyYXRvcjUiLCAiX3N0ZXA1IiwgImFzIiwgIl9pdGVyYXRvcjYiLCAiX3N0ZXA2IiwgImdldFBhZ2VXaXRoQ2FjaGluZyIsICJvbkNvbXBsZXRlIiwgImZpbmRJblBhZ2VDYWNoZSIsICJnZXRQYWdlIiwgImFkZERvd25sb2FkIiwgImFkZFBhZ2VUb0NhY2hlIiwgInBhZ2UiLCAianNvbl9yZXQiLCAiSlNPTiIsICJwYXJzZSIsICJ3YXJuaW5ncyIsICJ3IiwgImVycm9yIiwgImVycmxvZyIsICJjb2RlIiwgImluZm8iLCAidG9VcHBlckNhc2UiLCAiZmluZEluQXJyYXkiLCAiYXJyIiwgImZvbyIsICJuZXh0T25lIiwgImFycmF5IiwgImVzY2FwZVJlZ0V4cCIsICJwcm90b3R5cGUiLCAicmVtb3ZlTnVsbHMiLCAiZmlsdGVyIiwgInN1YnMiLCAiY21kIiwgImlzU3RyaW5nIiwgImlzTnVtYmVyIiwgImlzUmVnRXhwIiwgImlzQXJyYXkiLCAiQXJyYXkiLCAiaXNPYmplY3QiLCAiaXNGdW5jdGlvbiIsICJGdW5jdGlvbiIsICJyZXBlYXRTdHJpbmciLCAibXVsdCIsICJ6ZXJvRmlsbCIsICJtYXAiLCAibWFwX2FycmF5IiwgIm1hcF9vYmplY3QiLCAiX2l0ZXJhdG9yNyIsICJfc3RlcDciLCAidGV4dCIsICJ1bmVzY2FwZVF1b3Rlc0hUTUwiLCAicmV0YXJnZXREYWIiLCAibmV3VGFyZ2V0IiwgIm9sZFRhcmdldCIsICJmcmllbmRseUN1cnJlbnRBcnRpY2xlTmFtZSIsICJ0aXRsZVRvRWRpdCIsICJjaGFuZ2VMaW5rVGFyZ2V0TGluayIsICJjbGlja0J1dHRvbiIsICJtaW5vciIsICJsaXN0TGlua3MiLCAid2lraXRleHQiLCAicmVnIiwgIm9taXRSZWdleCIsICJ3aWtQb3MiLCAicm1EdXBlc0Zyb21Tb3J0ZWRMaXN0IiwgInNvcnQiLCAid2lrVGFyZ2V0IiwgIm1ldGgiLCAiX2l0ZXJhdG9yOCIsICJfc3RlcDgiLCAibWFrZUZpeERhYiIsICJzZXRQb3B1cEhUTUwyIiwgImVsZW1lbnRJZCIsICJwb3B1cElkIiwgIm9uU3VjY2VzcyIsICJwb3B1cEVsZW1lbnQiLCAicmNpZCIsICJzdHJ1Y3R1cmUiLCAic3BhbnMiLCAiZmxhdHRlbiIsICJsYXlvdXQiLCAibnVtc3BhbnMiLCAicmVkaXJzIiwgInJlZGlyU3BhbnMiLCAiZm91bmQiLCAic3RydWN0dXJlZm4iLCAic2V0Zm4iLCAic2V0UG9wdXBUaXBzQW5kSFRNTCIsICJmbGF0dGVuMiIsICJwb3B1cEhUTUwyIiwgIm1ha2VFbXB0eVNwYW5zIiwgIm1ha2VFbXB0eVNwYW5zMiIsICJfaXRlcmF0b3I5IiwgIl9zdGVwOSIsICJlbXB0eVNwYW5IVE1MIiwgIm5vZGVUeXBlIiwgImVtcHR5U3BhbkhUTUwyIiwgImNsYXNzbmFtZSIsICJjbGFzc0FsaWFzZXMiLCAicG9wdXBTZWNvbmRQcmV2aWV3IiwgIl9hcnRpY2xlIiwgInBvcFRpcHNTb29uRm4iLCAid2hlbiIsICJwb3BUaXBzIiwgImRpdm5hbWUiLCAiaWRudW1iZXIiLCAiZnV6enlDdXJzb3JPZmZNZW51cyIsICJfeCIsICJfeSIsICJfZnV6eiIsICJwYXJlbnQiLCAidWxzIiwgIl9pdGVyYXRvcjAiLCAiX3N0ZXAwIiwgInVsIiwgIm9mZnNldFdpZHRoIiwgImxpbWl0SG9yaXpvbnRhbFBvc2l0aW9uIiwgIm1vdXNlT3V0V2lraUxpbmsyIiwgInRyYWNrZXIiLCAicG9zQ2hlY2tlckhvb2siLCAiZGlydHkiLCAibW91c2VPdmVyTmF2cG9wIiwgImlzV2l0aGluIiwgIm1vdXNlTGVhdmluZ1RpbWUiLCAicnVuU3RvcFBvcHVwVGltZXIiLCAic3RvcFBvcHVwVGltZXIiLCAib3JpZ2luYWxEYXRhIiwgIm1heENoYXJhY3RlcnMiLCAibWF4U2VudGVuY2VzIiwgInNldERhdGEiLCAibWF4U2l6ZSIsICJraWxsQ29tbWVudHMiLCAia2lsbERpdnMiLCAia2lsbEdhbGxlcmllcyIsICJraWxsIiwgIm9wZW5pbmciLCAiY2xvc2luZyIsICJzdWJvcGVuaW5nIiwgInN1YmNsb3NpbmciLCAicmVwbCIsICJvbGRrIiwgImsiLCAia2lsbFN0dWZmIiwgIm9wIiwgIm1ha2VSZWdleHAiLCAiY2wiLCAic2IiLCAic2MiLCAib3BSZXN1bHQiLCAiaW5kZXgiLCAiZGVwdGgiLCAicmVtb3ZhbCIsICJwcmVmaXgiLCAic3VmZml4IiwgInJlU3RyIiwgInNwIiwgImtpbGxCb3hUZW1wbGF0ZXMiLCAia2lsbFRlbXBsYXRlcyIsICJraWxsVGFibGVzIiwgImtpbGxJbWFnZXMiLCAiZm9yYmlkZGVuTmFtZXNwYWNlQWxpYXNlcyIsICJfaSIsICJfT2JqZWN0JGVudHJpZXMiLCAiZW50cmllcyIsICJsb2NhbGl6ZWROYW1lc3BhY2VMYyIsICJraWxsSFRNTCIsICJraWxsQ2h1bmtzIiwgIml0YWxpY0NodW5rUmVnZXgiLCAibW9wdXAiLCAiZmlyc3RCaXQiLCAic3R1ZmYiLCAibm90U2VudGVuY2VFbmRzIiwgImZpeFNlbnRlbmNlRW5kcyIsICJmdWxsTGVuZ3RoIiwgImRkIiwgImZpcnN0U2VudGVuY2VzIiwgInN0cnMiLCAia2lsbEJhZFdoaXRlc3BhY2UiLCAibWFrZVByZXZpZXciLCAia2lsbE11bHRpbGluZVRlbXBsYXRlcyIsICJmaXhIVE1MIiwgInN0cmlwTG9uZ1RlbXBsYXRlcyIsICJlc1dpa2kySHRtbFBhcnQiLCAicmVMaW5rcyIsICJsYXN0SW5kZXgiLCAicmVzdWx0IiwgInBvc3RmaXhJbmRleCIsICJfbWF0Y2gkIiwgImVkaXRTdW1tYXJ5UHJldmlldyIsICJyZUFlcyIsICJzZWN0aW9uIiwgInBvc3RmaXgiLCAic2VjdGlvbkxpbmsiLCAibW9yZSIsICJtb3JlTGluayIsICJvbmNsaWNrIiwgInF1ZXJ5VHlwZSIsICJodG1sR2VuZXJhdG9yIiwgInVzZXJuYW1lYXJ0IiwgIkFQSWhpc3RvcnlQcmV2aWV3SFRNTCIsICJBUEljYXRlZ29yeVByZXZpZXdIVE1MIiwgInVzZXJuYW1lIiwgIkFQSXVzZXJJbmZvUHJldmlld0hUTUwiLCAiQVBJY29udHJpYnNQcmV2aWV3SFRNTCIsICJ0cmFpbCIsICJBUElpbWFnZXBhZ2VQcmV2aWV3SFRNTCIsICJBUEliYWNrbGlua3NQcmV2aWV3SFRNTCIsICJBUElyZXZpc2lvblByZXZpZXdIVE1MIiwgImZldGNoVXNlckdyb3VwTmFtZXMiLCAidGhlbiIsICJzaG93QVBJUHJldmlldyIsICJnbyIsICJsaW5rTGlzdCIsICJidWYiLCAiX2l0ZXJhdG9yMSIsICJfc3RlcDEiLCAiZ2V0VGltZU9mZnNldCIsICJ0eiIsICJvcHRpb25zIiwgImdldFRpbWVab25lIiwgInRpbWVab25lIiwgInR6Q29tcG9uZW50cyIsICJ1c2VUaW1lT2Zmc2V0IiwgIkludGwiLCAiRGF0ZVRpbWVGb3JtYXQiLCAiZm9ybWF0VG9QYXJ0cyIsICJnZXRMb2NhbGVzIiwgImxvY2FsZXMiLCAidXNlckxhbmd1YWdlIiwgImdldE1XRGF0ZUZvcm1hdCIsICJzdXBwb3J0ZWRMb2NhbGVzT2YiLCAibmF2aWdhdG9yIiwgImxhbmd1YWdlIiwgImVkaXRQcmV2aWV3VGFibGUiLCAicmVhbGx5Q29udHJpYnMiLCAiY3VyYXJ0IiwgIm1ha2VGaXJzdENvbHVtbkxpbmtzIiwgImN1cnJlbnRSZXZpc2lvbiIsICJmaXJzdFJldmlkIiwgIl9pdGVyYXRvcjEwIiwgIl9zdGVwMTAiLCAiZWRpdERhdGUiLCAidGhpc0RheSIsICJmb3JtYXR0ZWREYXRlIiwgInRoaXNUaW1lIiwgImZvcm1hdHRlZFRpbWUiLCAiY29sM3VybCIsICJjb2wzdHh0IiwgImNvbW1lbnQiLCAiY29udGVudCIsICJjb21tZW50aGlkZGVuIiwgImFkanVzdERhdGUiLCAib2Zmc2V0IiwgImNvbnZlcnRUaW1lWm9uZSIsICJ0b0xvY2FsZVN0cmluZyIsICJmb3JtYXR0ZWREYXRlVGltZSIsICJkMiIsICJnZXRGdWxsWWVhciIsICJnZXRNb250aCIsICJnZXREYXRlIiwgImdldEhvdXJzIiwgImdldE1pbnV0ZXMiLCAiZ2V0U2Vjb25kcyIsICJ0b0xvY2FsZURhdGVTdHJpbmciLCAiZ2V0VVRDU2Vjb25kcyIsICJ0b0xvY2FsZVRpbWVTdHJpbmciLCAidXNlcmluZm9SZXNwb25zZSIsICJxdWVyeU9iaiIsICJ1c2VycyIsICJtZXNzYWdlcyIsICJncm91cHMiLCAiX2l0ZXJhdG9yMTEiLCAiX3N0ZXAxMSIsICJncm91cE5hbWUiLCAiZ2xvYmFsdXNlcmluZm8iLCAiX2l0ZXJhdG9yMTIiLCAiX3N0ZXAxMiIsICJnZXRNd0FwaSIsICJsb2FkTWVzc2FnZXNJZk1pc3NpbmciLCAianNPYmoiLCAibWlzc2luZyIsICJjb250ZW50bW9kZWwiLCAiX2l0ZXJhdG9yMTMiLCAiX3N0ZXAxMyIsICJjb250aW51ZSIsICJibGNvbnRpbnVlIiwgIkFQSXNoYXJlZEltYWdlUGFnZVByZXZpZXdIVE1MIiwgInBvcHVwaWQiLCAicmVxdWVzdGlkIiwgImFsdCIsICJpbWFnZXJlcG9zaXRvcnkiLCAiZW5jYXJ0IiwgInNoYXJlZF91cmwiLCAiYXBpY29tbW9uc2Jhc2UiLCAiY29tbW9uc2Jhc2UiLCAibG9hZGVyIiwgImxvYWQiLCAiQVBJaW1hZ2VsaW5rc1ByZXZpZXdIVE1MIiwgImpzb2JqIiwgImltYWdldXNhZ2UiLCAiX2l0ZXJhdG9yMTQiLCAiX3N0ZXAxNCIsICJjYXRlZ29yeW1lbWJlcnMiLCAiX2l0ZXJhdG9yMTUiLCAiX3N0ZXAxNSIsICJjbWNvbnRpbnVlIiwgInF1ZXJ5b2JqIiwgImludmFsaWQiLCAiYmxvY2tlZGJ5IiwgImJsb2NrcGFydGlhbCIsICJsb2NrZWRTdWxBY2NvdW50SXNBdHRhY2hlZFRvVGhpcyIsICJ1bmF0dGFjaGVkIiwgImdlbmRlciIsICJfaXRlcmF0b3IxNiIsICJfc3RlcDE2IiwgIl9pdGVyYXRvcjE3IiwgIl9zdGVwMTciLCAicmVnaXN0cmF0aW9uIiwgIl91c2VyJGVkaXRjb3VudCIsICJlZGl0Y291bnQiLCAidXNlcmNvbnRyaWJzIiwgImJsb2NrcyIsICJyYnN0ciIsICJyYW5nZXN0YXJ0IiwgInJhbmdlZW5kIiwgInJlc3RyaWN0aW9ucyIsICJzcGxpY2UiLCAiX25hdnBvcCIsICJlZGl0cyIsICJzZXR1cERlYnVnZ2luZyIsICJwb3B1cERlYnVnIiwgImNvbnNvbGUiLCAicG9wdXBzSW5zZXJ0SW1hZ2UiLCAiaW1hZ2VpbmZvIiwgImltYWdlcGFnZSIsICJ0aHVtYnVybCIsICJzcmMiLCAibWltZSIsICJkZXNjcmlwdGlvbnVybCIsICJ0b2dnbGVTaXplIiwgInRvZ2dsZVNpemUyIiwgImltZyIsICJmaXJzdENoaWxkIiwgIm1hdGNoZWQiLCAicmVtb3ZlTWF0Y2hlc1VubGVzcyIsICJyZTEiLCAicGFyZW5jb3VudCIsICJyZTIiLCAic2V0TmFtZXNwYWNlcyIsICJzZXRSZWRpcnMiLCAiUiIsICJyZWRpckxpc3RzIiwgImFyIiwgImJlIiwgImJnIiwgImJzIiwgImJuIiwgImNzIiwgImN5IiwgImRlIiwgImVvIiwgImVzIiwgImV0IiwgImdhIiwgImdsIiwgImhlIiwgImh1IiwgImlzIiwgIml0IiwgImphIiwgIm1rIiwgIm5kcyIsICJubCIsICJubiIsICJwbCIsICJwdCIsICJydSIsICJzayIsICJzciIsICJ0dCIsICJ1ayIsICJ2aSIsICJ5aSIsICJ6aCIsICJyZWRpckxpc3QiLCAic2V0SW50ZXJ3aWtpIiwgIndpa2ltZWRpYSIsICJuc1JlIiwgImltYWdlTmFtZXNwYWNlVmFyaWFudHMiLCAiX2kyIiwgIl9PYmplY3QkZW50cmllczIiLCAiX2xvY2FsaXplZE5hbWVzcGFjZUxjIiwgIl9uYW1lc3BhY2VJZCIsICJuc1JlSW1hZ2UiLCAiZ2V0RWRpdGJveFNlbGVjdGlvbiIsICJzZWxlY3Rpb24iLCAiY3JlYXRlUmFuZ2UiLCAic2VsU3RhcnQiLCAic2VsZWN0aW9uU3RhcnQiLCAic2VsRW5kIiwgInNlbGVjdGlvbkVuZCIsICJzZWwiLCAicGlwZSIsICJkb1NlcGFyYXRlU2VsZWN0aW9uUG9wdXAiLCAiTW91c2V0cmFja2VyIiwgImxvb3BEZWxheSIsICJhY3RpdmUiLCAiaG9va3MiLCAicnVuSG9va3MiLCAicmVtb3ZlT2JqIiwgInJlbW92ZUhvb2tzIiwgIm5ld0hvb2tzIiwgInRyYWNrIiwgInBhZ2VYIiwgInBhZ2VZIiwgImRvY0VsdCIsICJkb2N1bWVudEVsZW1lbnQiLCAic2Nyb2xsTGVmdCIsICJzY3JvbGxUb3AiLCAic2V0UG9zaXRpb24iLCAibGFzdEhvb2tfeCIsICJsYXN0SG9va195IiwgImVuYWJsZSIsICJzYXZlZExpc3RlbmVyIiwgInVpZCIsICJub3Nob3ciLCAiY3JlYXRlIiwgInVuaGlkZSIsICJoaWRlIiwgImhvb2tJZHMiLCAiZG93bmxvYWRzIiwgImNvbnN0cmFpbmVkIiwgImhlaWdodCIsICJjcmVhdGVNYWluRGl2IiwgInJlcG9zaXRpb24iLCAibm9MaW1pdEhvciIsICJ0b29XaWRlIiwgInVwZGF0ZURpbWVuc2lvbnMiLCAiY1dpZHRoIiwgImNsaWVudFdpZHRoIiwgIm5hdHVyYWxXaWR0aCIsICJuZXdMZWZ0IiwgInJhaXNlIiwgInpJbmRleCIsICJoaWdoZXN0IiwgInNob3ciLCAidGltZSIsICJzdGFibGVfeCIsICJzdGFibGVfeSIsICJzdGFibGVTaG93IiwgIm5ld194IiwgIm5ld195IiwgImR4IiwgImR5IiwgImZ1enoyIiwgInNob3dTb29uU3RhYmxlVGltZXIiLCAia2V5SG9va3MiLCAiUmVmbGVjdCIsICJhcHBseSIsICJob29rIiwgImhvb2tJZCIsICJfdGhpcyRjbGFzc05hbWUiLCAib25jbGlja0xpc3RlbmVyIiwgInBvc2l0aW9uIiwgIm1pbldpZHRoIiwgImhhbmRsZU5hbWUiLCAic2hpZnRLZXkiLCAiYWJvcnREb3dubG9hZHMiLCAib2Zmc2V0SGVpZ2h0IiwgIl9pdGVyYXRvcjE4IiwgIl9zdGVwMTgiLCAiZGVsRm10IiwgImluc0ZtdCIsICJjb3VudENyb3NzaW5ncyIsICJlamVjdCIsICJyb3ciLCAiX2l0ZXJhdG9yMTkiLCAiX3N0ZXAxOSIsICJzaG9ydGVuRGlmZlN0cmluZyIsICJzaG9ydGVuRGlmZlN0cmluZzIiLCAiY29udGV4dCIsICJkaWZmU3RyaW5nIiwgIm9TcGxpdHRlZCIsICJuU3BsaXR0ZWQiLCAib3V0IiwgImFjYyIsICJtYXhPdXRwdXRQYWlyIiwgInBhaXJlZCIsICJqc1Jlc2VydmVkUHJvcGVydGllcyIsICJkaWZmQnVnQWxlcnQiLCAiZGlmZkJ1Z0FsZXJ0MiIsICJ3b3JkIiwgIm1ha2VEaWZmSGFzaHRhYmxlIiwgIl9zcmMkaSIsICJfcmV0JF9zcmMkaSIsICJvcyIsICJzZXRTaXRlSW5mbyIsICJwb3B1cExvY2FsRGVidWciLCAiaG9zdG5hbWUiLCAid2lraWEiLCAiaXNMb2NhbCIsICJzdGFydHNXaXRoIiwgImNvbW1vbnMiLCAicG9ydCIsICJzaXRlYmFzZSIsICJzZXRVc2VySW5mbyIsICJ1c3VzZXJzIiwgInVzcHJvcCIsICJjYW5SZXZpZXciLCAicmlnaHRzIiwgImZldGNoU3BlY2lhbFBhZ2VOYW1lcyIsICJmb3JtYXQiLCAiZm9ybWF0dmVyc2lvbiIsICJtZXRhIiwgInNpcHJvcCIsICJ1c2VsYW5nIiwgInNtYXhhZ2UiLCAibWF4YWdlIiwgInNwZWNpYWxwYWdlYWxpYXNlcyIsICJzZXRUaXRsZUJhc2UiLCAicHJvdG9jb2wiLCAiYm90SW50ZXJmYWNlUGF0aCIsICJBUElQYXRoIiwgInRpdGxldGFpbCIsICJ3aWtpYmFzZSIsICJzZXRNYWluUmVnZXgiLCAicmVTdGFydCIsICJwcmVUaXRsZXMiLCAicmVFbmQiLCAiYnVpbGRTcGVjaWFsUGFnZUdyb3VwIiwgInNwZWNpYWxQYWdlT2JqIiwgInZhcmlhbnRzIiwgInJlYWxuYW1lIiwgIl9pdGVyYXRvcjIwIiwgImFsaWFzZXMiLCAiX3N0ZXAyMCIsICJhbGlhcyIsICJzZXRSZWdleHBzIiwgIl9pdGVyYXRvcjIxIiwgIl9zdGVwMjEiLCAic3BlY2lhbHBhZ2UiLCAiaW0iLCAiX3RlbXBsYXRlT2JqZWN0NCIsICJfdGVtcGxhdGVPYmplY3Q1IiwgInNldHVwQ2FjaGUiLCAic2V0TWlzYyIsICJjbGllbnQiLCAic2V0dXBQb3B1cHMyIiwgImNvbXBsZXRlZCIsICJzZXRPcHRpb25zIiwgImRlZmF1bHROYXZsaW5rU3BlYyIsICJfaGludCIsICJleHBhbmRDb25kaXRpb25hbE5hdmxpbmtTdHJpbmciLCAiZXhwYW5kQ29uZGl0aW9uYWxOYXZsaW5rU3RyaW5nMiIsICJyZWN1cnNpb25Db3VudCIsICJjb25kaXRpb25hbFNwbGl0UmVnZXgiLCAibnVtUGFyZW5zIiwgInRlc3RTdHJpbmciLCAidHJ1ZVN0cmluZyIsICJmYWxzZVN0cmluZyIsICJ0ZXN0UmVzdWx0IiwgIm5hdmxpbmtTdHJpbmdUb0FycmF5IiwgIl9pdGVyYXRvcjIyIiwgIl9zdGVwMjIiLCAibmF2bGlua1RhZyIsICJzcyIsICJzc3MiLCAibmF2bGlua1N1YnN0aXR1dGVIVE1MIiwgIm5hdmxpbmtEZXB0aCIsICJtYWdpYyIsICJtZW51ZGVwdGgiLCAibWVudXJvd2RlcHRoIiwgIl9pdGVyYXRvcjIzIiwgIl9zdGVwMjMiLCAiZ2V0TmV3V2luIiwgImdldFByaW50RnVuY3Rpb24iLCAidGFnVHlwZSIsICJwcmludCIsICJzaG9ydGN1dCIsICJhZGRQb3B1cFNob3J0Y3V0IiwgInBvcHVwTGlua3NOZXdXaW5kb3ciLCAibmV3V2luIiwgIm5vUG9wdXAiLCAic3BlY2lhbExpbmsiLCAibWFnaWNXYXRjaExpbmsiLCAidGl0bGVkV2lraUxpbmsiLCAiX3BnJGN1cnJlbnQkbGluayRvcmlnIiwgImFyaW5MaW5rIiwgImVkaXRDb3VudGVyTGluayIsICJlZGl0b3JMaXN0TGluayIsICJ0aXRsZWREaWZmTGluayIsICJtYWdpY0hpc3RvcnlMaW5rIiwgInNpbXBsZVBvcHVwcyIsICJwb3B1cE1lbnVMaW5rIiwgInBvcHVwSGFuZGxlS2V5cHJlc3MiLCAicG9wdXBIYW5kbGVLZXlwcmVzczIiLCAiX2V2dCRrZXlDb2RlIiwgImtleUNvZGUiLCAid2hpY2giLCAibGV0dGVyIiwgImZyb21Db2RlUG9pbnQiLCAic3RhcnRMaW5rIiwgImxhc3RQb3B1cExpbmtTZWxlY3RlZCIsICJwcmV2ZW50RGVmYXVsdCIsICJmb2N1cyIsICJvbGRQb3B1cE9ua2V5cHJlc3MiLCAib25rZXlwcmVzcyIsICJhZGRMaW5rUHJvcGVydHkiLCAicHJvcGVydHkiLCAiZGlmZkRhdGEiLCAib2xkUmV2IiwgIm5ld1JldiIsICJhcGkyIiwgImZyb210aXRsZSIsICJ0b3JlbGF0aXZlIiwgImZyb21yZXYiLCAidG9yZXYiLCAiY29tcGFyZSIsICJmcm9tcmV2aWQiLCAidG9yZXZpZCIsICJhZGRSZXZpZXdMaW5rIiwgImRvbmVEaWZmIiwgInJldmlkcyIsICJzdGFibGVfcmV2aWQiLCAiZmxhZ2dlZCIsICJwYXJhbXMyIiwgInBvc3RXaXRoVG9rZW4iLCAiZmFpbCIsICJfaXRlcmF0b3IyNCIsICJfc3RlcDI0IiwgIl9pMyIsICJfcmV2aXNpb25zIiwgInJldmlzaW9uIiwgImluc2VydERpZmYiLCAicm1Cb3JpbmdMaW5lcyIsICJhYWEiLCAiYmIiLCAiYmJiIiwgInN0cmlwT3V0ZXJDb21tb25MaW5lcyIsICJvbGRsaW5lcyIsICJuZXdsaW5lcyIsICJpbm5lciIsICJ0cnVuY2F0ZWQiLCAicG9wdXBEaWZmTWF4TGluZXMiLCAicG9wdXBEaWZmQ29udGV4dExpbmVzIiwgImxpbmVEaWZmIiwgImxpbmVzMiIsICJvbGRsaW5lczIiLCAibmV3bGluZXMyIiwgImRpZmZEYXRlc1RhYmxlIiwgImRpZmZEYXRlc1RhYmxlUm93IiwgImxhYmVsIiwgImxhc3RNb2RpZmllZERhdGUiLCAicmV2bGluayIsICJnZW5lcmFsTGluayIsICJhY3Rpb25OYW1lIiwgInNhdmVkT2xkaWQiLCAib2xkaWREYXRhIiwgInJldmlzaW9uU3RyaW5nIiwgInJldmVydFN1bW1hcnkiLCAiYmFzZSIsICJjc3NDbGFzcyIsICJkZWZhdWx0TmF2bGlua0NsYXNzbmFtZSIsICJnZW5lcmFsTmF2TGluayIsICJnZXRMYXN0Q29udHJpYiIsICJ3aWtpcGFnZSIsICJnZXRIaXN0b3J5SW5mbyIsICJwcm9jZXNzTGFzdENvbnRyaWJJbmZvIiwgImZpcnN0TmV3RWRpdG9yIiwgImVkaXRvciIsICJuZXdVcmwiLCAiZGlzcGxheVVybCIsICJnZXREaWZmU2luY2VNeUVkaXQiLCAicHJvY2Vzc0RpZmZTaW5jZU15RWRpdCIsICJmcmllbmRseU5hbWUiLCAibXlMYXN0RWRpdCIsICJwdXJnZVBvcHVwcyIsICJwcm9jZXNzQWxsUG9wdXBzIiwgIm51bGxpZnkiLCAiZGlzYWJsZVBvcHVwcyIsICJ0b2dnbGVQcmV2aWV3cyIsICJtYWdpY1dhdGNoTGluazIiLCAiX3RlbXBsYXRlT2JqZWN0NiIsICJfcmVmIiwgIl9hc3luY1RvR2VuZXJhdG9yIiwgInJlcURhdGEiLCAidGl0bGVzIiwgInVud2F0Y2giLCAibXdUaXRsZSIsICJuZXdGcm9tVGV4dCIsICJtZXNzYWdlTmFtZSIsICJnZXROYW1lc3BhY2VJZCIsICJwYXJzZURvbSIsICJfeDIiLCAiX3gzIiwgImFyZ3VtZW50cyIsICJqc1VybCIsICJvbkNsaWNrIiwgIl90ZW1wbGF0ZU9iamVjdDciLCAiX3RlbXBsYXRlT2JqZWN0OCIsICJfbCRzZXAiLCAiYXBwZW5kUGFyYW1zVG9MaW5rIiwgImxpbmtzdHIiLCAiY0EiLCAiY2hzIiwgImN1cnJlbnRBcnRpY2xlUmVnZXhCaXQiLCAiX3RlbXBsYXRlT2JqZWN0OSIsICJfdGVtcGxhdGVPYmplY3QwIiwgIl90ZW1wbGF0ZU9iamVjdDEiLCAiX3RlbXBsYXRlT2JqZWN0MTAiLCAibGsiLCAiYWxzb0NoYW5nZUxhYmVsIiwgInNhbmVMaW5rQ2hlY2siLCAidU4iLCAidG9vbERiTmFtZSIsICJjb29raWVTdHlsZSIsICJ0b29sIiwgImRlZmF1bHRUb29sVXJsIiwgInRoZVdpa2kiLCAid2hhdE5leHQiLCAiZ2V0SGlzdG9yeSIsICJwcm9jZXNzSGlzdG9yeSIsICJfaXRlcmF0b3IyNSIsICJfc3RlcDI1IiwgImZpbmlzaFByb2Nlc3NIaXN0b3J5IiwgImhpc3RJbmZvIiwgInByZXZpZCIsICJkZWZhdWx0aXplIiwgIl9wZyRvcHRpb24iLCAiX3BnJG9wdGlvbiR4IiwgIm5ld09wdGlvbiIsICJkZWYiLCAidmFyTmFtZSIsICJ1c2VySXNTeXNvcCIsICJnIiwgImhvdXIxMiIsICJfdGVtcGxhdGVPYmplY3QxMSIsICJlZGl0Q291bnRlckxpbmtIaW50IiwgImFyaW4iLCAib24iLCAib25jZSIsICJkeW5hbWljQ29udGVudEhhbmRsZXIiLCAiJGNvbnRlbnQiLCAicmVnaXN0ZXJIb29rc0ZvclZpc2libGVOYXZwb3BzIiwgImRvSXQiLCAiZWFjaCIsICJfaW5kZXgiLCAiYWRkIiwgIiRvdmVybGF5Il0KfQo=
