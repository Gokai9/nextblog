import Me from "../components/Me";
import HeroSection from "../components/HeroSection";
import Container from "../components/ui/Container";

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center mt-10">
      <Container className="bg-background text-foreground dark:bg-black dark:text-white">
        <HeroSection />
        <Me />
      </Container>
    </main>
  );
}
