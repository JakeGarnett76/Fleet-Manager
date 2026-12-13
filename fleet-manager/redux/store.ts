import { combineReducers, configureStore } from "@reduxjs/toolkit";
import carsReducer from "./features/cars/carsSlice";

// Built once at module scope: combineReducers calls Math.random() while it
// validates reducers, which Next.js prerendering rejects inside render.
const rootReducer = combineReducers({
  cars: carsReducer,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
