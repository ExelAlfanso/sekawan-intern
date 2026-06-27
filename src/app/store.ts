import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import authReducer from "#/features/auth/store/auth-slice.ts";
import filterReducer from "#/features/restaurants/store/filter-slice.ts";

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    auth: authReducer,
  },
});

// Persist auth state to localStorage
store.subscribe(() => {
  if (typeof localStorage === "undefined") {
    return;
  }

  const { auth } = store.getState();
  localStorage.setItem("auth", JSON.stringify(auth));
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
