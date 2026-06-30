import type { ComponentType } from "react";
import type { WidgetData } from "~/data/widgets/types";
import { Editor as HeroEditor } from "~/components/templates/widgets/hero";
import { Editor as TextBlockEditor } from "~/components/templates/widgets/text-block";
import { Editor as ImageEditor } from "~/components/templates/widgets/image";
import { Editor as GalleryEditor } from "~/components/templates/widgets/gallery";
import { Editor as VideoEditor } from "~/components/templates/widgets/video";
import { Editor as ButtonEditor } from "~/components/templates/widgets/button";
import { Editor as FeaturesEditor } from "~/components/templates/widgets/features";
import { Editor as TestimonialsEditor } from "~/components/templates/widgets/testimonials";
import { Editor as PricingEditor } from "~/components/templates/widgets/pricing";
import { Editor as MenuEditor } from "~/components/templates/widgets/menu";
import { Editor as DividerEditor } from "~/components/templates/widgets/divider";
import { Editor as FormEditor } from "~/components/templates/widgets/form";
import { Editor as LinkListEditor } from "~/components/templates/widgets/link-list";
import { Editor as LogoEditor } from "~/components/templates/widgets/logo";
import { Editor as SocialEditor } from "~/components/templates/widgets/social";
import { Editor as GridEditor } from "~/components/templates/widgets/grid";
import { Editor as GroupEditor } from "~/components/templates/widgets/group";
import { Editor as TypographyEditor } from "~/components/templates/widgets/typography";
import { Editor as PayButtonEditor } from "~/components/templates/widgets/pay-button";

const editorMap: Record<string, ComponentType<{ data: WidgetData; onChange: (d: WidgetData) => void }>> = {
  hero: HeroEditor,
  "text-block": TextBlockEditor,
  image: ImageEditor,
  gallery: GalleryEditor,
  video: VideoEditor,
  button: ButtonEditor,
  features: FeaturesEditor,
  testimonials: TestimonialsEditor,
  pricing: PricingEditor,
  menu: MenuEditor,
  divider: DividerEditor,
  form: FormEditor,
  "link-list": LinkListEditor,
  logo: LogoEditor,
  social: SocialEditor,
  grid: GridEditor,
  group: GroupEditor,
  typography: TypographyEditor,
  "pay-button": PayButtonEditor,
};

export function getWidgetEditor(type: string): ComponentType<{ data: WidgetData; onChange: (d: WidgetData) => void }> | undefined {
  return editorMap[type];
}
