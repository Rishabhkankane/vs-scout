'use client'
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
    {key:'signals' as Tab,label:`Signals (${signals.length})`,icon:Activity},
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
