import { AdminShell } from '@/ui/admin/shell'

export const metadata = { robots: { index: false, follow: false } }

export default function Layout({ children }) {
  return <AdminShell>{children}</AdminShell>
}
