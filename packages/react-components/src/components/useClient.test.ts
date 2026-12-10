import { describe, expect, test } from "vitest";

// Components that can render as React Server Components in the `/ssr` entry.
// Every other public component must start with "use client". Before adding a
// component here, check it has no hooks, context, event handlers or React Aria.
const serverComponents = [
  "ButtonGroup",
  "Callout",
  "Footer",
  "Header",
  "Subheader",
];

// Internal helpers, only rendered by other client components.
const internalComponents = ["DateSegment"];

const sources = import.meta.glob<string>(
  ["./*/*.tsx", "./Icons/*/*.tsx", "!./**/*.test.tsx"],
  { query: "?raw", import: "default", eager: true }
);

// `./Button/Button.tsx` -> `Button`; skips non-component files in a folder.
const components = Object.entries(sources).flatMap(([path, source]) => {
  const [folder, file] = path.split("/").slice(-2);
  const name = file.replace(/\.tsx$/, "");
  return name === folder ? [{ name, source }] : [];
});

describe('"use client" directives', () => {
  test("finds the components", () => {
    expect(components.length).toBeGreaterThan(50);
  });

  test.each(
    components.filter(
      ({ name }) =>
        !serverComponents.includes(name) && !internalComponents.includes(name)
    )
  )("$name is a client component", ({ source }) => {
    expect(source.startsWith('"use client";')).toBe(true);
  });

  test.each(components.filter(({ name }) => serverComponents.includes(name)))(
    "$name stays a server component",
    ({ source }) => {
      expect(source).not.toContain('"use client"');
    }
  );
});
