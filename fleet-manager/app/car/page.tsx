"use client";

import { useAppSelector } from "@/redux/hooks";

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

export default function CarPage() {
  const cars = useAppSelector((state) => state.cars.items);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-zinc-100">Cars</h2>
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
            {cars.map((car) => (
              <tr key={car.id} className="text-zinc-200 hover:bg-zinc-900/60">
                <td className="whitespace-nowrap px-4 py-3">{car.make}</td>
                <td className="whitespace-nowrap px-4 py-3">{car.model}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{car.year}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{number.format(car.mileage)}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{number.format(car.purchaseMileage)}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{currency.format(car.purchasePrice)}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{car.purchaseDate}</td>
                <td className="whitespace-nowrap px-4 py-3">{car.owner}</td>
                <td className="whitespace-nowrap px-4 py-3">{car.vehicleType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
