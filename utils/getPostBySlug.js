export const getPostBySlug = async (slug) => {
  const params = {
    query: `
      query PostBySlug($slug: ID!) {
        post(id: $slug, idType: SLUG) {
          id
          databaseId
          title
          slug
          uri
          date
          content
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
    `,
    variables: {
      slug,
    },
  };

  const response = await fetch(process.env.WP_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Erreur HTTP lors de la récupération de l'article : ${response.status}`
    );
  }

  const data = await response.json();

  if (data.errors) {
    console.error("GraphQL errors:", data.errors);
  }

  return data?.data?.post || null;
};