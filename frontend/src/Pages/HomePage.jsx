import ChatContainer from "../components/ChatContainer";
import NoChatSelected from "../components/NoChatSelected";
import Sidebar from "../components/Sidebar";
import { useChatStore } from "../store/chatStore"; 

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="h-screen bg-[#0B0F1A] overflow-hidden pt-20 px-4 pb-4">
      {/* Background Decorative Blobs to match other pages */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="flex items-center justify-center h-full max-w-7xl mx-auto">
        {/* Main Glass Container */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl w-full h-full shadow-2xl flex overflow-hidden relative z-10">
          
          {/* Sidebar Area */}
          <div className="w-80 border-r border-white/5 bg-black/10">
            <Sidebar />
          </div>

          {/* Main Chat Area */}
          <main className="flex-1 flex flex-col bg-black/5">
            {selectedUser ? <ChatContainer /> : <NoChatSelected />}
          </main>
          
        </div>
      </div>
    </div>
  );
};

export default HomePage;