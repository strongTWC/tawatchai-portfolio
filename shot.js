// usage: node shot.js <tag>
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright');
const tag = process.argv[2];
const slugs = { skincare: 'skincare-sales-development-initiative', pk: 'product-knowledge-development-programme', cd: 'customer-discovery-training-workshop' };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  for (const w of [390, 800, 1440]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    for (const [k, s] of Object.entries(slugs)) {
      await p.goto('http://localhost:3100/projects/' + s, { waitUntil: 'networkidle' });
      const el = p.locator('[data-testid=case-glance]');
      await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
      await el.screenshot({ path: `/tmp/shots/${k}-${tag}-${w}.png` });
      const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      const svgs = await p.locator('[data-testid=case-glance] svg').count();
      console.log(k, w, 'hOverflow=' + ov, 'svgs=' + svgs);
    }
    await p.close();
  }
  await b.close();
})();
