import { configureStore } from '@reduxjs/toolkit';
import customerReducer from './customerSlice';
import staffReducer from './staffSlice';
import appointmentReducer from './appointmentSlice';

export const store = configureStore({
  reducer: {
    customers: customerReducer,
    staff: staffReducer,
    appointments: appointmentReducer,
  },
});