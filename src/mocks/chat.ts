export const dummyConversations: Conversation[] = [
  {
    id: "1",
    name: "Mike Monair",
    lastMessage: "Please let me know if you have any issue",
    unreadCount: 1,
    avatar: "/images/users/mike.png",
    lastMessageStatus: "sent",
    chatDetails: "Toyota Camry • ABC 1234",
  },
  {
    id: "2",
    name: "Angela Wani",
    lastMessage: "Thank you!",
    unreadCount: 0,
    avatar: "/images/users/angela.png",
    lastMessageStatus: "read",
    chatDetails: "Honda Civic • XYZ 5678",
  },
  {
    id: "3",
    name: "Jonathan Man",
    lastMessage: "Interested! Will let you know later b...",
    unreadCount: 0,
    avatar: "/images/users/jonathan.png",
    lastMessageStatus: "read",
    chatDetails: "Mercedes-Benz C-Class • DEF 9012",
  },
];

export const dummyMessages: { [key: string]: Message[] } = {
  "1": [
    {
      id: "msg2",
      sender: "user",
      content: "I'm on my way",
      timestamp: "11:20 PM",
      status: "read",
    },
    {
      id: "msg3",
      sender: "other",
      content: "I'm on my way",
      timestamp: "11:21 PM",
      avatar: "/images/users/mike.png",
    },
    {
      id: "msg4",
      sender: "user",
      content: "Thanks. Just making sure—you're going to Dhanmondi 27?",
      timestamp: "11:21 PM",
      status: "read",
    },
    {
      id: "msg5",
      sender: "other",
      content:
        "Yes, that's what I see on my app. Should take about 20 minutes with traffic.",
      timestamp: "11:22 PM",
      avatar: "/images/users/mike.png",
    },
    {
      id: "msg6",
      sender: "user",
      content: "Sure thing. I'll check Google Maps—looks good. Let's go.",
      timestamp: "10:34 PM",
      status: "read",
    },
  ],
  "2": [
    {
      id: "msg7",
      sender: "other",
      content: "Hello Angela, your ride is confirmed!",
      timestamp: "Yesterday, 10:00 AM",
      avatar: "/images/users/angela.png",
    },
    {
      id: "msg8",
      sender: "user",
      content: "Thank you!",
      timestamp: "Yesterday, 10:05 AM",
      status: "read",
    },
  ],
  "3": [
    {
      id: "msg9",
      sender: "other",
      content: "Hi Jonathan, are you interested in the trip to the airport?",
      timestamp: "2 days ago, 3:00 PM",
      avatar: "/images/users/jonathan.png",
    },
    {
      id: "msg10",
      sender: "user",
      content: "Interested! Will let you know later.",
      timestamp: "2 days ago, 3:15 PM",
      status: "read",
    },
  ],
};
