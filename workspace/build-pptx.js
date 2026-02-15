const pptxgen = require('pptxgenjs');
const html2pptx = require('/home/user/rsi-app-modernisation/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function build() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'R Systems';
  pptx.title = 'R Systems App Modernisation Framework';
  pptx.subject = 'Agentic AI-Powered Legacy Application Transformation';

  const slidesDir = path.join(__dirname, 'slides');
  const slideFiles = [];
  for (let i = 1; i <= 15; i++) {
    slideFiles.push(path.join(slidesDir, `slide${String(i).padStart(2, '0')}.html`));
  }

  for (let i = 0; i < slideFiles.length; i++) {
    console.log(`Processing slide ${i + 1}...`);
    try {
      await html2pptx(slideFiles[i], pptx);
    } catch (e) {
      console.error(`Error on slide ${i + 1}:`, e.message);
      throw e;
    }
  }

  const outPath = path.join(__dirname, '..', 'RSystems_App_Modernisation_Framework.pptx');
  await pptx.writeFile({ fileName: outPath });
  console.log(`Presentation saved to ${outPath}`);
}

build().catch(e => { console.error(e); process.exit(1); });
