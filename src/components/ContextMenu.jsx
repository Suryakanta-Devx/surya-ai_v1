import React, { useEffect, useRef } from 'react';
import './ContextMenu.css';

const ContextMenu = ({ position, onClose, onItemClick }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const menuItems = [
    { id: 'photos', label: 'Add photos & files', icon: '📷' },
    { id: 'take-photo', label: 'Take photo', icon: '📸' },
    { id: 'screenshot', label: 'Take screenshot', icon: '🖼️' },
    { id: 'google-drive', label: 'Add from Google Drive', icon: '🔗' },
    { id: 'create-image', label: 'Create image', icon: '🎨' },
    { id: 'thinking', label: 'Thinking', icon: '🧠' },
    { id: 'deep-research', label: 'Deep research', icon: '🔬' },
    { id: 'shopping', label: 'Shopping research', icon: '🛍️' },
    { id: 'study', label: 'Study and learn', icon: '📚' },
    { id: 'web-search', label: 'Web search', icon: '🌐' },
    { id: 'canvas', label: 'Canvas', icon: '✏️' },
    { id: 'year-review', label: 'Your Year with ChatGPT', icon: '📊' },
    { id: 'quizzes', label: 'Quizzes', icon: '📝' },
    { id: 'explore-apps', label: 'Explore apps', icon: '🚀' },
  ];

  const handleItemClick = (item) => {
    onItemClick(item);
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{
        top: `${position.y}px`,
        left: `${position.x}px`,
      }}
    >
      {menuItems.map((item) => (
        <button
          key={item.id}
          className="menu-item"
          onClick={() => handleItemClick(item)}
          title={item.label}
        >
          <span className="menu-icon">{item.icon}</span>
          <span className="menu-label">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ContextMenu;
