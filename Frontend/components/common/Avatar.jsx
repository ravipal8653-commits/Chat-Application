import React, { useState } from 'react';

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #00A884 0%, #008069 100%)', // WhatsApp Green (Pathik)
  'linear-gradient(135deg, #25D366 0%, #128C7E 100%)', // Bright Emerald (Robi)
  'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)', // Blue (Sourav)
  'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)', // Purple (Arka)
  'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', // Amber (Rishav)
  'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)', // Pink
  'linear-gradient(135deg, #06B6D4 0%, #0284C7 100%)'  // Cyan
];

export function getInitials(name) {
  if (!name) return '?';
  const clean = name.trim();
  if (clean.toLowerCase().includes('meta ai') || clean.toLowerCase() === 'ai') return 'AI';
  if (clean.toLowerCase().includes('squad') || clean.toLowerCase().includes('group')) return '👥';

  const parts = clean.split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getAvatarGradient(name = '', customColor = null) {
  if (customColor) return customColor;
  if (!name) return AVATAR_GRADIENTS[0];

  const lower = name.toLowerCase();
  if (lower.includes('robi')) return AVATAR_GRADIENTS[1];
  if (lower.includes('sourav')) return AVATAR_GRADIENTS[2];
  if (lower.includes('arka')) return AVATAR_GRADIENTS[3];
  if (lower.includes('pathik')) return AVATAR_GRADIENTS[0];
  if (lower.includes('rishav')) return AVATAR_GRADIENTS[4];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_GRADIENTS.length;
  return AVATAR_GRADIENTS[index];
}

export default function Avatar({
  src,
  name,
  size = 40,
  fontSize = null,
  gradient = null,
  showOnline = false,
  isOnline = false,
  className = '',
  style = {},
  title = null,
  onClick = null
}) {
  const [imageError, setImageError] = useState(false);
  const initials = getInitials(name);
  const bg = gradient || getAvatarGradient(name);
  const calculatedFontSize = fontSize || Math.max(Math.round(size * 0.4), 11);

  const hasValidImage = src && !imageError;

  return (
    <div
      className={`whatsapp-avatar-wrapper ${className}`}
      onClick={onClick}
      title={title || name}
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
        cursor: onClick ? 'pointer' : 'default',
        flexShrink: 0,
        ...style
      }}
    >
      {hasValidImage ? (
        <img
          src={src}
          alt={name || 'Avatar'}
          onError={() => setImageError(true)}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            objectFit: 'cover',
            display: 'block'
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: bg,
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: `${calculatedFontSize}px`,
            letterSpacing: '-0.3px',
            userSelect: 'none',
            textTransform: 'uppercase',
            boxShadow: '0 1px 4px rgba(0, 0, 0, 0.2)'
          }}
        >
          <span>{initials}</span>
        </div>
      )}

      {showOnline && (
        <span
          className="avatar-online-dot"
          style={{
            position: 'absolute',
            bottom: '1px',
            right: '1px',
            width: `${Math.max(Math.round(size * 0.28), 9)}px`,
            height: `${Math.max(Math.round(size * 0.28), 9)}px`,
            borderRadius: '50%',
            backgroundColor: isOnline ? '#25D366' : '#6b7280',
            border: '2px solid var(--bg-sidebar)',
            zIndex: 2
          }}
        />
      )}
    </div>
  );
}
