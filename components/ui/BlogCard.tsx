import Link from "next/link"
import { Post } from "@/data/posts"
import Card from "./Card"
import Badge from "./Badge"

export interface BlogCardProps {
  post: Post
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Card
      variant="interactive"
      className="flex flex-col h-full transition-transform duration-200 active:scale-95 hover:shadow-strong"
    >
      <Card.Header className="flex flex-col gap-2">
        <Card.Title>
          <Link
            href={`/blog/${post.slug}`}
            className="text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {post.title}
          </Link>
        </Card.Title>
        <p className="text-sm text-muted-foreground">{post.date}</p>
      </Card.Header>
      <Card.Body className="flex-1 flex flex-col gap-2">
        <p className="text-muted-foreground">{post.description}</p>
      </Card.Body>
      <Card.Footer className="gap-2">
        {post.category.map((category) => (
          <Badge key={category} variant="soft" size="sm">
            {category}
          </Badge>
        ))}
      </Card.Footer>
    </Card>
  )
}

BlogCard.displayName = "BlogCard"
