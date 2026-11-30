/**
 * SPDX-License-Identifier: MIT + CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 * _addText: '{{Gadget Header|license=MIT|attribution=Diskdance, Lt2818}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-PreviewWithVariant.js}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/PreviewWithVariant}
 * @license MIT {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-PreviewWithVariant.js}
 * @license CC-BY-SA-4.0 {@link https://furrywiki.org.cn/wiki/H:CC-BY-SA-4.0}
 */

/**
 * Copyright Diskdance, Lt2818
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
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

// dist/PreviewWithVariant/PreviewWithVariant.js
//! src/PreviewWithVariant/options.json
var configKey = "gadget-PreviewWithVariant__Initialized";
//! src/PreviewWithVariant/modules/processWikiEditor.ts
var import_ext_gadget = require("ext.gadget.Util");
//! src/PreviewWithVariant/modules/constant.ts
var VARIANTS = [{
  data: "zh",
  label: window.wgULS("不转换", "不轉換")
}, {
  data: "zh-hans",
  label: "简体"
}, {
  data: "zh-hant",
  label: "繁體"
}, {
  data: "zh-cn",
  label: "中国大陆简体"
}, {
  data: "zh-hk",
  label: "中國香港繁體"
}, {
  data: "zh-mo",
  label: "中國澳門繁體"
}, {
  data: "zh-my",
  label: "马来西亚简体"
}, {
  data: "zh-sg",
  label: "新加坡简体"
}, {
  data: "zh-tw",
  label: "中國臺灣繁體"
}];
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue2 = require("vue");
var VariantControls_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "VariantControls",
  props: {
    initialEnabled: {
      type: Boolean,
      required: true
    },
    initialVariant: {
      type: String,
      required: true
    },
    variants: {
      type: Array,
      required: true
    },
    checkboxLabel: {
      type: String,
      required: true
    },
    selectLabel: {
      type: String,
      required: true
    },
    onVariantChange: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    const props = __props;
    const enabled = (0, import_vue2.ref)(props.initialEnabled);
    const selectedVariant = (0, import_vue2.ref)(props.initialVariant);
    const menuItems = (0, import_vue2.computed)(() => props.variants);
    (0, import_vue2.watch)(selectedVariant, (variant) => {
      if (variant !== null) {
        props.onVariantChange(variant);
      }
    });
    const getSelectedVariant = () => {
      var _selectedVariant$valu;
      return enabled.value ? (_selectedVariant$valu = selectedVariant.value) !== null && _selectedVariant$valu !== void 0 ? _selectedVariant$valu : void 0 : void 0;
    };
    __expose({
      getSelectedVariant
    });
    const __returned__ = {
      props,
      enabled,
      selectedVariant,
      menuItems,
      getSelectedVariant,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
      },
      get CdxField() {
        return import_codex.CdxField;
      },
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
var _hoisted_1 = {
  id: "pwv-area"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("div", _hoisted_1, [(0, import_vue3.createVNode)($setup["CdxCheckbox"], {
    modelValue: $setup.enabled,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.enabled = $event),
    class: "pwv-variant-switch"
  }, {
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
      (0, import_vue3.toDisplayString)($props.checkboxLabel),
      1
      /* TEXT */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxField"], {
    class: "pwv-variant-select"
  }, {
    label: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
      (0, import_vue3.toDisplayString)($props.selectLabel),
      1
      /* TEXT */
    )]),
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createVNode)($setup["CdxSelect"], {
      selected: $setup.selectedVariant,
      "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.selectedVariant = $event),
      "menu-items": $setup.menuItems,
      disabled: !$setup.enabled
    }, null, 8, ["selected", "menu-items", "disabled"])]),
    _: 1
    /* STABLE */
  })]);
}
//! src/PreviewWithVariant/modules/VariantControls.vue
VariantControls_default.render = render;
VariantControls_default.__file = "src\\PreviewWithVariant\\modules\\VariantControls.vue";
VariantControls_default.__scopeId = "data-v-f153747f";
var VariantControls_default2 = VariantControls_default;
//! src/PreviewWithVariant/modules/processWikiEditor.ts
var import_vue4 = require("vue");
var processWikiEditor = ($editForm) => {
  if (mw.config.get(configKey)) {
    return;
  }
  const {
    wgPageContentModel,
    wgUserVariant
  } = mw.config.get();
  const $templateSandboxPreview = $editForm.find('input[name="wpTemplateSandboxPreview"]');
  if (wgPageContentModel !== "wikitext" && !$templateSandboxPreview.length) {
    return;
  }
  const $layout = $editForm.find(".editCheckboxes .oo-ui-horizontalLayout");
  if (!$layout.length) {
    return;
  }
  mw.config.set(configKey, true);
  const uriVariant = mw.util.getParamValue("variant");
  const initialVariant = wgUserVariant || uriVariant || mw.user.options.get("variant");
  const root = document.createElement("div");
  root.id = "mw-editpage-pwv";
  $layout.append(root);
  const app = (0, import_vue4.createApp)(VariantControls_default2, {
    initialEnabled: Boolean(uriVariant),
    initialVariant,
    variants: VARIANTS.map(({
      data,
      label
    }) => ({
      value: data,
      label
    })),
    checkboxLabel: window.wgULS("预览字词转换", "預覽字詞轉換"),
    selectLabel: window.wgULS("使用该语言变体显示预览：", "使用該語言變體顯示預覽："),
    onVariantChange: (selectedVariant) => {
      mw.config.set("wgUserVariant", selectedVariant);
    }
  });
  const controls = app.mount(root);
  const manipulateActionUrl = () => {
    const selectedVariant = controls.getSelectedVariant();
    const originalAction = $editForm.attr("action");
    if (selectedVariant && originalAction) {
      $editForm.attr("action", new import_ext_gadget.MwUri(originalAction).extend({
        variant: selectedVariant
      }).getRelativePath());
    }
  };
  const manipulateVariantConfig = () => {
    mw.config.set("wgUserVariant", controls.getSelectedVariant() || mw.user.options.get("variant"));
  };
  $editForm.find("input[name=wpPreview]").on("click", mw.user.options.get("uselivepreview") ? manipulateVariantConfig : manipulateActionUrl);
  $templateSandboxPreview.on("click", manipulateActionUrl);
};
//! src/PreviewWithVariant/PreviewWithVariant.ts
(function previewWithVariants() {
  mw.hook("wikipage.editform").add(($editForm) => {
    processWikiEditor($editForm);
  });
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1ByZXZpZXdXaXRoVmFyaWFudC9vcHRpb25zLmpzb24iLCAic3JjL1ByZXZpZXdXaXRoVmFyaWFudC9tb2R1bGVzL3Byb2Nlc3NXaWtpRWRpdG9yLnRzIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvbW9kdWxlcy9jb25zdGFudC50cyIsICJkaXN0L1ByZXZpZXdXaXRoVmFyaWFudC9zcmMvUHJldmlld1dpdGhWYXJpYW50L21vZHVsZXMvVmFyaWFudENvbnRyb2xzLnZ1ZSIsICJzZmMtdGVtcGxhdGU6RTpcXGdoUmVwb1xcRnVycnlXaWtpXFxGdXJyeVdpa2lHYWRnZXRzXFxzcmNcXFByZXZpZXdXaXRoVmFyaWFudFxcbW9kdWxlc1xcVmFyaWFudENvbnRyb2xzLnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvbW9kdWxlcy9WYXJpYW50Q29udHJvbHMudnVlIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvUHJldmlld1dpdGhWYXJpYW50LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ7XG5cdFwiY29uZmlnS2V5XCI6IFwiZ2FkZ2V0LVByZXZpZXdXaXRoVmFyaWFudF9fSW5pdGlhbGl6ZWRcIlxufVxuIiwgImltcG9ydCAnLi9wcm9jZXNzV2lraUVkaXRvci5sZXNzJztcbmltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7TXdVcml9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge1ZBUklBTlRTfSBmcm9tICcuL2NvbnN0YW50JztcbmltcG9ydCBWYXJpYW50Q29udHJvbHMgZnJvbSAnLi9WYXJpYW50Q29udHJvbHMudnVlJztcbmltcG9ydCB7Y3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuXG5pbnRlcmZhY2UgVmFyaWFudENvbnRyb2xzSW5zdGFuY2Uge1xuXHRnZXRTZWxlY3RlZFZhcmlhbnQ6ICgpID0+IHN0cmluZyB8IHVuZGVmaW5lZDtcbn1cblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gQWRkIGEgXCJQcmV2aWV3IHdpdGggdmFyaWFudFwiIG9wdGlvbiB0byB0aGUgZWRpdCBmb3JtLlxuICpcbiAqIEBwYXJhbSB7SlF1ZXJ5fSAkZWRpdEZvcm1cbiAqL1xuY29uc3QgcHJvY2Vzc1dpa2lFZGl0b3IgPSAoJGVkaXRGb3JtOiBKUXVlcnk8SFRNTEVsZW1lbnQ+KTogdm9pZCA9PiB7XG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXkpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3Qge3dnUGFnZUNvbnRlbnRNb2RlbCwgd2dVc2VyVmFyaWFudH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cdGNvbnN0ICR0ZW1wbGF0ZVNhbmRib3hQcmV2aWV3OiBKUXVlcnkgPSAkZWRpdEZvcm0uZmluZCgnaW5wdXRbbmFtZT1cIndwVGVtcGxhdGVTYW5kYm94UHJldmlld1wiXScpO1xuXG5cdC8vIEl0IGlzIHBvc3NpYmxlIHRoYXQgYSB1c2VyIHdhbnQgdG8gcHJldmlldyBhIHBhZ2Ugd2l0aCBhIG5vbi13aWtpdGV4dCBtb2R1bGVcblx0Ly8gRG8gbm90IHJldHVybiBpbiB0aGlzIGNhc2Vcblx0aWYgKHdnUGFnZUNvbnRlbnRNb2RlbCAhPT0gJ3dpa2l0ZXh0JyAmJiAhJHRlbXBsYXRlU2FuZGJveFByZXZpZXcubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgJGxheW91dDogSlF1ZXJ5ID0gJGVkaXRGb3JtLmZpbmQoJy5lZGl0Q2hlY2tib3hlcyAub28tdWktaG9yaXpvbnRhbExheW91dCcpO1xuXHRpZiAoISRsYXlvdXQubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0bXcuY29uZmlnLnNldChPUFRJT05TLmNvbmZpZ0tleSwgdHJ1ZSk7XG5cblx0Y29uc3QgdXJpVmFyaWFudDogc3RyaW5nIHwgbnVsbCA9IG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgndmFyaWFudCcpO1xuXHRjb25zdCBpbml0aWFsVmFyaWFudCA9ICh3Z1VzZXJWYXJpYW50IHx8IHVyaVZhcmlhbnQgfHwgbXcudXNlci5vcHRpb25zLmdldCgndmFyaWFudCcpKSBhcyBzdHJpbmc7XG5cdGNvbnN0IHJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0cm9vdC5pZCA9ICdtdy1lZGl0cGFnZS1wd3YnO1xuXHQkbGF5b3V0LmFwcGVuZChyb290KTtcblx0Y29uc3QgYXBwID0gY3JlYXRlQXBwKFZhcmlhbnRDb250cm9scywge1xuXHRcdGluaXRpYWxFbmFibGVkOiBCb29sZWFuKHVyaVZhcmlhbnQpLFxuXHRcdGluaXRpYWxWYXJpYW50LFxuXHRcdHZhcmlhbnRzOiBWQVJJQU5UUy5tYXAoKHtkYXRhLCBsYWJlbH0pID0+ICh7dmFsdWU6IGRhdGEsIGxhYmVsfSkpLFxuXHRcdGNoZWNrYm94TGFiZWw6IHdpbmRvdy53Z1VMUygn6aKE6KeI5a2X6K+N6L2s5o2iJywgJ+mgkOimveWtl+ipnui9ieaPmycpLFxuXHRcdHNlbGVjdExhYmVsOiB3aW5kb3cud2dVTFMoJ+S9v+eUqOivpeivreiogOWPmOS9k+aYvuekuumihOiniO+8micsICfkvb/nlKjoqbLoqp7oqIDororpq5Tpoa/npLrpoJDopr3vvJonKSxcblx0XHRvblZhcmlhbnRDaGFuZ2U6IChzZWxlY3RlZFZhcmlhbnQ6IHN0cmluZyk6IHZvaWQgPT4ge1xuXHRcdFx0bXcuY29uZmlnLnNldCgnd2dVc2VyVmFyaWFudCcsIHNlbGVjdGVkVmFyaWFudCk7XG5cdFx0fSxcblx0fSk7XG5cdGNvbnN0IGNvbnRyb2xzID0gYXBwLm1vdW50KHJvb3QpIGFzIHVua25vd24gYXMgVmFyaWFudENvbnRyb2xzSW5zdGFuY2U7XG5cblx0Y29uc3QgbWFuaXB1bGF0ZUFjdGlvblVybCA9ICgpOiB2b2lkID0+IHtcblx0XHRjb25zdCBzZWxlY3RlZFZhcmlhbnQ6IHN0cmluZyB8IHVuZGVmaW5lZCA9IGNvbnRyb2xzLmdldFNlbGVjdGVkVmFyaWFudCgpO1xuXHRcdGNvbnN0IG9yaWdpbmFsQWN0aW9uOiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkZWRpdEZvcm0uYXR0cignYWN0aW9uJyk7XG5cdFx0aWYgKHNlbGVjdGVkVmFyaWFudCAmJiBvcmlnaW5hbEFjdGlvbikge1xuXHRcdFx0JGVkaXRGb3JtLmF0dHIoXG5cdFx0XHRcdCdhY3Rpb24nLFxuXHRcdFx0XHRuZXcgTXdVcmkob3JpZ2luYWxBY3Rpb24pXG5cdFx0XHRcdFx0LmV4dGVuZCh7XG5cdFx0XHRcdFx0XHR2YXJpYW50OiBzZWxlY3RlZFZhcmlhbnQsXG5cdFx0XHRcdFx0fSlcblx0XHRcdFx0XHQuZ2V0UmVsYXRpdmVQYXRoKClcblx0XHRcdCk7XG5cdFx0fVxuXHR9O1xuXG5cdGNvbnN0IG1hbmlwdWxhdGVWYXJpYW50Q29uZmlnID0gKCk6IHZvaWQgPT4ge1xuXHRcdG13LmNvbmZpZy5zZXQoJ3dnVXNlclZhcmlhbnQnLCBjb250cm9scy5nZXRTZWxlY3RlZFZhcmlhbnQoKSB8fCAobXcudXNlci5vcHRpb25zLmdldCgndmFyaWFudCcpIGFzIHN0cmluZykpO1xuXHR9O1xuXG5cdCRlZGl0Rm9ybVxuXHRcdC5maW5kKCdpbnB1dFtuYW1lPXdwUHJldmlld10nKVxuXHRcdC5vbignY2xpY2snLCBtdy51c2VyLm9wdGlvbnMuZ2V0KCd1c2VsaXZlcHJldmlldycpID8gbWFuaXB1bGF0ZVZhcmlhbnRDb25maWcgOiBtYW5pcHVsYXRlQWN0aW9uVXJsKTtcblxuXHQkdGVtcGxhdGVTYW5kYm94UHJldmlldy5vbignY2xpY2snLCBtYW5pcHVsYXRlQWN0aW9uVXJsKTtcbn07XG5cbmV4cG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9O1xuIiwgImNvbnN0IFZBUklBTlRTOiB7XG5cdGRhdGE6IHN0cmluZztcblx0bGFiZWw6IHN0cmluZztcbn1bXSA9IFtcblx0e1xuXHRcdGRhdGE6ICd6aCcsXG5cdFx0bGFiZWw6IHdpbmRvdy53Z1VMUygn5LiN6L2s5o2iJywgJ+S4jei9ieaPmycpLFxuXHR9LFxuXHR7XG5cdFx0ZGF0YTogJ3poLWhhbnMnLFxuXHRcdGxhYmVsOiAn566A5L2TJyxcblx0fSxcblx0e1xuXHRcdGRhdGE6ICd6aC1oYW50Jyxcblx0XHRsYWJlbDogJ+e5gemrlCcsXG5cdH0sXG5cdHtcblx0XHRkYXRhOiAnemgtY24nLFxuXHRcdGxhYmVsOiAn5Lit5Zu95aSn6ZmG566A5L2TJyxcblx0fSxcblx0e1xuXHRcdGRhdGE6ICd6aC1oaycsXG5cdFx0bGFiZWw6ICfkuK3lnIvpppnmuK/nuYHpq5QnLFxuXHR9LFxuXHR7XG5cdFx0ZGF0YTogJ3poLW1vJyxcblx0XHRsYWJlbDogJ+S4reWci+a+s+mWgOe5gemrlCcsXG5cdH0sXG5cdHtcblx0XHRkYXRhOiAnemgtbXknLFxuXHRcdGxhYmVsOiAn6ams5p2l6KW/5Lqa566A5L2TJyxcblx0fSxcblx0e1xuXHRcdGRhdGE6ICd6aC1zZycsXG5cdFx0bGFiZWw6ICfmlrDliqDlnaHnroDkvZMnLFxuXHR9LFxuXHR7XG5cdFx0ZGF0YTogJ3poLXR3Jyxcblx0XHRsYWJlbDogJ+S4reWci+iHuueBo+e5gemrlCcsXG5cdH0sXG5dO1xuXG5leHBvcnQge1ZBUklBTlRTfTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhDaGVja2JveCwgQ2R4RmllbGQsIENkeFNlbGVjdCwgdHlwZSBNZW51SXRlbURhdGF9IGZyb20gJ0B3aWtpbWVkaWEvY29kZXgnO1xuaW1wb3J0IHtjb21wdXRlZCwgcmVmLCB3YXRjaH0gZnJvbSAndnVlJztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdGluaXRpYWxFbmFibGVkOiBib29sZWFuO1xuXHRpbml0aWFsVmFyaWFudDogc3RyaW5nO1xuXHR2YXJpYW50czogTWVudUl0ZW1EYXRhW107XG5cdGNoZWNrYm94TGFiZWw6IHN0cmluZztcblx0c2VsZWN0TGFiZWw6IHN0cmluZztcblx0b25WYXJpYW50Q2hhbmdlOiAodmFyaWFudDogc3RyaW5nKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgZW5hYmxlZCA9IHJlZihwcm9wcy5pbml0aWFsRW5hYmxlZCk7XG5jb25zdCBzZWxlY3RlZFZhcmlhbnQgPSByZWY8c3RyaW5nIHwgbnVsbD4ocHJvcHMuaW5pdGlhbFZhcmlhbnQpO1xuY29uc3QgbWVudUl0ZW1zID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMudmFyaWFudHMpO1xuXG53YXRjaChzZWxlY3RlZFZhcmlhbnQsICh2YXJpYW50KSA9PiB7XG5cdGlmICh2YXJpYW50ICE9PSBudWxsKSB7XG5cdFx0cHJvcHMub25WYXJpYW50Q2hhbmdlKHZhcmlhbnQpO1xuXHR9XG59KTtcblxuY29uc3QgZ2V0U2VsZWN0ZWRWYXJpYW50ID0gKCk6IHN0cmluZyB8IHVuZGVmaW5lZCA9PiAoZW5hYmxlZC52YWx1ZSA/IChzZWxlY3RlZFZhcmlhbnQudmFsdWUgPz8gdW5kZWZpbmVkKSA6IHVuZGVmaW5lZCk7XG5cbmRlZmluZUV4cG9zZSh7Z2V0U2VsZWN0ZWRWYXJpYW50fSk7XG48L3NjcmlwdD5cblxuPHRlbXBsYXRlPlxuXHQ8ZGl2IGlkPVwicHd2LWFyZWFcIj5cblx0XHQ8Y2R4LWNoZWNrYm94IHYtbW9kZWw9XCJlbmFibGVkXCIgY2xhc3M9XCJwd3YtdmFyaWFudC1zd2l0Y2hcIj57eyBjaGVja2JveExhYmVsIH19PC9jZHgtY2hlY2tib3g+XG5cdFx0PGNkeC1maWVsZCBjbGFzcz1cInB3di12YXJpYW50LXNlbGVjdFwiPlxuXHRcdFx0PHRlbXBsYXRlICNsYWJlbD57eyBzZWxlY3RMYWJlbCB9fTwvdGVtcGxhdGU+XG5cdFx0XHQ8Y2R4LXNlbGVjdCB2LW1vZGVsOnNlbGVjdGVkPVwic2VsZWN0ZWRWYXJpYW50XCIgOm1lbnUtaXRlbXM9XCJtZW51SXRlbXNcIiA6ZGlzYWJsZWQ9XCIhZW5hYmxlZFwiIC8+XG5cdFx0PC9jZHgtZmllbGQ+XG5cdDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlIHNjb3BlZCBsYW5nPVwibGVzc1wiPlxuI3B3di1hcmVhIHtcblx0ZGlzcGxheTogZmxleDtcblx0ZmxleC1mbG93OiByb3cgd3JhcDtcblx0YWxpZ24taXRlbXM6IGJhc2VsaW5lO1xuXHRnYXA6IDAuNzVlbTtcblxuXHQucHd2LXZhcmlhbnQtc3dpdGNoLFxuXHQucHd2LXZhcmlhbnQtc2VsZWN0IHtcblx0XHRkaXNwbGF5OiBmbGV4O1xuXHRcdGZsZXgtd3JhcDogd3JhcDtcblx0XHRhbGlnbi1pdGVtczogYmFzZWxpbmU7XG5cdFx0ZmxleC1iYXNpczogY29udGVudDtcblx0XHRtYXJnaW46IDA7XG5cdH1cblxuXHQuY2R4LWNoZWNrYm94IHtcblx0XHRtYXJnaW4tYm90dG9tOiAwO1xuXHR9XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCB7IHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgY3JlYXRlVk5vZGUgYXMgX2NyZWF0ZVZOb2RlLCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlRWxlbWVudEJsb2NrIGFzIF9jcmVhdGVFbGVtZW50QmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsgaWQ6IFwicHd2LWFyZWFcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4Q2hlY2tib3hcIl0sIHtcbiAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5lbmFibGVkLFxuICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVswXSB8fCAoX2NhY2hlWzBdID0gJGV2ZW50ID0+ICgoJHNldHVwLmVuYWJsZWQpID0gJGV2ZW50KSksXG4gICAgICBjbGFzczogXCJwd3YtdmFyaWFudC1zd2l0Y2hcIlxuICAgIH0sIHtcbiAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRwcm9wcy5jaGVja2JveExhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0sIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIl0pLFxuICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhGaWVsZFwiXSwgeyBjbGFzczogXCJwd3YtdmFyaWFudC1zZWxlY3RcIiB9LCB7XG4gICAgICBsYWJlbDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKF90b0Rpc3BsYXlTdHJpbmcoJHByb3BzLnNlbGVjdExhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgXSksXG4gICAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhTZWxlY3RcIl0sIHtcbiAgICAgICAgICBzZWxlY3RlZDogJHNldHVwLnNlbGVjdGVkVmFyaWFudCxcbiAgICAgICAgICBcIm9uVXBkYXRlOnNlbGVjdGVkXCI6IF9jYWNoZVsxXSB8fCAoX2NhY2hlWzFdID0gJGV2ZW50ID0+ICgoJHNldHVwLnNlbGVjdGVkVmFyaWFudCkgPSAkZXZlbnQpKSxcbiAgICAgICAgICBcIm1lbnUtaXRlbXNcIjogJHNldHVwLm1lbnVJdGVtcyxcbiAgICAgICAgICBkaXNhYmxlZDogISRzZXR1cC5lbmFibGVkXG4gICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcInNlbGVjdGVkXCIsIFwibWVudS1pdGVtc1wiLCBcImRpc2FibGVkXCJdKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0pXG4gIF0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXFByZXZpZXdXaXRoVmFyaWFudFxcXFxtb2R1bGVzXFxcXFZhcmlhbnRDb250cm9scy52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXFByZXZpZXdXaXRoVmFyaWFudFxcXFxtb2R1bGVzXFxcXFZhcmlhbnRDb250cm9scy52dWU/dHlwZT1zdHlsZSZpbmRleD0wXCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcUHJldmlld1dpdGhWYXJpYW50XFxcXG1vZHVsZXNcXFxcVmFyaWFudENvbnRyb2xzLnZ1ZT90eXBlPXRlbXBsYXRlXCI7IHNjcmlwdC5yZW5kZXIgPSByZW5kZXI7c2NyaXB0Ll9fZmlsZSA9IFwic3JjXFxcXFByZXZpZXdXaXRoVmFyaWFudFxcXFxtb2R1bGVzXFxcXFZhcmlhbnRDb250cm9scy52dWVcIjtzY3JpcHQuX19zY29wZUlkID0gXCJkYXRhLXYtZjE1Mzc0N2ZcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7IiwgImltcG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzV2lraUVkaXRvcic7XG5cbihmdW5jdGlvbiBwcmV2aWV3V2l0aFZhcmlhbnRzKCk6IHZvaWQge1xuXHRtdy5ob29rKCd3aWtpcGFnZS5lZGl0Zm9ybScpLmFkZCgoJGVkaXRGb3JtKTogdm9pZCA9PiB7XG5cdFx0cHJvY2Vzc1dpa2lFZGl0b3IoJGVkaXRGb3JtKTtcblx0fSk7XG59KSgpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztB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QVUsUUFBUTtJQUM5QzBDLGFBQWEzQyxPQUFPQyxNQUFNLGdCQUFnQixjQUFjO0lBQ3hEZSxpQkFBa0JQLHFCQUFrQztBQUNuRDRDLFNBQUdDLE9BQU9RLElBQUksaUJBQWlCckQsZUFBZTtJQUMvQztFQUNELENBQUM7QUFDRCxRQUFNbUUsV0FBV0osSUFBSUssTUFBTVQsSUFBSTtBQUUvQixRQUFNVSxzQkFBc0JBLE1BQVk7QUFDdkMsVUFBTXJFLGtCQUFzQ21FLFNBQVMzRCxtQkFBbUI7QUFDeEUsVUFBTThELGlCQUFxQzNCLFVBQVU0QixLQUFLLFFBQVE7QUFDbEUsUUFBSXZFLG1CQUFtQnNFLGdCQUFnQjtBQUN0QzNCLGdCQUFVNEIsS0FDVCxVQUNBLElBQUlyRixrQkFBQXNGLE1BQU1GLGNBQWMsRUFDdEJHLE9BQU87UUFDUG5FLFNBQVNOO01BQ1YsQ0FBQyxFQUNBMEUsZ0JBQWdCLENBQ25CO0lBQ0Q7RUFDRDtBQUVBLFFBQU1DLDBCQUEwQkEsTUFBWTtBQUMzQy9CLE9BQUdDLE9BQU9RLElBQUksaUJBQWlCYyxTQUFTM0QsbUJBQW1CLEtBQU1vQyxHQUFHYSxLQUFLQyxRQUFRWixJQUFJLFNBQVMsQ0FBWTtFQUMzRztBQUVBSCxZQUNFTyxLQUFLLHVCQUF1QixFQUM1QjBCLEdBQUcsU0FBU2hDLEdBQUdhLEtBQUtDLFFBQVFaLElBQUksZ0JBQWdCLElBQUk2QiwwQkFBMEJOLG1CQUFtQjtBQUVuR3BCLDBCQUF3QjJCLEdBQUcsU0FBU1AsbUJBQW1CO0FBQ3hEOztDSzdFQyxTQUFTUSxzQkFBNEI7QUFDckNqQyxLQUFHa0MsS0FBSyxtQkFBbUIsRUFBRUMsSUFBS3BDLGVBQW9CO0FBQ3JERCxzQkFBa0JDLFNBQVM7RUFDNUIsQ0FBQztBQUNGLEdBQUc7IiwKICAibmFtZXMiOiBbImNvbmZpZ0tleSIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJyZXF1aXJlIiwgIlZBUklBTlRTIiwgImRhdGEiLCAibGFiZWwiLCAid2luZG93IiwgIndnVUxTIiwgImltcG9ydF9jb2RleCIsICJpbXBvcnRfdnVlMiIsICJwcm9wcyIsICJfX3Byb3BzIiwgImVuYWJsZWQiLCAicmVmIiwgImluaXRpYWxFbmFibGVkIiwgInNlbGVjdGVkVmFyaWFudCIsICJpbml0aWFsVmFyaWFudCIsICJtZW51SXRlbXMiLCAiY29tcHV0ZWQiLCAidmFyaWFudHMiLCAid2F0Y2giLCAidmFyaWFudCIsICJvblZhcmlhbnRDaGFuZ2UiLCAiZ2V0U2VsZWN0ZWRWYXJpYW50IiwgIl9zZWxlY3RlZFZhcmlhbnQkdmFsdSIsICJ2YWx1ZSIsICJfX2V4cG9zZSIsICJpbXBvcnRfdnVlMyIsICJfaG9pc3RlZF8xIiwgImlkIiwgInJlbmRlciIsICJfY3R4IiwgIl9jYWNoZSIsICIkcHJvcHMiLCAiJHNldHVwIiwgIiRkYXRhIiwgIiRvcHRpb25zIiwgIm9wZW5CbG9jayIsICJjcmVhdGVFbGVtZW50QmxvY2siLCAiY3JlYXRlVk5vZGUiLCAibW9kZWxWYWx1ZSIsICIkZXZlbnQiLCAiY2xhc3MiLCAiZGVmYXVsdCIsICJ3aXRoQ3R4IiwgImNyZWF0ZVRleHRWTm9kZSIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiY2hlY2tib3hMYWJlbCIsICJfIiwgInNlbGVjdExhYmVsIiwgInNlbGVjdGVkIiwgImRpc2FibGVkIiwgIlZhcmlhbnRDb250cm9sc19kZWZhdWx0IiwgIl9fZmlsZSIsICJfX3Njb3BlSWQiLCAiVmFyaWFudENvbnRyb2xzX2RlZmF1bHQyIiwgImltcG9ydF92dWU0IiwgInByb2Nlc3NXaWtpRWRpdG9yIiwgIiRlZGl0Rm9ybSIsICJtdyIsICJjb25maWciLCAiZ2V0IiwgIndnUGFnZUNvbnRlbnRNb2RlbCIsICJ3Z1VzZXJWYXJpYW50IiwgIiR0ZW1wbGF0ZVNhbmRib3hQcmV2aWV3IiwgImZpbmQiLCAibGVuZ3RoIiwgIiRsYXlvdXQiLCAic2V0IiwgInVyaVZhcmlhbnQiLCAidXRpbCIsICJnZXRQYXJhbVZhbHVlIiwgInVzZXIiLCAib3B0aW9ucyIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiYXBwZW5kIiwgImFwcCIsICJjcmVhdGVBcHAiLCAiQm9vbGVhbiIsICJtYXAiLCAiY29udHJvbHMiLCAibW91bnQiLCAibWFuaXB1bGF0ZUFjdGlvblVybCIsICJvcmlnaW5hbEFjdGlvbiIsICJhdHRyIiwgIk13VXJpIiwgImV4dGVuZCIsICJnZXRSZWxhdGl2ZVBhdGgiLCAibWFuaXB1bGF0ZVZhcmlhbnRDb25maWciLCAib24iLCAicHJldmlld1dpdGhWYXJpYW50cyIsICJob29rIiwgImFkZCJdCn0K
