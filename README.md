# TECHO5 Card

A standalone Home Assistant dashboard card for [TECHO5 Dot](https://github.com/HuskerMinion/techo5-dot) speakers. Choose an Echo at the top of the card. The three tabs use its existing Home Assistant entities and ESPHome actions. No EchoLocal integration or browser microphone is needed.

<p align="center">
  <img src="docs/message.png" width="32%" alt="Message tab with a typed announcement for Kitchen">
  <img src="docs/broadcast.png" width="32%" alt="Broadcast tab ready to record on Kitchen">
  <img src="docs/intercom.png" width="32%" alt="Intercom tab ready to call Office from Kitchen">
</p>

| Control | What happens |
| :--- | :--- |
| Message | Type a message and press **Announce**. The selected speaker reads it aloud. |
| Broadcast | Press **Start recording**, wait for the tone and speak into the selected Echo. The other TECHO5 devices in the house play your recording after you stop speaking or after 15 seconds. |
| Intercom | Choose a second Echo and press **Call**. Answer at the other device for a live conversation. The card also shows answer, decline and hang up controls when the Phone sensor reports a call. |

## Install from this repository

1. Download [techo5-card.js](https://raw.githubusercontent.com/ibariens/techo5-card/main/dist/techo5-card.js) and save it as `/config/www/techo5-card.js` on your Home Assistant server. If you create the `www` folder for the first time, restart Home Assistant.
2. In your dashboard resources, add `/local/techo5-card.js` as a **JavaScript module**. Refresh your browser.
3. Add a **Manual** card with this configuration.

```yaml
type: custom:techo5-card
```

If you prefer automatic updates, [add this GitHub repository as a custom dashboard plugin](https://my.home-assistant.io/redirect/hacs_repository/?owner=ibariens&repository=techo5-card&category=plugin) instead of copying the file manually. Install the card from the repository, refresh the dashboard and use the same configuration. Use only one installation method.

## Set up the speakers

1. Connect the Echos to Home Assistant using ESPHome. Make sure the Assist pipeline has a working text to speech provider for messages.
2. On each TECHO5 setup page, enter the same **House word**, with matching capitalization. Keep this value on the devices. The card never needs it.
3. For broadcast and intercom, use at least two TECHO5 devices on the same local network. Give each a unique device name. Quiet hours can silence broadcasts. Intercom respects Do Not Disturb and Drop In.

The card looks for devices with manufacturer `TECHO5` and their Assist satellite, Phone sensor and ESPHome actions. It uses the device name from TECHO5 for calls. The browser sends the command. Audio stays on the Echos for calls and recorded broadcasts. The ring in the illustration is decorative.

## Choose speakers manually

If a device is missing or its Home Assistant name differs from the name on the Echo, set the exact values below. The first entry becomes the default unless you specify `default_speaker`.

```yaml
type: custom:techo5-card
default_speaker: kitchen
speakers:
  - node: kitchen
    name: Kitchen
    entity: assist_satellite.kitchen
    phone: sensor.kitchen_phone
  - node: office
    name: Office
    entity: assist_satellite.office
    phone: sensor.office_phone
```

| Field | Where to find it |
| :--- | :--- |
| `node` | In **Developer Tools → Actions**, find `esphome.kitchen_announce_house`. The middle part, `kitchen`, is the node. |
| `name` | Use the exact name on the TECHO5 setup page for intercom calls. |
| `entity` | Copy the Assist satellite ID from the device page. Required for typed messages. |
| `phone` | Copy the Phone sensor ID. Enable that sensor for incoming calls and live call status. |

The manual list controls what you can select. A recorded house broadcast still reaches all other matching devices, including devices outside that list.

## Verify the setup

Try a short [typed announcement](https://www.home-assistant.io/actions/assist_satellite.announce/) first. For a [recorded broadcast](https://github.com/HuskerMinion/techo5/blob/main/docs/actions.md#announce-to-the-house), stand near the source Echo before pressing the button. The countdown prevents repeat requests. Only the tone confirms that the Echo started recording.

For an [intercom call](https://github.com/HuskerMinion/techo5/blob/main/docs/actions.md#call-another-device-in-the-house), answer with the action button on the receiving Echo. Press it again to hang up. A Phone state of **Not set up** refers to external telephone service. A local call requires no phone account. The answer and hang up actions control the current call on the selected speaker, including a telephone call if you have enabled that feature.

The screenshots and automated tests use simulated Echos. If a control is unavailable, check the device connection, its firmware and its actions in Developer Tools. The recordings and intercom use `esphome.<node>_announce_house` with an empty `text` and `esphome.<node>_intercom_call` with the destination `device` name.

## Development

The complete source is in `dist/techo5-card.js`. No build step is required. Run `node --check dist/techo5-card.js` to check syntax. For the browser tests install Playwright, install its Chromium browser, then run `node tests/smoke.cjs`. Set `CHROMIUM_PATH` to use an existing Chrome installation. The tests simulate Home Assistant and never access a real speaker.

## Credits

The speaker illustration adapts [EchoLocal artwork by Yuri Gelfand](https://github.com/ygelfand/echolocal-ha/blob/main/src/art.ts). The card uses [TECHO5](https://github.com/HuskerMinion/techo5) device actions. This independent project is available under the [MIT license](LICENSE).
