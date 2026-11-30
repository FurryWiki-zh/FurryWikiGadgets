/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/Editform_AiAssisted}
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

// dist/Editform_AiAssisted/Editform_AiAssisted.js
//! src/Editform_AiAssisted/Editform_AiAssisted.ts
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/Editform_AiAssisted/options.json
var changeTag = "AI_assisted";
var configKey = "gadget-Editform_AiAssisted__Initialized";
var configKeyVe = "gadget-Editform_AiAssisted__Initialized__VE";
var inputId = "editform_ai_assisted";
var targetWikiEditor = ".editCheckboxes .oo-ui-horizontalLayout";
var import_vue = require("vue");
var import_vue2 = require("vue");
var import_codex = require("@wikimedia/codex");
var AssistedCheckbox_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "AssistedCheckbox",
  props: {
    label: {
      type: String,
      required: true
    },
    onChange: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const selected = (0, import_vue2.ref)(false);
    (0, import_vue2.watch)(selected, props.onChange);
    const __returned__ = {
      props,
      selected,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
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
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxCheckbox"], {
    modelValue: $setup.selected,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.selected = $event)
  }, {
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
      (0, import_vue3.toDisplayString)($props.label),
      1
      /* TEXT */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["modelValue"]);
}
//! src/Editform_AiAssisted/modules/AssistedCheckbox.vue
AssistedCheckbox_default.render = render;
AssistedCheckbox_default.__file = "src\\Editform_AiAssisted\\modules\\AssistedCheckbox.vue";
var AssistedCheckbox_default2 = AssistedCheckbox_default;
//! src/Editform_AiAssisted/modules/processVisualEditor.ts
var import_vue4 = require("vue");
//! src/Editform_AiAssisted/modules/generateChangeTags.ts
var generateChangeTags = ({
  selected,
  originalChangeTags,
  changeTag: changeTag2
}) => {
  return selected ? "".concat(originalChangeTags, ",").concat(changeTag2) : originalChangeTags.replace(",".concat(changeTag2), "");
};
//! src/Editform_AiAssisted/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    AiAssisted: (0, import_ext_gadget.localize)({
      en: "This edited content was assisted by artificial intelligence",
      ja: "この編集内容は人工知能による支援を受けています",
      "zh-hans": "此编辑由人工智能（AI）辅助",
      "zh-hant": "此編輯由人工智能（AI）輔助"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/Editform_AiAssisted/modules/processVisualEditor.ts
var processVisualEditor = () => {
  if (mw.config.get(configKeyVe)) {
    return;
  }
  const {
    target
  } = window.ve.init;
  const {
    saveDialog,
    saveFields
  } = target;
  const {
    $saveCheckboxes
  } = saveDialog;
  if (!$saveCheckboxes.length) {
    return;
  }
  mw.config.set(configKeyVe, true);
  const onChange = (selected) => {
    var _saveFields$wpChangeT, _saveFields$wpChangeT2;
    const originalChangeTags = (_saveFields$wpChangeT = (_saveFields$wpChangeT2 = saveFields.wpChangeTags) === null || _saveFields$wpChangeT2 === void 0 ? void 0 : _saveFields$wpChangeT2.call(saveFields)) !== null && _saveFields$wpChangeT !== void 0 ? _saveFields$wpChangeT : "";
    saveFields.wpChangeTags = () => generateChangeTags({
      selected,
      originalChangeTags,
      changeTag
    });
  };
  if (!saveDialog.$element.find("#".concat(inputId)).length) {
    const root = document.createElement("div");
    root.id = inputId;
    $saveCheckboxes.append(root);
    (0, import_vue4.createApp)(AssistedCheckbox_default2, {
      label: getMessage("AiAssisted"),
      onChange
    }).mount(root);
  }
  mw.hook("ve.activationComplete").add(() => {
    if (mw.config.get(configKeyVe)) {
      mw.config.set(configKeyVe, false);
    }
  });
};
//! src/Editform_AiAssisted/modules/processWikiEditor.ts
var import_vue5 = require("vue");
var processWikiEditor = ({
  $body,
  $editForm
}) => {
  if (mw.config.get(configKey)) {
    return;
  }
  const $target = $editForm.find(targetWikiEditor);
  if (!$target.length) {
    return;
  }
  mw.config.set(configKey, true);
  let $wpChangeTags = $body.find("input[name=wpChangeTags]");
  if (!$wpChangeTags.length) {
    $wpChangeTags = $("<input>").attr({
      id: "wpChangeTags",
      name: "wpChangeTags",
      type: "hidden",
      value: ""
    });
    $body.find("#editform").append($wpChangeTags);
  }
  const onChange = (selected) => {
    var _$wpChangeTags$val$to, _$wpChangeTags$val;
    $wpChangeTags.val(generateChangeTags({
      selected,
      originalChangeTags: (_$wpChangeTags$val$to = (_$wpChangeTags$val = $wpChangeTags.val()) === null || _$wpChangeTags$val === void 0 ? void 0 : _$wpChangeTags$val.toString()) !== null && _$wpChangeTags$val$to !== void 0 ? _$wpChangeTags$val$to : "",
      changeTag
    }));
  };
  if (!$body.find("#".concat(inputId)).length) {
    const root = document.createElement("div");
    root.id = inputId;
    $target.append(root);
    (0, import_vue5.createApp)(AssistedCheckbox_default2, {
      label: getMessage("AiAssisted"),
      onChange
    }).mount(root);
  }
};
//! src/Editform_AiAssisted/Editform_AiAssisted.ts
void (0, import_ext_gadget2.getBody)().then(function editForm($body) {
  mw.hook("wikipage.editform").add(($editForm) => {
    processWikiEditor({
      $body,
      $editForm
    });
  });
  mw.hook("ve.saveDialog.stateChanged").add(() => {
    processVisualEditor();
  });
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0VkaXRmb3JtX0FpQXNzaXN0ZWQvRWRpdGZvcm1fQWlBc3Npc3RlZC50cyIsICJzcmMvRWRpdGZvcm1fQWlBc3Npc3RlZC9vcHRpb25zLmpzb24iLCAiZGlzdC9FZGl0Zm9ybV9BaUFzc2lzdGVkL3NyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvQXNzaXN0ZWRDaGVja2JveC52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXEZ1cnJ5V2lraVxcRnVycnlXaWtpR2FkZ2V0c1xcc3JjXFxFZGl0Zm9ybV9BaUFzc2lzdGVkXFxtb2R1bGVzXFxBc3Npc3RlZENoZWNrYm94LnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvQXNzaXN0ZWRDaGVja2JveC52dWUiLCAic3JjL0VkaXRmb3JtX0FpQXNzaXN0ZWQvbW9kdWxlcy9wcm9jZXNzVmlzdWFsRWRpdG9yLnRzIiwgInNyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvZ2VuZXJhdGVDaGFuZ2VUYWdzLnRzIiwgInNyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvaTE4bi50cyIsICJzcmMvRWRpdGZvcm1fQWlBc3Npc3RlZC9tb2R1bGVzL3Byb2Nlc3NXaWtpRWRpdG9yLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQge2dldEJvZHl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzVmlzdWFsRWRpdG9yJztcbmltcG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzV2lraUVkaXRvcic7XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEFJ6L6F5Yqp57yW6L6R54m55q6K5aOw5piOXG4gKi9cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gZWRpdEZvcm0oJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+KTogdm9pZCB7XG5cdG13Lmhvb2soJ3dpa2lwYWdlLmVkaXRmb3JtJykuYWRkKCgkZWRpdEZvcm0pOiB2b2lkID0+IHtcblx0XHRwcm9jZXNzV2lraUVkaXRvcih7XG5cdFx0XHQkYm9keSxcblx0XHRcdCRlZGl0Rm9ybSxcblx0XHR9KTtcblx0fSk7XG5cblx0bXcuaG9vaygndmUuc2F2ZURpYWxvZy5zdGF0ZUNoYW5nZWQnKS5hZGQoKCk6IHZvaWQgPT4ge1xuXHRcdHByb2Nlc3NWaXN1YWxFZGl0b3IoKTtcblx0fSk7XG59KTtcbiIsICJ7XG5cdFwiY2hhbmdlVGFnXCI6IFwiQUlfYXNzaXN0ZWRcIixcblx0XCJjb25maWdLZXlcIjogXCJnYWRnZXQtRWRpdGZvcm1fQWlBc3Npc3RlZF9fSW5pdGlhbGl6ZWRcIixcblx0XCJjb25maWdLZXlWZVwiOiBcImdhZGdldC1FZGl0Zm9ybV9BaUFzc2lzdGVkX19Jbml0aWFsaXplZF9fVkVcIixcblx0XCJpbnB1dElkXCI6IFwiZWRpdGZvcm1fYWlfYXNzaXN0ZWRcIixcblx0XCJ0YXJnZXRXaWtpRWRpdG9yXCI6IFwiLmVkaXRDaGVja2JveGVzIC5vby11aS1ob3Jpem9udGFsTGF5b3V0XCJcbn1cbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtyZWYsIHdhdGNofSBmcm9tICd2dWUnO1xuaW1wb3J0IHtDZHhDaGVja2JveH0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuXHRsYWJlbDogc3RyaW5nO1xuXHRvbkNoYW5nZTogKHNlbGVjdGVkOiBib29sZWFuKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3Qgc2VsZWN0ZWQgPSByZWYoZmFsc2UpO1xuXG53YXRjaChzZWxlY3RlZCwgcHJvcHMub25DaGFuZ2UpO1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwic2VsZWN0ZWRcIj57eyBsYWJlbCB9fTwvY2R4LWNoZWNrYm94PlxuPC90ZW1wbGF0ZT5cbiIsICJpbXBvcnQgeyB0b0Rpc3BsYXlTdHJpbmcgYXMgX3RvRGlzcGxheVN0cmluZywgY3JlYXRlVGV4dFZOb2RlIGFzIF9jcmVhdGVUZXh0Vk5vZGUsIHdpdGhDdHggYXMgX3dpdGhDdHgsIG9wZW5CbG9jayBhcyBfb3BlbkJsb2NrLCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlcihfY3R4LCBfY2FjaGUsICRwcm9wcywgJHNldHVwLCAkZGF0YSwgJG9wdGlvbnMpIHtcbiAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVCbG9jaygkc2V0dXBbXCJDZHhDaGVja2JveFwiXSwge1xuICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5zZWxlY3RlZCxcbiAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzBdIHx8IChfY2FjaGVbMF0gPSAkZXZlbnQgPT4gKCgkc2V0dXAuc2VsZWN0ZWQpID0gJGV2ZW50KSlcbiAgfSwge1xuICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkcHJvcHMubGFiZWwpLCAxIC8qIFRFWFQgKi8pXG4gICAgXSksXG4gICAgXzogMSAvKiBTVEFCTEUgKi9cbiAgfSwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcRWRpdGZvcm1fQWlBc3Npc3RlZFxcXFxtb2R1bGVzXFxcXEFzc2lzdGVkQ2hlY2tib3gudnVlP3R5cGU9c2NyaXB0XCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcRWRpdGZvcm1fQWlBc3Npc3RlZFxcXFxtb2R1bGVzXFxcXEFzc2lzdGVkQ2hlY2tib3gudnVlP3R5cGU9dGVtcGxhdGVcIjsgc2NyaXB0LnJlbmRlciA9IHJlbmRlcjtzY3JpcHQuX19maWxlID0gXCJzcmNcXFxcRWRpdGZvcm1fQWlBc3Npc3RlZFxcXFxtb2R1bGVzXFxcXEFzc2lzdGVkQ2hlY2tib3gudnVlXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJ34vRWRpdGZvcm1fQWlBc3Npc3RlZC9vcHRpb25zLmpzb24nO1xuaW1wb3J0IEFzc2lzdGVkQ2hlY2tib3ggZnJvbSAnLi9Bc3Npc3RlZENoZWNrYm94LnZ1ZSc7XG5pbXBvcnQge2NyZWF0ZUFwcH0gZnJvbSAndnVlJztcbmltcG9ydCB7Z2VuZXJhdGVDaGFuZ2VUYWdzfSBmcm9tICcuL2dlbmVyYXRlQ2hhbmdlVGFncyc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4vaTE4bic7XG5cbmNvbnN0IHByb2Nlc3NWaXN1YWxFZGl0b3IgPSAoKTogdm9pZCA9PiB7XG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXlWZSkpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCB7dGFyZ2V0fSA9IHdpbmRvdy52ZS5pbml0O1xuXHRjb25zdCB7c2F2ZURpYWxvZywgc2F2ZUZpZWxkc30gPSB0YXJnZXQ7XG5cdGNvbnN0IHskc2F2ZUNoZWNrYm94ZXN9ID0gc2F2ZURpYWxvZztcblx0aWYgKCEkc2F2ZUNoZWNrYm94ZXMubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Ly8gU2V0IGd1YXJkXG5cdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXlWZSwgdHJ1ZSk7XG5cblx0Y29uc3Qgb25DaGFuZ2UgPSAoc2VsZWN0ZWQ6IGJvb2xlYW4pOiB2b2lkID0+IHtcblx0XHRjb25zdCBvcmlnaW5hbENoYW5nZVRhZ3MgPSBzYXZlRmllbGRzLndwQ2hhbmdlVGFncz8uKCkgPz8gJyc7XG5cdFx0c2F2ZUZpZWxkcy53cENoYW5nZVRhZ3MgPSAoKTogc3RyaW5nID0+XG5cdFx0XHRnZW5lcmF0ZUNoYW5nZVRhZ3Moe1xuXHRcdFx0XHRzZWxlY3RlZCxcblx0XHRcdFx0b3JpZ2luYWxDaGFuZ2VUYWdzLFxuXHRcdFx0XHRjaGFuZ2VUYWc6IE9QVElPTlMuY2hhbmdlVGFnLFxuXHRcdFx0fSk7XG5cdH07XG5cblx0aWYgKCFzYXZlRGlhbG9nLiRlbGVtZW50LmZpbmQoYCMke09QVElPTlMuaW5wdXRJZH1gKS5sZW5ndGgpIHtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0cm9vdC5pZCA9IE9QVElPTlMuaW5wdXRJZDtcblx0XHQkc2F2ZUNoZWNrYm94ZXMuYXBwZW5kKHJvb3QpO1xuXHRcdGNyZWF0ZUFwcChBc3Npc3RlZENoZWNrYm94LCB7XG5cdFx0XHRsYWJlbDogZ2V0TWVzc2FnZSgnQWlBc3Npc3RlZCcpLFxuXHRcdFx0b25DaGFuZ2UsXG5cdFx0fSkubW91bnQocm9vdCk7XG5cdH1cblxuXHQvLyBSZWluaXRpYWxpemF0aW9uIGlzIHJlcXVpcmVkIGZvciBzd2l0Y2hpbmcgYmV0d2VlbiBWaXN1YWxFZGl0b3IgYW5kIE5ldyBXaWtpdGV4dCBFZGl0b3IgKDIwMTcpXG5cdG13Lmhvb2soJ3ZlLmFjdGl2YXRpb25Db21wbGV0ZScpLmFkZCgoKSA9PiB7XG5cdFx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXlWZSkpIHtcblx0XHRcdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXlWZSwgZmFsc2UpO1xuXHRcdH1cblx0fSk7XG59O1xuXG5leHBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9O1xuIiwgImNvbnN0IGdlbmVyYXRlQ2hhbmdlVGFncyA9ICh7XG5cdHNlbGVjdGVkLFxuXHRvcmlnaW5hbENoYW5nZVRhZ3MsXG5cdGNoYW5nZVRhZyxcbn06IHtcblx0c2VsZWN0ZWQ6IGJvb2xlYW47XG5cdG9yaWdpbmFsQ2hhbmdlVGFnczogc3RyaW5nO1xuXHRjaGFuZ2VUYWc6IHN0cmluZztcbn0pOiBzdHJpbmcgPT4ge1xuXHRyZXR1cm4gc2VsZWN0ZWQgPyBgJHtvcmlnaW5hbENoYW5nZVRhZ3N9LCR7Y2hhbmdlVGFnfWAgOiBvcmlnaW5hbENoYW5nZVRhZ3MucmVwbGFjZShgLCR7Y2hhbmdlVGFnfWAsICcnKTtcbn07XG5cbmV4cG9ydCB7Z2VuZXJhdGVDaGFuZ2VUYWdzfTtcbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0QWlBc3Npc3RlZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdUaGlzIGVkaXRlZCBjb250ZW50IHdhcyBhc3Npc3RlZCBieSBhcnRpZmljaWFsIGludGVsbGlnZW5jZScsXG5cdFx0XHRqYTogJ+OBk+OBrue3qOmbhuWGheWuueOBr+S6uuW3peefpeiDveOBq+OCiOOCi+aUr+aPtOOCkuWPl+OBkeOBpuOBhOOBvuOBmScsXG5cdFx0XHQnemgtaGFucyc6ICfmraTnvJbovpHnlLHkurrlt6Xmmbrog73vvIhBSe+8iei+heWKqScsXG5cdFx0XHQnemgtaGFudCc6ICfmraTnt6jovK/nlLHkurrlt6Xmmbrog73vvIhBSe+8iei8lOWKqScsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCAnLi9wcm9jZXNzV2lraUVkaXRvci5sZXNzJztcbmltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnfi9FZGl0Zm9ybV9BaUFzc2lzdGVkL29wdGlvbnMuanNvbic7XG5pbXBvcnQgQXNzaXN0ZWRDaGVja2JveCBmcm9tICcuL0Fzc2lzdGVkQ2hlY2tib3gudnVlJztcbmltcG9ydCB7Y3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtnZW5lcmF0ZUNoYW5nZVRhZ3N9IGZyb20gJy4vZ2VuZXJhdGVDaGFuZ2VUYWdzJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgcHJvY2Vzc1dpa2lFZGl0b3IgPSAoeyRib2R5LCAkZWRpdEZvcm19OiB7JGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+OyAkZWRpdEZvcm0/OiBKUXVlcnl9KTogdm9pZCA9PiB7XG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXkpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgJHRhcmdldDogSlF1ZXJ5ID0gKCRlZGl0Rm9ybSBhcyBKUXVlcnkpLmZpbmQoT1BUSU9OUy50YXJnZXRXaWtpRWRpdG9yKTtcblx0aWYgKCEkdGFyZ2V0Lmxlbmd0aCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXksIHRydWUpO1xuXG5cdGxldCAkd3BDaGFuZ2VUYWdzOiBKUXVlcnkgPSAkYm9keS5maW5kKCdpbnB1dFtuYW1lPXdwQ2hhbmdlVGFnc10nKTtcblx0aWYgKCEkd3BDaGFuZ2VUYWdzLmxlbmd0aCkge1xuXHRcdCR3cENoYW5nZVRhZ3MgPSAkKCc8aW5wdXQ+JykuYXR0cih7XG5cdFx0XHRpZDogJ3dwQ2hhbmdlVGFncycsXG5cdFx0XHRuYW1lOiAnd3BDaGFuZ2VUYWdzJyxcblx0XHRcdHR5cGU6ICdoaWRkZW4nLFxuXHRcdFx0dmFsdWU6ICcnLFxuXHRcdH0pO1xuXHRcdCRib2R5LmZpbmQoJyNlZGl0Zm9ybScpLmFwcGVuZCgkd3BDaGFuZ2VUYWdzKTtcblx0fVxuXG5cdGNvbnN0IG9uQ2hhbmdlID0gKHNlbGVjdGVkOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdFx0JHdwQ2hhbmdlVGFncy52YWwoXG5cdFx0XHRnZW5lcmF0ZUNoYW5nZVRhZ3Moe1xuXHRcdFx0XHRzZWxlY3RlZCxcblx0XHRcdFx0b3JpZ2luYWxDaGFuZ2VUYWdzOiAkd3BDaGFuZ2VUYWdzLnZhbCgpPy50b1N0cmluZygpID8/ICcnLFxuXHRcdFx0XHRjaGFuZ2VUYWc6IE9QVElPTlMuY2hhbmdlVGFnLFxuXHRcdFx0fSlcblx0XHQpO1xuXHR9O1xuXG5cdGlmICghJGJvZHkuZmluZChgIyR7T1BUSU9OUy5pbnB1dElkfWApLmxlbmd0aCkge1xuXHRcdGNvbnN0IHJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRyb290LmlkID0gT1BUSU9OUy5pbnB1dElkO1xuXHRcdCR0YXJnZXQuYXBwZW5kKHJvb3QpO1xuXHRcdGNyZWF0ZUFwcChBc3Npc3RlZENoZWNrYm94LCB7XG5cdFx0XHRsYWJlbDogZ2V0TWVzc2FnZSgnQWlBc3Npc3RlZCcpLFxuXHRcdFx0b25DaGFuZ2UsXG5cdFx0fSkubW91bnQocm9vdCk7XG5cdH1cbn07XG5cbmV4cG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9O1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxxQkFBc0JDLFFBQUEsaUJBQUE7O0FDQ3JCLElBQUFDLFlBQWE7QUFDYixJQUFBQyxZQUFhO0FBQ2IsSUFBQUMsY0FBZTtBQUNmLElBQUFDLFVBQVc7QUFDWCxJQUFBQyxtQkFBb0I7O0FDSnJCLElBQUFDLGNBQXlCTixRQUFBLEtBQUE7QUFDekIsSUFBQU8sZUFBMEJQLFFBQUEsa0JBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRTFCLFVBQU1RLFFBQVFDO0FBS2QsVUFBTUMsWUFBQSxHQUFXSixZQUFBSyxLQUFJLEtBQUs7QUFFMUIsS0FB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a0I7TUFDM0JKLE9BQU9rQixXQUFXLFlBQVk7TUFDOUJuQztJQUNELENBQUMsRUFBRThELE1BQU1OLElBQUk7RUFDZDtBQUNEOztBUjNDQSxNQUFBLEdBQUt0RSxtQkFBQThGLFNBQVEsRUFBRUMsS0FBSyxTQUFTQyxTQUFTZixPQUFzQztBQUMzRTdCLEtBQUd5QixLQUFLLG1CQUFtQixFQUFFQyxJQUFLSSxlQUFvQjtBQUNyREYsc0JBQWtCO01BQ2pCQztNQUNBQztJQUNELENBQUM7RUFDRixDQUFDO0FBRUQ5QixLQUFHeUIsS0FBSyw0QkFBNEIsRUFBRUMsSUFBSSxNQUFZO0FBQ3JEM0Isd0JBQW9CO0VBQ3JCLENBQUM7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfZXh0X2dhZGdldDIiLCAicmVxdWlyZSIsICJjaGFuZ2VUYWciLCAiY29uZmlnS2V5IiwgImNvbmZpZ0tleVZlIiwgImlucHV0SWQiLCAidGFyZ2V0V2lraUVkaXRvciIsICJpbXBvcnRfdnVlMiIsICJpbXBvcnRfY29kZXgiLCAicHJvcHMiLCAiX19wcm9wcyIsICJzZWxlY3RlZCIsICJyZWYiLCAid2F0Y2giLCAib25DaGFuZ2UiLCAiaW1wb3J0X3Z1ZTMiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgIm1vZGVsVmFsdWUiLCAiJGV2ZW50IiwgImRlZmF1bHQiLCAid2l0aEN0eCIsICJjcmVhdGVUZXh0Vk5vZGUiLCAidG9EaXNwbGF5U3RyaW5nIiwgImxhYmVsIiwgIl8iLCAiQXNzaXN0ZWRDaGVja2JveF9kZWZhdWx0IiwgIl9fZmlsZSIsICJBc3Npc3RlZENoZWNrYm94X2RlZmF1bHQyIiwgImltcG9ydF92dWU0IiwgImdlbmVyYXRlQ2hhbmdlVGFncyIsICJvcmlnaW5hbENoYW5nZVRhZ3MiLCAiY2hhbmdlVGFnMiIsICJjb25jYXQiLCAicmVwbGFjZSIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJnZXRJMThuTWVzc2FnZXMiLCAiQWlBc3Npc3RlZCIsICJsb2NhbGl6ZSIsICJlbiIsICJqYSIsICJpMThuTWVzc2FnZXMiLCAiZ2V0TWVzc2FnZSIsICJrZXkiLCAicHJvY2Vzc1Zpc3VhbEVkaXRvciIsICJtdyIsICJjb25maWciLCAiZ2V0IiwgInRhcmdldCIsICJ3aW5kb3ciLCAidmUiLCAiaW5pdCIsICJzYXZlRGlhbG9nIiwgInNhdmVGaWVsZHMiLCAiJHNhdmVDaGVja2JveGVzIiwgImxlbmd0aCIsICJzZXQiLCAiX3NhdmVGaWVsZHMkd3BDaGFuZ2VUIiwgIl9zYXZlRmllbGRzJHdwQ2hhbmdlVDIiLCAid3BDaGFuZ2VUYWdzIiwgImNhbGwiLCAiJGVsZW1lbnQiLCAiZmluZCIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiaWQiLCAiYXBwZW5kIiwgImNyZWF0ZUFwcCIsICJtb3VudCIsICJob29rIiwgImFkZCIsICJpbXBvcnRfdnVlNSIsICJwcm9jZXNzV2lraUVkaXRvciIsICIkYm9keSIsICIkZWRpdEZvcm0iLCAiJHRhcmdldCIsICIkd3BDaGFuZ2VUYWdzIiwgIiQiLCAiYXR0ciIsICJuYW1lIiwgInR5cGUiLCAidmFsdWUiLCAiXyR3cENoYW5nZVRhZ3MkdmFsJHRvIiwgIl8kd3BDaGFuZ2VUYWdzJHZhbCIsICJ2YWwiLCAidG9TdHJpbmciLCAiZ2V0Qm9keSIsICJ0aGVuIiwgImVkaXRGb3JtIl0KfQo=
