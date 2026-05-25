import {tavily} from "@tavily/core";

const tavilyClient = tavily({
    apiKey: process.env.TAVILY_API_KEY,
}) 

export async function searchInternet({query}){
    const response  = await tavilyClient.search(query,{
        maxResults : 5,
        searchDepth: "advanced"
    })
     console.log(JSON.stringify(response))
    return JSON.stringify(response)
}