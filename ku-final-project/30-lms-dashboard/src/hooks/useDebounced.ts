import { useState, useEffect } from "react";

export const useDebouncedValue = <T>(value: T, delay: number = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const delayId = setTimeout(() => setDebouncedValue(value), delay);

    return () => clearTimeout(delayId);
  }, [value, delay]);

  return debouncedValue;
};
