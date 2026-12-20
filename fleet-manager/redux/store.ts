import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { carsApi } from "./features/cars/carsApi";

// Built once at module scope: combineReducers calls Math.random() while it
// validates reducers, which Next.js prerendering rejects inside render.
const rootReducer = combineReducers({
  [carsApi.reducerPath]: carsApi.reducer,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(carsApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
