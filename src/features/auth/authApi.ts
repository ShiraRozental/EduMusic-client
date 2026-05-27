// src/features/auth/authApi.ts
import { apiSlice } from '../../api/apiSlice'; 
import type { AuthResponseDto, AdminLoginDto, StudentLoginDto, AdminRegisterDto } from '../../types/auth.types'; 

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 1. login admin
    loginAdmin: builder.mutation<AuthResponseDto, AdminLoginDto>({
      query: (credentials) => ({
        url: '/auth/login-admin', // תואם ל-Endpoint בשרת C#
        method: 'POST',
        body: credentials,
      }),
    }),

    // 2. login student
    loginStudent: builder.mutation<AuthResponseDto, StudentLoginDto>({ 
      query: (credentials) => ({
        url: '/auth/login-student', 
        method: 'POST',
        body: credentials,
      }),
    }),

    // 3. register admin
    registerAdmin: builder.mutation<AuthResponseDto, AdminRegisterDto>({
      query: (userData) => ({
        url: '/auth/register-admin',
        method: 'POST',
        body: userData,
      }),
    }),
  }),
});

// exporting the auto-generated hooks for the endpoints
export const {
  useLoginAdminMutation,
  useLoginStudentMutation,
  useRegisterAdminMutation,
} = authApi;