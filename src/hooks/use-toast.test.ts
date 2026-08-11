import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type ToastModule = typeof import("./use-toast");

// The module keeps toast state in module scope, so every test gets a fresh copy.
const loadModule = async (): Promise<ToastModule> => {
  vi.resetModules();
  return import("./use-toast");
};

describe("use-toast reducer", () => {
  let reducer: ToastModule["reducer"];

  beforeEach(async () => {
    ({ reducer } = await loadModule());
  });

  it("adds a toast and keeps only the newest one", () => {
    const first = reducer({ toasts: [] }, { type: "ADD_TOAST", toast: { id: "1", open: true } });
    expect(first.toasts).toHaveLength(1);

    const second = reducer(first, { type: "ADD_TOAST", toast: { id: "2", open: true } });
    expect(second.toasts.map((t) => t.id)).toEqual(["2"]);
  });

  it("updates only the matching toast", () => {
    const state = {
      toasts: [
        { id: "1", title: "one", open: true },
        { id: "2", title: "two", open: true },
      ],
    };

    const next = reducer(state, { type: "UPDATE_TOAST", toast: { id: "1", title: "updated" } });

    expect(next.toasts[0].title).toBe("updated");
    expect(next.toasts[1].title).toBe("two");
  });

  it("closes a single toast on dismiss", () => {
    const state = {
      toasts: [
        { id: "1", open: true },
        { id: "2", open: true },
      ],
    };

    const next = reducer(state, { type: "DISMISS_TOAST", toastId: "1" });

    expect(next.toasts.map((t) => t.open)).toEqual([false, true]);
  });

  it("closes every toast when dismissed without an id", () => {
    const state = {
      toasts: [
        { id: "1", open: true },
        { id: "2", open: true },
      ],
    };

    const next = reducer(state, { type: "DISMISS_TOAST", toastId: undefined });

    expect(next.toasts.every((t) => t.open === false)).toBe(true);
  });

  it("removes a single toast by id", () => {
    const state = { toasts: [{ id: "1" }, { id: "2" }] };

    const next = reducer(state, { type: "REMOVE_TOAST", toastId: "1" });

    expect(next.toasts.map((t) => t.id)).toEqual(["2"]);
  });

  it("removes every toast when called without an id", () => {
    const state = { toasts: [{ id: "1" }, { id: "2" }] };

    const next = reducer(state, { type: "REMOVE_TOAST", toastId: undefined });

    expect(next.toasts).toEqual([]);
  });
});

describe("useToast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("exposes toasts created through toast()", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "Saved" });
    });

    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0]).toMatchObject({ title: "Saved", open: true });
  });

  it("generates a unique id per toast", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    let firstId = "";
    let secondId = "";
    act(() => {
      firstId = toast({ title: "first" }).id;
      secondId = toast({ title: "second" }).id;
    });

    expect(firstId).not.toBe(secondId);
    // TOAST_LIMIT is 1, so only the latest toast survives.
    expect(result.current.toasts.map((t) => t.id)).toEqual([secondId]);
  });

  it("updates a toast through the returned update()", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    let handle: ReturnType<typeof toast>;
    act(() => {
      handle = toast({ title: "before" });
    });
    act(() => {
      handle.update({ id: handle.id, title: "after" });
    });

    expect(result.current.toasts[0].title).toBe("after");
  });

  it("closes then removes a toast after the remove delay", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "bye" }).dismiss();
    });
    expect(result.current.toasts[0].open).toBe(false);

    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(result.current.toasts).toEqual([]);
  });

  it("queues the removal only once per toast", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());
    const setTimeoutSpy = vi.spyOn(globalThis, "setTimeout");

    act(() => {
      const handle = toast({ title: "twice" });
      handle.dismiss();
      handle.dismiss();
    });

    expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
    expect(result.current.toasts[0].open).toBe(false);
    setTimeoutSpy.mockRestore();
  });

  it("dismisses through onOpenChange(false)", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "closable" });
    });
    act(() => {
      result.current.toasts[0].onOpenChange?.(false);
    });

    expect(result.current.toasts[0].open).toBe(false);
  });

  it("keeps the toast open when onOpenChange(true) fires", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "stays" });
    });
    act(() => {
      result.current.toasts[0].onOpenChange?.(true);
    });

    expect(result.current.toasts[0].open).toBe(true);
  });

  it("dismisses every toast when dismiss() is called without an id", async () => {
    const { toast, useToast } = await loadModule();
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "a" });
    });
    act(() => {
      result.current.dismiss();
    });

    expect(result.current.toasts[0].open).toBe(false);
  });

  it("stops receiving updates once unmounted", async () => {
    const { toast, useToast } = await loadModule();
    const { result, unmount } = renderHook(() => useToast());

    act(() => {
      toast({ title: "first" });
    });
    const snapshot = result.current.toasts;
    unmount();

    act(() => {
      toast({ title: "second" });
    });

    expect(result.current.toasts).toBe(snapshot);
  });
});
