const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const upstream = fs.readFileSync(require.resolve("next/dist/build/polyfills/polyfill-module"));
// A framework update must not silently introduce a new polyfill we omit.
assert.equal(createHash("sha256").update(upstream).digest("hex"),
  "94c8008b70e41ac5b0360fd6f35ea7a59c20c6927aca7731ef8c6a3c26b9cddf", "Next polyfills changed: review browser support and update the replacement before building.");
const source = fs.readFileSync(path.join(__dirname, "../lib/browser-polyfills.js"), "utf8");
// Use a constructor without the inherited static method.
function URLWithoutCanParse(...args) { return new URL(...args); }
vm.runInNewContext(source, { URL: URLWithoutCanParse });
assert.equal(URLWithoutCanParse.canParse("https://luc.sh"), true);
assert.equal(URLWithoutCanParse.canParse("/path", "https://luc.sh"), true);
assert.equal(URLWithoutCanParse.canParse("/path"), false);
assert.equal(URLWithoutCanParse.canParse("https://"), false);
const native = URL.canParse;
vm.runInNewContext(source, { URL });
assert.equal(URL.canParse, native, "Native URL.canParse must remain unchanged");
console.log("Polyfill compatibility checks passed.");
