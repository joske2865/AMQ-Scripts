// ==UserScript==
// @name         AMQ Room Browser Borgar Placement
// @namespace    SkayeScripts
// @version      2.4
// @description  Moves the "All Settings Menu" icon on room browsers to keep the height consistent. It even looks decent!
// @author       RivenSkaye, Zolhungaj
// @match        https://*.animemusicquiz.com/*
// @grant        none
// @require      https://github.com/joske2865/AMQ-Scripts/raw/master/common/amqScriptInfo.js
// @downloadURL  https://github.com/joske2865/AMQ-Scripts/raw/master/amqRoomBrowserFix.user.js
// @updateURL    https://github.com/joske2865/AMQ-Scripts/raw/master/amqRoomBrowserFix.user.js
// ==/UserScript==

"use strict";
if (typeof Listener === "undefined") return;

let loadInterval = setInterval(() => {
    if (document.querySelector("#loadingScreen.hidden")) {
        clearInterval(loadInterval);
        setup();
    }
}, 500);

// Move AMQ's All Settings icon above the room settings summary
function setup() {
    const iconStart = '<i class="fa fa-bars rbrAllOptionsIcon clickAble"';
    const icon = iconStart + "></i>";
    const roomName = '<div class="rbrRoomNameContainer">';
    if (!ROOM_TILE_TEMPLATE.includes(icon) || !ROOM_TILE_TEMPLATE.includes(roomName)) return;

    ROOM_TILE_TEMPLATE = ROOM_TILE_TEMPLATE
        .replace(icon, "")
        .replace(roomName, iconStart + ' style="margin-right: 3px;"></i>\n\t\t\t' + roomName);
}

AMQ_addScriptData({
    name: "AMQ Room Browser Borgar Placement",
    author: "TheJoseph98",
    version: GM_info.script.version,
    link: "https://github.com/joske2865/AMQ-Scripts/raw/master/amqRoomBrowserFix.user.js",
    description: `<p>Moves the "All Settings Menu" icon on room browsers to keep the height consistent</p>`
});
