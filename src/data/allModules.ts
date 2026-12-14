import type { ModuleDefinition, ModuleId } from '../types/app';
import { GRAMMATICA_MODULE } from './grammaticaData';
import { LEZEN_MODULE, READING_TEXTS } from './lezenData';
import { SCHRIJVEN_MODULE } from './schrijvenData';
import { SPELLING_MODULE } from './spellingData';
import { WERKWOORDSPELLING_MODULE } from './werkwoordspellingData';

export const MODULES: Record<ModuleId, ModuleDefinition> = {
  werkwoordspelling: WERKWOORDSPELLING_MODULE,
  spelling: SPELLING_MODULE,
  grammatica: GRAMMATICA_MODULE,
  lezen: LEZEN_MODULE,
  schrijven: SCHRIJVEN_MODULE,
};

export const MODULE_LIST: ModuleDefinition[] = [
  MODULES.werkwoordspelling,
  MODULES.spelling,
  MODULES.grammatica,
  MODULES.lezen,
  MODULES.schrijven,
];

export function getModuleById(id: ModuleId): ModuleDefinition {
  return MODULES[id];
}

export function getReadingTextById(id?: string) {
  if (!id) return undefined;
  return READING_TEXTS[id];
}
