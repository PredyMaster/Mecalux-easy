import { render, screen, fireEvent } from "@testing-library/react"
import ShipmentBoard from "@/components/shipment-board"
import type { Shipment } from "@/lib/types/shipment"

const mockShipments: Shipment[] = [
  {
    id: "1",
    code: "EXP-001",
    destination: "Barcelona",
    units: 24,
    status: "pending",
  },
  {
    id: "2",
    code: "EXP-002",
    destination: "Madrid",
    units: 18,
    status: "ready",
  },
  {
    id: "3",
    code: "EXP-003",
    destination: "Bilbao",
    units: 50,
    status: "dispatched",
  },
]

describe("ShipmentBoard", () => {
  it("muestra la sección de salidas de almacén", () => {
    render(
      <ShipmentBoard
        shipments={[]}
        isLoading={false}
        error={null}
        onRetry={jest.fn()}
      />,
    )

    expect(
      screen.getByRole("heading", {
        name: "Salidas de almacén",
      }),
    ).toBeInTheDocument()
  })

  it("shows only ready shipments when filtering by ready", () => {
    render(
      <ShipmentBoard
        shipments={mockShipments}
        isLoading={false}
        error={null}
        onRetry={jest.fn()}
      />,
    )

    expect(screen.getByText("Barcelona")).toBeInTheDocument()
    expect(screen.getByText("Madrid")).toBeInTheDocument()
    expect(screen.getByText("Bilbao")).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText("Filtrar por:"), {
      target: { value: "ready" },
    })

    expect(screen.getByText("Madrid")).toBeInTheDocument()
    expect(screen.queryByText("Barcelona")).not.toBeInTheDocument()
    expect(screen.queryByText("Bilbao")).not.toBeInTheDocument()
  })
})
