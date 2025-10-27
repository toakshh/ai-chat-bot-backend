// import { Pinecone } from '@pinecone-database/pinecone';


// try{
//   const pc = new Pinecone();
//   pc.init({
//     apiKey: process.env.PINECONE_API_KEY,
//     environment: process.env.PINECONE_ENVIRONMENT,
//   });
  
//   pc.indexName = process.env.PINECONE_INDEX_NAME;
//   console.log("Pinecone connected successfully");
// }catch(err){
//   console.error("Pinecone connection failed ",err);
// }

// export default pc;
// src/config/pinecone.js
import { Pinecone } from "@pinecone-database/pinecone";

let pineconeClient;
let pineconeIndex;

/**
 * Initialize Pinecone once
 */
export const initPinecone = async () => {
  try {
    pineconeClient = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY,
    });

    pineconeIndex = pineconeClient.Index(process.env.PINECONE_INDEX_NAME);
    console.log(`✅ Pinecone connected: ${process.env.PINECONE_INDEX_NAME}`);

    return pineconeIndex;
  } catch (err) {
    console.error("❌ Pinecone initialization failed:", err);
    throw err;
  }
};

/**
 * Get index safely (after init)
 */
export const getPineconeIndex = () => {
  if (!pineconeIndex) {
    throw new Error("Pinecone index not initialized. Call initPinecone() first.");
  }
  return pineconeIndex;
};
