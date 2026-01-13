import { Navbar, Footer } from '@/components/layout'
import { ArenaBackground } from '@/components/ui/arena-background'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ArenaBackground />
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="w-full max-w-md space-y-8">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  )
}
