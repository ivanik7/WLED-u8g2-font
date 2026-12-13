const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const data = path.join(__dirname, '../wled00/data');
test('settings pages load the shared firmware JavaScript', () => {
  for (const file of fs.readdirSync(data).filter(name => /^settings(?:_.*)?\.htm$/.test(name))) {
    assert.match(fs.readFileSync(path.join(data, file), 'utf8'), /common\.js/, file);
  }
});
test('generated settings JavaScript contains the language implementation', () => {
  const header = fs.readFileSync(path.join(data, '../html_settings.h'), 'utf8');
  const bytes = header.match(/const uint8_t JS_common\[\] PROGMEM = \{([\s\S]*?)\};/)[1];
  const script = zlib.gunzipSync(Buffer.from([...bytes.matchAll(/0x([\da-f]{2})/g)].map(m => parseInt(m[1], 16)))).toString();
  assert.match(script, /wled\.ui\.language/);
});
