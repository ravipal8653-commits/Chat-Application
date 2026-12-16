import React, { useState } from 'react';
import { 
  X, 
  CircleDashed, 
  Plus, 
  Camera, 
  Type, 
  Eye, 
  Trash2, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import Avatar from '../common/Avatar';

export default function StatusHubModal({
  currentUser,
  myStatuses = [],
  contactsStatuses = [],
  onClose,
  onOpenCreateStatus, // (mode: 'text' | 'image') => void
  onViewStatus, // (storyGroup, isCurrentUser) => void
  onDeleteMyStatus
}) {
  const hasMyStatus = myStatuses && myStatuses.length > 0;
  const latestMyStatus = hasMyStatus ? myStatuses[myStatuses.length - 1] : null;

  return (
    <div className="wa-modal-overlay" onClick={onClose}>
      <div className="wa-status-hub-card animate-pop" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="status-hub-header">
          <div className="status-hub-title-row">
            <CircleDashed size={22} className="text-whatsapp-green" />
            <div>
              <span className="status-hub-title">Status Updates</span>
              <span className="status-hub-subtitle">Share photos and text updates with contacts</span>
            </div>
          </div>
          <button type="button" className="wa-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="status-hub-body custom-scroll">
          {/* My Status Section */}
          <div className="status-hub-section">
            <span className="status-section-label">My Status</span>

            <div className="my-status-card">
              <div
                className={`my-status-avatar-ring ${hasMyStatus ? 'has-active-status' : ''}`}
                onClick={() => {
                  if (hasMyStatus) {
                    onViewStatus({
                      userId: currentUser?.id,
                      userName: currentUser?.name || 'You',
                      userAvatar: currentUser?.avatar,
                      statuses: myStatuses
                    }, true);
                  } else {
                    onOpenCreateStatus('text');
                  }
                }}
              >
                <Avatar
                  src={currentUser?.avatar}
                  name={currentUser?.name || 'You'}
                  size={52}
                />
                {!hasMyStatus && (
                  <span className="my-status-add-badge">
                    <Plus size={14} />
                  </span>
                )}
              </div>

              <div
                className="my-status-info"
                onClick={() => {
                  if (hasMyStatus) {
                    onViewStatus({
                      userId: currentUser?.id,
                      userName: currentUser?.name || 'You',
                      userAvatar: currentUser?.avatar,
                      statuses: myStatuses
                    }, true);
                  } else {
                    onOpenCreateStatus('text');
                  }
                }}
              >
                <div className="my-status-name-row">
                  <span className="my-status-name">My status</span>
                  {hasMyStatus && (
                    <span className="my-status-count-tag">{myStatuses.length} updates</span>
                  )}
                </div>
                <span className="my-status-desc">
                  {hasMyStatus 
                    ? `${latestMyStatus.type === 'text' ? `"${latestMyStatus.content}"` : '📷 Photo status'} • ${latestMyStatus.timestamp || 'Today'}` 
                    : 'Tap to add status update'}
                </span>
              </div>

              <div className="my-status-quick-buttons">
                <button
                  type="button"
                  className="status-quick-btn text-mode"
                  onClick={() => onOpenCreateStatus('text')}
                  title="Send Text Status"
                >
                  <Type size={16} />
                  <span>Text</span>
                </button>
                <button
                  type="button"
                  className="status-quick-btn photo-mode"
                  onClick={() => onOpenCreateStatus('image')}
                  title="Send Photo Status"
                >
                  <Camera size={16} />
                  <span>Photo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Contacts Recent Updates Section */}
          <div className="status-hub-section">
            <span className="status-section-label">Recent updates (5 Contacts)</span>

            <div className="contacts-status-list">
              {contactsStatuses.map((group) => {
                const latest = group.statuses[group.statuses.length - 1];
                return (
                  <div
                    key={group.userId}
                    className="contact-status-item"
                    onClick={() => onViewStatus(group, false)}
                  >
                    <div className="contact-status-avatar-ring">
                      <Avatar
                        src={group.userAvatar}
                        name={group.userName}
                        size={48}
                      />
                    </div>

                    <div className="contact-status-details">
                      <div className="contact-status-name-row">
                        <span className="contact-status-name">{group.userName}</span>
                        <span className="contact-status-time">{latest.timestamp}</span>
                      </div>
                      <span className="contact-status-snippet">
                        {latest.type === 'text' ? latest.content : `📷 ${latest.caption || 'Photo status'}`}
                      </span>
                    </div>

                    <ChevronRight size={18} className="contact-status-arrow" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="status-hub-footer">
          <button
            type="button"
            className="wa-btn-secondary"
            onClick={onClose}
          >
            Close
          </button>
          <button
            type="button"
            className="wa-btn-primary"
            onClick={() => onOpenCreateStatus('text')}
          >
            <Plus size={16} />
            <span>Send a Status</span>
          </button>
        </div>
      </div>
    </div>
  );
}
