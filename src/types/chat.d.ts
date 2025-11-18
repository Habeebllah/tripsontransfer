type Conversation = {
  id: string;
  name: string;
  lastMessage: string;
  unreadCount: number;
  avatar: string;
  lastMessageStatus: "sent" | "read";
  chatDetails: string;
};

type Message = {
  id: string;
  sender: "user" | "other";
  content: string;
  timestamp: string;
  status?: "sent" | "read";
  avatar?: string;
};
