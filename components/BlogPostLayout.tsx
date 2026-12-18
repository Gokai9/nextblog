import Link from "next/link";
import { Post } from "@/data/posts";
import { selectRelatedPosts } from "@/data/posts/select-related-posts";
import { Layout } from "@/data/mdx/Layout";
import Card from "@/components/ui/Card";

export interface BlogPostLayoutProps {
  /** The blog post to render. */
  post: Post;
  /** All posts, used to compute related posts. */
  posts: Post[];
  /** Number of related posts to show. Defaults to 3. */
  relatedCount?: number;
}

export const DEFAULT_RELATED_COUNT = 3;

function SidebarCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card variant="elevated" className="p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">{title}</h2>
      {children}
    </Card>
  );
}

SidebarCard.displayName = "SidebarCard";

export default function BlogPostLayout({
  post,
  posts,
  relatedCount = DEFAULT_RELATED_COUNT,
}: BlogPostLayoutProps) {
  const related = selectRelatedPosts(posts, relatedCount, post.slug);

  return (
    <div className="container mx-auto px-4 py-8">
      <div data-testid="blog-layout-grid" className="flex flex-col lg:flex-row lg:space-x-8 gap-6">
        {/* Blog Post Section */}
        <div className="lg:w-2/3 w-full">
          <article className="w-full">
            <Card variant="elevated" className="p-0">
              <Card.Body className="p-6">
                <h1 className="text-3xl font-semibold text-foreground mb-4">
                  {post.title}
                </h1>
                <p className="text-sm text-muted-foreground mb-6">
                  Dipublikasikan pada {post.date}
                </p>
                <section className="prose lg:prose-xl">
                  <Layout>{post.body}</Layout>
                </section>
              </Card.Body>
            </Card>
          </article>
        </div>

        {/* Sidebar Section */}
        <aside className="lg:w-1/3 w-full flex flex-col gap-6">
          <SidebarCard title="Kategori">
            <ul className="space-y-2">
              {post.category.map((category) => (
                <li key={category}>
                  <a
                    href={`/blog?category=${category}`}
                    className="text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </SidebarCard>

          <SidebarCard title="Postingan Terbaru">
            <ul className="space-y-2">
              {related.map((relatedPost) => (
                <li key={relatedPost.slug}>
                  <Link
                    href={`/blog/${relatedPost.slug}`}
                    className="text-muted-foreground hover:text-primary hover:underline"
                  >
                    {relatedPost.title}
                  </Link>
                </li>
              ))}
            </ul>
          </SidebarCard>
        </aside>
      </div>
    </div>
  );
}

BlogPostLayout.displayName = "BlogPostLayout";
