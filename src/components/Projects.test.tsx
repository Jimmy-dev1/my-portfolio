import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Projects from "./Projects";

describe("Projects", () => {
  it("shows the cloud tab by default", () => {
    render(<Projects />);

    expect(screen.getByText("Multi-Cloud Infrastructure Automation")).toBeInTheDocument();
    expect(screen.getByText("CI/CD Pipeline Orchestration")).toBeInTheDocument();
    expect(screen.getByText("Serverless Microservices Platform")).toBeInTheDocument();
    expect(screen.queryByText("DeFi Yield Farming Protocol")).not.toBeInTheDocument();
  });

  it("switches to the web3 tab", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(screen.getByRole("tab", { name: /Web3 & Blockchain/ }));

    expect(screen.getByText("DeFi Yield Farming Protocol")).toBeInTheDocument();
    expect(screen.getByText("NFT Marketplace & Minting Platform")).toBeInTheDocument();
    expect(screen.queryByText("Multi-Cloud Infrastructure Automation")).not.toBeInTheDocument();
  });

  it("switches to the frontend tab", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(screen.getByRole("tab", { name: /Frontend & Web/ }));

    expect(screen.getByText("Real-time Analytics Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Component Library & Design System")).toBeInTheDocument();
  });

  it("renders code and demo links for each visible project", () => {
    render(<Projects />);

    expect(screen.getAllByRole("link", { name: /Code/ })).toHaveLength(3);
    expect(screen.getAllByRole("link", { name: /Demo/ })).toHaveLength(3);
  });

  it("renders the tech badges of a project", () => {
    render(<Projects />);

    ["Terraform", "Prometheus", "ArgoCD", "DynamoDB"].forEach((tech) => {
      expect(screen.getByText(tech)).toBeInTheDocument();
    });
  });

  it("colors status badges by status", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    expect(screen.getByText("Production").className).toContain("text-green-400");
    expect(screen.getByText("Active").className).toContain("text-blue-400");
    expect(screen.getByText("Beta").className).toContain("text-blue-400");

    await user.click(screen.getByRole("tab", { name: /Web3 & Blockchain/ }));

    expect(screen.getByText("Testnet").className).toContain("text-yellow-400");
    expect(screen.getByText("Mainnet").className).toContain("text-green-400");
    expect(screen.getByText("Development").className).toContain("text-yellow-400");
  });

  it("renders the section heading and anchor", () => {
    const { container } = render(<Projects />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Featured Projects");
    expect(container.querySelector("section#projects")).not.toBeNull();
  });
});
