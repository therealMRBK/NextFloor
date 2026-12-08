// Which folding sections of the side panel the user left open or closed, kept in the browser so the panel looks the same next time.

const KEY = "nextfloor.sideFolds";

type Store = Pick<Storage, "getItem" | "setItem">;

/** A section is known by its heading text. */
export const foldKey = (summary: string): string => summary.replace(/\s+/g, " ").trim();

export function loadFolds(store: Store): Record<string, boolean> {
  try {
    const saved = JSON.parse(store.getItem(KEY) ?? "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

export function rememberFold(store: Store, key: string, open: boolean): void {
  try {
    store.setItem(KEY, JSON.stringify({ ...loadFolds(store), [key]: open }));
  } catch {
    // no storage: the sections start as designed
  }
}

/** localStorage, or a store that keeps nothing where the browser refuses access to it. */
export function browserStore(): Store {
  try {
    return localStorage;
  } catch {
    return { getItem: () => null, setItem: () => undefined };
  }
}
