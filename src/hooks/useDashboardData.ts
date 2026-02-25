import { useState, useEffect } from "react";
import { fetchUserRooms, type Room } from "../api/roomApi";
import {
  fetchRoomMessages,
  type Message,
  type MessagesResponse,
} from "../api/messageApi";

interface LoadingState {
  rooms: boolean;
  messages: boolean;
}

export function useDashboardData(userId: string) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messagesData, setMessagesData] = useState<MessagesResponse | null>(
    null
  );
  const [loading, setLoading] = useState<LoadingState>({
    rooms: false,
    messages: false,
  });
  const [error, setError] = useState<string | null>(null);

  // Load rooms on mount
  useEffect(() => {
    if (!userId) return;

    const loadRooms = async () => {
      setLoading((prev) => ({ ...prev, rooms: true }));
      setError(null);

      try {
        // Check cache first
        const cachedRooms = localStorage.getItem(`rooms_${userId}`);
        if (cachedRooms) {
          setRooms(JSON.parse(cachedRooms));
        }

        // Fetch fresh data
        const roomsData = await fetchUserRooms(userId);
        setRooms(roomsData);
        localStorage.setItem(`rooms_${userId}`, JSON.stringify(roomsData));

        // Auto-select first room if available
        if (roomsData.length > 0 && !selectedRoom) {
          setSelectedRoom(roomsData[0]._id);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load rooms");
      } finally {
        setLoading((prev) => ({ ...prev, rooms: false }));
      }
    };

    loadRooms();
  }, [userId]);

  // Load messages when room is selected
  useEffect(() => {
    if (!selectedRoom) return;

    const loadMessages = async () => {
      setLoading((prev) => ({ ...prev, messages: true }));
      setError(null);

      try {
        const data = await fetchRoomMessages(selectedRoom, { limit: 50 });
        setMessages(data.messages);
        setMessagesData(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load messages"
        );
      } finally {
        setLoading((prev) => ({ ...prev, messages: false }));
      }
    };

    loadMessages();
  }, [selectedRoom]);

  // Function to load more messages (pagination)
  const loadMoreMessages = async () => {
    if (!selectedRoom || !messagesData?.hasMore || loading.messages) return;

    setLoading((prev) => ({ ...prev, messages: true }));

    try {
      const data = await fetchRoomMessages(selectedRoom, {
        limit: 50,
        skip: messages.length,
      });
      setMessages((prev) => [...data.messages, ...prev]);
      setMessagesData(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load more messages"
      );
    } finally {
      setLoading((prev) => ({ ...prev, messages: false }));
    }
  };

  // Function to manually select a room
  const selectRoom = (roomId: string) => {
    setSelectedRoom(roomId);
  };

  // Function to add new message (for real-time updates)
  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  // Function to update room (for real-time updates)
  const updateRoom = (updatedRoom: Room) => {
    setRooms((prev) =>
      prev.map((room) => (room._id === updatedRoom._id ? updatedRoom : room))
    );
  };

  return {
    rooms,
    selectedRoom,
    messages,
    loading,
    error,
    hasMore: messagesData?.hasMore || false,
    selectRoom,
    loadMoreMessages,
    addMessage,
    updateRoom,
  };
}
