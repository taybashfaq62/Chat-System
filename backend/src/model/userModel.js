import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      required: [true, "Email is required"],
    },
    username: {
      type: String,
      trim: true, 
      lowercase: true,
      required: [true, "Username is required"],
    },
    password: {
      type: String,
      trim: true,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"]
    },
    profilePic: {
      type: String,
      default: "",
    }
  }, {timestamps: true}
)

const User = mongoose.model("User", userSchema)
export default User