/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets}
 * @author 安忆 <i@anyi.in>
 * @license GPL-3.0-or-later {@link https://furrywiki.org.cn/wiki/Help:GPL-3.0}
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

// dist/AjaxLogin/AjaxLogin.js
//! src/AjaxLogin/options.json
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
var loginElementSelector = 'a:has(.ajaxlogin-mount-point),#pt-login a,#pt-login>a,.vector-user-menu-login>a,#user-tools>a[href*="Special"],#p-personal a[href*="UserLogin"]';
var configKey = "gadget-AjaxLogin__Initialized";
var version = "4.1";
//! src/AjaxLogin/AjaxLogin.ts
var import_ext_gadget10 = require("ext.gadget.Util");
//! src/AjaxLogin/modules/addListener.ts
var import_ext_gadget = require("ext.gadget.FilterAlteredClicks");
var addListener = ($element, eventListener) => {
  $element.on("click", (0, import_ext_gadget.filterAlteredClicks)(eventListener));
  $element.on("keydown", eventListener);
};
//! src/AjaxLogin/modules/api.ts
var import_ext_gadget2 = require("ext.gadget.Util");
var api = (0, import_ext_gadget2.initMwApi)("AjaxLogin/".concat(version));
//! src/AjaxLogin/modules/dialogManager.ts
var closers = /* @__PURE__ */ new Set();
var registerCloser = (closer) => {
  closers.add(closer);
};
var unregisterCloser = (closer) => {
  closers.delete(closer);
};
var clearWindows = () => {
  for (var _i = 0, _arr = [...closers]; _i < _arr.length; _i++) {
    const closer = _arr[_i];
    closer();
  }
  closers.clear();
};
//! src/AjaxLogin/modules/i18n.ts
var import_ext_gadget3 = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    "6-digit number": (0, import_ext_gadget3.localize)({
      en: "6-digit number",
      ja: "6桁の数字",
      "zh-hans": "6位数字",
      "zh-hant": "6位數字"
    }),
    Cancel: (0, import_ext_gadget3.localize)({
      en: "Cancel",
      ja: "キャンセル",
      zh: "取消"
    }),
    "Enter password": (0, import_ext_gadget3.localize)({
      en: "Enter password",
      ja: "パスワード",
      "zh-hans": "请输入密码",
      "zh-hant": "請輸入密碼"
    }),
    "Enter 2FA verification code": (0, import_ext_gadget3.localize)({
      en: "2FA verification code",
      ja: "2FA認証コード",
      "zh-hans": "请输入2FA验证码",
      "zh-hant": "請輸入2FA驗證碼"
    }),
    "Forgot password?": (0, import_ext_gadget3.localize)({
      en: "Forgot password?",
      ja: "パスワードをお忘れですか？",
      "zh-hans": "忘记密码？",
      "zh-hant": "忘記密碼？"
    }),
    "Getting login token": (0, import_ext_gadget3.localize)({
      en: "Getting login token",
      ja: "ログイントークンを取得しています",
      "zh-hans": "正在获取登录令牌",
      "zh-hant": "正在獲取登入權杖"
    }),
    "help for I agree with the relevant terms": (0, import_ext_gadget3.localize)({
      en: 'When you login, it means that you have carefully read, fully understood and agreed to comply with our <a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="Terms of Service">Terms of Service</a>, <a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="Personal Information Protection Policy">Personal Information Protection Policy</a> and <em>the <a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="Constitution">Constitution</a></em>.',
      ja: 'ログインをすると、あなたは本サイトの『<a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="利用規約">利用規約</a>』『<a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="個人情報保護方針">個人情報保護方針</a>』『<a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="百科章程">百科章程</a>』を十分に理解し、同意したことになります。',
      "zh-hans": '登录时，即代表您已仔细阅读、充分了解并同意遵守本网站的《<a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="用户协议">用户协议</a>》、《<a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="个人信息保护条例">个人信息保护条例</a>》及《<a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="百科章程">百科章程</a>》。',
      "zh-hant": '登錄時，即代表您已仔細閱讀、充分了解並同意遵守本網站的《<a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="用戶協議">用戶協議</a>》、《<a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="個人信息保護條例">個人信息保護條例</a>》及《<a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="百科章程">百科章程</a>》。'
    }),
    "I agree": (0, import_ext_gadget3.localize)({
      en: "I agree",
      ja: "同意する",
      zh: "我同意"
    }),
    "I agree with the relevant terms": (0, import_ext_gadget3.localize)({
      en: "I agree with the relevant terms",
      ja: "関連する規約を読み、同意",
      "zh-hans": "我已阅读并同意相关条款",
      "zh-hant": "我已閲讀並同意相關條款"
    }),
    "Invalid 2FA verification code": (0, import_ext_gadget3.localize)({
      en: "Invalid 2FA verification code",
      ja: "2FA認証コードが間違っています",
      "zh-hans": "2FA验证码错误",
      "zh-hant": "2FA驗證碼錯誤"
    }),
    "Invalid username or password": (0, import_ext_gadget3.localize)({
      en: "Invalid username or password",
      ja: "利用者名またはパスワードが間違っています",
      "zh-cn": "用户名或密码错误",
      "zh-hk": "用戶名稱或密碼錯誤",
      "zh-tw": "使用者名稱或密碼錯誤"
    }),
    "Keep me logged in": (0, import_ext_gadget3.localize)({
      en: "Keep me logged in",
      ja: "ログイン状態を保持",
      "zh-hans": "记住我的登录状态",
      "zh-hant": "記住我的登入狀態"
    }),
    "Logging in": (0, import_ext_gadget3.localize)({
      en: "Logging in",
      ja: "ログインしています",
      "zh-hans": "正在登录",
      "zh-hant": "正在登入"
    }),
    Login: (0, import_ext_gadget3.localize)({
      en: "Login",
      ja: "ログイン",
      "zh-hans": "登录",
      "zh-hant": "登入"
    }),
    "Login cancelled": (0, import_ext_gadget3.localize)({
      en: "Login cancelled",
      ja: "ログインキャンセル",
      "zh-hans": "登录取消",
      "zh-hant": "登入取消"
    }),
    "Login succeed": (0, import_ext_gadget3.localize)({
      en: "Login succeed",
      ja: "ログインに成功しました",
      "zh-hans": "登录成功",
      "zh-hant": "登入成功"
    }),
    "Login token got": (0, import_ext_gadget3.localize)({
      en: "Login token got",
      ja: "ログイントークンの取得に成功しました",
      "zh-hans": "获取登录令牌成功",
      "zh-hant": "獲取登入權杖成功"
    }),
    "New password": (0, import_ext_gadget3.localize)({
      en: "New password",
      ja: "新しいパスワード",
      "zh-hans": "新密码",
      "zh-hant": "新密碼"
    }),
    "New password is required": (0, import_ext_gadget3.localize)({
      en: "New password is required",
      ja: "新しいパスワードを設定してください",
      "zh-hans": "需要设置新密码",
      "zh-hant": "需要設置新密碼"
    }),
    Password: (0, import_ext_gadget3.localize)({
      en: "Password",
      ja: "パスワード",
      "zh-hans": "密码",
      "zh-hant": "密碼"
    }),
    "Reset password": (0, import_ext_gadget3.localize)({
      en: "Reset password",
      ja: "パスワードをリセット",
      "zh-hans": "重置密码",
      "zh-hant": "重新設定密碼"
    }),
    Username: (0, import_ext_gadget3.localize)({
      en: "Username",
      ja: "利用者名",
      "zh-cn": "用户名",
      "zh-hk": "用戶名稱",
      "zh-tw": "使用者名稱"
    }),
    AgreedOrNot: (0, import_ext_gadget3.localize)({
      en: "Please read the relevant terms. If you agree, check the checkbox to confirm",
      ja: "関連する規約をお読みいただき、同意される場合は、チェックボックスにチェックを入れて確認してください",
      "zh-hans": "请阅读相关条款。若同意，勾选复选框以确认",
      "zh-hant": "請閲讀相關條款。若同意，勾選複選框以確認"
    }),
    DoubleCheckAgreedOrNot: (0, import_ext_gadget3.localize)({
      en: 'You have carefully read, fully understood and agreed to comply with our <a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="Terms of Service">Terms of Service</a>, <a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="Personal Information Protection Policy">Personal Information Protection Policy</a> and <a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="Constitution">Constitution</a>.',
      ja: 'あなたは本サイトの『<a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="利用規約">利用規約</a>』『<a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="個人情報保護方針">個人情報保護方針</a>』『<a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="百科章程">百科章程</a>』を十分に理解し、同意したことになります。',
      "zh-hans": '您已仔细阅读、充分了解并同意遵守本网站的《<a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="用户协议">用户协议</a>》《<a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="个人信息保护条例">个人信息保护条例</a>》《<a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="百科章程">百科章程</a>》。',
      "zh-hant": '您已仔細閱讀、充分了解並同意遵守本網站的《<a rel="noopener" target="_blank" href="/wiki/FWIKI:TOS" title="用戶協議">用戶協議</a>》《<a rel="noopener" target="_blank" href="/wiki/FWIKI:PRIVACY" title="個人信息保護條例">個人信息保護條例</a>》《<a rel="noopener" target="_blank" href="/wiki/FWIKI:BKZC" title="百科章程">百科章程</a>》。'
    }),
    Empty2FA: (0, import_ext_gadget3.localize)({
      en: "The 2FA verification code cannot be empty",
      ja: "2FA認証コードが入力されていません",
      "zh-hans": "2FA验证码不能为空",
      "zh-hant": "2FA驗證碼不能爲空"
    }),
    EmptyPassword: (0, import_ext_gadget3.localize)({
      en: "The password cannot be empty",
      ja: "パスワードが入力されていません",
      "zh-hans": "密码不能为空",
      "zh-hant": "密碼不能爲空"
    }),
    EmptyUsernameOrPassword: (0, import_ext_gadget3.localize)({
      en: "The username or password cannot be empty",
      ja: "利用者名またはパスワードが入力されていません",
      "zh-cn": "用户名或密码不能为空",
      "zh-hk": "用戶名稱或密碼不能爲空",
      "zh-tw": "使用者名稱或密碼不能爲空"
    }),
    "Network error": (0, import_ext_gadget3.localize)({
      en: "Network error. Redirecting...",
      ja: "ネットワークエラー、リダイレクト中...",
      "zh-hans": "网络异常。重定向中……",
      "zh-hant": "網路異常。重新導向中……"
    }),
    SelectedOrNot: (0, import_ext_gadget3.localize)({
      en: "Keep logged in for 6 months if selected; otherwise until the browser closes.",
      ja: "チェックを入れるとログイン状態が6ヶ月間保持され、入れない場合はブラウザを閉じるまで保持されます。",
      "zh-hans": "勾选则保持登录状态6个月，否则将在浏览器关闭时退出登录。",
      "zh-hant": "勾選则保持登入狀態6個月，否則將在瀏覽器關閉時登出。"
    }),
    TooFrequent: (0, import_ext_gadget3.localize)({
      en: "The user login is too frequent, please try again in five minutes",
      ja: "利用者が頻繁すぎるため、5分後に再試行してください",
      "zh-cn": "用户登录过于频繁，请五分钟后再试",
      "zh-hk": "用戶登入過於頻繁，請五分鐘後再試",
      "zh-tw": "使用者登入过于频繁，请五分钟后再试"
    }),
    "Unexpected API response": (0, import_ext_gadget3.localize)({
      en: "Unexpected API response: $1. Redirecting...",
      ja: "予期せぬAPIの応答：$1、リダイレクト中...",
      "zh-hans": "意外的API响应：$1。重定向中……",
      "zh-hant": "意外的API響應：$1。重新導向中……"
    }),
    "Login with QQ": (0, import_ext_gadget3.localize)({
      en: "Login with QQ",
      ja: "QQでログイン",
      "zh-hans": "QQ登录",
      "zh-hant": "QQ登入"
    }),
    Or: (0, import_ext_gadget3.localize)({
      en: "or",
      ja: "または",
      "zh-hans": "或",
      "zh-hant": "或"
    }),
    "QQ login description": (0, import_ext_gadget3.localize)({
      en: "Use your QQ account to log in quickly. You will be redirected to the QQ authorization page.",
      ja: "QQアカウントで素早くログインできます。QQ認証ページにリダイレクトします。",
      "zh-hans": "使用 QQ 账户快捷登录，即将跳转至 QQ 授权页面。",
      "zh-hant": "使用 QQ 賬戶快捷登入，即將跳轉至 QQ 授權頁面。"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/AjaxLogin/modules/util/oouiConfirm.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var ConfirmDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "ConfirmDialog",
  props: {
    message: {
      type: String,
      required: true
    },
    acceptLabel: {
      type: String,
      required: true
    },
    cancelLabel: {
      type: String,
      required: true
    },
    onAccept: {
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
    const accept = () => {
      close();
      props.onAccept();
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
      accept,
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
var import_vue2 = require("vue");
var _hoisted_1 = ["innerHTML"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: true,
    title: "",
    "hide-title": true,
    "primary-action": {
      label: $props.acceptLabel,
      actionType: "progressive"
    },
    "default-action": {
      label: $props.cancelLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.cancel,
    onPrimary: $setup.accept
  }, {
    default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createCommentVNode)(" The message is a localized, trusted HTML string from the gadget's own i18n. "), (0, import_vue2.createCommentVNode)(" eslint-disable-next-line vue/no-v-html "), (0, import_vue2.createElementVNode)("div", {
      innerHTML: $props.message
    }, null, 8, _hoisted_1)]),
    _: 1
    /* STABLE */
  }, 8, ["primary-action", "default-action"]);
}
//! src/AjaxLogin/modules/ConfirmDialog.vue
ConfirmDialog_default.render = render;
ConfirmDialog_default.__file = "src\\AjaxLogin\\modules\\ConfirmDialog.vue";
var ConfirmDialog_default2 = ConfirmDialog_default;
//! src/AjaxLogin/modules/util/oouiConfirm.ts
var oouiConfirm = (options) => new Promise((resolve) => {
  const root = document.createElement("div");
  document.body.append(root);
  let app = null;
  let settled = false;
  const settle = (value) => {
    if (settled) {
      return;
    }
    settled = true;
    unregisterCloser(close);
    app === null || app === void 0 || app.unmount();
    root.remove();
    resolve(value);
  };
  const close = () => {
    settle(false);
  };
  registerCloser(close);
  app = (0, import_vue3.createApp)(ConfirmDialog_default2, {
    message: options.message,
    acceptLabel: options.acceptLabel,
    cancelLabel: options.cancelLabel,
    onAccept: () => {
      settle(true);
    },
    onCancel: () => {
      settle(false);
    }
  });
  app.mount(root);
});
//! src/AjaxLogin/modules/util/checkValid.ts
var import_ext_gadget4 = require("ext.gadget.Toastify");
var checkValid = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (state, toastifyInstance) {
    let isAgreeTos = state.agreeTos;
    const isFill = ![state.username.trim(), state.password.trim()].includes("");
    toastifyInstance.hideToast();
    clearWindows();
    if (!isAgreeTos) {
      isAgreeTos = yield oouiConfirm({
        message: getMessage("DoubleCheckAgreedOrNot"),
        acceptLabel: getMessage("I agree"),
        cancelLabel: getMessage("Cancel")
      });
      if (!isAgreeTos) {
        toastifyInstance = (0, import_ext_gadget4.toastify)({
          text: getMessage("AgreedOrNot"),
          duration: -1
        }, "info");
      }
    } else if (!isFill) {
      toastifyInstance = (0, import_ext_gadget4.toastify)({
        text: getMessage("EmptyUsernameOrPassword"),
        duration: -1
      }, "info");
    }
    const isValid = isAgreeTos && isFill;
    return {
      isAgreeTos,
      isValid,
      toastifyInstance
    };
  });
  return function checkValid2(_x, _x2) {
    return _ref.apply(this, arguments);
  };
})();
//! src/AjaxLogin/modules/util/generateElements.ts
var import_vue7 = require("vue");
var import_vue4 = require("vue");
var import_codex2 = require("@wikimedia/codex");
var import_ext_gadget5 = require("ext.gadget.Util");
//! src/AjaxLogin/images/SimpleIconsQq.svg
var SimpleIconsQq_default = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24"><path fill="currentColor" d="M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673"/></svg>';
var import_vue5 = require("vue");
var LoginDialog_default = /* @__PURE__ */ (0, import_vue4.defineComponent)({
  __name: "LoginDialog",
  props: {
    state: {
      type: Object,
      required: true
    },
    hasQqConnect: {
      type: Boolean,
      required: true
    },
    onSubmit: {
      type: Function,
      required: true
    },
    onCancel: {
      type: Function,
      required: true
    },
    onQqClick: {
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
    const {
      username,
      password,
      keepLogin,
      agreeTos
    } = (0, import_vue5.toRefs)(props.state);
    const qqLoginUrl = "".concat(mw.util.getUrl("Special:Userlogin"), "?returnto=").concat(encodeURIComponent(location.href));
    const qqIconDataUrl = (0, import_ext_gadget5.generateSvgDataUrl)(SimpleIconsQq_default);
    const passwordResetUrl = mw.util.getUrl("Special:PasswordReset");
    const close = () => {
      emit("update:open", false);
    };
    const submit = () => {
      props.onSubmit();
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
      username,
      password,
      keepLogin,
      agreeTos,
      qqLoginUrl,
      qqIconDataUrl,
      passwordResetUrl,
      close,
      submit,
      cancel,
      handleOpenChange,
      get CdxCheckbox() {
        return import_codex2.CdxCheckbox;
      },
      get CdxDialog() {
        return import_codex2.CdxDialog;
      },
      get CdxTextInput() {
        return import_codex2.CdxTextInput;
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
var import_vue6 = require("vue");
var _hoisted_12 = {
  class: "gadget-ajax-login"
};
var _hoisted_2 = {
  class: "gadget-ajax-login__inputs"
};
var _hoisted_3 = {
  class: "gadget-ajax-login__forgot"
};
var _hoisted_4 = ["href", "title"];
var _hoisted_5 = {
  class: "gadget-ajax-login__remember"
};
var _hoisted_6 = {
  class: "gadget-ajax-login__help"
};
var _hoisted_7 = {
  class: "gadget-ajax-login__tos"
};
var _hoisted_8 = ["innerHTML"];
var _hoisted_9 = {
  key: 0,
  class: "gadget-ajax-login__qq"
};
var _hoisted_10 = {
  class: "gadget-ajax-login__qq-or"
};
var _hoisted_11 = ["title"];
var _hoisted_122 = ["src"];
function render2(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue6.openBlock)(), (0, import_vue6.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $setup.getMessage("Login"),
    "primary-action": {
      label: $setup.getMessage("Login"),
      actionType: "progressive"
    },
    "default-action": {
      label: $setup.getMessage("Cancel")
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.cancel,
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue6.withCtx)(() => [(0, import_vue6.createElementVNode)("div", _hoisted_12, [(0, import_vue6.createElementVNode)("div", _hoisted_2, [(0, import_vue6.createVNode)($setup["CdxTextInput"], {
      modelValue: $setup.username,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.username = $event),
      placeholder: $setup.getMessage("Username")
    }, null, 8, ["modelValue", "placeholder"]), (0, import_vue6.createVNode)($setup["CdxTextInput"], {
      modelValue: $setup.password,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.password = $event),
      "input-type": "password",
      placeholder: $setup.getMessage("Password"),
      onKeyup: (0, import_vue6.withKeys)($setup.submit, ["enter"])
    }, null, 8, ["modelValue", "placeholder"])]), (0, import_vue6.createElementVNode)("div", _hoisted_3, [(0, import_vue6.createElementVNode)("a", {
      href: $setup.passwordResetUrl,
      title: $setup.getMessage("Reset password")
    }, (0, import_vue6.toDisplayString)($setup.getMessage("Forgot password?")), 9, _hoisted_4)]), (0, import_vue6.createElementVNode)("div", _hoisted_5, [(0, import_vue6.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.keepLogin,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.keepLogin = $event)
    }, {
      default: (0, import_vue6.withCtx)(() => [(0, import_vue6.createTextVNode)(
        (0, import_vue6.toDisplayString)($setup.getMessage("Keep me logged in")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"]), (0, import_vue6.createElementVNode)(
      "div",
      _hoisted_6,
      (0, import_vue6.toDisplayString)($setup.getMessage("SelectedOrNot")),
      1
      /* TEXT */
    )]), (0, import_vue6.createElementVNode)("div", _hoisted_7, [(0, import_vue6.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.agreeTos,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.agreeTos = $event)
    }, {
      default: (0, import_vue6.withCtx)(() => [(0, import_vue6.createTextVNode)(
        (0, import_vue6.toDisplayString)($setup.getMessage("I agree with the relevant terms")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"])]), (0, import_vue6.createCommentVNode)(" eslint-disable vue/no-v-html "), (0, import_vue6.createElementVNode)("div", {
      class: "gadget-ajax-login__tos-label",
      innerHTML: $setup.getMessage("help for I agree with the relevant terms")
    }, null, 8, _hoisted_8), (0, import_vue6.createCommentVNode)(" eslint-enable vue/no-v-html "), $props.hasQqConnect ? ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("div", _hoisted_9, [(0, import_vue6.createElementVNode)(
      "span",
      _hoisted_10,
      (0, import_vue6.toDisplayString)($setup.getMessage("Or")),
      1
      /* TEXT */
    ), (0, import_vue6.createElementVNode)("a", {
      class: "gadget-ajax-login__qq-button",
      href: $setup.qqLoginUrl,
      title: $setup.getMessage("QQ login description"),
      onClick: _cache[4] || (_cache[4] = (...args) => $setup.props.onQqClick && $setup.props.onQqClick(...args))
    }, [(0, import_vue6.createElementVNode)("img", {
      src: $setup.qqIconDataUrl,
      alt: "QQ",
      width: "20",
      height: "20"
    }, null, 8, _hoisted_122), (0, import_vue6.createTextVNode)(
      " " + (0, import_vue6.toDisplayString)($setup.getMessage("Login with QQ")),
      1
      /* TEXT */
    )], 8, _hoisted_11)])) : (0, import_vue6.createCommentVNode)("v-if", true)])]),
    _: 1
    /* STABLE */
  }, 8, ["title", "primary-action", "default-action"]);
}
//! src/AjaxLogin/modules/LoginDialog.vue
LoginDialog_default.render = render2;
LoginDialog_default.__file = "src\\AjaxLogin\\modules\\LoginDialog.vue";
LoginDialog_default.__scopeId = "data-v-446174ba";
var LoginDialog_default2 = LoginDialog_default;
//! src/AjaxLogin/modules/util/generateElements.ts
var generateElements = (isAgreeTos, callbacks) => {
  const state = (0, import_vue7.reactive)({
    username: "",
    password: "",
    keepLogin: false,
    agreeTos: isAgreeTos
  });
  const hasQqConnect = Boolean(mw.config.get("wgQQConnectAppId"));
  const root = document.createElement("div");
  document.body.append(root);
  let app = null;
  let closed = false;
  const close = () => {
    if (closed) {
      return;
    }
    closed = true;
    unregisterCloser(close);
    app === null || app === void 0 || app.unmount();
    root.remove();
  };
  registerCloser(close);
  app = (0, import_vue7.createApp)(LoginDialog_default2, {
    state,
    hasQqConnect,
    onSubmit: callbacks.onSubmit,
    onCancel: callbacks.onCancel,
    onQqClick: callbacks.onQqClick
  });
  app.mount(root);
  return {
    state
  };
};
//! src/AjaxLogin/modules/util/oouiPrompt.ts
var import_vue11 = require("vue");
var import_vue8 = require("vue");
var import_codex3 = require("@wikimedia/codex");
var import_vue9 = require("vue");
var PromptDialog_default = /* @__PURE__ */ (0, import_vue8.defineComponent)({
  __name: "PromptDialog",
  props: {
    title: {
      type: String,
      required: true
    },
    placeholder: {
      type: String,
      required: true
    },
    cancelLabel: {
      type: String,
      required: true
    },
    onAccept: {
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
    const value = (0, import_vue9.ref)("");
    const wrapper = (0, import_vue9.ref)(null);
    (0, import_vue9.onMounted)(() => {
      var _wrapper$value;
      (_wrapper$value = wrapper.value) === null || _wrapper$value === void 0 || (_wrapper$value = _wrapper$value.querySelector("input")) === null || _wrapper$value === void 0 || _wrapper$value.focus();
    });
    const close = () => {
      emit("update:open", false);
    };
    const accept = () => {
      close();
      props.onAccept(value.value);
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
      value,
      wrapper,
      close,
      accept,
      cancel,
      handleOpenChange,
      get CdxDialog() {
        return import_codex3.CdxDialog;
      },
      get CdxTextInput() {
        return import_codex3.CdxTextInput;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue10 = require("vue");
var _hoisted_13 = {
  ref: "wrapper"
};
function render3(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue10.openBlock)(), (0, import_vue10.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $props.title,
    "default-action": {
      label: $props.cancelLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.cancel
  }, {
    default: (0, import_vue10.withCtx)(() => [(0, import_vue10.createElementVNode)(
      "div",
      _hoisted_13,
      [(0, import_vue10.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.value = $event),
        placeholder: $props.placeholder,
        onKeyup: (0, import_vue10.withKeys)($setup.accept, ["enter"])
      }, null, 8, ["modelValue", "placeholder"])],
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["title", "default-action"]);
}
//! src/AjaxLogin/modules/PromptDialog.vue
PromptDialog_default.render = render3;
PromptDialog_default.__file = "src\\AjaxLogin\\modules\\PromptDialog.vue";
var PromptDialog_default2 = PromptDialog_default;
//! src/AjaxLogin/modules/util/oouiPrompt.ts
var oouiPrompt = (retypePassword) => new Promise((resolve) => {
  const root = document.createElement("div");
  document.body.append(root);
  let app = null;
  let settled = false;
  const settle = (value) => {
    if (settled) {
      return;
    }
    settled = true;
    unregisterCloser(close);
    app === null || app === void 0 || app.unmount();
    root.remove();
    resolve(value);
  };
  const close = () => {
    settle(null);
  };
  registerCloser(close);
  app = (0, import_vue11.createApp)(PromptDialog_default2, {
    title: retypePassword ? getMessage("Enter password") : getMessage("Enter 2FA verification code"),
    placeholder: retypePassword ? getMessage("New password") : getMessage("6-digit number"),
    cancelLabel: getMessage("Cancel"),
    onAccept: (value) => {
      settle(value);
    },
    onCancel: () => {
      settle(null);
    }
  });
  app.mount(root);
});
//! src/AjaxLogin/modules/util/queryLoginToken.ts
var import_ext_gadget6 = require("ext.gadget.Toastify");
var queryLoginToken = /* @__PURE__ */ (function() {
  var _ref2 = _asyncToGenerator(function* (toastifyInstance) {
    toastifyInstance.hideToast();
    toastifyInstance = (0, import_ext_gadget6.toastify)({
      text: getMessage("Getting login token")
    });
    const loginToken = yield api.getToken("login");
    toastifyInstance.hideToast();
    toastifyInstance = (0, import_ext_gadget6.toastify)({
      text: getMessage("Login token got"),
      duration: -1
    });
    return {
      loginToken,
      toastifyInstance
    };
  });
  return function queryLoginToken2(_x3) {
    return _ref2.apply(this, arguments);
  };
})();
//! src/AjaxLogin/modules/util/redirectOriginLoginPage.ts
var import_ext_gadget7 = require("ext.gadget.Util");
var redirectOriginLoginPage = /* @__PURE__ */ (function() {
  var _ref3 = _asyncToGenerator(function* () {
    clearWindows();
    yield (0, import_ext_gadget7.delay)(3 * 1e3);
    location.href = mw.util.getUrl("Special:Userlogin");
  });
  return function redirectOriginLoginPage2() {
    return _ref3.apply(this, arguments);
  };
})();
//! src/AjaxLogin/modules/util/showError.ts
var import_ext_gadget8 = require("ext.gadget.Toastify");
var showError = (error, toastifyInstance) => {
  console.error("[AjaxLogin] Ajax error:", error);
  toastifyInstance.hideToast();
  (0, import_ext_gadget8.toastify)({
    text: getMessage("Network error"),
    close: true,
    duration: -1
  }, "error");
};
//! src/AjaxLogin/modules/core.ts
var import_ext_gadget9 = require("ext.gadget.Toastify");
var ajaxLogin = (toastifyInstance, isAgreeTos = false) => {
  const {
    state
  } = generateElements(isAgreeTos, {
    onSubmit: () => {
      void check();
    },
    onCancel: () => {
      toastifyInstance.hideToast();
      clearWindows();
    },
    // Intercept QQ login click: require ToS agreement before redirecting
    onQqClick: (event) => {
      if (!state.agreeTos) {
        event.preventDefault();
        toastifyInstance = (0, import_ext_gadget9.toastify)({
          text: getMessage("AgreedOrNot"),
          duration: -1
        }, "info");
      }
    }
  });
  let loginToken = "";
  const _login = /* @__PURE__ */ (function() {
    var _ref4 = _asyncToGenerator(function* ({
      loginContinue = false,
      retypePassword = false
    } = {}) {
      try {
        var _response$clientlogin, _response$clientlogin2;
        if (!loginContinue) {
          ({
            loginToken,
            toastifyInstance
          } = yield queryLoginToken(toastifyInstance));
        }
        const params = {
          action: "clientlogin",
          format: "json",
          formatversion: "2",
          logintoken: loginToken,
          loginreturnurl: location.href,
          username: state.username,
          password: state.password
        };
        if (state.keepLogin) {
          params.rememberMe = true;
        }
        if (loginContinue || retypePassword) {
          clearWindows();
          delete params.loginreturnurl;
          delete params.username;
          delete params.password;
          params.logincontinue = true;
          const value = yield oouiPrompt(retypePassword);
          toastifyInstance.hideToast();
          if (value === null) {
            (0, import_ext_gadget9.toastify)({
              text: getMessage("Login cancelled")
            }, "info");
            clearWindows();
            return;
          } else if (value === "") {
            if (retypePassword) {
              toastifyInstance = (0, import_ext_gadget9.toastify)({
                text: getMessage("EmptyPassword"),
                duration: -1
              }, "warning");
              void _login({
                retypePassword: true
              });
            } else {
              toastifyInstance = (0, import_ext_gadget9.toastify)({
                text: getMessage("Empty2FA"),
                duration: -1
              }, "warning");
              void _login({
                loginContinue: true
              });
            }
            return;
          }
          if (retypePassword) {
            params.password = value;
            params.retype = value;
          } else {
            params.OATHToken = value;
          }
        }
        toastifyInstance.hideToast();
        toastifyInstance = (0, import_ext_gadget9.toastify)({
          text: getMessage("Logging in")
        }, "info");
        const response = yield api.post(params);
        toastifyInstance.hideToast();
        if (((_response$clientlogin = response["clientlogin"]) === null || _response$clientlogin === void 0 ? void 0 : _response$clientlogin.status) === "PASS") {
          (0, import_ext_gadget9.toastify)({
            text: getMessage("Login succeed")
          }, "success");
          location.reload();
        } else if ((_response$clientlogin2 = response["clientlogin"]) !== null && _response$clientlogin2 !== void 0 && _response$clientlogin2.messagecode) {
          const {
            messagecode
          } = response["clientlogin"];
          switch (messagecode) {
            case "login-throttled":
              toastifyInstance = (0, import_ext_gadget9.toastify)({
                text: getMessage("TooFrequent"),
                duration: -1
              }, "error");
              break;
            case "oathauth-auth-ui":
              void _login({
                loginContinue: true
              });
              break;
            case "oathauth-login-failed":
              toastifyInstance = (0, import_ext_gadget9.toastify)({
                text: getMessage("Invalid 2FA verification code"),
                duration: -1
              }, "warning");
              void _login({
                loginContinue: true
              });
              break;
            case "resetpass-temp-emailed":
              toastifyInstance = (0, import_ext_gadget9.toastify)({
                text: getMessage("New password is required"),
                duration: -1
              }, "warning");
              void _login({
                retypePassword: true
              });
              break;
            case "wrongpassword":
              toastifyInstance = (0, import_ext_gadget9.toastify)({
                text: getMessage("Invalid username or password"),
                duration: -1
              }, "warning");
              clearWindows();
              ajaxLogin(toastifyInstance);
              break;
            default:
              (0, import_ext_gadget9.toastify)({
                text: getMessage("Unexpected API response").replace("$1", messagecode),
                close: true,
                duration: -1
              }, "error");
              void redirectOriginLoginPage();
          }
        }
      } catch (error) {
        showError(error, toastifyInstance);
        void redirectOriginLoginPage();
      }
    });
    return function login() {
      return _ref4.apply(this, arguments);
    };
  })();
  const check = /* @__PURE__ */ (function() {
    var _ref5 = _asyncToGenerator(function* () {
      const {
        isValid,
        isAgreeTos: lastIsAgreeTos,
        toastifyInstance: lastToastifyInstance
      } = yield checkValid(state, toastifyInstance);
      toastifyInstance = lastToastifyInstance;
      if (isValid) {
        void _login();
      } else {
        ajaxLogin(toastifyInstance, lastIsAgreeTos);
      }
    });
    return function check2() {
      return _ref5.apply(this, arguments);
    };
  })();
};
//! src/AjaxLogin/AjaxLogin.ts
void (0, import_ext_gadget10.getBody)().then(function initAutoLogin($body) {
  if (mw.config.get(configKey)) {
    return;
  }
  const {
    wgUserName
  } = mw.config.get();
  if (wgUserName) {
    return;
  }
  const $loginElement = $body.find(loginElementSelector);
  if (!$loginElement.length) {
    return;
  }
  const fakeToastifyInstance = {
    hideToast: () => {
    }
  };
  const eventListener = (event) => {
    if (!(0, import_ext_gadget10.checkA11yConfirmKey)(event)) {
      return;
    }
    event.preventDefault();
    ajaxLogin(fakeToastifyInstance);
  };
  addListener($loginElement, eventListener);
  mw.config.set(configKey, true);
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0FqYXhMb2dpbi9vcHRpb25zLmpzb24iLCAic3JjL0FqYXhMb2dpbi9BamF4TG9naW4udHMiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL2FkZExpc3RlbmVyLnRzIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy9hcGkudHMiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL2RpYWxvZ01hbmFnZXIudHMiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL2kxOG4udHMiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL3V0aWwvb291aUNvbmZpcm0udHMiLCAiZGlzdC9BamF4TG9naW4vc3JjL0FqYXhMb2dpbi9tb2R1bGVzL0NvbmZpcm1EaWFsb2cudnVlIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxGdXJyeVdpa2lcXEZ1cnJ5V2lraUdhZGdldHNcXHNyY1xcQWpheExvZ2luXFxtb2R1bGVzXFxDb25maXJtRGlhbG9nLnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy9Db25maXJtRGlhbG9nLnZ1ZSIsICJzcmMvQWpheExvZ2luL21vZHVsZXMvdXRpbC9jaGVja1ZhbGlkLnRzIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy91dGlsL2dlbmVyYXRlRWxlbWVudHMudHMiLCAiZGlzdC9BamF4TG9naW4vc3JjL0FqYXhMb2dpbi9tb2R1bGVzL0xvZ2luRGlhbG9nLnZ1ZSIsICJzcmMvQWpheExvZ2luL2ltYWdlcy9TaW1wbGVJY29uc1FxLnN2ZyIsICJzZmMtdGVtcGxhdGU6RTpcXGdoUmVwb1xcRnVycnlXaWtpXFxGdXJyeVdpa2lHYWRnZXRzXFxzcmNcXEFqYXhMb2dpblxcbW9kdWxlc1xcTG9naW5EaWFsb2cudnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL0xvZ2luRGlhbG9nLnZ1ZSIsICJzcmMvQWpheExvZ2luL21vZHVsZXMvdXRpbC9vb3VpUHJvbXB0LnRzIiwgImRpc3QvQWpheExvZ2luL3NyYy9BamF4TG9naW4vbW9kdWxlcy9Qcm9tcHREaWFsb2cudnVlIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxGdXJyeVdpa2lcXEZ1cnJ5V2lraUdhZGdldHNcXHNyY1xcQWpheExvZ2luXFxtb2R1bGVzXFxQcm9tcHREaWFsb2cudnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL1Byb21wdERpYWxvZy52dWUiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL3V0aWwvcXVlcnlMb2dpblRva2VuLnRzIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy91dGlsL3JlZGlyZWN0T3JpZ2luTG9naW5QYWdlLnRzIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy91dGlsL3Nob3dFcnJvci50cyIsICJzcmMvQWpheExvZ2luL21vZHVsZXMvY29yZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsie1xuXHRcImxvZ2luRWxlbWVudFNlbGVjdG9yXCI6IFwiYTpoYXMoLmFqYXhsb2dpbi1tb3VudC1wb2ludCksI3B0LWxvZ2luIGEsI3B0LWxvZ2luPmEsLnZlY3Rvci11c2VyLW1lbnUtbG9naW4+YSwjdXNlci10b29scz5hW2hyZWYqPVxcXCJTcGVjaWFsXFxcIl0sI3AtcGVyc29uYWwgYVtocmVmKj1cXFwiVXNlckxvZ2luXFxcIl1cIixcblx0XCJjb25maWdLZXlcIjogXCJnYWRnZXQtQWpheExvZ2luX19Jbml0aWFsaXplZFwiLFxuXHRcInZlcnNpb25cIjogXCI0LjFcIlxufVxuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHtjaGVja0ExMXlDb25maXJtS2V5LCBnZXRCb2R5fSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuaW1wb3J0IHthZGRMaXN0ZW5lcn0gZnJvbSAnLi9tb2R1bGVzL2FkZExpc3RlbmVyJztcbmltcG9ydCB7YWpheExvZ2lufSBmcm9tICcuL21vZHVsZXMvY29yZSc7XG5cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gaW5pdEF1dG9Mb2dpbigkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB2b2lkIHtcblx0Ly8gR3VhcmQgYWdhaW5zdCBkb3VibGUgaW5jbHVzaW9uc1xuXHRpZiAobXcuY29uZmlnLmdldChPUFRJT05TLmNvbmZpZ0tleSkpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCB7d2dVc2VyTmFtZX0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0aWYgKHdnVXNlck5hbWUpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCAkbG9naW5FbGVtZW50OiBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+ID0gJGJvZHkuZmluZDxIVE1MQW5jaG9yRWxlbWVudD4oT1BUSU9OUy5sb2dpbkVsZW1lbnRTZWxlY3Rvcik7XG5cdGlmICghJGxvZ2luRWxlbWVudC5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBmYWtlVG9hc3RpZnlJbnN0YW5jZTogVG9hc3RpZnlJbnN0YW5jZSA9IHtcblx0XHRoaWRlVG9hc3Q6ICgpID0+IHt9LFxuXHR9O1xuXG5cdGNvbnN0IGV2ZW50TGlzdGVuZXIgPSAoZXZlbnQ6IEpRdWVyeS5DbGlja0V2ZW50IHwgSlF1ZXJ5LktleURvd25FdmVudCk6IHZvaWQgPT4ge1xuXHRcdGlmICghY2hlY2tBMTF5Q29uZmlybUtleShldmVudCkpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdGFqYXhMb2dpbihmYWtlVG9hc3RpZnlJbnN0YW5jZSk7XG5cdH07XG5cdGFkZExpc3RlbmVyKCRsb2dpbkVsZW1lbnQsIGV2ZW50TGlzdGVuZXIpO1xuXG5cdC8vIFNldCBndWFyZFxuXHRtdy5jb25maWcuc2V0KE9QVElPTlMuY29uZmlnS2V5LCB0cnVlKTtcbn0pO1xuIiwgImltcG9ydCB7ZmlsdGVyQWx0ZXJlZENsaWNrc30gZnJvbSAnZXh0LmdhZGdldC5GaWx0ZXJBbHRlcmVkQ2xpY2tzJztcblxuY29uc3QgYWRkTGlzdGVuZXIgPSAoXG5cdCRlbGVtZW50OiBKUXVlcnksXG5cdGV2ZW50TGlzdGVuZXI6IChldmVudDogSlF1ZXJ5LkNsaWNrRXZlbnQgfCBKUXVlcnkuS2V5RG93bkV2ZW50KSA9PiB2b2lkXG4pOiB2b2lkID0+IHtcblx0JGVsZW1lbnQub24oJ2NsaWNrJywgZmlsdGVyQWx0ZXJlZENsaWNrcyhldmVudExpc3RlbmVyKSk7XG5cdCRlbGVtZW50Lm9uKCdrZXlkb3duJywgZXZlbnRMaXN0ZW5lcik7XG59O1xuXG5leHBvcnQge2FkZExpc3RlbmVyfTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxudHlwZSBDbGllbnRMb2dpblBhcmFtcyA9IEFwaUNsaWVudExvZ2luUGFyYW1zICYge1xuXHR1c2VybmFtZT86IHN0cmluZztcblx0cGFzc3dvcmQ/OiBzdHJpbmc7XG5cdHJlbWVtYmVyTWU/OiBib29sZWFuO1xuXHRyZXR5cGU/OiBzdHJpbmc7XG5cdE9BVEhUb2tlbj86IHN0cmluZztcbn07XG5cbmNvbnN0IGFwaTogbXcuQXBpID0gaW5pdE13QXBpKGBBamF4TG9naW4vJHtPUFRJT05TLnZlcnNpb259YCk7XG5cbmV4cG9ydCB7dHlwZSBDbGllbnRMb2dpblBhcmFtcywgYXBpfTtcbiIsICIvKipcbiAqIExpZ2h0d2VpZ2h0IHJlcGxhY2VtZW50IGZvciB0aGUgZm9ybWVyIGBPTy51aS5XaW5kb3dNYW5hZ2VyYC5cbiAqXG4gKiBFYWNoIFZ1ZS1iYWNrZWQgZGlhbG9nIHJlZ2lzdGVycyBhIGBjbG9zZXJgIHRoYXQgdW5tb3VudHMgaXQgKGFuZCByZXNvbHZlcyBhbnkgcGVuZGluZyBwcm9taXNlIHdpdGhcbiAqIGEgY2FuY2VsIHZhbHVlKS4gYGNsZWFyV2luZG93c2AgZGlzbWlzc2VzIGV2ZXJ5IGN1cnJlbnRseSBvcGVuIGRpYWxvZywgbWlycm9yaW5nXG4gKiBgT08udWkuV2luZG93TWFuYWdlciNjbGVhcldpbmRvd3NgLlxuICovXG5jb25zdCBjbG9zZXJzID0gbmV3IFNldDwoKSA9PiB2b2lkPigpO1xuXG5jb25zdCByZWdpc3RlckNsb3NlciA9IChjbG9zZXI6ICgpID0+IHZvaWQpOiB2b2lkID0+IHtcblx0Y2xvc2Vycy5hZGQoY2xvc2VyKTtcbn07XG5cbmNvbnN0IHVucmVnaXN0ZXJDbG9zZXIgPSAoY2xvc2VyOiAoKSA9PiB2b2lkKTogdm9pZCA9PiB7XG5cdGNsb3NlcnMuZGVsZXRlKGNsb3Nlcik7XG59O1xuXG5jb25zdCBjbGVhcldpbmRvd3MgPSAoKTogdm9pZCA9PiB7XG5cdGZvciAoY29uc3QgY2xvc2VyIG9mIFsuLi5jbG9zZXJzXSkge1xuXHRcdGNsb3NlcigpO1xuXHR9XG5cdGNsb3NlcnMuY2xlYXIoKTtcbn07XG5cbmV4cG9ydCB7Y2xlYXJXaW5kb3dzLCByZWdpc3RlckNsb3NlciwgdW5yZWdpc3RlckNsb3Nlcn07XG4iLCAiaW1wb3J0IHtsb2NhbGl6ZX0gZnJvbSAnZXh0LmdhZGdldC5pMThuJztcblxuY29uc3QgZ2V0STE4bk1lc3NhZ2VzID0gKCkgPT4ge1xuXHRyZXR1cm4ge1xuXHRcdCc2LWRpZ2l0IG51bWJlcic6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnNi1kaWdpdCBudW1iZXInLFxuXHRcdFx0amE6ICc25qGB44Gu5pWw5a2XJyxcblx0XHRcdCd6aC1oYW5zJzogJzbkvY3mlbDlrZcnLFxuXHRcdFx0J3poLWhhbnQnOiAnNuS9jeaVuOWtlycsXG5cdFx0fSksXG5cdFx0Q2FuY2VsOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0NhbmNlbCcsXG5cdFx0XHRqYTogJ+OCreODo+ODs+OCu+ODqycsXG5cdFx0XHR6aDogJ+WPlua2iCcsXG5cdFx0fSksXG5cdFx0J0VudGVyIHBhc3N3b3JkJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdFbnRlciBwYXNzd29yZCcsXG5cdFx0XHRqYTogJ+ODkeOCueODr+ODvOODiScsXG5cdFx0XHQnemgtaGFucyc6ICfor7fovpPlhaXlr4bnoIEnLFxuXHRcdFx0J3poLWhhbnQnOiAn6KuL6Ly45YWl5a+G56K8Jyxcblx0XHR9KSxcblx0XHQnRW50ZXIgMkZBIHZlcmlmaWNhdGlvbiBjb2RlJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICcyRkEgdmVyaWZpY2F0aW9uIGNvZGUnLFxuXHRcdFx0amE6ICcyRkHoqo3oqLzjgrPjg7zjg4knLFxuXHRcdFx0J3poLWhhbnMnOiAn6K+36L6T5YWlMkZB6aqM6K+B56CBJyxcblx0XHRcdCd6aC1oYW50JzogJ+iri+i8uOWFpTJGQempl+itieeivCcsXG5cdFx0fSksXG5cdFx0J0ZvcmdvdCBwYXNzd29yZD8nOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0ZvcmdvdCBwYXNzd29yZD8nLFxuXHRcdFx0amE6ICfjg5Hjgrnjg6/jg7zjg4njgpLjgYrlv5jjgozjgafjgZnjgYvvvJ8nLFxuXHRcdFx0J3poLWhhbnMnOiAn5b+Y6K6w5a+G56CB77yfJyxcblx0XHRcdCd6aC1oYW50JzogJ+W/mOiomOWvhueivO+8nycsXG5cdFx0fSksXG5cdFx0J0dldHRpbmcgbG9naW4gdG9rZW4nOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0dldHRpbmcgbG9naW4gdG9rZW4nLFxuXHRcdFx0amE6ICfjg63jgrDjgqTjg7Pjg4jjg7zjgq/jg7PjgpLlj5blvpfjgZfjgabjgYTjgb7jgZknLFxuXHRcdFx0J3poLWhhbnMnOiAn5q2j5Zyo6I635Y+W55m75b2V5Luk54mMJyxcblx0XHRcdCd6aC1oYW50JzogJ+ato+WcqOeNsuWPlueZu+WFpeasiuadlicsXG5cdFx0fSksXG5cdFx0J2hlbHAgZm9yIEkgYWdyZWUgd2l0aCB0aGUgcmVsZXZhbnQgdGVybXMnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1doZW4geW91IGxvZ2luLCBpdCBtZWFucyB0aGF0IHlvdSBoYXZlIGNhcmVmdWxseSByZWFkLCBmdWxseSB1bmRlcnN0b29kIGFuZCBhZ3JlZWQgdG8gY29tcGx5IHdpdGggb3VyIDxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOlRPU1wiIHRpdGxlPVwiVGVybXMgb2YgU2VydmljZVwiPlRlcm1zIG9mIFNlcnZpY2U8L2E+LCA8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9GV0lLSTpQUklWQUNZXCIgdGl0bGU9XCJQZXJzb25hbCBJbmZvcm1hdGlvbiBQcm90ZWN0aW9uIFBvbGljeVwiPlBlcnNvbmFsIEluZm9ybWF0aW9uIFByb3RlY3Rpb24gUG9saWN5PC9hPiBhbmQgPGVtPnRoZSA8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9GV0lLSTpCS1pDXCIgdGl0bGU9XCJDb25zdGl0dXRpb25cIj5Db25zdGl0dXRpb248L2E+PC9lbT4uJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz44KS44GZ44KL44Go44CB44GC44Gq44Gf44Gv5pys44K144Kk44OI44Gu44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6VE9TXCIgdGl0bGU9XCLliKnnlKjopo/ntIRcIj7liKnnlKjopo/ntIQ8L2E+44CP44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwi5YCL5Lq65oOF5aCx5L+d6K235pa56YedXCI+5YCL5Lq65oOF5aCx5L+d6K235pa56YedPC9hPuOAj+OAjjxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIueZvuenkeeroOeoi1wiPueZvuenkeeroOeoizwvYT7jgI/jgpLljYHliIbjgavnkIbop6PjgZfjgIHlkIzmhI/jgZfjgZ/jgZPjgajjgavjgarjgorjgb7jgZnjgIInLFxuXHRcdFx0J3poLWhhbnMnOlxuXHRcdFx0XHQn55m75b2V5pe277yM5Y2z5Luj6KGo5oKo5bey5LuU57uG6ZiF6K+744CB5YWF5YiG5LqG6Kej5bm25ZCM5oSP6YG15a6I5pys572R56uZ55qE44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6VE9TXCIgdGl0bGU9XCLnlKjmiLfljY/orq5cIj7nlKjmiLfljY/orq48L2E+44CL44CB44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwi5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LXCI+5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LPC9hPuOAi+WPiuOAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIueZvuenkeeroOeoi1wiPueZvuenkeeroOeoizwvYT7jgIvjgIInLFxuXHRcdFx0J3poLWhhbnQnOlxuXHRcdFx0XHQn55m76YyE5pmC77yM5Y2z5Luj6KGo5oKo5bey5LuU57Sw6Zax6K6A44CB5YWF5YiG5LqG6Kej5Lim5ZCM5oSP6YG15a6I5pys57ay56uZ55qE44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6VE9TXCIgdGl0bGU9XCLnlKjmiLbljZTorbBcIj7nlKjmiLbljZTorbA8L2E+44CL44CB44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwi5YCL5Lq65L+h5oGv5L+d6K235qKd5L6LXCI+5YCL5Lq65L+h5oGv5L+d6K235qKd5L6LPC9hPuOAi+WPiuOAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIueZvuenkeeroOeoi1wiPueZvuenkeeroOeoizwvYT7jgIvjgIInLFxuXHRcdH0pLFxuXHRcdCdJIGFncmVlJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdJIGFncmVlJyxcblx0XHRcdGphOiAn5ZCM5oSP44GZ44KLJyxcblx0XHRcdHpoOiAn5oiR5ZCM5oSPJyxcblx0XHR9KSxcblx0XHQnSSBhZ3JlZSB3aXRoIHRoZSByZWxldmFudCB0ZXJtcyc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnSSBhZ3JlZSB3aXRoIHRoZSByZWxldmFudCB0ZXJtcycsXG5cdFx0XHRqYTogJ+mWoumAo+OBmeOCi+imj+e0hOOCkuiqreOBv+OAgeWQjOaEjycsXG5cdFx0XHQnemgtaGFucyc6ICfmiJHlt7LpmIXor7vlubblkIzmhI/nm7jlhbPmnaHmrL4nLFxuXHRcdFx0J3poLWhhbnQnOiAn5oiR5bey6Zay6K6A5Lim5ZCM5oSP55u46Zec5qKd5qy+Jyxcblx0XHR9KSxcblx0XHQnSW52YWxpZCAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0ludmFsaWQgMkZBIHZlcmlmaWNhdGlvbiBjb2RlJyxcblx0XHRcdGphOiAnMkZB6KqN6Ki844Kz44O844OJ44GM6ZaT6YGV44Gj44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1oYW5zJzogJzJGQemqjOivgeeggemUmeivrycsXG5cdFx0XHQnemgtaGFudCc6ICcyRkHpqZforYnnorzpjK/oqqQnLFxuXHRcdH0pLFxuXHRcdCdJbnZhbGlkIHVzZXJuYW1lIG9yIHBhc3N3b3JkJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdJbnZhbGlkIHVzZXJuYW1lIG9yIHBhc3N3b3JkJyxcblx0XHRcdGphOiAn5Yip55So6ICF5ZCN44G+44Gf44Gv44OR44K544Ov44O844OJ44GM6ZaT6YGV44Gj44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLflkI3miJblr4bnoIHplJnor68nLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItuWQjeeoseaIluWvhueivOmMr+iqpCcsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF5ZCN56ix5oiW5a+G56K86Yyv6KqkJyxcblx0XHR9KSxcblx0XHQnS2VlcCBtZSBsb2dnZWQgaW4nOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0tlZXAgbWUgbG9nZ2VkIGluJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz54q25oWL44KS5L+d5oyBJyxcblx0XHRcdCd6aC1oYW5zJzogJ+iusOS9j+aIkeeahOeZu+W9leeKtuaAgScsXG5cdFx0XHQnemgtaGFudCc6ICfoqJjkvY/miJHnmoTnmbvlhaXni4DmhYsnLFxuXHRcdH0pLFxuXHRcdCdMb2dnaW5nIGluJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdMb2dnaW5nIGluJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz44GX44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ato+WcqOeZu+W9lScsXG5cdFx0XHQnemgtaGFudCc6ICfmraPlnKjnmbvlhaUnLFxuXHRcdH0pLFxuXHRcdExvZ2luOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvZ2luJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44OzJyxcblx0XHRcdCd6aC1oYW5zJzogJ+eZu+W9lScsXG5cdFx0XHQnemgtaGFudCc6ICfnmbvlhaUnLFxuXHRcdH0pLFxuXHRcdCdMb2dpbiBjYW5jZWxsZWQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvZ2luIGNhbmNlbGxlZCcsXG5cdFx0XHRqYTogJ+ODreOCsOOCpOODs+OCreODo+ODs+OCu+ODqycsXG5cdFx0XHQnemgtaGFucyc6ICfnmbvlvZXlj5bmtognLFxuXHRcdFx0J3poLWhhbnQnOiAn55m75YWl5Y+W5raIJyxcblx0XHR9KSxcblx0XHQnTG9naW4gc3VjY2VlZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTG9naW4gc3VjY2VlZCcsXG5cdFx0XHRqYTogJ+ODreOCsOOCpOODs+OBq+aIkOWKn+OBl+OBvuOBl+OBnycsXG5cdFx0XHQnemgtaGFucyc6ICfnmbvlvZXmiJDlip8nLFxuXHRcdFx0J3poLWhhbnQnOiAn55m75YWl5oiQ5YqfJyxcblx0XHR9KSxcblx0XHQnTG9naW4gdG9rZW4gZ290JzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdMb2dpbiB0b2tlbiBnb3QnLFxuXHRcdFx0amE6ICfjg63jgrDjgqTjg7Pjg4jjg7zjgq/jg7Pjga7lj5blvpfjgavmiJDlip/jgZfjgb7jgZfjgZ8nLFxuXHRcdFx0J3poLWhhbnMnOiAn6I635Y+W55m75b2V5Luk54mM5oiQ5YqfJyxcblx0XHRcdCd6aC1oYW50JzogJ+eNsuWPlueZu+WFpeasiuadluaIkOWKnycsXG5cdFx0fSksXG5cdFx0J05ldyBwYXNzd29yZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTmV3IHBhc3N3b3JkJyxcblx0XHRcdGphOiAn5paw44GX44GE44OR44K544Ov44O844OJJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aWsOWvhueggScsXG5cdFx0XHQnemgtaGFudCc6ICfmlrDlr4bnorwnLFxuXHRcdH0pLFxuXHRcdCdOZXcgcGFzc3dvcmQgaXMgcmVxdWlyZWQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ05ldyBwYXNzd29yZCBpcyByZXF1aXJlZCcsXG5cdFx0XHRqYTogJ+aWsOOBl+OBhOODkeOCueODr+ODvOODieOCkuioreWumuOBl+OBpuOBj+OBoOOBleOBhCcsXG5cdFx0XHQnemgtaGFucyc6ICfpnIDopoHorr7nva7mlrDlr4bnoIEnLFxuXHRcdFx0J3poLWhhbnQnOiAn6ZyA6KaB6Kit572u5paw5a+G56K8Jyxcblx0XHR9KSxcblx0XHRQYXNzd29yZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQYXNzd29yZCcsXG5cdFx0XHRqYTogJ+ODkeOCueODr+ODvOODiScsXG5cdFx0XHQnemgtaGFucyc6ICflr4bnoIEnLFxuXHRcdFx0J3poLWhhbnQnOiAn5a+G56K8Jyxcblx0XHR9KSxcblx0XHQnUmVzZXQgcGFzc3dvcmQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1Jlc2V0IHBhc3N3b3JkJyxcblx0XHRcdGphOiAn44OR44K544Ov44O844OJ44KS44Oq44K744OD44OIJyxcblx0XHRcdCd6aC1oYW5zJzogJ+mHjee9ruWvhueggScsXG5cdFx0XHQnemgtaGFudCc6ICfph43mlrDoqK3lrprlr4bnorwnLFxuXHRcdH0pLFxuXHRcdFVzZXJuYW1lOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1VzZXJuYW1lJyxcblx0XHRcdGphOiAn5Yip55So6ICF5ZCNJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLflkI0nLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItuWQjeeosScsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF5ZCN56ixJyxcblx0XHR9KSxcblx0XHRBZ3JlZWRPck5vdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQbGVhc2UgcmVhZCB0aGUgcmVsZXZhbnQgdGVybXMuIElmIHlvdSBhZ3JlZSwgY2hlY2sgdGhlIGNoZWNrYm94IHRvIGNvbmZpcm0nLFxuXHRcdFx0amE6ICfplqLpgKPjgZnjgovopo/ntITjgpLjgYroqq3jgb/jgYTjgZ/jgaDjgY3jgIHlkIzmhI/jgZXjgozjgovloLTlkIjjga/jgIHjg4Hjgqfjg4Pjgq/jg5zjg4Pjgq/jgrnjgavjg4Hjgqfjg4Pjgq/jgpLlhaXjgozjgabnorroqo3jgZfjgabjgY/jgaDjgZXjgYQnLFxuXHRcdFx0J3poLWhhbnMnOiAn6K+36ZiF6K+755u45YWz5p2h5qy+44CC6Iul5ZCM5oSP77yM5Yu+6YCJ5aSN6YCJ5qGG5Lul56Gu6K6kJyxcblx0XHRcdCd6aC1oYW50JzogJ+iri+mWsuiugOebuOmXnOaineasvuOAguiLpeWQjOaEj++8jOWLvumBuOikh+mBuOahhuS7peeiuuiqjScsXG5cdFx0fSksXG5cdFx0RG91YmxlQ2hlY2tBZ3JlZWRPck5vdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdZb3UgaGF2ZSBjYXJlZnVsbHkgcmVhZCwgZnVsbHkgdW5kZXJzdG9vZCBhbmQgYWdyZWVkIHRvIGNvbXBseSB3aXRoIG91ciA8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9GV0lLSTpUT1NcIiB0aXRsZT1cIlRlcm1zIG9mIFNlcnZpY2VcIj5UZXJtcyBvZiBTZXJ2aWNlPC9hPiwgPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwiUGVyc29uYWwgSW5mb3JtYXRpb24gUHJvdGVjdGlvbiBQb2xpY3lcIj5QZXJzb25hbCBJbmZvcm1hdGlvbiBQcm90ZWN0aW9uIFBvbGljeTwvYT4gYW5kIDxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIkNvbnN0aXR1dGlvblwiPkNvbnN0aXR1dGlvbjwvYT4uJyxcblx0XHRcdGphOiAn44GC44Gq44Gf44Gv5pys44K144Kk44OI44Gu44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6VE9TXCIgdGl0bGU9XCLliKnnlKjopo/ntIRcIj7liKnnlKjopo/ntIQ8L2E+44CP44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwi5YCL5Lq65oOF5aCx5L+d6K235pa56YedXCI+5YCL5Lq65oOF5aCx5L+d6K235pa56YedPC9hPuOAj+OAjjxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIueZvuenkeeroOeoi1wiPueZvuenkeeroOeoizwvYT7jgI/jgpLljYHliIbjgavnkIbop6PjgZfjgIHlkIzmhI/jgZfjgZ/jgZPjgajjgavjgarjgorjgb7jgZnjgIInLFxuXHRcdFx0J3poLWhhbnMnOlxuXHRcdFx0XHQn5oKo5bey5LuU57uG6ZiF6K+744CB5YWF5YiG5LqG6Kej5bm25ZCM5oSP6YG15a6I5pys572R56uZ55qE44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6VE9TXCIgdGl0bGU9XCLnlKjmiLfljY/orq5cIj7nlKjmiLfljY/orq48L2E+44CL44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwi5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LXCI+5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LPC9hPuOAi+OAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIueZvuenkeeroOeoi1wiPueZvuenkeeroOeoizwvYT7jgIvjgIInLFxuXHRcdFx0J3poLWhhbnQnOlxuXHRcdFx0XHQn5oKo5bey5LuU57Sw6Zax6K6A44CB5YWF5YiG5LqG6Kej5Lim5ZCM5oSP6YG15a6I5pys57ay56uZ55qE44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6VE9TXCIgdGl0bGU9XCLnlKjmiLbljZTorbBcIj7nlKjmiLbljZTorbA8L2E+44CL44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvRldJS0k6UFJJVkFDWVwiIHRpdGxlPVwi5YCL5Lq65L+h5oGv5L+d6K235qKd5L6LXCI+5YCL5Lq65L+h5oGv5L+d6K235qKd5L6LPC9hPuOAi+OAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0ZXSUtJOkJLWkNcIiB0aXRsZT1cIueZvuenkeeroOeoi1wiPueZvuenkeeroOeoizwvYT7jgIvjgIInLFxuXHRcdH0pLFxuXHRcdEVtcHR5MkZBOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1RoZSAyRkEgdmVyaWZpY2F0aW9uIGNvZGUgY2Fubm90IGJlIGVtcHR5Jyxcblx0XHRcdGphOiAnMkZB6KqN6Ki844Kz44O844OJ44GM5YWl5Yqb44GV44KM44Gm44GE44G+44Gb44KTJyxcblx0XHRcdCd6aC1oYW5zJzogJzJGQemqjOivgeeggeS4jeiDveS4uuepuicsXG5cdFx0XHQnemgtaGFudCc6ICcyRkHpqZforYnnorzkuI3og73niLLnqbonLFxuXHRcdH0pLFxuXHRcdEVtcHR5UGFzc3dvcmQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnVGhlIHBhc3N3b3JkIGNhbm5vdCBiZSBlbXB0eScsXG5cdFx0XHRqYTogJ+ODkeOCueODr+ODvOODieOBjOWFpeWKm+OBleOCjOOBpuOBhOOBvuOBm+OCkycsXG5cdFx0XHQnemgtaGFucyc6ICflr4bnoIHkuI3og73kuLrnqbonLFxuXHRcdFx0J3poLWhhbnQnOiAn5a+G56K85LiN6IO954iy56m6Jyxcblx0XHR9KSxcblx0XHRFbXB0eVVzZXJuYW1lT3JQYXNzd29yZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdUaGUgdXNlcm5hbWUgb3IgcGFzc3dvcmQgY2Fubm90IGJlIGVtcHR5Jyxcblx0XHRcdGphOiAn5Yip55So6ICF5ZCN44G+44Gf44Gv44OR44K544Ov44O844OJ44GM5YWl5Yqb44GV44KM44Gm44GE44G+44Gb44KTJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLflkI3miJblr4bnoIHkuI3og73kuLrnqbonLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItuWQjeeoseaIluWvhueivOS4jeiDveeIsuepuicsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF5ZCN56ix5oiW5a+G56K85LiN6IO954iy56m6Jyxcblx0XHR9KSxcblx0XHQnTmV0d29yayBlcnJvcic6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTmV0d29yayBlcnJvci4gUmVkaXJlY3RpbmcuLi4nLFxuXHRcdFx0amE6ICfjg43jg4Pjg4jjg6/jg7zjgq/jgqjjg6njg7zjgIHjg6rjg4DjgqTjg6zjgq/jg4jkuK0uLi4nLFxuXHRcdFx0J3poLWhhbnMnOiAn572R57uc5byC5bi444CC6YeN5a6a5ZCR5Lit4oCm4oCmJyxcblx0XHRcdCd6aC1oYW50JzogJ+e2sui3r+eVsOW4uOOAgumHjeaWsOWwjuWQkeS4reKApuKApicsXG5cdFx0fSksXG5cdFx0U2VsZWN0ZWRPck5vdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdLZWVwIGxvZ2dlZCBpbiBmb3IgNiBtb250aHMgaWYgc2VsZWN0ZWQ7IG90aGVyd2lzZSB1bnRpbCB0aGUgYnJvd3NlciBjbG9zZXMuJyxcblx0XHRcdGphOiAn44OB44Kn44OD44Kv44KS5YWl44KM44KL44Go44Ot44Kw44Kk44Oz54q25oWL44GMNuODtuaciOmWk+S/neaMgeOBleOCjOOAgeWFpeOCjOOBquOBhOWgtOWQiOOBr+ODluODqeOCpuOCtuOCkumWieOBmOOCi+OBvuOBp+S/neaMgeOBleOCjOOBvuOBmeOAgicsXG5cdFx0XHQnemgtaGFucyc6ICfli77pgInliJnkv53mjIHnmbvlvZXnirbmgIE25Liq5pyI77yM5ZCm5YiZ5bCG5Zyo5rWP6KeI5Zmo5YWz6Zet5pe26YCA5Ye655m75b2V44CCJyxcblx0XHRcdCd6aC1oYW50JzogJ+WLvumBuOWImeS/neaMgeeZu+WFpeeLgOaFizblgIvmnIjvvIzlkKbliYflsIflnKjngI/opr3lmajpl5zplonmmYLnmbvlh7rjgIInLFxuXHRcdH0pLFxuXHRcdFRvb0ZyZXF1ZW50OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1RoZSB1c2VyIGxvZ2luIGlzIHRvbyBmcmVxdWVudCwgcGxlYXNlIHRyeSBhZ2FpbiBpbiBmaXZlIG1pbnV0ZXMnLFxuXHRcdFx0amE6ICfliKnnlKjogIXjgYzpoLvnuYHjgZnjgY7jgovjgZ/jgoHjgIE15YiG5b6M44Gr5YaN6Kmm6KGM44GX44Gm44GP44Gg44GV44GEJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLfnmbvlvZXov4fkuo7popHnuYHvvIzor7fkupTliIbpkp/lkI7lho3or5UnLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItueZu+WFpemBjuaWvOmgu+e5ge+8jOiri+S6lOWIhumQmOW+jOWGjeippicsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF55m75YWl6L+H5LqO6aKR57mB77yM6K+35LqU5YiG6ZKf5ZCO5YaN6K+VJyxcblx0XHR9KSxcblx0XHQnVW5leHBlY3RlZCBBUEkgcmVzcG9uc2UnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1VuZXhwZWN0ZWQgQVBJIHJlc3BvbnNlOiAkMS4gUmVkaXJlY3RpbmcuLi4nLFxuXHRcdFx0amE6ICfkuojmnJ/jgZvjgaxBUEnjga7lv5znrZTvvJokMeOAgeODquODgOOCpOODrOOCr+ODiOS4rS4uLicsXG5cdFx0XHQnemgtaGFucyc6ICfmhI/lpJbnmoRBUEnlk43lupTvvJokMeOAgumHjeWumuWQkeS4reKApuKApicsXG5cdFx0XHQnemgtaGFudCc6ICfmhI/lpJbnmoRBUEnpn7/mh4nvvJokMeOAgumHjeaWsOWwjuWQkeS4reKApuKApicsXG5cdFx0fSksXG5cdFx0J0xvZ2luIHdpdGggUVEnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvZ2luIHdpdGggUVEnLFxuXHRcdFx0amE6ICdRUeOBp+ODreOCsOOCpOODsycsXG5cdFx0XHQnemgtaGFucyc6ICdRUeeZu+W9lScsXG5cdFx0XHQnemgtaGFudCc6ICdRUeeZu+WFpScsXG5cdFx0fSksXG5cdFx0T3I6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnb3InLFxuXHRcdFx0amE6ICfjgb7jgZ/jga8nLFxuXHRcdFx0J3poLWhhbnMnOiAn5oiWJyxcblx0XHRcdCd6aC1oYW50JzogJ+aIlicsXG5cdFx0fSksXG5cdFx0J1FRIGxvZ2luIGRlc2NyaXB0aW9uJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdVc2UgeW91ciBRUSBhY2NvdW50IHRvIGxvZyBpbiBxdWlja2x5LiBZb3Ugd2lsbCBiZSByZWRpcmVjdGVkIHRvIHRoZSBRUSBhdXRob3JpemF0aW9uIHBhZ2UuJyxcblx0XHRcdGphOiAnUVHjgqLjgqvjgqbjg7Pjg4jjgafntKDml6njgY/jg63jgrDjgqTjg7PjgafjgY3jgb7jgZnjgIJRUeiqjeiovOODmuODvOOCuOOBq+ODquODgOOCpOODrOOCr+ODiOOBl+OBvuOBmeOAgicsXG5cdFx0XHQnemgtaGFucyc6ICfkvb/nlKggUVEg6LSm5oi35b+r5o2355m75b2V77yM5Y2z5bCG6Lez6L2s6IezIFFRIOaOiOadg+mhtemdouOAgicsXG5cdFx0XHQnemgtaGFudCc6ICfkvb/nlKggUVEg6LOs5oi25b+r5o2355m75YWl77yM5Y2z5bCH6Lez6L2J6IezIFFRIOaOiOasiumggemdouOAgicsXG5cdFx0fSksXG5cdH07XG59O1xuY29uc3QgaTE4bk1lc3NhZ2VzID0gZ2V0STE4bk1lc3NhZ2VzKCk7XG5cbmNvbnN0IGdldE1lc3NhZ2U6IEdldE1lc3NhZ2VzPHR5cGVvZiBpMThuTWVzc2FnZXM+ID0gKGtleSkgPT4ge1xuXHRyZXR1cm4gaTE4bk1lc3NhZ2VzW2tleV0gfHwga2V5O1xufTtcblxuZXhwb3J0IHtnZXRNZXNzYWdlfTtcbiIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtyZWdpc3RlckNsb3NlciwgdW5yZWdpc3RlckNsb3Nlcn0gZnJvbSAnLi4vZGlhbG9nTWFuYWdlcic7XG5pbXBvcnQgQ29uZmlybURpYWxvZyBmcm9tICcuLi9Db25maXJtRGlhbG9nLnZ1ZSc7XG5cbmludGVyZmFjZSBPb3VpQ29uZmlybU9wdGlvbnMge1xuXHRtZXNzYWdlOiBzdHJpbmc7XG5cdGFjY2VwdExhYmVsOiBzdHJpbmc7XG5cdGNhbmNlbExhYmVsOiBzdHJpbmc7XG59XG5cbmNvbnN0IG9vdWlDb25maXJtID0gKG9wdGlvbnM6IE9vdWlDb25maXJtT3B0aW9ucyk6IFByb21pc2U8Ym9vbGVhbj4gPT5cblx0bmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0ZG9jdW1lbnQuYm9keS5hcHBlbmQocm9vdCk7XG5cblx0XHRsZXQgYXBwOiBWdWVBcHA8RWxlbWVudD4gfCBudWxsID0gbnVsbDtcblx0XHRsZXQgc2V0dGxlZCA9IGZhbHNlO1xuXHRcdGNvbnN0IHNldHRsZSA9ICh2YWx1ZTogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRcdFx0aWYgKHNldHRsZWQpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0c2V0dGxlZCA9IHRydWU7XG5cdFx0XHR1bnJlZ2lzdGVyQ2xvc2VyKGNsb3NlKTtcblx0XHRcdGFwcD8udW5tb3VudCgpO1xuXHRcdFx0cm9vdC5yZW1vdmUoKTtcblx0XHRcdHJlc29sdmUodmFsdWUpO1xuXHRcdH07XG5cblx0XHRjb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0XHRcdHNldHRsZShmYWxzZSk7XG5cdFx0fTtcblx0XHRyZWdpc3RlckNsb3NlcihjbG9zZSk7XG5cblx0XHRhcHAgPSBjcmVhdGVBcHAoQ29uZmlybURpYWxvZywge1xuXHRcdFx0bWVzc2FnZTogb3B0aW9ucy5tZXNzYWdlLFxuXHRcdFx0YWNjZXB0TGFiZWw6IG9wdGlvbnMuYWNjZXB0TGFiZWwsXG5cdFx0XHRjYW5jZWxMYWJlbDogb3B0aW9ucy5jYW5jZWxMYWJlbCxcblx0XHRcdG9uQWNjZXB0OiAoKTogdm9pZCA9PiB7XG5cdFx0XHRcdHNldHRsZSh0cnVlKTtcblx0XHRcdH0sXG5cdFx0XHRvbkNhbmNlbDogKCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRzZXR0bGUoZmFsc2UpO1xuXHRcdFx0fSxcblx0XHR9KTtcblx0XHRhcHAubW91bnQocm9vdCk7XG5cdH0pO1xuXG5leHBvcnQge3R5cGUgT291aUNvbmZpcm1PcHRpb25zLCBvb3VpQ29uZmlybX07XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4RGlhbG9nfSBmcm9tICdAd2lraW1lZGlhL2NvZGV4JztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdG1lc3NhZ2U6IHN0cmluZztcblx0YWNjZXB0TGFiZWw6IHN0cmluZztcblx0Y2FuY2VsTGFiZWw6IHN0cmluZztcblx0b25BY2NlcHQ6ICgpID0+IHZvaWQ7XG5cdG9uQ2FuY2VsOiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcblx0J3VwZGF0ZTpvcGVuJzogW29wZW46IGJvb2xlYW5dO1xufT4oKTtcblxuY29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdGVtaXQoJ3VwZGF0ZTpvcGVuJywgZmFsc2UpO1xufTtcblxuY29uc3QgYWNjZXB0ID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vbkFjY2VwdCgpO1xufTtcblxuY29uc3QgY2FuY2VsID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vbkNhbmNlbCgpO1xufTtcblxuY29uc3QgaGFuZGxlT3BlbkNoYW5nZSA9IChvcGVuOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdGVtaXQoJ3VwZGF0ZTpvcGVuJywgb3Blbik7XG5cdGlmICghb3Blbikge1xuXHRcdHByb3BzLm9uQ2FuY2VsKCk7XG5cdH1cbn07XG48L3NjcmlwdD5cblxuPHRlbXBsYXRlPlxuXHQ8Y2R4LWRpYWxvZ1xuXHRcdDpvcGVuPVwidHJ1ZVwiXG5cdFx0dGl0bGU9XCJcIlxuXHRcdDpoaWRlLXRpdGxlPVwidHJ1ZVwiXG5cdFx0OnByaW1hcnktYWN0aW9uPVwie2xhYmVsOiBhY2NlcHRMYWJlbCwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ31cIlxuXHRcdDpkZWZhdWx0LWFjdGlvbj1cIntsYWJlbDogY2FuY2VsTGFiZWx9XCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImhhbmRsZU9wZW5DaGFuZ2VcIlxuXHRcdEBkZWZhdWx0PVwiY2FuY2VsXCJcblx0XHRAcHJpbWFyeT1cImFjY2VwdFwiXG5cdD5cblx0XHQ8IS0tIFRoZSBtZXNzYWdlIGlzIGEgbG9jYWxpemVkLCB0cnVzdGVkIEhUTUwgc3RyaW5nIGZyb20gdGhlIGdhZGdldCdzIG93biBpMThuLiAtLT5cblx0XHQ8IS0tIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSB2dWUvbm8tdi1odG1sIC0tPlxuXHRcdDxkaXYgdi1odG1sPVwibWVzc2FnZVwiPjwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG48L3RlbXBsYXRlPlxuIiwgImltcG9ydCB7IGNyZWF0ZUNvbW1lbnRWTm9kZSBhcyBfY3JlYXRlQ29tbWVudFZOb2RlLCBjcmVhdGVFbGVtZW50Vk5vZGUgYXMgX2NyZWF0ZUVsZW1lbnRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgb3BlbkJsb2NrIGFzIF9vcGVuQmxvY2ssIGNyZWF0ZUJsb2NrIGFzIF9jcmVhdGVCbG9jayB9IGZyb20gXCJ2dWVcIlxuXG5jb25zdCBfaG9pc3RlZF8xID0gW1wiaW5uZXJIVE1MXCJdXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogdHJ1ZSxcbiAgICB0aXRsZTogXCJcIixcbiAgICBcImhpZGUtdGl0bGVcIjogdHJ1ZSxcbiAgICBcInByaW1hcnktYWN0aW9uXCI6IHtsYWJlbDogJHByb3BzLmFjY2VwdExhYmVsLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfSxcbiAgICBcImRlZmF1bHQtYWN0aW9uXCI6IHtsYWJlbDogJHByb3BzLmNhbmNlbExhYmVsfSxcbiAgICBcInVzZS1jbG9zZS1idXR0b25cIjogdHJ1ZSxcbiAgICBcIm9uVXBkYXRlOm9wZW5cIjogJHNldHVwLmhhbmRsZU9wZW5DaGFuZ2UsXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2FuY2VsLFxuICAgIG9uUHJpbWFyeTogJHNldHVwLmFjY2VwdFxuICB9LCB7XG4gICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgX2NyZWF0ZUNvbW1lbnRWTm9kZShcIiBUaGUgbWVzc2FnZSBpcyBhIGxvY2FsaXplZCwgdHJ1c3RlZCBIVE1MIHN0cmluZyBmcm9tIHRoZSBnYWRnZXQncyBvd24gaTE4bi4gXCIpLFxuICAgICAgX2NyZWF0ZUNvbW1lbnRWTm9kZShcIiBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdnVlL25vLXYtaHRtbCBcIiksXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIHsgaW5uZXJIVE1MOiAkcHJvcHMubWVzc2FnZSB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF8xKVxuICAgIF0pLFxuICAgIF86IDEgLyogU1RBQkxFICovXG4gIH0sIDggLyogUFJPUFMgKi8sIFtcInByaW1hcnktYWN0aW9uXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXEFqYXhMb2dpblxcXFxtb2R1bGVzXFxcXENvbmZpcm1EaWFsb2cudnVlP3R5cGU9c2NyaXB0XCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcQWpheExvZ2luXFxcXG1vZHVsZXNcXFxcQ29uZmlybURpYWxvZy52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxBamF4TG9naW5cXFxcbW9kdWxlc1xcXFxDb25maXJtRGlhbG9nLnZ1ZVwiO2V4cG9ydCBkZWZhdWx0IHNjcmlwdDsiLCAiaW1wb3J0IHt0eXBlIExvZ2luRm9ybVN0YXRlfSBmcm9tICcuL2dlbmVyYXRlRWxlbWVudHMnO1xuaW1wb3J0IHtjbGVhcldpbmRvd3N9IGZyb20gJy4uL2RpYWxvZ01hbmFnZXInO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuLi9pMThuJztcbmltcG9ydCB7b291aUNvbmZpcm19IGZyb20gJy4vb291aUNvbmZpcm0nO1xuaW1wb3J0IHt0b2FzdGlmeX0gZnJvbSAnZXh0LmdhZGdldC5Ub2FzdGlmeSc7XG5cbmNvbnN0IGNoZWNrVmFsaWQgPSBhc3luYyAoXG5cdHN0YXRlOiBMb2dpbkZvcm1TdGF0ZSxcblx0dG9hc3RpZnlJbnN0YW5jZTogVG9hc3RpZnlJbnN0YW5jZVxuKTogUHJvbWlzZTx7XG5cdGlzQWdyZWVUb3M6IGJvb2xlYW47XG5cdGlzVmFsaWQ6IGJvb2xlYW47XG5cdHRvYXN0aWZ5SW5zdGFuY2U6IFRvYXN0aWZ5SW5zdGFuY2U7XG59PiA9PiB7XG5cdGxldCBpc0FncmVlVG9zOiBib29sZWFuID0gc3RhdGUuYWdyZWVUb3M7XG5cdGNvbnN0IGlzRmlsbDogYm9vbGVhbiA9ICFbc3RhdGUudXNlcm5hbWUudHJpbSgpLCBzdGF0ZS5wYXNzd29yZC50cmltKCldLmluY2x1ZGVzKCcnKTtcblxuXHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXHRjbGVhcldpbmRvd3MoKTtcblxuXHRpZiAoIWlzQWdyZWVUb3MpIHtcblx0XHRpc0FncmVlVG9zID0gYXdhaXQgb291aUNvbmZpcm0oe1xuXHRcdFx0bWVzc2FnZTogZ2V0TWVzc2FnZSgnRG91YmxlQ2hlY2tBZ3JlZWRPck5vdCcpLFxuXHRcdFx0YWNjZXB0TGFiZWw6IGdldE1lc3NhZ2UoJ0kgYWdyZWUnKSxcblx0XHRcdGNhbmNlbExhYmVsOiBnZXRNZXNzYWdlKCdDYW5jZWwnKSxcblx0XHR9KTtcblxuXHRcdGlmICghaXNBZ3JlZVRvcykge1xuXHRcdFx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KFxuXHRcdFx0XHR7XG5cdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnQWdyZWVkT3JOb3QnKSxcblx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdCdpbmZvJ1xuXHRcdFx0KTtcblx0XHR9XG5cdH0gZWxzZSBpZiAoIWlzRmlsbCkge1xuXHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdHtcblx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnRW1wdHlVc2VybmFtZU9yUGFzc3dvcmQnKSxcblx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0fSxcblx0XHRcdCdpbmZvJ1xuXHRcdCk7XG5cdH1cblxuXHRjb25zdCBpc1ZhbGlkOiBib29sZWFuID0gaXNBZ3JlZVRvcyAmJiBpc0ZpbGw7XG5cblx0cmV0dXJuIHtcblx0XHRpc0FncmVlVG9zLFxuXHRcdGlzVmFsaWQsXG5cdFx0dG9hc3RpZnlJbnN0YW5jZSxcblx0fTtcbn07XG5cbmV4cG9ydCB7Y2hlY2tWYWxpZH07XG4iLCAiaW1wb3J0IHt0eXBlIEFwcCBhcyBWdWVBcHAsIGNyZWF0ZUFwcCwgcmVhY3RpdmV9IGZyb20gJ3Z1ZSc7XG5pbXBvcnQge3JlZ2lzdGVyQ2xvc2VyLCB1bnJlZ2lzdGVyQ2xvc2VyfSBmcm9tICcuLi9kaWFsb2dNYW5hZ2VyJztcbmltcG9ydCBMb2dpbkRpYWxvZyBmcm9tICcuLi9Mb2dpbkRpYWxvZy52dWUnO1xuXG5pbnRlcmZhY2UgTG9naW5Gb3JtU3RhdGUge1xuXHR1c2VybmFtZTogc3RyaW5nO1xuXHRwYXNzd29yZDogc3RyaW5nO1xuXHRrZWVwTG9naW46IGJvb2xlYW47XG5cdGFncmVlVG9zOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgR2VuZXJhdGVFbGVtZW50c0NhbGxiYWNrcyB7XG5cdG9uU3VibWl0OiAoKSA9PiB2b2lkO1xuXHRvbkNhbmNlbDogKCkgPT4gdm9pZDtcblx0b25RcUNsaWNrOiAoZXZlbnQ6IE1vdXNlRXZlbnQpID0+IHZvaWQ7XG59XG5cbmNvbnN0IGdlbmVyYXRlRWxlbWVudHMgPSAoXG5cdGlzQWdyZWVUb3M6IGJvb2xlYW4sXG5cdGNhbGxiYWNrczogR2VuZXJhdGVFbGVtZW50c0NhbGxiYWNrc1xuKToge1xuXHRzdGF0ZTogTG9naW5Gb3JtU3RhdGU7XG59ID0+IHtcblx0Y29uc3Qgc3RhdGUgPSByZWFjdGl2ZTxMb2dpbkZvcm1TdGF0ZT4oe1xuXHRcdHVzZXJuYW1lOiAnJyxcblx0XHRwYXNzd29yZDogJycsXG5cdFx0a2VlcExvZ2luOiBmYWxzZSxcblx0XHRhZ3JlZVRvczogaXNBZ3JlZVRvcyxcblx0fSk7XG5cblx0Ly8gQ2hlY2sgd2hldGhlciBRUUNvbm5lY3QgaXMgYXZhaWxhYmxlIChpdHMgQXBwSWQgaXMgcHVibGljIGluIGV4dGVuc2lvbi5qc29uKVxuXHRjb25zdCBoYXNRcUNvbm5lY3Q6IGJvb2xlYW4gPSBCb29sZWFuKG13LmNvbmZpZy5nZXQoJ3dnUVFDb25uZWN0QXBwSWQnKSk7XG5cblx0Y29uc3Qgcm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRkb2N1bWVudC5ib2R5LmFwcGVuZChyb290KTtcblxuXHRsZXQgYXBwOiBWdWVBcHA8RWxlbWVudD4gfCBudWxsID0gbnVsbDtcblx0bGV0IGNsb3NlZCA9IGZhbHNlO1xuXHRjb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0XHRpZiAoY2xvc2VkKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNsb3NlZCA9IHRydWU7XG5cdFx0dW5yZWdpc3RlckNsb3NlcihjbG9zZSk7XG5cdFx0YXBwPy51bm1vdW50KCk7XG5cdFx0cm9vdC5yZW1vdmUoKTtcblx0fTtcblx0cmVnaXN0ZXJDbG9zZXIoY2xvc2UpO1xuXG5cdGFwcCA9IGNyZWF0ZUFwcChMb2dpbkRpYWxvZywge1xuXHRcdHN0YXRlLFxuXHRcdGhhc1FxQ29ubmVjdCxcblx0XHRvblN1Ym1pdDogY2FsbGJhY2tzLm9uU3VibWl0LFxuXHRcdG9uQ2FuY2VsOiBjYWxsYmFja3Mub25DYW5jZWwsXG5cdFx0b25RcUNsaWNrOiBjYWxsYmFja3Mub25RcUNsaWNrLFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xuXG5cdHJldHVybiB7c3RhdGV9O1xufTtcblxuZXhwb3J0IHt0eXBlIEdlbmVyYXRlRWxlbWVudHNDYWxsYmFja3MsIHR5cGUgTG9naW5Gb3JtU3RhdGUsIGdlbmVyYXRlRWxlbWVudHN9O1xuIiwgIjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQge0NkeENoZWNrYm94LCBDZHhEaWFsb2csIENkeFRleHRJbnB1dH0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQge2dlbmVyYXRlU3ZnRGF0YVVybH0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcbmltcG9ydCBxcUxvZ29TdmcgZnJvbSAnLi4vaW1hZ2VzL1NpbXBsZUljb25zUXEuc3ZnJztcbmltcG9ydCB7dG9SZWZzfSBmcm9tICd2dWUnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0c3RhdGU6IHtcblx0XHR1c2VybmFtZTogc3RyaW5nO1xuXHRcdHBhc3N3b3JkOiBzdHJpbmc7XG5cdFx0a2VlcExvZ2luOiBib29sZWFuO1xuXHRcdGFncmVlVG9zOiBib29sZWFuO1xuXHR9O1xuXHRoYXNRcUNvbm5lY3Q6IGJvb2xlYW47XG5cdG9uU3VibWl0OiAoKSA9PiB2b2lkO1xuXHRvbkNhbmNlbDogKCkgPT4gdm9pZDtcblx0b25RcUNsaWNrOiAoZXZlbnQ6IE1vdXNlRXZlbnQpID0+IHZvaWQ7XG59PigpO1xuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuXHQndXBkYXRlOm9wZW4nOiBbb3BlbjogYm9vbGVhbl07XG59PigpO1xuXG5jb25zdCB7dXNlcm5hbWUsIHBhc3N3b3JkLCBrZWVwTG9naW4sIGFncmVlVG9zfSA9IHRvUmVmcyhwcm9wcy5zdGF0ZSk7XG5cbmNvbnN0IHFxTG9naW5Vcmw6IHN0cmluZyA9IGAke213LnV0aWwuZ2V0VXJsKCdTcGVjaWFsOlVzZXJsb2dpbicpfT9yZXR1cm50bz0ke2VuY29kZVVSSUNvbXBvbmVudChsb2NhdGlvbi5ocmVmKX1gO1xuY29uc3QgcXFJY29uRGF0YVVybDogc3RyaW5nID0gZ2VuZXJhdGVTdmdEYXRhVXJsKHFxTG9nb1N2ZyBhcyBzdHJpbmcpO1xuY29uc3QgcGFzc3dvcmRSZXNldFVybDogc3RyaW5nID0gbXcudXRpbC5nZXRVcmwoJ1NwZWNpYWw6UGFzc3dvcmRSZXNldCcpO1xuXG5jb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0ZW1pdCgndXBkYXRlOm9wZW4nLCBmYWxzZSk7XG59O1xuXG5jb25zdCBzdWJtaXQgPSAoKTogdm9pZCA9PiB7XG5cdHByb3BzLm9uU3VibWl0KCk7XG59O1xuXG5jb25zdCBjYW5jZWwgPSAoKTogdm9pZCA9PiB7XG5cdGNsb3NlKCk7XG5cdHByb3BzLm9uQ2FuY2VsKCk7XG59O1xuXG5jb25zdCBoYW5kbGVPcGVuQ2hhbmdlID0gKG9wZW46IGJvb2xlYW4pOiB2b2lkID0+IHtcblx0ZW1pdCgndXBkYXRlOm9wZW4nLCBvcGVuKTtcblx0aWYgKCFvcGVuKSB7XG5cdFx0cHJvcHMub25DYW5jZWwoKTtcblx0fVxufTtcbjwvc2NyaXB0PlxuXG48dGVtcGxhdGU+XG5cdDxjZHgtZGlhbG9nXG5cdFx0Om9wZW49XCJ0cnVlXCJcblx0XHQ6dGl0bGU9XCJnZXRNZXNzYWdlKCdMb2dpbicpXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0xvZ2luJyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9XCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0NhbmNlbCcpfVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHRAdXBkYXRlOm9wZW49XCJoYW5kbGVPcGVuQ2hhbmdlXCJcblx0XHRAZGVmYXVsdD1cImNhbmNlbFwiXG5cdFx0QHByaW1hcnk9XCJzdWJtaXRcIlxuXHQ+XG5cdFx0PGRpdiBjbGFzcz1cImdhZGdldC1hamF4LWxvZ2luXCI+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwiZ2FkZ2V0LWFqYXgtbG9naW5fX2lucHV0c1wiPlxuXHRcdFx0XHQ8Y2R4LXRleHQtaW5wdXQgdi1tb2RlbD1cInVzZXJuYW1lXCIgOnBsYWNlaG9sZGVyPVwiZ2V0TWVzc2FnZSgnVXNlcm5hbWUnKVwiIC8+XG5cdFx0XHRcdDxjZHgtdGV4dC1pbnB1dFxuXHRcdFx0XHRcdHYtbW9kZWw9XCJwYXNzd29yZFwiXG5cdFx0XHRcdFx0aW5wdXQtdHlwZT1cInBhc3N3b3JkXCJcblx0XHRcdFx0XHQ6cGxhY2Vob2xkZXI9XCJnZXRNZXNzYWdlKCdQYXNzd29yZCcpXCJcblx0XHRcdFx0XHRAa2V5dXAuZW50ZXI9XCJzdWJtaXRcIlxuXHRcdFx0XHQvPlxuXHRcdFx0PC9kaXY+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwiZ2FkZ2V0LWFqYXgtbG9naW5fX2ZvcmdvdFwiPlxuXHRcdFx0XHQ8YSA6aHJlZj1cInBhc3N3b3JkUmVzZXRVcmxcIiA6dGl0bGU9XCJnZXRNZXNzYWdlKCdSZXNldCBwYXNzd29yZCcpXCI+XG5cdFx0XHRcdFx0e3sgZ2V0TWVzc2FnZSgnRm9yZ290IHBhc3N3b3JkPycpIH19XG5cdFx0XHRcdDwvYT5cblx0XHRcdDwvZGl2PlxuXHRcdFx0PGRpdiBjbGFzcz1cImdhZGdldC1hamF4LWxvZ2luX19yZW1lbWJlclwiPlxuXHRcdFx0XHQ8Y2R4LWNoZWNrYm94IHYtbW9kZWw9XCJrZWVwTG9naW5cIj57eyBnZXRNZXNzYWdlKCdLZWVwIG1lIGxvZ2dlZCBpbicpIH19PC9jZHgtY2hlY2tib3g+XG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJnYWRnZXQtYWpheC1sb2dpbl9faGVscFwiPnt7IGdldE1lc3NhZ2UoJ1NlbGVjdGVkT3JOb3QnKSB9fTwvZGl2PlxuXHRcdFx0PC9kaXY+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwiZ2FkZ2V0LWFqYXgtbG9naW5fX3Rvc1wiPlxuXHRcdFx0XHQ8Y2R4LWNoZWNrYm94IHYtbW9kZWw9XCJhZ3JlZVRvc1wiPnt7IGdldE1lc3NhZ2UoJ0kgYWdyZWUgd2l0aCB0aGUgcmVsZXZhbnQgdGVybXMnKSB9fTwvY2R4LWNoZWNrYm94PlxuXHRcdFx0PC9kaXY+XG5cdFx0XHQ8IS0tIGVzbGludC1kaXNhYmxlIHZ1ZS9uby12LWh0bWwgLS0+XG5cdFx0XHQ8ZGl2XG5cdFx0XHRcdGNsYXNzPVwiZ2FkZ2V0LWFqYXgtbG9naW5fX3Rvcy1sYWJlbFwiXG5cdFx0XHRcdHYtaHRtbD1cImdldE1lc3NhZ2UoJ2hlbHAgZm9yIEkgYWdyZWUgd2l0aCB0aGUgcmVsZXZhbnQgdGVybXMnKVwiXG5cdFx0XHQ+PC9kaXY+XG5cdFx0XHQ8IS0tIGVzbGludC1lbmFibGUgdnVlL25vLXYtaHRtbCAtLT5cblx0XHRcdDxkaXYgdi1pZj1cImhhc1FxQ29ubmVjdFwiIGNsYXNzPVwiZ2FkZ2V0LWFqYXgtbG9naW5fX3FxXCI+XG5cdFx0XHRcdDxzcGFuIGNsYXNzPVwiZ2FkZ2V0LWFqYXgtbG9naW5fX3FxLW9yXCI+e3sgZ2V0TWVzc2FnZSgnT3InKSB9fTwvc3Bhbj5cblx0XHRcdFx0PGFcblx0XHRcdFx0XHRjbGFzcz1cImdhZGdldC1hamF4LWxvZ2luX19xcS1idXR0b25cIlxuXHRcdFx0XHRcdDpocmVmPVwicXFMb2dpblVybFwiXG5cdFx0XHRcdFx0OnRpdGxlPVwiZ2V0TWVzc2FnZSgnUVEgbG9naW4gZGVzY3JpcHRpb24nKVwiXG5cdFx0XHRcdFx0QGNsaWNrPVwicHJvcHMub25RcUNsaWNrXCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxpbWcgOnNyYz1cInFxSWNvbkRhdGFVcmxcIiBhbHQ9XCJRUVwiIHdpZHRoPVwiMjBcIiBoZWlnaHQ9XCIyMFwiIC8+XG5cdFx0XHRcdFx0e3sgZ2V0TWVzc2FnZSgnTG9naW4gd2l0aCBRUScpIH19XG5cdFx0XHRcdDwvYT5cblx0XHRcdDwvZGl2PlxuXHRcdDwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c3R5bGUgc2NvcGVkIGxhbmc9XCJsZXNzXCI+XG4uZ2FkZ2V0LWFqYXgtbG9naW4ge1xuXHQmX19pbnB1dHMge1xuXHRcdGRpc3BsYXk6IGJsb2NrO1xuXHRcdHBhZGRpbmc6IDZweCAwO1xuXG5cdFx0LmNkeC10ZXh0LWlucHV0IHtcblx0XHRcdG1hcmdpbi1ib3R0b206IDZweDtcblx0XHR9XG5cdH1cblxuXHQmX19mb3Jnb3Qge1xuXHRcdGZsb2F0OiByaWdodDtcblx0XHRmb250LXNpemU6IDkwJTtcblx0fVxuXG5cdCZfX3JlbWVtYmVyIHtcblx0XHRtYXJnaW4tdG9wOiA2cHg7XG5cdFx0Zm9udC1zaXplOiA5MCU7XG5cdH1cblxuXHQmX19oZWxwIHtcblx0XHRjb2xvcjogIzcyNzc3ZDtcblx0XHRmb250LXNpemU6IDkwJTtcblx0fVxuXG5cdCZfX3RvcyB7XG5cdFx0Zm9udC1zaXplOiA5MCU7XG5cdH1cblxuXHQmX190b3MtbGFiZWwge1xuXHRcdGZvbnQtc2l6ZTogOTAlO1xuXHRcdHRleHQtYWxpZ246IGp1c3RpZnk7XG5cdH1cblxuXHQmX19xcSB7XG5cdFx0ZGlzcGxheTogYmxvY2s7XG5cdFx0dGV4dC1hbGlnbjogY2VudGVyO1xuXHR9XG5cblx0Jl9fcXEtb3Ige1xuXHRcdGNvbG9yOiAjNzI3NzdkO1xuXHRcdGRpc3BsYXk6IGJsb2NrO1xuXHRcdG1hcmdpbjogNHB4IDA7XG5cdH1cblxuXHQmX19xcS1idXR0b24ge1xuXHRcdGJhY2tncm91bmQtY29sb3I6ICMxMmI3ZjU7XG5cdFx0Ym9yZGVyOiAxcHggc29saWQgIzEyYjdmNTtcblx0XHRib3JkZXItcmFkaXVzOiAycHg7XG5cdFx0Y29sb3I6ICNmZmY7XG5cdFx0Y3Vyc29yOiBwb2ludGVyO1xuXHRcdGRpc3BsYXk6IGlubGluZS1mbGV4O1xuXHRcdGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cdFx0Z2FwOiA2cHg7XG5cdFx0cGFkZGluZzogNXB4IDEycHg7XG5cdFx0Zm9udC13ZWlnaHQ6IGJvbGQ7XG5cdFx0Zm9udC1zaXplOiAxZW07XG5cdFx0bGluZS1oZWlnaHQ6IDEuNDI4NTcxNDM7XG5cdFx0dGV4dC1kZWNvcmF0aW9uOiBub25lO1xuXHRcdHdoaXRlLXNwYWNlOiBub3dyYXA7XG5cdH1cbn1cbjwvc3R5bGU+XG4iLCAiPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgd2lkdGg9XCIxMDBcIiBoZWlnaHQ9XCIxMDBcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZmlsbD1cImN1cnJlbnRDb2xvclwiIGQ9XCJNMjEuMzk1IDE1LjAzNWE0MCA0MCAwIDAgMC0uODAzLTIuMjY0bC0xLjA3OS0yLjY5NWMuMDAxLS4wMzIuMDE0LS41NjIuMDE0LS44MzZDMTkuNTI2IDQuNjMyIDE3LjM1MSAwIDEyIDBTNC40NzQgNC42MzIgNC40NzQgOS4yNDFjMCAuMjc0LjAxMy44MDQuMDE0LjgzNmwtMS4wOCAyLjY5NWEzOSAzOSAwIDAgMC0uODAyIDIuMjY0Yy0xLjAyMSAzLjI4My0uNjkgNC42NDMtLjQzOCA0LjY3My41NC4wNjUgMi4xMDMtMi40NzIgMi4xMDMtMi40NzIgMCAxLjQ2OS43NTYgMy4zODcgMi4zOTQgNC43NzEtLjYxMi4xODgtMS4zNjMuNDc5LTEuODQ1LjgzNS0uNDM0LjMyLS4zNzkuNjQ2LS4zMDEuNzc4LjM0My41NzggNS44ODMuMzY5IDcuNDgyLjE4OSAxLjYuMTggNy4xNC4zODkgNy40ODMtLjE4OS4wNzgtLjEzMi4xMzItLjQ1OC0uMzAxLS43NzgtLjQ4My0uMzU2LTEuMjMzLS42NDYtMS44NDYtLjgzNiAxLjYzNy0xLjM4NCAyLjM5My0zLjMwMiAyLjM5My00Ljc3MSAwIDAgMS41NjMgMi41MzcgMi4xMDMgMi40NzIuMjUxLS4wMy41ODEtMS4zOS0uNDM4LTQuNjczXCIvPjwvc3ZnPiIsICJpbXBvcnQgeyBjcmVhdGVWTm9kZSBhcyBfY3JlYXRlVk5vZGUsIHdpdGhLZXlzIGFzIF93aXRoS2V5cywgY3JlYXRlRWxlbWVudFZOb2RlIGFzIF9jcmVhdGVFbGVtZW50Vk5vZGUsIHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgY3JlYXRlQ29tbWVudFZOb2RlIGFzIF9jcmVhdGVDb21tZW50Vk5vZGUsIG9wZW5CbG9jayBhcyBfb3BlbkJsb2NrLCBjcmVhdGVFbGVtZW50QmxvY2sgYXMgX2NyZWF0ZUVsZW1lbnRCbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmNvbnN0IF9ob2lzdGVkXzEgPSB7IGNsYXNzOiBcImdhZGdldC1hamF4LWxvZ2luXCIgfVxuY29uc3QgX2hvaXN0ZWRfMiA9IHsgY2xhc3M6IFwiZ2FkZ2V0LWFqYXgtbG9naW5fX2lucHV0c1wiIH1cbmNvbnN0IF9ob2lzdGVkXzMgPSB7IGNsYXNzOiBcImdhZGdldC1hamF4LWxvZ2luX19mb3Jnb3RcIiB9XG5jb25zdCBfaG9pc3RlZF80ID0gW1wiaHJlZlwiLCBcInRpdGxlXCJdXG5jb25zdCBfaG9pc3RlZF81ID0geyBjbGFzczogXCJnYWRnZXQtYWpheC1sb2dpbl9fcmVtZW1iZXJcIiB9XG5jb25zdCBfaG9pc3RlZF82ID0geyBjbGFzczogXCJnYWRnZXQtYWpheC1sb2dpbl9faGVscFwiIH1cbmNvbnN0IF9ob2lzdGVkXzcgPSB7IGNsYXNzOiBcImdhZGdldC1hamF4LWxvZ2luX190b3NcIiB9XG5jb25zdCBfaG9pc3RlZF84ID0gW1wiaW5uZXJIVE1MXCJdXG5jb25zdCBfaG9pc3RlZF85ID0ge1xuICBrZXk6IDAsXG4gIGNsYXNzOiBcImdhZGdldC1hamF4LWxvZ2luX19xcVwiXG59XG5jb25zdCBfaG9pc3RlZF8xMCA9IHsgY2xhc3M6IFwiZ2FkZ2V0LWFqYXgtbG9naW5fX3FxLW9yXCIgfVxuY29uc3QgX2hvaXN0ZWRfMTEgPSBbXCJ0aXRsZVwiXVxuY29uc3QgX2hvaXN0ZWRfMTIgPSBbXCJzcmNcIl1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlcihfY3R4LCBfY2FjaGUsICRwcm9wcywgJHNldHVwLCAkZGF0YSwgJG9wdGlvbnMpIHtcbiAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVCbG9jaygkc2V0dXBbXCJDZHhEaWFsb2dcIl0sIHtcbiAgICBvcGVuOiB0cnVlLFxuICAgIHRpdGxlOiAkc2V0dXAuZ2V0TWVzc2FnZSgnTG9naW4nKSxcbiAgICBcInByaW1hcnktYWN0aW9uXCI6IHtsYWJlbDogJHNldHVwLmdldE1lc3NhZ2UoJ0xvZ2luJyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9LFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnQ2FuY2VsJyl9LFxuICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgIFwib25VcGRhdGU6b3BlblwiOiAkc2V0dXAuaGFuZGxlT3BlbkNoYW5nZSxcbiAgICBvbkRlZmF1bHQ6ICRzZXR1cC5jYW5jZWwsXG4gICAgb25QcmltYXJ5OiAkc2V0dXAuc3VibWl0XG4gIH0sIHtcbiAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImRpdlwiLCBfaG9pc3RlZF8yLCBbXG4gICAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeFRleHRJbnB1dFwiXSwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLnVzZXJuYW1lLFxuICAgICAgICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVswXSB8fCAoX2NhY2hlWzBdID0gJGV2ZW50ID0+ICgoJHNldHVwLnVzZXJuYW1lKSA9ICRldmVudCkpLFxuICAgICAgICAgICAgcGxhY2Vob2xkZXI6ICRzZXR1cC5nZXRNZXNzYWdlKCdVc2VybmFtZScpXG4gICAgICAgICAgfSwgbnVsbCwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiLCBcInBsYWNlaG9sZGVyXCJdKSxcbiAgICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4VGV4dElucHV0XCJdLCB7XG4gICAgICAgICAgICBtb2RlbFZhbHVlOiAkc2V0dXAucGFzc3dvcmQsXG4gICAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzFdIHx8IChfY2FjaGVbMV0gPSAkZXZlbnQgPT4gKCgkc2V0dXAucGFzc3dvcmQpID0gJGV2ZW50KSksXG4gICAgICAgICAgICBcImlucHV0LXR5cGVcIjogXCJwYXNzd29yZFwiLFxuICAgICAgICAgICAgcGxhY2Vob2xkZXI6ICRzZXR1cC5nZXRNZXNzYWdlKCdQYXNzd29yZCcpLFxuICAgICAgICAgICAgb25LZXl1cDogX3dpdGhLZXlzKCRzZXR1cC5zdWJtaXQsIFtcImVudGVyXCJdKVxuICAgICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIiwgXCJwbGFjZWhvbGRlclwiXSlcbiAgICAgICAgXSksXG4gICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJkaXZcIiwgX2hvaXN0ZWRfMywgW1xuICAgICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJhXCIsIHtcbiAgICAgICAgICAgIGhyZWY6ICRzZXR1cC5wYXNzd29yZFJlc2V0VXJsLFxuICAgICAgICAgICAgdGl0bGU6ICRzZXR1cC5nZXRNZXNzYWdlKCdSZXNldCBwYXNzd29yZCcpXG4gICAgICAgICAgfSwgX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnRm9yZ290IHBhc3N3b3JkPycpKSwgOSAvKiBURVhULCBQUk9QUyAqLywgX2hvaXN0ZWRfNClcbiAgICAgICAgXSksXG4gICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJkaXZcIiwgX2hvaXN0ZWRfNSwgW1xuICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhDaGVja2JveFwiXSwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLmtlZXBMb2dpbixcbiAgICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbMl0gfHwgKF9jYWNoZVsyXSA9ICRldmVudCA9PiAoKCRzZXR1cC5rZWVwTG9naW4pID0gJGV2ZW50KSlcbiAgICAgICAgICB9LCB7XG4gICAgICAgICAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICAgICAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnS2VlcCBtZSBsb2dnZWQgaW4nKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICAgIF0pLFxuICAgICAgICAgICAgXzogMSAvKiBTVEFCTEUgKi9cbiAgICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKSxcbiAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzYsIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ1NlbGVjdGVkT3JOb3QnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgXSksXG4gICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJkaXZcIiwgX2hvaXN0ZWRfNywgW1xuICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhDaGVja2JveFwiXSwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLmFncmVlVG9zLFxuICAgICAgICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVszXSB8fCAoX2NhY2hlWzNdID0gJGV2ZW50ID0+ICgoJHNldHVwLmFncmVlVG9zKSA9ICRldmVudCkpXG4gICAgICAgICAgfSwge1xuICAgICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ0kgYWdyZWUgd2l0aCB0aGUgcmVsZXZhbnQgdGVybXMnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICAgIF0pLFxuICAgICAgICAgICAgXzogMSAvKiBTVEFCTEUgKi9cbiAgICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKVxuICAgICAgICBdKSxcbiAgICAgICAgX2NyZWF0ZUNvbW1lbnRWTm9kZShcIiBlc2xpbnQtZGlzYWJsZSB2dWUvbm8tdi1odG1sIFwiKSxcbiAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImRpdlwiLCB7XG4gICAgICAgICAgY2xhc3M6IFwiZ2FkZ2V0LWFqYXgtbG9naW5fX3Rvcy1sYWJlbFwiLFxuICAgICAgICAgIGlubmVySFRNTDogJHNldHVwLmdldE1lc3NhZ2UoJ2hlbHAgZm9yIEkgYWdyZWUgd2l0aCB0aGUgcmVsZXZhbnQgdGVybXMnKVxuICAgICAgICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF84KSxcbiAgICAgICAgX2NyZWF0ZUNvbW1lbnRWTm9kZShcIiBlc2xpbnQtZW5hYmxlIHZ1ZS9uby12LWh0bWwgXCIpLFxuICAgICAgICAoJHByb3BzLmhhc1FxQ29ubmVjdClcbiAgICAgICAgICA/IChfb3BlbkJsb2NrKCksIF9jcmVhdGVFbGVtZW50QmxvY2soXCJkaXZcIiwgX2hvaXN0ZWRfOSwgW1xuICAgICAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwic3BhblwiLCBfaG9pc3RlZF8xMCwgX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnT3InKSksIDEgLyogVEVYVCAqLyksXG4gICAgICAgICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJhXCIsIHtcbiAgICAgICAgICAgICAgICBjbGFzczogXCJnYWRnZXQtYWpheC1sb2dpbl9fcXEtYnV0dG9uXCIsXG4gICAgICAgICAgICAgICAgaHJlZjogJHNldHVwLnFxTG9naW5VcmwsXG4gICAgICAgICAgICAgICAgdGl0bGU6ICRzZXR1cC5nZXRNZXNzYWdlKCdRUSBsb2dpbiBkZXNjcmlwdGlvbicpLFxuICAgICAgICAgICAgICAgIG9uQ2xpY2s6IF9jYWNoZVs0XSB8fCAoX2NhY2hlWzRdID0gKC4uLmFyZ3MpID0+ICgkc2V0dXAucHJvcHMub25RcUNsaWNrICYmICRzZXR1cC5wcm9wcy5vblFxQ2xpY2soLi4uYXJncykpKVxuICAgICAgICAgICAgICB9LCBbXG4gICAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImltZ1wiLCB7XG4gICAgICAgICAgICAgICAgICBzcmM6ICRzZXR1cC5xcUljb25EYXRhVXJsLFxuICAgICAgICAgICAgICAgICAgYWx0OiBcIlFRXCIsXG4gICAgICAgICAgICAgICAgICB3aWR0aDogXCIyMFwiLFxuICAgICAgICAgICAgICAgICAgaGVpZ2h0OiBcIjIwXCJcbiAgICAgICAgICAgICAgICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF8xMiksXG4gICAgICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShcIiBcIiArIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ0xvZ2luIHdpdGggUVEnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICAgICAgXSwgOCAvKiBQUk9QUyAqLywgX2hvaXN0ZWRfMTEpXG4gICAgICAgICAgICBdKSlcbiAgICAgICAgICA6IF9jcmVhdGVDb21tZW50Vk5vZGUoXCJ2LWlmXCIsIHRydWUpXG4gICAgICBdKVxuICAgIF0pLFxuICAgIF86IDEgLyogU1RBQkxFICovXG4gIH0sIDggLyogUFJPUFMgKi8sIFtcInRpdGxlXCIsIFwicHJpbWFyeS1hY3Rpb25cIiwgXCJkZWZhdWx0LWFjdGlvblwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcQWpheExvZ2luXFxcXG1vZHVsZXNcXFxcTG9naW5EaWFsb2cudnVlP3R5cGU9c2NyaXB0XCI7aW1wb3J0IFwiRTpcXFxcZ2hSZXBvXFxcXEZ1cnJ5V2lraVxcXFxGdXJyeVdpa2lHYWRnZXRzXFxcXHNyY1xcXFxBamF4TG9naW5cXFxcbW9kdWxlc1xcXFxMb2dpbkRpYWxvZy52dWU/dHlwZT1zdHlsZSZpbmRleD0wXCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxGdXJyeVdpa2lcXFxcRnVycnlXaWtpR2FkZ2V0c1xcXFxzcmNcXFxcQWpheExvZ2luXFxcXG1vZHVsZXNcXFxcTG9naW5EaWFsb2cudnVlP3R5cGU9dGVtcGxhdGVcIjsgc2NyaXB0LnJlbmRlciA9IHJlbmRlcjtzY3JpcHQuX19maWxlID0gXCJzcmNcXFxcQWpheExvZ2luXFxcXG1vZHVsZXNcXFxcTG9naW5EaWFsb2cudnVlXCI7c2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LTQ0NjE3NGJhXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtyZWdpc3RlckNsb3NlciwgdW5yZWdpc3RlckNsb3Nlcn0gZnJvbSAnLi4vZGlhbG9nTWFuYWdlcic7XG5pbXBvcnQgUHJvbXB0RGlhbG9nIGZyb20gJy4uL1Byb21wdERpYWxvZy52dWUnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuLi9pMThuJztcblxuY29uc3Qgb291aVByb21wdCA9IChyZXR5cGVQYXNzd29yZDogYm9vbGVhbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4gPT5cblx0bmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0ZG9jdW1lbnQuYm9keS5hcHBlbmQocm9vdCk7XG5cblx0XHRsZXQgYXBwOiBWdWVBcHA8RWxlbWVudD4gfCBudWxsID0gbnVsbDtcblx0XHRsZXQgc2V0dGxlZCA9IGZhbHNlO1xuXHRcdGNvbnN0IHNldHRsZSA9ICh2YWx1ZTogc3RyaW5nIHwgbnVsbCk6IHZvaWQgPT4ge1xuXHRcdFx0aWYgKHNldHRsZWQpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0c2V0dGxlZCA9IHRydWU7XG5cdFx0XHR1bnJlZ2lzdGVyQ2xvc2VyKGNsb3NlKTtcblx0XHRcdGFwcD8udW5tb3VudCgpO1xuXHRcdFx0cm9vdC5yZW1vdmUoKTtcblx0XHRcdHJlc29sdmUodmFsdWUpO1xuXHRcdH07XG5cblx0XHRjb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0XHRcdHNldHRsZShudWxsKTtcblx0XHR9O1xuXHRcdHJlZ2lzdGVyQ2xvc2VyKGNsb3NlKTtcblxuXHRcdGFwcCA9IGNyZWF0ZUFwcChQcm9tcHREaWFsb2csIHtcblx0XHRcdHRpdGxlOiByZXR5cGVQYXNzd29yZCA/IGdldE1lc3NhZ2UoJ0VudGVyIHBhc3N3b3JkJykgOiBnZXRNZXNzYWdlKCdFbnRlciAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnKSxcblx0XHRcdHBsYWNlaG9sZGVyOiByZXR5cGVQYXNzd29yZCA/IGdldE1lc3NhZ2UoJ05ldyBwYXNzd29yZCcpIDogZ2V0TWVzc2FnZSgnNi1kaWdpdCBudW1iZXInKSxcblx0XHRcdGNhbmNlbExhYmVsOiBnZXRNZXNzYWdlKCdDYW5jZWwnKSxcblx0XHRcdG9uQWNjZXB0OiAodmFsdWU6IHN0cmluZyk6IHZvaWQgPT4ge1xuXHRcdFx0XHRzZXR0bGUodmFsdWUpO1xuXHRcdFx0fSxcblx0XHRcdG9uQ2FuY2VsOiAoKTogdm9pZCA9PiB7XG5cdFx0XHRcdHNldHRsZShudWxsKTtcblx0XHRcdH0sXG5cdFx0fSk7XG5cdFx0YXBwLm1vdW50KHJvb3QpO1xuXHR9KTtcblxuZXhwb3J0IHtvb3VpUHJvbXB0fTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhEaWFsb2csIENkeFRleHRJbnB1dH0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQge29uTW91bnRlZCwgcmVmfSBmcm9tICd2dWUnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0dGl0bGU6IHN0cmluZztcblx0cGxhY2Vob2xkZXI6IHN0cmluZztcblx0Y2FuY2VsTGFiZWw6IHN0cmluZztcblx0b25BY2NlcHQ6ICh2YWx1ZTogc3RyaW5nKSA9PiB2b2lkO1xuXHRvbkNhbmNlbDogKCkgPT4gdm9pZDtcbn0+KCk7XG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG5cdCd1cGRhdGU6b3Blbic6IFtvcGVuOiBib29sZWFuXTtcbn0+KCk7XG5cbmNvbnN0IHZhbHVlID0gcmVmKCcnKTtcbmNvbnN0IHdyYXBwZXIgPSByZWY8SFRNTERpdkVsZW1lbnQgfCBudWxsPihudWxsKTtcblxub25Nb3VudGVkKCgpOiB2b2lkID0+IHtcblx0d3JhcHBlci52YWx1ZT8ucXVlcnlTZWxlY3RvcignaW5wdXQnKT8uZm9jdXMoKTtcbn0pO1xuXG5jb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0ZW1pdCgndXBkYXRlOm9wZW4nLCBmYWxzZSk7XG59O1xuXG5jb25zdCBhY2NlcHQgPSAoKTogdm9pZCA9PiB7XG5cdGNsb3NlKCk7XG5cdHByb3BzLm9uQWNjZXB0KHZhbHVlLnZhbHVlKTtcbn07XG5cbmNvbnN0IGNhbmNlbCA9ICgpOiB2b2lkID0+IHtcblx0Y2xvc2UoKTtcblx0cHJvcHMub25DYW5jZWwoKTtcbn07XG5cbmNvbnN0IGhhbmRsZU9wZW5DaGFuZ2UgPSAob3BlbjogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRlbWl0KCd1cGRhdGU6b3BlbicsIG9wZW4pO1xuXHRpZiAoIW9wZW4pIHtcblx0XHRwcm9wcy5vbkNhbmNlbCgpO1xuXHR9XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cInRydWVcIlxuXHRcdDp0aXRsZT1cInRpdGxlXCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGNhbmNlbExhYmVsfVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHRAdXBkYXRlOm9wZW49XCJoYW5kbGVPcGVuQ2hhbmdlXCJcblx0XHRAZGVmYXVsdD1cImNhbmNlbFwiXG5cdD5cblx0XHQ8ZGl2IHJlZj1cIndyYXBwZXJcIj5cblx0XHRcdDxjZHgtdGV4dC1pbnB1dCB2LW1vZGVsPVwidmFsdWVcIiA6cGxhY2Vob2xkZXI9XCJwbGFjZWhvbGRlclwiIEBrZXl1cC5lbnRlcj1cImFjY2VwdFwiIC8+XG5cdFx0PC9kaXY+XG5cdDwvY2R4LWRpYWxvZz5cbjwvdGVtcGxhdGU+XG4iLCAiaW1wb3J0IHsgd2l0aEtleXMgYXMgX3dpdGhLZXlzLCBjcmVhdGVWTm9kZSBhcyBfY3JlYXRlVk5vZGUsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBfY3JlYXRlRWxlbWVudFZOb2RlLCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmNvbnN0IF9ob2lzdGVkXzEgPSB7IHJlZjogXCJ3cmFwcGVyXCIgfVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyKF9jdHgsIF9jYWNoZSwgJHByb3BzLCAkc2V0dXAsICRkYXRhLCAkb3B0aW9ucykge1xuICByZXR1cm4gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUJsb2NrKCRzZXR1cFtcIkNkeERpYWxvZ1wiXSwge1xuICAgIG9wZW46IHRydWUsXG4gICAgdGl0bGU6ICRwcm9wcy50aXRsZSxcbiAgICBcImRlZmF1bHQtYWN0aW9uXCI6IHtsYWJlbDogJHByb3BzLmNhbmNlbExhYmVsfSxcbiAgICBcInVzZS1jbG9zZS1idXR0b25cIjogdHJ1ZSxcbiAgICBcIm9uVXBkYXRlOm9wZW5cIjogJHNldHVwLmhhbmRsZU9wZW5DaGFuZ2UsXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2FuY2VsXG4gIH0sIHtcbiAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeFRleHRJbnB1dFwiXSwge1xuICAgICAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC52YWx1ZSxcbiAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzBdIHx8IChfY2FjaGVbMF0gPSAkZXZlbnQgPT4gKCgkc2V0dXAudmFsdWUpID0gJGV2ZW50KSksXG4gICAgICAgICAgcGxhY2Vob2xkZXI6ICRwcm9wcy5wbGFjZWhvbGRlcixcbiAgICAgICAgICBvbktleXVwOiBfd2l0aEtleXMoJHNldHVwLmFjY2VwdCwgW1wiZW50ZXJcIl0pXG4gICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIiwgXCJwbGFjZWhvbGRlclwiXSlcbiAgICAgIF0sIDUxMiAvKiBORUVEX1BBVENIICovKVxuICAgIF0pLFxuICAgIF86IDEgLyogU1RBQkxFICovXG4gIH0sIDggLyogUFJPUFMgKi8sIFtcInRpdGxlXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcRnVycnlXaWtpXFxcXEZ1cnJ5V2lraUdhZGdldHNcXFxcc3JjXFxcXEFqYXhMb2dpblxcXFxtb2R1bGVzXFxcXFByb21wdERpYWxvZy52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXEZ1cnJ5V2lraVxcXFxGdXJyeVdpa2lHYWRnZXRzXFxcXHNyY1xcXFxBamF4TG9naW5cXFxcbW9kdWxlc1xcXFxQcm9tcHREaWFsb2cudnVlP3R5cGU9dGVtcGxhdGVcIjsgc2NyaXB0LnJlbmRlciA9IHJlbmRlcjtzY3JpcHQuX19maWxlID0gXCJzcmNcXFxcQWpheExvZ2luXFxcXG1vZHVsZXNcXFxcUHJvbXB0RGlhbG9nLnZ1ZVwiO2V4cG9ydCBkZWZhdWx0IHNjcmlwdDsiLCAiaW1wb3J0IHthcGl9IGZyb20gJy4uL2FwaSc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4uL2kxOG4nO1xuaW1wb3J0IHt0b2FzdGlmeX0gZnJvbSAnZXh0LmdhZGdldC5Ub2FzdGlmeSc7XG5cbmNvbnN0IHF1ZXJ5TG9naW5Ub2tlbiA9IGFzeW5jIChcblx0dG9hc3RpZnlJbnN0YW5jZTogVG9hc3RpZnlJbnN0YW5jZVxuKTogUHJvbWlzZTx7XG5cdGxvZ2luVG9rZW46IHN0cmluZztcblx0dG9hc3RpZnlJbnN0YW5jZTogVG9hc3RpZnlJbnN0YW5jZTtcbn0+ID0+IHtcblx0dG9hc3RpZnlJbnN0YW5jZS5oaWRlVG9hc3QoKTtcblx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KHtcblx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdHZXR0aW5nIGxvZ2luIHRva2VuJyksXG5cdH0pO1xuXG5cdGNvbnN0IGxvZ2luVG9rZW46IHN0cmluZyA9IGF3YWl0IGFwaS5nZXRUb2tlbignbG9naW4nKTtcblxuXHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoe1xuXHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0xvZ2luIHRva2VuIGdvdCcpLFxuXHRcdGR1cmF0aW9uOiAtMSxcblx0fSk7XG5cblx0cmV0dXJuIHtcblx0XHRsb2dpblRva2VuLFxuXHRcdHRvYXN0aWZ5SW5zdGFuY2UsXG5cdH07XG59O1xuXG5leHBvcnQge3F1ZXJ5TG9naW5Ub2tlbn07XG4iLCAiaW1wb3J0IHtjbGVhcldpbmRvd3N9IGZyb20gJy4uL2RpYWxvZ01hbmFnZXInO1xuaW1wb3J0IHtkZWxheX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgcmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2UgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdGNsZWFyV2luZG93cygpO1xuXHRhd2FpdCBkZWxheSgzICogMTAwMCk7XG5cdGxvY2F0aW9uLmhyZWYgPSBtdy51dGlsLmdldFVybCgnU3BlY2lhbDpVc2VybG9naW4nKTtcbn07XG5cbmV4cG9ydCB7cmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2V9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5pbXBvcnQge3RvYXN0aWZ5fSBmcm9tICdleHQuZ2FkZ2V0LlRvYXN0aWZ5JztcblxuY29uc3Qgc2hvd0Vycm9yID0gKGVycm9yOiB1bmtub3duLCB0b2FzdGlmeUluc3RhbmNlOiBUb2FzdGlmeUluc3RhbmNlKTogdm9pZCA9PiB7XG5cdGNvbnNvbGUuZXJyb3IoJ1tBamF4TG9naW5dIEFqYXggZXJyb3I6JywgZXJyb3IpO1xuXHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXHR0b2FzdGlmeShcblx0XHR7XG5cdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdOZXR3b3JrIGVycm9yJyksXG5cdFx0XHRjbG9zZTogdHJ1ZSxcblx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHR9LFxuXHRcdCdlcnJvcidcblx0KTtcbn07XG5cbmV4cG9ydCB7c2hvd0Vycm9yfTtcbiIsICJpbXBvcnQge3R5cGUgQ2xpZW50TG9naW5QYXJhbXMsIGFwaX0gZnJvbSAnLi9hcGknO1xuaW1wb3J0IHtjaGVja1ZhbGlkfSBmcm9tICcuL3V0aWwvY2hlY2tWYWxpZCc7XG5pbXBvcnQge2NsZWFyV2luZG93c30gZnJvbSAnLi9kaWFsb2dNYW5hZ2VyJztcbmltcG9ydCB7Z2VuZXJhdGVFbGVtZW50c30gZnJvbSAnLi91dGlsL2dlbmVyYXRlRWxlbWVudHMnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHtvb3VpUHJvbXB0fSBmcm9tICcuL3V0aWwvb291aVByb21wdCc7XG5pbXBvcnQge3F1ZXJ5TG9naW5Ub2tlbn0gZnJvbSAnLi91dGlsL3F1ZXJ5TG9naW5Ub2tlbic7XG5pbXBvcnQge3JlZGlyZWN0T3JpZ2luTG9naW5QYWdlfSBmcm9tICcuL3V0aWwvcmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2UnO1xuaW1wb3J0IHtzaG93RXJyb3J9IGZyb20gJy4vdXRpbC9zaG93RXJyb3InO1xuaW1wb3J0IHt0b2FzdGlmeX0gZnJvbSAnZXh0LmdhZGdldC5Ub2FzdGlmeSc7XG5cbmNvbnN0IGFqYXhMb2dpbiA9ICh0b2FzdGlmeUluc3RhbmNlOiBUb2FzdGlmeUluc3RhbmNlLCBpc0FncmVlVG9zOiBib29sZWFuID0gZmFsc2UpOiB2b2lkID0+IHtcblx0Y29uc3Qge3N0YXRlfSA9IGdlbmVyYXRlRWxlbWVudHMoaXNBZ3JlZVRvcywge1xuXHRcdG9uU3VibWl0OiAoKTogdm9pZCA9PiB7XG5cdFx0XHR2b2lkIGNoZWNrKCk7XG5cdFx0fSxcblx0XHRvbkNhbmNlbDogKCk6IHZvaWQgPT4ge1xuXHRcdFx0dG9hc3RpZnlJbnN0YW5jZS5oaWRlVG9hc3QoKTtcblx0XHRcdGNsZWFyV2luZG93cygpO1xuXHRcdH0sXG5cdFx0Ly8gSW50ZXJjZXB0IFFRIGxvZ2luIGNsaWNrOiByZXF1aXJlIFRvUyBhZ3JlZW1lbnQgYmVmb3JlIHJlZGlyZWN0aW5nXG5cdFx0b25RcUNsaWNrOiAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkID0+IHtcblx0XHRcdGlmICghc3RhdGUuYWdyZWVUb3MpIHtcblx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdFx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KFxuXHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0FncmVlZE9yTm90JyksXG5cdFx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHQnaW5mbydcblx0XHRcdFx0KTtcblx0XHRcdH1cblx0XHR9LFxuXHR9KTtcblxuXHRsZXQgbG9naW5Ub2tlbjogc3RyaW5nID0gJyc7XG5cdGNvbnN0IGxvZ2luID0gYXN5bmMgKHtsb2dpbkNvbnRpbnVlID0gZmFsc2UsIHJldHlwZVBhc3N3b3JkID0gZmFsc2V9ID0ge30pOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0XHR0cnkge1xuXHRcdFx0aWYgKCFsb2dpbkNvbnRpbnVlKSB7XG5cdFx0XHRcdCh7bG9naW5Ub2tlbiwgdG9hc3RpZnlJbnN0YW5jZX0gPSBhd2FpdCBxdWVyeUxvZ2luVG9rZW4odG9hc3RpZnlJbnN0YW5jZSkpO1xuXHRcdFx0fVxuXG5cdFx0XHRjb25zdCBwYXJhbXM6IENsaWVudExvZ2luUGFyYW1zID0ge1xuXHRcdFx0XHRhY3Rpb246ICdjbGllbnRsb2dpbicsXG5cdFx0XHRcdGZvcm1hdDogJ2pzb24nLFxuXHRcdFx0XHRmb3JtYXR2ZXJzaW9uOiAnMicsXG5cdFx0XHRcdGxvZ2ludG9rZW46IGxvZ2luVG9rZW4sXG5cdFx0XHRcdGxvZ2lucmV0dXJudXJsOiBsb2NhdGlvbi5ocmVmLFxuXHRcdFx0XHR1c2VybmFtZTogc3RhdGUudXNlcm5hbWUsXG5cdFx0XHRcdHBhc3N3b3JkOiBzdGF0ZS5wYXNzd29yZCxcblx0XHRcdH07XG5cdFx0XHRpZiAoc3RhdGUua2VlcExvZ2luKSB7XG5cdFx0XHRcdHBhcmFtcy5yZW1lbWJlck1lID0gdHJ1ZTtcblx0XHRcdH1cblx0XHRcdGlmIChsb2dpbkNvbnRpbnVlIHx8IHJldHlwZVBhc3N3b3JkKSB7XG5cdFx0XHRcdGNsZWFyV2luZG93cygpO1xuXHRcdFx0XHRkZWxldGUgcGFyYW1zLmxvZ2lucmV0dXJudXJsO1xuXHRcdFx0XHRkZWxldGUgcGFyYW1zLnVzZXJuYW1lO1xuXHRcdFx0XHRkZWxldGUgcGFyYW1zLnBhc3N3b3JkO1xuXHRcdFx0XHRwYXJhbXMubG9naW5jb250aW51ZSA9IHRydWU7XG5cblx0XHRcdFx0Y29uc3QgdmFsdWU6IHN0cmluZyB8IG51bGwgPSBhd2FpdCBvb3VpUHJvbXB0KHJldHlwZVBhc3N3b3JkKTtcblxuXHRcdFx0XHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXG5cdFx0XHRcdGlmICh2YWx1ZSA9PT0gbnVsbCkge1xuXHRcdFx0XHRcdHRvYXN0aWZ5KFxuXHRcdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdMb2dpbiBjYW5jZWxsZWQnKSxcblx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHQnaW5mbydcblx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdGNsZWFyV2luZG93cygpO1xuXG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9IGVsc2UgaWYgKHZhbHVlID09PSAnJykge1xuXHRcdFx0XHRcdGlmIChyZXR5cGVQYXNzd29yZCkge1xuXHRcdFx0XHRcdFx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KFxuXHRcdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnRW1wdHlQYXNzd29yZCcpLFxuXHRcdFx0XHRcdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdFx0J3dhcm5pbmcnXG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdFx0dm9pZCBsb2dpbih7XG5cdFx0XHRcdFx0XHRcdHJldHlwZVBhc3N3b3JkOiB0cnVlLFxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0VtcHR5MkZBJyksXG5cdFx0XHRcdFx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdFx0XHQnd2FybmluZydcblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHR2b2lkIGxvZ2luKHtcblx0XHRcdFx0XHRcdFx0bG9naW5Db250aW51ZTogdHJ1ZSxcblx0XHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdGlmIChyZXR5cGVQYXNzd29yZCkge1xuXHRcdFx0XHRcdHBhcmFtcy5wYXNzd29yZCA9IHZhbHVlO1xuXHRcdFx0XHRcdHBhcmFtcy5yZXR5cGUgPSB2YWx1ZTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRwYXJhbXMuT0FUSFRva2VuID0gdmFsdWU7XG5cdFx0XHRcdH1cblx0XHRcdH1cblxuXHRcdFx0dG9hc3RpZnlJbnN0YW5jZS5oaWRlVG9hc3QoKTtcblx0XHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdFx0e1xuXHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0xvZ2dpbmcgaW4nKSxcblx0XHRcdFx0fSxcblx0XHRcdFx0J2luZm8nXG5cdFx0XHQpO1xuXG5cdFx0XHRjb25zdCByZXNwb25zZSA9IChhd2FpdCBhcGkucG9zdChwYXJhbXMpKSBhcyB7XG5cdFx0XHRcdGNsaWVudGxvZ2luOiB7XG5cdFx0XHRcdFx0c3RhdHVzPzogc3RyaW5nO1xuXHRcdFx0XHRcdG1lc3NhZ2Vjb2RlPzogc3RyaW5nO1xuXHRcdFx0XHR9O1xuXHRcdFx0fTtcblxuXHRcdFx0dG9hc3RpZnlJbnN0YW5jZS5oaWRlVG9hc3QoKTtcblxuXHRcdFx0aWYgKHJlc3BvbnNlWydjbGllbnRsb2dpbiddPy5zdGF0dXMgPT09ICdQQVNTJykge1xuXHRcdFx0XHR0b2FzdGlmeShcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdMb2dpbiBzdWNjZWVkJyksXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHQnc3VjY2Vzcydcblx0XHRcdFx0KTtcblx0XHRcdFx0bG9jYXRpb24ucmVsb2FkKCk7XG5cdFx0XHR9IGVsc2UgaWYgKHJlc3BvbnNlWydjbGllbnRsb2dpbiddPy5tZXNzYWdlY29kZSkge1xuXHRcdFx0XHRjb25zdCB7bWVzc2FnZWNvZGV9ID0gcmVzcG9uc2VbJ2NsaWVudGxvZ2luJ107XG5cdFx0XHRcdHN3aXRjaCAobWVzc2FnZWNvZGUpIHtcblx0XHRcdFx0XHRjYXNlICdsb2dpbi10aHJvdHRsZWQnOlxuXHRcdFx0XHRcdFx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KFxuXHRcdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnVG9vRnJlcXVlbnQnKSxcblx0XHRcdFx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRcdCdlcnJvcidcblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRjYXNlICdvYXRoYXV0aC1hdXRoLXVpJzpcblx0XHRcdFx0XHRcdHZvaWQgbG9naW4oe1xuXHRcdFx0XHRcdFx0XHRsb2dpbkNvbnRpbnVlOiB0cnVlLFxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRjYXNlICdvYXRoYXV0aC1sb2dpbi1mYWlsZWQnOlxuXHRcdFx0XHRcdFx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KFxuXHRcdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnSW52YWxpZCAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnKSxcblx0XHRcdFx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRcdCd3YXJuaW5nJ1xuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdHZvaWQgbG9naW4oe1xuXHRcdFx0XHRcdFx0XHRsb2dpbkNvbnRpbnVlOiB0cnVlLFxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRjYXNlICdyZXNldHBhc3MtdGVtcC1lbWFpbGVkJzpcblx0XHRcdFx0XHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ05ldyBwYXNzd29yZCBpcyByZXF1aXJlZCcpLFxuXHRcdFx0XHRcdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdFx0J3dhcm5pbmcnXG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdFx0dm9pZCBsb2dpbih7XG5cdFx0XHRcdFx0XHRcdHJldHlwZVBhc3N3b3JkOiB0cnVlLFxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRjYXNlICd3cm9uZ3Bhc3N3b3JkJzpcblx0XHRcdFx0XHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0ludmFsaWQgdXNlcm5hbWUgb3IgcGFzc3dvcmQnKSxcblx0XHRcdFx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRcdCd3YXJuaW5nJ1xuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdGNsZWFyV2luZG93cygpO1xuXHRcdFx0XHRcdFx0YWpheExvZ2luKHRvYXN0aWZ5SW5zdGFuY2UpO1xuXHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0ZGVmYXVsdDpcblx0XHRcdFx0XHRcdHRvYXN0aWZ5KFxuXHRcdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnVW5leHBlY3RlZCBBUEkgcmVzcG9uc2UnKS5yZXBsYWNlKCckMScsIG1lc3NhZ2Vjb2RlKSxcblx0XHRcdFx0XHRcdFx0XHRjbG9zZTogdHJ1ZSxcblx0XHRcdFx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRcdCdlcnJvcidcblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHR2b2lkIHJlZGlyZWN0T3JpZ2luTG9naW5QYWdlKCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0c2hvd0Vycm9yKGVycm9yLCB0b2FzdGlmeUluc3RhbmNlKTtcblx0XHRcdHZvaWQgcmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2UoKTtcblx0XHR9XG5cdH07XG5cblx0Y29uc3QgY2hlY2sgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0Y29uc3Qge1xuXHRcdFx0aXNWYWxpZCxcblx0XHRcdGlzQWdyZWVUb3M6IGxhc3RJc0FncmVlVG9zLFxuXHRcdFx0dG9hc3RpZnlJbnN0YW5jZTogbGFzdFRvYXN0aWZ5SW5zdGFuY2UsXG5cdFx0fSA9IGF3YWl0IGNoZWNrVmFsaWQoc3RhdGUsIHRvYXN0aWZ5SW5zdGFuY2UpO1xuXG5cdFx0dG9hc3RpZnlJbnN0YW5jZSA9IGxhc3RUb2FzdGlmeUluc3RhbmNlO1xuXG5cdFx0aWYgKGlzVmFsaWQpIHtcblx0XHRcdHZvaWQgbG9naW4oKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0YWpheExvZ2luKHRvYXN0aWZ5SW5zdGFuY2UsIGxhc3RJc0FncmVlVG9zKTtcblx0XHR9XG5cdH07XG59O1xuXG5leHBvcnQge2FqYXhMb2dpbn07XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0MsSUFBQUEsdUJBQXdCO0FBQ3hCLElBQUFDLFlBQWE7QUFDYixJQUFBQyxVQUFXOztBQ0ZaLElBQUFDLHNCQUEyQ0MsUUFBQSxpQkFBQTs7QUNEM0MsSUFBQUMsb0JBQWtDRCxRQUFBLGdDQUFBO0FBRWxDLElBQU1FLGNBQWNBLENBQ25CQyxVQUNBQyxrQkFDVTtBQUNWRCxXQUFTRSxHQUFHLFVBQUEsR0FBU0osa0JBQUFLLHFCQUFvQkYsYUFBYSxDQUFDO0FBQ3ZERCxXQUFTRSxHQUFHLFdBQVdELGFBQWE7QUFDckM7O0FDUEEsSUFBQUcscUJBQXdCUCxRQUFBLGlCQUFBO0FBVXhCLElBQU1RLE9BQUEsR0FBY0QsbUJBQUFFLFdBQUEsYUFBQUMsT0FBK0JaLE9BQU8sQ0FBRTs7QUNKNUQsSUFBTWEsVUFBVSxvQkFBSUMsSUFBZ0I7QUFFcEMsSUFBTUMsaUJBQWtCQyxZQUE2QjtBQUNwREgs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LGNBQWNwTyxRQUFRO0FBQzFCO0VBQ0Q7QUFFQSxRQUFNc08sdUJBQXlDO0lBQzlDeEksV0FBV0EsTUFBTTtJQUFDO0VBQ25CO0FBRUEsUUFBTS9HLGdCQUFpQnNOLFdBQXlEO0FBQy9FLFFBQUksRUFBQSxHQUFDM04sb0JBQUE2UCxxQkFBb0JsQyxLQUFLLEdBQUc7QUFDaEM7SUFDRDtBQUVBQSxVQUFNQyxlQUFlO0FBQ3JCSCxjQUFVbUMsb0JBQW9CO0VBQy9CO0FBQ0F6UCxjQUFZdVAsZUFBZXJQLGFBQWE7QUFHeENnSSxLQUFHa0QsT0FBT3VFLElBQVloUSxXQUFXLElBQUk7QUFDdEMsQ0FBQzsiLAogICJuYW1lcyI6IFsibG9naW5FbGVtZW50U2VsZWN0b3IiLCAiY29uZmlnS2V5IiwgInZlcnNpb24iLCAiaW1wb3J0X2V4dF9nYWRnZXQxMCIsICJyZXF1aXJlIiwgImltcG9ydF9leHRfZ2FkZ2V0IiwgImFkZExpc3RlbmVyIiwgIiRlbGVtZW50IiwgImV2ZW50TGlzdGVuZXIiLCAib24iLCAiZmlsdGVyQWx0ZXJlZENsaWNrcyIsICJpbXBvcnRfZXh0X2dhZGdldDIiLCAiYXBpIiwgImluaXRNd0FwaSIsICJjb25jYXQiLCAiY2xvc2VycyIsICJTZXQiLCAicmVnaXN0ZXJDbG9zZXIiLCAiY2xvc2VyIiwgImFkZCIsICJ1bnJlZ2lzdGVyQ2xvc2VyIiwgImRlbGV0ZSIsICJjbGVhcldpbmRvd3MiLCAiX2kiLCAiX2FyciIsICJsZW5ndGgiLCAiY2xlYXIiLCAiaW1wb3J0X2V4dF9nYWRnZXQzIiwgImdldEkxOG5NZXNzYWdlcyIsICJsb2NhbGl6ZSIsICJlbiIsICJqYSIsICJDYW5jZWwiLCAiemgiLCAiTG9naW4iLCAiUGFzc3dvcmQiLCAiVXNlcm5hbWUiLCAiQWdyZWVkT3JOb3QiLCAiRG91YmxlQ2hlY2tBZ3JlZWRPck5vdCIsICJFbXB0eTJGQSIsICJFbXB0eVBhc3N3b3JkIiwgIkVtcHR5VXNlcm5hbWVPclBhc3N3b3JkIiwgIlNlbGVjdGVkT3JOb3QiLCAiVG9vRnJlcXVlbnQiLCAiT3IiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgImltcG9ydF92dWUzIiwgImltcG9ydF9jb2RleCIsICJwcm9wcyIsICJfX3Byb3BzIiwgImVtaXQiLCAiX19lbWl0IiwgImNsb3NlIiwgImFjY2VwdCIsICJvbkFjY2VwdCIsICJjYW5jZWwiLCAib25DYW5jZWwiLCAiaGFuZGxlT3BlbkNoYW5nZSIsICJvcGVuIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgInRpdGxlIiwgImxhYmVsIiwgImFjY2VwdExhYmVsIiwgImFjdGlvblR5cGUiLCAiY2FuY2VsTGFiZWwiLCAib25EZWZhdWx0IiwgIm9uUHJpbWFyeSIsICJkZWZhdWx0IiwgIndpdGhDdHgiLCAiY3JlYXRlQ29tbWVudFZOb2RlIiwgImNyZWF0ZUVsZW1lbnRWTm9kZSIsICJpbm5lckhUTUwiLCAibWVzc2FnZSIsICJfIiwgIkNvbmZpcm1EaWFsb2dfZGVmYXVsdCIsICJfX2ZpbGUiLCAiQ29uZmlybURpYWxvZ19kZWZhdWx0MiIsICJvb3VpQ29uZmlybSIsICJvcHRpb25zIiwgIlByb21pc2UiLCAicmVzb2x2ZSIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiYm9keSIsICJhcHBlbmQiLCAiYXBwIiwgInNldHRsZWQiLCAic2V0dGxlIiwgInZhbHVlIiwgInVubW91bnQiLCAicmVtb3ZlIiwgImNyZWF0ZUFwcCIsICJtb3VudCIsICJpbXBvcnRfZXh0X2dhZGdldDQiLCAiY2hlY2tWYWxpZCIsICJfcmVmIiwgIl9hc3luY1RvR2VuZXJhdG9yIiwgInN0YXRlIiwgInRvYXN0aWZ5SW5zdGFuY2UiLCAiaXNBZ3JlZVRvcyIsICJhZ3JlZVRvcyIsICJpc0ZpbGwiLCAidXNlcm5hbWUiLCAidHJpbSIsICJwYXNzd29yZCIsICJpbmNsdWRlcyIsICJoaWRlVG9hc3QiLCAidG9hc3RpZnkiLCAidGV4dCIsICJkdXJhdGlvbiIsICJpc1ZhbGlkIiwgIl94IiwgIl94MiIsICJhcHBseSIsICJhcmd1bWVudHMiLCAiaW1wb3J0X3Z1ZTciLCAiaW1wb3J0X2NvZGV4MiIsICJpbXBvcnRfZXh0X2dhZGdldDUiLCAiU2ltcGxlSWNvbnNRcV9kZWZhdWx0IiwgImltcG9ydF92dWU1IiwgImtlZXBMb2dpbiIsICJ0b1JlZnMiLCAicXFMb2dpblVybCIsICJtdyIsICJ1dGlsIiwgImdldFVybCIsICJlbmNvZGVVUklDb21wb25lbnQiLCAibG9jYXRpb24iLCAiaHJlZiIsICJxcUljb25EYXRhVXJsIiwgImdlbmVyYXRlU3ZnRGF0YVVybCIsICJwYXNzd29yZFJlc2V0VXJsIiwgInN1Ym1pdCIsICJvblN1Ym1pdCIsICJpbXBvcnRfdnVlNiIsICJfaG9pc3RlZF8xMiIsICJjbGFzcyIsICJfaG9pc3RlZF8yIiwgIl9ob2lzdGVkXzMiLCAiX2hvaXN0ZWRfNCIsICJfaG9pc3RlZF81IiwgIl9ob2lzdGVkXzYiLCAiX2hvaXN0ZWRfNyIsICJfaG9pc3RlZF84IiwgIl9ob2lzdGVkXzkiLCAiX2hvaXN0ZWRfMTAiLCAiX2hvaXN0ZWRfMTEiLCAiX2hvaXN0ZWRfMTIyIiwgInJlbmRlcjIiLCAiY3JlYXRlVk5vZGUiLCAibW9kZWxWYWx1ZSIsICIkZXZlbnQiLCAicGxhY2Vob2xkZXIiLCAib25LZXl1cCIsICJ3aXRoS2V5cyIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiY3JlYXRlVGV4dFZOb2RlIiwgImhhc1FxQ29ubmVjdCIsICJjcmVhdGVFbGVtZW50QmxvY2siLCAib25DbGljayIsICJhcmdzIiwgIm9uUXFDbGljayIsICJzcmMiLCAiYWx0IiwgIndpZHRoIiwgImhlaWdodCIsICJMb2dpbkRpYWxvZ19kZWZhdWx0IiwgIl9fc2NvcGVJZCIsICJMb2dpbkRpYWxvZ19kZWZhdWx0MiIsICJnZW5lcmF0ZUVsZW1lbnRzIiwgImNhbGxiYWNrcyIsICJyZWFjdGl2ZSIsICJCb29sZWFuIiwgImNvbmZpZyIsICJnZXQiLCAiY2xvc2VkIiwgImltcG9ydF92dWUxMSIsICJpbXBvcnRfY29kZXgzIiwgImltcG9ydF92dWU5IiwgInJlZiIsICJ3cmFwcGVyIiwgIm9uTW91bnRlZCIsICJfd3JhcHBlciR2YWx1ZSIsICJxdWVyeVNlbGVjdG9yIiwgImZvY3VzIiwgImltcG9ydF92dWUxMCIsICJfaG9pc3RlZF8xMyIsICJyZW5kZXIzIiwgIlByb21wdERpYWxvZ19kZWZhdWx0IiwgIlByb21wdERpYWxvZ19kZWZhdWx0MiIsICJvb3VpUHJvbXB0IiwgInJldHlwZVBhc3N3b3JkIiwgImltcG9ydF9leHRfZ2FkZ2V0NiIsICJxdWVyeUxvZ2luVG9rZW4iLCAiX3JlZjIiLCAibG9naW5Ub2tlbiIsICJnZXRUb2tlbiIsICJfeDMiLCAiaW1wb3J0X2V4dF9nYWRnZXQ3IiwgInJlZGlyZWN0T3JpZ2luTG9naW5QYWdlIiwgIl9yZWYzIiwgImRlbGF5IiwgImltcG9ydF9leHRfZ2FkZ2V0OCIsICJzaG93RXJyb3IiLCAiZXJyb3IiLCAiY29uc29sZSIsICJpbXBvcnRfZXh0X2dhZGdldDkiLCAiYWpheExvZ2luIiwgImNoZWNrIiwgImV2ZW50IiwgInByZXZlbnREZWZhdWx0IiwgImxvZ2luIiwgIl9yZWY0IiwgImxvZ2luQ29udGludWUiLCAiX3Jlc3BvbnNlJGNsaWVudGxvZ2luIiwgIl9yZXNwb25zZSRjbGllbnRsb2dpbjIiLCAicGFyYW1zIiwgImFjdGlvbiIsICJmb3JtYXQiLCAiZm9ybWF0dmVyc2lvbiIsICJsb2dpbnRva2VuIiwgImxvZ2lucmV0dXJudXJsIiwgInJlbWVtYmVyTWUiLCAibG9naW5jb250aW51ZSIsICJyZXR5cGUiLCAiT0FUSFRva2VuIiwgInJlc3BvbnNlIiwgInBvc3QiLCAic3RhdHVzIiwgInJlbG9hZCIsICJtZXNzYWdlY29kZSIsICJyZXBsYWNlIiwgIl9yZWY1IiwgImxhc3RJc0FncmVlVG9zIiwgImxhc3RUb2FzdGlmeUluc3RhbmNlIiwgImdldEJvZHkiLCAidGhlbiIsICJpbml0QXV0b0xvZ2luIiwgIiRib2R5IiwgIndnVXNlck5hbWUiLCAiJGxvZ2luRWxlbWVudCIsICJmaW5kIiwgImZha2VUb2FzdGlmeUluc3RhbmNlIiwgImNoZWNrQTExeUNvbmZpcm1LZXkiLCAic2V0Il0KfQo=
