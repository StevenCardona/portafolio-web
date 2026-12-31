/**
 * Cuts the studio scene into the two layers of the hero and writes them in two sizes.
 * Usage: node scripts/buildStudioImages.mjs   (needs the originals in assets-src/studio/, not in git)
 *
 * The coordinates are in the pixels of the scene, 2576 × 1446, the same as in src/shared/studio/studioScene.ts.
 */
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const sourceFolder = 'assets-src/studio';
const outputFolder = 'public/media/studio';
const sceneWidth = 2576;
const sizes = [
  { suffix: '', width: 2576, quality: 58 },
  { suffix: '-phone', width: 1600, quality: 50 },
];

/** Where the monitors glow in blue */
const monitorOutlines = [
  'M431 616L713 607L720 1053L434 1083Z',
  'M770 704Q1264 694 1759 702L1760 1009Q1264 1000 772 1013Z',
  'M1785 755L2249 774L2246 1055L1784 1012Z',
];

const personOutline =
  'M1270 824C1340 826 1398 880 1408 950L1420 1010L1410 1062L1360 1072L1372 1096C1450 1112 1520 1160 1560 1230' +
  'C1610 1300 1660 1380 1676 1450L856 1450C870 1380 905 1300 950 1240C990 1170 1090 1112 1176 1096L1186 1072' +
  'L1134 1060L1124 1000L1132 940C1146 876 1200 826 1270 824Z';

/** Colour of the light that the monitors throw on the edge of the person */
const monitorLight = [128, 178, 222];
/** Below this line there is no monitor behind the person */
const monitorBottom = 1012;

async function readPixels(file) {
  const { data, info } = await sharp(`${sourceFolder}/${file}`)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  return { pixels: data, width: info.width, height: info.height };
}

/** One byte per pixel: 255 inside the outlines, 0 outside */
async function drawMask(outlines, { width, height }, blur) {
  const scale = width / sceneWidth;
  const paths = outlines.map((outline) => `<path d="${outline}" fill="#fff" transform="scale(${scale})"/>`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%"/>${paths.join('')}</svg>`;
  const image = sharp(Buffer.from(svg)).removeAlpha().greyscale();

  return (blur ? image.blur(blur) : image).raw().toBuffer();
}

function smoothStep(start, end, value) {
  const progress = Math.min(1, Math.max(0, (value - start) / (end - start)));

  return progress * progress * (3 - 2 * progress);
}

async function writeLayer(name, layer, { width, height }) {
  for (const size of sizes) {
    const file = `${outputFolder}/${name}${size.suffix}.avif`;
    const { size: bytes } = await sharp(layer, { raw: { width, height, channels: 4 } })
      .resize(size.width)
      .avif({ quality: size.quality, effort: 7 })
      .toFile(file);

    console.log(`${file}  ${Math.round(bytes / 1024)} KB`);
  }
}

/** The empty room, with a hole where each monitor glows */
async function buildScene() {
  const source = await readPixels('clean-muse.png');
  const monitors = await drawMask(monitorOutlines, source);
  const layer = Buffer.alloc(source.width * source.height * 4);

  for (let pixel = 0; pixel < monitors.length; pixel += 1) {
    const [red, green, blue] = source.pixels.subarray(pixel * 3, pixel * 3 + 3);
    const isGlow = monitors[pixel] > 127 && blue > red + 12;
    const alpha = isGlow ? 1 - smoothStep(45, 150, blue) : 1;
    // What is left of the glow is darkened, or it would show as a blue edge
    const light = alpha < 1 ? 0.18 : 1;

    layer.set([red * light, green * light, blue * light, Math.round(alpha * 255)], pixel * 4);
  }

  await writeLayer('scene', layer, source);
}

/** The person, without the light of the monitors around the hair and the headphones */
async function buildPerson() {
  const source = await readPixels('night-muse.png');
  const person = await drawMask([personOutline], source, 5);
  const layer = Buffer.alloc(source.width * source.height * 4);
  const lastMonitorRow = (monitorBottom * source.width) / sceneWidth;

  for (let pixel = 0; pixel < person.length; pixel += 1) {
    const color = [...source.pixels.subarray(pixel * 3, pixel * 3 + 3)];
    const [red, , blue] = color;
    const isOverMonitor = Math.floor(pixel / source.width) < lastMonitorRow && blue > red + 10;
    const glow = isOverMonitor ? smoothStep(48, 175, blue) : 0;
    const cleanColor = color.map((channel, index) => {
      if (glow > 0.95) {
        return 10;
      }

      const withoutLight = (channel - glow * monitorLight[index]) / (1 - glow);

      return Math.max(0, Math.min(255, withoutLight)) * (glow > 0 ? 0.8 : 1);
    });

    layer.set([...cleanColor, Math.round(person[pixel] * (1 - glow))], pixel * 4);
  }

  await writeLayer('person', layer, source);
}

mkdirSync(outputFolder, { recursive: true });
await Promise.all([buildScene(), buildPerson()]);
