import { useCallback, useEffect, useState } from "react";
import {
  getAllEntities,
  getEntitiesByType,
  getRelationships,
} from "../../db/entities";
import type { AnyEntity, Relationship } from "../../types/entities";

/**
 * Loads world-scoped data, reloads it when `worldId` changes, and returns a
 * `reload` function for after a write.
 *
 * `load` must be stable (a module-level function or a `useCallback`), because
 * a new identity triggers a reload. A load that finishes after the world has
 * changed is ignored. The previous data stays visible until the new load
 * resolves, which matches how the pages behaved before this hook existed.
 *
 * This deliberately does not use Dexie's `useLiveQuery`: pages only reload
 * when they ask to, so behaviour is the same as before.
 */
export function useWorldQuery<T>(
  worldId: string | null | undefined,
  load: (worldId: string) => Promise<T>,
  initial: T,
): [T, () => Promise<void>] {
  const [data, setData] = useState<T>(initial);

  useEffect(() => {
    if (!worldId) return;
    let cancelled = false;
    load(worldId).then((next) => {
      if (!cancelled) setData(next);
    });
    return () => {
      cancelled = true;
    };
  }, [worldId, load]);

  const reload = useCallback(async () => {
    if (!worldId) return;
    setData(await load(worldId));
  }, [worldId, load]);

  return [data, reload];
}

const NO_ENTITIES: AnyEntity[] = [];
const NO_RELATIONSHIPS: Relationship[] = [];

/** Every entity in the world. */
export function useWorldEntities(worldId: string | null | undefined) {
  return useWorldQuery(worldId, getAllEntities, NO_ENTITIES);
}

/** Entities of one type in the world, e.g. `useEntitiesOfType<Character>(id, "character")`. */
export function useEntitiesOfType<T extends AnyEntity>(
  worldId: string | null | undefined,
  type: T["type"],
) {
  const load = useCallback(
    (id: string) => getEntitiesByType<T>(id, type),
    [type],
  );
  return useWorldQuery<T[]>(worldId, load, NO_ENTITIES as T[]);
}

/** Every relationship in the world. */
export function useRelationships(worldId: string | null | undefined) {
  return useWorldQuery(worldId, getRelationships, NO_RELATIONSHIPS);
}
