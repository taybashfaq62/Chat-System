import { useState, useRef } from "react";
import { useChatStore } from "../store/chatStore";
import { Image, SendHorizontal, X } from "lucide-react";
import toast from "react-hot-toast";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const { sendMessage } = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
      });

      setText("");
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      toast.error("Failed to send message");
    }
  };

  return (
    <div className="p-4 w-full bg-black/10 backdrop-blur-lg border-t border-white/5">
      {/* Image Preview Popup */}
      {imagePreview && (
        <div className="mb-3 flex items-center gap-2">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-xl border border-white/20 shadow-lg"
            />
            <button
              onClick={removeImage}
              className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-red-500 
              flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
              type="button"
            >
              <X className="size-4 text-white" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex items-center gap-3">
        <div className="flex-1 flex gap-2">
          <input
            type="text"
            className="w-full bg-white/5 border border-white/10 text-white rounded-2xl 
            py-3 px-5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all 
            placeholder:text-gray-500 text-sm md:text-base"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <button
            type="button"
            className={`flex items-center justify-center transition-colors
            ${imagePreview ? "text-blue-400" : "text-gray-400 hover:text-blue-400"}`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Image className="size-6" />
          </button>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl 
          transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
          shadow-lg shadow-blue-600/20"
          disabled={!text.trim() && !imagePreview}
        >
          <SendHorizontal className="size-6" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;