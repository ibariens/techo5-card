'use strict';

// Run with node tests/smoke.cjs after installing Playwright and Chromium.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    headless: true,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    async function preview(name) {
      if (!process.argv.includes('--preview')) return;
      require('node:fs').mkdirSync('docs', {recursive:true});
      await page.mouse.move(1,1);
      await card.screenshot({path: 'docs/' + name + '.png'});
    }
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setContent('<!doctype html><html lang="en"><body style="font:16px Arial,sans-serif;background:#f3f6fa"></body></html>');
    await page.addScriptTag({ path: path.resolve(__dirname, '../dist/techo5-card.js') });

    await page.evaluate(() => {
      const devices = {};
      const entities = {};
      const states = {};
      const services = { assist_satellite: { announce: {} }, esphome: {} };
      window.calls = [];

      function addSpeaker(name, alias, manufacturer) {
        const node = name.toLowerCase();
        const id = 'device_' + node;
        const entry = 'entry_' + node;
        devices[id] = {
          id, name, name_by_user: alias, manufacturer, model: 'Echo Dot',
          identifiers: [['esphome', node]], config_entries: [entry],
          disabled_by: null, via_device_id: null,
        };
        function addEntity(entity, original, state, features = 0) {
          entities[entity] = {
            entity_id: entity, device_id: id, platform: 'esphome',
            config_entry_id: entry, original_name: original, disabled_by: null,
          };
          states[entity] = {
            entity_id: entity, state,
            attributes: { friendly_name: alias + ' ' + original, supported_features: features },
          };
        }
        addEntity('assist_satellite.' + node, 'Assist satellite', 'idle', 1);
        // Local intercom works without a configured SIP phone account.
        addEntity('sensor.' + node + '_phone', 'Phone', 'Not set up');
        for (const action of ['announce_house', 'intercom_call', 'phone_answer', 'phone_hangup']) {
          services.esphome[node + '_' + action] = { fields: {} };
        }
      }

      addSpeaker('Kitchen', 'Kitchen downstairs', 'TECHO5');
      addSpeaker('Office', 'Office upstairs', 'TECHO5');
      // Similar entities and services alone must not qualify this device.
      addSpeaker('Garage', 'Garage outside', 'Other');
      window.mockHass = {
        devices, entities, states, services, language: 'en', locale: { language: 'en' },
        async callService(domain, service, data, target) {
          window.calls.push(structuredClone({ domain, service, data, target }));
        },
      };
    });

    const card = page.locator('techo5-card');
    const el = (selector) => card.locator(selector); // Playwright enters open shadow roots.
    async function mount(config = {}) {
      await page.evaluate((config) => {
        const card = document.createElement('techo5-card');
        card.setConfig({ type: 'custom:techo5-card', ...config });
        document.body.replaceChildren(card);
        card.hass = window.mockHass;
      }, config);
      assert.ok(await card.evaluate((element) => !!element.shadowRoot), 'Missing card shadow root');
      await el('select#source').waitFor();
    }

    async function choose(selector, room) {
      const select = el('select#' + selector);
      const options = await select.locator('option').evaluateAll((items) =>
        items.map(({ label, value }) => ({ label, value })));
      const option = options.find(({ label }) => label.includes(room));
      assert.ok(option, 'Missing ' + room + ' in ' + JSON.stringify(options));
      if (options.length === 1) {
        assert.equal(await select.inputValue(), option.value, 'Only destination should already be selected');
        return;
      }
      await select.selectOption({ value: option.value });
    }

    async function phone(state) {
      await page.evaluate((state) => {
        const hass = window.mockHass;
        const id = 'sensor.kitchen_phone';
        const states = { ...hass.states, [id]: { ...hass.states[id], state } };
        window.mockHass = { ...hass, states };
        document.querySelector('techo5-card').hass = window.mockHass;
      }, state);
    }

    let count = 0;
    async function press(selector, domain, service, data, target) {
      await el(selector).click();
      await page.waitForFunction((index) => window.calls.length > index, count);
      const actual = await page.evaluate((index) => window.calls[index], count++);
      assert.equal(actual.domain, domain, selector);
      assert.equal(actual.service, service, selector);
      assert.deepEqual(actual.data, data, selector);
      if (target) assert.deepEqual(actual.target, target, selector);
    }

    await mount();
    assert.doesNotMatch(await el('select#source').textContent(), /garage/i);
    await choose('source', 'Kitchen');
    const message = 'Dinner is ready!';
    await el('textarea#message').fill(message);
    await page.keyboard.press('Tab');
    await page.mouse.click(1,1);
    await preview('message');
    await press('#announce', 'assist_satellite', 'announce', { message },
      { entity_id: 'assist_satellite.kitchen' });

    await el('#tab-broadcast').click();
    await preview('broadcast');
    await press('#broadcast', 'esphome', 'kitchen_announce_house', { text: '' });

    // A broadcast can keep its own controls busy while recording.
    await mount();
    await choose('source', 'Kitchen');
    await el('#tab-intercom').click();
    assert.doesNotMatch(await el('select#destination').textContent(), /garage/i);
    await choose('destination', 'Office');
    await preview('intercom');
    await press('#call', 'esphome', 'kitchen_intercom_call', { device: 'Office' });
    await phone('In call');
    await press('#hangup', 'esphome', 'kitchen_phone_hangup', {});
    await phone('Not set up');
    await phone('Ringing');
    await press('#answer', 'esphome', 'kitchen_phone_answer', {});
    await phone('Not set up');

    await mount({ speakers: [
      { node: 'kitchen', name: 'Kitchen', entity: 'assist_satellite.kitchen', phone: 'sensor.kitchen_phone' },
      { node: 'office', name: 'Office', entity: 'assist_satellite.office', phone: 'sensor.office_phone' },
    ] });
    await choose('source', 'Office');
    await el('textarea#message').fill(message);
    await press('#announce', 'assist_satellite', 'announce', { message },
      { entity_id: 'assist_satellite.office' });
    // Empty messages, missing devices, duplicate destinations and offline actions.
    await el('textarea#message').fill('   ');
    assert.ok(await el('#announce').isDisabled());
    await mount({ speakers: [{ node:'office', name:'Office', entity:'assist_satellite.office' }] });
    await el('#tab-intercom').click();
    assert.ok(await el('#call').isDisabled());
    await page.evaluate(() => {
      const hass = window.mockHass;
      document.querySelector('techo5-card').hass = { ...hass, services: {} };
    });
    await el('#tab-broadcast').click();
    assert.ok(await el('#broadcast').isDisabled());
    await mount({ speakers: [
      {node:'office', name:'Kitchen', entity:'assist_satellite.office'},
      {node:'kitchen', name:'Kitchen', entity:'assist_satellite.kitchen'}
    ] });
    await el('#tab-intercom').click();
    assert.ok(await el('#call').isDisabled());
    await mount();
    await page.evaluate(() => {
      const hass = window.mockHass;
      document.querySelector('techo5-card').hass = {
        ...hass, callService: async () => { throw new Error('Test request refused'); }
      };
    });
    await el('#message').fill(message);
    await el('#announce').click();
    assert.equal(await el('#note').innerText(), 'Test request refused');
    assert.equal(await el('#message').inputValue(), message);
    assert.equal(await page.evaluate(() => window.calls.length), count, 'Unexpected extra service call');
    assert.deepEqual(errors, [], 'Browser errors');
    console.log('TECHO5 smoke test passed for discovery, explicit speakers and six service calls.');
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
