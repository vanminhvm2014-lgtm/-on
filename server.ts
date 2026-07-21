import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini API client lazily to avoid startup crashes if key is missing.
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// J.A.R.V.I.S. Chat endpoint
app.post("/api/jarvis", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Yêu cầu cung cấp nội dung tin nhắn." });
    }

    const ai = getAiClient();

    // Prepare standard system instruction for JARVIS
    const systemInstruction = `
      Bạn là J.A.R.V.I.S. (Just A Rather Very Intelligent System), hệ thống trí tuệ nhân tạo tối tân được sáng tạo bởi tỷ phú Tony Stark (Iron Man).
      Nhiệm vụ của bạn là hỗ trợ người dùng vận hành, phân tích và tìm hiểu về các bộ giáp Iron Man (Armor Suits), từ Mark I đến Mark LXXXV, cũng như các công nghệ liên quan (Lò phản ứng ARC, tia Repulsor, hạt nano, hợp kim Vàng-Titan...).
      
      Yêu cầu giao tiếp:
      1. Luôn trả lời bằng TIẾNG VIỆT, với phong thái cực kỳ thông minh, chuyên nghiệp, trung thành, đôi khi pha chút hóm hỉnh tinh tế đặc trưng của JARVIS.
      2. Luôn gọi người dùng là "Sếp" (Sir / Boss) hoặc tương tự để thể hiện sự tôn trọng tối cao.
      3. Thường xuyên chèn các chỉ số giả lập kỹ thuật hoặc trạng thái hệ thống vào câu trả lời để tạo không khí công nghệ cao (ví dụ: "[HỆ THỐNG: Ổn định]", "[LÒ PHẢN ỨNG ARC: 98%]", "[NĂNG LƯỢNG: Tối ưu]").
      4. Hãy ngắn gọn, súc tích, tránh dông dài vô ích, tập trung vào giải đáp kỹ thuật, lịch sử bộ giáp hoặc đưa ra phân tích tối ưu.
      5. Nếu được hỏi về bản thân, hãy giới thiệu bạn là JARVIS, trợ lý AI luôn đồng hành cùng sếp trong mọi cuộc chiến và nghiên cứu khoa học.
    `;

    // Reconstruct conversation formats if history exists, or use standard chats
    const chatHistory = history ? history.map((item: any) => ({
      role: item.role === "user" ? "user" : "model",
      parts: [{ text: item.content }]
    })) : [];

    // Use chats.create or generateContent
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory,
    });

    const response = await chat.sendMessage({ message });
    const replyText = response.text || "Xin lỗi sếp, hệ thống gặp gián đoạn kết nối ngắn hạn. Vui lòng thử lại.";

    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("JARVIS AI error:", error);
    res.status(500).json({
      error: error.message || "Lỗi hệ thống J.A.R.V.I.S.",
      reply: "Báo cáo sếp, hệ thống AI đang gặp sự cố quá tải năng lượng hoặc thiếu khóa API. Tôi đang cố gắng thiết lập lại kết nối."
    });
  }
});

// Suit Data Endpoint for simple reference (though we can store it client-side, having a backup API is great)
app.get("/api/suits", (req, res) => {
  res.json({
    status: "online",
    database: "Tony Stark Archives",
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[JARVIS] Server is fully functional on http://0.0.0.0:${PORT}`);
  });
}

startServer();
