import Link from "next/link"
import { ProjectType } from "../../data/type"
import Card from "../../components/ui/Card"
import Button from "../../components/ui/Button"

interface ProjectCardProps {
    project: ProjectType
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Card variant="elevated" className="flex flex-col h-full">
            <Card.Header className="flex flex-col gap-1">
                <Card.Title>{project.title}</Card.Title>
            </Card.Header>
            <Card.Body className="flex-1 flex flex-col gap-2">
                <Card.Description>{project.description}</Card.Description>
            </Card.Body>
            <Card.Footer>
                <Button asChild variant="ghost" size="sm">
                    <Link href={project.github}>View Project</Link>
                </Button>
            </Card.Footer>
        </Card>
    )
}

ProjectCard.displayName = "ProjectCard"
