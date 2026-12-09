import type { ShipmentForData } from "../schemas/shipment"
import type {
  ShipmentsResponse,
  CreateShipmentResponse,
  ApiErrorResponse,
} from "../types/shipment"

const API_URL = "/api/shipments"

export const getShipments = async (): Promise<ShipmentsResponse> => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Error fetching shipments")
  }

  return response.json()
}

export const createShipment = async (
  data: ShipmentForData,
): Promise<CreateShipmentResponse> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error: ApiErrorResponse = await response.json().catch(() => ({
      message: "Error creating shipment",
    }))

    throw new Error(error.message || "Error creating shipment")
  }

  return response.json()
}
