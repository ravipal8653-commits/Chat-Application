import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, 
  Phone, 
  Video, 
  Search, 
  MoreVertical, 
  Lock, 
  X,
  Sparkles,
  Users
} from 'lucide-react';
import MessageItem from './MessageItem';
import ChatInput from './ChatInput';
import Avatar from '../common/Avatar';

export default function ChatArea({
  conversation,
  currentUser,
  onSendMessage,
  onReact,
  onDeleteMessage,
  typingUsers,
  onToggleDrawer,
  isDrawerOpen,
  onOpenMobileSidebar,
  onStartCall,
  addToast
}) {
  const [replyingTo, setReplyingTo] = useState(null);
  const [searchInChat, setSearchInChat] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const isGroup = conversation?.type === 'group' || conversation?.type === 'channel';
  const isAI = conversation?.type === 'ai';
  const isTyping = typingUsers && typingUsers[conversation?.id];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages, typingUsers]);

  if (!conversation) {
    return (
      <main className="wa-chat-area wa-empty-main">
        <div className="wa-empty-screen-inner animate-fade-in">
          <div className="wa-empty-graphic">
            <Lock size={48} className="text-whatsapp-green" />
          </div>
          <h2>NexTalk Web</h2>
          <p>Send and receive messages without keeping your phone online.</p>
          <div className="wa-end-to-end-tag">
            <Lock size={12} />
            <span>End-to-end encrypted</span>
          </div>
        </div>
      </main>
    );
  }

  // Filter messages by in-chat search
  const displayedMessages = (conversation.messages || []).filter(msg => {
    if (!searchInChat.trim()) return true;
    return msg.content.toLowerCase().includes(searchInChat.toLowerCase());
  });

  return (
    <main className="wa-chat-area">
      {/* WhatsApp Chat Top Header */}
      <header className="wa-chat-header">
        <div className="wa-header-left">
          <button
            type="button"
            className="wa-mobile-sidebar-toggle"
            onClick={onOpenMobileSidebar}
            aria-label="Open chat list"
          >
            <Menu size={20} />
          </button>

          <div className="wa-header-contact-info" onClick={onToggleDrawer}>
            <Avatar
              src={conversation.avatar}
              name={conversation.name}
              size={40}
              showOnline={conversation.type === 'dm'}
              isOnline={conversation.status === 'online'}
            />

            <div className="wa-header-meta">
              <span className="wa-header-name">{conversation.name}</span>
              <span className="wa-header-status-line">
                {isTyping ? (
                  <span className="wa-typing-text">typing...</span>
                ) : isAI ? (
                  <span>Meta AI • online</span>
                ) : isGroup ? (
                  <span>{conversation.badge || '5 members'}</span>
                ) : conversation.status === 'online' ? (
                  <span className="wa-status-online">online</span>
                ) : (
                  <span>{conversation.lastSeen ? `last seen ${conversation.lastSeen}` : 'offline'}</span>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* WhatsApp Header Right Actions (Video, Voice, Search, Menu) */}
        <div className="wa-header-actions">
          {/* Search box */}
          {isSearchOpen ? (
            <div className="wa-inchat-search-box animate-slide-left">
              <Search size={14} className="wa-search-icon" />
              <input
                type="text"
                placeholder="Search..."
                value={searchInChat}
                onChange={(e) => setSearchInChat(e.target.value)}
                autoFocus
              />
              <button
                type="button"
                className="wa-search-close"
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchInChat('');
                }}
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="wa-header-btn"
              onClick={() => setIsSearchOpen(true)}
              title="Search in chat"
            >
              <Search size={18} />
            </button>
          )}

          {/* Video & Voice Calling */}
          {!isAI && (
            <>
              <button
                type="button"
                className="wa-header-btn"
                onClick={() => onStartCall('video', conversation)}
                title="Video Call"
              >
                <Video size={18} />
              </button>
              <button
                type="button"
                className="wa-header-btn"
                onClick={() => onStartCall('audio', conversation)}
                title="Voice Call"
              >
                <Phone size={18} />
              </button>
            </>
          )}

          <button
            type="button"
            className={`wa-header-btn ${isDrawerOpen ? 'active' : ''}`}
            onClick={onToggleDrawer}
            title="Contact Info"
          >
            <MoreVertical size={18} />
          </button>
        </div>
      </header>

      {/* WhatsApp Message Feed with Chat Doodle Background */}
      <div className="wa-messages-container custom-scroll">
        <div className="wa-messages-inner">
          {/* Encrypted Notice Pill */}
          <div className="wa-encryption-notice">
            <Lock size={12} />
            <span>Messages are end-to-end encrypted. No one outside of this chat can read or listen to them.</span>
          </div>

          {/* Message List */}
          {displayedMessages.map((msg) => (
            <MessageItem
              key={msg.id}
              message={msg}
              currentUser={currentUser}
              recipient={conversation}
              onReact={onReact}
              onReply={(m) => setReplyingTo(m)}
              onDelete={onDeleteMessage}
              onCopy={(notice) => {
                addToast({
                  type: 'info',
                  title: 'Copied',
                  message: notice
                });
              }}
              isAI={msg.senderId === 'ai'}
            />
          ))}

          {/* Typing Bubble */}
          {isTyping && (
            <div className="wa-typing-bubble-row animate-fade-in">
              <div className="wa-typing-bubble">
                <div className="wa-typing-dots">
                  <span className="dot dot-1" />
                  <span className="dot dot-2" />
                  <span className="dot dot-3" />
                </div>
                <span className="wa-typing-bubble-label">
                  {conversation.name.split(' ')[0]} is typing...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* WhatsApp Input Bar */}
      <ChatInput
        onSendMessage={onSendMessage}
        replyingTo={replyingTo}
        onCancelReply={() => setReplyingTo(null)}
        isAI={isAI}
        conversationName={conversation.name}
      />
    </main>
  );
}
