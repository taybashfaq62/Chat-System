import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { LogOut, MessageSquare, User, Settings } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header
      className="bg-[#0B0F1A]/80 backdrop-blur-xl border-b border-white/10 fixed w-full top-0 z-40 
      transition-all duration-300 shadow-lg shadow-black/20"
    >
      <div className="container mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 hover:opacity-80 transition-all group">
              <div className="size-9 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                <MessageSquare className="w-5 h-5 text-blue-500" />
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight hidden sm:block">
                ChatApp
              </h1>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {authUser && (
              <>
                <Link
                  to="/profile"
                  className="btn btn-sm gap-2 transition-colors flex items-center px-3 py-2 
                  rounded-lg hover:bg-white/5 text-gray-300 hover:text-white"
                >
                  <div className="relative">
                    <img
                      src={authUser.profilePic || "/avatar.png"}
                      alt="Profile"
                      className="size-6 rounded-full object-cover border border-white/20"
                    />
                    <span className="absolute bottom-0 right-0 size-2 bg-green-500 rounded-full border border-[#0B0F1A]"></span>
                  </div>
                  <span className="hidden sm:inline font-medium text-sm">Profile</span>
                </Link>

                <button
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-500/10 
                  text-gray-300 hover:text-red-400 transition-all duration-200"
                  onClick={logout}
                  title="Logout"
                >
                  <LogOut className="size-5" />
                  <span className="hidden sm:inline font-medium text-sm">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;