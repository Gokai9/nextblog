import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillsSection } from "./SkillsSection";

describe("SkillsSection", () => {
  it("renders the default skills list", () => {
    render(<SkillsSection />);
    expect(screen.getByText("My Skills")).toBeInTheDocument();
    ["React.js", "Javascript", "Python", "Golang"].forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  it("renders a custom skills list and title", () => {
    render(<SkillsSection skills={["TypeScript", "Go"]} title="Custom Skills" />);
    expect(screen.getByText("Custom Skills")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Go")).toBeInTheDocument();
    expect(screen.queryByText("React.js")).not.toBeInTheDocument();
  });
});
