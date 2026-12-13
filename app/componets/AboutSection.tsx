import Card from "../../components/ui/Card";

const DEFAULT_BIO =
  "I am a passionate Software Engineer with a deep interest in Web Development and Machine Learning. " +
  "Over the years, I've gained experience in Programming. " +
  "I am a multilingual individual who can speak Javanese, Indonesian, English, and Japanese. " +
  "Currently, I am learning French, German, and Russian. " +
  "I have a passion for reading books and writing, which fuels my creativity and curiosity. " +
  "In terms of programming, I am proficient in Python, JavaScript, and Go, and I also have experience working with React, HTML, and CSS. " +
  "My primary interests lie in the fields of machine learning and artificial intelligence, where I aim to explore and contribute to innovations in these areas.";

export interface AboutSectionProps {
  /** The biography text to render. Defaults to the site author's bio. */
  bio?: string;
  /** Section heading. */
  title?: string;
}

export function AboutSection({
  bio = DEFAULT_BIO,
  title = "Hello, I'm Sim",
}: AboutSectionProps) {
  return (
    <section className="mt-12">
      <Card variant="elevated" className="max-w-3xl mx-auto">
        <Card.Header>
          <Card.Title>{title}</Card.Title>
        </Card.Header>
        <Card.Body>
          <p className="text-lg text-muted-foreground">{bio}</p>
        </Card.Body>
      </Card>
    </section>
  );
}

AboutSection.displayName = "AboutSection";

export default AboutSection;
