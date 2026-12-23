# Aspectarus repository template

[Aspectarus repo structure](https://github.com/swormald/aspectarus/blob/main/docs/repo-types.md#shared-structure)

Create a repository from this template, give it a new UUID, and set the name,
`repoType`, and entrypoints in `manifest.json`. Keep the UUID stable after
publication. Set GitHub Pages to GitHub Actions, then run the publish workflow.

The workflow publishes `site/` and the payload folders for static repos. A repo with a root npm lockfile
can instead build to `dist/`, with the manifest copied into that build.

| Kind | Example |
|---|---|
| `project` | [Longevity Map](https://github.com/swormald/aspectarus-project-longevity-map) |
| `db-shard` | [Longevity research sites](https://github.com/swormald/aspectarus-db-longevity-research-sites) |
| `viewer-3d` | [Globe viewer](https://github.com/swormald/aspectarus-viewer-3d-globe) |
| `object-3d` | [Earth assets](https://github.com/swormald/aspectarus-3d-earth) |

Use a GitHub repo URL, Pages URL, or direct manifest URL in Aspectarus. A project
pins its dependencies to commits. Viewers registered in the app render the data.
