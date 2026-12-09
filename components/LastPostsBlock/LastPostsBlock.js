import { PostCard } from "components/PostsBlock/PostCard";
import { notFound } from "next/navigation";
import { getLastPosts } from "utils/getLastPosts";

export const LastPostsBlock = async ({ attributes }) => {
  const postsNumber = Number(attributes?.data?.number_of_posts) || 2;
  const posts = await getLastPosts(postsNumber);

  if (!posts) {
    notFound();
  }

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 py-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};