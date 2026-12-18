// Adapted from the EchoLocal call sheet. TECHO5 routes the audio on the
// speakers themselves. Closing this dialog never hangs up a room's call.
import { LitElement, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { deviceName, findSatellites, resolve } from "./satellite";
import { callName, nodeFor, phoneFor } from "./routing";
import type { HassDevice, HomeAssistant } from "./types";
import dialog from "./dialog.css";
import styles from "./call.css";

type Command = "announce" | "announce_house" | "intercom_call" | "phone_answer" | "phone_hangup";

const inCall = (state: string) => ["ringing", "calling", "in call"].includes(state);

@customElement("techo5-call")
export class EchoLocalCall extends LitElement {
  static styles = [unsafeCSS(dialog), unsafeCSS(styles)];

  @property({ attribute: false }) hass!: HomeAssistant;
  @property() deviceId = "";
  @property() name = "";
  @state() private message = "";
  @state() private destination = "";
  @state() private busy?: Command;
  @state() private notice = "";
  @state() private failed = false;
  @state() private cooldown = 0;
  @state() private dialing = false;
  private countdown?: number;
  private timeout?: number;

  disconnectedCallback() {
    clearInterval(this.countdown);
    clearTimeout(this.timeout);
    super.disconnectedCallback();
  }

  private phase(device: HassDevice) {
    const phone = phoneFor(device) || resolve(this.hass,device.id)?.by.get("phone")?.[0]?.entity_id;
    return (phone && this.hass.states[phone]?.state || "").toLowerCase().replace(/_/g, " ");
  }

  private supports(node: string, command: Command): boolean {
    const actions = this.hass.services?.esphome;
    return !!node && !!actions && Object.prototype.hasOwnProperty.call(actions, node + "_" + command);
  }

  private phoneButton(command: Command) {
    if (command !== "phone_answer" && command !== "phone_hangup") return;
    const id = resolve(this.hass,this.deviceId)?.by.get(command)?.[0]?.entity_id;
    return id && this.hass.states[id]?.state !== "unavailable" ? id : undefined;
  }

  private peers(device: HassDevice) {
    return findSatellites(this.hass).filter(d => d.id !== device.id);
  }

  private canCall(peer: HassDevice | undefined): peer is HassDevice {
    if (!peer || inCall(this.phase(peer))) return false;
    const name = callName(this.hass, peer)?.trim().toLowerCase();
    if (!name) return false;
    const sat = resolve(this.hass, peer.id)?.satellite;
    if (sat && this.hass.states[sat]?.state === "unavailable") return false;
    return findSatellites(this.hass).filter(d => callName(this.hass, d)?.trim().toLowerCase() === name).length === 1;
  }

  protected willUpdate(changes: PropertyValues) {
    if (changes.has("deviceId")) {
      this.destination = this.message = this.notice = "";
      this.dialing = false;
      this.cooldown = 0;
      clearTimeout(this.timeout);
      clearInterval(this.countdown);
    }
    const source = this.hass && resolve(this.hass, this.deviceId)?.device;
    if (!source) return;
    if (inCall(this.phase(source))) {
      this.dialing = false;
      clearTimeout(this.timeout);
    }
    const peers = this.peers(source);
    if (!this.destination) this.destination = peers.find(d => this.canCall(d))?.id || peers[0]?.id || "";
  }

  private recorded() {
    const until = Date.now() + 15000;
    this.cooldown = 15;
    this.countdown = window.setInterval(() => {
      this.cooldown = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      if (!this.cooldown) {
        clearInterval(this.countdown);
        if (!this.failed) this.notice = "";
      }
    }, 1000);
  }

  private async send(command: Command) {
    if (this.busy) return;
    const source = resolve(this.hass, this.deviceId);
    if (!source) return;
    const id = this.deviceId;
    const node = nodeFor(this.hass, source.device);
    const phase = this.phase(source.device);
    const peer = this.peers(source.device).find(d => d.id === this.destination);
    const draft = this.message.trim();
    if (command === "phone_answer") {
      if (phase !== "ringing") return;
    } else if (command === "phone_hangup") {
      if (!inCall(phase) && !this.dialing) return;
    } else if (inCall(phase) || this.cooldown || this.dialing) return;
    this.busy = command;
    this.failed = false;
    this.notice = "";
    try {
      if (command === "announce") {
        if (!source.satellite || !draft) return;
        await this.hass.callService("assist_satellite", "announce", { message: draft }, { entity_id: source.satellite });
      } else if (!this.supports(node, command)) {
        const button = this.phoneButton(command);
        if (!button) return;
        await this.hass.callService("button","press",{entity_id:button});
      } else {
        if (command === "intercom_call" && !this.canCall(peer)) return;
        const data = command === "announce_house" ? { text: "" }
          : command === "intercom_call" && peer ? { device: callName(this.hass, peer) } : {};
        await this.hass.callService("esphome", node + "_" + command, data);
      }
      if (!this.isConnected || id !== this.deviceId) return;
      if (command === "announce") {
        this.message = "";
        this.notice = "Announcement sent to " + this.name + ".";
      } else if (command === "announce_house") {
        this.recorded();
      } else if (command === "intercom_call" && !inCall(this.phase(source.device))) {
        this.dialing = true;
        this.timeout = window.setTimeout(() => {
          this.dialing = false;
          this.notice = "No call status received. Check the Echo or enable its Phone sensor.";
        }, 30000);
      } else if (command === "phone_hangup") {
        this.dialing = false;
        clearTimeout(this.timeout);
      }
    } catch (error) {
      if (id !== this.deviceId) return;
      this.failed = true;
      this.notice = (error as Error)?.message || "The Echo could not complete this action.";
    } finally {
      this.busy = undefined;
    }
  }

  private close() {
    this.dispatchEvent(new CustomEvent("closed", { bubbles: true, composed: true }));
  }

  render() {
    const source = this.hass && resolve(this.hass, this.deviceId);
    if (!source) return nothing;
    const node = nodeFor(this.hass, source.device);
    const peers = this.peers(source.device);
    const peer = peers.find(d => d.id === this.destination);
    const phase = this.phase(source.device);
    const peerId = source.by.get("phone_peer")?.[0]?.entity_id;
    const peerName = peerId && this.hass.states[peerId]?.state;
    const ringing = phase === "ringing";
    const live = inCall(phase) || this.dialing;
    const status = ringing ? "Incoming call" : phase === "in call" ? "In call"
      : phase === "calling" ? "Calling…" : this.dialing ? "Call requested" : "Messages and intercom";
    const busy = !!this.busy || this.cooldown > 0;
    const sat = source.satellite && this.hass.states[source.satellite];
    const features = sat && sat.attributes.supported_features;
    const canSpeak = sat && sat.state !== "unavailable" && this.hass.services?.assist_satellite?.announce &&
      (typeof features !== "number" || (features & 1) !== 0);
    const canRecord = this.supports(node, "announce_house");
    const canDial = this.supports(node, "intercom_call");
    const callable = this.canCall(peer);
    return html`
      <ha-dialog open hideActions width="medium" @closed=${this.close}>
        <div class="sheet">
          <div class="head">
            <div class="crest"><ha-icon icon="mdi:phone"></ha-icon></div>
            <div class="titles">
              <div class="title">${this.name}</div>
              <div class="subtitle">${status}${live && peerName && !["unknown","unavailable"].includes(peerName) ? " · " + peerName : ""}</div>
            </div>
            <button type="button" class="round" id="close" aria-label="Close" @click=${this.close}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          ${live ? html`
            <div class="controls">
              ${ringing ? html`
                <button class="round go" id="answer" ?disabled=${!!this.busy || (!this.supports(node, "phone_answer") && !this.phoneButton("phone_answer"))}
                  @click=${() => this.send("phone_answer")}>
                  <ha-icon icon="mdi:phone"></ha-icon>Answer
                </button>` : nothing}
              <button class="round stop" id="hangup" ?disabled=${!!this.busy || (!this.supports(node, "phone_hangup") && !this.phoneButton("phone_hangup"))}
                @click=${() => this.send("phone_hangup")}>
                <ha-icon icon="mdi:phone-hangup"></ha-icon>${ringing ? "Decline" : "Hang up"}
              </button>
            </div>
            <p class="subtitle">Audio stays on the Echos. Closing this window leaves the call active.</p>
          ` : html`
            <section class="group">
              <label class="section" for="message">Message</label>
              <div class="tile">
                <textarea id="message" rows="2" .value=${this.message} ?disabled=${!!this.busy || !canSpeak}
                  placeholder="What should this Echo say?"
                  @input=${(event: Event) => { this.message = (event.target as HTMLTextAreaElement).value; this.notice = ""; }}></textarea>
                ${canSpeak ? nothing : html`<div class="subtitle">Check this Echo’s Assist satellite.</div>`}
                <button id="announce" class="round primary" ?disabled=${busy || !canSpeak || !this.message.trim()}
                  @click=${() => this.send("announce")}>
                  <ha-icon icon="mdi:bullhorn-outline"></ha-icon>Announce
                </button>
              </div>
            </section>
            <section class="group">
              <div class="section">Broadcast</div>
              <div class="tile">
                <div class="subtitle">${canRecord
                  ? html`Speak into ${this.name} after the tone. The other Echos will play your recording when you stop speaking or after 15 seconds.`
                  : "Check the ESPHome action prefix in the card editor and the announce_house action in Developer Tools."}</div>
                <button id="broadcast" class="round primary" ?disabled=${busy || !canRecord}
                  @click=${() => this.send("announce_house")}>
                  <ha-icon icon="mdi:microphone"></ha-icon>${this.cooldown ? "Record again in " + this.cooldown + "s" : "Start recording"}
                </button>
              </div>
            </section>
            <section class="group">
              <label class="section" for="destination">Intercom</label>
              <div class="tile">
                <select id="destination" ?disabled=${!!this.busy || !peers.length}
                  @change=${(event: Event) => { this.destination = (event.target as HTMLSelectElement).value; this.notice = ""; }}>
                  ${!peer ? html`<option value="" selected>Select another Echo</option>` : nothing}
                  ${peers.map(d => html`<option value=${d.id} ?selected=${d.id === this.destination}>${deviceName(d)}</option>`)}
                </select>
                ${!canDial ? html`<div class="subtitle">Intercom is unavailable on this Echo.</div>`
                  : !peers.length ? html`<div class="subtitle">Add a second TECHO5 speaker to call another room.</div>`
                  : peer && !callable ? html`<div class="subtitle">Check that the other Echo is available and has a unique device name.</div>` : nothing}
                <button id="call" class="round go" ?disabled=${busy || !canDial || !callable}
                  @click=${() => this.send("intercom_call")}>
                  <ha-icon icon="mdi:phone"></ha-icon>Call
                </button>
              </div>
            </section>
          `}
          <div class="subtitle" role="status" data-error=${String(this.failed)}>${this.notice}</div>
        </div>
      </ha-dialog>
    `;
  }
}
