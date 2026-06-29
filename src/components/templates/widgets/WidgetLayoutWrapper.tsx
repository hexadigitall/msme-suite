import type { WidgetLayout } from "~/data/widgets/types";

interface Props {
  layout?: WidgetLayout;
  children: React.ReactNode;
}

export function WidgetLayoutWrapper({ layout, children }: Props) {
  if (!layout) return <>{children}</>;

  const classes = ["w-full"];

  switch (layout.width) {
    case "wide":
      classes.push("max-w-5xl mx-auto");
      break;
    case "narrow":
      classes.push("max-w-3xl mx-auto");
      break;
    case "container":
      classes.push("max-w-7xl mx-auto");
      break;
  }

  switch (layout.alignment) {
    case "center":
      classes.push("text-center");
      break;
    case "right":
      classes.push("text-right");
      break;
  }

  return <div className={classes.join(" ")}>{children}</div>;
}
