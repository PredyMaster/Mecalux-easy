import ShipmentManager from "@/components/shipment-manager"

export default function Home() {
  return (
    <>
      <header className="border-b border-border bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-8">
          <p className="text-sm font-semibold">Operaciones de almacén</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Expediciones</h1>
        <div className="mt-6">
          <ShipmentManager />
        </div>
      </main>
    </>
  )
}
