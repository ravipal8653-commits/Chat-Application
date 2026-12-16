import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  PhoneOff, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Lock,
  MessageSquare
} from 'lucide-react';
import { playSound } from '../../utils/audio';
import Avatar from '../common/Avatar';

export default function CallModal({
  callType = 'audio', // 'audio' | 'video'
  conversation,
  currentUser,
  onEndCall,
  soundEnabled = true
}) {
  const [callStatus, setCallStatus] = useState('calling'); // 'calling' | 'connected'
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(callType === 'video');
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  // Play ringtone on start
  useEffect(() => {
    playSound('ring', soundEnabled);
    const ringInterval = setInterval(() => {
      playSound('ring', soundEnabled);
    }, 2400);

    const connectTimeout = setTimeout(() => {
      clearInterval(ringInterval);
      setCallStatus('connected');
      playSound('reaction', soundEnabled);
    }, 3200);

    return () => {
      clearInterval(ringInterval);
      clearTimeout(connectTimeout);
    };
  }, [soundEnabled]);

  // Call timer once connected
  useEffect(() => {
    let timer;
    if (callStatus === 'connected') {
      timer = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [callStatus]);

  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEnd = () => {
    playSound('click', soundEnabled);
    onEndCall();
  };

  return (
    <div className="wa-modal-overlay animate-fade-in">
      <div className={`wa-call-modal-card ${callType === 'video' ? 'video-mode' : 'audio-mode'} animate-pop`}>
        {/* Top Header */}
        <div className="wa-call-header-bar">
          <div className="wa-call-type-badge">
            <MessageSquare size={16} className="text-whatsapp-green" />
            <span>NexTalk {callType === 'video' ? 'Video' : 'Voice'} Call</span>
          </div>
          <div className="wa-call-encryption-tag">
            <Lock size={12} />
            <span>End-to-end encrypted</span>
          </div>
        </div>

        {/* Main Call Stage */}
        <div className="wa-call-stage-area">
          {callType === 'video' && isVideoEnabled ? (
            <div className="wa-call-video-grid">
              {/* Remote Contact Video Simulation */}
              <div className="wa-remote-video-frame">
                <div className="wa-video-overlay-info">
                  <Avatar
                    src={conversation?.avatar}
                    name={conversation?.name}
                    size={96}
                    fontSize={36}
                  />
                  <span className="wa-remote-video-name">{conversation?.name}</span>
                </div>
              </div>

              {/* Local User Mini PiP Preview */}
              <div className="wa-local-pip-frame">
                <Avatar
                  src={currentUser?.avatar}
                  name={currentUser?.name || 'You'}
                  size={64}
                  fontSize={24}
                  gradient={currentUser?.color}
                />
                <span className="wa-local-pip-label">You</span>
              </div>
            </div>
          ) : (
            <div className="wa-call-audio-stage">
              <div className={`wa-call-avatar-pulse-wrap ${callStatus === 'calling' ? 'is-ringing' : 'is-connected'}`}>
                <div className="wa-pulse-ring ring-1" />
                <div className="wa-pulse-ring ring-2" />
                <Avatar
                  src={conversation?.avatar}
                  name={conversation?.name}
                  size={110}
                  fontSize={44}
                  className="wa-call-avatar"
                />
              </div>

              <h2 className="wa-call-contact-name">{conversation?.name}</h2>
              <div className="wa-call-status-label">
                {callStatus === 'calling' ? (
                  <span className="animate-pulse">Ringing NexTalk...</span>
                ) : (
                  <span className="wa-call-connected-text">Connected • {formatTime(seconds)}</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Call Controls */}
        <div className="wa-call-controls-bar">
          {/* Mute Mic Toggle */}
          <button
            type="button"
            className={`wa-call-ctrl-btn ${isMuted ? 'active-danger' : ''}`}
            onClick={() => setIsMuted(!isMuted)}
            title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
          >
            {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>

          {/* Toggle Camera */}
          <button
            type="button"
            className={`wa-call-ctrl-btn ${!isVideoEnabled ? 'active-danger' : ''}`}
            onClick={() => setIsVideoEnabled(!isVideoEnabled)}
            title={isVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
          >
            {isVideoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
            <span>{isVideoEnabled ? 'Camera On' : 'Camera Off'}</span>
          </button>

          {/* Speaker */}
          <button
            type="button"
            className={`wa-call-ctrl-btn ${!isSpeakerOn ? 'active-muted' : ''}`}
            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            title={isSpeakerOn ? 'Mute speaker' : 'Turn on speaker'}
          >
            {isSpeakerOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
            <span>{isSpeakerOn ? 'Speaker' : 'Muted'}</span>
          </button>

          {/* Hangup Red Button */}
          <button
            type="button"
            className="wa-call-hangup-btn"
            onClick={handleEnd}
            title="End Call"
          >
            <PhoneOff size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
