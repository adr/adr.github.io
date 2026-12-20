# adr.github.io

This is the source code of <https://adr.github.io>.
It is built with [Zensical](https://zensical.org/) in its "classic" variant, which looks like [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/).
Zensical reads the MkDocs configuration [`mkdocs.yml`](mkdocs.yml).
The pages are in [`docs/`](docs/), the navigation is in `mkdocs.yml`.

## Development

1. `pip install -r requirements.txt`
2. `zensical serve`
3. Open web browser at <http://localhost:8000/>.

`zensical build --strict` builds the site to `site/` as the [GitHub workflow](.github/workflows/pages-deploy.yml) does.
