import type { WidgetData, WidgetType } from "~/data/widgets/types";
import { Renderer as HeroRenderer } from "./hero";
import { Renderer as TextBlockRenderer } from "./text-block";
import { Renderer as ImageRenderer } from "./image";
import { Renderer as GalleryRenderer } from "./gallery";
import { Renderer as VideoRenderer } from "./video";
import { Renderer as ButtonRenderer } from "./button";
import { Renderer as FeaturesRenderer } from "./features";
import { Renderer as TestimonialsRenderer } from "./testimonials";
import { Renderer as PricingRenderer } from "./pricing";
import { Renderer as MenuRenderer } from "./menu";
import { Renderer as DividerRenderer } from "./divider";
import { Renderer as FormRenderer } from "./form";
import { Renderer as LinkListRenderer } from "./link-list";
import { Renderer as LogoRenderer } from "./logo";
import { Renderer as SocialRenderer } from "./social";
import { Renderer as GridRenderer } from "./grid";
import { Renderer as GroupRenderer } from "./group";
import { Renderer as TypographyRenderer } from "./typography";
import { Renderer as PayButtonRenderer } from "./pay-button";

interface WidgetRendererProps {
  type: WidgetType;
  data: WidgetData;
}

export function WidgetRenderer({ type, data }: WidgetRendererProps) {
  switch (type) {
    case "hero":
      return <HeroRenderer data={data} />;
    case "text-block":
      return <TextBlockRenderer data={data} />;
    case "image":
      return <ImageRenderer data={data} />;
    case "gallery":
      return <GalleryRenderer data={data} />;
    case "video":
      return <VideoRenderer data={data} />;
    case "button":
      return <ButtonRenderer data={data} />;
    case "features":
      return <FeaturesRenderer data={data} />;
    case "testimonials":
      return <TestimonialsRenderer data={data} />;
    case "pricing":
      return <PricingRenderer data={data} />;
    case "menu":
      return <MenuRenderer data={data} />;
    case "divider":
      return <DividerRenderer data={data} />;
    case "form":
      return <FormRenderer data={data} />;
    case "link-list":
      return <LinkListRenderer data={data} />;
    case "logo":
      return <LogoRenderer data={data} />;
    case "social":
      return <SocialRenderer data={data} />;
    case "grid":
      return <GridRenderer data={data} />;
    case "group":
      return <GroupRenderer data={data} />;
    case "typography":
      return <TypographyRenderer data={data} />;
    case "pay-button":
      return <PayButtonRenderer data={data} />;
    default:
      return null;
  }
}
