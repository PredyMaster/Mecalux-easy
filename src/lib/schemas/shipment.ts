import { z } from "zod"

export const shipmentSchema = z.object({
  destination: z
    .string()
    .trim()
    .min(3, "El destino tiene que tener almenos 3 caracteres")
    .max(60, "El destino tiene que tener como maximo 60 caracteres"),

  units: z.coerce
    .number()
    .int("Las unidades deben ser un número entero")
    .min(1, "Debes introducir al menos 1 unidad")
    .max(500, "No puedes superar las 500 unidades"),
})

export type ShipmentForData = z.infer<typeof shipmentSchema>
