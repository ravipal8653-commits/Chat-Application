import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  Trash2, 
  Plus, 
  Send, 
  Smile, 
  Play, 
  Pause,
  MessageSquare
} from 'lucide-react';
import Avatar from '../common/Avatar';

export default function StatusStoryViewer({
  storyGroup, // { userId, userName, userAvatar, statuses: [...] }
  isCurrentUser = false,
  onClose,
  onOpenCreateStatus,
  onDeleteStatus,
  onReplyStatus, // (userName, replyText, statusItem)
  currentUser,
  allGroups = [],
  currentIndex = 0,
  onSelectGroup = null,
  addToast
}) {
  const [currentStatusIdx, setCurrentStatusIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showViewersModal, setShowViewersModal] = useState(false);
  const [replyText, setReplyText] = useState('');

  const statuses = storyGroup?.statuses || [];
  const currentStatus = statuses[currentStatusIdx] || statuses[0];

  // Auto-progress timer
  useEffect(() => {
    if (!currentStatus || isPaused) return;

    const timer = setTimeout(() => {
      if (currentStatusIdx < statuses.length - 1) {
        setCurrentStatusIdx(prev => prev + 1);
      } else {
        // If at the end of current user's statuses, move to next group if available
        if (allGroups.length > 0 && currentIndex < allGroups.length - 1 && onSelectGroup) {
          onSelectGroup(currentIndex + 1);
          setCurrentStatusIdx(0);
        } else {
          onClose();
        }
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentStatusIdx, isPaused, statuses.length, allGroups.length, currentIndex, onSelectGroup, onClose]);

  const handlePrev = () => {
    if (currentStatusIdx > 0) {
      setCurrentStatusIdx(prev => prev - 1);
    } else if (allGroups.length > 0 && currentIndex > 0 && onSelectGroup) {
      onSelectGroup(currentIndex - 1);
      setCurrentStatusIdx(0);
    }
  };

  const handleNext = () => {
    if (currentStatusIdx < statuses.length - 1) {
      setCurrentStatusIdx(prev => prev + 1);
    } else if (allGroups.length > 0 && currentIndex < allGroups.length - 1 && onSelectGroup) {
      onSelectGroup(currentIndex + 1);
      setCurrentStatusIdx(0);
    } else {
      onClose();
    }
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    if (onReplyStatus) {
      onReplyStatus(storyGroup.userName, replyText.trim(), currentStatus);
    }

    if (addToast) {
      addToast({
        type: 'success',
        title: 'Reply Sent',
        message: `Replied to ${storyGroup.userName}'s status.`
      });
    }

    setReplyText('');
  };

  if (!currentStatus) return null;

  // Mock viewers for current user's status
  const mockViewers = [
    { name: 'Robi Islam', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', time: '12m ago' },
    { name: 'Sourav Das', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', time: '25m ago' },
    { name: 'Arka Sen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150', time: '40m ago' },
    { name: 'Pathik Roy', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', time: '1h ago' }
  ];

  return (
    <div className="wa-story-viewer-backdrop" onClick={onClose}>
      <div className="wa-story-viewer-container animate-pop" onClick={(e) => e.stopPropagation()}>
        {/* Top Progress Bars (Segmented) */}
        <div className="story-progress-segments">
          {statuses.map((_, idx) => (
            <div key={idx} className="story-segment-track">
              <div
                className={`story-segment-bar ${
                  idx < currentStatusIdx ? 'completed' : idx === currentStatusIdx ? (isPaused ? 'paused' : 'active') : ''
                }`}
              />
            </div>
          ))}
        </div>

        {/* Story Top Header Bar */}
        <div className="story-top-bar">
          <div className="story-author-info">
            <Avatar
              src={storyGroup.userAvatar || currentUser?.avatar}
              name={storyGroup.userName || 'You'}
              size={40}
            />
            <div className="story-author-meta">
              <span className="story-author-name">
                {isCurrentUser ? 'My status' : storyGroup.userName}
              </span>
              <span className="story-author-time">
                {currentStatus.timestamp || 'Just now'}
              </span>
            </div>
          </div>

          <div className="story-top-actions">
            <button
              type="button"
              className="story-action-btn"
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? 'Play' : 'Pause'}
            >
              {isPaused ? <Play size={18} /> : <Pause size={18} />}
            </button>

            {isCurrentUser && onDeleteStatus && (
              <button
                type="button"
                className="story-action-btn text-danger"
                onClick={() => {
                  onDeleteStatus(currentStatus.id);
                  if (statuses.length <= 1) {
                    onClose();
                  } else {
                    setCurrentStatusIdx(prev => Math.max(0, prev - 1));
                  }
                }}
                title="Delete this status"
              >
                <Trash2 size={18} />
              </button>
            )}

            <button
              type="button"
              className="story-action-btn"
              onClick={onClose}
              title="Close viewer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation tap arrows on left/right */}
        <button
          type="button"
          className="story-nav-btn prev"
          onClick={handlePrev}
          title="Previous status"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          type="button"
          className="story-nav-btn next"
          onClick={handleNext}
          title="Next status"
        >
          <ChevronRight size={28} />
        </button>

        {/* Story Main Content Canvas */}
        <div className="story-canvas-body">
          {currentStatus.type === 'text' ? (
            <div
              className="story-text-canvas"
              style={{
                backgroundColor: currentStatus.bg || '#005c4b',
                fontFamily: currentStatus.font || 'system-ui, sans-serif'
              }}
            >
              <p className="story-text-body">{currentStatus.content}</p>
            </div>
          ) : (
            <div className="story-image-canvas">
              <img
                src={currentStatus.mediaUrl}
                alt="Status Media"
                className="story-image-full"
              />
              {currentStatus.caption && (
                <div className="story-caption-overlay">
                  <p className="story-caption-text">{currentStatus.caption}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Story Bottom Footer */}
        <div className="story-bottom-bar">
          {isCurrentUser ? (
            <div className="my-status-footer-controls">
              <button
                type="button"
                className="story-viewers-btn"
                onClick={() => setShowViewersModal(true)}
              >
                <Eye size={18} />
                <span>{currentStatus.views || mockViewers.length} views</span>
              </button>

              <button
                type="button"
                className="story-add-more-btn"
                onClick={() => {
                  onClose();
                  if (onOpenCreateStatus) onOpenCreateStatus();
                }}
              >
                <Plus size={16} />
                <span>Send Another Status</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSendReply} className="story-reply-form">
              <div className="story-reply-input-capsule">
                <input
                  type="text"
                  placeholder={`Reply to ${storyGroup.userName?.split(' ')[0]}...`}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="story-reply-input"
                />
                <button type="submit" className="story-reply-send-btn">
                  <Send size={16} />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Viewers Modal Popup */}
        {showViewersModal && (
          <div className="story-viewers-modal animate-slide-up" onClick={() => setShowViewersModal(false)}>
            <div className="viewers-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="viewers-header">
                <div className="viewers-title">
                  <Eye size={18} className="text-whatsapp-green" />
                  <span>Viewed by ({mockViewers.length})</span>
                </div>
                <button
                  type="button"
                  className="viewers-close"
                  onClick={() => setShowViewersModal(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="viewers-list custom-scroll">
                {mockViewers.map((viewer, idx) => (
                  <div key={idx} className="viewer-row">
                    <Avatar src={viewer.avatar} name={viewer.name} size={36} />
                    <div className="viewer-meta">
                      <span className="viewer-name">{viewer.name}</span>
                      <span className="viewer-time">{viewer.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
