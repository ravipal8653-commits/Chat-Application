import React, { useState } from 'react';
import { 
  X, 
  Bell, 
  BellOff, 
  Pin, 
  Shield, 
  Phone, 
  Video, 
  Info, 
  Image as ImageIcon, 
  FileText, 
  Users, 
  Lock,
  Star,
  CheckCheck
} from 'lucide-react';
import { DEMO_ACCOUNTS } from '../../data/initialData';
import Avatar from '../common/Avatar';

export default function ChatInfoDrawer({
  conversation,
  onClose,
  onTogglePin,
  onStartCall,
  addToast
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'media' | 'members'
  const [isMuted, setIsMuted] = useState(false);

  if (!conversation) return null;

  const isGroup = conversation.type === 'group' || conversation.type === 'channel';
  const isAI = conversation.type === 'ai';

  // Find demo account details if DM
  const contactDetails = DEMO_ACCOUNTS.find(
    a => a.username === conversation.username || 
         a.name.toLowerCase() === conversation.name.toLowerCase() ||
         a.id === conversation.id
  ) || {
    phone: '+1 (555) 019-2831',
    about: conversation.about || 'Hey there! I am using NexTalk.',
    role: 'NexTalk Contact'
  };

  // Collect attachments
  const attachments = (conversation.messages || [])
    .filter(m => m.attachment)
    .map(m => m.attachment);

  return (
    <aside className="wa-info-drawer animate-slide-left">
      {/* Header */}
      <div className="wa-drawer-header">
        <button
          type="button"
          className="wa-drawer-close-btn"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>
        <span className="wa-drawer-title">{isGroup ? 'Group info' : 'Contact info'}</span>
      </div>

      <div className="wa-drawer-content custom-scroll">
        {/* Profile Card */}
        <div className="wa-drawer-profile-card">
          <div className="wa-drawer-avatar-wrap">
            <Avatar
              src={conversation.avatar}
              name={conversation.name}
              size={120}
              fontSize={44}
              showOnline={conversation.type === 'dm'}
              isOnline={conversation.status === 'online'}
            />
          </div>
          <h2 className="wa-drawer-name">{conversation.name}</h2>
          <span className="wa-drawer-phone">
            {isGroup ? `${conversation.membersCount || 5} members` : (contactDetails.phone || '+1 (555) 019-2831')}
          </span>
          <span className="wa-drawer-presence">
            {conversation.status === 'online' ? 'online 🟢' : (conversation.lastSeen ? `last seen ${conversation.lastSeen}` : 'offline')}
          </span>
        </div>

        {/* Quick Action Buttons: Voice Call, Video Call, Search */}
        {!isAI && (
          <div className="wa-drawer-quick-actions">
            <button
              type="button"
              className="wa-drawer-action-btn"
              onClick={() => onStartCall('audio', conversation)}
              title="Voice Call"
            >
              <Phone size={18} className="wa-action-icon" />
              <span>Audio</span>
            </button>

            <button
              type="button"
              className="wa-drawer-action-btn"
              onClick={() => onStartCall('video', conversation)}
              title="Video Call"
            >
              <Video size={18} className="wa-action-icon" />
              <span>Video</span>
            </button>

            <button
              type="button"
              className={`wa-drawer-action-btn ${conversation.pinned ? 'active' : ''}`}
              onClick={() => {
                onTogglePin(conversation.id);
                addToast({
                  type: 'info',
                  title: conversation.pinned ? 'Chat Unpinned' : 'Chat Pinned',
                  message: `${conversation.name} is ${conversation.pinned ? 'unpinned' : 'pinned to top'}.`
                });
              }}
            >
              <Pin size={18} className="wa-action-icon" />
              <span>{conversation.pinned ? 'Pinned' : 'Pin'}</span>
            </button>
          </div>
        )}

        {/* About / Bio Section */}
        <div className="wa-drawer-section">
          <div className="wa-drawer-section-title">About</div>
          <div className="wa-drawer-about-text">
            {contactDetails.about || conversation.about || 'Hey there! I am using NexTalk.'}
          </div>
        </div>

        {/* Media, Links & Docs */}
        <div className="wa-drawer-section">
          <div className="wa-drawer-section-header">
            <span className="wa-drawer-section-title">Media, links and docs</span>
            <span className="wa-drawer-count">{attachments.length}</span>
          </div>

          {attachments.length === 0 ? (
            <div className="wa-drawer-empty-media">
              <ImageIcon size={28} className="text-muted" />
              <span>No media or documents shared yet</span>
            </div>
          ) : (
            <div className="wa-drawer-media-grid">
              {attachments.map((att, idx) => (
                <div key={idx} className="wa-drawer-media-item">
                  {att.type === 'image' ? (
                    <img src={att.url} alt={att.name} />
                  ) : (
                    <div className="wa-drawer-file-badge">
                      <FileText size={20} />
                      <span>{att.name}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Group Members (if group chat) */}
        {isGroup && (
          <div className="wa-drawer-section">
            <div className="wa-drawer-section-title">
              {conversation.membersCount || 5} Participants:
            </div>
            <div className="wa-drawer-members-list">
              {DEMO_ACCOUNTS.map((member) => (
                <div key={member.id} className="wa-drawer-member-row">
                  <Avatar
                    src={member.avatar}
                    name={member.name}
                    size={38}
                    showOnline
                    isOnline={member.status === 'online'}
                  />
                  <div className="wa-drawer-member-meta">
                    <span className="wa-drawer-member-name">{member.name}</span>
                    <span className="wa-drawer-member-role">{member.role}</span>
                  </div>
                  <span className="wa-drawer-member-badge">
                    {member.status === 'online' ? 'Online' : 'Offline'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security & Encryption Section */}
        <div className="wa-drawer-section">
          <div className="wa-encryption-row">
            <Lock size={18} className="text-whatsapp-green" />
            <div className="wa-encryption-info">
              <span className="wa-encryption-title">Encryption</span>
              <span className="wa-encryption-desc">Messages and calls are end-to-end encrypted. Tap to verify.</span>
            </div>
          </div>
        </div>

        {/* Notifications & Mute */}
        <div className="wa-drawer-section">
          <div className="wa-setting-item" onClick={() => setIsMuted(!isMuted)}>
            <div className="wa-setting-left">
              {isMuted ? <BellOff size={18} /> : <Bell size={18} />}
              <span>Mute notifications</span>
            </div>
            <button
              type="button"
              className={`wa-switch-toggle ${isMuted ? 'on' : ''}`}
            >
              <span className="wa-switch-thumb" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
