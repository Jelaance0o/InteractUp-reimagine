import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const app = read('src/app/App.tsx');
const home = read('src/features/home/Home.tsx');
const immersion = read('src/features/immersion/Immersion.tsx');
const portal = read('src/features/portal/Portal.tsx');
const admin = read('src/features/admin/Admin.tsx');
const mock = read('src/data/mock.ts');
const docs = read('PROJECT_DOCUMENTATION.md');

for (const route of ['/universities', '/immersion', '/portal/*', '/admin/*', '/verify-certificate']) {
  assert.ok(app.includes(route), `Missing route: ${route}`);
}
for (const id of ['initiatives', 'immersion-teaser', 'booth', 'gallery', 'streak', 'matchmaker', 'announcements', 'committee', 'startup', 'nutrients', 'impact']) {
  assert.ok(home.includes(`id="${id}"`), `Missing homepage section: ${id}`);
}
for (const feature of ['Delhi Market Challenge', 'Mind Games', 'Itinerary', '₹3,000', 'Request a proposal']) {
  assert.ok(immersion.toLowerCase().includes(feature.toLowerCase()), `Missing immersion feature: ${feature}`);
}
for (const tab of ['Team Leaderboard', 'Claim Appreciation Tasks', 'Peer Appreciation', 'My Claimed Tasks', 'Accountability', 'Logs Bin', 'Career Vault']) {
  assert.ok(portal.includes(tab), `Missing member portal tab: ${tab}`);
}
for (const tab of ['Leaderboard & Points', 'Tenures & Committee', 'Tasks & Claims', 'Member Ratings Feed', 'Competitions', 'Career Vault Settings', 'Passwords', 'Save & Export']) {
  assert.ok(admin.includes(tab), `Missing admin section: ${tab}`);
}
assert.equal((mock.match(/id:'sample-\d{2}'/g) || []).length, 10, 'Expected ten illustrative committee profiles');
assert.equal((docs.match(/\| F\d{2} \|/g) || []).length, 41, 'Documentation must map F01–F41');
assert.ok(!home.includes('forms.google.com'), 'Remove placeholder Google Forms URLs');
const pkg = JSON.parse(read('package.json'));
assert.ok(!JSON.stringify(pkg).match(/express|mongoose|firebase|supabase/i), 'No backend dependencies should be present');
for (const file of ['README.md', 'PROJECT_DOCUMENTATION.md', 'src/types/models.ts', 'src/utils/download.ts', 'src/utils/validation.ts', 'src/animations/motion.ts']) {
  assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `Missing project file: ${file}`);
}
console.log('InteractUp integrity checks passed: routes, feature sections, portal/admin areas, F01–F41 documentation, sample roster and no backend dependencies.');
