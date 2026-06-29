import type { PageWidget } from "~/data/widgets/types";
import { WidgetRenderer } from "./WidgetRenderer";
import { WidgetLayoutWrapper } from "./WidgetLayoutWrapper";

interface WidgetPageRendererProps {
  widgets: PageWidget[];
}

export function WidgetPageRenderer({ widgets }: WidgetPageRendererProps) {
  return (
    <div className="space-y-24 py-16">
      {widgets.length === 0 ? (
        <div className="text-center py-24 text-gray-500">
          <p className="text-lg">No widgets yet. Add one from the editor.</p>
        </div>
      ) : (
        widgets.map((widget) => (
          <WidgetLayoutWrapper key={widget.id} layout={widget.layout}>
            <WidgetRenderer type={widget.type} data={widget.data} />
          </WidgetLayoutWrapper>
        ))
      )}
    </div>
  );
}
