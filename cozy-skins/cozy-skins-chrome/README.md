# Cozy Skins for claude.ai

A Chrome extension that dresses up **claude.ai in the browser** for the season. It changes the mood, not the furniture: the page layout and the logos stay as they are. It is the browser companion of the Cozy Skins plugin for the Code tab of the Claude desktop app.

![Preview of the Christmas skin](preview.png)

*The preview is a mock-up page with the extension running on it. It is not a screenshot of claude.ai.*

## Skins

| Skin | What you get |
| :- | :- |
| Christmas | Falling snow, a blinking garland, a small house in the woods, red and gold frames for your messages, fir green cards for Claude's answers, a serif font |

## Install

1. Download this folder and keep it somewhere permanent: Chrome reads the extension from it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose the folder that contains `manifest.json`.
4. Open or reload claude.ai.

It needs Chrome 111 or later. Click the extension's icon to change the skin, stop the snow or turn everything off. The skin looks best with Claude's dark theme. With Reduce Motion on, the picture stays still.

## What the extension can do

It runs only on `https://claude.ai` and asks for one permission, `storage`, to remember your choice. It adds a stylesheet and a picture behind the page. It has no network code and doesn't read or save your messages. Sign-in, permission and payment pages keep their own look.

The claude.ai page changes from time to time, and a part of the skin can stop matching after an update.

## Add a skin

1. Copy `skins/christmas`, change the drawing, the animation and the colors, and replace `christmas` in the selectors of `skin.css`.
2. Add the new files to `content_scripts` in `manifest.json`.
3. Add a choice to `popup/popup.html` and its name to each file in `_locales`.

Please use only original artwork: no characters, logos, fonts or pictures that belong to someone else.

---

## По-русски

Расширение для Chrome, которое украшает **claude.ai в браузере**: снег, гирлянда, домик в лесу, красно-золотые рамки сообщений. Структура страницы и логотипы не меняются.

1. Скачайте папку и храните её в постоянном месте: Chrome читает расширение прямо из неё.
2. Откройте `chrome://extensions` и включите **Режим разработчика** справа вверху.
3. Нажмите **Загрузить распакованное расширение** и выберите папку, в которой лежит `manifest.json`.
4. Откройте или обновите claude.ai.

Скин, снег и выключатель находятся в меню по значку расширения.

---

An unofficial fan project, not made or endorsed by Anthropic. Claude is a trademark of Anthropic. MIT license.
