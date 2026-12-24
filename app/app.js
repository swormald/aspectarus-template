// An app is viewers plus the logic that changes state. The stage shows a place and follows references.json; this app
// adds a filter and says which sample is selected.
import { openManifest, openStage } from 'https://swormald.github.io/aspectarus/v1/core.js';

const status = document.querySelector('#status');
const minimum = document.querySelector('#minimum');

async function start() {
  const repo = await openManifest(new URL('../manifest.json', document.baseURI));
  const stage = await openStage(document.querySelector('#samples'), repo, {
    place: { dbs: ['self'], viewer: 'self/bars', record: 'meadow' },
    onChange: ({ place, records }) => {
      status.textContent = `Selected: ${records.find(({ id }) => id === place.record)?.name ?? 'nothing'}`;
    },
  });
  minimum.addEventListener('input', () => stage.filter(({ ph }) => ph >= minimum.value));
}

start().catch(error => { status.textContent = error.message; });
