import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Contact from "./Contact";

describe("Contact", () => {
  it("renders the message form fields", () => {
    render(<Contact />);

    ["John", "Doe", "john@example.com", "Project collaboration opportunity"].forEach(
      (placeholder) => {
        expect(screen.getByPlaceholderText(placeholder)).toBeInTheDocument();
      },
    );
    expect(screen.getByPlaceholderText(/Tell me about your project/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send Message" })).toBeInTheDocument();
  });

  it("accepts typed input", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    const firstName = screen.getByPlaceholderText("John");

    await user.type(firstName, "Salem");

    expect(firstName).toHaveValue("Salem");
  });

  it("uses an email input for the email field", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("john@example.com")).toHaveAttribute("type", "email");
  });

  it("renders the contact details as actionable links", () => {
    render(<Contact />);

    expect(screen.getByText("salemagama215@gmail.com").closest("a")).toHaveAttribute(
      "href",
      "mailto:salemagama215@gmail.com",
    );
    expect(screen.getByText("+234 908 543 4737").closest("a")).toHaveAttribute(
      "href",
      "tel:+2349085434737",
    );
    expect(screen.getByText("Kaduna, Nigeria")).toBeInTheDocument();
  });

  it("renders social links that open safely in a new tab", () => {
    render(<Contact />);

    ["GitHub", "LinkedIn", "Twitter", "Instagram"].forEach((name) => {
      const link = screen.getByLabelText(name);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    });
  });

  it("renders the availability list", () => {
    render(<Contact />);

    expect(screen.getByText("Available for")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("renders the section heading and anchor", () => {
    const { container } = render(<Contact />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Let's Connect");
    expect(container.querySelector("section#contact")).not.toBeNull();
  });
});
