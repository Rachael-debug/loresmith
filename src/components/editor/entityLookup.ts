import { createContext, useContext } from 'react';
import type { AnyEntity } from '../../types/entities';

interface EntityLookupValue {
  entitiesByName: Map<string, { id: string; type: AnyEntity['type'] }>;
}

export const EntityLookupContext = createContext<EntityLookupValue>({ entitiesByName: new Map() });

export function useEntityLookup() {
  return useContext(EntityLookupContext);
}
