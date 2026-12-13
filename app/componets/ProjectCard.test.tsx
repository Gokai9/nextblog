import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import ProjectCard from "./ProjectCard"
import { ProjectType } from "../../data/type"

const project: ProjectType = {
    id: 1,
    title: "Blog with next js",
    description: "This blog made with next js and mdx",
    github: "https://github.com/Gokai9/nextblog",
}

describe("ProjectCard", () => {
    afterEach(() => {
        cleanup()
    })

    it("renders the project title", () => {
        render(<ProjectCard project={project} />)

        expect(
            screen.getByRole("heading", { level: 3, name: project.title }),
        ).toBeInTheDocument()
    })

    it("renders the project description", () => {
        render(<ProjectCard project={project} />)

        expect(screen.getByText(project.description)).toBeInTheDocument()
    })

    it("renders a View Project link to the project's github URL", () => {
        render(<ProjectCard project={project} />)

        const link = screen.getByRole("link", { name: /^View Project$/i })
        expect(link).toHaveAttribute("href", project.github)
    })

    it("exposes a displayName", () => {
        expect(ProjectCard.displayName).toBe("ProjectCard")
    })
})
