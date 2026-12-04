import { headers } from "next/headers"
import type { BrewbotCampaign } from "./campaigns"
import type { BrewbotProduct } from "./products"
import { backendOrigin } from "./backend-origin.mjs"

type Device = { deviceId: string; universityName: string; locationName: string }

type PaymentResult = {
  status: "pending" | "paid" | "failed" | "cancelled"
  productName: string
  amountPaisa: number
  paymentMethod: "eps" | "wallet"
  deviceId: string | null
  universityName: string | null
  locationName: string | null
  customerOrderId: string
  epsTransactionId: string | null
  paidAt: string | null
  updatedAt: string
  createdAt: string
}

async function backend<T>(path: string, authenticated = false): Promise<T> {
  const cookie = authenticated ? (await headers()).get("cookie") : null
  const response = await fetch(`${backendOrigin}/api${path}`, {
    cache: "no-store",
    headers: cookie ? { cookie } : undefined,
  })
  if (!response.ok) throw new Error(`BrewBot API request failed (${response.status})`)
  return response.json() as Promise<T>
}

export async function getActiveDevice(deviceId: string) {
  return (await backend<{ device: Device | null }>(`/devices/${encodeURIComponent(deviceId)}`)).device
}

export async function getActiveProducts(deviceId: string) {
  return (await backend<{ products: BrewbotProduct[] }>(`/products?deviceId=${encodeURIComponent(deviceId)}`)).products
}

export async function getAdminDevices() {
  const { devices } = await backend<{ devices: Array<Device & { isActive: boolean }> }>("/admin/devices", true)
  return devices.filter((device) => device.isActive)
}

export async function getBrewbotProduct(productId: unknown, deviceId: unknown) {
  if (typeof productId !== "string" || !productId || typeof deviceId !== "string" || !/^[A-Z0-9_-]{1,64}$/.test(deviceId)) return null
  const path = `/products/${encodeURIComponent(productId)}?deviceId=${encodeURIComponent(deviceId)}`
  return (await backend<{ product: BrewbotProduct | null }>(path)).product
}

export async function getActiveCampaign(deviceId: string) {
  return (await backend<{ campaign: BrewbotCampaign | null }>(`/campaign?deviceId=${encodeURIComponent(deviceId)}`)).campaign
}

export async function getAdminAccess() {
  return backend<{ authorized: boolean }>("/admin/session", true)
}

export async function getAdminUser() {
  return (await getAdminAccess()).authorized
}

export async function getMaintainerDevice() {
  return (await backend<{ device: Device | null }>("/maintainer/session", true)).device
}

export async function getDeviceMaintainer(deviceId: string) {
  const { maintainer } = await backend<{ maintainer: { name: string; contact: string } | null }>(
    `/devices/${encodeURIComponent(deviceId)}/maintainer`,
  )
  return maintainer
}

export async function getPaymentResult(reference: string) {
  return (await backend<{ attempt: PaymentResult | null }>(`/payments/eps/result?ref=${encodeURIComponent(reference)}`)).attempt
}
