'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Monitor, Film, Sliders, Smartphone, RefreshCw } from 'lucide-react'

// Mock Data
const SCREEN_DETAILS = {
  id: '1',
  name: 'Lobby Display',
  group: 'Lobby',
  location: 'Main Entrance',
  status: 'online',
  last_seen: 'Just now',
  pairing_code: 'A7B2X9',
}

export default function ScreenDetailsPage({ params }: { params: { slug: string, id: string } }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [pairingCode, setPairingCode] = useState(SCREEN_DETAILS.pairing_code)

  const refreshPairingCode = () => {
    // Call API to generate new code
    setPairingCode(Math.random().toString(36).substring(2, 8).toUpperCase())
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Monitor },
    { id: 'pairing', label: 'Pairing', icon: Smartphone },
    { id: 'media', label: 'Media', icon: Film },
    { id: 'settings', label: 'Settings', icon: Sliders },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-6">
        <Link href={`/customer/${params.slug}/screens`} className="p-2 bg-gray-900 border border-gray-800 rounded-md hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
           <h1 className="text-2xl font-bold">{SCREEN_DETAILS.name}</h1>
           <div className="flex items-center space-x-2 text-sm text-gray-400">
             <span>{SCREEN_DETAILS.group}</span>
             <span>•</span>
             <span className={SCREEN_DETAILS.status === 'online' ? 'text-green-400' : 'text-red-400'}>
                {SCREEN_DETAILS.status === 'online' ? 'Online' : 'Offline'}
             </span>
           </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-800">
        <nav className="flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-700'}
              `}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                 <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                    <h3 className="text-lg font-medium mb-4">Live Preview (Layout)</h3>
                    <div className="aspect-video bg-gray-800 rounded flex items-center justify-center border-2 border-dashed border-gray-700">
                       <span className="text-gray-500">Preview Placeholder</span>
                    </div>
                    <div className="mt-4 flex justify-end">
                       <button className="flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-md text-sm border border-gray-700">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Refresh Content on Player
                       </button>
                    </div>
                 </div>
              </div>
              <div className="space-y-6">
                 <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                    <h3 className="text-lg font-medium mb-4">Details</h3>
                    <dl className="space-y-4 text-sm">
                       <div>
                          <dt className="text-gray-500">Location</dt>
                          <dd className="text-white mt-1">{SCREEN_DETAILS.location}</dd>
                       </div>
                       <div>
                          <dt className="text-gray-500">Last Seen</dt>
                          <dd className="text-white mt-1">{SCREEN_DETAILS.last_seen}</dd>
                       </div>
                       <div>
                          <dt className="text-gray-500">ID</dt>
                          <dd className="text-white mt-1 font-mono text-xs">{params.id}</dd>
                       </div>
                    </dl>
                 </div>
              </div>
           </div>
        )}

        {activeTab === 'pairing' && (
           <div className="max-w-2xl">
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 text-center">
                 <h3 className="text-lg font-medium mb-2">Pairing Code</h3>
                 <p className="text-gray-400 text-sm mb-6">Enter this code on the player device to link it to this screen.</p>

                 <div className="text-5xl font-mono font-bold tracking-widest text-blue-400 mb-8 bg-gray-950 inline-block px-8 py-4 rounded border border-gray-800">
                    {pairingCode}
                 </div>

                 <div>
                    <button
                      onClick={refreshPairingCode}
                      className="text-sm text-gray-400 hover:text-white underline"
                    >
                       Generate new code
                    </button>
                 </div>
              </div>
           </div>
        )}

        {activeTab === 'media' && (
            <div className="p-8 text-center text-gray-500 bg-gray-900 border border-gray-800 rounded-lg">
               Media assignment UI will go here.
            </div>
        )}

        {activeTab === 'settings' && (
            <div className="max-w-xl space-y-6">
               <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 space-y-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-400 mb-1">Screen Name</label>
                     <input type="text" defaultValue={SCREEN_DETAILS.name} className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white" />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-400 mb-1">Group</label>
                     <input type="text" defaultValue={SCREEN_DETAILS.group} className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white" />
                  </div>
                  <div className="pt-4">
                     <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium">Save Changes</button>
                  </div>
               </div>

               <div className="bg-red-900/10 border border-red-900/30 rounded-lg p-6">
                  <h3 className="text-red-400 font-medium mb-2">Danger Zone</h3>
                  <p className="text-gray-400 text-sm mb-4">Deleting this screen will remove it from your account and unpair the device.</p>
                  <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-medium text-sm">Delete Screen</button>
               </div>
            </div>
        )}
      </div>
    </div>
  )
}
