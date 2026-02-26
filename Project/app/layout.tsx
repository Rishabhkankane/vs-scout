import type { Metadata } from 'next'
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
