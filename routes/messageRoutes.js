import express from "express";
import MessageController from "../controllers/messageController.js";

const router = express.Router();

router.post("/send", MessageController.send);
router.get("/:userA/:userB", MessageController.getMessages);
router.get("/top/sender", MessageController.getTopSender);

export default router;
