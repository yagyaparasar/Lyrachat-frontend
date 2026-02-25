import { Menu, Phone, Video, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';

interface ChatHeaderProps {
  title: string;
  isOnline?: boolean;
  avatar: string;
  onToggleSidebar?: () => void;
}

export function ChatHeader({ title, isOnline = false, avatar, onToggleSidebar }: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-3 p-4 border-b border-border bg-card">
      {onToggleSidebar && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="lg:hidden h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground hover:bg-accent"
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}
      
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
            <span className="text-primary">
              {avatar}
            </span>
          </div>
          {isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-foreground truncate">{title}</h2>
          <p className="text-xs text-muted-foreground">
            {isOnline ? "Active now" : "Last seen recently"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-accent"
          title="Voice call"
        >
          <Phone className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-accent"
          title="Video call"
        >
          <Video className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-accent"
          title="More options"
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}