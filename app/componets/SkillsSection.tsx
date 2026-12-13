import Card from "../../components/ui/Card";

const DEFAULT_SKILLS = ["React.js", "Javascript", "Python", "Golang"];

export interface SkillsSectionProps {
  /** The list of skills to render. Defaults to the site author's skills. */
  skills?: string[];
  /** Section heading. */
  title?: string;
}

export function SkillsSection({
  skills = DEFAULT_SKILLS,
  title = "My Skills",
}: SkillsSectionProps) {
  return (
    <section className="mt-12">
      <Card variant="default" className="max-w-3xl mx-auto">
        <Card.Header>
          <Card.Title>{title}</Card.Title>
        </Card.Header>
        <Card.Body>
          <ul className="mt-4 list-disc pl-6 space-y-2 text-lg text-muted-foreground">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </Card.Body>
      </Card>
    </section>
  );
}

SkillsSection.displayName = "SkillsSection";

export default SkillsSection;
