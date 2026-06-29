import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

type TemplateComponent = React.ComponentType<{
  category: TemplateCategory;
  variant: TemplateVariant;
}>;

const registry: Record<string, Record<string, TemplateComponent>> = {};

export function registerTemplate(category: string, variant: string, component: TemplateComponent) {
  if (!registry[category]) registry[category] = {};
  registry[category][variant] = component;
}

export function getTemplateComponent(category: string, variant: string): TemplateComponent | undefined {
  return registry[category]?.[variant];
}
