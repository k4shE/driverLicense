"use client";

import { useState } from "react";

const STORAGE_KEY = "driver-license-grid-view";

function getInitialGridView(defaultValue: boolean) {
  if (typeof window === "undefined") {
    return defaultValue;
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY);

  if (storedValue === "true" || storedValue === "false") {
    return storedValue === "true";
  }

  return defaultValue;
}

export function useGridViewPreference(defaultValue = false) {
  const [gridView, setGridView] = useState(() =>
    getInitialGridView(defaultValue)
  );

  const updateGridView = (nextValue: boolean) => {
    setGridView(nextValue);
    window.localStorage.setItem(STORAGE_KEY, String(nextValue));
  };

  return {
    gridView,
    setGridView: updateGridView,
    toggleGridView: () => updateGridView(!gridView),
  };
}
