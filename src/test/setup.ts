import "@testing-library/jest-dom/vitest";
import "fake-indexeddb/auto";

Range.prototype.getClientRects = function getClientRects() {
  return {
    length: 0,
    item: () => null,
    [Symbol.iterator]: function* iterator() {},
  } as DOMRectList;
};

Range.prototype.getBoundingClientRect = function getBoundingClientRect() {
  return new DOMRect();
};

// jsdom does not implement PointerEvent. Extending MouseEvent gives pointer
// gestures real clientX/clientY so viewer pan tests exercise actual behavior.
if (typeof window.PointerEvent === "undefined") {
  class PointerEventPolyfill extends MouseEvent {
    pointerId: number;
    pointerType: string;

    constructor(type: string, params: PointerEventInit = {}) {
      super(type, params);
      this.pointerId = params.pointerId ?? 1;
      this.pointerType = params.pointerType ?? "mouse";
    }
  }

  window.PointerEvent = PointerEventPolyfill as unknown as typeof PointerEvent;
}
