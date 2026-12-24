// An app is viewers plus the logic that changes state. This one moves from place to place by following references.json.
import { createState, findLinks, loadDb, mountViewer, openManifest, openReferences } from 'https://swormald.github.io/aspectarus/v1/core.js';

const status = document.querySelector('#status');
const buttons = document.querySelector('#links');
const labels = { zoomOut: 'Zoom out', previous: 'Previous', next: 'Next', zoomIn: 'Zoom in', similarTo: 'Similar' };
const fail = error => { status.textContent = error.message; };

async function start() {
  const { links, repos } = await openReferences(await openManifest(new URL('../manifest.json', document.baseURI)));
  const state = createState({ dbs: ['self'], viewer: 'self', record: undefined });
  let shown;

  // Mounts the viewer that a place names, with the dbs it names.
  async function open({ dbs, viewer, record }) {
    shown?.viewer.destroy();
    const data = await Promise.all(dbs.map(name => loadDb(repos[name])));
    shown = {
      dbs, viewerName: viewer,
      records: data.flatMap(([{ records }]) => records),
      viewer: await mountViewer(document.querySelector('#samples'), repos[viewer], {
        data: data.flat(),
        selected: record,
        onSelect: id => go({ record: id, part: undefined }),
      }),
    };
  }

  function nameOf({ dbs = [], viewer, app, record }) {
    if (record) return shown.records.find(({ id }) => id === record)?.name ?? record;
    return [...dbs, viewer ?? app].filter(Boolean).map(name => repos[name].manifest.name).join(', ');
  }

  async function go(changes) {
    state.set(changes);
    const place = state.get();
    buttons.replaceChildren();
    if (String(place.dbs) !== String(shown?.dbs) || place.viewer !== shown.viewerName) await open(place);
    else shown.viewer.update({ selected: place.record ?? null });
    status.textContent = `Selected: ${nameOf(place)}`;
    buttons.replaceChildren(...Object.entries(labels).flatMap(([relation, label]) =>
      findLinks(links, relation, place, shown.records).map(target => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = `${label}: ${nameOf(target)}`;
        button.addEventListener('click', () => go(target).catch(fail));
        return button;
      })));
  }

  await go({ record: 'meadow' });
}

start().catch(fail);
