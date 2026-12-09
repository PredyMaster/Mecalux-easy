import type { CreateShipmentInput, Shipment } from "@/lib/shipments";

type ShipmentStore = {
  nextNumber: number;
  shipments: Shipment[];
};

const storage = globalThis as typeof globalThis & {
  warehouseShipmentStore?: ShipmentStore;
};

function getStore(): ShipmentStore {
  return (storage.warehouseShipmentStore ??= {
    nextNumber: 1047,
    shipments: [
      { id: "1046", code: "EXP-1046", destination: "Zaragoza", units: 24, status: "pending" },
      { id: "1045", code: "EXP-1045", destination: "Madrid", units: 12, status: "ready" },
      { id: "1044", code: "EXP-1044", destination: "Tarragona", units: 8, status: "dispatched" },
      { id: "1043", code: "EXP-1043", destination: "Girona", units: 31, status: "pending" },
      { id: "1042", code: "EXP-1042", destination: "Valencia", units: 15, status: "ready" },
      { id: "1041", code: "EXP-1041", destination: "Lleida", units: 6, status: "dispatched" },
    ],
  });
}

export function listShipments(): Shipment[] {
  return [...getStore().shipments];
}

export function createShipment(input: CreateShipmentInput): Shipment {
  const store = getStore();
  const id = String(store.nextNumber++);
  const shipment: Shipment = {
    id,
    code: `EXP-${id}`,
    status: "pending",
    ...input,
  };
  store.shipments.unshift(shipment);
  return shipment;
}
