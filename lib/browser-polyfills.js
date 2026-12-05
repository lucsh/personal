// Next.js 16 targets Chrome/Edge/Firefox 111+ and Safari 16.4+.
// Those browsers natively support the ES2019–2022 shims in Next's module
// polyfill. URL.canParse arrived later, so retain its feature-detected fallback.
// Revisit this replacement whenever upgrading Next; see check-polyfills.cjs.
if (!("canParse" in URL)) {
  URL.canParse = function (url, base) {
    try {
      return !!new URL(url, base);
    } catch {
      return false;
    }
  };
}
