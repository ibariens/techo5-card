// TECHO5 sends each finished request on the Home Assistant event bus.
// Older requests can be reconstructed only in part from recorded sensor changes.
import { root } from "./routing";
import { TURN_EVENT, fromEvent, type Turn } from "./contract";
import type { HassEntity, HomeAssistant } from "./types";

export { TURN_EVENT };

export interface Heard {
  at: number;
  turn: Turn;
}

type VoiceEvent = { data: Record<string, string>; time_fired?: string };
type Field = "heard" | "reply" | "wake_word";
type Sensor = { device: string; field: Field };
type Sample = { s: string; lc?: number; lu: number };
type History = Record<string, Sample[]>;

function decode(event: VoiceEvent, allowed: Set<string>): Heard | null {
  const d = event?.data;
  // ESPHome supplies the actual registry id. A room name is not an identifier.
  if (!d || !allowed.has(d.device_id) || String(d.version) !== "1") return null;
  let outcome: Turn["outcome"];
  switch (d.ended) {
    case "answered": outcome = "completed"; break;
    case "no_speech":
    case "canceled": outcome = "cancelled"; break;
    case "error": outcome = d.error === "timeout" ? "timeout" : "failed"; break;
    default: return null;
  }
  const turn = fromEvent({
    ...d, version: "1", outcome, speak_ms: d.reply_ms,
    wake_word: d.wake_word || d.trigger?.replace(/_/g, " ") || "Voice",
  });
  const at = event.time_fired ? Date.parse(event.time_fired) : Date.now();
  return turn && Number.isFinite(at) ? { at, turn } : null;
}

function slug(value?: string | null): string {
  return (value || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function sensors(hass: HomeAssistant, allowed: Set<string>): Map<string, Sensor> {
  const out = new Map<string, Sensor>();
  const entries = hass.entities ?? {};
  const devices = Object.values(hass.devices ?? {});
  for (const id of new Set([...Object.keys(entries), ...Object.keys(hass.states ?? {})])) {
    if (!id.startsWith("sensor.")) continue;
    const entity = entries[id] as (HassEntity & { original_name?: string; name?: string }) | undefined;
    const device = root(hass,entity?.device_id);
    if (device) {
      if (!allowed.has(device)) continue;
      const names = [entity?.original_name, entity?.name, id.slice(7), hass.states?.[id]?.attributes?.friendly_name];
      for (const name of names) {
        const match = slug(name).match(/(?:^|_)last_(heard|reply|wake_word)$/);
        if (!match) continue;
        out.set(id, { device, field: match[1] as Field });
        break;
      }
    } else if (!entity) {
      // Only trust an exact, unique device prefix while the registry is missing.
      const match = id.match(/^sensor\.(.+)_last_(heard|reply|wake_word)$/);
      if (!match) continue;
      const owners = devices.filter((d) => slug(d.name) === match[1]);
      if (owners.length === 1 && allowed.has(owners[0].id)) {
        out.set(id, { device: owners[0].id, field: match[2] as Field });
      }
    }
  }
  return out;
}

function rows(history: History, ids: Map<string, Sensor>, start: number, end: number): Heard[] {
  const changes: (Sensor & { at: number; value: string })[] = [];
  for (const [id, sensor] of ids) {
    for (const sample of history[id] ?? []) {
      const at = (sample.lc ?? sample.lu) * 1000;
      const value = sample.s?.trim();
      if (!(at >= start && at < end) || !value || value === "unknown" || value === "unavailable") continue;
      changes.push({ ...sensor, at, value });
    }
  }

  // The recorder stores changes, so repeated phrases can be absent. Pair a reply
  // only with a recent, unanswered request on this device and never across a wake.
  const wake = new Map<string, { at: number; value: string }>();
  const pending = new Map<string, Heard>();
  const result: Heard[] = [];
  for (const change of changes.sort((a, b) => a.at - b.at)) {
    const { device, field, at, value } = change;
    if (field === "wake_word") {
      wake.set(device, change);
      pending.delete(device);
      continue;
    }
    const last = pending.get(device);
    pending.delete(device);
    if (field === "reply" && last && at - last.at <= 30_000) {
      last.turn.reply = value;
      continue;
    }
    const word = wake.get(device);
    wake.delete(device);
    // An empty id marks sensor rows. They have no recording or phase information.
    const row: Heard = { at, turn: {
      version: 1, id: "", device, slot: 1, outcome: "completed",
      wake_word: word && at - word.at <= 30_000 ? word.value : "Voice",
      [field]: value,
    } };
    result.push(row);
    if (field === "heard") pending.set(device, row);
  }
  return result;
}

export async function streamTurns(
  hass: HomeAssistant,
  since: Date,
  devices: string[],
  found: (turns: Heard[]) => void
): Promise<() => void> {
  const allowed = new Set(devices.length ? devices : Object.keys(hass.devices ?? {}));
  allowed.delete("");
  const ids = sensors(hass, allowed);
  const end = Date.now();
  let stopped = false;
  const receive = (event: VoiceEvent) => {
    if (stopped) return;
    const row = decode(event, allowed);
    if (row && row.at >= since.getTime()) found([row]);
  };
  // Start listening immediately. Either channel can work without the other.
  const listen = async () => {
    const connection = hass.connection;
    if (connection?.subscribeEvents) return connection.subscribeEvents<Record<string, string>>(receive, TURN_EVENT);
    return connection?.subscribeMessage?.<VoiceEvent>(receive, {
      type: "subscribe_events", event_type: TURN_EVENT,
    });
  };
  const subscription = listen().catch(() => undefined);
  const past = async (): Promise<Heard[]> => {
    if (!ids.size || !hass.callWS) return [];
    const result = await hass.callWS<History>({
      type: "history/history_during_period",
      start_time: since.toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: [...ids.keys()], include_start_time_state: false,
      minimal_response: true, no_attributes: true,
    });
    return rows(result, ids, since.getTime(), end);
  };
  void past().catch(() => []).then((batch) => {
    if (!stopped) found(batch);
  });
  return () => {
    stopped = true;
    void subscription.then((stop) => stop?.()).catch(() => undefined);
  };
}
