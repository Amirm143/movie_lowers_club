const { createTheme } = require("@mui/material")

//Color
const backgroundColour = "#F3F8F2";
const primaryColour = "#FCB07E";
const textColour = "#242423";
const secondaryColour = "#8895c9";
const highLightColour = "#EC05BE";

//Dark Theme
const backgroundColourDark = "#a45656ff";
const primaryColourDark = "#FCB07E";
const textColourDark = "#F3F8F2";
const secondaryColourDark = "#8895c9";
const highLightColourDark = "#EC05BE";


//theme 
let theme = createTheme({
    palette: {
        mode: "light",
        background: {
            default: backgroundColour,
        },
        primary: {
            main: primaryColour,
        },
        secondary: {
            main: secondaryColour,
        },
        tertiary: {
            main: highLightColour,
        },
        icon: {
            main: textColour,
        },
        error: {
            main: "#D80027",
        }


    }
});

//Dark theme 
let Darktheme = createTheme({
    palette: {
        mode: "dark",
        background: {
            default: backgroundColourDark,
        },
        primary: {
            main: primaryColourDark,
        },
        secondary: {
            main: secondaryColourDark,
        },
        tertiary: {
            main: highLightColourDark,
        },
        icon: {
            main: textColourDark,
        },
        error: {
            main: "#D80027",
        }


    }
});

export { theme };
export { Darktheme };