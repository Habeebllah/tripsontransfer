"use server";

import {
  createChatRoomApi,
  createChatRoomMessageApi,
  createChatRoomMessageReadApi,
} from "@/services/apis/chat.api";

export const createChatRoomAction = async (body: ChatRoomPayload) => {
  console.log("🚀 ~ createChatRoomAction ~ body:", body)
  try {
    const rsp = await createChatRoomApi(body);
    console.log("🚀 ~ createChatRoomAction ~ rsp:", rsp)

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const createChatRoomMessageAction = async (
  chat_room_id: string,
  body: ChatRoomMessagePayload,
) => {
  console.log("🚀 ~ createChatRoomMessageAction ~ body:", body)
  try {
    const rsp = await createChatRoomMessageApi(chat_room_id, body);
    console.log("🚀 ~ createChatRoomMessageAction ~ rsp:", rsp)

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const createChatRoomMessageReadAction = async (chat_room_id: string) => {
  try {
    const rsp = await createChatRoomMessageReadApi(chat_room_id);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};
