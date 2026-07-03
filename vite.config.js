import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { scrapeInstagram } from './instagramScraper.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'instagram-scraper-api',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url.startsWith('/api/instagram/')) {
            const urlObj = new URL(req.url, 'http://localhost');
            const username = urlObj.pathname.split('/api/instagram/')[1];
            
            try {
              console.log(`[Crawler] Spawning Playwright to scrape Instagram profile: @${username}`);
              const data = await scrapeInstagram(username);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
            } catch (err) {
              console.error(`[Crawler] Playwright scraping failed for @${username}:`, err.message);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message }));
            }
          } else {
            next();
          }
        });
      }
    }
  ],
})
