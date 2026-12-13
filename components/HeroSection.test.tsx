import { afterEach, describe, it, expect } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import HeroSection from "./HeroSection";

afterEach(() => cleanup());

describe("HeroSection", () => {
  it("renders the heading", () => {
    render(<HeroSection />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toContain("Welcome to My Blog & Portfolio");
  });

  it("renders the intro paragraph", () => {
    render(<HeroSection />);
    expect(
      screen.getByText(/passionate developer, writer, and designer/)
    ).not.toBeNull();
  });

  it("renders a CTA link to /about", () => {
    render(<HeroSection />);
    const link = screen.getByRole("link", { name: /learn more about me/i });
    expect(link).not.toBeNull();
    expect(link.getAttribute("href")).toBe("/about");
  });
});
