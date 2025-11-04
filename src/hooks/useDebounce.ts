import { useEffect, useRef } from 'react';

type CleanupFn = void | (() => void) | Promise<void>;

/**
 * Runs `effect` after `delay` ms whenever any of the `deps`
 * change. If a new change comes in before `delay` is up, the
 * previous timer is cleared and (optionally) its cleanup is run.
 */
export default function useDebounce(
  effect: () => CleanupFn,
  delay: number,
  deps: unknown[] = []
) {
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cleanup = useRef<(() => void) | null>(null);

  useEffect(() => {
    // clear any in-flight timer
    if (timeout.current) {
      clearTimeout(timeout.current);
    }
    // run previous cleanup (if it returned one)
    if (cleanup.current) {
      cleanup.current();
      cleanup.current = null;
    }

    // schedule new call
    timeout.current = setTimeout(() => {
      const maybeCleanup = effect();
      // if effect returns a cleanup fn, hold onto it
      if (typeof maybeCleanup === 'function') {
        cleanup.current = maybeCleanup;
      }
    }, delay);

    // cleanup on unmount or deps change
    return () => {
      if (timeout.current) {
        clearTimeout(timeout.current);
      }
      if (cleanup.current) {
        cleanup.current();
      }
    };
    // include delay + user deps
  }, [...deps, delay]);
}
