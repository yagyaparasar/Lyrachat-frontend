import { useState } from 'react';
import { Users, Hash, TrendingUp, Globe, MessageSquare } from 'lucide-react';
import { ChatHeader } from './ChatHeader';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
  sender?: string;
}

interface ChatRoom {
  id: string;
  name: string;
  description: string;
  icon: string;
  memberCount: number;
  isActive: boolean;
}

interface CommunityViewProps {
  currentUserName: string;
  onToggleSidebar: () => void;
}

const chatRooms: ChatRoom[] = [
  {
    id: 'general',
    name: 'General',
    description: 'General discussion for everyone',
    icon: '💬',
    memberCount: 1234,
    isActive: true,
  },
  {
    id: 'tech-talk',
    name: 'Tech Talk',
    description: 'Discuss technology and programming',
    icon: '💻',
    memberCount: 856,
    isActive: true,
  },
  {
    id: 'random',
    name: 'Random',
    description: 'Off-topic conversations',
    icon: '🎲',
    memberCount: 642,
    isActive: true,
  },
  {
    id: 'design',
    name: 'Design',
    description: 'UI/UX and design discussions',
    icon: '🎨',
    memberCount: 523,
    isActive: true,
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Chat about games and gaming',
    icon: '🎮',
    memberCount: 789,
    isActive: true,
  },
  {
    id: 'music',
    name: 'Music',
    description: 'Share and discuss music',
    icon: '🎵',
    memberCount: 456,
    isActive: true,
  },
];

const mockRoomMessages: Record<string, Message[]> = {
  general: [
    {
      id: '1',
      text: 'Welcome to LyraChat community! 👋',
      timestamp: '10:00 AM',
      isOwn: false,
      sender: 'Admin',
    },
    {
      id: '2',
      text: 'Hey everyone! How is everyone doing today?',
      timestamp: '10:15 AM',
      isOwn: false,
      sender: 'Alex',
    },
    {
      id: '3',
      text: "Great! Just working on some exciting projects.",
      timestamp: '10:20 AM',
      isOwn: false,
      sender: 'Sarah',
    },
  ],
  'tech-talk': [
    {
      id: '1',
      text: 'Has anyone tried the new React 19 features?',
      timestamp: '9:30 AM',
      isOwn: false,
      sender: 'DevMike',
    },
    {
      id: '2',
      text: 'Yes! The new compiler is amazing 🚀',
      timestamp: '9:35 AM',
      isOwn: false,
      sender: 'CodeNinja',
    },
  ],
  random: [
    {
      id: '1',
      text: 'What are your weekend plans? 🌞',
      timestamp: '11:00 AM',
      isOwn: false,
      sender: 'Emma',
    },
  ],
  design: [
    {
      id: '1',
      text: 'Check out this amazing color palette I found!',
      timestamp: '2:00 PM',
      isOwn: false,
      sender: 'Designer',
    },
  ],
  gaming: [
    {
      id: '1',
      text: 'Anyone up for a game tonight?',
      timestamp: '3:00 PM',
      isOwn: false,
      sender: 'Gamer123',
    },
  ],
  music: [
    {
      id: '1',
      text: 'Just discovered this amazing indie band!',
      timestamp: '4:00 PM',
      isOwn: false,
      sender: 'MusicLover',
    },
  ],
};

export function CommunityView({ currentUserName, onToggleSidebar }: CommunityViewProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>(mockRoomMessages);

  const selectedRoom = chatRooms.find((room) => room.id === selectedRoomId);
  const currentMessages = selectedRoomId ? messages[selectedRoomId] || [] : [];

  const handleSendMessage = (text: string) => {
    if (!selectedRoomId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isOwn: true,
      sender: currentUserName,
    };

    setMessages((prev) => ({
      ...prev,
      [selectedRoomId]: [...(prev[selectedRoomId] || []), newMessage],
    }));

    // Simulate other users' responses
    setTimeout(() => {
      const responses = [
        'That\'s interesting!',
        'I agree with that point.',
        'Thanks for sharing!',
        'Tell us more!',
        'Great insight! 👍',
        'I had a similar experience.',
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const randomNames = ['Alex', 'Sarah', 'Mike', 'Emma', 'John', 'Lisa'];
      const randomName = randomNames[Math.floor(Math.random() * randomNames.length)];

      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        isOwn: false,
        sender: randomName,
      };

      setMessages((prev) => ({
        ...prev,
        [selectedRoomId]: [...(prev[selectedRoomId] || []), responseMessage],
      }));
    }, 1500 + Math.random() * 2000);
  };

  if (selectedRoom) {
    return (
      <div className="h-full flex flex-col">
        <ChatHeader
          title={`# ${selectedRoom.name}`}
          isOnline={selectedRoom.isActive}
          avatar={selectedRoom.icon}
          onToggleSidebar={onToggleSidebar}
        />
        <div className="px-4 py-2 bg-muted/30 border-b border-border">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Users className="h-4 w-4" />
            {selectedRoom.memberCount.toLocaleString()} members • {selectedRoom.description}
          </p>
        </div>
        <MessageList messages={currentMessages} showSender={true} />
        <MessageInput onSendMessage={handleSendMessage} />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/20 overflow-y-auto">
      <div className="p-6">
        <div className="mb-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-foreground mb-2">Community Chat Rooms</h1>
          <p className="text-muted-foreground">
            Join conversations with people around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {chatRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setSelectedRoomId(room.id)}
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-left"
            >
              <div className="flex items-start gap-4 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {room.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-foreground mb-1 flex items-center gap-2">
                    <Hash className="h-4 w-4 text-primary" />
                    {room.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {room.memberCount.toLocaleString()} members
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {room.description}
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600 dark:text-green-400">Active now</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-xl border border-primary/20 max-w-2xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center shrink-0">
              <TrendingUp className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-foreground mb-2">Community Guidelines</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Be respectful, kind, and welcoming to all members. Keep conversations on-topic and follow the community rules.
              </p>
              <button className="text-sm text-primary hover:text-primary/80 transition-colors">
                Read full guidelines →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}