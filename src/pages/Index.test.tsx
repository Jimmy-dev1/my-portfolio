import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Index from "./Index";

describe("Index", () => {
  it("renders every portfolio section in order", () => {
    const { container } = render(<Index />);
    const ids = Array.from(container.querySelectorAll("section")).map((section) => section.id);

    expect(ids).toEqual(["home", "skills", "projects", "journey", "contact"]);
  });

  it("renders the navigation and footer around the sections", () => {
    render(<Index />);

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveTextContent(/Built with React, TypeScript/);
  });
});
