/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/VerifyToEdit}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/VerifyToEdit}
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

// dist/VerifyToEdit/VerifyToEdit.js
//! src/VerifyToEdit/VerifyToEdit.ts
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/VerifyToEdit/modules/initDialog.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var VerifyDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "VerifyDialog",
  props: {
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    verifyLabel: {
      type: String,
      required: true
    },
    helpLabel: {
      type: String,
      required: true
    },
    cancelLabel: {
      type: String,
      required: true
    },
    onVerify: {
      type: Function,
      required: true
    },
    onHelp: {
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
    const verify = () => {
      close();
      props.onVerify();
    };
    const help = () => {
      close();
      props.onHelp();
    };
    const __returned__ = {
      props,
      close,
      handleOpenChange,
      verify,
      help,
      get CdxButton() {
        return import_codex.CdxButton;
      },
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
var import_vue2 = require("vue");
var _hoisted_1 = {
  class: "gadget-verify-to-edit__actions"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $props.title,
    "primary-action": {
      label: $props.verifyLabel,
      actionType: "progressive"
    },
    "default-action": {
      label: $props.cancelLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.close,
    onPrimary: $setup.verify
  }, {
    default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createElementVNode)(
      "p",
      null,
      (0, import_vue2.toDisplayString)($props.message),
      1
      /* TEXT */
    ), (0, import_vue2.createElementVNode)("div", _hoisted_1, [(0, import_vue2.createVNode)($setup["CdxButton"], {
      weight: "normal",
      action: "progressive",
      onClick: $setup.help
    }, {
      default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createTextVNode)(
        (0, import_vue2.toDisplayString)($props.helpLabel),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    })])]),
    _: 1
    /* STABLE */
  }, 8, ["title", "primary-action", "default-action"]);
}
//! src/VerifyToEdit/modules/VerifyDialog.vue
VerifyDialog_default.render = render;
VerifyDialog_default.__file = "src\\VerifyToEdit\\modules\\VerifyDialog.vue";
VerifyDialog_default.__scopeId = "data-v-383e7fa1";
var VerifyDialog_default2 = VerifyDialog_default;
//! src/VerifyToEdit/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    Cancel: (0, import_ext_gadget.localize)({
      en: "Remind me later",
      "zh-hans": "暂不确认",
      "zh-hant": "暫不確認"
    }),
    Edit: (0, import_ext_gadget.localize)({
      en: "Edit",
      "zh-hans": "编辑",
      "zh-hant": "編輯"
    }),
    Help: (0, import_ext_gadget.localize)({
      en: "Learn more",
      "zh-hans": "了解详情",
      "zh-hant": "了解詳情"
    }),
    Verify: (0, import_ext_gadget.localize)({
      en: "Confirm your email address",
      "zh-hans": "确认电子邮箱",
      "zh-hant": "確認電子郵箱"
    }),
    DialogTitle: (0, import_ext_gadget.localize)({
      en: "Confirm your email address",
      "zh-hans": "完成电子邮箱确认",
      "zh-hant": "完成電子郵箱確認"
    }),
    DialogMessage: (0, import_ext_gadget.localize)({
      en: "You have logged in, but your email address has not been confirmed yet. To help reduce vandalism, you must confirm your email address before editing.",
      "zh-hans": "您已登录福瑞百科，但暂未确认电子邮箱。基于减少破坏的目的，在开始编辑前，您必须完成电子邮箱确认。",
      "zh-hant": "您已登錄福瑞百科，但暫未確認電子郵箱。基於減少破壞的目的，在開始編輯前，您必須完成電子郵箱確認。"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/VerifyToEdit/modules/initDialog.ts
var {
  skin,
  wgAction
} = mw.config.get();
var isCitizen = skin === "citizen";
var helpURL = mw.util.getUrl("Project:百科章程");
var verifyURL = mw.util.getUrl("Special:ConfirmEmail");
var openDialog = () => {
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
  app = (0, import_vue3.createApp)(VerifyDialog_default2, {
    title: getMessage("DialogTitle"),
    message: getMessage("DialogMessage"),
    verifyLabel: getMessage("Verify"),
    helpLabel: getMessage("Help"),
    cancelLabel: getMessage("Cancel"),
    onVerify: () => {
      location.href = verifyURL;
    },
    onHelp: () => {
      location.href = helpURL;
    },
    onClose: close
  });
  app.mount(root);
};
var initDialog = ($body) => {
  const $caViewsource = $body.find("#ca-viewsource");
  if ($caViewsource.length) {
    const editIcon = isCitizen ? '<span class="citizen-ui-icon mw-ui-icon-wikimedia-edit"></span>' : "";
    $caViewsource.attr("id", "ca-edit").find("a").attr("aria-label", getMessage("DialogMessage")).html(editIcon + (isCitizen ? "<span>".concat(getMessage("Edit"), "</span>") : getMessage("Edit"))).on("click", (event) => {
      event.preventDefault();
      openDialog();
    });
    if (isCitizen) {
      $caViewsource.find("a").removeClass("cdx-button--weight-quiet").addClass("cdx-button--weight-primary cdx-button--action-progressive");
    }
  }
  if (["edit", "submit"].includes(wgAction) && !mw.config.get("wgUserEmailConfirmed")) {
    openDialog();
  }
};
//! src/VerifyToEdit/VerifyToEdit.ts
void (0, import_ext_gadget2.getBody)().then(function loginToEdit($body) {
  const {
    wgUserEmailConfirmed,
    wgUserName
  } = mw.config.get();
  if (!wgUserName) {
    return;
  }
  if (wgUserEmailConfirmed) {
    return;
  }
  if ((0, import_ext_gadget2.userIsInGroup)(["bot", "responsibleoperator"])) {
    return;
  }
  initDialog($body);
});

})();

/* </nowiki> */

