import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { MaintainerAdmin } from "@/components/maintainer-admin"
import { getMaintainerDevice } from "@/lib/backend"

export const metadata: Metadata = {
  title: "Device maintainer | BrewBot",
  description: "Review kiosk status and manage RFID user access for a BrewBot device.",
}

export default async function MaintainerPage() {
  const device = await getMaintainerDevice()
  if (!device) redirect("/admin/maintainer/sign-in")

  return <MaintainerAdmin device={device} />
}
