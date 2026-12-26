import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
    url: process.env.QUDANT_CLUSTER_URL,
    apiKey: "<your-api-key>",
});


await client.createCollection("items", {
    vectors: { size: 384, distance: "Cosine" },
});