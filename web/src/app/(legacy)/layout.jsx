import { Document, siteMetadata, siteViewport } from '@/ui/document'
import '../globals.css'

export const metadata = siteMetadata
export const viewport = siteViewport

export default function LegacyLayout({ children }) {
  return <Document>{children}</Document>
}
