"use client";

import { useState } from "react";

export function usePagination(scope: unknown, refreshKey = 0) {
  const scopeKey = JSON.stringify(scope);
  const [state, setState] = useState({ scopeKey, page: 1, size: 20, revision: 0 });
  const [loadedKey, setLoadedKey] = useState("");
  if (state.scopeKey !== scopeKey) setState({ ...state, scopeKey, page: 1, revision: state.revision + 1 });
  const page = state.scopeKey === scopeKey ? state.page : 1;
  const size = state.size;
  const key = JSON.stringify([scopeKey, page, size, state.revision, refreshKey]);
  return {
    page,
    size,
    offset: (page - 1) * size,
    loading: key !== loadedKey,
    onPageChange: (next: number) => setState((prev) => next === prev.page ? prev : ({ ...prev, page: next, revision: prev.revision + 1 })),
    onSizeChange: (next: number) => setState((prev) => next === prev.size ? prev : ({ ...prev, size: next, page: 1, revision: prev.revision + 1 })),
    acceptTotal: (total: number) => {
      const last = Math.max(1, Math.ceil(total / size));
      if (page > last) {
        setState((prev) => ({ ...prev, page: last, revision: prev.revision + 1 }));
        return false;
      }
      setLoadedKey(key);
      return true;
    },
  };
}
