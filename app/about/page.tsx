import Me from "../../components/Me";
import AboutSection from "../../components/AboutSection";
import SkillsSection from "../../components/SkillsSection";
import meta from "../../components/helper/metadata";

export const metadata = meta("About", "Do you want to know about me");

// pages/about.js
export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto px-6 py-10">
        <h1 className="text-4xl font-semibold text-center text-primary mb-8">About Me</h1>

        <AboutSection />
        <SkillsSection />
      </main>
      <Me />
      <footer className="text-foreground text-center py-4">
        <p>&copy; {new Date().getFullYear()} Sim. All rights reserved.</p>
      </footer>
    </div>
  );
}
