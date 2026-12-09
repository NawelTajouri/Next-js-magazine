import { v4 as uuid } from "uuid";

export const mapFooterWidgets = (widgetsFooter) => {
  return {
    id: uuid(),

    aboutWidgetWithLogo: (widgetsFooter.aboutWidgetWithLogo || []).map(
      (widget) => ({
        id: uuid(),
        widgetLogo: widget.widgetLogo?.sourceUrl,
        widgetDescription: widget.widgetDescription,
      })
    ),

    aboutWidgetWithTitle: (widgetsFooter.aboutWidgetWithTitle || []).map(
      (widget) => ({
        id: uuid(),
        widgetTitle: widget.widgetTitle,
        widgetDescription: widget.widgetDescription,
      })
    ),

    widgetCategories: (widgetsFooter.widgetCategories || []).map(
      (category) => ({
        id: uuid(),
        label: category.label,
        destination: category.destination?.uri,
      })
    ),

    widgetLastPosts: (widgetsFooter.widgetLastPosts || []).map(
      (widget) =>
        (widget.postWidget || []).map((post) => ({
          id: post.id || uuid(),
          title: post.title,
          destination: post.uri,
        }))
    ).flat(),

    widgetLinks: (widgetsFooter.widgetLinks || []).map((link) => ({
      id: uuid(),
      label: link.label,
      destination: link.destination?.uri,
    })),
    copyrightItems : (widgetsFooter.copyrightItems  || []).map((copyright) => ({
      id: uuid(),
      label: copyright.label,
      destination: copyright.destination?.uri,
    })),
  };
};