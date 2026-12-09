const POSTS_QUERY = `
  query PostsQuery(
    $categoryId: Int!
    $orderBy: OrderEnum!
    $postsNumber: Int!
  ) {
    posts(
      first: $postsNumber
      where: {
        categoryId: $categoryId
        orderby: { field: DATE, order: $orderBy }
      }
    ) {
      nodes {
        id
        databaseId
        title
        slug
        uri
        date
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        categories {
          nodes {
            id
            name
            slug
            uri
          }
        }
        author {
          node {
            name
          }
        }
        seo {
          title
          metaDesc
        }
      }
    }
  }
`;

export const getPostsByCategory = async ({
  categoryId,
  postsNumber = 10,
  orderBy = "DESC",
}) => {
  const catId = Number(categoryId);

  // Évite d'envoyer une requête invalide (NaN, 0, undefined...)
  if (!Number.isInteger(catId) || catId <= 0) {
    console.warn("getPosts : categoryId invalide :", categoryId);
    return [];
  }

  const order = String(orderBy).toUpperCase() === "ASC" ? "ASC" : "DESC";

  const response = await fetch(process.env.WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: POSTS_QUERY,
      variables: {
        categoryId: catId,
        orderBy: order,
        postsNumber: Number(postsNumber) || 10,
      },
    }),
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(
      `Erreur HTTP lors de la récupération des articles : ${response.status}`
    );
  }

  const data = await response.json();
  // console.log("DATA BY CAT", data)

  if (data.errors) {
    console.error("GraphQL errors:", data.errors);
    throw new Error("Erreur lors de la récupération des articles");
  }

  return data?.data?.posts?.nodes || [];
};