import { defineConfig, type Plugin, type UserConfig } from "vite";
import react from "@vitejs/plugin-react";
import cssInjectedByJs from "vite-plugin-css-injected-by-js";
import path from "path";
import { isExternal } from "./build.externals.ts";
import { clientDirective, needsClientDirective } from "./build.directives.ts";

const dirname = import.meta.dirname;

// Library build. Dev server, Storybook and tests use `vite.config.ts`.
//
// It runs three times, selected with `--mode`:
// - `injected` (default): `dist/esm` and `dist/cjs`. CSS is injected at runtime
//   from the JS, so consumers don't need to import a stylesheet. Every module
//   is a client module.
// - `ssr`: `dist/ssr/esm` and `dist/ssr/cjs`, exported as `/ssr`. No CSS in
//   the JS; per-component stylesheets go to `dist/css`. Only modules that need
//   the client get `"use client"`, so the rest can render as Server Components.
// - `css`: the combined `dist/style.css`, in the same order as the injected CSS.
export default defineConfig(({ mode }) => {
  const shared: UserConfig = {
    resolve: {
      alias: {
        "@": path.resolve(dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
      emptyOutDir: false,
      sourcemap: true,
      minify: false,
      copyPublicDir: false,
      lib: {
        entry: path.resolve(dirname, "src/index.ts"),
        formats: ["es", "cjs"],
      },
    },
  };

  if (mode === "ssr") {
    return {
      ...shared,
      plugins: [react(), keepSourceSideEffects(), clientDirective()],
      build: {
        ...shared.build,
        cssCodeSplit: true,
        rolldownOptions: {
          external: isExternal,
          output: [
            {
              format: "es",
              dir: "dist",
              entryFileNames: "ssr/esm/[name].js",
              chunkFileNames: "ssr/esm/[name].js",
              assetFileNames: flatCssFileName,
              preserveModules: true,
              preserveModulesRoot: "src",
              banner: (chunk) =>
                needsClientDirective(chunk) ? '"use client";' : "",
            },
            {
              format: "cjs",
              dir: "dist",
              entryFileNames: "ssr/cjs/[name].cjs",
              chunkFileNames: "ssr/cjs/[name].cjs",
              assetFileNames: flatCssFileName,
              preserveModules: true,
              preserveModulesRoot: "src",
              banner: (chunk) =>
                needsClientDirective(chunk) ? '"use client";' : "",
              exports: "named",
            },
          ],
        },
      },
    };
  }

  if (mode === "css") {
    return {
      ...shared,
      plugins: [react(), keepSourceSideEffects(), cssOnly()],
      build: {
        ...shared.build,
        sourcemap: false,
        cssCodeSplit: false,
        lib: { ...shared.build!.lib!, formats: ["es"] },
        rolldownOptions: {
          external: isExternal,
          output: { dir: "dist", assetFileNames: "style.css" },
        },
      },
    };
  }

  return {
    ...shared,
    plugins: [
      react(),
      keepSourceSideEffects(),
      // The code is appended to the entry so the `"use client"` banner stays
      // first.
      cssInjectedByJs({ topExecutionPriority: false }),
    ],
    build: {
      ...shared.build,
      rolldownOptions: {
        external: isExternal,
        output: [
          {
            format: "es",
            dir: "dist/esm",
            entryFileNames: "[name].js",
            preserveModules: true,
            preserveModulesRoot: "src",
            banner: '"use client";',
          },
          {
            format: "cjs",
            dir: "dist/cjs",
            entryFileNames: "[name].cjs",
            preserveModules: true,
            preserveModulesRoot: "src",
            banner: '"use client";',
            exports: "named",
          },
        ],
      },
    },
  };
});

// `sideEffects` in package.json is for consumers' bundlers, but Vite applies it
// to our source too. Without this, the design tokens import in
// `src/components/index.ts` is dropped from the build.
function keepSourceSideEffects(): Plugin {
  const srcDir = path.resolve(dirname, "src");
  return {
    name: "keep-source-side-effects",
    transform(_code, id) {
      if (id.startsWith(srcDir)) return { moduleSideEffects: true };
    },
  };
}

// Keeps only the combined stylesheet from the `css` build.
function cssOnly(): Plugin {
  return {
    name: "css-only",
    generateBundle: {
      // After Vite has collected the CSS from the chunks.
      order: "post",
      handler(_options, bundle) {
        for (const [fileName, output] of Object.entries(bundle)) {
          if (output.type === "chunk") delete bundle[fileName];
        }
      },
    },
  };
}

// `dist/css/Header.css` rather than `dist/css/components/Header/Header.css`.
function flatCssFileName(asset: { names: string[] }): string {
  return `css/${path.basename(asset.names[0] ?? "[name]")}`;
}
