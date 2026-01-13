import { AdminSidebar, MobileAdminNav } from '@/components/layout'
import { AdminTopNav } from '@/components/layout/admin-top-nav'
import { ArenaBackgroundSimple } from '@/components/ui/arena-background'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      <ArenaBackgroundSimple />
      {/* Desktop Sidebar - Fixed */}
      <AdminSidebar />
      
      {/* Main Content - with left margin for fixed sidebar */}
      <div className="flex-1 flex flex-col relative z-10 md:ml-56">
        {/* Sticky Top Nav */}
        <AdminTopNav />
        
        {/* Mobile Nav */}
        <MobileAdminNav />
        
        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="container py-6 px-4 md:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
