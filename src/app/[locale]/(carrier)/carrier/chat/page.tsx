import { Metadata } from "next";
import ChatList from "@/components/main/carriers/chat/chat-list";
import ChatWindow from "@/components/main/carriers/chat/chat-window";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { use } from "react";
import { dummyConversations } from "@/mocks/chat";

export const metadata: Metadata = {
  title: "Carrier - Chat",
};

export default function Page(props: {
  searchParams: Promise<{ chat?: string }>;
}) {
  const { chat } = use(props.searchParams);

  const selectedConversation = dummyConversations.find(
    (conv) => conv.id === chat,
  );

  return (
    <section className="flex flex-col lg:flex-row size-full bg-white pb-20 lg:pb-0">
      <ChatList className={chat ? "hidden lg:flex lg:flex-col" : "flex flex-col w-full lg:w-auto"} />
      {selectedConversation ? (
        <ChatWindow
          conversationId={selectedConversation.id}
          chatName={selectedConversation.name}
          chatDetails={selectedConversation.chatDetails}
          avatar={selectedConversation.avatar}
          className={chat ? "flex w-full" : "hidden"}
        />
      ) : (
        <div className="col-center h-full w-full md:w-2/3">
          <EmptyUI
            iconSource="/svgs/no-chat.svg"
            content="No chat selected"
            className="text-Grey-400"
          />
        </div>
      )}
    </section>
  );
}
