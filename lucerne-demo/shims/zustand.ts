import { useSyncExternalStore } from "react";

type Setter<T> = (partial: Partial<T> | ((state: T) => Partial<T>)) => void;
type Creator<T> = (set: Setter<T>, get: () => T) => T;

function buildStore<T>(creator: Creator<T>) {
  let state: T;
  const listeners = new Set<() => void>();
  const set: Setter<T> = (partial) => {
    const next = typeof partial === "function" ? partial(state) : partial;
    state = Object.assign({}, state, next);
    listeners.forEach((listener) => listener());
  };
  const get = () => state;
  state = creator(set, get);

  const useStore = <U = T>(selector: (value: T) => U = ((value: T) => value as unknown as U)) =>
    useSyncExternalStore(
      (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
      () => selector(state),
      () => selector(state),
    );

  Object.assign(useStore, { getState: get, setState: set, subscribe: (listener: () => void) => { listeners.add(listener); return () => listeners.delete(listener); } });
  return useStore;
}

export function create<T>(creator?: Creator<T>): any {
  return creator ? buildStore(creator) : (nextCreator: Creator<T>) => buildStore(nextCreator);
}
