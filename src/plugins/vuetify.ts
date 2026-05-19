import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: "light",

    themes: {
      light: {
        dark: false,

        colors: {
          primary: "#6366F1",
          secondary: "#EC4899",
          success: "#22C55E",
          info: "#0EA5E9",
          warning: "#F59E0B",
          error: "#EF4444",
          background: "#F8FAFC",
          header: "#EF5350",
        },
      },

      dark: {
        dark: true,
        colors: {
          primary: "#90CAF9",
          header: "#EF5350",
          background: "#121212",
        },
      },
    },
  },
});
