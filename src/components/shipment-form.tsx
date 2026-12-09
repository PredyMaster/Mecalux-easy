"use client"
import { useState, type FormEvent } from "react"
import { shipmentSchema } from "@/lib/schemas/shipment"
import { createShipment } from "@/lib/services/shipments"
import { Shipment } from "@/lib/types/shipment"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type FormErrors = {
  destination?: string
  units?: string
}

type ShipmentFormProps = {
  onSuccess: (shipment: Shipment) => void
}

const ShipmentForm = ({ onSuccess }: ShipmentFormProps) => {
  const [errors, setErrors] = useState<FormErrors>({})
  const [success, setSuccess] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    setErrors({})
    setSuccess(null)
    setSubmitError(null)

    const form = event.currentTarget
    const formData = new FormData(form)

    const data = {
      destination: formData.get("destination"),
      units: formData.get("units"),
    }

    const result = shipmentSchema.safeParse(data)

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors

      setErrors({
        destination: fieldErrors.destination?.[0],
        units: fieldErrors.units?.[0],
      })

      return
    }

    setIsSubmitting(true)

    try {
      const response = await createShipment(result.data)

      onSuccess(response.shipment)

      setSuccess("Expedición creada correctamente")
      form.reset()
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "No se ha podido crear la expedición",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section aria-labelledby="create-shipment-title" className="mt-6 rounded-lg border border-border bg-white p-5 sm:p-6">
      <h2 id="create-shipment-title" className="text-lg font-semibold">Registrar expedición</h2>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mt-4"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="destination">Destino</label>
          <Input
            type="text"
            id="destination"
            name="destination"
            placeholder="Introduce el destino"
            disabled={isSubmitting}
            aria-invalid={!!errors.destination}
            aria-describedby={
              errors.destination ? "destination-error" : undefined
            }
            className={errors.destination ? "border-red-500" : ""}
          />

          {errors.destination && (
            <p
              id="destination-error"
              role="alert"
              className="text-sm text-red-500"
            >
              {errors.destination}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="units">Unidades</label>
          <Input
            type="number"
            id="units"
            name="units"
            placeholder="Introduce las unidades"
            disabled={isSubmitting}
            aria-invalid={!!errors.units}
            aria-describedby={errors.units ? "units-error" : undefined}
            className={errors.units ? "border-red-500" : ""}
          />

          {errors.units && (
            <p id="units-error" role="alert" className="text-sm text-red-500">
              {errors.units}
            </p>
          )}
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-fit">
          {isSubmitting ? "Guardando..." : "Enviar"}
        </Button>

        {submitError && (
          <p role="alert" className="text-sm text-red-500">
            {submitError}
          </p>
        )}

        {success && (
          <p role="status" className="text-sm text-green-600">
            {success}
          </p>
        )}
      </form>
    </section>
  )
}

export default ShipmentForm
