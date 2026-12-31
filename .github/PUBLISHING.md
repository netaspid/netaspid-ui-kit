# Publishing

Use Node 24 and a full clone. Check the target repository, branch requirements, npm package permissions and trusted publisher configuration for publish.yml. Compare remote tags and releases with npm view netaspid-ui-kit versions dist-tags --json. Update package.json, package-lock.json and CHANGELOG.md together.

Run npm ci, npx playwright install --with-deps chromium firefox webkit and npm run verify:release. This builds once before packing and installs the actual archive. A standalone npm pack triggers the prepack build. Inspect the package contents, consumer results and visual changes. Review every proposed commit and its full diff.

Merge through the repository review process. Check verification for the final commit on master before tagging that exact commit. Do not move an existing tag. The tag workflow verifies the package and uploads the tested archive with its checksum. Review the release notes, download the archive, check SHA-512 and run npm run verify:release -- followed by the absolute path of the downloaded archive.

After approval, dispatch publish.yml at the release tag. The workflow verifies the downloaded archive again and uses trusted publishing. Stable versions use latest. Versions ending in -next.N use next.

Check version, dist-tags and dist.integrity against the exact release bytes. Confirm both the explicit version and the channel in independent clean applications before announcing the release. On an ambiguous response inspect the registry before retrying.
