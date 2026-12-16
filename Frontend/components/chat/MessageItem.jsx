import React, { useState } from 'react';
import { 
  Check, 
  CheckCheck, 
  Copy, 
  Smile, 
  Reply, 
  Trash2, 
  MoreVertical,
  Play,
  Pause,
  FileText,
  Download,
  Sparkles
} from 'lucide-react';

export default function MessageItem({
  message,
  currentUser,
  recipient,
  onReact,
  onReply,
  onDelete,
  onCopy,
  isAI
}) {
  const [showReactionsPicker, setShowReactionsPicker] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const isMe = message.senderId === currentUser?.id || message.senderName === 'You';
  const emojis = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

  const handleCopyText = () => {
    navigator.clipboard.writeText(message.content);
    if (onCopy) onCopy('Message text copied');
    setShowMenu(false);
  };

  const handleCopyCode = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(index);
    setTimeout(() => setCopiedCodeId(null), 2000);
    if (onCopy) onCopy('Code snippet copied');
  };

  // Render markdown formatting
  const renderFormattedContent = (content) => {
    if (!content) return null;

    const codeBlockRegex = /```([a-zA-Z]*)\n([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    let codeIndex = 0;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          value: content.substring(lastIndex, match.index)
        });
      }

      parts.push({
        type: 'code',
        language: match[1] || 'javascript',
        value: match[2],
        index: codeIndex++
      });

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      parts.push({
        type: 'text',
        value: content.substring(lastIndex)
      });
    }

    return parts.map((part, i) => {
      if (part.type === 'code') {
        const isCopied = copiedCodeId === part.index;
        return (
          <div key={i} className="wa-code-block">
            <div className="wa-code-header">
              <span>{part.language || 'code'}</span>
              <button
                type="button"
                className="wa-copy-code-btn"
                onClick={() => handleCopyCode(part.value, part.index)}
              >
                {isCopied ? <Check size={12} className="text-whatsapp-green" /> : <Copy size={12} />}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="wa-code-pre custom-scroll">
              <code>{part.value}</code>
            </pre>
          </div>
        );
      }

      const lines = part.value.split('\n');
      return (
        <div key={i} className="wa-text-block">
          {lines.map((line, lineIdx) => {
            const boldParts = line.split(/(\*\*.*?\*\*)/g);
            const formattedLine = boldParts.map((bp, bpIdx) => {
              if (bp.startsWith('**') && bp.endsWith('**')) {
                return <strong key={bpIdx}>{bp.slice(2, -2)}</strong>;
              }
              const inlineCodeParts = bp.split(/(`.*?`)/g);
              return inlineCodeParts.map((icp, icpIdx) => {
                if (icp.startsWith('`') && icp.endsWith('`')) {
                  return <code key={icpIdx} className="wa-inline-code">{icp.slice(1, -1)}</code>;
                }
                return icp;
              });
            });

            if (line.trim().startsWith('- ')) {
              return (
                <div key={lineIdx} className="wa-bullet-row">
                  <span className="wa-bullet-dot">•</span>
                  <span>{formattedLine}</span>
                </div>
              );
            }

            return (
              <span key={lineIdx}>
                {formattedLine}
                {lineIdx < lines.length - 1 && <br />}
              </span>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div 
      className={`wa-message-row ${isMe ? 'my-message' : 'other-message'} ${isAI ? 'ai-message' : ''}`}
      onMouseLeave={() => {
        setShowReactionsPicker(false);
        setShowMenu(false);
      }}
    >
      <div className="wa-message-bubble-wrapper">
        {/* WhatsApp Message Bubble with Tail */}
        <div className="wa-bubble">
          {/* Sender Name for group or AI */}
          {!isMe && message.senderName && message.senderName !== recipient?.name && (
            <div className="wa-bubble-sender-name">
              <span>{message.senderName}</span>
              {isAI && <span className="wa-ai-tag">Meta AI</span>}
            </div>
          )}

          {/* Quoted Replying Banner if present */}
          {message.replyTo && (
            <div className="wa-quoted-banner">
              <div className="wa-quoted-sender">{message.replyTo.senderName}</div>
              <div className="wa-quoted-snippet">{message.replyTo.content.substring(0, 50)}...</div>
            </div>
          )}

          {/* Formatted Message Content */}
          {message.content && (
            <div className="wa-message-text">
              {renderFormattedContent(message.content)}
            </div>
          )}

          {/* Attachment Preview */}
          {message.attachment && (
            <div className="wa-attachment-box">
              {message.attachment.type === 'image' ? (
                <div className="wa-attachment-img-wrap">
                  <img src={message.attachment.url} alt={message.attachment.name || 'Image'} />
                  <span className="wa-attachment-caption">{message.attachment.name}</span>
                </div>
              ) : (
                <div className="wa-file-card">
                  <FileText size={20} className="wa-file-icon" />
                  <div className="wa-file-info">
                    <span className="wa-file-name">{message.attachment.name}</span>
                    <span className="wa-file-size">{message.attachment.size || '1.2 MB'}</span>
                  </div>
                  <button type="button" className="wa-file-dl-btn" onClick={() => onCopy && onCopy('File download')}>
                    <Download size={15} />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Audio Voice Note */}
          {message.audioNote && (
            <div className="wa-voice-note-card">
              <button
                type="button"
                className="wa-voice-play-btn"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              >
                {isPlayingAudio ? <Pause size={15} /> : <Play size={15} />}
              </button>
              <div className="wa-voice-waveforms">
                {[30, 60, 20, 80, 50, 95, 40, 75, 30, 85, 45, 90, 35, 70, 40].map((h, i) => (
                  <span
                    key={i}
                    className={`wa-wave ${isPlayingAudio ? 'animating' : ''}`}
                    style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }}
                  />
                ))}
              </div>
              <span className="wa-voice-duration">0:14</span>
            </div>
          )}

          {/* WhatsApp Timestamp & Checkmarks */}
          <div className="wa-meta-row">
            <span className="wa-msg-time">{message.timestamp}</span>
            {isMe && (
              <span className="wa-ticks-wrapper">
                {message.status === 'seen' ? (
                  <CheckCheck size={15} className="wa-ticks-seen" title="Read / Seen" />
                ) : message.status === 'delivered' ? (
                  <CheckCheck size={15} className="wa-ticks-delivered" title="Delivered" />
                ) : (
                  <Check size={15} className="wa-ticks-sent" title="Sent" />
                )}
              </span>
            )}
          </div>
        </div>

        {/* Reactions Counter Row */}
        {message.reactions && Object.keys(message.reactions).length > 0 && (
          <div className="wa-reactions-bubble">
            {Object.entries(message.reactions).map(([emoji, count]) => {
              if (count <= 0) return null;
              return (
                <button
                  key={emoji}
                  className="wa-reaction-badge"
                  onClick={() => onReact(message.id, emoji)}
                  title={`Reacted with ${emoji}`}
                >
                  <span>{emoji}</span>
                  {count > 1 && <span className="wa-reaction-count">{count}</span>}
                </button>
              );
            })}
          </div>
        )}

        {/* Hover Action Menu Trigger */}
        <div className="wa-action-hover-menu">
          <button
            type="button"
            className="wa-action-btn"
            onClick={() => setShowReactionsPicker(!showReactionsPicker)}
            title="React"
          >
            <Smile size={14} />
          </button>

          <button
            type="button"
            className="wa-action-btn"
            onClick={() => onReply(message)}
            title="Reply"
          >
            <Reply size={14} />
          </button>

          <div className="wa-more-anchor">
            <button
              type="button"
              className="wa-action-btn"
              onClick={() => setShowMenu(!showMenu)}
              title="More"
            >
              <MoreVertical size={14} />
            </button>

            {showMenu && (
              <div className="wa-context-dropdown animate-pop">
                <button type="button" className="wa-context-item" onClick={handleCopyText}>
                  <Copy size={13} />
                  <span>Copy</span>
                </button>
                <button type="button" className="wa-context-item" onClick={() => { onReply(message); setShowMenu(false); }}>
                  <Reply size={13} />
                  <span>Reply</span>
                </button>
                {isMe && (
                  <button
                    type="button"
                    className="wa-context-item wa-context-danger"
                    onClick={() => { onDelete(message.id); setShowMenu(false); }}
                  >
                    <Trash2 size={13} />
                    <span>Delete for everyone</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Emojis Reaction Popover */}
          {showReactionsPicker && (
            <div className="wa-reactions-popover animate-pop">
              {emojis.map((em) => (
                <button
                  key={em}
                  type="button"
                  className="wa-quick-emoji-btn"
                  onClick={() => {
                    onReact(message.id, em);
                    setShowReactionsPicker(false);
                  }}
                >
                  {em}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
