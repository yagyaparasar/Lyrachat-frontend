import { privateAxios } from "./AxiosInstance";

export interface Message {
  _id: string;
  text: string;
  sender: {
    _id: string;
    username: string;
    email: string;
    profilePic?: string;
  };
  room: string;
  createdAt: string;
  read: boolean;
  type?: "text" | "image" | "file";
}

export interface MessagesResponse {
  messages: Message[];
  hasMore: boolean;
  total: number;
}

/**
 * Fetch messages for a specific room with pagination
 */
export const fetchRoomMessages = async (
  roomId: string,
  options: { limit?: number; skip?: number } = {}
): Promise<MessagesResponse> => {
  const { limit = 50, skip = 0 } = options;

  try {
    const response = await privateAxios.get<{ data: MessagesResponse }>(
      `/api/rooms/${roomId}/messages`,
      {
        params: { limit, skip },
      }
    );
    return response.data.data;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || "Failed to fetch messages";
    throw new Error(errorMessage);
  }
};
