export type ShipmentStatus = "pending" | "ready" | "dispatched";

export type Shipment = {
  id: string;
  code: string;
  destination: string;
  units: number;
  status: ShipmentStatus;
};

export type CreateShipmentInput = {
  destination: string;
  units: number;
};
