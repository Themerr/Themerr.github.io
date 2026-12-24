<div align="center">
  <img
    src="assets/themerr-icon.png"
    alt="Themerr icon"
    width="256"
  />
  <h1 align="center">Themerr website</h1>
  <h4 align="center">Themerr's product website. A LizardByte project.</h4>
</div>

<div align="center">
  <a href="https://sonarcloud.io/project/overview?id=Themerr_Themerr.github.io"><img src="https://img.shields.io/sonar/quality_gate/Themerr_Themerr.github.io.svg?server=https%3A%2F%2Fsonarcloud.io&style=for-the-badge&logo=sonarqubecloud&label=sonarcloud" alt="SonarCloud"></a>
</div>

The organization website serves the Themerr product page at <https://themerr.lizardbyte.dev/>.
The Jackal workflow builds the site with Jekyll and deploys `master` using GitHub Pages. Keep `CNAME` at the repository root.

ThemerrDB is published independently from <https://github.com/Themerr/ThemerrDB> and inherits this site's domain at
<https://themerr.lizardbyte.dev/ThemerrDB/>. Its repository's Pages custom-domain setting stays empty.

## Local preview

Use the [Jackal build instructions](https://github.com/LizardByte/jackal/blob/master/docs/build-and-preview.md)
to build from source with the shared bundle.
Run `node --test tests/site.test.mjs` against the local `_site` output or set `SITE_DIR` to a preview directory.
On pull requests, the workflow checks the rendered links and branding. The build summary includes
a Docker command to serve the same artifact without installing Ruby.

## Assets

- The [Themerr icon](https://github.com/Themerr/Themerr/blob/master/web/images/icon-default.png) retains its
  [AGPL-3.0 license](assets/licenses/AGPL-3.0.txt).
- The LizardByte wordmark comes from [LizardByte's branding directory](https://github.com/LizardByte/.github/tree/master/branding/logos).
  The logo was created by GitHub user [BenDev9](https://github.com/BenDev9).
- [Manrope](assets/fonts/manrope.woff2) is distributed under the [SIL Open Font License](assets/fonts/OFL-Manrope.txt).

## License

LizardByte LLC's original material is available under the
[LizardByte Source-Available License 1.0](LICENSE). Separate license and
attribution notices in the Assets section govern the files they identify.
