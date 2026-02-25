import { useState } from "react";
import { Bot, Sparkles, Brain, Zap, Code, Lightbulb } from "lucide-react";
import { ChatHeader } from "./ChatHeader";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
  isLoading?: boolean;
}

interface AIBot {
  id: string;
  name: string;
  description: string;
  icon: string;
  specialty: string;
  responseStyle: string;
}

interface AIBotsViewProps {
  onToggleSidebar: () => void;
}

const aiBots: AIBot[] = [
  {
    id: "assistant",
    name: "AI Assistant",
    description: "Your helpful AI companion for general questions and tasks",
    icon: "🤖",
    specialty: "General Help",
    responseStyle: "friendly",
  },
  {
    id: "code-helper",
    name: "Code Helper",
    description: "Expert programming assistant for coding questions",
    icon: "💻",
    specialty: "Programming",
    responseStyle: "technical",
  },
  {
    id: "creative",
    name: "Creative Muse",
    description: "Brainstorm ideas and spark your creativity",
    icon: "🎨",
    specialty: "Creative Writing",
    responseStyle: "imaginative",
  },
  {
    id: "tutor",
    name: "Learning Tutor",
    description: "Patient teacher for any subject you want to learn",
    icon: "📚",
    specialty: "Education",
    responseStyle: "educational",
  },
  {
    id: "wellness",
    name: "Wellness Guide",
    description: "Mindfulness and wellness companion",
    icon: "🧘",
    specialty: "Mental Health",
    responseStyle: "supportive",
  },
  {
    id: "business",
    name: "Business Advisor",
    description: "Strategic advice for business and career",
    icon: "💼",
    specialty: "Business",
    responseStyle: "professional",
  },
];

const mockBotMessages: Record<string, Message[]> = {
  assistant: [
    {
      id: "1",
      text: "Hello! I'm your AI Assistant. How can I help you today? Feel free to ask me anything!",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: false,
    },
  ],
  "code-helper": [
    {
      id: "1",
      text: "Hi! I'm Code Helper, your programming companion. Ask me about any programming language, debugging help, or best practices!",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: false,
    },
  ],
  creative: [
    {
      id: "1",
      text: "Greetings, creative soul! 🎨 I'm here to help you brainstorm ideas, write stories, or explore new creative directions. What shall we create today?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: false,
    },
  ],
  tutor: [
    {
      id: "1",
      text: "Welcome! I'm your Learning Tutor. Whether you want to learn something new or need help understanding a concept, I'm here to guide you step by step.",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: false,
    },
  ],
  wellness: [
    {
      id: "1",
      text: "Hello, friend. 🧘 I'm here to support your wellness journey. Let's talk about mindfulness, stress management, or anything on your mind.",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: false,
    },
  ],
  business: [
    {
      id: "1",
      text: "Good to meet you! I'm your Business Advisor. I can help with strategy, career advice, marketing ideas, or business planning. What would you like to discuss?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: false,
    },
  ],
};

export function AIBotsView({ onToggleSidebar }: AIBotsViewProps) {
  const [selectedBotId, setSelectedBotId] = useState<string | null>(null);
  const [messages, setMessages] =
    useState<Record<string, Message[]>>(mockBotMessages);
  const [isBotReplying, setIsBotReplying] = useState(false);

  const selectedBot = aiBots.find((bot) => bot.id === selectedBotId);
  const currentMessages = selectedBotId ? messages[selectedBotId] || [] : [];

  const handleSendMessage = async (text: string) => {
    if (!selectedBotId || isBotReplying) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: true,
    };

    setMessages((prev) => ({
      ...prev,
      [selectedBotId]: [...(prev[selectedBotId] || []), newMessage],
    }));
    setIsBotReplying(true);

    try {
      // Use Vite environment variable VITE_API_URL if provided, fallback to relative path
      const baseApi = import.meta.env.VITE_API_URL || "";
      const apiBase = baseApi ? baseApi.replace(/\/$/, "") : "";
      const endpoint = apiBase ? `${apiBase}/api/ai/prompt` : "/api/ai/prompt";

      const apiResponse = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: text }),
      });

      if (!apiResponse.ok) {
        throw new Error(`API request failed with status ${apiResponse.status}`);
      }

      const data = await apiResponse.json();
      const aiText = data.response || "Sorry, I couldn't process that.";

      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwn: false,
      };

      setMessages((prev) => ({
        ...prev,
        [selectedBotId]: [...(prev[selectedBotId] || []), responseMessage],
      }));
    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, something went wrong. Please try again.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwn: false,
      };
      setMessages((prev) => ({
        ...prev,
        [selectedBotId]: [...(prev[selectedBotId] || []), errorMessage],
      }));
    } finally {
      setIsBotReplying(false);
    }
  };

  if (selectedBot) {
    return (
      <div className="h-full flex flex-col">
        <ChatHeader
          title={selectedBot.name}
          isOnline={true}
          avatar={selectedBot.icon}
          onToggleSidebar={onToggleSidebar}
        />
        <div className="px-4 py-2 bg-gradient-to-r from-primary/10 to-purple-500/10 border-b border-border">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            {selectedBot.specialty} • {selectedBot.description}
          </p>
        </div>
        <MessageList messages={currentMessages} />
        <MessageInput
          onSendMessage={handleSendMessage}
          disabled={isBotReplying}
        />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/20 overflow-y-auto">
      <div className="p-6">
        <div className="mb-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Bot className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-foreground mb-2">AI Assistants</h1>
          <p className="text-muted-foreground">
            Choose an AI bot specialized for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {aiBots.map((bot) => (
            <button
              key={bot.id}
              onClick={() => setSelectedBotId(bot.id)}
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {bot.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-foreground mb-1">{bot.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                        {bot.specialty}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {bot.description}
                </p>
                <div className="flex items-center gap-2 text-primary">
                  <Zap className="h-4 w-4" />
                  <span className="text-sm">Start chatting →</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="p-4 bg-card border border-border rounded-lg">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <h4 className="text-foreground mb-2">Smart & Adaptive</h4>
            <p className="text-sm text-muted-foreground">
              AI learns from conversations to provide better responses
            </p>
          </div>
          <div className="p-4 bg-card border border-border rounded-lg">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
              <Code className="h-5 w-5 text-primary" />
            </div>
            <h4 className="text-foreground mb-2">Specialized Knowledge</h4>
            <p className="text-sm text-muted-foreground">
              Each bot is trained for specific tasks and domains
            </p>
          </div>
          <div className="p-4 bg-card border border-border rounded-lg">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <h4 className="text-foreground mb-2">24/7 Available</h4>
            <p className="text-sm text-muted-foreground">
              Get instant help anytime you need it
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
