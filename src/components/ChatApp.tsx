import { useEffect, useState } from "react";
import { ChatHeader } from "./ChatHeader";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { ContactSidebar, type Contact } from "./ContactSidebar";
import { CommunityView } from "./CommunityView";
import { AIBotsView } from "./AIBotsView";
import { SettingsPage } from "./SettingsPage";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import {
  sendMessage,
  onNewMessage,
  joinRooms,
  getSocket,
} from "../socket/client";
import { fetchUserRooms, type Room } from "../api/roomApi";
import { fetchRoomMessages } from "../api/messageApi";

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
}

type ViewType = "direct" | "community" | "ai-bots" | "settings";

interface ChatAppProps {
  currentUserName: string;
  currentUserId: string;
  onLogout: () => void;
}

export function ChatApp({
  currentUserName,
  currentUserId,
  onLogout,
}: ChatAppProps) {
  const [currentView, setCurrentView] = useState<ViewType>("direct");
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [_isLoadingRooms, setIsLoadingRooms] = useState(true);
  const [_isLoadingMessages, setIsLoadingMessages] = useState(false);

  // Load user's rooms on mount
  const loadRooms = async () => {
    try {
      setIsLoadingRooms(true);
      const userRooms = await fetchUserRooms(currentUserId);
      setRooms(userRooms);
    } catch (error) {
      console.error("Failed to load rooms:", error);
    } finally {
      setIsLoadingRooms(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, [currentUserId]);

  // Load messages when a room is selected
  useEffect(() => {
    if (!selectedRoomId) return;

    const loadMessages = async () => {
      try {
        setIsLoadingMessages(true);
        const roomMessages = await fetchRoomMessages(selectedRoomId);

        const mapped = roomMessages.messages.map((m: any) => ({
          id: m._id,
          text: m.content,
          timestamp: new Date(m.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isOwn: m.sender._id === currentUserId,
        }));

        setMessages((prev) => ({
          ...prev,
          [selectedRoomId]: mapped,
        }));
      } catch (error) {
        console.error("Failed to load messages:", error);
      } finally {
        setIsLoadingMessages(false);
      }
    };

    loadMessages();
  }, [selectedRoomId, currentUserId]);

  // Convert rooms to contacts format for sidebar
  const contacts: Contact[] = rooms.map((room) => {
    // For DM rooms, find the other participant
    const otherParticipant = room.participants.find(
      (p) => p._id !== currentUserId
    );

    return {
      id: room._id,
      name:
        room.type === "dm" && otherParticipant
          ? otherParticipant.username
          : room.name || "Group Chat",
      avatar: otherParticipant?.username?.charAt(0).toUpperCase() || "?",
      lastMessage: room.lastMessage?.text || "No messages yet",
      timestamp: room.lastMessage?.timestamp
        ? new Date(room.lastMessage.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "",
      isOnline: false, // TODO: Implement online status
      unreadCount: room.unreadCount || 0,
    };
  });

  const _selectedRoom = rooms.find((r) => r._id === selectedRoomId);
  const selectedContact = contacts.find((c) => c.id === selectedRoomId);
  const currentMessages = selectedRoomId ? messages[selectedRoomId] || [] : [];

  // Join all user's rooms for real-time updates
  useEffect(() => {
    if (rooms.length === 0) return;

    const roomIds = rooms.map((r) => r._id);

    const joinUserRooms = () => {
      const socket = getSocket();
      if (socket?.connected) {
        joinRooms(roomIds);
        console.log(`✅ Joined ${roomIds.length} rooms for real-time updates`);
      } else {
        console.log("⏳ Socket not ready, will join rooms when connected");
        // Listen for socket connection and join rooms when ready
        socket?.once("connect", () => {
          joinRooms(roomIds);
          console.log(`✅ Joined ${roomIds.length} rooms after connection`);
        });
      }
    };

    joinUserRooms();
  }, [rooms]);

  // Subscribe to new messages
  useEffect(() => {
    const unsubscribe = onNewMessage((data) => {
      const { roomId, message } = data;

      try {
        const newMessage: Message = {
          id: message._id,
          text: message.content,
          timestamp: new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isOwn: message.sender._id === currentUserId,
        };

        setMessages((prev) => {
          const roomMessages = prev[roomId] || [];

          // Check if this message already exists (by ID)
          const exists = roomMessages.some((m) => m.id === newMessage.id);
          if (exists) {
            console.log("⏭️ Skipping duplicate message:", newMessage.id);
            return prev;
          }

          // If it's our own message, replace the temp optimistic message
          if (newMessage.isOwn) {
            // Remove the last temp message (our optimistic update)
            const withoutTemp = roomMessages.filter(
              (m) => !m.id.startsWith("temp-")
            );
            return {
              ...prev,
              [roomId]: [...withoutTemp, newMessage],
            };
          }

          // For other users' messages, just append
          return {
            ...prev,
            [roomId]: [...roomMessages, newMessage],
          };
        });

        // Update room's last message in the sidebar
        setRooms((prevRooms) =>
          prevRooms.map((room) =>
            room._id === roomId
              ? {
                  ...room,
                  lastMessage: {
                    text: message.content,
                    sender: message.sender._id,
                    timestamp: message.createdAt,
                  },
                  updatedAt: message.createdAt,
                }
              : room
          )
        );
      } catch (e) {
        console.warn("Failed to process incoming message", e);
      }
    });

    return () => unsubscribe();
  }, [currentUserId]);

  const handleSendMessage = (text: string) => {
    if (!selectedRoomId) return;

    const tempId = `temp-${Date.now()}`;
    const newMessage: Message = {
      id: tempId,
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: true,
    };

    // optimistic local update
    setMessages((prev) => ({
      ...prev,
      [selectedRoomId]: [...(prev[selectedRoomId] || []), newMessage],
    }));

    // send to server with roomId
    sendMessage({
      roomId: selectedRoomId,
      text,
    });
  };

  const handleSelectContact = (contactId: string) => {
    setSelectedRoomId(contactId);
    setIsSidebarOpen(false);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    setIsSidebarOpen(false);
  };

  const renderMainContent = () => {
    if (currentView === "settings") {
      return (
        <SettingsPage
          currentUserName={currentUserName}
          onBack={() => setCurrentView("direct")}
          onLogout={onLogout}
        />
      );
    }

    if (currentView === "community") {
      return (
        <CommunityView
          currentUserName={currentUserName}
          onToggleSidebar={handleToggleSidebar}
        />
      );
    }

    if (currentView === "ai-bots") {
      return <AIBotsView onToggleSidebar={handleToggleSidebar} />;
    }

    // Direct Messages view
    if (selectedContact) {
      return (
        <>
          <ChatHeader
            title={selectedContact.name}
            isOnline={selectedContact.isOnline}
            avatar={selectedContact.avatar}
            onToggleSidebar={handleToggleSidebar}
          />
          <MessageList messages={currentMessages} />
          <MessageInput onSendMessage={handleSendMessage} />
        </>
      );
    }

    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">💬</span>
          </div>
          <h2 className="text-foreground mb-2">Welcome to Chat</h2>
          <p className="text-muted-foreground">
            Select a conversation from the sidebar to start chatting
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Sidebar - Desktop: always visible, Mobile: toggle (hidden on settings page) */}
      {currentView !== "settings" && (
        <div
          className={`
            fixed lg:relative inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 ease-in-out lg:transform-none
            ${
              isSidebarOpen
                ? "translate-x-0"
                : "-translate-x-full lg:translate-x-0"
            }
          `}
        >
          <ContactSidebar
            contacts={contacts}
            selectedContactId={selectedRoomId}
            onSelectContact={handleSelectContact}
            onLogout={onLogout}
            currentUserName={currentUserName}
            currentView={currentView}
            onViewChange={handleViewChange}
            onRoomsUpdate={loadRooms}
          />
        </div>
      )}

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 h-10 w-10 text-white hover:bg-white/20"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">{renderMainContent()}</div>
    </div>
  );
}
