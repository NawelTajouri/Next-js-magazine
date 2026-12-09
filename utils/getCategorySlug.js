export const getCategorySlug = async (slug, after = null, first = 2) => {
  const normalizedAfter =
    typeof after === "string" && after.length > 0 ? after : null;

  const query = `
    query GetCategory($slug: ID!, $after: String, $first: Int!) {
      category(id: $slug, idType: SLUG) {
        name
        slug
        description
        posts(first: $first, after: $after) {
          nodes {
            id
            databaseId
            title
            slug
            date
            excerpt
            featuredImage {
              node {
                sourceUrl
                altText
              }
            }
            author {
              node {
                name
              }
            }
          }
          pageInfo {
            hasNextPage
            endCursor
            offsetPagination {
              total
              hasPrevious
              hasMore
            }
          }
        }
      }
    }
  `;

  const response = await fetch(process.env.WP_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: {
        slug,
        after: normalizedAfter,
        first,
      },
    }),
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération de la catégorie");
  }

  const result = await response.json();

  if (result.errors) {
    console.error("GraphQL errors:", result.errors);
    throw new Error("Erreur GraphQL");
  }

  return result.data?.category;
};