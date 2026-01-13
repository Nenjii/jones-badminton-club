import { MetadataRoute } from 'next'
import { siteConfig } from '@/constants/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  // Static pages
  const staticPages = [
    '',
    '/login',
    '/register',
    '/dashboard',
    '/bookings',
    '/bookings/new',
    '/queue',
    '/live',
    '/membership',
    '/coaching',
    '/events',
    '/profile',
  ]

  const routes = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' as const : 'weekly' as const,
    priority: route === '' ? 1 : route === '/bookings' ? 0.9 : 0.8,
  }))

  return routes
}
