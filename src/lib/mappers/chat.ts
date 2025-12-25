export type UIMessage = {
  id: string;
  sender: "user" | "other";
  content: string;
  timestamp: string;
  created_at: string;
  status: "sent" | "read";
  avatar?: string;
};

export const mapChatMessageToUI = (
  msg: ChatMessage,
  currentUserEmail: string,
): UIMessage => ({
  id: String(msg.id),
  sender: msg.sender_email === currentUserEmail ? "user" : "other",
  content: msg.content,
  timestamp: new Date(msg.created_at).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
  created_at: msg.created_at,
  status: msg.is_read ? "read" : "sent",
  avatar: "/svgs/user.svg",
});
