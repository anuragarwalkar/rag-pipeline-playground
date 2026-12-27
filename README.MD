## Qdrant Cloud indexing

Copy [`.env.example`](./.env.example) to `.env` and set `QUDANT_CLUSTER_URL`
to your cluster URL and `QDRANT_API_KEY` to a database API key for that cluster.
The key must allow collection creation and point writes; a read-only key will
not work.

Run `node src/indexing.ts` from the repository root with Node.js 22.18+.
After indexing, run `node src/search.ts` to query the existing `items` collection
without writing to it.