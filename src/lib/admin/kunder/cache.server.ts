// Adminens tal är cachade i femton minuter. Efter en ändring räknas de om.
import 'server-only'
import { revalidateTag } from 'next/cache'
import { ADMIN_METRICS_TAG } from '@/lib/admin/metrics'

export function rensaAdminCache(): void {
  try {
    revalidateTag(ADMIN_METRICS_TAG, 'max')
  } catch (e) {
    console.error('[admin/kunder] cachen kunde inte rensas', e instanceof Error ? e.message : e)
  }
}
