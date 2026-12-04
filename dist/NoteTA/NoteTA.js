/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-noteTA.js}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/NoteTA}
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

// dist/NoteTA/NoteTA.js
//! src/NoteTA/modules/util/ApiRetryFailError.ts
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
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, e) {
  if ("object" != typeof t || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}
var ApiRetryFailError = class ApiRetryFailError2 extends Error {
  constructor(errors) {
    super("Api calls failed ".concat(errors.length, " time(s) in a row."));
    _defineProperty(this, "errors", void 0);
    this.name = "ApiRetryFailError";
    this.errors = [...errors];
  }
};
//! src/NoteTA/options.json
var portletClass = "x-noteTA-viewer";
var version = "1.0";
//! src/NoteTA/modules/api.ts
var import_ext_gadget = require("ext.gadget.Util");
var api = (0, import_ext_gadget.initMwApi)("NoteTA/".concat(version));
//! src/NoteTA/modules/parseWikitext.ts
var parseWithRetry = (args, count = 3, previousErrors = []) => {
  if (!count) {
    return $.Deferred().reject(new ApiRetryFailError(previousErrors));
  }
  const deferred = $.Deferred();
  void api.parse(...args).then((response) => {
    void deferred.resolve(response);
  }).catch((error) => {
    console.error(error);
    if (error && typeof error === "object" && "stack" in error) {
      previousErrors[previousErrors.length] = error.stack;
    } else {
      previousErrors[previousErrors.length] = String(error);
    }
    parseWithRetry(args, --count, previousErrors).then((newResponse) => {
      void deferred.resolve(newResponse);
    }).catch((newError) => {
      void deferred.reject(newError);
    });
  });
  return deferred;
};
var parseWikitext = (...args) => {
  return parseWithRetry(args);
};
//! src/NoteTA/modules/viewer.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
//! src/NoteTA/modules/i18n.ts
var import_ext_gadget2 = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    ApiRetryFailError: (0, import_ext_gadget2.localize)({
      en: "Api calls failed $1 time(s) in a row. Errors: ",
      "zh-hans": "Api 调用连续失败 $1 次，$1 次调用的错误分别为：",
      "zh-hant": "Api 調用連續失敗 $1 次，$1 次調用的錯誤分別為："
    }),
    Loading: (0, import_ext_gadget2.localize)({
      en: "Loading...",
      "zh-hans": "正在加载……",
      "zh-hant": "正在載入……"
    }),
    Title: (0, import_ext_gadget2.localize)({
      en: "NoteTA",
      "zh-hans": "字词转换",
      "zh-hant": "字詞轉換"
    }),
    Close: (0, import_ext_gadget2.localize)({
      en: "Close",
      "zh-hans": "关闭",
      "zh-hant": "關閉"
    }),
    Retry: (0, import_ext_gadget2.localize)({
      en: "Retry",
      "zh-hans": "重试",
      "zh-hant": "重試"
    }),
    ExpandCollapse: (0, import_ext_gadget2.localize)({
      en: "Show or hide content",
      "zh-hans": "显示/隐藏内容",
      "zh-hant": "顯示/隱藏內容"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
var ViewerDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "ViewerDialog",
  props: {
    state: {
      type: Object,
      required: true
    },
    onRetry: {
      type: Function,
      required: true
    }
  },
  emits: ["update:open"],
  setup(__props, {
    expose: __expose,
    emit: __emit
  }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const close = () => {
      emit("update:open", false);
    };
    const __returned__ = {
      props,
      emit,
      close,
      get CdxDialog() {
        return import_codex.CdxDialog;
      },
      get getMessage() {
        return getMessage;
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
  key: 0
};
var _hoisted_2 = {
  key: 1,
  class: "x-noteTA-viewer-output"
};
var _hoisted_3 = {
  class: "error"
};
var _hoisted_4 = {
  key: 0
};
var _hoisted_5 = ["innerHTML"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: $props.state.open,
    title: $setup.getMessage("Title"),
    "default-action": {
      label: $setup.getMessage("Close")
    },
    "primary-action": $props.state.retryable ? {
      label: $setup.getMessage("Retry"),
      actionType: "progressive"
    } : void 0,
    "use-close-button": true,
    "onUpdate:open": _cache[0] || (_cache[0] = ($event) => $setup.emit("update:open", $event)),
    onDefault: $setup.close,
    onPrimary: $setup.props.onRetry
  }, {
    default: (0, import_vue2.withCtx)(() => [$props.state.loading ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
      "p",
      _hoisted_1,
      (0, import_vue2.toDisplayString)($setup.getMessage("Loading")),
      1
      /* TEXT */
    )) : $props.state.errorMessage ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)("div", _hoisted_2, [(0, import_vue2.createElementVNode)(
      "p",
      _hoisted_3,
      (0, import_vue2.toDisplayString)($props.state.errorMessage),
      1
      /* TEXT */
    ), $props.state.errors.length ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)("ol", _hoisted_4, [((0, import_vue2.openBlock)(true), (0, import_vue2.createElementBlock)(
      import_vue2.Fragment,
      null,
      (0, import_vue2.renderList)($props.state.errors, (error, index) => {
        return (0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
          "li",
          {
            key: index
          },
          (0, import_vue2.toDisplayString)(error),
          1
          /* TEXT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    ))])) : (0, import_vue2.createCommentVNode)("v-if", true)])) : ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
      import_vue2.Fragment,
      {
        key: 2
      },
      [(0, import_vue2.createCommentVNode)(" MediaWiki's parser returns sanitized HTML for this output. "), (0, import_vue2.createCommentVNode)(" eslint-disable-next-line vue/no-v-html "), (0, import_vue2.createElementVNode)("div", {
        class: "x-noteTA-viewer-output",
        innerHTML: $props.state.output
      }, null, 8, _hoisted_5)],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    ))]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "default-action", "primary-action", "onPrimary"]);
}
//! src/NoteTA/modules/ViewerDialog.vue
ViewerDialog_default.render = render;
ViewerDialog_default.__file = "src\\NoteTA\\modules\\ViewerDialog.vue";
ViewerDialog_default.__scopeId = "data-v-76b996d0";
var ViewerDialog_default2 = ViewerDialog_default;
//! src/NoteTA/modules/util/assert.ts
function assert(value, valueName) {
  if (!value) {
    throw new Error("Assert Fail, ".concat(valueName, " == false."));
  }
}
//! src/NoteTA/modules/util/convertCollapsibles.ts
var unwrapSections = (root) => {
  var _iterator = _createForOfIteratorHelper(root.querySelectorAll("section")), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      const section = _step.value;
      section.replaceWith(...section.childNodes);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
};
var convertCollapsibles = (html) => {
  const template = document.createElement("template");
  template.innerHTML = html;
  unwrapSections(template.content);
  var _iterator2 = _createForOfIteratorHelper(template.content.querySelectorAll(".mw-collapsible")), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      const collapsible = _step2.value;
      const details = document.createElement("details");
      details.open = !collapsible.classList.contains("mw-collapsed");
      var _iterator3 = _createForOfIteratorHelper(collapsible.classList), _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
          const className = _step3.value;
          if (!["mw-collapsible", "mw-collapsed"].includes(className)) {
            details.classList.add(className);
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      var _iterator4 = _createForOfIteratorHelper(collapsible.attributes), _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
          const attribute = _step4.value;
          if (attribute.name !== "class") {
            details.setAttribute(attribute.name, attribute.value);
          }
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      const summary = document.createElement("summary");
      const heading = collapsible.querySelector(":scope > .mw-collapsible-heading, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6, :scope > dl, :scope > dt");
      if (heading) {
        while (heading.firstChild) {
          summary.append(heading.firstChild);
        }
        heading.remove();
      } else {
        summary.textContent = getMessage("ExpandCollapse");
      }
      details.append(summary, ...collapsible.childNodes);
      collapsible.replaceWith(details);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return template.innerHTML;
};
//! src/NoteTA/modules/initViewMap.ts
var viewerMap = /* @__PURE__ */ new Map();
//! src/NoteTA/modules/viewer.ts
var getViewer = ($body, hash) => {
  if (viewerMap.has(hash)) {
    const storedViewer = viewerMap.get(hash);
    assert(storedViewer, "viewer");
    return storedViewer;
  }
  const $targetElement = $body.find("#noteTA-".concat(hash));
  if (!$targetElement.length) {
    throw new Error(`Can't get Element "#noteTA-`.concat(hash, '".'));
  }
  const {
    wgPageName,
    wgUserVariant
  } = mw.config.get();
  class NoteTAViewer {
    constructor() {
      _defineProperty(this, "state", void 0);
      _defineProperty(this, "app", void 0);
      _defineProperty(this, "root", void 0);
      _defineProperty(this, "dataIsLoaded", void 0);
      _defineProperty(this, "executePromise", void 0);
      this.state = (0, import_vue3.reactive)({
        open: false,
        loading: false,
        output: "",
        errorMessage: "",
        errors: [],
        retryable: false
      });
      this.dataIsLoaded = false;
      this.root = document.createElement("div");
      $body.append(this.root);
      this.app = (0, import_vue3.createApp)(ViewerDialog_default2, {
        state: this.state,
        "onUpdate:open": (open) => {
          this.state.open = open;
        },
        onRetry: () => {
          this.doExecuteWrap();
        }
      });
      this.app.mount(this.root);
    }
    open() {
      this.state.open = true;
      this.doExecuteWrap();
    }
    destroy() {
      this.app.unmount();
      this.root.remove();
    }
    static getNoteTAParseText() {
      if (NoteTAViewer.noteTAParseText) {
        return $.Deferred().resolve(NoteTAViewer.noteTAParseText);
      }
      const $noteTAtitle = $targetElement.find(".noteTA-title");
      const actualTitle = wgPageName.replace(/_/g, " ");
      let wikitext = "";
      const titleDeferred = $.Deferred();
      if ($noteTAtitle.length) {
        const titleConv = $noteTAtitle.attr("data-noteta-code");
        assert(titleConv, "titleConv");
        let titleDesc = $noteTAtitle.attr("data-noteta-desc");
        if (titleDesc) {
          titleDesc = "（".concat(titleDesc, "）");
        } else {
          titleDesc = "";
        }
        wikitext += '<span style="float:right">{{edit|'.concat(actualTitle, "|section=0}}</span>\n");
        wikitext += "; 本文使用[[Help:字词转换处理|标题手工转换]]\n";
        wikitext += "* 转换标题为：-{D|".concat(titleConv, "}-").concat(titleDesc, "\n");
        wikitext += "* 实际标题为：-{R|".concat(actualTitle, "}-；当前显示为：-{|").concat(titleConv, "}-\n");
        void titleDeferred.resolve();
      } else {
        parseWikitext("{{noteTA/multititle|".concat(actualTitle, "}}"), {
          title: actualTitle,
          variant: "zh"
        }).then((resultHtml) => {
          const $multiTitle = $($.parseHTML(resultHtml)).find(".noteTA-multititle");
          if ($multiTitle.length) {
            wikitext += "; 本文[[Help:字词转换处理|标题可能经过转换]]\n* 转换标题为：";
            const textVariant = {};
            const variantText = {};
            var _iterator5 = _createForOfIteratorHelper($multiTitle.children()), _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
                const element = _step5.value;
                const $element = $(element);
                const variant = $element.attr("data-noteta-multititle-variant");
                assert(variant, "variant");
                const text = $element.text().trim();
                variantText[variant] = text;
                const textVariantArray = textVariant[text];
                if (textVariantArray) {
                  textVariantArray[textVariantArray.length] = variant;
                } else {
                  textVariant[text] = [variant];
                }
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
            const titleConverted = variantText[wgUserVariant];
            const multiTitle = [];
            for (var _i = 0, _Object$values = Object.values(variantText); _i < _Object$values.length; _i++) {
              const text = _Object$values[_i];
              if (text === null || text === void 0) {
                continue;
              }
              const variants = textVariant[text];
              if (!variants) {
                continue;
              }
              var _iterator6 = _createForOfIteratorHelper(variants), _step6;
              try {
                for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
                  const variant = _step6.value;
                  variantText[variant] = null;
                }
              } catch (err) {
                _iterator6.e(err);
              } finally {
                _iterator6.f();
              }
              const variantsName = variants.map((variant) => "-{R|{{MediaWiki:Variantname-".concat(variant, "}}}-")).join("、");
              multiTitle[multiTitle.length] = "".concat(variantsName, "：-{R|").concat(text, "}-");
            }
            const subItemSeparator = "\n** ";
            wikitext += "".concat(subItemSeparator).concat(multiTitle.join(subItemSeparator));
            wikitext += "\n* 实际标题为：-{R|".concat(actualTitle, "}-；当前显示为：-{R|").concat(titleConverted, "}-\n");
          }
          void titleDeferred.resolve();
        }).catch((error) => {
          void titleDeferred.reject(error);
        });
      }
      const deferred = $.Deferred();
      titleDeferred.then(() => {
        const $noteTAgroups = $targetElement.find(".noteTA-group > *[data-noteta-group]");
        var _iterator7 = _createForOfIteratorHelper($noteTAgroups), _step7;
        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
            const element = _step7.value;
            const $element = $(element);
            switch ($element.attr("data-noteta-group-source")) {
              case "template":
                wikitext += "{{CGroup/".concat($element.attr("data-noteta-group"), "}}\n");
                break;
              case "module":
                wikitext += "{{#invoke:CGroupViewer|dialog|".concat($element.attr("data-noteta-group"), "}}\n");
                break;
              case "none":
                wikitext += "; 本文使用的公共转换组“".concat($element.attr("data-noteta-group"), "”尚未创建\n");
                wikitext += "* {{edit|Module:CGroup/".concat($element.attr("data-noteta-group"), "|创建公共转换组“").concat($element.attr("data-noteta-group"), "”}}\n");
                break;
              default:
                wikitext += "; 未知公共转换组“".concat($element.attr("data-noteta-group"), "”来源“").concat($element.attr("data-noteta-group-source"), "”\n");
            }
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        const $noteTAlocal = $targetElement.find(".noteTA-local");
        if ($noteTAlocal.length) {
          wikitext += '<span style="float:right">{{edit|'.concat(actualTitle, "|section=0}}</span>\n");
          wikitext += "; 本文使用[[Help:字词转换处理|全文手工转换]]\n";
          const $noteTAlocals = $noteTAlocal.children("*[data-noteta-code]");
          var _iterator8 = _createForOfIteratorHelper($noteTAlocals), _step8;
          try {
            for (_iterator8.s(); !(_step8 = _iterator8.n()).done; ) {
              const element = _step8.value;
              const $element = $(element);
              let localDesc = $element.attr("data-noteta-desc");
              if (localDesc) {
                localDesc = "（".concat(localDesc, "）");
              } else {
                localDesc = "";
              }
              const localConv = $element.attr("data-noteta-code");
              wikitext += "* -{D|".concat(localConv, "}-").concat(localDesc, "当前显示为：-{").concat(localConv, "}-\n");
            }
          } catch (err) {
            _iterator8.e(err);
          } finally {
            _iterator8.f();
          }
        }
        wikitext += "{{noteTA/footer}}\n";
        NoteTAViewer.noteTAParseText = wikitext;
        void deferred.resolve(wikitext);
      }).catch((error) => {
        void deferred.reject(error);
      });
      return deferred;
    }
    doExecute() {
      if (this.dataIsLoaded) {
        return $.Deferred().resolve();
      }
      const deferred = $.Deferred();
      this.state.loading = true;
      this.state.errorMessage = "";
      this.state.errors = [];
      this.state.retryable = false;
      NoteTAViewer.getNoteTAParseText().then((wikitext) => parseWikitext(wikitext, {
        title: "Template:CGroup/-",
        variant: wgUserVariant
      })).then((parsedHtml) => {
        this.state.output = convertCollapsibles(parsedHtml);
        this.dataIsLoaded = true;
        void deferred.resolve(parsedHtml);
      }).catch((error) => {
        if (error instanceof ApiRetryFailError) {
          this.state.errorMessage = getMessage("ApiRetryFailError").replace(/\$1/g, error.errors.length.toString());
          this.state.errors = error.errors;
          this.state.retryable = true;
        } else {
          this.state.errorMessage = String(error);
        }
        void deferred.reject(error);
      }).always(() => {
        this.state.loading = false;
      });
      return deferred;
    }
    doExecuteWrap() {
      if (this.dataIsLoaded || this.executePromise) {
        return;
      }
      this.executePromise = this.doExecute();
      this.executePromise.always(() => {
        delete this.executePromise;
      });
    }
  }
  _defineProperty(NoteTAViewer, "noteTAParseText", void 0);
  const viewer = new NoteTAViewer();
  viewerMap.set(hash, viewer);
  return viewer;
};
var resetAllViewer = () => {
  var _iterator9 = _createForOfIteratorHelper(viewerMap.values()), _step9;
  try {
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done; ) {
      const viewer = _step9.value;
      viewer.destroy();
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
  viewerMap.clear();
};
//! src/NoteTA/modules/initGlobalMethods.ts
var portletId;
var initGlobalMethods = ($body) => {
  const globalMethods = {
    init() {
    },
    deInit() {
    }
  };
  const {
    skin
  } = mw.config.get();
  if (skin === "vector") {
    portletId = "p-noteTA";
    let $noteTATab;
    globalMethods.init = () => {
      if ($noteTATab || !portletId) {
        return;
      }
      const noteTATab = mw.util.addPortlet(portletId);
      if (!noteTATab) {
        return;
      }
      $noteTATab = $(noteTATab);
      $noteTATab.removeClass("mw-portlet-".concat(portletId)).addClass(["mw-portlet-".concat(portletId.replace("p-", "")), "vector-menu-tabs", "vector-menu-tabs-legacy"]);
      $body.find("#p-variants").after($noteTATab);
    };
    globalMethods.deInit = () => {
      if (!$noteTATab) {
        return;
      }
      $noteTATab.find("ul").empty();
      if (portletId) {
        mw.util.hidePortlet(portletId);
      }
    };
  } else if (skin === "vector-2022") {
    portletId = "p-associated-pages";
    globalMethods.deInit = () => {
      $body.find(".".concat(portletClass)).remove();
    };
  }
  return globalMethods;
};
//! src/NoteTA/NoteTA.ts
var import_ext_gadget3 = require("ext.gadget.Util");
//! src/NoteTA/modules/util/generatePortletLink.ts
var generatePortletLink = (hash) => {
  if (!portletId) {
    return;
  }
  const portletLink = mw.util.addPortletLink(portletId, "#", "汉/漢", "ca-noteTA-".concat(hash));
  if (!portletLink) {
    return;
  }
  portletLink.classList.add("ca-noteTA");
  const $portletLink = $(portletLink).addClass(portletClass);
  const link = $portletLink.find("a").empty()[0];
  if (!link) {
    return;
  }
  const label = document.createElement("div");
  const labels = [["hans", "汉"], ["hant", "漢"]];
  for (var _i2 = 0, _labels = labels; _i2 < _labels.length; _i2++) {
    const [variant, text] = _labels[_i2];
    const span = document.createElement("span");
    span.classList.add("".concat(portletClass, "__label"), "".concat(portletClass, "__label-").concat(variant));
    span.textContent = text;
    label.append(span);
  }
  link.append(label);
  return $portletLink;
};
//! src/NoteTA/NoteTA.ts
mw.hook("wikipage.content").add(function noteTA($content) {
  const $body = $content.parents("body");
  resetAllViewer();
  const globalMethods = initGlobalMethods($body);
  globalMethods.deInit();
  globalMethods.init();
  var _iterator0 = _createForOfIteratorHelper($body.find(".mw-indicator[id^=mw-indicator-noteTA-]")), _step0;
  try {
    for (_iterator0.s(); !(_step0 = _iterator0.n()).done; ) {
      const element = _step0.value;
      const hash = element.id.replace(/^mw-indicator-noteTA-/, "");
      let $element = $(element);
      if (portletId) {
        $element.hide();
        const $portletLink = generatePortletLink(hash);
        if (!$portletLink) {
          continue;
        }
        $element = $portletLink;
      }
      const openerListener = (event) => {
        if (!(0, import_ext_gadget3.checkA11yConfirmKey)(event)) {
          return;
        }
        event.preventDefault();
        getViewer($body, hash).open();
      };
      $element.on("click", openerListener);
      $element.on("keydown", openerListener);
    }
  } catch (err) {
    _iterator0.e(err);
  } finally {
    _iterator0.f();
  }
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL05vdGVUQS9tb2R1bGVzL3V0aWwvQXBpUmV0cnlGYWlsRXJyb3IudHMiLCAic3JjL05vdGVUQS9vcHRpb25zLmpzb24iLCAic3JjL05vdGVUQS9tb2R1bGVzL2FwaS50cyIsICJzcmMvTm90ZVRBL21vZHVsZXMvcGFyc2VXaWtpdGV4dC50cyIsICJzcmMvTm90ZVRBL21vZHVsZXMvdmlld2VyLnRzIiwgImRpc3QvTm90ZVRBL3NyYy9Ob3RlVEEvbW9kdWxlcy9WaWV3ZXJEaWFsb2cudnVlIiwgInNyYy9Ob3RlVEEvbW9kdWxlcy9pMThuLnRzIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxGdXJyeVdpa2lcXEZ1cnJ5V2lraUdhZGdldHNcXHNyY1xcTm90ZVRBXFxtb2R1bGVzXFxWaWV3ZXJEaWFsb2cudnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL05vdGVUQS9tb2R1bGVzL1ZpZXdlckRpYWxvZy52dWUiLCAic3JjL05vdGVUQS9tb2R1bGVzL3V0aWwvYXNzZXJ0LnRzIiwgInNyYy9Ob3RlVEEvbW9kdWxlcy91dGlsL2NvbnZlcnRDb2xsYXBzaWJsZXMudHMiLCAic3JjL05vdGVUQS9tb2R1bGVzL2luaXRWaWV3TWFwLnRzIiwgInNyYy9Ob3RlVEEvbW9kdWxlcy9pbml0R2xvYmFsTWV0aG9kcy50cyIsICJzcmMvTm90ZVRBL05vdGVUQS50cyIsICJzcmMvTm90ZVRBL21vZHVsZXMvdXRpbC9nZW5lcmF0ZVBvcnRsZXRMaW5rLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjbGFzcyBBcGlSZXRyeUZhaWxFcnJvciBleHRlbmRzIEVycm9yIHtcblx0cHVibGljIHJlYWRvbmx5IGVycm9yczogc3RyaW5nW107XG5cblx0cHVibGljIGNvbnN0cnVjdG9yKGVycm9yczogc3RyaW5nW10pIHtcblx0XHRzdXBlcihgQXBpIGNhbGxzIGZhaWxlZCAke2Vycm9ycy5sZW5ndGh9IHRpbWUocykgaW4gYSByb3cuYCk7XG5cdFx0dGhpcy5uYW1lID0gJ0FwaVJldHJ5RmFpbEVycm9yJztcblx0XHR0aGlzLmVycm9ycyA9IFsuLi5lcnJvcnNdO1xuXHR9XG59XG5cbmV4cG9ydCB7QXBpUmV0cnlGYWlsRXJyb3J9O1xuIiwgIntcblx0XCJwb3J0bGV0Q2xhc3NcIjogXCJ4LW5vdGVUQS12aWV3ZXJcIixcblx0XCJ2ZXJzaW9uXCI6IFwiMS4wXCJcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYE5vdGVUQS8ke09QVElPTlMudmVyc2lvbn1gKTtcblxuZXhwb3J0IHthcGl9O1xuIiwgImltcG9ydCB7QXBpUmV0cnlGYWlsRXJyb3J9IGZyb20gJy4vdXRpbC9BcGlSZXRyeUZhaWxFcnJvcic7XG5pbXBvcnQge2FwaX0gZnJvbSAnLi9hcGknO1xuXG50eXBlIEFwaVBhcnNlID0gbXcuQXBpWydwYXJzZSddO1xudHlwZSBBcGlQYXJzZVBhcmFtZXRlcnMgPSBQYXJhbWV0ZXJzPEFwaVBhcnNlPjtcbnR5cGUgQXBpUGFyc2VSZXNwb25zZSA9IEF3YWl0ZWQ8UmV0dXJuVHlwZTxBcGlQYXJzZT4+O1xudHlwZSBBcGlSZXNwb25zZSA9IEFwaVBhcnNlUmVzcG9uc2UgfCBBcGlSZXRyeUZhaWxFcnJvcjtcblxuY29uc3QgcGFyc2VXaXRoUmV0cnkgPSAoXG5cdGFyZ3M6IEFwaVBhcnNlUGFyYW1ldGVycyxcblx0Y291bnQ6IG51bWJlciA9IDMsXG5cdHByZXZpb3VzRXJyb3JzOiBzdHJpbmdbXSA9IFtdXG4pOiBKUXVlcnkuRGVmZXJyZWQ8QXBpUmVzcG9uc2U+ID0+IHtcblx0aWYgKCFjb3VudCkge1xuXHRcdHJldHVybiAkLkRlZmVycmVkPEFwaVJldHJ5RmFpbEVycm9yPigpLnJlamVjdChuZXcgQXBpUmV0cnlGYWlsRXJyb3IocHJldmlvdXNFcnJvcnMpKTtcblx0fVxuXG5cdGNvbnN0IGRlZmVycmVkID0gJC5EZWZlcnJlZDxBcGlSZXNwb25zZT4oKTtcblxuXHR2b2lkIGFwaVxuXHRcdC5wYXJzZSguLi5hcmdzKVxuXHRcdC50aGVuKChyZXNwb25zZTogQXBpUGFyc2VSZXNwb25zZSk6IHZvaWQgPT4ge1xuXHRcdFx0dm9pZCBkZWZlcnJlZC5yZXNvbHZlKHJlc3BvbnNlKTtcblx0XHR9KVxuXHRcdC5jYXRjaCgoZXJyb3I/OiBFcnJvciB8IHN0cmluZyk6IHZvaWQgPT4ge1xuXHRcdFx0Y29uc29sZS5lcnJvcihlcnJvcik7XG5cblx0XHRcdGlmIChlcnJvciAmJiB0eXBlb2YgZXJyb3IgPT09ICdvYmplY3QnICYmICdzdGFjaycgaW4gZXJyb3IpIHtcblx0XHRcdFx0cHJldmlvdXNFcnJvcnNbcHJldmlvdXNFcnJvcnMubGVuZ3RoXSA9IGVycm9yLnN0YWNrO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0cHJldmlvdXNFcnJvcnNbcHJldmlvdXNFcnJvcnMubGVuZ3RoXSA9IFN0cmluZyhlcnJvcik7XG5cdFx0XHR9XG5cblx0XHRcdHBhcnNlV2l0aFJldHJ5KGFyZ3MsIC0tY291bnQsIHByZXZpb3VzRXJyb3JzKVxuXHRcdFx0XHQudGhlbigobmV3UmVzcG9uc2U6IEFwaVJlc3BvbnNlKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dm9pZCBkZWZlcnJlZC5yZXNvbHZlKG5ld1Jlc3BvbnNlKTtcblx0XHRcdFx0fSlcblx0XHRcdFx0LmNhdGNoKChuZXdFcnJvcj86IEVycm9yIHwgc3RyaW5nKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dm9pZCBkZWZlcnJlZC5yZWplY3QobmV3RXJyb3IpO1xuXHRcdFx0XHR9KTtcblx0XHR9KTtcblxuXHRyZXR1cm4gZGVmZXJyZWQ7XG59O1xuXG5jb25zdCBwYXJzZVdpa2l0ZXh0ID0gKC4uLmFyZ3M6IEFwaVBhcnNlUGFyYW1ldGVycyk6IEpRdWVyeS5EZWZlcnJlZDxBcGlSZXNwb25zZT4gPT4ge1xuXHRyZXR1cm4gcGFyc2VXaXRoUmV0cnkoYXJncyk7XG59O1xuXG5leHBvcnQge3R5cGUgQXBpUGFyc2VSZXNwb25zZSwgdHlwZSBBcGlSZXNwb25zZSwgcGFyc2VXaWtpdGV4dH07XG4iLCAiaW1wb3J0IHt0eXBlIEFwaVBhcnNlUmVzcG9uc2UsIHR5cGUgQXBpUmVzcG9uc2UsIHBhcnNlV2lraXRleHR9IGZyb20gJy4vcGFyc2VXaWtpdGV4dCc7XG5pbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwLCByZWFjdGl2ZX0gZnJvbSAndnVlJztcbmltcG9ydCB7QXBpUmV0cnlGYWlsRXJyb3J9IGZyb20gJy4vdXRpbC9BcGlSZXRyeUZhaWxFcnJvcic7XG5pbXBvcnQgTm90ZVRBRGlhbG9nIGZyb20gJy4vVmlld2VyRGlhbG9nLnZ1ZSc7XG5pbXBvcnQge2Fzc2VydH0gZnJvbSAnLi91dGlsL2Fzc2VydCc7XG5pbXBvcnQge2NvbnZlcnRDb2xsYXBzaWJsZXN9IGZyb20gJy4vdXRpbC9jb252ZXJ0Q29sbGFwc2libGVzJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7dmlld2VyTWFwfSBmcm9tICcuL2luaXRWaWV3TWFwJztcblxuaW50ZXJmYWNlIFZpZXdlclN0YXRlIHtcblx0b3BlbjogYm9vbGVhbjtcblx0bG9hZGluZzogYm9vbGVhbjtcblx0b3V0cHV0OiBzdHJpbmc7XG5cdGVycm9yTWVzc2FnZTogc3RyaW5nO1xuXHRlcnJvcnM6IHN0cmluZ1tdO1xuXHRyZXRyeWFibGU6IGJvb2xlYW47XG59XG5cbmNvbnN0IGdldFZpZXdlciA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4sIGhhc2g6IHN0cmluZyk6IHR5cGVvZiB2aWV3ZXIgPT4ge1xuXHRpZiAodmlld2VyTWFwLmhhcyhoYXNoKSkge1xuXHRcdGNvbnN0IHN0b3JlZFZpZXdlciA9IHZpZXdlck1hcC5nZXQoaGFzaCk7XG5cdFx0YXNzZXJ0KHN0b3JlZFZpZXdlciwgJ3ZpZXdlcicpO1xuXG5cdFx0cmV0dXJuIHN0b3JlZFZpZXdlcjtcblx0fVxuXG5cdGNvbnN0ICR0YXJnZXRFbGVtZW50OiBKUXVlcnkgPSAkYm9keS5maW5kKGAjbm90ZVRBLSR7aGFzaH1gKTtcblx0aWYgKCEkdGFyZ2V0RWxlbWVudC5sZW5ndGgpIHtcblx0XHR0aHJvdyBuZXcgRXJyb3IoYENhbid0IGdldCBFbGVtZW50IFwiI25vdGVUQS0ke2hhc2h9XCIuYCk7XG5cdH1cblxuXHRjb25zdCB7d2dQYWdlTmFtZSwgd2dVc2VyVmFyaWFudH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0Y2xhc3MgTm90ZVRBVmlld2VyIHtcblx0XHRwcml2YXRlIHJlYWRvbmx5IHN0YXRlOiBWaWV3ZXJTdGF0ZTtcblx0XHRwcml2YXRlIHJlYWRvbmx5IGFwcDogVnVlQXBwPEVsZW1lbnQ+O1xuXHRcdHByaXZhdGUgcmVhZG9ubHkgcm9vdDogSFRNTEVsZW1lbnQ7XG5cdFx0cHJpdmF0ZSBkYXRhSXNMb2FkZWQ6IGJvb2xlYW47XG5cdFx0cHJpdmF0ZSBleGVjdXRlUHJvbWlzZT86IEpRdWVyeS5Qcm9taXNlPEFwaVJlc3BvbnNlPjtcblx0XHRwcml2YXRlIHN0YXRpYyBub3RlVEFQYXJzZVRleHQ6IHN0cmluZztcblxuXHRcdHB1YmxpYyBjb25zdHJ1Y3RvcigpIHtcblx0XHRcdHRoaXMuc3RhdGUgPSByZWFjdGl2ZTxWaWV3ZXJTdGF0ZT4oe1xuXHRcdFx0XHRvcGVuOiBmYWxzZSxcblx0XHRcdFx0bG9hZGluZzogZmFsc2UsXG5cdFx0XHRcdG91dHB1dDogJycsXG5cdFx0XHRcdGVycm9yTWVzc2FnZTogJycsXG5cdFx0XHRcdGVycm9yczogW10sXG5cdFx0XHRcdHJldHJ5YWJsZTogZmFsc2UsXG5cdFx0XHR9KTtcblx0XHRcdHRoaXMuZGF0YUlzTG9hZGVkID0gZmFsc2U7XG5cdFx0XHR0aGlzLnJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRcdCRib2R5LmFwcGVuZCh0aGlzLnJvb3QpO1xuXHRcdFx0dGhpcy5hcHAgPSBjcmVhdGVBcHAoTm90ZVRBRGlhbG9nLCB7XG5cdFx0XHRcdHN0YXRlOiB0aGlzLnN0YXRlLFxuXHRcdFx0XHQnb25VcGRhdGU6b3Blbic6IChvcGVuOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dGhpcy5zdGF0ZS5vcGVuID0gb3Blbjtcblx0XHRcdFx0fSxcblx0XHRcdFx0b25SZXRyeTogKCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRcdHRoaXMuZG9FeGVjdXRlV3JhcCgpO1xuXHRcdFx0XHR9LFxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLmFwcC5tb3VudCh0aGlzLnJvb3QpO1xuXHRcdH1cblxuXHRcdHB1YmxpYyBvcGVuKCk6IHZvaWQge1xuXHRcdFx0dGhpcy5zdGF0ZS5vcGVuID0gdHJ1ZTtcblx0XHRcdHRoaXMuZG9FeGVjdXRlV3JhcCgpO1xuXHRcdH1cblxuXHRcdHB1YmxpYyBkZXN0cm95KCk6IHZvaWQge1xuXHRcdFx0dGhpcy5hcHAudW5tb3VudCgpO1xuXHRcdFx0dGhpcy5yb290LnJlbW92ZSgpO1xuXHRcdH1cblxuXHRcdHByaXZhdGUgc3RhdGljIGdldE5vdGVUQVBhcnNlVGV4dCgpOiBKUXVlcnkuRGVmZXJyZWQ8QXBpUmVzcG9uc2U+IHtcblx0XHRcdGlmIChOb3RlVEFWaWV3ZXIubm90ZVRBUGFyc2VUZXh0KSB7XG5cdFx0XHRcdHJldHVybiAkLkRlZmVycmVkPHN0cmluZz4oKS5yZXNvbHZlKE5vdGVUQVZpZXdlci5ub3RlVEFQYXJzZVRleHQpO1xuXHRcdFx0fVxuXG5cdFx0XHRjb25zdCAkbm90ZVRBdGl0bGU6IEpRdWVyeSA9ICR0YXJnZXRFbGVtZW50LmZpbmQoJy5ub3RlVEEtdGl0bGUnKTtcblx0XHRcdGNvbnN0IGFjdHVhbFRpdGxlOiBzdHJpbmcgPSB3Z1BhZ2VOYW1lLnJlcGxhY2UoL18vZywgJyAnKTtcblx0XHRcdGxldCB3aWtpdGV4dDogc3RyaW5nID0gJyc7XG5cblx0XHRcdGNvbnN0IHRpdGxlRGVmZXJyZWQgPSAkLkRlZmVycmVkPEFwaVJlc3BvbnNlPigpO1xuXG5cdFx0XHRpZiAoJG5vdGVUQXRpdGxlLmxlbmd0aCkge1xuXHRcdFx0XHRjb25zdCB0aXRsZUNvbnY6IHN0cmluZyB8IHVuZGVmaW5lZCA9ICRub3RlVEF0aXRsZS5hdHRyKCdkYXRhLW5vdGV0YS1jb2RlJyk7XG5cdFx0XHRcdGFzc2VydCh0aXRsZUNvbnYsICd0aXRsZUNvbnYnKTtcblxuXHRcdFx0XHRsZXQgdGl0bGVEZXNjOiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkbm90ZVRBdGl0bGUuYXR0cignZGF0YS1ub3RldGEtZGVzYycpO1xuXHRcdFx0XHRpZiAodGl0bGVEZXNjKSB7XG5cdFx0XHRcdFx0dGl0bGVEZXNjID0gYO+8iCR7dGl0bGVEZXNjfe+8iWA7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dGl0bGVEZXNjID0gJyc7XG5cdFx0XHRcdH1cblxuXHRcdFx0XHR3aWtpdGV4dCArPSBgPHNwYW4gc3R5bGU9XCJmbG9hdDpyaWdodFwiPnt7ZWRpdHwke2FjdHVhbFRpdGxlfXxzZWN0aW9uPTB9fTwvc3Bhbj5cXG5gO1xuXHRcdFx0XHR3aWtpdGV4dCArPSAnOyDmnKzmlofkvb/nlKhbW0hlbHA65a2X6K+N6L2s5o2i5aSE55CGfOagh+mimOaJi+W3pei9rOaNol1dXFxuJztcblx0XHRcdFx0d2lraXRleHQgKz0gYCog6L2s5o2i5qCH6aKY5Li677yaLXtEfCR7dGl0bGVDb252fX0tJHt0aXRsZURlc2N9XFxuYDtcblx0XHRcdFx0d2lraXRleHQgKz0gYCog5a6e6ZmF5qCH6aKY5Li677yaLXtSfCR7YWN0dWFsVGl0bGV9fS3vvJvlvZPliY3mmL7npLrkuLrvvJote3wke3RpdGxlQ29udn19LVxcbmA7XG5cblx0XHRcdFx0dm9pZCB0aXRsZURlZmVycmVkLnJlc29sdmUoKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHBhcnNlV2lraXRleHQoYHt7bm90ZVRBL211bHRpdGl0bGV8JHthY3R1YWxUaXRsZX19fWAsIHtcblx0XHRcdFx0XHR0aXRsZTogYWN0dWFsVGl0bGUsXG5cdFx0XHRcdFx0dmFyaWFudDogJ3poJyxcblx0XHRcdFx0fSlcblx0XHRcdFx0XHQudGhlbigocmVzdWx0SHRtbDogQXBpUmVzcG9uc2UpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0ICRtdWx0aVRpdGxlOiBKUXVlcnkgPSAkKCQucGFyc2VIVE1MKHJlc3VsdEh0bWwgYXMgQXBpUGFyc2VSZXNwb25zZSkpLmZpbmQoXG5cdFx0XHRcdFx0XHRcdCcubm90ZVRBLW11bHRpdGl0bGUnXG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdFx0aWYgKCRtdWx0aVRpdGxlLmxlbmd0aCkge1xuXHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSAnOyDmnKzmlodbW0hlbHA65a2X6K+N6L2s5o2i5aSE55CGfOagh+mimOWPr+iDvee7j+i/h+i9rOaNol1dXFxuKiDovazmjaLmoIfpopjkuLrvvJonO1xuXG5cdFx0XHRcdFx0XHRcdGNvbnN0IHRleHRWYXJpYW50OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT4gPSB7fTtcblx0XHRcdFx0XHRcdFx0Y29uc3QgdmFyaWFudFRleHQ6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bGw+ID0ge307XG5cblx0XHRcdFx0XHRcdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mICRtdWx0aVRpdGxlLmNoaWxkcmVuKCkpIHtcblx0XHRcdFx0XHRcdFx0XHRjb25zdCAkZWxlbWVudCA9ICQoZWxlbWVudCk7XG5cblx0XHRcdFx0XHRcdFx0XHRjb25zdCB2YXJpYW50OiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkZWxlbWVudC5hdHRyKCdkYXRhLW5vdGV0YS1tdWx0aXRpdGxlLXZhcmlhbnQnKTtcblx0XHRcdFx0XHRcdFx0XHRhc3NlcnQodmFyaWFudCwgJ3ZhcmlhbnQnKTtcblxuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHRleHQ6IHN0cmluZyA9ICRlbGVtZW50LnRleHQoKS50cmltKCk7XG5cdFx0XHRcdFx0XHRcdFx0dmFyaWFudFRleHRbdmFyaWFudF0gPSB0ZXh0O1xuXG5cdFx0XHRcdFx0XHRcdFx0Y29uc3QgdGV4dFZhcmlhbnRBcnJheTogc3RyaW5nW10gfCB1bmRlZmluZWQgPSB0ZXh0VmFyaWFudFt0ZXh0XTtcblx0XHRcdFx0XHRcdFx0XHRpZiAodGV4dFZhcmlhbnRBcnJheSkge1xuXHRcdFx0XHRcdFx0XHRcdFx0dGV4dFZhcmlhbnRBcnJheVt0ZXh0VmFyaWFudEFycmF5Lmxlbmd0aF0gPSB2YXJpYW50O1xuXHRcdFx0XHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRcdFx0XHR0ZXh0VmFyaWFudFt0ZXh0XSA9IFt2YXJpYW50XTtcblx0XHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRjb25zdCB0aXRsZUNvbnZlcnRlZDogc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZCA9IHZhcmlhbnRUZXh0W3dnVXNlclZhcmlhbnQgYXMgc3RyaW5nXTtcblxuXHRcdFx0XHRcdFx0XHRjb25zdCBtdWx0aVRpdGxlOiBzdHJpbmdbXSA9IFtdO1xuXHRcdFx0XHRcdFx0XHRmb3IgKGNvbnN0IHRleHQgb2YgT2JqZWN0LnZhbHVlcyh2YXJpYW50VGV4dCkpIHtcblx0XHRcdFx0XHRcdFx0XHRpZiAodGV4dCA9PT0gbnVsbCB8fCB0ZXh0ID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHZhcmlhbnRzOiBzdHJpbmdbXSB8IHVuZGVmaW5lZCA9IHRleHRWYXJpYW50W3RleHRdO1xuXHRcdFx0XHRcdFx0XHRcdGlmICghdmFyaWFudHMpIHtcblx0XHRcdFx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRcdGZvciAoY29uc3QgdmFyaWFudCBvZiB2YXJpYW50cykge1xuXHRcdFx0XHRcdFx0XHRcdFx0dmFyaWFudFRleHRbdmFyaWFudF0gPSBudWxsO1xuXHRcdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHZhcmlhbnRzTmFtZTogc3RyaW5nID0gdmFyaWFudHNcblx0XHRcdFx0XHRcdFx0XHRcdC5tYXAoKHZhcmlhbnQ6IHN0cmluZyk6IHN0cmluZyA9PiBgLXtSfHt7TWVkaWFXaWtpOlZhcmlhbnRuYW1lLSR7dmFyaWFudH19fX0tYClcblx0XHRcdFx0XHRcdFx0XHRcdC5qb2luKCfjgIEnKTtcblx0XHRcdFx0XHRcdFx0XHRtdWx0aVRpdGxlW211bHRpVGl0bGUubGVuZ3RoXSA9IGAke3ZhcmlhbnRzTmFtZX3vvJote1J8JHt0ZXh0fX0tYDtcblx0XHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHRcdGNvbnN0IHN1Ykl0ZW1TZXBhcmF0b3I6IHN0cmluZyA9ICdcXG4qKiAnO1xuXHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgJHtzdWJJdGVtU2VwYXJhdG9yfSR7bXVsdGlUaXRsZS5qb2luKHN1Ykl0ZW1TZXBhcmF0b3IpfWA7XG5cdFx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9IGBcXG4qIOWunumZheagh+mimOS4uu+8mi17Unwke2FjdHVhbFRpdGxlfX0t77yb5b2T5YmN5pi+56S65Li677yaLXtSfCR7dGl0bGVDb252ZXJ0ZWR9fS1cXG5gO1xuXHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHR2b2lkIHRpdGxlRGVmZXJyZWQucmVzb2x2ZSgpO1xuXHRcdFx0XHRcdH0pXG5cdFx0XHRcdFx0LmNhdGNoKChlcnJvcjogQXBpUmV0cnlGYWlsRXJyb3IpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRcdHZvaWQgdGl0bGVEZWZlcnJlZC5yZWplY3QoZXJyb3IpO1xuXHRcdFx0XHRcdH0pO1xuXHRcdFx0fVxuXG5cdFx0XHRjb25zdCBkZWZlcnJlZCA9ICQuRGVmZXJyZWQ8QXBpUmVzcG9uc2U+KCk7XG5cblx0XHRcdHRpdGxlRGVmZXJyZWRcblx0XHRcdFx0LnRoZW4oKCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRcdGNvbnN0ICRub3RlVEFncm91cHM6IEpRdWVyeSA9ICR0YXJnZXRFbGVtZW50LmZpbmQoJy5ub3RlVEEtZ3JvdXAgPiAqW2RhdGEtbm90ZXRhLWdyb3VwXScpO1xuXHRcdFx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiAkbm90ZVRBZ3JvdXBzKSB7XG5cdFx0XHRcdFx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5ID0gJChlbGVtZW50KTtcblx0XHRcdFx0XHRcdHN3aXRjaCAoJGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtZ3JvdXAtc291cmNlJykpIHtcblx0XHRcdFx0XHRcdFx0Y2FzZSAndGVtcGxhdGUnOlxuXHRcdFx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9IGB7e0NHcm91cC8keyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl9fX1cXG5gO1xuXHRcdFx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdFx0XHRjYXNlICdtb2R1bGUnOlxuXHRcdFx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9IGB7eyNpbnZva2U6Q0dyb3VwVmlld2VyfGRpYWxvZ3wkeyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl9fX1cXG5gO1xuXHRcdFx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdFx0XHRjYXNlICdub25lJzpcblx0XHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgOyDmnKzmlofkvb/nlKjnmoTlhazlhbHovazmjaLnu4TigJwkeyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl94oCd5bCa5pyq5Yib5bu6XFxuYDtcblx0XHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgKiB7e2VkaXR8TW9kdWxlOkNHcm91cC8keyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl9fOWIm+W7uuWFrOWFsei9rOaNoue7hOKAnCR7JGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtZ3JvdXAnKX3igJ19fVxcbmA7XG5cdFx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0XHRcdFx0d2lraXRleHQgKz0gYDsg5pyq55+l5YWs5YWx6L2s5o2i57uE4oCcJHskZWxlbWVudC5hdHRyKCdkYXRhLW5vdGV0YS1ncm91cCcpfeKAneadpea6kOKAnCR7JGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtZ3JvdXAtc291cmNlJyl94oCdXFxuYDtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRjb25zdCAkbm90ZVRBbG9jYWw6IEpRdWVyeSA9ICR0YXJnZXRFbGVtZW50LmZpbmQoJy5ub3RlVEEtbG9jYWwnKTtcblx0XHRcdFx0XHRpZiAoJG5vdGVUQWxvY2FsLmxlbmd0aCkge1xuXHRcdFx0XHRcdFx0d2lraXRleHQgKz0gYDxzcGFuIHN0eWxlPVwiZmxvYXQ6cmlnaHRcIj57e2VkaXR8JHthY3R1YWxUaXRsZX18c2VjdGlvbj0wfX08L3NwYW4+XFxuYDtcblx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9ICc7IOacrOaWh+S9v+eUqFtbSGVscDrlrZfor43ovazmjaLlpITnkIZ85YWo5paH5omL5bel6L2s5o2iXV1cXG4nO1xuXG5cdFx0XHRcdFx0XHRjb25zdCAkbm90ZVRBbG9jYWxzID0gJG5vdGVUQWxvY2FsLmNoaWxkcmVuKCcqW2RhdGEtbm90ZXRhLWNvZGVdJyk7XG5cdFx0XHRcdFx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgJG5vdGVUQWxvY2Fscykge1xuXHRcdFx0XHRcdFx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5ID0gJChlbGVtZW50KTtcblxuXHRcdFx0XHRcdFx0XHRsZXQgbG9jYWxEZXNjOiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkZWxlbWVudC5hdHRyKCdkYXRhLW5vdGV0YS1kZXNjJyk7XG5cdFx0XHRcdFx0XHRcdGlmIChsb2NhbERlc2MpIHtcblx0XHRcdFx0XHRcdFx0XHRsb2NhbERlc2MgPSBg77yIJHtsb2NhbERlc2N977yJYDtcblx0XHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0XHRsb2NhbERlc2MgPSAnJztcblx0XHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHRcdGNvbnN0IGxvY2FsQ29udjogc3RyaW5nIHwgdW5kZWZpbmVkID0gJGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtY29kZScpO1xuXHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgKiAte0R8JHtsb2NhbENvbnZ9fS0ke2xvY2FsRGVzY33lvZPliY3mmL7npLrkuLrvvJoteyR7bG9jYWxDb252fX0tXFxuYDtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHR3aWtpdGV4dCArPSAne3tub3RlVEEvZm9vdGVyfX1cXG4nO1xuXG5cdFx0XHRcdFx0Tm90ZVRBVmlld2VyLm5vdGVUQVBhcnNlVGV4dCA9IHdpa2l0ZXh0O1xuXG5cdFx0XHRcdFx0dm9pZCBkZWZlcnJlZC5yZXNvbHZlKHdpa2l0ZXh0KTtcblx0XHRcdFx0fSlcblx0XHRcdFx0LmNhdGNoKChlcnJvcjogQXBpUmV0cnlGYWlsRXJyb3IpOiB2b2lkID0+IHtcblx0XHRcdFx0XHR2b2lkIGRlZmVycmVkLnJlamVjdChlcnJvcik7XG5cdFx0XHRcdH0pO1xuXG5cdFx0XHRyZXR1cm4gZGVmZXJyZWQ7XG5cdFx0fVxuXG5cdFx0cHJpdmF0ZSBkb0V4ZWN1dGUoKTogSlF1ZXJ5LlByb21pc2U8QXBpUmVzcG9uc2U+IHtcblx0XHRcdGlmICh0aGlzLmRhdGFJc0xvYWRlZCkge1xuXHRcdFx0XHRyZXR1cm4gJC5EZWZlcnJlZDxBcGlSZXNwb25zZT4oKS5yZXNvbHZlKCk7XG5cdFx0XHR9XG5cblx0XHRcdGNvbnN0IGRlZmVycmVkID0gJC5EZWZlcnJlZDxBcGlSZXNwb25zZT4oKTtcblx0XHRcdHRoaXMuc3RhdGUubG9hZGluZyA9IHRydWU7XG5cdFx0XHR0aGlzLnN0YXRlLmVycm9yTWVzc2FnZSA9ICcnO1xuXHRcdFx0dGhpcy5zdGF0ZS5lcnJvcnMgPSBbXTtcblx0XHRcdHRoaXMuc3RhdGUucmV0cnlhYmxlID0gZmFsc2U7XG5cblx0XHRcdE5vdGVUQVZpZXdlci5nZXROb3RlVEFQYXJzZVRleHQoKVxuXHRcdFx0XHQudGhlbigod2lraXRleHQ6IEFwaVJlc3BvbnNlKSA9PlxuXHRcdFx0XHRcdHBhcnNlV2lraXRleHQod2lraXRleHQgYXMgQXBpUGFyc2VSZXNwb25zZSwge1xuXHRcdFx0XHRcdFx0dGl0bGU6ICdUZW1wbGF0ZTpDR3JvdXAvLScsXG5cdFx0XHRcdFx0XHR2YXJpYW50OiB3Z1VzZXJWYXJpYW50IGFzIHN0cmluZyxcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHQpXG5cdFx0XHRcdC50aGVuKChwYXJzZWRIdG1sOiBBcGlSZXNwb25zZSk6IHZvaWQgPT4ge1xuXHRcdFx0XHRcdHRoaXMuc3RhdGUub3V0cHV0ID0gY29udmVydENvbGxhcHNpYmxlcyhwYXJzZWRIdG1sIGFzIEFwaVBhcnNlUmVzcG9uc2UpO1xuXHRcdFx0XHRcdHRoaXMuZGF0YUlzTG9hZGVkID0gdHJ1ZTtcblx0XHRcdFx0XHR2b2lkIGRlZmVycmVkLnJlc29sdmUocGFyc2VkSHRtbCk7XG5cdFx0XHRcdH0pXG5cdFx0XHRcdC5jYXRjaCgoZXJyb3I6IEFwaVJldHJ5RmFpbEVycm9yIHwgRXJyb3IgfCBzdHJpbmcpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRpZiAoZXJyb3IgaW5zdGFuY2VvZiBBcGlSZXRyeUZhaWxFcnJvcikge1xuXHRcdFx0XHRcdFx0dGhpcy5zdGF0ZS5lcnJvck1lc3NhZ2UgPSBnZXRNZXNzYWdlKCdBcGlSZXRyeUZhaWxFcnJvcicpLnJlcGxhY2UoXG5cdFx0XHRcdFx0XHRcdC9cXCQxL2csXG5cdFx0XHRcdFx0XHRcdGVycm9yLmVycm9ycy5sZW5ndGgudG9TdHJpbmcoKVxuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdHRoaXMuc3RhdGUuZXJyb3JzID0gZXJyb3IuZXJyb3JzO1xuXHRcdFx0XHRcdFx0dGhpcy5zdGF0ZS5yZXRyeWFibGUgPSB0cnVlO1xuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHR0aGlzLnN0YXRlLmVycm9yTWVzc2FnZSA9IFN0cmluZyhlcnJvcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHZvaWQgZGVmZXJyZWQucmVqZWN0KGVycm9yKTtcblx0XHRcdFx0fSlcblx0XHRcdFx0LmFsd2F5cygoKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dGhpcy5zdGF0ZS5sb2FkaW5nID0gZmFsc2U7XG5cdFx0XHRcdH0pO1xuXG5cdFx0XHRyZXR1cm4gZGVmZXJyZWQ7XG5cdFx0fVxuXG5cdFx0cHJpdmF0ZSBkb0V4ZWN1dGVXcmFwKCk6IHZvaWQge1xuXHRcdFx0aWYgKHRoaXMuZGF0YUlzTG9hZGVkIHx8IHRoaXMuZXhlY3V0ZVByb21pc2UpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXG5cdFx0XHR0aGlzLmV4ZWN1dGVQcm9taXNlID0gdGhpcy5kb0V4ZWN1dGUoKTtcblx0XHRcdHRoaXMuZXhlY3V0ZVByb21pc2UuYWx3YXlzKCgpOiB2b2lkID0+IHtcblx0XHRcdFx0ZGVsZXRlIHRoaXMuZXhlY3V0ZVByb21pc2U7XG5cdFx0XHR9KTtcblx0XHR9XG5cdH1cblxuXHRjb25zdCB2aWV3ZXI6IE5vdGVUQVZpZXdlciA9IG5ldyBOb3RlVEFWaWV3ZXIoKTtcblx0dmlld2VyTWFwLnNldChoYXNoLCB2aWV3ZXIpO1xuXG5cdHJldHVybiB2aWV3ZXI7XG59O1xuXG5jb25zdCByZXNldEFsbFZpZXdlciA9ICgpOiB2b2lkID0+IHtcblx0Zm9yIChjb25zdCB2aWV3ZXIgb2Ygdmlld2VyTWFwLnZhbHVlcygpKSB7XG5cdFx0dmlld2VyLmRlc3Ryb3koKTtcblx0fVxuXHR2aWV3ZXJNYXAuY2xlYXIoKTtcbn07XG5cbmV4cG9ydCB7Z2V0Vmlld2VyLCByZXNldEFsbFZpZXdlcn07XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4RGlhbG9nfSBmcm9tICdAd2lraW1lZGlhL2NvZGV4JztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdHN0YXRlOiB7XG5cdFx0b3BlbjogYm9vbGVhbjtcblx0XHRsb2FkaW5nOiBib29sZWFuO1xuXHRcdG91dHB1dDogc3RyaW5nO1xuXHRcdGVycm9yTWVzc2FnZTogc3RyaW5nO1xuXHRcdGVycm9yczogc3RyaW5nW107XG5cdFx0cmV0cnlhYmxlOiBib29sZWFuO1xuXHR9O1xuXHRvblJldHJ5OiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcblx0J3VwZGF0ZTpvcGVuJzogW29wZW46IGJvb2xlYW5dO1xufT4oKTtcblxuY29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdGVtaXQoJ3VwZGF0ZTpvcGVuJywgZmFsc2UpO1xufTtcbjwvc2NyaXB0PlxuXG48dGVtcGxhdGU+XG5cdDxjZHgtZGlhbG9nXG5cdFx0Om9wZW49XCJzdGF0ZS5vcGVuXCJcblx0XHQ6dGl0bGU9XCJnZXRNZXNzYWdlKCdUaXRsZScpXCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0Nsb3NlJyl9XCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJzdGF0ZS5yZXRyeWFibGUgPyB7bGFiZWw6IGdldE1lc3NhZ2UoJ1JldHJ5JyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9IDogdW5kZWZpbmVkXCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImVtaXQoJ3VwZGF0ZTpvcGVuJywgJGV2ZW50KVwiXG5cdFx0QGRlZmF1bHQ9XCJjbG9zZVwiXG5cdFx0QHByaW1hcnk9XCJwcm9wcy5vblJldHJ5XCJcblx0PlxuXHRcdDxwIHYtaWY9XCJzdGF0ZS5sb2FkaW5nXCI+e3sgZ2V0TWVzc2FnZSgnTG9hZGluZycpIH19PC9wPlxuXHRcdDxkaXYgdi1lbHNlLWlmPVwic3RhdGUuZXJyb3JNZXNzYWdlXCIgY2xhc3M9XCJ4LW5vdGVUQS12aWV3ZXItb3V0cHV0XCI+XG5cdFx0XHQ8cCBjbGFzcz1cImVycm9yXCI+e3sgc3RhdGUuZXJyb3JNZXNzYWdlIH19PC9wPlxuXHRcdFx0PG9sIHYtaWY9XCJzdGF0ZS5lcnJvcnMubGVuZ3RoXCI+XG5cdFx0XHRcdDxsaSB2LWZvcj1cIihlcnJvciwgaW5kZXgpIGluIHN0YXRlLmVycm9yc1wiIDprZXk9XCJpbmRleFwiPlxuXHRcdFx0XHRcdHt7IGVycm9yIH19XG5cdFx0XHRcdDwvbGk+XG5cdFx0XHQ8L29sPlxuXHRcdDwvZGl2PlxuXHRcdDwhLS0gTWVkaWFXaWtpJ3MgcGFyc2VyIHJldHVybnMgc2FuaXRpemVkIEhUTUwgZm9yIHRoaXMgb3V0cHV0LiAtLT5cblx0XHQ8IS0tIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSB2dWUvbm8tdi1odG1sIC0tPlxuXHRcdDxkaXYgdi1lbHNlIGNsYXNzPVwieC1ub3RlVEEtdmlld2VyLW91dHB1dFwiIHYtaHRtbD1cInN0YXRlLm91dHB1dFwiPjwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c3R5bGUgc2NvcGVkIGxhbmc9XCJsZXNzXCI+XG5AaW1wb3J0IChyZWZlcmVuY2UpICcuLi8uLi92YXJpYWJsZXMubGVzcyc7XG5cbi54LW5vdGVUQS12aWV3ZXItb3V0cHV0IHtcblx0OmRlZXAoZGV0YWlscykge1xuXHRcdG1hcmdpbjogMC41ZW0gMDtcblx0fVxuXG5cdDpkZWVwKHN1bW1hcnkpIHtcblx0XHRkbCxcblx0XHRkdCB7XG5cdFx0XHRkaXNwbGF5OiBpbmxpbmU7XG5cdFx0fVxuXHR9XG5cblx0LmVycm9yIHtcblx0XHRjb2xvcjogQGNvbG9yLS1lcnJvcjtcblx0XHRmb250LXNpemU6IDEuMmVtO1xuXHRcdGZvbnQtd2VpZ2h0OiBib2xkO1xuXHR9XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHRBcGlSZXRyeUZhaWxFcnJvcjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdBcGkgY2FsbHMgZmFpbGVkICQxIHRpbWUocykgaW4gYSByb3cuIEVycm9yczogJyxcblx0XHRcdCd6aC1oYW5zJzogJ0FwaSDosIPnlKjov57nu63lpLHotKUgJDEg5qyh77yMJDEg5qyh6LCD55So55qE6ZSZ6K+v5YiG5Yir5Li677yaJyxcblx0XHRcdCd6aC1oYW50JzogJ0FwaSDoqr/nlKjpgKPnuozlpLHmlZcgJDEg5qyh77yMJDEg5qyh6Kq/55So55qE6Yyv6Kqk5YiG5Yil54K677yaJyxcblx0XHR9KSxcblx0XHRMb2FkaW5nOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvYWRpbmcuLi4nLFxuXHRcdFx0J3poLWhhbnMnOiAn5q2j5Zyo5Yqg6L294oCm4oCmJyxcblx0XHRcdCd6aC1oYW50JzogJ+ato+WcqOi8ieWFpeKApuKApicsXG5cdFx0fSksXG5cdFx0VGl0bGU6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTm90ZVRBJyxcblx0XHRcdCd6aC1oYW5zJzogJ+Wtl+ivjei9rOaNoicsXG5cdFx0XHQnemgtaGFudCc6ICflrZfoqZ7ovYnmj5snLFxuXHRcdH0pLFxuXHRcdENsb3NlOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0Nsb3NlJyxcblx0XHRcdCd6aC1oYW5zJzogJ+WFs+mXrScsXG5cdFx0XHQnemgtaGFudCc6ICfpl5zploknLFxuXHRcdH0pLFxuXHRcdFJldHJ5OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1JldHJ5Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+mHjeivlScsXG5cdFx0XHQnemgtaGFudCc6ICfph43oqaYnLFxuXHRcdH0pLFxuXHRcdEV4cGFuZENvbGxhcHNlOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1Nob3cgb3IgaGlkZSBjb250ZW50Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+aYvuekui/pmpDol4/lhoXlrrknLFxuXHRcdFx0J3poLWhhbnQnOiAn6aGv56S6L+maseiXj+WFp+WuuScsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7IHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlRWxlbWVudEJsb2NrIGFzIF9jcmVhdGVFbGVtZW50QmxvY2ssIGNyZWF0ZUNvbW1lbnRWTm9kZSBhcyBfY3JlYXRlQ29tbWVudFZOb2RlLCBjcmVhdGVFbGVtZW50Vk5vZGUgYXMgX2NyZWF0ZUVsZW1lbnRWTm9kZSwgcmVuZGVyTGlzdCBhcyBfcmVuZGVyTGlzdCwgRnJhZ21lbnQgYXMgX0ZyYWdtZW50LCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsga2V5OiAwIH1cbmNvbnN0IF9ob2lzdGVkXzIgPSB7XG4gIGtleTogMSxcbiAgY2xhc3M6IFwieC1ub3RlVEEtdmlld2VyLW91dHB1dFwiXG59XG5jb25zdCBfaG9pc3RlZF8zID0geyBjbGFzczogXCJlcnJvclwiIH1cbmNvbnN0IF9ob2lzdGVkXzQgPSB7IGtleTogMCB9XG5jb25zdCBfaG9pc3RlZF81ID0gW1wiaW5uZXJIVE1MXCJdXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogJHByb3BzLnN0YXRlLm9wZW4sXG4gICAgdGl0bGU6ICRzZXR1cC5nZXRNZXNzYWdlKCdUaXRsZScpLFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnQ2xvc2UnKX0sXG4gICAgXCJwcmltYXJ5LWFjdGlvblwiOiAkcHJvcHMuc3RhdGUucmV0cnlhYmxlID8ge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnUmV0cnknKSwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ30gOiB1bmRlZmluZWQsXG4gICAgXCJ1c2UtY2xvc2UtYnV0dG9uXCI6IHRydWUsXG4gICAgXCJvblVwZGF0ZTpvcGVuXCI6IF9jYWNoZVswXSB8fCAoX2NhY2hlWzBdID0gJGV2ZW50ID0+ICgkc2V0dXAuZW1pdCgndXBkYXRlOm9wZW4nLCAkZXZlbnQpKSksXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2xvc2UsXG4gICAgb25QcmltYXJ5OiAkc2V0dXAucHJvcHMub25SZXRyeVxuICB9LCB7XG4gICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgKCRwcm9wcy5zdGF0ZS5sb2FkaW5nKVxuICAgICAgICA/IChfb3BlbkJsb2NrKCksIF9jcmVhdGVFbGVtZW50QmxvY2soXCJwXCIsIF9ob2lzdGVkXzEsIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ0xvYWRpbmcnKSksIDEgLyogVEVYVCAqLykpXG4gICAgICAgIDogKCRwcm9wcy5zdGF0ZS5lcnJvck1lc3NhZ2UpXG4gICAgICAgICAgPyAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKFwiZGl2XCIsIF9ob2lzdGVkXzIsIFtcbiAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcInBcIiwgX2hvaXN0ZWRfMywgX3RvRGlzcGxheVN0cmluZygkcHJvcHMuc3RhdGUuZXJyb3JNZXNzYWdlKSwgMSAvKiBURVhUICovKSxcbiAgICAgICAgICAgICAgKCRwcm9wcy5zdGF0ZS5lcnJvcnMubGVuZ3RoKVxuICAgICAgICAgICAgICAgID8gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUVsZW1lbnRCbG9jayhcIm9sXCIsIF9ob2lzdGVkXzQsIFtcbiAgICAgICAgICAgICAgICAgICAgKF9vcGVuQmxvY2sodHJ1ZSksIF9jcmVhdGVFbGVtZW50QmxvY2soX0ZyYWdtZW50LCBudWxsLCBfcmVuZGVyTGlzdCgkcHJvcHMuc3RhdGUuZXJyb3JzLCAoZXJyb3IsIGluZGV4KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVFbGVtZW50QmxvY2soXCJsaVwiLCB7IGtleTogaW5kZXggfSwgX3RvRGlzcGxheVN0cmluZyhlcnJvciksIDEgLyogVEVYVCAqLykpXG4gICAgICAgICAgICAgICAgICAgIH0pLCAxMjggLyogS0VZRURfRlJBR01FTlQgKi8pKVxuICAgICAgICAgICAgICAgICAgXSkpXG4gICAgICAgICAgICAgICAgOiBfY3JlYXRlQ29tbWVudFZOb2RlKFwidi1pZlwiLCB0cnVlKVxuICAgICAgICAgICAgXSkpXG4gICAgICAgICAgOiAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKF9GcmFnbWVudCwgeyBrZXk6IDIgfSwgW1xuICAgICAgICAgICAgICBfY3JlYXRlQ29tbWVudFZOb2RlKFwiIE1lZGlhV2lraSdzIHBhcnNlciByZXR1cm5zIHNhbml0aXplZCBIVE1MIGZvciB0aGlzIG91dHB1dC4gXCIpLFxuICAgICAgICAgICAgICBfY3JlYXRlQ29tbWVudFZOb2RlKFwiIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSB2dWUvbm8tdi1odG1sIFwiKSxcbiAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImRpdlwiLCB7XG4gICAgICAgICAgICAgICAgY2xhc3M6IFwieC1ub3RlVEEtdmlld2VyLW91dHB1dFwiLFxuICAgICAgICAgICAgICAgIGlubmVySFRNTDogJHByb3BzLnN0YXRlLm91dHB1dFxuICAgICAgICAgICAgICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF81KVxuICAgICAgICAgICAgXSwgMjExMiAvKiBTVEFCTEVfRlJBR01FTlQsIERFVl9ST09UX0ZSQUdNRU5UICovKSlcbiAgICBdKSxcbiAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICB9LCA4IC8qIFBST1BTICovLCBbXCJvcGVuXCIsIFwidGl0bGVcIiwgXCJkZWZhdWx0LWFjdGlvblwiLCBcInByaW1hcnktYWN0aW9uXCIsIFwib25QcmltYXJ5XCJdKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXEZ1cnJ5V2lraVxcXFxGdXJyeVdpa2lHYWRnZXRzXFxcXHNyY1xcXFxOb3RlVEFcXFxcbW9kdWxlc1xcXFxWaWV3ZXJEaWFsb2cudnVlP3R5cGU9c2NyaXB0XCI7aW1wb3J0IFwiRTpcXFxcZ2hSZXBvXFxcXEZ1cnJ5V2lraVxcXFxGdXJyeVdpa2lHYWRnZXRzXFxcXHNyY1xcXFxOb3RlVEFcXFxcbW9kdWxlc1xcXFxWaWV3ZXJEaWFsb2cudnVlP3R5cGU9c3R5bGUmaW5kZXg9MFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXE5vdGVUQVxcXFxtb2R1bGVzXFxcXFZpZXdlckRpYWxvZy52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxOb3RlVEFcXFxcbW9kdWxlc1xcXFxWaWV3ZXJEaWFsb2cudnVlXCI7c2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LTc2Yjk5NmQwXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyIsICJmdW5jdGlvbiBhc3NlcnQ8VD4odmFsdWU6IFQgfCB1bmRlZmluZWQsIHZhbHVlTmFtZTogc3RyaW5nKTogYXNzZXJ0cyB2YWx1ZSB7XG5cdGlmICghdmFsdWUpIHtcblx0XHR0aHJvdyBuZXcgRXJyb3IoYEFzc2VydCBGYWlsLCAke3ZhbHVlTmFtZX0gPT0gZmFsc2UuYCk7XG5cdH1cbn1cblxuZXhwb3J0IHthc3NlcnR9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBgPHNlY3Rpb24+YCB3cmFwcGVyIHRhZ3MgdGhhdCB0aGUgUGFyc29pZCBwYXJzZXIgcHV0cyBhcm91bmQgY29udGVudCBibG9ja3Mgb2YgcGFyc2VkXG4gKiB3aWtpdGV4dCwgc28gdGhhdCBkb3duc3RyZWFtIGNoaWxkLXN0cnVjdHVyZSBzZWxlY3RvcnMgYmVoYXZlIGFzIHdpdGggbGVnYWN5IHBhcnNlciBvdXRwdXQuXG4gKlxuICogQHBhcmFtIHJvb3QgY29udGFpbmVyIGhvbGRpbmcgdGhlIHBhcnNlZCBIVE1MOyBtYXkgYmUgZGV0YWNoZWRcbiAqL1xuY29uc3QgdW53cmFwU2VjdGlvbnMgPSAocm9vdDogUGFyZW50Tm9kZSk6IHZvaWQgPT4ge1xuXHRmb3IgKGNvbnN0IHNlY3Rpb24gb2Ygcm9vdC5xdWVyeVNlbGVjdG9yQWxsKCdzZWN0aW9uJykpIHtcblx0XHRzZWN0aW9uLnJlcGxhY2VXaXRoKC4uLnNlY3Rpb24uY2hpbGROb2Rlcyk7XG5cdH1cbn07XG5cbmNvbnN0IGNvbnZlcnRDb2xsYXBzaWJsZXMgPSAoaHRtbDogc3RyaW5nKTogc3RyaW5nID0+IHtcblx0Y29uc3QgdGVtcGxhdGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCd0ZW1wbGF0ZScpO1xuXHR0ZW1wbGF0ZS5pbm5lckhUTUwgPSBodG1sO1xuXHQvLyDliaXnprsgUGFyc29pZCDnmoQgPHNlY3Rpb24+IOWMheijhe+8jOmBv+WFjeegtOWdj+S4i+aWuSBgOnNjb3BlID5gIOagh+mimOafpeaJvlxuXHR1bndyYXBTZWN0aW9ucyh0ZW1wbGF0ZS5jb250ZW50KTtcblxuXHRmb3IgKGNvbnN0IGNvbGxhcHNpYmxlIG9mIHRlbXBsYXRlLmNvbnRlbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJy5tdy1jb2xsYXBzaWJsZScpKSB7XG5cdFx0Y29uc3QgZGV0YWlscyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RldGFpbHMnKTtcblx0XHRkZXRhaWxzLm9wZW4gPSAhY29sbGFwc2libGUuY2xhc3NMaXN0LmNvbnRhaW5zKCdtdy1jb2xsYXBzZWQnKTtcblxuXHRcdGZvciAoY29uc3QgY2xhc3NOYW1lIG9mIGNvbGxhcHNpYmxlLmNsYXNzTGlzdCkge1xuXHRcdFx0aWYgKCFbJ213LWNvbGxhcHNpYmxlJywgJ213LWNvbGxhcHNlZCddLmluY2x1ZGVzKGNsYXNzTmFtZSkpIHtcblx0XHRcdFx0ZGV0YWlscy5jbGFzc0xpc3QuYWRkKGNsYXNzTmFtZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGZvciAoY29uc3QgYXR0cmlidXRlIG9mIGNvbGxhcHNpYmxlLmF0dHJpYnV0ZXMpIHtcblx0XHRcdGlmIChhdHRyaWJ1dGUubmFtZSAhPT0gJ2NsYXNzJykge1xuXHRcdFx0XHRkZXRhaWxzLnNldEF0dHJpYnV0ZShhdHRyaWJ1dGUubmFtZSwgYXR0cmlidXRlLnZhbHVlKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHRjb25zdCBzdW1tYXJ5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3VtbWFyeScpO1xuXHRcdGNvbnN0IGhlYWRpbmcgPSBjb2xsYXBzaWJsZS5xdWVyeVNlbGVjdG9yKFxuXHRcdFx0JzpzY29wZSA+IC5tdy1jb2xsYXBzaWJsZS1oZWFkaW5nLCA6c2NvcGUgPiBoMSwgOnNjb3BlID4gaDIsIDpzY29wZSA+IGgzLCA6c2NvcGUgPiBoNCwgOnNjb3BlID4gaDUsIDpzY29wZSA+IGg2LCA6c2NvcGUgPiBkbCwgOnNjb3BlID4gZHQnXG5cdFx0KTtcblx0XHRpZiAoaGVhZGluZykge1xuXHRcdFx0d2hpbGUgKGhlYWRpbmcuZmlyc3RDaGlsZCkge1xuXHRcdFx0XHRzdW1tYXJ5LmFwcGVuZChoZWFkaW5nLmZpcnN0Q2hpbGQpO1xuXHRcdFx0fVxuXHRcdFx0aGVhZGluZy5yZW1vdmUoKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0c3VtbWFyeS50ZXh0Q29udGVudCA9IGdldE1lc3NhZ2UoJ0V4cGFuZENvbGxhcHNlJyk7XG5cdFx0fVxuXHRcdGRldGFpbHMuYXBwZW5kKHN1bW1hcnksIC4uLmNvbGxhcHNpYmxlLmNoaWxkTm9kZXMpO1xuXHRcdGNvbGxhcHNpYmxlLnJlcGxhY2VXaXRoKGRldGFpbHMpO1xuXHR9XG5cblx0cmV0dXJuIHRlbXBsYXRlLmlubmVySFRNTDtcbn07XG5cbmV4cG9ydCB7Y29udmVydENvbGxhcHNpYmxlc307XG4iLCAiaW1wb3J0IHt0eXBlIGdldFZpZXdlcn0gZnJvbSAnLi92aWV3ZXInO1xuXG5jb25zdCB2aWV3ZXJNYXAgPSBuZXcgTWFwPHN0cmluZywgUmV0dXJuVHlwZTx0eXBlb2YgZ2V0Vmlld2VyPj4oKTtcblxuZXhwb3J0IHt2aWV3ZXJNYXB9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vb3B0aW9ucy5qc29uJztcblxubGV0IHBvcnRsZXRJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuXG5jb25zdCBpbml0R2xvYmFsTWV0aG9kcyA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB0eXBlb2YgZ2xvYmFsTWV0aG9kcyA9PiB7XG5cdGNvbnN0IGdsb2JhbE1ldGhvZHM6IHtcblx0XHRpbml0KCk6IHZvaWQ7XG5cdFx0ZGVJbml0KCk6IHZvaWQ7XG5cdH0gPSB7XG5cdFx0aW5pdCgpIHtcblx0XHRcdC8qIGZha2UgKi9cblx0XHR9LFxuXHRcdGRlSW5pdCgpIHtcblx0XHRcdC8qIGZha2UgKi9cblx0XHR9LFxuXHR9O1xuXG5cdGNvbnN0IHtza2lufSA9IG13LmNvbmZpZy5nZXQoKTtcblxuXHRpZiAoc2tpbiA9PT0gJ3ZlY3RvcicpIHtcblx0XHRwb3J0bGV0SWQgPSAncC1ub3RlVEEnO1xuXG5cdFx0bGV0ICRub3RlVEFUYWI6IEpRdWVyeSB8IHVuZGVmaW5lZDtcblx0XHRnbG9iYWxNZXRob2RzLmluaXQgPSAoKTogdm9pZCA9PiB7XG5cdFx0XHRpZiAoJG5vdGVUQVRhYiB8fCAhcG9ydGxldElkKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGNvbnN0IG5vdGVUQVRhYjogSFRNTEVsZW1lbnQgfCBudWxsID0gbXcudXRpbC5hZGRQb3J0bGV0KHBvcnRsZXRJZCk7XG5cdFx0XHRpZiAoIW5vdGVUQVRhYikge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHQkbm90ZVRBVGFiID0gJChub3RlVEFUYWIpO1xuXHRcdFx0JG5vdGVUQVRhYlxuXHRcdFx0XHQucmVtb3ZlQ2xhc3MoYG13LXBvcnRsZXQtJHtwb3J0bGV0SWR9YClcblx0XHRcdFx0LmFkZENsYXNzKFtgbXctcG9ydGxldC0ke3BvcnRsZXRJZC5yZXBsYWNlKCdwLScsICcnKX1gLCAndmVjdG9yLW1lbnUtdGFicycsICd2ZWN0b3ItbWVudS10YWJzLWxlZ2FjeSddKTtcblx0XHRcdCRib2R5LmZpbmQoJyNwLXZhcmlhbnRzJykuYWZ0ZXIoJG5vdGVUQVRhYik7XG5cdFx0fTtcblx0XHRnbG9iYWxNZXRob2RzLmRlSW5pdCA9ICgpOiB2b2lkID0+IHtcblx0XHRcdGlmICghJG5vdGVUQVRhYikge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHQkbm90ZVRBVGFiLmZpbmQoJ3VsJykuZW1wdHkoKTtcblx0XHRcdGlmIChwb3J0bGV0SWQpIHtcblx0XHRcdFx0bXcudXRpbC5oaWRlUG9ydGxldChwb3J0bGV0SWQpO1xuXHRcdFx0fVxuXHRcdH07XG5cdH0gZWxzZSBpZiAoc2tpbiA9PT0gJ3ZlY3Rvci0yMDIyJykge1xuXHRcdHBvcnRsZXRJZCA9ICdwLWFzc29jaWF0ZWQtcGFnZXMnO1xuXG5cdFx0Z2xvYmFsTWV0aG9kcy5kZUluaXQgPSAoKTogdm9pZCA9PiB7XG5cdFx0XHQkYm9keS5maW5kKGAuJHtPUFRJT05TLnBvcnRsZXRDbGFzc31gKS5yZW1vdmUoKTtcblx0XHR9O1xuXHR9XG5cblx0cmV0dXJuIGdsb2JhbE1ldGhvZHM7XG59O1xuXG5leHBvcnQge3BvcnRsZXRJZCwgaW5pdEdsb2JhbE1ldGhvZHN9O1xuIiwgImltcG9ydCB7Z2V0Vmlld2VyLCByZXNldEFsbFZpZXdlcn0gZnJvbSAnLi9tb2R1bGVzL3ZpZXdlcic7XG5pbXBvcnQge2luaXRHbG9iYWxNZXRob2RzLCBwb3J0bGV0SWR9IGZyb20gJy4vbW9kdWxlcy9pbml0R2xvYmFsTWV0aG9kcyc7XG5pbXBvcnQge2NoZWNrQTExeUNvbmZpcm1LZXl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge2dlbmVyYXRlUG9ydGxldExpbmt9IGZyb20gJy4vbW9kdWxlcy91dGlsL2dlbmVyYXRlUG9ydGxldExpbmsnO1xuXG5tdy5ob29rKCd3aWtpcGFnZS5jb250ZW50JykuYWRkKGZ1bmN0aW9uIG5vdGVUQSgkY29udGVudCk6IHZvaWQge1xuXHRjb25zdCAkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4gPSAkY29udGVudC5wYXJlbnRzKCdib2R5Jyk7XG5cblx0cmVzZXRBbGxWaWV3ZXIoKTtcblxuXHRjb25zdCBnbG9iYWxNZXRob2RzID0gaW5pdEdsb2JhbE1ldGhvZHMoJGJvZHkpO1xuXHRnbG9iYWxNZXRob2RzLmRlSW5pdCgpO1xuXHRnbG9iYWxNZXRob2RzLmluaXQoKTtcblxuXHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgJGJvZHkuZmluZCgnLm13LWluZGljYXRvcltpZF49bXctaW5kaWNhdG9yLW5vdGVUQS1dJykpIHtcblx0XHRjb25zdCBoYXNoOiBzdHJpbmcgPSBlbGVtZW50LmlkLnJlcGxhY2UoL15tdy1pbmRpY2F0b3Itbm90ZVRBLS8sICcnKTtcblxuXHRcdGxldCAkZWxlbWVudDogSlF1ZXJ5ID0gJChlbGVtZW50KTtcblx0XHRpZiAocG9ydGxldElkKSB7XG5cdFx0XHQkZWxlbWVudC5oaWRlKCk7XG5cblx0XHRcdGNvbnN0ICRwb3J0bGV0TGluazogSlF1ZXJ5IHwgdW5kZWZpbmVkID0gZ2VuZXJhdGVQb3J0bGV0TGluayhoYXNoKTtcblx0XHRcdGlmICghJHBvcnRsZXRMaW5rKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHQkZWxlbWVudCA9ICRwb3J0bGV0TGluaztcblx0XHR9XG5cblx0XHRjb25zdCBvcGVuZXJMaXN0ZW5lciA9IChldmVudDogSlF1ZXJ5LkNsaWNrRXZlbnQgfCBKUXVlcnkuS2V5RG93bkV2ZW50KTogdm9pZCA9PiB7XG5cdFx0XHRpZiAoIWNoZWNrQTExeUNvbmZpcm1LZXkoZXZlbnQpKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblxuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdGdldFZpZXdlcigkYm9keSwgaGFzaCkub3BlbigpO1xuXHRcdH07XG5cdFx0JGVsZW1lbnQub24oJ2NsaWNrJywgb3BlbmVyTGlzdGVuZXIpO1xuXHRcdCRlbGVtZW50Lm9uKCdrZXlkb3duJywgb3BlbmVyTGlzdGVuZXIpO1xuXHR9XG59KTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge3BvcnRsZXRJZH0gZnJvbSAnLi4vaW5pdEdsb2JhbE1ldGhvZHMnO1xuXG5jb25zdCBnZW5lcmF0ZVBvcnRsZXRMaW5rID0gKGhhc2g6IHN0cmluZyk6IEpRdWVyeSB8IHVuZGVmaW5lZCA9PiB7XG5cdGlmICghcG9ydGxldElkKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgcG9ydGxldExpbms6IEhUTUxMSUVsZW1lbnQgfCBudWxsID0gbXcudXRpbC5hZGRQb3J0bGV0TGluayhwb3J0bGV0SWQsICcjJywgJ+axiS/mvKInLCBgY2Etbm90ZVRBLSR7aGFzaH1gKTtcblx0aWYgKCFwb3J0bGV0TGluaykge1xuXHRcdHJldHVybjtcblx0fVxuXHRwb3J0bGV0TGluay5jbGFzc0xpc3QuYWRkKCdjYS1ub3RlVEEnKTtcblxuXHQvLyBUaGUgZm9sbG93aW5nIGNsYXNzZXMgYXJlIHVzZWQgaGVyZTpcblx0Ly8gKiBzZWUgY29uc3RhbnQudHNcblx0Ly8gKiBmb3IgbW9yZSBpbmZvcm1hdGlvblxuXHRjb25zdCAkcG9ydGxldExpbms6IEpRdWVyeSA9ICQocG9ydGxldExpbmspLmFkZENsYXNzKE9QVElPTlMucG9ydGxldENsYXNzKTtcblx0Y29uc3QgbGluayA9ICRwb3J0bGV0TGluay5maW5kKCdhJykuZW1wdHkoKVswXTtcblx0aWYgKCFsaW5rKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGNvbnN0IGxhYmVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdGNvbnN0IGxhYmVsczogW3N0cmluZywgc3RyaW5nXVtdID0gW1xuXHRcdFsnaGFucycsICfmsYknXSxcblx0XHRbJ2hhbnQnLCAn5ryiJ10sXG5cdF07XG5cdGZvciAoY29uc3QgW3ZhcmlhbnQsIHRleHRdIG9mIGxhYmVscykge1xuXHRcdGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG5cdFx0c3Bhbi5jbGFzc0xpc3QuYWRkKGAke09QVElPTlMucG9ydGxldENsYXNzfV9fbGFiZWxgLCBgJHtPUFRJT05TLnBvcnRsZXRDbGFzc31fX2xhYmVsLSR7dmFyaWFudH1gKTtcblx0XHRzcGFuLnRleHRDb250ZW50ID0gdGV4dDtcblx0XHRsYWJlbC5hcHBlbmQoc3Bhbik7XG5cdH1cblx0bGluay5hcHBlbmQobGFiZWwpO1xuXG5cdHJldHVybiAkcG9ydGxldExpbms7XG59O1xuXG5leHBvcnQge2dlbmVyYXRlUG9ydGxldExpbmt9O1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBTUEsb0JBQU4sTUFBTUEsMkJBQTBCQyxNQUFNO0VBRzlCQyxZQUFZQyxRQUFrQjtBQUNwQyxVQUFBLG9CQUFBQyxPQUEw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QU14RyxRQUFpQ3dHLFNBQVNDLFFBQVEsTUFBTTtBQUU5RGhDLGlCQUFlO0FBRWYsUUFBTU0sZ0JBQWdCRCxrQkFBa0I5RSxLQUFLO0FBQzdDK0UsZ0JBQWNFLE9BQU87QUFDckJGLGdCQUFjQyxLQUFLO0FBQUEsTUFBQTBCLGFBQUF0SiwyQkFFRzRDLE1BQU1NLEtBQUsseUNBQXlDLENBQUEsR0FBQXFHO0FBQUEsTUFBQTtBQUExRSxTQUFBRCxXQUFBbkosRUFBQSxHQUFBLEVBQUFvSixTQUFBRCxXQUFBbEosRUFBQSxHQUFBQyxRQUE2RTtBQUFBLFlBQWxFOEUsVUFBQW9FLE9BQUE1SjtBQUNWLFlBQU1rRCxPQUFlc0MsUUFBUXFFLEdBQUdwRixRQUFRLHlCQUF5QixFQUFFO0FBRW5FLFVBQUlnQixXQUFtQnpLLEVBQUV3SyxPQUFPO0FBQ2hDLFVBQUlzQyxXQUFXO0FBQ2RyQyxpQkFBU3FFLEtBQUs7QUFFZCxjQUFNYixlQUFtQ0gsb0JBQW9CNUYsSUFBSTtBQUNqRSxZQUFJLENBQUMrRixjQUFjO0FBQ2xCO1FBQ0Q7QUFFQXhELG1CQUFXd0Q7TUFDWjtBQUVBLFlBQU1jLGlCQUFrQkMsV0FBeUQ7QUFDaEYsWUFBSSxFQUFBLEdBQUNuQixtQkFBQW9CLHFCQUFvQkQsS0FBSyxHQUFHO0FBQ2hDO1FBQ0Q7QUFFQUEsY0FBTUUsZUFBZTtBQUNyQmxILGtCQUFVQyxPQUFPQyxJQUFJLEVBQUUvRSxLQUFLO01BQzdCO0FBQ0FzSCxlQUFTMEUsR0FBRyxTQUFTSixjQUFjO0FBQ25DdEUsZUFBUzBFLEdBQUcsV0FBV0osY0FBYztJQUN0QztFQUFBLFNBQUFqSixLQUFBO0FBQUE2SSxlQUFBNUksRUFBQUQsR0FBQTtFQUFBLFVBQUE7QUFBQTZJLGVBQUEzSSxFQUFBO0VBQUE7QUFDRCxDQUFDOyIsCiAgIm5hbWVzIjogWyJBcGlSZXRyeUZhaWxFcnJvciIsICJFcnJvciIsICJjb25zdHJ1Y3RvciIsICJlcnJvcnMiLCAiY29uY2F0IiwgImxlbmd0aCIsICJfZGVmaW5lUHJvcGVydHkiLCAibmFtZSIsICJwb3J0bGV0Q2xhc3MiLCAidmVyc2lvbiIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJyZXF1aXJlIiwgImFwaSIsICJpbml0TXdBcGkiLCAicGFyc2VXaXRoUmV0cnkiLCAiYXJncyIsICJjb3VudCIsICJwcmV2aW91c0Vycm9ycyIsICIkIiwgIkRlZmVycmVkIiwgInJlamVjdCIsICJkZWZlcnJlZCIsICJwYXJzZSIsICJ0aGVuIiwgInJlc3BvbnNlIiwgInJlc29sdmUiLCAiY2F0Y2giLCAiZXJyb3IiLCAiY29uc29sZSIsICJzdGFjayIsICJTdHJpbmciLCAibmV3UmVzcG9uc2UiLCAibmV3RXJyb3IiLCAicGFyc2VXaWtpdGV4dCIsICJpbXBvcnRfdnVlMyIsICJpbXBvcnRfY29kZXgiLCAiaW1wb3J0X2V4dF9nYWRnZXQyIiwgImdldEkxOG5NZXNzYWdlcyIsICJsb2NhbGl6ZSIsICJlbiIsICJMb2FkaW5nIiwgIlRpdGxlIiwgIkNsb3NlIiwgIlJldHJ5IiwgIkV4cGFuZENvbGxhcHNlIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJwcm9wcyIsICJfX3Byb3BzIiwgImVtaXQiLCAiX19lbWl0IiwgImNsb3NlIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAiX2hvaXN0ZWRfMiIsICJjbGFzcyIsICJfaG9pc3RlZF8zIiwgIl9ob2lzdGVkXzQiLCAiX2hvaXN0ZWRfNSIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAib3BlbiIsICJzdGF0ZSIsICJ0aXRsZSIsICJsYWJlbCIsICJyZXRyeWFibGUiLCAiYWN0aW9uVHlwZSIsICIkZXZlbnQiLCAib25EZWZhdWx0IiwgIm9uUHJpbWFyeSIsICJvblJldHJ5IiwgImRlZmF1bHQiLCAid2l0aEN0eCIsICJsb2FkaW5nIiwgImNyZWF0ZUVsZW1lbnRCbG9jayIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiZXJyb3JNZXNzYWdlIiwgImNyZWF0ZUVsZW1lbnRWTm9kZSIsICJGcmFnbWVudCIsICJyZW5kZXJMaXN0IiwgImluZGV4IiwgImNyZWF0ZUNvbW1lbnRWTm9kZSIsICJpbm5lckhUTUwiLCAib3V0cHV0IiwgIl8iLCAiVmlld2VyRGlhbG9nX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJWaWV3ZXJEaWFsb2dfZGVmYXVsdDIiLCAiYXNzZXJ0IiwgInZhbHVlIiwgInZhbHVlTmFtZSIsICJ1bndyYXBTZWN0aW9ucyIsICJyb290IiwgIl9pdGVyYXRvciIsICJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsICJxdWVyeVNlbGVjdG9yQWxsIiwgIl9zdGVwIiwgInMiLCAibiIsICJkb25lIiwgInNlY3Rpb24iLCAicmVwbGFjZVdpdGgiLCAiY2hpbGROb2RlcyIsICJlcnIiLCAiZSIsICJmIiwgImNvbnZlcnRDb2xsYXBzaWJsZXMiLCAiaHRtbCIsICJ0ZW1wbGF0ZSIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgImNvbnRlbnQiLCAiX2l0ZXJhdG9yMiIsICJfc3RlcDIiLCAiY29sbGFwc2libGUiLCAiZGV0YWlscyIsICJjbGFzc0xpc3QiLCAiY29udGFpbnMiLCAiX2l0ZXJhdG9yMyIsICJfc3RlcDMiLCAiY2xhc3NOYW1lIiwgImluY2x1ZGVzIiwgImFkZCIsICJfaXRlcmF0b3I0IiwgImF0dHJpYnV0ZXMiLCAiX3N0ZXA0IiwgImF0dHJpYnV0ZSIsICJzZXRBdHRyaWJ1dGUiLCAic3VtbWFyeSIsICJoZWFkaW5nIiwgInF1ZXJ5U2VsZWN0b3IiLCAiZmlyc3RDaGlsZCIsICJhcHBlbmQiLCAicmVtb3ZlIiwgInRleHRDb250ZW50IiwgInZpZXdlck1hcCIsICJNYXAiLCAiZ2V0Vmlld2VyIiwgIiRib2R5IiwgImhhc2giLCAiaGFzIiwgInN0b3JlZFZpZXdlciIsICJnZXQiLCAiJHRhcmdldEVsZW1lbnQiLCAiZmluZCIsICJ3Z1BhZ2VOYW1lIiwgIndnVXNlclZhcmlhbnQiLCAibXciLCAiY29uZmlnIiwgIk5vdGVUQVZpZXdlciIsICJyZWFjdGl2ZSIsICJkYXRhSXNMb2FkZWQiLCAiYXBwIiwgImNyZWF0ZUFwcCIsICJkb0V4ZWN1dGVXcmFwIiwgIm1vdW50IiwgImRlc3Ryb3kiLCAidW5tb3VudCIsICJnZXROb3RlVEFQYXJzZVRleHQiLCAibm90ZVRBUGFyc2VUZXh0IiwgIiRub3RlVEF0aXRsZSIsICJhY3R1YWxUaXRsZSIsICJyZXBsYWNlIiwgIndpa2l0ZXh0IiwgInRpdGxlRGVmZXJyZWQiLCAidGl0bGVDb252IiwgImF0dHIiLCAidGl0bGVEZXNjIiwgInZhcmlhbnQiLCAicmVzdWx0SHRtbCIsICIkbXVsdGlUaXRsZSIsICJwYXJzZUhUTUwiLCAidGV4dFZhcmlhbnQiLCAidmFyaWFudFRleHQiLCAiX2l0ZXJhdG9yNSIsICJjaGlsZHJlbiIsICJfc3RlcDUiLCAiZWxlbWVudCIsICIkZWxlbWVudCIsICJ0ZXh0IiwgInRyaW0iLCAidGV4dFZhcmlhbnRBcnJheSIsICJ0aXRsZUNvbnZlcnRlZCIsICJtdWx0aVRpdGxlIiwgIl9pIiwgIl9PYmplY3QkdmFsdWVzIiwgIk9iamVjdCIsICJ2YWx1ZXMiLCAidmFyaWFudHMiLCAiX2l0ZXJhdG9yNiIsICJfc3RlcDYiLCAidmFyaWFudHNOYW1lIiwgIm1hcCIsICJqb2luIiwgInN1Ykl0ZW1TZXBhcmF0b3IiLCAiJG5vdGVUQWdyb3VwcyIsICJfaXRlcmF0b3I3IiwgIl9zdGVwNyIsICIkbm90ZVRBbG9jYWwiLCAiJG5vdGVUQWxvY2FscyIsICJfaXRlcmF0b3I4IiwgIl9zdGVwOCIsICJsb2NhbERlc2MiLCAibG9jYWxDb252IiwgImRvRXhlY3V0ZSIsICJwYXJzZWRIdG1sIiwgInRvU3RyaW5nIiwgImFsd2F5cyIsICJleGVjdXRlUHJvbWlzZSIsICJ2aWV3ZXIiLCAic2V0IiwgInJlc2V0QWxsVmlld2VyIiwgIl9pdGVyYXRvcjkiLCAiX3N0ZXA5IiwgImNsZWFyIiwgInBvcnRsZXRJZCIsICJpbml0R2xvYmFsTWV0aG9kcyIsICJnbG9iYWxNZXRob2RzIiwgImluaXQiLCAiZGVJbml0IiwgInNraW4iLCAiJG5vdGVUQVRhYiIsICJub3RlVEFUYWIiLCAidXRpbCIsICJhZGRQb3J0bGV0IiwgInJlbW92ZUNsYXNzIiwgImFkZENsYXNzIiwgImFmdGVyIiwgImVtcHR5IiwgImhpZGVQb3J0bGV0IiwgImltcG9ydF9leHRfZ2FkZ2V0MyIsICJnZW5lcmF0ZVBvcnRsZXRMaW5rIiwgInBvcnRsZXRMaW5rIiwgImFkZFBvcnRsZXRMaW5rIiwgIiRwb3J0bGV0TGluayIsICJsaW5rIiwgImxhYmVscyIsICJfaTIiLCAiX2xhYmVscyIsICJzcGFuIiwgImhvb2siLCAibm90ZVRBIiwgIiRjb250ZW50IiwgInBhcmVudHMiLCAiX2l0ZXJhdG9yMCIsICJfc3RlcDAiLCAiaWQiLCAiaGlkZSIsICJvcGVuZXJMaXN0ZW5lciIsICJldmVudCIsICJjaGVja0ExMXlDb25maXJtS2V5IiwgInByZXZlbnREZWZhdWx0IiwgIm9uIl0KfQo=
