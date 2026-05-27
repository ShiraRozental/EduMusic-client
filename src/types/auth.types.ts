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
  userID: number;
  id: string;
  fullName: string;
  myTeacherID: number;
  role: "admin" | "student";
}

export interface AuthResponseDto {
  token: string;
  user: object;
  role: "admin" | "student";
  fullName: string;
}
