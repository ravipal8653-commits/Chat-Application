import React, { useState } from 'react';
import { 
  X, 
  Users, 
  UserPlus, 
  Search, 
  MessageSquare,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { DEMO_ACCOUNTS } from '../../data/initialData';
import Avatar from '../common/Avatar';

export default function NewChatModal({
  onClose,
  onCreateChannel,
  onStartDM,
  addToast
}) {
  const [tab, setTab] = useState('dm'); // 'dm' or 'group'
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [searchContact, setSearchContact] = useState('');

  // 5 Ordered Contacts
  const directoryContacts = DEMO_ACCOUNTS;

  const filteredContacts = directoryContacts.filter(c => 
    c.name.toLowerCase().includes(searchContact.toLowerCase()) ||
    c.role.toLowerCase().includes(searchContact.toLowerCase()) ||
    c.username.toLowerCase().includes(searchContact.toLowerCase()) ||
    c.phone.includes(searchContact)
  );

  const handleCreateGroupSubmit = (e) => {
    e.preventDefault();
    if (!groupName.trim()) return;

    onCreateChannel({
      id: `conv-group-${Date.now()}`,
      type: 'group',
      name: groupName.trim(),
      badge: 'Group Chat',
      status: 'online',
      description: groupDescription.trim() || 'NexTalk group chat.',
      unread: 0,
      pinned: false,
      lastMessageTime: 'Just now',
      membersCount: 5,
      messages: [
        {
          id: `msg-group-init-${Date.now()}`,
          senderId: 'system',
          senderName: 'System',
          content: `🎉 You created the NexTalk group **${groupName.trim()}** with Robi, Sourav, Arka, Pathik, and Rishav!`,
          timestamp: 'Just now',
          status: 'seen',
          reactions: { '🎉': 1 }
        }
      ]
    });

    addToast({
      type: 'success',
      title: 'Group Created',
      message: `${groupName.trim()} is ready for messaging!`
    });
    onClose();
  };

  const handleSelectContact = (contact) => {
    onStartDM({
      id: `conv-${contact.username}`,
      type: 'dm',
      name: contact.name,
      username: contact.username,
      avatar: contact.avatar,
      badge: contact.status === 'online' ? 'online' : `last seen ${contact.lastSeen || 'recently'}`,
      status: contact.status || 'online',
      lastSeen: contact.lastSeen,
      about: contact.about,
      unread: 0,
      pinned: false,
      lastMessageTime: 'Just now',
      messages: [
        {
          id: `msg-dm-start-${Date.now()}`,
          senderId: contact.id,
          senderName: contact.name,
          content: `Hey! 👋 Welcome to NexTalk. I'm ${contact.name} (${contact.role}). How can I help you today?`,
          timestamp: 'Just now',
          status: 'seen',
          reactions: { '👋': 1 }
        }
      ]
    });

    addToast({
      type: 'success',
      title: 'Chat Opened',
      message: `Started chat with ${contact.name}`
    });
    onClose();
  };

  return (
    <div className="wa-modal-overlay" onClick={onClose}>
      <div className="wa-new-chat-card animate-pop" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="wa-modal-header">
          <div className="wa-modal-title-row">
            <MessageSquare size={20} className="text-whatsapp-green" />
            <span className="wa-modal-title">New NexTalk Chat</span>
          </div>
          <button type="button" className="wa-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="wa-settings-tabs">
          <button
            type="button"
            className={`wa-settings-tab ${tab === 'dm' ? 'active' : ''}`}
            onClick={() => setTab('dm')}
          >
            <UserPlus size={15} />
            <span>5 Direct Contacts</span>
          </button>
          <button
            type="button"
            className={`wa-settings-tab ${tab === 'group' ? 'active' : ''}`}
            onClick={() => setTab('group')}
          >
            <Users size={15} />
            <span>New Group</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="wa-modal-body custom-scroll">
          {tab === 'dm' ? (
            <div className="wa-new-dm-flow">
              <div className="wa-search-section" style={{ padding: '0 0 12px 0' }}>
                <div className="wa-search-box">
                  <Search size={16} className="wa-search-icon" />
                  <input
                    type="text"
                    placeholder="Search name (Robi, Sourav, Arka, Pathik, Rishav)..."
                    value={searchContact}
                    onChange={(e) => setSearchContact(e.target.value)}
                    className="wa-search-input"
                    autoFocus
                  />
                </div>
              </div>

              <div className="wa-contacts-dir-list custom-scroll">
                {filteredContacts.length === 0 ? (
                  <div className="wa-empty-list">
                    <p>No contacts matching "{searchContact}"</p>
                  </div>
                ) : (
                  filteredContacts.map((contact, index) => (
                    <div
                      key={contact.id}
                      className="wa-contact-select-item"
                      onClick={() => handleSelectContact(contact)}
                    >
                      <span className="wa-order-num">{index + 1}</span>
                      <Avatar
                        src={contact.avatar}
                        name={contact.name}
                        size={44}
                        showOnline
                        isOnline={contact.status === 'online'}
                      />
                      <div className="wa-contact-select-meta">
                        <div className="wa-contact-select-name">
                          {contact.name}
                          {contact.status === 'online' && (
                            <span className="wa-online-tag">online</span>
                          )}
                        </div>
                        <div className="wa-contact-select-sub">
                          {contact.role} • {contact.phone}
                        </div>
                      </div>
                      <button type="button" className="wa-select-chat-btn">
                        <span>Message</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreateGroupSubmit} className="wa-new-group-form">
              <div className="wa-input-group">
                <label className="wa-input-label">Group Subject / Name</label>
                <div className="wa-input-box">
                  <input
                    type="text"
                    className="wa-input-field"
                    placeholder="e.g. Project NexTalk, Dev Squad, Lunch Club"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="wa-input-group">
                <label className="wa-input-label">Group Description</label>
                <div className="wa-input-box">
                  <textarea
                    className="wa-input-field"
                    rows={3}
                    placeholder="What is this group about?"
                    value={groupDescription}
                    onChange={(e) => setGroupDescription(e.target.value)}
                  />
                </div>
              </div>

              <div className="wa-group-members-preview">
                <span className="wa-settings-sublabel">Will include all 5 members:</span>
                <div className="wa-members-chips-row">
                  {DEMO_ACCOUNTS.map(m => (
                    <span key={m.id} className="wa-member-chip">
                      <Avatar src={m.avatar} name={m.name} size={20} />
                      <span>{m.name.split(' ')[0]}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="wa-modal-footer">
                <button type="button" className="wa-btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="wa-btn-primary"
                  disabled={!groupName.trim()}
                >
                  Create Group
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
