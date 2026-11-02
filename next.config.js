require("./scripts/check-polyfills.cjs");
const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => ({
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
  compiler: { styledComponents: true },
  turbopack: {
    resolveAlias: {
      "../build/polyfills/polyfill-module": "./lib/browser-polyfills.js",
    },
  },
  // With output: export, distDir is the export destination; Next uses .next
  // internally. Keep development assets separate from production builds.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev"
    : process.env.NEXT_PUBLIC_SITE_BASE_PATH ? ".preview/site" : "out",
  basePath: process.env.NEXT_PUBLIC_SITE_BASE_PATH || "",
});
