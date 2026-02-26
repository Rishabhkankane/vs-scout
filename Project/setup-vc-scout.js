// vc-scout AUTO SETUP SCRIPT
// Run: node setup-vc-scout.js
// Yeh script saari files automatically banayegi

const fs = require('fs');
const path = require('path');

const BASE = process.cwd();

function write(filePath, content) {
  const full = path.join(BASE, filePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  console.log('  ✅ Created:', filePath);
}

console.log('\n🚀 VC Scout — Auto Setup\n');
console.log('📁 Creating files in:', BASE, '\n');

// ─── package.json ─────────────────────────────────────────────────────────
write('package.json', JSON.stringify({
  name: "vc-scout",
  version: "0.1.0",
  private: true,
  scripts: {
    dev: "next dev",
    build: "next build",
    start: "next start",
    lint: "next lint"
  },
  dependencies: {
    next: "14.2.0",
    react: "^18",
    "react-dom": "^18",
    "@anthropic-ai/sdk": "^0.24.0",
    clsx: "^2.1.1",
    "date-fns": "^3.6.0",
    "lucide-react": "^0.378.0",
    papaparse: "^5.4.1",
    "tailwind-merge": "^2.3.0"
  },
  devDependencies: {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "@types/papaparse": "^5.3.14",
    autoprefixer: "^10.0.1",
    postcss: "^8",
    tailwindcss: "^3.4.1",
    typescript: "^5"
  }
}, null, 2));

// ─── next.config.js ───────────────────────────────────────────────────────
write('next.config.js', `/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@anthropic-ai/sdk']
  }
}
module.exports = nextConfig
`);

// ─── tsconfig.json ────────────────────────────────────────────────────────
write('tsconfig.json', JSON.stringify({
  compilerOptions: {
    lib: ["dom", "dom.iterable", "esnext"],
    allowJs: true,
    skipLibCheck: true,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    module: "esnext",
    moduleResolution: "bundler",
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: "preserve",
    incremental: true,
    plugins: [{ name: "next" }],
    paths: { "@/*": ["./*"] }
  },
  include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  exclude: ["node_modules"]
}, null, 2));

// ─── tailwind.config.ts ───────────────────────────────────────────────────
write('tailwind.config.ts', `import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        brand: {
          50:'#f0f4ff',100:'#e0e9ff',200:'#c7d6fe',300:'#a4bafd',
          400:'#7b93fb',500:'#5b6df8',600:'#4550ed',700:'#3940d6',
          800:'#3035ac',900:'#2c3188',950:'#1a1d52'
        }
      },
      animation: { 'fade-in':'fadeIn 0.2s ease-out','slide-up':'slideUp 0.2s ease-out' },
      keyframes: {
        fadeIn:{'0%':{opacity:'0'},'100%':{opacity:'1'}},
        slideUp:{'0%':{opacity:'0',transform:'translateY(8px)'},'100%':{opacity:'1',transform:'translateY(0)'}}
      }
    }
  },
  plugins: []
}
export default config
`);

// ─── postcss.config.js ────────────────────────────────────────────────────
write('postcss.config.js', `module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }`);

// ─── .env.example ─────────────────────────────────────────────────────────
write('.env.example', `# Copy this file to .env.local and fill in your values

# REQUIRED — Get from https://console.anthropic.com
ANTHROPIC_API_KEY=sk-ant-APNI_KEY_YAHAN_PASTE_KARO

# OPTIONAL — Get from https://firecrawl.dev (JS-rendered pages ke liye)
# Agar nahi doge to Jina AI free fallback use hoga
FIRECRAWL_API_KEY=fc-OPTIONAL
`);

// ─── app/globals.css ──────────────────────────────────────────────────────
write('app/globals.css', `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { --sidebar-width: 220px; }
* { box-sizing: border-box; }
body { font-family: 'Inter', system-ui, sans-serif; background: #f8f9fc; color: #111827; -webkit-font-smoothing: antialiased; }
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: #9ca3af; }
:focus-visible { outline: 2px solid #5b6df8; outline-offset: 2px; }
.sortable-header { cursor: pointer; user-select: none; }
.sortable-header:hover { color: #111827; }
`);

// ─── app/layout.tsx ───────────────────────────────────────────────────────
write('app/layout.tsx', `import type { Metadata } from 'next'
import './globals.css'
import { Sidebar } from '@/components/sidebar'
import { GlobalSearch } from '@/components/global-search'

export const metadata: Metadata = {
  title: 'Scout — VC Intelligence',
  description: 'Precision AI scouting for venture capital firms',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Sidebar />
        <GlobalSearch />
        <main className="ml-[220px] min-h-screen">{children}</main>
      </body>
    </html>
  )
}
`);

// ─── app/page.tsx ─────────────────────────────────────────────────────────
write('app/page.tsx', `import { redirect } from 'next/navigation'
export default function Home() { redirect('/companies') }
`);

// ─── lib/types.ts ─────────────────────────────────────────────────────────
write('lib/types.ts', `export interface Company {
  id: string; name: string; website: string; description: string
  stage: 'Pre-Seed'|'Seed'|'Series A'|'Series B'|'Series C'|'Growth'
  sector: string; geography: string; founded: number; employees: string
  tags: string[]; enriched?: EnrichmentResult|null
}
export interface EnrichmentResult {
  summary: string; whatTheyDo: string[]; keywords: string[]
  signals: Signal[]; sources: SourceItem[]; enrichedAt: string
}
export interface Signal { label: string; description: string; type: 'positive'|'neutral'|'warning' }
export interface SourceItem { url: string; fetchedAt: string }
export interface List { id: string; name: string; description?: string; companyIds: string[]; createdAt: string; updatedAt: string }
export interface SavedSearch { id: string; name: string; query: string; filters: SearchFilters; createdAt: string; lastRunAt?: string }
export interface SearchFilters { stage?: string; sector?: string; geography?: string; employees?: string }
export interface TimelineSignal { id: string; date: string; type: 'funding'|'hiring'|'product'|'press'|'executive'; title: string; description: string }
`);

// ─── lib/mock-data.ts ─────────────────────────────────────────────────────
write('lib/mock-data.ts', `import { Company, TimelineSignal } from './types'

export const MOCK_COMPANIES: Company[] = [
  { id:'1', name:'Vercel', website:'https://vercel.com', description:'Frontend cloud platform for deploying and scaling web applications. Creators of Next.js.', stage:'Series C', sector:'Developer Tools', geography:'San Francisco, CA', founded:2015, employees:'501-1000', tags:['frontend','cloud','next.js','edge-computing'] },
  { id:'2', name:'Linear', website:'https://linear.app', description:'Issue tracking and project management tool built for high-performance software teams.', stage:'Series B', sector:'Productivity', geography:'San Francisco, CA', founded:2019, employees:'51-200', tags:['productivity','project-management','b2b','saas'] },
  { id:'3', name:'Retool', website:'https://retool.com', description:'Low-code platform for building internal tools and admin panels faster.', stage:'Series C', sector:'Developer Tools', geography:'San Francisco, CA', founded:2017, employees:'201-500', tags:['low-code','internal-tools','b2b','saas'] },
  { id:'4', name:'Descript', website:'https://descript.com', description:'AI-powered audio and video editing platform that works like a document.', stage:'Series C', sector:'AI / ML', geography:'San Francisco, CA', founded:2017, employees:'201-500', tags:['ai','video-editing','creator-tools'] },
  { id:'5', name:'Supabase', website:'https://supabase.com', description:'Open source Firebase alternative. Build in a weekend, scale to millions.', stage:'Series B', sector:'Developer Tools', geography:'San Francisco, CA', founded:2020, employees:'51-200', tags:['open-source','backend','postgres'] },
  { id:'6', name:'Clerk', website:'https://clerk.com', description:'Complete user management and authentication platform for modern web applications.', stage:'Series A', sector:'Security', geography:'New York, NY', founded:2020, employees:'51-200', tags:['auth','security','identity'] },
  { id:'7', name:'Resend', website:'https://resend.com', description:'Email API for developers. Send transactional emails with modern infrastructure.', stage:'Seed', sector:'Developer Tools', geography:'San Francisco, CA', founded:2022, employees:'11-50', tags:['email','api','infrastructure'] },
  { id:'8', name:'Posthog', website:'https://posthog.com', description:'Open source product analytics, session recording, feature flags and A/B testing.', stage:'Series B', sector:'Analytics', geography:'San Francisco, CA', founded:2020, employees:'51-200', tags:['analytics','open-source','saas'] },
  { id:'9', name:'Runway', website:'https://runwayml.com', description:'Next-generation AI creative tools for video generation and editing.', stage:'Series C', sector:'AI / ML', geography:'New York, NY', founded:2018, employees:'51-200', tags:['ai','video-generation','creative-tools'] },
  { id:'10', name:'Codeium', website:'https://codeium.com', description:'AI-powered code acceleration toolkit for developers with autocomplete and search.', stage:'Series B', sector:'AI / ML', geography:'Mountain View, CA', founded:2021, employees:'51-200', tags:['ai','code-completion','llm'] },
  { id:'11', name:'Mintlify', website:'https://mintlify.com', description:'Modern documentation platform that helps developers write and maintain beautiful docs.', stage:'Seed', sector:'Developer Tools', geography:'San Francisco, CA', founded:2021, employees:'11-50', tags:['documentation','developer-tools','devex'] },
  { id:'12', name:'Ashby', website:'https://ashbyhq.com', description:'All-in-one recruiting platform combining ATS, scheduling, and analytics.', stage:'Series B', sector:'HR Tech', geography:'San Francisco, CA', founded:2019, employees:'51-200', tags:['recruiting','ats','hr-tech'] },
  { id:'13', name:'Raycast', website:'https://raycast.com', description:'Blazingly fast, totally extendable launcher for macOS that replaces Spotlight.', stage:'Series A', sector:'Productivity', geography:'Berlin, Germany', founded:2020, employees:'11-50', tags:['productivity','macos','developer-tools'] },
  { id:'14', name:'Neon', website:'https://neon.tech', description:'Serverless Postgres with branching — developer-friendly database platform.', stage:'Series B', sector:'Developer Tools', geography:'Menlo Park, CA', founded:2021, employees:'51-200', tags:['database','postgres','serverless'] },
  { id:'15', name:'Mistral AI', website:'https://mistral.ai', description:'European AI lab building open and efficient language models for enterprise use.', stage:'Series A', sector:'AI / ML', geography:'Paris, France', founded:2023, employees:'51-200', tags:['llm','open-source','foundation-models'] },
  { id:'16', name:'Weaviate', website:'https://weaviate.io', description:'Open source vector database for building AI-powered search and retrieval applications.', stage:'Series B', sector:'AI / ML', geography:'Amsterdam, Netherlands', founded:2019, employees:'51-200', tags:['vector-database','ai','search'] },
  { id:'17', name:'Temporal', website:'https://temporal.io', description:'Open source workflow orchestration platform for distributed applications.', stage:'Series B', sector:'Developer Tools', geography:'San Francisco, CA', founded:2019, employees:'201-500', tags:['workflow','orchestration','distributed-systems'] },
  { id:'18', name:'Cal.com', website:'https://cal.com', description:'Open source scheduling infrastructure — the Calendly alternative for developers.', stage:'Series A', sector:'Productivity', geography:'San Francisco, CA', founded:2021, employees:'11-50', tags:['scheduling','open-source','calendar'] },
  { id:'19', name:'Modal', website:'https://modal.com', description:'Serverless cloud platform for running Python code — ML workloads and batch jobs.', stage:'Series A', sector:'Developer Tools', geography:'New York, NY', founded:2021, employees:'11-50', tags:['serverless','python','ml-infrastructure'] },
  { id:'20', name:'Langchain', website:'https://langchain.com', description:'Framework for developing applications powered by language models and LLM agents.', stage:'Series A', sector:'AI / ML', geography:'San Francisco, CA', founded:2022, employees:'51-200', tags:['llm','ai-framework','agents'] },
]

export const MOCK_SIGNALS: Record<string, TimelineSignal[]> = {
  '1': [
    { id:'s1', date:'2024-03-01', type:'funding', title:'Series D Announced', description:'$150M Series D led by Accel at $3.25B valuation.' },
    { id:'s2', date:'2024-01-15', type:'product', title:'Next.js 14 Released', description:'Major release with partial pre-rendering and improved caching.' },
    { id:'s3', date:'2023-11-20', type:'hiring', title:'Engineering Hiring Surge', description:'50+ open engineering roles posted across infra and product teams.' },
  ],
  '2': [
    { id:'s1', date:'2024-02-10', type:'product', title:'Linear AI Launch', description:'AI-powered issue writing and project summarization shipped.' },
    { id:'s2', date:'2023-08-15', type:'funding', title:'Series B Close', description:'$35M Series B raised to expand enterprise offerings.' },
  ],
}

export const SECTORS = ['AI / ML','Analytics','Data Infrastructure','Developer Tools','Fintech','HR Tech','Productivity','Security']
export const STAGES = ['Pre-Seed','Seed','Series A','Series B','Series C','Growth']
export const EMPLOYEE_RANGES = ['1-10','11-50','51-200','201-500','501-1000','1001+']
`);

// ─── lib/storage.ts ───────────────────────────────────────────────────────
write('lib/storage.ts', `import { List, SavedSearch, EnrichmentResult } from './types'

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback } catch { return fallback }
}
function safeSet(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(key, JSON.stringify(value)) } catch(e) { console.warn(e) }
}

const K = { LISTS:'vc_lists', SEARCHES:'vc_searches', ENRICHMENTS:'vc_enrichments', NOTES:'vc_notes' }

export function getLists(): List[] { return safeGet<List[]>(K.LISTS, []) }
export function saveList(list: List) {
  const lists = getLists(); const idx = lists.findIndex(l=>l.id===list.id)
  if(idx>=0) lists[idx]=list; else lists.push(list); safeSet(K.LISTS, lists)
}
export function deleteList(id: string) { safeSet(K.LISTS, getLists().filter(l=>l.id!==id)) }
export function createList(name: string, description?: string): List {
  const list: List = { id:\`list_\${Date.now()}\`, name, description, companyIds:[], createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() }
  saveList(list); return list
}
export function addCompanyToList(listId: string, companyId: string) {
  const lists = getLists(); const list = lists.find(l=>l.id===listId); if(!list) return
  if(!list.companyIds.includes(companyId)) { list.companyIds.push(companyId); list.updatedAt=new Date().toISOString() }
  safeSet(K.LISTS, lists)
}
export function removeCompanyFromList(listId: string, companyId: string) {
  const lists = getLists(); const list = lists.find(l=>l.id===listId); if(!list) return
  list.companyIds = list.companyIds.filter(id=>id!==companyId); list.updatedAt=new Date().toISOString(); safeSet(K.LISTS, lists)
}
export function getListsForCompany(companyId: string): string[] {
  return getLists().filter(l=>l.companyIds.includes(companyId)).map(l=>l.id)
}

export function getSavedSearches(): SavedSearch[] { return safeGet<SavedSearch[]>(K.SEARCHES, []) }
export function saveSearch(search: SavedSearch) {
  const searches = getSavedSearches(); const idx = searches.findIndex(s=>s.id===search.id)
  if(idx>=0) searches[idx]=search; else searches.push(search); safeSet(K.SEARCHES, searches)
}
export function deleteSavedSearch(id: string) { safeSet(K.SEARCHES, getSavedSearches().filter(s=>s.id!==id)) }
export function createSavedSearch(name: string, query: string, filters: Record<string,string>): SavedSearch {
  const s: SavedSearch = { id:\`search_\${Date.now()}\`, name, query, filters, createdAt:new Date().toISOString() }
  saveSearch(s); return s
}

export function getCachedEnrichment(companyId: string): EnrichmentResult|null {
  const cache = safeGet<Record<string,EnrichmentResult>>(K.ENRICHMENTS, {}); return cache[companyId] ?? null
}
export function cacheEnrichment(companyId: string, result: EnrichmentResult) {
  const cache = safeGet<Record<string,EnrichmentResult>>(K.ENRICHMENTS, {}); cache[companyId]=result; safeSet(K.ENRICHMENTS, cache)
}

export function getNote(companyId: string): string { return safeGet<Record<string,string>>(K.NOTES, {})[companyId] ?? '' }
export function saveNote(companyId: string, note: string) {
  const notes = safeGet<Record<string,string>>(K.NOTES, {}); notes[companyId]=note; safeSet(K.NOTES, notes)
}
`);

// ─── lib/utils.ts ─────────────────────────────────────────────────────────
write('lib/utils.ts', `import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
}
export function getStageColor(stage: string): string {
  const map: Record<string,string> = {
    'Pre-Seed':'bg-gray-100 text-gray-700','Seed':'bg-green-50 text-green-700 ring-1 ring-green-200',
    'Series A':'bg-blue-50 text-blue-700 ring-1 ring-blue-200','Series B':'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
    'Series C':'bg-orange-50 text-orange-700 ring-1 ring-orange-200','Growth':'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  }
  return map[stage] ?? 'bg-gray-100 text-gray-600'
}
export function getSignalTypeColor(type: string): string {
  const map: Record<string,string> = {
    funding:'text-green-600 bg-green-50',hiring:'text-blue-600 bg-blue-50',
    product:'text-violet-600 bg-violet-50',press:'text-orange-600 bg-orange-50',executive:'text-rose-600 bg-rose-50',
  }
  return map[type] ?? 'text-gray-600 bg-gray-50'
}
export function downloadCSV(rows: Record<string,unknown>[], filename: string) {
  if(rows.length===0) return
  const headers = Object.keys(rows[0])
  const csv = [headers.join(','),...rows.map(row=>headers.map(h=>{const val=row[h];const str=Array.isArray(val)?val.join(';'):String(val??'');return \`"\${str.replace(/"/g,'""')}"\`;}).join(','))].join('\\n')
  const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv);a.download=filename;a.click()
}
export function downloadJSON(data: unknown, filename: string) {
  const a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(data,null,2));a.download=filename;a.click()
}
`);

// ─── components/sidebar.tsx ───────────────────────────────────────────────
write('components/sidebar.tsx', `'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Building2, Bookmark, List, TrendingUp, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href:'/companies', label:'Companies', icon:Building2 },
  { href:'/lists', label:'Lists', icon:List },
  { href:'/saved', label:'Saved Searches', icon:Bookmark },
]

export function Sidebar() {
  const path = usePathname()
  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] bg-white border-r border-gray-100 flex flex-col z-30">
      <div className="px-5 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Scout</div>
            <div className="text-xs text-gray-400 mt-0.5">VC Intelligence</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <div className="px-2 pb-2"><span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Workspace</span></div>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = path === href || path.startsWith(href+'/')
          return (
            <Link key={href} href={href} className={cn('flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all', active?'bg-brand-50 text-brand-700':'text-gray-600 hover:bg-gray-50 hover:text-gray-900')}>
              <Icon className={cn('w-4 h-4 flex-shrink-0', active?'text-brand-600':'text-gray-400')} />
              {label}
              {active && <ChevronRight className="w-3 h-3 ml-auto text-brand-400" />}
            </Link>
          )
        })}
      </nav>
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
            <span className="text-xs text-white font-semibold">VC</span>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-800">Your Fund</div>
            <div className="text-xs text-gray-400">Thesis-first scouting</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
`);

// ─── components/global-search.tsx ────────────────────────────────────────
write('components/global-search.tsx', `'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, Building2 } from 'lucide-react'
import { MOCK_COMPANIES } from '@/lib/mock-data'

export function GlobalSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()

  const results = query.trim().length > 0
    ? MOCK_COMPANIES.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.sector.toLowerCase().includes(query.toLowerCase())).slice(0,6)
    : []

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if((e.metaKey||e.ctrlKey)&&e.key==='k'){ e.preventDefault(); setOpen(o=>!o) }
    if(e.key==='Escape') setOpen(false)
  },[])

  useEffect(() => { window.addEventListener('keydown',handleKeyDown); return ()=>window.removeEventListener('keydown',handleKeyDown) },[handleKeyDown])

  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={()=>setOpen(false)} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100">
          <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search companies..." className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent" />
          <kbd className="text-[10px] text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">ESC</kbd>
        </div>
        {results.length > 0 && <div className="py-2">
          {results.map(c=>(
            <button key={c.id} onClick={()=>{ router.push(\`/companies/\${c.id}\`); setOpen(false); setQuery('') }} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left">
              <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-4 h-4 text-brand-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{c.name}</div>
                <div className="text-xs text-gray-400">{c.sector} · {c.stage}</div>
              </div>
            </button>
          ))}
        </div>}
        {!query && <div className="py-8 text-center text-sm text-gray-400">Type to search · <kbd className="border border-gray-200 rounded px-1.5 py-0.5 text-xs">⌘K</kbd> to toggle</div>}
      </div>
    </div>
  )
}
`);

// ─── app/companies/page.tsx ───────────────────────────────────────────────
write('app/companies/page.tsx', `'use client'
import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, SlidersHorizontal, ArrowUp, ArrowDown, ArrowUpDown, ChevronLeft, ChevronRight, X, Bookmark, Check, ExternalLink } from 'lucide-react'
import { MOCK_COMPANIES, SECTORS, STAGES } from '@/lib/mock-data'
import { Company } from '@/lib/types'
import { cn, getStageColor } from '@/lib/utils'
import { createSavedSearch } from '@/lib/storage'

type SortKey = 'name'|'stage'|'sector'|'founded'|'employees'
const STAGE_ORDER: Record<string,number> = {'Pre-Seed':0,'Seed':1,'Series A':2,'Series B':3,'Series C':4,'Growth':5}
const PAGE_SIZE = 10

export default function CompaniesPage() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState('')
  const [sector, setSector] = useState('')
  const [sort, setSort] = useState<{key:SortKey;dir:'asc'|'desc'}>({key:'name',dir:'asc'})
  const [page, setPage] = useState(1)
  const [saveOpen, setSaveOpen] = useState(false)
  const [saveName, setSaveName] = useState('')
  const [savedMsg, setSavedMsg] = useState(false)

  const filtered = useMemo(()=>MOCK_COMPANIES.filter(c=>{
    const q=query.toLowerCase()
    return (!q||c.name.toLowerCase().includes(q)||c.description.toLowerCase().includes(q)||c.tags.some(t=>t.includes(q)))
      && (!stage||c.stage===stage) && (!sector||c.sector===sector)
  }),[query,stage,sector])

  const sorted = useMemo(()=>[...filtered].sort((a,b)=>{
    let cm=0
    if(sort.key==='name') cm=a.name.localeCompare(b.name)
    else if(sort.key==='sector') cm=a.sector.localeCompare(b.sector)
    else if(sort.key==='founded') cm=a.founded-b.founded
    else if(sort.key==='stage') cm=(STAGE_ORDER[a.stage]??0)-(STAGE_ORDER[b.stage]??0)
    return sort.dir==='asc'?cm:-cm
  }),[filtered,sort])

  const totalPages = Math.max(1,Math.ceil(sorted.length/PAGE_SIZE))
  const paginated = sorted.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE)

  function toggleSort(key:SortKey){setSort(s=>s.key===key?{key,dir:s.dir==='asc'?'desc':'asc'}:{key,dir:'asc'});setPage(1)}
  function SortIcon({k}:{k:SortKey}){
    if(sort.key!==k) return <ArrowUpDown className="w-3.5 h-3.5 ml-1 text-gray-300"/>
    return sort.dir==='asc'?<ArrowUp className="w-3.5 h-3.5 ml-1 text-brand-500"/>:<ArrowDown className="w-3.5 h-3.5 ml-1 text-brand-500"/>
  }

  function handleSave(){
    if(!saveName.trim()) return
    createSavedSearch(saveName.trim(),query,{stage,sector})
    setSaveOpen(false);setSaveName('');setSavedMsg(true);setTimeout(()=>setSavedMsg(false),2000)
  }

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b border-gray-100 px-8 py-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Companies</h1>
            <p className="text-sm text-gray-500 mt-0.5">{filtered.length} companies</p>
          </div>
          <div className="flex items-center gap-2">
            {savedMsg&&<span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2.5 py-1 rounded-full"><Check className="w-3 h-3"/>Saved</span>}
            <button onClick={()=>setSaveOpen(true)} className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
              <Bookmark className="w-3.5 h-3.5"/> Save search
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Search by name, tag, or description..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400"/>
          </div>
          <select value={stage} onChange={e=>{setStage(e.target.value);setPage(1)}} className={cn("text-sm border rounded-lg px-3 py-2 focus:outline-none bg-white",stage?"border-brand-300 text-brand-700 bg-brand-50":"border-gray-200 text-gray-600")}>
            <option value="">All Stages</option>{STAGES.map(s=><option key={s}>{s}</option>)}
          </select>
          <select value={sector} onChange={e=>{setSector(e.target.value);setPage(1)}} className={cn("text-sm border rounded-lg px-3 py-2 focus:outline-none bg-white",sector?"border-brand-300 text-brand-700 bg-brand-50":"border-gray-200 text-gray-600")}>
            <option value="">All Sectors</option>{SECTORS.map(s=><option key={s}>{s}</option>)}
          </select>
          {(query||stage||sector)&&<button onClick={()=>{setQuery('');setStage('');setSector('');setPage(1)}} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"><X className="w-3.5 h-3.5"/>Clear</button>}
        </div>
      </div>

      <div className="px-8 py-6">
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {([{key:'name',label:'Company'},{key:'stage',label:'Stage'},{key:'sector',label:'Sector'},{key:'founded',label:'Founded'},{key:'employees',label:'Employees'}] as {key:SortKey;label:string}[]).map(col=>(
                  <th key={col.key} onClick={()=>toggleSort(col.key)} className={cn("text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer hover:text-gray-700",sort.key===col.key&&"text-brand-600")}>
                    <span className="flex items-center">{col.label}<SortIcon k={col.key}/></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(c=>(
                <tr key={c.id} onClick={()=>router.push(\`/companies/\${c.id}\`)} className="group cursor-pointer hover:bg-gray-50">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold text-brand-700">{c.name[0]}</span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 group-hover:text-brand-700">{c.name}</div>
                        <div className="text-xs text-gray-400 max-w-xs truncate">{c.description.slice(0,55)}…</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5"><span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium',getStageColor(c.stage))}>{c.stage}</span></td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{c.sector}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{c.founded}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{c.employees}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {paginated.length===0&&<div className="py-16 text-center text-sm text-gray-400">No companies found. Try adjusting your filters.</div>}
        </div>
        {totalPages>1&&(
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE,sorted.length)} of {sorted.length}</p>
            <div className="flex items-center gap-1">
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"><ChevronLeft className="w-4 h-4"/></button>
              {Array.from({length:Math.min(5,totalPages)},(_,i)=>i+1).map(p=>(
                <button key={p} onClick={()=>setPage(p)} className={cn('w-8 h-8 text-sm rounded-lg font-medium',p===page?'bg-brand-600 text-white':'text-gray-600 hover:bg-gray-100')}>{p}</button>
              ))}
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"><ChevronRight className="w-4 h-4"/></button>
            </div>
          </div>
        )}
      </div>

      {saveOpen&&(
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setSaveOpen(false)}/>
          <div className="relative bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-base font-semibold text-gray-900 mb-1">Save this search</h3>
            <p className="text-sm text-gray-500 mb-4">Name it to find and re-run later.</p>
            <input autoFocus value={saveName} onChange={e=>setSaveName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleSave()} placeholder="e.g. Dev tools Seed stage" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400 mb-4"/>
            <div className="flex gap-2 justify-end">
              <button onClick={()=>setSaveOpen(false)} className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg">Cancel</button>
              <button onClick={handleSave} disabled={!saveName.trim()} className="px-4 py-2 text-sm bg-brand-600 text-white rounded-lg disabled:opacity-40">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
`);

// ─── app/companies/[id]/page.tsx ──────────────────────────────────────────
write('app/companies/[id]/page.tsx', `'use client'
import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Globe, MapPin, Calendar, Users, Zap, RefreshCw, BookmarkPlus, StickyNote, Activity, Building2, Link2, Clock, CheckCircle, AlertCircle, Check, ChevronDown, Plus, X } from 'lucide-react'
import { MOCK_COMPANIES, MOCK_SIGNALS } from '@/lib/mock-data'
import { EnrichmentResult, List } from '@/lib/types'
import { cn, getStageColor, getSignalTypeColor, formatDate } from '@/lib/utils'
import { getCachedEnrichment, cacheEnrichment, getNote, saveNote, getLists, createList, addCompanyToList, removeCompanyFromList, getListsForCompany } from '@/lib/storage'

type Tab = 'overview'|'signals'|'notes'|'enrichment'

export default function CompanyProfile() {
  const { id } = useParams()
  const router = useRouter()
  const company = MOCK_COMPANIES.find(c=>c.id===id)
  const [tab, setTab] = useState<Tab>('overview')
  const [enrichment, setEnrichment] = useState<EnrichmentResult|null>(null)
  const [enriching, setEnriching] = useState(false)
  const [enrichError, setEnrichError] = useState<string|null>(null)
  const [note, setNote] = useState('')
  const [noteSaved, setNoteSaved] = useState(false)
  const [lists, setLists] = useState<List[]>([])
  const [savedListIds, setSavedListIds] = useState<string[]>([])
  const [listDrop, setListDrop] = useState(false)
  const [newListName, setNewListName] = useState('')
  const [addedMsg, setAddedMsg] = useState(false)

  useEffect(()=>{
    if(!id) return
    const cached = getCachedEnrichment(id as string)
    if(cached) setEnrichment(cached)
    setNote(getNote(id as string))
    setLists(getLists())
    setSavedListIds(getListsForCompany(id as string))
  },[id])

  const runEnrich = useCallback(async()=>{
    if(!company) return
    setEnriching(true); setEnrichError(null); setTab('enrichment')
    try {
      const res = await fetch('/api/enrich',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({website:company.website,companyName:company.name})})
      if(!res.ok){ const err=await res.json(); throw new Error(err.error??'Failed') }
      const data:EnrichmentResult = await res.json()
      setEnrichment(data); cacheEnrichment(id as string, data)
    } catch(err:unknown){ setEnrichError(err instanceof Error?err.message:'Unknown error') }
    finally{ setEnriching(false) }
  },[company,id])

  function handleSaveNote(){ saveNote(id as string,note); setNoteSaved(true); setTimeout(()=>setNoteSaved(false),2000) }

  function toggleList(listId:string){
    const inList=savedListIds.includes(listId)
    if(inList){ removeCompanyFromList(listId,id as string); setSavedListIds(ids=>ids.filter(i=>i!==listId)) }
    else{ addCompanyToList(listId,id as string); setSavedListIds(ids=>[...ids,listId]); setAddedMsg(true); setTimeout(()=>setAddedMsg(false),2000) }
    setLists(getLists())
  }

  function createAndAdd(){
    if(!newListName.trim()) return
    const list=createList(newListName.trim())
    addCompanyToList(list.id,id as string); setLists(getLists()); setSavedListIds(ids=>[...ids,list.id])
    setNewListName(''); setListDrop(false); setAddedMsg(true); setTimeout(()=>setAddedMsg(false),2000)
  }

  if(!company) return <div className="flex items-center justify-center h-screen text-gray-400">Company not found</div>

  const signals = MOCK_SIGNALS[id as string] ?? []
  const TABS = [
    {key:'overview' as Tab,label:'Overview',icon:Building2},
    {key:'signals' as Tab,label:\`Signals (\${signals.length})\`,icon:Activity},
    {key:'notes' as Tab,label:'Notes',icon:StickyNote},
    {key:'enrichment' as Tab,label:'Enrichment',icon:Zap},
  ]

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        <button onClick={()=>router.back()} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900">
          <ArrowLeft className="w-4 h-4"/> Companies
        </button>
        <div className="flex items-center gap-2">
          {addedMsg&&<span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2.5 py-1 rounded-full"><Check className="w-3 h-3"/>Saved</span>}
          <div className="relative">
            <button onClick={()=>setListDrop(o=>!o)} className="flex items-center gap-1.5 text-sm text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
              <BookmarkPlus className="w-4 h-4"/> Save to list
              {savedListIds.length>0&&<span className="w-5 h-5 flex items-center justify-center text-xs bg-brand-600 text-white rounded-full">{savedListIds.length}</span>}
              <ChevronDown className="w-3.5 h-3.5 text-gray-400"/>
            </button>
            {listDrop&&(
              <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-gray-100 rounded-xl shadow-xl z-20">
                <div className="p-2">
                  {lists.length===0&&<p className="text-xs text-gray-400 px-2 py-2">No lists yet. Create one below.</p>}
                  {lists.map(list=>(
                    <button key={list.id} onClick={()=>toggleList(list.id)} className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 text-sm">
                      <span className="text-gray-700">{list.name}</span>
                      {savedListIds.includes(list.id)&&<Check className="w-4 h-4 text-brand-600"/>}
                    </button>
                  ))}
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <div className="flex gap-2 px-2">
                      <input value={newListName} onChange={e=>setNewListName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&createAndAdd()} placeholder="New list..." className="flex-1 text-xs px-2 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400"/>
                      <button onClick={createAndAdd} disabled={!newListName.trim()} className="px-2.5 py-1.5 bg-brand-600 text-white text-xs rounded-lg disabled:opacity-40"><Plus className="w-3.5 h-3.5"/></button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <button onClick={runEnrich} disabled={enriching} className="flex items-center gap-1.5 text-sm bg-brand-600 text-white px-3 py-1.5 rounded-lg hover:bg-brand-700 disabled:opacity-60">
            {enriching?<><RefreshCw className="w-4 h-4 animate-spin"/>Enriching...</>:<><Zap className="w-4 h-4"/>{enrichment?'Re-enrich':'Enrich'}</>}
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-brand-100 border border-brand-200 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-brand-700">{company.name[0]}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{company.name}</h1>
                <p className="text-sm text-gray-500 mt-1 max-w-2xl">{company.description}</p>
              </div>
              <span className={cn('px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0',getStageColor(company.stage))}>{company.stage}</span>
            </div>
            <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5"/><a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 hover:underline">{company.website.replace('https://','')}</a></span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5"/>{company.geography}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5"/>Founded {company.founded}</span>
              <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5"/>{company.employees}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {company.tags.map(t=><span key={t} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">{t}</span>)}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-6 border-b border-transparent">
          {TABS.map(t=>(
            <button key={t.key} onClick={()=>setTab(t.key)} className={cn('flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-t-lg border-b-2 -mb-px transition-colors',tab===t.key?'text-brand-700 border-brand-600 bg-brand-50/50':'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50')}>
              <t.icon className="w-3.5 h-3.5"/>{t.label}
              {t.key==='enrichment'&&enrichment&&<span className="w-2 h-2 bg-green-500 rounded-full"/>}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-6 max-w-4xl">
        {tab==='overview'&&(
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {[{label:'Stage',val:company.stage},{label:'Sector',val:company.sector},{label:'Team Size',val:company.employees},{label:'Founded',val:String(company.founded)},{label:'HQ',val:company.geography},{label:'Website',val:company.website.replace('https://',''),href:company.website}].map(s=>(
                <div key={s.label} className="bg-white rounded-xl border border-gray-100 px-4 py-4">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{s.label}</p>
                  {s.href?<a href={s.href} target="_blank" className="text-sm font-semibold text-brand-600 hover:underline">{s.val}</a>:<p className="text-sm font-semibold text-gray-900">{s.val}</p>}
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{company.description}</p>
            </div>
          </div>
        )}

        {tab==='signals'&&(
          <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
            {signals.length===0?<div className="py-16 text-center text-sm text-gray-400">No signals. Run enrichment to detect live signals.</div>
            :signals.map((s,i)=>(
              <div key={i} className="flex gap-4 p-5">
                <div className={cn('mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold uppercase flex-shrink-0',getSignalTypeColor(s.type))}>{s.type.slice(0,2)}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{s.title}</p>
                  <p className="text-sm text-gray-500 mt-1">{s.description}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{formatDate(s.date)}</span>
              </div>
            ))}
          </div>
        )}

        {tab==='notes'&&(
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Private Notes</h3>
              <div className="flex items-center gap-2">
                {noteSaved&&<span className="flex items-center gap-1 text-xs text-green-600"><Check className="w-3 h-3"/>Saved</span>}
                <button onClick={handleSaveNote} className="text-sm text-brand-600 hover:text-brand-700 font-medium">Save</button>
              </div>
            </div>
            <textarea value={note} onChange={e=>setNote(e.target.value)} onKeyDown={e=>(e.metaKey||e.ctrlKey)&&e.key==='s'&&(e.preventDefault(),handleSaveNote())} placeholder="Add notes... (Cmd+S to save)" className="w-full h-48 text-sm text-gray-700 placeholder:text-gray-300 resize-none focus:outline-none leading-relaxed"/>
          </div>
        )}

        {tab==='enrichment'&&(
          <div>
            {enriching&&<div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
              <div className="w-12 h-12 rounded-full border-4 border-brand-100 border-t-brand-600 animate-spin mx-auto mb-4"/>
              <p className="text-sm font-medium text-gray-700">Enriching {company.name}...</p>
              <p className="text-xs text-gray-400 mt-1">Fetching public web content and extracting insights</p>
            </div>}
            {!enriching&&enrichError&&<div className="bg-red-50 border border-red-200 rounded-xl p-5 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0"/>
              <div><p className="text-sm font-medium text-red-800">Enrichment failed</p><p className="text-sm text-red-600 mt-0.5">{enrichError}</p><button onClick={runEnrich} className="mt-2 text-sm text-red-700 font-medium hover:underline">Try again</button></div>
            </div>}
            {!enriching&&!enrichError&&!enrichment&&<div className="bg-white rounded-xl border border-gray-100 py-16 text-center">
              <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mx-auto mb-4"><Zap className="w-6 h-6 text-brand-600"/></div>
              <p className="text-sm font-semibold text-gray-700">No enrichment yet</p>
              <p className="text-xs text-gray-400 mt-1 mb-4">Click Enrich to pull live data from {company.website.replace('https://','')}</p>
              <button onClick={runEnrich} className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm rounded-lg hover:bg-brand-700"><Zap className="w-4 h-4"/>Run enrichment</button>
            </div>}
            {!enriching&&enrichment&&<div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2"><CheckCircle className="w-3.5 h-3.5"/>Enriched {formatDate(enrichment.enrichedAt)} · Results cached locally</div>
              <div className="bg-white rounded-xl border border-gray-100 p-5"><h3 className="text-sm font-semibold text-gray-900 mb-2">Summary</h3><p className="text-sm text-gray-600 leading-relaxed">{enrichment.summary}</p></div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">What they do</h3>
                <ul className="space-y-2">{enrichment.whatTheyDo.map((item,i)=><li key={i} className="flex items-start gap-2 text-sm text-gray-600"><span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-1.5 flex-shrink-0"/>{item}</li>)}</ul>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Keywords</h3>
                <div className="flex flex-wrap gap-2">{enrichment.keywords.map((kw,i)=><span key={i} className="px-2.5 py-1 bg-brand-50 text-brand-700 text-xs font-medium rounded-full border border-brand-100">{kw}</span>)}</div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Detected Signals</h3>
                <div className="space-y-2">{enrichment.signals.map((s,i)=>(
                  <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-lg text-sm',s.type==='positive'?'bg-green-50':s.type==='warning'?'bg-yellow-50':'bg-gray-50')}>
                    <CheckCircle className={cn('w-4 h-4 mt-0.5 flex-shrink-0',s.type==='positive'?'text-green-600':s.type==='warning'?'text-yellow-600':'text-gray-400')}/>
                    <div><p className={cn('font-medium',s.type==='positive'?'text-green-800':s.type==='warning'?'text-yellow-800':'text-gray-700')}>{s.label}</p><p className="text-xs mt-0.5 text-gray-500">{s.description}</p></div>
                  </div>
                ))}</div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Sources</h3>
                {enrichment.sources.map((src,i)=>(
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-2 text-xs"><Link2 className="w-3.5 h-3.5 text-gray-400"/><a href={src.url} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">{src.url}</a></div>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3"/>{formatDate(src.fetchedAt)}</span>
                  </div>
                ))}
              </div>
            </div>}
          </div>
        )}
      </div>
    </div>
  )
}
`);

// ─── app/lists/page.tsx ───────────────────────────────────────────────────
write('app/lists/page.tsx', `'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Trash2, Download, Building2, X, List as ListIcon, Check } from 'lucide-react'
import { List } from '@/lib/types'
import { MOCK_COMPANIES } from '@/lib/mock-data'
import { getLists, createList, deleteList, removeCompanyFromList } from '@/lib/storage'
import { cn, getStageColor, formatDate, downloadCSV, downloadJSON } from '@/lib/utils'

export default function ListsPage() {
  const router = useRouter()
  const [lists, setLists] = useState<List[]>([])
  const [active, setActive] = useState<List|null>(null)
  const [newOpen, setNewOpen] = useState(false)
  const [newName, setNewName] = useState('')

  useEffect(()=>{ const l=getLists(); setLists(l); if(l.length>0) setActive(l[0]) },[])

  function refresh(){ const l=getLists(); setLists(l); if(active) setActive(l.find(x=>x.id===active.id)||null) }
  function create(){ if(!newName.trim()) return; const l=createList(newName.trim()); setNewName(''); setNewOpen(false); refresh(); setActive(l) }
  function del(id:string){ if(!confirm('Delete?')) return; deleteList(id); if(active?.id===id) setActive(null); refresh() }
  function removeCompany(cid:string){ if(!active) return; removeCompanyFromList(active.id,cid); refresh() }
  function exportCSV(){ if(!active) return; const cs=MOCK_COMPANIES.filter(c=>active.companyIds.includes(c.id)); downloadCSV(cs.map(c=>({name:c.name,website:c.website,stage:c.stage,sector:c.sector,geography:c.geography,founded:c.founded,employees:c.employees,tags:c.tags})),\`\${active.name}.csv\`) }
  function exportJSON(){ if(!active) return; downloadJSON(MOCK_COMPANIES.filter(c=>active.companyIds.includes(c.id)),\`\${active.name}.json\`) }

  const cos = active?MOCK_COMPANIES.filter(c=>active.companyIds.includes(c.id)):[]

  return (
    <div style={{display:'flex',height:'100vh'}}>
      <div style={{width:260,background:'white',borderRight:'1px solid #f0f0f0',display:'flex',flexDirection:'column'}}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div><p className="text-sm font-semibold text-gray-900">Lists</p><p className="text-xs text-gray-400">{lists.length} lists</p></div>
          <button onClick={()=>setNewOpen(true)} className="w-8 h-8 flex items-center justify-center bg-brand-600 text-white rounded-lg hover:bg-brand-700"><Plus className="w-4 h-4"/></button>
        </div>
        <div className="flex-1 overflow-y-auto py-2 px-2">
          {lists.length===0&&<div className="p-6 text-center text-xs text-gray-400">No lists yet</div>}
          {lists.map(l=>(
            <div key={l.id} onClick={()=>setActive(l)} className={cn('group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors mb-1',active?.id===l.id?'bg-brand-50':'hover:bg-gray-50')}>
              <div className="min-w-0 flex-1">
                <p className={cn('text-sm font-medium truncate',active?.id===l.id?'text-brand-700':'text-gray-700')}>{l.name}</p>
                <p className="text-xs text-gray-400">{l.companyIds.length} companies</p>
              </div>
              <button onClick={e=>{e.stopPropagation();del(l.id)}} className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 rounded"><Trash2 className="w-3 h-3"/></button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        {!active?<div className="flex-1 flex items-center justify-center"><div className="text-center"><ListIcon className="w-12 h-12 text-gray-200 mx-auto mb-4"/><p className="text-sm text-gray-500">Select or create a list</p><button onClick={()=>setNewOpen(true)} className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm rounded-lg"><Plus className="w-4 h-4"/>New list</button></div></div>
        :<>
          <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-900">{active.name}</h2>
              <p className="text-xs text-gray-400 mt-0.5">{cos.length} companies · Updated {formatDate(active.updatedAt)}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={exportCSV} disabled={!cos.length} className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 disabled:opacity-40"><Download className="w-3.5 h-3.5"/>CSV</button>
              <button onClick={exportJSON} disabled={!cos.length} className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 disabled:opacity-40"><Download className="w-3.5 h-3.5"/>JSON</button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {cos.length===0?<div className="bg-white rounded-xl border border-gray-100 py-16 text-center"><Building2 className="w-10 h-10 text-gray-200 mx-auto mb-3"/><p className="text-sm text-gray-500">No companies yet</p><button onClick={()=>router.push('/companies')} className="mt-3 text-sm text-brand-600 hover:underline">Browse companies</button></div>
            :<div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
              {cos.map(c=>(
                <div key={c.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 group">
                  <div className="flex-1 flex items-center gap-3 cursor-pointer" onClick={()=>router.push(\`/companies/\${c.id}\`)}>
                    <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-brand-700">{c.name[0]}</span></div>
                    <div><p className="text-sm font-medium text-gray-900 group-hover:text-brand-700">{c.name}</p><p className="text-xs text-gray-400">{c.sector} · {c.geography}</p></div>
                  </div>
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium',getStageColor(c.stage))}>{c.stage}</span>
                  <button onClick={()=>removeCompany(c.id)} className="p-1.5 text-gray-300 hover:text-red-500 rounded-lg"><X className="w-4 h-4"/></button>
                </div>
              ))}
            </div>}
          </div>
        </>}
      </div>
      {newOpen&&<div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/40" onClick={()=>setNewOpen(false)}/><div className="relative bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl"><h3 className="text-base font-semibold text-gray-900 mb-4">Create a list</h3><input autoFocus value={newName} onChange={e=>setNewName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&create()} placeholder="List name" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400 mb-4"/><div className="flex gap-2 justify-end"><button onClick={()=>setNewOpen(false)} className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg">Cancel</button><button onClick={create} disabled={!newName.trim()} className="px-4 py-2 text-sm bg-brand-600 text-white rounded-lg disabled:opacity-40">Create</button></div></div></div>}
    </div>
  )
}
`);

// ─── app/saved/page.tsx ───────────────────────────────────────────────────
write('app/saved/page.tsx', `'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Bookmark, Search, Trash2, Play, Clock, Filter, Plus } from 'lucide-react'
import { SavedSearch } from '@/lib/types'
import { getSavedSearches, deleteSavedSearch, saveSearch } from '@/lib/storage'
import { formatDate } from '@/lib/utils'

export default function SavedPage() {
  const router = useRouter()
  const [searches, setSearches] = useState<SavedSearch[]>([])
  useEffect(()=>setSearches(getSavedSearches()),[])

  function del(id:string){ deleteSavedSearch(id); setSearches(getSavedSearches()) }
  function run(s:SavedSearch){
    saveSearch({...s,lastRunAt:new Date().toISOString()}); setSearches(getSavedSearches())
    const p=new URLSearchParams(); if(s.query) p.set('q',s.query); if(s.filters?.stage) p.set('stage',s.filters.stage); if(s.filters?.sector) p.set('sector',s.filters.sector)
    router.push(\`/companies?\${p}\`)
  }

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-gray-900">Saved Searches</h1><p className="text-sm text-gray-500 mt-0.5">{searches.length} saved</p></div>
        <button onClick={()=>router.push('/companies')} className="flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 font-medium"><Plus className="w-4 h-4"/>New search</button>
      </div>
      <div className="px-8 py-6 max-w-3xl">
        {searches.length===0?<div className="bg-white rounded-xl border border-gray-100 py-16 text-center"><Bookmark className="w-10 h-10 text-gray-200 mx-auto mb-3"/><p className="text-sm text-gray-500">No saved searches yet</p><p className="text-xs text-gray-400 mt-1">Go to Companies and click "Save search"</p><button onClick={()=>router.push('/companies')} className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm rounded-lg"><Search className="w-4 h-4"/>Browse companies</button></div>
        :searches.sort((a,b)=>new Date(b.createdAt).getTime()-new Date(a.createdAt).getTime()).map(s=>(
          <div key={s.id} className="bg-white rounded-xl border border-gray-100 p-5 mb-3 hover:border-gray-200">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3"><Bookmark className="w-4 h-4 text-brand-500"/><h3 className="text-sm font-semibold text-gray-900">{s.name}</h3></div>
                <div className="flex flex-wrap gap-2">
                  {s.query&&<span className="flex items-center gap-1 text-xs bg-brand-50 text-brand-700 px-2 py-1 rounded-full border border-brand-100"><Search className="w-3 h-3"/>"{s.query}"</span>}
                  {s.filters?.stage&&<span className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"><Filter className="w-3 h-3"/>Stage: {s.filters.stage}</span>}
                  {s.filters?.sector&&<span className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"><Filter className="w-3 h-3"/>Sector: {s.filters.sector}</span>}
                </div>
                <div className="flex gap-4 mt-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>Created {formatDate(s.createdAt)}</span>
                  {s.lastRunAt&&<span className="flex items-center gap-1"><Play className="w-3 h-3"/>Last run {formatDate(s.lastRunAt)}</span>}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>del(s.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4"/></button>
                <button onClick={()=>run(s)} className="flex items-center gap-1.5 text-sm bg-brand-600 text-white px-3 py-1.5 rounded-lg hover:bg-brand-700"><Play className="w-3.5 h-3.5"/>Run</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
`);

// ─── app/api/enrich/route.ts ──────────────────────────────────────────────
write('app/api/enrich/route.ts', `import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! })

async function fetchPage(url: string): Promise<string> {
  try {
    const res = await fetch(\`https://r.jina.ai/\${url}\`, {
      headers: { 'User-Agent': 'VCScout/1.0', Accept: 'text/plain' },
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
    return (await res.text()).slice(0, 12000)
  } catch (e) {
    if (process.env.FIRECRAWL_API_KEY) {
      const fc = await fetch('https://api.firecrawl.dev/v0/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: \`Bearer \${process.env.FIRECRAWL_API_KEY}\` },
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

  const prompt = \`You are a VC analyst. Extract structured data from this company's website.
Company: \${companyName ?? 'Unknown'} | Website: \${website}

Content:
---
\${pageContent}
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

For signals: check for active careers page, recent blog/changelog, developer docs, notable customers, pricing changes. Aim for 2-4 signals.\`

  try {
    const msg = await anthropic.messages.create({
      model: 'claude-opus-4-6', max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })
    const raw = msg.content.filter(b=>b.type==='text').map(b=>(b as {type:'text';text:string}).text).join('').replace(/\`\`\`json\\n?/g,'').replace(/\`\`\`\\n?/g,'').trim()
    const extracted = JSON.parse(raw)
    return NextResponse.json({ ...extracted, sources: [{ url: website, fetchedAt }], enrichedAt: new Date().toISOString() })
  } catch (e) {
    console.error('LLM error:', e)
    return NextResponse.json({ error: 'AI extraction failed. The page may not have enough content.' }, { status: 422 })
  }
}
`);

// ─── README.md ────────────────────────────────────────────────────────────
write('README.md', `# Scout — VC Intelligence

## Quick Start

\`\`\`bash
# 1. Install dependencies
npm install

# 2. Setup env
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 3. Run
npm run dev
\`\`\`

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
`);

console.log('\n✅ All files created successfully!\n');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('\n📋 NEXT STEPS:\n');
console.log('  1️⃣  npm install');
console.log('  2️⃣  cp .env.example .env.local');
console.log('  3️⃣  .env.local mein ANTHROPIC_API_KEY add karo');
console.log('  4️⃣  npm run dev');
console.log('  5️⃣  Browser mein kholo: http://localhost:3000');
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
