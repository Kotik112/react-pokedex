import {useEffect, useState} from "react";

/**
 * Debounce hook to delay the execution of a function.
 * This is primarily used to prevent unnecessary re-renders when using the search bar.
 *
 * @param value
 * @param delay
 * @returns debounced value
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timeout = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timeout);
    }, [value, delay])

    return debouncedValue;
}
