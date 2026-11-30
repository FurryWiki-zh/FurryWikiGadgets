/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/LoginToEdit}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/LoginToEdit}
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

// dist/LoginToEdit/LoginToEdit.js
//! src/LoginToEdit/LoginToEdit.ts
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/AjaxLogin/options.json
var loginElementSelector = 'a:has(.ajaxlogin-mount-point),#pt-login a,#pt-login>a,.vector-user-menu-login>a,#user-tools>a[href*="Special"],#p-personal a[href*="UserLogin"]';
var configKey = "gadget-AjaxLogin__Initialized";
//! src/LoginToEdit/modules/initDialog.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var LoginDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "LoginDialog",
  props: {
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    loginLabel: {
      type: String,
      required: true
    },
    registerLabel: {
      type: String,
      required: true
    },
    cancelLabel: {
      type: String,
      required: true
    },
    onLogin: {
      type: Function,
      required: true
    },
    onRegister: {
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
    const login = () => {
      close();
      props.onLogin();
    };
    const register = () => {
      close();
      props.onRegister();
    };
    const __returned__ = {
      props,
      close,
      handleOpenChange,
      login,
      register,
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
  class: "gadget-login-to-edit__actions"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $props.title,
    "primary-action": {
      label: $props.loginLabel,
      actionType: "progressive"
    },
    "default-action": {
      label: $props.cancelLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.close,
    onPrimary: $setup.login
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
      onClick: $setup.register
    }, {
      default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createTextVNode)(
        (0, import_vue2.toDisplayString)($props.registerLabel),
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
//! src/LoginToEdit/modules/LoginDialog.vue
LoginDialog_default.render = render;
LoginDialog_default.__file = "src\\LoginToEdit\\modules\\LoginDialog.vue";
LoginDialog_default.__scopeId = "data-v-d2b03db5";
var LoginDialog_default2 = LoginDialog_default;
//! src/LoginToEdit/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    Cancel: (0, import_ext_gadget.localize)({
      en: "Cancel",
      ja: "キャンセル",
      "zh-hans": "暂不登录账号",
      "zh-hant": "暫不登入賬號"
    }),
    Edit: (0, import_ext_gadget.localize)({
      en: "Edit",
      ja: "編集",
      "zh-hans": "编辑",
      "zh-hant": "編輯"
    }),
    Login: (0, import_ext_gadget.localize)({
      en: "Login",
      ja: "ログイン",
      "zh-hans": "登录已有账号",
      "zh-hant": "登入已有賬號"
    }),
    Register: (0, import_ext_gadget.localize)({
      en: "Register",
      ja: "アカウントを作成",
      "zh-hans": "注册新的账号",
      "zh-hant": "註冊新的賬號"
    }),
    DialogTitle: (0, import_ext_gadget.localize)({
      en: "Welcome to FurryWiki!",
      ja: "福瑞百科へようこそ！",
      "zh-hans": "欢迎来到福瑞百科！",
      "zh-hant": "歡迎來到福瑞百科！"
    }),
    DialogMessage: (0, import_ext_gadget.localize)({
      en: "You have not yet logged in FurryWiki. Register and log in to your account to contribute.",
      ja: "あなたはまだ福瑞百科にログインしていません。アカウントを作成し、ログインして福瑞百科を改善することができます。",
      "zh-hans": "您尚未登录福瑞百科。您可以注册并登录账号，帮助完善福瑞百科。",
      "zh-hant": "您尚未登錄福瑞百科。您可以注冊並登錄賬號，幫助完善福瑞百科。"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/LoginToEdit/modules/initDialog.ts
var {
  skin,
  wgAction,
  wgPageName
} = mw.config.get();
var isCitizen = skin === "citizen";
var loginURL = mw.util.getUrl("Special:UserLogin", {
  returnto: wgPageName
});
var registerURL = mw.util.getUrl("Special:CreateAccount", {
  returnto: wgPageName
});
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
  const login = () => {
    const $element = $(loginElementSelector);
    if ($element.length && mw.config.get(configKey) === true) {
      $element.trigger("click");
    } else {
      location.href = loginURL;
    }
  };
  app = (0, import_vue3.createApp)(LoginDialog_default2, {
    title: getMessage("DialogTitle"),
    message: getMessage("DialogMessage"),
    loginLabel: getMessage("Login"),
    registerLabel: getMessage("Register"),
    cancelLabel: getMessage("Cancel"),
    onLogin: login,
    onRegister: () => {
      location.href = registerURL;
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
  if (["edit", "submit"].includes(wgAction)) {
    openDialog();
  }
};
//! src/LoginToEdit/LoginToEdit.ts
void (0, import_ext_gadget2.getBody)().then(function loginToEdit($body) {
  const {
    wgUserName
  } = mw.config.get();
  if (wgUserName) {
    return;
  }
  initDialog($body);
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0xvZ2luVG9FZGl0L0xvZ2luVG9FZGl0LnRzIiwgInNyYy9BamF4TG9naW4vb3B0aW9ucy5qc29uIiwgInNyYy9Mb2dpblRvRWRpdC9tb2R1bGVzL2luaXREaWFsb2cudHMiLCAiZGlzdC9Mb2dpblRvRWRpdC9zcmMvTG9naW5Ub0VkaXQvbW9kdWxlcy9Mb2dpbkRpYWxvZy52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXEZ1cnJ5V2lraVxcRnVycnlXaWtpR2FkZ2V0c1xcc3JjXFxMb2dpblRvRWRpdFxcbW9kdWxlc1xcTG9naW5EaWFsb2cudnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL0xvZ2luVG9FZGl0L21vZHVsZXMvTG9naW5EaWFsb2cudnVlIiwgInNyYy9Mb2dpblRvRWRpdC9tb2R1bGVzL2kxOG4udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB7Z2V0Qm9keX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcbmltcG9ydCB7aW5pdERpYWxvZ30gZnJvbSAnLi9tb2R1bGVzL2luaXREaWFsb2cnO1xuXG52b2lkIGdldEJvZHkoKS50aGVuKGZ1bmN0aW9uIGxvZ2luVG9FZGl0KCRib2R5OiBKUXVlcnk8SFRNTEJvZHlFbGVtZW50Pik6IHZvaWQge1xuXHRjb25zdCB7d2dVc2VyTmFtZX0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0aWYgKHdnVXNlck5hbWUpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRpbml0RGlhbG9nKCRib2R5KTtcbn0pO1xuIiwgIntcblx0XCJsb2dpbkVsZW1lbnRTZWxlY3RvclwiOiBcImE6aGFzKC5hamF4bG9naW4tbW91bnQtcG9pbnQpLCNwdC1sb2dpbiBhLCNwdC1sb2dpbj5hLC52ZWN0b3ItdXNlci1tZW51LWxvZ2luPmEsI3VzZXItdG9vbHM+YVtocmVmKj1cXFwiU3BlY2lhbFxcXCJdLCNwLXBlcnNvbmFsIGFbaHJlZio9XFxcIlVzZXJMb2dpblxcXCJdXCIsXG5cdFwiY29uZmlnS2V5XCI6IFwiZ2FkZ2V0LUFqYXhMb2dpbl9fSW5pdGlhbGl6ZWRcIixcblx0XCJ2ZXJzaW9uXCI6IFwiNC4xXCJcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJ34vQWpheExvZ2luL29wdGlvbnMuanNvbic7XG5pbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IExvZ2luRGlhbG9nIGZyb20gJy4vTG9naW5EaWFsb2cudnVlJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3Qge3NraW4sIHdnQWN0aW9uLCB3Z1BhZ2VOYW1lfSA9IG13LmNvbmZpZy5nZXQoKTtcbmNvbnN0IGlzQ2l0aXplbjogYm9vbGVhbiA9IHNraW4gPT09ICdjaXRpemVuJztcbmNvbnN0IGxvZ2luVVJMOiBzdHJpbmcgPSBtdy51dGlsLmdldFVybCgnU3BlY2lhbDpVc2VyTG9naW4nLCB7XG5cdHJldHVybnRvOiB3Z1BhZ2VOYW1lLFxufSk7XG5jb25zdCByZWdpc3RlclVSTDogc3RyaW5nID0gbXcudXRpbC5nZXRVcmwoJ1NwZWNpYWw6Q3JlYXRlQWNjb3VudCcsIHtcblx0cmV0dXJudG86IHdnUGFnZU5hbWUsXG59KTtcblxuY29uc3Qgb3BlbkRpYWxvZyA9ICgpOiB2b2lkID0+IHtcblx0Y29uc3Qgcm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRkb2N1bWVudC5ib2R5LmFwcGVuZChyb290KTtcblxuXHRsZXQgYXBwOiBWdWVBcHA8RWxlbWVudD4gfCBudWxsID0gbnVsbDtcblx0bGV0IGNsb3NlZCA9IGZhbHNlO1xuXHRjb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0XHRpZiAoY2xvc2VkKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNsb3NlZCA9IHRydWU7XG5cdFx0YXBwPy51bm1vdW50KCk7XG5cdFx0cm9vdC5yZW1vdmUoKTtcblx0fTtcblxuXHRjb25zdCBsb2dpbiA9ICgpOiB2b2lkID0+IHtcblx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5ID0gJChPUFRJT05TLmxvZ2luRWxlbWVudFNlbGVjdG9yKTtcblx0XHRpZiAoJGVsZW1lbnQubGVuZ3RoICYmIG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXkpID09PSB0cnVlKSB7XG5cdFx0XHQkZWxlbWVudC50cmlnZ2VyKCdjbGljaycpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRsb2NhdGlvbi5ocmVmID0gbG9naW5VUkw7XG5cdFx0fVxuXHR9O1xuXG5cdGFwcCA9IGNyZWF0ZUFwcChMb2dpbkRpYWxvZywge1xuXHRcdHRpdGxlOiBnZXRNZXNzYWdlKCdEaWFsb2dUaXRsZScpLFxuXHRcdG1lc3NhZ2U6IGdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSxcblx0XHRsb2dpbkxhYmVsOiBnZXRNZXNzYWdlKCdMb2dpbicpLFxuXHRcdHJlZ2lzdGVyTGFiZWw6IGdldE1lc3NhZ2UoJ1JlZ2lzdGVyJyksXG5cdFx0Y2FuY2VsTGFiZWw6IGdldE1lc3NhZ2UoJ0NhbmNlbCcpLFxuXHRcdG9uTG9naW46IGxvZ2luLFxuXHRcdG9uUmVnaXN0ZXI6ICgpOiB2b2lkID0+IHtcblx0XHRcdGxvY2F0aW9uLmhyZWYgPSByZWdpc3RlclVSTDtcblx0XHR9LFxuXHRcdG9uQ2xvc2U6IGNsb3NlLFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuY29uc3QgaW5pdERpYWxvZyA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB2b2lkID0+IHtcblx0Y29uc3QgJGNhVmlld3NvdXJjZTogSlF1ZXJ5ID0gJGJvZHkuZmluZCgnI2NhLXZpZXdzb3VyY2UnKTtcblx0aWYgKCRjYVZpZXdzb3VyY2UubGVuZ3RoKSB7XG5cdFx0Y29uc3QgZWRpdEljb246IHN0cmluZyA9IGlzQ2l0aXplbiA/ICc8c3BhbiBjbGFzcz1cImNpdGl6ZW4tdWktaWNvbiBtdy11aS1pY29uLXdpa2ltZWRpYS1lZGl0XCI+PC9zcGFuPicgOiAnJztcblx0XHQkY2FWaWV3c291cmNlXG5cdFx0XHQuYXR0cignaWQnLCAnY2EtZWRpdCcpXG5cdFx0XHQuZmluZCgnYScpXG5cdFx0XHQuYXR0cignYXJpYS1sYWJlbCcsIGdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSlcblx0XHRcdC5odG1sKGVkaXRJY29uICsgKGlzQ2l0aXplbiA/IGA8c3Bhbj4ke2dldE1lc3NhZ2UoJ0VkaXQnKX08L3NwYW4+YCA6IGdldE1lc3NhZ2UoJ0VkaXQnKSkpXG5cdFx0XHQub24oJ2NsaWNrJywgKGV2ZW50OiBKUXVlcnkuQ2xpY2tFdmVudCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0XHRvcGVuRGlhbG9nKCk7XG5cdFx0XHR9KTtcblxuXHRcdGlmIChpc0NpdGl6ZW4pIHtcblx0XHRcdCRjYVZpZXdzb3VyY2Vcblx0XHRcdFx0LmZpbmQoJ2EnKVxuXHRcdFx0XHQucmVtb3ZlQ2xhc3MoJ2NkeC1idXR0b24tLXdlaWdodC1xdWlldCcpXG5cdFx0XHRcdC5hZGRDbGFzcygnY2R4LWJ1dHRvbi0td2VpZ2h0LXByaW1hcnkgY2R4LWJ1dHRvbi0tYWN0aW9uLXByb2dyZXNzaXZlJyk7XG5cdFx0fVxuXHR9XG5cblx0aWYgKFsnZWRpdCcsICdzdWJtaXQnXS5pbmNsdWRlcyh3Z0FjdGlvbikpIHtcblx0XHRvcGVuRGlhbG9nKCk7XG5cdH1cbn07XG5cbmV4cG9ydCB7aW5pdERpYWxvZ307XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4QnV0dG9uLCBDZHhEaWFsb2d9IGZyb20gJ0B3aWtpbWVkaWEvY29kZXgnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0dGl0bGU6IHN0cmluZztcblx0bWVzc2FnZTogc3RyaW5nO1xuXHRsb2dpbkxhYmVsOiBzdHJpbmc7XG5cdHJlZ2lzdGVyTGFiZWw6IHN0cmluZztcblx0Y2FuY2VsTGFiZWw6IHN0cmluZztcblx0b25Mb2dpbjogKCkgPT4gdm9pZDtcblx0b25SZWdpc3RlcjogKCkgPT4gdm9pZDtcblx0b25DbG9zZTogKCkgPT4gdm9pZDtcbn0+KCk7XG5cbmNvbnN0IGNsb3NlID0gKCk6IHZvaWQgPT4ge1xuXHRwcm9wcy5vbkNsb3NlKCk7XG59O1xuXG5jb25zdCBoYW5kbGVPcGVuQ2hhbmdlID0gKG9wZW46IGJvb2xlYW4pOiB2b2lkID0+IHtcblx0aWYgKCFvcGVuKSB7XG5cdFx0Y2xvc2UoKTtcblx0fVxufTtcblxuY29uc3QgbG9naW4gPSAoKTogdm9pZCA9PiB7XG5cdGNsb3NlKCk7XG5cdHByb3BzLm9uTG9naW4oKTtcbn07XG5cbmNvbnN0IHJlZ2lzdGVyID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vblJlZ2lzdGVyKCk7XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cInRydWVcIlxuXHRcdDp0aXRsZT1cInRpdGxlXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IGxvZ2luTGFiZWwsIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9XCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGNhbmNlbExhYmVsfVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHRAdXBkYXRlOm9wZW49XCJoYW5kbGVPcGVuQ2hhbmdlXCJcblx0XHRAZGVmYXVsdD1cImNsb3NlXCJcblx0XHRAcHJpbWFyeT1cImxvZ2luXCJcblx0PlxuXHRcdDxwPnt7IG1lc3NhZ2UgfX08L3A+XG5cdFx0PGRpdiBjbGFzcz1cImdhZGdldC1sb2dpbi10by1lZGl0X19hY3Rpb25zXCI+XG5cdFx0XHQ8Y2R4LWJ1dHRvbiB3ZWlnaHQ9XCJub3JtYWxcIiBhY3Rpb249XCJwcm9ncmVzc2l2ZVwiIEBjbGljaz1cInJlZ2lzdGVyXCI+e3sgcmVnaXN0ZXJMYWJlbCB9fTwvY2R4LWJ1dHRvbj5cblx0XHQ8L2Rpdj5cblx0PC9jZHgtZGlhbG9nPlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlIHNjb3BlZCBsYW5nPVwibGVzc1wiPlxuLmdhZGdldC1sb2dpbi10by1lZGl0X19hY3Rpb25zIHtcblx0bWFyZ2luLXRvcDogMC43NXJlbTtcblx0ZGlzcGxheTogZmxleDtcblx0ZmxleC1mbG93OiByb3cgd3JhcDtcblx0cGxhY2UtY29udGVudDogc3BhY2UtYmV0d2VlbiBjZW50ZXI7XG5cdGdhcDogMWVtO1xufVxuPC9zdHlsZT5cbiIsICJpbXBvcnQgeyB0b0Rpc3BsYXlTdHJpbmcgYXMgX3RvRGlzcGxheVN0cmluZywgY3JlYXRlRWxlbWVudFZOb2RlIGFzIF9jcmVhdGVFbGVtZW50Vk5vZGUsIGNyZWF0ZVRleHRWTm9kZSBhcyBfY3JlYXRlVGV4dFZOb2RlLCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBjcmVhdGVWTm9kZSBhcyBfY3JlYXRlVk5vZGUsIG9wZW5CbG9jayBhcyBfb3BlbkJsb2NrLCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsgY2xhc3M6IFwiZ2FkZ2V0LWxvZ2luLXRvLWVkaXRfX2FjdGlvbnNcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogdHJ1ZSxcbiAgICB0aXRsZTogJHByb3BzLnRpdGxlLFxuICAgIFwicHJpbWFyeS1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMubG9naW5MYWJlbCwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ30sXG4gICAgXCJkZWZhdWx0LWFjdGlvblwiOiB7bGFiZWw6ICRwcm9wcy5jYW5jZWxMYWJlbH0sXG4gICAgXCJ1c2UtY2xvc2UtYnV0dG9uXCI6IHRydWUsXG4gICAgXCJvblVwZGF0ZTpvcGVuXCI6ICRzZXR1cC5oYW5kbGVPcGVuQ2hhbmdlLFxuICAgIG9uRGVmYXVsdDogJHNldHVwLmNsb3NlLFxuICAgIG9uUHJpbWFyeTogJHNldHVwLmxvZ2luXG4gIH0sIHtcbiAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwicFwiLCBudWxsLCBfdG9EaXNwbGF5U3RyaW5nKCRwcm9wcy5tZXNzYWdlKSwgMSAvKiBURVhUICovKSxcbiAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJkaXZcIiwgX2hvaXN0ZWRfMSwgW1xuICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4QnV0dG9uXCJdLCB7XG4gICAgICAgICAgd2VpZ2h0OiBcIm5vcm1hbFwiLFxuICAgICAgICAgIGFjdGlvbjogXCJwcm9ncmVzc2l2ZVwiLFxuICAgICAgICAgIG9uQ2xpY2s6ICRzZXR1cC5yZWdpc3RlclxuICAgICAgICB9LCB7XG4gICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRwcm9wcy5yZWdpc3RlckxhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgICAgIF0pLFxuICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgIH0pXG4gICAgICBdKVxuICAgIF0pLFxuICAgIF86IDEgLyogU1RBQkxFICovXG4gIH0sIDggLyogUFJPUFMgKi8sIFtcInRpdGxlXCIsIFwicHJpbWFyeS1hY3Rpb25cIiwgXCJkZWZhdWx0LWFjdGlvblwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcTG9naW5Ub0VkaXRcXFxcbW9kdWxlc1xcXFxMb2dpbkRpYWxvZy52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXExvZ2luVG9FZGl0XFxcXG1vZHVsZXNcXFxcTG9naW5EaWFsb2cudnVlP3R5cGU9c3R5bGUmaW5kZXg9MFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXExvZ2luVG9FZGl0XFxcXG1vZHVsZXNcXFxcTG9naW5EaWFsb2cudnVlP3R5cGU9dGVtcGxhdGVcIjsgc2NyaXB0LnJlbmRlciA9IHJlbmRlcjtzY3JpcHQuX19maWxlID0gXCJzcmNcXFxcTG9naW5Ub0VkaXRcXFxcbW9kdWxlc1xcXFxMb2dpbkRpYWxvZy52dWVcIjtzY3JpcHQuX19zY29wZUlkID0gXCJkYXRhLXYtZDJiMDNkYjVcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7IiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHRDYW5jZWw6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ2FuY2VsJyxcblx0XHRcdGphOiAn44Kt44Oj44Oz44K744OrJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aaguS4jeeZu+W9lei0puWPtycsXG5cdFx0XHQnemgtaGFudCc6ICfmmqvkuI3nmbvlhaXos6zomZ8nLFxuXHRcdH0pLFxuXHRcdEVkaXQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnRWRpdCcsXG5cdFx0XHRqYTogJ+e3qOmbhicsXG5cdFx0XHQnemgtaGFucyc6ICfnvJbovpEnLFxuXHRcdFx0J3poLWhhbnQnOiAn57eo6LyvJyxcblx0XHR9KSxcblx0XHRMb2dpbjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdMb2dpbicsXG5cdFx0XHRqYTogJ+ODreOCsOOCpOODsycsXG5cdFx0XHQnemgtaGFucyc6ICfnmbvlvZXlt7LmnInotKblj7cnLFxuXHRcdFx0J3poLWhhbnQnOiAn55m75YWl5bey5pyJ6LOs6JmfJyxcblx0XHR9KSxcblx0XHRSZWdpc3RlcjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdSZWdpc3RlcicsXG5cdFx0XHRqYTogJ+OCouOCq+OCpuODs+ODiOOCkuS9nOaIkCcsXG5cdFx0XHQnemgtaGFucyc6ICfms6jlhozmlrDnmoTotKblj7cnLFxuXHRcdFx0J3poLWhhbnQnOiAn6Ki75YaK5paw55qE6LOs6JmfJyxcblx0XHR9KSxcblx0XHREaWFsb2dUaXRsZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdXZWxjb21lIHRvIEZ1cnJ5V2lraSEnLFxuXHRcdFx0amE6ICfnpo/nkZ7nmb7np5HjgbjjgojjgYbjgZPjgZ3vvIEnLFxuXHRcdFx0J3poLWhhbnMnOiAn5qyi6L+O5p2l5Yiw56aP55Ge55m+56eR77yBJyxcblx0XHRcdCd6aC1oYW50JzogJ+atoei/juS+huWIsOemj+eRnueZvuenke+8gScsXG5cdFx0fSksXG5cdFx0RGlhbG9nTWVzc2FnZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdZb3UgaGF2ZSBub3QgeWV0IGxvZ2dlZCBpbiBGdXJyeVdpa2kuIFJlZ2lzdGVyIGFuZCBsb2cgaW4gdG8geW91ciBhY2NvdW50IHRvIGNvbnRyaWJ1dGUuJyxcblx0XHRcdGphOiAn44GC44Gq44Gf44Gv44G+44Gg56aP55Ge55m+56eR44Gr44Ot44Kw44Kk44Oz44GX44Gm44GE44G+44Gb44KT44CC44Ki44Kr44Km44Oz44OI44KS5L2c5oiQ44GX44CB44Ot44Kw44Kk44Oz44GX44Gm56aP55Ge55m+56eR44KS5pS55ZaE44GZ44KL44GT44Go44GM44Gn44GN44G+44GZ44CCJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aCqOWwmuacqueZu+W9leemj+eRnueZvuenkeOAguaCqOWPr+S7peazqOWGjOW5tueZu+W9lei0puWPt++8jOW4ruWKqeWujOWWhOemj+eRnueZvuenkeOAgicsXG5cdFx0XHQnemgtaGFudCc6ICfmgqjlsJrmnKrnmbvpjITnpo/nkZ7nmb7np5HjgILmgqjlj6/ku6Xms6jlhorkuKbnmbvpjITos6zomZ/vvIzluavliqnlrozlloTnpo/nkZ7nmb7np5HjgIInLFxuXHRcdH0pLFxuXHR9O1xufTtcblxuY29uc3QgaTE4bk1lc3NhZ2VzID0gZ2V0STE4bk1lc3NhZ2VzKCk7XG5cbmNvbnN0IGdldE1lc3NhZ2U6IEdldE1lc3NhZ2VzPHR5cGVvZiBpMThuTWVzc2FnZXM+ID0gKGtleSkgPT4ge1xuXHRyZXR1cm4gaTE4bk1lc3NhZ2VzW2tleV0gfHwga2V5O1xufTtcblxuZXhwb3J0IHtnZXRNZXNzYWdlfTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLHFCQUFzQkMsUUFBQSxpQkFBQTs7QUNDckIsSUFBQUMsdUJBQXdCO0FBQ3hCLElBQUFDLFlBQWE7O0FDRGQsSUFBQUMsY0FBNENILFFBQUEsS0FBQTs7QUNBNUMsSUFBQUksZUFBbUNKLFFBQUEsa0JBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRW5DLFVBQU1LLFFBQVFDO0FBV2QsVUFBTUMsUUFBUUEsTUFBWTtBQUN6QkYsWUFBTUcsUUFBUTtJQUNmO0FBRUEsVUFBTUMsbUJBQW9CQyxVQUF3QjtBQUNqRCxVQUFJLENBQUNBLE1BQU07QUFDVkgsY0FBTTtNQUNQO0lBQ0Q7QUFFQSxVQUFNSSxRQUFRQSxNQUFZO0FBQ3pCSixZQUFNO0FBQ05GLFlBQU1PLFFBQVE7SUFDZjtBQUVBLFVBQU1DLFdBQVdBLE1BQVk7QUFDNUJOLFlBQU07QUFDTkYsWUFBTVMsV0FBVztJQUNsQjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDaENBLElBQUFDLGNBQTRPZixRQUFBLEtBQUE7QUFFNU8sSUFBTWdCLGFBQWE7RUFBRUMsT0FBTztBQUFnQztBQUVyRCxTQUFTQyxPQUFPQyxNQUFNQyxRQUFRQyxRQUFRQyxRQUFRQyxPQUFPQyxVQUFVO0FBQ3BFLFVBQUEsR0FBUVQsWUFBQVUsV0FBVyxJQUFBLEdBQUdWLFlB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LFdBQVc7QUFDZDBCLG9CQUNFQyxLQUFLLEdBQUcsRUFDUlEsWUFBWSwwQkFBMEIsRUFDdENDLFNBQVMsMkRBQTJEO0lBQ3ZFO0VBQ0Q7QUFFQSxNQUFJLENBQUMsUUFBUSxRQUFRLEVBQUVDLFNBQVMxQyxRQUFRLEdBQUc7QUFDMUNXLGVBQVc7RUFDWjtBQUNEOztBRjNFQSxNQUFBLEdBQUs3RSxtQkFBQTZHLFNBQVEsRUFBRUMsS0FBSyxTQUFTQyxZQUFZZixPQUFzQztBQUM5RSxRQUFNO0lBQUNnQjtFQUFVLElBQUk1QyxHQUFHQyxPQUFPQyxJQUFJO0FBRW5DLE1BQUkwQyxZQUFZO0FBQ2Y7RUFDRDtBQUVBakIsYUFBV0MsS0FBSztBQUNqQixDQUFDOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfZXh0X2dhZGdldDIiLCAicmVxdWlyZSIsICJsb2dpbkVsZW1lbnRTZWxlY3RvciIsICJjb25maWdLZXkiLCAiaW1wb3J0X3Z1ZTMiLCAiaW1wb3J0X2NvZGV4IiwgInByb3BzIiwgIl9fcHJvcHMiLCAiY2xvc2UiLCAib25DbG9zZSIsICJoYW5kbGVPcGVuQ2hhbmdlIiwgIm9wZW4iLCAibG9naW4iLCAib25Mb2dpbiIsICJyZWdpc3RlciIsICJvblJlZ2lzdGVyIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAiY2xhc3MiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgInRpdGxlIiwgImxhYmVsIiwgImxvZ2luTGFiZWwiLCAiYWN0aW9uVHlwZSIsICJjYW5jZWxMYWJlbCIsICJvbkRlZmF1bHQiLCAib25QcmltYXJ5IiwgImRlZmF1bHQiLCAid2l0aEN0eCIsICJjcmVhdGVFbGVtZW50Vk5vZGUiLCAidG9EaXNwbGF5U3RyaW5nIiwgIm1lc3NhZ2UiLCAiY3JlYXRlVk5vZGUiLCAid2VpZ2h0IiwgImFjdGlvbiIsICJvbkNsaWNrIiwgImNyZWF0ZVRleHRWTm9kZSIsICJyZWdpc3RlckxhYmVsIiwgIl8iLCAiTG9naW5EaWFsb2dfZGVmYXVsdCIsICJfX2ZpbGUiLCAiX19zY29wZUlkIiwgIkxvZ2luRGlhbG9nX2RlZmF1bHQyIiwgImltcG9ydF9leHRfZ2FkZ2V0IiwgImdldEkxOG5NZXNzYWdlcyIsICJDYW5jZWwiLCAibG9jYWxpemUiLCAiZW4iLCAiamEiLCAiRWRpdCIsICJMb2dpbiIsICJSZWdpc3RlciIsICJEaWFsb2dUaXRsZSIsICJEaWFsb2dNZXNzYWdlIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJza2luIiwgIndnQWN0aW9uIiwgIndnUGFnZU5hbWUiLCAibXciLCAiY29uZmlnIiwgImdldCIsICJpc0NpdGl6ZW4iLCAibG9naW5VUkwiLCAidXRpbCIsICJnZXRVcmwiLCAicmV0dXJudG8iLCAicmVnaXN0ZXJVUkwiLCAib3BlbkRpYWxvZyIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiYm9keSIsICJhcHBlbmQiLCAiYXBwIiwgImNsb3NlZCIsICJ1bm1vdW50IiwgInJlbW92ZSIsICIkZWxlbWVudCIsICIkIiwgImxlbmd0aCIsICJ0cmlnZ2VyIiwgImxvY2F0aW9uIiwgImhyZWYiLCAiY3JlYXRlQXBwIiwgIm1vdW50IiwgImluaXREaWFsb2ciLCAiJGJvZHkiLCAiJGNhVmlld3NvdXJjZSIsICJmaW5kIiwgImVkaXRJY29uIiwgImF0dHIiLCAiaHRtbCIsICJjb25jYXQiLCAib24iLCAiZXZlbnQiLCAicHJldmVudERlZmF1bHQiLCAicmVtb3ZlQ2xhc3MiLCAiYWRkQ2xhc3MiLCAiaW5jbHVkZXMiLCAiZ2V0Qm9keSIsICJ0aGVuIiwgImxvZ2luVG9FZGl0IiwgIndnVXNlck5hbWUiXQp9Cg==
