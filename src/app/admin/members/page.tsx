'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Mail, 
  AlertCircle,
  Check,
  X,
  Loader2,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { createClient } from '@/lib/supabase/client'

interface Member {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  phone: string | null
  avatar_url: string | null
  role: 'admin' | 'staff' | 'member'
  membership_tier: 'guest' | 'member' | 'vip' | null
  elo_rating: number
  status: 'active' | 'inactive' | 'suspended' | 'banned'
  created_at: string
}

type MemberRole = 'admin' | 'staff' | 'member'
type MembershipTier = 'guest' | 'member' | 'vip'
type MemberStatus = 'active' | 'inactive' | 'suspended' | 'banned'

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filterRole, setFilterRole] = useState<string>('all')
  const [filterTier, setFilterTier] = useState<string>('all')

  const supabase = createClient()

  useEffect(() => {
    fetchMembers()
  }, [])

  async function fetchMembers() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setMembers(data || [])
    } catch (err) {
      console.error('Error fetching members:', err)
      setError('Failed to load members')
    } finally {
      setLoading(false)
    }
  }

  async function updateMember(memberId: string, updates: Partial<Member>) {
    try {
      setIsSaving(true)
      const { error } = await (supabase
        .from('profiles') as any)
        .update({
          first_name: updates.first_name,
          last_name: updates.last_name,
          phone: updates.phone,
          role: updates.role,
          membership_tier: updates.membership_tier,
          status: updates.status,
          updated_at: new Date().toISOString(),
        })
        .eq('id', memberId)

      if (error) throw error
      
      await fetchMembers()
      setIsEditDialogOpen(false)
      setSelectedMember(null)
    } catch (err) {
      console.error('Error updating member:', err)
      setError('Failed to update member')
    } finally {
      setIsSaving(false)
    }
  }

  async function deleteMember(memberId: string) {
    try {
      setIsSaving(true)
      const { error } = await (supabase
        .from('profiles') as any)
        .update({ 
          status: 'banned',
          updated_at: new Date().toISOString(),
        })
        .eq('id', memberId)

      if (error) throw error
      
      await fetchMembers()
      setIsDeleteDialogOpen(false)
      setSelectedMember(null)
    } catch (err) {
      console.error('Error deleting member:', err)
      setError('Failed to delete member')
    } finally {
      setIsSaving(false)
    }
  }

  const filteredMembers = members.filter((member) => {
    const matchesSearch = 
      member.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.last_name?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesRole = filterRole === 'all' || member.role === filterRole
    const matchesTier = filterTier === 'all' || member.membership_tier === filterTier

    return matchesSearch && matchesRole && matchesTier
  })

  const getRoleBadge = (role: MemberRole) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Admin</Badge>
      case 'staff':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Staff</Badge>
      default:
        return <Badge variant="outline">Member</Badge>
    }
  }

  const getTierBadge = (tier: MembershipTier | null) => {
    switch (tier) {
      case 'vip':
        return <Badge className="bg-volt-400/20 text-volt-400 border-volt-400/30"><Star className="h-3 w-3 mr-1" />VIP</Badge>
      case 'member':
        return <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">Member</Badge>
      default:
        return <Badge variant="outline" className="text-muted-foreground">Guest</Badge>
    }
  }

  const getStatusBadge = (status: MemberStatus) => {
    switch (status) {
      case 'active':
        return <span className="flex items-center gap-1 text-green-400"><Check className="h-3 w-3" />Active</span>
      case 'inactive':
        return <span className="flex items-center gap-1 text-yellow-400"><AlertCircle className="h-3 w-3" />Inactive</span>
      case 'suspended':
        return <span className="flex items-center gap-1 text-orange-400"><AlertCircle className="h-3 w-3" />Suspended</span>
      case 'banned':
        return <span className="flex items-center gap-1 text-red-400"><X className="h-3 w-3" />Banned</span>
      default:
        return <span>{status}</span>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Members Management</h1>
          <p className="text-muted-foreground">
            Manage club members, roles, and membership tiers
          </p>
        </div>
        <Badge variant="outline" className="text-xs w-fit">
          {members.length} Total Members
        </Badge>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-400/10 border border-red-400/30 text-red-400 flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          {error}
          <Button variant="ghost" size="sm" onClick={() => setError(null)} className="ml-auto">
            Dismiss
          </Button>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name or email..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterRole} onValueChange={setFilterRole}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="All Roles" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="staff">Staff</SelectItem>
            <SelectItem value="member">Member</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterTier} onValueChange={setFilterTier}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="All Tiers" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tiers</SelectItem>
            <SelectItem value="vip">VIP</SelectItem>
            <SelectItem value="member">Member</SelectItem>
            <SelectItem value="guest">Guest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Members Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Members</CardTitle>
          <CardDescription>
            {filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="h-[400px] flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-volt-400" />
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="h-[400px] flex items-center justify-center bg-muted/30 rounded-lg">
              <div className="text-center">
                <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No members found</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Tier</TableHead>
                    <TableHead>ELO</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-volt-400/20 flex items-center justify-center text-volt-400 text-sm font-medium">
                            {member.first_name?.[0] || member.email[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium">
                              {member.first_name && member.last_name 
                                ? `${member.first_name} ${member.last_name}`
                                : member.email.split('@')[0]
                              }
                            </p>
                            <p className="text-xs text-muted-foreground">{member.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getRoleBadge(member.role)}</TableCell>
                      <TableCell>{getTierBadge(member.membership_tier)}</TableCell>
                      <TableCell>
                        <span className="font-mono text-sm">{member.elo_rating}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs">{getStatusBadge(member.status)}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs text-muted-foreground">
                          {new Date(member.created_at).toLocaleDateString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => {
                              setSelectedMember(member)
                              setIsEditDialogOpen(true)
                            }}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Member
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="mr-2 h-4 w-4" />
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-red-400"
                              onClick={() => {
                                setSelectedMember(member)
                                setIsDeleteDialogOpen(true)
                              }}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Ban Member
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Member Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Member</DialogTitle>
            <DialogDescription>Update member information and permissions</DialogDescription>
          </DialogHeader>
          {selectedMember && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input 
                    value={selectedMember.first_name || ''} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedMember({...selectedMember, first_name: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input 
                    value={selectedMember.last_name || ''} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedMember({...selectedMember, last_name: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <Label>Phone</Label>
                <Input 
                  value={selectedMember.phone || ''} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedMember({...selectedMember, phone: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Role</Label>
                  <Select 
                    value={selectedMember.role} 
                    onValueChange={(v: MemberRole) => setSelectedMember({...selectedMember, role: v})}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="member">Member</SelectItem>
                      <SelectItem value="staff">Staff</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Membership Tier</Label>
                  <Select 
                    value={selectedMember.membership_tier || 'guest'} 
                    onValueChange={(v: MembershipTier) => setSelectedMember({...selectedMember, membership_tier: v})}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="guest">Guest</SelectItem>
                      <SelectItem value="member">Member</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Status</Label>
                <Select 
                  value={selectedMember.status} 
                  onValueChange={(v: MemberStatus) => setSelectedMember({...selectedMember, status: v})}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="banned">Banned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button 
              onClick={() => selectedMember && updateMember(selectedMember.id, selectedMember)}
              disabled={isSaving}
            >
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-400">Ban Member</DialogTitle>
            <DialogDescription>
              Are you sure you want to ban this member? They will no longer be able to access the club.
            </DialogDescription>
          </DialogHeader>
          {selectedMember && (
            <div className="py-4">
              <p className="text-sm">
                <span className="font-medium">{selectedMember.first_name} {selectedMember.last_name}</span>
                <br />
                <span className="text-muted-foreground">{selectedMember.email}</span>
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
            <Button 
              variant="destructive"
              onClick={() => selectedMember && deleteMember(selectedMember.id)}
              disabled={isSaving}
            >
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Ban Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
