import { getPostsByCategory } from "utils/getPostsByCategory";
import { PostByCategoryCard } from "./PostByCategoryCard";
import { PostByCategoryCarousel } from "./PostByCategoryCarousel";

const COLUMNS_CLASSES = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

export const PostsLoopByCategory = async ({ attributes }) => {
  const {
    categorie,
    posts_number,
    order_by_date,
    display,
    number_of_columns,
    display_information,
    items_per_slide,
    navigation,
  } = attributes?.data || {};

  const posts = await getPostsByCategory({
    categoryId: categorie,
    postsNumber: posts_number,
    orderBy: order_by_date,
  });

  if (!posts.length) {
    return null;
  }

  const columns = Number(number_of_columns) || 3;

  if (display === "carousel") {
    return (
      <div className="container mx-auto my-5">
        <PostByCategoryCarousel
          posts={posts}
          displayInformation={display_information || []}
          itemsPerSlide={Number(items_per_slide) || 3}
          navigation={navigation || "arrows"}
        />
      </div>
    );
  }


  return (
    <div className="container mx-auto my-5">
      <div className={`grid grid-cols-1 gap-6 ${
          COLUMNS_CLASSES[columns] || COLUMNS_CLASSES[3]
        }`}>
        {posts.map((post) => (
          <PostByCategoryCard
            key={post.id}
            post={post}
            displayInformation={display_information || []}
          />
        ))}
      </div>
    </div>
  );
};