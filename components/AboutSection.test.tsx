import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AboutSection } from "./AboutSection";

describe("AboutSection", () => {
  it("renders the default bio", () => {
    render(<AboutSection />);
    expect(screen.getByText(/Hello, I'm Sim/)).toBeInTheDocument();
    expect(screen.getByText(/passionate Software Engineer/)).toBeInTheDocument();
    expect(screen.getByText(/machine learning and artificial intelligence/)).toBeInTheDocument();
  });

  it("renders a custom bio and title", () => {
    render(<AboutSection bio="Custom bio here." title="Custom Title" />);
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
    expect(screen.getByText("Custom bio here.")).toBeInTheDocument();
  });
});
