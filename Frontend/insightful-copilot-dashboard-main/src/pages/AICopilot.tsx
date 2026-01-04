import { useState } from "react";
import {
  Send,
  Sparkles,
  FileText,
  AlertTriangle,
  TrendingUp,
  MessageSquare,
  Plus,
  Folder,
  Clock,
} from "lucide-react";
import API_BASE from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const suggestedPrompts = [
  {
    icon: AlertTriangle,
    title: "Analyze recent high-risk alerts",
    description: "Get insights on flagged transactions",
  },
  {
    icon: FileText,
    title: "Generate compliance report",
    description: "Create monthly compliance summary",
  },
  {
    icon: TrendingUp,
    title: "Risk trend analysis",
    description: "Identify patterns in risk data",
  },
];

const recentConversations = [
  { id: 1, title: "Wire transfer investigation", time: "2 hours ago" },
  { id: 2, title: "SAR filing assistance", time: "1 day ago" },
  { id: 3, title: "KYC documentation review", time: "2 days ago" },
  { id: 4, title: "Regulatory update summary", time: "3 days ago" },
];

const collections = [
  { name: "Risk Analysis", count: 12 },
  { name: "Compliance Reports", count: 8 },
  { name: "Investigations", count: 15 },
];

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AICopilot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: `I've analyzed your request regarding "${input}". Based on our compliance data, here's what I found:\n\n1. Risk Assessment: Current risk levels are within acceptable thresholds.\n2. Recommendation: Continue monitoring with standard protocols.\n3. Next Steps: I can generate a detailed report or investigate specific transactions.\n\nWould you like me to elaborate on any of these points?`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handlePromptClick = (title: string) => {
    setInput(title);
    // auto-send to backend copilot endpoint
    callCopilot(title);
  };

  // Helper: generic fetch wrapper
  const apiFetch = async (path: string, method = "GET", body?: any) => {
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json().catch(() => null);
      return { ok: res.ok, status: res.status, data };
    } catch (err) {
      return { ok: false, status: 0, data: { detail: String(err) } };
    }
  };

  const appendAssistant = (content: string) => {
    const aiMessage: Message = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      role: "assistant",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, aiMessage]);
  };

  const callCopilot = async (question: string) => {
    setIsTyping(true);
    const payload = { question, features: {} };
    const res = await apiFetch("/ask", "POST", payload);
    if (res.ok && res.data && res.data.answer) {
      appendAssistant(res.data.answer);
    } else {
      appendAssistant(
        `Error calling copilot: ${res.data?.detail ?? JSON.stringify(res.data)}`
      );
    }
    setIsTyping(false);
  };

  const callDashboardSummary = async () => {
    setIsTyping(true);
    const res = await apiFetch("/dashboard/summary");
    if (res.ok && res.data) appendAssistant(JSON.stringify(res.data, null, 2));
    else appendAssistant(`Error: ${res.data?.detail ?? res.status}`);
    setIsTyping(false);
  };

  const callTransactions = async () => {
    setIsTyping(true);
    const res = await apiFetch("/transactions/");
    if (res.ok && res.data) appendAssistant(JSON.stringify(res.data, null, 2));
    else appendAssistant(`Error: ${res.data?.detail ?? res.status}`);
    setIsTyping(false);
  };

  const callRiskAnalysis = async () => {
    setIsTyping(true);
    const res = await apiFetch("/ml/risk-prediction", "POST", {});
    if (res.ok && res.data)
      appendAssistant(JSON.stringify(res.data, null, 2));
    else appendAssistant(`Error: ${res.data?.detail ?? res.status}`);
    setIsTyping(false);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6 animate-fade-in">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0 space-y-6">
        <Button
          className="w-full"
          size="lg"
          onClick={() => {
            setMessages([]);
            setInput("");
          }}
        >
          <Plus className="mr-2 h-5 w-5" />
          New Chat
        </Button>

        {/* Recent Conversations */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Recent
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {recentConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => callCopilot(conv.title)}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors"
              >
                <p className="text-sm font-medium truncate">{conv.title}</p>
                <p className="text-xs text-muted-foreground">{conv.time}</p>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Collections */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Folder className="h-4 w-4" />
              Collections
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {collections.map((coll) => (
              <button
                key={coll.name}
                onClick={() => {
                  if (coll.name === "Risk Analysis") callRiskAnalysis();
                  else if (coll.name === "Compliance Reports") callDashboardSummary();
                  else if (coll.name === "Investigations") callTransactions();
                  else setInput(coll.name);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-muted transition-colors"
              >
                <span className="text-sm">{coll.name}</span>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                  {coll.count}
                </span>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <Card className="flex-1 flex flex-col">
          <ScrollArea className="flex-1 p-6">
            {messages.length === 0 ? (
              /* Empty State */
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                  <Sparkles className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Hi, there 👋</h2>
                <p className="text-xl text-muted-foreground mb-8">
                  How can I help you today?
                </p>

                {/* Suggested Prompts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
                  {suggestedPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handlePromptClick(prompt.title)}
                      className="p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all text-left group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                        <prompt.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
                      </div>
                      <p className="font-medium mb-1">{prompt.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {prompt.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Messages */
              <div className="space-y-6 max-w-3xl mx-auto">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                        <Sparkles className="h-5 w-5 text-primary-foreground" />
                      </div>
                    )}
                    <div
                      className={`max-w-xl rounded-2xl px-4 py-3 ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                      <Sparkles className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="bg-muted rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.1s]" />
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-border">
            <div className="max-w-3xl mx-auto relative">
              <Input
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="pr-12 h-12 text-base"
              />
              <Button
                size="icon"
                className="absolute right-1 top-1 h-10 w-10"
                onClick={handleSend}
                disabled={!input.trim()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-3">
              AI Copilot may provide inaccurate information. Please verify important compliance decisions.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
