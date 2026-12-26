import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lê o SVG
const svgPath = path.join(__dirname, '../public/favicon.svg');
const svgContent = fs.readFileSync(svgPath, 'utf-8');

// Tamanhos necessários para PWA
const sizes = [72, 96, 128, 144, 152, 180, 192, 384, 512];

console.log('Para gerar os ícones PWA, você pode usar uma das seguintes opções:');
console.log('');
console.log('1. Online: https://realfavicongenerator.net/');
console.log('   - Faça upload do arquivo public/favicon.svg');
console.log('   - Baixe e extraia os ícones na pasta public/');
console.log('');
console.log('2. Usando ImageMagick (se instalado):');
sizes.forEach(size => {
  console.log(`   magick public/favicon.svg -resize ${size}x${size} public/icon-${size}.png`);
});
console.log('   magick public/favicon.svg -resize 180x180 public/apple-touch-icon.png');
console.log('');
console.log('3. Usando este comando npm (recomendado):');
console.log('   npm install --save-dev pwa-asset-generator');
console.log('   npx pwa-asset-generator public/favicon.svg public/ --icon-only --favicon --type png');
console.log('');
console.log('Os ícones necessários são:', sizes.map(s => `icon-${s}.png`).join(', '), 'e apple-touch-icon.png');
