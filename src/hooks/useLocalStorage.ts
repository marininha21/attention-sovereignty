import { useState, useEffect, useRef } from 'react';

/**
 * Generic hook for managing localStorage state.
 *
 * The serializer is captured once on first render via a ref so that callers
 * can safely pass an inline object literal without triggering an infinite
 * effect loop (the previous implementation kept the serializer in deps, which
 * caused a re-render cycle every time the caller re-rendered).
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  serializer?: {
    serialize: (value: T) => string;
    deserialize: (value: string) => T;
  }
) {
  // Capture the serializer once; updates after mount are intentionally ignored.
  const serializerRef = useRef(serializer);

  const serialize: (value: T) => string = serializerRef.current?.serialize ?? JSON.stringify;
  const deserialize: (value: string) => T = serializerRef.current?.deserialize ?? JSON.parse;

  // Also keep a ref to the latest deserialize so the storage event handler
  // can use it without being listed as a dep.
  const deserializeRef = useRef(deserialize);
  deserializeRef.current = deserialize;

  const [state, setState] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? deserialize(item) : defaultValue;
    } catch (error) {
      console.warn(`Failed to load ${key} from localStorage:`, error);
      return defaultValue;
    }
  });

  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(state) : value;
      setState(valueToStore);
      localStorage.setItem(key, serialize(valueToStore));
    } catch (error) {
      console.warn(`Failed to save ${key} to localStorage:`, error);
    }
  };

  // Sync with localStorage changes from other tabs.
  // key is the only real dep; deserialize comes from the ref.
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setState(deserializeRef.current(e.newValue));
        } catch (error) {
          console.warn(`Failed to sync ${key} from localStorage:`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [state, setValue] as const;
}
