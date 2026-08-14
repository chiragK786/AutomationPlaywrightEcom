const { chromium } = require('playwright');
const path = require('path');

async function main() {
  const htmlPath = path.resolve(__dirname, '../docs/Project_Documentation.html');
  const pdfPath = path.resolve(__dirname, '../docs/Project_Documentation.pdf');

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle' });
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
  });
  await browser.close();
  console.log(`Wrote ${pdfPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
