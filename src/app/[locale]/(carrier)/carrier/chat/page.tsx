import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrier - Chat",
};

export default function page() {
  return (
    <section className="bg-white">
      <div className="col-center h-dvh w-full">
        <EmptyUI
          iconSource="/svgs/no-chat.svg"
          content="No chat history"
          className="text-Grey-400"
        />
      </div>
    </section>
  );
}
