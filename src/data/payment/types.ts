export interface MerchantPaymentSettings {
  paystackPublicKey: string;
}

export function defaultPaymentSettings(): MerchantPaymentSettings {
  return {
    paystackPublicKey: "",
  };
}

export const PAYMENT_STORAGE_KEY_PREFIX = "payment-";
