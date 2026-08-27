// Generic client-side error reporting helper.
// This file used to contain editor-specific reporting hooks. Those have been
// removed; keep a small shim so the app can log errors consistently.

export function reportLovableError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // Always log to console for debugging during development.
  try {
    // Preserve the original data shape used by the app's callers.
    // eslint-disable-next-line no-console
    console.error("Captured error:", { error, context, path: window.location.pathname });
  } catch (e) {
    // ignore logging failures
  }
}
