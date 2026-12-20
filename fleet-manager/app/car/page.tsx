"use client";

import { useGetCarsQuery } from "@/redux/features/cars/carsApi";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("en-US");

const columns = [
  "Make",
  "Model",
  "Year",
  "Mileage",
  "Purchase Mileage",
  "Purchase Price",
  "Purchase Date",
  "Owner",
  "Vehicle Type",
];

const fmt = (value: number | null, format: Intl.NumberFormat) => (value == null ? "—" : format.format(value));

const errorMessage = (error: unknown) => {
  const data = (error as { data?: { error?: string } })?.data;
  return data?.error ?? "Request failed. Is the API server running?";
};

const cell = "whitespace-nowrap px-4 py-3";

export default function CarPage() {
  const { data: cars, isLoading, error } = useGetCarsQuery();

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-zinc-100">Cars</h2>

      {error ? (
        <p className="rounded-lg border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          Failed to load: {errorMessage(error)}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900 text-zinc-400">
              <tr>
                {columns.map((col) => (
                  <th key={col} className="whitespace-nowrap px-4 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {isLoading ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-6 text-center text-zinc-500">
                    Loading vehicles…
                  </td>
                </tr>
              ) : !cars?.length ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-6 text-center text-zinc-500">
                    No vehicles in the database.
                  </td>
                </tr>
              ) : (
                cars.map((car) => (
                  <tr key={car.id} className="text-zinc-200 hover:bg-zinc-900/60">
                    <td className={cell}>{car.make ?? "—"}</td>
                    <td className={cell}>{car.model ?? "—"}</td>
                    <td className={`${cell} tabular-nums`}>{car.year ?? "—"}</td>
                    <td className={`${cell} tabular-nums`}>{fmt(car.mileage, number)}</td>
                    <td className={`${cell} tabular-nums`}>{fmt(car.purchaseMileage, number)}</td>
                    <td className={`${cell} tabular-nums`}>{fmt(car.purchasePrice, currency)}</td>
                    <td className={`${cell} tabular-nums`}>{car.purchaseDate ?? "—"}</td>
                    <td className={cell}>{car.owner}</td>
                    <td className={cell}>{car.vehicleType ?? "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
