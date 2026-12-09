import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import ShipmentManager from "@/components/shipment-manager"
import { createShipment, getShipments } from "@/lib/services/shipments"
import type { ShipmentsResponse } from "@/lib/types/shipment"

jest.mock("@/lib/services/shipments", () => ({
  getShipments: jest.fn(),
  createShipment: jest.fn(),
}))

it("conserva un alta cuando termina una carga anterior", async () => {
  let finishLoading!: (value: ShipmentsResponse) => void
  jest.mocked(getShipments).mockReturnValue(new Promise((resolve) => { finishLoading = resolve }))
  jest.mocked(createShipment).mockResolvedValue({
    shipment: { id: "10", code: "EXP-10", destination: "Bilbao", units: 18, status: "pending" },
  })

  render(<ShipmentManager />)
  fireEvent.change(screen.getByLabelText("Destino"), { target: { value: "Bilbao" } })
  fireEvent.change(screen.getByLabelText("Unidades"), { target: { value: "18" } })
  fireEvent.click(screen.getByRole("button", { name: "Enviar" }))
  await screen.findByText("Expedición creada correctamente")
  finishLoading({ shipments: [] })
  await waitFor(() => expect(screen.getByText("Bilbao")).toBeInTheDocument())
})
