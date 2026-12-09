import { getPosts } from "utils/getPosts";
import { PostCard } from "./PostCard";
import { notFound } from "next/navigation";

export const PostsBlock = async () => {
  const posts = await getPosts();
if(!posts) {
        notFound()
    }
 console.log("POSTS FROM API:", posts);

  
  return (
      <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 py-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
      </div>
  )

};
