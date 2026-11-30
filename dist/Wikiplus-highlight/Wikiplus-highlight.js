/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|title=Wikiplus-highlight|license=GPL-3.0-or-later}}'
 *
 * Wikiplus-highlight
 *
 * @base {@link https://github.com/bhsd-harry/Wikiplus-highlight/}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/Wikiplus-highlight}
 * @author Bhsd <https://github.com/bhsd-harry>, 机智的小鱼君 <https://github.com/Dragon-Fish>
 * @license GPL-3.0-or-later {@link https://furrywiki.org.cn/wiki/H:GPL-3.0}
 */

/**
 * Copyright (C) Bhsd <https://github.com/bhsd-harry>, 机智的小鱼君 <https://github.com/Dragon-Fish>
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

// dist/Wikiplus-highlight/Wikiplus-highlight.js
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
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
//! src/Wikiplus-highlight/modules/style.less
var init_style = __esm({
  "src/Wikiplus-highlight/modules/style.less"() {
  }
});
var CDN;
var getObject;
var init_dist = __esm({
  "node_modules/.pnpm/@bhsd+browser@0.0.1/node_modules/@bhsd/browser/dist/index.js"() {
    CDN = "https://testingcf.jsdelivr.net";
    getObject = (key) => JSON.parse(String(localStorage.getItem(key)));
  }
});
var import_vue;
var import_codex;
var ContentModelConfirm_default;
var init_ContentModelConfirm = __esm({
  "sfc-script:E:\\ghRepo\\FurryWiki\\FurryWikiGadgets\\src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue?type=script"() {
    import_vue = require("vue");
    import_codex = require("@wikimedia/codex");
    ContentModelConfirm_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
      __name: "ContentModelConfirm",
      props: {
        open: {
          type: Boolean,
          required: true
        },
        message: {
          type: String,
          required: true
        },
        acceptLabel: {
          type: String,
          required: true
        },
        rejectLabel: {
          type: String,
          required: true
        },
        onConfirm: {
          type: Function,
          required: true
        },
        onCancel: {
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
        const confirm = () => {
          close();
          props.onConfirm();
        };
        const cancel = () => {
          close();
          props.onCancel();
        };
        const handleOpenChange = (open) => {
          emit("update:open", open);
          if (!open) {
            props.onCancel();
          }
        };
        const __returned__ = {
          props,
          emit,
          close,
          confirm,
          cancel,
          handleOpenChange,
          get CdxDialog() {
            return import_codex.CdxDialog;
          }
        };
        Object.defineProperty(__returned__, "__isScriptSetup", {
          enumerable: false,
          value: true
        });
        return __returned__;
      }
    });
  }
});
var init_ContentModelConfirm2 = __esm({
  "sfc-style:E:\\ghRepo\\FurryWiki\\FurryWikiGadgets\\src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue?type=style&index=0"() {
  }
});
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: $props.open,
    title: $props.message,
    "primary-action": {
      label: $props.acceptLabel,
      actionType: "progressive"
    },
    "default-action": {
      label: $props.rejectLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onPrimary: $setup.confirm,
    onDefault: $setup.cancel
  }, null, 8, ["open", "title", "primary-action", "default-action"]);
}
var import_vue2;
var init_ContentModelConfirm3 = __esm({
  "sfc-template:E:\\ghRepo\\FurryWiki\\FurryWikiGadgets\\src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue?type=template"() {
    import_vue2 = require("vue");
  }
});
//! src/Wikiplus-highlight/modules/ContentModelConfirm.vue
var ContentModelConfirm_default2;
var init_ContentModelConfirm4 = __esm({
  "src/Wikiplus-highlight/modules/ContentModelConfirm.vue"() {
    init_ContentModelConfirm();
    init_ContentModelConfirm2();
    init_ContentModelConfirm3();
    ContentModelConfirm_default.render = render;
    ContentModelConfirm_default.__file = "src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue";
    ContentModelConfirm_default.__scopeId = "data-v-bd0d3f9f";
    ContentModelConfirm_default2 = ContentModelConfirm_default;
  }
});
//! src/Wikiplus-highlight/modules/contentModelConfirm.ts
var import_vue3;
var contentModelConfirm;
var init_contentModelConfirm = __esm({
  "src/Wikiplus-highlight/modules/contentModelConfirm.ts"() {
    "use strict";
    import_vue3 = require("vue");
    init_ContentModelConfirm4();
    contentModelConfirm = (message, acceptLabel, rejectLabel) => new Promise((resolve) => {
      const root = document.createElement("div");
      document.body.append(root);
      let settled = false;
      const settle = (value) => {
        if (settled) {
          return;
        }
        settled = true;
        app.unmount();
        root.remove();
        resolve(value);
      };
      const app = (0, import_vue3.createApp)(ContentModelConfirm_default2, {
        open: true,
        message,
        acceptLabel,
        rejectLabel,
        onConfirm: () => {
          settle(true);
        },
        onCancel: () => {
          settle(false);
        }
      });
      app.mount(root);
    });
  }
});
//! src/Wikiplus-highlight/modules/core.ts
var page;
var ns;
var contentmodel;
var CONTENTMODELS;
var EXTS;
var NAMESPACES;
var getPageMode;
var submit;
var submitMinor;
var escapeEdit;
var renderEditor;
var init_core = __esm({
  "src/Wikiplus-highlight/modules/core.ts"() {
    "use strict";
    init_contentModelConfirm();
    init_dist();
    ({
      wgPageName: page,
      wgNamespaceNumber: ns,
      wgPageContentModel: contentmodel
    } = mw.config.get());
    CONTENTMODELS = {
      wikitext: "mediawiki"
    };
    EXTS = {
      css: "css",
      js: "javascript",
      json: "json"
    };
    NAMESPACES = {
      828: "lua",
      274: "html"
    };
    getPageMode = /* @__PURE__ */ (function() {
      var _ref = _asyncToGenerator(function* (value) {
        let WikiplusPages;
        if (typeof _WikiplusPages === "object") {
          WikiplusPages = _WikiplusPages;
        } else if (typeof Pages === "object") {
          WikiplusPages = Pages;
        }
        if (WikiplusPages) {
          const pages = Object.values(WikiplusPages).filter(({
            sectionCache
          }) => {
            return Object.values(sectionCache).includes(value);
          });
          if (pages.some(({
            title
          }) => {
            return !title.endsWith("/doc");
          })) {
            yield mw.loader.using("mediawiki.Title");
          }
          const modes = new Set(pages.map(({
            title
          }) => {
            var _EXTS, _t$getExtension$toLow, _t$getExtension;
            if (title.endsWith("/doc")) {
              return "template";
            }
            const t = new mw.Title(title), namespace = t.getNamespaceId();
            if (namespace % 2) {
              return "mediawiki";
            }
            const mode = (_EXTS = EXTS[(_t$getExtension$toLow = (_t$getExtension = t.getExtension()) === null || _t$getExtension === void 0 ? void 0 : _t$getExtension.toLowerCase()) !== null && _t$getExtension$toLow !== void 0 ? _t$getExtension$toLow : ""]) !== null && _EXTS !== void 0 ? _EXTS : NAMESPACES[namespace];
            switch (mode) {
              case "javascript":
                return namespace === 8 || namespace === 2300 ? "gadget" : mode;
              case "css":
                return namespace === 2 || namespace === 8 || namespace === 2300 ? mode : "sanitized-css";
              case void 0:
                return namespace === 10 || namespace === 2 ? "template" : "mediawiki";
              default:
                return mode;
            }
          }));
          if (modes.size === 1) {
            const [mode] = modes, title = pages.length === 1 ? pages[0].title : void 0;
            if (mode === "gadget") {
              return ["javascript", 8];
            }
            return mode === "template" ? ["mediawiki", 10, title] : [mode, void 0, title];
          } else if (modes.size === 2) {
            if (modes.has("javascript") && modes.has("gadget")) {
              return ["javascript"];
            } else if (modes.has("mediawiki") && modes.has("template")) {
              return ["mediawiki"];
            }
          }
        }
        if (ns !== 274 && contentmodel !== "Scribunto" || page.endsWith("/doc")) {
          var _CONTENTMODELS$conten;
          return [(_CONTENTMODELS$conten = CONTENTMODELS[contentmodel]) !== null && _CONTENTMODELS$conten !== void 0 ? _CONTENTMODELS$conten : contentmodel, contentmodel === "javascript" ? ns : void 0];
        }
        if (yield contentModelConfirm(mw.message("cm-mw-contentmodel").parse(), "Wikitext", ns === 274 ? "Widget" : "Lua")) {
          return ["mediawiki"];
        }
        return [ns === 274 ? "html" : "lua"];
      });
      return function getPageMode2(_x) {
        return _ref.apply(this, arguments);
      };
    })();
    submit = /** 提交编辑 */
    () => {
      document.querySelector("#Wikiplus-Quickedit-Submit").dispatchEvent(new PointerEvent("click"));
      return true;
    };
    submitMinor = /** 提交小编辑 */
    () => {
      document.querySelector("#Wikiplus-Quickedit-MinorEdit").checked = true;
      return submit();
    };
    escapeEdit = /** 按下Esc键退出编辑 */
    () => {
      const settings = getObject("Wikiplus_Settings"), escToExitQuickEdit = settings && (settings["esc_to_exit_quickedit"] || settings["escToExitQuickEdit"]);
      if (escToExitQuickEdit === true || escToExitQuickEdit === "true") {
        document.querySelector("#Wikiplus-Quickedit-Back").dispatchEvent(new PointerEvent("click"));
        return true;
      }
      return false;
    };
    renderEditor = /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(function* (target, setting) {
        var _cm$view$dom, _cm$view;
        const cm = yield CodeMirror6.fromTextArea(target, ...setting ? ["json"] : yield getPageMode(target.value));
        ((_cm$view$dom = (_cm$view = cm.view) === null || _cm$view === void 0 ? void 0 : _cm$view.dom) !== null && _cm$view$dom !== void 0 ? _cm$view$dom : cm.editor.getDomNode()).id = "Wikiplus-CodeMirror";
        if (!setting) {
          if (cm.editor) {
            cm.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, submit);
            cm.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyS, submitMinor);
            cm.editor.addCommand(monaco.KeyCode.Escape, escapeEdit);
          } else {
            cm.extraKeys([{
              key: "Mod-S",
              run: submit
            }, {
              key: "Shift-Mod-S",
              run: submitMinor
            }, {
              key: "Esc",
              run: escapeEdit
            }]);
          }
        }
        const jump = document.querySelector("#Wikiplus-Quickedit-Jump > a");
        if (jump) {
          jump.href = "#Wikiplus-CodeMirror";
        }
      });
      return function renderEditor2(_x2, _x3) {
        return _ref2.apply(this, arguments);
      };
    })();
  }
});
//! src/Wikiplus-highlight/modules/main.ts
var main_exports = {};
var init_main = __esm({
  "src/Wikiplus-highlight/modules/main.ts"() {
    "use strict";
    init_style();
    init_dist();
    init_core();
    /**!
     * @name Wikiplus-highlight Wikiplus编辑器的CodeMirror语法高亮扩展
     * @author Bhsd <https://github.com/bhsd-harry>
     * @license GPL-3.0
     */
    _asyncToGenerator(function* () {
      if (!mw.config.get("wgIsArticle") || mw.config.get("wgAction") !== "view") {
        return;
      }
      const {
        libs
      } = mediaWiki, {
        wphl
      } = libs;
      if (!(wphl !== null && wphl !== void 0 && wphl.version)) {
        var _libs$wphl$cmVersion;
        const version = "3.3.1";
        libs.wphl = {
          version,
          ...wphl
        };
        const MW_CDN = "npm/@bhsd/codemirror-mediawiki@".concat((_libs$wphl$cmVersion = libs.wphl.cmVersion) !== null && _libs$wphl$cmVersion !== void 0 ? _libs$wphl$cmVersion : "latest", "/dist/wiki.min.js");
        if (typeof CodeMirror6 !== "function") {
          yield $.ajax("".concat((wphl === null || wphl === void 0 ? void 0 : wphl.CDN) || CDN, "/").concat(MW_CDN), {
            dataType: "script",
            cache: true
          });
        }
        Object.assign(CodeMirror6, {
          CDN: wphl === null || wphl === void 0 ? void 0 : wphl.CDN,
          monacoVersion: wphl === null || wphl === void 0 ? void 0 : wphl.monacoVersion
        });
        const observer = new MutationObserver((records) => {
          var _CodeMirror6$instance;
          const selector = "#Wikiplus-Quickedit, #Wikiplus-Setting-Input", [added] = $(records.flatMap(({
            addedNodes
          }) => {
            return [...addedNodes];
          })).find(selector);
          if (added) {
            void renderEditor(added, added.id === "Wikiplus-Setting-Input");
          }
          const [removed] = $(records.flatMap(({
            removedNodes
          }) => {
            return [...removedNodes];
          })).find(selector), cm = (_CodeMirror6$instance = CodeMirror6.instances) === null || _CodeMirror6$instance === void 0 ? void 0 : _CodeMirror6$instance.get(removed);
          if (typeof (cm === null || cm === void 0 ? void 0 : cm.destroy) === "function") {
            cm.destroy();
          }
        });
        observer.observe(document.body, {
          childList: true
        });
      }
    })();
  }
});
//! src/Wikiplus-highlight/Wikiplus-highlight.ts
var import_ext_gadget = require("ext.gadget.Util");
(function WikiplusHighlight() {
  const {
    wgAction,
    wgIsArticle
  } = mw.config.get();
  if (wgAction !== "view" || !wgIsArticle) {
    return;
  }
  if ("ontouchstart" in document) {
    return;
  }
  const loader = /* @__PURE__ */ (function() {
    var _ref4 = _asyncToGenerator(function* () {
      yield (0, import_ext_gadget.checkDependencies)("Wikiplus");
      const {
        "visualeditor-enable": isVeEnable
      } = mw.user.options.get();
      if (isVeEnable) {
        yield mw.loader.using("ext.visualEditor.core");
      }
      yield Promise.resolve().then(() => (init_main(), main_exports));
    });
    return function loader2() {
      return _ref4.apply(this, arguments);
    };
  })();
  void loader();
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9tb2R1bGVzL3N0eWxlLmxlc3MiLCAibm9kZV9tb2R1bGVzLy5wbnBtL0BiaHNkK2Jyb3dzZXJAMC4wLjEvbm9kZV9tb2R1bGVzL0BiaHNkL2Jyb3dzZXIvZGlzdC9pbmRleC5qcyIsICJkaXN0L1dpa2lwbHVzLWhpZ2hsaWdodC9zcmMvV2lraXBsdXMtaGlnaGxpZ2h0L21vZHVsZXMvQ29udGVudE1vZGVsQ29uZmlybS52dWUiLCAic2ZjLXN0eWxlOkU6XFxnaFJlcG9cXEZ1cnJ5V2lraVxcRnVycnlXaWtpR2FkZ2V0c1xcc3JjXFxXaWtpcGx1cy1oaWdobGlnaHRcXG1vZHVsZXNcXENvbnRlbnRNb2RlbENvbmZpcm0udnVlP3R5cGU9c3R5bGUmaW5kZXg9MCIsICJzZmMtdGVtcGxhdGU6RTpcXGdoUmVwb1xcRnVycnlXaWtpXFxGdXJyeVdpa2lHYWRnZXRzXFxzcmNcXFdpa2lwbHVzLWhpZ2hsaWdodFxcbW9kdWxlc1xcQ29udGVudE1vZGVsQ29uZmlybS52dWU/dHlwZT10ZW1wbGF0ZSIsICJzcmMvV2lraXBsdXMtaGlnaGxpZ2h0L21vZHVsZXMvQ29udGVudE1vZGVsQ29uZmlybS52dWUiLCAic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9tb2R1bGVzL2NvbnRlbnRNb2RlbENvbmZpcm0udHMiLCAic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9tb2R1bGVzL2NvcmUudHMiLCAic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9tb2R1bGVzL21haW4udHMiLCAic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9XaWtpcGx1cy1oaWdobGlnaHQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIiNXaWtpcGx1cy1Db2RlTWlycm9yIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2M4Y2NkMTtcbiAgY2xlYXI6IGJvdGg7XG59XG5kaXYuV2lraXBsdXMtSW50ZXJCb3gge1xuICB6LWluZGV4OiAxMDA7XG59XG4uY2xpZW50LWRhcmttb2RlICNXaWtpcGx1cy1Db2RlTWlycm9yLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3Ige1xuICBib3JkZXItY29sb3I6ICNhMmE5YjE7XG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYm9yZGVyLWNvbG9yLWJhc2UsICNhMmE5YjEpO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjAyMTIyO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yLWJhc2UsICMyMDIxMjIpO1xufVxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tZWRpdG9yLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWVkaXRvcixcbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLXNjcm9sbGVyLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLXNjcm9sbGVyLFxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tZ3V0dGVycyxcbmh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW5pZ2h0ICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1ndXR0ZXJzLFxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tcGFuZWxzLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLXBhbmVscyB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMyMDIxMjI7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJhY2tncm91bmQtY29sb3ItYmFzZSwgIzIwMjEyMik7XG59XG4uY2xpZW50LWRhcmttb2RlICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1ndXR0ZXJzLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWd1dHRlcnMsXG4uY2xpZW50LWRhcmttb2RlICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1wYW5lbHMsXG5odG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1uaWdodCAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tcGFuZWxzIHtcbiAgYm9yZGVyLWNvbG9yOiAjYTJhOWIxO1xuICBib3JkZXItY29sb3I6IHZhcigtLWJvcmRlci1jb2xvci1iYXNlLCAjYTJhOWIxKTtcbn1cbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWd1dHRlcnMsXG5odG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1uaWdodCAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tZ3V0dGVycyB7XG4gIGNvbG9yOiAjYTJhOWIxO1xuICBjb2xvcjogdmFyKC0tY29sb3Itc3VidGxlLCAjYTJhOWIxKTtcbn1cbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWFjdGl2ZUxpbmUsXG5odG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1uaWdodCAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tYWN0aXZlTGluZSxcbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWFjdGl2ZUxpbmVHdXR0ZXIsXG5odG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1uaWdodCAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tYWN0aXZlTGluZUd1dHRlciB7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJhY2tncm91bmQtY29sb3ItaW50ZXJhY3RpdmUtc3VidGxlLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpKTtcbn1cbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWN1cnNvcixcbmh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW5pZ2h0ICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1jdXJzb3IsXG4uY2xpZW50LWRhcmttb2RlICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1kcm9wQ3Vyc29yLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWRyb3BDdXJzb3Ige1xuICBib3JkZXItbGVmdC1jb2xvcjogI2VhZWNmMDtcbiAgYm9yZGVyLWxlZnQtY29sb3I6IHZhcigtLWNvbG9yLWJhc2UsICNlYWVjZjApO1xufVxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAubW9uYWNvLWNvbnRhaW5lcixcbmh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW5pZ2h0ICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tY29udGFpbmVyLFxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAubW9uYWNvLWVkaXRvcixcbmh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW5pZ2h0ICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yLFxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAubW9uYWNvLWVkaXRvci1iYWNrZ3JvdW5kLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3ItYmFja2dyb3VuZCxcbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IgLm1hcmdpbixcbmh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW5pZ2h0ICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yIC5tYXJnaW4ge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjAyMTIyICFpbXBvcnRhbnQ7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJhY2tncm91bmQtY29sb3ItYmFzZSwgIzIwMjEyMikgIWltcG9ydGFudDtcbn1cbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IgLmxpbmUtbnVtYmVycyxcbmh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW5pZ2h0ICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yIC5saW5lLW51bWJlcnMge1xuICBjb2xvcjogI2EyYTliMSAhaW1wb3J0YW50O1xuICBjb2xvcjogdmFyKC0tY29sb3Itc3VidGxlLCAjYTJhOWIxKSAhaW1wb3J0YW50O1xufVxuLmNsaWVudC1kYXJrbW9kZSAjV2lraXBsdXMtQ29kZU1pcnJvciAubW9uYWNvLWVkaXRvciAuY3VycmVudC1saW5lLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IgLmN1cnJlbnQtbGluZSxcbi5jbGllbnQtZGFya21vZGUgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IgLm1hcmdpbi12aWV3LW92ZXJsYXlzIC5jdXJyZW50LWxpbmUtbWFyZ2luLFxuaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtbmlnaHQgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IgLm1hcmdpbi12aWV3LW92ZXJsYXlzIC5jdXJyZW50LWxpbmUtbWFyZ2luIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSAhaW1wb3J0YW50O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yLWludGVyYWN0aXZlLXN1YnRsZSwgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSkgIWltcG9ydGFudDtcbiAgYm9yZGVyLWNvbG9yOiAjYTJhOWIxICFpbXBvcnRhbnQ7XG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYm9yZGVyLWNvbG9yLWJhc2UsICNhMmE5YjEpICFpbXBvcnRhbnQ7XG59XG5AbWVkaWEgc2NyZWVuIGFuZCAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHtcbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3Ige1xuICAgIGJvcmRlci1jb2xvcjogI2EyYTliMTtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWJvcmRlci1jb2xvci1iYXNlLCAjYTJhOWIxKTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjAyMTIyO1xuICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJhY2tncm91bmQtY29sb3ItYmFzZSwgIzIwMjEyMik7XG4gIH1cbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWVkaXRvcixcbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLXNjcm9sbGVyLFxuICBodG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1vcyAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tZ3V0dGVycyxcbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLXBhbmVscyB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzIwMjEyMjtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yLWJhc2UsICMyMDIxMjIpO1xuICB9XG4gIGh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW9zICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1ndXR0ZXJzLFxuICBodG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1vcyAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tcGFuZWxzIHtcbiAgICBib3JkZXItY29sb3I6ICNhMmE5YjE7XG4gICAgYm9yZGVyLWNvbG9yOiB2YXIoLS1ib3JkZXItY29sb3ItYmFzZSwgI2EyYTliMSk7XG4gIH1cbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWd1dHRlcnMge1xuICAgIGNvbG9yOiAjYTJhOWIxO1xuICAgIGNvbG9yOiB2YXIoLS1jb2xvci1zdWJ0bGUsICNhMmE5YjEpO1xuICB9XG4gIGh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW9zICNXaWtpcGx1cy1Db2RlTWlycm9yIC5jbS1hY3RpdmVMaW5lLFxuICBodG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1vcyAjV2lraXBsdXMtQ29kZU1pcnJvciAuY20tYWN0aXZlTGluZUd1dHRlciB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yLWludGVyYWN0aXZlLXN1YnRsZSwgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSk7XG4gIH1cbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWN1cnNvcixcbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLmNtLWRyb3BDdXJzb3Ige1xuICAgIGJvcmRlci1sZWZ0LWNvbG9yOiAjZWFlY2YwO1xuICAgIGJvcmRlci1sZWZ0LWNvbG9yOiB2YXIoLS1jb2xvci1iYXNlLCAjZWFlY2YwKTtcbiAgfVxuICBodG1sLnNraW4tdGhlbWUtY2xpZW50cHJlZi1vcyAjV2lraXBsdXMtQ29kZU1pcnJvciAubW9uYWNvLWNvbnRhaW5lcixcbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IsXG4gIGh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW9zICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yLWJhY2tncm91bmQsXG4gIGh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW9zICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yIC5tYXJnaW4ge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICMyMDIxMjIgIWltcG9ydGFudDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yLWJhc2UsICMyMDIxMjIpICFpbXBvcnRhbnQ7XG4gIH1cbiAgaHRtbC5za2luLXRoZW1lLWNsaWVudHByZWYtb3MgI1dpa2lwbHVzLUNvZGVNaXJyb3IgLm1vbmFjby1lZGl0b3IgLmxpbmUtbnVtYmVycyB7XG4gICAgY29sb3I6ICNhMmE5YjEgIWltcG9ydGFudDtcbiAgICBjb2xvcjogdmFyKC0tY29sb3Itc3VidGxlLCAjYTJhOWIxKSAhaW1wb3J0YW50O1xuICB9XG4gIGh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW9zICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yIC5jdXJyZW50LWxpbmUsXG4gIGh0bWwuc2tpbi10aGVtZS1jbGllbnRwcmVmLW9zICNXaWtpcGx1cy1Db2RlTWlycm9yIC5tb25hY28tZWRpdG9yIC5tYXJnaW4tdmlldy1vdmVybGF5cyAuY3VycmVudC1saW5lLW1hcmdpbiB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSAhaW1wb3J0YW50O1xuICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJhY2tncm91bmQtY29sb3ItaW50ZXJhY3RpdmUtc3VidGxlLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpKSAhaW1wb3J0YW50O1xuICAgIGJvcmRlci1jb2xvcjogI2EyYTliMSAhaW1wb3J0YW50O1xuICAgIGJvcmRlci1jb2xvcjogdmFyKC0tYm9yZGVyLWNvbG9yLWJhc2UsICNhMmE5YjEpICFpbXBvcnRhbnQ7XG4gIH1cbn1cbiIsICIvLyA8ZGVmaW5lOiRMQU5HUz5cbnZhciBkZWZpbmVfTEFOR1NfZGVmYXVsdCA9IFtcInpoLWhhbnNcIiwgXCJ6aC1oYW50XCJdO1xuXG4vLyAuLi9jb21tb24vZGlzdC9pbmRleC5tanNcbnZhciByYXd1cmxkZWNvZGUgPSAoc3RyKSA9PiBkZWNvZGVVUklDb21wb25lbnQoc3RyLnJlcGxhY2UoLyUoPyFbXFxkYS1mXXsyfSkvZ2l1LCBcIiUyNVwiKSk7XG5cbi8vIHNyYy9pbmRleC50c1xudmFyIENETiA9IFwiaHR0cHM6Ly90ZXN0aW5nY2YuanNkZWxpdnIubmV0XCI7XG52YXIgdGV4dGFyZWEgPSAvKiBAX19QVVJFX18gKi8gKCgpID0+IHR5cGVvZiBkb2N1bWVudCA9PT0gXCJvYmplY3RcIiA/IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ0ZXh0YXJlYVwiKSA6IHZvaWQgMCkoKTtcbnZhciBkZWNvZGVIVE1MID0gKHN0cikgPT4ge1xuICB0ZXh0YXJlYS5pbm5lckhUTUwgPSBzdHI7XG4gIHJldHVybiB0ZXh0YXJlYS52YWx1ZTtcbn07XG52YXIgbm9ybWFsaXplVGl0bGUgPSAodGl0bGUpID0+IHtcbiAgY29uc3QgZGVjb2RlZCA9IHJhd3VybGRlY29kZSh0aXRsZSk7XG4gIHJldHVybiAvWzw+W1xcXXx7fV0vdS50ZXN0KGRlY29kZWQpID8gZGVjb2RlZCA6IGRlY29kZUhUTUwoZGVjb2RlZCk7XG59O1xudmFyIGxvYWRpbmcgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xudmFyIGxvYWRTY3JpcHQgPSAoc3JjLCBnbG9iYWxDb25zdCwgYW1kKSA9PiB7XG4gIGlmIChsb2FkaW5nLmhhcyhzcmMpKSB7XG4gICAgcmV0dXJuIGxvYWRpbmcuZ2V0KHNyYyk7XG4gIH1cbiAgY29uc3QgcHJvbWlzZSA9IG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgY29uc3QgcGF0aCA9IC9eaHR0cHM/OlxcL1xcLy9pdS50ZXN0KHNyYykgPyBzcmMgOiBgJHtDRE59LyR7c3JjfWA7XG4gICAgbGV0IG9iaiA9IGdsb2JhbFRoaXM7XG4gICAgZm9yIChjb25zdCBwcm9wIG9mIGdsb2JhbENvbnN0LnNwbGl0KFwiLlwiKSkge1xuICAgICAgb2JqID0gb2JqPy5bcHJvcF07XG4gICAgfVxuICAgIGlmIChvYmopIHtcbiAgICAgIHJlc29sdmUoKTtcbiAgICB9IGVsc2UgaWYgKGFtZCAmJiB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgXCJhbWRcIiBpbiBkZWZpbmUpIHtcbiAgICAgIGNvbnN0IHJlcXVpcmVqcyA9IGdsb2JhbFRoaXMucmVxdWlyZTtcbiAgICAgIHJlcXVpcmVqcy5jb25maWcoeyBwYXRoczogeyBbZ2xvYmFsQ29uc3RdOiBwYXRoIH0gfSk7XG4gICAgICByZXF1aXJlanMoW2dsb2JhbENvbnN0XSwgKGV4cG9ydHMpID0+IHtcbiAgICAgICAgT2JqZWN0LmFzc2lnbihnbG9iYWxUaGlzLCB7IFtnbG9iYWxDb25zdF06IGV4cG9ydHMgfSk7XG4gICAgICAgIHJlc29sdmUoKTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzY3JpcHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic2NyaXB0XCIpO1xuICAgICAgc2NyaXB0LnNyYyA9IHBhdGg7XG4gICAgICBzY3JpcHQub25sb2FkID0gKCkgPT4ge1xuICAgICAgICByZXNvbHZlKCk7XG4gICAgICB9O1xuICAgICAgZG9jdW1lbnQuaGVhZC5hcHBlbmQoc2NyaXB0KTtcbiAgICB9XG4gIH0pO1xuICBsb2FkaW5nLnNldChzcmMsIHByb21pc2UpO1xuICByZXR1cm4gcHJvbWlzZTtcbn07XG52YXIgZ2V0T2JqZWN0ID0gKGtleSkgPT4gSlNPTi5wYXJzZShTdHJpbmcobG9jYWxTdG9yYWdlLmdldEl0ZW0oa2V5KSkpO1xudmFyIHNldE9iamVjdCA9IChrZXksIHZhbHVlKSA9PiB7XG4gIGxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgSlNPTi5zdHJpbmdpZnkodmFsdWUpKTtcbn07XG52YXIgcGFyc2VWZXJzaW9uID0gKHZlcnNpb24pID0+IHZlcnNpb24uc3BsaXQoXCIuXCIsIDMpLm1hcChOdW1iZXIpO1xudmFyIGNvbXBhcmVWZXJzaW9uID0gKHZlcnNpb24sIGJhc2VWZXJzaW9uKSA9PiB7XG4gIGNvbnN0IFttYWpvciwgbWlub3JdID0gcGFyc2VWZXJzaW9uKHZlcnNpb24pLCBbYmFzZU1ham9yLCBiYXNlTWlub3JdID0gcGFyc2VWZXJzaW9uKGJhc2VWZXJzaW9uKTtcbiAgcmV0dXJuIG1ham9yID4gYmFzZU1ham9yIHx8IG1ham9yID09PSBiYXNlTWFqb3IgJiYgbWlub3IgPj0gYmFzZU1pbm9yO1xufTtcbnZhciBzZXRJMThOID0gYXN5bmMgKHVybCwgY3VyLCBsYW5ndWFnZXMsIGFjY2VwdGFibGVMYW5ncywga2V5LCBpMThuID0gZ2V0T2JqZWN0KGtleSkgPz8ge30pID0+IHtcbiAgY29uc3QgeyB2ZXJzaW9uLCBsYW5nIH0gPSBpMThuLCBsYW5ncyA9IEFycmF5LmlzQXJyYXkobGFuZ3VhZ2VzKSA/IGxhbmd1YWdlcyA6IFtsYW5ndWFnZXNdO1xuICBpZiAodmVyc2lvbiA9PT0gY3VyICYmIGxhbmdzLmluY2x1ZGVzKGxhbmcpKSB7XG4gICAgcmV0dXJuIGkxOG47XG4gIH1cbiAgZm9yIChjb25zdCBsYW5ndWFnZSBvZiBsYW5ncykge1xuICAgIGNvbnN0IGwgPSBsYW5ndWFnZS50b0xvd2VyQ2FzZSgpO1xuICAgIGlmICghYWNjZXB0YWJsZUxhbmdzLmluY2x1ZGVzKGwpKSB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke3VybH0vJHtsfS5qc29uYCk7XG4gICAgICBPYmplY3QuYXNzaWduKGkxOG4sIGF3YWl0IHJlcy5qc29uKCksIHsgdmVyc2lvbjogY3VyLCBsYW5nOiBsYW5ndWFnZSB9KTtcbiAgICAgIHNldE9iamVjdChrZXksIGkxOG4pO1xuICAgICAgcmV0dXJuIGkxOG47XG4gICAgfSBjYXRjaCB7XG4gICAgfVxuICB9XG4gIHRocm93IG5ldyBFcnJvcihgRmFpbGVkIHRvIGZldGNoIHRoZSBsb2NhbGl6YXRpb24gZm9yICR7bGFuZ3NbMF19LmApO1xufTtcbnZhciBjb25maWdMb2FkZWQgPSBmYWxzZTtcbnZhciBpMThuTG9hZGVkID0gZmFsc2U7XG52YXIgZ2V0V2lraXBhcnNlID0gYXN5bmMgKGdldENvbmZpZywgbGFuZ3MsIGNkbikgPT4ge1xuICBjb25zdCBkaXIgPSBcImV4dGVuc2lvbnMvZGlzdFwiO1xuICBsZXQgc3JjID0gY2RuIHx8IGBucG0vd2lraXBhcnNlci1ub2RlLyR7ZGlyfS9iYXNlLm1pbi5qc2A7XG4gIGlmICghc3JjLmVuZHNXaXRoKFwiLmpzXCIpKSB7XG4gICAgc3JjID0gYCR7c3JjfSR7c3JjLmVuZHNXaXRoKFwiL1wiKSA/IFwiXCIgOiBcIi9cIn0ke2Rpcn0vYmFzZS5qc2A7XG4gIH1cbiAgYXdhaXQgbG9hZFNjcmlwdChzcmMsIFwid2lraXBhcnNlXCIpO1xuICBhd2FpdCBsb2FkU2NyaXB0KGAke3dpa2lwYXJzZS5DRE59LyR7ZGlyfS9sc3AuanNgLCBcIndpa2lwYXJzZS5MYW5ndWFnZVNlcnZpY2VcIik7XG4gIGlmICghY29uZmlnTG9hZGVkICYmIHR5cGVvZiBnZXRDb25maWcgPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGNvbmZpZ0xvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIHdpa2lwYXJzZS5zZXRDb25maWcoYXdhaXQgZ2V0Q29uZmlnKCkpO1xuICAgIH0gY2F0Y2gge1xuICAgIH1cbiAgfVxuICBpZiAoIWkxOG5Mb2FkZWQgJiYgbGFuZ3MpIHtcbiAgICBpMThuTG9hZGVkID0gdHJ1ZTtcbiAgICBjb25zdCBrZXkgPSBcIndpa2lwYXJzZS1pMThuXCIsIHsgdmVyc2lvbiB9ID0gd2lraXBhcnNlO1xuICAgIHRyeSB7XG4gICAgICB3aWtpcGFyc2Uuc2V0STE4Tihhd2FpdCBzZXRJMThOKGAke3dpa2lwYXJzZS5DRE59L2kxOG5gLCB2ZXJzaW9uLCBsYW5ncywgZGVmaW5lX0xBTkdTX2RlZmF1bHQsIGtleSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgc2V0T2JqZWN0KGtleSwgeyB2ZXJzaW9uLCBsYW5nOiBcImVuXCIgfSk7XG4gICAgfVxuICB9XG59O1xudmFyIGxzcHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcbnZhciBnZXRMU1AgPSAob2JqLCBpbmNsdWRlLCBnZXRDb25maWcsIGxhbmcpID0+IHtcbiAgdm9pZCBnZXRXaWtpcGFyc2UoZ2V0Q29uZmlnLCBsYW5nKTtcbiAgaWYgKHR5cGVvZiB3aWtpcGFyc2UgIT09IFwib2JqZWN0XCIgfHwgIXdpa2lwYXJzZS5MYW5ndWFnZVNlcnZpY2UgfHwgbHNwcy5oYXMob2JqKSkge1xuICAgIHJldHVybiBsc3BzLmdldChvYmopO1xuICB9XG4gIGNvbnN0IGxzcCA9IG5ldyB3aWtpcGFyc2UuTGFuZ3VhZ2VTZXJ2aWNlKGluY2x1ZGUpO1xuICBsc3BzLnNldChvYmosIGxzcCk7XG4gIHJldHVybiBsc3A7XG59O1xuZXhwb3J0IHtcbiAgQ0ROLFxuICBjb21wYXJlVmVyc2lvbixcbiAgZGVjb2RlSFRNTCxcbiAgZ2V0TFNQLFxuICBnZXRPYmplY3QsXG4gIGdldFdpa2lwYXJzZSxcbiAgbG9hZFNjcmlwdCxcbiAgbm9ybWFsaXplVGl0bGUsXG4gIHNldEkxOE4sXG4gIHNldE9iamVjdFxufTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhEaWFsb2d9IGZyb20gJ0B3aWtpbWVkaWEvY29kZXgnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0b3BlbjogYm9vbGVhbjtcblx0bWVzc2FnZTogc3RyaW5nO1xuXHRhY2NlcHRMYWJlbDogc3RyaW5nO1xuXHRyZWplY3RMYWJlbDogc3RyaW5nO1xuXHRvbkNvbmZpcm06ICgpID0+IHZvaWQ7XG5cdG9uQ2FuY2VsOiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcblx0J3VwZGF0ZTpvcGVuJzogW3ZhbHVlOiBib29sZWFuXTtcbn0+KCk7XG5cbmNvbnN0IGNsb3NlID0gKCk6IHZvaWQgPT4ge1xuXHRlbWl0KCd1cGRhdGU6b3BlbicsIGZhbHNlKTtcbn07XG5cbmNvbnN0IGNvbmZpcm0gPSAoKTogdm9pZCA9PiB7XG5cdGNsb3NlKCk7XG5cdHByb3BzLm9uQ29uZmlybSgpO1xufTtcblxuY29uc3QgY2FuY2VsID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vbkNhbmNlbCgpO1xufTtcblxuY29uc3QgaGFuZGxlT3BlbkNoYW5nZSA9IChvcGVuOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdGVtaXQoJ3VwZGF0ZTpvcGVuJywgb3Blbik7XG5cdGlmICghb3Blbikge1xuXHRcdHByb3BzLm9uQ2FuY2VsKCk7XG5cdH1cbn07XG48L3NjcmlwdD5cblxuPHRlbXBsYXRlPlxuXHQ8Y2R4LWRpYWxvZ1xuXHRcdDpvcGVuPVwib3BlblwiXG5cdFx0OnRpdGxlPVwibWVzc2FnZVwiXG5cdFx0OnByaW1hcnktYWN0aW9uPVwie2xhYmVsOiBhY2NlcHRMYWJlbCwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ31cIlxuXHRcdDpkZWZhdWx0LWFjdGlvbj1cIntsYWJlbDogcmVqZWN0TGFiZWx9XCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImhhbmRsZU9wZW5DaGFuZ2VcIlxuXHRcdEBwcmltYXJ5PVwiY29uZmlybVwiXG5cdFx0QGRlZmF1bHQ9XCJjYW5jZWxcIlxuXHQvPlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlIHNjb3BlZCBsYW5nPVwibGVzc1wiPlxuLmNkeC1kaWFsb2cgOmRlZXAoLmNkeC1kaWFsb2dfX2Zvb3Rlcikge1xuXHRib3JkZXItdG9wOiAwLjFyZW0gc29saWQgIzA2NDVhZDtcblx0ZGlzcGxheTogZmxleDtcblx0anVzdGlmeS1jb250ZW50OiBzcGFjZS1ldmVubHk7XG59XG5cbi5jZHgtZGlhbG9nIDpkZWVwKC5jZHgtZGlhbG9nX190aXRsZSkge1xuXHRmb250LXNpemU6IDEuMnJlbTtcblx0Zm9udC13ZWlnaHQ6IDUwMDtcblx0bGluZS1oZWlnaHQ6IDEuODtcblx0cGFkZGluZzogMC40ZW0gMDtcbn1cbjwvc3R5bGU+XG4iLCAiLmNkeC1kaWFsb2dbZGF0YS12LWJkMGQzZjlmXSAuY2R4LWRpYWxvZ19fZm9vdGVyIHtcbiAgYm9yZGVyLXRvcDogMC4xcmVtIHNvbGlkICMwNjQ1YWQ7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xufVxuLmNkeC1kaWFsb2dbZGF0YS12LWJkMGQzZjlmXSAuY2R4LWRpYWxvZ19fdGl0bGUge1xuICBmb250LXNpemU6IDEuMnJlbTtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgbGluZS1oZWlnaHQ6IDEuODtcbiAgcGFkZGluZzogMC40ZW0gMDtcbn1cbiIsICJpbXBvcnQgeyBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogJHByb3BzLm9wZW4sXG4gICAgdGl0bGU6ICRwcm9wcy5tZXNzYWdlLFxuICAgIFwicHJpbWFyeS1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMuYWNjZXB0TGFiZWwsIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9LFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMucmVqZWN0TGFiZWx9LFxuICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgIFwib25VcGRhdGU6b3BlblwiOiAkc2V0dXAuaGFuZGxlT3BlbkNoYW5nZSxcbiAgICBvblByaW1hcnk6ICRzZXR1cC5jb25maXJtLFxuICAgIG9uRGVmYXVsdDogJHNldHVwLmNhbmNlbFxuICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBbXCJvcGVuXCIsIFwidGl0bGVcIiwgXCJwcmltYXJ5LWFjdGlvblwiLCBcImRlZmF1bHQtYWN0aW9uXCJdKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXEZ1cnJ5V2lraVxcXFxGdXJyeVdpa2lHYWRnZXRzXFxcXHNyY1xcXFxXaWtpcGx1cy1oaWdobGlnaHRcXFxcbW9kdWxlc1xcXFxDb250ZW50TW9kZWxDb25maXJtLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcV2lraXBsdXMtaGlnaGxpZ2h0XFxcXG1vZHVsZXNcXFxcQ29udGVudE1vZGVsQ29uZmlybS52dWU/dHlwZT1zdHlsZSZpbmRleD0wXCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcV2lraXBsdXMtaGlnaGxpZ2h0XFxcXG1vZHVsZXNcXFxcQ29udGVudE1vZGVsQ29uZmlybS52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxXaWtpcGx1cy1oaWdobGlnaHRcXFxcbW9kdWxlc1xcXFxDb250ZW50TW9kZWxDb25maXJtLnZ1ZVwiO3NjcmlwdC5fX3Njb3BlSWQgPSBcImRhdGEtdi1iZDBkM2Y5ZlwiO2V4cG9ydCBkZWZhdWx0IHNjcmlwdDsiLCAiaW1wb3J0IHt0eXBlIEFwcCBhcyBWdWVBcHAsIGNyZWF0ZUFwcH0gZnJvbSAndnVlJztcbmltcG9ydCBDb250ZW50TW9kZWxDb25maXJtIGZyb20gJy4vQ29udGVudE1vZGVsQ29uZmlybS52dWUnO1xuXG4vKipcbiAqIFNob3cgYSB0d28tY2hvaWNlIGNvbmZpcm1hdGlvbiBkaWFsb2cgYnVpbHQgd2l0aCBDb2RleCBhbmQgVnVlLlxuICpcbiAqIE1pcnJvcnMgdGhlIHByZXZpb3VzIGBPTy51aS5jb25maXJtYCBjYWxsOiB0aGUgYWNjZXB0IGFjdGlvbiByZXNvbHZlcyB0byBgdHJ1ZWAsIHdoaWxlIHRoZSByZWplY3RcbiAqIGFjdGlvbiAob3IgY2xvc2luZyB0aGUgZGlhbG9nKSByZXNvbHZlcyB0byBgZmFsc2VgLlxuICpcbiAqIEBwYXJhbSB7c3RyaW5nfSBtZXNzYWdlIFRoZSBtZXNzYWdlIHRvIGRpc3BsYXkgYXMgdGhlIGRpYWxvZyB0aXRsZVxuICogQHBhcmFtIHtzdHJpbmd9IGFjY2VwdExhYmVsIExhYmVsIG9mIHRoZSBhY3Rpb24gdGhhdCByZXNvbHZlcyB0byBgdHJ1ZWBcbiAqIEBwYXJhbSB7c3RyaW5nfSByZWplY3RMYWJlbCBMYWJlbCBvZiB0aGUgYWN0aW9uIHRoYXQgcmVzb2x2ZXMgdG8gYGZhbHNlYFxuICogQHJldHVybiB7UHJvbWlzZTxib29sZWFuPn0gUmVzb2x2ZXMgdG8gYHRydWVgIHdoZW4gdGhlIGFjY2VwdCBhY3Rpb24gaXMgY2hvc2VuLCBgZmFsc2VgIG90aGVyd2lzZVxuICovXG5jb25zdCBjb250ZW50TW9kZWxDb25maXJtID0gKG1lc3NhZ2U6IHN0cmluZywgYWNjZXB0TGFiZWw6IHN0cmluZywgcmVqZWN0TGFiZWw6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4gPT5cblx0bmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0ZG9jdW1lbnQuYm9keS5hcHBlbmQocm9vdCk7XG5cblx0XHRsZXQgc2V0dGxlZCA9IGZhbHNlO1xuXHRcdGNvbnN0IHNldHRsZSA9ICh2YWx1ZTogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRcdFx0aWYgKHNldHRsZWQpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0c2V0dGxlZCA9IHRydWU7XG5cdFx0XHRhcHAudW5tb3VudCgpO1xuXHRcdFx0cm9vdC5yZW1vdmUoKTtcblx0XHRcdHJlc29sdmUodmFsdWUpO1xuXHRcdH07XG5cblx0XHRjb25zdCBhcHA6IFZ1ZUFwcDxFbGVtZW50PiA9IGNyZWF0ZUFwcChDb250ZW50TW9kZWxDb25maXJtLCB7XG5cdFx0XHRvcGVuOiB0cnVlLFxuXHRcdFx0bWVzc2FnZSxcblx0XHRcdGFjY2VwdExhYmVsLFxuXHRcdFx0cmVqZWN0TGFiZWwsXG5cdFx0XHRvbkNvbmZpcm06ICgpOiB2b2lkID0+IHtcblx0XHRcdFx0c2V0dGxlKHRydWUpO1xuXHRcdFx0fSxcblx0XHRcdG9uQ2FuY2VsOiAoKTogdm9pZCA9PiB7XG5cdFx0XHRcdHNldHRsZShmYWxzZSk7XG5cdFx0XHR9LFxuXHRcdH0pO1xuXHRcdGFwcC5tb3VudChyb290KTtcblx0fSk7XG5cbmV4cG9ydCB7Y29udGVudE1vZGVsQ29uZmlybX07XG4iLCAiaW1wb3J0IHtjb250ZW50TW9kZWxDb25maXJtfSBmcm9tICcuL2NvbnRlbnRNb2RlbENvbmZpcm0nO1xuaW1wb3J0IHtnZXRPYmplY3R9IGZyb20gJ0BiaHNkL2Jyb3dzZXInO1xuXG5jb25zdCB7d2dQYWdlTmFtZTogcGFnZSwgd2dOYW1lc3BhY2VOdW1iZXI6IG5zLCB3Z1BhZ2VDb250ZW50TW9kZWw6IGNvbnRlbnRtb2RlbH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cbmNvbnN0IENPTlRFTlRNT0RFTFM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG5cdFx0d2lraXRleHQ6ICdtZWRpYXdpa2knLFxuXHR9LFxuXHRFWFRTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuXHRcdGNzczogJ2NzcycsXG5cdFx0anM6ICdqYXZhc2NyaXB0Jyxcblx0XHRqc29uOiAnanNvbicsXG5cdH0sXG5cdE5BTUVTUEFDRVM6IFJlY29yZDxudW1iZXIsIHN0cmluZz4gPSB7XG5cdFx0ODI4OiAnbHVhJyxcblx0XHQyNzQ6ICdodG1sJyxcblx0fTtcblxuLyoqXG4gKiDmo4Dmn6XpobXpnaLor63oqIDnsbvlnotcbiAqXG4gKiBAcGFyYW0gdmFsdWUg6aG16Z2i5YaF5a65XG4gKi9cbmNvbnN0IGdldFBhZ2VNb2RlID0gYXN5bmMgKHZhbHVlOiBzdHJpbmcpOiBQcm9taXNlPFtzdHJpbmcsIChudW1iZXIgfCB1bmRlZmluZWQpPywgKHN0cmluZyB8IHVuZGVmaW5lZCk/XT4gPT4ge1xuXHRsZXQgV2lraXBsdXNQYWdlcztcblx0aWYgKHR5cGVvZiBfV2lraXBsdXNQYWdlcyA9PT0gJ29iamVjdCcpIHtcblx0XHRXaWtpcGx1c1BhZ2VzID0gX1dpa2lwbHVzUGFnZXM7XG5cdH0gZWxzZSBpZiAodHlwZW9mIFBhZ2VzID09PSAnb2JqZWN0Jykge1xuXHRcdFdpa2lwbHVzUGFnZXMgPSBQYWdlcztcblx0fVxuXHRpZiAoV2lraXBsdXNQYWdlcykge1xuXHRcdGNvbnN0IHBhZ2VzID0gT2JqZWN0LnZhbHVlcyhXaWtpcGx1c1BhZ2VzKS5maWx0ZXIoKHtzZWN0aW9uQ2FjaGV9KSA9PiB7XG5cdFx0XHRyZXR1cm4gT2JqZWN0LnZhbHVlcyhzZWN0aW9uQ2FjaGUpLmluY2x1ZGVzKHZhbHVlKTtcblx0XHR9KTtcblx0XHRpZiAoXG5cdFx0XHRwYWdlcy5zb21lKCh7dGl0bGV9KSA9PiB7XG5cdFx0XHRcdHJldHVybiAhdGl0bGUuZW5kc1dpdGgoJy9kb2MnKTtcblx0XHRcdH0pXG5cdFx0KSB7XG5cdFx0XHRhd2FpdCBtdy5sb2FkZXIudXNpbmcoJ21lZGlhd2lraS5UaXRsZScpO1xuXHRcdH1cblx0XHRjb25zdCBtb2RlcyA9IG5ldyBTZXQoXG5cdFx0XHRwYWdlcy5tYXAoKHt0aXRsZX0pID0+IHtcblx0XHRcdFx0aWYgKHRpdGxlLmVuZHNXaXRoKCcvZG9jJykpIHtcblx0XHRcdFx0XHRyZXR1cm4gJ3RlbXBsYXRlJztcblx0XHRcdFx0fVxuXHRcdFx0XHRjb25zdCB0ID0gbmV3IG13LlRpdGxlKHRpdGxlKSxcblx0XHRcdFx0XHRuYW1lc3BhY2UgPSB0LmdldE5hbWVzcGFjZUlkKCk7XG5cdFx0XHRcdGlmIChuYW1lc3BhY2UgJSAyKSB7XG5cdFx0XHRcdFx0cmV0dXJuICdtZWRpYXdpa2knO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGNvbnN0IG1vZGUgPSBFWFRTW3QuZ2V0RXh0ZW5zaW9uKCk/LnRvTG93ZXJDYXNlKCkgPz8gJyddID8/IE5BTUVTUEFDRVNbbmFtZXNwYWNlXTtcblx0XHRcdFx0c3dpdGNoIChtb2RlKSB7XG5cdFx0XHRcdFx0Y2FzZSAnamF2YXNjcmlwdCc6XG5cdFx0XHRcdFx0XHRyZXR1cm4gbmFtZXNwYWNlID09PSA4IHx8IG5hbWVzcGFjZSA9PT0gMjMwMCA/ICdnYWRnZXQnIDogbW9kZTtcblx0XHRcdFx0XHRjYXNlICdjc3MnOlxuXHRcdFx0XHRcdFx0cmV0dXJuIG5hbWVzcGFjZSA9PT0gMiB8fCBuYW1lc3BhY2UgPT09IDggfHwgbmFtZXNwYWNlID09PSAyMzAwID8gbW9kZSA6ICdzYW5pdGl6ZWQtY3NzJztcblx0XHRcdFx0XHRjYXNlIHVuZGVmaW5lZDpcblx0XHRcdFx0XHRcdHJldHVybiBuYW1lc3BhY2UgPT09IDEwIHx8IG5hbWVzcGFjZSA9PT0gMiA/ICd0ZW1wbGF0ZScgOiAnbWVkaWF3aWtpJztcblx0XHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdFx0cmV0dXJuIG1vZGU7XG5cdFx0XHRcdH1cblx0XHRcdH0pXG5cdFx0KTtcblx0XHRpZiAobW9kZXMuc2l6ZSA9PT0gMSkge1xuXHRcdFx0Y29uc3QgW21vZGVdID0gbW9kZXMsXG5cdFx0XHRcdHRpdGxlID0gcGFnZXMubGVuZ3RoID09PSAxID8gcGFnZXNbMF0hLnRpdGxlIDogdW5kZWZpbmVkO1xuXHRcdFx0aWYgKG1vZGUgPT09ICdnYWRnZXQnKSB7XG5cdFx0XHRcdHJldHVybiBbJ2phdmFzY3JpcHQnLCA4XTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBtb2RlID09PSAndGVtcGxhdGUnID8gWydtZWRpYXdpa2knLCAxMCwgdGl0bGVdIDogW21vZGUhLCB1bmRlZmluZWQsIHRpdGxlXTtcblx0XHR9IGVsc2UgaWYgKG1vZGVzLnNpemUgPT09IDIpIHtcblx0XHRcdGlmIChtb2Rlcy5oYXMoJ2phdmFzY3JpcHQnKSAmJiBtb2Rlcy5oYXMoJ2dhZGdldCcpKSB7XG5cdFx0XHRcdHJldHVybiBbJ2phdmFzY3JpcHQnXTtcblx0XHRcdH0gZWxzZSBpZiAobW9kZXMuaGFzKCdtZWRpYXdpa2knKSAmJiBtb2Rlcy5oYXMoJ3RlbXBsYXRlJykpIHtcblx0XHRcdFx0cmV0dXJuIFsnbWVkaWF3aWtpJ107XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGlmICgobnMgIT09IDI3NCAmJiBjb250ZW50bW9kZWwgIT09ICdTY3JpYnVudG8nKSB8fCBwYWdlLmVuZHNXaXRoKCcvZG9jJykpIHtcblx0XHRyZXR1cm4gW0NPTlRFTlRNT0RFTFNbY29udGVudG1vZGVsXSA/PyBjb250ZW50bW9kZWwsIGNvbnRlbnRtb2RlbCA9PT0gJ2phdmFzY3JpcHQnID8gbnMgOiB1bmRlZmluZWRdO1xuXHR9XG5cdGlmIChcblx0XHRhd2FpdCBjb250ZW50TW9kZWxDb25maXJtKG13Lm1lc3NhZ2UoJ2NtLW13LWNvbnRlbnRtb2RlbCcpLnBhcnNlKCksICdXaWtpdGV4dCcsIG5zID09PSAyNzQgPyAnV2lkZ2V0JyA6ICdMdWEnKVxuXHQpIHtcblx0XHRyZXR1cm4gWydtZWRpYXdpa2knXTtcblx0fVxuXHRyZXR1cm4gW25zID09PSAyNzQgPyAnaHRtbCcgOiAnbHVhJ107XG59O1xuXG5jb25zdCBzdWJtaXQgPSAvKiog5o+Q5Lqk57yW6L6RICovICgpOiB0cnVlID0+IHtcblx0XHRkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjV2lraXBsdXMtUXVpY2tlZGl0LVN1Ym1pdCcpIS5kaXNwYXRjaEV2ZW50KG5ldyBQb2ludGVyRXZlbnQoJ2NsaWNrJykpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9LFxuXHRzdWJtaXRNaW5vciA9IC8qKiDmj5DkuqTlsI/nvJbovpEgKi8gKCk6IHRydWUgPT4ge1xuXHRcdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTElucHV0RWxlbWVudD4oJyNXaWtpcGx1cy1RdWlja2VkaXQtTWlub3JFZGl0JykhLmNoZWNrZWQgPSB0cnVlO1xuXHRcdHJldHVybiBzdWJtaXQoKTtcblx0fSxcblx0ZXNjYXBlRWRpdCA9IC8qKiDmjInkuItFc2PplK7pgIDlh7rnvJbovpEgKi8gKCk6IGJvb2xlYW4gPT4ge1xuXHRcdGNvbnN0IHNldHRpbmdzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGwgPSBnZXRPYmplY3QoJ1dpa2lwbHVzX1NldHRpbmdzJyksXG5cdFx0XHRlc2NUb0V4aXRRdWlja0VkaXQgPSBzZXR0aW5ncyAmJiAoc2V0dGluZ3NbJ2VzY190b19leGl0X3F1aWNrZWRpdCddIHx8IHNldHRpbmdzWydlc2NUb0V4aXRRdWlja0VkaXQnXSk7XG5cdFx0aWYgKGVzY1RvRXhpdFF1aWNrRWRpdCA9PT0gdHJ1ZSB8fCBlc2NUb0V4aXRRdWlja0VkaXQgPT09ICd0cnVlJykge1xuXHRcdFx0ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI1dpa2lwbHVzLVF1aWNrZWRpdC1CYWNrJykhLmRpc3BhdGNoRXZlbnQobmV3IFBvaW50ZXJFdmVudCgnY2xpY2snKSk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9O1xuXG4vKipcbiAqIOa4suafk+e8lui+keWZqFxuICpcbiAqIEBwYXJhbSB0YXJnZXQg55uu5qCH57yW6L6R5qGGXG4gKiBAcGFyYW0gc2V0dGluZyDmmK/lkKbmmK9XaWtpcGx1c+iuvue9ru+8iOS9v+eUqGpzb27or63ms5XvvIlcbiAqL1xuZXhwb3J0IGNvbnN0IHJlbmRlckVkaXRvciA9IGFzeW5jICh0YXJnZXQ6IEhUTUxUZXh0QXJlYUVsZW1lbnQsIHNldHRpbmc6IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0Y29uc3QgY20gPSBhd2FpdCBDb2RlTWlycm9yNi5mcm9tVGV4dEFyZWEoXG5cdFx0dGFyZ2V0LFxuXHRcdC4uLihzZXR0aW5nID8gKFsnanNvbiddIHNhdGlzZmllcyBbc3RyaW5nXSkgOiBhd2FpdCBnZXRQYWdlTW9kZSh0YXJnZXQudmFsdWUpKVxuXHQpO1xuXHQoY20udmlldz8uZG9tID8/IGNtLmVkaXRvciEuZ2V0RG9tTm9kZSgpISkuaWQgPSAnV2lraXBsdXMtQ29kZU1pcnJvcic7XG5cblx0aWYgKCFzZXR0aW5nKSB7XG5cdFx0Ly8g5pmu6YCaV2lraXBsdXPnvJbovpHljLpcblx0XHRpZiAoY20uZWRpdG9yKSB7XG5cdFx0XHRjbS5lZGl0b3IuYWRkQ29tbWFuZChtb25hY28uS2V5TW9kLkN0cmxDbWQgfCBtb25hY28uS2V5Q29kZS5LZXlTLCBzdWJtaXQpO1xuXHRcdFx0Y20uZWRpdG9yLmFkZENvbW1hbmQobW9uYWNvLktleU1vZC5DdHJsQ21kIHwgbW9uYWNvLktleU1vZC5TaGlmdCB8IG1vbmFjby5LZXlDb2RlLktleVMsIHN1Ym1pdE1pbm9yKTtcblxuXHRcdFx0Y20uZWRpdG9yLmFkZENvbW1hbmQobW9uYWNvLktleUNvZGUuRXNjYXBlLCBlc2NhcGVFZGl0KTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y20uZXh0cmFLZXlzKFtcblx0XHRcdFx0e2tleTogJ01vZC1TJywgcnVuOiBzdWJtaXR9LFxuXHRcdFx0XHR7a2V5OiAnU2hpZnQtTW9kLVMnLCBydW46IHN1Ym1pdE1pbm9yfSxcblx0XHRcdFx0e2tleTogJ0VzYycsIHJ1bjogZXNjYXBlRWRpdH0sXG5cdFx0XHRdKTtcblx0XHR9XG5cdH1cblxuXHRjb25zdCBqdW1wID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQW5jaG9yRWxlbWVudD4oJyNXaWtpcGx1cy1RdWlja2VkaXQtSnVtcCA+IGEnKTtcblx0aWYgKGp1bXApIHtcblx0XHRqdW1wLmhyZWYgPSAnI1dpa2lwbHVzLUNvZGVNaXJyb3InO1xuXHR9XG59O1xuIiwgIi8qKiFcbiAqIEBuYW1lIFdpa2lwbHVzLWhpZ2hsaWdodCBXaWtpcGx1c+e8lui+keWZqOeahENvZGVNaXJyb3Lor63ms5Xpq5jkuq7mianlsZVcbiAqIEBhdXRob3IgQmhzZCA8aHR0cHM6Ly9naXRodWIuY29tL2Joc2QtaGFycnk+XG4gKiBAbGljZW5zZSBHUEwtMy4wXG4gKi9cbmltcG9ydCAnLi9zdHlsZS5sZXNzJztcbmltcG9ydCB7Q0ROfSBmcm9tICdAYmhzZC9icm93c2VyJztcbmltcG9ydCB7cmVuZGVyRWRpdG9yfSBmcm9tICcuL2NvcmUnO1xuXG5kZWNsYXJlIG5hbWVzcGFjZSBtZWRpYVdpa2kubGlicyB7XG5cdGxldCB3cGhsOiB7dmVyc2lvbj86IHN0cmluZzsgY21WZXJzaW9uPzogc3RyaW5nOyBtb25hY29WZXJzaW9uPzogc3RyaW5nOyBDRE4/OiBzdHJpbmd9IHwgdW5kZWZpbmVkO1xufVxuXG4oYXN5bmMgKCkgPT4ge1xuXHRpZiAoIW13LmNvbmZpZy5nZXQoJ3dnSXNBcnRpY2xlJykgfHwgbXcuY29uZmlnLmdldCgnd2dBY3Rpb24nKSAhPT0gJ3ZpZXcnKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGNvbnN0IHtsaWJzfSA9IG1lZGlhV2lraSxcblx0XHR7d3BobH0gPSBsaWJzO1xuXHRpZiAoIXdwaGw/LnZlcnNpb24pIHtcblx0XHRjb25zdCB2ZXJzaW9uID0gJzMuMy4xJztcblx0XHRsaWJzLndwaGwgPSB7dmVyc2lvbiwgLi4ud3BobH07IC8vIOW8gOWni+WKoOi9vVxuXG5cdFx0Ly8g6Lev5b6EXG5cdFx0Y29uc3QgTVdfQ0ROID0gYG5wbS9AYmhzZC9jb2RlbWlycm9yLW1lZGlhd2lraUAke2xpYnMud3BobC5jbVZlcnNpb24gPz8gJ2xhdGVzdCd9L2Rpc3Qvd2lraS5taW4uanNgO1xuXG5cdFx0aWYgKHR5cGVvZiBDb2RlTWlycm9yNiAhPT0gJ2Z1bmN0aW9uJykge1xuXHRcdFx0YXdhaXQgJC5hamF4KGAke3dwaGw/LkNETiB8fCBDRE59LyR7TVdfQ0ROfWAsIHtkYXRhVHlwZTogJ3NjcmlwdCcsIGNhY2hlOiB0cnVlfSk7XG5cdFx0fVxuXHRcdE9iamVjdC5hc3NpZ24oQ29kZU1pcnJvcjYhLCB7XG5cdFx0XHRDRE46IHdwaGw/LkNETixcblx0XHRcdG1vbmFjb1ZlcnNpb246IHdwaGw/Lm1vbmFjb1ZlcnNpb24sXG5cdFx0fSk7XG5cblx0XHQvLyDnm5Hop4YgV2lraXBsdXMg57yW6L6R5qGGXG5cdFx0Y29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcigocmVjb3JkcykgPT4ge1xuXHRcdFx0Y29uc3Qgc2VsZWN0b3IgPSAnI1dpa2lwbHVzLVF1aWNrZWRpdCwgI1dpa2lwbHVzLVNldHRpbmctSW5wdXQnLFxuXHRcdFx0XHRbYWRkZWRdID0gJChcblx0XHRcdFx0XHRyZWNvcmRzLmZsYXRNYXAoKHthZGRlZE5vZGVzfSkgPT4ge1xuXHRcdFx0XHRcdFx0cmV0dXJuIFsuLi5hZGRlZE5vZGVzXTtcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHQpLmZpbmQ8SFRNTFRleHRBcmVhRWxlbWVudD4oc2VsZWN0b3IpO1xuXHRcdFx0aWYgKGFkZGVkKSB7XG5cdFx0XHRcdHZvaWQgcmVuZGVyRWRpdG9yKGFkZGVkLCBhZGRlZC5pZCA9PT0gJ1dpa2lwbHVzLVNldHRpbmctSW5wdXQnKTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IFtyZW1vdmVkXSA9ICQoXG5cdFx0XHRcdFx0cmVjb3Jkcy5mbGF0TWFwKCh7cmVtb3ZlZE5vZGVzfSkgPT4ge1xuXHRcdFx0XHRcdFx0cmV0dXJuIFsuLi5yZW1vdmVkTm9kZXNdO1xuXHRcdFx0XHRcdH0pXG5cdFx0XHRcdCkuZmluZDxIVE1MVGV4dEFyZWFFbGVtZW50PihzZWxlY3RvciksXG5cdFx0XHRcdGNtID0gQ29kZU1pcnJvcjYuaW5zdGFuY2VzPy5nZXQocmVtb3ZlZCEpO1xuXHRcdFx0aWYgKHR5cGVvZiBjbT8uZGVzdHJveSA9PT0gJ2Z1bmN0aW9uJykge1xuXHRcdFx0XHRjbS5kZXN0cm95KCk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdFx0b2JzZXJ2ZXIub2JzZXJ2ZShkb2N1bWVudC5ib2R5LCB7Y2hpbGRMaXN0OiB0cnVlfSk7XG5cdH1cbn0pKCk7XG5cbmV4cG9ydCB7fTtcbiIsICJpbXBvcnQge2NoZWNrRGVwZW5kZW5jaWVzfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuXG4oZnVuY3Rpb24gV2lraXBsdXNIaWdobGlnaHQoKSB7XG5cdGNvbnN0IHt3Z0FjdGlvbiwgd2dJc0FydGljbGV9ID0gbXcuY29uZmlnLmdldCgpO1xuXHRpZiAod2dBY3Rpb24gIT09ICd2aWV3JyB8fCAhd2dJc0FydGljbGUpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRpZiAoJ29udG91Y2hzdGFydCcgaW4gZG9jdW1lbnQpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBsb2FkZXIgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0YXdhaXQgY2hlY2tEZXBlbmRlbmNpZXMoJ1dpa2lwbHVzJyk7XG5cblx0XHRjb25zdCB7J3Zpc3VhbGVkaXRvci1lbmFibGUnOiBpc1ZlRW5hYmxlfSA9IG13LnVzZXIub3B0aW9ucy5nZXQoKSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcblxuXHRcdC8qIHNlZSA8aHR0cHM6Ly9naXRodWIuY29tL1dpa2lwbHVzL1dpa2lwbHVzL2lzc3Vlcy82NT4gKi9cblx0XHRpZiAoaXNWZUVuYWJsZSkge1xuXHRcdFx0YXdhaXQgbXcubG9hZGVyLnVzaW5nKCdleHQudmlzdWFsRWRpdG9yLmNvcmUnKTtcblx0XHR9XG5cblx0XHRhd2FpdCBpbXBvcnQoJy4vbW9kdWxlcy9tYWluJyk7XG5cdH07XG5cblx0dm9pZCBsb2FkZXIoKTtcbn0pKCk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsYUFBQUMsTUFBQTtFQUFBLDhDQUFBO0VBQUE7QUFBQSxDQUFBO0FDQUEsSUFPSUM7QUFQSixJQWlESUM7QUFqREosSUFBQUMsWUFBQUgsTUFBQTtFQUFBLG9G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OEcsWUFBWTtBQUNmLGNBQU1oSCxHQUFHb0IsT0FBT0MsTUFBTSx1QkFBdUI7TUFDOUM7QUFFQSxZQUFNbkQsUUFBQUMsUUFBQSxFQUFBZ0osS0FBQSxPQUFBdkMsVUFBQSxHQUFBRCxhQUFBO0lBQ1AsQ0FBQTtBQUFBLFdBQUEsU0FYTXZELFVBQUE7QUFBQSxhQUFBMEYsTUFBQXRFLE1BQUEsTUFBQUMsU0FBQTtJQUFBO0VBQUEsR0FBQTtBQWFOLE9BQUtyQixPQUFPO0FBQ2IsR0FBRzsiLAogICJuYW1lcyI6IFsiaW5pdF9zdHlsZSIsICJfX2VzbSIsICJDRE4iLCAiZ2V0T2JqZWN0IiwgImluaXRfZGlzdCIsICJrZXkiLCAiSlNPTiIsICJwYXJzZSIsICJTdHJpbmciLCAibG9jYWxTdG9yYWdlIiwgImdldEl0ZW0iLCAiaW1wb3J0X2NvZGV4IiwgIkNvbnRlbnRNb2RlbENvbmZpcm1fZGVmYXVsdCIsICJyZXF1aXJlIiwgInByb3BzIiwgIl9fcHJvcHMiLCAiZW1pdCIsICJfX2VtaXQiLCAiY2xvc2UiLCAiY29uZmlybSIsICJvbkNvbmZpcm0iLCAiY2FuY2VsIiwgIm9uQ2FuY2VsIiwgImhhbmRsZU9wZW5DaGFuZ2UiLCAib3BlbiIsICJpbml0X0NvbnRlbnRNb2RlbENvbmZpcm0yIiwgInJlbmRlciIsICJfY3R4IiwgIl9jYWNoZSIsICIkcHJvcHMiLCAiJHNldHVwIiwgIiRkYXRhIiwgIiRvcHRpb25zIiwgImltcG9ydF92dWUyIiwgIm9wZW5CbG9jayIsICJjcmVhdGVCbG9jayIsICJ0aXRsZSIsICJtZXNzYWdlIiwgImxhYmVsIiwgImFjY2VwdExhYmVsIiwgImFjdGlvblR5cGUiLCAicmVqZWN0TGFiZWwiLCAib25QcmltYXJ5IiwgIm9uRGVmYXVsdCIsICJpbml0X0NvbnRlbnRNb2RlbENvbmZpcm0zIiwgIkNvbnRlbnRNb2RlbENvbmZpcm1fZGVmYXVsdDIiLCAiaW5pdF9Db250ZW50TW9kZWxDb25maXJtNCIsICJpbml0X0NvbnRlbnRNb2RlbENvbmZpcm0iLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJpbXBvcnRfdnVlMyIsICJjb250ZW50TW9kZWxDb25maXJtIiwgImluaXRfY29udGVudE1vZGVsQ29uZmlybSIsICJQcm9taXNlIiwgInJlc29sdmUiLCAicm9vdCIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgImJvZHkiLCAiYXBwZW5kIiwgInNldHRsZWQiLCAic2V0dGxlIiwgInZhbHVlIiwgImFwcCIsICJ1bm1vdW50IiwgInJlbW92ZSIsICJjcmVhdGVBcHAiLCAibW91bnQiLCAicGFnZSIsICJucyIsICJjb250ZW50bW9kZWwiLCAiQ09OVEVOVE1PREVMUyIsICJFWFRTIiwgIk5BTUVTUEFDRVMiLCAiZ2V0UGFnZU1vZGUiLCAic3VibWl0IiwgInN1Ym1pdE1pbm9yIiwgImVzY2FwZUVkaXQiLCAicmVuZGVyRWRpdG9yIiwgImluaXRfY29yZSIsICJ3Z1BhZ2VOYW1lIiwgIndnTmFtZXNwYWNlTnVtYmVyIiwgIndnUGFnZUNvbnRlbnRNb2RlbCIsICJtdyIsICJjb25maWciLCAiZ2V0IiwgIndpa2l0ZXh0IiwgImNzcyIsICJqcyIsICJqc29uIiwgIl9yZWYiLCAiX2FzeW5jVG9HZW5lcmF0b3IiLCAiV2lraXBsdXNQYWdlcyIsICJfV2lraXBsdXNQYWdlcyIsICJQYWdlcyIsICJwYWdlcyIsICJPYmplY3QiLCAidmFsdWVzIiwgImZpbHRlciIsICJzZWN0aW9uQ2FjaGUiLCAiaW5jbHVkZXMiLCAic29tZSIsICJlbmRzV2l0aCIsICJsb2FkZXIiLCAidXNpbmciLCAibW9kZXMiLCAiU2V0IiwgIm1hcCIsICJfRVhUUyIsICJfdCRnZXRFeHRlbnNpb24kdG9Mb3ciLCAiX3QkZ2V0RXh0ZW5zaW9uIiwgInQiLCAiVGl0bGUiLCAibmFtZXNwYWNlIiwgImdldE5hbWVzcGFjZUlkIiwgIm1vZGUiLCAiZ2V0RXh0ZW5zaW9uIiwgInRvTG93ZXJDYXNlIiwgInNpemUiLCAibGVuZ3RoIiwgImhhcyIsICJfQ09OVEVOVE1PREVMUyRjb250ZW4iLCAiX3giLCAiYXBwbHkiLCAiYXJndW1lbnRzIiwgInF1ZXJ5U2VsZWN0b3IiLCAiZGlzcGF0Y2hFdmVudCIsICJQb2ludGVyRXZlbnQiLCAiY2hlY2tlZCIsICJzZXR0aW5ncyIsICJlc2NUb0V4aXRRdWlja0VkaXQiLCAiX3JlZjIiLCAidGFyZ2V0IiwgInNldHRpbmciLCAiX2NtJHZpZXckZG9tIiwgIl9jbSR2aWV3IiwgImNtIiwgIkNvZGVNaXJyb3I2IiwgImZyb21UZXh0QXJlYSIsICJ2aWV3IiwgImRvbSIsICJlZGl0b3IiLCAiZ2V0RG9tTm9kZSIsICJpZCIsICJhZGRDb21tYW5kIiwgIm1vbmFjbyIsICJLZXlNb2QiLCAiQ3RybENtZCIsICJLZXlDb2RlIiwgIktleVMiLCAiU2hpZnQiLCAiRXNjYXBlIiwgImV4dHJhS2V5cyIsICJydW4iLCAianVtcCIsICJocmVmIiwgIl94MiIsICJfeDMiLCAibWFpbl9leHBvcnRzIiwgImluaXRfbWFpbiIsICJsaWJzIiwgIm1lZGlhV2lraSIsICJ3cGhsIiwgInZlcnNpb24iLCAiX2xpYnMkd3BobCRjbVZlcnNpb24iLCAiTVdfQ0ROIiwgImNvbmNhdCIsICJjbVZlcnNpb24iLCAiJCIsICJhamF4IiwgImRhdGFUeXBlIiwgImNhY2hlIiwgImFzc2lnbiIsICJtb25hY29WZXJzaW9uIiwgIm9ic2VydmVyIiwgIk11dGF0aW9uT2JzZXJ2ZXIiLCAicmVjb3JkcyIsICJfQ29kZU1pcnJvcjYkaW5zdGFuY2UiLCAic2VsZWN0b3IiLCAiYWRkZWQiLCAiZmxhdE1hcCIsICJhZGRlZE5vZGVzIiwgImZpbmQiLCAicmVtb3ZlZCIsICJyZW1vdmVkTm9kZXMiLCAiaW5zdGFuY2VzIiwgImRlc3Ryb3kiLCAib2JzZXJ2ZSIsICJjaGlsZExpc3QiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiV2lraXBsdXNIaWdobGlnaHQiLCAid2dBY3Rpb24iLCAid2dJc0FydGljbGUiLCAiX3JlZjQiLCAiY2hlY2tEZXBlbmRlbmNpZXMiLCAiaXNWZUVuYWJsZSIsICJ1c2VyIiwgIm9wdGlvbnMiLCAidGhlbiJdCn0K
