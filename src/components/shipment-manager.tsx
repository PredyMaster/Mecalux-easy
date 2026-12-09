"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import ShipmentBoard from "@/components/shipment-board"
import ShipmentForm from "@/components/shipment-form"
import { getShipments } from "@/lib/services/shipments"
import type { Shipment } from "@/lib/types/shipment"

const ShipmentManager = () => {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const createdShipments = useRef<Shipment[]>([])

  const loadShipments = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const data = await getShipments()
      setShipments([
        ...createdShipments.current.filter(
          (created) => !data.shipments.some((shipment) => shipment.id === created.id),
        ),
        ...data.shipments,
      ])
    } catch {
      setError("No se han podido cargar las expediciones")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadShipments()
  }, [loadShipments])

  const handleShipmentCreated = (newShipment: Shipment) => {
    createdShipments.current.push(newShipment)
    setShipments((prev) => [newShipment, ...prev.filter((item) => item.id !== newShipment.id)])
  }

  return (
    <>
      <ShipmentBoard
        shipments={shipments}
        isLoading={isLoading}
        error={error}
        onRetry={loadShipments}
      />

      <ShipmentForm onSuccess={handleShipmentCreated} />
    </>
  )
}

export default ShipmentManager
