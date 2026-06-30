import { createContext, useContext } from "react";

export interface PaymentContextValue {
  merchantPublicKey: string;
}

const PaymentCtx = createContext<PaymentContextValue>({ merchantPublicKey: "" });

export const PaymentProvider = PaymentCtx.Provider;

export function useMerchantKey(): string {
  return useContext(PaymentCtx).merchantPublicKey;
}
