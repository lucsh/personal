const fs = require("fs");
const path = require("path");

function configureStaticCache(output) {
  // Next's static URLs include a content hash or build ID. Scope immutable
  // caching here so HTML and public assets with stable names stay refreshable.
  fs.writeFileSync(path.join(output, "_next", "static", ".htaccess"),
    '<IfModule mod_headers.c>\n' +
    '  <FilesMatch "\\.(js|css)$">\n' +
    '    Header set Cache-Control "public, max-age=31536000, immutable"\n' +
    '  </FilesMatch>\n' +
    '</IfModule>\n');
}

module.exports = configureStaticCache;
if (require.main === module && !process.env.NEXT_PUBLIC_SITE_BASE_PATH) {
  configureStaticCache(path.resolve(__dirname, "../out"));
}
