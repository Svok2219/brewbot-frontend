import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { OwnerAdmin } from "@/components/owner-admin"
import { getAdminAccess, getAdminDevices } from "@/lib/backend"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Owner workspace | BrewBot",
  description: "Review BrewBot device status, order records, product content, and advertisements.",
}

export default async function AdminPage() {
  const { authorized } = await getAdminAccess()
  if (!authorized) redirect("/admin/sign-in")
  const activeDevices = await getAdminDevices()
  return <OwnerAdmin initialDevices={activeDevices} />
}
