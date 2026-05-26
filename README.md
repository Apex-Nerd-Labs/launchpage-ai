# LaunchPage AI

**Turn your offer into a landing page — in 30 seconds.**

A solo-operated micro-SaaS that generates landing page copy using AI. Built to be run by one person.

## Stack
- **Frontend**: Vanilla HTML/CSS/JS (single page, no framework)
- **Backend**: Express.js API endpoint
- **AI**: OpenAI GPT-4o-mini
- **Hosting**: Vercel (free tier)
- **Payments**: Stripe (Gumroad as fallback)

## Quick Start (Local Dev)

```bash
cd business-1-person

# Copy and fill in your keys
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY

# Install deps
npm install

# Run locally
node api/generate.js
# Or: npx vercel dev
```

## File Structure
```
business-1-person/
├── index.html          # Main landing page + app UI
├── api/
│   └── generate.js     # Express API endpoint for copy generation
├── package.json
├── vercel.json
├── .env.example
├── payment.js          # Stripe payment infrastructure docs
├── BUSINESS_PLAN.md     # Full business plan
└── README.md           # This file
```

## Deployment (Vercel)

1. Push to a GitHub repo
2. Connect repo to Vercel
3. Add environment variable: `OPENAI_API_KEY`
4. Deploy

No database needed — the app is stateless.

## Payments Setup

1. Create Stripe account
2. Create product "Pro — $29/mo" (recurring)
3. Create product "HTML Template Pack — $49" (one-time)
4. Copy Price IDs into `.env`
5. Replace payment links in index.html pricing section

## Revenue Model
- **Free**: 1 generation per user (lead magnet)
- **Pro**: $29/month — unlimited generations, A/B variants, HTML export
- **HTML Pack**: $49 one-time upsell

## Marketing Plan

### Week 1: Content Launch
- Post on LinkedIn and X about "5 landing page copy mistakes that kill conversions"
- Include a link to LaunchPage AI with a free generation

### Week 2: Outreach
- DM solo operators who have a service but no live landing page
- Offer a free generation as a demo

### Week 3: SEO
- Write blog posts on keywords like:
  - "landing page for life coach"
  - "landing page for freelance developer"
  - "landing page for consultant"
- Target: 3 posts live by end of week 3

### Week 4: Analyze & Iterate
- Check which channels drove traffic (UTM params)
- Focus on what converted
- Adjust pricing or offer based on feedback

## Weekly Operating Rhythm
- **Mon**: Write 2 posts (LinkedIn + X)
- **Tue–Thu**: Engage with audience, reply, DM 5 prospects
- **Fri**: Content prep, review metrics
- **Sat**: Support, iterate on product
- **Sun**: Off

## Revenue Goal
$500/month by Month 3.

## Current Status
- [x] Business plan written
- [x] Product defined (landing page copy generator)
- [x] Frontend built
- [x] API endpoint built
- [ ] Deployment (needs Vercel + OpenAI key)
- [ ] Payment links created (needs Stripe account)
- [ ] Marketing channels active
- [ ] First dollar earned

## Contact
hello@launchpageai.com