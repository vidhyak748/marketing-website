'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'

/** Refreshes the page when an editor saves in the admin's live preview. Only rendered while Draft Mode is on. */
export function LivePreviewListener() {
  const router = useRouter()
  // The admin is served by this same app, so the page's own origin is the admin's origin. Using
  // NEXT_PUBLIC_SERVER_URL here breaks live preview whenever it differs (e.g. a production URL in local dev).
  const serverURL = typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_SERVER_URL ?? '')
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
}
