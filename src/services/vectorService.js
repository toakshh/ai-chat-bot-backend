

import { getPineconeIndex } from "../config/pinecone.js";
import { getEmbeddings } from "./embeddingService.js";

export const storeProductDocs = async (product, docs) => {
  const index = await getPineconeIndex();
  const vectors = [];

  for (const doc of docs) {
    const embedding = await getEmbeddings(doc.content);
    vectors.push({
      id: doc._id.toString(),
      values: embedding,
      metadata: { product, text: doc.content },
    });
  }

  await index.upsert(vectors);
  console.log(`✅ ${vectors.length} docs indexed for ${product}`);
};

export const queryProductDocs = async (query) => {
  const index = await getPineconeIndex();
  const queryEmbedding = await getEmbeddings(query);

  const result = await index.query({
    vector: queryEmbedding,
    topK: 3,
    includeMetadata: true,
  });

  return result.matches.map((m) => m.metadata.text).join("\n");
};
