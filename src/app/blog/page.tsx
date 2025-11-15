import { Section } from "@/components/ui/Section";
import { BlogCard } from "@/components/BlogCard";
import { fetchBlogs } from "@/lib/api/blog.api";

export default async function BlogPage() {
  const blogs = await fetchBlogs();

  return (
    <Section>
      <h1 className="text-center text-4xl font-bold mb-12">Blog</h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.length ? (
          blogs.map((post) => (
            <BlogCard
              key={post.slug}
              post={{
                title: post.title,
                slug: post.slug,
                excerpt: post.content.slice(0, 120) + "...",
                date: new Date(post.created).toLocaleDateString(),
                readTime: post.read_time,
              }}
            />
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            No blog posts found.
          </p>
        )}
      </div>
    </Section>
  );
}
