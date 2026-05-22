import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { Maximize2, Minus, Plus, RotateCcw } from "lucide-react";

type ViewState = {
  scale: number;
  x: number;
  y: number;
};

type PanOrigin = {
  pointerX: number;
  pointerY: number;
  viewX: number;
  viewY: number;
};

const IDENTITY: ViewState = { scale: 1, x: 0, y: 0 };
const MIN_SCALE = 0.2;
const MAX_SCALE = 4;
const ZOOM_STEP = 1.2;
const FIT_MARGIN = 0.9;

const clampScale = (scale: number) =>
  Math.round(Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale)) * 1000) / 1000;

type InfiniteViewerCanvasProps = {
  children: ReactNode;
};

function InfiniteViewerCanvas({ children }: InfiniteViewerCanvasProps) {
  const [view, setView] = useState<ViewState>(IDENTITY);
  const [isPanning, setIsPanning] = useState(false);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const panOriginRef = useRef<PanOrigin | null>(null);

  const zoomBy = useCallback((factor: number) => {
    setView((current) => ({ ...current, scale: clampScale(current.scale * factor) }));
  }, []);

  const reset = useCallback(() => setView(IDENTITY), []);

  // Fit scales the whole Rendered Diagram to the viewport rather than the
  // current viewport, so the entire diagram becomes visible and centred.
  const fit = useCallback(() => {
    const canvas = canvasRef.current;
    const content = contentRef.current;
    if (!canvas || !content) {
      return;
    }

    const contentWidth = content.offsetWidth;
    const contentHeight = content.offsetHeight;
    if (contentWidth === 0 || contentHeight === 0) {
      setView(IDENTITY);
      return;
    }

    const scale = clampScale(
      Math.min(canvas.clientWidth / contentWidth, canvas.clientHeight / contentHeight) *
        FIT_MARGIN,
    );
    setView({ scale, x: 0, y: 0 });
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Navigation controls own their pointer events; only blank canvas pans.
    if ((event.target as HTMLElement).closest(".viewer-controls")) {
      return;
    }

    panOriginRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      viewX: view.x,
      viewY: view.y,
    };
    setIsPanning(true);
  };

  // Pan tracking lives on the window so the gesture survives the pointer
  // leaving the canvas mid-drag.
  useEffect(() => {
    if (!isPanning) {
      return;
    }

    const handleMove = (event: PointerEvent) => {
      const origin = panOriginRef.current;
      if (!origin) {
        return;
      }

      setView((current) => ({
        ...current,
        x: origin.viewX + (event.clientX - origin.pointerX),
        y: origin.viewY + (event.clientY - origin.pointerY),
      }));
    };

    const endPan = () => {
      panOriginRef.current = null;
      setIsPanning(false);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", endPan);
    window.addEventListener("pointercancel", endPan);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", endPan);
      window.removeEventListener("pointercancel", endPan);
    };
  }, [isPanning]);

  // A non-passive wheel listener so wheel zoom can suppress page scrolling.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      zoomBy(event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP);
    };

    canvas.addEventListener("wheel", handleWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", handleWheel);
  }, [zoomBy]);

  return (
    <div
      ref={canvasRef}
      className={["viewer-canvas", isPanning ? "viewer-canvas--panning" : ""]
        .filter(Boolean)
        .join(" ")}
      role="group"
      aria-label="Infinite Viewer Canvas"
      onPointerDown={handlePointerDown}
    >
      <div
        className="viewer-canvas-stage"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
      >
        <div className="viewer-canvas-content" ref={contentRef}>
          {children}
        </div>
      </div>
      <div className="viewer-controls" role="toolbar" aria-label="Viewer navigation">
        <button type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / ZOOM_STEP)}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <span className="viewer-zoom" aria-label="Current zoom level">
          {Math.round(view.scale * 100)}%
        </span>
        <button type="button" aria-label="Zoom in" onClick={() => zoomBy(ZOOM_STEP)}>
          <Plus size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Fit Diagram to viewer" onClick={fit}>
          <Maximize2 size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Reset viewer" onClick={reset}>
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default InfiniteViewerCanvas;
