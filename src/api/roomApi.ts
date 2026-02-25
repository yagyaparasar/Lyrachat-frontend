import { privateAxios } from "./AxiosInstance";

// Types for better type safety
export interface Room {
  _id: string;
  name?: string;
  type: "dm" | "group";
  participants: Array<{
    _id: string;
    username: string;
    email: string;
    profilePic?: string;
  }>;
  lastMessage?: {
    text: string;
    sender: string;
    timestamp: string;
  };
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Fetch all rooms for a user
 */
export const fetchUserRooms = async (userId: string): Promise<Room[]> => {
  try {
    const response = await privateAxios.get<{ data: { rooms: Room[] } }>(
      `/api/users/${userId}/rooms`
    );
    return response.data.data.rooms;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || "Failed to fetch rooms";
    throw new Error(errorMessage);
  }
};

/**
 * Create or get existing DM room with a user
 */
export const createOrGetDMRoom = async (otherUserId: string): Promise<Room> => {
  try {
    const response = await privateAxios.post<{ data: { room: Room } }>(
      `/api/rooms`,
      {
        participants: [otherUserId],
        type: "dm",
      }
    );
    return response.data.data.room;
  } catch (error: any) {
    console.error("Room creation error details:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      fullError: error,
    });
    const errorMessage =
      error.response?.data?.message || "Failed to create room";
    throw new Error(errorMessage);
  }
};
