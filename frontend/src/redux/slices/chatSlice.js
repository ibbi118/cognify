import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { chatService } from '../../services/chatService'

export const fetchChatHistory = createAsyncThunk(
  'chat/fetchHistory',
  async (_, { rejectWithValue }) => {
    try {
      const data = await chatService.getHistory()
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load chats')
    }
  }
)

export const fetchChatMessages = createAsyncThunk(
  'chat/fetchMessages',
  async (chatId, { rejectWithValue }) => {
    try {
      const data = await chatService.getMessages(chatId)
      return { chatId, messages: data.messages || data }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load messages')
    }
  }
)

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ message, chatId }, { rejectWithValue }) => {
    try {
      const data = await chatService.sendMessage({ message, chatId })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to send message')
    }
  }
)

export const deleteChat = createAsyncThunk(
  'chat/deleteChat',
  async (chatId, { rejectWithValue }) => {
    try {
      await chatService.deleteChat(chatId)
      return chatId
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete chat')
    }
  }
)

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    chats: [],
    activeChatId: null,
    messages: [],
    isLoading: false,
    isLoadingMessages: false,
    isSending: false,
    isStreaming: false,
    streamingContent: '',
    error: null,
  },
  reducers: {
    setActiveChat(state, action) {
      state.activeChatId = action.payload
      state.error = null
      state.messages = []  // clear immediately — fetchChatMessages will populate
    },
    startNewChat(state) {
      state.activeChatId = null
      state.messages = []
      state.error = null
      state.streamingContent = ''
      state.isStreaming = false
    },
    clearError(state) {
      state.error = null
    },
    appendStreamChunk(state, action) {
      state.isStreaming = true
      state.streamingContent += action.payload
    },
    finalizeStream(state) {
      if (state.streamingContent) {
        state.messages.push({
          _id: Date.now().toString(),
          role: 'assistant',
          content: state.streamingContent,
          createdAt: new Date().toISOString(),
        })
      }
      state.isStreaming = false
      state.streamingContent = ''
    },
    appendSocketMessage(state, action) {
      const msg = action.payload
      const exists = state.messages.find((m) => m._id === msg._id)
      if (!exists) state.messages.push(msg)
    },
    updateChatTitle(state, action) {
      const { chatId, title } = action.payload
      const chat = state.chats.find((c) => c._id === chatId)
      if (chat) chat.title = title
    },
  },
  extraReducers: (builder) => {
    // Fetch history
    builder
      .addCase(fetchChatHistory.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchChatHistory.fulfilled, (state, action) => {
        state.isLoading = false
        state.chats = action.payload.chats || action.payload
      })
      .addCase(fetchChatHistory.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch messages for a specific chat
    builder
      .addCase(fetchChatMessages.pending, (state) => {
        state.isLoadingMessages = true
        state.error = null
      })
      .addCase(fetchChatMessages.fulfilled, (state, action) => {
        state.isLoadingMessages = false
        // Only apply if user hasn't switched to another chat
        if (state.activeChatId === action.payload.chatId) {
          state.messages = action.payload.messages
        }
      })
      .addCase(fetchChatMessages.rejected, (state, action) => {
        state.isLoadingMessages = false
        state.error = action.payload
      })

    // Send message
    builder
      .addCase(sendMessage.pending, (state, action) => {
        state.isSending = true
        state.error = null
        // Optimistically add user message immediately
        const { message } = action.meta.arg
        state.messages.push({
          _id: `temp-${Date.now()}`,
          role: 'user',
          content: message,
          createdAt: new Date().toISOString(),
        })
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isSending = false
        const payload = action.payload

        // Normalize — support multiple backend response shapes
        const chat = payload.chat || payload
        const userMessage = payload.userMessage || null
        const aiMessage = payload.aiMessage || payload.reply || payload.response || null

        if (!chat?._id) return

        // Update or add chat in sidebar
        const existingIndex = state.chats.findIndex((c) => c._id === chat._id)
        if (existingIndex >= 0) {
          state.chats[existingIndex] = { ...state.chats[existingIndex], ...chat }
        } else {
          state.chats.unshift(chat)
        }

        // Always set active chat
        state.activeChatId = chat._id

        // Remove the optimistic temp message
        state.messages = state.messages.filter((m) => !m._id.toString().startsWith('temp-'))

        // If backend returns full messages array, use it as source of truth
        if (chat.messages && chat.messages.length > 0) {
          state.messages = chat.messages
        } else {
          // Otherwise append individually
          if (userMessage) {
            const exists = state.messages.find((m) => m._id === userMessage._id)
            if (!exists) state.messages.push(userMessage)
          }
          if (aiMessage) {
            const exists = state.messages.find(
              (m) => m._id === aiMessage._id || m._id === aiMessage._id?.toString()
            )
            if (!exists) state.messages.push(aiMessage)
          }
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isSending = false
        state.error = action.payload
        // Remove optimistic message on failure
        state.messages = state.messages.filter((m) => !m._id.toString().startsWith('temp-'))
      })

    // Delete chat
    builder.addCase(deleteChat.fulfilled, (state, action) => {
      state.chats = state.chats.filter((c) => c._id !== action.payload)
      if (state.activeChatId === action.payload) {
        state.activeChatId = null
        state.messages = []
      }
    })
  },
})

export const {
  setActiveChat,
  startNewChat,
  clearError,
  appendStreamChunk,
  finalizeStream,
  appendSocketMessage,
  updateChatTitle,
} = chatSlice.actions

export default chatSlice.reducer
