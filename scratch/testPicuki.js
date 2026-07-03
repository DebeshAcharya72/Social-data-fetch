import { chromium } from 'playwright';

(async () => {
  console.log('Testing Instagram metadata extraction...');
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-blink-features=AutomationControlled']
  });
  const context = await browser.newContext();
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  const page = await context.newPage();
  await page.setExtraHTTPHeaders({
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9'
  });

  try {
    await page.goto('https://www.instagram.com/daisy.dreamer.72/', { waitUntil: 'domcontentloaded', timeout: 25000 });
    await page.waitForTimeout(5000);
    
    const title = await page.title();
    console.log('Page Title:', title);
    
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content').catch(() => '');
    console.log('Meta Description:', metaDesc);
    
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content').catch(() => '');
    console.log('OG Image (Avatar):', ogImage);

    // Let's also check if there's script data or JSON
    const scriptText = await page.evaluate(() => {
      const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      return scripts.map(s => s.innerText);
    });
    console.log('LD+JSON Scripts count:', scriptText.length);
    if (scriptText.length > 0) {
      console.log('LD+JSON content:', scriptText[0]);
    }

  } catch (err) {
    console.error('Test failed:', err.message);
  } finally {
    await browser.close();
    console.log('Browser closed.');
  }
})();
