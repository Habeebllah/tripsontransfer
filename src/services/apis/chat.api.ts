import { Api } from "./api";

export const getChatRoomsApi = async () => {
  return Api.get<ChatRequestRoomResponse>("/chat/rooms/", true);
};

export const getChatRoomMessagesApi = async (chat_room_id: string) => {
  return Api.get<ChatRequestRoomResponse>(
    `/chat/rooms/${chat_room_id}/messages/`,
    true,
  );
};

export const getChatRoomDetailApi = async (id: string) => {
  return Api.get<ChatRequestRoomDetail>(`/chat/rooms/${id}/`, true);
};

export const createChatRoomApi = async (body: ChatRoomPayload) => {
  return Api.post<ChatRoomPayload, ChatRequestRoomDetail>(
    `/chat/rooms/create/`,
    body,
    true,
  );
};

export const createChatRoomMessageApi = async (
  chat_room_id: string,
  body: ChatRoomMessagePayload,
) => {
  return Api.post<ChatRoomMessagePayload, ChatMessage>(
    `/chat/rooms/${chat_room_id}/messages/create/`,
    body,
    true,
  );
};

export const createChatRoomMessageReadApi = async (chat_room_id: string) => {
  return Api.post<{ chat_room_id: string }, ChatMessage>(
    `/chat/rooms/${chat_room_id}/messages/create/`,
    { chat_room_id },
    true,
  );
};
