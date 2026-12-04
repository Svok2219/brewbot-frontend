import { redirect } from "next/navigation"
import { MaintainerSignIn } from "@/components/maintainer-sign-in"
import { getMaintainerDevice } from "@/lib/backend"

export const dynamic = "force-dynamic"

export default async function MaintainerSignInPage() {
  if (await getMaintainerDevice()) redirect("/admin/maintainer")
  return <MaintainerSignIn />
}
