// src/types/auth.types.ts

export interface StudentLoginDto {
  id: string; 
}

export interface AdminLoginDto {
  email: string;
  password: string;
}

export interface AdminRegisterDto {
  email: string;
  password: string;
  id: string;
  fullName: string;
}

export interface UserDto {
  id: string;
  role: "admin" | "student";
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: UserDto;
}