import Link from "next/link";

type HeroSectionProps = {
  heading?: string;
  intro?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export default function HeroSection({
  heading = "Welcome to My Blog & Portfolio",
  intro =
    "I&apos;m a passionate developer, writer, and designer sharing my journey and projects with the world.",
  ctaHref = "/about",
  ctaLabel = "Learn More About Me",
}: HeroSectionProps) {
  return (
    <section className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-5xl font-bold text-blue-400 mb-4">{heading}</h1>
      <p className="text-xl mb-8">{intro}</p>
      <Link
        href={ctaHref}
        className="bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300"
      >
        {ctaLabel}
      </Link>
    </section>
  );
}
