import React, { useState, useRef, useEffect } from 'react';
import './ChatArea.css';
import ContextMenu from './ContextMenu';
import Response from './Response';
import ChatHistory from './ChatHistory';

const ChatArea = ({ messages, onSendMessage, isSidebarOpen, setIsSidebarOpen }) => {
  const [input, setInput] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const messagesEndRef = useRef(null);
  const attachBtnRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleAttachmentClick = (e) => {
    e.preventDefault();
    const rect = attachBtnRef.current.getBoundingClientRect();
    setMenuPosition({
      x: rect.left,
      y: rect.top - 10,
    });
    setMenuVisible(true);
  };

  const handleMenuItemClick = (item) => {
    let responseMessage = '';

    switch (item.id) {
      case 'photos':
        responseMessage = '📷 Photo & File Upload:\n\nI can help you upload and analyze:\n• Images\n• Documents (PDF, DOC, etc.)\n• Spreadsheets\n• Code files\n• Any document format\n\nPlease attach a file to get started.';
        break;
      case 'take-photo':
        responseMessage = '📸 Camera Mode:\n\nI\'m ready to analyze photos from your camera.\n\nWhat would you like me to do with photos?\n• Identify objects\n• Read text (OCR)\n• Describe scenes\n• Analyze images';
        break;
      case 'screenshot':
        responseMessage = '🖼️ Screenshot Tool:\n\nShare a screenshot and I can:\n• Read text from the screen\n• Identify UI elements\n• Debug interface issues\n• Describe visual content\n• Extract information';
        break;
      case 'google-drive':
        responseMessage = '🔗 Google Drive Integration:\n\nConnect to your Google Drive to:\n• Access your documents\n• Share files directly\n• Collaborate on content\n• Upload from Drive\n• Sync files\n\nClick to authenticate with Google Drive.';
        break;
      case 'create-image':
        responseMessage = '🎨 Create Image:\n\nI can generate images from descriptions.\n\nTry prompts like:\n• "Create a serene landscape with mountains"\n• "Design a modern logo for a tech startup"\n• "Draw a character concept art"\n• "Generate abstract art pattern"\n\nDescribe what you want to see!';
        break;
      case 'thinking':
        responseMessage = '🧠 Thinking Mode:\n\nDeep analysis and reasoning mode activated.\n\nI will:\n• Think step-by-step\n• Show my reasoning\n• Consider multiple perspectives\n• Provide thorough analysis\n• Explain complex concepts\n\nWhat would you like me to think deeply about?';
        break;
      case 'deep-research':
        responseMessage = '🔬 Deep Research Mode:\n\nI\'m conducting deep research on your topic.\n\nThis includes:\n• Comprehensive information gathering\n• Source analysis\n• Fact-checking\n• Drawing connections\n• Expert insights\n• Research summary\n\nWhat topic would you like me to research?';
        break;
      case 'shopping':
        responseMessage = '🛍️ Shopping Research:\n\nI can help you find:\n• Best deals on products\n• Price comparisons\n• Product reviews\n• Store recommendations\n• Latest trends\n• Discount codes\n\nWhat are you looking to shop for?';
        break;
      case 'study':
        responseMessage = '📚 Study and Learn Mode:\n\nLet\'s learn together! I can:\n• Explain concepts\n• Create study guides\n• Generate practice questions\n• Break down complex topics\n• Provide learning resources\n• Create flashcards\n\nWhat subject would you like to study?';
        break;
      case 'web-search':
        responseMessage = '🌐 Web Search:\n\nI can search the web for:\n• Latest news and information\n• Real-time data\n• Current events\n• Trending topics\n• Specific websites\n• Comparisons\n\nWhat would you like me to search for?';
        break;
      case 'canvas':
        responseMessage = '✏️ Canvas Mode:\n\nCreative canvas for:\n• Writing and editing\n• Code writing\n• Document drafting\n• Collaborative editing\n• Real-time suggestions\n• Formatting and styling\n\nStart a new creative project or import existing content.';
        break;
      case 'year-review':
        responseMessage = '📊 Your Year with Surya AI:\n\nLet me create a personalized summary of:\n• Your most asked questions\n• Top conversation topics\n• Learning journey\n• Productivity insights\n• Year in review\n• Custom statistics\n\nGenerating your annual review...';
        break;
      case 'quizzes':
        responseMessage = '📝 Quizzes & Assessments:\n\nTest your knowledge with:\n• Multiple choice quizzes\n• Knowledge assessments\n• Learning progress tracking\n• Difficulty levels\n• Instant feedback\n• Score history\n\nChoose a topic to quiz on!';
        break;
      case 'explore-apps':
        responseMessage = '🚀 Explore Apps & Features:\n\nDiscover more with:\n• Available extensions\n• Third-party integrations\n• Advanced features\n• Productivity tools\n• AI capabilities\n• Custom plugins\n\nExplore what\'s available for you!';
        break;
      default:
        responseMessage = 'Feature selected. What would you like to do?';
    }

    onSendMessage(responseMessage);
  };

  const handleActionClick = (mode) => {
    let responseMessage = '';
    
    switch(mode) {
      case 'ideas':
        responseMessage = '💡 Here are some creative ideas:\n\n• Product innovation ideas\n• Content creation ideas\n• Business growth strategies\n• Personal development ideas\n• Learning new skills\n• Side project ideas';
        break;
      case 'analyze':
        responseMessage = '🔍 I am analyzing your experience:\n\n• Analyze my productivity\n• Review my skills\n• Evaluate my progress\n• Assess my learning journey\n• Analyze market trends\n• Review performance metrics';
        break;
      case 'write':
        responseMessage = '✍️ Select your chat experience:\n\n• Write an article\n• Create a blog post\n• Draft an email\n• Write creative content\n• Create documentation\n• Write code comments';
        break;
      case 'advanced':
        responseMessage = '🚀 Choose your Pro version:\n\n📦 Pro Plan - $20/month\n✓ Advanced AI Analysis\n✓ Priority Support\n✓ 100 Messages/day\n✓ Custom Models\n\n🏢 Enterprise Plan - $99/month\n✓ Unlimited Access\n✓ Dedicated Support\n✓ Custom Integration\n✓ API Access';
        break;
      default:
        break;
    }
    
    onSendMessage(responseMessage);
  };

  return (
    <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      <header className="header">
        <button className="menu-btn" onClick={() => setIsSidebarOpen(true)}>
          ☰
        </button>
        <div className="header-title">
          <span className="dropdown">Surya AI</span>
          <button className="header-btn upgrade">Upgrade to Pro</button>
        </div>
      </header>

      <div className="chat-container">
        {messages.length === 0 ? (
          <div className="welcome-section">
            <div className="glowing-logo">
              <img src="/favicon.png" alt="Surya AI" className="logo-glow" />
            </div>
            <h2>What's on your mind today?</h2>
            <div className="quick-actions">
              <button className="action-btn" onClick={() => handleActionClick('ideas')}>
                💡 Get Ideas
              </button>
              <button className="action-btn" onClick={() => handleActionClick('analyze')}>
                🔍 Analyze
              </button>
              <button className="action-btn" onClick={() => handleActionClick('write')}>
                ✍️ Write
              </button>
              <button className="action-btn" onClick={() => handleActionClick('advanced')}>
                🚀 Advanced Mode
              </button>
            </div>
          </div>
        ) : (
          <div className="messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="message-content">
                  {msg.sender === 'bot' && (
                    <span className="bot-icon">🤖</span>
                  )}
                  <span className="message-text">{msg.text}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}

        <div className="input-section">
          <div className="input-wrapper">
            <button className="input-btn add-file" title="Attach file">
              📎
            </button>
            <input
              type="text"
              placeholder="Ask anything or type '/' for commands..."
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="input-btn send-btn" onClick={handleSend} title="Send">
              ➤
            </button>
          </div>
          <div className="input-footer">
            <span className="mode-indicator">Free Plan • Advanced Mode Available</span>
          </div>
        </div>
        {menuVisible && (
          <ContextMenu
            position={menuPosition}
            onClose={() => setMenuVisible(false)}
            onItemClick={handleMenuItemClick}
          />
        )}
      </div>
    </main>
  );
};

export default ChatArea;