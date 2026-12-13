import { PostSource } from "@/data/posts";
import { notFound } from "next/navigation";
import BlogPostLayout from "@/app/componets/BlogPostLayout";
import { Metadata } from "next";
import Me from "@/app/componets/Me";

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  // read route params
  const post = await PostSource.getPost(params.slug);
  return {
    title: post?.title,
    description: post?.description,
  };
}

export async function generateStaticParams() {
  const posts = await PostSource.getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Page({ params }: {
  params: { slug: string } }) {
  const post = await PostSource.getPost(params.slug);
  const posts = await PostSource.getPosts();
  if (!post) return notFound();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center mt-4 bg-background text-foreground font-sans antialiased">
      <BlogPostLayout post={post} posts={posts} />
      <Me />
    </main>
  );
}
