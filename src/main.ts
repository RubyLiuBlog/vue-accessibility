import { createApp } from "vue";
import App from "./App.vue";
import VueAccessibilityPlugin from "./index";

const app = createApp(App);

// Using the plugin
app.use(VueAccessibilityPlugin);

app.mount("#app");
