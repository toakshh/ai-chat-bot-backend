import { pipeline } from "@xenova/transformers";

let embedder = null;

export const getEmbeddings = async (text) => {
  if (!embedder)
    embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");

  const result = await embedder(text, { pooling: "mean", normalize: true });
  return Array.from(result.data);
};
