# HAX interaction patterns

A Next.js pattern library for human and agent collaboration. The V3 frontend
shows **46 retained patterns**. The MCP knowledge base covers all **112 reviewed
entries**: 46 Keep, 51 Move, and 15 Merge.

## Start with V3

The V3 changes are merged into **`main`**. Pull `main` to build or develop the
current version.

```bash
git switch main
git pull --ff-only
npm ci
npm run dev
```

| Route | What you’ll find |
| --- | --- |
| [`/v3`](http://localhost:3000/v3) | V3 homepage |
| [`/v3/patterns`](http://localhost:3000/v3/patterns) | The 46-pattern catalog |
| `/v3/patterns/[id]` | Pattern guidance and interactive previews |
| [`/v3/studio`](http://localhost:3000/v3/studio) | Pattern composition workspace |
| [`/v3/mcp-server`](http://localhost:3000/v3/mcp-server) | Local MCP connection instructions |

V1 and V2 routes are also available from the same checkout.

## Project layout

| Path | Purpose |
| --- | --- |
| [`app/(v3)/v3/`](./app/%28v3%29/v3/) | V3 routes and pages |
| [`components/v3/`](./components/v3/) | V3 layouts and interactive previews |
| [`components/v2/`](./components/v2/) | Shared pattern previews and Studio components |
| [`lib/v3/frontend-catalog.ts`](./lib/v3/frontend-catalog.ts) | The 46 retained patterns shown in V3 |
| [`lib/v3/workbook-dispositions.ts`](./lib/v3/workbook-dispositions.ts) | Move and Merge decisions and merge targets |
| [`server/mcp-knowledge-base.ts`](./server/mcp-knowledge-base.ts) | Reference guidance and metadata for the 112 reviewed entries |
| [`server/mcp-stdio.ts`](./server/mcp-stdio.ts) | MCP stdio entry point |
| [`server/mcp-server.ts`](./server/mcp-server.ts) | Discovery, fetch, and live instance handling |
| [`app/api/`](./app/api/) | HTTP routes for discovery, fetch, chat, and instances |

## MCP server

From the repo root, run:

```bash
npm run mcp:stdio
```

For a client that launches its own stdio server, use the following configuration.
Replace both placeholder paths with the absolute path to your checkout.

```json
{
  "mcpServers": {
    "ioc-patterns": {
      "command": "node",
      "cwd": "/absolute/path/to/checkout",
      "args": [
        "--conditions=react-server",
        "--import",
        "tsx",
        "/absolute/path/to/checkout/server/mcp-stdio.ts"
      ]
    }
  }
}
```

| Tool | Purpose |
| --- | --- |
| `discover_patterns` | Search by name or keyword and get matching slugs and metadata |
| `fetch_pattern` | Get guidance or a live component definition by slug |
| `instantiate_pattern` | Create an instance of a supported live component |
| `update_instance` | Merge new fields into an instance’s state |
| `get_instance` | Read an instance’s current state |
| `list_installations` | List registered installations and their instances |
| `handoff` | Pass context from one live instance to another |

For example, search with `discover_patterns({ "query": "References" })`, then
call `fetch_pattern({ "slug": "nx-references" })`. The result includes the
`merge` disposition and the target `source-attribution`, which can also be
fetched. Both tools return `keep`, `move`, or `merge` for reviewed entries.

The 112 reviewed entries are available for lookup. Live instance tools use the
separate runtime component registry in [`lib/patterns.ts`](./lib/patterns.ts).
Instance state is stored in memory for the lifetime of the server process.

The Next.js app also exposes the same lookup through
`POST /api/patterns/discover` (`{ "query": "References" }`) and
`GET /api/patterns/nx-references`.

## Build and verify

```bash
npm test
node scripts/smoke-mcp-stdio.mjs
npm run build
```

Build the static V3 review preview with:

```bash
npm run build:reviewa:v3
```

The export is written to `.next-reviewa-v3/`. The
[published Reviewa catalog](https://01kxisn2.reviewa.work/v3/patterns.html)
is the frontend review surface. Run the MCP server from a checkout to test
discovery and fetch.
