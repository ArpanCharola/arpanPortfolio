import opentype from "opentype.js";
import fs from "fs";

const buffer = fs.readFileSync("C:/Users/x/AppData/Local/Temp/fontdl/Corinthia-Bold.ttf");
const font = opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
const text = "Arpan";
const fontSize = 300;

const probe = font.getPath(text, 0, 0, fontSize);
const bbox = probe.getBoundingBox();
const width = bbox.x2 - bbox.x1;
const height = bbox.y2 - bbox.y1;

// Re-render shifted so the path's bbox starts at (0,0)
const shifted = font.getPath(text, -bbox.x1, -bbox.y1, fontSize);
const d = shifted.toPathData(3);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <path d="${d}" fill="#ffffff" />
</svg>`;

fs.mkdirSync("public/models", { recursive: true });
fs.writeFileSync("public/models/arpan-signature.svg", svg);
console.log("bbox", { width, height });
