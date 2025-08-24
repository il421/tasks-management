const { withNx } = require("@nx/rollup/with-nx");
const copy = require("rollup-plugin-copy");

module.exports = withNx(
  {
    main: "./src/index.ts",
    outputPath: "./dist",
    tsConfig: "./tsconfig.lib.json",
    compiler: "swc",
    format: ["esm"],
  },
  {
    plugins: [
      copy({
        targets: [
          {
            src: "./src/lib/global-styles/variables.css",
            dest: "./dist",
          },
        ],
      }),
    ],
    // Provide additional rollup configuration here. See: https://rollupjs.org/configuration-options
    // e.g.
    // output: { sourcemap: true },
  }
);
