import { Theme } from "src/app/interfaces/theme";

export const theme1: Theme = {
    name: "theme1",
    description: "light bkg, dark text",
    properties: {
        "--footer-section-bkg-color": "#fff",
        "--footer-logo-background-image": "url('/assets/icon.png')",
        "--footer-section-title-color": "grey",
        "--footer-section-item-title-color": "grey",
        "--footer-section-copy-rights-bkg-color": "rgba(0,0,0,0.5)",
        "--footer-section-copy-rights-text-color": "#ffffff88",
        "--footer-section-copy-rights-icon-color": "white",
        "--logo-type": "dark"
    }
};

export const theme2: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        "--footer-section-bkg-color": "#000",
        "--footer-logo-background-image": "url('/assets/icon-white.png')",
        "--footer-section-title-color": "white",
        "--footer-section-item-title-color": "white",
        "--footer-section-copy-rights-bkg-color": "rgba(0,0,0,0.5)",
        "--footer-section-copy-rights-text-color": "grey",
        "--footer-section-copy-rights-icon-color": "white",
        "--logo-type": "light"
    }
};

export const theme3: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        "--footer-section-bkg-color": "rgba(20,20,20,1)",
        "--footer-logo-background-image": "url('/assets/icon-white.png')",
        "--footer-section-title-color": "white",
        "--footer-section-item-title-color": "white",
        "--footer-section-copy-rights-bkg-color": "rgba(0,0,0,0.5)",
        "--footer-section-copy-rights-text-color": "grey",
        "--footer-section-copy-rights-icon-color": "white",
        "--logo-type": "light"
    }
};

export const theme4: Theme = {
    name: "theme4",
    description: "dark bkg, light text",
    properties: {
        "--footer-section-bkg-color": "#111111",
        "--footer-logo-background-image": "url('/assets/icon-white.png')",
        "--footer-section-title-color": "#ccc",
        "--footer-section-item-title-color": "white",
        "--footer-section-copy-rights-bkg-color": "#111111",
        "--footer-section-copy-rights-text-color": "#ccc",
        "--footer-section-copy-rights-icon-color": "#ccc",
        "--logo-type": "light"
    }
};





