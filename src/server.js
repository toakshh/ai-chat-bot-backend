import { configDotenv } from "dotenv";
configDotenv();

import app from "./index.js";
import { connectDB } from "./config/db.js";
import "./config/redis.js";
import { initPinecone } from "./config/pinecone.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("Starting AI Chatbot backend...");

    // ---- Initialize core services ----
    await connectDB();
    await initPinecone();

    // ---- Start the server only after services are ready ----
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
