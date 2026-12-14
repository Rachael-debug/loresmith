import type { ReactNode } from 'react';
import type { AnyEntity } from '../../types/entities';
import { EntityLookupContext } from './entityLookup';

export function EntityLookupProvider({ entities, children }: { entities: AnyEntity[]; children: ReactNode }) {
  const entitiesByName = new Map(entities.map((e) => [e.name.toLowerCase(), { id: e.id, type: e.type }]));
  return <EntityLookupContext.Provider value={{ entitiesByName }}>{children}</EntityLookupContext.Provider>;
}
