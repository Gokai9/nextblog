import { projectsData } from "@/data/projectsData"
import ProjectCard from "../../components/ProjectCard"
import { ProjectType } from "@/data/type"
import Container from "../../components/ui/Container"
import PageHeader from "../../components/ui/PageHeader"
import meta from "../../components/helper/metadata"

export default function Projects() {
  return (
    <Container as="section" className="py-10">
      <PageHeader title="My Portfolio" size="narrow" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projectsData.map((project: ProjectType) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Container>
  )
}

export const metadata = meta("Projects", "See it")
