#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SIZES = [16, 32, 48, 256];

function makePixels(size) {
  const data = Buffer.alloc(size * size * 4, 0);
  const s = size / 32;

  function px(x, y, r, g, b, a = 255) {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    data[i] = b;
    data[i + 1] = g;
    data[i + 2] = r;
    data[i + 3] = a;
  }

  function fillRect(x0, y0, w, h, r, g, b, a = 255) {
    const x1 = Math.round(x0 * s);
    const y1 = Math.round(y0 * s);
    const x2 = Math.round((x0 + w) * s);
    const y2 = Math.round((y0 + h) * s);
    for (let y = y1; y < y2; y++) {
      for (let x = x1; x < x2; x++) px(x, y, r, g, b, a);
    }
  }

  fillRect(0, 0, 32, 32, 15, 118, 110);
  fillRect(2, 2, 28, 28, 26, 26, 26);
  fillRect(4, 6, 24, 20, 212, 208, 200);
  fillRect(4, 6, 24, 5, 10, 36, 106);
  fillRect(6, 13, 7, 11, 255, 255, 255);
  fillRect(14, 13, 12, 6, 255, 255, 255);
  fillRect(14, 20, 12, 4, 15, 118, 110);
  fillRect(24, 7, 2, 2, 255, 255, 255);
  fillRect(26, 7, 2, 2, 255, 80, 80);
  return data;
}

function bitmapFor(size) {
  const pixels = makePixels(size);
  const xor = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    const src = (size - 1 - y) * size * 4;
    pixels.copy(xor, y * size * 4, src, src + size * 4);
  }
  const header = Buffer.alloc(40);
  header.writeUInt32LE(40, 0);
  header.writeInt32LE(size, 4);
  header.writeInt32LE(size * 2, 8);
  header.writeUInt16LE(1, 12);
  header.writeUInt16LE(32, 14);
  header.writeUInt32LE(size * size * 4, 20);
  const maskRow = Math.ceil(size / 32) * 4;
  const andMask = Buffer.alloc(maskRow * size, 0);
  return Buffer.concat([header, xor, andMask]);
}

const images = SIZES.map((size) => ({ size, buf: bitmapFor(size) }));
const dir = Buffer.alloc(6);
dir.writeUInt16LE(0, 0);
dir.writeUInt16LE(1, 2);
dir.writeUInt16LE(images.length, 4);

let offset = 6 + 16 * images.length;
const entries = [];
for (const img of images) {
  const entry = Buffer.alloc(16);
  entry[0] = img.size >= 256 ? 0 : img.size;
  entry[1] = img.size >= 256 ? 0 : img.size;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(img.buf.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += img.buf.length;
  entries.push(entry);
}

const ico = Buffer.concat([dir, ...entries, ...images.map((i) => i.buf)]);
const outDir = path.join(__dirname, "..", "build");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, "icon.ico");
fs.writeFileSync(out, ico);
console.log("Wrote", out, ico.length, "bytes", "sizes", SIZES.join(","));
