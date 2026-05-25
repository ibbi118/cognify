import api from './api'

export const chatService = {
  sendMessage: async ({ message, chatId }) => {
    const res = await api.post('/chat/message', { message, chatId })
    return res.data
  },

  getHistory: async () => {
    const res = await api.get('/chat/get')
    return res.data
  },

  // Fetch messages for a specific chat
  // Tries /chat/:id/messages first, falls back to /chat/:id
  getMessages: async (chatId) => {
    try {
      const res = await api.get(`/chat/${chatId}/messages`)
      return res.data
    } catch (err) {
      if (err.response?.status === 404) {
        // Fallback: some backends return the full chat object at /chat/:id
        const res = await api.get(`/chat/${chatId}`)
        return res.data
      }
      throw err
    }
  },

  deleteChat: async (chatId) => {
    const res = await api.delete(`/chat/${chatId}`)
    return res.data
  },
}
