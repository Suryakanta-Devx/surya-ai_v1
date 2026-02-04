import React, { useState } from 'react';
import './Sidebar.css';

const Sidebar = ({ chatsHistory, currentChatId, onNewChat, onSelectChat, isOpen, setIsOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chatsHistory.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNewChat = () => {
    onNewChat();
    setSearchTerm('');
  };

  const handleSelectChat = (chatId) => {
    onSelectChat(chatId);
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={() => setIsOpen(false)}></div>

      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <button
          className="close-btn"
          onClick={() => setIsOpen(false)}
          title="Close Sidebar"
        >
          {'◀'}
        </button>

        <div className={`sidebar-content ${isOpen ? 'visible' : 'hidden'}`}>
          <div className="logo-section">
            <img src="/favicon.png" alt="Surya AI Logo" className="logo-image" />
            <h1>Surya AI</h1>
          </div>

          <div className="nav-section">
            <button className="new-chat" onClick={handleNewChat}>
              + New chat
            </button>
            <input
              type="text"
              placeholder="Search chats"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="chats-list">
            {filteredChats.length > 0 ? (
              filteredChats.map((chat) => (
                <div
                  key={chat.id}
                  className={`chat-item ${currentChatId === chat.id ? 'active' : ''}`}
                  onClick={() => handleSelectChat(chat.id)}
                >
                  {chat.name}
                </div>
              ))
            ) : (
              <div className="no-chats">No chats found</div>
            )}
          </div>

          <div className="user-section">
            <div className="user-info">
              <span>Suryakant Senapati</span>
              <span className="badge">Free</span>
            </div>
            <button className="upgrade-btn">Upgrade</button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;