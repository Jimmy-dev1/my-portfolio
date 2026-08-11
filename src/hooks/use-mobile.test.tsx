import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useIsMobile } from "./use-mobile";

type ChangeListener = () => void;

const mockMatchMedia = () => {
  const listeners = new Set<ChangeListener>();
  const removeEventListener = vi.fn((_: string, listener: ChangeListener) => {
    listeners.delete(listener);
  });

  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: window.innerWidth < 768,
    media: query,
    onchange: null,
    addEventListener: (_: string, listener: ChangeListener) => {
      listeners.add(listener);
    },
    removeEventListener,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

  return {
    removeEventListener,
    resizeTo(width: number) {
      window.innerWidth = width;
      listeners.forEach((listener) => listener());
    },
  };
};

const setWidth = (width: number) => {
  window.innerWidth = width;
};

describe("useIsMobile", () => {
  const originalWidth = window.innerWidth;
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.innerWidth = originalWidth;
    window.matchMedia = originalMatchMedia;
    vi.restoreAllMocks();
  });

  it("reports mobile below the 768px breakpoint", () => {
    mockMatchMedia();
    setWidth(500);

    const { result } = renderHook(() => useIsMobile());

    expect(result.current).toBe(true);
  });

  it("reports desktop at the breakpoint", () => {
    mockMatchMedia();
    setWidth(768);

    const { result } = renderHook(() => useIsMobile());

    expect(result.current).toBe(false);
  });

  it("updates when the media query changes", () => {
    const mql = mockMatchMedia();
    setWidth(1024);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    act(() => {
      mql.resizeTo(400);
    });

    expect(result.current).toBe(true);
  });

  it("removes its listener on unmount", () => {
    const mql = mockMatchMedia();
    setWidth(1024);

    const { unmount } = renderHook(() => useIsMobile());
    unmount();

    expect(mql.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });

  it("queries one pixel below the breakpoint", () => {
    mockMatchMedia();
    setWidth(1024);

    renderHook(() => useIsMobile());

    expect(window.matchMedia).toHaveBeenCalledWith("(max-width: 767px)");
  });
});
