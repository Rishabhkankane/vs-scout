'use client'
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
  function exportCSV(){ if(!active) return; const cs=MOCK_COMPANIES.filter(c=>active.companyIds.includes(c.id)); downloadCSV(cs.map(c=>({name:c.name,website:c.website,stage:c.stage,sector:c.sector,geography:c.geography,founded:c.founded,employees:c.employees,tags:c.tags})),`${active.name}.csv`) }
  function exportJSON(){ if(!active) return; downloadJSON(MOCK_COMPANIES.filter(c=>active.companyIds.includes(c.id)),`${active.name}.json`) }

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
                  <div className="flex-1 flex items-center gap-3 cursor-pointer" onClick={()=>router.push(`/companies/${c.id}`)}>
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
