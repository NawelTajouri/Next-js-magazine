import { mapFooterWidgets } from "./mapFooterWidgets";

export const getFooter = async () => {
  const params = {
    query: `
      query GetCategory {
  footerSettings {
    widgetsFooter {
      aboutWidgetWithLogo {
        widgetDescription
        widgetLogo {
          uri
          sourceUrl
        }
      }
      aboutWidgetWithTitle {
        widgetDescription
        widgetTitle
      }
      widgetCategories {
        label
        destination {
          uri
        }
      }
      widgetLastPosts {
        postWidget {
          ... on Post {
            id
            title(format: RENDERED)
            uri
          }
        }
      }
      widgetLinks {
        destination {
          ... on Page {
            id
            uri
          }
        }
        label
      }
      copyrightItems {
        label
        destination {
          ... on Page {
            id
            uri
          }
        }
      }
    }
  }
}
    `,
  };

  const response = await fetch(process.env.WP_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  const { data } = await response.json();

  const widgetsFooter = data.footerSettings.widgetsFooter;

  // console.log(
  //   JSON.stringify(widgetsFooter, null, 2)
  // );

  return {
    mainFooterWidgets: mapFooterWidgets(widgetsFooter),
  };
};