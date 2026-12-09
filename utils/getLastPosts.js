export const getLastPosts = async (postsNumber = 2) => {
  const params = {
    query: `
      query PostsQuery($last: Int) {
        posts(last: $last) {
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
    `,
    variables: {
      last: Number(postsNumber),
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
      `Erreur HTTP lors de la récupération des articles : ${response.status}`,
    );
  }

  const data = await response.json();

  if (data.errors) {
    console.error("GraphQL errors:", data.errors);
    throw new Error("Erreur lors de la récupération des articles");
  }

  return data?.data?.posts?.nodes || [];
};
