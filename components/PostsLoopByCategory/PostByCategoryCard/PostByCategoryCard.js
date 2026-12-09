import Image from "next/image";
import Link from "next/link";

export const PostByCategoryCard = ({
  post,
  displayInformation = [],
}) => {
  const image = post.featuredImage?.node;
  const category = post.categories?.nodes?.[0];

  const show = (field) => displayInformation.includes(field);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)]">
      {/* Image */}
      {show("featured_image") && image?.sourceUrl && (
        <Link
          href={`/blog/${post.slug}`}
          className="relative block h-60 w-full overflow-hidden"
        >
          <Image
            src={image.sourceUrl}
            alt={image.altText || post.title || ""}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
        </Link>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">

        {/* Title */}
        {show("title") && post.title && (
          <Link href={`/blog/${post.slug}`} className="relative block w-full overflow-hidden">
          
          <h2
            className="mb-4 text-2xl font-bold leading-tight text-black transition-colors duration-300 group-hover:text-primary"
            dangerouslySetInnerHTML={{
              __html: post.title,
            }}>
          </h2>
          </Link>
          
        )}

        {/* Catégorie + Date */}
{(show("category") || show("date")) && (
  <div className="mb-4 flex items-center justify-between gap-4 text-xs">
    {/* Catégorie */}
    {show("category") && category && (
      <Link href={category.uri} className="font-bold uppercase tracking-[0.15em] text-gray-500">

        {category.name}
      
      </Link>
    )}

    {/* Date */}
    {show("date") && post.date && (
      <time
        dateTime={post.date}
        className="text-gray-400"
      >
        {new Date(post.date).toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </time>
    )}
  </div>
)}

        {/* Excerpt */}
        {show("excerpt") && post.excerpt && (
          <div
            className="mb-6 line-clamp-3 text-sm leading-6 text-black"
            dangerouslySetInnerHTML={{
              __html: post.excerpt,
            }}
          />
        )}

        {/* Author */}
        {show("author") && post.author?.node?.name && (
          <div className="mb-5 text-sm text-gray-500">
            Par{" "}
            <span className="font-medium text-gray-700">
              {post.author.node.name}
            </span>
          </div>
        )}

        {/* Read more */}
        {show("read_more") && post.slug && (
          <div className="mt-auto pt-2">
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3"
            >
              Lire l&apos;article
              <span
                aria-hidden="true"
                className="text-lg leading-none transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
};