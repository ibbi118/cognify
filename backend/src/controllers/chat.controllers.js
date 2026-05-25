import { generateResponse, generateTitle } from "../services/ai.services.js"
import  chatModel  from "../models/chat.models.js"
import messageModel from "../models/message.models.js"

export async function sendMessage(req, res, next) {

    try {

        const { message, chat: chatId } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required"
            });
        }

        let title;
        let chat;

        // Create new chat
        if (!chatId) {

            title = await generateTitle(message);

            chat = await chatModel.create({
                user: req.user.id,
                title
            });
        }

        // Save user message
        const userMessage = await messageModel.create({
            chat: chatId || chat._id,
            content: message,
            role: "user"
        });

        // Get all messages
        const messages = await messageModel
            .find({ chat: chatId || chat._id })
            .sort({ createdAt: 1 });

        // AI response
        const aiResponse = await generateResponse(messages);

        // Save AI message
        const aiMessage = await messageModel.create({
            chat: chatId || chat._id,
            content: aiResponse,
            role: "ai"
        });

        return res.status(201).json({
            success: true,
            chat: chat || null,
            messages: [userMessage, aiMessage]
        });

    } catch (error) {
        next(error);
    }
}


export async function getChats(req,res){

    const chats = await chatModel.find({user : req.user.id})
    res.status(200).json({
        chats
    })
}

export async function getMessages(req,res){

    const {chatId} = req.params
    const messages = await messageModel.find({chat : chatId})
    res.status(200).json({
        messages
    })
}

export async function deleteChat(req,res){  
    const {chatId} = req.params
    await chatModel.findByIdAndDelete(chatId)
    await messageModel.deleteMany({chat : chatId})
    res.status(200).json({
        message : "Chat deleted successfully"
    })
}