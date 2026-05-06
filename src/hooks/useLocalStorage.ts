import { useEffect, useState } from "react";

function getInitialValue<StoredData>(key: string, fallback: () => StoredData): StoredData {
  const savedItem = localStorage.getItem(key);
  
  if (!savedItem) {
    return fallback();
  }
  
  try {
    return JSON.parse(savedItem) as StoredData;
  } catch {
    return fallback();
  }
}

export function useLocalStorageState<StoredData>(key: string, initializer: () => StoredData) {
  const [state, setState] = useState<StoredData>(() => getInitialValue(key, initializer));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // erros nao importam ainda
    }
  }, [key, state]);

  return [state, setState] as const;
}
