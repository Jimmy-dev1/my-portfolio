import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Hero from "./Hero";

describe("Hero", () => {
  it("renders the name and headline", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Cloud Engineer");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("AMAGA SALEM OJIMA");
  });

  it("renders the call-to-action buttons", () => {
    render(<Hero />);

    expect(screen.getByRole("button", { name: "View Projects" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Download Resume" })).toBeInTheDocument();
  });

  it("renders the social links", () => {
    render(<Hero />);
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));

    expect(hrefs).toEqual([
      "https://github.com",
      "https://linkedin.com",
      "mailto:contact@example.com",
    ]);
  });

  it("renders the background image with alt text", () => {
    render(<Hero />);

    expect(screen.getByAltText("Hero background")).toBeInTheDocument();
  });

  it("exposes the #home anchor used by the navigation", () => {
    const { container } = render(<Hero />);

    expect(container.querySelector("section#home")).not.toBeNull();
  });
});
