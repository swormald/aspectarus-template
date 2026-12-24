# Aspectarus template

A small working repo for [Aspectarus](https://swormald.github.io/aspectarus/): a db of soil
samples, a viewer that shows them and an app that filters them. The
[guide](https://github.com/swormald/aspectarus#publish-your-own-repo) explains every part.

1. Click **Use this template** and create a public repo.
2. In the new repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Keep the folders you need and delete the others, also from `manifest.json`:

   | Folder | What it does |
   |---|---|
   | [`db/`](db/) | Holds the records and their schema |
   | [`viewer/`](viewer/) | Shows records. `index.html` is a demo |
   | [`app/`](app/) | Combines viewers with logic that changes state |

4. In `manifest.json`, put a new UUID in `id` (run `uuidgen`) and set `name` and `description`.
   Never change the UUID after that. Replace `your-github-name` in the format name.
5. Push. The `validate` step in the **Actions** tab lists anything that needs fixing.
6. Add the topic `aspectarus-repo` to your repo so the directory finds it.

To try it locally, run `npx serve` in this folder and open `/app/` or `/viewer/`.

## License

[GPL-3.0](LICENSE). A repo that copies this code must use the same license.
