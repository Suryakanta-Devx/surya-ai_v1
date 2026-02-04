import React from 'react';

/**
 * Response Component
 * Handles bot responses and generates dynamic responses based on user messages
 * When user sends a message, this component processes it and creates appropriate bot response
 */

const Response = {
  /**
   * Generate bot response based on user message
   * @param {string} userMessage - The message sent by the user
   * @returns {object} - Response object with text and metadata
   */
  generateResponse: (userMessage) => {
    const message = userMessage.toLowerCase().trim();

    // Check for specific keywords and generate responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        text: 'dugduggo! 👋 Hello! I\'m Surya AI, your digital assistant. How can I help you today?',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    if (message.includes('how are you')) {
      return {
        text: 'dugduggo! 😊 I\'m doing great, thanks for asking! I\'m here and ready to help you with anything. What would you like to know?',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    if (message.includes('what is your name') || message.includes('who are you')) {
      return {
        text: 'dugduggo! 🤖 I\'m Surya AI, your intelligent assistant. I\'m here to help you with questions, creative tasks, research, coding, and much more!',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    if (message.includes('help') || message.includes('features')) {
      return {
        text: 'dugduggo! 🚀 Here\'s what I can do for you:\n\n📝 Write & Create\n🔍 Analyze & Research\n💡 Generate Ideas\n📊 Data Analysis\n💻 Code Assistance\n🎨 Creative Tasks\n📚 Learning & Education\n\nWhat would you like help with?',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    if (message.includes('thank') || message.includes('thanks')) {
      return {
        text: 'dugduggo! 🙏 You\'re welcome! Always happy to help. Is there anything else you\'d like to know?',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    if (message.includes('bye') || message.includes('goodbye') || message.includes('see you')) {
      return {
        text: 'dugduggo! 👋 Goodbye! Thanks for chatting with me. Feel free to come back anytime!',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    if (message.includes('dugduggo')) {
      return {
        text: 'dugduggo! 🎉 Haha, I see you! That\'s my signature greeting. Great minds think alike! 😄',
        sender: 'bot',
        timestamp: new Date(),
      };
    }

    // Default response for general queries
    return {
      text: 'dugduggo! 💭 That\'s an interesting question. Let me think about that for you. I\'m processing your request and will provide you with the best answer possible.',
      sender: 'bot',
      timestamp: new Date(),
    };
  },

  /**
   * Get specific category response
   * @param {string} category - The category of response needed
   * @param {string} userMessage - Original user message
   * @returns {object} - Response object
   */
  getCategoryResponse: (category, userMessage) => {
    const responses = {
      greeting: 'dugduggo! 👋 Hello! How can I assist you today?',
      question: 'dugduggo! 🤔 Great question! Let me help you with that.',
      command: 'dugduggo! ✅ I\'m processing your request.',
      error: 'dugduggo! ⚠️ I couldn\'t quite understand that. Could you rephrase your message?',
      default: 'dugduggo! 💬 Thanks for your message!',
    };

    return {
      text: responses[category] || responses.default,
      sender: 'bot',
      timestamp: new Date(),
      category: category,
    };
  },

  /**
   * Generate API response for server integration
   * @param {string} userMessage - User message to send to API
   * @returns {object} - Formatted request object
   */
  formatAPIRequest: (userMessage) => {
    return {
      message: userMessage,
      timestamp: new Date().toISOString(),
      sender: 'user',
    };
  },

  /**
   * Process API response from server
   * @param {object} apiResponse - Response from the API
   * @returns {object} - Processed response object
   */
  processAPIResponse: (apiResponse) => {
    return {
      text: apiResponse.message?.content || 'dugduggo! I received your message but couldn\'t process a response.',
      sender: 'bot',
      timestamp: new Date(),
      raw: apiResponse,
    };
  },
};

export default Response;
