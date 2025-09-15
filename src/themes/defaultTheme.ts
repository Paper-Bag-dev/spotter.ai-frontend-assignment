import { createTheme } from "@mui/material";

declare module "@mui/material/styles" {
  interface Palette {
    accent: Palette["primary"];
  }
  interface PaletteOptions {
    accent?: PaletteOptions["primary"];
  }
}

export const defaultTheme = createTheme({
  palette: {
    primary: {
      main: "#202124",
    },
    secondary: {
      main: "#36373a"
    },
    accent: {
      main: "#8ab4f8"
    },
    background: {
      default: "#202124",
      paper: "#202124"
    },
    text: {
        primary: "#e8eaed",
        secondary: "#c2c6ca"
    }
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          border: "1px solid #a3a8ae",
          borderRadius: 4,
          "&:hover": {
            border: "1px solid #fff"
          },
          "&.Mui-focused": {
            borderColor: "#9dc0f9",
            borderWidth: 2,
          },
        },
        notchedOutline: {
          border: "none",
        },
      },
    },
        MuiAccordion: {
      styleOverrides: {
        root: {
          border: "1px solid #5f6368",
          borderRadius: 4,
          "&:before": {
            display: "none",
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        expandIconWrapper: {
          color: "#fff",
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          borderTop: "0.5px solid #5f6368",
        },
      },
    },
  }
})