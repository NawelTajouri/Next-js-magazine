import { notFound } from "next/navigation";
import { getPostBySlug } from "utils/getPostBySlug";
import { getSeo } from "utils/getSeo";

export default async function PostPage({ params }) {
  const { slug } = await params;

  // [...slug] retourne toujours un tableau
  const postSlug = Array.isArray(slug) ? slug.at(-1) : slug;

  // Évite de traiter les requêtes Chrome DevTools
  if (
    postSlug === "com.chrome.devtools.json" ||
    postSlug === "appspecific"
  ) {
    notFound();
  }

  const post = await getPostBySlug(postSlug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto container px-6 py-12">
      <article>
        <h1 className="mb-6 text-4xl font-bold">
          {post.title}
        </h1>

        {post.date && (
          <time
            dateTime={post.date}
            className="mb-8 block text-sm text-gray-500"
          >
            {new Date(post.date).toLocaleDateString("fr-FR")}
          </time>
        )}

        {post.featuredImage?.node?.sourceUrl && (
          <div className="relative mb-8 h-[500px] w-full">
            <img
              src={post.featuredImage.node.sourceUrl}
              alt={
                post.featuredImage.node.altText || post.title
              }
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{
            __html: post.content,
          }}
        ></div>
      </article>
    </main>
  );
}

export async function generateMetadata({params}) {
    const { slug } = await params;

  // [...slug] retourne toujours un tableau
  const postSlug = Array.isArray(slug) ? slug.at(-1) : slug;

  // Évite de traiter les requêtes Chrome DevTools
  if (
    postSlug === "com.chrome.devtools.json" ||
    postSlug === "appspecific"
  ) {
    notFound();
  }

    const seo = await getSeo(postSlug );
    // slug name of folder [...slug] if floder name is [...jim] use params.jim.join("/")
    return {
        title: seo?.title || "",
        description: seo?.metaDesc || "",
    }
}