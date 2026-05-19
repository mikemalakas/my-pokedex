import { createApp } from "vue";
import vuetify from "@/plugins/vuetify";

import "./style.css";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);
// const vuetify = createVuetify({ components, directives });

app.use(createPinia());
app.use(router);
app.use(vuetify);

app.mount("#app");
