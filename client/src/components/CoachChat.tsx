/**
 * CoachChat: AI Coach "Anh MANZ" floating chat interface
 * - Floating bubble with contextual tip
 * - Full chat drawer with conversation history
 * - Context-aware (knows current page, user progress)
 */
import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle, X, Send, Sparkles, ChevronDown,
  Dumbbell, Brain, BookOpen, Flame, User,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { loadAssessment } from "@/pages/Assessment";
import { Streamdown } from "streamdown";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

const QUICK_PROMPTS = [
  { label: "Hôm nay tập gì?", icon: <Dumbbell className="w-3.5 h-3.5" /> },
  { label: "Cách thiền hiệu quả", icon: <Brain className="w-3.5 h-3.5" /> },
  { label: "Mẹo giữ động lực", icon: <Flame className="w-3.5 h-3.5" /> },
  { label: "Giải thích Kegel", icon: <BookOpen className="w-3.5 h-3.5" /> },
];

function getPageName(path: string): string {
  if (path === "/") return "home";
  if (path.startsWith("/training")) return "training";
  if (path.startsWith("/meditation")) return "meditation";
  if (path.startsWith("/journal")) return "journal";
  if (path.startsWith("/challenges")) return "challenges";
  if (path.startsWith("/stretch")) return "stretch";
  if (path.startsWith("/programs")) return "programs";
  if (path.startsWith("/calendar")) return "calendar";
  if (path.startsWith("/routines")) return "routines";
  if (path.startsWith("/academy") || path.startsWith("/learn")) return "academy";
  return "home";
}

export default function CoachChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuth();

  const pageName = getPageName(location);

  // Get contextual tip
  const { data: tipData } = trpc.coach.tip.useQuery(
    { page: pageName },
    { enabled: isAuthenticated, refetchInterval: 60000 }
  );

  // Chat mutation
  const chatMutation = trpc.coach.chat.useMutation();

  // Show tip bubble after 5 seconds on page
  useEffect(() => {
    if (!isAuthenticated || isOpen) return;
    const timer = setTimeout(() => setShowTip(true), 5000);
    return () => clearTimeout(timer);
  }, [location, isAuthenticated, isOpen]);

  // Hide tip when chat opens
  useEffect(() => {
    if (isOpen) setShowTip(false);
  }, [isOpen]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: "user", content: text.trim(), timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const assessment = loadAssessment();
    const history = messages.slice(-10).map(m => ({ role: m.role, content: m.content }));

    try {
      const result = await chatMutation.mutateAsync({
        message: text.trim(),
        context: {
          currentPage: pageName,
          assessmentData: assessment ? JSON.stringify({
            age: assessment.ageRange,
            experience: assessment.experienceLevel,
            goals: assessment.primaryGoal,
          }) : undefined,
        },
        history,
      });

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: result.reply,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Anh đang bận chút, em thử lại sau nhé! 🙏",
        timestamp: Date.now(),
      }]);
    } finally {
      setIsTyping(false);
    }
  }, [isTyping, messages, pageName, chatMutation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!isAuthenticated) return null;

  return (
    <>
      {/* Contextual tip bubble */}
      <AnimatePresence>
        {showTip && tipData?.tip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="fixed bottom-[136px] right-3 z-50 max-w-[220px]"
          >
            <div
              className="rounded-2xl rounded-br-sm p-3 text-xs leading-relaxed"
              style={{
                background: "rgba(10, 14, 20, 0.95)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(0, 212, 170, 0.15)",
                color: "rgba(255,255,255,0.85)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-3 h-3" style={{ color: "oklch(0.72 0.15 195)" }} />
                <span className="text-[10px] font-semibold" style={{ color: "oklch(0.72 0.15 195)" }}>
                  Anh MANZ
                </span>
              </div>
              {tipData.tip}
              <button
                onClick={() => setShowTip(false)}
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                <X className="w-3 h-3 text-white/50" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating chat button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-[88px] right-3 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
        style={{
          background: isOpen
            ? "rgba(255,60,60,0.2)"
            : "linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.55 0.15 195))",
          border: `1px solid ${isOpen ? "rgba(255,60,60,0.3)" : "oklch(0.72 0.15 195 / 0.4)"}`,
          boxShadow: isOpen ? "none" : "0 4px 20px oklch(0.72 0.15 195 / 0.3)",
        }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-red-400" />
        ) : (
          <MessageCircle className="w-5 h-5 text-white" />
        )}
      </motion.button>

      {/* Chat drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-[148px] right-3 left-3 z-50 max-w-[400px] ml-auto"
            style={{ maxHeight: "calc(100vh - 200px)" }}
          >
            <div
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: "rgba(8, 12, 18, 0.98)",
                backdropFilter: "blur(30px)",
                border: "1px solid rgba(0, 212, 170, 0.12)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                height: "min(480px, calc(100vh - 200px))",
              }}
            >
              {/* Header */}
              <div
                className="px-4 py-3 flex items-center gap-3 flex-shrink-0"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.2), oklch(0.55 0.15 195 / 0.2))",
                    border: "1px solid oklch(0.72 0.15 195 / 0.3)",
                  }}
                >
                  <Sparkles className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground font-display">Anh MANZ</h3>
                  <p className="text-[10px] text-muted-foreground">Coach phát triển bản thân</p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[10px] text-green-400">Online</span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ minHeight: 0 }}>
                {messages.length === 0 && (
                  <div className="text-center py-6">
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.1), oklch(0.55 0.15 195 / 0.1))",
                        border: "1px solid oklch(0.72 0.15 195 / 0.15)",
                      }}
                    >
                      <Sparkles className="w-7 h-7" style={{ color: "oklch(0.72 0.15 195)" }} />
                    </div>
                    <p className="text-sm font-semibold text-foreground font-display mb-1">
                      Chào {user?.name?.split(" ").pop() || "em"}! 👋
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      Anh là MANZ — coach phát triển bản thân của em.
                      <br />Hỏi anh bất cứ điều gì về sức khỏe, tập luyện, hay thói quen!
                    </p>

                    {/* Quick prompts */}
                    <div className="grid grid-cols-2 gap-2">
                      {QUICK_PROMPTS.map((prompt, i) => (
                        <button
                          key={i}
                          onClick={() => sendMessage(prompt.label)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] text-left transition-all"
                          style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          <span style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>{prompt.icon}</span>
                          {prompt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        msg.role === "user"
                          ? "rounded-br-sm"
                          : "rounded-bl-sm"
                      }`}
                      style={{
                        background: msg.role === "user"
                          ? "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.25), oklch(0.55 0.15 195 / 0.2))"
                          : "rgba(255,255,255,0.05)",
                        border: `1px solid ${msg.role === "user" ? "oklch(0.72 0.15 195 / 0.2)" : "rgba(255,255,255,0.06)"}`,
                        color: "rgba(255,255,255,0.9)",
                      }}
                    >
                      {msg.role === "assistant" ? (
                        <Streamdown>{msg.content}</Streamdown>
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div
                      className="rounded-2xl rounded-bl-sm px-4 py-3"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-teal-400/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-2 h-2 rounded-full bg-teal-400/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-2 h-2 rounded-full bg-teal-400/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="px-3 py-2.5 flex items-center gap-2 flex-shrink-0"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Hỏi Anh MANZ..."
                  disabled={isTyping}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/40 outline-none px-3 py-2 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-30"
                  style={{
                    background: input.trim()
                      ? "linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.55 0.15 195))"
                      : "rgba(255,255,255,0.05)",
                  }}
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
