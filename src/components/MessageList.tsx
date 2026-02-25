import { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
}

interface MessageListProps {
  messages: Message[];
  showSender?: boolean;
}

export function MessageList({ messages, showSender = false }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💬</span>
          </div>
          <p className="text-muted-foreground">No messages yet</p>
          <p className="text-sm text-muted-foreground/70 mt-1">Send a message to start the conversation</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1 bg-gradient-to-b from-background to-muted/20">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} showSender={showSender} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}