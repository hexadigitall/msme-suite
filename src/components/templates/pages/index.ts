import PageAbout from "./PageAbout";
import PageContact from "./PageContact";
import PageServices from "./PageServices";
import PageGallery from "./PageGallery";
import PageFAQ from "./PageFAQ";
import PageBlog from "./PageBlog";
import PageGeneric from "./PageGeneric";

export const pageComponents: Record<string, React.ComponentType<{ category: any; variant: any }>> = {
  about: PageAbout,
  contact: PageContact,
  services: PageServices,
  gallery: PageGallery,
  faq: PageFAQ,
  blog: PageBlog,
  default: PageGeneric,
};

export function getPageComponent(slug: string) {
  return pageComponents[slug] || PageGeneric;
}
