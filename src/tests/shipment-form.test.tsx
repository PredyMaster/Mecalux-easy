import { render, screen, fireEvent } from "@testing-library/react"
import ShipmentForm from "@/components/shipment-form"
import { createShipment } from "@/lib/services/shipments"

jest.mock("@/lib/services/shipments", () => ({
  createShipment: jest.fn(),
}))

describe("ShipmentForm", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("shows validation errors and does not submit invalid data", () => {
    const onSuccess = jest.fn()

    render(<ShipmentForm onSuccess={onSuccess} />)

    const destinationInput = screen.getByLabelText("Destino")
    const unitsInput = screen.getByLabelText("Unidades")

    fireEvent.change(destinationInput, {
      target: { value: "d" },
    })

    fireEvent.change(unitsInput, {
      target: { value: "501" },
    })

    fireEvent.click(screen.getByRole("button", { name: "Enviar" }))

    expect(
      screen.getByText("El destino tiene que tener almenos 3 caracteres"),
    ).toBeInTheDocument()

    expect(
      screen.getByText("No puedes superar las 500 unidades"),
    ).toBeInTheDocument()

    expect(createShipment).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()

    expect(destinationInput).toHaveValue("d")
    expect(unitsInput).toHaveValue(501)
  })
})
