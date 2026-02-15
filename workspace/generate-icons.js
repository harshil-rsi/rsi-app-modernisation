const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const path = require('path');

const { FaSearch, FaClipboardList, FaCogs, FaShieldAlt, FaProjectDiagram, FaFileAlt, FaDatabase, FaSitemap, FaChartBar, FaRobot, FaUserTie, FaDesktop, FaRoute, FaCode, FaCheckCircle, FaBrain, FaLayerGroup, FaChartLine, FaGlobeAmericas, FaTrophy, FaRocket, FaArrowRight, FaUsers, FaChartPie, FaLock, FaCloudUploadAlt, FaTools, FaLightbulb, FaExchangeAlt, FaNetworkWired, FaMicrochip, FaStream, FaHandshake, FaAward } = require('react-icons/fa');

const iconDir = path.join(__dirname, 'icons');

async function rasterizeIcon(IconComponent, color, size, filename) {
  const svgString = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color: `#${color}`, size: String(size) })
  );
  await sharp(Buffer.from(svgString)).png().toFile(path.join(iconDir, filename));
}

async function createGradientBg(filename, color1, color2, w = 1440, h = 810) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color1}"/>
      <stop offset="100%" style="stop-color:${color2}"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(iconDir, filename));
}

async function createCircleBg(filename, bgColor, circleColor, cx, cy, r, w = 1440, h = 810) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bgColor}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${circleColor}" opacity="0.08"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(iconDir, filename));
}

async function createArrow(filename, color, w = 60, h = 40) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 60 40">
    <polygon points="0,12 40,12 40,0 60,20 40,40 40,28 0,28" fill="${color}"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(iconDir, filename));
}

async function createHexagon(filename, fillColor, size = 200) {
  const cx = size / 2, cy = size / 2, r = size * 0.45;
  let points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <polygon points="${points.join(' ')}" fill="${fillColor}" stroke="${fillColor}" stroke-width="2"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(iconDir, filename));
}

async function main() {
  // Backgrounds
  await createGradientBg('bg-dark.png', '#0A1628', '#0F2035');
  await createGradientBg('bg-title.png', '#060E1A', '#0A1628');
  await createGradientBg('bg-accent.png', '#0A1628', '#0D1F33');
  await createGradientBg('bg-closing.png', '#071119', '#0A1628');

  // Subtle circle decorations
  await createCircleBg('bg-circle1.png', '#0A1628', '#00D4AA', 1300, 650, 400);
  await createCircleBg('bg-circle2.png', '#0A1628', '#00B8D4', 200, 100, 300);

  // Arrows
  await createArrow('arrow-teal.png', '#00D4AA');
  await createArrow('arrow-cyan.png', '#00B8D4');

  // Hexagons for platform slide
  await createHexagon('hex-teal.png', '#00D4AA', 120);
  await createHexagon('hex-dark.png', '#162236', 120);

  const teal = '00D4AA';
  const cyan = '00B8D4';
  const white = 'FFFFFF';
  const lightGray = 'B0BEC5';
  const gold = 'FFD54F';
  const orange = 'FF7043';
  const purple = 'AB47BC';
  const green = '66BB6A';
  const blue = '42A5F5';
  const pink = 'EC407A';
  const sz = 200;

  // Phase icons (large)
  await rasterizeIcon(FaSearch, teal, 256, 'discover.png');
  await rasterizeIcon(FaClipboardList, cyan, 256, 'plan.png');
  await rasterizeIcon(FaCogs, gold, 256, 'transform.png');
  await rasterizeIcon(FaShieldAlt, green, 256, 'validate.png');

  // Discovery agent icons
  await rasterizeIcon(FaProjectDiagram, teal, sz, 'business-logic.png');
  await rasterizeIcon(FaFileAlt, cyan, sz, 'documentation.png');
  await rasterizeIcon(FaDatabase, gold, sz, 'data.png');
  await rasterizeIcon(FaSitemap, orange, sz, 'dependency.png');
  await rasterizeIcon(FaChartBar, purple, sz, 'complexity.png');

  // Agent model icons
  await rasterizeIcon(FaRobot, teal, 256, 'robot.png');
  await rasterizeIcon(FaUserTie, cyan, 256, 'expert.png');
  await rasterizeIcon(FaDesktop, gold, 256, 'platform.png');
  await rasterizeIcon(FaHandshake, teal, 200, 'handshake.png');

  // Planning icons
  await rasterizeIcon(FaRoute, teal, sz, 'route.png');
  await rasterizeIcon(FaLayerGroup, cyan, sz, 'waves.png');
  await rasterizeIcon(FaClipboardList, gold, sz, 'roadmap.png');

  // Transform icons
  await rasterizeIcon(FaCode, teal, sz, 'code.png');
  await rasterizeIcon(FaExchangeAlt, cyan, sz, 'exchange.png');
  await rasterizeIcon(FaCloudUploadAlt, gold, sz, 'cloud.png');

  // Validate icons
  await rasterizeIcon(FaCheckCircle, green, sz, 'check.png');
  await rasterizeIcon(FaChartLine, cyan, sz, 'quality.png');
  await rasterizeIcon(FaTools, orange, sz, 'test.png');

  // Platform spoke icons
  await rasterizeIcon(FaNetworkWired, teal, 160, 'orchestration.png');
  await rasterizeIcon(FaChartPie, cyan, 160, 'dashboard.png');
  await rasterizeIcon(FaStream, gold, 160, 'tracker.png');
  await rasterizeIcon(FaCheckCircle, green, 160, 'metrics.png');
  await rasterizeIcon(FaUsers, orange, 160, 'collab.png');
  await rasterizeIcon(FaChartLine, purple, 160, 'analytics.png');

  // Tech stack icons
  await rasterizeIcon(FaCode, teal, 160, 'ast.png');
  await rasterizeIcon(FaBrain, cyan, 160, 'genai.png');
  await rasterizeIcon(FaDatabase, gold, 160, 'rag.png');
  await rasterizeIcon(FaSearch, green, 160, 'static-analysis.png');
  await rasterizeIcon(FaMicrochip, orange, 160, 'nlp.png');
  await rasterizeIcon(FaStream, purple, 160, 'prompt-chain.png');

  // Results icons
  await rasterizeIcon(FaRocket, teal, 200, 'rocket.png');
  await rasterizeIcon(FaChartLine, teal, 200, 'growth.png');

  // Why R Systems icons
  await rasterizeIcon(FaTools, teal, 160, 'accelerator.png');
  await rasterizeIcon(FaLightbulb, cyan, 160, 'ai-first.png');
  await rasterizeIcon(FaTrophy, gold, 160, 'track-record.png');
  await rasterizeIcon(FaLayerGroup, green, 160, 'fullstack.png');
  await rasterizeIcon(FaGlobeAmericas, orange, 160, 'global.png');
  await rasterizeIcon(FaAward, purple, 160, 'recognition.png');

  // Journey icons
  await rasterizeIcon(FaSearch, teal, 160, 'phase1.png');
  await rasterizeIcon(FaRoute, cyan, 160, 'phase2.png');
  await rasterizeIcon(FaCogs, gold, 160, 'phase3.png');
  await rasterizeIcon(FaShieldAlt, green, 160, 'phase4.png');

  // Warning/stat icons
  await rasterizeIcon(FaChartBar, 'E53935', 160, 'stat-loss.png');
  await rasterizeIcon(FaCogs, 'FF7043', 160, 'stat-time.png');
  await rasterizeIcon(FaLock, 'FFA726', 160, 'stat-budget.png');

  // Flow diagram icons
  await rasterizeIcon(FaCode, lightGray, 120, 'legacy-code.png');
  await rasterizeIcon(FaCogs, teal, 120, 'ast-parser.png');
  await rasterizeIcon(FaBrain, cyan, 120, 'genai-analysis.png');

  console.log('All icons generated.');
}

main().catch(console.error);
