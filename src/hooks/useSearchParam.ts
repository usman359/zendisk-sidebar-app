import { useCallback, useEffect, useState } from "react";

export function useSearchParamState<T>(
  key: string,
  options: {
    defaultValue: T;
    parse?: (value: string | null) => T;
    serialize?: (value: T) => string | null;
    encode?: boolean;
  }
): [T, (next: T) => void] {
  const { defaultValue, parse, serialize, encode = true } = options;

  const getFromURL = useCallback((): T => {
    const sp = new URLSearchParams(window.location.search);
    const raw = sp.get(key);
    return parse ? parse(raw) : (raw as unknown as T) ?? defaultValue;
  }, [key, parse, defaultValue]);

  const [value, setValue] = useState<T>(() => {
    try {
      return getFromURL();
    } catch {
      // ignore parsing errors and fall back to default
      return defaultValue;
    }
  });

  useEffect(() => {
    const onPop = () => {
      setValue(getFromURL());
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [getFromURL]);

  const set = useCallback(
    (next: T) => {
      setValue(next);
      try {
        const sp = new URLSearchParams(window.location.search);
        const str = serialize ? serialize(next) : (next as unknown as string);

        // Build query string manually to allow raw (non-encoded) values for selected keys
        const entries: Array<[string, string]> = [];
        for (const [k, v] of sp.entries()) {
          if (k === key) continue;
          entries.push([k, v]);
        }
        if (str !== null && str !== undefined && str !== "") {
          entries.push([key, String(str)]);
        }

        const query = entries
          .map(([k, v]) => {
            if (!encode && k === key) {
              return `${k}=${v}`;
            }
            return `${encodeURIComponent(k)}=${encodeURIComponent(v)}`;
          })
          .join("&");

        const base = window.location.pathname;
        const hash = window.location.hash;
        const newURL = query.length
          ? `${base}?${query}${hash}`
          : `${base}${hash}`;
        window.history.replaceState(null, "", newURL);
      } catch {
        // ignore errors updating URL
      }
    },
    [key, serialize, encode]
  );

  return [value, set];
}
