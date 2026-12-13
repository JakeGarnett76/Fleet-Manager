import { createSlice } from "@reduxjs/toolkit";

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  mileage: number;
  purchaseMileage: number;
  purchasePrice: number;
  purchaseDate: string;
  owner: string;
  vehicleType: string;
}

export interface CarsState {
  items: Car[];
}

const initialState: CarsState = {
  items: [
    { id: 1, make: "Toyota", model: "Camry", year: 2020, mileage: 45210, purchaseMileage: 12000, purchasePrice: 24500, purchaseDate: "2021-03-15", owner: "John Smith", vehicleType: "Sedan" },
    { id: 2, make: "Ford", model: "F-150", year: 2019, mileage: 68340, purchaseMileage: 30500, purchasePrice: 32000, purchaseDate: "2020-07-22", owner: "Maria Garcia", vehicleType: "Truck" },
    { id: 3, make: "Honda", model: "CR-V", year: 2021, mileage: 28900, purchaseMileage: 5200, purchasePrice: 27800, purchaseDate: "2021-11-02", owner: "David Lee", vehicleType: "SUV" },
    { id: 4, make: "Chevrolet", model: "Express", year: 2018, mileage: 91450, purchaseMileage: 40100, purchasePrice: 21000, purchaseDate: "2019-05-10", owner: "Sarah Johnson", vehicleType: "Van" },
    { id: 5, make: "Tesla", model: "Model 3", year: 2022, mileage: 15600, purchaseMileage: 0, purchasePrice: 41990, purchaseDate: "2022-02-28", owner: "Michael Brown", vehicleType: "Sedan" },
  ],
};

const carsSlice = createSlice({
  name: "cars",
  initialState,
  reducers: {},
});

export default carsSlice.reducer;
