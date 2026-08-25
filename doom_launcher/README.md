# O2M DOOM Launcher - Odoo 19

## What it does
Adds a **DOOM** application/menu to the Odoo 19 backend. The action embeds a
WebAssembly-based PrBoom port in the web client and supports keyboard input.

## Controls
- Arrow keys: move / turn
- Ctrl: fire
- Space: use / open doors
- Shift: run
- Esc: game menu / release pointer lock depending on browser

Click inside the game once before using keyboard input.

## Installation
1. Copy `o2m_doom_launcher` into your custom addons repository.
2. Push it to Odoo.sh (preferably staging first).
3. Update the Apps list.
4. Search for **O2M DOOM Launcher** and install it.
5. Open the new **DOOM** app/menu.

## Internet dependency
This edition loads the browser engine from:
https://raz0red.github.io/webprboom/

Therefore the Odoo user's browser needs Internet access to that host. If the
remote site blocks iframe embedding in the future, use **Open standalone**.

## Licensing / game data
The Odoo integration code in this module is LGPL-3.

The DOOM-compatible engine is provided externally by WebPrBoom/PrBoom and is
GPL-licensed. Commercial DOOM IWAD files are not included in this module.

The original DOOM engine source was released by id Software and is available
under GPL terms in the id Software DOOM repository. Game data (commercial WADs)
is separate from the engine source and should only be used when legally owned.

## Notes
This module does not modify Odoo core code or business models. It only registers
an Odoo web client action and menu entry.
