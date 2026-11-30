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

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1ZlcmlmeVRvRWRpdC9WZXJpZnlUb0VkaXQudHMiLCAic3JjL1ZlcmlmeVRvRWRpdC9tb2R1bGVzL2luaXREaWFsb2cudHMiLCAiZGlzdC9WZXJpZnlUb0VkaXQvc3JjL1ZlcmlmeVRvRWRpdC9tb2R1bGVzL1ZlcmlmeURpYWxvZy52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXEZ1cnJ5V2lraVxcRnVycnlXaWtpR2FkZ2V0c1xcc3JjXFxWZXJpZnlUb0VkaXRcXG1vZHVsZXNcXFZlcmlmeURpYWxvZy52dWU/dHlwZT10ZW1wbGF0ZSIsICJzcmMvVmVyaWZ5VG9FZGl0L21vZHVsZXMvVmVyaWZ5RGlhbG9nLnZ1ZSIsICJzcmMvVmVyaWZ5VG9FZGl0L21vZHVsZXMvaTE4bi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHtnZXRCb2R5LCB1c2VySXNJbkdyb3VwfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuaW1wb3J0IHtpbml0RGlhbG9nfSBmcm9tICcuL21vZHVsZXMvaW5pdERpYWxvZyc7XG5cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gbG9naW5Ub0VkaXQoJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+KTogdm9pZCB7XG5cdGNvbnN0IHt3Z1VzZXJFbWFpbENvbmZpcm1lZCwgd2dVc2VyTmFtZX0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0aWYgKCF3Z1VzZXJOYW1lKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Ly8g6YKu566x5bey56Gu6K6k55qE55So5oi355u05o6l5pS+6KGM77yM5peg6ZyA5by556qXXG5cdGlmICh3Z1VzZXJFbWFpbENvbmZpcm1lZCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGlmICh1c2VySXNJbkdyb3VwKFsnYm90JywgJ3Jlc3BvbnNpYmxlb3BlcmF0b3InXSkpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRpbml0RGlhbG9nKCRib2R5KTtcbn0pO1xuIiwgImltcG9ydCB7dHlwZSBBcHAgYXMgVnVlQXBwLCBjcmVhdGVBcHB9IGZyb20gJ3Z1ZSc7XG5pbXBvcnQgVmVyaWZ5RGlhbG9nIGZyb20gJy4vVmVyaWZ5RGlhbG9nLnZ1ZSc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4vaTE4bic7XG5cbmNvbnN0IHtza2luLCB3Z0FjdGlvbn0gPSBtdy5jb25maWcuZ2V0KCk7XG5jb25zdCBpc0NpdGl6ZW46IGJvb2xlYW4gPSBza2luID09PSAnY2l0aXplbic7XG5jb25zdCBoZWxwVVJMOiBzdHJpbmcgPSBtdy51dGlsLmdldFVybCgnUHJvamVjdDrnmb7np5Hnq6DnqIsnKTtcbmNvbnN0IHZlcmlmeVVSTDogc3RyaW5nID0gbXcudXRpbC5nZXRVcmwoJ1NwZWNpYWw6Q29uZmlybUVtYWlsJyk7XG5cbmNvbnN0IG9wZW5EaWFsb2cgPSAoKTogdm9pZCA9PiB7XG5cdGNvbnN0IHJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0ZG9jdW1lbnQuYm9keS5hcHBlbmQocm9vdCk7XG5cblx0bGV0IGFwcDogVnVlQXBwPEVsZW1lbnQ+IHwgbnVsbCA9IG51bGw7XG5cdGxldCBjbG9zZWQgPSBmYWxzZTtcblx0Y29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdFx0aWYgKGNsb3NlZCkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRjbG9zZWQgPSB0cnVlO1xuXHRcdGFwcD8udW5tb3VudCgpO1xuXHRcdHJvb3QucmVtb3ZlKCk7XG5cdH07XG5cblx0YXBwID0gY3JlYXRlQXBwKFZlcmlmeURpYWxvZywge1xuXHRcdHRpdGxlOiBnZXRNZXNzYWdlKCdEaWFsb2dUaXRsZScpLFxuXHRcdG1lc3NhZ2U6IGdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSxcblx0XHR2ZXJpZnlMYWJlbDogZ2V0TWVzc2FnZSgnVmVyaWZ5JyksXG5cdFx0aGVscExhYmVsOiBnZXRNZXNzYWdlKCdIZWxwJyksXG5cdFx0Y2FuY2VsTGFiZWw6IGdldE1lc3NhZ2UoJ0NhbmNlbCcpLFxuXHRcdG9uVmVyaWZ5OiAoKTogdm9pZCA9PiB7XG5cdFx0XHRsb2NhdGlvbi5ocmVmID0gdmVyaWZ5VVJMO1xuXHRcdH0sXG5cdFx0b25IZWxwOiAoKTogdm9pZCA9PiB7XG5cdFx0XHRsb2NhdGlvbi5ocmVmID0gaGVscFVSTDtcblx0XHR9LFxuXHRcdG9uQ2xvc2U6IGNsb3NlLFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuY29uc3QgaW5pdERpYWxvZyA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB2b2lkID0+IHtcblx0Y29uc3QgJGNhVmlld3NvdXJjZTogSlF1ZXJ5ID0gJGJvZHkuZmluZCgnI2NhLXZpZXdzb3VyY2UnKTtcblx0aWYgKCRjYVZpZXdzb3VyY2UubGVuZ3RoKSB7XG5cdFx0Y29uc3QgZWRpdEljb246IHN0cmluZyA9IGlzQ2l0aXplbiA/ICc8c3BhbiBjbGFzcz1cImNpdGl6ZW4tdWktaWNvbiBtdy11aS1pY29uLXdpa2ltZWRpYS1lZGl0XCI+PC9zcGFuPicgOiAnJztcblx0XHQkY2FWaWV3c291cmNlXG5cdFx0XHQuYXR0cignaWQnLCAnY2EtZWRpdCcpXG5cdFx0XHQuZmluZCgnYScpXG5cdFx0XHQuYXR0cignYXJpYS1sYWJlbCcsIGdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSlcblx0XHRcdC5odG1sKGVkaXRJY29uICsgKGlzQ2l0aXplbiA/IGA8c3Bhbj4ke2dldE1lc3NhZ2UoJ0VkaXQnKX08L3NwYW4+YCA6IGdldE1lc3NhZ2UoJ0VkaXQnKSkpXG5cdFx0XHQub24oJ2NsaWNrJywgKGV2ZW50OiBKUXVlcnkuQ2xpY2tFdmVudCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0XHRvcGVuRGlhbG9nKCk7XG5cdFx0XHR9KTtcblxuXHRcdGlmIChpc0NpdGl6ZW4pIHtcblx0XHRcdCRjYVZpZXdzb3VyY2Vcblx0XHRcdFx0LmZpbmQoJ2EnKVxuXHRcdFx0XHQucmVtb3ZlQ2xhc3MoJ2NkeC1idXR0b24tLXdlaWdodC1xdWlldCcpXG5cdFx0XHRcdC5hZGRDbGFzcygnY2R4LWJ1dHRvbi0td2VpZ2h0LXByaW1hcnkgY2R4LWJ1dHRvbi0tYWN0aW9uLXByb2dyZXNzaXZlJyk7XG5cdFx0fVxuXHR9XG5cblx0aWYgKFsnZWRpdCcsICdzdWJtaXQnXS5pbmNsdWRlcyh3Z0FjdGlvbikgJiYgIW13LmNvbmZpZy5nZXQoJ3dnVXNlckVtYWlsQ29uZmlybWVkJykpIHtcblx0XHRvcGVuRGlhbG9nKCk7XG5cdH1cbn07XG5cbmV4cG9ydCB7aW5pdERpYWxvZ307XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4QnV0dG9uLCBDZHhEaWFsb2d9IGZyb20gJ0B3aWtpbWVkaWEvY29kZXgnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0dGl0bGU6IHN0cmluZztcblx0bWVzc2FnZTogc3RyaW5nO1xuXHR2ZXJpZnlMYWJlbDogc3RyaW5nO1xuXHRoZWxwTGFiZWw6IHN0cmluZztcblx0Y2FuY2VsTGFiZWw6IHN0cmluZztcblx0b25WZXJpZnk6ICgpID0+IHZvaWQ7XG5cdG9uSGVscDogKCkgPT4gdm9pZDtcblx0b25DbG9zZTogKCkgPT4gdm9pZDtcbn0+KCk7XG5cbmNvbnN0IGNsb3NlID0gKCk6IHZvaWQgPT4ge1xuXHRwcm9wcy5vbkNsb3NlKCk7XG59O1xuXG5jb25zdCBoYW5kbGVPcGVuQ2hhbmdlID0gKG9wZW46IGJvb2xlYW4pOiB2b2lkID0+IHtcblx0aWYgKCFvcGVuKSB7XG5cdFx0Y2xvc2UoKTtcblx0fVxufTtcblxuY29uc3QgdmVyaWZ5ID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vblZlcmlmeSgpO1xufTtcblxuY29uc3QgaGVscCA9ICgpOiB2b2lkID0+IHtcblx0Y2xvc2UoKTtcblx0cHJvcHMub25IZWxwKCk7XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cInRydWVcIlxuXHRcdDp0aXRsZT1cInRpdGxlXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IHZlcmlmeUxhYmVsLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfVwiXG5cdFx0OmRlZmF1bHQtYWN0aW9uPVwie2xhYmVsOiBjYW5jZWxMYWJlbH1cIlxuXHRcdDp1c2UtY2xvc2UtYnV0dG9uPVwidHJ1ZVwiXG5cdFx0QHVwZGF0ZTpvcGVuPVwiaGFuZGxlT3BlbkNoYW5nZVwiXG5cdFx0QGRlZmF1bHQ9XCJjbG9zZVwiXG5cdFx0QHByaW1hcnk9XCJ2ZXJpZnlcIlxuXHQ+XG5cdFx0PHA+e3sgbWVzc2FnZSB9fTwvcD5cblx0XHQ8ZGl2IGNsYXNzPVwiZ2FkZ2V0LXZlcmlmeS10by1lZGl0X19hY3Rpb25zXCI+XG5cdFx0XHQ8Y2R4LWJ1dHRvbiB3ZWlnaHQ9XCJub3JtYWxcIiBhY3Rpb249XCJwcm9ncmVzc2l2ZVwiIEBjbGljaz1cImhlbHBcIj57eyBoZWxwTGFiZWwgfX08L2NkeC1idXR0b24+XG5cdFx0PC9kaXY+XG5cdDwvY2R4LWRpYWxvZz5cbjwvdGVtcGxhdGU+XG5cbjxzdHlsZSBzY29wZWQgbGFuZz1cImxlc3NcIj5cbi5nYWRnZXQtdmVyaWZ5LXRvLWVkaXRfX2FjdGlvbnMge1xuXHRtYXJnaW4tdG9wOiAwLjc1cmVtO1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRmbGV4LWZsb3c6IHJvdyB3cmFwO1xuXHRwbGFjZS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuIGNlbnRlcjtcblx0Z2FwOiAxZW07XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCB7IHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBjcmVhdGVFbGVtZW50Vk5vZGUgYXMgX2NyZWF0ZUVsZW1lbnRWTm9kZSwgY3JlYXRlVGV4dFZOb2RlIGFzIF9jcmVhdGVUZXh0Vk5vZGUsIHdpdGhDdHggYXMgX3dpdGhDdHgsIGNyZWF0ZVZOb2RlIGFzIF9jcmVhdGVWTm9kZSwgb3BlbkJsb2NrIGFzIF9vcGVuQmxvY2ssIGNyZWF0ZUJsb2NrIGFzIF9jcmVhdGVCbG9jayB9IGZyb20gXCJ2dWVcIlxuXG5jb25zdCBfaG9pc3RlZF8xID0geyBjbGFzczogXCJnYWRnZXQtdmVyaWZ5LXRvLWVkaXRfX2FjdGlvbnNcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogdHJ1ZSxcbiAgICB0aXRsZTogJHByb3BzLnRpdGxlLFxuICAgIFwicHJpbWFyeS1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMudmVyaWZ5TGFiZWwsIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9LFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMuY2FuY2VsTGFiZWx9LFxuICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgIFwib25VcGRhdGU6b3BlblwiOiAkc2V0dXAuaGFuZGxlT3BlbkNoYW5nZSxcbiAgICBvbkRlZmF1bHQ6ICRzZXR1cC5jbG9zZSxcbiAgICBvblByaW1hcnk6ICRzZXR1cC52ZXJpZnlcbiAgfSwge1xuICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJwXCIsIG51bGwsIF90b0Rpc3BsYXlTdHJpbmcoJHByb3BzLm1lc3NhZ2UpLCAxIC8qIFRFWFQgKi8pLFxuICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImRpdlwiLCBfaG9pc3RlZF8xLCBbXG4gICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhCdXR0b25cIl0sIHtcbiAgICAgICAgICB3ZWlnaHQ6IFwibm9ybWFsXCIsXG4gICAgICAgICAgYWN0aW9uOiBcInByb2dyZXNzaXZlXCIsXG4gICAgICAgICAgb25DbGljazogJHNldHVwLmhlbHBcbiAgICAgICAgfSwge1xuICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkcHJvcHMuaGVscExhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgICAgIF0pLFxuICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgIH0pXG4gICAgICBdKVxuICAgIF0pLFxuICAgIF86IDEgLyogU1RBQkxFICovXG4gIH0sIDggLyogUFJPUFMgKi8sIFtcInRpdGxlXCIsIFwicHJpbWFyeS1hY3Rpb25cIiwgXCJkZWZhdWx0LWFjdGlvblwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcVmVyaWZ5VG9FZGl0XFxcXG1vZHVsZXNcXFxcVmVyaWZ5RGlhbG9nLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcVmVyaWZ5VG9FZGl0XFxcXG1vZHVsZXNcXFxcVmVyaWZ5RGlhbG9nLnZ1ZT90eXBlPXN0eWxlJmluZGV4PTBcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXEZ1cnJ5V2lraVxcXFxGdXJyeVdpa2lHYWRnZXRzXFxcXHNyY1xcXFxWZXJpZnlUb0VkaXRcXFxcbW9kdWxlc1xcXFxWZXJpZnlEaWFsb2cudnVlP3R5cGU9dGVtcGxhdGVcIjsgc2NyaXB0LnJlbmRlciA9IHJlbmRlcjtzY3JpcHQuX19maWxlID0gXCJzcmNcXFxcVmVyaWZ5VG9FZGl0XFxcXG1vZHVsZXNcXFxcVmVyaWZ5RGlhbG9nLnZ1ZVwiO3NjcmlwdC5fX3Njb3BlSWQgPSBcImRhdGEtdi0zODNlN2ZhMVwiO2V4cG9ydCBkZWZhdWx0IHNjcmlwdDsiLCAiaW1wb3J0IHtsb2NhbGl6ZX0gZnJvbSAnZXh0LmdhZGdldC5pMThuJztcblxuY29uc3QgZ2V0STE4bk1lc3NhZ2VzID0gKCkgPT4ge1xuXHRyZXR1cm4ge1xuXHRcdENhbmNlbDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdSZW1pbmQgbWUgbGF0ZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn5pqC5LiN56Gu6K6kJyxcblx0XHRcdCd6aC1oYW50JzogJ+aaq+S4jeeiuuiqjScsXG5cdFx0fSksXG5cdFx0RWRpdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdFZGl0Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+e8lui+kScsXG5cdFx0XHQnemgtaGFudCc6ICfnt6jovK8nLFxuXHRcdH0pLFxuXHRcdEhlbHA6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTGVhcm4gbW9yZScsXG5cdFx0XHQnemgtaGFucyc6ICfkuobop6Por6bmg4UnLFxuXHRcdFx0J3poLWhhbnQnOiAn5LqG6Kej6Kmz5oOFJyxcblx0XHR9KSxcblx0XHRWZXJpZnk6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ29uZmlybSB5b3VyIGVtYWlsIGFkZHJlc3MnLFxuXHRcdFx0J3poLWhhbnMnOiAn56Gu6K6k55S15a2Q6YKu566xJyxcblx0XHRcdCd6aC1oYW50JzogJ+eiuuiqjembu+WtkOmDteeusScsXG5cdFx0fSksXG5cdFx0RGlhbG9nVGl0bGU6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ29uZmlybSB5b3VyIGVtYWlsIGFkZHJlc3MnLFxuXHRcdFx0J3poLWhhbnMnOiAn5a6M5oiQ55S15a2Q6YKu566x56Gu6K6kJyxcblx0XHRcdCd6aC1oYW50JzogJ+WujOaIkOmbu+WtkOmDteeuseeiuuiqjScsXG5cdFx0fSksXG5cdFx0RGlhbG9nTWVzc2FnZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdZb3UgaGF2ZSBsb2dnZWQgaW4sIGJ1dCB5b3VyIGVtYWlsIGFkZHJlc3MgaGFzIG5vdCBiZWVuIGNvbmZpcm1lZCB5ZXQuIFRvIGhlbHAgcmVkdWNlIHZhbmRhbGlzbSwgeW91IG11c3QgY29uZmlybSB5b3VyIGVtYWlsIGFkZHJlc3MgYmVmb3JlIGVkaXRpbmcuJyxcblx0XHRcdCd6aC1oYW5zJzpcblx0XHRcdFx0J+aCqOW3sueZu+W9leemj+eRnueZvuenke+8jOS9huaaguacquehruiupOeUteWtkOmCrueuseOAguWfuuS6juWHj+WwkeegtOWdj+eahOebrueahO+8jOWcqOW8gOWni+e8lui+keWJje+8jOaCqOW/hemhu+WujOaIkOeUteWtkOmCrueuseehruiupOOAgicsXG5cdFx0XHQnemgtaGFudCc6XG5cdFx0XHRcdCfmgqjlt7LnmbvpjITnpo/nkZ7nmb7np5HvvIzkvYbmmqvmnKrnorroqo3pm7vlrZDpg7XnrrHjgILln7rmlrzmuJvlsJHnoLTlo57nmoTnm67nmoTvvIzlnKjplovlp4vnt6jovK/liY3vvIzmgqjlv4XpoIjlrozmiJDpm7vlrZDpg7XnrrHnorroqo3jgIInLFxuXHRcdH0pLFxuXHR9O1xufTtcblxuY29uc3QgaTE4bk1lc3NhZ2VzID0gZ2V0STE4bk1lc3NhZ2VzKCk7XG5cbmNvbnN0IGdldE1lc3NhZ2U6IEdldE1lc3NhZ2VzPHR5cGVvZiBpMThuTWVzc2FnZXM+ID0gKGtleSkgPT4ge1xuXHRyZXR1cm4gaTE4bk1lc3NhZ2VzW2tleV0gfHwga2V5O1xufTtcblxuZXhwb3J0IHtnZXRNZXNzYWdlfTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLHFCQUFxQ0MsUUFBQSxpQkFBQTs7QUNBckMsSUFBQUMsY0FBNENELFFBQUEsS0FBQTs7QUNDNUMsSUFBQUUsZUFBbUNGLFFBQUEsa0JBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRW5DLFVBQU1HLFFBQVFDO0FBV2QsVUFBTUMsUUFBUUEsTUFBWTtBQUN6QkYsWUFBTUcsUUFBUTtJQUNmO0FBRUEsVUFBTUMsbUJBQW9CQyxVQUF3QjtBQUNqRCxVQUFJLENBQUNBLE1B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QUFNQyxlQUFlO0FBQ3JCekIsaUJBQVc7SUFDWixDQUFDO0FBRUYsUUFBSUwsV0FBVztBQUNkcUIsb0JBQ0VDLEtBQUssR0FBRyxFQUNSUyxZQUFZLDBCQUEwQixFQUN0Q0MsU0FBUywyREFBMkQ7SUFDdkU7RUFDRDtBQUVBLE1BQUksQ0FBQyxRQUFRLFFBQVEsRUFBRUMsU0FBU3JDLFFBQVEsS0FBSyxDQUFDQyxHQUFHQyxPQUFPQyxJQUFJLHNCQUFzQixHQUFHO0FBQ3BGTSxlQUFXO0VBQ1o7QUFDRDs7QUQvREEsTUFBQSxHQUFLeEUsbUJBQUFxRyxTQUFRLEVBQUVDLEtBQUssU0FBU0MsWUFBWWhCLE9BQXNDO0FBQzlFLFFBQU07SUFBQ2lCO0lBQXNCQztFQUFVLElBQUl6QyxHQUFHQyxPQUFPQyxJQUFJO0FBRXpELE1BQUksQ0FBQ3VDLFlBQVk7QUFDaEI7RUFDRDtBQUdBLE1BQUlELHNCQUFzQjtBQUN6QjtFQUNEO0FBRUEsT0FBQSxHQUFJeEcsbUJBQUEwRyxlQUFjLENBQUMsT0FBTyxxQkFBcUIsQ0FBQyxHQUFHO0FBQ2xEO0VBQ0Q7QUFFQXBCLGFBQVdDLEtBQUs7QUFDakIsQ0FBQzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X2V4dF9nYWRnZXQyIiwgInJlcXVpcmUiLCAiaW1wb3J0X3Z1ZTMiLCAiaW1wb3J0X2NvZGV4IiwgInByb3BzIiwgIl9fcHJvcHMiLCAiY2xvc2UiLCAib25DbG9zZSIsICJoYW5kbGVPcGVuQ2hhbmdlIiwgIm9wZW4iLCAidmVyaWZ5IiwgIm9uVmVyaWZ5IiwgImhlbHAiLCAib25IZWxwIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAiY2xhc3MiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgInRpdGxlIiwgImxhYmVsIiwgInZlcmlmeUxhYmVsIiwgImFjdGlvblR5cGUiLCAiY2FuY2VsTGFiZWwiLCAib25EZWZhdWx0IiwgIm9uUHJpbWFyeSIsICJkZWZhdWx0IiwgIndpdGhDdHgiLCAiY3JlYXRlRWxlbWVudFZOb2RlIiwgInRvRGlzcGxheVN0cmluZyIsICJtZXNzYWdlIiwgImNyZWF0ZVZOb2RlIiwgIndlaWdodCIsICJhY3Rpb24iLCAib25DbGljayIsICJjcmVhdGVUZXh0Vk5vZGUiLCAiaGVscExhYmVsIiwgIl8iLCAiVmVyaWZ5RGlhbG9nX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJWZXJpZnlEaWFsb2dfZGVmYXVsdDIiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgIkNhbmNlbCIsICJsb2NhbGl6ZSIsICJlbiIsICJFZGl0IiwgIkhlbHAiLCAiVmVyaWZ5IiwgIkRpYWxvZ1RpdGxlIiwgIkRpYWxvZ01lc3NhZ2UiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgInNraW4iLCAid2dBY3Rpb24iLCAibXciLCAiY29uZmlnIiwgImdldCIsICJpc0NpdGl6ZW4iLCAiaGVscFVSTCIsICJ1dGlsIiwgImdldFVybCIsICJ2ZXJpZnlVUkwiLCAib3BlbkRpYWxvZyIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiYm9keSIsICJhcHBlbmQiLCAiYXBwIiwgImNsb3NlZCIsICJ1bm1vdW50IiwgInJlbW92ZSIsICJjcmVhdGVBcHAiLCAibG9jYXRpb24iLCAiaHJlZiIsICJtb3VudCIsICJpbml0RGlhbG9nIiwgIiRib2R5IiwgIiRjYVZpZXdzb3VyY2UiLCAiZmluZCIsICJsZW5ndGgiLCAiZWRpdEljb24iLCAiYXR0ciIsICJodG1sIiwgImNvbmNhdCIsICJvbiIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJyZW1vdmVDbGFzcyIsICJhZGRDbGFzcyIsICJpbmNsdWRlcyIsICJnZXRCb2R5IiwgInRoZW4iLCAibG9naW5Ub0VkaXQiLCAid2dVc2VyRW1haWxDb25maXJtZWQiLCAid2dVc2VyTmFtZSIsICJ1c2VySXNJbkdyb3VwIl0KfQo=
