// src/features/auth/authSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthResponseDto, UserDto } from '../../types/auth.types'; // שימוש ב-UserDto המאוחד מהארכיטקטורה

interface AuthState {
  accessToken: string | null;            
  role: "admin" | "student" | null;      
  userId: string | null;                
  user: UserDto | null;                 
  isAuthenticated: boolean;
}

// helper function to safely parse the stored user from localStorage
const getStoredUser = (): UserDto | null => {
  const storedUser = localStorage.getItem('user');
  if (!storedUser) return null;
  try {
    return JSON.parse(storedUser) as UserDto;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  accessToken: localStorage.getItem('accessToken'),
  role: localStorage.getItem('role') as "admin" | "student" | null,
  userId: localStorage.getItem('userId'),
  user: getStoredUser(),
  isAuthenticated: !!localStorage.getItem('accessToken'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<AuthResponseDto>) {
    // map the AuthResponseDto to the AuthState
      state.accessToken = action.payload.accessToken;      
      state.role = action.payload.user.role;                
      state.userId = action.payload.user.id;                
      state.user = action.payload.user;                     
      state.isAuthenticated = true;                        
      
      // save to localStorage for persistence
      localStorage.setItem('accessToken', action.payload.accessToken);
      localStorage.setItem('role', action.payload.user.role);
      localStorage.setItem('userId', action.payload.user.id);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    logout(state) {
    // clear the state and localStorage on logout
      state.accessToken = null;
      state.role = null;
      state.userId = null;
      state.user = null;
      state.isAuthenticated = false;
      
      localStorage.removeItem('accessToken');
      localStorage.removeItem('role');
      localStorage.removeItem('userId');
      localStorage.removeItem('user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions; // [cite: 261]
export default authSlice.reducer; // [cite: 262]