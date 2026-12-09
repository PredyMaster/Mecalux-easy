"use client"

import type { Shipment, ShipmentStatus } from "@/lib/types/shipment"
import { useState } from "react"
import { Button } from "@/components/ui/button"

type ShipmentFilter = ShipmentStatus | "all"

type ShipmentBoardProps = {
  shipments: Shipment[]
  isLoading: boolean
  error: string | null
  onRetry: () => void
}

const STATUS_LABELS: Record<ShipmentStatus, string> = {
  pending: "Pendiente",
  ready: "Lista",
  dispatched: "Expedida",
}

const ShipmentBoard = ({
  shipments,
  isLoading,
  error,
  onRetry,
}: ShipmentBoardProps) => {
  const [filter, setFilter] = useState<ShipmentFilter>("all")

  const filteredShipments = shipments.filter(
    (shipment) => filter === "all" || shipment.status === filter,
  )

  return (
    <section
      aria-labelledby="outbound-title"
      className="rounded-lg border border-border bg-white p-5 sm:p-6"
    >
      <h2 id="outbound-title" className="text-lg font-semibold">
        Salidas de almacén
      </h2>

      <p className="mt-2 text-sm text-muted-foreground">
        Consulta las expediciones de almacén.
      </p>

      <div className="flex gap-2 my-6">
        <label htmlFor="shipment-filter">Filtrar por:</label>

        <select
          id="shipment-filter"
          name="shipment-filter"
          value={filter}
          className="rounded border border-input bg-white px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onChange={(e) => setFilter(e.target.value as ShipmentFilter)}
        >
          <option value="all">Todas</option>
          <option value="pending">Pendiente</option>
          <option value="ready">Lista</option>
          <option value="dispatched">Expedida</option>
        </select>
      </div>

      {isLoading && <p role="status">Cargando expediciones...</p>}

      {!isLoading && error && (
        <div role="alert">
          <p className="text-red-600">{error}</p>

          <Button type="button" variant="outline" onClick={onRetry}>
            Reintentar
          </Button>
        </div>
      )}

      {!isLoading && !error && filteredShipments.length === 0 && (
        <p>
          {shipments.length === 0
            ? "No hay expediciones disponibles."
            : "No hay expediciones que coincidan con el filtro."}
        </p>
      )}

      {!isLoading && !error && filteredShipments.length > 0 && (
        <div className="max-w-full overflow-x-auto" role="region" aria-label="Tabla de expediciones" tabIndex={0}>
        <table className="w-full min-w-[32rem] text-left">
          <thead>
            <tr>
              <th scope="col">Código</th>
              <th scope="col">Destino</th>
              <th scope="col">Unidades</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>

          <tbody>
            {filteredShipments.map((shipment) => (
              <tr key={shipment.id}>
                <td>{shipment.code}</td>
                <td>{shipment.destination}</td>
                <td>{shipment.units}</td>
                <td>{STATUS_LABELS[shipment.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </section>
  )
}

export default ShipmentBoard
