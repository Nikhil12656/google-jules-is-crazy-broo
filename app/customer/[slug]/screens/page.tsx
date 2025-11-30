'use client'

import { useState } from 'react'
import { Plus, Search, RefreshCw, Monitor } from 'lucide-react'
import Link from 'next/link'

// Mock data for MVP since we don't have a live DB connection yet
const MOCK_SCREENS = [
  { id: '1', name: 'Lobby Display', status: 'online', last_seen: 'Just now', group: 'Lobby' },
  { id: '2', name: 'Cafeteria Menu', status: 'offline', last_seen: '2 hours ago', group: 'Cafeteria' },
  { id: '3', name: 'Meeting Room A', status: 'online', last_seen: '5 mins ago', group: 'Meeting Rooms' },
]

export default function ScreensPage({ params }: { params: { slug: string } }) {
  const [screens] = useState(MOCK_SCREENS)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredScreens = screens.filter(screen =>
    screen.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold">Screens</h1>
        <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Add Screen
        </button>
      </div>

      <div className="flex items-center space-x-4 bg-gray-900 p-4 rounded-lg border border-gray-800">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search screens..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="p-2 text-gray-400 hover:text-white bg-gray-800 rounded-md border border-gray-700">
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-800 text-gray-400 font-medium border-b border-gray-700">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Group</th>
              <th className="px-6 py-3">Last Seen</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filteredScreens.map((screen) => (
              <tr key={screen.id} className="hover:bg-gray-800/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-gray-800 rounded mr-3">
                      <Monitor className="w-5 h-5 text-gray-400" />
                    </div>
                    <Link href={`/customer/${params.slug}/screens/${screen.id}`} className="font-medium text-white hover:text-blue-400">
                      {screen.name}
                    </Link>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    screen.status === 'online' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
                  }`}>
                    {screen.status === 'online' ? 'Online' : 'Offline'}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-300">{screen.group}</td>
                <td className="px-6 py-4 text-gray-400">{screen.last_seen}</td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/customer/${params.slug}/screens/${screen.id}`} className="text-blue-400 hover:text-blue-300 font-medium">
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredScreens.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No screens found matching your search.
          </div>
        )}
      </div>
    </div>
  )
}
