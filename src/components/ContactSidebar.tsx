import { useState } from "react";
import {
  Search,
  LogOut,
  MessageCircle,
  Settings,
  Users,
  Bot,
} from "lucide-react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { SearchUsers } from "./SearchUsers";
import { createOrGetDMRoom } from "../api/roomApi";
import { toast } from "sonner";

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  isOnline: boolean;
  unreadCount?: number;
}

type ViewType = "direct" | "community" | "ai-bots" | "settings";

interface ContactSidebarProps {
  contacts: Contact[];
  selectedContactId: string | null;
  onSelectContact: (contactId: string) => void;
  onLogout: () => void;
  currentUserName: string;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onRoomsUpdate?: () => void;
}

export function ContactSidebar({
  contacts,
  selectedContactId,
  onSelectContact,
  onLogout,
  currentUserName,
  currentView,
  onViewChange,
  onRoomsUpdate,
}: ContactSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* User Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
              <span className="text-primary-foreground">
                {currentUserName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="text-foreground">{currentUserName}</h3>
              <p className="text-xs text-muted-foreground">Active now</p>
            </div>
          </div>
          <div className="flex gap-1">
            <SearchUsers
              onUserSelect={async (user) => {
                try {
                  const room = await createOrGetDMRoom(user._id);
                  // Reload rooms to include the new room
                  if (onRoomsUpdate) {
                    await onRoomsUpdate();
                  }
                  // Switch to direct messages view and select the new room
                  onViewChange("direct");
                  onSelectContact(room._id);
                } catch (error: any) {
                  console.error("Failed to create room:", error);
                  toast.error(error.message || "Failed to create chat");
                }
              }}
            />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onViewChange("settings")}
              className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-accent"
              title="Settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={onLogout}
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent placeholder:text-muted-foreground transition-all"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="px-4 py-3 border-b border-border bg-card/50">
        <div className="flex gap-2">
          <button
            onClick={() => onViewChange("direct")}
            className={`flex-1 px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              currentView === "direct"
                ? "bg-gradient-to-br from-primary to-purple-600 text-primary-foreground shadow-md"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            <span className="text-sm">Chats</span>
          </button>
          <button
            onClick={() => onViewChange("community")}
            className={`flex-1 px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              currentView === "community"
                ? "bg-gradient-to-br from-primary to-purple-600 text-primary-foreground shadow-md"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            <Users className="h-4 w-4" />
            <span className="text-sm">Community</span>
          </button>
          <button
            onClick={() => onViewChange("ai-bots")}
            className={`flex-1 px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              currentView === "ai-bots"
                ? "bg-gradient-to-br from-primary to-purple-600 text-primary-foreground shadow-md"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            <Bot className="h-4 w-4" />
            <span className="text-sm">AI Bots</span>
          </button>
        </div>
      </div>

      {/* Contacts List */}
      <div className="flex-1 overflow-y-auto">
        {currentView !== "direct" ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            {currentView === "community" ? (
              <>
                <Users className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="text-muted-foreground">
                  Browse community chat rooms
                </p>
              </>
            ) : (
              <>
                <Bot className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="text-muted-foreground">
                  Select an AI assistant to chat
                </p>
              </>
            )}
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <MessageCircle className="h-12 w-12 text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground">
              {searchQuery ? "No conversations found" : "No conversations yet"}
            </p>
          </div>
        ) : (
          <div className="py-2">
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => onSelectContact(contact.id)}
                className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-accent/50 transition-colors ${
                  selectedContactId === contact.id
                    ? "bg-accent border-l-4 border-primary"
                    : ""
                }`}
              >
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                    <span className="text-primary">{contact.avatar}</span>
                  </div>
                  {contact.isOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-card rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-foreground truncate">{contact.name}</h4>
                    <span className="text-xs text-muted-foreground shrink-0 ml-2">
                      {contact.timestamp}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate">
                      {contact.lastMessage}
                    </p>
                    {contact.unreadCount && contact.unreadCount > 0 && (
                      <span className="shrink-0 ml-2 min-w-[20px] h-5 px-1.5 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center">
                        {contact.unreadCount > 9 ? "9+" : contact.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
