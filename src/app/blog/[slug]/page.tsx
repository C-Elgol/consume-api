import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";
import { Section } from "@/components/ui/Section";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default function Post({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <Section className="py-16">
      <article className="prose prose-lg mx-auto max-w-3xl dark:prose-invert">
        <h1>{post.title}</h1>
        <p className="text-muted-foreground">
          {post.date} · {post.readTime}
        </p>
        <hr className="my-8" />
        <div dangerouslySetInnerHTML={{ __html: "<p>Full article here…</p>" }} />
      </article>
    </Section>
  );
}