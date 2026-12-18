// Use Home Assistant directly. The display registry and the states suffice for
// normal use. Admins can also match renamed entities and enable ring segments.
import { originalEntities } from "./routing";
import { techoKey } from "./aliases";
import type { HassEntity, HomeAssistant } from "./types";
export interface Tagged extends HassEntity { name: string; slot: number }
export interface Known {
  entityId: string; deviceId: string; name: string; slot: number; disabled: boolean;
}
type Entry = HassEntity & {unique_id?: string; disabled_by?: string | null; platform?: string};
export type Index = Map<string, Tagged[]>;
export const KEYS_READY = "techo5-keys";
type Registry = { display: HomeAssistant["entities"]; known: Map<string, Known> };
const cache = new WeakMap<object,Registry>();
export function keys(hass: HomeAssistant): Map<string,Known> | null {
  const link = hass.connection;
  if (!link || !hass.user?.is_admin || !hass.callWS) return null;
  const display = (hass as HomeAssistant & {[originalEntities]?:HomeAssistant["entities"]})[originalEntities] || hass.entities;
  const previous = cache.get(link);
  if (previous && previous.display === display) return previous.known;
  const next = {display, known:previous?.known || new Map<string,Known>()};
  cache.set(link,next);
  void hass.callWS<Entry[]>({type:"config/entity_registry/list"}).then(entries => {
    if (!Array.isArray(entries) || cache.get(link) !== next) return;
    const known = new Map<string,Known>();
    for (const e of entries) {
      if (!e.device_id || e.platform !== "esphome") continue;
      const match = techoKey(hass,e,e.unique_id);
      if (match) known.set(e.entity_id, {entityId:e.entity_id, deviceId:e.device_id, ...match, disabled:!!e.disabled_by});
    }
    next.known = known;
    window.dispatchEvent(new Event(KEYS_READY));
  }).catch(() => { /* Display registry remains available to this user. */ });
  return next.known;
}

export function tag(hass:HomeAssistant, entries:HassEntity[]): Tagged[] {
  const known = keys(hass);
  return entries.map(e => {
    const saved = known?.get(e.entity_id);
    const match = saved && saved.deviceId === e.device_id ? saved : techoKey(hass,e);
    return { ...e, name:match?.name || "", slot:match?.slot || 0 };
  });
}
export function index(entries:Tagged[]): Index {
  const out:Index = new Map();
  for (const e of entries) {
    const list = out.get(e.name);
    if (list) list.push(e); else out.set(e.name,[e]);
  }
  for (const list of out.values()) list.sort((a,b) => a.slot-b.slot);
  return out;
}
