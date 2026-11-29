'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv2020 = require('ajv/dist/2020').default;
const addFormats = require('ajv-formats');
const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const names = ['handoff', 'project-bible', 'project-snapshot', 'skill-package'];
const ajv = new Ajv2020({allErrors: true, strict: true, strictRequired: false});
addFormats(ajv);
for (const name of names) ajv.addSchema(read('contracts/' + name + '.schema.json'), name + '.schema.json');
let count = 0;
function check(name, value, expected) {
  const validate = ajv.getSchema(name + '.schema.json');
  assert.equal(validate(value), expected, name + ': ' + JSON.stringify(validate.errors));
  count++;
}
for (const name of names) {
  check(name, read('fixtures/valid/' + name + '.json'), true);
  check(name, read('fixtures/invalid/' + name + '.json'), false);
}
const handoff = read('fixtures/valid/handoff.json');
const bible = read('fixtures/valid/project-bible.json');
const snapshot = read('fixtures/valid/project-snapshot.json');
const stages = ['script','visual_bible','storyboard','sound','generator','generate','review','delivery'];
const allowed = {
  'film-storytelling': ['script','review'],
  'film-visual-direction': ['visual_bible','review'],
  'film-cinematography': ['storyboard','generator','review'],
  'film-video-production': ['generator','generate','review','delivery'],
  'film-sound-direction': ['sound','review','delivery'],
  'film-continuity-qa': ['sound','review','delivery']
};
for (const [origin, permitted] of Object.entries(allowed)) {
  for (const stage of stages) {
    const proposal = {...handoff, origin, stage};
    check('handoff', proposal, permitted.includes(stage));
    check('project-bible', {...bible, proposals:[proposal]}, permitted.includes(stage));
  }
}
for (const [name, data] of [['project-bible', bible], ['project-snapshot', snapshot]]) {
  for (const key of Object.keys(data.authorization)) {
    check(name, {...data, authorization:{...data.authorization,[key]:true}}, false);
  }
  check(name, {...data, revision:0}, false);
  check(name, {...data, unknown_authority:true}, false);
}
check('project-bible', {...bible,gates:{...bible.gates,script:{approved:true}}}, false);
check('project-bible', {...bible,shots:[{id:'s1',revision:1,state:'LOCKED',continuity_refs:[],issues:[]}]}, false);
check('project-snapshot', {...snapshot,workflow:{...snapshot.workflow,proposal_count:-1}}, false);
check('handoff', {...handoff,contract_version:'1.0'}, false);
const pkg = read('fixtures/valid/skill-package.json');
const skill = pkg.skills['example-skill'];
check('skill-package', {...pkg, package_format_version:'2.0.0'}, false);
check('skill-package', {...pkg, package_version:'latest'}, false);
check('skill-package', {...pkg, source_revision:'main'}, false);
check('skill-package', {...pkg, contracts:{...pkg.contracts,sha256:'invalid'}}, false);
check('skill-package', {...pkg, skills:{}}, false);
check('skill-package', {...pkg, skills:{'example-skill':{...skill,entrypoint:'../SKILL.md'}}}, false);
check('skill-package', {...pkg, skills:{'example-skill':{...skill,consumes:{'new-contract':'9.1'}}}}, true);
check('skill-package', {...pkg, skills:{...pkg.skills,'another-skill':{entrypoint:'other/guide.md',consumes:{},produces:{}}},files:{...pkg.files,'other/guide.md':'d'.repeat(64)}}, true);
check('skill-package', {...pkg, files:{...pkg.files,'../evil.md':'a'.repeat(64)}}, false);
check('skill-package', {...pkg, files:{}}, false);
check('skill-package', {...pkg,production_go:true}, false);
console.log('PASS: ' + count + ' schema assertions');
