import { clsx, type ClassValue } from 'clsx'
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
  const csv = [headers.join(','),...rows.map(row=>headers.map(h=>{const val=row[h];const str=Array.isArray(val)?val.join(';'):String(val??'');return `"${str.replace(/"/g,'""')}"`;}).join(','))].join('\n')
  const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv);a.download=filename;a.click()
}
export function downloadJSON(data: unknown, filename: string) {
  const a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(data,null,2));a.download=filename;a.click()
}
