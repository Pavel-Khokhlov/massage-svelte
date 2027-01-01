import adapter from "@sveltejs/adapter-node";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
      preprocess: vitePreprocess(),
      adapter: adapter({
        out: "build", // явно, совпадает с CMD node build/index.js
        precompress: true, // .gz/.br для статики (nginx отдаст их)
        envPrefix: "", // опционально: доступ к env в рантайме
      }),
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use '#lib/styles/colors' as *;
          @use '#lib/styles/fonts' as *;
          @use '#lib/styles/variables' as *;
          @use '#lib/styles/mixins' as *;
        `,
      },
    },
  },
});
