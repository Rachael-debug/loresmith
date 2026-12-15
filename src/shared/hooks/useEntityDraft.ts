import { useCallback, useEffect, useState } from "react";
import { getEntity } from "../../db/entities";
import type { AnyEntity } from "../../types/entities";

/**
 * Editor draft state: starts from `initial`, is replaced by the stored entity
 * once it loads (when `id` is set), and is patched one field at a time.
 *
 * Mount a fresh editor per id (e.g. `key={id}`) so a new draft never inherits
 * the previous one.
 */
export function useEntityDraft<T extends AnyEntity>(
  id: string | undefined,
  initial: Partial<T>,
) {
  const [draft, setDraft] = useState<Partial<T>>(initial);

  useEffect(() => {
    if (!id) return;
    getEntity(id).then((existing) => {
      if (existing) setDraft(existing as T);
    });
  }, [id]);

  const handleChange = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  }, []);

  return { draft, handleChange };
}
