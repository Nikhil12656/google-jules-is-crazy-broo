'use client'

import Link from 'next/link'
import { LayoutDashboard, Monitor, Grid, FolderOpen, Settings, LogOut } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

interface SidebarProps {
  slug: string
}

export default function Sidebar({ slug }: SidebarProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const navItems = [
    { name: 'Dashboard', href: `/customer/${slug}`, icon: LayoutDashboard },
    { name: 'Screens', href: `/customer/${slug}/screens`, icon: Monitor },
    { name: 'Apps', href: `/customer/${slug}/apps`, icon: Grid },
    { name: 'Assets', href: `/customer/${slug}/assets`, icon: FolderOpen },
    { name: 'Settings', href: `/customer/${slug}/settings`, icon: Settings },
  ]

  return (
    <div className="flex flex-col w-64 h-screen bg-gray-900 border-r border-gray-800 text-gray-300">
      <div className="flex items-center justify-center h-16 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white tracking-wider">SignEdge</h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center px-4 py-3 text-sm font-medium transition-colors rounded-lg hover:bg-gray-800 hover:text-white"
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-lg hover:bg-gray-800 hover:text-white"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  )
}
