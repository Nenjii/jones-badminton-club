'use client'

import { useState, useEffect } from 'react'
import {
  Bell,
  Check,
  Edit,
  Eye,
  MoreHorizontal,
  Pin,
  Plus,
  Search,
  Send,
  Trash2,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { createClient } from '@/lib/supabase/client'
import { type Database } from '@/types/database'

interface Post {
  id: string
  title: string
  content: string
  excerpt: string | null
  slug: string
  post_type: 'announcement' | 'news' | 'event' | 'blog'
  status: 'draft' | 'published' | 'archived'
  is_pinned: boolean
  author_id: string
  published_at: string | null
  created_at: string
  updated_at: string
}

type PostType = 'announcement' | 'news' | 'event' | 'blog'
type PostStatus = 'draft' | 'published' | 'archived'

const typeColors: Record<PostType, string> = {
  announcement: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  news: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  event: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  blog: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
}

export default function AdminAnnouncementsPage() {
  const supabase = createClient()
  
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  
  // Form state
  const [formTitle, setFormTitle] = useState('')
  const [formContent, setFormContent] = useState('')
  const [formType, setFormType] = useState<PostType>('announcement')
  const [formIsPinned, setFormIsPinned] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [])

  async function fetchPosts() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (err) {
      console.error('Error fetching posts:', err)
      setError('Failed to load posts')
    } finally {
      setLoading(false)
    }
  }

  async function createPost() {
    try {
      setIsSubmitting(true)
      const slug = formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      
      // Get current user from Supabase auth
      const { data: { user: currentUser }, error: authError } = await supabase.auth.getUser()
      if (!currentUser || authError) throw new Error('Authentication required')
      
      const { error } = await (supabase
        .from('posts') as any)
        .insert({
          title: formTitle,
          content: formContent,
          excerpt: formContent.substring(0, 150),
          slug: `${slug}-${Date.now()}`,
          post_type: formType,
          status: 'published' as const,
          is_pinned: formIsPinned,
          author_id: currentUser.id,
          published_at: new Date().toISOString(),
        })

      if (error) throw error
      
      await fetchPosts()
      setShowCreateDialog(false)
      resetForm()
    } catch (err) {
      console.error('Error creating post:', err)
      setError('Failed to create post')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function updatePost(postId: string, updates: Partial<Post>) {
    try {
      const { error } = await (supabase
        .from('posts') as any)
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', postId)

      if (error) throw error
      await fetchPosts()
    } catch (err) {
      console.error('Error updating post:', err)
      setError('Failed to update post')
    }
  }

  async function deletePost(postId: string) {
    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', postId)

      if (error) throw error
      await fetchPosts()
    } catch (err) {
      console.error('Error deleting post:', err)
      setError('Failed to delete post')
    }
  }

  const resetForm = () => {
    setFormTitle('')
    setFormContent('')
    setFormType('announcement')
    setFormIsPinned(false)
    setEditingPost(null)
  }

  const openEditDialog = (post: Post) => {
    setEditingPost(post)
    setFormTitle(post.title)
    setFormContent(post.content)
    setFormType(post.post_type)
    setFormIsPinned(post.is_pinned)
    setShowCreateDialog(true)
  }

  const handleSubmit = async () => {
    if (editingPost) {
      await updatePost(editingPost.id, {
        title: formTitle,
        content: formContent,
        excerpt: formContent.substring(0, 150),
        post_type: formType,
        is_pinned: formIsPinned,
      })
      setShowCreateDialog(false)
      resetForm()
    } else {
      await createPost()
    }
  }

  const togglePublish = async (post: Post) => {
    const newStatus: PostStatus = post.status === 'published' ? 'draft' : 'published'
    await updatePost(post.id, { 
      status: newStatus,
      published_at: newStatus === 'published' ? new Date().toISOString() : null,
    })
  }

  const togglePin = async (post: Post) => {
    await updatePost(post.id, { is_pinned: !post.is_pinned })
  }

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.content.toLowerCase().includes(search.toLowerCase())
  )

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    drafts: posts.filter(p => p.status === 'draft').length,
    pinned: posts.filter(p => p.is_pinned).length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Posts & Announcements</h1>
          <p className="text-muted-foreground">
            Manage club news, announcements, and content
          </p>
        </div>
        <Button onClick={() => { resetForm(); setShowCreateDialog(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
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

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-volt-400/10 flex items-center justify-center">
                <Bell className="h-5 w-5 text-volt-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Check className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.published}</p>
                <p className="text-xs text-muted-foreground">Published</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center">
                <Edit className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.drafts}</p>
                <p className="text-xs text-muted-foreground">Drafts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Pin className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.pinned}</p>
                <p className="text-xs text-muted-foreground">Pinned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="h-[400px] flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-volt-400" />
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="h-[400px] flex items-center justify-center">
              <div className="text-center">
                <Bell className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No posts found</p>
              </div>
            </div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell>
                    {post.is_pinned && (
                      <Pin className="h-4 w-4 text-yellow-400" />
                    )}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{post.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {post.excerpt || post.content.substring(0, 100)}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={typeColors[post.post_type]}>
                      {post.post_type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                      {post.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {post.published_at 
                      ? new Date(post.published_at).toLocaleDateString()
                      : new Date(post.created_at).toLocaleDateString()
                    }
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEditDialog(post)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => togglePin(post)}>
                          <Pin className="mr-2 h-4 w-4" />
                          {post.is_pinned ? 'Unpin' : 'Pin'}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => togglePublish(post)}>
                          <Send className="mr-2 h-4 w-4" />
                          {post.status === 'published' ? 'Unpublish' : 'Publish'}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-red-400"
                          onClick={() => deletePost(post.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={(open) => { if (!open) resetForm(); setShowCreateDialog(open) }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingPost ? 'Edit Post' : 'Create Post'}</DialogTitle>
            <DialogDescription>
              {editingPost ? 'Update this post' : 'Create a new post for club members'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Post title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content *</Label>
              <Textarea
                id="content"
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                placeholder="Write your post..."
                rows={6}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={formType} onValueChange={(v) => setFormType(v as PostType)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="announcement">Announcement</SelectItem>
                    <SelectItem value="news">News</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                    <SelectItem value="blog">Blog</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <Label>Pin Post</Label>
                  <p className="text-xs text-muted-foreground">Show at top</p>
                </div>
                <Switch checked={formIsPinned} onCheckedChange={setFormIsPinned} />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!formTitle || !formContent || isSubmitting}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingPost ? 'Save Changes' : 'Publish'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
