import { io, Socket } from "socket.io-client";

export interface SocketMessage {
  _id: string;
  sender: {
    _id: string;
    username: string;
    email: string;
    profilePic?: string;
  };
  content: string;
  room: string;
  type: "text" | "image" | "file";
  read: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessagePayload {
  roomId: string;
  text: string;
}

let socket: Socket | null = null;
let connectionPromise: Promise<Socket> | null = null;

// Queue for actions to perform once connected
const pendingActions: Array<() => void> = [];

const executePendingActions = () => {
  while (pendingActions.length > 0) {
    const action = pendingActions.shift();
    action?.();
  }
};

export const initializeSocket = (token: string): Promise<Socket> => {
  if (socket?.connected) {
    console.log("✅ Socket already connected, reusing...");
    return Promise.resolve(socket);
  }

  if (connectionPromise) {
    console.log("⏳ Socket connection already in progress...");
    return connectionPromise;
  }

  connectionPromise = new Promise((resolve, reject) => {
    const apiUrl =
      import.meta.env.VITE_SOCKET_BASE_URL ||
      import.meta.env.VITE_API_BASE_URL ||
      "http://localhost:5000";
    console.log("🔌 [SOCKET] Connecting to:", apiUrl);
    console.log("🔑 [SOCKET] Auth token provided:", !!token);

    socket = io(apiUrl, {
      auth: {
        token,
      },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socket.on("connect", () => {
      console.log("✅ [SOCKET] Connected successfully!");
      connectionPromise = null;
      executePendingActions(); // Execute any queued actions
      resolve(socket!);
    });

    socket.on("disconnect", (reason) => {
      console.log("⚠️ [SOCKET] Disconnected:", reason);
    });

    socket.on("connect_error", (error) => {
      console.error("❌ [SOCKET] Connection error:", error);
      connectionPromise = null;
      reject(error);
    });

    socket.on("error", (error) => {
      console.error("❌ [SOCKET] Error event:", error);
    });

    // Timeout after 10 seconds
    setTimeout(() => {
      if (!socket?.connected) {
        console.warn(
          "⏱️ [SOCKET] Connection timeout - socket not connected after 10s"
        );
        connectionPromise = null;
        reject(new Error("Socket connection timeout"));
      }
    }, 10000);
  });

  return connectionPromise;
};

export const getSocket = (): Socket | null => {
  return socket;
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

/**
 * Join user's rooms for real-time updates
 */
export function joinRooms(roomIds: string[]): void {
  if (!socket?.connected) {
    console.warn("Socket not connected yet, queueing room join");
    pendingActions.push(() => joinRooms(roomIds));
    return;
  }
  socket.emit("joinRooms", roomIds);
}

/**
 * Send a message to a room
 */
export function sendMessage(payload: SendMessagePayload): void {
  if (!socket?.connected) {
    console.warn("Socket not connected yet, queueing message");
    pendingActions.push(() => sendMessage(payload));
    return;
  }
  socket.emit("sendMessage", payload);
}

/**
 * Subscribe to new messages in real-time
 */
export function onNewMessage(
  callback: (data: { roomId: string; message: SocketMessage }) => void
): () => void {
  if (!socket) return () => {};

  socket.on("newMessage", callback);

  return () => {
    socket?.off("newMessage", callback);
  };
}

/**
 * Subscribe to user online status
 */
export function onUserOnline(
  callback: (data: { userId: string }) => void
): () => void {
  if (!socket) return () => {};

  socket.on("userOnline", callback);

  return () => {
    socket?.off("userOnline", callback);
  };
}

/**
 * Subscribe to user offline status
 */
export function onUserOffline(
  callback: (data: { userId: string }) => void
): () => void {
  if (!socket) return () => {};

  socket.on("userOffline", callback);

  return () => {
    socket?.off("userOffline", callback);
  };
}

/**
 * Emit typing indicator
 */
export function emitTyping(roomId: string, isTyping: boolean): void {
  if (!socket?.connected) return;
  socket.emit("typing", { roomId, isTyping });
}

/**
 * Subscribe to typing indicators
 */
export function onUserTyping(
  callback: (data: {
    userId: string;
    roomId: string;
    isTyping: boolean;
  }) => void
): () => void {
  if (!socket) return () => {};

  socket.on("userTyping", callback);

  return () => {
    socket?.off("userTyping", callback);
  };
}

/**
 * Mark messages as read
 */
export function markMessagesAsRead(roomId: string, messageIds: string[]): void {
  if (!socket?.connected) return;
  socket.emit("markAsRead", { roomId, messageIds });
}

// Legacy compatibility - deprecated
export function receiveMessage(cb: (msgs: any[]) => void): () => void {
  console.warn("receiveMessage is deprecated, use onNewMessage instead");
  return () => {};
}
