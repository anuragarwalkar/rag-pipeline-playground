import { QdrantClient } from "@qdrant/js-client-rest";
import 'dotenv/config'

const apiKey = process.env.QDRANT_API_KEY?.trim();
if (!apiKey) {
    throw new Error("QDRANT_API_KEY is missing. Set it in .env to a database API key for your Qdrant cluster.");
}

export const client = new QdrantClient({
    url: process.env.QUDANT_CLUSTER_URL,
    apiKey,
    checkCompatibility: false,
});
