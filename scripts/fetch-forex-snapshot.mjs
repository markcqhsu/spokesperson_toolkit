import fs from 'node:fs';
import { fetchForex } from './forex.mjs';
import { assertTaipeiWindow } from './time-window.mjs';

// Triggered on its own at 14:00 Taipei (Cloudflare cron -> workflow_dispatch) so data/forex-1400.json holds the
// afternoon reference rate the 19:30 full fetch later reads instead of
// re-fetching a live quote at that later time.
async function main() {
  assertTaipeiWindow('匯率快照', '13:45', '15:00');
  const forex = await fetchForex();
  fs.mkdirSync('data', { recursive: true });
  fs.writeFileSync('data/forex-1400.json', JSON.stringify(forex, null, 2));
  console.log('Wrote data/forex-1400.json');
  console.log(JSON.stringify(forex, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
