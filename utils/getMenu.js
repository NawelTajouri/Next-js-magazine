import { mapMainMenuItems } from "./mapMainMenuItems";

export const getMenu = async () => {
  const params = {
  query: `
    query MenuQuery {
  acfOptionsMainMenu {
    mainMenu {
      menuItems {
        items {
          label
          destination {
            ... on Page {
              uri
            }
          }
        }
        menuItem {
          label
          destination {
            ... on Page {
              uri
            }
          }
        }
      }
      categoriesItems {
        categories {
          label
          destination {
            uri
          }
        }
        categoryItem {
          label
          destination {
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

  const mainMenu = data.acfOptionsMainMenu.mainMenu;

//   console.log(
//   JSON.stringify(data.acfOptionsMainMenu.mainMenu, null, 2)
// );

return {
  mainMenuItems: mapMainMenuItems(mainMenu.menuItems),
  categoriesMenuItems: mainMenu.categoriesItems.map((item) => ({
    label: item.categoryItem.label,
    destination: item.categoryItem.destination.uri,
  })),
};
};
