import React, { useState, useEffect } from 'react';

/**
 * ChatHistory Component
 * Manages and stores all chat history in local storage
 * Provides functionality to save, retrieve, update, and manage chat conversations
 */

const ChatHistory = {
  // Local storage key for chat history
  STORAGE_KEY: 'surya_ai_chat_history',
  SETTINGS_KEY: 'surya_ai_chat_settings',

  /**
   * Initialize or get chat history from local storage
   * @returns {array} - Array of chat objects
   */
  initializeChatHistory: () => {
    const stored = localStorage.getItem(ChatHistory.STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing chat history:', error);
        return [];
      }
    }
    return [];
  },

  /**
   * Save entire chat history to local storage
   * @param {array} chats - Array of chat objects to save
   * @returns {boolean} - Success status
   */
  saveChatHistory: (chats) => {
    try {
      localStorage.setItem(ChatHistory.STORAGE_KEY, JSON.stringify(chats));
      return true;
    } catch (error) {
      console.error('Error saving chat history:', error);
      return false;
    }
  },

  /**
   * Get all chats
   * @returns {array} - Array of all chat objects
   */
  getAllChats: () => {
    return ChatHistory.initializeChatHistory();
  },

  /**
   * Get a specific chat by ID
   * @param {number} chatId - The chat ID to retrieve
   * @returns {object|null} - Chat object or null if not found
   */
  getChatById: (chatId) => {
    const chats = ChatHistory.initializeChatHistory();
    return chats.find(chat => chat.id === chatId) || null;
  },

  /**
   * Create a new chat
   * @param {string} chatName - Name of the new chat
   * @returns {object} - Newly created chat object
   */
  createNewChat: (chatName = 'New Chat') => {
    const chats = ChatHistory.initializeChatHistory();
    const newChatId = Math.max(...chats.map(c => c.id), 0) + 1;

    const newChat = {
      id: newChatId,
      name: chatName || `Chat ${new Date().toLocaleTimeString()}`,
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      archived: false,
    };

    chats.unshift(newChat);
    ChatHistory.saveChatHistory(chats);
    return newChat;
  },

  /**
   * Add message to a chat
   * @param {number} chatId - Chat ID to add message to
   * @param {object} message - Message object {text, sender, timestamp}
   * @returns {boolean} - Success status
   */
  addMessageToChat: (chatId, message) => {
    const chats = ChatHistory.initializeChatHistory();
    const chat = chats.find(c => c.id === chatId);

    if (!chat) {
      console.error(`Chat with ID ${chatId} not found`);
      return false;
    }

    const newMessage = {
      ...message,
      timestamp: message.timestamp || new Date().toISOString(),
      id: Date.now() + Math.random(), // Unique message ID
    };

    chat.messages.push(newMessage);
    chat.updatedAt = new Date().toISOString();

    ChatHistory.saveChatHistory(chats);
    return true;
  },

  /**
   * Update chat messages (bulk update)
   * @param {number} chatId - Chat ID to update
   * @param {array} messages - Array of message objects
   * @returns {boolean} - Success status
   */
  updateChatMessages: (chatId, messages) => {
    const chats = ChatHistory.initializeChatHistory();
    const chat = chats.find(c => c.id === chatId);

    if (!chat) {
      console.error(`Chat with ID ${chatId} not found`);
      return false;
    }

    chat.messages = messages.map(msg => ({
      ...msg,
      id: msg.id || Date.now() + Math.random(),
      timestamp: msg.timestamp || new Date().toISOString(),
    }));
    chat.updatedAt = new Date().toISOString();

    ChatHistory.saveChatHistory(chats);
    return true;
  },

  /**
   * Rename a chat
   * @param {number} chatId - Chat ID to rename
   * @param {string} newName - New name for the chat
   * @returns {boolean} - Success status
   */
  renameChat: (chatId, newName) => {
    const chats = ChatHistory.initializeChatHistory();
    const chat = chats.find(c => c.id === chatId);

    if (!chat) {
      console.error(`Chat with ID ${chatId} not found`);
      return false;
    }

    chat.name = newName;
    chat.updatedAt = new Date().toISOString();

    ChatHistory.saveChatHistory(chats);
    return true;
  },

  /**
   * Delete a chat
   * @param {number} chatId - Chat ID to delete
   * @returns {boolean} - Success status
   */
  deleteChat: (chatId) => {
    const chats = ChatHistory.initializeChatHistory();
    const filteredChats = chats.filter(c => c.id !== chatId);

    if (filteredChats.length === chats.length) {
      console.error(`Chat with ID ${chatId} not found`);
      return false;
    }

    ChatHistory.saveChatHistory(filteredChats);
    return true;
  },

  /**
   * Archive a chat (soft delete)
   * @param {number} chatId - Chat ID to archive
   * @returns {boolean} - Success status
   */
  archiveChat: (chatId) => {
    const chats = ChatHistory.initializeChatHistory();
    const chat = chats.find(c => c.id === chatId);

    if (!chat) {
      console.error(`Chat with ID ${chatId} not found`);
      return false;
    }

    chat.archived = true;
    chat.updatedAt = new Date().toISOString();

    ChatHistory.saveChatHistory(chats);
    return true;
  },

  /**
   * Restore an archived chat
   * @param {number} chatId - Chat ID to restore
   * @returns {boolean} - Success status
   */
  restoreChat: (chatId) => {
    const chats = ChatHistory.initializeChatHistory();
    const chat = chats.find(c => c.id === chatId);

    if (!chat) {
      console.error(`Chat with ID ${chatId} not found`);
      return false;
    }

    chat.archived = false;
    chat.updatedAt = new Date().toISOString();

    ChatHistory.saveChatHistory(chats);
    return true;
  },

  /**
   * Get only active chats (not archived)
   * @returns {array} - Array of active chat objects
   */
  getActiveChats: () => {
    const chats = ChatHistory.initializeChatHistory();
    return chats.filter(chat => !chat.archived);
  },

  /**
   * Get only archived chats
   * @returns {array} - Array of archived chat objects
   */
  getArchivedChats: () => {
    const chats = ChatHistory.initializeChatHistory();
    return chats.filter(chat => chat.archived);
  },

  /**
   * Get chats created within a date range
   * @param {string} startDate - ISO string of start date
   * @param {string} endDate - ISO string of end date
   * @returns {array} - Filtered chat objects
   */
  getChatsByDateRange: (startDate, endDate) => {
    const chats = ChatHistory.initializeChatHistory();
    const start = new Date(startDate);
    const end = new Date(endDate);

    return chats.filter(chat => {
      const chatDate = new Date(chat.createdAt);
      return chatDate >= start && chatDate <= end;
    });
  },

  /**
   * Search chats by name or message content
   * @param {string} query - Search query
   * @returns {array} - Matching chat objects
   */
  searchChats: (query) => {
    const chats = ChatHistory.initializeChatHistory();
    const lowerQuery = query.toLowerCase();

    return chats.filter(chat => {
      const nameMatch = chat.name.toLowerCase().includes(lowerQuery);
      const messageMatch = chat.messages.some(msg =>
        msg.text?.toLowerCase().includes(lowerQuery)
      );
      return nameMatch || messageMatch;
    });
  },

  /**
   * Export chat history as JSON
   * @returns {string} - JSON string of chat history
   */
  exportChatHistory: () => {
    const chats = ChatHistory.initializeChatHistory();
    return JSON.stringify(chats, null, 2);
  },

  /**
   * Import chat history from JSON
   * @param {string} jsonData - JSON string to import
   * @returns {boolean} - Success status
   */
  importChatHistory: (jsonData) => {
    try {
      const chats = JSON.parse(jsonData);
      if (!Array.isArray(chats)) {
        throw new Error('Invalid chat history format');
      }
      ChatHistory.saveChatHistory(chats);
      return true;
    } catch (error) {
      console.error('Error importing chat history:', error);
      return false;
    }
  },

  /**
   * Clear all chat history
   * @param {boolean} confirm - Confirmation flag
   * @returns {boolean} - Success status
   */
  clearAllHistory: (confirm = false) => {
    if (!confirm) {
      console.warn('Confirmation required to clear all history');
      return false;
    }

    try {
      localStorage.removeItem(ChatHistory.STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing chat history:', error);
      return false;
    }
  },

  /**
   * Get chat statistics
   * @returns {object} - Statistics object
   */
  getStatistics: () => {
    const chats = ChatHistory.initializeChatHistory();
    let totalMessages = 0;
    let totalChats = chats.length;
    let archivedChats = 0;

    chats.forEach(chat => {
      totalMessages += chat.messages.length;
      if (chat.archived) archivedChats++;
    });

    return {
      totalChats,
      activeChats: totalChats - archivedChats,
      archivedChats,
      totalMessages,
      averageMessagesPerChat:
        totalChats > 0 ? (totalMessages / totalChats).toFixed(2) : 0,
    };
  },

  /**
   * Export specific chat as JSON file
   * @param {number} chatId - Chat ID to export
   * @returns {string} - JSON string of the chat
   */
  exportChatAsFile: (chatId) => {
    const chat = ChatHistory.getChatById(chatId);
    if (!chat) {
      console.error(`Chat with ID ${chatId} not found`);
      return null;
    }
    return JSON.stringify(chat, null, 2);
  },

  /**
   * Sync chat history with server (for cloud backup)
   * @param {string} userId - User ID for server sync
   * @returns {Promise} - Server response
   */
  syncWithServer: async (userId) => {
    try {
      const chatHistory = ChatHistory.initializeChatHistory();
      const response = await fetch('http://localhost:3001/api/sync-chat-history', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          chatHistory,
          syncedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to sync with server');
      }

      return await response.json();
    } catch (error) {
      console.error('Error syncing chat history:', error);
      return null;
    }
  },
};

/**
 * React Hook for using ChatHistory in components
 * @returns {object} - Chat history methods and state
 */
export const useChatHistory = () => {
  const [chats, setChats] = useState(ChatHistory.initializeChatHistory());

  useEffect(() => {
    // Update chats whenever localStorage changes
    const interval = setInterval(() => {
      setChats(ChatHistory.initializeChatHistory());
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return {
    chats,
    refreshChats: () => setChats(ChatHistory.initializeChatHistory()),
    ...ChatHistory,
  };
};

export default ChatHistory;
