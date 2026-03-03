import { useChatStore } from "../store/chatStore"; 
import { useAuthStore } from "../store/authStore"; // Ensure this matches the export name in authStore.js
import { useEffect, useRef } from "react";

const Messages = () => {
  const {
    selectedUser,
    getMessages,
    messages,
    subscribeToMessages,   
    unsubscribeFromMessages, 
  } = useChatStore();

  const { authUser } = useAuthStore(); 
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id); 
      subscribeToMessages();
    }

    return () => unsubscribeFromMessages();
  }, [selectedUser?._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (messagesEndRef.current && messages.length > 0) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!messages || messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 p-2">
        No messages yet. Start a conversation!
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 rounded-md">
      {messages.map((message) => {
        const isMessageFromSelectedUser = message.senderId === selectedUser._id;

        return (
          <div 
            key={message._id} 
            className={`flex items-start gap-3 ${isMessageFromSelectedUser ? "" : "justify-end"}`}
          >
            {isMessageFromSelectedUser && (
              <img
                src={selectedUser.profilePic || "/avatar.png"} 
                alt="User Avatar"
                className="w-10 h-10 rounded-full object-cover shadow-md border"
              />
            )}

            <div className={`p-3 rounded-lg shadow-sm max-w-xs lg:max-w-md ${
              isMessageFromSelectedUser ? "bg-base-200 text-base-content" : "bg-primary text-primary-content"
            }`}>
              <p className="text-sm">{message.text}</p>
              {message.image && (
                <img
                  src={message.image}
                  alt="attachment"
                  className="mt-2 rounded-lg max-h-40 object-contain"
                />
              )}
            </div>
            {!isMessageFromSelectedUser && (
              <img
                src={authUser?.profilePic || "/avatar.png"} 
                alt="Your Avatar"
                className="w-10 h-10 rounded-full object-cover shadow-md border"
              />
            )}
          </div>
        );
      })}
      <div ref={messagesEndRef}></div>
    </div>
  );
};

export default Messages;