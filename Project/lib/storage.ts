import { List, SavedSearch, EnrichmentResult } from './types'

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
  const list: List = { id:`list_${Date.now()}`, name, description, companyIds:[], createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() }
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
  const s: SavedSearch = { id:`search_${Date.now()}`, name, query, filters, createdAt:new Date().toISOString() }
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
