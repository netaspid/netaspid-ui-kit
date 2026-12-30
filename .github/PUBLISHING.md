# Publishing

The public npm package is `netaspid-ui-kit`. Both release channels are built from `master`. A stable version uses the `latest` dist-tag. Versions ending in `-next.N` use `next`.

1. On a clean `master`, choose a version increment. For a stable fix run `npm version patch`. For the first preview of a new minor release run `npm version preminor --preid=next`. Use `npm version prerelease --preid=next` for subsequent previews and `npm version minor` to promote that minor version to stable.
2. Push the branch and its new version tag. For example, `git push --atomic origin master v0.2.0`.
3. Wait for the GitHub Release archive. To publish that exact archive to npm, run `gh workflow run publish.yml --ref v0.2.0` with the release tag you just pushed.
4. Verify the channel with `npm view netaspid-ui-kit dist-tags`.

For the first npm publication, sign in with `npm login` and run `npm publish ./netaspid-ui-kit-0.2.0.tgz --access public --tag latest` using the release archive. In the npm package settings, add a GitHub Actions trusted publisher for owner `netaspid`, repository `netaspid-ui-kit`, workflow `publish.yml`, with permission to publish directly. Future releases can then use step 3. [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
