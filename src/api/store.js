// Tiny shared cache so the shell (status rail, command palette) and pages
// reuse one fetch of calls/agents instead of refetching on every mount.
import { useEffect, useSyncExternalStore } from 'react';
import { agentsApi, callsApi } from './index';

function createResource(fetcher) {
  let state = { data: undefined, error: null, loading: false, loaded: false };
  let inflight = null;
  const subs = new Set();
  const emit = () => subs.forEach((fn) => fn());
  const set = (patch) => {
    state = { ...state, ...patch };
    emit();
  };

  const load = (force = false) => {
    if (inflight) return inflight;
    if (state.loaded && !force) return Promise.resolve(state.data);
    set({ loading: true, error: null });
    inflight = fetcher()
      .then((data) => {
        set({ data, loading: false, loaded: true });
        return data;
      })
      .catch((error) => {
        set({ error, loading: false });
        throw error;
      })
      .finally(() => {
        inflight = null;
      });
    return inflight;
  };

  return {
    load,
    reload: () => load(true).catch(() => {}),
    mutate: (fn) => set({ data: fn(state.data) }),
    reset: () => {
      state = { data: undefined, error: null, loading: false, loaded: false };
      emit();
    },
    subscribe: (fn) => {
      subs.add(fn);
      return () => subs.delete(fn);
    },
    get: () => state,
  };
}

export const callsResource = createResource(() => callsApi.list().then((d) => (Array.isArray(d) ? d : [])));
export const agentsResource = createResource(() => agentsApi.list().then((d) => (Array.isArray(d) ? d : [])));

function useResource(resource) {
  const state = useSyncExternalStore(resource.subscribe, resource.get);
  useEffect(() => {
    resource.load().catch(() => {});
  }, [resource]);
  return {
    data: state.data,
    error: state.error,
    // Treat "not yet requested" as loading so pages render skeletons, not empty states.
    loading: state.loading || (!state.loaded && !state.error),
    reload: resource.reload,
    mutate: resource.mutate,
  };
}

export const useCalls = () => useResource(callsResource);
export const useAgents = () => useResource(agentsResource);

export function resetResources() {
  callsResource.reset();
  agentsResource.reset();
}
