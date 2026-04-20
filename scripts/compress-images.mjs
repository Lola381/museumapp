import sharp from 'sharp';
import { join, basename } from 'path';
import { existsSync, mkdirSync, statSync } from 'fs';

const SRC  = './src/assets';
const DEST = './src/assets/compressed';

const MAX_WIDTH = 1400;
const QUALITY   = 70;

const TARGETS = [
  'Van_Gogh_-_Starry_Night_.jpg',
  'Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg',
  'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg',
  'La_ronda_de_noche,_por_Rembrandt_van_Rijn.jpg',
  'Edvard_Munch,_1893,_The_Scream.jpg',
  'Francisco_de_Goya,_Saturno_devorando_a_su_hijo_(1819-1823).jpg',
  'Iván_el_Terrible_y_su_hijo,_por_Iliá_Repin.jpg',
  'Tsunami_by_hokusai_19th_century.jpg',
];

if (!existsSync(DEST)) mkdirSync(DEST, { recursive: true });

console.log(`Compressing ${TARGETS.length} images to: ${DEST}\n`);

for (const file of TARGETS) {
  const srcPath  = join(SRC, file);
  const destPath = join(DEST, file);
  const sizeBefore = statSync(srcPath).size;

  try {
    await sharp(srcPath, {
      limitInputPixels: false,   // bypass the pixel limit
      sequentialRead: true,      // streaming read for huge files
    })
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(destPath);

    const sizeAfter = statSync(destPath).size;
    const pct = ((1 - sizeAfter / sizeBefore) * 100).toFixed(1);
    const mb  = (sizeAfter / 1_000_000).toFixed(2);
    console.log(`  ✓ ${basename(file)}  →  ${mb} MB  (size reduced by ${pct}%)`);
  } catch (err) {
    console.error(`  ✗ Failed: ${file}`, err.message);
  }
}

console.log('\nAll done!');
