import React, { useState, useRef } from 'react';
import { 
  X, 
  Camera, 
  Upload, 
  Trash2, 
  Smile, 
  Phone, 
  User, 
  Info, 
  Palette, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  LogOut, 
  Check, 
  ShieldCheck,
  Sparkles,
  CircleDashed,
  Plus,
  Send,
  Edit3,
  MessageSquare
} from 'lucide-react';
import Avatar from '../common/Avatar';

export default function UserProfileModal({
  currentUser,
  onUpdateUser,
  onClose,
  theme,
  onThemeChange,
  soundEnabled,
  onToggleSound,
  onResetData,
  onLogout,
  addToast,
  initialTab = 'bio', // 'bio' | 'profile' | 'status' | 'theme' | 'chats'
  onOpenCreateStatus,
  myStatuses = []
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '+1 (555) 019-2831');
  const [about, setAbout] = useState(currentUser?.about || currentUser?.customStatus || 'Hey there! I am using NexTalk.');
  const [avatar, setAvatar] = useState(currentUser?.avatar || null);
  const [status, setStatus] = useState(currentUser?.status || 'online');
  const [color, setColor] = useState(currentUser?.color || 'linear-gradient(135deg, #00A884 0%, #008069 100%)');

  const fileInputRef = useRef(null);

  // 6 Curated Preset Avatars
  const presetAvatars = [
    {
      label: 'Avatar 1 (Robi style)',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
    },
    {
      label: 'Avatar 2 (Sourav style)',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
    },
    {
      label: 'Avatar 3 (Arka style)',
      url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80'
    },
    {
      label: 'Avatar 4 (Pathik style)',
      url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80'
    },
    {
      label: 'Avatar 5 (Rishav style)',
      url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80'
    },
    {
      label: 'Avatar 6 (Creative)',
      url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80'
    }
  ];

  // NexTalk About / Bio Presets Categorized
  const aboutCategories = [
    {
      title: 'Standard NexTalk Presets',
      presets: [
        'Available',
        'Busy',
        'At work',
        'Battery about to die',
        'In a meeting',
        'At the gym',
        'Sleeping',
        'Urgent calls only',
        'Hey there! I am using NexTalk.'
      ]
    },
    {
      title: 'Tech & Engineering',
      presets: [
        'Coding with React & Vite 🚀',
        'Building cloud microservices ⚡',
        'In deep focus mode 🎧',
        'Designing scalable systems 💻',
        'Squashing bugs 🐛'
      ]
    },
    {
      title: 'Vibes & Lifestyle',
      presets: [
        'Coffee first ☕',
        'Exploring ideas & building ✨',
        'Offline for the weekend 🌴',
        'Dream big, work hard 🌟',
        'Always learning something new 📚'
      ]
    }
  ];

  // Initial Badges Color Gradients
  const colorChoices = [
    { label: 'NexTalk Emerald', value: 'linear-gradient(135deg, #00A884 0%, #008069 100%)' },
    { label: 'NexTalk Bright Green', value: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' },
    { label: 'Ocean Blue', value: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)' },
    { label: 'Royal Violet', value: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' },
    { label: 'Warm Amber', value: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' },
    { label: 'Electric Crimson', value: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)' }
  ];

  // NexTalk Theme Palettes
  const themeOptions = [
    { id: 'messenger', name: 'NexTalk Dark', desc: 'Authentic NexTalk dark mode with emerald green accents', color: '#00a884' },
    { id: 'light', name: 'NexTalk Light', desc: 'Crisp, clean official NexTalk light interface', color: '#25d366' },
    { id: 'slate', name: 'Midnight AMOLED', desc: 'Ultra-deep contrast dark mode for night chatting', color: '#111b21' },
    { id: 'emerald', name: 'Forest Emerald', desc: 'Vibrant NexTalk green gradient experience', color: '#059669' },
    { id: 'neon', name: 'Cyber Teal', desc: 'Modern cyan-teal glowing palette', color: '#06b6d4' }
  ];

  // Handle Photo File Upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setAvatar(event.target.result);
      if (addToast) {
        addToast({
          type: 'success',
          title: 'Profile Picture Changed',
          message: 'Your new profile photo has been loaded. Click Save to apply.'
        });
      }
    };
    reader.readAsDataURL(file);
  };

  // Remove Photo (reverts to name initial badge)
  const handleRemovePhoto = () => {
    setAvatar(null);
    if (addToast) {
      addToast({
        type: 'info',
        title: 'Photo Removed',
        message: 'Switched to name initial badge avatar.'
      });
    }
  };

  // Quick Save Bio
  const handleQuickSaveBio = (bioText) => {
    const trimmed = bioText.trim() || 'Hey there! I am using NexTalk.';
    setAbout(trimmed);
    const updated = {
      ...currentUser,
      about: trimmed,
      customStatus: trimmed
    };
    onUpdateUser(updated);
    if (addToast) {
      addToast({
        type: 'success',
        title: 'Bio Updated',
        message: `Your NexTalk bio status is now: "${trimmed}"`
      });
    }
  };

  // Save full form
  const handleSave = (e) => {
    e.preventDefault();
    const updated = {
      ...currentUser,
      name: name.trim() || currentUser.name,
      phone: phone.trim() || currentUser.phone,
      about: about.trim() || 'Hey there! I am using NexTalk.',
      customStatus: about.trim() || 'Hey there! I am using NexTalk.',
      avatar: avatar,
      status: status,
      color: color
    };

    onUpdateUser(updated);
    if (addToast) {
      addToast({
        type: 'success',
        title: 'Profile & Settings Saved',
        message: 'Your NexTalk profile information has been updated.'
      });
    }
    onClose();
  };

  const bioEmojis = ['💬', '🚀', '⚡', '💻', '🎨', '✨', '☕', '🎧', '🟢', '🔥', '🌟', '📱'];

  return (
    <div className="wa-modal-overlay" onClick={onClose}>
      <div className="wa-profile-modal-card animate-pop" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="wa-modal-header">
          <div className="wa-modal-title-row">
            <User size={20} className="text-whatsapp-green" />
            <span className="wa-modal-title">Profile & Settings</span>
          </div>
          <button type="button" className="wa-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Nav Tabs */}
        <div className="wa-settings-tabs">
          <button
            type="button"
            className={`wa-settings-tab ${activeTab === 'bio' ? 'active' : ''}`}
            onClick={() => setActiveTab('bio')}
          >
            <Info size={15} />
            <span>Bio & About</span>
          </button>
          <button
            type="button"
            className={`wa-settings-tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <Camera size={15} />
            <span>Photo & Info</span>
          </button>
          <button
            type="button"
            className={`wa-settings-tab ${activeTab === 'status' ? 'active' : ''}`}
            onClick={() => setActiveTab('status')}
          >
            <CircleDashed size={15} />
            <span>My Status</span>
          </button>
          <button
            type="button"
            className={`wa-settings-tab ${activeTab === 'theme' ? 'active' : ''}`}
            onClick={() => setActiveTab('theme')}
          >
            <Palette size={15} />
            <span>Themes</span>
          </button>
          <button
            type="button"
            className={`wa-settings-tab ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => setActiveTab('chats')}
          >
            <ShieldCheck size={15} />
            <span>Preferences</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="wa-modal-body custom-scroll">
          {/* =========================================================================
              TAB: BIO & ABOUT STATUS
              ========================================================================= */}
          {activeTab === 'bio' && (
            <div className="wa-bio-tab-content">
              {/* Bio Preview Card */}
              <div className="wa-bio-preview-banner">
                <Avatar
                  src={avatar}
                  name={name || 'You'}
                  size={54}
                  gradient={color}
                  showOnline
                  isOnline={status === 'online'}
                />
                <div className="wa-bio-banner-info">
                  <span className="wa-bio-banner-name">{name || currentUser?.name || 'You'}</span>
                  <p className="wa-bio-banner-text">"{about}"</p>
                  <span className="wa-bio-banner-status-tag">
                    {status === 'online' ? '🟢 Online' : '⚪ Offline / Last seen'}
                  </span>
                </div>
              </div>

              {/* Bio Custom Editor Box */}
              <div className="wa-input-group">
                <div className="wa-bio-label-row">
                  <label className="wa-input-label">
                    <Edit3 size={15} className="wa-label-icon" />
                    <span>Change NexTalk Bio / About</span>
                  </label>
                  <span className="wa-bio-char-count">{about.length} / 139</span>
                </div>

                <div className="wa-bio-input-wrapper">
                  <textarea
                    className="wa-bio-textarea"
                    value={about}
                    onChange={(e) => setAbout(e.target.value.slice(0, 139))}
                    placeholder="Type your bio (e.g. Hey there! I am using NexTalk.)"
                    rows={2}
                    maxLength={139}
                  />

                  <div className="wa-bio-quick-bar">
                    <div className="wa-bio-emojis-scroll custom-scroll-x">
                      {bioEmojis.map((em, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="wa-bio-emoji-btn"
                          onClick={() => setAbout(prev => (prev + ' ' + em).slice(0, 139))}
                        >
                          {em}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="wa-save-bio-btn"
                      onClick={() => handleQuickSaveBio(about)}
                    >
                      <Check size={14} />
                      <span>Update Bio</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Categorized Bio Presets */}
              <div className="wa-bio-categories-section">
                <span className="wa-settings-sublabel">Or Choose from Curated Bio Presets:</span>
                {aboutCategories.map((category, catIdx) => (
                  <div key={catIdx} className="wa-bio-category-block">
                    <span className="wa-category-title">{category.title}</span>
                    <div className="wa-about-presets-chips flex-wrap">
                      {category.presets.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`wa-about-chip ${about === preset ? 'active' : ''}`}
                          onClick={() => {
                            setAbout(preset);
                            handleQuickSaveBio(preset);
                          }}
                        >
                          {about === preset && <Check size={12} className="inline-icon" />}
                          <span>{preset}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Online Presence Switcher */}
              <div className="wa-input-group mt-3">
                <label className="wa-input-label">
                  <Sparkles size={15} className="wa-label-icon" />
                  <span>Presence Status</span>
                </label>
                <div className="wa-presence-options-row">
                  {[
                    { id: 'online', label: 'Online 🟢', desc: 'Visible as Online with real-time blue ticks' },
                    { id: 'offline', label: 'Offline ⚪', desc: 'Appear as offline with last seen' }
                  ].map((item) => (
                    <label
                      key={item.id}
                      className={`wa-presence-pill ${status === item.id ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="presence"
                        checked={status === item.id}
                        onChange={() => setStatus(item.id)}
                      />
                      <div className="wa-presence-text">
                        <span className="wa-presence-label">{item.label}</span>
                        <span className="wa-presence-desc">{item.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB: PROFILE PHOTO & DETAILS
              ========================================================================= */}
          {activeTab === 'profile' && (
            <div className="wa-profile-tab-content">
              {/* Profile Picture Box */}
              <div className="wa-avatar-customizer-card">
                <div className="wa-avatar-preview-side">
                  <div className="wa-big-avatar-wrapper">
                    <Avatar
                      src={avatar}
                      name={name || 'You'}
                      size={100}
                      fontSize={38}
                      gradient={color}
                      showOnline
                      isOnline={status === 'online'}
                    />
                    <button
                      type="button"
                      className="wa-avatar-upload-overlay"
                      onClick={() => fileInputRef.current?.click()}
                      title="Upload new profile picture"
                    >
                      <Camera size={24} />
                      <span>CHANGE</span>
                    </button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />
                  <div className="wa-avatar-actions-btns">
                    <button
                      type="button"
                      className="wa-upload-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={14} />
                      <span>Upload Photo</span>
                    </button>
                    {avatar && (
                      <button
                        type="button"
                        className="wa-remove-photo-btn"
                        onClick={handleRemovePhoto}
                        title="Remove photo to use name initials"
                      >
                        <Trash2 size={14} />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Preset Avatars Picker */}
                <div className="wa-presets-side">
                  <span className="wa-settings-sublabel">Choose a Preset Photo:</span>
                  <div className="wa-preset-avatars-grid">
                    {presetAvatars.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`wa-preset-avatar-btn ${avatar === preset.url ? 'active' : ''}`}
                        onClick={() => setAvatar(preset.url)}
                        title={preset.label}
                      >
                        <img src={preset.url} alt={`Preset ${idx + 1}`} />
                        {avatar === preset.url && (
                          <span className="wa-preset-check">
                            <Check size={12} />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Name Initial Badge Color Selector (if using initials) */}
                  {!avatar && (
                    <div className="wa-color-selector-section animate-fade-in">
                      <span className="wa-settings-sublabel">Initial Badge Color:</span>
                      <div className="wa-color-options-row">
                        {colorChoices.map((c, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`wa-color-circle ${color === c.value ? 'selected' : ''}`}
                            onClick={() => setColor(c.value)}
                            style={{ background: c.value }}
                            title={c.label}
                          >
                            {color === c.value && <Check size={12} className="wa-color-check" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Display Name Input */}
              <div className="wa-input-group">
                <label className="wa-input-label">
                  <User size={15} className="wa-label-icon" />
                  <span>Your Name</span>
                </label>
                <div className="wa-input-box">
                  <input
                    type="text"
                    className="wa-input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                  />
                  <span className="wa-input-hint">This is the name visible to your NexTalk contacts.</span>
                </div>
              </div>

              {/* Phone Number */}
              <div className="wa-input-group">
                <label className="wa-input-label">
                  <Phone size={15} className="wa-label-icon" />
                  <span>Phone Number</span>
                </label>
                <div className="wa-input-box">
                  <input
                    type="text"
                    className="wa-input-field"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB: MY STATUS STORIES
              ========================================================================= */}
          {activeTab === 'status' && (
            <div className="wa-status-tab-content">
              <div className="wa-status-callout-card">
                <div className="wa-callout-header">
                  <CircleDashed size={24} className="text-whatsapp-green" />
                  <div>
                    <span className="wa-callout-title">NexTalk Status Stories</span>
                    <span className="wa-callout-desc">Post photos or colorful text updates that disappear after 24 hours.</span>
                  </div>
                </div>

                <div className="wa-status-action-btns-row">
                  <button
                    type="button"
                    className="wa-btn-primary"
                    onClick={() => {
                      onClose();
                      if (onOpenCreateStatus) onOpenCreateStatus('text');
                    }}
                  >
                    <Plus size={16} />
                    <span>Send a Text Status</span>
                  </button>
                  <button
                    type="button"
                    className="wa-btn-secondary"
                    onClick={() => {
                      onClose();
                      if (onOpenCreateStatus) onOpenCreateStatus('image');
                    }}
                  >
                    <Camera size={16} />
                    <span>Send a Photo Status</span>
                  </button>
                </div>
              </div>

              {/* Active Status Updates List */}
              <div className="wa-my-active-statuses">
                <span className="wa-settings-sublabel">Your Active Status Updates:</span>
                {myStatuses && myStatuses.length > 0 ? (
                  <div className="wa-status-cards-grid">
                    {myStatuses.map((st, idx) => (
                      <div key={st.id || idx} className="wa-status-mini-card">
                        {st.type === 'text' ? (
                          <div className="wa-mini-text-preview" style={{ backgroundColor: st.bg || '#005c4b' }}>
                            <p>{st.content}</p>
                          </div>
                        ) : (
                          <div className="wa-mini-image-preview">
                            <img src={st.mediaUrl} alt="Status" />
                            {st.caption && <span className="mini-caption">{st.caption}</span>}
                          </div>
                        )}
                        <div className="wa-mini-card-meta">
                          <span className="mini-time">{st.timestamp || 'Just now'}</span>
                          <span className="mini-views">👁️ {st.views || 4} views</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="wa-no-status-box">
                    <p>You have no active status updates right now.</p>
                    <button
                      type="button"
                      className="wa-create-status-link"
                      onClick={() => {
                        onClose();
                        if (onOpenCreateStatus) onOpenCreateStatus('text');
                      }}
                    >
                      Tap here to send your first status update 🚀
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB: THEMES
              ========================================================================= */}
          {activeTab === 'theme' && (
            <div className="wa-theme-tab-content">
              <span className="wa-settings-sublabel">Select NexTalk Theme:</span>
              <div className="wa-theme-grid">
                {themeOptions.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`wa-theme-card ${theme === t.id ? 'active' : ''}`}
                    onClick={() => onThemeChange(t.id)}
                  >
                    <div className="wa-theme-color-preview" style={{ backgroundColor: t.color }} />
                    <div className="wa-theme-details">
                      <span className="wa-theme-name">{t.name}</span>
                      <span className="wa-theme-desc">{t.desc}</span>
                    </div>
                    {theme === t.id && (
                      <span className="wa-theme-check">
                        <Check size={16} />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB: PREFERENCES & DATA
              ========================================================================= */}
          {activeTab === 'chats' && (
            <div className="wa-chats-tab-content">
              {/* Sound Notifications */}
              <div className="wa-setting-toggle-row">
                <div className="wa-toggle-info">
                  <div className="wa-toggle-title">
                    {soundEnabled ? <Volume2 size={18} className="text-whatsapp-green" /> : <VolumeX size={18} />}
                    <span>NexTalk Sound FX</span>
                  </div>
                  <div className="wa-toggle-desc">Chimes on incoming message, send pop, and call ringtones</div>
                </div>
                <button
                  type="button"
                  className={`wa-switch-toggle ${soundEnabled ? 'on' : ''}`}
                  onClick={onToggleSound}
                >
                  <span className="wa-switch-thumb" />
                </button>
              </div>

              {/* Restore Demo 5 Contacts */}
              <div className="wa-setting-toggle-row">
                <div className="wa-toggle-info">
                  <div className="wa-toggle-title">
                    <RotateCcw size={18} className="text-whatsapp-green" />
                    <span>Reset 5 Contacts History</span>
                  </div>
                  <div className="wa-toggle-desc">Restore original chat threads for Robi, Sourav, Arka, Pathik, Rishav</div>
                </div>
                <button
                  type="button"
                  className="wa-outline-btn"
                  onClick={() => {
                    onResetData();
                    if (addToast) {
                      addToast({
                        type: 'success',
                        title: 'Data Reset',
                        message: 'Restored 5 contacts demo messages.'
                      });
                    }
                  }}
                >
                  Reset
                </button>
              </div>

              {/* Logout Option */}
              {onLogout && (
                <div className="wa-setting-toggle-row wa-danger-row">
                  <div className="wa-toggle-info">
                    <div className="wa-toggle-title text-danger">
                      <LogOut size={18} />
                      <span>Log Out from NexTalk</span>
                    </div>
                    <div className="wa-toggle-desc">Sign out and return to the login screen</div>
                  </div>
                  <button
                    type="button"
                    className="wa-danger-btn"
                    onClick={() => {
                      onClose();
                      onLogout();
                    }}
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Modal Footer */}
          <div className="wa-modal-footer">
            <button type="button" className="wa-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="wa-btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
