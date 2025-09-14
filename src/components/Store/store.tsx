import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice'; // переименуйте файл

export const store = configureStore({
  reducer: {
    cart: cartReducer, // изменено с counter на cart
  },
});

// Типы для работы с хранилищем
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;