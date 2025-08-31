import { Theme } from "src/app/interfaces/theme";

export const theme1: Theme = {
    name: "theme1",
    description: "light bkg, dark text",
    properties: {
        "--header-section-bkg-color": "#fafafaff",
        "--header-logo-background-image": "url('/assets/icon.png')",
        "--header-section-title-color": "grey",
        "--header-section-item-title-color": "#0F2C5A",
        "--header-section-item-title-hover-color": "#0a1a2a",
        "--logo-type": "dark"
    }
};

export const theme2: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        "--header-section-bkg-color": "#000000ff",
        "--header-logo-background-image": "url('/assets/icon-white.png')",
        "--header-section-title-color": "grey",
        // "--header-section-item-title-color": "#c8c8c8",
        "--header-section-item-title-color": "#fff",
        "--header-section-item-title-hover-color": "#fff",
        "--logo-type": "light"
    }
};


