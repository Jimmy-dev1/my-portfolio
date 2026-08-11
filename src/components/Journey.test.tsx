import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Journey from "./Journey";

describe("Journey", () => {
  it("renders the timeline entry with company and location", () => {
    render(<Journey />);

    expect(screen.getByText("Cloud Computing Enthusiast")).toBeInTheDocument();
    expect(screen.getByText("Colab Innovation Campus")).toBeInTheDocument();
    expect(screen.getByText("Kaduna, Nigeria")).toBeInTheDocument();
  });

  it("renders the key achievements", () => {
    render(<Journey />);

    expect(screen.getByText("Key Achievements:")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText(/Earned AWS Cloud Practitioner certification/)).toBeInTheDocument();
  });

  it("renders the certifications sidebar", () => {
    render(<Journey />);

    [
      "AWS Cloud Practitioner",
      "Oracle Cloud Infrastructure AI Foundation Associate",
      "OCI Foundation Associate",
      "Google Cloud Associate Engineer (In Progress)",
    ].forEach((cert) => {
      expect(screen.getByText(cert)).toBeInTheDocument();
    });
  });

  it("renders the quick stats", () => {
    render(<Journey />);

    expect(screen.getByText("Months in Cloud")).toBeInTheDocument();
    expect(screen.getByText("Certifications Earned")).toBeInTheDocument();
    expect(screen.getByText("Organization")).toBeInTheDocument();
  });

  it("renders the section heading and anchor", () => {
    const { container } = render(<Journey />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("My Journey");
    expect(container.querySelector("section#journey")).not.toBeNull();
  });
});
