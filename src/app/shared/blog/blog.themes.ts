import { Theme } from "src/app/interfaces/theme";

export const theme1: Theme = {
    name: "theme1",
    description: "light bkg, dark text",
    properties: {
        "--section-bkg-color": "#transparent",
        "--section-title-color": "#0F2C5A",
    }
};

export const theme2: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        // "--section-bkg-color": "#4F403F",
        "--section-bkg-color": "linear-gradient(180deg, rgba(28,28,28,1) 0%, rgba(77,65,62,1) 100%)",
        // "--section-bkg-color": "linear-gradient(180deg, rgba(28,28,28,1) 0%, rgba(77,65,62,1) 100%)",
        "--section-title-color": "#fff",
    }
};

export const theme3: Theme = {
    name: "theme3",
    description: "dark bkg, light text",
    properties: {
        "--section-bkg-color": "#4F403F",
        "--section-title-color": "#fff",
    }
};

export const theme4: Theme = {
    name: "theme4",
    description: "trans bkg, light text",
    properties: {
        "--section-bkg-color": "#transparent",
        "--section-title-color": "#fff",
    }
};

