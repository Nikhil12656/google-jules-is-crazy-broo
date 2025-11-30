'use client'

import Link from 'next/link'
import { LayoutTemplate, Youtube, CloudSun, Globe, Clock, Quote, Timer, QrCode, ScrollText } from 'lucide-react'

const APPS = [
  { id: 'designer', name: 'Designer', icon: LayoutTemplate, description: 'Create custom layouts' },
  { id: 'youtube', name: 'YouTube', icon: Youtube, description: 'Play videos from YouTube' },
  { id: 'weather', name: 'Weather', icon: CloudSun, description: 'Show local weather forecast' },
  { id: 'website', name: 'Website', icon: Globe, description: 'Embed a website iframe' },
  { id: 'clock', name: 'Clock', icon: Clock, description: 'Display time and date' },
  { id: 'quotes', name: 'Quotes', icon: Quote, description: 'Daily motivational quotes' },
  { id: 'countdown', name: 'Countdown', icon: Timer, description: 'Count down to an event' },
  { id: 'qrcode', name: 'QR Code', icon: QrCode, description: 'Display a QR code' },
  { id: 'ticker', name: 'Ticker', icon: ScrollText, description: 'Scrolling text marquee' },
]

export default function AppsPage({ params }: { params: { slug: string } }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">App Library</h1>
      <p className="text-gray-400">Select an app to configure and add to your assets.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {APPS.map((app) => (
          <div key={app.id} className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-blue-500/50 transition-colors cursor-pointer group">
             <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gray-800 rounded-lg text-white group-hover:bg-blue-600 transition-colors">
                   <app.icon className="w-6 h-6" />
                </div>
             </div>
             <h3 className="text-lg font-bold text-white mb-1">{app.name}</h3>
             <p className="text-sm text-gray-400">{app.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
