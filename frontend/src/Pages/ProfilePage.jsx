import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { Camera, Mail, User, ShieldCheck, Save, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile, isCheckingAuth, checkAuth } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  useEffect(() => {
    if (authUser) {
      setFormData({
        username: authUser.username || "",
        email: authUser.email || "",
      });
    }
  }, [authUser]);

  // 1. LOADING STATE
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B0F1A] gap-4">
        <Loader2 className="size-10 text-blue-500 animate-spin" />
        <p className="text-gray-400 animate-pulse">Connecting to server...</p>
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B0F1A] p-4 text-center">
        <div className="bg-red-500/10 p-6 rounded-full mb-6">
          <AlertCircle className="size-12 text-red-500" />
        </div>
        <h2 className="text-white text-2xl font-bold">Offline</h2>
        <p className="text-gray-400 mt-2 max-w-sm">
          We couldn't reach the server. Please check if your backend is running on <span className="text-blue-400 font-mono">port 5000</span>.
        </p>
        <button 
          onClick={() => checkAuth()} 
          className="mt-8 flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-600/20"
        >
          <RefreshCw className="size-4" />
          Try Again
        </button>
      </div>
    );
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      return toast.error("File size too large. Max 5MB.");
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setSelectedImg(reader.result);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username.trim() || !formData.email.trim()) {
      return toast.error("Name and Email are required");
    }

    const updateData = {
      username: formData.username.trim(),
      email: formData.email.trim(),
      ...(selectedImg && { profilePic: selectedImg })
    };

    try {
      await updateProfile(updateData);
      setSelectedImg(null);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-[#0B0F1A] p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-2xl mx-auto py-8">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-white tracking-tight">Profile Settings</h1>
            <p className="text-gray-400 mt-2">Manage your public identity and account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex flex-col items-center gap-4">
              <div className="relative group">
                <div className="size-32 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl group-hover:border-blue-500/50 transition-all duration-300">
                  <img
                    src={selectedImg || authUser?.profilePic || "/avatar.png"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <label
                  htmlFor="avatar-upload"
                  className={`absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-500 p-3 rounded-full cursor-pointer shadow-xl transition-all hover:scale-110 active:scale-90 ${
                    isUpdatingProfile ? "animate-pulse pointer-events-none" : ""
                  }`}
                >
                  <Camera className="w-5 h-5 text-white" />
                  <input 
                    type="file" 
                    id="avatar-upload" 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                    disabled={isUpdatingProfile} 
                  />
                </label>
              </div>
              <p className="text-xs text-gray-500">Click the camera to upload a new photo (Max 5MB)</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 flex items-center gap-2 ml-1">
                  <User className="w-4 h-4" /> Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/10 text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-600"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 flex items-center gap-2 ml-1">
                  <Mail className="w-4 h-4" /> Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/10 text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-600"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpdatingProfile ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Changes
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/10 space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Account Information</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 text-sm">
                <span className="text-gray-500">Member Since</span>
                <span className="text-gray-300 font-mono">
                  {authUser?.createdAt ? authUser.createdAt.split("T")[0] : "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-sm">
                <span className="text-gray-500">Account Status</span>
                <span className="flex items-center gap-2 text-emerald-500 font-medium">
                  <ShieldCheck className="w-4 h-4" /> Active
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;