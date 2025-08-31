import { Theme } from "src/app/interfaces/theme";

export const theme1: Theme = {
    name: "theme1",
    description: "light bkg, dark text",
    properties: {
        "--section-bkg-color": "#4F403F",
        "--section-title-color": "#fff",
        "--form-bkg-color": "#bfc0c2c4",
        "--form-field-bkg-color": "#0A1A2A",
        "--form-field-text-color": "#fff",
        "--form-action-btn-color": "#cf1a1a",
        "--form-error-text-color": "#cf1a1a",
    }
};

export const theme2: Theme = {
    name: "theme2",
    description: "dark bkg, light text",
    properties: {
        "--section-bkg-color": "#000",
        "--section-title-color": "#fff",
        "--form-bkg-color": "#bfc0c2c4",
        "--form-field-bkg-color": "#0A1A2A",
        "--form-field-text-color": "#fff",
        "--form-action-btn-color": "#cf1a1a",
        "--form-error-text-color": "#cf1a1a",
    }
};

export const theme3: Theme = {
    name: "theme3",
    description: "white bkg, light text",
    properties: {
        "--section-bkg-color": "#transparent",
        "--section-title-color": "#636363",
        "--form-bkg-color": "#bfc0c2c4",
        "--form-field-bkg-color": "#0A1A2A",
        "--form-field-text-color": "#fff",
        "--form-action-btn-color": "#cf1a1a",
        "--form-error-text-color": "#cf1a1a",
    }
};

export const theme4: Theme = {
    name: "theme4",
    description: "white bkg, light text",
    properties: {
        "--section-bkg-color": "#transparent",
        "--section-title-color": "#636363",
        "--form-bkg-color": "#f1f1f1c4",
        "--form-field-bkg-color": "#e2e2e2",
        "--form-field-text-color": "#727272",
        "--form-action-btn-color": "#636363",
        "--form-error-text-color": "#cf1a1a",
    }
};

