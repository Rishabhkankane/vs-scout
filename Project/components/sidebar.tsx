'use client'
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
