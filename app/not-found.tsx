import { QrCode } from "lucide-react"
import { BrewBotLogo } from "@/components/brewbot-logo"

export default function NotFound() {
  return (
    <main className="no-device-page">
      <section className="no-device-card">
        <BrewBotLogo className="no-device-logo" />
        <div className="no-device-icon" aria-hidden="true">
          <QrCode />
        </div>
        <p className="no-device-code">404 · DEVICE NOT FOUND</p>
        <h1>No device ID found</h1>
        <p className="no-device-message">
          This address doesn&apos;t identify a BrewBot machine. Scan the QR code on the machine or open its device-specific link.
        </p>
      </section>
    </main>
  )
}
