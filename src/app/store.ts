import { configureStore, isRejectedWithValue, type Middleware } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice';
import authReducer, { logout } from '../features/auth/authSlice';
import songsReducer from "../features/songs/songsSlice";

// מידלוור לטיפול בשגיאות גלובליות
export const globalErrorMiddleware: Middleware = ({ dispatch }) => (next) => (action) => {
  // בודקים אם הפעולה שנכשלה היא קריאת API
  if (isRejectedWithValue(action)) {
    const status = (action.payload as { status: number | string })?.status;

    switch (status) {
      case 401:
        console.warn('Unauthorized - מנתק אותך מהמערכת...');
        dispatch(logout());
        window.location.href = '/login';
        break;

      case 403:
        alert("שגיאת הרשאה: אין לך הרשאה לבצע את הפעולה הזו.");
        break;

      case 500:
        console.error('שרת שגיא (500)');
        break;
    }
  }

  return next(action);
};

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    songs: songsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware, globalErrorMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;