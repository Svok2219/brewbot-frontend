import { CheckoutScreen } from "@/components/checkout-screen"
import { getBrewbotProduct, getDeviceMaintainer } from "@/lib/backend"
import { DEFAULT_DEVICE_ID } from "@/lib/device-routes"

type CheckoutPageProps = {
  searchParams: Promise<{ product?: string; deviceId?: string }>
}

export const dynamic = "force-dynamic"

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { product, deviceId } = await searchParams
  const resolvedDeviceId = deviceId === undefined
    ? DEFAULT_DEVICE_ID
    : /^[A-Z0-9_-]{1,64}$/.test(deviceId) ? deviceId : null
  const [selectedProduct, maintainer] = await Promise.all([
    resolvedDeviceId ? getBrewbotProduct(product, resolvedDeviceId) : Promise.resolve(null),
    resolvedDeviceId ? getDeviceMaintainer(resolvedDeviceId) : Promise.resolve(null),
  ])
  return (
    <CheckoutScreen
      product={selectedProduct}
      requestedDeviceId={resolvedDeviceId ?? undefined}
      maintainerName={maintainer?.name ?? null}
      maintainerContact={maintainer?.contact ?? null}
    />
  )
}
