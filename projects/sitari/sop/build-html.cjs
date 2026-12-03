#!/usr/bin/env node
// Builds sop-penggunaan.html from sop-penggunaan.md (the source of truth).
// Handles only the Markdown this document uses: headings, paragraphs, quotes, lists, tables, images, **bold**.
// Usage: python -I projects/sitari/sop/make-images.py && node projects/sitari/sop/build-html.cjs && npm run build:pdf -- projects/sitari/sop/sop-penggunaan.html
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const md = fs.readFileSync(path.join(__dirname, 'sop-penggunaan.md'), 'utf8').replace(/\r\n/g, '\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[(tautan[^\]]*|nama[^\]]*|kontak)\]/g, '<mark>[$1]</mark>');

const out = [];
const lines = md.split('\n');
let i = 0, title = '';
const take = re => { const got = []; while (i < lines.length && re.test(lines[i])) got.push(lines[i++]); return got; };
while (i < lines.length) {
  const line = lines[i];
  let m;
  if (!line.trim()) { i++; continue; }
  if ((m = /^(#{1,3}) (.*)$/.exec(line))) {
    if (m[1].length === 1) title = m[2];
    out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++;
  } else if ((m = /^!\[([^\]]*)\]\(([^)]+)\)(\{phone\})?$/.exec(line))) {
    out.push(`<figure${m[3] ? ' class="phone"' : ''}><img src="${esc(m[2])}" alt="${esc(m[1])} (data fiktif)"><figcaption>Gambar: ${inline(m[1])} (data fiktif)</figcaption></figure>`); i++;
  } else if (line.startsWith('> ')) {
    out.push(`<blockquote>${inline(take(/^> /).map(l => l.slice(2)).join(' '))}</blockquote>`);
  } else if (line.startsWith('|')) {
    const rows = take(/^\|/).map(l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
    const [head, , ...body] = rows;
    out.push(`<table><thead><tr>${head.map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
  } else if (/^(\d+\.|-) /.test(line)) {
    const tag = line.startsWith('-') ? 'ul' : 'ol';
    const items = take(tag === 'ul' ? /^- / : /^\d+\. /).map(l => l.replace(/^(\d+\.|-) /, ''));
    out.push(`<${tag}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
  } else {
    out.push(`<p>${inline(line)}</p>`); i++;
  }
}

const fonts = [400, 600, 700, 800].map(w =>
  `@font-face{font-family:"Jakarta";font-weight:${w};src:url("../video/public/fonts/PlusJakartaSans-${w}.ttf") format("truetype")}`).join('\n');
const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
${fonts}
@page{size:A4;margin:16mm 16mm 18mm;@bottom-right{content:counter(page) " / " counter(pages);font:8pt "Jakarta";color:#475569}@bottom-left{content:"Panduan SI-TARI DISKUM";font:8pt "Jakarta";color:#475569}}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:9.5pt/1.5 "Jakarta",sans-serif;color:#1e293b;background:#fff}
main{max-width:178mm;margin:0 auto}
@media screen{main{padding:8mm 4mm}}
h1{font-size:19pt;line-height:1.2;color:#064e3b;margin-bottom:2mm}
h2{font-size:13pt;line-height:1.3;color:#064e3b;border-bottom:.5mm solid #10b981;padding-bottom:1mm;margin:6mm 0 2.5mm;break-after:avoid}
h3{font-size:10.5pt;color:#0f172a;margin:4mm 0 1.5mm;break-after:avoid}
p{margin-bottom:2mm}
blockquote{background:#ecfdf5;border-left:1mm solid #047857;border-radius:2mm;padding:2.5mm 3.5mm;margin:2mm 0 3mm}
ul,ol{padding-left:6mm;margin-bottom:2.5mm}
li{margin-bottom:.8mm;break-inside:avoid}
table{width:100%;border-collapse:collapse;margin:1mm 0 3mm;font-size:8.5pt;line-height:1.4}
th,td{border:.25mm solid #cbd5e1;padding:1.3mm 2mm;text-align:left;vertical-align:top}
th{background:#064e3b;color:#fff;font-weight:700}
tr{break-inside:avoid}
tbody tr:nth-child(even){background:#f4f7fa}
figure{margin:2mm 0 3.5mm;text-align:center;break-inside:avoid}
figure img{max-width:100%;max-height:70mm;border:.25mm solid #cbd5e1;border-radius:2mm}
figure.phone img{max-height:80mm}
figcaption{font-size:7.5pt;color:#475569}
mark{background:#fef3c7;color:#78350f;border-radius:1mm;padding:0 .8mm}
</style>
</head>
<body>
<main>
${out.join('\n')}
</main>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'sop-penggunaan.html'), html);
console.log('sop-penggunaan.html written');
