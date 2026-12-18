// Device identity uses the HA registry. Home Assistant names, firmware names,
// and ESPHome action prefixes can all differ on a renamed speaker.
import type { CardConfig, HassDevice, HassEntity, HomeAssistant, Speaker } from "./types";
import { techoKey } from "./aliases";

const slug = (s?: string | null) => (s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g,"")
  .toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
export const originalEntities = Symbol("source entities");
const binding = Symbol("techo5 configuration");
type Bound = HassDevice & { [binding]?: Speaker };
const manual = (d: HassDevice) => (d as Bound)[binding];

export function root(h: HomeAssistant, id?: string): string {
  const seen = new Set<string>();
  while (id && !seen.has(id)) {
    seen.add(id);
    const d: HassDevice | undefined = h.devices?.[id];
    const parent: string | null | undefined = d?.parent_device_id || d?.via_device_id;
    if (!parent || !h.devices?.[parent]) break;
    id = parent;
  }
  return id || "";
}

function prefixes(h: HomeAssistant) {
  const services = h.services?.esphome || {};
  return new Set(Object.keys(services).flatMap(name => {
    const m = name.match(/^(.+)_(?:announce_house|intercom_call|phone_hangup|phone_answer)$/);
    return m ? [m[1]] : [];
  }));
}

export function members(h: HomeAssistant, id: string) {
  return Object.values(h.entities || {}).filter(e => e.device_id && root(h,e.device_id) === id && !e.hidden);
}

function anchors(entries: HassEntity[]) {
  return entries.flatMap(e => {
    const id = e.entity_id;
    const match = id.match(/^(?:button|media_player|sensor|assist_satellite)\.(.+?)_(?:stop_alarm_or_timer|speaker|phone|assist_satellite|last_heard|cancel_request)$/);
    if (match) return [match[1]];
    return id.startsWith("assist_satellite.") ? [id.split(".")[1]] : [];
  });
}

export function nodeFor(h: HomeAssistant, d: HassDevice) {
  const override = manual(d)?.node;
  if (override) return override;
  const nodes = prefixes(h);
  const own = members(h,d.id);
  const matches = [...new Set(anchors(own).filter(p => nodes.has(p)))];
  const direct = slug(d.name);
  if (matches.length === 1) return matches[0];
  if (nodes.has(direct) && (!matches.length || matches.includes(direct))) return direct;
  // Only accept a single unambiguous prefix. A similar name must never cause
  // a microphone to open in another room.
  return "";
}

export function callName(_h: HomeAssistant, d: HassDevice) {
  return manual(d)?.name || d.name || "";
}
export function phoneFor(h: HomeAssistant, d: HassDevice) {
  return manual(d)?.phone || members(h,d.id).find(e => techoKey(h,e)?.name === "phone")?.entity_id;
}
export function assistFor(d: HassDevice) { return manual(d)?.entity; }

export function recognized(h: HomeAssistant, d: HassDevice) {
  if (d.disabled_by || root(h,d.id) !== d.id) return false;
  if (manual(d) || /techo5/i.test(d.manufacturer || "")) return true;
  if (/techo5/i.test(d.model || "")) return true;
  // Some releases place the manufacturer on a child only.
  if (Object.values(h.devices || {}).some(child =>
      /techo5/i.test(child.manufacturer || "") && root(h,child.id) === d.id)) return true;
  if (!/echo (dot|input|pop)|biscuit|donut|cannoli|brownie|churro|cupcake|radar/i.test(d.model || "")
      && d.manufacturer) return false;
  const node = nodeFor(h,d);
  return !!node && !!h.services?.esphome?.[node+"_announce_house"] && members(h,d.id).some(
    e => e.entity_id.startsWith("assist_satellite.") || e.entity_id.endsWith("_stop_alarm_or_timer"));
}

// Keep legacy speakers lists working without mutating Home Assistant's registry.
// A user can also select a speaker through its entity when a device ID is unknown.
export function configured(h: HomeAssistant, cfg: CardConfig): HomeAssistant {
  if (!cfg.speakers?.length && !cfg.node && !cfg.entity) return h;
  const devices: Record<string,Bound> = { ...h.devices };
  const entities = { ...h.entities };
  const view: HomeAssistant = Object.create(h);
  Object.defineProperties(view,{ devices:{value:devices}, entities:{value:entities}, [originalEntities]:{value:h.entities} });
  for (const raw of cfg.speakers || [{node:cfg.node || "", name:"", entity:cfg.entity, device_id:cfg.device_id}]) {
    const entity = raw.entity || "";
    let id = root(h,raw.device_id || h.entities?.[entity]?.device_id || h.entities?.[raw.phone || ""]?.device_id);
    if (!id && raw.node) {
      const match = Object.values(h.devices || {}).filter(d => root(h,d.id) === d.id &&
        (slug(d.name) === raw.node || anchors(members(h,d.id)).includes(raw.node)));
      if (match.length === 1) id = match[0].id;
    }
    const node = raw.node || (id && h.devices[id] ? nodeFor(h,h.devices[id]) : "");
    if (!id && !node && !h.states?.[entity]) continue;
    id ||= "techo5:" + (node || entity);
    const old = devices[id];
    const name = raw.name || old?.name || node || entity;
    const options = { ...raw, node, name, entity:entity.startsWith("assist_satellite.") ? entity : undefined };
    devices[id] = { ...old, id, name, manufacturer:"TECHO5", [binding]:options };
    for (const eid of Object.keys(h.states || {})) {
      if (h.entities?.[eid]?.device_id) continue;
      if (eid === entity || eid === raw.phone || (node && eid.split(".")[1]?.startsWith(node+"_"))) {
        entities[eid] = { ...entities[eid], entity_id:eid, device_id:id };
      }
    }
  }
  return view;
}
export function configuredId(h:HomeAssistant,cfg:CardConfig) {
  if (cfg.device_id) return root(h,cfg.device_id);
  if (cfg.entity) return root(h,h.entities?.[cfg.entity]?.device_id) || "unknown";
  const wanted = cfg.default_speaker || cfg.node || cfg.speakers?.[0]?.node;
  if (!wanted) return "";
  return Object.values(h.devices || {}).find(d => manual(d)?.node === wanted)?.id || "unknown";
}
