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
}

export interface AdminDto {
  adminID: number;
  email: string;
  fullName: string;
  imageUrl?: string;
}

export interface AuthResponseDto {
  token: string;
  user: UserDto | AdminDto; 
  role: string;
  fullName: string;
}