'use client'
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
            <button key={c.id} onClick={()=>{ router.push(`/companies/${c.id}`); setOpen(false); setQuery('') }} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left">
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
