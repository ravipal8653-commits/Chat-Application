import React, { useState, useRef } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Check, 
  Upload, 
  Camera, 
  MessageSquare,
  Smartphone,
  Info
} from 'lucide-react';
import { DEMO_ACCOUNTS } from '../../data/initialData';
import Avatar from '../common/Avatar';

export default function AuthPage({ onLogin, addToast }) {
  // Mode: 'login' | 'signup'
  const [mode, setMode] = useState('login');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [about, setAbout] = useState('Hey there! I am using NexTalk.');
  const [customAvatar, setCustomAvatar] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const fileInputRef = useRef(null);

  // Handle Photo Upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setCustomAvatar(event.target.result);
      addToast({
        type: 'success',
        title: 'Photo Uploaded',
        message: 'Profile picture attached successfully.'
      });
    };
    reader.readAsDataURL(file);
  };

  // 1-Click Fast Login for the 5 Demo Contacts (Robi, Sourav, Arka, Pathik, Rishav)
  const handleSelectDemo = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setSelectedUser(account);
    setCustomAvatar(account.avatar);
    setErrors({});
    addToast({
      type: 'info',
      title: `${account.name} Selected`,
      message: `Mail ID: ${account.email} filled. Click Log In to continue.`
    });
  };

  // Submit Login / Signup Form
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};

    const cleanEmail = email.trim().toLowerCase();

    if (mode === 'signup') {
      if (!name.trim()) errs.name = 'Please enter your full name';
      if (!cleanEmail) errs.email = 'Please enter your mail ID';
      else if (!cleanEmail.includes('@')) errs.email = 'Please enter a valid mail ID (e.g. user@nextalk.io)';
      if (!password || password.length < 6) errs.password = 'Password must be at least 6 characters';

      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }

      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        const newUser = {
          id: `user-${Date.now()}`,
          name: name.trim(),
          username: cleanEmail.split('@')[0],
          email: cleanEmail,
          phone: phone.trim() || `+1 (555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
          role: 'NexTalk Member',
          avatar: customAvatar,
          status: 'online',
          about: about.trim() || 'Hey there! I am using NexTalk.',
          customStatus: 'Available 💬'
        };
        addToast({
          type: 'success',
          title: 'Account Created',
          message: `Welcome to NexTalk, ${newUser.name}!`
        });
        onLogin(newUser, rememberMe);
      }, 400);
      return;
    }

    // Login Validation
    if (!cleanEmail) {
      errs.email = 'Please enter your mail ID or username';
    }
    if (!password) {
      errs.password = 'Please enter your password';
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Check if matching one of the 5 demo accounts
    const matched = DEMO_ACCOUNTS.find(
      acc => acc.email.toLowerCase() === cleanEmail ||
             acc.username.toLowerCase() === cleanEmail ||
             acc.name.toLowerCase().includes(cleanEmail) ||
             acc.phone.replace(/[\s()-]/g, '').includes(cleanEmail.replace(/[\s()-]/g, ''))
    );

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const userToLogin = matched ? {
        ...matched,
        avatar: customAvatar || matched.avatar
      } : {
        id: `user-${Date.now()}`,
        name: cleanEmail.split('@')[0].toUpperCase(),
        username: cleanEmail.split('@')[0],
        email: cleanEmail,
        phone: '+1 (555) 012-3456',
        role: 'Verified User',
        avatar: customAvatar,
        status: 'online',
        about: 'Hey there! I am using NexTalk.',
        customStatus: 'Available 💬'
      };

      addToast({
        type: 'success',
        title: 'Logged In Successfully',
        message: `Welcome back, ${userToLogin.name}!`
      });
      onLogin(userToLogin, rememberMe);
    }, 450);
  };

  return (
    <div className="white-auth-page animate-fade-in">
      {/* Background soft styling */}
      <div className="white-auth-container">
        {/* Top WhatsApp Branding Header */}
        <div className="white-auth-brand">
          <div className="white-auth-logo-badge">
            <MessageSquare size={32} className="wa-logo-icon" />
          </div>
          <h1 className="white-auth-title">NexTalk</h1>
          <p className="white-auth-subtitle">Simple. Reliable. Private messaging and calling.</p>
        </div>

        {/* Main Clean White Card */}
        <div className="white-auth-card shadow-card animate-pop">
          {/* Tabs: Sign In / Create Account */}
          <div className="white-auth-tabs">
            <button
              type="button"
              className={`white-auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => { setMode('login'); setErrors({}); }}
            >
              Sign In with Mail ID
            </button>
            <button
              type="button"
              className={`white-auth-tab ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => { setMode('signup'); setErrors({}); }}
            >
              Create New Account
            </button>
          </div>

          {/* 5 Contacts 1-Click Fast Login Strip */}
          {mode === 'login' && (
            <div className="white-demo-strip">
              <div className="white-demo-header">
                <Sparkles size={14} className="text-whatsapp-green" />
                <span>1-Click Fast Login (5 Contacts in order):</span>
              </div>
              <div className="white-demo-grid">
                {DEMO_ACCOUNTS.map((acc, index) => (
                  <button
                    key={acc.id}
                    type="button"
                    className={`white-demo-btn ${email === acc.email ? 'selected' : ''}`}
                    onClick={() => handleSelectDemo(acc)}
                    title={`Login as ${acc.name} (${acc.email})`}
                  >
                    <span className="demo-order-badge">{index + 1}</span>
                    <Avatar src={acc.avatar} name={acc.name} size={28} />
                    <div className="demo-btn-info">
                      <span className="demo-btn-name">{acc.name.split(' ')[0]}</span>
                      <span className="demo-btn-mail">{acc.email}</span>
                    </div>
                    {email === acc.email && <Check size={14} className="text-whatsapp-green" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="white-auth-form">
            {mode === 'signup' && (
              <>
                {/* Profile Picture Upload Section */}
                <div className="white-photo-upload-row">
                  <div className="white-avatar-preview" onClick={() => fileInputRef.current?.click()}>
                    <Avatar
                      src={customAvatar}
                      name={name || 'You'}
                      size={68}
                      fontSize={26}
                    />
                    <div className="white-camera-overlay">
                      <Camera size={18} />
                    </div>
                  </div>
                  <div className="white-photo-text">
                    <button
                      type="button"
                      className="white-upload-trigger"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={14} />
                      <span>Upload Profile Picture</span>
                    </button>
                    <span className="white-photo-hint">Add a photo or leave blank to use your name initials</span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handlePhotoUpload}
                  />
                </div>

                {/* Full Name */}
                <div className="white-field">
                  <label className="white-label">Your Name</label>
                  <div className="white-input-wrap">
                    <User size={18} className="white-input-icon" />
                    <input
                      type="text"
                      className="white-input"
                      placeholder="e.g. Robi Islam, Sourav Das..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  {errors.name && <span className="white-error">{errors.name}</span>}
                </div>

                {/* Phone Number */}
                <div className="white-field">
                  <label className="white-label">Phone Number (Optional)</label>
                  <div className="white-input-wrap">
                    <Smartphone size={18} className="white-input-icon" />
                    <input
                      type="text"
                      className="white-input"
                      placeholder="+1 (555) 019-2831"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Mail ID Input */}
            <div className="white-field">
              <label className="white-label">
                <span>Enter your Mail ID / Username</span>
              </label>
              <div className={`white-input-wrap ${errors.email ? 'has-error' : ''}`}>
                <Mail size={18} className="white-input-icon" />
                <input
                  type="text"
                  className="white-input"
                  placeholder="e.g. robi@nextalk.io, sourav@nextalk.io, pathik@nextalk.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                />
              </div>
              {errors.email && <span className="white-error">{errors.email}</span>}
            </div>

            {/* Password Input */}
            <div className="white-field">
              <div className="white-label-row">
                <label className="white-label">Enter Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    className="white-forgot-link"
                    onClick={() => {
                      setPassword('password123');
                      addToast({
                        type: 'info',
                        title: 'Demo Password Auto-filled',
                        message: 'Demo password is password123'
                      });
                    }}
                  >
                    Use default password (password123)
                  </button>
                )}
              </div>
              <div className={`white-input-wrap ${errors.password ? 'has-error' : ''}`}>
                <Lock size={18} className="white-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="white-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="white-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <span className="white-error">{errors.password}</span>}
            </div>

            {/* Remember Me Checkbox */}
            <div className="white-remember-row">
              <label className="white-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Keep me signed in</span>
              </label>
              <div className="white-security-badge">
                <ShieldCheck size={14} className="text-whatsapp-green" />
                <span>End-to-end encrypted</span>
              </div>
            </div>

            {/* Primary Log In Green Button */}
            <button
              type="submit"
              className="white-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="white-spinner" />
              ) : (
                <>
                  <span>{mode === 'login' ? 'Log In to NexTalk' : 'Create Account & Open NexTalk'}</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Footer Security Notice */}
          <div className="white-auth-footer">
            <p>🔒 Your personal messages and calls are end-to-end encrypted.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
