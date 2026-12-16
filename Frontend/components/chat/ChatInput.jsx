import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Smile, 
  Paperclip, 
  Mic, 
  ThumbsUp, 
  Image as ImageIcon, 
  X, 
  StopCircle,
  FileText
} from 'lucide-react';
import { QUICK_PROMPTS } from '../../data/initialData';

export default function ChatInput({
  onSendMessage,
  onSendLike,
  replyingTo,
  onCancelReply,
  isAI,
  conversationName
}) {
  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [attachedFile, setAttachedFile] = useState(null);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  const emojiCategories = [
    { title: 'Smileys & Expressions', emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '😉', '😌', '😍', '🥰', '😘', '😋', '😎'] },
    { title: 'Gestures & Reactions', emojis: ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '👏', '🙌', '🤝', '🙏', '❤️', '🔥'] },
    { title: 'Spark & Symbols', emojis: ['⚡', '✨', '💡', '🚀', '💻', '🤖', '🎉', '🏆', '🎯', '💯', '🌟', '🎨', '☕', '🌟', '🔮', '🎈'] }
  ];

  // Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [text]);

  // Voice recording timer
  useEffect(() => {
    if (isRecordingVoice) {
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecordingVoice]);

  const handleSend = () => {
    if (!text.trim() && !attachedFile && !isRecordingVoice) return;

    if (isRecordingVoice) {
      onSendMessage({
        content: `🎙️ Voice Clip (${Math.floor(recordingSeconds / 60)}:${(recordingSeconds % 60).toString().padStart(2, '0')})`,
        audioNote: true,
        replyTo: replyingTo
      });
      setIsRecordingVoice(false);
      return;
    }

    onSendMessage({
      content: text.trim(),
      attachment: attachedFile,
      replyTo: replyingTo
    });

    setText('');
    setAttachedFile(null);
    setShowEmojiPicker(false);
    if (onCancelReply) onCancelReply();

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleSendLikeClick = () => {
    if (onSendLike) {
      onSendLike();
    } else {
      onSendMessage({
        content: '👍',
        replyTo: replyingTo
      });
    }
    if (onCancelReply) onCancelReply();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSelectEmoji = (emoji) => {
    setText(prev => prev + emoji);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isImage = file.type.startsWith('image/');
    const reader = new FileReader();

    reader.onload = (event) => {
      setAttachedFile({
        name: file.name,
        type: isImage ? 'image' : 'file',
        size: `${(file.size / 1024).toFixed(1)} KB`,
        url: event.target.result
      });
    };

    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePromptClick = (prompt) => {
    if (prompt.includes('Send quick like')) {
      handleSendLikeClick();
      return;
    }
    setText(prompt.replace(/^[^\w]+/, ''));
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const hasInput = text.trim().length > 0 || attachedFile !== null || isRecordingVoice;

  return (
    <div className="chat-input-wrapper">
      {/* Quick Prompts Bar */}
      <div className="quick-prompts-scroll custom-scroll-x">
        {QUICK_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            className="quick-prompt-pill"
            onClick={() => handlePromptClick(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Quoted Replying Banner */}
      {replyingTo && (
        <div className="replying-banner animate-slide-down">
          <div className="replying-info">
            <span className="replying-label">Replying to {replyingTo.senderName}:</span>
            <span className="replying-snippet">{replyingTo.content.substring(0, 60)}...</span>
          </div>
          <button
            type="button"
            className="reply-cancel-btn"
            onClick={onCancelReply}
            title="Cancel reply"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Attached File Preview Bar */}
      {attachedFile && (
        <div className="attached-preview-banner animate-slide-down">
          {attachedFile.type === 'image' ? (
            <img src={attachedFile.url} alt="preview" className="attached-thumbnail" />
          ) : (
            <FileText size={18} className="attached-file-icon" />
          )}
          <span className="attached-file-title">{attachedFile.name} ({attachedFile.size})</span>
          <button
            type="button"
            className="attached-remove-btn"
            onClick={() => setAttachedFile(null)}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Main Messenger Input Control Bar */}
      <div className="chat-input-control-box">
        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf,.doc,.docx,.txt,.zip"
          style={{ display: 'none' }}
          onChange={handleFileUpload}
        />

        {/* Attachment & Emoji Actions Left */}
        <div className="input-actions-left">
          <button
            type="button"
            className="input-action-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Attach Photo or File"
          >
            <Paperclip size={18} />
          </button>

          <button
            type="button"
            className={`input-action-btn ${showEmojiPicker ? 'active' : ''}`}
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            title="Choose an emoji"
          >
            <Smile size={18} />
          </button>
        </div>

        {/* Voice Note Recording State or Text Area */}
        {isRecordingVoice ? (
          <div className="voice-recording-active-bar animate-fade-in">
            <div className="recording-indicator-dot animate-pulse" />
            <span className="recording-status-text">Recording Audio Clip...</span>
            <span className="recording-time-counter">
              {Math.floor(recordingSeconds / 60)}:{(recordingSeconds % 60).toString().padStart(2, '0')}
            </span>
            <button
              type="button"
              className="voice-cancel-btn"
              onClick={() => setIsRecordingVoice(false)}
            >
              Cancel
            </button>
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            rows={1}
            className="chat-textarea custom-scroll"
            placeholder={
              isAI
                ? "Ask Meta AI anything..."
                : `Aa`
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        )}

        {/* Action Buttons Right: Voice Mic & Send or Quick Like */}
        <div className="input-actions-right">
          {/* Voice Record Toggle */}
          {!text.trim() && !attachedFile && (
            <button
              type="button"
              className={`input-action-btn ${isRecordingVoice ? 'recording-active' : ''}`}
              onClick={() => setIsRecordingVoice(!isRecordingVoice)}
              title={isRecordingVoice ? 'Stop and send audio' : 'Record voice clip'}
            >
              {isRecordingVoice ? <StopCircle size={19} className="text-danger" /> : <Mic size={19} />}
            </button>
          )}

          {/* Dynamic Action: Send button if text/attachment, or Messenger Blue Thumbs Up Like button! */}
          {hasInput ? (
            <button
              type="button"
              className="chat-send-btn can-send animate-pop"
              onClick={handleSend}
              title="Send (Enter)"
            >
              <Send size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="messenger-like-btn animate-pop"
              onClick={handleSendLikeClick}
              title="Send a Like 👍"
            >
              <ThumbsUp size={20} className="like-icon-svg" />
            </button>
          )}
        </div>

        {/* Emoji Picker Popover */}
        {showEmojiPicker && (
          <div className="emoji-picker-popover animate-pop">
            <div className="emoji-popover-header">
              <span>Emojis & Stickers</span>
              <button
                type="button"
                className="close-emoji-btn"
                onClick={() => setShowEmojiPicker(false)}
              >
                <X size={14} />
              </button>
            </div>
            <div className="emoji-categories-list custom-scroll">
              {emojiCategories.map((cat, cIdx) => (
                <div key={cIdx} className="emoji-cat-section">
                  <div className="emoji-cat-title">{cat.title}</div>
                  <div className="emoji-cat-grid">
                    {cat.emojis.map((em, eIdx) => (
                      <button
                        key={eIdx}
                        type="button"
                        className="emoji-item-btn"
                        onClick={() => handleSelectEmoji(em)}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
