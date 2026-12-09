import Image from "next/image";
import Link from "next/link";

export const PostCard = ({ post }) => {
  const image = post.featuredImage?.node;
  const category = post.categories?.nodes?.[0];

  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
      
      
      <div className="p-5">
        {/* Image */}
      {image?.sourceUrl && (
        <div className="relative h-56 w-full overflow-hidden mb-5">
          <Image
            src={image.sourceUrl}
            alt={image.altText || post.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
        {/* Catégorie */}
        {category && (
          <Link href={category.uri} className="mb-3 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700">
          <span >
            {category.name}
          </span>
          </Link>
        )}

        {/* Titre */}
        <Link
          href={`/blog/${post.slug}`}
        >
          <h2 className="font-heading mb-3 text-xl font-bold leading-tight text-gray-900">
          {post.title}
        </h2>
        </Link>
        

        {/* Date */}
        {post.date && (
          <time
            dateTime={post.date}
            className="mb-3 block text-sm text-gray-500"
          >
            {new Date(post.date).toLocaleDateString("fr-FR")}
          </time>
        )}

        {/* Extrait */}
        {/* {post.excerpt && (
          <div
            className="font-body mb-4 line-clamp-3 text-sm leading-6 text-gray-600"
            dangerouslySetInnerHTML={{
              __html: post.excerpt,
            }}
          />
        )} */}

        {/* Lien */}
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center text-sm font-semibold text-primary transition-colors hover:text-blue-800"
        >
          Lire l&apos;article
          <span className="ml-2">→</span>
        </Link>
      </div>
    </article>
  );
};