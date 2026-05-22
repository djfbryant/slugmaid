import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

describe("Workspace", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("opens directly into the Workspace with core tool regions", () => {
    render(<App />);

    expect(
      screen.getByRole("application", { name: /slugmaid workspace/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("banner", { name: /tool chrome/i })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /diagram library/i })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /rendered diagram/i })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /source panel/i })).toBeInTheDocument();
  });

  it("collapses the Diagram Library and Source Panel independently", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /collapse diagram library/i }));

    expect(screen.queryByRole("complementary", { name: /diagram library/i })).not.toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /source panel/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /collapse source panel/i }));

    expect(screen.queryByRole("complementary", { name: /source panel/i })).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: /rendered diagram/i })).toBeInTheDocument();
  });

  it("remembers Workspace Layout State locally outside Diagram state", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.click(screen.getByRole("button", { name: /collapse diagram library/i }));
    await user.click(screen.getByRole("button", { name: /collapse source panel/i }));
    unmount();

    render(<App />);

    expect(screen.queryByRole("complementary", { name: /diagram library/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("complementary", { name: /source panel/i })).not.toBeInTheDocument();
    expect(localStorage.getItem("slugmaid.workspaceLayout")).toBe(
      JSON.stringify({ isLibraryCollapsed: true, isSourceCollapsed: true }),
    );
    expect(localStorage.getItem("slugmaid.diagram")).toBeNull();
  });
});
