# Aspectarus repository template

Start here to publish a db, project, viewer or 3D object for
[Aspectarus](https://swormald.github.io/aspectarus/). The
[repo guide](https://github.com/swormald/aspectarus#publish-your-own-repo) explains
the types and formats.

1. Click **Use this template** and create a public repo.
2. In the new repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Replace `manifest.json` with the example for your repo type.
4. Put a new UUID in `id` (run `uuidgen`) and set `name`. Never change the UUID after that.
5. Add your files, delete `examples/`, and push. The `validate` step in the
   **Actions** tab lists anything that needs fixing.
6. Add the topic `aspectarus-repo` to your repo so the directory finds it.

| `repoType` | Example manifest | Also needs |
|---|---|---|
| `db-shard` | [db-shard](examples/db-shard.manifest.json) | Data in `data/` and a [schema for one record](examples/soil-samples.v1.schema.json) in `schemas/` |
| `project` | [project](examples/project.manifest.json) | [`project/project.json`](examples/project.json) |
| `object-3d` | [object-3d](examples/object-3d.manifest.json) | Files in `assets/` |
| `viewer-3d` | [viewer-3d](examples/viewer-3d.manifest.json) | Code in `src/` |
| `viewer-document` | [viewer-document](examples/viewer-document.manifest.json) | Code in `src/` |
| `app` | [app](examples/app.manifest.json) | A website |

The workflow publishes `site/` and the `project`, `data`, `assets` and `schemas`
folders. If the repo has a `package-lock.json`, it runs `npm run build` and
publishes `dist/` instead, which must include the manifest.

Open your repo's GitHub URL with **Open repo** in Aspectarus to see it.
