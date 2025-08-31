import { Theme } from "src/app/interfaces/theme";

export const theme1: Theme = {
    name: "theme1",
    description: "light bkg, dark text",
    properties: {
        
        "--section-bkg-color": "transparent",
        "--section-title-color": "#0A1A2A",
        // "--item-title-color": "#000",
        // "--feature-property-color": "#000",
        // "--feature-value-color": "#000000c5",
        // "--feature-spacer-color": "rgba(0, 0, 0, 0.107)",
        "--item-title-color": "#fff",
        "--feature-property-color": "#fff",
        "--feature-value-color": "#ffffffc5",
        "--feature-spacer-color": "#ffffff77",
    }
};

export const theme2: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        // "--section-bkg-color": "#131313",
        // "--section-bkg-color": "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(77,65,62,1) 100%)",
        "--section-bkg-color": "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(28,28,28,1) 100%)",
        "--section-title-color": "#fff",
        "--item-title-color": "#fff",
        "--feature-property-color": "#fff",
        "--feature-value-color": "#ffffffc5",
        "--feature-spacer-color": "#ffffff77",
    }
};

export const theme3: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        // "--section-bkg-color": "#131313",
        // "--section-bkg-color": "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(77,65,62,1) 100%)",
        "--section-bkg-color": "transparent",
        "--section-title-color": "#fff",
        "--item-title-color": "#fff",
        "--feature-property-color": "#fff",
        "--feature-value-color": "#ffffffc5",
        "--feature-spacer-color": "#ffffff77",
    }
};

