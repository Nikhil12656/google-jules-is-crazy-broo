export default function DashboardPage({ params }: { params: { slug: string } }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Stat Cards Mockup */}
        <div className="p-6 bg-gray-900 rounded-lg shadow border border-gray-800">
          <h3 className="text-sm font-medium text-gray-400">Total Screens</h3>
          <p className="mt-2 text-3xl font-bold text-white">12</p>
        </div>
        <div className="p-6 bg-gray-900 rounded-lg shadow border border-gray-800">
          <h3 className="text-sm font-medium text-gray-400">Online Screens</h3>
          <p className="mt-2 text-3xl font-bold text-green-400">8</p>
        </div>
        <div className="p-6 bg-gray-900 rounded-lg shadow border border-gray-800">
          <h3 className="text-sm font-medium text-gray-400">Licenses Used</h3>
          <p className="mt-2 text-3xl font-bold text-blue-400">12 / 20</p>
        </div>
        <div className="p-6 bg-gray-900 rounded-lg shadow border border-gray-800">
          <h3 className="text-sm font-medium text-gray-400">Storage Usage</h3>
          <p className="mt-2 text-3xl font-bold text-purple-400">1.2 GB</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
         <div className="p-6 bg-gray-900 rounded-lg border border-gray-800 h-64">
            <h3 className="text-lg font-medium text-white mb-4">Recent Activity</h3>
            <div className="text-gray-400 text-sm">No recent activity</div>
         </div>
         <div className="p-6 bg-gray-900 rounded-lg border border-gray-800 h-64">
            <h3 className="text-lg font-medium text-white mb-4">System Status</h3>
            <div className="flex items-center text-green-400">
               <span className="w-2 h-2 mr-2 bg-green-500 rounded-full"></span>
               All systems operational
            </div>
         </div>
      </div>
    </div>
  )
}
