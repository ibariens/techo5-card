/*!
TECHO5 Card. Standalone Home Assistant dashboard card.
Echo Dot illustration adapted from ygelfand/echolocal-ha, src/art.ts.
MIT License

Copyright (c) 2026 Yuri Gelfand (EchoLocal artwork)
Copyright (c) 2026 TECHO5 Card contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

(() => {
  "use strict";
  const TAG = "techo5-card";
  if (customElements.get(TAG)) return;

  const modes = ["message", "broadcast", "intercom"];
  const slug = s => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj || {}, key);
  const known = (h, id) => Boolean(id && h.states?.[id] && h.states[id].state !== "unavailable");
  const phaseOf = (h, s) => String(h.states?.[s?.phone]?.state || "").toLowerCase().replace(/_/g, " ");
  const active = phase => ["ringing", "calling", "in call"].includes(phase);

  // Associate actions with the registry device. Never send an announcement to
  // an approximate name match. Explicit node and entity pairs override discovery.
  function findSpeakers(h, config) {
    if (config.speakers) return config.speakers;
    const entries = Object.entries(h.entities || {});
    const devices = Object.values(h.devices || {});
    const actions = Object.keys(h.services?.esphome || {});
    const prefixes = new Set(actions.map(k => k.match(/^(.+)_(?:announce_house|intercom_call)$/)?.[1]).filter(Boolean));
    const speakers = [];
    for (const dev of devices) {
      if (dev.disabled_by || dev.via_device_id || dev.manufacturer?.toUpperCase() !== "TECHO5") continue;
      const ids = new Set([dev.id, ...devices.filter(d => d.via_device_id === dev.id).map(d => d.id)]);
      const owned = entries.filter(([, e]) => ids.has(e.device_id) && !e.disabled_by);
      const entity = owned.find(([id]) => id.startsWith("assist_satellite."))?.[0];
      const phone = owned.find(([id, e]) => id.startsWith("sensor.") &&
        (e.original_name === "Phone" || id.endsWith("_phone")))?.[0];
      const defaultNode = slug(dev.name);
      const matches = [...prefixes].filter(n => owned.some(([id]) =>
        id === "assist_satellite." + n || id === "sensor." + n + "_phone" ||
        id === "media_player." + n + "_speaker" || id === "assist_satellite." + n + "_assist_satellite"));
      const node = matches.length === 1 ? matches[0] : defaultNode;
      if (!node || !(entity || prefixes.has(node))) continue;
      speakers.push({ name: dev.name || node, node, entity, phone });
    }
    // Decline ambiguous routing. Two same named devices can be configured explicitly.
    return speakers.filter(s => speakers.filter(p => p.node === s.node).length === 1)
      .sort((a,b) => a.name.localeCompare(b.name));
  }

  function validate(config) {
    if (config.speakers === undefined) return;
    if (!Array.isArray(config.speakers) || !config.speakers.length)
      throw new Error("Specify a list of speakers or omit speakers for automatic detection.");
    const seen = new Set();
    for (const s of config.speakers) {
      if (typeof s?.node !== "string" || !/^[a-z0-9_]+$/.test(s.node) || seen.has(s.node))
        throw new Error("Each speaker needs a unique ESPHome node prefix.");
      if (typeof s.name !== "string" || !s.name.trim()) throw new Error("Enter the name configured on each TECHO5.");
      if (s.entity !== undefined && !/^assist_satellite\.[a-z0-9_]+$/.test(s.entity))
        throw new Error("Use an assist_satellite entity for announcements.");
      if (s.phone !== undefined && !/^sensor\.[a-z0-9_]+$/.test(s.phone))
        throw new Error("Use a sensor entity for the phone state.");
      seen.add(s.node);
    }
  }

  // The segmented light and four glyphs follow EchoLocal's Dot drawing.
  // This is an illustration of the selected device, not a sensor readout.
  function dot() {
    const at = (r, deg) => {
      const a = deg * Math.PI / 180;
      return [(100 + r * Math.cos(a)).toFixed(2), (100 + r * Math.sin(a)).toFixed(2)].join(" ");
    };
    const ring = Array.from({length: 12}, (_, i) => {
      const a = i * 30 - 89, b = a + 28;
      return `<path d="M${at(93,a)}A93 93 0 0 1 ${at(93,b)}L${at(83,b)}A83 83 0 0 0 ${at(83,a)}Z" />`;
    }).join("");
    const glyphs = ["M0 -6V6M-6 0H6", "M-6 0H6", "M-3 -5a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0ZM-6 0a6 6 0 0 0 12 0M0 6V9"];
    return `<svg class="dot" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="top" cx="30%" cy="20%" r="80%"><stop stop-color="#455364"/><stop offset="1" stop-color="#141d2a"/></radialGradient>
        <linearGradient id="ring" x2="1" y2="1"><stop stop-color="#59efff"/><stop offset=".46" stop-color="#4086ff"/><stop offset="1" stop-color="#69ffe0"/></linearGradient>
      </defs>
      <circle cx="100" cy="100" r="97" fill="#121d2e" stroke="#506782" stroke-width="2"/>
      <g fill="url(#ring)" style="filter:drop-shadow(0 0 4px #2196ff)">${ring}</g>
      <circle cx="100" cy="100" r="79" fill="url(#top)"/>
      ${[[100,54],[100,146],[54,100],[146,100]].map(([x,y],i) =>
        `<g transform="translate(${x} ${y})"><circle r="14" fill="#222c39" stroke="#101c29" stroke-width="2"/>
        ${i===3 ? '<circle r="4.5" fill="#ecf7ff"/>' : `<path d="${glyphs[i]}" stroke="#e8f4ff" fill="none" stroke-width="2.7" stroke-linecap="round"/>`}</g>`).join("")}
    </svg>`;
  }

  const icons = {
    message:'<path d="M21 13a5 5 0 0 1-5 5H9l-5 3v-4a5 5 0 0 1-2-4V8a5 5 0 0 1 5-5h9a5 5 0 0 1 5 5zM7 9h9M7 13h5"/>',
    broadcast:'<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4m8.4 0a6 6 0 0 0 0-8.4M5 5a10 10 0 0 0 0 14m14 0a10 10 0 0 0 0-14"/>',
    intercom:'<path d="M5 3H3a1 1 0 0 0-1 1c.5 9.2 8.8 17.5 18 18a1 1 0 0 0 1-1v-4l-5-2-2 2c-2.7-1.6-5.3-4.2-7-7l2-2-2-5zM14 3a8 8 0 0 1 7 7M14 7a4 4 0 0 1 3 3"/>',
    send:'<path d="M3 4a1 1 0 0 1 1.4-1L22 12 4.4 21A1 1 0 0 1 3 20l2-8zM5 12h10"/>',
    mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    arrow:'<path d="m6 9 6 6 6-6"/>',
    end:'<path d="M2 14c2-7 18-7 20 0l-1 3-5-1v-3H8v3l-5 1z"/>'
  };
  const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">${icons[key]}</svg>`;


  const styles = `
    :host {display:block;--ink:var(--primary-text-color,#18253b);--minor:var(--secondary-text-color,#5c697d);
      --paper:var(--ha-card-background,var(--card-background-color,#fff));
      --line:color-mix(in srgb,var(--ink) 15%,transparent);
      --mist:color-mix(in srgb,var(--ink) 5%,var(--paper));--blue:#245ad4;
      color:var(--ink);font:inherit}
    *{box-sizing:border-box} [hidden]{display:none!important}
    ha-card {display:block;overflow:hidden;border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--line));
      border-radius:var(--ha-card-border-radius,20px);background:var(--paper);container-type:inline-size}
    .hero{position:relative;display:flex;align-items:center;gap:18px;padding:18px 22px;
      background:radial-gradient(circle at 15% 50%,#24548a 0,transparent 35%),linear-gradient(112deg,#162944 15%,#101e35 70%,#1c3552);
      color:#fff;overflow:hidden}
    .hero:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.23;
      background:repeating-radial-gradient(circle at 67px 50%,transparent 0 59px,#608acb 60px,transparent 61px 73px);
      mask-image:linear-gradient(to right,#000,transparent 72%)}
    .dot{flex:0 0 94px;width:94px;position:relative;filter:drop-shadow(0 5px 7px #020f2566)}
    .device{flex:1;min-width:0;position:relative}
    .brand{font-size:10px;font-weight:700;letter-spacing:2px;color:#99dfff;line-height:1.6}
    .selectbox{display:block;position:relative;min-width:0}
    .selectbox .icon{position:absolute;right:13px;top:50%;pointer-events:none;transform:translateY(-50%)}
    .icon{width:19px;height:19px;flex-shrink:0;vertical-align:middle}
    select,button,textarea{font:inherit;color:inherit;appearance:none;border:none;background:none;min-width:0;
      -webkit-tap-highlight-color:transparent}
    select,button{cursor:pointer;touch-action:manipulation}
    select{width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;padding:0 42px 0 0}
    select option{background:var(--paper);color:var(--ink)}
    #source{font-size:clamp(20px,6.6cqw,26px);font-weight:600;letter-spacing:-.6px;min-height:44px}
    #source + .icon{width:25px;height:25px;background:#ffffff17;border-radius:50%;padding:4px;right:0}
    #source:disabled + .icon{display:none}
    #source:disabled{opacity:1;cursor:default;padding-right:0}
    #status{font-size:12px;line-height:18px;color:#c4d5e9;display:flex;align-items:center;gap:7px}
    #status:before{content:"";width:7px;height:7px;background:#62e7c2;border-radius:50%}
    #status[data-tone="dim"]:before{background:#ffbf68}
    #status[data-tone="live"]:before{background:#84eaff;box-shadow:0 0 6px #84eaff}
    .body{padding:16px 18px 18px}
    .tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;background:var(--mist);padding:4px;border-radius:14px}
    button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;font-weight:600;
      font-size:14px;line-height:1.35;border-radius:12px;padding:9px 14px}
    .tabs button{flex-direction:column;gap:5px;color:var(--minor);font-size:12px;padding:9px 0;min-height:56px;border-radius:10px;font-weight:500}
    .tabs button[aria-pressed=true]{color:var(--ink);background:var(--paper);box-shadow:0 1px 5px #0e223c21;font-weight:600}
    .tabs button[aria-pressed=true] .icon{color:light-dark(#255bd6,#7ac7ff)}
    button:enabled:hover{filter:brightness(1.09)}
    button:enabled:active{transform:translateY(1px)}
    button:disabled{opacity:.55;cursor:default}
    :focus-visible{outline:2px solid #5997ff;outline-offset:2px}
    .panel{padding-top:16px;display:grid;gap:14px}
    textarea,#destination{border-radius:11px;border:1px solid var(--line);font-size:16px;line-height:1.4;background:var(--paper)}
    textarea{width:100%;resize:vertical;min-height:88px;padding:12px;display:block}
    textarea::placeholder{font-size:14px;color:var(--minor);opacity:.88}
    #destination{height:48px;padding-left:13px}
    .cap{display:block;font-size:13px;font-weight:600;margin-bottom:7px}
    .primary{background:var(--blue);color:#fff;width:100%}
    .primary span{overflow-wrap:anywhere}
    .description{font-size:14px;line-height:1.5;margin:0;color:var(--minor);overflow-wrap:anywhere}
    .tell{display:block;font-weight:600;line-height:1.4;margin-bottom:6px;overflow-wrap:anywhere;font-size:15px}
    .actions{display:flex;gap:8px}.actions button{flex:1}
    #answer{background:#13765e;color:white}#hangup{background:#bf3949;color:white}
    #note{padding:12px 0 0;font-size:13px;line-height:1.45;color:var(--minor);overflow-wrap:anywhere}
    #note:empty{display:none}
    #note.error{color:var(--error-color,#c33241)}
    @container(max-width:300px){.hero{gap:12px;padding:14px}.body{padding:10px}.dot{width:70px;flex-basis:70px}.tabs button{font-size:11px}}
    @container(min-width:480px){.tabs button{flex-direction:row;gap:8px;font-size:14px}.dot{flex-basis:100px}}
  `;

  // Only constant markup goes through innerHTML. All names, messages and errors
  // received from Home Assistant go through DOM properties instead.
  const markup = `<style>${styles}</style><ha-card>
    <div class="hero">${dot()}<div class="device">
      <div class="brand">TECHO5</div>
      <div class="selectbox"><select id="source" aria-label="Select Echo"></select>${icon("arrow")}</div>
      <div id="status"></div>
    </div></div>
    <div class="body">
      <p class="description" id="empty" hidden>No TECHO5 speakers found. Check the ESPHome connection or list the speakers in the card settings.</p>
      <div id="controls">
        <div class="tabs" role="group" aria-label="Communication">
          ${modes.map(m => `<button id="tab-${m}" type="button" aria-controls="panel-${m}">
            ${icon(m)}${m[0].toUpperCase()+m.slice(1)}</button>`).join("")}
        </div>
        <div class="panel" id="panel-message">
          <textarea id="message" aria-label="Message to announce" rows="3"></textarea>
          <button type="button" class="primary" id="announce">${icon("send")}<span>Announce</span></button>
        </div>
        <div class="panel" id="panel-broadcast" hidden>
          <div><strong class="tell" id="record-title"></strong>
          <p class="description">Speak after the tone. The other Echos in your house will play your recording when you stop speaking or after 15 seconds.</p></div>
          <button type="button" class="primary" id="broadcast">${icon("mic")}<span>Start recording</span></button>
        </div>
        <div class="panel" id="panel-intercom" hidden>
          <div id="dest-field"><label class="cap" for="destination">Call another Echo</label>
          <div class="selectbox"><select id="destination"></select>${icon("arrow")}</div></div>
          <p class="description" id="call-info"></p>
          <button type="button" class="primary" id="call">${icon("intercom")}<span>Call</span></button>
          <div id="in-call" class="actions" hidden>
            <button type="button" id="answer">${icon("intercom")} Answer</button>
            <button type="button" id="hangup">${icon("end")}<span>Hang up</span></button>
          </div>
        </div>
      </div>
      <div id="note" role="status" aria-live="polite"></div>
    </div></ha-card>`;

  function options(field, list, selected, fallback) {
    const sig = JSON.stringify([list.map(s => [s.node,s.name]),fallback]);
    if (field._signature !== sig) {
      field.replaceChildren(...(list.length ? list.map(s => new Option(s.name, s.node)) : [new Option(fallback, "")]));
      field._signature = sig;
    }
    if (field.value !== selected) field.value = selected;
    field.disabled = list.length < 2;
  }
  class Techo5Card extends HTMLElement {
    static getStubConfig() { return {}; }
    getCardSize() { return 8; }
    constructor() {
      super();
      this.attachShadow({mode:"open"}).innerHTML = markup;
      this.el = Object.fromEntries([...this.shadowRoot.querySelectorAll("[id]")].map(el => [el.id,el]));
      this.mode = "message";
      this.speakers = [];
      this.config = {};
      this.locks = new Map();
      this.pendingCalls = new Map();
      this.feedback = "";
      const ui = this.el;
      for (const m of modes) ui["tab-"+m].onclick = () => { this.mode = m; this.clear(); this.render(); };
      ui.source.onchange = () => {
        this.source = ui.source.value;
        this.destination = "";
        this.clear(); this.render();
      };
      ui.destination.onchange = () => { this.destination = ui.destination.value; this.clear(); this.render(); };
      ui.message.oninput = () => { this.clear(); this.render(); };
      for (const id of ["announce","broadcast","call","answer","hangup"]) ui[id].onclick = () => this.send(id);
    }
    setConfig(config) {
      validate(config);
      this.config = config;
      this.source = config.default_speaker;
      this.destination = "";
      this.discovery = null;
      this.clear();
      if (this._hass) this.hass = this._hass;
    }
    set hass(h) {
      this._hass = h;
      const inputs = [h.entities,h.devices,h.services];
      if (!this.discovery || inputs.some((item,i) => item !== this.discovery[i])) {
        this.speakers = findSpeakers(h,this.config);
        this.discovery = inputs;
      }
      this.render();
    }
    connectedCallback() { this.render(); }
    disconnectedCallback() { clearTimeout(this.timer); }
    clear() { this.feedback = ""; this.failure = false; }
    get speaker() { return this.speakers.find(s => s.node === this.source); }
    get target() { return this.speakers.find(s => s.node === this.destination && s.node !== this.source); }
    supports(s, suffix) { return has(this._hass.services?.esphome, s.node + "_" + suffix); }


    render() {
      const h = this._hass, e = this.el;
      if (!h) return;
      clearTimeout(this.timer);
      if (!this.source) this.source = this.speakers[0]?.node;
      const s = this.speaker;
      const choices = !s && this.source ? [{node:this.source, name:"Select speaker"},...this.speakers] : this.speakers;
      options(e.source, choices, this.source || "", "No speakers");
      e.empty.hidden = !!s;
      e.controls.hidden = !s;
      if (!s) {
        e.status.textContent = "Check configuration";
        e.status.dataset.tone = "dim";
        e.note.textContent = "";
        return;
      }
      const others = this.speakers.filter(x => x.node !== s.node);
      if (!this.target) this.destination = others[0]?.node || "";
      const dest = this.target;
      options(e.destination, others, this.destination, "No other Echo found");
      const phase = phaseOf(h,s);
      if (active(phase)) this.pendingCalls.delete(s.node);
      const now = Date.now();
      const pending = (this.pendingCalls.get(s.node) || 0) > now;
      const inCall = active(phase) || pending;
      const canAnnounce = known(h,s.entity) && has(h.services?.assist_satellite, "announce");
      const canRecord = this.supports(s,"announce_house");
      const canCall = this.supports(s,"intercom_call");
      const online = canAnnounce || canRecord || canCall;
      const recording = Math.max(0,Math.ceil(((this.locks.get(s.node)||0) - now)/1000));
      if ((recording || pending) && this.isConnected) this.timer = setTimeout(() => this.render(), 1000);
      e.source.disabled ||= !!this.busy;
      e.destination.disabled ||= !!this.busy;
      const callState = phase === "ringing" ? "Incoming call" : phase === "in call" ? "In call" : phase === "calling" ? "Calling" : "Call requested";
      e.status.textContent = inCall ? callState : recording ? "Broadcast requested" : online ? "Available" : "Unavailable";
      e.status.dataset.tone = inCall || recording ? "live" : online ? "ok" : "dim";
      for (const m of modes) {
        e["tab-"+m].setAttribute("aria-pressed", String(m === this.mode));
        e["panel-"+m].hidden = m !== this.mode;
      }
      const block = !!this.busy || inCall || recording > 0;
      e.message.placeholder = `What should ${s.name} say?`;
      e.announce.disabled = block || !canAnnounce || !e.message.value.trim();
      e.announce.querySelector("span").textContent = this.busy === "announce" ? "Sending…" : "Announce on " + s.name;
      e["record-title"].textContent = "Record on " + s.name;
      e.broadcast.disabled = block || !canRecord;
      e.broadcast.querySelector("span").textContent = recording ? `Record again in ${recording}s` : "Start recording";
      e["dest-field"].hidden = inCall;
      e.call.hidden = inCall;
      e["in-call"].hidden = !inCall;
      e.answer.hidden = phase !== "ringing";
      e.answer.disabled = !!this.busy || !this.supports(s,"phone_answer");
      e.hangup.disabled = !!this.busy || !this.supports(s,"phone_hangup");
      e.hangup.querySelector("span").textContent = phase === "ringing" ? "Decline" : "Hang up";
      const remoteBusy = dest && active(phaseOf(h,dest));
      const remoteOffline = dest && dest.entity && h.states?.[dest.entity]?.state === "unavailable";
      const ambiguous = dest && this.speakers.filter(d => d.name.toLowerCase() === dest.name.toLowerCase()).length > 1;
      e.call.disabled = block || !canCall || !dest || !!remoteBusy || !!remoteOffline || !!ambiguous;
      e.call.querySelector("span").textContent = dest ? "Call " + dest.name : "Call";
      e["call-info"].textContent = inCall
        ? (pending ? "Waiting for " + s.name + ". You can also end the call on the Echo." : callState + " on " + s.name + ".")
        : !dest ? "Add a second TECHO5 speaker to make a call."
        : ambiguous ? "Give each device a unique name in TECHO5."
        : remoteBusy ? dest.name + " is on another call."
        : remoteOffline ? dest.name + " is unavailable."
        : `Talk through ${s.name} and ${dest.name}. Both Echos use their own microphones.`;
      const hint = inCall && this.mode !== "intercom" ? "Open Intercom to manage the call."
        : this.mode === "message" && !canAnnounce ? "Check this Echo’s Assist satellite and the announce action."
        : this.mode === "broadcast" && !canRecord ? "This Echo has no available house announcement action."
        : this.mode === "intercom" && !inCall && !canCall ? "This Echo has no available intercom action."
        : recording && this.mode !== "broadcast" ? "Wait for the recording window to close." : "";
      if (!recording && this.feedback?.startsWith("Listen for the tone")) this.clear();
      e.note.className = this.failure ? "error" : "";
      const note = this.feedback || hint;
      if (e.note.textContent !== note) e.note.textContent = note;
    }

    async send(kind) {
      this.render();
      const h = this._hass, s = this.speaker, dest = this.target, ui = this.el;
      if (!s || this.busy || ui[kind].disabled || ui[kind].closest("[hidden]")) return;
      const draft = ui.message.value;
      const action = {broadcast:"announce_house",call:"intercom_call",answer:"phone_answer",hangup:"phone_hangup"}[kind];
      this.busy = kind;
      this.clear(); this.render();
      try {
        if (kind === "announce") {
          await h.callService("assist_satellite","announce",{message:draft.trim()},{entity_id:s.entity});
          if (ui.message.value === draft) ui.message.value = "";
        } else {
          const data = kind === "broadcast" ? {text:""} : kind === "call" ? {device:dest.name} : {};
          await h.callService("esphome", s.node + "_" + action, data);
          if (kind === "broadcast") this.locks.set(s.node,Date.now()+15000);
          if (kind === "call") this.pendingCalls.set(s.node,Date.now()+30000);
          if (kind === "hangup") this.pendingCalls.delete(s.node);
        }
        if (this.source === s.node && !ui[kind].closest("[hidden]")) {
          if (kind === "announce") this.feedback = "Announcement sent to " + s.name + ".";
          if (kind === "broadcast") this.feedback = "Listen for the tone on " + s.name + " before speaking.";
        }
      } catch (error) {
        this.failure = true;
        this.feedback = error?.message || "The action failed. Check your Echo and Home Assistant logs.";
      } finally {
        this.busy = null;
        this.render();
      }
    }
  }

  customElements.define(TAG, Techo5Card);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(card => card.type === TAG)) window.customCards.push({
    type: TAG, name: "TECHO5 Card", preview: true,
    description: "Send messages, record a house broadcast or call another TECHO5 speaker.",
    documentationURL: "https://github.com/ibariens/techo5-card"
  });
})();
