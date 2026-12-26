# IdeaBoard official plugins

Each plugin has its own manifest, version, tests, and distribution artifact.

For Reference Image, enter `plugins/reference-image`, run `npm install` with the public SDK, then `npm run build` and `npm test`. For an SDK release candidate, install the verified npm tarball with `npm install --no-save --package-lock=false /path/to/sdk.tgz` instead.

Distribute the JSON produced by the SDK pack command along with the exact plugin version and SHA-256 it reports.

## Prompt

The Prompt plugin lives in `plugins/prompt` and ships independently from Reference Image. Install the public SDK, run `npm run build` and `npm test` in that directory, then verify the package digest before submitting the release. For local candidate validation, install the verified SDK tarball in a clean copy with `npm install --no-save --package-lock=false <sdk.tgz>`.

Version 1.0.0 proposes image generation using the saved prompt, requested quantity, resolution, aspect ratio, and ordered references. The host owns authorization, model selection, the quote, and submission.
