#!/usr/bin/env node
// Builds deck-print.html (one 1920 x 1080 page per slide, local fonts and images) for the PDF export.
// Speaker notes go to catatan-pembicara.html (A4). Usage (repo root):
//   node projects/sitari/presentation/build-deck.cjs
//   npm run build:pdf -- projects/sitari/presentation/deck-print.html projects/sitari/presentation/sitari-presentasi.pdf
//   npm run build:pdf -- projects/sitari/presentation/catatan-pembicara.html
'use strict';
const fs = require('node:fs'), path = require('node:path');
const deck = path.join(__dirname, 'deck/project');
const idx = JSON.parse(fs.readFileSync(path.join(deck, 'deck.json'), 'utf8'));
const map = Object.fromEntries([...fs.readFileSync(path.join(__dirname, 'README.md'), 'utf8').matchAll(/`([0-9a-f]{32})` \| `assets\/([^`]+)`/g)].map(m => [m[1], m[2]]));
const css = fs.readFileSync(path.join(deck, 'deck.css'), 'utf8');
const fonts = [400, 600, 700, 800].map(w => `@font-face{font-family:'Plus Jakarta Sans';font-weight:${w};src:url('../video/public/fonts/PlusJakartaSans-${w}.ttf') format('truetype')}`).join('');
const notes = [];
const slides = idx.order.map((id, i) => {
  let html = fs.readFileSync(path.join(deck, 'slides', id + '.html'), 'utf8');
  const aside = /<aside>([\s\S]*?)<\/aside>/.exec(html);
  const title = (/<h[12][^>]*>([\s\S]*?)<\/h[12]>/.exec(html) || [, id])[1];
  notes.push(`<section><h2>${i + 1}. ${title}</h2><p>${aside ? aside[1] : ''}</p></section>`);
  return html.replace(/<aside>[\s\S]*?<\/aside>/, '').replace(/\/_blob\/([0-9a-f]{32})/g, (m, h) => {
    if (!map[h]) throw new Error('Unknown image id ' + h + ' on slide ' + id);
    // JPEG copies: Chromium keeps JPEG as-is in the PDF, so the file stays small.
    return 'img/' + map[h].replace(/\.webp$/, '.jpg');
  });
}).join('\n');
const doc = (title, style, body) => `<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>${style}</style></head><body><main>\n${body}\n</main></body></html>\n`;
fs.writeFileSync(path.join(__dirname, 'deck-print.html'), doc(idx.title,
  `${fonts}@page{size:1920px 1080px;margin:0}*{margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}${css}main>section{position:relative;width:1920px;height:1080px;overflow:hidden;break-after:page}.in{animation:none}.steps{padding-left:36px}.steps li{margin:0 0 10px}`, slides));
fs.writeFileSync(path.join(__dirname, 'catatan-pembicara.html'), doc('Catatan pembicara: ' + idx.title,
  `${fonts}@page{size:A4;margin:18mm}*{margin:0;padding:0}body{font:10.5pt/1.55 'Plus Jakarta Sans',sans-serif;color:#1e293b}h1{font-size:16pt;color:#064e3b;margin-bottom:5mm}h2{font-size:11pt;color:#064e3b;margin:0 0 1mm}section{break-inside:avoid;margin-bottom:4mm}`,
  `<h1>Catatan pembicara: SI-TARI DISKUM</h1>\n${notes.join('\n')}`));
console.log(idx.order.length, 'slides');
