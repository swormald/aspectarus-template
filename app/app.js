// An app is viewers plus the logic that changes state. This one filters the samples by pH.
import { createState, loadDb, mountViewer, openManifest } from 'https://swormald.github.io/aspectarus/v1/core.js';

const status = document.querySelector('#status');
const minimum = document.querySelector('#minimum');

async function start() {
  const repo = await openManifest(new URL('../manifest.json', document.baseURI));
  const data = await loadDb(repo);
  const { records } = data[0];
  const state = createState({ minimum: 0, selected: undefined });
  const viewer = await mountViewer(document.querySelector('#samples'), repo, {
    data,
    onSelect: selected => state.set({ selected }),
  });

  minimum.addEventListener('input', () => state.set({ minimum: Number(minimum.value) }));
  state.subscribe(({ minimum, selected }) => {
    const shown = records.filter(({ ph }) => ph >= minimum);
    viewer.update({ data: data.map(set => ({ ...set, records: shown })), selected });
    const sample = records.find(({ id }) => id === selected);
    status.textContent = `pH ${minimum} or higher: ${shown.length} samples.${sample ? ` Selected: ${sample.name}.` : ''}`;
  });
}

start().catch(error => { status.textContent = error.message; });
