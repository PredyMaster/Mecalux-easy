export type ShipmentStatus = "pending" | "ready" | "dispatched"

export type Shipment = {
  id: string
  code: string
  destination: string
  units: number
  status: ShipmentStatus
}

export type ShipmentsResponse = {
  shipments: Shipment[]
}

export type CreateShipmentResponse = {
  shipment: Shipment
}

export type ApiErrorResponse = {
  message: string
}
