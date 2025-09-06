import { useEffect } from "react";

export const useTimeout = (callback, delay) => {
  useEffect(() => {
    if (!delay) return;
    const id = setTimeout(callback, delay);
    return () => clearTimeout(id);
  }, [callback, delay]);
};
