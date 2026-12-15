import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Dev only: let phones/tablets on the local network load the dev assets (JS/HMR).
  // Without this, Next blocks them and the page renders but never hydrates (menus don't open).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '*.local'],
  images: {
    // When `localPatterns` is set, only the listed local paths may go through the image optimizer.
    localPatterns: [
      // Uploads served by Payload's media collection.
      { pathname: '/api/media/file/**' },
      // Artwork shipped in /public/media (the fixtures point here until the database is seeded).
      { pathname: '/media/**' },
    ],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
