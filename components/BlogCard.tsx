import Link from "next/link"
import { Post } from "@/data/posts"
import Card from "./ui/Card"
import Badge from "./ui/Badge"

interface BlogCardProps {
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
            className="text-primary hover:underline"
          >
            {post.title}
          </Link>
        </Card.Title>
        <p className="text-sm text-muted">{post.date}</p>
      </Card.Header>
      <Card.Body className="flex-1 flex flex-col gap-2">
        <p className="text-muted">{post.description}</p>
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
