import express from "express";
import { checkAuth as protectRoute } from "../middlewares/authMiddleware.js";
import {login, logout, signup, updateProfile, checkAuth} from "../controllers/authController.js";

const route = express.Router();

route.post("/signup", signup);
route.post("/login", login);
route.post("/logout", logout);

route.get("/checkauth", protectRoute, checkAuth); 

route.post("/update-profile", protectRoute, updateProfile);

export default route;