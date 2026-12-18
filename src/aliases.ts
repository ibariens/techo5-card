// Adapt TECHO5 ESPHome entities to the roles used by the satellite card.
// See HuskerMinion/techo5, tools/ha/echo_settings.py for registry IDs and
// echod/internal/component/all/all_test.go for the firmware's object IDs.
import type { HassEntity, HomeAssistant } from "./types";

type Key = { name: string; slot: number };
type RegistryEntity = HassEntity & {
  unique_id?: string | null;
  original_name?: string | null;
  platform?: string | null;
};

// Match within a domain. A physical mute button sensor must never become
// the microphone switch. Longest suffix first keeps e.g. Call volume
// separate from Volume, even in a display registry without unique IDs.
const aliases = new Map<string, Map<string, string>>();
function names(domain: string, ...entries: string[]) {
  const table = new Map<string, string>();
  for (const entry of entries) {
    const [role, ...other] = entry.split(" ");
    for (const key of [role, ...other]) table.set(key, role);
  }
  aliases.set(domain, table);
}

names("light", "ring led_ring light_ring", "segment led_ring_segment ring_segment", "screen");
names("switch",
  "mic_mute microphone_mute", "microphone_leveling",
  "microphone_cancel_echo microphone_echo_cancellation",
  "microphone_denoise microphone_noise_reduction",
  "microphone_end_of_speech end_of_speech_on_the_device",
  "microphone_preroll_with_sound microphone_pre_roll_with_wake_sound",
  "speaker_eq", "louder_speech", "clearer_speech", "sendspin", "airplay",
  "dlna", "spotify_connect", "duck_on_near_miss duck_after_a_near_miss",
  "bluetooth_pairing", "bluetooth_proxy", "update_automatically install_updates_automatically",
  "intercom_drop_in allow_drop_in", "intercom_do_not_disturb", "send_voice_text",
  "screen_auto_brightness",
);
names("binary_sensor", "headphones", "microphone_muted", "camera_covered");
names("number",
  "microphone_gain", "microphone_sensitivity room_sensitivity", "stop_word_sensitivity",
  "microphone_end_of_speech_pause end_of_speech_pause",
  "wake_threshold wake_word_threshold wake_word_sensitivity",
  "wake_playing_threshold wake_word_threshold_playing",
  "max_listen max_listening_time", "max_think max_thinking_time",
  "follow_up follow_up_time", "follow_ups follow_ups_in_a_row",
  "reply_buffer", "keep_recordings recordings_kept",
  "volume_main volume", "volume_voice voice_volume", "volume_alerts ring_volume",
  "call_volume", "night_volume", "media_duck_level music_ducking",
  "bass", "treble", "speaker_gain", "metrics_interval", "sendspin_delay",
);
names("select",
  "wake_word", "pipeline assistant voice_assistant assist_pipeline",
  "vad_sensitivity finished_speaking_detection", "wake_effect wake_word_effect",
  "wake_tone wake_word_tone", "follow_up_tone", "thinking_effect", "replying_effect",
  "reply_delivery", "microphone_mixing", "microphone_echo_canceller",
  "mute_led_brightness", "ring_muted ring_while_muted", "failure_effect ring_on_failure",
  "room_reaction ring_follows_the_room", "voice_resampling", "noise_layer white_noise_layer",
  "media_on_turn music_during_a_turn", "audio_output", "quiet_hours", "sleep_timer",
  "update_channel", "alarm_sound", "theme screen_theme", "clock_format screen_clock_format",
  "clock_face clock_style screen_clock_style", "clock_position screen_clock_position",
  "clock_color screen_date_color date_color", "screen_font",
);
names("button",
  "wake_assistant wake", "cancel_request", "test_playback", "purge_cache",
  "check_for_updates", "restart", "alarm_stop stop_alarm_or_timer", "alarm_snooze snooze_alarm",
  "phone_answer answer_call", "phone_hangup hang_up", "next_track", "previous_track",
);
names("sensor",
  "lux illuminance", "hardware_color", "hardware_board", "room_level", "room_floor",
  "last_wake_word", "last_heard", "last_reply", "last_wake_score", "wake_word_load",
  "sendspin_title now_playing_title", "sendspin_artist now_playing_artist",
  "phone_peer phone_call", "phone", "house_word", "ip_address",
  "wifi_signal wi_fi_signal", "wifi_sent wi_fi_sent", "wifi_received wi_fi_received",
  "ble_advertisements", "cpu_temperature", "radio_temperature", "cpu_cores", "cpu_cores_online",
  "cpu_usage", "load_average", "memory_available", "free_space", "cached_data", "last_boot",
  "update_status", "update_outcome", "next_alarm", "timers",
);

const perAssistant = new Set([
  "wake_assistant", "wake_threshold", "wake_playing_threshold", "wake_effect", "wake_tone",
  "thinking_effect", "replying_effect", "reply_delivery", "reply_buffer", "max_listen",
  "max_think", "follow_up", "follow_ups", "follow_up_tone", "keep_recordings",
]);

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function roleOf(table: Map<string, string>, name: string): string | undefined {
  for (;;) {
    const role = table.get(name);
    if (role) return role;
    const boundary = name.indexOf("_");
    if (boundary < 0) return undefined;
    name = name.slice(boundary + 1);
  }
}

export function techoKey(
  hass: HomeAssistant,
  entity: HassEntity,
  objectId?: string | null,
): Key | null {
  const entry = entity as RegistryEntity;
  if (entry.platform && entry.platform !== "esphome") return null;
  const [domain, localId] = entity.entity_id.split(".");
  if (!localId) return null;
  if (domain === "assist_satellite") return { name: "assist_satellite", slot: 0 };
  if (domain === "media_player") return { name: "speaker", slot: 0 };
  if (domain === "update") return { name: "firmware", slot: 0 };
  if (domain === "camera") return { name: "camera", slot: 0 };
  const table = aliases.get(domain);
  if (!table) return null;

  // Home Assistant may provide the full registry or just a display entry.
  // Assistant subdevices 4 and 5 expose identically named settings.
  const owner = entry.device_id ? hass.devices?.[entry.device_id] : undefined;
  const friendly = hass.states?.[entity.entity_id]?.attributes?.friendly_name;
  const sources = [entry.unique_id, objectId, entry.original_name, localId, friendly];
  let assistant = 0;
  for (const value of sources) {
    if (!value) continue;
    const raw = value.replace(/^(?:[a-f0-9]{2}:){5}[a-f0-9]{2}[-/]/i, "");
    const path = /^(\d+)\/[^/]+\/(.+)$/.exec(raw);
    if (path && (path[1] === "4" || path[1] === "5")) assistant = Number(path[1]) - 3;
    const key = slug(path ? path[2] : raw);
    const numbered = /^(.*)_(\d+)$/.exec(key);
    const name = roleOf(table, numbered?.[1] ?? key);
    if (!name) continue;
    const n = Number(numbered?.[2]) || 0;
    if (name === "segment" || name === "noise_layer") {
      const limit = name === "segment" ? 12 : 2;
      if (n > 0 && n <= limit) return { name, slot: n };
      continue;
    }
    if (perAssistant.has(name)) {
      const hint = [owner?.name, localId, friendly].filter(Boolean).join(" ");
      const sub = /(?:^|_)assistant_([12])(?:_|$)/.exec(slug(hint));
      return { name, slot: assistant || Number(sub?.[1]) || n || 1 };
    }
    if (name === "wake_word" || name === "pipeline") {
      // The HA generated first selector is unnumbered. The second has a 2.
      const second = /(?:^|_)(?:assistant|pipeline|wake_word)_2$/.test(localId);
      return { name, slot: n === 2 || (!path && !entry.unique_id && second) ? 2 : 0 };
    }
    return { name, slot: 0 };
  }
  return null;
}

// A TECHO5 model is usually "Echo Dot 3 (donut)" or "Echo 2nd gen (radar)".
// lookOf uses the Dot drawing for any board without dedicated artwork.
export function techoBoard(model?: string | null): string {
  const value = (model ?? "").toLowerCase();
  const code = /\b(biscuit|donut|brownie|cannoli|churro|cupcake|radar|cronos|athena|checkers|crown|rook)\b/.exec(value);
  if (code) return code[1];
  if (/echo\s+2(?:nd)?\b/.test(value)) return "radar";
  if (/echo\s+show\s+5\b/.test(value)) return "cronos";
  if (/echo\s+show\s+8\b/.test(value)) return "athena";
  return "";
}
