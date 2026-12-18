import { readFile } from "node:fs/promises";

import * as esbuild from "esbuild";

// A stylesheet is inlined as a string, and minify does not reach inside a string, so each one is put
// through the CSS minifier on the way in. Otherwise every comment and indent we write ships too.
const styles = {
  name: "styles",
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async ({ path }) => {
      const source = await readFile(path, "utf8");
      const { code } = await esbuild.transform(source, { loader: "css", minify: true });
      return { contents: code, loader: "text" };
    });
  },
};

const options = {
  entryPoints: ["src/main.ts"],
  outfile: "dist/techo5-card.js",
  bundle: true,
  format: "iife",
  banner: { js: "/*!\n" + await readFile("LICENSE", "utf8") + "\n*/\nif (!customElements.get('techo5-card')) {" },
  footer: { js: "}" },
  target: "es2022",
  loader: { ".css": "text", ".svg": "text" },
  legalComments: "inline",
  logLevel: "info",
};

if (process.argv.includes("--watch")) {
  // A source map is three times the size of the bundle, so only while working. Styles go in as they
  // are written, so what the browser shows matches the file being edited.
  const context = await esbuild.context({ ...options, sourcemap: true });
  await context.watch();
  console.log("watching src");
} else {
  await esbuild.build({ ...options, minify: true, plugins: [styles] });
}
