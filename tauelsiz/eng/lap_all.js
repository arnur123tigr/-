// node lap_all.js  -> renders RU 1..5 then KZ 1..5, skipping finished files and files listed in skip.txt
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const jobs = []; for (const L of ['ru', 'kk']) for (const E of [1, 2, 3, 4, 5]) jobs.push([E, L]);
for (const [E, L] of jobs) {
  const skip = fs.existsSync(path.join(__dirname, 'skip.txt')) ? fs.readFileSync(path.join(__dirname, 'skip.txt'), 'utf8') : '';
  if (fs.existsSync(path.join(__dirname, 'out', `tauelsiz_${E}_${L}.mp4`)) || skip.includes(`${E}_${L}`)) continue;
  try { execFileSync('node', [path.join(__dirname, 'lap.js'), String(E), L], { stdio: 'inherit' }); } catch (e) { console.log('FAIL', E, L); }
}
console.log('ALL DONE');
