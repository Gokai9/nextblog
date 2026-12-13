import Me from "../components/Me";
import HeroSection from "../components/HeroSection";

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center mt-10">
      <HeroSection />
      <Me />
    </main>
  );
}
