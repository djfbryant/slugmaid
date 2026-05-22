import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import InfiniteViewerCanvas from "./InfiniteViewerCanvas";

const stageOf = (container: HTMLElement) =>
  container.querySelector(".viewer-canvas-stage") as HTMLElement;

describe("InfiniteViewerCanvas", () => {
  it("displays the Rendered Diagram inside a navigable viewer canvas", () => {
    render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="Rendered test diagram" />
      </InfiniteViewerCanvas>,
    );

    const canvas = screen.getByRole("group", { name: /infinite viewer canvas/i });
    expect(within(canvas).getByLabelText(/rendered test diagram/i)).toBeInTheDocument();

    const navigation = screen.getByRole("toolbar", { name: /viewer navigation/i });
    expect(within(navigation).getByRole("button", { name: /zoom in/i })).toBeInTheDocument();
    expect(within(navigation).getByRole("button", { name: /zoom out/i })).toBeInTheDocument();
    expect(within(navigation).getByRole("button", { name: /fit diagram/i })).toBeInTheDocument();
    expect(within(navigation).getByRole("button", { name: /reset viewer/i })).toBeInTheDocument();
  });

  it("zooms in and out around the diagram", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );

    expect(stageOf(container).style.transform).toContain("scale(1)");

    await user.click(screen.getByRole("button", { name: /zoom in/i }));
    expect(stageOf(container).style.transform).toContain("scale(1.2)");
    expect(screen.getByLabelText(/current zoom level/i)).toHaveTextContent("120%");

    await user.click(screen.getByRole("button", { name: /zoom out/i }));
    await user.click(screen.getByRole("button", { name: /zoom out/i }));
    expect(stageOf(container).style.transform).toContain("scale(0.83");
  });

  it("resets the viewer to its default zoom and position", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );

    await user.click(screen.getByRole("button", { name: /zoom in/i }));
    await user.click(screen.getByRole("button", { name: /reset viewer/i }));

    expect(stageOf(container).style.transform).toBe("translate(0px, 0px) scale(1)");
    expect(screen.getByLabelText(/current zoom level/i)).toHaveTextContent("100%");
  });

  it("pans the diagram when the canvas is dragged", () => {
    const { container } = render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );
    const canvas = screen.getByRole("group", { name: /infinite viewer canvas/i });

    fireEvent.pointerDown(canvas, { clientX: 200, clientY: 200 });
    fireEvent.pointerMove(window, { clientX: 260, clientY: 230 });
    fireEvent.pointerUp(window, { clientX: 260, clientY: 230 });

    expect(stageOf(container).style.transform).toBe("translate(60px, 30px) scale(1)");
  });

  it("does not pan when a navigation control is pressed", () => {
    const { container } = render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );

    fireEvent.pointerDown(screen.getByRole("button", { name: /zoom in/i }), {
      clientX: 10,
      clientY: 10,
    });
    fireEvent.pointerMove(window, { clientX: 90, clientY: 90 });
    fireEvent.pointerUp(window, { clientX: 90, clientY: 90 });

    expect(stageOf(container).style.transform).toContain("translate(0px, 0px)");
  });

  it("fits the whole diagram to the viewer", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );

    const canvas = container.querySelector(".viewer-canvas") as HTMLElement;
    const content = container.querySelector(".viewer-canvas-content") as HTMLElement;
    Object.defineProperty(canvas, "clientWidth", { value: 400, configurable: true });
    Object.defineProperty(canvas, "clientHeight", { value: 400, configurable: true });
    Object.defineProperty(content, "offsetWidth", { value: 1000, configurable: true });
    Object.defineProperty(content, "offsetHeight", { value: 1000, configurable: true });

    await user.click(screen.getByRole("button", { name: /fit diagram/i }));

    // min(400/1000, 400/1000) * 0.9 margin
    expect(stageOf(container).style.transform).toBe("translate(0px, 0px) scale(0.36)");
  });

  it("keeps viewer navigation transient and never persists it", async () => {
    const user = userEvent.setup();
    render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );
    const canvas = screen.getByRole("group", { name: /infinite viewer canvas/i });

    await user.click(screen.getByRole("button", { name: /zoom in/i }));
    fireEvent.pointerDown(canvas, { clientX: 0, clientY: 0 });
    fireEvent.pointerMove(window, { clientX: 40, clientY: 40 });
    fireEvent.pointerUp(window, { clientX: 40, clientY: 40 });

    expect(localStorage.length).toBe(0);
  });

  it("zooms with the mouse wheel", () => {
    const { container } = render(
      <InfiniteViewerCanvas>
        <svg role="img" aria-label="diagram" />
      </InfiniteViewerCanvas>,
    );
    const canvas = screen.getByRole("group", { name: /infinite viewer canvas/i });

    fireEvent.wheel(canvas, { deltaY: -120 });
    expect(stageOf(container).style.transform).toContain("scale(1.2)");

    fireEvent.wheel(canvas, { deltaY: 120 });
    expect(stageOf(container).style.transform).toContain("scale(1)");
  });
});
