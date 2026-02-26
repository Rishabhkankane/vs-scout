# Scout — VC Intelligence

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup env
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 3. Run
npm run dev
```

Open http://localhost:3000

## Environment Variables

| Variable | Required | Where to get |
|---|---|---|
| ANTHROPIC_API_KEY | ✅ Yes | https://console.anthropic.com |
| FIRECRAWL_API_KEY | No | https://firecrawl.dev |

## Features
- Companies: Search + filter + sortable table + pagination
- Company Profile: Overview, signals, notes, save to list
- Live Enrichment: Real AI scraping via /api/enrich (keys server-side only)
- Lists: Create, manage, export CSV/JSON
- Saved Searches: Save and re-run filter combos
- Global Search: Cmd+K
