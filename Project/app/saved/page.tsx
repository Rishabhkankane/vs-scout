'use client'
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
    router.push(`/companies?${p}`)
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
