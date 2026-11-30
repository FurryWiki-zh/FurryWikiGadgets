/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-MarkRights.js}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/MarkRights}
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

// dist/MarkRights/MarkRights.js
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
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: true
  });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    var _iterator = _createForOfIteratorHelper(__getOwnPropNames(from)), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        let key = _step.value;
        if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
          get: () => from[key],
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", {
  value: true
}), mod);
//! src/MarkRights/MarkRights.ts
var MarkRights_exports = {};
__export(MarkRights_exports, {
  getLocalUserGroups: () => getLocalUserGroups,
  queryUserGroups: () => queryUserGroups
});
module.exports = __toCommonJS(MarkRights_exports);
//! src/MarkRights/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    responsibleoperator: (0, import_ext_gadget.localize)({
      en: "Responsible Operator",
      "zh-hans": "责任运营",
      "zh-hant": "責任運營"
    }),
    steward: (0, import_ext_gadget.localize)({
      en: "Steward",
      "zh-hans": "百科理事员",
      "zh-hant": "百科理事員"
    }),
    checkuser: (0, import_ext_gadget.localize)({
      en: "CheckUser",
      "zh-hans": "用户查核",
      "zh-hant": "用戶查核"
    }),
    suppress: (0, import_ext_gadget.localize)({
      en: "Oversighter",
      "zh-hans": "监督员",
      "zh-hant": "監督員"
    }),
    sysop: (0, import_ext_gadget.localize)({
      en: "SysOp",
      "zh-hans": "管理员",
      "zh-hant": "管理員"
    }),
    "interface-admin": (0, import_ext_gadget.localize)({
      en: "Interface Administrator",
      "zh-hans": "界面管理员",
      "zh-hant": "介面管理員"
    }),
    templateeditor: (0, import_ext_gadget.localize)({
      en: "Template Editor",
      "zh-hans": "模板编辑员",
      "zh-hant": "模板編輯員"
    }),
    importer: (0, import_ext_gadget.localize)({
      en: "Importer",
      "zh-hans": "导入者",
      "zh-hant": "匯入者"
    }),
    patroller: (0, import_ext_gadget.localize)({
      en: "Patroller",
      "zh-hans": "巡查员",
      "zh-hant": "巡查員"
    }),
    autopatrolled: (0, import_ext_gadget.localize)({
      en: "Good Editor",
      "zh-hans": "优质编辑者",
      "zh-hant": "優秀編輯者"
    }),
    eventsponsor: (0, import_ext_gadget.localize)({
      en: "Event Sponsor",
      "zh-hans": "活动组织者",
      "zh-hant": "活動組織者"
    }),
    "massmessage-sender": (0, import_ext_gadget.localize)({
      en: "MassMessage sender",
      "zh-hans": "大量消息发送者",
      "zh-hant": "大量訊息傳送者"
    }),
    confirmed: (0, import_ext_gadget.localize)({
      en: "Confirmed user",
      "zh-hans": "确认用户",
      "zh-hant": "確認用戶"
    }),
    autoconfirmed: (0, import_ext_gadget.localize)({
      en: "Auto-confirmed user",
      "zh-hans": "自动确认用户",
      "zh-hant": "自動確認用戶"
    }),
    bot: (0, import_ext_gadget.localize)({
      en: "Bot",
      "zh-hans": "机器人",
      "zh-hant": "機械人"
    }),
    flood: (0, import_ext_gadget.localize)({
      en: "Flooder",
      "zh-hans": "机器用户",
      "zh-hant": "機械用戶"
    }),
    "ipblock-exempt": (0, import_ext_gadget.localize)({
      en: "Exempted from IP blocks",
      "zh-hans": "IP封禁豁免",
      "zh-hant": "IP封鎖豁免"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/MarkRights/modules/util/appendUserRightsMark.ts
var import_ext_gadget2 = require("ext.gadget.Util");
var supContainerCache = /* @__PURE__ */ new WeakMap();
var getSupContainer = ($element, user) => {
  var _element$closest, _supContainerCache$ge, _cached$;
  const element = $element[0];
  if (!element) {
    return null;
  }
  const container = (_element$closest = element.closest("li")) !== null && _element$closest !== void 0 ? _element$closest : element.parentElement;
  if (!container) {
    return null;
  }
  const cached = (_supContainerCache$ge = supContainerCache.get(container)) === null || _supContainerCache$ge === void 0 ? void 0 : _supContainerCache$ge.get(user);
  return cached !== null && cached !== void 0 && (_cached$ = cached[0]) !== null && _cached$ !== void 0 && _cached$.isConnected ? cached : null;
};
var appendUserRightsMark = (userLinks, userGroups) => {
  for (var _i = 0, _Object$entries = Object.entries(userGroups); _i < _Object$entries.length; _i++) {
    const [user, groups] = _Object$entries[_i];
    const groupsToMark = (0, import_ext_gadget2.uniqueArray)(groups);
    const $elements = userLinks[user];
    if (!groupsToMark.length || !($elements !== null && $elements !== void 0 && $elements.length)) {
      continue;
    }
    var _iterator2 = _createForOfIteratorHelper($elements), _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        const $element = _step2.value;
        let $sups = getSupContainer($element, user);
        const groupsToAdd = groupsToMark.filter((group) => {
          const className = "gadgets-markrights__".concat(group);
          const deprecatedClassName = "gadgets-markrights-".concat(group);
          const $supsOfGroup = $sups === null || $sups === void 0 ? void 0 : $sups.children("sup");
          if (!$supsOfGroup) {
            return true;
          }
          return !$supsOfGroup.hasClass(className) && !$supsOfGroup.hasClass(deprecatedClassName);
        });
        if (!groupsToAdd.length) {
          continue;
        }
        if (!$sups) {
          var _element$closest2;
          const element = $element[0];
          $sups = $("<span>").addClass("gadgets-markrights").attr("data-user", user);
          $element.after($sups);
          const container = element ? (_element$closest2 = element.closest("li")) !== null && _element$closest2 !== void 0 ? _element$closest2 : element.parentElement : null;
          if (container) {
            var _supContainerCache$ge2;
            const containers = (_supContainerCache$ge2 = supContainerCache.get(container)) !== null && _supContainerCache$ge2 !== void 0 ? _supContainerCache$ge2 : /* @__PURE__ */ new Map();
            containers.set(user, $sups);
            supContainerCache.set(container, containers);
          }
        }
        var _iterator3 = _createForOfIteratorHelper(groupsToAdd), _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
            const group = _step3.value;
            $sups.append(
              // The following classes are used here:
              // * see ../types.d.ts
              // * for more information
              $("<sup>").addClass("gadgets-markrights__".concat(group)).addClass("gadgets-markrights-".concat(group)).attr({
                "aria-label": getMessage(group),
                title: getMessage(group)
              })
            );
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
};
//! src/MarkRights/modules/util/generateUserLinks.ts
var generateUserLinks = ($content) => {
  const userLinks = {};
  const $elements = $content.find("a.mw-userlink:not(.mw-anonuserlink)");
  var _iterator4 = _createForOfIteratorHelper($elements), _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
      var _element$nextElementS, _userLinks$user;
      const element = _step4.value;
      const $element = $(element);
      if ((_element$nextElementS = element.nextElementSibling) !== null && _element$nextElementS !== void 0 && _element$nextElementS.classList.contains("gadgets-markrights")) {
        continue;
      }
      const {
        textContent
      } = element;
      const user = textContent === null || textContent === void 0 ? void 0 : textContent.toString();
      if (!user) {
        continue;
      }
      if (mw.util.isIPv4Address(user) || mw.util.isIPv6Address(user)) {
        continue;
      }
      (_userLinks$user = userLinks[user]) !== null && _userLinks$user !== void 0 ? _userLinks$user : userLinks[user] = [];
      userLinks[user][userLinks[user].length] = $element;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return userLinks;
};
//! src/MarkRights/options.json
var storageKeyLocal = "ext.gadget.MarkRights_local-";
var version = 2.1;
//! src/MarkRights/modules/util/api.ts
var import_ext_gadget3 = require("ext.gadget.Util");
var api = (0, import_ext_gadget3.initMwApi)("MarkRights/".concat(version));
//! src/MarkRights/modules/util/getUserGroups.ts
var queryUserGroups = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (ususers) {
    const params = {
      ususers,
      action: "query",
      format: "json",
      formatversion: "2",
      list: "users",
      usprop: "groups",
      smaxage: 600,
      maxage: 600
    };
    const response = yield api.get(params);
    return response;
  });
  return function queryUserGroups2(_x) {
    return _ref.apply(this, arguments);
  };
})();
var getLocalUserGroups = /* @__PURE__ */ (function() {
  var _ref2 = _asyncToGenerator(function* (ususers) {
    const userGroups = {};
    ususers = ususers.filter((username) => {
      if (mw.storage.getObject(storageKeyLocal + username)) {
        userGroups[username] = mw.storage.getObject(storageKeyLocal + username);
      }
      return !Object.keys(userGroups).includes(username);
    });
    try {
      const response = yield queryUserGroups(ususers);
      const {
        users: queryUsers
      } = response["query"];
      var _iterator5 = _createForOfIteratorHelper(queryUsers), _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
          var _userGroups$name;
          const user = _step5.value;
          if (!(user !== null && user !== void 0 && user.name) || !(user !== null && user !== void 0 && user.groups)) {
            continue;
          }
          const {
            name,
            groups,
            implicitgroups
          } = user;
          (_userGroups$name = userGroups[name]) !== null && _userGroups$name !== void 0 ? _userGroups$name : userGroups[name] = [];
          userGroups[name] = [...userGroups[name], ...groups.filter((element) => {
            return element !== "*";
          }), ...(implicitgroups || []).filter((element) => {
            return element !== "*";
          })];
          mw.storage.setObject(storageKeyLocal + name, userGroups[name], 60 * 60);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    } catch (error) {
      console.error("[MarkRights] Ajax error:", error);
    }
    return userGroups;
  });
  return function getLocalUserGroups2(_x2) {
    return _ref2.apply(this, arguments);
  };
})();
//! src/MarkRights/modules/core.ts
var markUserRights = ($content) => {
  const userLinks = generateUserLinks($content);
  const users = Object.keys(userLinks);
  if (!users.length) {
    return;
  }
  const promises = [];
  while (users.length) {
    const ususers = users.splice(0, 25).filter((element) => {
      return !(mw.util.isIPv4Address(element) || mw.util.isIPv6Address(element));
    });
    if (!ususers.length) {
      continue;
    }
    promises[promises.length] = /* @__PURE__ */ _asyncToGenerator(function* () {
      let userGroups = {};
      try {
        userGroups = yield getLocalUserGroups(ususers);
      } catch (error) {
        console.error("[MarkRights] Ajax error:", error);
      }
      const batchUserLinks = {};
      var _iterator6 = _createForOfIteratorHelper(ususers), _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
          const username = _step6.value;
          if (userLinks[username]) {
            batchUserLinks[username] = userLinks[username];
          }
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      appendUserRightsMark(batchUserLinks, userGroups);
    });
  }
  void _asyncToGenerator(function* () {
    for (var _i2 = 0, _promises = promises; _i2 < _promises.length; _i2++) {
      const promise = _promises[_i2];
      try {
        yield promise();
      } catch {
      }
    }
  })();
};
//! src/MarkRights/MarkRights.ts
mw.hook("wikipage.content").add(function markRights($content) {
  if ($content.attr("id") === "mw-content-text" || $content.hasClass("mw-changeslist")) {
    void markUserRights($content);
  }
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL01hcmtSaWdodHMvTWFya1JpZ2h0cy50cyIsICJzcmMvTWFya1JpZ2h0cy9tb2R1bGVzL2kxOG4udHMiLCAic3JjL01hcmtSaWdodHMvbW9kdWxlcy91dGlsL2FwcGVuZFVzZXJSaWdodHNNYXJrLnRzIiwgInNyYy9NYXJrUmlnaHRzL21vZHVsZXMvdXRpbC9nZW5lcmF0ZVVzZXJMaW5rcy50cyIsICJzcmMvTWFya1JpZ2h0cy9vcHRpb25zLmpzb24iLCAic3JjL01hcmtSaWdodHMvbW9kdWxlcy91dGlsL2FwaS50cyIsICJzcmMvTWFya1JpZ2h0cy9tb2R1bGVzL3V0aWwvZ2V0VXNlckdyb3Vwcy50cyIsICJzcmMvTWFya1JpZ2h0cy9tb2R1bGVzL2NvcmUudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIi8qKlxuICogQGRlc2NyaXB0aW9uIOWcqOacgOi/keS/ruaUueOAgeebkeinhuWIl+ihqOOAgeadoeebruWOhuWPsuiusOW9leetieS9jee9ruS7peeJueauiuagvOW8j+aYvuekuuacieeJueauiuadg+mZkOeahOeUqOaIt1xuICovXG5pbXBvcnQge21hcmtVc2VyUmlnaHRzfSBmcm9tICcuL21vZHVsZXMvY29yZSc7XG5cbm13Lmhvb2soJ3dpa2lwYWdlLmNvbnRlbnQnKS5hZGQoZnVuY3Rpb24gbWFya1JpZ2h0cygkY29udGVudCk6IHZvaWQge1xuXHRpZiAoJGNvbnRlbnQuYXR0cignaWQnKSA9PT0gJ213LWNvbnRlbnQtdGV4dCcgfHwgJGNvbnRlbnQuaGFzQ2xhc3MoJ213LWNoYW5nZXNsaXN0JykpIHtcblx0XHR2b2lkIG1hcmtVc2VyUmlnaHRzKCRjb250ZW50KTtcblx0fVxufSk7XG5cbmV4cG9ydCB7Z2V0TG9jYWxVc2VyR3JvdXBzLCBxdWVyeVVzZXJHcm91cHN9IGZyb20gJy4vbW9kdWxlcy91dGlsL2dldFVzZXJHcm91cHMnO1xuIiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHRyZXNwb25zaWJsZW9wZXJhdG9yOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1Jlc3BvbnNpYmxlIE9wZXJhdG9yJyxcblx0XHRcdCd6aC1oYW5zJzogJ+i0o+S7u+i/kOiQpScsXG5cdFx0XHQnemgtaGFudCc6ICfosqzku7vpgYvnh58nLFxuXHRcdH0pLFxuXHRcdHN0ZXdhcmQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnU3Rld2FyZCcsXG5cdFx0XHQnemgtaGFucyc6ICfnmb7np5HnkIbkuovlkZgnLFxuXHRcdFx0J3poLWhhbnQnOiAn55m+56eR55CG5LqL5ZOhJyxcblx0XHR9KSxcblx0XHRjaGVja3VzZXI6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ2hlY2tVc2VyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+eUqOaIt+afpeaguCcsXG5cdFx0XHQnemgtaGFudCc6ICfnlKjmiLbmn6XmoLgnLFxuXHRcdH0pLFxuXHRcdHN1cHByZXNzOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ092ZXJzaWdodGVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ebkeedo+WRmCcsXG5cdFx0XHQnemgtaGFudCc6ICfnm6PnnaPlk6EnLFxuXHRcdH0pLFxuXHRcdHN5c29wOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1N5c09wJyxcblx0XHRcdCd6aC1oYW5zJzogJ+euoeeQhuWRmCcsXG5cdFx0XHQnemgtaGFudCc6ICfnrqHnkIblk6EnLFxuXHRcdH0pLFxuXHRcdCdpbnRlcmZhY2UtYWRtaW4nOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0ludGVyZmFjZSBBZG1pbmlzdHJhdG9yJyxcblx0XHRcdCd6aC1oYW5zJzogJ+eVjOmdoueuoeeQhuWRmCcsXG5cdFx0XHQnemgtaGFudCc6ICfku4vpnaLnrqHnkIblk6EnLFxuXHRcdH0pLFxuXHRcdHRlbXBsYXRlZWRpdG9yOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1RlbXBsYXRlIEVkaXRvcicsXG5cdFx0XHQnemgtaGFucyc6ICfmqKHmnb/nvJbovpHlkZgnLFxuXHRcdFx0J3poLWhhbnQnOiAn5qih5p2/57eo6Lyv5ZOhJyxcblx0XHR9KSxcblx0XHRpbXBvcnRlcjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdJbXBvcnRlcicsXG5cdFx0XHQnemgtaGFucyc6ICflr7zlhaXogIUnLFxuXHRcdFx0J3poLWhhbnQnOiAn5Yyv5YWl6ICFJyxcblx0XHR9KSxcblx0XHRwYXRyb2xsZXI6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUGF0cm9sbGVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+W3oeafpeWRmCcsXG5cdFx0XHQnemgtaGFudCc6ICflt6Hmn6Xlk6EnLFxuXHRcdH0pLFxuXHRcdGF1dG9wYXRyb2xsZWQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnR29vZCBFZGl0b3InLFxuXHRcdFx0J3poLWhhbnMnOiAn5LyY6LSo57yW6L6R6ICFJyxcblx0XHRcdCd6aC1oYW50JzogJ+WEquengOe3qOi8r+iAhScsXG5cdFx0fSksXG5cdFx0ZXZlbnRzcG9uc29yOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0V2ZW50IFNwb25zb3InLFxuXHRcdFx0J3poLWhhbnMnOiAn5rS75Yqo57uE57uH6ICFJyxcblx0XHRcdCd6aC1oYW50JzogJ+a0u+WLlee1hOe5lOiAhScsXG5cdFx0fSksXG5cdFx0J21hc3NtZXNzYWdlLXNlbmRlcic6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTWFzc01lc3NhZ2Ugc2VuZGVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+Wkp+mHj+a2iOaBr+WPkemAgeiAhScsXG5cdFx0XHQnemgtaGFudCc6ICflpKfph4/oqIrmga/lgrPpgIHogIUnLFxuXHRcdH0pLFxuXHRcdGNvbmZpcm1lZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDb25maXJtZWQgdXNlcicsXG5cdFx0XHQnemgtaGFucyc6ICfnoa7orqTnlKjmiLcnLFxuXHRcdFx0J3poLWhhbnQnOiAn56K66KqN55So5oi2Jyxcblx0XHR9KSxcblx0XHRhdXRvY29uZmlybWVkOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0F1dG8tY29uZmlybWVkIHVzZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn6Ieq5Yqo56Gu6K6k55So5oi3Jyxcblx0XHRcdCd6aC1oYW50JzogJ+iHquWLleeiuuiqjeeUqOaIticsXG5cdFx0fSksXG5cdFx0Ym90OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0JvdCcsXG5cdFx0XHQnemgtaGFucyc6ICfmnLrlmajkuronLFxuXHRcdFx0J3poLWhhbnQnOiAn5qmf5qKw5Lq6Jyxcblx0XHR9KSxcblx0XHRmbG9vZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdGbG9vZGVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+acuuWZqOeUqOaItycsXG5cdFx0XHQnemgtaGFudCc6ICfmqZ/morDnlKjmiLYnLFxuXHRcdH0pLFxuXHRcdCdpcGJsb2NrLWV4ZW1wdCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnRXhlbXB0ZWQgZnJvbSBJUCBibG9ja3MnLFxuXHRcdFx0J3poLWhhbnMnOiAnSVDlsIHnpoHosYHlhY0nLFxuXHRcdFx0J3poLWhhbnQnOiAnSVDlsIHpjpbosYHlhY0nLFxuXHRcdH0pLFxuXHR9O1xufTtcblxuY29uc3QgaTE4bk1lc3NhZ2VzID0gZ2V0STE4bk1lc3NhZ2VzKCk7XG5cbmNvbnN0IGdldE1lc3NhZ2U6IEdldE1lc3NhZ2VzPHR5cGVvZiBpMThuTWVzc2FnZXM+ID0gKGtleSkgPT4ge1xuXHRyZXR1cm4gaTE4bk1lc3NhZ2VzW2tleV0gfHwga2V5O1xufTtcblxuZXhwb3J0IHtnZXRNZXNzYWdlfTtcbiIsICJpbXBvcnQgdHlwZSB7VXNlclJpZ2h0c30gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuLi9pMThuJztcbmltcG9ydCB7dW5pcXVlQXJyYXl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5cbnR5cGUgVXNlckxpbmtzID0gUmVjb3JkPHN0cmluZywgSlF1ZXJ5PEhUTUxBbmNob3JFbGVtZW50PltdPjtcblxuLyoqXG4gKiBDYWNoZSBvZiB0aGUgYDxzcGFuIGNsYXNzPVwiZ2FkZ2V0cy1tYXJrcmlnaHRzXCI+YCBjb250YWluZXJzLCBrZXllZCBieSB0aGVpciBjb250YWluZXIgZWxlbWVudFxuICogKGBsaWAsIG9yIHRoZSBwYXJlbnQgb2YgdGhlIGxpbmsgZm9yIHRhYmxlIHJvd3MpIGFuZCB0aGVuIGJ5IHRoZSB1c2VyIG5hbWUuXG4gKlxuICogQSBjb250YWluZXIgY2FuIGhvbGQgc2V2ZXJhbCB1c2VyIGxpbmtzIChlLmcuIHRoZSBgY2hhbmdlZGJ5YCBoZWFkZXIgb2YgYSBncm91cGVkIFJlY2VudENoYW5nZXNcbiAqIHJvdyksIHNvIHRoZSBtYXJrcyBvZiBkaWZmZXJlbnQgdXNlcnMgbXVzdCBuZXZlciBzaGFyZSBvbmUgY29udGFpbmVyOiBlYWNoIHVzZXIgZ2V0cyBhbiBvd24gc3Bhbi5cbiAqL1xuY29uc3Qgc3VwQ29udGFpbmVyQ2FjaGUgPSBuZXcgV2Vha01hcDxFbGVtZW50LCBNYXA8c3RyaW5nLCBKUXVlcnk+PigpO1xuXG5jb25zdCBnZXRTdXBDb250YWluZXIgPSAoJGVsZW1lbnQ6IEpRdWVyeTxIVE1MQW5jaG9yRWxlbWVudD4sIHVzZXI6IHN0cmluZyk6IEpRdWVyeSB8IG51bGwgPT4ge1xuXHRjb25zdCBlbGVtZW50ID0gJGVsZW1lbnRbMF07XG5cdGlmICghZWxlbWVudCkge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cblx0Y29uc3QgY29udGFpbmVyOiBFbGVtZW50IHwgbnVsbCA9IGVsZW1lbnQuY2xvc2VzdCgnbGknKSA/PyBlbGVtZW50LnBhcmVudEVsZW1lbnQ7XG5cdGlmICghY29udGFpbmVyKSB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblxuXHRjb25zdCBjYWNoZWQgPSBzdXBDb250YWluZXJDYWNoZS5nZXQoY29udGFpbmVyKT8uZ2V0KHVzZXIpO1xuXHRyZXR1cm4gY2FjaGVkPy5bMF0/LmlzQ29ubmVjdGVkID8gY2FjaGVkIDogbnVsbDtcbn07XG5cbmNvbnN0IGFwcGVuZFVzZXJSaWdodHNNYXJrID0gKHVzZXJMaW5rczogVXNlckxpbmtzLCB1c2VyR3JvdXBzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT4pOiB2b2lkID0+IHtcblx0Ly8gT25seSB3YWxrIHRoZSB1c2VycyBvZiB0aGlzIGJhdGNoOiBgdXNlckdyb3Vwc2AgYWxzbyBjb250YWlucyB0aGUgY2FjaGVkIGVudHJpZXMuXG5cdGZvciAoY29uc3QgW3VzZXIsIGdyb3Vwc10gb2YgT2JqZWN0LmVudHJpZXModXNlckdyb3VwcykpIHtcblx0XHRjb25zdCBncm91cHNUb01hcmsgPSB1bmlxdWVBcnJheShncm91cHMpO1xuXHRcdGNvbnN0ICRlbGVtZW50cyA9IHVzZXJMaW5rc1t1c2VyXTtcblxuXHRcdC8vIE5vIGdyb3VwIChvciBubyBsaW5rIG9uIHRoaXMgY29udGVudCkgbWVhbnMgbm90aGluZyB0byBhZGQg4oCUIGRvIG5vdCBjcmVhdGUgYW4gZW1wdHkgY29udGFpbmVyLlxuXHRcdGlmICghZ3JvdXBzVG9NYXJrLmxlbmd0aCB8fCAhJGVsZW1lbnRzPy5sZW5ndGgpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdGZvciAoY29uc3QgJGVsZW1lbnQgb2YgJGVsZW1lbnRzKSB7XG5cdFx0XHRsZXQgJHN1cHMgPSBnZXRTdXBDb250YWluZXIoJGVsZW1lbnQsIHVzZXIpO1xuXG5cdFx0XHRjb25zdCBncm91cHNUb0FkZCA9IGdyb3Vwc1RvTWFyay5maWx0ZXIoKGdyb3VwKSA9PiB7XG5cdFx0XHRcdGNvbnN0IGNsYXNzTmFtZSA9IGBnYWRnZXRzLW1hcmtyaWdodHNfXyR7Z3JvdXB9YDtcblx0XHRcdFx0Y29uc3QgZGVwcmVjYXRlZENsYXNzTmFtZSA9IGBnYWRnZXRzLW1hcmtyaWdodHMtJHtncm91cH1gO1xuXHRcdFx0XHRjb25zdCAkc3Vwc09mR3JvdXAgPSAkc3Vwcz8uY2hpbGRyZW4oJ3N1cCcpO1xuXHRcdFx0XHRpZiAoISRzdXBzT2ZHcm91cCkge1xuXHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAhJHN1cHNPZkdyb3VwLmhhc0NsYXNzKGNsYXNzTmFtZSkgJiYgISRzdXBzT2ZHcm91cC5oYXNDbGFzcyhkZXByZWNhdGVkQ2xhc3NOYW1lKTtcblx0XHRcdH0pO1xuXG5cdFx0XHRpZiAoIWdyb3Vwc1RvQWRkLmxlbmd0aCkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0aWYgKCEkc3Vwcykge1xuXHRcdFx0XHRjb25zdCBlbGVtZW50ID0gJGVsZW1lbnRbMF07XG5cdFx0XHRcdCRzdXBzID0gJCgnPHNwYW4+JykuYWRkQ2xhc3MoJ2dhZGdldHMtbWFya3JpZ2h0cycpLmF0dHIoJ2RhdGEtdXNlcicsIHVzZXIpO1xuXHRcdFx0XHQkZWxlbWVudC5hZnRlcigkc3Vwcyk7XG5cblx0XHRcdFx0Y29uc3QgY29udGFpbmVyOiBFbGVtZW50IHwgbnVsbCA9IGVsZW1lbnQgPyAoZWxlbWVudC5jbG9zZXN0KCdsaScpID8/IGVsZW1lbnQucGFyZW50RWxlbWVudCkgOiBudWxsO1xuXHRcdFx0XHRpZiAoY29udGFpbmVyKSB7XG5cdFx0XHRcdFx0Y29uc3QgY29udGFpbmVyczogTWFwPHN0cmluZywgSlF1ZXJ5PiA9IHN1cENvbnRhaW5lckNhY2hlLmdldChjb250YWluZXIpID8/IG5ldyBNYXAoKTtcblx0XHRcdFx0XHRjb250YWluZXJzLnNldCh1c2VyLCAkc3Vwcyk7XG5cdFx0XHRcdFx0c3VwQ29udGFpbmVyQ2FjaGUuc2V0KGNvbnRhaW5lciwgY29udGFpbmVycyk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblxuXHRcdFx0Zm9yIChjb25zdCBncm91cCBvZiBncm91cHNUb0FkZCkge1xuXHRcdFx0XHQkc3Vwcy5hcHBlbmQoXG5cdFx0XHRcdFx0Ly8gVGhlIGZvbGxvd2luZyBjbGFzc2VzIGFyZSB1c2VkIGhlcmU6XG5cdFx0XHRcdFx0Ly8gKiBzZWUgLi4vdHlwZXMuZC50c1xuXHRcdFx0XHRcdC8vICogZm9yIG1vcmUgaW5mb3JtYXRpb25cblx0XHRcdFx0XHQkKCc8c3VwPicpXG5cdFx0XHRcdFx0XHQuYWRkQ2xhc3MoYGdhZGdldHMtbWFya3JpZ2h0c19fJHtncm91cH1gKVxuXHRcdFx0XHRcdFx0LmFkZENsYXNzKGBnYWRnZXRzLW1hcmtyaWdodHMtJHtncm91cH1gKVxuXHRcdFx0XHRcdFx0LmF0dHIoe1xuXHRcdFx0XHRcdFx0XHQnYXJpYS1sYWJlbCc6IGdldE1lc3NhZ2UoZ3JvdXAgYXMgVXNlclJpZ2h0cyksXG5cdFx0XHRcdFx0XHRcdHRpdGxlOiBnZXRNZXNzYWdlKGdyb3VwIGFzIFVzZXJSaWdodHMpLFxuXHRcdFx0XHRcdFx0fSlcblx0XHRcdFx0KTtcblx0XHRcdH1cblx0XHR9XG5cdH1cbn07XG5cbmV4cG9ydCB7YXBwZW5kVXNlclJpZ2h0c01hcmt9O1xuIiwgImNvbnN0IGdlbmVyYXRlVXNlckxpbmtzID0gKCRjb250ZW50OiBKUXVlcnkpOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+W10+ID0+IHtcblx0Y29uc3QgdXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+W10+ID0ge307XG5cdGNvbnN0ICRlbGVtZW50cyA9ICRjb250ZW50LmZpbmQ8SFRNTEFuY2hvckVsZW1lbnQ+KCdhLm13LXVzZXJsaW5rOm5vdCgubXctYW5vbnVzZXJsaW5rKScpO1xuXG5cdGZvciAoY29uc3QgZWxlbWVudCBvZiAkZWxlbWVudHMpIHtcblx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5PEhUTUxBbmNob3JFbGVtZW50PiA9ICQoZWxlbWVudCk7XG5cblx0XHQvLyBPbmx5IHNraXAgdGhlIGxpbmsgd2hlbiBpdCBhbHJlYWR5IG93bnMgYSBtYXJrIGNvbnRhaW5lcjogYSBjb250YWluZXIgbWF5IGhvbGQgc2V2ZXJhbFxuXHRcdC8vIHVzZXIgbGlua3MgKGUuZy4gZ3JvdXBlZCBSZWNlbnRDaGFuZ2VzIHJvd3MpLCBhbmQgYSBzaWJsaW5nIHNwYW4gYmVsb25ncyB0byB0aGF0IGFuY2hvciBvbmx5LlxuXHRcdGlmIChlbGVtZW50Lm5leHRFbGVtZW50U2libGluZz8uY2xhc3NMaXN0LmNvbnRhaW5zKCdnYWRnZXRzLW1hcmtyaWdodHMnKSkge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0Y29uc3Qge3RleHRDb250ZW50fSA9IGVsZW1lbnQ7XG5cdFx0Y29uc3QgdXNlcjogc3RyaW5nIHwgdW5kZWZpbmVkID0gdGV4dENvbnRlbnQ/LnRvU3RyaW5nKCk7XG5cblx0XHRpZiAoIXVzZXIpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdGlmIChtdy51dGlsLmlzSVB2NEFkZHJlc3ModXNlcikgfHwgbXcudXRpbC5pc0lQdjZBZGRyZXNzKHVzZXIpKSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cblx0XHR1c2VyTGlua3NbdXNlcl0gPz89IFtdO1xuXG5cdFx0dXNlckxpbmtzW3VzZXJdW3VzZXJMaW5rc1t1c2VyXS5sZW5ndGhdID0gJGVsZW1lbnQ7IC8vIFJlcGxhY2UgQXJyYXkjcHVzaCB0byBhdm9pZCBjb3JlLWpzIHBvbHlmaWxsaW5nXG5cdH1cblxuXHRyZXR1cm4gdXNlckxpbmtzO1xufTtcblxuZXhwb3J0IHtnZW5lcmF0ZVVzZXJMaW5rc307XG4iLCAie1xuXHRcInN0b3JhZ2VLZXlHbG9iYWxcIjogXCJleHQuZ2FkZ2V0Lk1hcmtSaWdodHNfZ2xvYmFsLVwiLFxuXHRcInN0b3JhZ2VLZXlMb2NhbFwiOiBcImV4dC5nYWRnZXQuTWFya1JpZ2h0c19sb2NhbC1cIixcblx0XCJ2ZXJzaW9uXCI6IDIuMVxufVxuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7aW5pdE13QXBpfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuXG5jb25zdCBhcGk6IG13LkFwaSA9IGluaXRNd0FwaShgTWFya1JpZ2h0cy8ke09QVElPTlMudmVyc2lvbn1gKTtcblxuZXhwb3J0IHthcGl9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7YXBpfSBmcm9tICcuL2FwaSc7XG5cbmNvbnN0IHF1ZXJ5VXNlckdyb3VwcyA9IGFzeW5jICh1c3VzZXJzOiBzdHJpbmcgfCBzdHJpbmdbXSkgPT4ge1xuXHRjb25zdCBwYXJhbXM6IEFwaVF1ZXJ5VXNlcnNQYXJhbXMgPSB7XG5cdFx0dXN1c2Vycyxcblx0XHRhY3Rpb246ICdxdWVyeScsXG5cdFx0Zm9ybWF0OiAnanNvbicsXG5cdFx0Zm9ybWF0dmVyc2lvbjogJzInLFxuXHRcdGxpc3Q6ICd1c2VycycsXG5cdFx0dXNwcm9wOiAnZ3JvdXBzJyxcblx0XHRzbWF4YWdlOiA2MDAsXG5cdFx0bWF4YWdlOiA2MDAsXG5cdH07XG5cdGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgYXBpLmdldChwYXJhbXMpO1xuXG5cdHJldHVybiByZXNwb25zZTtcbn07XG5cbmNvbnN0IGdldExvY2FsVXNlckdyb3VwcyA9IGFzeW5jICh1c3VzZXJzOiBzdHJpbmdbXSk6IFByb21pc2U8UmVjb3JkPHN0cmluZywgc3RyaW5nW10+PiA9PiB7XG5cdGNvbnN0IHVzZXJHcm91cHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPiA9IHt9O1xuXG5cdHVzdXNlcnMgPSB1c3VzZXJzLmZpbHRlcigodXNlcm5hbWUpID0+IHtcblx0XHRpZiAobXcuc3RvcmFnZS5nZXRPYmplY3QoT1BUSU9OUy5zdG9yYWdlS2V5TG9jYWwgKyB1c2VybmFtZSkpIHtcblx0XHRcdHVzZXJHcm91cHNbdXNlcm5hbWVdID0gbXcuc3RvcmFnZS5nZXRPYmplY3QoT1BUSU9OUy5zdG9yYWdlS2V5TG9jYWwgKyB1c2VybmFtZSkgYXMgc3RyaW5nW107XG5cdFx0fVxuXG5cdFx0cmV0dXJuICFPYmplY3Qua2V5cyh1c2VyR3JvdXBzKS5pbmNsdWRlcyh1c2VybmFtZSk7XG5cdH0pO1xuXG5cdHRyeSB7XG5cdFx0Y29uc3QgcmVzcG9uc2UgPSBhd2FpdCBxdWVyeVVzZXJHcm91cHModXN1c2Vycyk7XG5cdFx0Y29uc3Qge3VzZXJzOiBxdWVyeVVzZXJzfSA9IHJlc3BvbnNlWydxdWVyeSddIGFzIHtcblx0XHRcdHVzZXJzOiB7Z3JvdXBzOiBzdHJpbmdbXTsgaW1wbGljaXRncm91cHM6IHN0cmluZ1tdOyBuYW1lOiBzdHJpbmd9W107XG5cdFx0fTtcblxuXHRcdGZvciAoY29uc3QgdXNlciBvZiBxdWVyeVVzZXJzKSB7XG5cdFx0XHRpZiAoIXVzZXI/Lm5hbWUgfHwgIXVzZXI/Lmdyb3Vwcykge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0Y29uc3Qge25hbWUsIGdyb3VwcywgaW1wbGljaXRncm91cHN9ID0gdXNlcjtcblxuXHRcdFx0dXNlckdyb3Vwc1tuYW1lXSA/Pz0gW107XG5cblx0XHRcdHVzZXJHcm91cHNbbmFtZV0gPSBbXG5cdFx0XHRcdC4uLnVzZXJHcm91cHNbbmFtZV0sXG5cdFx0XHRcdC4uLmdyb3Vwcy5maWx0ZXIoKGVsZW1lbnQpID0+IHtcblx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudCAhPT0gJyonO1xuXHRcdFx0XHR9KSxcblx0XHRcdFx0Li4uKGltcGxpY2l0Z3JvdXBzIHx8IFtdKS5maWx0ZXIoKGVsZW1lbnQpID0+IHtcblx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudCAhPT0gJyonO1xuXHRcdFx0XHR9KSxcblx0XHRcdF07XG5cblx0XHRcdC8vIENhY2hlIGZvciAxIGhvdXJcblx0XHRcdG13LnN0b3JhZ2Uuc2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUxvY2FsICsgbmFtZSwgdXNlckdyb3Vwc1tuYW1lXSwgNjAgKiA2MCk7XG5cdFx0fVxuXHR9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuXHRcdGNvbnNvbGUuZXJyb3IoJ1tNYXJrUmlnaHRzXSBBamF4IGVycm9yOicsIGVycm9yKTtcblx0fVxuXG5cdHJldHVybiB1c2VyR3JvdXBzO1xufTtcblxuZXhwb3J0IHtnZXRMb2NhbFVzZXJHcm91cHMsIHF1ZXJ5VXNlckdyb3Vwc307XG4iLCAiaW1wb3J0IHthcHBlbmRVc2VyUmlnaHRzTWFya30gZnJvbSAnLi91dGlsL2FwcGVuZFVzZXJSaWdodHNNYXJrJztcbmltcG9ydCB7Z2VuZXJhdGVVc2VyTGlua3N9IGZyb20gJy4vdXRpbC9nZW5lcmF0ZVVzZXJMaW5rcyc7XG5pbXBvcnQge2dldExvY2FsVXNlckdyb3Vwc30gZnJvbSAnLi91dGlsL2dldFVzZXJHcm91cHMnO1xuXG5jb25zdCBtYXJrVXNlclJpZ2h0cyA9ICgkY29udGVudDogSlF1ZXJ5KTogdm9pZCA9PiB7XG5cdGNvbnN0IHVzZXJMaW5rcyA9IGdlbmVyYXRlVXNlckxpbmtzKCRjb250ZW50KTtcblxuXHQvLyBDb252ZXJ0IHVzZXJzIGludG8gYXJyYXlcblx0Y29uc3QgdXNlcnM6IHN0cmluZ1tdID0gT2JqZWN0LmtleXModXNlckxpbmtzKTtcblx0aWYgKCF1c2Vycy5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBwcm9taXNlczogKCgpID0+IFByb21pc2U8dm9pZD4pW10gPSBbXTtcblxuXHR3aGlsZSAodXNlcnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdXN1c2VycyA9IHVzZXJzLnNwbGljZSgwLCAyNSkuZmlsdGVyKChlbGVtZW50KSA9PiB7XG5cdFx0XHRyZXR1cm4gIShtdy51dGlsLmlzSVB2NEFkZHJlc3MoZWxlbWVudCkgfHwgbXcudXRpbC5pc0lQdjZBZGRyZXNzKGVsZW1lbnQpKTtcblx0XHR9KTtcblxuXHRcdGlmICghdXN1c2Vycy5sZW5ndGgpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdHByb21pc2VzW3Byb21pc2VzLmxlbmd0aF0gPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0XHRsZXQgdXNlckdyb3VwczogUmVjb3JkPHN0cmluZywgc3RyaW5nW10+ID0ge307XG5cblx0XHRcdHRyeSB7XG5cdFx0XHRcdHVzZXJHcm91cHMgPSBhd2FpdCBnZXRMb2NhbFVzZXJHcm91cHModXN1c2Vycyk7XG5cdFx0XHR9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuXHRcdFx0XHRjb25zb2xlLmVycm9yKCdbTWFya1JpZ2h0c10gQWpheCBlcnJvcjonLCBlcnJvcik7XG5cdFx0XHR9XG5cblx0XHRcdGNvbnN0IGJhdGNoVXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+W10+ID0ge307XG5cdFx0XHRmb3IgKGNvbnN0IHVzZXJuYW1lIG9mIHVzdXNlcnMpIHtcblx0XHRcdFx0aWYgKHVzZXJMaW5rc1t1c2VybmFtZV0pIHtcblx0XHRcdFx0XHRiYXRjaFVzZXJMaW5rc1t1c2VybmFtZV0gPSB1c2VyTGlua3NbdXNlcm5hbWVdO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cblx0XHRcdGFwcGVuZFVzZXJSaWdodHNNYXJrKGJhdGNoVXNlckxpbmtzLCB1c2VyR3JvdXBzKTtcblx0XHR9O1xuXHR9XG5cblx0dm9pZCAoYXN5bmMgKCkgPT4ge1xuXHRcdGZvciAoY29uc3QgcHJvbWlzZSBvZiBwcm9taXNlcykge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YXdhaXQgcHJvbWlzZSgpO1xuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0fSkoKTtcbn07XG5cbmV4cG9ydCB7bWFya1VzZXJSaWdodHN9O1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxxQkFBQSxDQUFBO0FBQUFDLFNBQUFELG9CQUFBO0VBQUFFLG9CQUFBQSxNQUFBQTtFQUFBQyxpQkFBQUEsTUFBQUE7QUFBQSxDQUFBO0FBQUFDLE9BQUFDLFVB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VUFBQUQsVUFBQUQsR0FBQTtBQUNWLFVBQUk7QUFDSCxjQUFNRSxRQUFRO01BQ2YsUUFBUTtNQUFDO0lBQ1Y7RUFDRCxDQUFBLEVBQUc7QUFDSjs7QVA5Q0FqRCxHQUFHa0QsS0FBSyxrQkFBa0IsRUFBRUMsSUFBSSxTQUFTQyxXQUFXL0QsVUFBZ0I7QUFDbkUsTUFBSUEsU0FBU2QsS0FBSyxJQUFJLE1BQU0scUJBQXFCYyxTQUFTbEIsU0FBUyxnQkFBZ0IsR0FBRztBQUNyRixTQUFLc0UsZUFBZXBELFFBQVE7RUFDN0I7QUFDRCxDQUFDOyIsCiAgIm5hbWVzIjogWyJNYXJrUmlnaHRzX2V4cG9ydHMiLCAiX19leHBvcnQiLCAiZ2V0TG9jYWxVc2VyR3JvdXBzIiwgInF1ZXJ5VXNlckdyb3VwcyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJfX3RvQ29tbW9uSlMiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAicmVxdWlyZSIsICJnZXRJMThuTWVzc2FnZXMiLCAicmVzcG9uc2libGVvcGVyYXRvciIsICJsb2NhbGl6ZSIsICJlbiIsICJzdGV3YXJkIiwgImNoZWNrdXNlciIsICJzdXBwcmVzcyIsICJzeXNvcCIsICJ0ZW1wbGF0ZWVkaXRvciIsICJpbXBvcnRlciIsICJwYXRyb2xsZXIiLCAiYXV0b3BhdHJvbGxlZCIsICJldmVudHNwb25zb3IiLCAiY29uZmlybWVkIiwgImF1dG9jb25maXJtZWQiLCAiYm90IiwgImZsb29kIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJpbXBvcnRfZXh0X2dhZGdldDIiLCAic3VwQ29udGFpbmVyQ2FjaGUiLCAiV2Vha01hcCIsICJnZXRTdXBDb250YWluZXIiLCAiJGVsZW1lbnQiLCAidXNlciIsICJfZWxlbWVudCRjbG9zZXN0IiwgIl9zdXBDb250YWluZXJDYWNoZSRnZSIsICJfY2FjaGVkJCIsICJlbGVtZW50IiwgImNvbnRhaW5lciIsICJjbG9zZXN0IiwgInBhcmVudEVsZW1lbnQiLCAiY2FjaGVkIiwgImdldCIsICJpc0Nvbm5lY3RlZCIsICJhcHBlbmRVc2VyUmlnaHRzTWFyayIsICJ1c2VyTGlua3MiLCAidXNlckdyb3VwcyIsICJfaSIsICJfT2JqZWN0JGVudHJpZXMiLCAiT2JqZWN0IiwgImVudHJpZXMiLCAibGVuZ3RoIiwgImdyb3VwcyIsICJncm91cHNUb01hcmsiLCAidW5pcXVlQXJyYXkiLCAiJGVsZW1lbnRzIiwgIl9pdGVyYXRvcjIiLCAiX2NyZWF0ZUZvck9mSXRlcmF0b3JIZWxwZXIiLCAiX3N0ZXAyIiwgInMiLCAibiIsICJkb25lIiwgInZhbHVlIiwgIiRzdXBzIiwgImdyb3Vwc1RvQWRkIiwgImZpbHRlciIsICJncm91cCIsICJjbGFzc05hbWUiLCAiY29uY2F0IiwgImRlcHJlY2F0ZWRDbGFzc05hbWUiLCAiJHN1cHNPZkdyb3VwIiwgImNoaWxkcmVuIiwgImhhc0NsYXNzIiwgIl9lbGVtZW50JGNsb3Nlc3QyIiwgIiQiLCAiYWRkQ2xhc3MiLCAiYXR0ciIsICJhZnRlciIsICJfc3VwQ29udGFpbmVyQ2FjaGUkZ2UyIiwgImNvbnRhaW5lcnMiLCAiTWFwIiwgInNldCIsICJfaXRlcmF0b3IzIiwgIl9zdGVwMyIsICJhcHBlbmQiLCAidGl0bGUiLCAiZXJyIiwgImUiLCAiZiIsICJnZW5lcmF0ZVVzZXJMaW5rcyIsICIkY29udGVudCIsICJmaW5kIiwgIl9pdGVyYXRvcjQiLCAiX3N0ZXA0IiwgIl9lbGVtZW50JG5leHRFbGVtZW50UyIsICJfdXNlckxpbmtzJHVzZXIiLCAibmV4dEVsZW1lbnRTaWJsaW5nIiwgImNsYXNzTGlzdCIsICJjb250YWlucyIsICJ0ZXh0Q29udGVudCIsICJ0b1N0cmluZyIsICJtdyIsICJ1dGlsIiwgImlzSVB2NEFkZHJlc3MiLCAiaXNJUHY2QWRkcmVzcyIsICJzdG9yYWdlS2V5TG9jYWwiLCAidmVyc2lvbiIsICJpbXBvcnRfZXh0X2dhZGdldDMiLCAiYXBpIiwgImluaXRNd0FwaSIsICJfcmVmIiwgIl9hc3luY1RvR2VuZXJhdG9yIiwgInVzdXNlcnMiLCAicGFyYW1zIiwgImFjdGlvbiIsICJmb3JtYXQiLCAiZm9ybWF0dmVyc2lvbiIsICJsaXN0IiwgInVzcHJvcCIsICJzbWF4YWdlIiwgIm1heGFnZSIsICJyZXNwb25zZSIsICJfeCIsICJhcHBseSIsICJhcmd1bWVudHMiLCAiX3JlZjIiLCAidXNlcm5hbWUiLCAic3RvcmFnZSIsICJnZXRPYmplY3QiLCAia2V5cyIsICJpbmNsdWRlcyIsICJ1c2VycyIsICJxdWVyeVVzZXJzIiwgIl9pdGVyYXRvcjUiLCAiX3N0ZXA1IiwgIl91c2VyR3JvdXBzJG5hbWUiLCAibmFtZSIsICJpbXBsaWNpdGdyb3VwcyIsICJzZXRPYmplY3QiLCAiZXJyb3IiLCAiY29uc29sZSIsICJfeDIiLCAibWFya1VzZXJSaWdodHMiLCAicHJvbWlzZXMiLCAic3BsaWNlIiwgImJhdGNoVXNlckxpbmtzIiwgIl9pdGVyYXRvcjYiLCAiX3N0ZXA2IiwgIl9pMiIsICJfcHJvbWlzZXMiLCAicHJvbWlzZSIsICJob29rIiwgImFkZCIsICJtYXJrUmlnaHRzIl0KfQo=
