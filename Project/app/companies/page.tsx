'use client'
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
                <tr key={c.id} onClick={()=>router.push(`/companies/${c.id}`)} className="group cursor-pointer hover:bg-gray-50">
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
