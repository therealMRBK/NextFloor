// Which folding sections of the side panel the user left open or closed, kept in the browser so the panel looks the same next time.

const KEY = "nextfloor.sideFolds";

type Store = Pick<Storage, "getItem" | "setItem">;

/** Only sections that carry a fixed data-fold id are remembered (not by heading text: that holds counts and names, and changes with the language). */
export const foldId = (el: { getAttribute(name: string): string | null }): string | null => el.getAttribute("data-fold") || null;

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
