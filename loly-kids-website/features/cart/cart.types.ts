// cart.types.ts
export interface CartItem {
  id: string;
  itemType: string;
  productId: string | null;
  variantId: string | null;
  packageOfferId: string | null;
  name: string;
  size: string | null;
  color: string | null;
  imageCardUrl: string | null;
  quantity: number;
  originalTotal: number;
  payableTotal: number;
  availableStock: number;
  issues: unknown[]; // send me an example to type it
}

export interface Cart {
  cartId: string | null; // null when the cart is empty
  items: CartItem[];
  totalItemsCount: number;
  subtotal: number;
  discountTotal: number;
  payableTotal: number;
  depositTotal: number;
  totalWeightInGrams: number;
  requiresCustomDelivery: boolean; // add this
  hasBlockingIssues: boolean;
}

export interface AddCartItemBody {
  itemType: number;
  productId: string | null;
  variantId: string | null;
  packageOfferId: string | null;
  quantity: number;
}