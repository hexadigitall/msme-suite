import type { TemplateContent, SectionContent } from "./types";
import modernBistro from "./restaurant/modern-bistro";
import fineDining from "./restaurant/fine-dining";
import rusticTavern from "./restaurant/rustic-tavern";
import barNightlife from "./restaurant/bar-nightlife";
import neighborhoodCafe from "./restaurant/neighborhood-cafe";
import ecommerceMinimal from "./ecommerce/minimal";
import ecommerceBold from "./ecommerce/bold";
import ecommerceClassic from "./ecommerce/classic";
import ecommerceMarketplace from "./ecommerce/marketplace";
import ecommerceFlash from "./ecommerce/flash";
import fashionBoutique from "./fashion/boutique";
import fashionEditorial from "./fashion/editorial";
import fashionLuxury from "./fashion/luxury";
import fashionMinimalChic from "./fashion/minimal-chic";
import fashionUrban from "./fashion/urban";
import portfolioMinimal from "./portfolio/minimal";
import portfolioMasonry from "./portfolio/masonry";
import portfolioDark from "./portfolio/dark";
import portfolioPlayful from "./portfolio/playful";
import portfolioEditorial from "./portfolio/editorial";
import inclusive from "./special-ed/inclusive";
import therapy from "./special-ed/therapy";
import earlyIntervention from "./special-ed/early-intervention";
import languageAcademy from "./language/language-academy";
import culturalExchange from "./language/cultural-exchange";
import immersionLanguage from "./language/immersion";
import hairSalon from "./beauty/hair-salon";
import barber from "./beauty/barber";
import makeup from "./beauty/makeup";
import nails from "./beauty/nails";
import spaWellness from "./beauty/spa-wellness";
import esthetician from "./beauty/esthetician";
import browLash from "./beauty/brow-lash";
import unisexSalon from "./beauty/unisex-salon";
import digitalProductsClean from "./digital-products/clean";
import digitalProductsPremium from "./digital-products/premium";
import digitalProductsPlayful from "./digital-products/playful";
import digitalProductsAcademic from "./digital-products/academic";
import digitalProductsCommunity from "./digital-products/community";
import healthcareCleanClinical from "./healthcare/clean-clinical";
import healthcareWarmCare from "./healthcare/warm-care";
import healthcareModernMed from "./healthcare/modern-med";
import healthcareHolistic from "./healthcare/holistic";
import healthcareWellnessSpa from "./healthcare/wellness-spa";
import educationCreche from "./education/creche";
import educationPrimary from "./education/primary";
import educationSecondary from "./education/secondary";
import educationBoarding from "./education/boarding";
import educationPolytechnic from "./education/polytechnic";
import educationTutor from "./education/tutor";
import educationInternational from "./education/international";
import educationOnline from "./education/online";
import liberalArts from "./university/liberal-arts";
import research from "./university/research";
import communityCollege from "./university/community-college";
import business from "./university/business";
import onlineUniversity from "./university/online-university";
import musicAcademy from "./music-arts/music-academy";
import dance from "./music-arts/dance";
import fineArts from "./music-arts/fine-arts";
import performingArts from "./music-arts/performing-arts";
import artWorkshop from "./music-arts/art-workshop";
import testPrep from "./exam-prep/test-prep";
import studyHub from "./exam-prep/study-hub";
import coaching from "./exam-prep/coaching";
import farmDirect from "./food-grocery/farm-direct";
import bulkFood from "./food-grocery/bulk-food";
import cookedFood from "./food-grocery/cooked-food";
import bakery from "./food-grocery/bakery";
import freshProduce from "./food-grocery/fresh-produce";
import frozenFoods from "./food-grocery/frozen-foods";
import catering from "./food-grocery/catering";
import mealPrep from "./food-grocery/meal-prep";
import bulkClothing from "./wholesale/bulk-clothing";
import clothesBale from "./wholesale/clothes-bale";
import fabrics from "./wholesale/fabrics";
import generalWholesale from "./wholesale/general-wholesale";
import b2bSupply from "./wholesale/b2b-supply";
import cobbler from "./services/cobbler";
import tailoring from "./services/tailoring";
import repairShop from "./services/repair-shop";
import homeServices from "./services/home-services";
import laundry from "./services/laundry";

type ContentKey = string; // e.g. "restaurant/modern-bistro"

const defaultContents: Record<ContentKey, TemplateContent> = {
  "restaurant/modern-bistro": modernBistro as TemplateContent,
  "restaurant/fine-dining": fineDining as TemplateContent,
  "restaurant/rustic": rusticTavern as TemplateContent,
  "restaurant/bar-nightlife": barNightlife as TemplateContent,
  "restaurant/cafe": neighborhoodCafe as TemplateContent,
  "ecommerce/minimal": ecommerceMinimal as TemplateContent,
  "ecommerce/bold": ecommerceBold as TemplateContent,
  "ecommerce/classic": ecommerceClassic as TemplateContent,
  "ecommerce/marketplace": ecommerceMarketplace as TemplateContent,
  "ecommerce/flash": ecommerceFlash as TemplateContent,
  "fashion/boutique": fashionBoutique as TemplateContent,
  "fashion/editorial": fashionEditorial as TemplateContent,
  "fashion/luxury": fashionLuxury as TemplateContent,
  "fashion/minimal-chic": fashionMinimalChic as TemplateContent,
  "fashion/urban": fashionUrban as TemplateContent,
  "portfolio/minimal": portfolioMinimal as TemplateContent,
  "portfolio/masonry": portfolioMasonry as TemplateContent,
  "portfolio/dark": portfolioDark as TemplateContent,
  "portfolio/playful": portfolioPlayful as TemplateContent,
  "portfolio/editorial": portfolioEditorial as TemplateContent,
  "digital-products/clean": digitalProductsClean as TemplateContent,
  "digital-products/premium": digitalProductsPremium as TemplateContent,
  "digital-products/playful": digitalProductsPlayful as TemplateContent,
  "digital-products/academic": digitalProductsAcademic as TemplateContent,
  "digital-products/community": digitalProductsCommunity as TemplateContent,
  "healthcare/clean-clinical": healthcareCleanClinical as TemplateContent,
  "healthcare/warm-care": healthcareWarmCare as TemplateContent,
  "healthcare/modern-med": healthcareModernMed as TemplateContent,
  "healthcare/holistic": healthcareHolistic as TemplateContent,
  "healthcare/wellness-spa": healthcareWellnessSpa as TemplateContent,
  "education/creche": educationCreche as TemplateContent,
  "education/primary": educationPrimary as TemplateContent,
  "education/secondary": educationSecondary as TemplateContent,
  "education/boarding": educationBoarding as TemplateContent,
  "education/polytechnic": educationPolytechnic as TemplateContent,
  "education/tutor": educationTutor as TemplateContent,
  "education/international": educationInternational as TemplateContent,
  "education/online": educationOnline as TemplateContent,
  "university/liberal-arts": liberalArts as TemplateContent,
  "university/research": research as TemplateContent,
  "university/community-college": communityCollege as TemplateContent,
  "university/business": business as TemplateContent,
  "university/online-university": onlineUniversity as TemplateContent,
  "music-arts/music-academy": musicAcademy as TemplateContent,
  "music-arts/dance": dance as TemplateContent,
  "music-arts/fine-arts": fineArts as TemplateContent,
  "music-arts/performing-arts": performingArts as TemplateContent,
  "music-arts/art-workshop": artWorkshop as TemplateContent,
  "exam-prep/test-prep": testPrep as TemplateContent,
  "exam-prep/study-hub": studyHub as TemplateContent,
  "exam-prep/coaching": coaching as TemplateContent,
  "special-ed/inclusive": inclusive as TemplateContent,
  "special-ed/therapy": therapy as TemplateContent,
  "special-ed/early-intervention": earlyIntervention as TemplateContent,
  "language/language-academy": languageAcademy as TemplateContent,
  "language/cultural-exchange": culturalExchange as TemplateContent,
  "language/immersion": immersionLanguage as TemplateContent,
  "beauty/hair-salon": hairSalon as TemplateContent,
  "beauty/barber": barber as TemplateContent,
  "beauty/makeup": makeup as TemplateContent,
  "beauty/nails": nails as TemplateContent,
  "beauty/spa-wellness": spaWellness as TemplateContent,
  "beauty/esthetician": esthetician as TemplateContent,
  "beauty/brow-lash": browLash as TemplateContent,
  "beauty/unisex-salon": unisexSalon as TemplateContent,
  "food-grocery/farm-direct": farmDirect as TemplateContent,
  "food-grocery/bulk-food": bulkFood as TemplateContent,
  "food-grocery/cooked-food": cookedFood as TemplateContent,
  "food-grocery/bakery": bakery as TemplateContent,
  "food-grocery/fresh-produce": freshProduce as TemplateContent,
  "food-grocery/frozen-foods": frozenFoods as TemplateContent,
  "food-grocery/catering": catering as TemplateContent,
  "food-grocery/meal-prep": mealPrep as TemplateContent,
  "wholesale/bulk-clothing": bulkClothing as TemplateContent,
  "wholesale/clothes-bale": clothesBale as TemplateContent,
  "wholesale/fabrics": fabrics as TemplateContent,
  "wholesale/general-wholesale": generalWholesale as TemplateContent,
  "wholesale/b2b-supply": b2bSupply as TemplateContent,
  "services/cobbler": cobbler as TemplateContent,
  "services/tailoring": tailoring as TemplateContent,
  "services/repair-shop": repairShop as TemplateContent,
  "services/home-services": homeServices as TemplateContent,
  "services/laundry": laundry as TemplateContent,
};

const overrides = new Map<ContentKey, Partial<TemplateContent>>();

export function getContent(
  category: string,
  variantId: string,
): TemplateContent | null {
  const key = `${category}/${variantId}`;
  const defaults = defaultContents[key];
  if (!defaults) return null;
  const override = overrides.get(key);
  if (!override) return defaults;
  const merged: TemplateContent = {};
  const allSectionKeys = new Set([
    ...Object.keys(defaults),
    ...Object.keys(override),
  ]);
  for (const sectionKey of allSectionKeys) {
    merged[sectionKey] = {
      ...((defaults as Record<string, unknown>)[sectionKey] as Record<
        string,
        unknown
      > ?? {}),
      ...((override as Record<string, unknown>)[sectionKey] as Record<
        string,
        unknown
      > ?? {}),
    };
  }
  return merged;
}

export function setContent(
  category: string,
  variantId: string,
  sections: Record<string, SectionContent>,
): void {
  const key = `${category}/${variantId}`;
  overrides.set(key, sections);
}

export function getContentKeys(): ContentKey[] {
  return Object.keys(defaultContents);
}

export function getAllContentDefaults(
  category: string,
  variantId: string,
): TemplateContent | null {
  const key = `${category}/${variantId}`;
  return defaultContents[key] ?? null;
}
