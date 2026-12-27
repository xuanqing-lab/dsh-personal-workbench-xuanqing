import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const client=read('client.js');
test('the published name, supported Harness lines and lockfile agree',()=>{
  const pkg=JSON.parse(read('package.json')),lock=JSON.parse(read('package-lock.json')).packages[''];
  assert.equal(pkg.name,'dsh-personal-workbench-xuanqing');
  assert.equal(pkg.version,lock.version);
  assert.deepEqual(pkg.engines,lock.engines);
  assert.equal(pkg.engines.dsh,'>=0.2.2-rc.1 <0.2.3-0 || >=0.3.0-rc.5 <0.3.1-0 || >=0.4.0-rc.1 <0.4.1-0');
});
test('the standalone Data drawer requests the transcript and keeps the existing session id',()=>{
  assert.match(client,/localStorage\.getItem\(ns\+'\.assistantSession'\)/);
  assert.match(client,/ctx\.sessions\.retain\(id,\{source:'controllerOperation',facets:\{conversation:true\}\}\)/);
  assert.match(client,/ref\?\.release\(\)/);
  assert.match(client,/\[data-conversation-scroll\]\{[^}]*display:flex;flex-direction:column/);
  assert.match(client,/\[data-composer-seat\] \{flex:0 0 auto;margin-top:auto\}/);
});
test('both upgrade checks declare the session status service',()=>{
  for(const code of [read('ui-update-client.js'),client]){
    assert.ok(code.includes("ctx.inject(['modules','uiSession','uiSession.sessionStatus']"));
  }
  assert.ok(client.includes("ctx.inject(['uiSession','uiSession.sessionStatus']"));
});
