export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  countryCode: string;
  gender: number;
  birthDate: string; // YYYY-MM-DD
}

export type RegisterResponse = unknown;
export interface VerifyEmailRequest {
  token: string;
}
// Login
export interface LoginRequest {
  identifier: string; // email or phone
  password: string;
  countryCode: string | null;
}

export interface LoginResponse {
  user: {
    id: string;
    role: string;
    fullName: string;
    email: string;
    phone: string;
    emailVerified: boolean;
  };
}

export interface ResendVerificationRequest {
  identifier: string;
}
export interface ForgotPasswordRequest {
  identifier: string;
  countryCode: string | null;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface GoogleLoginRequest {
  idToken: string;
}