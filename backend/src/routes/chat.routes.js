import express from "express"
import { Router } from "express"
import { sendMessage,getChats,getMessages,deleteChat } from "../controllers/chat.controllers.js"
import { authMiddleware } from "../middleware/auth.middleware.js"

const chatRouter = Router()

chatRouter.post("/message",authMiddleware,sendMessage)
chatRouter.get("/get",authMiddleware,getChats)
chatRouter.get("/:chatId/messages",authMiddleware,getMessages)
chatRouter.delete("/:chatId",authMiddleware,deleteChat)




export default chatRouter