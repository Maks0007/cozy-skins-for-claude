# Cozy Skins

Seasonal skins for the **Code tab of the Claude desktop app**. Like decorating your flat for Christmas: it changes the mood, not the furniture. Layout and logos stay exactly as they are.

![Preview of the Christmas skin](preview.png)

*The preview is a mock-up made from the skin's own artwork. It is not a screenshot of the app.*

## Skins

| Skin | What you get |
| :- | :- |
| `christmas` | Falling snow, a glowing string of lights, a small house in the woods, red and gold message bubbles, a serif font, fir green colors across the whole Code tab |

## Requirements

- The Claude desktop app, in a local session in the Code tab. The regular chat and the terminal keep their own look.
- Claude Code 2.1.329 or later. Type `/status` in the Code tab to check. Older versions that support backdrops show the skin without message fonts and frames.

## Install

**From GitHub.** In a Claude Code session, replace `OWNER` with the account that hosts this repository:

```
/plugin marketplace add OWNER/cozy-skins
/plugin install cozy-skins@cozy-skins
```

**From a folder.** Copy `plugins/cozy-skins` to `~/.claude/skills/cozy-skins`.

Then start a new local session in the Code tab.

## Use

| Command | What it does |
| :- | :- |
| `/skin` | Lists the skins |
| `/skin christmas` | Puts the skin on |
| `/skin off` | Takes it off, and keeps it off in new sessions |

A session has one theme at a time, so turn off other theme mods first. With Reduce Motion on, the picture stays still.

## What the plugin can do on your computer

It sets the theme, draws the background, adds the `/skin` command and remembers your choice. It doesn't read files, use the network or see your messages. To check, run `claude plugin validate plugins/cozy-skins`, which lists every call it makes.

## Add a skin

1. Copy `plugins/cozy-skins/hooks/skins/christmas` and change the drawing, colors and animation.
2. Add the skin to `SKINS` and to the `Backdrop` hook in `hooks/register.js`.

Please use only original artwork: no characters, logos, fonts or pictures that belong to someone else.

---

## По-русски

Скины для вкладки **Code** в приложении Claude: снег, гирлянда, домик в лесу, красно-золотые рамки сообщений. Структура окна и логотипы не меняются.

Установка из папки: скопируйте `plugins/cozy-skins` в `~/.claude/skills/cozy-skins` и начните новую локальную сессию во вкладке Code. `/skin off` снимает скин, `/skin christmas` возвращает.

---

An unofficial fan project, not made or endorsed by Anthropic. Claude is a trademark of Anthropic. MIT license.
