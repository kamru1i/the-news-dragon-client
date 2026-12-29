import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "newsdragon_bookmarks";

const BookmarksContext = createContext({
  bookmarks: [],
  isBookmarked: () => false,
  toggleBookmark: () => {},
  clearBookmarks: () => {},
});

const loadBookmarks = () => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item._id === "string")
      : [];
  } catch {
    return [];
  }
};

export const BookmarksProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState(loadBookmarks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota/access errors
    }
  }, [bookmarks]);

  const isBookmarked = (id) => bookmarks.some((item) => item._id === id);

  const toggleBookmark = (article) => {
    if (!article?._id) return;
    setBookmarks((prev) => {
      const exists = prev.some((item) => item._id === article._id);
      if (exists) {
        return prev.filter((item) => item._id !== article._id);
      }
      return [article, ...prev];
    });
  };

  const clearBookmarks = () => setBookmarks([]);

  return (
    <BookmarksContext.Provider
      value={{ bookmarks, isBookmarked, toggleBookmark, clearBookmarks }}
    >
      {children}
    </BookmarksContext.Provider>
  );
};

export const useBookmarks = () => useContext(BookmarksContext);
