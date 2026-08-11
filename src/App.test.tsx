import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import App from "./App";

describe("App", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("renders the portfolio at the root route", () => {
    window.history.pushState({}, "", "/");

    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: /Cloud Engineer/ })).toBeInTheDocument();
  });

  it("renders the not-found page for unknown routes", () => {
    window.history.pushState({}, "", "/nope");

    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "404" })).toBeInTheDocument();
  });
});
