import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Terminal, Cpu, Bot, CornerDownLeft, Sparkles, MessageSquare } from "lucide-react";

interface JarvisTerminalProps {
  currentSuitMark: string;
  onSuitCommand: (command: string) => void;
}

export const JarvisTerminal: React.FC<JarvisTerminalProps> = ({
  currentSuitMark,
  onSuitCommand,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "jarvis",
      text: "Xin chào sếp. Tôi là J.A.R.V.I.S, trí tuệ nhân tạo riêng của sếp. Hệ thống phân tích giáp và lò phản ứng ARC đã được đồng bộ trực tuyến. Sếp cần tôi hỗ trợ việc gì hôm nay?",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Map existing messages to history for server context
      const chatHistory = messages
        .filter((msg) => msg.id !== "init-1") // Skip initialization greeting
        .map((msg) => ({
          role: msg.sender === "user" ? "user" : "model",
          content: msg.text,
        }));

      // Call Express server-side JARVIS proxy
      const response = await fetch("/api/jarvis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
        }),
      });

      const data = await response.json();

      if (response.ok && data.reply) {
        const jarvisMsg: ChatMessage = {
          id: `jarvis-${Date.now()}`,
          sender: "jarvis",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString(),
        };
        setMessages((prev) => [...prev, jarvisMsg]);
      } else {
        throw new Error(data.error || "Không nhận được phản hồi.");
      }
    } catch (error: any) {
      console.error("Jarvis fetch error:", error);
      const errorMsg: ChatMessage = {
        id: `jarvis-err-${Date.now()}`,
        sender: "jarvis",
        text: `Báo cáo sếp, hệ thống lõi truyền tải thông tin của tôi tạm thời bị nghẽn mạch kết nối API. Sếp vui lòng kiểm tra xem đã thiết lập 'GEMINI_API_KEY' trong mục Settings > Secrets chưa ạ. [HỆ THỐNG: MẤT KẾT NỐI]`,
        timestamp: new Date().toLocaleTimeString(),
        status: "error",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleSuggestion = (prompt: string) => {
    // Check if suggestion has a specific command callback
    if (prompt.includes("khởi động giáp") || prompt.includes("kích hoạt") || prompt.includes("vũ khí")) {
      onSuitCommand(prompt);
    }
    handleSend(prompt);
  };

  // Prebaked immersive questions
  const SUGGESTIONS = [
    {
      label: "🤖 Thông tin giáp này",
      prompt: `Hãy giới thiệu chi tiết về lịch sử và thông số đặc trưng của bộ giáp Iron Man ${currentSuitMark}.`,
    },
    {
      label: "⚡ Lò phản ứng ARC là gì?",
      prompt: "Lò phản ứng ARC hoạt động dựa trên cơ chế vật lý nào và sếp chế tạo nó ra sao?",
    },
    {
      label: "🛡️ Kích hoạt Chế độ Bay",
      prompt: "Yêu cầu J.A.R.V.I.S khởi động động cơ phản lực, sẵn sàng cho chế độ bay lượn.",
    },
    {
      label: "⚔️ Kiểm tra Vũ khí",
      prompt: "Yêu cầu J.A.R.V.I.S triển khai toàn bộ hệ thống vũ khí repulsor, quét dọn bãi thử nghiệm.",
    }
  ];

  return (
    <div className="bg-slate-950 border border-cyan-500/30 rounded-xl flex flex-col h-full shadow-lg shadow-cyan-950/20 overflow-hidden" id="jarvis-terminal-panel">
      {/* Header with high-tech metrics */}
      <div className="bg-slate-900/90 border-b border-cyan-500/20 px-4 py-3 flex justify-between items-center shrink-0">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <span className="text-xs font-bold tracking-wider text-cyan-200 block font-mono">
              HỆ THỐNG TRÍ TUỆ NHÂN TẠO J.A.R.V.I.S
            </span>
            <span className="text-[9px] text-cyan-500/80 block font-mono">
              STARK_CORE_INTERFACE // VER 8.42_STABLE
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/20">
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase">
            AI ACTIVE
          </span>
        </div>
      </div>

      {/* Messages Output Area */}
      <div className="flex-grow p-4 overflow-y-auto space-y-4 min-h-[220px] max-h-[400px] md:max-h-none bg-slate-950/80 scrollbar-thin scrollbar-thumb-cyan-950">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
          >
            <div
              className={`max-w-[85%] rounded-lg p-3 font-mono text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-cyan-500/10 border border-cyan-400/40 text-cyan-100 shadow-md shadow-cyan-950/20"
                  : msg.status === "error"
                  ? "bg-red-950/30 border border-red-500/30 text-red-300"
                  : "bg-slate-900/60 border border-cyan-500/10 text-cyan-300 shadow-md shadow-cyan-950/10"
              }`}
            >
              <div className="flex items-center justify-between border-b border-cyan-500/10 pb-1 mb-1.5 text-[9px] text-cyan-500 font-semibold">
                <span className="flex items-center gap-1">
                  {msg.sender === "user" ? "STARK (SẾP)" : "J.A.R.V.I.S"}
                </span>
                <span>{msg.timestamp}</span>
              </div>
              <p className="whitespace-pre-line">{msg.text}</p>
            </div>
          </div>
        ))}

        {/* Typing Loading Indicator */}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-slate-900/60 border border-cyan-500/10 rounded-lg p-3 text-cyan-300 font-mono text-xs max-w-[85%] flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              <span className="text-[10px] text-cyan-500 ml-1">JARVIS đang tính toán quỹ đạo...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Quick Chips */}
      <div className="p-3 bg-slate-950/95 border-t border-cyan-500/10 flex flex-wrap gap-2 shrink-0">
        <span className="text-[10px] text-cyan-500/80 font-mono flex items-center gap-1 w-full mb-1">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> ĐỀ XUẤT LỆNH J.A.R.V.I.S:
        </span>
        {SUGGESTIONS.map((sug, i) => (
          <button
            key={i}
            disabled={isLoading}
            onClick={() => handleSuggestion(sug.prompt)}
            className="text-[10px] font-mono bg-cyan-950/40 hover:bg-cyan-900/70 border border-cyan-500/20 hover:border-cyan-400/40 text-cyan-300 px-2.5 py-1 rounded-full cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sug.label}
          </button>
        ))}
      </div>

      {/* Terminal Text Input Box */}
      <form
        onSubmit={handleSubmit}
        className="p-3 bg-slate-900 border-t border-cyan-500/20 flex gap-2 items-center shrink-0"
      >
        <div className="relative flex-grow flex items-center bg-slate-950 rounded-lg border border-cyan-500/30 focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400 transition-all">
          <div className="pl-3 pr-1 text-cyan-500">
            <Terminal className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Gửi tin nhắn hoặc ra lệnh cho JARVIS..."
            className="w-full bg-transparent border-0 ring-0 focus:outline-none focus:ring-0 text-cyan-100 font-mono text-xs py-2 px-1 placeholder-cyan-700/70"
          />
          <div className="hidden sm:flex items-center space-x-1 pr-3 text-[9px] font-mono text-cyan-700 pointer-events-none select-none">
            <span>Enter</span>
            <CornerDownLeft className="w-3 h-3" />
          </div>
        </div>
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-cyan-950 hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 border border-cyan-500/50 p-2.5 rounded-lg cursor-pointer transition-all flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-cyan-950 disabled:hover:text-cyan-400"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
