import express from "express";
import { checkAuth } from "../middlewares/authMiddleware.js";
import {contactsForSidebar, getMessages, sendMessage} from "../controllers/messageController.js";

const router = express.Router(); 

router.get("/users", checkAuth, contactsForSidebar);
  
router.get("/:id", checkAuth, getMessages);

router.post("/send/:id", checkAuth, sendMessage);

export default router;
