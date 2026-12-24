# Mankai Plugin Template

A template for creating JavaScript plugins for [Mankai](https://github.com/mankai-app/mankai), with an included GitHub Actions build workflow.

## Getting Started

Create a repository from this template, then install dependencies with [Bun](https://bun.sh/) and create a new plugin:

```bash
bun install
bun run create my-plugin
```

Update `src/my-plugin/meta.json` and implement the functions in that directory. Replace the placeholder `repository` and `updatesUrl` values, or remove them to let the build action fill them automatically.

## Development

```bash
bun run dev                            # Run src/main.ts in watch mode for local testing
bun run create <plugin-id>             # Create a new plugin from src/.template and test/.template.json
bun run test <plugin-id> <config.json> # Test plugin functions in the Playwright runtime
bun run build                          # Build plugins into dist/ (ignores plugins starting with ".")
```

To test plugin functions, create a JSON file containing a list of calls, each with a `function` name, optional `args`, and optional initial `configs` (merged over defaults from `meta.json`):

```json
[
  {
    "function": "isOnline"
  },
  {
    "function": "getList",
    "args": [1, "action", 1],
    "configs": {
      "text_config": "Custom Text"
    }
  }
]
```

Then run:

```bash
bun run test my-plugin test/my-plugin.json
```

The build packages each plugin as `dist/<directory>/<plugin-id>.json`.

## Build Action

The included [workflow](.github/workflows/build_and_push.yml) builds plugins on pushes to `master` and publishes them to the `static` branch. Create that branch before the first run, and update the workflow if your default branch has a different name.

The generated README on `static` lists the published plugin URLs.

## Documentation

See the [JavaScript Plugin API documentation](https://mankai.app/api/javascript-plugins/).
