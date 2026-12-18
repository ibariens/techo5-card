'use strict';

// Drive the shipped card in Chromium. The mock Home Assistant lives on a
// blank, offline page so none of these actions can reach a real speaker.
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');

const previewMode = process.argv.includes('--preview');
const icons = {};
if (previewMode) {
  const mdi = require('@mdi/js');
  const names = [
    'record-circle-outline', 'microphone', 'speaker', 'account-voice', 'cog-outline',
    'stethoscope', 'timeline-text-outline', 'phone', 'phone-in-talk', 'phone-incoming',
    'phone-hangup', 'phone-off', 'check', 'close', 'broadcast', 'bullhorn', 'send',
    'microphone-outline', 'message-text', 'message-text-outline', 'phone-outline',
    'account-voice-off', 'volume-high', 'volume-medium', 'play', 'pause', 'home-sound-in',
    'bullhorn-outline', 'phone-outgoing', 'home', 'radio-tower', 'phone-hangup-outline',
    'message', 'information-outline', 'record', 'microphone-message', 'send-outline',
  ];
  for (const name of names) {
    const key = 'mdi' + name.split('-').map(x => x[0].toUpperCase()+x.slice(1)).join('');
    if (mdi[key]) icons['mdi:'+name] = mdi[key];
  }
}

function installMock(paths) {
  // Mock only host components, never card elements or their event handlers.
  customElements.define('ha-card', class extends HTMLElement {
    connectedCallback() {
      this.style.cssText = 'display:block;border:1px solid var(--divider-color);border-radius:16px;background:var(--card-background-color)';
    }
  });
  customElements.define('ha-dialog', class extends HTMLElement {
    connectedCallback() {
      Object.assign(this.style, {
        display:'block', position:'fixed', zIndex:'10', left:'50%', top:'50%',
        transform:'translate(-50%, -50%)', boxSizing:'border-box', width:'calc(100vw - 24px)',
        maxWidth:'var(--ha-dialog-width-md,480px)', maxHeight:'calc(100vh - 24px)',
        overflow:'auto', background:'var(--card-background-color)', padding:'20px',
        borderRadius:'20px', boxShadow:'0 0 0 150vmax rgba(18,30,44,.4)'
      });
    }
  });
  customElements.define('ha-icon', class extends HTMLElement {
    static get observedAttributes() { return ['icon']; }
    attributeChangedCallback(_key,_previous,value) { this.icon = value; }
    set icon(value) {
      this.setAttribute('data-icon',value);
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 24 24');
      svg.style.cssText = 'height:var(--mdc-icon-size,24px);width:var(--mdc-icon-size,24px);fill:currentColor;display:block';
      const glyph = document.createElementNS(svg.namespaceURI,'path');
      glyph.setAttribute('d',paths[value] || '');
      svg.append(glyph);
      (this.shadowRoot || this.attachShadow({mode:'open'})).replaceChildren(svg);
    }
    get icon() { return this.dataset.icon; }
  });

  const devices = {}, entities = {}, states = {};
  const services = {
    assist_satellite:{announce:{}}, esphome:{}, media_player:{volume_up:{},volume_down:{},media_play:{},media_pause:{}},
    switch:{toggle:{},turn_on:{},turn_off:{}}, light:{turn_on:{},turn_off:{}}, button:{press:{}}
  };
  window.calls = [];
  window.wsRequests = [];

  function addSpeaker(name, alias, model, manufacturer = 'TECHO5') {
    const node = name.toLowerCase(), parent = 'device_'+node;
    const entry = 'entry_'+node;
    const common = { manufacturer, model, config_entries:[entry], disabled_by:null };
    devices[parent] = {
      ...common, id:parent, name, name_by_user:alias, via_device_id:null, identifiers:[],
      connections:[['mac',node === 'kitchen' ? '02:00:00:00:00:01' : '02:00:00:00:00:02']]
    };
    for (const part of ['ring','microphone','assistant_1','assistant_2']) {
      const id = parent+'_'+part;
      devices[id] = {
        ...common, id, name:name+' '+part.replace('_',' '), name_by_user:null, via_device_id:parent,
        identifiers:[['esphome', node+'_'+part]]
      };
    }
    function add(domain, suffix, title, state, part='', attributes={}, category=null) {
      const entity_id = domain+'.'+node+'_'+suffix;
      const device_id = part ? parent+'_'+part : parent;
      entities[entity_id] = {
        entity_id,device_id,platform:'esphome',config_entry_id:entry,
        original_name:title,entity_category:category,disabled_by:null,hidden:false,
      };
      states[entity_id] = {
        entity_id,state,attributes:{friendly_name:devices[device_id].name+' '+title,...attributes}
      };
    }
    add('assist_satellite','assist_satellite','Assist satellite','idle','',{supported_features:1});
    add('media_player','speaker','Speaker','idle','',{volume_level:0.43,is_volume_muted:false});
    add('switch','microphone_microphone_mute','Microphone mute','off','microphone');
    add('light','ring_led_ring','LED ring','on','ring',{rgb_color:[0,189,255],brightness:218});
    add('sensor','lux','Lux','286','',{unit_of_measurement:'lx',device_class:'illuminance'});
    add('sensor','phone','Phone','Not set up');
    add('sensor','phone_call','Phone call','');
    add('sensor','wifi_signal','WiFi signal','-54','',{unit_of_measurement:'dBm'},'diagnostic');
    add('update','firmware','Firmware','off');
    for (const n of [1,2]) {
      const part = 'assistant_'+n;
      add('button',part+'_wake','Wake','unknown',part);
      add('number',part+'_wake_word_threshold','Wake word threshold','0.5',part,{min:0,max:1,step:0.05});
      add('select',n===1 ? 'wake_word' : 'wake_word_2','Wake word'+(n===1?'':' 2'),
        n===1?'Okay Nabu':'Hey Jarvis','',{options:['Okay Nabu','Hey Jarvis']});
    }
    for (const action of ['announce_house','intercom_call','phone_answer','phone_hangup']) {
      services.esphome[node+'_'+action] = {fields:{}};
    }
  }
  addSpeaker('Kitchen',null,'Echo Dot 3rd gen (donut)');
  addSpeaker('Office','Office Upstairs','Echo Dot 2nd gen (biscuit)');
  // An unrelated ESPHome appliance must not appear in the speaker picker.
  devices.other = {id:'other',manufacturer:'Other',model:'Fan',name:'Garage',identifiers:[['esphome','other']]};

  window.mockHass = {
    devices, entities, states, services, language:'en', locale:{language:'en'}, user:{is_admin:true},
    config:{time_zone:'Europe/Berlin'},
    async callService(domain, service, data, target) {
      window.calls.push(structuredClone({domain,service,data:data||{},target:target||{}}));
    },
    async callWS(request) {
      window.wsRequests.push(request.type);
      if (request.type === 'config/entity_registry/list') return Object.values(entities);
      if (request.type === 'config/entity_registry/get') return entities[request.entity_id];
      if (request.type === 'assist_satellite/get_configuration')
        return {available_wake_words:[],active_wake_words:[]};
      return [];
    },
    connection:{
      async subscribeEvents() { return () => {}; },
      async subscribeMessage(_callback,request) {
        window.wsRequests.push(request.type);
        return () => {};
      }
    },
  };
}

async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});
  try {
    const page = await browser.newPage({viewport:{width:392,height:845},deviceScaleFactor:1.5});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack || e.message);});
    await page.setContent('<!doctype html><html lang="en"><body></body></html>');
    await page.addStyleTag({content:[
      ':root{--primary-color:#087ebe;--primary-text-color:#20252d;--secondary-text-color:#5f6872;',
      '--divider-color:#dbe0e6;--secondary-background-color:#eff3f8;--card-background-color:#fff;',
      '--primary-background-color:#f4f6fa;--error-color:#c53132;--success-color:#178865;',
      '--ha-font-family-body:Arial,sans-serif;--ha-card-background:#fff}',
      'body{margin:12px;background:var(--primary-background-color);font:16px Arial,sans-serif;color:var(--primary-text-color)}'
    ].join('')});
    await page.evaluate(installMock,icons);
    await page.addScriptTag({path:path.resolve(__dirname,'../dist/techo5-card.js'),type:'module'});
    await page.waitForFunction(()=>customElements.get('techo5-card')!==undefined);

    const card = page.locator('techo5-card');
    const el = selector => card.locator(selector);
    const square = name => el('button.sq[aria-label="'+name+'"]');
    const art = name => el('.art .btn[aria-label="'+name+'"]');
    const callDialog = el('techo5-call');
    const action = selector => callDialog.locator(selector);

    async function mount(config={}) {
      await page.evaluate(config=>{
        const element = document.createElement('techo5-card');
        element.setConfig({type:'custom:techo5-card',...config});
        document.body.replaceChildren(element);
        element.hass = window.mockHass;
      },config);
      await el('.frame').waitFor();
    }
    async function preview(name, locator) {
      if (!previewMode) return;
      fs.mkdirSync('docs',{recursive:true});
      await page.mouse.move(1,1);
      await locator.screenshot({path:'docs/'+name+'.png',animations:'disabled',caret:'hide'});
    }
    async function change(id,state) {
      await page.evaluate(({id,state})=>{
        const h = window.mockHass;
        if(!h.states[id]) throw new Error('Bad fixture '+id);
        const states = {...h.states,[id]:{...h.states[id],state}};
        window.mockHass = {...h,states};
        document.querySelector('techo5-card').hass = window.mockHass;
      },{id,state});
    }
    let count = 0;
    async function press(locator,domain,service,payload={}) {
      await locator.click();
      await page.waitForFunction(index=>window.calls.length>index,count);
      const item = await page.evaluate(index=>window.calls[index],count++);
      assert.deepEqual([item.domain,item.service],[domain,service]);
      assert.deepEqual({...item.data,...item.target},payload,service);
    }
    const picker = await page.evaluate(async ()=>{
      const Card = customElements.get('techo5-card');
      const editor = await Card.getConfigElement();
      editor.setConfig({type:'custom:techo5-card',device_id:'device_kitchen'});
      editor.hass = window.mockHass;
      document.body.append(editor);
      await editor.updateComplete;
      const fields = editor.shadowRoot.querySelector('ha-form')?.schema || [];
      return fields.find(field=>field.name==='device_id')?.selector.select?.options?.map(x=>x.value);
    });
    assert.ok(picker, "Device picker missing");
    if (picker) {
      assert.ok(picker.includes('device_kitchen') && picker.includes('device_office'));
      assert.ok(!picker.includes('other') && !picker.includes('device_kitchen_microphone'));
    }
    await mount();
    assert.equal((await el('.foot .name').innerText()).trim(),'Kitchen');
    await mount({device_id:'device_kitchen',shell:'black'});
    assert.equal(await el('.art .segment').count(),12);
    assert.equal(await el('.art').getAttribute('data-shell'),'black');
    for (const name of ['Ring','Microphone','Playback','Call','Settings','Diagnostics'])
      await square(name).waitFor();
    await preview('card',card);
    await press(art('Volume up'),'media_player','volume_up',{entity_id:'media_player.kitchen_speaker'});
    await press(art('Volume down'),'media_player','volume_down',{entity_id:'media_player.kitchen_speaker'});
    await press(art('Microphone live'),'switch','toggle',{entity_id:'switch.kitchen_microphone_microphone_mute'});
    await change('switch.kitchen_microphone_microphone_mute','on');
    await art('Microphone muted').waitFor();
    await change('switch.kitchen_microphone_microphone_mute','off');
    await press(art('Wake'),'button','press',{entity_id:'button.kitchen_assistant_1_wake'});
    await change('media_player.kitchen_speaker','playing');
    assert.equal((await el('.foot .status').innerText()).trim(),'Playing');
    await change('media_player.kitchen_speaker','idle');

    // Open the genuine satellite sheets, including both assistant slots.
    for (const name of ['Ring','Microphone','Playback','Assistant 1','Assistant 2','Activity','Settings','Diagnostics']) {
      await square(name).click();
      const sheet = el('techo5-dialog ha-dialog');
      await sheet.waitFor();
      assert.ok((await sheet.locator('.head .title').first().textContent()).includes(name));
      if (name==='Ring' || name==='Microphone') {
        const control = sheet.locator('ha-control-switch').first();
        await control.evaluate(e=>{e.checked=!e.checked;e.dispatchEvent(new Event('change'));});
        const item = await page.evaluate(index=>window.calls[index],count++);
        const expected = name==='Ring'
          ? ['light','turn_off','light.kitchen_ring_led_ring']
          : ['switch','turn_on','switch.kitchen_microphone_microphone_mute'];
        assert.deepEqual([item.domain,item.service,item.data.entity_id],expected);
      }
      if(name==='Playback') {
        await sheet.locator('techo5-volume .dial').waitFor();
        await sheet.locator('.crown ha-icon-button').first().dispatchEvent('click');
        const item = await page.evaluate(index=>window.calls[index],count++);
        assert.deepEqual([item.domain,item.service,item.data.entity_id],['media_player','media_play','media_player.kitchen_speaker']);
      }
      if (name==='Assistant 2') {
        const ids = await el('techo5-dialog').evaluate(d=>d.sections.flatMap(s=>s.rows.map(r=>r.entityId)));
        assert.ok(ids.includes('button.kitchen_assistant_2_wake') && !ids.includes('button.kitchen_assistant_1_wake'));
      }
      await sheet.dispatchEvent('closed');
      await sheet.waitFor({state:'detached'});
    }
    await art('Wake').click({delay:1000});
    const held = await page.evaluate(index=>window.calls[index],count++);
    assert.deepEqual([held.domain,held.service,held.data.entity_id],['button','press','button.kitchen_assistant_2_wake']);
    await square('Call').click();
    const message = 'Dinner is ready!';
    await action('#message').fill(message);
    const destination = action('#destination');
    assert.doesNotMatch(await destination.textContent(),/Garage|Kitchen/);
    const choices = await destination.locator('option').evaluateAll(options=>options.map(o=>[o.value,o.label]));
    const other = choices.find(([,label])=>label.includes('Office'));
    assert.ok(other,'Intercom should list the Office speaker');
    if (await destination.inputValue() !== other[0]) await destination.selectOption(other[0]);
    await page.mouse.click(1,1);
    await preview('broadcast',action('ha-dialog'));
    await press(action('#announce'),'assist_satellite','announce',{entity_id:'assist_satellite.kitchen_assist_satellite',message});
    await press(action('#call'),'esphome','kitchen_intercom_call',{device:'Office'});
    await change('sensor.kitchen_phone_call','Office');
    await change('sensor.kitchen_phone','In call');
    await action('#hangup').waitFor();
    await action('.subtitle').filter({ hasText: 'In call' }).first().waitFor();
    await preview('intercom',action('ha-dialog'));
    await press(action('#hangup'),'esphome','kitchen_phone_hangup');
    await change('sensor.kitchen_phone','Not set up');
    await change('sensor.kitchen_phone','Ringing');
    await press(action('#answer'),'esphome','kitchen_phone_answer');
    await change('sensor.kitchen_phone','Not set up');
    await press(action('#broadcast'),'esphome','kitchen_announce_house',{text:''});
    await action('#close').click();
    await callDialog.waitFor({state:'detached'});

    await mount({device_id:'device_office'});
    assert.equal((await el('.foot .name').innerText()).trim(),'Office Upstairs');
    await press(art('Volume up'),'media_player','volume_up',{entity_id:'media_player.office_speaker'});
    // Existing configurations must keep working, even after a Home Assistant rename.
    await mount({entity:'media_player.office_speaker'});
    assert.equal((await el('.foot .name').innerText()).trim(),'Office Upstairs');
    await press(art('Wake'),'button','press',{entity_id:'button.office_assistant_1_wake'});
    await mount({default_speaker:'office',speakers:[
      {node:'kitchen',name:'Kitchen',entity:'assist_satellite.kitchen_assist_satellite'},
      {node:'office',name:'Office',entity:'assist_satellite.office_assist_satellite'}
    ]});
    await square('Call').click();
    await press(action('#call'),'esphome','office_intercom_call',{device:'Kitchen'});
    await action('#close').click();
    assert.equal(await page.evaluate(()=>window.wsRequests.filter(x=>x==='config/entity_registry/list').length),1);

    // Non admin user, parent_device_id only, renamed display entity and a volume_set only player.
    await page.evaluate(()=>{
      const h = window.mockHass;
      h.user = {is_admin:false};
      const d = h.devices.device_kitchen_microphone;
      d.parent_device_id = d.via_device_id;
      delete d.via_device_id;
      h.devices.device_kitchen.name = 'Downstairs';
      const a = h.states['media_player.kitchen_speaker'].attributes;
      a.supported_features = 4;
      a.volume_level = 1;
    });
    await mount({device_id:'device_kitchen_microphone'});
    await press(art('Microphone live'),'switch','toggle',{entity_id:'switch.kitchen_microphone_microphone_mute'});
    await press(art('Volume up'),'media_player','volume_set',{entity_id:'media_player.kitchen_speaker',volume_level:1});
    await square('Call').click();
    await press(action('#broadcast'),'esphome','kitchen_announce_house',{text:''});
    await action('#close').click();

    // Missing actions should disable recording rather than use another speaker.
    await page.evaluate(()=>{delete window.mockHass.services.esphome.kitchen_announce_house;});
    await mount({device_id:'device_kitchen'});
    await square('Call').click();
    assert.ok(await action('#broadcast').isDisabled());
    await action('#close').click();
    // When the action prefix differs from every registry name, let the user
    // bind it explicitly. Switching to another device must clear the override.
    const options = await page.evaluate(async ()=>{
      const h = window.mockHass;
      for (const key of Object.keys(h.services.esphome))
        if (key.startsWith('kitchen_')) delete h.services.esphome[key];
      h.services.esphome.t5_living_announce_house={};
      const editor=await customElements.get('techo5-card').getConfigElement();
      editor.hass=h;
      document.body.append(editor);
      editor.setConfig({device_id:'device_kitchen'});
      await editor.updateComplete;
      const form=editor.shadowRoot.querySelector('ha-form');
      const nodes=form.schema.find(x=>x.name==='node')?.selector.select.options.map(x=>x.value);
      let config;
      editor.addEventListener('config-changed',e=>config=e.detail.config);
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{device_id:'device_kitchen',node:'t5_living'}}}));
      const first=config;
      form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{device_id:'device_office',node:'t5_living'}}}));
      return {nodes, first, second:config};
    });
    assert.ok(options.nodes.includes('t5_living'));
    assert.equal(options.second.node,undefined);
    await mount(options.first);
    await square('Call').click();
    await press(action('#broadcast'),'esphome','t5_living_announce_house',{text:''});
    await action('#close').click();
    assert.equal(await page.evaluate(()=>window.calls.length),count,'Unexpected action');
    assert.deepEqual(await page.evaluate(()=>window.wsRequests.filter(type=>type.startsWith('echolocal/'))),[]);
    assert.deepEqual(errors,[]);
    console.log('TECHO5 card passed speaker discovery, artwork, call dialog and '+count+' Home Assistant actions.');
  } finally { await browser.close(); }
}

main().catch(error=>{console.error(error);process.exitCode=1;});
