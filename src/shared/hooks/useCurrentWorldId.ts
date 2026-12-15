import { useParams } from "react-router-dom";
import { useWorldStore } from "../../store/worldStore";

/**
 * The world the user is currently in: the `:worldId` route param when there is
 * one, otherwise the world store's `currentWorldId`.
 *
 * Inside `/world/:worldId/*` the param wins, so a page has the right id on the
 * very first render after navigation, before WorldShell syncs it into the
 * store.
 */
export function useCurrentWorldId(): string | null {
  const { worldId } = useParams<{ worldId?: string }>();
  const storeWorldId = useWorldStore((s) => s.currentWorldId);
  return worldId ?? storeWorldId;
}
