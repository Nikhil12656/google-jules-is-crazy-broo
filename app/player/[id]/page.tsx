'use client'

import { useEffect, useState } from 'react'

export default function PlayerPage({ params }: { params: { id: string } }) {
  const [config, setConfig] = useState<any>(null)

  useEffect(() => {
     // 1. Check if paired/authenticated (token in localStorage)
     // 2. Fetch config
     // 3. Connect to Realtime channel

     // Mock config load
     setTimeout(() => {
        setConfig({
           layout: 'fullscreen',
           content: {
              type: 'image',
              url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80',
              duration: 10
           }
        })
     }, 1000)
  }, [])

  if (!config) {
     return (
        <div className="flex items-center justify-center h-screen bg-black text-white">
           <div className="animate-pulse">Loading content...</div>
        </div>
     )
  }

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">
       {/* Fullscreen Image Renderer */}
       {config.content.type === 'image' && (
          <img
             src={config.content.url}
             alt="Content"
             className="w-full h-full object-cover"
          />
       )}

       {/* Debug Overlay (can be hidden) */}
       <div className="absolute bottom-4 right-4 text-xs text-white/50 bg-black/50 p-2 rounded pointer-events-none">
          Player: {params.id} • Online
       </div>
    </div>
  )
}
