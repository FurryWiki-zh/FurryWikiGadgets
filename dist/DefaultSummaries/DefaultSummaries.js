/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-defaultsummaries.js}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/DefaultSummaries}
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

// dist/DefaultSummaries/DefaultSummaries.js
//! src/DefaultSummaries/DefaultSummaries.ts
var import_ext_gadget = require("ext.gadget.Util");
//! src/DefaultSummaries/options.json
var configKey = "gadget-DefaultSummaries__Initialized";
var configKeyVe = "gadget-DefaultSummaries__Initialized__VE";
var dropdownId = "editform_default_summary";
//! src/DefaultSummaries/modules/messages.ts
var {
  wgULS
} = window;
var {
  wgCurRevisionId
} = mw.config.get();
var COMMON_SUMMARIES_LABEL = wgULS("常用编辑摘要", "常用編輯摘要");
var COMMON_SUMMARIES = [wgULS("修正语法", "修正語法"), wgULS("修正错字", "修正錯字"), wgULS("调整格式", "調整格式"), wgULS("移除破坏", "移除破壞"), wgULS("移除测试", "移除測試")];
if (!wgCurRevisionId) {
  COMMON_SUMMARIES = [wgULS("新页面", "新頁面"), ...COMMON_SUMMARIES];
}
var ARTICLE_SUMMARIES = [wgULS("扩写条目", "擴寫條目"), wgULS("调整来源", "調整來源"), wgULS("调整分类", "調整分類"), wgULS("调整链接", "调整連結"), wgULS("删除无来源内容", "刪除無來源內容"), wgULS("恢复移除的内容", "恢復移除的內容")];
var TALKPAGE_SUMMARIES = [wgULS("回复", "回覆"), wgULS("评论", "評論"), wgULS("意见", "意見"), wgULS("请求", "請求")];
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue2 = require("vue");
var SummaryDropdown_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "SummaryDropdown",
  props: {
    label: {
      type: String,
      required: true
    },
    summaries: {
      type: Array,
      required: true
    },
    onSelect: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const menuItems = (0, import_vue2.computed)(() => props.summaries.map((summary) => ({
      value: summary,
      label: summary
    })));
    const selectSummary = (summary) => {
      if (typeof summary === "string") {
        props.onSelect(summary);
      }
    };
    const __returned__ = {
      props,
      menuItems,
      selectSummary,
      get CdxSelect() {
        return import_codex.CdxSelect;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue3 = require("vue");
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxSelect"], {
    selected: null,
    "menu-items": $setup.menuItems,
    "default-label": $props.label,
    "onUpdate:selected": $setup.selectSummary
  }, null, 8, ["menu-items", "default-label"]);
}
//! src/DefaultSummaries/modules/util/SummaryDropdown.vue
SummaryDropdown_default.render = render;
SummaryDropdown_default.__file = "src\\DefaultSummaries\\modules\\util\\SummaryDropdown.vue";
var SummaryDropdown_default2 = SummaryDropdown_default;
//! src/DefaultSummaries/modules/util/generateSummaryDropdown.ts
var import_vue4 = require("vue");
var generateSummaryDropdown = ($wpSummary) => {
  const {
    wgNamespaceNumber
  } = mw.config.get();
  let summaries = COMMON_SUMMARIES;
  if (wgNamespaceNumber === 0) {
    summaries = summaries.concat(ARTICLE_SUMMARIES);
  } else if (wgNamespaceNumber % 2 !== 0 && wgNamespaceNumber !== 3) {
    summaries = summaries.concat(TALKPAGE_SUMMARIES);
  } else if (wgNamespaceNumber === 302) {
    summaries = summaries.concat(ARTICLE_SUMMARIES);
  }
  const root = document.createElement("div");
  root.id = dropdownId;
  (0, import_vue4.createApp)(SummaryDropdown_default2, {
    label: COMMON_SUMMARIES_LABEL,
    summaries,
    onSelect: (summary) => {
      var _$wpSummary$val;
      const originSummary = (_$wpSummary$val = $wpSummary.val()) !== null && _$wpSummary$val !== void 0 ? _$wpSummary$val : "";
      $wpSummary.val(originSummary.trim() ? "".concat(originSummary, " ").concat(summary) : summary).trigger("change");
    }
  }).mount(root);
  return $(root);
};
//! src/DefaultSummaries/modules/processVisualEditor.ts
var processVisualEditor = () => {
  if (mw.config.get(configKeyVe)) {
    return;
  }
  const {
    target
  } = window.ve.init;
  const {
    saveDialog
  } = target;
  const {
    $saveOptions
  } = saveDialog;
  if (!$saveOptions.length) {
    return;
  }
  mw.config.set(configKeyVe, true);
  const $dropdowns = generateSummaryDropdown(target.saveDialog.editSummaryInput.$input);
  if (!saveDialog.$element.find("#".concat(dropdownId)).length) {
    $saveOptions.before($dropdowns);
  }
  mw.hook("ve.activationComplete").add(() => {
    if (mw.config.get(configKeyVe)) {
      mw.config.set(configKeyVe, false);
    }
  });
};
//! src/DefaultSummaries/modules/processWikiEditor.ts
var processWikiEditor = ($editForm) => {
  if (mw.config.get(configKey)) {
    return;
  }
  mw.config.set(configKey, true);
  const $editCheckboxes = $editForm.find(".editCheckboxes");
  if (!$editCheckboxes.length) {
    return;
  }
  const $dropdowns = generateSummaryDropdown($editForm.find("input[name=wpSummary]"));
  $dropdowns.css({
    "padding-bottom": "1em",
    width: "48%"
  });
  if (!$editForm.find("#".concat(dropdownId)).length) {
    $editCheckboxes.before($dropdowns);
  }
};
//! src/DefaultSummaries/DefaultSummaries.ts
void (0, import_ext_gadget.getBody)().then(function defaultSummaries() {
  mw.hook("wikipage.editform").add(($editForm) => {
    processWikiEditor($editForm);
  });
  mw.hook("ve.saveDialog.stateChanged").add(() => {
    processVisualEditor();
  });
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0RlZmF1bHRTdW1tYXJpZXMvRGVmYXVsdFN1bW1hcmllcy50cyIsICJzcmMvRGVmYXVsdFN1bW1hcmllcy9vcHRpb25zLmpzb24iLCAic3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy9tZXNzYWdlcy50cyIsICJkaXN0L0RlZmF1bHRTdW1tYXJpZXMvc3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy91dGlsL1N1bW1hcnlEcm9wZG93bi52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXEZ1cnJ5V2lraVxcRnVycnlXaWtpR2FkZ2V0c1xcc3JjXFxEZWZhdWx0U3VtbWFyaWVzXFxtb2R1bGVzXFx1dGlsXFxTdW1tYXJ5RHJvcGRvd24udnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy91dGlsL1N1bW1hcnlEcm9wZG93bi52dWUiLCAic3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy91dGlsL2dlbmVyYXRlU3VtbWFyeURyb3Bkb3duLnRzIiwgInNyYy9EZWZhdWx0U3VtbWFyaWVzL21vZHVsZXMvcHJvY2Vzc1Zpc3VhbEVkaXRvci50cyIsICJzcmMvRGVmYXVsdFN1bW1hcmllcy9tb2R1bGVzL3Byb2Nlc3NXaWtpRWRpdG9yLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQge2dldEJvZHl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzVmlzdWFsRWRpdG9yJztcbmltcG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzV2lraUVkaXRvcic7XG5cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gZGVmYXVsdFN1bW1hcmllcygpOiB2b2lkIHtcblx0bXcuaG9vaygnd2lraXBhZ2UuZWRpdGZvcm0nKS5hZGQoKCRlZGl0Rm9ybSk6IHZvaWQgPT4ge1xuXHRcdHByb2Nlc3NXaWtpRWRpdG9yKCRlZGl0Rm9ybSk7XG5cdH0pO1xuXG5cdG13Lmhvb2soJ3ZlLnNhdmVEaWFsb2cuc3RhdGVDaGFuZ2VkJykuYWRkKCgpOiB2b2lkID0+IHtcblx0XHRwcm9jZXNzVmlzdWFsRWRpdG9yKCk7XG5cdH0pO1xufSk7XG4iLCAie1xuXHRcImNvbmZpZ0tleVwiOiBcImdhZGdldC1EZWZhdWx0U3VtbWFyaWVzX19Jbml0aWFsaXplZFwiLFxuXHRcImNvbmZpZ0tleVZlXCI6IFwiZ2FkZ2V0LURlZmF1bHRTdW1tYXJpZXNfX0luaXRpYWxpemVkX19WRVwiLFxuXHRcImRyb3Bkb3duSWRcIjogXCJlZGl0Zm9ybV9kZWZhdWx0X3N1bW1hcnlcIlxufVxuIiwgImNvbnN0IHt3Z1VMU30gPSB3aW5kb3c7XG5jb25zdCB7d2dDdXJSZXZpc2lvbklkfSA9IG13LmNvbmZpZy5nZXQoKTtcblxuY29uc3QgQ09NTU9OX1NVTU1BUklFU19MQUJFTDogc3RyaW5nID0gd2dVTFMoJ+W4uOeUqOe8lui+keaRmOimgScsICfluLjnlKjnt6jovK/mkZjopoEnKTtcblxubGV0IENPTU1PTl9TVU1NQVJJRVM6IHN0cmluZ1tdID0gW1xuXHR3Z1VMUygn5L+u5q2j6K+t5rOVJywgJ+S/ruato+iqnuazlScpLFxuXHR3Z1VMUygn5L+u5q2j6ZSZ5a2XJywgJ+S/ruato+mMr+WtlycpLFxuXHR3Z1VMUygn6LCD5pW05qC85byPJywgJ+iqv+aVtOagvOW8jycpLFxuXHR3Z1VMUygn56e76Zmk56C05Z2PJywgJ+enu+mZpOegtOWjnicpLFxuXHR3Z1VMUygn56e76Zmk5rWL6K+VJywgJ+enu+mZpOa4rOippicpLFxuXTtcblxuaWYgKCF3Z0N1clJldmlzaW9uSWQpIHtcblx0Q09NTU9OX1NVTU1BUklFUyA9IFt3Z1VMUygn5paw6aG16Z2iJywgJ+aWsOmggemdoicpLCAuLi5DT01NT05fU1VNTUFSSUVTXTtcbn1cblxuY29uc3QgQVJUSUNMRV9TVU1NQVJJRVM6IHN0cmluZ1tdID0gW1xuXHR3Z1VMUygn5omp5YaZ5p2h55uuJywgJ+aTtOWvq+aineebricpLFxuXHR3Z1VMUygn6LCD5pW05p2l5rqQJywgJ+iqv+aVtOS+hua6kCcpLFxuXHR3Z1VMUygn6LCD5pW05YiG57G7JywgJ+iqv+aVtOWIhumhnicpLFxuXHR3Z1VMUygn6LCD5pW06ZO+5o6lJywgJ+iwg+aVtOmAo+e1kCcpLFxuXHR3Z1VMUygn5Yig6Zmk5peg5p2l5rqQ5YaF5a65JywgJ+WIqumZpOeEoeS+hua6kOWFp+WuuScpLFxuXHR3Z1VMUygn5oGi5aSN56e76Zmk55qE5YaF5a65JywgJ+aBouW+qeenu+mZpOeahOWFp+WuuScpLFxuXTtcblxuY29uc3QgVEFMS1BBR0VfU1VNTUFSSUVTOiBzdHJpbmdbXSA9IFtcblx0d2dVTFMoJ+WbnuWkjScsICflm57opoYnKSxcblx0d2dVTFMoJ+ivhOiuuicsICfoqZXoq5YnKSxcblx0d2dVTFMoJ+aEj+ingScsICfmhI/oposnKSxcblx0d2dVTFMoJ+ivt+axgicsICfoq4vmsYInKSxcbl07XG5cbmV4cG9ydCB7Q09NTU9OX1NVTU1BUklFU19MQUJFTCwgQ09NTU9OX1NVTU1BUklFUywgQVJUSUNMRV9TVU1NQVJJRVMsIFRBTEtQQUdFX1NVTU1BUklFU307XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4U2VsZWN0LCB0eXBlIE1lbnVJdGVtRGF0YX0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQge2NvbXB1dGVkfSBmcm9tICd2dWUnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0bGFiZWw6IHN0cmluZztcblx0c3VtbWFyaWVzOiBzdHJpbmdbXTtcblx0b25TZWxlY3Q6IChzdW1tYXJ5OiBzdHJpbmcpID0+IHZvaWQ7XG59PigpO1xuXG5jb25zdCBtZW51SXRlbXMgPSBjb21wdXRlZDxNZW51SXRlbURhdGFbXT4oKCkgPT5cblx0cHJvcHMuc3VtbWFyaWVzLm1hcCgoc3VtbWFyeSkgPT4gKHtcblx0XHR2YWx1ZTogc3VtbWFyeSxcblx0XHRsYWJlbDogc3VtbWFyeSxcblx0fSkpXG4pO1xuXG5jb25zdCBzZWxlY3RTdW1tYXJ5ID0gKHN1bW1hcnk6IHN0cmluZyB8IG51bWJlciB8IG51bGwpOiB2b2lkID0+IHtcblx0aWYgKHR5cGVvZiBzdW1tYXJ5ID09PSAnc3RyaW5nJykge1xuXHRcdHByb3BzLm9uU2VsZWN0KHN1bW1hcnkpO1xuXHR9XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1zZWxlY3QgOnNlbGVjdGVkPVwibnVsbFwiIDptZW51LWl0ZW1zPVwibWVudUl0ZW1zXCIgOmRlZmF1bHQtbGFiZWw9XCJsYWJlbFwiIEB1cGRhdGU6c2VsZWN0ZWQ9XCJzZWxlY3RTdW1tYXJ5XCIgLz5cbjwvdGVtcGxhdGU+XG4iLCAiaW1wb3J0IHsgb3BlbkJsb2NrIGFzIF9vcGVuQmxvY2ssIGNyZWF0ZUJsb2NrIGFzIF9jcmVhdGVCbG9jayB9IGZyb20gXCJ2dWVcIlxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyKF9jdHgsIF9jYWNoZSwgJHByb3BzLCAkc2V0dXAsICRkYXRhLCAkb3B0aW9ucykge1xuICByZXR1cm4gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUJsb2NrKCRzZXR1cFtcIkNkeFNlbGVjdFwiXSwge1xuICAgIHNlbGVjdGVkOiBudWxsLFxuICAgIFwibWVudS1pdGVtc1wiOiAkc2V0dXAubWVudUl0ZW1zLFxuICAgIFwiZGVmYXVsdC1sYWJlbFwiOiAkcHJvcHMubGFiZWwsXG4gICAgXCJvblVwZGF0ZTpzZWxlY3RlZFwiOiAkc2V0dXAuc2VsZWN0U3VtbWFyeVxuICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBbXCJtZW51LWl0ZW1zXCIsIFwiZGVmYXVsdC1sYWJlbFwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcRGVmYXVsdFN1bW1hcmllc1xcXFxtb2R1bGVzXFxcXHV0aWxcXFxcU3VtbWFyeURyb3Bkb3duLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXERlZmF1bHRTdW1tYXJpZXNcXFxcbW9kdWxlc1xcXFx1dGlsXFxcXFN1bW1hcnlEcm9wZG93bi52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxEZWZhdWx0U3VtbWFyaWVzXFxcXG1vZHVsZXNcXFxcdXRpbFxcXFxTdW1tYXJ5RHJvcGRvd24udnVlXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge0FSVElDTEVfU1VNTUFSSUVTLCBDT01NT05fU1VNTUFSSUVTLCBDT01NT05fU1VNTUFSSUVTX0xBQkVMLCBUQUxLUEFHRV9TVU1NQVJJRVN9IGZyb20gJy4uL21lc3NhZ2VzJztcbmltcG9ydCBTdW1tYXJ5RHJvcGRvd24gZnJvbSAnLi9TdW1tYXJ5RHJvcGRvd24udnVlJztcbmltcG9ydCB7Y3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuXG5jb25zdCBnZW5lcmF0ZVN1bW1hcnlEcm9wZG93biA9ICgkd3BTdW1tYXJ5OiBKUXVlcnkpOiBKUXVlcnkgPT4ge1xuXHRjb25zdCB7d2dOYW1lc3BhY2VOdW1iZXJ9ID0gbXcuY29uZmlnLmdldCgpO1xuXHRsZXQgc3VtbWFyaWVzID0gQ09NTU9OX1NVTU1BUklFUztcblxuXHRpZiAod2dOYW1lc3BhY2VOdW1iZXIgPT09IDApIHtcblx0XHRzdW1tYXJpZXMgPSBzdW1tYXJpZXMuY29uY2F0KEFSVElDTEVfU1VNTUFSSUVTKTtcblx0fSBlbHNlIGlmICh3Z05hbWVzcGFjZU51bWJlciAlIDIgIT09IDAgJiYgd2dOYW1lc3BhY2VOdW1iZXIgIT09IDMpIHtcblx0XHRzdW1tYXJpZXMgPSBzdW1tYXJpZXMuY29uY2F0KFRBTEtQQUdFX1NVTU1BUklFUyk7XG5cdH0gZWxzZSBpZiAod2dOYW1lc3BhY2VOdW1iZXIgPT09IDMwMikge1xuXHRcdHN1bW1hcmllcyA9IHN1bW1hcmllcy5jb25jYXQoQVJUSUNMRV9TVU1NQVJJRVMpO1xuXHR9XG5cblx0Y29uc3Qgcm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRyb290LmlkID0gT1BUSU9OUy5kcm9wZG93bklkO1xuXHRjcmVhdGVBcHAoU3VtbWFyeURyb3Bkb3duLCB7XG5cdFx0bGFiZWw6IENPTU1PTl9TVU1NQVJJRVNfTEFCRUwsXG5cdFx0c3VtbWFyaWVzLFxuXHRcdG9uU2VsZWN0OiAoc3VtbWFyeTogc3RyaW5nKTogdm9pZCA9PiB7XG5cdFx0XHRjb25zdCBvcmlnaW5TdW1tYXJ5ID0gKCR3cFN1bW1hcnkudmFsKCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAnJztcblx0XHRcdCR3cFN1bW1hcnkudmFsKG9yaWdpblN1bW1hcnkudHJpbSgpID8gYCR7b3JpZ2luU3VtbWFyeX0gJHtzdW1tYXJ5fWAgOiBzdW1tYXJ5KS50cmlnZ2VyKCdjaGFuZ2UnKTtcblx0XHR9LFxuXHR9KS5tb3VudChyb290KTtcblxuXHRyZXR1cm4gJChyb290KTtcbn07XG5cbmV4cG9ydCB7Z2VuZXJhdGVTdW1tYXJ5RHJvcGRvd259O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnfi9EZWZhdWx0U3VtbWFyaWVzL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2dlbmVyYXRlU3VtbWFyeURyb3Bkb3dufSBmcm9tICcuL3V0aWwvZ2VuZXJhdGVTdW1tYXJ5RHJvcGRvd24nO1xuXG5jb25zdCBwcm9jZXNzVmlzdWFsRWRpdG9yID0gKCk6IHZvaWQgPT4ge1xuXHQvLyBHdWFyZCBhZ2FpbnN0IGRvdWJsZSBpbmNsdXNpb25zXG5cdGlmIChtdy5jb25maWcuZ2V0KE9QVElPTlMuY29uZmlnS2V5VmUpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3Qge3RhcmdldH0gPSB3aW5kb3cudmUuaW5pdDtcblx0Y29uc3Qge3NhdmVEaWFsb2d9ID0gdGFyZ2V0O1xuXHRjb25zdCB7JHNhdmVPcHRpb25zfSA9IHNhdmVEaWFsb2c7XG5cdGlmICghJHNhdmVPcHRpb25zLmxlbmd0aCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdC8vIFNldCBndWFyZFxuXHRtdy5jb25maWcuc2V0KE9QVElPTlMuY29uZmlnS2V5VmUsIHRydWUpO1xuXG5cdGNvbnN0ICRkcm9wZG93bnM6IEpRdWVyeSA9IGdlbmVyYXRlU3VtbWFyeURyb3Bkb3duKHRhcmdldC5zYXZlRGlhbG9nLmVkaXRTdW1tYXJ5SW5wdXQuJGlucHV0KTtcblxuXHRpZiAoIXNhdmVEaWFsb2cuJGVsZW1lbnQuZmluZChgIyR7T1BUSU9OUy5kcm9wZG93bklkfWApLmxlbmd0aCkge1xuXHRcdCRzYXZlT3B0aW9ucy5iZWZvcmUoJGRyb3Bkb3ducyk7XG5cdH1cblxuXHQvLyBSZWluaXRpYWxpemF0aW9uIGlzIHJlcXVpcmVkIGZvciBzd2l0Y2hpbmcgYmV0d2VlbiBWaXN1YWxFZGl0b3IgYW5kIE5ldyBXaWtpdGV4dCBFZGl0b3IgKDIwMTcpXG5cdG13Lmhvb2soJ3ZlLmFjdGl2YXRpb25Db21wbGV0ZScpLmFkZCgoKSA9PiB7XG5cdFx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXlWZSkpIHtcblx0XHRcdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXlWZSwgZmFsc2UpO1xuXHRcdH1cblx0fSk7XG59O1xuXG5leHBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnfi9EZWZhdWx0U3VtbWFyaWVzL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2dlbmVyYXRlU3VtbWFyeURyb3Bkb3dufSBmcm9tICcuL3V0aWwvZ2VuZXJhdGVTdW1tYXJ5RHJvcGRvd24nO1xuXG5jb25zdCBwcm9jZXNzV2lraUVkaXRvciA9ICgkZWRpdEZvcm06IEpRdWVyeTxIVE1MRWxlbWVudD4pOiB2b2lkID0+IHtcblx0Ly8gR3VhcmQgYWdhaW5zdCBkb3VibGUgaW5jbHVzaW9uc1xuXHRpZiAobXcuY29uZmlnLmdldChPUFRJT05TLmNvbmZpZ0tleSkpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHQvLyBTZXQgZ3VhcmRcblx0bXcuY29uZmlnLnNldChPUFRJT05TLmNvbmZpZ0tleSwgdHJ1ZSk7XG5cblx0Y29uc3QgJGVkaXRDaGVja2JveGVzOiBKUXVlcnkgPSAkZWRpdEZvcm0uZmluZCgnLmVkaXRDaGVja2JveGVzJyk7XG5cdGlmICghJGVkaXRDaGVja2JveGVzLmxlbmd0aCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGNvbnN0ICRkcm9wZG93bnM6IEpRdWVyeSA9IGdlbmVyYXRlU3VtbWFyeURyb3Bkb3duKCRlZGl0Rm9ybS5maW5kKCdpbnB1dFtuYW1lPXdwU3VtbWFyeV0nKSk7XG5cblx0JGRyb3Bkb3ducy5jc3Moe1xuXHRcdCdwYWRkaW5nLWJvdHRvbSc6ICcxZW0nLFxuXHRcdHdpZHRoOiAnNDglJyxcblx0fSk7XG5cblx0aWYgKCEkZWRpdEZvcm0uZmluZChgIyR7T1BUSU9OUy5kcm9wZG93bklkfWApLmxlbmd0aCkge1xuXHRcdCRlZGl0Q2hlY2tib3hlcy5iZWZvcmUoJGRyb3Bkb3ducyk7XG5cdH1cbn07XG5cbmV4cG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9O1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsb0JBQXNCQyxRQUFBLGlCQUFBOztBQ0NyQixJQUFBQyxZQUFhO0FBQ2IsSUFBQUMsY0FBZTtBQUNmLElBQUFDLGFBQWM7O0FDSGYsSUFBTTtFQUFDQztBQUFLLElBQUlDO0FBQ2hCLElBQU07RUFBQ0M7QUFBZSxJQUFJQyxHQUFHQyxPQUFPQyxJQUFJO0FBRXhDLElBQU1DLHlCQUFpQ04sTUFBTSxVQUFVLFFBQVE7QUFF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QWlCMUMsVUFBVSxDQUFFLEVBQUU2RCxRQUFRO0FBQ3JEWSxvQkFBZ0JMLE9BQU9MLFVBQVU7RUFDbEM7QUFDRDs7QVJ2QkEsTUFBQSxHQUFLbkUsa0JBQUFnRixTQUFRLEVBQUVDLEtBQUssU0FBU0MsbUJBQXlCO0FBQ3JEMUUsS0FBR2lFLEtBQUssbUJBQW1CLEVBQUVDLElBQUtFLGVBQW9CO0FBQ3JERCxzQkFBa0JDLFNBQVM7RUFDNUIsQ0FBQztBQUVEcEUsS0FBR2lFLEtBQUssNEJBQTRCLEVBQUVDLElBQUksTUFBWTtBQUNyRGYsd0JBQW9CO0VBQ3JCLENBQUM7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfZXh0X2dhZGdldCIsICJyZXF1aXJlIiwgImNvbmZpZ0tleSIsICJjb25maWdLZXlWZSIsICJkcm9wZG93bklkIiwgIndnVUxTIiwgIndpbmRvdyIsICJ3Z0N1clJldmlzaW9uSWQiLCAibXciLCAiY29uZmlnIiwgImdldCIsICJDT01NT05fU1VNTUFSSUVTX0xBQkVMIiwgIkNPTU1PTl9TVU1NQVJJRVMiLCAiQVJUSUNMRV9TVU1NQVJJRVMiLCAiVEFMS1BBR0VfU1VNTUFSSUVTIiwgImltcG9ydF9jb2RleCIsICJpbXBvcnRfdnVlMiIsICJwcm9wcyIsICJfX3Byb3BzIiwgIm1lbnVJdGVtcyIsICJjb21wdXRlZCIsICJzdW1tYXJpZXMiLCAibWFwIiwgInN1bW1hcnkiLCAidmFsdWUiLCAibGFiZWwiLCAic2VsZWN0U3VtbWFyeSIsICJvblNlbGVjdCIsICJpbXBvcnRfdnVlMyIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAic2VsZWN0ZWQiLCAiU3VtbWFyeURyb3Bkb3duX2RlZmF1bHQiLCAiX19maWxlIiwgIlN1bW1hcnlEcm9wZG93bl9kZWZhdWx0MiIsICJpbXBvcnRfdnVlNCIsICJnZW5lcmF0ZVN1bW1hcnlEcm9wZG93biIsICIkd3BTdW1tYXJ5IiwgIndnTmFtZXNwYWNlTnVtYmVyIiwgImNvbmNhdCIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiaWQiLCAiY3JlYXRlQXBwIiwgIl8kd3BTdW1tYXJ5JHZhbCIsICJvcmlnaW5TdW1tYXJ5IiwgInZhbCIsICJ0cmltIiwgInRyaWdnZXIiLCAibW91bnQiLCAiJCIsICJwcm9jZXNzVmlzdWFsRWRpdG9yIiwgInRhcmdldCIsICJ2ZSIsICJpbml0IiwgInNhdmVEaWFsb2ciLCAiJHNhdmVPcHRpb25zIiwgImxlbmd0aCIsICJzZXQiLCAiJGRyb3Bkb3ducyIsICJlZGl0U3VtbWFyeUlucHV0IiwgIiRpbnB1dCIsICIkZWxlbWVudCIsICJmaW5kIiwgImJlZm9yZSIsICJob29rIiwgImFkZCIsICJwcm9jZXNzV2lraUVkaXRvciIsICIkZWRpdEZvcm0iLCAiJGVkaXRDaGVja2JveGVzIiwgImNzcyIsICJ3aWR0aCIsICJnZXRCb2R5IiwgInRoZW4iLCAiZGVmYXVsdFN1bW1hcmllcyJdCn0K
