import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Camera, 
  MoreVertical, 
  MessageSquare, 
  Phone, 
  Video, 
  ArrowLeft, 
  Smile, 
  Paperclip, 
  Mic, 
  Send, 
  Check, 
  CheckCheck, 
  LogOut, 
  Settings, 
  CircleDashed, 
  PhoneCall, 
  PhoneIncoming, 
  PhoneOutgoing, 
  Plus, 
  Sparkles,
  Lock,
  ThumbsUp,
  X,
  Edit2,
  Edit3,
  Image as ImageIcon,
  Info
} from 'lucide-react';
import Avatar from '../common/Avatar';
import MessageItem from './MessageItem';
import { DEMO_ACCOUNTS, QUICK_PROMPTS } from '../../data/initialData';

export default function PhoneWhatsAppView({
  conversations,
  activeConversationId,
  onSelectConversation,
  currentUser,
  onSendMessage,
  onSendLike,
  onReact,
  onDeleteMessage,
  typingUsers,
  onOpenSettings,
  onOpenNewChat,
  onLogout,
  onStartCall,
  addToast,
  myStatuses = [],
  contactsStatuses = [],
  onOpenCreateStatus,
  onViewStatus,
  onDeleteMyStatus,
  onReplyStatus
}) {
  // Tabs: 'chats' | 'status' | 'calls'
  const [activeTab, setActiveTab] = useState('chats');
  const [isInsideChat, setIsInsideChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [inputText, setInputText] = useState('');

  const messagesEndRef = useRef(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const isTyping = typingUsers && typingUsers[activeConversation?.id];
  const hasMyStatus = myStatuses && myStatuses.length > 0;
  const latestMyStatus = hasMyStatus ? myStatuses[myStatuses.length - 1] : null;

  // Auto scroll in chat
  useEffect(() => {
    if (isInsideChat) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeConversation?.messages, isInsideChat, isTyping]);

  const handleOpenChat = (convId) => {
    onSelectConversation(convId);
    setIsInsideChat(true);
  };

  const handleBackToList = () => {
    setIsInsideChat(false);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage({
      content: inputText.trim(),
      replyTo: null
    });
    setInputText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Filtered conversations
  const filteredConversations = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (c.messages && c.messages.some(m => m.content.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="phone-whatsapp-outer">
      {/* Smartphone Hardware Frame */}
      <div className="smartphone-bezel animate-pop">
        {/* Phone Top Notch / Speaker */}
        <div className="phone-notch">
          <div className="speaker-earpiece" />
          <div className="front-camera-lens" />
        </div>

        {/* Status Bar */}
        <div className="phone-status-bar">
          <span className="status-time">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <div className="status-icons-right">
            <span className="status-signal">📶</span>
            <span className="status-wifi">📡</span>
            <span className="status-battery">🔋 100%</span>
          </div>
        </div>

        {/* Phone WhatsApp Inner App */}
        <div className="phone-app-screen">
          {!isInsideChat ? (
            /* ==========================================================================
               PHONE SCREEN: CHATS / STATUS / CALLS TABS VIEW
               ========================================================================== */
            <div className="phone-home-view">
              {/* WhatsApp Green App Bar */}
              <div className="phone-app-bar">
                {isSearching ? (
                  <div className="phone-search-bar animate-slide-left">
                    <button
                      type="button"
                      className="phone-bar-btn"
                      onClick={() => { setIsSearching(false); setSearchQuery(''); }}
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                    />
                  </div>
                ) : (
                  <>
                    <div className="phone-app-title">NexTalk</div>
                    <div className="phone-app-actions">
                      <button
                        type="button"
                        className="phone-bar-btn"
                        onClick={() => onOpenCreateStatus ? onOpenCreateStatus('image') : onOpenSettings()}
                        title="Camera / Send Photo Status"
                      >
                        <Camera size={19} />
                      </button>
                      <button
                        type="button"
                        className="phone-bar-btn"
                        onClick={() => setIsSearching(true)}
                        title="Search"
                      >
                        <Search size={19} />
                      </button>
                      
                      {/* 3-dots Menu */}
                      <div className="phone-menu-anchor">
                        <button
                          type="button"
                          className="phone-bar-btn"
                          onClick={() => setShowMenu(!showMenu)}
                          title="More options"
                        >
                          <MoreVertical size={19} />
                        </button>

                        {showMenu && (
                          <div className="phone-dropdown-menu animate-pop" onMouseLeave={() => setShowMenu(false)}>
                            <button
                              type="button"
                              className="phone-menu-item"
                              onClick={() => { onOpenNewChat(); setShowMenu(false); }}
                            >
                              <MessageSquare size={14} className="inline-icon text-whatsapp-green" />
                              <span>New group</span>
                            </button>
                            <button
                              type="button"
                              className="phone-menu-item"
                              onClick={() => { 
                                if (onOpenCreateStatus) onOpenCreateStatus('text');
                                setShowMenu(false); 
                              }}
                            >
                              <CircleDashed size={14} className="inline-icon text-whatsapp-green" />
                              <span>Send a Status</span>
                            </button>
                            <button
                              type="button"
                              className="phone-menu-item"
                              onClick={() => { onOpenSettings('bio'); setShowMenu(false); }}
                            >
                              <Info size={14} className="inline-icon text-whatsapp-green" />
                              <span>Change Bio / About</span>
                            </button>
                            <button
                              type="button"
                              className="phone-menu-item"
                              onClick={() => { onOpenSettings('profile'); setShowMenu(false); }}
                            >
                              <Settings size={14} className="inline-icon" />
                              <span>Settings</span>
                            </button>
                            <div className="phone-menu-divider" />
                            <button
                              type="button"
                              className="phone-menu-item text-danger"
                              onClick={() => { onLogout(); setShowMenu(false); }}
                            >
                              <LogOut size={14} className="inline-icon" />
                              <span>Log out</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Navigation Tabs (CHATS / STATUS / CALLS) */}
              <div className="phone-nav-tabs">
                <button
                  type="button"
                  className={`phone-tab ${activeTab === 'chats' ? 'active' : ''}`}
                  onClick={() => setActiveTab('chats')}
                >
                  <span>CHATS</span>
                  <span className="phone-tab-count">5</span>
                </button>
                <button
                  type="button"
                  className={`phone-tab ${activeTab === 'status' ? 'active' : ''}`}
                  onClick={() => setActiveTab('status')}
                >
                  <span>STATUS</span>
                  {contactsStatuses.length > 0 && <span className="phone-status-dot" />}
                </button>
                <button
                  type="button"
                  className={`phone-tab ${activeTab === 'calls' ? 'active' : ''}`}
                  onClick={() => setActiveTab('calls')}
                >
                  <span>CALLS</span>
                </button>
              </div>

              {/* Tab Content */}
              <div className="phone-tab-body custom-scroll">
                {/* =========================================================================
                    TAB 1: CHATS LIST
                    ========================================================================= */}
                {activeTab === 'chats' && (
                  <div className="phone-chat-list">
                    {filteredConversations.map((conv) => {
                      const lastMsg = conv.messages && conv.messages.length > 0
                        ? conv.messages[conv.messages.length - 1]
                        : null;
                      const isMe = lastMsg && (lastMsg.senderId === currentUser?.id || lastMsg.senderName === 'You');

                      return (
                        <div
                          key={conv.id}
                          className="phone-chat-item"
                          onClick={() => handleOpenChat(conv.id)}
                        >
                          <div className="phone-chat-avatar-wrap">
                            <Avatar
                              src={conv.avatar}
                              name={conv.name}
                              size={48}
                              showOnline={conv.type === 'dm'}
                              isOnline={conv.status === 'online'}
                            />
                          </div>

                          <div className="phone-chat-details">
                            <div className="phone-chat-top-row">
                              <span className="phone-chat-name">{conv.name}</span>
                              <span className={`phone-chat-time ${conv.unread > 0 ? 'unread-green' : ''}`}>
                                {lastMsg ? lastMsg.timestamp : conv.lastMessageTime}
                              </span>
                            </div>

                            <div className="phone-chat-bottom-row">
                              <div className="phone-chat-snippet">
                                {isMe && (
                                  <span className="phone-receipt-tick">
                                    {lastMsg.status === 'seen' ? (
                                      <CheckCheck size={16} className="wa-ticks-seen" />
                                    ) : lastMsg.status === 'delivered' ? (
                                      <CheckCheck size={16} className="wa-ticks-delivered" />
                                    ) : (
                                      <Check size={16} className="wa-ticks-sent" />
                                    )}
                                  </span>
                                )}
                                <span className="phone-snippet-text">
                                  {lastMsg ? lastMsg.content : 'Tap to start messaging'}
                                </span>
                              </div>

                              {conv.unread > 0 && (
                                <span className="phone-unread-badge">{conv.unread}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* =========================================================================
                    TAB 2: STATUS STORIES
                    ========================================================================= */}
                {activeTab === 'status' && (
                  <div className="phone-status-view">
                    {/* User's own status row */}
                    <div className="phone-status-row my-status-row">
                      <div
                        className={`status-avatar-ring ${hasMyStatus ? 'story-active' : ''}`}
                        onClick={() => {
                          if (hasMyStatus && onViewStatus) {
                            onViewStatus({
                              userId: currentUser?.id,
                              userName: currentUser?.name || 'You',
                              userAvatar: currentUser?.avatar,
                              statuses: myStatuses
                            }, true);
                          } else if (onOpenCreateStatus) {
                            onOpenCreateStatus('text');
                          }
                        }}
                      >
                        <Avatar
                          src={currentUser?.avatar}
                          name={currentUser?.name || 'You'}
                          size={50}
                        />
                        {!hasMyStatus && (
                          <span className="add-status-plus">
                            <Plus size={12} />
                          </span>
                        )}
                      </div>

                      <div
                        className="status-meta"
                        onClick={() => {
                          if (hasMyStatus && onViewStatus) {
                            onViewStatus({
                              userId: currentUser?.id,
                              userName: currentUser?.name || 'You',
                              userAvatar: currentUser?.avatar,
                              statuses: myStatuses
                            }, true);
                          } else if (onOpenCreateStatus) {
                            onOpenCreateStatus('text');
                          }
                        }}
                      >
                        <span className="status-title">My status</span>
                        <span className="status-subtitle">
                          {hasMyStatus 
                            ? `${latestMyStatus?.type === 'text' ? `"${latestMyStatus?.content}"` : '📷 Photo status'} • ${latestMyStatus?.timestamp || 'Today'}` 
                            : 'Tap to add status update'}
                        </span>
                      </div>

                      {/* Quick action buttons for My Status */}
                      <div className="phone-status-row-actions">
                        <button
                          type="button"
                          className="phone-status-action-pill"
                          onClick={() => onOpenCreateStatus && onOpenCreateStatus('text')}
                          title="Send Text Status"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          type="button"
                          className="phone-status-action-pill"
                          onClick={() => onOpenCreateStatus && onOpenCreateStatus('image')}
                          title="Send Photo Status"
                        >
                          <Camera size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="status-section-heading">Recent updates (5 Contacts)</div>

                    {/* 5 Contacts Stories */}
                    {contactsStatuses.map((group) => {
                      const latest = group.statuses[group.statuses.length - 1];
                      return (
                        <div
                          key={group.userId}
                          className="phone-status-row"
                          onClick={() => onViewStatus && onViewStatus(group, false)}
                        >
                          <div className="status-avatar-ring story-active">
                            <Avatar
                              src={group.userAvatar}
                              name={group.userName}
                              size={48}
                            />
                          </div>
                          <div className="status-meta">
                            <span className="status-title">{group.userName}</span>
                            <span className="status-subtitle">
                              {latest.type === 'text' ? latest.content : `📷 ${latest.caption || 'Photo status'}`} • {latest.timestamp}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* =========================================================================
                    TAB 3: CALLS LOG
                    ========================================================================= */}
                {activeTab === 'calls' && (
                  <div className="phone-calls-view">
                    {DEMO_ACCOUNTS.map((contact, idx) => (
                      <div key={contact.id} className="phone-call-item">
                        <Avatar
                          src={contact.avatar}
                          name={contact.name}
                          size={44}
                        />
                        <div className="phone-call-meta">
                          <span className="phone-call-name">{contact.name}</span>
                          <span className="phone-call-sub">
                            {idx % 2 === 0 ? (
                              <span className="call-incoming text-whatsapp-green">
                                <PhoneIncoming size={12} /> Incoming • Today, 11:30 AM
                              </span>
                            ) : (
                              <span className="call-outgoing">
                                <PhoneOutgoing size={12} /> Outgoing • Yesterday, 4:15 PM
                              </span>
                            )}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="phone-call-btn"
                          onClick={() => onStartCall('audio', { name: contact.name, avatar: contact.avatar })}
                          title={`Call ${contact.name}`}
                        >
                          <Phone size={18} className="text-whatsapp-green" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Floating Action Buttons (FAB) based on active tab */}
              {activeTab === 'chats' && (
                <button
                  type="button"
                  className="phone-fab-btn"
                  onClick={onOpenNewChat}
                  title="New Chat with 5 Contacts"
                >
                  <MessageSquare size={22} />
                </button>
              )}

              {activeTab === 'status' && (
                <div className="phone-status-fabs-stack">
                  {/* Pen FAB for Text Status */}
                  <button
                    type="button"
                    className="phone-fab-secondary"
                    onClick={() => onOpenCreateStatus && onOpenCreateStatus('text')}
                    title="Send Text Status"
                  >
                    <Edit3 size={18} />
                  </button>

                  {/* Camera FAB for Photo Status */}
                  <button
                    type="button"
                    className="phone-fab-btn"
                    onClick={() => onOpenCreateStatus && onOpenCreateStatus('image')}
                    title="Send Photo Status"
                  >
                    <Camera size={22} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* ==========================================================================
               PHONE SCREEN: CHAT CONVERSATION VIEW
               ========================================================================== */
            <div className="phone-chat-screen">
              {/* Phone Chat Top App Bar */}
              <div className="phone-chat-header">
                <button
                  type="button"
                  className="phone-header-back-btn"
                  onClick={handleBackToList}
                  title="Back to chats"
                >
                  <ArrowLeft size={20} />
                </button>

                <div className="phone-header-user-info" onClick={() => onOpenSettings('bio')}>
                  <Avatar
                    src={activeConversation?.avatar}
                    name={activeConversation?.name}
                    size={38}
                    showOnline={activeConversation?.type === 'dm'}
                    isOnline={activeConversation?.status === 'online'}
                  />
                  <div className="phone-header-meta">
                    <span className="phone-header-title">{activeConversation?.name}</span>
                    <span className="phone-header-sub">
                      {isTyping ? (
                        <span className="text-whatsapp-green">typing...</span>
                      ) : activeConversation?.status === 'online' ? (
                        'online'
                      ) : (
                        activeConversation?.lastSeen ? `last seen ${activeConversation.lastSeen}` : 'offline'
                      )}
                    </span>
                  </div>
                </div>

                <div className="phone-header-actions">
                  <button
                    type="button"
                    className="phone-header-btn"
                    onClick={() => onStartCall('video', activeConversation)}
                    title="Video Call"
                  >
                    <Video size={18} />
                  </button>
                  <button
                    type="button"
                    className="phone-header-btn"
                    onClick={() => onStartCall('audio', activeConversation)}
                    title="Voice Call"
                  >
                    <Phone size={18} />
                  </button>
                  <button
                    type="button"
                    className="phone-header-btn"
                    onClick={() => onOpenSettings('bio')}
                    title="Bio & Settings"
                  >
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>

              {/* Phone Messages Area with Doodle Wallpaper */}
              <div className="phone-messages-stream custom-scroll">
                {/* End-to-end Encrypted Notice */}
                <div className="phone-encrypted-pill">
                  <Lock size={11} />
                  <span>Messages and calls are end-to-end encrypted. No one outside of this chat can read or listen to them.</span>
                </div>

                {/* Messages List */}
                {(activeConversation?.messages || []).map((msg) => (
                  <MessageItem
                    key={msg.id}
                    message={msg}
                    currentUser={currentUser}
                    recipient={activeConversation}
                    onReact={onReact}
                    onReply={() => {}}
                    onDelete={onDeleteMessage}
                    onCopy={(text) => addToast({ type: 'info', title: 'Copied', message: text })}
                    isAI={msg.senderId === 'ai'}
                  />
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="wa-typing-bubble-row animate-fade-in">
                    <div className="wa-typing-bubble">
                      <div className="wa-typing-dots">
                        <span className="dot dot-1" />
                        <span className="dot dot-2" />
                        <span className="dot dot-3" />
                      </div>
                      <span className="wa-typing-bubble-label">
                        {activeConversation?.name.split(' ')[0]} is typing...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Phone Quick Prompts Bar */}
              <div className="phone-quick-prompts custom-scroll-x">
                {QUICK_PROMPTS.slice(0, 4).map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="phone-prompt-chip"
                    onClick={() => setInputText(p.replace(/^[^\w]+/, ''))}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Phone WhatsApp Input Bar */}
              <div className="phone-input-bar">
                <div className="phone-input-capsule">
                  <button type="button" className="phone-input-icon-btn">
                    <Smile size={20} />
                  </button>
                  <input
                    type="text"
                    className="phone-text-input"
                    placeholder="Message"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                  <button type="button" className="phone-input-icon-btn" onClick={() => onOpenCreateStatus ? onOpenCreateStatus('image') : onOpenSettings('profile')}>
                    <Paperclip size={19} />
                  </button>
                  <button type="button" className="phone-input-icon-btn" onClick={() => onOpenCreateStatus ? onOpenCreateStatus('image') : onOpenSettings('profile')}>
                    <Camera size={19} />
                  </button>
                </div>

                {inputText.trim() ? (
                  <button
                    type="button"
                    className="phone-mic-send-btn send-mode"
                    onClick={handleSend}
                    title="Send"
                  >
                    <Send size={18} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="phone-mic-send-btn"
                    onClick={() => onSendLike()}
                    title="Like / Thumbs Up"
                  >
                    <ThumbsUp size={18} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
