import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/auth.slice";

/**
 * Redux store configuration
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ["auth/login/fulfilled"],
      },
    }),
  devTools: import.meta.env.DEV,
});

/**
 * Type definitions for store
 */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
