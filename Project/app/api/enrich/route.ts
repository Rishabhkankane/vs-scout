import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! })

async function fetchPage(url: string): Promise<string> {
  try {
    const res = await fetch(`https://r.jina.ai/${url}`, {
      headers: { 'User-Agent': 'VCScout/1.0', Accept: 'text/plain' },
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.text()).slice(0, 12000)
  } catch (e) {
    if (process.env.FIRECRAWL_API_KEY) {
      const fc = await fetch('https://api.firecrawl.dev/v0/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}` },
        body: JSON.stringify({ url, pageOptions: { onlyMainContent: true } }),
        signal: AbortSignal.timeout(20000),
      })
      if (fc.ok) { const d = await fc.json(); return (d.data?.content ?? '').slice(0, 12000) }
    }
    throw new Error('Could not fetch page content')
  }
}

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY)
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set on server. Add it to .env.local' }, { status: 500 })

  const { website, companyName } = await req.json()
  if (!website) return NextResponse.json({ error: 'website is required' }, { status: 400 })

  let parsedUrl: URL
  try { parsedUrl = new URL(website) } catch { return NextResponse.json({ error: 'Invalid URL' }, { status: 400 }) }
  if (['localhost','127.0.0.1'].includes(parsedUrl.hostname))
    return NextResponse.json({ error: 'Private URLs not allowed' }, { status: 400 })

  const fetchedAt = new Date().toISOString()
  let pageContent: string
  try { pageContent = await fetchPage(website) }
  catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Fetch failed' }, { status: 422 }) }

  const prompt = `You are a VC analyst. Extract structured data from this company's website.
Company: ${companyName ?? 'Unknown'} | Website: ${website}

Content:
---
${pageContent}
---

Respond ONLY with valid JSON (no markdown, no backticks):
{
  "summary": "2-sentence summary of what the company does and who it serves",
  "whatTheyDo": ["3-6 bullets about their core product value props"],
  "keywords": ["5-10 keywords about the company, product, and market"],
  "signals": [
    { "label": "Signal name", "description": "1-sentence explanation", "type": "positive|neutral|warning" }
  ]
}

For signals: check for active careers page, recent blog/changelog, developer docs, notable customers, pricing changes. Aim for 2-4 signals.`

  try {
    const msg = await anthropic.messages.create({
      model: 'claude-opus-4-6', max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })
    const raw = msg.content.filter(b=>b.type==='text').map(b=>(b as {type:'text';text:string}).text).join('').replace(/```json\n?/g,'').replace(/```\n?/g,'').trim()
    const extracted = JSON.parse(raw)
    return NextResponse.json({ ...extracted, sources: [{ url: website, fetchedAt }], enrichedAt: new Date().toISOString() })
  } catch (e) {
    console.error('LLM error:', e)
    return NextResponse.json({ error: 'AI extraction failed. The page may not have enough content.' }, { status: 422 })
  }
}
