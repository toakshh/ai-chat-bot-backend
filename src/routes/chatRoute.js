import express from "express";
import { handleUserQuery } from "../services/chatService.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  const { userId, query, product } = req.body;
  try {
    const chat = await handleUserQuery(userId, query, product);
    res.json({ success: true, response: chat.response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

export default router;
