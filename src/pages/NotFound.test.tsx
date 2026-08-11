import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import NotFound from "./NotFound";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <NotFound />
    </MemoryRouter>,
  );

describe("NotFound", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the 404 message and a home link", () => {
    renderAt("/missing");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
    expect(screen.getByText("Oops! Page not found")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Home" })).toHaveAttribute("href", "/");
  });

  it("logs the attempted route", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    renderAt("/does-not-exist");

    expect(error).toHaveBeenCalledWith(
      "404 Error: User attempted to access non-existent route:",
      "/does-not-exist",
    );
  });
});
