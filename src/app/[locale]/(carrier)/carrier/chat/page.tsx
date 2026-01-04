import { Metadata } from "next";
import ChatList from "@/components/main/carriers/chat/chat-list";
import ChatWindow from "@/components/main/carriers/chat/chat-window";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import {
  getChatRoomDetailApi,
  getChatRoomMessagesApi,
  getChatRoomsApi,
} from "@/services/apis/chat.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { mapChatMessageToUI } from "@/lib/mappers/chat";
import { getUserApi } from "@/services/apis/auth.api";

export const metadata: Metadata = {
  title: "Carrier - Chat",
};

type PageProps = {
  searchParams: Promise<{ chat?: string }>;
};

export default async function page({ searchParams }: PageProps) {
  const { chat } = await searchParams;
  const rsp = await getChatRoomsApi();
  const userRsp = await getUserApi();
  const userEmail = userRsp.ok ? userRsp.body.data.email : "";

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const rooms = rsp.body.results;
  const next = rsp.body.next;

  if (!chat) {
    return (
      <section className="flex size-full flex-col bg-white pb-20 lg:flex-row lg:pb-0">
        <ChatList
          initialNext={next}
          initialRooms={rooms}
          className={
            chat
              ? "hidden lg:flex lg:flex-col"
              : "flex w-full flex-col lg:w-auto"
          }
        />
        <div className="col-center h-full w-full md:w-2/3">
          <EmptyUI
            iconSource="/svgs/no-chat.svg"
            content="No chat selected"
            className="text-Grey-400"
          />
        </div>
      </section>
    );
  }

  const [roomDetailRsp, messagesRsp] = await Promise.all([
    getChatRoomDetailApi(chat),
    getChatRoomMessagesApi(chat),
  ]);

  if (!roomDetailRsp.ok || !messagesRsp.ok) {
    const code = 503;
    const message = "Failed to load chat";
    const description =
      "The server is temporarily unable to handle the request. Please try again later.";

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const messages = messagesRsp.body.results;

  const uiMessages = messages.map((msg) => mapChatMessageToUI(msg, userEmail));
  console.log("🚀 ~ page ~ roomDetailRsp:", roomDetailRsp.body);

  return (
    <section className="flex size-full flex-col bg-white pb-20 lg:flex-row lg:pb-0">
      <ChatList
        initialRooms={rooms}
        initialNext={next}
        selectedChatId={chat}
        className={
          chat ? "hidden lg:flex lg:flex-col" : "flex w-full flex-col lg:w-auto"
        }
      />

      <ChatWindow
        room={roomDetailRsp.body}
        messages={uiMessages}
        initialNext={messagesRsp.body.next}
        type="carrier"
      />
    </section>
  );
}
