import { useEffect } from "react";

/**
 * Run a callback function on mount
 * @param fn callback function to run on mount
 * @returns
 */
export const useMountEffect = (fn: () => void) => useEffect(fn, []);
