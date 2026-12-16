import React, { useState, useRef } from 'react';
import { 
  X, 
  Send, 
  Type, 
  Camera, 
  Upload, 
  Sparkles, 
  Smile, 
  Palette, 
  Image as ImageIcon,
  Check,
  Lock
} from 'lucide-react';
import Avatar from '../common/Avatar';

const TEXT_STATUS_COLORS = [
  { label: 'NexTalk Emerald', color: '#005c4b' },
  { label: 'Deep Indigo', color: '#5e35b1' },
  { label: 'Crimson Rose', color: '#c2185b' },
  { label: 'Sunset Orange', color: '#d84315' },
  { label: 'Ocean Teal', color: '#00838f' },
  { label: 'Electric Violet', color: '#7b1fa2' },
  { label: 'Dark Midnight', color: '#1f2c34' },
  { label: 'Golden Amber', color: '#b26a00' }
];

const TEXT_FONTS = [
  { id: 'sans', name: 'Sans', font: 'system-ui, -apple-system, sans-serif' },
  { id: 'serif', name: 'Serif', font: 'Georgia, Cambria, serif' },
  { id: 'cursive', name: 'Handwriting', font: '"Segoe Print", "Caveat", cursive, sans-serif' },
  { id: 'mono', name: 'Mono', font: 'Consolas, "Courier New", monospace' },
  { id: 'bold', name: 'Impact', font: 'Impact, "Arial Black", sans-serif' }
];

const PRESET_PHOTOS = [
  {
    label: 'Dev Workstation',
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Morning Coffee',
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Coding Matrix',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'Nature Mountain',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80'
  },
  {
    label: 'City Lights',
    url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&auto=format&fit=crop&q=80'
  }
];

const EMOJI_CHIPS = ['🔥', '🚀', '💬', '✨', '🎧', '☕', '💻', '🟢', '🌟', '💡', '❤️', '👍', '🎯', '🎉'];

export default function CreateStatusModal({
  currentUser,
  onClose,
  onPostStatus,
  initialMode = 'text', // 'text' | 'image'
  addToast
}) {
  const [mode, setMode] = useState(initialMode);
  
  // Text Status State
  const [textContent, setTextContent] = useState('');
  const [selectedBg, setSelectedBg] = useState(TEXT_STATUS_COLORS[0].color);
  const [selectedFontIndex, setSelectedFontIndex] = useState(0);

  // Image Status State
  const [imageUrl, setImageUrl] = useState(PRESET_PHOTOS[0].url);
  const [caption, setCaption] = useState('');

  const fileInputRef = useRef(null);

  const handleNextFont = () => {
    setSelectedFontIndex((prev) => (prev + 1) % TEXT_FONTS.length);
  };

  const handleNextColor = () => {
    const currentIdx = TEXT_STATUS_COLORS.findIndex(c => c.color === selectedBg);
    const nextIdx = (currentIdx + 1) % TEXT_STATUS_COLORS.length;
    setSelectedBg(TEXT_STATUS_COLORS[nextIdx].color);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageUrl(event.target.result);
      if (addToast) {
        addToast({
          type: 'success',
          title: 'Photo Uploaded',
          message: 'Ready to send as your status update.'
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddEmoji = (emoji) => {
    if (mode === 'text') {
      setTextContent(prev => prev + emoji);
    } else {
      setCaption(prev => prev + emoji);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === 'text') {
      if (!textContent.trim()) {
        if (addToast) {
          addToast({
            type: 'error',
            title: 'Empty Status',
            message: 'Please type some text for your status update.'
          });
        }
        return;
      }

      onPostStatus({
        type: 'text',
        content: textContent.trim(),
        bg: selectedBg,
        font: TEXT_FONTS[selectedFontIndex].font
      });
    } else {
      if (!imageUrl) {
        if (addToast) {
          addToast({
            type: 'error',
            title: 'No Image',
            message: 'Please select or upload an image for your status.'
          });
        }
        return;
      }

      onPostStatus({
        type: 'image',
        mediaUrl: imageUrl,
        caption: caption.trim()
      });
    }

    onClose();
  };

  const currentFontObj = TEXT_FONTS[selectedFontIndex];

  return (
    <div className="wa-modal-overlay" onClick={onClose}>
      <div className="wa-create-status-card animate-pop" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="create-status-header">
          <div className="create-status-title-group">
            <span className="create-status-badge">New Status</span>
            <div className="create-status-privacy">
              <Lock size={12} />
              <span>Status (Contacts)</span>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="create-status-mode-pills">
            <button
              type="button"
              className={`mode-pill ${mode === 'text' ? 'active' : ''}`}
              onClick={() => setMode('text')}
            >
              <Type size={14} />
              <span>Text</span>
            </button>
            <button
              type="button"
              className={`mode-pill ${mode === 'image' ? 'active' : ''}`}
              onClick={() => setMode('image')}
            >
              <ImageIcon size={14} />
              <span>Photo</span>
            </button>
          </div>

          <button type="button" className="wa-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Status Preview & Input Stage */}
        <div className="create-status-stage-wrapper">
          {mode === 'text' ? (
            /* TEXT STATUS STAGE */
            <div
              className="text-status-canvas"
              style={{
                backgroundColor: selectedBg,
                fontFamily: currentFontObj.font
              }}
            >
              <div className="canvas-author-tag">
                <Avatar
                  src={currentUser?.avatar}
                  name={currentUser?.name || 'You'}
                  size={32}
                />
                <div className="author-info">
                  <span className="author-name">{currentUser?.name || 'You'}</span>
                  <span className="author-sub">Drafting text status</span>
                </div>
              </div>

              <textarea
                className="text-status-textarea custom-scroll"
                placeholder="Type a status..."
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                maxLength={300}
                autoFocus
                style={{
                  fontFamily: currentFontObj.font,
                  fontSize: textContent.length > 80 ? '22px' : textContent.length > 40 ? '26px' : '32px'
                }}
              />

              <div className="canvas-bottom-meta">
                <span className="char-counter">{textContent.length} / 300</span>
                <span className="font-indicator">Font: {currentFontObj.name}</span>
              </div>
            </div>
          ) : (
            /* PHOTO / IMAGE STATUS STAGE */
            <div className="image-status-canvas">
              <div className="image-preview-box">
                {imageUrl ? (
                  <img src={imageUrl} alt="Status Preview" className="status-preview-img" />
                ) : (
                  <div className="no-image-placeholder">
                    <Camera size={48} />
                    <span>Upload or select a photo</span>
                  </div>
                )}
              </div>

              {/* Caption Bar inside stage */}
              <div className="image-caption-bar">
                <input
                  type="text"
                  className="image-caption-input"
                  placeholder="Add a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  maxLength={160}
                />
                <span className="caption-length">{caption.length}/160</span>
              </div>
            </div>
          )}
        </div>

        {/* Toolbar Controls */}
        <div className="create-status-toolbar">
          {mode === 'text' ? (
            <div className="text-status-tools">
              {/* Color Swatches */}
              <div className="color-swatches-scroll custom-scroll-x">
                {TEXT_STATUS_COLORS.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`color-swatch-btn ${selectedBg === c.color ? 'selected' : ''}`}
                    style={{ backgroundColor: c.color }}
                    onClick={() => setSelectedBg(c.color)}
                    title={c.label}
                  >
                    {selectedBg === c.color && <Check size={14} className="swatch-check" />}
                  </button>
                ))}
              </div>

              {/* Font Switcher Button */}
              <button
                type="button"
                className="font-cycle-btn"
                onClick={handleNextFont}
                title="Click to cycle font style"
              >
                <Type size={16} />
                <span>Font: {currentFontObj.name}</span>
              </button>
            </div>
          ) : (
            <div className="image-status-tools">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
              <button
                type="button"
                className="upload-photo-status-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                <span>Upload From Device</span>
              </button>

              {/* Preset Photos */}
              <div className="preset-photos-scroll custom-scroll-x">
                <span className="preset-label">Presets:</span>
                {PRESET_PHOTOS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`preset-thumb-btn ${imageUrl === p.url ? 'active' : ''}`}
                    onClick={() => setImageUrl(p.url)}
                    title={p.label}
                  >
                    <img src={p.url} alt={p.label} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Emojis Row */}
          <div className="status-emojis-row custom-scroll-x">
            {EMOJI_CHIPS.map((emoji, idx) => (
              <button
                key={idx}
                type="button"
                className="status-emoji-chip"
                onClick={() => handleAddEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Action Row */}
          <div className="create-status-action-row">
            <span className="status-info-note">
              {mode === 'text' 
                ? 'Your text status will disappear after 24 hours.' 
                : 'Your photo status will be visible to all 5 contacts.'}
            </span>

            <button
              type="button"
              className="send-status-fab"
              onClick={handleSubmit}
              title="Post / Send Status"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
