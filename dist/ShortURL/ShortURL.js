/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/ShortURL}
 * @author 安忆 <i@anyi.in>; WaitSpring <me@waitspring.com>
 * @license GPL-3.0-or-later {@link https://furrywiki.org.cn/wiki/H:GPLV3}
 */

/**
 * Copyright (C)  安忆
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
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

// dist/ShortURL/ShortURL.js
//! src/ShortURL/modules/util/checkRevisionPage.ts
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
var checkRevisionPage = ($content) => {
  return ($content.find("#contentSub #mw-revision-nav").length || $content.find("main#content>.pre-content #mw-revision-nav").length) > 0;
};
//! src/ShortURL/modules/util/getShortDomains.ts
var getShortDomains = () => {
  const {
    wgWikiID
  } = mw.config.get();
  let domains2 = [];
  switch (wgWikiID) {
    case "furrywiki":
      domains2 = ["furbk.wiki"];
      break;
  }
  return domains2;
};
//! src/ShortURL/modules/addLink.ts
var import_vue3 = require("vue");
var import_ext_gadget3 = require("ext.gadget.Clipboard");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var ShortURLDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "ShortURLDialog",
  props: {
    title: {
      type: String,
      required: true
    },
    items: {
      type: Array,
      required: true
    },
    copyLabel: {
      type: String,
      required: true
    },
    closeLabel: {
      type: String,
      required: true
    },
    onCopy: {
      type: Function,
      required: true
    },
    onClose: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const close = () => {
      props.onClose();
    };
    const handleOpenChange = (open) => {
      if (!open) {
        close();
      }
    };
    const copy = (text) => {
      void props.onCopy(text);
    };
    const cdxIconCopy = {
      path: "M13 19H1V7h6V1h12v12h-6zm-6-6V9H3v8h8v-4zm2-2h8V3H9z",
      shouldFlip: true
    };
    const __returned__ = {
      props,
      close,
      handleOpenChange,
      copy,
      cdxIconCopy,
      get CdxButton() {
        return import_codex.CdxButton;
      },
      get CdxDialog() {
        return import_codex.CdxDialog;
      },
      get CdxIcon() {
        return import_codex.CdxIcon;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue2 = require("vue");
var _hoisted_1 = {
  class: "gadget-short-url__list"
};
var _hoisted_2 = {
  class: "gadget-short-url__label"
};
var _hoisted_3 = {
  class: "gadget-short-url__text"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $props.title,
    "default-action": {
      label: $props.closeLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.close
  }, {
    default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createElementVNode)("div", _hoisted_1, [((0, import_vue2.openBlock)(true), (0, import_vue2.createElementBlock)(
      import_vue2.Fragment,
      null,
      (0, import_vue2.renderList)($props.items, (item) => {
        return (0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)("div", {
          key: item.text,
          class: "gadget-short-url__item"
        }, [(0, import_vue2.createElementVNode)(
          "div",
          _hoisted_2,
          (0, import_vue2.toDisplayString)(item.label),
          1
          /* TEXT */
        ), (0, import_vue2.createElementVNode)(
          "code",
          _hoisted_3,
          (0, import_vue2.toDisplayString)(item.text),
          1
          /* TEXT */
        ), (0, import_vue2.createVNode)($setup["CdxButton"], {
          weight: "normal",
          "aria-label": $props.copyLabel,
          onClick: ($event) => $setup.copy(item.text)
        }, {
          default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createVNode)($setup["CdxIcon"], {
            icon: $setup.cdxIconCopy
          }), (0, import_vue2.createTextVNode)(
            " " + (0, import_vue2.toDisplayString)($props.copyLabel),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["aria-label", "onClick"])]);
      }),
      128
      /* KEYED_FRAGMENT */
    ))])]),
    _: 1
    /* STABLE */
  }, 8, ["title", "default-action"]);
}
//! src/ShortURL/modules/ShortURLDialog.vue
ShortURLDialog_default.render = render;
ShortURLDialog_default.__file = "src\\ShortURL\\modules\\ShortURLDialog.vue";
ShortURLDialog_default.__scopeId = "data-v-dfe7ba40";
var ShortURLDialog_default2 = ShortURLDialog_default;
//! src/ShortURL/modules/addLink.ts
var import_ext_gadget4 = require("ext.gadget.Util");
//! src/ShortURL/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    Close: (0, import_ext_gadget.localize)({
      en: "Close",
      "zh-hans": "关闭",
      "zh-hant": "關閉"
    }),
    Copy: (0, import_ext_gadget.localize)({
      en: "Copy",
      "zh-hans": "复制",
      "zh-hant": "復製"
    }),
    Copied: (0, import_ext_gadget.localize)({
      en: "Copied",
      "zh-hans": "已复制",
      "zh-hant": "已拷貝"
    }),
    Failed: (0, import_ext_gadget.localize)({
      en: "Copy failed",
      "zh-hans": "复制失败",
      "zh-hant": "拷貝失敗"
    }),
    "Network error": (0, import_ext_gadget.localize)({
      en: "Network error",
      ja: "ネットワークエラー",
      "zh-hans": "网络异常",
      "zh-hant": "網路異常"
    }),
    "Page URL": (0, import_ext_gadget.localize)({
      en: "Permanent URL",
      "zh-hans": "页面链接",
      "zh-hant": "頁面網址"
    }),
    "Permanent URL": (0, import_ext_gadget.localize)({
      en: "Permanent URL",
      "zh-hans": "永久链接",
      "zh-hant": "永久網址"
    }),
    "Share URL for the page": (0, import_ext_gadget.localize)({
      en: "Share URL for the page",
      "zh-hans": "分享本页链接",
      "zh-hant": "分享本頁網址"
    }),
    "Short URL": (0, import_ext_gadget.localize)({
      en: "Short URL",
      "zh-hans": "短链接",
      "zh-hant": "短網址"
    }),
    "Show URL": (0, import_ext_gadget.localize)({
      en: "Show URL",
      "zh-hans": "显示该页链接",
      "zh-hant": "顯示該頁網址"
    }),
    "URL copied to clipboard": (0, import_ext_gadget.localize)({
      en: "The URL has been copied to clipboard:",
      "zh-hans": "已复制本页链接：",
      "zh-hant": "已復製本頁網址："
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/ShortURL/modules/copyText.ts
var import_ext_gadget2 = require("ext.gadget.Toastify");
var copyText = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (text) {
    const copyWithExecCommand = () => {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "true");
      helper.style.position = "fixed";
      helper.style.top = "-9999px";
      helper.style.left = "-9999px";
      document.body.append(helper);
      try {
        helper.select();
        if (!document.execCommand("copy")) {
          throw new Error('document.execCommand("copy") failed');
        }
      } finally {
        helper.remove();
      }
    };
    const copy = /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(function* () {
        if (navigator.clipboard && window.isSecureContext) {
          try {
            yield navigator.clipboard.writeText(text);
            return;
          } catch (error) {
            try {
              copyWithExecCommand();
              return;
            } catch (fallbackError) {
              console.error("[ShortURL] Clipboard API and fallback copy failed:", error, fallbackError);
              throw fallbackError;
            }
          }
        }
        copyWithExecCommand();
      });
      return function copy2() {
        return _ref2.apply(this, arguments);
      };
    })();
    try {
      yield copy();
      (0, import_ext_gadget2.toastify)({
        text: getMessage("Copied")
      }, "success");
    } catch (error) {
      console.error("[ShortURL] Failed to copy text:", error);
      (0, import_ext_gadget2.toastify)({
        text: getMessage("Failed")
      }, "error");
    }
  });
  return function copyText2(_x) {
    return _ref.apply(this, arguments);
  };
})();
//! src/ShortURL/modules/addLink.ts
var import_ext_gadget5 = require("ext.gadget.Tippy");
var {
  skin,
  wgUserName
} = mw.config.get();
var domains = getShortDomains();
var clipboardInstance;
var headerLinkEventListener = {
  remove: () => {
  }
};
var portletLinkEventListener = {
  remove: () => {
  }
};
var showCopyDialog = (items) => {
  const root = document.createElement("div");
  document.body.append(root);
  let app = null;
  let closed = false;
  const close = () => {
    if (closed) {
      return;
    }
    closed = true;
    app === null || app === void 0 || app.unmount();
    root.remove();
  };
  app = (0, import_vue3.createApp)(ShortURLDialog_default2, {
    title: getMessage("Share URL for the page"),
    items,
    copyLabel: getMessage("Copy"),
    closeLabel: getMessage("Close"),
    onCopy: copyText,
    onClose: close
  });
  app.mount(root);
};
var addLink = (link, permaLink) => {
  let portletLink = document.querySelector("#t-shortlink");
  if (!portletLink) {
    const portletId = document.querySelector("#p-cactions") ? "p-cactions" : "p-tb";
    portletLink = mw.util.addPortletLink(portletId, "#", getMessage("Share URL for the page"), "t-shortlink", getMessage("Show URL"));
  }
  if (portletLink) {
    var _portletLink$firstEle;
    const portletLinkClickListener = (event) => {
      event.preventDefault();
      const items = [{
        label: getMessage("Page URL"),
        text: location.href
      }, {
        label: getMessage("Permanent URL"),
        text: "https://".concat(location.host).concat(permaLink)
      }];
      if (wgUserName) {
        var _iterator = _createForOfIteratorHelper(domains.entries()), _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done; ) {
            const [i, domain] = _step.value;
            items[items.length] = {
              label: "".concat(getMessage("Short URL")).concat(i + 1),
              text: "https://".concat(domain).concat(link)
            };
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      showCopyDialog(items);
    };
    portletLinkEventListener.remove();
    portletLinkEventListener = (0, import_ext_gadget4.addEventListenerWithRemover)({
      target: (_portletLink$firstEle = portletLink.firstElementChild) !== null && _portletLink$firstEle !== void 0 ? _portletLink$firstEle : portletLink,
      type: "click",
      listener: portletLinkClickListener
    });
    const isCitizen = skin === "citizen";
    if (isCitizen && !$(portletLink).find("#mw-ui-icon-wikimedia-shortlink").length) {
      const icon = document.createElement("span");
      icon.id = "mw-ui-icon-wikimedia-shortlink";
      icon.className = "citizen-ui-icon mw-ui-icon-link mw-ui-icon-wikimedia-link";
      $(portletLink).find("a").prepend(icon);
    }
  }
  let headerLink = document.querySelector("#mw-indicator-shortURL a");
  if (!headerLink) {
    var _document$querySelect;
    headerLink = document.createElement("a");
    headerLink.href = "#";
    headerLink.setAttribute("aria-label", wgUserName ? getMessage("Short URL") : getMessage("Share URL for the page"));
    const icon = document.createElement("span");
    icon.className = "gadget-short-link__icon";
    icon.textContent = wgUserName ? getMessage("Short URL") : getMessage("Share URL for the page");
    headerLink.append(icon);
    (0, import_ext_gadget5.tippy)(headerLink, {
      arrow: true,
      content: wgUserName ? getMessage("Short URL") : getMessage("Share URL for the page"),
      placement: "bottom"
    });
    const headerElement = document.createElement("div");
    headerElement.className = "mw-indicator";
    headerElement.id = "mw-indicator-shortURL";
    headerElement.append(headerLink);
    (_document$querySelect = document.querySelector(".mw-indicators")) === null || _document$querySelect === void 0 || _document$querySelect.prepend(headerElement);
  }
  const fullLink = wgUserName ? "https://".concat(domains[0]).concat(link) : "https://".concat(location.host).concat(permaLink);
  const notifyElement = document.createElement("span");
  notifyElement.append(getMessage("URL copied to clipboard"), document.createElement("br"));
  const notifyLink = document.createElement("a");
  notifyLink.href = "#";
  notifyLink.textContent = fullLink;
  notifyLink.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });
  notifyElement.append(notifyLink);
  const headerLinkClickListener = (event) => {
    event.preventDefault();
    void mw.notify(notifyElement, {
      tag: "shortURL",
      type: "info"
    });
  };
  headerLinkEventListener.remove();
  headerLinkEventListener = (0, import_ext_gadget4.addEventListenerWithRemover)({
    target: headerLink,
    type: "click",
    listener: headerLinkClickListener
  });
  clipboardInstance === null || clipboardInstance === void 0 || clipboardInstance.destroy();
  clipboardInstance = new import_ext_gadget3.Clipboard(headerLink, {
    text: () => fullLink
  });
};
//! src/ShortURL/modules/buildLink.ts
var buildLink = (oldId, diffId) => {
  let link = "/d";
  let permaLink = "/wiki/Special:Diff";
  if (oldId) {
    link += "/".concat(oldId);
    permaLink += "/".concat(oldId);
  }
  link += "/".concat(diffId);
  permaLink += "/".concat(diffId);
  addLink(link, permaLink);
};
//! src/ShortURL/options.json
var version = "2.0";
//! src/ShortURL/modules/api.ts
var import_ext_gadget6 = require("ext.gadget.Util");
var api = (0, import_ext_gadget6.initMwApi)("ShortURL/".concat(version));
//! src/ShortURL/modules/util/queryApi.ts
var import_ext_gadget7 = require("ext.gadget.Toastify");
var parameters = {
  action: "compare",
  format: "json",
  formatversion: "2",
  prop: "ids",
  torelative: "prev",
  smaxage: 600,
  maxage: 600
};
var queryApi = /* @__PURE__ */ (function() {
  var _ref3 = _asyncToGenerator(function* (diffId) {
    try {
      return yield api.get({
        ...parameters,
        fromrev: diffId
      });
    } catch (error) {
      console.error("[ShortURL] Ajax error:", error);
      (0, import_ext_gadget7.toastify)({
        text: getMessage("Network error"),
        close: true,
        duration: -1
      }, "error");
      return {};
    }
  });
  return function queryApi2(_x2) {
    return _ref3.apply(this, arguments);
  };
})();
//! src/ShortURL/modules/compareWithRemoteDiffId.ts
var compareWithRemoteDiffId = /* @__PURE__ */ (function() {
  var _ref4 = _asyncToGenerator(function* (diffId) {
    var _response$compare;
    const response = yield queryApi(diffId);
    if (diffId === mw.config.get("wgDiffNewId") && ((_response$compare = response["compare"]) === null || _response$compare === void 0 ? void 0 : _response$compare.fromrevid) === mw.config.get("wgDiffOldId")) {
      buildLink(0, diffId);
    }
  });
  return function compareWithRemoteDiffId2(_x3) {
    return _ref4.apply(this, arguments);
  };
})();
//! src/ShortURL/modules/processId.ts
var processId = (isRevisionPage, {
  articleId,
  diffId,
  oldId,
  revisionId
}) => {
  if (diffId) {
    buildLink(oldId, diffId);
    if (oldId) {
      void compareWithRemoteDiffId(diffId);
    }
  } else if (revisionId && isRevisionPage) {
    addLink("/p/".concat(revisionId), "/wiki/Special:Permalink/".concat(revisionId));
  } else if (articleId) {
    addLink("/c/".concat(articleId), "/index.php?curid=".concat(articleId));
  }
};
//! src/ShortURL/ShortURL.ts
(function shortURL() {
  const {
    wgAction,
    wgArticleId,
    wgNamespaceNumber
  } = mw.config.get();
  const domains2 = getShortDomains();
  if (!domains2.length || wgNamespaceNumber < 0) {
    return;
  }
  if (wgAction === "view" && wgArticleId) {
    mw.hook("wikipage.content").add(($content) => {
      if ($content.attr("id") !== "mw-content-text") {
        return;
      }
      const isRevisionPage = checkRevisionPage($content);
      processId(isRevisionPage, {
        articleId: mw.config.get("wgArticleId"),
        diffId: mw.config.get("wgDiffNewId"),
        oldId: mw.config.get("wgDiffOldId"),
        revisionId: mw.config.get("wgRevisionId")
      });
    });
  }
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1Nob3J0VVJML21vZHVsZXMvdXRpbC9jaGVja1JldmlzaW9uUGFnZS50cyIsICJzcmMvU2hvcnRVUkwvbW9kdWxlcy91dGlsL2dldFNob3J0RG9tYWlucy50cyIsICJzcmMvU2hvcnRVUkwvbW9kdWxlcy9hZGRMaW5rLnRzIiwgImRpc3QvU2hvcnRVUkwvc3JjL1Nob3J0VVJML21vZHVsZXMvU2hvcnRVUkxEaWFsb2cudnVlIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxGdXJyeVdpa2lcXEZ1cnJ5V2lraUdhZGdldHNcXHNyY1xcU2hvcnRVUkxcXG1vZHVsZXNcXFNob3J0VVJMRGlhbG9nLnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL1Nob3J0VVJMRGlhbG9nLnZ1ZSIsICJzcmMvU2hvcnRVUkwvbW9kdWxlcy9pMThuLnRzIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL2NvcHlUZXh0LnRzIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL2J1aWxkTGluay50cyIsICJzcmMvU2hvcnRVUkwvb3B0aW9ucy5qc29uIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL2FwaS50cyIsICJzcmMvU2hvcnRVUkwvbW9kdWxlcy91dGlsL3F1ZXJ5QXBpLnRzIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL2NvbXBhcmVXaXRoUmVtb3RlRGlmZklkLnRzIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL3Byb2Nlc3NJZC50cyIsICJzcmMvU2hvcnRVUkwvU2hvcnRVUkwudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IGNoZWNrUmV2aXNpb25QYWdlID0gKCRjb250ZW50OiBKUXVlcnkpOiBib29sZWFuID0+IHtcblx0cmV0dXJuIChcblx0XHQoJGNvbnRlbnQuZmluZCgnI2NvbnRlbnRTdWIgI213LXJldmlzaW9uLW5hdicpLmxlbmd0aCB8fFxuXHRcdFx0JGNvbnRlbnQuZmluZCgnbWFpbiNjb250ZW50Pi5wcmUtY29udGVudCAjbXctcmV2aXNpb24tbmF2JykubGVuZ3RoKSA+IDBcblx0KTtcbn07XG5cbmV4cG9ydCB7Y2hlY2tSZXZpc2lvblBhZ2V9O1xuIiwgImNvbnN0IGdldFNob3J0RG9tYWlucyA9ICgpOiBzdHJpbmdbXSA9PiB7XG5cdGNvbnN0IHt3Z1dpa2lJRH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cdGxldCBkb21haW5zOiBzdHJpbmdbXSA9IFtdO1xuXG5cdHN3aXRjaCAod2dXaWtpSUQpIHtcblx0XHRjYXNlICdmdXJyeXdpa2knOlxuXHRcdFx0ZG9tYWlucyA9IFsnZnVyYmsud2lraSddO1xuXHRcdFx0YnJlYWs7XG5cdH1cblxuXHRyZXR1cm4gZG9tYWlucztcbn07XG5cbmV4cG9ydCB7Z2V0U2hvcnREb21haW5zfTtcbiIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtDbGlwYm9hcmR9IGZyb20gJ2V4dC5nYWRnZXQuQ2xpcGJvYXJkJztcbmltcG9ydCBTaG9ydFVSTERpYWxvZyBmcm9tICcuL1Nob3J0VVJMRGlhbG9nLnZ1ZSc7XG5pbXBvcnQge2FkZEV2ZW50TGlzdGVuZXJXaXRoUmVtb3Zlcn0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcbmltcG9ydCB7Y29weVRleHR9IGZyb20gJy4vY29weVRleHQnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHtnZXRTaG9ydERvbWFpbnN9IGZyb20gJy4vdXRpbC9nZXRTaG9ydERvbWFpbnMnO1xuaW1wb3J0IHt0aXBweX0gZnJvbSAnZXh0LmdhZGdldC5UaXBweSc7XG5cbmludGVyZmFjZSBDb3B5SXRlbSB7XG5cdGxhYmVsOiBzdHJpbmc7XG5cdHRleHQ6IHN0cmluZztcbn1cblxuY29uc3Qge3NraW4sIHdnVXNlck5hbWV9ID0gbXcuY29uZmlnLmdldCgpO1xuY29uc3QgZG9tYWlucyA9IGdldFNob3J0RG9tYWlucygpO1xuXG5sZXQgY2xpcGJvYXJkSW5zdGFuY2U6IENsaXBib2FyZEpTIHwgdW5kZWZpbmVkO1xubGV0IGhlYWRlckxpbmtFdmVudExpc3RlbmVyOiBSZXR1cm5UeXBlPHR5cGVvZiBhZGRFdmVudExpc3RlbmVyV2l0aFJlbW92ZXI+ID0ge1xuXHRyZW1vdmU6ICgpOiB2b2lkID0+IHt9LFxufTtcbmxldCBwb3J0bGV0TGlua0V2ZW50TGlzdGVuZXI6IFJldHVyblR5cGU8dHlwZW9mIGFkZEV2ZW50TGlzdGVuZXJXaXRoUmVtb3Zlcj4gPSB7XG5cdHJlbW92ZTogKCk6IHZvaWQgPT4ge30sXG59O1xuXG5jb25zdCBzaG93Q29weURpYWxvZyA9IChpdGVtczogQ29weUl0ZW1bXSk6IHZvaWQgPT4ge1xuXHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdGRvY3VtZW50LmJvZHkuYXBwZW5kKHJvb3QpO1xuXG5cdGxldCBhcHA6IFZ1ZUFwcDxFbGVtZW50PiB8IG51bGwgPSBudWxsO1xuXHRsZXQgY2xvc2VkID0gZmFsc2U7XG5cdGNvbnN0IGNsb3NlID0gKCk6IHZvaWQgPT4ge1xuXHRcdGlmIChjbG9zZWQpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y2xvc2VkID0gdHJ1ZTtcblx0XHRhcHA/LnVubW91bnQoKTtcblx0XHRyb290LnJlbW92ZSgpO1xuXHR9O1xuXG5cdGFwcCA9IGNyZWF0ZUFwcChTaG9ydFVSTERpYWxvZywge1xuXHRcdHRpdGxlOiBnZXRNZXNzYWdlKCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJyksXG5cdFx0aXRlbXMsXG5cdFx0Y29weUxhYmVsOiBnZXRNZXNzYWdlKCdDb3B5JyksXG5cdFx0Y2xvc2VMYWJlbDogZ2V0TWVzc2FnZSgnQ2xvc2UnKSxcblx0XHRvbkNvcHk6IGNvcHlUZXh0LFxuXHRcdG9uQ2xvc2U6IGNsb3NlLFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuY29uc3QgYWRkTGluayA9IChsaW5rOiBzdHJpbmcsIHBlcm1hTGluazogc3RyaW5nKTogdm9pZCA9PiB7XG5cdGxldCBwb3J0bGV0TGluazogSFRNTExJRWxlbWVudCB8IG51bGwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjdC1zaG9ydGxpbmsnKTtcblx0aWYgKCFwb3J0bGV0TGluaykge1xuXHRcdGNvbnN0IHBvcnRsZXRJZDogJ3AtY2FjdGlvbnMnIHwgJ3AtdGInID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3AtY2FjdGlvbnMnKSA/ICdwLWNhY3Rpb25zJyA6ICdwLXRiJztcblx0XHRwb3J0bGV0TGluayA9IG13LnV0aWwuYWRkUG9ydGxldExpbmsoXG5cdFx0XHRwb3J0bGV0SWQsXG5cdFx0XHQnIycsXG5cdFx0XHRnZXRNZXNzYWdlKCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJyksXG5cdFx0XHQndC1zaG9ydGxpbmsnLFxuXHRcdFx0Z2V0TWVzc2FnZSgnU2hvdyBVUkwnKVxuXHRcdCk7XG5cdH1cblxuXHRpZiAocG9ydGxldExpbmspIHtcblx0XHRjb25zdCBwb3J0bGV0TGlua0NsaWNrTGlzdGVuZXIgPSAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkID0+IHtcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cblx0XHRcdGNvbnN0IGl0ZW1zOiBDb3B5SXRlbVtdID0gW1xuXHRcdFx0XHR7bGFiZWw6IGdldE1lc3NhZ2UoJ1BhZ2UgVVJMJyksIHRleHQ6IGxvY2F0aW9uLmhyZWZ9LFxuXHRcdFx0XHR7bGFiZWw6IGdldE1lc3NhZ2UoJ1Blcm1hbmVudCBVUkwnKSwgdGV4dDogYGh0dHBzOi8vJHtsb2NhdGlvbi5ob3N0fSR7cGVybWFMaW5rfWB9LFxuXHRcdFx0XTtcblxuXHRcdFx0aWYgKHdnVXNlck5hbWUpIHtcblx0XHRcdFx0Zm9yIChjb25zdCBbaSwgZG9tYWluXSBvZiBkb21haW5zLmVudHJpZXMoKSkge1xuXHRcdFx0XHRcdGl0ZW1zW2l0ZW1zLmxlbmd0aF0gPSB7XG5cdFx0XHRcdFx0XHRsYWJlbDogYCR7Z2V0TWVzc2FnZSgnU2hvcnQgVVJMJyl9JHtpICsgMX1gLFxuXHRcdFx0XHRcdFx0dGV4dDogYGh0dHBzOi8vJHtkb21haW59JHtsaW5rfWAsXG5cdFx0XHRcdFx0fTsgLy8gUmVwbGFjZSBBcnJheSNwdXNoIHRvIGF2b2lkIGNvcmUtanMgcG9seWZpbGxpbmdcblx0XHRcdFx0fVxuXHRcdFx0fVxuXG5cdFx0XHRzaG93Q29weURpYWxvZyhpdGVtcyk7XG5cdFx0fTtcblxuXHRcdHBvcnRsZXRMaW5rRXZlbnRMaXN0ZW5lci5yZW1vdmUoKTtcblx0XHRwb3J0bGV0TGlua0V2ZW50TGlzdGVuZXIgPSBhZGRFdmVudExpc3RlbmVyV2l0aFJlbW92ZXIoe1xuXHRcdFx0dGFyZ2V0OiAocG9ydGxldExpbmsuZmlyc3RFbGVtZW50Q2hpbGQgPz8gcG9ydGxldExpbmspIGFzIEhUTUxFbGVtZW50LFxuXHRcdFx0dHlwZTogJ2NsaWNrJyxcblx0XHRcdGxpc3RlbmVyOiBwb3J0bGV0TGlua0NsaWNrTGlzdGVuZXIsXG5cdFx0fSk7XG5cblx0XHRjb25zdCBpc0NpdGl6ZW46IGJvb2xlYW4gPSBza2luID09PSAnY2l0aXplbic7XG5cdFx0aWYgKGlzQ2l0aXplbiAmJiAhJChwb3J0bGV0TGluaykuZmluZCgnI213LXVpLWljb24td2lraW1lZGlhLXNob3J0bGluaycpLmxlbmd0aCkge1xuXHRcdFx0Y29uc3QgaWNvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcblx0XHRcdGljb24uaWQgPSAnbXctdWktaWNvbi13aWtpbWVkaWEtc2hvcnRsaW5rJztcblx0XHRcdGljb24uY2xhc3NOYW1lID0gJ2NpdGl6ZW4tdWktaWNvbiBtdy11aS1pY29uLWxpbmsgbXctdWktaWNvbi13aWtpbWVkaWEtbGluayc7XG5cdFx0XHQkKHBvcnRsZXRMaW5rKS5maW5kKCdhJykucHJlcGVuZChpY29uKTtcblx0XHR9XG5cdH1cblxuXHRsZXQgaGVhZGVyTGluazogSFRNTEFuY2hvckVsZW1lbnQgfCBudWxsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI213LWluZGljYXRvci1zaG9ydFVSTCBhJyk7XG5cdGlmICghaGVhZGVyTGluaykge1xuXHRcdGhlYWRlckxpbmsgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJyk7XG5cdFx0aGVhZGVyTGluay5ocmVmID0gJyMnO1xuXHRcdGhlYWRlckxpbmsuc2V0QXR0cmlidXRlKFxuXHRcdFx0J2FyaWEtbGFiZWwnLFxuXHRcdFx0d2dVc2VyTmFtZSA/IGdldE1lc3NhZ2UoJ1Nob3J0IFVSTCcpIDogZ2V0TWVzc2FnZSgnU2hhcmUgVVJMIGZvciB0aGUgcGFnZScpXG5cdFx0KTtcblxuXHRcdGNvbnN0IGljb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG5cdFx0aWNvbi5jbGFzc05hbWUgPSAnZ2FkZ2V0LXNob3J0LWxpbmtfX2ljb24nO1xuXHRcdGljb24udGV4dENvbnRlbnQgPSB3Z1VzZXJOYW1lID8gZ2V0TWVzc2FnZSgnU2hvcnQgVVJMJykgOiBnZXRNZXNzYWdlKCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJyk7XG5cdFx0aGVhZGVyTGluay5hcHBlbmQoaWNvbik7XG5cblx0XHR0aXBweShoZWFkZXJMaW5rLCB7XG5cdFx0XHRhcnJvdzogdHJ1ZSxcblx0XHRcdGNvbnRlbnQ6IHdnVXNlck5hbWUgPyBnZXRNZXNzYWdlKCdTaG9ydCBVUkwnKSA6IGdldE1lc3NhZ2UoJ1NoYXJlIFVSTCBmb3IgdGhlIHBhZ2UnKSxcblx0XHRcdHBsYWNlbWVudDogJ2JvdHRvbScsXG5cdFx0fSk7XG5cblx0XHRjb25zdCBoZWFkZXJFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0aGVhZGVyRWxlbWVudC5jbGFzc05hbWUgPSAnbXctaW5kaWNhdG9yJztcblx0XHRoZWFkZXJFbGVtZW50LmlkID0gJ213LWluZGljYXRvci1zaG9ydFVSTCc7XG5cdFx0aGVhZGVyRWxlbWVudC5hcHBlbmQoaGVhZGVyTGluayk7XG5cblx0XHRkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcubXctaW5kaWNhdG9ycycpPy5wcmVwZW5kKGhlYWRlckVsZW1lbnQpO1xuXHR9XG5cblx0Y29uc3QgZnVsbExpbms6IHN0cmluZyA9IHdnVXNlck5hbWUgPyBgaHR0cHM6Ly8ke2RvbWFpbnNbMF19JHtsaW5rfWAgOiBgaHR0cHM6Ly8ke2xvY2F0aW9uLmhvc3R9JHtwZXJtYUxpbmt9YDtcblxuXHRjb25zdCBub3RpZnlFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuXHRub3RpZnlFbGVtZW50LmFwcGVuZChnZXRNZXNzYWdlKCdVUkwgY29waWVkIHRvIGNsaXBib2FyZCcpLCBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdicicpKTtcblx0Y29uc3Qgbm90aWZ5TGluayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKTtcblx0bm90aWZ5TGluay5ocmVmID0gJyMnO1xuXHRub3RpZnlMaW5rLnRleHRDb250ZW50ID0gZnVsbExpbms7XG5cdG5vdGlmeUxpbmsuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkID0+IHtcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuXHR9KTtcblx0bm90aWZ5RWxlbWVudC5hcHBlbmQobm90aWZ5TGluayk7XG5cblx0Y29uc3QgaGVhZGVyTGlua0NsaWNrTGlzdGVuZXIgPSAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkID0+IHtcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG5cdFx0dm9pZCBtdy5ub3RpZnkobm90aWZ5RWxlbWVudCwge1xuXHRcdFx0dGFnOiAnc2hvcnRVUkwnLFxuXHRcdFx0dHlwZTogJ2luZm8nLFxuXHRcdH0pO1xuXHR9O1xuXG5cdGhlYWRlckxpbmtFdmVudExpc3RlbmVyLnJlbW92ZSgpO1xuXHRoZWFkZXJMaW5rRXZlbnRMaXN0ZW5lciA9IGFkZEV2ZW50TGlzdGVuZXJXaXRoUmVtb3Zlcih7XG5cdFx0dGFyZ2V0OiBoZWFkZXJMaW5rLFxuXHRcdHR5cGU6ICdjbGljaycsXG5cdFx0bGlzdGVuZXI6IGhlYWRlckxpbmtDbGlja0xpc3RlbmVyLFxuXHR9KTtcblxuXHRjbGlwYm9hcmRJbnN0YW5jZT8uZGVzdHJveSgpO1xuXHRjbGlwYm9hcmRJbnN0YW5jZSA9IG5ldyBDbGlwYm9hcmQoaGVhZGVyTGluaywge1xuXHRcdHRleHQ6ICgpOiBzdHJpbmcgPT4gZnVsbExpbmssXG5cdH0pO1xufTtcblxuZXhwb3J0IHthZGRMaW5rfTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhCdXR0b24sIENkeERpYWxvZywgQ2R4SWNvbn0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5cbmludGVyZmFjZSBDb3B5SXRlbSB7XG5cdGxhYmVsOiBzdHJpbmc7XG5cdHRleHQ6IHN0cmluZztcbn1cblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdHRpdGxlOiBzdHJpbmc7XG5cdGl0ZW1zOiBDb3B5SXRlbVtdO1xuXHRjb3B5TGFiZWw6IHN0cmluZztcblx0Y2xvc2VMYWJlbDogc3RyaW5nO1xuXHRvbkNvcHk6ICh0ZXh0OiBzdHJpbmcpID0+IHZvaWQgfCBQcm9taXNlPHZvaWQ+O1xuXHRvbkNsb3NlOiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdHByb3BzLm9uQ2xvc2UoKTtcbn07XG5cbmNvbnN0IGhhbmRsZU9wZW5DaGFuZ2UgPSAob3BlbjogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRpZiAoIW9wZW4pIHtcblx0XHRjbG9zZSgpO1xuXHR9XG59O1xuXG5jb25zdCBjb3B5ID0gKHRleHQ6IHN0cmluZyk6IHZvaWQgPT4ge1xuXHR2b2lkIHByb3BzLm9uQ29weSh0ZXh0KTtcbn07XG5cbi8qKlxuICogU1ZHIHBhdGhzIGlubGluZWQgZnJvbSBgQHdpa2ltZWRpYS9jb2RleC1pY29uc2AgdjIuOC4wLlxuICpcbiAqIE1lZGlhV2lraSBkb2VzIG5vdCBzaGlwIGEgUmVzb3VyY2VMb2FkZXIgbW9kdWxlIHRoYXQgYnVuZGxlc1xuICogYEB3aWtpbWVkaWEvY29kZXgtaWNvbnNgIChzZWUgaHR0cHM6Ly93d3cubWVkaWF3aWtpLm9yZy93aWtpL0NvZGV4KSxcbiAqIHNvIHRoZSBwYXRoIGRhdGEgaXMgY29waWVkIGhlcmUgdmVyYmF0aW0gYW5kIHJlbmRlcmVkIGFzIGlubGluZSBTVkdcbiAqIHRvIGtlZXAgdGhlIGdhZGdldCBzZWxmLWNvbnRhaW5lZCB3aGlsZSBzdGlsbCBzb3VyY2luZyB0aGUgaWNvbnNcbiAqIGZyb20gYEB3aWtpbWVkaWEvY29kZXgtaWNvbnNgLlxuICpcbiAqIEBzZWUge0BsaW5rIGh0dHBzOi8vZG9jLndpa2ltZWRpYS5vcmcvY29kZXgvbGF0ZXN0L2ljb25zL31cbiAqL1xuXG4vKiogUGF0aCBmb3IgYGNkeEljb25Db3B5YC4gKi9cbmNvbnN0IGNkeEljb25Db3B5ID0ge1xuXHRwYXRoOiAnTTEzIDE5SDFWN2g2VjFoMTJ2MTJoLTZ6bS02LTZWOUgzdjhoOHYtNHptMi0yaDhWM0g5eicsXG5cdHNob3VsZEZsaXA6IHRydWUsXG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cInRydWVcIlxuXHRcdDp0aXRsZT1cInRpdGxlXCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGNsb3NlTGFiZWx9XCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImhhbmRsZU9wZW5DaGFuZ2VcIlxuXHRcdEBkZWZhdWx0PVwiY2xvc2VcIlxuXHQ+XG5cdFx0PGRpdiBjbGFzcz1cImdhZGdldC1zaG9ydC11cmxfX2xpc3RcIj5cblx0XHRcdDxkaXYgdi1mb3I9XCJpdGVtIGluIGl0ZW1zXCIgOmtleT1cIml0ZW0udGV4dFwiIGNsYXNzPVwiZ2FkZ2V0LXNob3J0LXVybF9faXRlbVwiPlxuXHRcdFx0XHQ8ZGl2IGNsYXNzPVwiZ2FkZ2V0LXNob3J0LXVybF9fbGFiZWxcIj57eyBpdGVtLmxhYmVsIH19PC9kaXY+XG5cdFx0XHRcdDxjb2RlIGNsYXNzPVwiZ2FkZ2V0LXNob3J0LXVybF9fdGV4dFwiPnt7IGl0ZW0udGV4dCB9fTwvY29kZT5cblx0XHRcdFx0PGNkeC1idXR0b24gd2VpZ2h0PVwibm9ybWFsXCIgOmFyaWEtbGFiZWw9XCJjb3B5TGFiZWxcIiBAY2xpY2s9XCJjb3B5KGl0ZW0udGV4dClcIj5cblx0XHRcdFx0XHQ8Y2R4LWljb24gOmljb249XCJjZHhJY29uQ29weVwiIC8+XG5cdFx0XHRcdFx0e3sgY29weUxhYmVsIH19XG5cdFx0XHRcdDwvY2R4LWJ1dHRvbj5cblx0XHRcdDwvZGl2PlxuXHRcdDwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c3R5bGUgc2NvcGVkIGxhbmc9XCJsZXNzXCI+XG4uZ2FkZ2V0LXNob3J0LXVybF9fbGlzdCB7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5cdGdhcDogMC43NXJlbTtcbn1cblxuLmdhZGdldC1zaG9ydC11cmxfX2l0ZW0ge1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRnYXA6IDAuNXJlbTtcblx0ZmxleC13cmFwOiB3cmFwO1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG5cdGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5nYWRnZXQtc2hvcnQtdXJsX190ZXh0IHtcblx0ZGlzcGxheTogYmxvY2s7XG5cdHBhZGRpbmc6IDAuNXJlbSAwLjc1cmVtO1xuXHRib3JkZXI6IDFweCBzb2xpZCAjZWFlY2YwO1xuXHRib3JkZXItcmFkaXVzOiAwLjI1cmVtO1xuXHRiYWNrZ3JvdW5kOiAjZjhmOWZhO1xuXHRjb2xvcjogIzIwMjEyMjtcblx0Zm9udC1zaXplOiAwLjg3NXJlbTtcblx0d29yZC1icmVhazogYnJlYWstYWxsO1xuXHRmbGV4OiAxIDEgMTAwJTtcbn1cbjwvc3R5bGU+XG4iLCAiaW1wb3J0IHsgcmVuZGVyTGlzdCBhcyBfcmVuZGVyTGlzdCwgRnJhZ21lbnQgYXMgX0ZyYWdtZW50LCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlRWxlbWVudEJsb2NrIGFzIF9jcmVhdGVFbGVtZW50QmxvY2ssIHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBjcmVhdGVFbGVtZW50Vk5vZGUgYXMgX2NyZWF0ZUVsZW1lbnRWTm9kZSwgY3JlYXRlVk5vZGUgYXMgX2NyZWF0ZVZOb2RlLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmNvbnN0IF9ob2lzdGVkXzEgPSB7IGNsYXNzOiBcImdhZGdldC1zaG9ydC11cmxfX2xpc3RcIiB9XG5jb25zdCBfaG9pc3RlZF8yID0geyBjbGFzczogXCJnYWRnZXQtc2hvcnQtdXJsX19sYWJlbFwiIH1cbmNvbnN0IF9ob2lzdGVkXzMgPSB7IGNsYXNzOiBcImdhZGdldC1zaG9ydC11cmxfX3RleHRcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogdHJ1ZSxcbiAgICB0aXRsZTogJHByb3BzLnRpdGxlLFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMuY2xvc2VMYWJlbH0sXG4gICAgXCJ1c2UtY2xvc2UtYnV0dG9uXCI6IHRydWUsXG4gICAgXCJvblVwZGF0ZTpvcGVuXCI6ICRzZXR1cC5oYW5kbGVPcGVuQ2hhbmdlLFxuICAgIG9uRGVmYXVsdDogJHNldHVwLmNsb3NlXG4gIH0sIHtcbiAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICAgICAgKF9vcGVuQmxvY2sodHJ1ZSksIF9jcmVhdGVFbGVtZW50QmxvY2soX0ZyYWdtZW50LCBudWxsLCBfcmVuZGVyTGlzdCgkcHJvcHMuaXRlbXMsIChpdGVtKSA9PiB7XG4gICAgICAgICAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVFbGVtZW50QmxvY2soXCJkaXZcIiwge1xuICAgICAgICAgICAga2V5OiBpdGVtLnRleHQsXG4gICAgICAgICAgICBjbGFzczogXCJnYWRnZXQtc2hvcnQtdXJsX19pdGVtXCJcbiAgICAgICAgICB9LCBbXG4gICAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzIsIF90b0Rpc3BsYXlTdHJpbmcoaXRlbS5sYWJlbCksIDEgLyogVEVYVCAqLyksXG4gICAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiY29kZVwiLCBfaG9pc3RlZF8zLCBfdG9EaXNwbGF5U3RyaW5nKGl0ZW0udGV4dCksIDEgLyogVEVYVCAqLyksXG4gICAgICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4QnV0dG9uXCJdLCB7XG4gICAgICAgICAgICAgIHdlaWdodDogXCJub3JtYWxcIixcbiAgICAgICAgICAgICAgXCJhcmlhLWxhYmVsXCI6ICRwcm9wcy5jb3B5TGFiZWwsXG4gICAgICAgICAgICAgIG9uQ2xpY2s6ICRldmVudCA9PiAoJHNldHVwLmNvcHkoaXRlbS50ZXh0KSlcbiAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhJY29uXCJdLCB7IGljb246ICRzZXR1cC5jZHhJY29uQ29weSB9KSxcbiAgICAgICAgICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKFwiIFwiICsgX3RvRGlzcGxheVN0cmluZygkcHJvcHMuY29weUxhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgICAgICAgICBdKSxcbiAgICAgICAgICAgICAgXzogMSAvKiBTVEFCTEUgKi9cbiAgICAgICAgICAgIH0sIDggLyogUFJPUFMgKi8sIFtcImFyaWEtbGFiZWxcIiwgXCJvbkNsaWNrXCJdKVxuICAgICAgICAgIF0pKVxuICAgICAgICB9KSwgMTI4IC8qIEtFWUVEX0ZSQUdNRU5UICovKSlcbiAgICAgIF0pXG4gICAgXSksXG4gICAgXzogMSAvKiBTVEFCTEUgKi9cbiAgfSwgOCAvKiBQUk9QUyAqLywgW1widGl0bGVcIiwgXCJkZWZhdWx0LWFjdGlvblwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcU2hvcnRVUkxcXFxcbW9kdWxlc1xcXFxTaG9ydFVSTERpYWxvZy52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXFNob3J0VVJMXFxcXG1vZHVsZXNcXFxcU2hvcnRVUkxEaWFsb2cudnVlP3R5cGU9c3R5bGUmaW5kZXg9MFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXFNob3J0VVJMXFxcXG1vZHVsZXNcXFxcU2hvcnRVUkxEaWFsb2cudnVlP3R5cGU9dGVtcGxhdGVcIjsgc2NyaXB0LnJlbmRlciA9IHJlbmRlcjtzY3JpcHQuX19maWxlID0gXCJzcmNcXFxcU2hvcnRVUkxcXFxcbW9kdWxlc1xcXFxTaG9ydFVSTERpYWxvZy52dWVcIjtzY3JpcHQuX19zY29wZUlkID0gXCJkYXRhLXYtZGZlN2JhNDBcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7IiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHRDbG9zZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDbG9zZScsXG5cdFx0XHQnemgtaGFucyc6ICflhbPpl60nLFxuXHRcdFx0J3poLWhhbnQnOiAn6Zec6ZaJJyxcblx0XHR9KSxcblx0XHRDb3B5OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0NvcHknLFxuXHRcdFx0J3poLWhhbnMnOiAn5aSN5Yi2Jyxcblx0XHRcdCd6aC1oYW50JzogJ+W+qeijvScsXG5cdFx0fSksXG5cdFx0Q29waWVkOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0NvcGllZCcsXG5cdFx0XHQnemgtaGFucyc6ICflt7LlpI3liLYnLFxuXHRcdFx0J3poLWhhbnQnOiAn5bey5ou36LKdJyxcblx0XHR9KSxcblx0XHRGYWlsZWQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ29weSBmYWlsZWQnLFxuXHRcdFx0J3poLWhhbnMnOiAn5aSN5Yi25aSx6LSlJyxcblx0XHRcdCd6aC1oYW50JzogJ+aLt+iyneWkseaVlycsXG5cdFx0fSksXG5cdFx0J05ldHdvcmsgZXJyb3InOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ05ldHdvcmsgZXJyb3InLFxuXHRcdFx0amE6ICfjg43jg4Pjg4jjg6/jg7zjgq/jgqjjg6njg7wnLFxuXHRcdFx0J3poLWhhbnMnOiAn572R57uc5byC5bi4Jyxcblx0XHRcdCd6aC1oYW50JzogJ+e2sui3r+eVsOW4uCcsXG5cdFx0fSksXG5cdFx0J1BhZ2UgVVJMJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQZXJtYW5lbnQgVVJMJyxcblx0XHRcdCd6aC1oYW5zJzogJ+mhtemdoumTvuaOpScsXG5cdFx0XHQnemgtaGFudCc6ICfpoIHpnaLntrLlnYAnLFxuXHRcdH0pLFxuXHRcdCdQZXJtYW5lbnQgVVJMJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQZXJtYW5lbnQgVVJMJyxcblx0XHRcdCd6aC1oYW5zJzogJ+awuOS5hemTvuaOpScsXG5cdFx0XHQnemgtaGFudCc6ICfmsLjkuYXntrLlnYAnLFxuXHRcdH0pLFxuXHRcdCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJyxcblx0XHRcdCd6aC1oYW5zJzogJ+WIhuS6q+acrOmhtemTvuaOpScsXG5cdFx0XHQnemgtaGFudCc6ICfliIbkuqvmnKzpoIHntrLlnYAnLFxuXHRcdH0pLFxuXHRcdCdTaG9ydCBVUkwnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1Nob3J0IFVSTCcsXG5cdFx0XHQnemgtaGFucyc6ICfnn63pk77mjqUnLFxuXHRcdFx0J3poLWhhbnQnOiAn55+t57ay5Z2AJyxcblx0XHR9KSxcblx0XHQnU2hvdyBVUkwnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1Nob3cgVVJMJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aYvuekuuivpemhtemTvuaOpScsXG5cdFx0XHQnemgtaGFudCc6ICfpoa/npLroqbLpoIHntrLlnYAnLFxuXHRcdH0pLFxuXHRcdCdVUkwgY29waWVkIHRvIGNsaXBib2FyZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnVGhlIFVSTCBoYXMgYmVlbiBjb3BpZWQgdG8gY2xpcGJvYXJkOicsXG5cdFx0XHQnemgtaGFucyc6ICflt7LlpI3liLbmnKzpobXpk77mjqXvvJonLFxuXHRcdFx0J3poLWhhbnQnOiAn5bey5b6p6KO95pys6aCB57ay5Z2A77yaJyxcblx0XHR9KSxcblx0fTtcbn07XG5cbmNvbnN0IGkxOG5NZXNzYWdlcyA9IGdldEkxOG5NZXNzYWdlcygpO1xuXG5jb25zdCBnZXRNZXNzYWdlOiBHZXRNZXNzYWdlczx0eXBlb2YgaTE4bk1lc3NhZ2VzPiA9IChrZXkpID0+IHtcblx0cmV0dXJuIGkxOG5NZXNzYWdlc1trZXldIHx8IGtleTtcbn07XG5cbmV4cG9ydCB7Z2V0TWVzc2FnZX07XG4iLCAiaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHt0b2FzdGlmeX0gZnJvbSAnZXh0LmdhZGdldC5Ub2FzdGlmeSc7XG5cbmNvbnN0IGNvcHlUZXh0ID0gYXN5bmMgKHRleHQ6IHN0cmluZyk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHRjb25zdCBjb3B5V2l0aEV4ZWNDb21tYW5kID0gKCk6IHZvaWQgPT4ge1xuXHRcdGNvbnN0IGhlbHBlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3RleHRhcmVhJyk7XG5cdFx0aGVscGVyLnZhbHVlID0gdGV4dDtcblx0XHRoZWxwZXIuc2V0QXR0cmlidXRlKCdyZWFkb25seScsICd0cnVlJyk7XG5cdFx0aGVscGVyLnN0eWxlLnBvc2l0aW9uID0gJ2ZpeGVkJztcblx0XHRoZWxwZXIuc3R5bGUudG9wID0gJy05OTk5cHgnO1xuXHRcdGhlbHBlci5zdHlsZS5sZWZ0ID0gJy05OTk5cHgnO1xuXHRcdGRvY3VtZW50LmJvZHkuYXBwZW5kKGhlbHBlcik7XG5cdFx0dHJ5IHtcblx0XHRcdGhlbHBlci5zZWxlY3QoKTtcblx0XHRcdGlmICghZG9jdW1lbnQuZXhlY0NvbW1hbmQoJ2NvcHknKSkge1xuXHRcdFx0XHR0aHJvdyBuZXcgRXJyb3IoJ2RvY3VtZW50LmV4ZWNDb21tYW5kKFwiY29weVwiKSBmYWlsZWQnKTtcblx0XHRcdH1cblx0XHR9IGZpbmFsbHkge1xuXHRcdFx0aGVscGVyLnJlbW92ZSgpO1xuXHRcdH1cblx0fTtcblxuXHRjb25zdCBjb3B5ID0gYXN5bmMgKCk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHRcdGlmIChuYXZpZ2F0b3IuY2xpcGJvYXJkICYmIHdpbmRvdy5pc1NlY3VyZUNvbnRleHQpIHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGF3YWl0IG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KHRleHQpO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGNvcHlXaXRoRXhlY0NvbW1hbmQoKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH0gY2F0Y2ggKGZhbGxiYWNrRXJyb3IpIHtcblx0XHRcdFx0XHRjb25zb2xlLmVycm9yKCdbU2hvcnRVUkxdIENsaXBib2FyZCBBUEkgYW5kIGZhbGxiYWNrIGNvcHkgZmFpbGVkOicsIGVycm9yLCBmYWxsYmFja0Vycm9yKTtcblx0XHRcdFx0XHR0aHJvdyBmYWxsYmFja0Vycm9yO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Y29weVdpdGhFeGVjQ29tbWFuZCgpO1xuXHR9O1xuXG5cdHRyeSB7XG5cdFx0YXdhaXQgY29weSgpO1xuXHRcdHRvYXN0aWZ5KFxuXHRcdFx0e1xuXHRcdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdDb3BpZWQnKSxcblx0XHRcdH0sXG5cdFx0XHQnc3VjY2Vzcydcblx0XHQpO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnNvbGUuZXJyb3IoJ1tTaG9ydFVSTF0gRmFpbGVkIHRvIGNvcHkgdGV4dDonLCBlcnJvcik7XG5cdFx0dG9hc3RpZnkoXG5cdFx0XHR7XG5cdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0ZhaWxlZCcpLFxuXHRcdFx0fSxcblx0XHRcdCdlcnJvcidcblx0XHQpO1xuXHR9XG59O1xuXG5leHBvcnQge2NvcHlUZXh0fTtcbiIsICJpbXBvcnQge2FkZExpbmt9IGZyb20gJy4vYWRkTGluayc7XG5cbmNvbnN0IGJ1aWxkTGluayA9IChvbGRJZDogbnVtYmVyIHwgbnVsbCwgZGlmZklkOiBudW1iZXIpOiB2b2lkID0+IHtcblx0bGV0IGxpbms6IHN0cmluZyA9ICcvZCc7XG5cdGxldCBwZXJtYUxpbms6IHN0cmluZyA9ICcvd2lraS9TcGVjaWFsOkRpZmYnO1xuXHRpZiAob2xkSWQpIHtcblx0XHRsaW5rICs9IGAvJHtvbGRJZH1gO1xuXHRcdHBlcm1hTGluayArPSBgLyR7b2xkSWR9YDtcblx0fVxuXHRsaW5rICs9IGAvJHtkaWZmSWR9YDtcblx0cGVybWFMaW5rICs9IGAvJHtkaWZmSWR9YDtcblxuXHRhZGRMaW5rKGxpbmssIHBlcm1hTGluayk7XG59O1xuXG5leHBvcnQge2J1aWxkTGlua307XG4iLCAie1xuXHRcInZlcnNpb25cIjogXCIyLjBcIlxufVxuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7aW5pdE13QXBpfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuXG5jb25zdCBhcGk6IG13LkFwaSA9IGluaXRNd0FwaShgU2hvcnRVUkwvJHtPUFRJT05TLnZlcnNpb259YCk7XG5cbmV4cG9ydCB7YXBpfTtcbiIsICJpbXBvcnQge2FwaX0gZnJvbSAnLi4vYXBpJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5pbXBvcnQge3RvYXN0aWZ5fSBmcm9tICdleHQuZ2FkZ2V0LlRvYXN0aWZ5JztcblxudHlwZSBDb21wYXJlUmVzcG9uc2UgPSB7XG5cdGNvbXBhcmU/OiB7XG5cdFx0ZnJvbXJldmlkOiBudW1iZXI7XG5cdH07XG59O1xuXG5jb25zdCBwYXJhbWV0ZXJzOiBBcGlDb21wYXJlUGFnZXNQYXJhbXMgPSB7XG5cdGFjdGlvbjogJ2NvbXBhcmUnLFxuXHRmb3JtYXQ6ICdqc29uJyxcblx0Zm9ybWF0dmVyc2lvbjogJzInLFxuXHRwcm9wOiAnaWRzJyxcblx0dG9yZWxhdGl2ZTogJ3ByZXYnLFxuXHRzbWF4YWdlOiA2MDAsXG5cdG1heGFnZTogNjAwLFxufTtcblxuY29uc3QgcXVlcnlBcGkgPSBhc3luYyAoZGlmZklkOiBudW1iZXIpOiBQcm9taXNlPENvbXBhcmVSZXNwb25zZT4gPT4ge1xuXHR0cnkge1xuXHRcdHJldHVybiBhd2FpdCBhcGkuZ2V0KHtcblx0XHRcdC4uLnBhcmFtZXRlcnMsXG5cdFx0XHRmcm9tcmV2OiBkaWZmSWQsXG5cdFx0fSk7XG5cdH0gY2F0Y2ggKGVycm9yOiB1bmtub3duKSB7XG5cdFx0Y29uc29sZS5lcnJvcignW1Nob3J0VVJMXSBBamF4IGVycm9yOicsIGVycm9yKTtcblx0XHR0b2FzdGlmeShcblx0XHRcdHtcblx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnTmV0d29yayBlcnJvcicpLFxuXHRcdFx0XHRjbG9zZTogdHJ1ZSxcblx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0fSxcblx0XHRcdCdlcnJvcidcblx0XHQpO1xuXG5cdFx0cmV0dXJuIHt9O1xuXHR9XG59O1xuXG5leHBvcnQge3F1ZXJ5QXBpfTtcbiIsICJpbXBvcnQge2J1aWxkTGlua30gZnJvbSAnLi9idWlsZExpbmsnO1xuaW1wb3J0IHtxdWVyeUFwaX0gZnJvbSAnLi91dGlsL3F1ZXJ5QXBpJztcblxuY29uc3QgY29tcGFyZVdpdGhSZW1vdGVEaWZmSWQgPSBhc3luYyAoZGlmZklkOiBudW1iZXIpOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0Y29uc3QgcmVzcG9uc2U6IEF3YWl0ZWQ8UmV0dXJuVHlwZTx0eXBlb2YgcXVlcnlBcGk+PiA9IGF3YWl0IHF1ZXJ5QXBpKGRpZmZJZCk7XG5cdGlmIChkaWZmSWQgPT09IG13LmNvbmZpZy5nZXQoJ3dnRGlmZk5ld0lkJykgJiYgcmVzcG9uc2VbJ2NvbXBhcmUnXT8uZnJvbXJldmlkID09PSBtdy5jb25maWcuZ2V0KCd3Z0RpZmZPbGRJZCcpKSB7XG5cdFx0YnVpbGRMaW5rKDAsIGRpZmZJZCk7XG5cdH1cbn07XG5cbmV4cG9ydCB7Y29tcGFyZVdpdGhSZW1vdGVEaWZmSWR9O1xuIiwgImltcG9ydCB7YWRkTGlua30gZnJvbSAnLi9hZGRMaW5rJztcbmltcG9ydCB7YnVpbGRMaW5rfSBmcm9tICcuL2J1aWxkTGluayc7XG5pbXBvcnQge2NvbXBhcmVXaXRoUmVtb3RlRGlmZklkfSBmcm9tICcuL2NvbXBhcmVXaXRoUmVtb3RlRGlmZklkJztcblxuY29uc3QgcHJvY2Vzc0lkID0gKFxuXHRpc1JldmlzaW9uUGFnZTogYm9vbGVhbixcblx0e1xuXHRcdGFydGljbGVJZCxcblx0XHRkaWZmSWQsXG5cdFx0b2xkSWQsXG5cdFx0cmV2aXNpb25JZCxcblx0fToge1xuXHRcdGFydGljbGVJZDogbnVtYmVyO1xuXHRcdGRpZmZJZDogbnVtYmVyIHwgbnVsbDtcblx0XHRvbGRJZDogbnVtYmVyIHwgbnVsbDtcblx0XHRyZXZpc2lvbklkOiBudW1iZXIgfCBudWxsO1xuXHR9XG4pOiB2b2lkID0+IHtcblx0aWYgKGRpZmZJZCkge1xuXHRcdGJ1aWxkTGluayhvbGRJZCwgZGlmZklkKTtcblx0XHRpZiAob2xkSWQpIHtcblx0XHRcdHZvaWQgY29tcGFyZVdpdGhSZW1vdGVEaWZmSWQoZGlmZklkKTtcblx0XHR9XG5cdH0gZWxzZSBpZiAocmV2aXNpb25JZCAmJiBpc1JldmlzaW9uUGFnZSkge1xuXHRcdGFkZExpbmsoYC9wLyR7cmV2aXNpb25JZH1gLCBgL3dpa2kvU3BlY2lhbDpQZXJtYWxpbmsvJHtyZXZpc2lvbklkfWApO1xuXHR9IGVsc2UgaWYgKGFydGljbGVJZCkge1xuXHRcdGFkZExpbmsoYC9jLyR7YXJ0aWNsZUlkfWAsIGAvaW5kZXgucGhwP2N1cmlkPSR7YXJ0aWNsZUlkfWApO1xuXHR9XG59O1xuXG5leHBvcnQge3Byb2Nlc3NJZH07XG4iLCAiaW1wb3J0IHtjaGVja1JldmlzaW9uUGFnZX0gZnJvbSAnLi9tb2R1bGVzL3V0aWwvY2hlY2tSZXZpc2lvblBhZ2UnO1xuaW1wb3J0IHtnZXRTaG9ydERvbWFpbnN9IGZyb20gJy4vbW9kdWxlcy91dGlsL2dldFNob3J0RG9tYWlucyc7XG5pbXBvcnQge3Byb2Nlc3NJZH0gZnJvbSAnLi9tb2R1bGVzL3Byb2Nlc3NJZCc7XG5cbihmdW5jdGlvbiBzaG9ydFVSTCgpIHtcblx0Y29uc3Qge3dnQWN0aW9uLCB3Z0FydGljbGVJZCwgd2dOYW1lc3BhY2VOdW1iZXJ9ID0gbXcuY29uZmlnLmdldCgpO1xuXG5cdGNvbnN0IGRvbWFpbnMgPSBnZXRTaG9ydERvbWFpbnMoKTtcblxuXHRpZiAoIWRvbWFpbnMubGVuZ3RoIHx8IHdnTmFtZXNwYWNlTnVtYmVyIDwgMCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGlmICh3Z0FjdGlvbiA9PT0gJ3ZpZXcnICYmIHdnQXJ0aWNsZUlkKSB7XG5cdFx0bXcuaG9vaygnd2lraXBhZ2UuY29udGVudCcpLmFkZCgoJGNvbnRlbnQpOiB2b2lkID0+IHtcblx0XHRcdGlmICgkY29udGVudC5hdHRyKCdpZCcpICE9PSAnbXctY29udGVudC10ZXh0Jykge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cblx0XHRcdGNvbnN0IGlzUmV2aXNpb25QYWdlOiBib29sZWFuID0gY2hlY2tSZXZpc2lvblBhZ2UoJGNvbnRlbnQpO1xuXG5cdFx0XHRwcm9jZXNzSWQoaXNSZXZpc2lvblBhZ2UsIHtcblx0XHRcdFx0YXJ0aWNsZUlkOiBtdy5jb25maWcuZ2V0KCd3Z0FydGljbGVJZCcpLFxuXHRcdFx0XHRkaWZmSWQ6IG13LmNvbmZpZy5nZXQoJ3dnRGlmZk5ld0lkJyksXG5cdFx0XHRcdG9sZElkOiBtdy5jb25maWcuZ2V0KCd3Z0RpZmZPbGRJZCcpLFxuXHRcdFx0XHRyZXZpc2lvbklkOiBtdy5jb25maWcuZ2V0KCd3Z1JldmlzaW9uSWQnKSxcblx0XHRcdH0pO1xuXHRcdH0pO1xuXHR9XG59KSgpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFNQSxvQkFBcUJDLGNBQThCO0FBQ3hELFVBQ0VBLFNBQVNDLEtBQUssOEJBQThCLEVBQUVDLFVBQzlDRixTQUFTQyxLQUFLLDRDQUE0QyxFQUFFQyxVQUFVO0FBRXpFOztBQ0xBLElBQU1DLGtCQUFrQkEsTUFBZ0I7QUFDdkMsUUFBTTtJQUFDQztFQUFRLElBQUlDLEdBQUdDLE9BQU9DLElBQUk7QUFDakMsTUFBSUMsV0FBb0IsQ0FBQTtBQUV4QixVQUFRSixVQUFBO0lBQ1AsS0FBSztBQUNKSSxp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QkFBb0IsR0FBRztBQUM3QztFQUNEO0FBRUEsTUFBSUYsYUFBYSxVQUFVQyxhQUFhO0FBQ3ZDaE4sT0FBR2tOLEtBQUssa0JBQWtCLEVBQUVDLElBQUt4TixjQUFtQjtBQUNuRCxVQUFJQSxTQUFTeU4sS0FBSyxJQUFJLE1BQU0sbUJBQW1CO0FBQzlDO01BQ0Q7QUFFQSxZQUFNVCxpQkFBMEJqTixrQkFBa0JDLFFBQVE7QUFFMUQrTSxnQkFBVUMsZ0JBQWdCO1FBQ3pCQyxXQUFXNU0sR0FBR0MsT0FBT0MsSUFBSSxhQUFhO1FBQ3RDK0ssUUFBUWpMLEdBQUdDLE9BQU9DLElBQUksYUFBYTtRQUNuQzhLLE9BQU9oTCxHQUFHQyxPQUFPQyxJQUFJLGFBQWE7UUFDbEMyTSxZQUFZN00sR0FBR0MsT0FBT0MsSUFBSSxjQUFjO01BQ3pDLENBQUM7SUFDRixDQUFDO0VBQ0Y7QUFDRCxHQUFHOyIsCiAgIm5hbWVzIjogWyJjaGVja1JldmlzaW9uUGFnZSIsICIkY29udGVudCIsICJmaW5kIiwgImxlbmd0aCIsICJnZXRTaG9ydERvbWFpbnMiLCAid2dXaWtpSUQiLCAibXciLCAiY29uZmlnIiwgImdldCIsICJkb21haW5zMiIsICJpbXBvcnRfdnVlMyIsICJyZXF1aXJlIiwgImltcG9ydF9leHRfZ2FkZ2V0MyIsICJpbXBvcnRfY29kZXgiLCAicHJvcHMiLCAiX19wcm9wcyIsICJjbG9zZSIsICJvbkNsb3NlIiwgImhhbmRsZU9wZW5DaGFuZ2UiLCAib3BlbiIsICJjb3B5IiwgInRleHQiLCAib25Db3B5IiwgImNkeEljb25Db3B5IiwgInBhdGgiLCAic2hvdWxkRmxpcCIsICJpbXBvcnRfdnVlMiIsICJfaG9pc3RlZF8xIiwgImNsYXNzIiwgIl9ob2lzdGVkXzIiLCAiX2hvaXN0ZWRfMyIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAidGl0bGUiLCAibGFiZWwiLCAiY2xvc2VMYWJlbCIsICJvbkRlZmF1bHQiLCAiZGVmYXVsdCIsICJ3aXRoQ3R4IiwgImNyZWF0ZUVsZW1lbnRWTm9kZSIsICJjcmVhdGVFbGVtZW50QmxvY2siLCAiRnJhZ21lbnQiLCAicmVuZGVyTGlzdCIsICJpdGVtcyIsICJpdGVtIiwgImtleSIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiY3JlYXRlVk5vZGUiLCAid2VpZ2h0IiwgImNvcHlMYWJlbCIsICJvbkNsaWNrIiwgIiRldmVudCIsICJpY29uIiwgImNyZWF0ZVRleHRWTm9kZSIsICJfIiwgIlNob3J0VVJMRGlhbG9nX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJTaG9ydFVSTERpYWxvZ19kZWZhdWx0MiIsICJpbXBvcnRfZXh0X2dhZGdldDQiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgIkNsb3NlIiwgImxvY2FsaXplIiwgImVuIiwgIkNvcHkiLCAiQ29waWVkIiwgIkZhaWxlZCIsICJqYSIsICJpMThuTWVzc2FnZXMiLCAiZ2V0TWVzc2FnZSIsICJpbXBvcnRfZXh0X2dhZGdldDIiLCAiY29weVRleHQiLCAiX3JlZiIsICJfYXN5bmNUb0dlbmVyYXRvciIsICJjb3B5V2l0aEV4ZWNDb21tYW5kIiwgImhlbHBlciIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgInZhbHVlIiwgInNldEF0dHJpYnV0ZSIsICJzdHlsZSIsICJwb3NpdGlvbiIsICJ0b3AiLCAibGVmdCIsICJib2R5IiwgImFwcGVuZCIsICJzZWxlY3QiLCAiZXhlY0NvbW1hbmQiLCAiRXJyb3IiLCAicmVtb3ZlIiwgIl9yZWYyIiwgIm5hdmlnYXRvciIsICJjbGlwYm9hcmQiLCAid2luZG93IiwgImlzU2VjdXJlQ29udGV4dCIsICJ3cml0ZVRleHQiLCAiZXJyb3IiLCAiZmFsbGJhY2tFcnJvciIsICJjb25zb2xlIiwgImFwcGx5IiwgImFyZ3VtZW50cyIsICJ0b2FzdGlmeSIsICJfeCIsICJpbXBvcnRfZXh0X2dhZGdldDUiLCAic2tpbiIsICJ3Z1VzZXJOYW1lIiwgImRvbWFpbnMiLCAiY2xpcGJvYXJkSW5zdGFuY2UiLCAiaGVhZGVyTGlua0V2ZW50TGlzdGVuZXIiLCAicG9ydGxldExpbmtFdmVudExpc3RlbmVyIiwgInNob3dDb3B5RGlhbG9nIiwgInJvb3QiLCAiYXBwIiwgImNsb3NlZCIsICJ1bm1vdW50IiwgImNyZWF0ZUFwcCIsICJtb3VudCIsICJhZGRMaW5rIiwgImxpbmsiLCAicGVybWFMaW5rIiwgInBvcnRsZXRMaW5rIiwgInF1ZXJ5U2VsZWN0b3IiLCAicG9ydGxldElkIiwgInV0aWwiLCAiYWRkUG9ydGxldExpbmsiLCAiX3BvcnRsZXRMaW5rJGZpcnN0RWxlIiwgInBvcnRsZXRMaW5rQ2xpY2tMaXN0ZW5lciIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJsb2NhdGlvbiIsICJocmVmIiwgImNvbmNhdCIsICJob3N0IiwgIl9pdGVyYXRvciIsICJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsICJlbnRyaWVzIiwgIl9zdGVwIiwgInMiLCAibiIsICJkb25lIiwgImkiLCAiZG9tYWluIiwgImVyciIsICJlIiwgImYiLCAiYWRkRXZlbnRMaXN0ZW5lcldpdGhSZW1vdmVyIiwgInRhcmdldCIsICJmaXJzdEVsZW1lbnRDaGlsZCIsICJ0eXBlIiwgImxpc3RlbmVyIiwgImlzQ2l0aXplbiIsICIkIiwgImlkIiwgImNsYXNzTmFtZSIsICJwcmVwZW5kIiwgImhlYWRlckxpbmsiLCAiX2RvY3VtZW50JHF1ZXJ5U2VsZWN0IiwgInRleHRDb250ZW50IiwgInRpcHB5IiwgImFycm93IiwgImNvbnRlbnQiLCAicGxhY2VtZW50IiwgImhlYWRlckVsZW1lbnQiLCAiZnVsbExpbmsiLCAibm90aWZ5RWxlbWVudCIsICJub3RpZnlMaW5rIiwgImFkZEV2ZW50TGlzdGVuZXIiLCAic3RvcFByb3BhZ2F0aW9uIiwgImhlYWRlckxpbmtDbGlja0xpc3RlbmVyIiwgIm5vdGlmeSIsICJ0YWciLCAiZGVzdHJveSIsICJDbGlwYm9hcmQiLCAiYnVpbGRMaW5rIiwgIm9sZElkIiwgImRpZmZJZCIsICJ2ZXJzaW9uIiwgImltcG9ydF9leHRfZ2FkZ2V0NiIsICJhcGkiLCAiaW5pdE13QXBpIiwgImltcG9ydF9leHRfZ2FkZ2V0NyIsICJwYXJhbWV0ZXJzIiwgImFjdGlvbiIsICJmb3JtYXQiLCAiZm9ybWF0dmVyc2lvbiIsICJwcm9wIiwgInRvcmVsYXRpdmUiLCAic21heGFnZSIsICJtYXhhZ2UiLCAicXVlcnlBcGkiLCAiX3JlZjMiLCAiZnJvbXJldiIsICJkdXJhdGlvbiIsICJfeDIiLCAiY29tcGFyZVdpdGhSZW1vdGVEaWZmSWQiLCAiX3JlZjQiLCAiX3Jlc3BvbnNlJGNvbXBhcmUiLCAicmVzcG9uc2UiLCAiZnJvbXJldmlkIiwgIl94MyIsICJwcm9jZXNzSWQiLCAiaXNSZXZpc2lvblBhZ2UiLCAiYXJ0aWNsZUlkIiwgInJldmlzaW9uSWQiLCAic2hvcnRVUkwiLCAid2dBY3Rpb24iLCAid2dBcnRpY2xlSWQiLCAid2dOYW1lc3BhY2VOdW1iZXIiLCAiaG9vayIsICJhZGQiLCAiYXR0ciJdCn0K
