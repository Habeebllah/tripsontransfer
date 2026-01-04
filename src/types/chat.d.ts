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

type ChatRequestRoom = {
  id: number;
  request_type: RequestType;
  passenger_email: string;
  passenger_fullname: string;
  driver_email: string;
  driver_fullname: string;
  request_book_id: string;
  is_active: boolean;
  can_chat: string;
  unread_count: string;
  last_message_preview: {
    content: string;
    created_at: string;
    sender_id: number;
  };
  last_message_at: string;
  created_at: string;
};

type ChatRequestRoomResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: ChatRequestRoom[];
};

type ChatMessageRoomResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: ChatMessage[];
};

type ChatMessage = {
  id: number;
  chat_room: number;
  sender: number;
  sender_id: number;
  sender_email: string;
  sender_fullname: string;
  content: string;
  is_read: boolean;
  created_at: string;
};

type ChatMessageResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: ChatMessage[];
};

type ChatRequestRoomDetail = {
  id: number;
  request_type: RequestType;
  passenger: number;
  passenger_id: number;
  passenger_email: string;
  passenger_fullname: string;
  passenger_phone: string;
  driver: number;
  driver_id: number;
  driver_email: string;
  driver_fullname: string;
  driver_phone: string;
  request_id: string;
  request_book_id: string;
  request_status: string;
  offer_id: string;
  offer_status: string;
  is_active: boolean;
  can_chat: string;
  unread_count: string;
  last_message: string;
  last_message_at: string;
  created_at: string;
  updated_at: string;
};

type ChatRoomPayload = {
  request_type: RequestType;
  request_id: number;
  offer_id: number;
};

type ChatRoomMessagePayload = {
  content: string;
};
