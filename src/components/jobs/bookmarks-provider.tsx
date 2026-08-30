"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type BookmarksContextValue = {
  saved: string[];
  toggle: (slug: string) => void;
  isSaved: (slug: string) => boolean;
};

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);

  const value = useMemo<BookmarksContextValue>(
    () => ({
      saved,
      toggle: (slug) =>
        setSaved((current) =>
          current.includes(slug)
            ? current.filter((item) => item !== slug)
            : [...current, slug]
        ),
      isSaved: (slug) => saved.includes(slug),
    }),
    [saved]
  );

  return (
    <BookmarksContext.Provider value={value}>{children}</BookmarksContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarksContext);
  if (!context) {
    throw new Error("useBookmarks must be used within BookmarksProvider");
  }
  return context;
}
