import React, { useState, useEffect, useCallback } from 'react';
import { 
  DEMO_ACCOUNTS, 
  INITIAL_CONVERSATIONS, 
  SMART_RESPONSES, 
  SMART_AI_RESPONSES,
  INITIAL_STATUSES
} from './data/initialData';
import { playSound } from './utils/audio';
import AuthPage from './components/auth/AuthPage';
import Sidebar from './components/chat/Sidebar';
import ChatArea from './components/chat/ChatArea';
import ChatInfoDrawer from './components/chat/ChatInfoDrawer';
import PhoneWhatsAppView from './components/chat/PhoneWhatsAppView';
import UserProfileModal from './components/chat/UserProfileModal';
import NewChatModal from './components/chat/NewChatModal';
import CallModal from './components/chat/CallModal';
import CreateStatusModal from './components/chat/CreateStatusModal';
import StatusStoryViewer from './components/chat/StatusStoryViewer';
import StatusHubModal from './components/chat/StatusHubModal';
import Toast from './components/common/Toast';
import { 
  Smartphone, 
  Monitor, 
  Sparkles, 
  LogOut, 
  Camera, 
  CircleDashed, 
  Info, 
  Plus, 
  Edit3 
} from 'lucide-react';
import './App.css';

export default function App() {
  // Authentication State (defaults to null so clean White Login page appears first)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('nextalk_user') || localStorage.getItem('whatsapp_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Display Mode: 'phone' (Phone NexTalk layout) | 'desktop' (NexTalk Web desktop layout)
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem('nextalk_view_mode') || localStorage.getItem('whatsapp_view_mode') || 'phone';
  });

  // Conversations State
  const [conversations, setConversations] = useState(() => {
    try {
      const savedChats = localStorage.getItem('nextalk_conversations') || localStorage.getItem('whatsapp_conversations');
      return savedChats ? JSON.parse(savedChats) : INITIAL_CONVERSATIONS;
    } catch {
      return INITIAL_CONVERSATIONS;
    }
  });

  // Active Conversation ID
  const [activeConversationId, setActiveConversationId] = useState(() => {
    return INITIAL_CONVERSATIONS[0].id;
  });

  // App Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('nextalk_theme') || localStorage.getItem('whatsapp_theme') || 'messenger';
  });

  // Sound FX State
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const savedSound = localStorage.getItem('nextalk_sound') || localStorage.getItem('whatsapp_sound');
    return savedSound !== null ? JSON.parse(savedSound) : true;
  });

  // Status Stories State (My Statuses & Contacts Statuses)
  const [myStatuses, setMyStatuses] = useState(() => {
    try {
      const saved = localStorage.getItem('nextalk_my_statuses') || localStorage.getItem('whatsapp_my_statuses');
      if (saved) return JSON.parse(saved);
      return [
        {
          id: 'status-my-initial-1',
          type: 'text',
          bg: '#005c4b',
          font: 'system-ui, -apple-system, sans-serif',
          content: '🚀 Welcome to NexTalk! Real-time messaging, custom bio, and status updates are live.',
          timestamp: '10 minutes ago',
          views: 4
        }
      ];
    } catch {
      return [];
    }
  });

  const [contactsStatuses, setContactsStatuses] = useState(() => {
    return INITIAL_STATUSES;
  });

  // Search in sidebar
  const [searchQuery, setSearchQuery] = useState('');

  // UI Drawer / Modal states
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsInitialTab, setSettingsInitialTab] = useState('bio');
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);

  // Status Modals State
  const [isCreateStatusOpen, setIsCreateStatusOpen] = useState(false);
  const [createStatusMode, setCreateStatusMode] = useState('text'); // 'text' | 'image'
  const [isStatusHubOpen, setIsStatusHubOpen] = useState(false);
  const [activeStoryViewer, setActiveStoryViewer] = useState(null); // { group, isCurrentUser, index }

  // Calling Modal State
  const [activeCall, setActiveCall] = useState(null); // { type: 'audio' | 'video', conversation }

  // Typing indicators: { [conversationId]: boolean }
  const [typingUsers, setTypingUsers] = useState({});

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  // Sync theme attribute to HTML root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nextalk_theme', theme);
  }, [theme]);

  // Persist view mode
  useEffect(() => {
    localStorage.setItem('nextalk_view_mode', viewMode);
  }, [viewMode]);

  // Persist conversations to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('nextalk_conversations', JSON.stringify(conversations));
    } catch (e) {
      console.error('Failed saving conversations to localStorage', e);
    }
  }, [conversations]);

  // Persist myStatuses to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('nextalk_my_statuses', JSON.stringify(myStatuses));
    } catch (e) {
      console.error('Failed saving my statuses', e);
    }
  }, [myStatuses]);

  // Toast Helper
  const addToast = useCallback(({ type = 'info', title, message }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Handle Login
  const handleLogin = (user, remember) => {
    setCurrentUser(user);
    if (remember) {
      localStorage.setItem('nextalk_user', JSON.stringify(user));
    }
    playSound('send', soundEnabled);
  };

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('nextalk_user');
    localStorage.removeItem('whatsapp_user');
    addToast({
      type: 'info',
      title: 'Signed Out',
      message: 'You have been signed out to the login page.'
    });
    playSound('click', soundEnabled);
  };

  // Handle User Profile / Bio / Avatar Update
  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('nextalk_user', JSON.stringify(updatedUser));
  };

  // Open Settings on a specific tab ('bio', 'profile', 'status', 'theme', 'chats')
  const handleOpenSettings = (tab = 'bio') => {
    setSettingsInitialTab(tab);
    setIsSettingsOpen(true);
  };

  // Open Create Status modal
  const handleOpenCreateStatus = (mode = 'text') => {
    setCreateStatusMode(mode);
    setIsCreateStatusOpen(true);
    if (isStatusHubOpen) setIsStatusHubOpen(false);
  };

  // Handle Posting a New Status ("Me send a status")
  const handlePostStatus = (newStatus) => {
    const statusId = `status-my-${Date.now()}`;
    const timestamp = 'Just now';

    const fullStatus = {
      id: statusId,
      timestamp,
      views: 0,
      ...newStatus
    };

    setMyStatuses(prev => [...prev, fullStatus]);
    playSound('send', soundEnabled);

    addToast({
      type: 'success',
      title: 'Status Updated! 🚀',
      message: newStatus.type === 'text'
        ? `Your text status is now live and visible to contacts.`
        : `Your photo status was posted successfully.`
    });
  };

  // Handle Deleting a Status
  const handleDeleteMyStatus = (statusId) => {
    setMyStatuses(prev => prev.filter(s => s.id !== statusId));
    playSound('click', soundEnabled);
    addToast({
      type: 'info',
      title: 'Status Removed',
      message: 'Your status update has been deleted.'
    });
  };

  // Open Story Viewer on a specific group
  const handleViewStatus = (storyGroup, isCurrentUser = false) => {
    const groupIdx = isCurrentUser 
      ? -1 
      : contactsStatuses.findIndex(g => g.userId === storyGroup.userId);

    setActiveStoryViewer({
      group: storyGroup,
      isCurrentUser,
      index: groupIdx >= 0 ? groupIdx : 0
    });

    if (isStatusHubOpen) setIsStatusHubOpen(false);
  };

  // Reply to a contact's status story
  const handleReplyStatus = (contactName, replyText, statusItem) => {
    const matchedConv = conversations.find(c => 
      c.name.toLowerCase().includes(contactName.toLowerCase()) || 
      contactName.toLowerCase().includes(c.name.toLowerCase())
    ) || conversations[0];

    const statusQuote = statusItem.type === 'text'
      ? `Status: "${statusItem.content}"`
      : `Status: 📷 ${statusItem.caption || 'Photo'}`;

    const messageId = `msg-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg = {
      id: messageId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      avatar: currentUser.avatar,
      content: replyText,
      replyTo: {
        senderName: contactName,
        content: statusQuote
      },
      timestamp,
      status: 'sent',
      reactions: {}
    };

    playSound('send', soundEnabled);

    setConversations(prev => prev.map(conv => {
      if (conv.id === matchedConv.id) {
        return {
          ...conv,
          messages: [...(conv.messages || []), newMsg],
          lastMessageTime: timestamp,
          unread: 0
        };
      }
      return conv;
    }));

    setActiveConversationId(matchedConv.id);
    triggerColleagueResponse(matchedConv.id, matchedConv.name, replyText);
  };

  // Toggle Sound Setting
  const handleToggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    localStorage.setItem('nextalk_sound', JSON.stringify(newVal));
    if (newVal) playSound('reaction', true);
  };

  // Reset to initial mock data
  const handleResetData = () => {
    setConversations(INITIAL_CONVERSATIONS);
    setContactsStatuses(INITIAL_STATUSES);
    setActiveConversationId(INITIAL_CONVERSATIONS[0].id);
    localStorage.removeItem('nextalk_conversations');
    localStorage.removeItem('nextalk_my_statuses');
    localStorage.removeItem('whatsapp_conversations');
    localStorage.removeItem('whatsapp_my_statuses');
  };

  // Active conversation object
  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];

  // Send Message handler (with delivery -> seen double blue ticks lifecycle)
  const handleSendMessage = ({ content, attachment, audioNote, replyTo }) => {
    if (!activeConversation) return;

    const messageId = `msg-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg = {
      id: messageId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      avatar: currentUser.avatar,
      content,
      attachment,
      audioNote,
      replyTo,
      timestamp,
      status: 'sent', // Initial: Single tick ✓
      reactions: {}
    };

    playSound(content === '👍' ? 'like' : 'send', soundEnabled);

    // Optimistically insert message
    setConversations(prev => prev.map(conv => {
      if (conv.id === activeConversation.id) {
        return {
          ...conv,
          messages: [...(conv.messages || []), newMsg],
          lastMessageTime: timestamp,
          unread: 0
        };
      }
      return conv;
    }));

    // Transition 1: After 350ms, mark as Delivered (Double grey ticks ✓✓)
    setTimeout(() => {
      setConversations(prev => prev.map(conv => {
        if (conv.id === activeConversation.id) {
          return {
            ...conv,
            messages: (conv.messages || []).map(m => 
              m.id === messageId ? { ...m, status: 'delivered' } : m
            )
          };
        }
        return conv;
      }));
    }, 350);

    // Transition 2: If contact is online, after 900ms mark as Seen (Double BLUE ticks ✓✓)
    const isRecipientOnline = activeConversation.status === 'online' || activeConversation.type === 'ai' || activeConversation.type === 'group';
    
    if (isRecipientOnline) {
      setTimeout(() => {
        setConversations(prev => prev.map(conv => {
          if (conv.id === activeConversation.id) {
            return {
              ...conv,
              messages: (conv.messages || []).map(m => 
                m.id === messageId ? { 
                  ...m, 
                  status: 'seen',
                  seenBy: [{ name: activeConversation.name, avatar: activeConversation.avatar }] 
                } : m
              )
            };
          }
          return conv;
        }));
      }, 950);
    }

    // Trigger AI or Colleague reply simulation
    if (activeConversation.type === 'ai') {
      triggerAIResponse(activeConversation.id, content);
    } else {
      triggerColleagueResponse(activeConversation.id, activeConversation.name, content);
    }
  };

  // Quick Like 👍 Button Handler
  const handleSendLike = () => {
    handleSendMessage({
      content: '👍',
      replyTo: null
    });
  };

  // Trigger AI Intelligence (Meta AI)
  const triggerAIResponse = (convId, prompt) => {
    setTimeout(() => {
      setTypingUsers(prev => ({ ...prev, [convId]: true }));
    }, 800);

    setTimeout(() => {
      setTypingUsers(prev => ({ ...prev, [convId]: false }));

      const lower = (prompt || '').toLowerCase();
      const matched = SMART_AI_RESPONSES.find(item => 
        item.keywords.some(k => lower.includes(k))
      );

      let aiText = '';
      if (matched) {
        aiText = matched.response;
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        aiText = `Hello ${currentUser?.name?.split(' ')[0] || 'there'}! 👋 Welcome to NexTalk. You can change your bio in Settings or post a new status anytime! ✨`;
      } else if (prompt === '👍') {
        aiText = `👍 Glad you're enjoying NexTalk! Let me know if you need assistance with Robi, Sourav, Arka, Pathik, or Rishav.`;
      } else {
        aiText = `Here are quick insights for *"**${prompt}**"*:
- 💬 **Bio & About**: Easily customized from the Settings modal.
- 🚀 **Send a Status**: Post text or photo updates visible to your contacts.
- 👥 **5 Contacts**: Robi, Sourav, Arka, Pathik, and Rishav are all synced.`;
      }

      const aiMsg = {
        id: `msg-ai-${Date.now()}`,
        senderId: 'ai',
        senderName: 'NexTalk AI',
        avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
        content: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'seen',
        reactions: { '⚡': 1 }
      };

      playSound('receive', soundEnabled);

      setConversations(prev => prev.map(conv => {
        if (conv.id === convId) {
          return {
            ...conv,
            messages: [...(conv.messages || []), aiMsg],
            lastMessageTime: 'Just now'
          };
        }
        return conv;
      }));
    }, 2000);
  };

  // Trigger Simulated Contact Response (Robi, Sourav, Arka, Pathik, Rishav, Group)
  const triggerColleagueResponse = (convId, contactName, text) => {
    setTimeout(() => {
      setTypingUsers(prev => ({ ...prev, [convId]: true }));
    }, 1100);

    setTimeout(() => {
      setTypingUsers(prev => ({ ...prev, [convId]: false }));

      const lowerName = contactName.toLowerCase();
      let pool = SMART_RESPONSES.robi;

      if (lowerName.includes('sourav')) {
        pool = SMART_RESPONSES.sourav;
      } else if (lowerName.includes('arka')) {
        pool = SMART_RESPONSES.arka;
      } else if (lowerName.includes('pathik')) {
        pool = SMART_RESPONSES.pathik;
      } else if (lowerName.includes('rishav')) {
        pool = SMART_RESPONSES.rishav;
      } else if (lowerName.includes('squad') || lowerName.includes('group') || lowerName.includes('members')) {
        pool = SMART_RESPONSES.group;
      }

      let replyText = pool[Math.floor(Math.random() * pool.length)];
      if (text === '👍') {
        replyText = `👍 Received your thumbs up!`;
      }

      const contactMsg = {
        id: `msg-contact-${Date.now()}`,
        senderId: convId,
        senderName: contactName.split(' ')[0],
        avatar: activeConversation?.avatar,
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'seen',
        reactions: { '👍': 1 }
      };

      playSound('receive', soundEnabled);

      setConversations(prev => prev.map(conv => {
        if (conv.id === convId) {
          return {
            ...conv,
            status: 'online', // Contact active
            messages: [...(conv.messages || []), contactMsg],
            lastMessageTime: 'Just now'
          };
        }
        return conv;
      }));
    }, 2400);
  };

  // Toggle Message Reaction
  const handleReact = (messageId, emoji) => {
    playSound('reaction', soundEnabled);

    setConversations(prev => prev.map(conv => {
      if (conv.id === activeConversationId) {
        const updatedMessages = (conv.messages || []).map(msg => {
          if (msg.id === messageId) {
            const currentReactions = { ...(msg.reactions || {}) };
            currentReactions[emoji] = (currentReactions[emoji] || 0) + 1;
            return { ...msg, reactions: currentReactions };
          }
          return msg;
        });
        return { ...conv, messages: updatedMessages };
      }
      return conv;
    }));
  };

  // Delete message
  const handleDeleteMessage = (messageId) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === activeConversationId) {
        return {
          ...conv,
          messages: (conv.messages || []).filter(m => m.id !== messageId)
        };
      }
      return conv;
    }));
    addToast({
      type: 'info',
      title: 'Message Deleted',
      message: 'The message was removed from this chat.'
    });
  };

  // Toggle Pinned status
  const handleTogglePin = (convId) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === convId) {
        return { ...conv, pinned: !conv.pinned };
      }
      return conv;
    }));
  };

  // Create Group
  const handleCreateChannel = (newGroup) => {
    setConversations(prev => [newGroup, ...prev]);
    setActiveConversationId(newGroup.id);
  };

  // Start DM
  const handleStartDM = (newDM) => {
    const existing = conversations.find(c => c.id === newDM.id || c.username === newDM.username);
    if (existing) {
      setActiveConversationId(existing.id);
    } else {
      setConversations(prev => [newDM, ...prev]);
      setActiveConversationId(newDM.id);
    }
  };

  // Start Audio/Video Call
  const handleStartCall = (type, conversation) => {
    setActiveCall({ type, conversation });
  };

  // End Call
  const handleEndCall = () => {
    setActiveCall(null);
    addToast({
      type: 'info',
      title: 'Call Ended',
      message: 'NexTalk call disconnected.'
    });
  };

  // IF NOT LOGGED IN: Render the clean WHITE login page with Mail ID and Password!
  if (!currentUser) {
    return (
      <div className="app-root-container white-theme-active">
        <AuthPage onLogin={handleLogin} addToast={addToast} />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </div>
    );
  }

  return (
    <div className="app-root-container">
      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Top Application Switcher Bar */}
      <div className="app-top-switcher-bar">
        <div className="switcher-brand">
          <span className="wa-status-dot-pulse" />
          <span className="brand-app-name">NexTalk</span>
          <span className="user-active-tag">
            Logged in as: <strong>{currentUser?.name}</strong> • Bio: <em>"{currentUser?.about || currentUser?.customStatus || 'Available'}"</em>
          </span>
        </div>

        <div className="switcher-controls">
          {/* View Mode Toggle: Phone NexTalk vs Desktop Web */}
          <div className="view-mode-toggle-pill">
            <button
              type="button"
              className={`mode-btn ${viewMode === 'phone' ? 'active' : ''}`}
              onClick={() => setViewMode('phone')}
              title="Switch to Phone NexTalk View"
            >
              <Smartphone size={15} />
              <span>Phone NexTalk</span>
            </button>
            <button
              type="button"
              className={`mode-btn ${viewMode === 'desktop' ? 'active' : ''}`}
              onClick={() => setViewMode('desktop')}
              title="Switch to NexTalk Web Desktop View"
            >
              <Monitor size={15} />
              <span>NexTalk Web</span>
            </button>
          </div>

          {/* Send a Status Quick Trigger Button */}
          <button
            type="button"
            className="top-bar-action-btn status-trigger-btn"
            onClick={() => handleOpenCreateStatus('text')}
            title="Send a NexTalk Status Update"
          >
            <CircleDashed size={16} className="text-whatsapp-green animate-spin-slow" />
            <span>Send Status</span>
          </button>

          {/* Change Bio & Profile Quick Trigger */}
          <button
            type="button"
            className="top-bar-action-btn bio-trigger-btn"
            onClick={() => handleOpenSettings('bio')}
            title="Change Bio / About and Profile"
          >
            <Edit3 size={15} />
            <span>Change Bio & Profile</span>
          </button>

          {/* Logout button */}
          <button
            type="button"
            className="top-bar-logout-btn"
            onClick={handleLogout}
            title="Log Out to White Login Page"
          >
            <LogOut size={15} />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Main WhatsApp Application Stage */}
      <div className="app-main-stage">
        {viewMode === 'phone' ? (
          /* ==========================================================================
             PHONE WHATSAPP VIEW
             ========================================================================== */
          <PhoneWhatsAppView
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={(id) => {
              setActiveConversationId(id);
              setConversations(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c));
            }}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
            onSendLike={handleSendLike}
            onReact={handleReact}
            onDeleteMessage={handleDeleteMessage}
            typingUsers={typingUsers}
            onOpenSettings={handleOpenSettings}
            onOpenNewChat={() => setIsNewChatOpen(true)}
            onLogout={handleLogout}
            onStartCall={handleStartCall}
            addToast={addToast}
            myStatuses={myStatuses}
            contactsStatuses={contactsStatuses}
            onOpenCreateStatus={handleOpenCreateStatus}
            onViewStatus={handleViewStatus}
            onDeleteMyStatus={handleDeleteMyStatus}
            onReplyStatus={handleReplyStatus}
          />
        ) : (
          /* ==========================================================================
             WHATSAPP WEB DESKTOP VIEW
             ========================================================================== */
          <div className="wa-app-layout">
            {isMobileSidebarOpen && (
              <div
                className="mobile-backdrop"
                onClick={() => setIsMobileSidebarOpen(false)}
              />
            )}

            <Sidebar
              conversations={conversations}
              activeConversationId={activeConversationId}
              onSelectConversation={(id) => {
                setActiveConversationId(id);
                setConversations(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c));
              }}
              currentUser={currentUser}
              onOpenNewChat={() => setIsNewChatOpen(true)}
              onOpenSettings={handleOpenSettings}
              onOpenStatusHub={() => setIsStatusHubOpen(true)}
              onOpenCreateStatus={handleOpenCreateStatus}
              onLogout={handleLogout}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isMobileOpen={isMobileSidebarOpen}
              onCloseMobile={() => setIsMobileSidebarOpen(false)}
              myStatuses={myStatuses}
            />

            <ChatArea
              conversation={activeConversation}
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
              onSendLike={handleSendLike}
              onReact={handleReact}
              onDeleteMessage={handleDeleteMessage}
              typingUsers={typingUsers}
              onToggleDrawer={() => setIsDrawerOpen(!isDrawerOpen)}
              isDrawerOpen={isDrawerOpen}
              onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
              onStartCall={handleStartCall}
              addToast={addToast}
            />

            {isDrawerOpen && (
              <ChatInfoDrawer
                conversation={activeConversation}
                onClose={() => setIsDrawerOpen(false)}
                onTogglePin={handleTogglePin}
                onStartCall={handleStartCall}
                addToast={addToast}
              />
            )}
          </div>
        )}
      </div>

      {/* WhatsApp Calling Simulation Modal */}
      {activeCall && (
        <CallModal
          callType={activeCall.type}
          conversation={activeCall.conversation}
          currentUser={currentUser}
          onEndCall={handleEndCall}
          soundEnabled={soundEnabled}
        />
      )}

      {/* WhatsApp Profile & Settings Modal with Dedicated Bio Option */}
      {isSettingsOpen && (
        <UserProfileModal
          currentUser={currentUser}
          onUpdateUser={handleUpdateUser}
          onClose={() => setIsSettingsOpen(false)}
          theme={theme}
          onThemeChange={setTheme}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onResetData={handleResetData}
          onLogout={handleLogout}
          addToast={addToast}
          initialTab={settingsInitialTab}
          onOpenCreateStatus={handleOpenCreateStatus}
          myStatuses={myStatuses}
        />
      )}

      {/* Send / Post a WhatsApp Status Modal */}
      {isCreateStatusOpen && (
        <CreateStatusModal
          currentUser={currentUser}
          onClose={() => setIsCreateStatusOpen(false)}
          onPostStatus={handlePostStatus}
          initialMode={createStatusMode}
          addToast={addToast}
        />
      )}

      {/* WhatsApp Web Desktop Status Hub Modal */}
      {isStatusHubOpen && (
        <StatusHubModal
          currentUser={currentUser}
          myStatuses={myStatuses}
          contactsStatuses={contactsStatuses}
          onClose={() => setIsStatusHubOpen(false)}
          onOpenCreateStatus={handleOpenCreateStatus}
          onViewStatus={handleViewStatus}
          onDeleteMyStatus={handleDeleteMyStatus}
        />
      )}

      {/* WhatsApp Fullscreen Status Story Player */}
      {activeStoryViewer && (
        <StatusStoryViewer
          storyGroup={activeStoryViewer.group}
          isCurrentUser={activeStoryViewer.isCurrentUser}
          onClose={() => setActiveStoryViewer(null)}
          onOpenCreateStatus={handleOpenCreateStatus}
          onDeleteStatus={handleDeleteMyStatus}
          onReplyStatus={handleReplyStatus}
          currentUser={currentUser}
          allGroups={contactsStatuses}
          currentIndex={activeStoryViewer.index}
          onSelectGroup={(idx) => {
            setActiveStoryViewer({
              group: contactsStatuses[idx],
              isCurrentUser: false,
              index: idx
            });
          }}
          addToast={addToast}
        />
      )}

      {/* WhatsApp New Chat Modal */}
      {isNewChatOpen && (
        <NewChatModal
          onClose={() => setIsNewChatOpen(false)}
          onCreateChannel={handleCreateChannel}
          onStartDM={handleStartDM}
          addToast={addToast}
        />
      )}
    </div>
  );
}
