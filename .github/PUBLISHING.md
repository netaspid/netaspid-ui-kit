# Publishing

Use a clean checkout of `master`. Stable versions use `latest`. Preview versions ending in `-next.N` use `next`.

1. Run `npm ci` and check `npm view netaspid-ui-kit versions dist-tags`.
2. Run `npm version patch` for a fix or `npm version minor` for a feature release. Start a preview with `npm version preminor --preid=next` and advance it with `npm version prerelease --preid=next`.
3. Run `npm pack`. Install the archive in a separate React 19 app and verify its types, browser styles and Node.js entry.
4. Push the branch and new tag together. For version 0.3.0 use `git push --atomic origin master v0.3.0`.
5. Check the GitHub Release archive. Run `gh workflow run publish.yml --ref v0.3.0` with the selected tag for trusted publishing. For an authenticated CLI upload, download the release archive and run `npm publish ./netaspid-ui-kit-0.3.0.tgz --access public --tag latest` with the appropriate version and channel.
6. Verify `npm view netaspid-ui-kit dist-tags` and install the published version by name.
