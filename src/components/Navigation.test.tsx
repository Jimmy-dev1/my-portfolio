import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Navigation from "./Navigation";

const navLabels = ["Home", "Skills", "Projects", "Journey", "Contact"];

describe("Navigation", () => {
  it("renders the desktop nav links with anchor targets", () => {
    render(<Navigation />);

    navLabels.forEach((label) => {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        `#${label.toLowerCase()}`,
      );
    });
  });

  it("keeps the mobile menu closed initially", () => {
    render(<Navigation />);

    navLabels.forEach((label) => {
      expect(screen.getAllByRole("link", { name: label })).toHaveLength(1);
    });
  });

  it("toggles the mobile menu open and closed", async () => {
    const user = userEvent.setup();
    render(<Navigation />);
    const toggle = screen.getByRole("button");

    await user.click(toggle);
    expect(screen.getAllByRole("link", { name: "Home" })).toHaveLength(2);

    await user.click(toggle);
    expect(screen.getAllByRole("link", { name: "Home" })).toHaveLength(1);
  });

  it("closes the mobile menu when a mobile link is clicked", async () => {
    const user = userEvent.setup();
    render(<Navigation />);

    await user.click(screen.getByRole("button"));
    const mobileMenu = screen.getByRole("navigation").querySelector(".md\\:hidden.pb-4");
    expect(mobileMenu).not.toBeNull();

    await user.click(within(mobileMenu as HTMLElement).getByRole("link", { name: "Contact" }));

    expect(screen.getAllByRole("link", { name: "Contact" })).toHaveLength(1);
  });
});
