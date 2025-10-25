import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

// C'est ici qu'on "branche" Redux à notre app
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  devTools: true,
});
