# adr.github.io

This is the source code of <https://adr.github.io>.
It is built with [MkDocs](https://www.mkdocs.org/) and the [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) theme.
The pages are in [`docs/`](docs/), the navigation is in [`mkdocs.yml`](mkdocs.yml).

## Development

1. `pip install mkdocs-material==9.8.2`
2. `mkdocs serve`
3. Open web browser at <http://localhost:8000/>.

`mkdocs build --strict` builds the site to `site/` as the [GitHub workflow](.github/workflows/pages-deploy.yml) does.
