import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputSvg = path.join(__dirname, '../public/favicon.svg');
const outputDir = path.join(__dirname, '../public');

// Tamanhos necessários para PWA
const sizes = [
  { size: 72, name: 'icon-72.png' },
  { size: 96, name: 'icon-96.png' },
  { size: 128, name: 'icon-128.png' },
  { size: 144, name: 'icon-144.png' },
  { size: 152, name: 'icon-152.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'icon-192.png' },
  { size: 384, name: 'icon-384.png' },
  { size: 512, name: 'icon-512.png' }
];

async function generateIcons() {
  console.log('🎨 Gerando ícones PWA...\n');

  for (const { size, name } of sizes) {
    try {
      const outputPath = path.join(outputDir, name);

      await sharp(inputSvg)
        .resize(size, size)
        .png()
        .toFile(outputPath);

      console.log(`✅ ${name} (${size}x${size})`);
    } catch (error) {
      console.error(`❌ Erro ao gerar ${name}:`, error.message);
    }
  }

  console.log('\n✨ Ícones PWA gerados com sucesso!');
}

// Gerar imagem Open Graph PNG a partir do SVG
async function generateOGImage() {
  const ogSvg = path.join(__dirname, '../public/og-image.svg');
  const ogPng = path.join(__dirname, '../public/og-image.png');

  try {
    await sharp(ogSvg)
      .resize(1200, 630)
      .png()
      .toFile(ogPng);

    console.log('✅ og-image.png gerado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao gerar og-image.png:', error.message);
  }
}

// Executar
(async () => {
  await generateIcons();
  console.log('');
  await generateOGImage();
})();
