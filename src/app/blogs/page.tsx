import { config } from "@/data/config";
import { getBlogPosts } from "@/lib/mdx";
import { Writing } from "@/components/writing";
import BlogListClient from "./blog-list-client";

export const metadata = {
  title: `Blog | ${config.author}`,
  description: "Engineering notes on native software, input methods, tutoring and video editing.",
};

export default function BlogPage() {
  const posts = getBlogPosts()
    .sort((a, b) => {
      if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
        return -1;
      }
      return 1;
    })
    .map((post) => ({
      slug: post.slug,
      metadata: post.metadata,
      wordCount: post.content.trim().split(/\s+/).length,
    }));

  if (!posts.length) return <main className="wrap min-h-[90vh] pb-24 pt-36"><Writing standalone/></main>;
  return <BlogListClient posts={posts} />;
}
