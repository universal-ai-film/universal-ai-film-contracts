'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const [source, consumer] = process.argv.slice(2);
const installed = path.join(consumer, 'node_modules/@universal-ai-film/contracts');
const schemas = fs.readdirSync(path.join(source, 'contracts')).filter(n => n.endsWith('.schema.json')).sort();
assert.equal(schemas.length, 4);
assert.deepEqual(fs.readdirSync(path.join(installed, 'contracts')).sort(), schemas);
for (const name of schemas) {
  const relative = 'contracts/' + name;
  assert.deepEqual(fs.readFileSync(path.join(installed, relative)), fs.readFileSync(path.join(source, relative)), relative);
  assert.equal(require.resolve('@universal-ai-film/contracts/' + relative, {paths: [consumer]}), path.join(installed, relative));
}
const meta = JSON.parse(fs.readFileSync(path.join(installed, 'package.json')));
assert.equal(meta.name, '@universal-ai-film/contracts');
assert.equal(meta.version, '1.0.0');
assert.deepEqual(meta.dependencies || {}, {});
assert.deepEqual(meta.scripts && Object.keys(meta.scripts).filter(k => /^(preinstall|install|postinstall)$/.test(k)) || [], []);
function files(dir, prefix = '') {
  return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => {
    const name = prefix + e.name;
    assert.ok(!e.isSymbolicLink(), name);
    return e.isDirectory() ? files(path.join(dir,e.name), name + '/') : [name];
  });
}
assert.deepEqual(files(installed).sort(), ['LICENSE','README.md','package.json','docs/PROVENANCE.md',...schemas.map(n=>'contracts/'+n)].sort());
console.log('PASS: independent npm consumer resolved all four byte-identical schemas; exact package inventory verified');
