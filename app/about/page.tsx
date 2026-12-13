import Me from "../../components/Me";
import AboutSection from "../../components/AboutSection";
import SkillsSection from "../../components/SkillsSection";
import Footer from "../../components/Footer";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import meta from "../../components/helper/metadata";

export const metadata = meta("About", "Do you want to know about me");

// pages/about.js
export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Container as="main" className="py-10">
        <PageHeader title="About Me" size="narrow" />

        <AboutSection />
        <SkillsSection />
      </Container>
      <Me />
      <Footer />
    </div>
  );
}
