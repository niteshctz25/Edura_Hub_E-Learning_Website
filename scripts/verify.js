/*
 * Edura Hub — Automated Verification & Security Regression Suite
 * Run via: npm test
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const vm = require('vm');
const { server } = require('../server');

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const PAGES = [
  'index.html',
  'courses.html',
  'class10.html',
  'class11.html',
  'class12.html',
  'aboutus.html',
  'whatwedo.html',
  'contact.html',
  'eng.html',
  'meet.html'
];

function request(port, rawPath, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { host: '127.0.0.1', port, path: rawPath, method },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8')
          });
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

function checkCatalog() {
  const code = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'resources.js'), 'utf8');
  const ctx = { window: {}, encodeURIComponent };
  vm.runInNewContext(code, ctx);
  const catalog = ctx.window.EDURA_CATALOG;
  assert(catalog && catalog.class10 && catalog.class11 && catalog.class12, 'Missing classes in EDURA_CATALOG');

  const ids = new Set();
  const counts = {};
  let totalChapters = 0;
  let totalUrls = 0;

  for (const [classKey, cls] of Object.entries(catalog)) {
    let classCount = 0;
    for (const subj of cls.subjects) {
      const seenNcertPdfs = new Map();
      for (const ch of subj.chapters) {
        assert(!ids.has(ch.id), `Duplicate chapter id: ${ch.id}`);
        ids.add(ch.id);
        classCount += 1;
        totalChapters += 1;

        for (const field of ['ncertPdf', 'notesUrl', 'videoUrl', 'practiceUrl', 'pyqUrl']) {
          const val = ch[field];
          if (!val) continue;
          const u = new URL(val);
          assert(u.protocol === 'https:', `Non-HTTPS URL in ${ch.id}.${field}: ${val}`);
          totalUrls += 1;
        }

        if (ch.ncertPdf) {
          assert(!seenNcertPdfs.has(ch.ncertPdf), `Duplicate NCERT PDF within ${classKey}.${subj.id}: ${ch.ncertPdf} (${seenNcertPdfs.get(ch.ncertPdf)} & ${ch.id})`);
          seenNcertPdfs.set(ch.ncertPdf, ch.id);
        }
      }
    }
    counts[classKey] = classCount;
  }

  assert.strictEqual(counts.class10, 83, `Expected 83 Class 10 chapters, got ${counts.class10}`);
  assert.strictEqual(counts.class11, 59, `Expected 59 Class 11 chapters, got ${counts.class11}`);
  assert.strictEqual(counts.class12, 65, `Expected 65 Class 12 chapters, got ${counts.class12}`);
  console.log(`PASS Catalog integrity: ${totalChapters} chapters (${JSON.stringify(counts)}), ${totalUrls} HTTPS resource links, 0 duplicate NCERT PDFs.`);
}

function checkHtmlFiles() {
  for (const page of PAGES) {
    const content = fs.readFileSync(path.join(PUBLIC_DIR, page), 'utf8');
    const doctypeCount = (content.match(/<!DOCTYPE\s+html>/gi) || []).length;
    assert.strictEqual(doctypeCount, 1, `${page}: expected 1 <!DOCTYPE html>, found ${doctypeCount}`);

    const h1Count = (content.match(/<h1\b/gi) || []).length;
    assert.strictEqual(h1Count, 1, `${page}: expected 1 <h1>, found ${h1Count}`);

    assert(!/\sstyle\s*=/i.test(content), `${page}: found inline style attribute (violates strict CSP)`);
    assert(!/\son[a-z]+\s*=/i.test(content), `${page}: found inline event handler (violates strict CSP)`);
    assert(!/Lorem Ipsum/i.test(content), `${page}: found Lorem Ipsum placeholder text`);

    const blankLinks = content.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
    for (const tag of blankLinks) {
      assert(/rel=["'][^"']*noopener[^"']*noreferrer[^"']*["']/i.test(tag), `${page}: target="_blank" missing rel="noopener noreferrer": ${tag}`);
    }

    const localRefs = content.match(/(?:href|src)=["'](?!https?:|mailto:|#)([^"'?#]+)/gi) || [];
    for (const ref of localRefs) {
      const target = ref.replace(/^(?:href|src)=["']/i, '').replace(/^\//, '');
      assert(fs.existsSync(path.join(PUBLIC_DIR, target)), `${page}: broken local asset/link -> ${target}`);
    }
  }
  console.log(`PASS HTML quality & CSP checks: all ${PAGES.length} pages passed.`);
}

async function checkServer() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    for (const page of PAGES) {
      const res = await request(port, '/' + page);
      assert.strictEqual(res.status, 200, `GET /${page} returned ${res.status}`);
      assert(res.headers['content-security-policy'], `Missing CSP header on /${page}`);
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
      assert.strictEqual(res.headers['x-frame-options'], 'DENY');
      assert.strictEqual(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
      assert(res.headers['permissions-policy']);
      assert.strictEqual(res.headers['cross-origin-opener-policy'], 'same-origin');
    }

    // Path traversal & dotfile defenses
    for (const bad of ['/../server.js', '/%2e%2e/package.json', '/..%2fserver.js', '/.git/config', '/.env']) {
      const res = await request(port, bad);
      assert(res.status === 403 || res.status === 404, `Traversal ${bad} was NOT blocked (got ${res.status})`);
      assert(!res.body.includes('createServer') && !res.body.includes('"scripts"'), `Secret/source leaked for ${bad}`);
    }

    // Malformed percent-encoding
    const badEnc = await request(port, '/%E0%A4%A');
    assert.strictEqual(badEnc.status, 400, `Malformed URI returned ${badEnc.status}`);

    // Disallowed method
    const postRes = await request(port, '/index.html', 'POST');
    assert.strictEqual(postRes.status, 405, `POST returned ${postRes.status}`);

    // 404 must not leak filesystem paths or reflect raw URL
    const missing = await request(port, '/no-such-page-<script>alert(1)</script>.html');
    assert.strictEqual(missing.status, 404);
    assert(!missing.body.includes(PUBLIC_DIR), '404 leaked server filesystem path!');
    assert(!missing.body.includes('<script>alert(1)</script>'), '404 reflected raw input!');

    // Static assets (CSS, JS, JPG, XML, TXT)
    for (const asset of ['/css/edura.css', '/js/resources.js', '/js/app.js', '/images/hero-learning.jpg', '/sitemap.xml', '/robots.txt']) {
      const res = await request(port, asset);
      assert.strictEqual(res.status, 200, `Asset ${asset} returned ${res.status}`);
    }

    // HEAD request support
    const headRes = await request(port, '/index.html', 'HEAD');
    assert.strictEqual(headRes.status, 200);
    assert.strictEqual(headRes.body, '');

    console.log('PASS Server security & routing checks: path traversal, dotfiles, XSS, 400/404/405, headers, and assets verified.');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

(async () => {
  checkCatalog();
  checkHtmlFiles();
  await checkServer();
  console.log('\nALL CHECKS PASSED.');
})().catch((err) => {
  console.error('VERIFICATION FAILED:', err.message);
  process.exit(1);
});
