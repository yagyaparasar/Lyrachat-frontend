interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
  sender?: string;
}

interface MessageBubbleProps {
  message: Message;
  showSender?: boolean;
}

export function MessageBubble({ message, showSender = false }: MessageBubbleProps) {
  const { text, timestamp, isOwn, sender } = message;

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-3 animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className="flex flex-col max-w-[75%] sm:max-w-[60%]">
        {showSender && sender && !isOwn && (
          <span className="text-xs text-primary mb-1 px-1">
            {sender}
          </span>
        )}
        <div
          className={`px-4 py-2.5 rounded-2xl shadow-sm transition-all hover:shadow-md ${
            isOwn
              ? 'bg-gradient-to-br from-primary to-purple-600 text-primary-foreground rounded-br-md'
              : 'bg-muted text-foreground rounded-bl-md'
          }`}
        >
          <p className="text-sm leading-relaxed break-words">{text}</p>
        </div>
        <span
          className={`text-xs text-muted-foreground mt-1 px-1 ${
            isOwn ? 'text-right' : 'text-left'
          }`}
        >
          {timestamp}
        </span>
      </div>
    </div>
  );
}