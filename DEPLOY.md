# Deploy Instructions

## Pre-deploy checklist

1. Replace `G-XXXXXXXXXX` in `index.html` with real GA4 Measurement ID
2. Replace `__SEARCH_CONSOLE_TOKEN__` in `index.html` with real Search Console verification token
3. Replace booking widget placeholder in `src/pages/Contact.tsx` with real Calendly/booking embed
4. Verify all image URLs return 200

## Deploy to Cloudflare Workers

```bash
cd "Demos/Home-Services/Shaila's Pet Grooming & Spa/Demo 1"
npm install
npm run build
npx wrangler deploy
```

## Custom domain

After deploy, add custom domain in Cloudflare dashboard:
Workers & Pages > shailas-pet-grooming-demo > Custom Domains > Add

## Post-deploy

- Submit sitemap to Google Search Console
- Verify GA4 real-time data
- Test contact form submission
- Test all page links
- Test mobile view at 375px
