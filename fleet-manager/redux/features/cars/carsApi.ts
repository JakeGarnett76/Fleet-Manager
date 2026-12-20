import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Shape returned by the Express API (server/index.mjs). Nullable columns in
// dbo.Vehicle come through as null.
export interface Car {
  id: number;
  make: string | null;
  model: string | null;
  year: number | null;
  mileage: number | null;
  purchaseMileage: number | null;
  purchasePrice: number | null;
  purchaseDate: string | null; // YYYY-MM-DD
  ownerId: number;
  owner: string;
  vehicleType: string | null;
}

export const carsApi = createApi({
  reducerPath: "carsApi",
  // Relative URL: Next.js rewrites /api/* to the Express server.
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Car"],
  endpoints: (build) => ({
    getCars: build.query<Car[], void>({
      query: () => "vehicles",
      providesTags: ["Car"],
    }),
  }),
});

export const { useGetCarsQuery } = carsApi;
