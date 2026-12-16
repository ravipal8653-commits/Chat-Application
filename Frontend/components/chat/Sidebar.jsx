import React, { useState } from 'react';
import { 
  Search, 
  MessageSquarePlus, 
  MoreVertical, 
  CircleDashed, 
  Users, 
  Pin, 
  Check, 
  CheckCheck, 
  LogOut, 
  Settings, 
  Filter,
  User,
  Camera,
  Info,
  Edit3,
  Plus
} from 'lucide-react';
import Avatar from '../common/Avatar';

export default function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  currentUser,
  onOpenNewChat,
  onOpenSettings,
  onOpenStatusHub,
  onOpenCreateStatus,
  onLogout,
  searchQuery,
  setSearchQuery,
  isMobileOpen,
  onCloseMobile,
  myStatuses = []
}) {
  const [filterType, setFilterType] = useState('all'); // 'all', 'unread', 'groups'
  const [showMenu, setShowMenu] = useState(false);

  const hasMyStatus = myStatuses && myStatuses.length > 0;

  // Filter conversations based on search and active tab
  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (conv.messages && conv.messages.some(m => m.content.toLowerCase().includes(searchQuery.toLowerCase())));
    
    if (!matchesSearch) return false;

    if (filterType === 'all') return true;
    if (filterType === 'unread') return (conv.unread || 0) > 0;
    if (filterType === 'groups') return conv.type === 'group' || conv.type === 'channel';
    return true;
  });

  return (
    <aside className={`wa-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
      {/* WhatsApp Web Top Header */}
      <div className="wa-sidebar-header">
        <div 
          className="wa-user-avatar-btn"
          onClick={() => onOpenSettings('profile')}
          title="Profile & Settings"
        >
          <Avatar
            src={currentUser?.avatar}
            name={currentUser?.name || 'User'}
            size={40}
            showOnline
            isOnline={currentUser?.status === 'online'}
          />
        </div>

        <div className="wa-header-actions">
          {/* Status/Stories icon */}
          <button
            type="button"
            className="wa-icon-btn wa-status-header-btn"
            onClick={onOpenStatusHub || (() => onOpenSettings('status'))}
            title="Status & Stories (View & Post)"
          >
            <CircleDashed size={20} />
            {hasMyStatus && <span className="wa-header-status-indicator" />}
          </button>

          {/* Communities icon */}
          <button
            type="button"
            className="wa-icon-btn"
            onClick={onOpenNewChat}
            title="Communities & Groups"
          >
            <Users size={20} />
          </button>

          {/* New Chat icon */}
          <button
            type="button"
            className="wa-icon-btn"
            onClick={onOpenNewChat}
            title="New Chat"
          >
            <MessageSquarePlus size={20} />
          </button>

          {/* 3-dots Menu */}
          <div className="wa-menu-anchor">
            <button
              type="button"
              className="wa-icon-btn"
              onClick={() => setShowMenu(!showMenu)}
              title="Menu"
            >
              <MoreVertical size={20} />
            </button>

            {showMenu && (
              <div className="wa-dropdown-menu animate-pop" onMouseLeave={() => setShowMenu(false)}>
                <button
                  type="button"
                  className="wa-dropdown-item"
                  onClick={() => { onOpenNewChat(); setShowMenu(false); }}
                >
                  <MessageSquarePlus size={16} className="text-whatsapp-green" />
                  <span>New chat</span>
                </button>
                <button
                  type="button"
                  className="wa-dropdown-item"
                  onClick={() => { 
                    if (onOpenCreateStatus) onOpenCreateStatus('text');
                    else onOpenSettings('status');
                    setShowMenu(false); 
                  }}
                >
                  <CircleDashed size={16} className="text-whatsapp-green" />
                  <span>Send a Status</span>
                </button>
                <button
                  type="button"
                  className="wa-dropdown-item"
                  onClick={() => { onOpenSettings('bio'); setShowMenu(false); }}
                >
                  <Info size={16} className="text-whatsapp-green" />
                  <span>Change Bio / About</span>
                </button>
                <button
                  type="button"
                  className="wa-dropdown-item"
                  onClick={() => { onOpenSettings('profile'); setShowMenu(false); }}
                >
                  <Camera size={16} />
                  <span>Change Profile Photo</span>
                </button>
                <button
                  type="button"
                  className="wa-dropdown-item"
                  onClick={() => { onOpenSettings('theme'); setShowMenu(false); }}
                >
                  <Settings size={16} />
                  <span>Settings & Theme</span>
                </button>
                <div className="wa-dropdown-divider" />
                <button
                  type="button"
                  className="wa-dropdown-item wa-danger-item"
                  onClick={() => { onLogout(); setShowMenu(false); }}
                >
                  <LogOut size={16} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* WhatsApp Search Bar & Filter */}
      <div className="wa-search-section">
        <div className="wa-search-box">
          <Search size={16} className="wa-search-icon" />
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="wa-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="wa-clear-search"
              onClick={() => setSearchQuery('')}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Filter Chips (All, Unread, Groups) */}
      <div className="wa-filter-chips">
        <button
          type="button"
          className={`wa-chip-btn ${filterType === 'all' ? 'active' : ''}`}
          onClick={() => setFilterType('all')}
        >
          All
        </button>
        <button
          type="button"
          className={`wa-chip-btn ${filterType === 'unread' ? 'active' : ''}`}
          onClick={() => setFilterType('unread')}
        >
          Unread
        </button>
        <button
          type="button"
          className={`wa-chip-btn ${filterType === 'groups' ? 'active' : ''}`}
          onClick={() => setFilterType('groups')}
        >
          Groups
        </button>
      </div>

      {/* Conversation List (Ordered: Robi, Sourav, Arka, Pathik, Rishav, etc.) */}
      <div className="wa-chat-list custom-scroll">
        {filteredConversations.length === 0 ? (
          <div className="wa-empty-list">
            <p>No chats found</p>
            <button
              type="button"
              className="wa-start-chat-btn"
              onClick={onOpenNewChat}
            >
              Start New Chat
            </button>
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const isActive = conv.id === activeConversationId;
            const lastMsg = conv.messages && conv.messages.length > 0
              ? conv.messages[conv.messages.length - 1]
              : null;
            const isMe = lastMsg && (lastMsg.senderId === currentUser?.id || lastMsg.senderName === 'You');

            return (
              <div
                key={conv.id}
                className={`wa-chat-item ${isActive ? 'active' : ''} ${conv.unread > 0 ? 'unread-item' : ''}`}
                onClick={() => {
                  onSelectConversation(conv.id);
                  if (onCloseMobile) onCloseMobile();
                }}
              >
                {/* Contact Avatar with Online Dot */}
                <div className="wa-item-avatar-wrap">
                  <Avatar
                    src={conv.avatar}
                    name={conv.name}
                    size={48}
                    showOnline={conv.type === 'dm'}
                    isOnline={conv.status === 'online'}
                  />
                </div>

                {/* Chat Item Details */}
                <div className="wa-item-details">
                  <div className="wa-item-top">
                    <span className="wa-item-name">{conv.name}</span>
                    <span className={`wa-item-time ${conv.unread > 0 ? 'unread-time' : ''}`}>
                      {lastMsg ? lastMsg.timestamp : conv.lastMessageTime}
                    </span>
                  </div>

                  <div className="wa-item-bottom">
                    <div className="wa-item-preview">
                      {/* Checkmarks if message was sent by current user */}
                      {isMe && (
                        <span className="wa-receipt-icon">
                          {lastMsg.status === 'seen' ? (
                            <CheckCheck size={16} className="wa-ticks-seen" title="Seen" />
                          ) : lastMsg.status === 'delivered' ? (
                            <CheckCheck size={16} className="wa-ticks-delivered" title="Delivered" />
                          ) : (
                            <Check size={16} className="wa-ticks-sent" title="Sent" />
                          )}
                        </span>
                      )}

                      <span className="wa-preview-text">
                        {lastMsg ? lastMsg.content : 'No messages yet'}
                      </span>
                    </div>

                    <div className="wa-item-badges">
                      {conv.pinned && <Pin size={13} className="wa-pinned-icon" />}
                      {conv.unread > 0 && (
                        <span className="wa-unread-badge">{conv.unread}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* User Bio & Profile Bar at bottom */}
      <div 
        className="wa-sidebar-bottom-bar" 
        onClick={() => onOpenSettings('bio')} 
        title="Click to edit Bio / About or profile"
      >
        <div className="wa-bottom-profile">
          <Avatar
            src={currentUser?.avatar}
            name={currentUser?.name || 'You'}
            size={38}
            showOnline
            isOnline={currentUser?.status === 'online'}
          />
          <div className="wa-bottom-info">
            <div className="wa-bottom-name-row">
              <span className="wa-bottom-name">{currentUser?.name || 'You'}</span>
              <Edit3 size={12} className="wa-edit-bio-hint-icon" />
            </div>
            <div className="wa-bottom-status" title={currentUser?.about || currentUser?.customStatus}>
              {currentUser?.about || currentUser?.customStatus || 'Hey there! I am using NexTalk.'}
            </div>
          </div>
        </div>

        <div className="wa-bottom-actions">
          <button
            type="button"
            className="wa-bottom-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (onOpenCreateStatus) onOpenCreateStatus('text');
              else onOpenSettings('status');
            }}
            title="Send a Status"
          >
            <CircleDashed size={16} />
          </button>
          <button
            type="button"
            className="wa-bottom-btn"
            onClick={(e) => { e.stopPropagation(); onOpenSettings('bio'); }}
            title="Change Bio & Settings"
          >
            <Settings size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
