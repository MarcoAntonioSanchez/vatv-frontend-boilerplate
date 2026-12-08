// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

import vue from "@astrojs/vue";

// https://astro.build/config
export default defineConfig({
  integrations: [icon(), vue()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Configure the domains allowed to access the development server.
      allowedHosts: [],
    },
  },
});
