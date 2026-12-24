# Aspectarus template

A small working repo for [Aspectarus](https://swormald.github.io/aspectarus/): a db of soil
samples, a viewer that shows them, links between them, and an app that adds a filter. The
[guide](https://github.com/swormald/aspectarus#publish-your-own-repo) explains every part.

1. Click **Use this template** and create a public repo.
2. In the new repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Keep the parts you need and delete the others, also from `manifest.json`:

   | Part | What it does |
   |---|---|
   | [`db/`](db/) | Holds the records and their schema |
   | [`viewer/`](viewer/) | Shows records. `index.html` is a demo, and `preview.jpg` introduces the viewer |
   | [`app/`](app/) | Combines viewers with logic that changes state |
   | [`references.json`](references.json) | Links places, to zoom in and out, step through or swap |

4. In `manifest.json`, put a new UUID in `id` (run `uuidgen`) and set `name` and `description`.
   Never change the UUID after that. Replace `your-github-name` in the format name.
5. Push. The `validate` step in the **Actions** tab lists anything that needs fixing.
6. Add the topic `aspectarus-repo` to your repo so the directory finds it.

To try it locally, run `npx serve` in this folder and open `/app/` or `/viewer/`.

## Links

Each link in `references.json` goes from one place to another. `self` is this repo, and `self/bars` is
its viewer `bars`. To link other repos, name them under `uses` in `manifest.json` and use those names:

```json
{
  "id": "vineyard-to-paper",
  "relation": "zoomIn",
  "from": { "dbs": ["self"], "viewer": "self/bars", "record": "vineyard" },
  "to": { "dbs": ["papers"], "viewer": "reader/reader", "record": "doi:10.1038/nature08221" }
}
```

| `relation` | Way back | Moves |
|---|---|---|
| `zoomIn` | `zoomOut` | Into something, and out again |
| `next` | `previous` | One step, to another record or another db |
| `similarTo` | `similarTo` | To a similar db, viewer or app |

Write the way back as its own link. In `record`, `*` is any record, and `+1` and `-1` are the
next and previous record in the db. Aspectarus shows a callout for
each link that starts where you are, so your code never has to read them.

## License

[GPL-3.0](LICENSE). A repo that copies this code must use the same license.
