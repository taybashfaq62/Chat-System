import { useAuthStore } from "../store/authStore";
import { useChatStore } from "../store/chatStore";
import { X } from "lucide-react";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  if (!selectedUser) return null;

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="p-2.5 border-b border-white/10 bg-black/20 backdrop-blur-md w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar Section */}
          <div className="relative">
            <div className="size-10 lg:size-12 rounded-full overflow-hidden border border-white/10">
              <img
                src={selectedUser.profilePic || "/avatar.png"}
                alt={selectedUser.username}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Status Indicator Dot */}
            {isOnline && (
              <span className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-[#0B0F1A] rounded-full" />
            )}
          </div>

          {/* User Info */}
          <div className="text-left">
            <h3 className="font-bold text-white text-sm lg:text-base truncate max-w-[150px] lg:max-w-none">
              {selectedUser.username}
            </h3>
            <p className={`text-xs ${isOnline ? "text-green-500" : "text-gray-500"}`}>
              {isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        {/* Close Button */}
        <button 
          onClick={() => setSelectedUser(null)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;