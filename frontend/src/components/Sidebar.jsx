import { FaUserCircle } from "react-icons/fa";
import { useChatStore } from "../store/chatStore"; 
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore"; 

const Sidebar = () => {
  const { users, getUsers, setSelectedUser, isUsersLoading, selectedUser } = useChatStore();
  
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  if (isUsersLoading) return (
    <aside className="h-full w-20 lg:w-72 flex flex-col bg-base-100 border-r border-base-300">
      <div className="p-5 border-b border-base-300">
        <div className="flex items-center gap-2">
          <FaUserCircle className="size-6 text-primary animate-pulse" />
          <span className="font-medium hidden lg:block">Contacts</span>
        </div>
      </div>
      <div className="overflow-y-auto w-full py-5 px-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-2 animate-pulse">
            <div className="size-12 rounded-full bg-base-300" />
            <div className="hidden lg:block flex-1">
              <div className="h-4 w-24 bg-base-300 rounded mb-2" />
              <div className="h-3 w-12 bg-base-300 rounded" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );

  return (
    <aside className="h-full w-20 lg:w-72 flex flex-col transition-all duration-200 bg-base-100 border-r border-base-300">
      <div className="w-full p-5 border-b border-base-300">
        <div className="flex items-center gap-3">
          <FaUserCircle className="size-7 text-primary" />
          <span className="font-semibold text-lg hidden lg:block tracking-wide">
            Contacts
          </span>
        </div>
        <div className="mt-3 hidden lg:flex items-center gap-2">
           <span className="text-xs text-zinc-500">({onlineUsers.length - 1} online)</span>
        </div>
      </div>

      <div className="overflow-y-auto w-full py-4 px-2 flex-1">
        {users.length === 0 ? (
          <div className="text-center text-zinc-500 py-10">
            No contacts found.
          </div>
        ) : (
          users.map((user) => (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group
                ${selectedUser?._id === user._id ? "bg-base-300 ring-1 ring-base-300" : "hover:bg-base-200"}
              `}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={user.profilePic || "/avatar.png"} 
                  alt={user.username}
                  className="size-12 object-cover rounded-full group-hover:scale-105 transition-transform border border-base-300"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-base-100 rounded-full"></span>
                )}
              </div>

              <div className="hidden lg:flex flex-col items-start flex-1 min-w-0">
                <span className="font-medium truncate text-sm">
                  {user.fullName || user.username}
                </span>
                <span className={`text-xs truncate ${onlineUsers.includes(user._id) ? "text-green-500" : "text-zinc-500"}`}>
                  {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                </span>
              </div>
            </button>
          ))
        )}
      </div>
    </aside>
  );
};

export default Sidebar;