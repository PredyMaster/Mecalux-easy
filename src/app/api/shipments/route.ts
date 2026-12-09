import type { NextRequest } from "next/server";
import { createShipment, listShipments } from "@/lib/shipment-store";

const headers = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const scenario = request.nextUrl.searchParams.get("scenario");
  if (scenario === "error") {
    return Response.json(
      { message: "No se pudieron cargar las expediciones." },
      { status: 503, headers },
    );
  }

  return Response.json(
    { shipments: scenario === "empty" ? [] : listShipments() },
    { headers },
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "El cuerpo debe ser JSON válido." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ message: "Los datos son inválidos." }, { status: 400 });
  }

  const { destination, units } = body as Record<string, unknown>;
  const trimmedDestination = typeof destination === "string" ? destination.trim() : "";

  if (
    trimmedDestination.length < 3 || trimmedDestination.length > 60 ||
    typeof units !== "number" || !Number.isInteger(units) || units < 1 || units > 500
  ) {
    return Response.json(
      { message: "Revisa el destino y el número de unidades." },
      { status: 400 },
    );
  }

  const shipment = createShipment({ destination: trimmedDestination, units });
  return Response.json({ shipment }, { status: 201, headers });
}
