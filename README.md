# TECHO5 Card

The [EchoLocal satellite card](https://github.com/ygelfand/echolocal-ha/tree/6608ca9c505f54cd140956588a6a041aa3898a08/src) adapted for [TECHO5 Dot](https://github.com/HuskerMinion/techo5-dot). It uses the Dot's ESPHome entities and actions directly in Home Assistant. The EchoLocal integration is not required.

<p align="center">
  <img src="docs/card.png" width="370" alt="Kitchen Echo Dot with volume, microphone, wake and ring controls">
</p>

## Install or update

**Already installed through HACS?** Open TECHO5 Card in HACS, choose **Redownload**, select the main branch and refresh the dashboard. Keep the existing resource.

**Manual install**

1. Download [techo5-card.js](https://raw.githubusercontent.com/ibariens/techo5-card/main/dist/techo5-card.js) and save it as `/config/www/techo5-card.js`. Replace the old copy if you have one. If you just created `www`, restart Home Assistant.
2. In your dashboard resources, set the JavaScript module URL to `/local/techo5-card.js?v=0.2.0`. Edit the existing entry if there is one. Load only one copy.
3. Refresh the dashboard. If the old tabs are still visible, reload without the browser cache or clear the Companion app frontend cache.

For a new HACS installation you can also [add this repository directly](https://my.home-assistant.io/redirect/hacs_repository/?owner=ibariens&repository=techo5-card&category=plugin) as a dashboard plugin and download the main branch. Choose one installation method.

## Add a speaker

Connect the Echo to Home Assistant through ESPHome. Edit the dashboard, add **TECHO5 Card**, choose **Device** and save. Add another copy for a second room. The editor also lets you set the shell colour and show or hide help.

The minimal YAML selects the first detected speaker by name.

```yaml
type: custom:techo5-card
```

To select a specific Echo by entity, use its ESPHome Assist satellite or its native media player. An entity created by Music Assistant can belong to a different device.

```yaml
type: custom:techo5-card
entity: assist_satellite.kitchen
```

## Controls

Tap the volume or microphone buttons on the Dot. Tap the action button to wake the first assistant, or hold it to wake the second. Tap the ring to change its light. The side buttons open the available components, including playback and assistant settings. The bottom row opens calls, activity, settings and diagnostics.

<p align="center">
  <img src="docs/broadcast.png" width="330" alt="Phone dialog with announcement, recording and room selection">
  <img src="docs/intercom.png" width="330" alt="Live intercom controls">
</p>

Open the **phone icon** on the source Echo's card.

| Button | What happens |
| :--- | :--- |
| Announce | Type a message. The selected Echo reads it aloud through its Assist pipeline. |
| Start recording | Wait for the tone and speak into the selected Echo. The other Echos play your voice when you stop speaking or after 15 seconds. |
| Call | Select another Echo. Answer on the receiving device or its card for a live conversation. Use **Hang up** to end it. Closing the dialog leaves the call active. |

Broadcast and intercom use the speakers' microphones. Set the same **House word** on each Echo's setup page, give them distinct device names and connect them to the same local network. The card never needs the House word. Quiet hours, Do Not Disturb and Drop In are controlled by the devices. The answer and hang up buttons affect the current call, including an external phone call if configured.

## If a speaker appears but a control fails

1. On the ESPHome device page check that the native speaker, microphone switch and Assist satellite are enabled and available. For typed messages, check that the Assist pipeline has a working speech provider. For incoming calls, enable the Phone sensor.
2. Under **Developer Tools → Actions**, look for `esphome.kitchen_announce_house` and `esphome.kitchen_intercom_call`. In this example the action prefix is `kitchen`. If the editor shows **ESPHome action prefix**, choose the one for the physical Echo on the card. Only select a prefix you recognize.
3. If those actions are missing, check the device's firmware and ESPHome connection. If Home Assistant reports an error, try the [same TECHO5 action](https://github.com/HuskerMinion/techo5/blob/main/docs/actions.md#announce-to-the-house) in Developer Tools. Recording uses `text: ""`. Intercom uses `device: Office` with the destination's name on its setup page. The tone confirms that recording actually started.

You can also specify the prefix directly.

```yaml
type: custom:techo5-card
entity: assist_satellite.kitchen
node: kitchen
```

Existing `speakers` lists are supported as manual mappings. Use the actual TECHO5 name for calls. The list supplies overrides, and other detected speakers remain available. A broadcast reaches all other matching devices in the house.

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

## Compatibility and development

This is a dashboard card. The Dot drawing, layout, component dialogs and editor come from EchoLocal. The phone dialog uses TECHO5 messaging and calls between physical devices. Browser audio and video calls are outside this card. Controls depend on the entities exposed by the firmware. Activity uses live TECHO5 voice events and Home Assistant sensor history, so older conversations may be incomplete.

The screenshots and Chrome tests use simulated speakers. They verify the UI and Home Assistant commands. Physical audio requires a configured device.

```sh
npm ci
npm run typecheck
npm run build
npm install --no-save playwright@1.58.2 @mdi/js@7.4.47
npx playwright install chromium
node tests/smoke.cjs --preview
```

Set `CHROMIUM_PATH` to use an existing Chrome installation. The distributable is `dist/techo5-card.js`.

## Credits

Adapted from [EchoLocal Home Assistant by Yuri Gelfand](https://github.com/ygelfand/echolocal-ha/tree/6608ca9c505f54cd140956588a6a041aa3898a08) under the [MIT license](LICENSE). Uses [TECHO5](https://github.com/HuskerMinion/techo5) device actions. This project is independent of both projects.
