import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import ChatHistory from './components/ChatHistory';
import Response from './components/Response';

function App() {
  const [chatsHistory, setChatsHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Initialize chat history from local storage on component mount
  useEffect(() => {
    const savedChats = ChatHistory.initializeChatHistory();
    if (savedChats.length === 0) {
      // Create initial default chats if none exist
      const defaultChats = [
        { id: 1, name: 'Python basics explained', messages: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), archived: false },
        { id: 2, name: 'React hooks tutorial', messages: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), archived: false },
        { id: 3, name: 'CSS flexbox guide', messages: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), archived: false },
        { id: 4, name: 'JavaScript async/await', messages: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), archived: false },
        { id: 5, name: 'Web development tips', messages: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), archived: false },
      ];
      ChatHistory.saveChatHistory(defaultChats);
      setChatsHistory(defaultChats);
    } else {
      setChatsHistory(savedChats);
    }
  }, []);

  // Get current chat name
  const currentChat = chatsHistory.find(chat => chat.id === currentChatId);
  const currentChatName = currentChat ? currentChat.name : 'New Chat';

  const handleNewChat = () => {
    const newChat = ChatHistory.createNewChat(`New Chat ${new Date().toLocaleTimeString()}`);
    
    // Save previous chat if exists
    if (currentChatId !== null) {
      ChatHistory.updateChatMessages(currentChatId, messages);
    }

    // Update state with new chat
    setChatsHistory(ChatHistory.initializeChatHistory());
    setCurrentChatId(newChat.id);
    setMessages([]);
  };

  const handleSelectChat = (chatId) => {
    // Save current chat messages before switching
    if (currentChatId !== null && messages.length > 0) {
      ChatHistory.updateChatMessages(currentChatId, messages);
    }

    // Load selected chat
    const selectedChat = ChatHistory.getChatById(chatId);
    setCurrentChatId(chatId);
    if (selectedChat) {
      setMessages(selectedChat.messages || []);
    } else {
      setMessages([]);
    }
  };

  const handleSendMessage = async (message) => {
    // Add user message
    const newUserMessage = { text: message, sender: 'user', timestamp: new Date().toISOString() };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    // Save user message to chat history
    ChatHistory.addMessageToChat(currentChatId, newUserMessage);

    // Format messages for the API
    const apiMessages = updatedMessages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text
    }));

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server.');
      }

      const data = await response.json();
      const botResponse = {
        text: data.message.content,
        sender: 'bot',
        timestamp: new Date().toISOString()
      };
      
      const finalMessages = [...updatedMessages, botResponse];
      setMessages(finalMessages);
      
      // Save bot response to chat history
      ChatHistory.addMessageToChat(currentChatId, botResponse);
      
    } catch (error) {
      console.error("Error fetching AI response:", error);
      
      // Generate response using Response module
      const responseObj = Response.generateResponse(message);
      const errorResponse = {
        text: responseObj.text,
        sender: 'bot',
        timestamp: new Date().toISOString()
      };
      
      const finalMessages = [...updatedMessages, errorResponse];
      setMessages(finalMessages);
      
      // Save error response to chat history
      ChatHistory.addMessageToChat(currentChatId, errorResponse);
    }
  };

  return (
    <div className="app">
      <Sidebar 
        chatsHistory={chatsHistory}
        currentChatId={currentChatId}
        onNewChat={handleNewChat} 
        onSelectChat={handleSelectChat}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen} 
      />
      <ChatArea 
        currentChatName={currentChatName}
        messages={messages} 
        onSendMessage={handleSendMessage}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
    </div>
  );
}

export default App;