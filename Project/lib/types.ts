export interface Company {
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
