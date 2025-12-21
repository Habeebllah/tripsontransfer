import { Api } from "./api";

export const getChatRoomsApi = async (page?: number) => {
  let reqUrl = "/chat/rooms/";

  if (page) {
    reqUrl += `?page=${page}`;
  }

  return Api.get<ChatRequestRoomResponse>(reqUrl, true);
};

export const getChatRoomMessagesApi = async (
  chat_room_id: string,
  page?: number,
) => {
  let url = `/chat/rooms/${chat_room_id}/messages/`;
  if (page) url += `?page=${page}`;
  return Api.get<ChatMessageRoomResponse>(url, true);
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
  return Api.post<
    { chat_room_id: string },
    {
      message: string;
      updated_count: number;
    }
  >(`/chat/rooms/${chat_room_id}/messages/mark-read/`, { chat_room_id }, true);
};
