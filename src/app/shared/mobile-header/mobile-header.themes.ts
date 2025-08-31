import { Theme } from "src/app/interfaces/theme";

export const theme1: Theme = {
    name: "theme1",
    description: "light bkg, dark text",
    properties: {
        "--header-mobile-section-bkg-color": "#fafafaff",
        "--header-mobile-logo-background-image": "url('/assets/icon.png')",
        "--header-mobile-section-title-color": "grey",
        "--header-mobile-section-item-title-color": "black",
        "--header-mobile-section-item-title-hover-color": "black",
        "--logo-type" : "dark"
    }
};

export const theme2: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        "--header-mobile-section-bkg-color": "#000000ff",
        "--header-mobile-logo-background-image": "url('/assets/icon-white.png')",
        "--header-mobile-section-title-color": "grey",
        "--header-mobile-section-item-title-color": "white",
        "--header-mobile-section-item-title-hover-color": "white",
        "--logo-type" : "light"

    }
};

