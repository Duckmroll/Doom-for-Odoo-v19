/** @odoo-module **/

import { Component, onMounted, useRef } from "@odoo/owl";
import { registry } from "@web/core/registry";

const DOOM_URL = "https://raz0red.github.io/webprboom/";

export class O2MDoomAction extends Component {
    static template = "o2m_doom_launcher.DoomAction";

    setup() {
        this.frameRef = useRef("doomFrame");
        onMounted(() => {
            // The iframe needs a user interaction before most browsers will
            // direct keyboard/mouse input to it.
            this.frameRef.el?.focus();
        });
    }

    focusGame() {
        this.frameRef.el?.focus();
    }

    async fullscreen() {
        const frame = this.frameRef.el;
        if (!frame) {
            return;
        }
        try {
            if (frame.requestFullscreen) {
                await frame.requestFullscreen();
            }
            frame.focus();
        } catch (error) {
            console.warn("Unable to enter fullscreen mode", error);
        }
    }

    openStandalone() {
        window.open(DOOM_URL, "_blank", "noopener,noreferrer");
    }
}

registry.category("actions").add("o2m_doom_launcher.action", O2MDoomAction);
