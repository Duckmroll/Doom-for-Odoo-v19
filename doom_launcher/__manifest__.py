{
    "name": "O2M DOOM Launcher",
    "version": "19.0.1.0.0",
    "category": "Extra Tools",
    "summary": "Play a browser-based DOOM engine from the Odoo 19 backend",
    "description": """
O2M DOOM Launcher
=================
Adds a backend client action to launch a WebAssembly DOOM-compatible engine
inside Odoo 19. Keyboard controls are handled by the embedded game after focus.

This module does not redistribute commercial DOOM WAD files.
""",
    "author": "One2Many",
    "website": "https://one2many.ai",
    "license": "LGPL-3",
    "depends": ["web"],
    "data": [
        "views/doom_menu.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "o2m_doom_launcher/static/src/js/doom_action.js",
            "o2m_doom_launcher/static/src/xml/doom_action.xml",
            "o2m_doom_launcher/static/src/scss/doom_action.scss",
        ],
    },
    "installable": True,
    "application": True,
    "auto_install": False,
}
