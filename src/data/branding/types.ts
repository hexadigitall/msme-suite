export interface BrandSettings {
  businessName: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export function defaultBrandSettings(): BrandSettings {
  return {
    businessName: "",
    tagline: "",
    logoUrl: "",
    email: "",
    phone: "",
    address: "",
    primaryColor: "",
    secondaryColor: "",
    accentColor: "",
  };
}

export const STORAGE_KEY_PREFIX = "branding-";
