import { useState } from "react";

/**
 * Calls `reset` during render whenever `value` changes, e.g. to clear a
 * selection when the world changes. Uses React's "adjust state while
 * rendering" pattern, which avoids an extra effect-driven render.
 */
export function useResetOnChange<T>(value: T, reset: () => void) {
  const [prev, setPrev] = useState(value);
  if (prev !== value) {
    setPrev(value);
    reset();
  }
}
