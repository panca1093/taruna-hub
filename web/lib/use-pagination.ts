"use client";

import { useState } from "react";

export function usePagination(scope: unknown) {
  const scopeKey = JSON.stringify(scope);
  const [state, setState] = useState({ scopeKey, page: 1, size: 20 });
  const [loadedKey, setLoadedKey] = useState("");
  if (state.scopeKey !== scopeKey) setState({ ...state, scopeKey, page: 1 });
  const page = state.scopeKey === scopeKey ? state.page : 1;
  const size = state.size;
  const key = JSON.stringify([scopeKey, page, size]);
  return {
    page,
    size,
    offset: (page - 1) * size,
    loading: key !== loadedKey,
    onPageChange: (next: number) => setState((prev) => ({ ...prev, page: next })),
    onSizeChange: (next: number) => setState((prev) => ({ ...prev, size: next, page: 1 })),
    acceptTotal: (total: number) => {
      const last = Math.max(1, Math.ceil(total / size));
      if (page > last) {
        setState((prev) => ({ ...prev, page: last }));
        return false;
      }
      setLoadedKey(key);
      return true;
    },
  };
}
