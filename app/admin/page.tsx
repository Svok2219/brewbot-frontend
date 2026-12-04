import { getAdminAccess, getAllProducts, getActiveCampaign } from "@/lib/backend"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { OwnerAdmin } from "@/components/owner-admin"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Owner workspace | BrewBot",
  description: "Review BrewBot device status, order records, product content, and advertisements.",
}

export default async function AdminPage() {
  const { authorized } = await getAdminAccess()
  if (!authorized) redirect("/admin/sign-in")
  const [products, campaign] = await Promise.all([getAllProducts(), getActiveCampaign()])
  return <OwnerAdmin initialProducts={products} initialCampaign={campaign} />
}
