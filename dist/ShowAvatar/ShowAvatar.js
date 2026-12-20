/**
 * SPDX-License-Identifier: GPL-3.0
 * _addText: '{{Gadget Header|license=GPL-3.0}}'
 *
 * @base {@link https://github.com/MoegirlPediaInterfaceAdmins/MoegirlPediaInterfaceCodes/blob/master/src/gadgets/ShowAvatar/MediaWiki%3AGadget-ShowAvatar.css}
 * @source {@link https://github.com/FurryWiki-zh/FurryWikiGadgets/tree/master/src/ShowAvatar}
 * @license GPL-3.0 {@link https://furrywiki.org.cn/wiki/H:GPLV3}
 */

/**
 * Copyright (C)  MoegirlPedia Interface Admins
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

// dist/ShowAvatar/ShowAvatar.js
//! src/ShowAvatar/ShowAvatar.ts
var {
  wgServer,
  wgPageName,
  wgNamespaceNumber,
  wgUserName
} = mw.config.get();
if (wgUserName) {
  const userAvatarSrc = "".concat(wgServer, "/extensions/Avatar/avatar.php?user=").concat(encodeURIComponent(wgUserName));
  document.querySelectorAll(".citizen-userMenu .mw-ui-icon-wikimedia-userAvatar").forEach((span) => {
    const img = document.createElement("img");
    img.src = userAvatarSrc;
    img.alt = "".concat(wgUserName, "的头像");
    img.className = "citizen-userAvatar-image";
    span.replaceWith(img);
  });
}
if (wgNamespaceNumber === 2 && !wgPageName.includes("/")) {
  const $body = $("body");
  const header = $body.find("#citizen-page-header .citizen-page-header-inner .citizen-page-heading .firstHeading-container");
  const avatarUrl = new URL("/extensions/Avatar/avatar.php", wgServer);
  avatarUrl.searchParams.set("user", wgPageName.replace(/^user:/i, ""));
  const hrefUrl = new URL(avatarUrl.toString());
  hrefUrl.pathname = "/wiki/Special:Viewavatar";
  const srcUrl = new URL(avatarUrl.toString());
  header.prepend($("<a/>").attr({
    href: hrefUrl,
    title: "查看头像"
  }).prepend($("<img/>").attr({
    src: srcUrl,
    id: "user-rootpage-avatar"
  }).css({
    width: "2.2em",
    height: "2.2em"
  })));
}

})();

/* </nowiki> */

