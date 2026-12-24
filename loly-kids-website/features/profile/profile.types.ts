export type UserRole = 'Customer' | 'Admin' | 'Support';

export interface CurrentUser {
  id: string;
  role: UserRole;
  fullName?: string;
  email?: string;
  phone?: string;
  emailVerified?: boolean;
  birthDate:string;
  gender:string
}
export interface AdminResponse{
  user:CurrentUser
}

export interface Address {
  id: string;
  governorate: string;
  district: string;
  street: string;
  whatsAppPhone: string;
  isDefault: boolean;
}

export interface AddressBody extends Omit<Address, 'id'> {
  userId: string;
  countryCode: string | null;
}