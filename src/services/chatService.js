import { callGropAPI } from "../config/groq.js";
import { queryProductDocs } from "./vectorService.js";
import { Chat } from "../models/Chat.js";

export const handleUserQuery = async (userId, query, product) => {
  const context = await queryProductDocs(query);
  const prompt = `Context: ${context}\nUser question: ${query}\nAnswer:`;

  const groqResponse = await callGropAPI(prompt);
  console.log('Groq Response:', groqResponse); // Debug log
  const response = groqResponse?.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

  const chat = await Chat.create({
    chatId: `chat_${Date.now()}_${userId}`,
    user: userId,
    product,
    messages: [
      { role: "user", content: query },
      { role: "assistant", content: response }
    ]
  });
  return { response, chat };
};

export const getChatHistory = async (userId) => {
  const chatHistory = await Chat.find({ user: userId }).sort({ createdAt: -1 });
  return chatHistory;
};