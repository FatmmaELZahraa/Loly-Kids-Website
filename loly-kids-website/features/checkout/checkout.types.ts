// checkout.types.ts
export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  requiresManualPaymentConfirmation: boolean;
  displayOrder: number;
}

export interface CheckoutBody {
  addressId: string | null;
  paymentMethodId: string;
  guest: {
    fullName: string;
    phone: string;
    email: string | null;
    governorate: string;
    district: string;
    street: string;
    whatsAppPhone: string | null;
    countryCode: string | null;
  } | null;
}
export interface CheckoutPreview {
  addressId: string | null;
  deliveryNotice: string | null;
  deliveryTier: string;
  subtotal: number;
  discountTotal: number;
  depositTotal: number;
  payableTotal: number;
  hasBlockingIssues: boolean;
}
export interface Order {
  id: string;
  orderNumber: string;
  isGuestOrder: boolean;
  customerName: string;
  orderStatus: string;
  paymentStatus: string;
  paymentMethodName: string;
  subtotal: number;
  discountTotal: number;
  depositTotal: number;
  payableTotal: number;
  shippingAddress: {
    governorate: string;
    district: string;
    street: string;
    whatsAppPhone: string | null;
  };
  createdAt: string;
}