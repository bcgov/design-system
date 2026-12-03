import type { Plugin } from "vite";

// Packages whose components and hooks only run in the browser.
const clientPackages = ["react-aria", "react-aria-components", "@react-aria/"];

// Patterns in our own source that mean a module needs the browser.
const clientOnlyRules: { reason: string; pattern: RegExp }[] = [
  // `useState(`, `useId(`, `useTimeZoneLabel(` and so on
  { reason: "calls a hook", pattern: /\buse[A-Z]\w*\(/ },
  { reason: "creates a context", pattern: /\bcreateContext\(/ },
  // `onPress={...}`: functions can't be passed from Server Components
  { reason: "passes an event handler", pattern: /\bon[A-Z]\w*=\{/ },
];

// The package name in each `from "…"` of an import or re-export.
function importedPackages(code: string): string[] {
  return Array.from(code.matchAll(/\bfrom\s+["']([^"']+)["']/g), (m) => m[1]);
}

function importsClientPackage(code: string): boolean {
  return importedPackages(code).some((source) =>
    clientPackages.some(
      (pkg) =>
        source === pkg || source.startsWith(pkg.endsWith("/") ? pkg : `${pkg}/`)
    )
  );
}

// Why a module needs `"use client"`, or `undefined` if it can render on the
// server.
export function clientOnlyReason(code: string): string | undefined {
  if (importsClientPackage(code)) return "imports React Aria";
  return clientOnlyRules.find(({ pattern }) => pattern.test(code))?.reason;
}

const clientModules = new Set<string>();

// Records which source modules need `"use client"`, before JSX is compiled.
export function clientDirective(): Plugin {
  return {
    name: "client-directive",
    enforce: "pre",
    transform(code, id) {
      if (!/\.[jt]sx?$/.test(id) || id.includes("/node_modules/")) return;
      if (clientOnlyReason(code)) clientModules.add(id);
    },
  };
}

export function needsClientDirective(chunk: { moduleIds: string[] }): boolean {
  return chunk.moduleIds.some((id) => clientModules.has(id));
}
