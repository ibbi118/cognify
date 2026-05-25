import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatMistralAI } from "@langchain/mistralai";
import { AIMessage, HumanMessage, SystemMessage,tool,createAgent } from "langchain";
import { searchInternet } from "./tavily.service.js";
import * as z from "zod";

const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-3-flash-preview",
  apiKey: process.env.GEMINI_KEY
});

const mistralModel = new ChatMistralAI({
model: "mistral-small-latest",
apiKey: process.env.MISTRAL_KEY
});


const searchTool = tool(
    searchInternet,{
        name : "searchInternet",
        description : "Use this tool to search the internet for relevant information. Input should be a search query string.",
        inputSchema : z.object({
           query : z.string().describe("The search query string to find relevant information on the internet.")
        })
    }
)


const agent = createAgent({
    model : geminiModel,
    tools : [searchTool],
})



export async function generateResponse(message){
const response = await agent.invoke({
  messages: [
    new SystemMessage(
            "You are a helpful assistant. If you don't know the answer, use the searchInternet tool."
    ),
    ...message.map(msg => {
      if (msg.role === "user") return new HumanMessage(msg.content);
      if (msg.role === "ai") return new AIMessage(msg.content);
      return null;
    }).filter(Boolean)
  ]
});

// Get the last message from the array
const lastMessage = response.messages[response.messages.length - 1];

console.log("Agent response:", lastMessage.text);
return lastMessage.text;

}

export async function generateTitle(message){
    const response = await mistralModel.invoke([
        new SystemMessage(`You are a helpful assistant that generates concise and descriptive titles for given messages. The title should capture the essence of the message in a few words.`),
        new HumanMessage(`Generate a title for the following message: ${message}`)
    ])

    return response.text
}