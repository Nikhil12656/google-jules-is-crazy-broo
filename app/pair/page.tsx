'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Monitor, Loader2 } from 'lucide-react'

export default function PairPage() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handlePair = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Simulate API call
    setTimeout(() => {
      // In reality: Call API to validate code and get device token
      if (code.length === 6) {
         // Success
         // Save token to localStorage
         // Redirect to player view
         router.push('/player/demo-device-id')
      } else {
         setError('Invalid pairing code. Please try again.')
         setLoading(false)
      }
    }, 1500)
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4">
       <div className="w-full max-w-md text-center space-y-8">
          <div className="flex justify-center">
             <div className="p-4 bg-gray-900 rounded-full border border-gray-800">
                <Monitor className="w-12 h-12 text-blue-500" />
             </div>
          </div>

          <div>
             <h1 className="text-3xl font-bold tracking-tight">Pair this Screen</h1>
             <p className="mt-2 text-gray-400">Enter the 6-character code from your dashboard.</p>
          </div>

          <form onSubmit={handlePair} className="space-y-6">
             <div>
                <input
                   type="text"
                   maxLength={6}
                   value={code}
                   onChange={(e) => setCode(e.target.value.toUpperCase())}
                   placeholder="XXXXXX"
                   className="w-full text-center text-4xl font-mono tracking-widest bg-gray-900 border border-gray-800 rounded-lg py-4 px-6 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase placeholder-gray-700"
                />
             </div>

             {error && (
                <div className="text-red-400 text-sm">{error}</div>
             )}

             <button
                type="submit"
                disabled={loading || code.length < 6}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex justify-center items-center"
             >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Connect Screen'}
             </button>
          </form>

          <div className="text-xs text-gray-600">
             Device ID: demo-device-id-1234
          </div>
       </div>
    </div>
  )
}
