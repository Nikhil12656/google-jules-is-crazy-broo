import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/Sidebar'

export default async function CustomerLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Verify access to this customer slug
  const { data: profile } = await supabase
    .from('profiles')
    .select('customers!inner(slug)')
    .eq('id', user.id)
    .single()

  // @ts-ignore
  const userCustomerSlug = profile?.customers?.slug

  if (userCustomerSlug !== params.slug) {
     // If user tries to access a tenant they don't belong to
     // Redirect to their own tenant or show 403
     // For MVP: redirect to their own dashboard if possible, or 404
     if (userCustomerSlug) {
        redirect(`/customer/${userCustomerSlug}`)
     } else {
        // Should not happen if data integrity is maintained
        return <div className="p-8 text-white">Access Denied</div>
     }
  }

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <Sidebar slug={params.slug} />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
           {children}
        </div>
      </main>
    </div>
  )
}
