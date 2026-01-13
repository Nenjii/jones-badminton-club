'use client'

import { CreditCard, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Payments Management</h1>
          <p className="text-muted-foreground">
            Monitor transactions, invoices, and payment history
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search payments by member or reference..." 
            className="pl-10"
          />
        </div>
      </div>

      {/* Payments Table Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Transactions</CardTitle>
          <CardDescription>View all payment transactions and invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] flex items-center justify-center bg-muted/30 rounded-lg">
            <div className="text-center">
              <CreditCard className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                Payments table will be rendered here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                (Connect to PayMongo and Supabase)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
