import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategorySlug } from "utils/getCategorySlug";

const PER_PAGE = 2;

export default async function CategoryPage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const slug = resolvedParams.slug;
  const currentPage = Math.max(1, Number(resolvedSearchParams?.page) || 1);

  let afterCursor = null;

  if (currentPage > 1) {
    const previousCount = PER_PAGE * (currentPage - 1);
    const prevBatch = await getCategorySlug(slug, null, previousCount);

    if (!prevBatch) {
      notFound();
    }

    afterCursor = prevBatch.posts?.pageInfo?.endCursor ?? null;

    if (!afterCursor || !prevBatch.posts?.pageInfo?.hasNextPage) {
      notFound();
    }
  }

  const category = await getCategorySlug(slug, afterCursor, PER_PAGE);

  if (!category) {
    notFound();
  }

  const posts = category.posts?.nodes ?? [];
  const pageInfo = category.posts?.pageInfo ?? {};
  const total = pageInfo.offsetPagination?.total ?? null;
  const totalPages = total ? Math.ceil(total / PER_PAGE) : null;
  const hasNext = pageInfo.hasNextPage ?? false;

  const totalPagesCount = Math.max(totalPages || 0, currentPage);
  const hasPrevious = currentPage > 1;
  const hasNextPage = totalPages ? currentPage < totalPages : hasNext;

  return (
    <main className="container mx-auto px-4 py-10">
      <header className="mb-10">
        <h1 className="text-4xl font-bold mb-4">{category.name}</h1>

        {category.description && (
          <div
            className="category-description prose max-w-none"
            dangerouslySetInnerHTML={{
              __html: category.description,
            }}
          />
        )}
      </header>

      <section>
        <h2 className="text-2xl font-bold mb-6">
          Derniers articles de {category.name}
        </h2>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="border rounded-lg overflow-hidden flex flex-col"
              >
                {post.featuredImage?.node?.sourceUrl && (
                  <img
                    src={post.featuredImage.node.sourceUrl}
                    alt={post.featuredImage.node.altText || post.title}
                    className="w-full h-56 object-cover"
                  />
                )}

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-3 hover:text-primary">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <div className="text-sm text-gray-500 mb-3 block">
                    {post.date && (
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("fr-FR")}
                      </time>
                    )}
                  </div>

                  {post.excerpt && (
                    <div
                      className="text-black mb-4"
                      dangerouslySetInnerHTML={{
                        __html: post.excerpt,
                      }}
                    />
                  )}

                  <div className="mt-auto pt-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3"
                    >
                      Lire l&apos;article
                      <span aria-hidden="true" className="text-lg leading-none">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p>Aucun article dans cette catégorie.</p>
        )}
      </section>

      <nav
        className="flex items-center justify-center gap-2 mt-12"
        aria-label="Pagination"
      >
        {/* PRÉCÉDENT */}
        {hasPrevious ? (
          <Link
            href={
              currentPage === 2
                ? `/categorie/${category.slug}`
                : `/categorie/${category.slug}?page=${currentPage - 1}`
            }
            className="px-4 py-2 border rounded hover:bg-gray-100 transition"
          >
            ← Précédent
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="px-4 py-2 border rounded opacity-50 cursor-not-allowed select-none"
          >
            ← Précédent
          </span>
        )}

        {/* NUMÉROS DE PAGES (inclut toujours currentPage) */}
        {Array.from({ length: totalPagesCount }, (_, index) => {
          const pageNumber = index + 1;
          const isActive = pageNumber === currentPage;
          const href =
            pageNumber === 1
              ? `/categorie/${category.slug}`
              : `/categorie/${category.slug}?page=${pageNumber}`;

          return (
            <Link
              key={pageNumber}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`px-4 py-2 border rounded transition ${
                isActive
                  ? "bg-primary text-white border-primary font-semibold"
                  : "bg-white text-gray-800 hover:bg-gray-100"
              }`}
            >
              {pageNumber}
            </Link>
          );
        })}

        {/* SUIVANT */}
        {hasNextPage ? (
          <Link
            href={`/categorie/${category.slug}?page=${currentPage + 1}`}
            className="px-4 py-2 border rounded hover:bg-gray-100 transition"
          >
            Suivant →
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="px-4 py-2 border rounded opacity-50 cursor-not-allowed select-none"
          >
            Suivant →
          </span>
        )}
      </nav>
    </main>
  );
}
