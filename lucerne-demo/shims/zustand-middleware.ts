export function persist<T>(creator: any, options: any) {
  return (set: any, get: any) => {
    const storageKey = options?.name || "lucerne-demo";
    let saved: any = null;
    try { saved = JSON.parse(localStorage.getItem(storageKey) || "null"); } catch {}
    const wrappedSet = (partial: any) => {
      set((state: any) => {
        const patch = typeof partial === "function" ? partial(state) : partial;
        const next = { ...state, ...patch };
        try { localStorage.setItem(storageKey, JSON.stringify(options?.partialize ? options.partialize(next) : next)); } catch {}
        return patch;
      });
    };
    const initial = creator(wrappedSet, get);
    const hydrated = saved ? { ...initial, ...saved } : initial;
    queueMicrotask(() => options?.onRehydrateStorage?.()(hydrated, null));
    return hydrated;
  };
}
