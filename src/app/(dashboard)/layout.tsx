import { DashboardSidebar, MobileDashboardNav } from '@/components/layout'
import { ArenaBackgroundSimple } from '@/components/ui/arena-background'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen">
      <ArenaBackgroundSimple />
      {/* Desktop Sidebar - Fixed */}
      <DashboardSidebar />

      {/* Main Content - with left margin for fixed sidebar */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden md:ml-56">
        {/* Mobile Nav */}
        <MobileDashboardNav />

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
