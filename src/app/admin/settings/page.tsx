'use client'

import { Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage club settings and configuration
        </p>
      </div>

      {/* Club Information */}
      <Card>
        <CardHeader>
          <CardTitle>Club Information</CardTitle>
          <CardDescription>Update basic club details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="club-name">Club Name</Label>
            <Input id="club-name" placeholder="Jones Badminton Club" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="club-email">Club Email</Label>
            <Input id="club-email" type="email" placeholder="contact@jonesbc.club" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="club-phone">Phone Number</Label>
            <Input id="club-phone" placeholder="+63 (XXX) XXX-XXXX" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Court Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Court Settings</CardTitle>
          <CardDescription>Configure court availability and pricing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="operating-hours">Operating Hours</Label>
            <Input id="operating-hours" placeholder="e.g., 6:00 AM - 10:00 PM" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="court-rate">Standard Rate per Hour</Label>
            <Input id="court-rate" type="number" placeholder="500" prefix="₱" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Configure system notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <Label>Email notifications for new bookings</Label>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <Label>Notify admins of queue updates</Label>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <Label>Send payment reminders</Label>
            <input type="checkbox" defaultChecked />
          </div>
          <Button>Save Preferences</Button>
        </CardContent>
      </Card>

      <Separator />

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle>System</CardTitle>
          <CardDescription>Advanced system configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full">
            Clear Cache
          </Button>
          <Button variant="outline" className="w-full">
            Export Data
          </Button>
          <Button variant="destructive" className="w-full">
            System Reset
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
