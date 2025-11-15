import { Card } from "./ui/Card";
import Link from "next/link";

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export const BlogCard = ({ post }: { post: Post }) => (
  <Card className="p-6 transition-transform hover:scale-[1.02]">
    <Link href={`/blog/${post.slug}`}>
      <h3 className="mb-2 text-xl font-semibold hover:text-blue-600">
        {post.title}
      </h3>
    </Link>
    <p className="mb-4 text-muted-foreground">{post.excerpt}</p>
    <div className="flex items-center text-sm text-muted-foreground">
      <span>{post.date}</span>
      <span className="mx-2">·</span>
      <span>{post.readTime}</span>
    </div>
  </Card>
);