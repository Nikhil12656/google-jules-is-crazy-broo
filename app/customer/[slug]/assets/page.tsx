'use client'

import { useState } from 'react'
import { Upload, FileImage, FileVideo, FileText, Grid } from 'lucide-react'

// Mock Data
const MOCK_ASSETS = [
  { id: '1', name: 'Summer Promo.jpg', type: 'image', size: '2.4 MB', created_at: '2 days ago' },
  { id: '2', name: 'Corporate Video.mp4', type: 'video', size: '45 MB', created_at: '1 week ago' },
  { id: '3', name: 'Menu Board Layout', type: 'layout', size: '-', created_at: '1 month ago' },
  { id: '4', name: 'Weather Widget', type: 'app', size: '-', created_at: '3 days ago' },
]

export default function AssetsPage({ params }: { params: { slug: string } }) {
  const [assets] = useState(MOCK_ASSETS)

  const getIcon = (type: string) => {
    switch(type) {
      case 'image': return <FileImage className="w-5 h-5 text-purple-400" />
      case 'video': return <FileVideo className="w-5 h-5 text-red-400" />
      case 'layout': return <Grid className="w-5 h-5 text-blue-400" />
      case 'app': return <Grid className="w-5 h-5 text-green-400" /> // Use a different icon for app in real UI
      default: return <FileText className="w-5 h-5 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Assets & Apps</h1>
        <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
          <Upload className="w-5 h-5 mr-2" />
          Upload / New
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-800 text-gray-400 font-medium border-b border-gray-700">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Size</th>
              <th className="px-6 py-3">Created</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {assets.map((asset) => (
              <tr key={asset.id} className="hover:bg-gray-800/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-gray-800 rounded mr-3">
                      {getIcon(asset.type)}
                    </div>
                    <span className="font-medium text-white">{asset.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 capitalize text-gray-300">{asset.type}</td>
                <td className="px-6 py-4 text-gray-400">{asset.size}</td>
                <td className="px-6 py-4 text-gray-400">{asset.created_at}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-white mr-3">Preview</button>
                  <button className="text-red-400 hover:text-red-300">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
