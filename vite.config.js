import { defineConfig, mergeConfig } from 'vite';
import path from 'node:path';
import svgr from 'vite-plugin-svgr';

// ── Blog visibility ──────────────────────────────────────────────────────────
// Single switch for every Journal / blog link and preview section.
// Set to true to bring the blog back — no HTML edits needed.
// Source elements are tagged with data-blog-link (links) or
// data-blog-section (preview sections); blog pages themselves stay untouched.
const SHOW_BLOG = false;

// Removes elements marked with data-blog-link / data-blog-section from the
// HTML served in dev and written to dist on build when SHOW_BLOG is false.
function stripBlogElements(html) {
  const openRe = /<([a-z][a-z0-9-]*)\b[^>]*\bdata-blog-(?:link|section)\b[^>]*>/gi;
  let out = '';
  let cursor = 0;
  let m;

  while ((m = openRe.exec(html))) {
    const tag = m[1];
    const start = m.index;
    if (start < cursor) continue;

    // Find the matching closing tag, accounting for nested tags of the same type
    const tagRe = new RegExp(`<${tag}\\b[^>]*>|</${tag}\\s*>`, 'gi');
    tagRe.lastIndex = openRe.lastIndex;
    let depth = 1;
    let end = html.length;
    let t;
    while ((t = tagRe.exec(html))) {
      if (t[0][1] === '/') {
        depth -= 1;
        if (depth === 0) {
          end = tagRe.lastIndex;
          break;
        }
      } else if (!/\/\s*>$/.test(t[0])) {
        depth += 1;
      }
    }

    // Consume the whole line when the element sits on its own line
    let removeStart = start;
    while (removeStart > cursor && (html[removeStart - 1] === ' ' || html[removeStart - 1] === '\t')) {
      removeStart -= 1;
    }
    const ownLine = removeStart === 0 || html[removeStart - 1] === '\n';
    let removeEnd = end;
    if (ownLine) {
      let j = removeEnd;
      while (html[j] === ' ' || html[j] === '\t') j += 1;
      if (html[j] === '\r') j += 1;
      if (html[j] === '\n') removeEnd = j + 1;
    }

    out += html.slice(cursor, ownLine ? removeStart : start);
    cursor = ownLine ? removeEnd : end;
    openRe.lastIndex = cursor;
  }

  return out + html.slice(cursor);
}

function blogVisibility() {
  return {
    name: 'mupltec-blog-visibility',
    transformIndexHtml(html) {
      return SHOW_BLOG ? html : stripBlogElements(html);
    },
  };
}

const src = path.resolve(__dirname, 'src');

export default defineConfig({
  root: src,
  publicDir: path.resolve(__dirname, 'public'),
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    sourcemap: true,
    minify: 'esbuild',
    rollupOptions: {
      input: {
        index: path.resolve(src, 'index.html'),
        about: path.resolve(src, 'about.html'),
        portfolio: path.resolve(src, 'portfolio.html'),
        services: path.resolve(src, 'services.html'),
        products: path.resolve(src, 'products.html'),
        contact: path.resolve(src, 'contact.html'),
        booking: path.resolve(src, 'booking.html'),
        'case-study': path.resolve(src, 'case-study.html'),
        journal: path.resolve(src, 'journal.html'),
        article: path.resolve(src, 'article.html'),
      },
    },
  },
  server: {
    port: 8080,
    open: true,
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api'],
        loadPaths: [path.resolve(src, 'styles')],
      },
    },
  },
  plugins: [svgr(), blogVisibility()],
});
