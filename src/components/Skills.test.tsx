import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Skills from "./Skills";

describe("Skills", () => {
  it("renders every skill category", () => {
    render(<Skills />);

    [
      "Cloud & DevOps",
      "Web3 & Blockchain (Learning)",
      "Frontend Development",
      "Cloud Platforms",
      "Tools & Technologies",
    ].forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it("renders the badges of a category", () => {
    render(<Skills />);

    ["AWS", "Kubernetes", "Terraform", "React", "TypeScript", "Linux"].forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  it("renders the section heading and anchor", () => {
    const { container } = render(<Skills />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Technical Expertise");
    expect(container.querySelector("section#skills")).not.toBeNull();
  });
});
