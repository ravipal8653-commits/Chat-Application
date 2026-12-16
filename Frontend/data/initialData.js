// Mock data for NexTalk Chat with Robi, Sourav, Arka, Pathik, and Rishav

export const DEMO_ACCOUNTS = [
  {
    id: 'user-robi',
    name: 'Robi Islam',
    username: 'robi',
    phone: '+1 (555) 019-2831',
    email: 'robi@nextalk.io',
    password: 'password123',
    role: 'Frontend Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
    status: 'online',
    about: 'Hey there! I am using NexTalk.',
    customStatus: 'Available 💬'
  },
  {
    id: 'user-sourav',
    name: 'Sourav Das',
    username: 'sourav',
    phone: '+1 (555) 024-8842',
    email: 'sourav@nextalk.io',
    password: 'password123',
    role: 'Backend & Cloud Engineer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    status: 'online',
    about: 'Busy building real-time microservices ⚡',
    customStatus: 'At work 💻'
  },
  {
    id: 'user-arka',
    name: 'Arka Sen',
    username: 'arka',
    phone: '+1 (555) 039-4419',
    email: 'arka@nextalk.io',
    password: 'password123',
    role: 'Full-Stack Developer',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    status: 'offline',
    lastSeen: 'today at 11:42 AM',
    about: 'Code, coffee & music 🎧',
    customStatus: 'Coding 🚀'
  },
  {
    id: 'user-pathik',
    name: 'Pathik Roy',
    username: 'pathik',
    phone: '+1 (555) 041-7723',
    email: 'pathik@nextalk.io',
    password: 'password123',
    role: 'Lead Architect',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #00A884 0%, #008069 100%)',
    status: 'online',
    about: 'Designing high performance chat apps 📱',
    customStatus: 'Online 🟢'
  },
  {
    id: 'user-rishav',
    name: 'Rishav Sharma',
    username: 'rishav',
    phone: '+1 (555) 058-9931',
    email: 'rishav@nextalk.io',
    password: 'password123',
    role: 'UI/UX Designer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    status: 'online',
    about: 'Crafting pixel-perfect NexTalk UI 🎨',
    customStatus: 'In a meeting 📊'
  }
];

export const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-robi',
    type: 'dm',
    name: 'Robi Islam',
    username: 'robi',
    badge: 'online',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
    status: 'online',
    about: 'Hey there! I am using NexTalk.',
    unread: 1,
    pinned: true,
    lastMessageTime: '11:50 AM',
    messages: [
      {
        id: 'msg-robi-1',
        senderId: 'user-robi',
        senderName: 'Robi Islam',
        content: `Hey! 👋 Welcome to NexTalk. The 5 contacts (Robi, Sourav, Arka, Pathik, Rishav) are ready!`,
        timestamp: '11:40 AM',
        status: 'seen' // Blue ticks ✓✓
      },
      {
        id: 'msg-robi-2',
        senderId: 'current-user',
        senderName: 'You',
        content: `Hey Robi! Looks amazing with the double blue ticks and NexTalk theme.`,
        timestamp: '11:45 AM',
        status: 'seen' // Blue ticks ✓✓
      },
      {
        id: 'msg-robi-3',
        senderId: 'user-robi',
        senderName: 'Robi Islam',
        content: `Send me a message to test real-time typing, single tick, double tick, and blue ticks seen receipts! 🚀`,
        timestamp: '11:50 AM',
        status: 'seen'
      }
    ]
  },
  {
    id: 'conv-sourav',
    type: 'dm',
    name: 'Sourav Das',
    username: 'sourav',
    badge: 'online',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    status: 'online',
    about: 'Busy building real-time microservices ⚡',
    unread: 0,
    pinned: true,
    lastMessageTime: '11:32 AM',
    messages: [
      {
        id: 'msg-sourav-1',
        senderId: 'user-sourav',
        senderName: 'Sourav Das',
        content: `Hi! The backend WebSocket latency is down to 8ms. All 5 contacts are synced with real-time presence.`,
        timestamp: '11:30 AM',
        status: 'seen'
      },
      {
        id: 'msg-sourav-2',
        senderId: 'current-user',
        senderName: 'You',
        content: `Great work Sourav! Ready for high-volume messaging.`,
        timestamp: '11:32 AM',
        status: 'seen'
      }
    ]
  },
  {
    id: 'conv-arka',
    type: 'dm',
    name: 'Arka Sen',
    username: 'arka',
    badge: 'last seen today at 11:42 AM',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    status: 'offline',
    lastSeen: 'today at 11:42 AM',
    about: 'Code, coffee & music 🎧',
    unread: 0,
    pinned: false,
    lastMessageTime: '11:20 AM',
    messages: [
      {
        id: 'msg-arka-1',
        senderId: 'user-arka',
        senderName: 'Arka Sen',
        content: `Hey team! I updated the profile photo upload and custom avatar selector. You can now change your profile picture anytime.`,
        timestamp: '11:15 AM',
        status: 'seen'
      },
      {
        id: 'msg-arka-2',
        senderId: 'current-user',
        senderName: 'You',
        content: `Awesome feature Arka! Testing it right now. 👍`,
        timestamp: '11:20 AM',
        status: 'delivered' // Double grey ticks ✓✓ (unseen because Arka is offline)
      }
    ]
  },
  {
    id: 'conv-pathik',
    type: 'dm',
    name: 'Pathik Roy',
    username: 'pathik',
    badge: 'online',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #00A884 0%, #008069 100%)',
    status: 'online',
    about: 'Designing high performance chat apps 📱',
    unread: 0,
    pinned: false,
    lastMessageTime: '10:15 AM',
    messages: [
      {
        id: 'msg-pathik-1',
        senderId: 'user-pathik',
        senderName: 'Pathik Roy',
        content: `Hey! I verified the 5 users ordered sequence: 1. Robi, 2. Sourav, 3. Arka, 4. Pathik, 5. Rishav. Everything matches specifications! 🚀`,
        timestamp: '10:10 AM',
        status: 'seen'
      },
      {
        id: 'msg-pathik-2',
        senderId: 'current-user',
        senderName: 'You',
        content: `Thanks Pathik! Let's do a voice note or call test too.`,
        timestamp: '10:15 AM',
        status: 'seen'
      }
    ]
  },
  {
    id: 'conv-rishav',
    type: 'dm',
    name: 'Rishav Sharma',
    username: 'rishav',
    badge: 'online',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    status: 'online',
    about: 'Crafting pixel-perfect NexTalk UI 🎨',
    unread: 0,
    pinned: false,
    lastMessageTime: '09:45 AM',
    messages: [
      {
        id: 'msg-rishav-1',
        senderId: 'user-rishav',
        senderName: 'Rishav Sharma',
        content: `Good morning! 🎨 Check out the NexTalk chat doodle background and message bubble tails:`,
        attachment: {
          type: 'image',
          name: 'nextalk-preview.png',
          url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
          size: '1.2 MB'
        },
        timestamp: '09:40 AM',
        status: 'seen'
      },
      {
        id: 'msg-rishav-2',
        senderId: 'current-user',
        senderName: 'You',
        content: `Looks super authentic Rishav! Exactly like real NexTalk. ✨`,
        timestamp: '09:45 AM',
        status: 'seen'
      }
    ]
  },
  {
    id: 'conv-group-squad',
    type: 'group',
    name: 'Dev Squad (5 Members)',
    badge: 'Robi, Sourav, Arka, Pathik, Rishav',
    avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #00A884 0%, #128C7E 100%)',
    status: 'online',
    description: 'Group created for Robi, Sourav, Arka, Pathik, Rishav',
    unread: 2,
    pinned: true,
    lastMessageTime: '11:55 AM',
    membersCount: 5,
    messages: [
      {
        id: 'msg-grp-1',
        senderId: 'user-robi',
        senderName: 'Robi Islam',
        content: `Hey everyone! Let's do our daily sprint sync at 3 PM. 📞`,
        timestamp: '11:52 AM',
        status: 'seen'
      },
      {
        id: 'msg-grp-2',
        senderId: 'user-sourav',
        senderName: 'Sourav Das',
        content: `I'll present the API benchmarking results. 📊`,
        timestamp: '11:54 AM',
        status: 'seen'
      },
      {
        id: 'msg-grp-3',
        senderId: 'user-rishav',
        senderName: 'Rishav Sharma',
        content: `And I will showcase the profile picture upload modal! 🎨`,
        timestamp: '11:55 AM',
        status: 'seen'
      }
    ]
  },
  {
    id: 'conv-meta-ai',
    type: 'ai',
    name: 'NexTalk AI',
    badge: 'NexTalk AI Assistant',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    color: 'linear-gradient(135deg, #0084FF 0%, #A824FF 100%)',
    status: 'online',
    description: 'Ask NexTalk AI anything: quick answers, code snippets, calculations, and ideas.',
    unread: 0,
    pinned: false,
    lastMessageTime: '09:00 AM',
    messages: [
      {
        id: 'msg-ai-1',
        senderId: 'ai',
        senderName: 'NexTalk AI',
        content: `Hi! 👋 I'm **NexTalk AI** inside NexTalk. 

Ask me anything:
- ⚡ **Code & Logic**: React hooks, CSS layout, JavaScript algorithms
- 💡 **Summaries & Writing**: Draft messages, emails, notes
- 🔍 **General Knowledge & Tips**: Instant answers anytime!`,
        timestamp: '09:00 AM',
        status: 'seen'
      }
    ]
  }
];

export const SMART_RESPONSES = {
  robi: [
    `Got it! Checking the NexTalk frontend updates now. 🚀`,
    `Awesome! The double blue ticks (✓✓) are working seamlessly. 👍`,
    `Sounds great! Let's sync with Sourav, Arka, Pathik, and Rishav soon. ✨`,
    `Checked and verified! Looks 100% sharp. 🔥`
  ],
  sourav: [
    `Microservice response time logged at 7ms! Everything is optimal. ⚡`,
    `Received your message! Adding it to the backend sync queue. 👍`,
    `The cloud sockets are handling real-time presence effortlessly. 🚀`
  ],
  arka: [
    `Hey! Just got back online. The profile photo change feature works like magic! 🎨`,
    `Nice! Verified the status indicator and seen/unseen receipts. 👏`,
    `Awesome! Let me know if we need to add any other preset avatars.`
  ],
  pathik: [
    `Architecture test passed with zero dropouts! ⚡`,
    `The 5-name sequence (Robi, Sourav, Arka, Pathik, Rishav) is perfectly synced. 🚀`,
    `Great progress team! Ready for rollout.`
  ],
  rishav: [
    `Love the NexTalk dark theme wallpaper with custom pattern! 🎨`,
    `The message bubble tails and gradients feel so natural. ✨`,
    `Sending you the updated design specs now. 👍`
  ],
  group: [
    `Robi: Count me in for the 3 PM sync! 🤝`,
    `Sourav: Microservice logs are uploaded. 📊`,
    `Arka: I'm ready with the profile avatar demo! 📸`,
    `Pathik: Perfect, see you all on call. 🚀`,
    `Rishav: Setting up the shared screen now. 🎨`
  ]
};

export const SMART_AI_RESPONSES = [
  {
    keywords: ['react', 'code', 'snippet', 'hook'],
    response: `Here is a custom hook for NexTalk message receipts & typing status:

\`\`\`jsx
import { useState, useEffect } from 'react';

export function useNexTalkReceipt(messageId) {
  const [status, setStatus] = useState('sent'); // 'sent' (✓) -> 'delivered' (✓✓) -> 'seen' (✓✓ blue)

  useEffect(() => {
    const t1 = setTimeout(() => setStatus('delivered'), 400);
    const t2 = setTimeout(() => setStatus('seen'), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [messageId]);

  return status;
}
\`\`\``
  },
  {
    keywords: ['nextalk', 'whatsapp', 'features', 'contacts', 'names'],
    response: `📱 **NexTalk Chat Application Features**:

1. 👥 **5 Contacts Ordered**:
   - 1️⃣ **Robi Islam** (Frontend Dev)
   - 2️⃣ **Sourav Das** (Backend Dev)
   - 3️⃣ **Arka Sen** (Full-Stack Dev)
   - 4️⃣ **Pathik Roy** (Lead Architect)
   - 5️⃣ **Rishav Sharma** (UI/UX Designer)
2. 👁️ **Read Receipts**:
   - Single grey tick (✓): Sent
   - Double grey ticks (✓✓): Delivered / Unseen
   - **Double blue ticks (✓✓)**: **Seen / Read**
3. 📸 **Profile Picture Customizer**: Upload any photo from your device or choose custom presets!
4. 🟢 **Online / Offline Status**: Real-time presence with "online", "typing...", and "last seen".`
  }
];

export const QUICK_PROMPTS = [
  "📸 Change profile picture",
  "✓✓ Check blue ticks",
  "👥 View 5 contacts",
  "💻 React custom hook",
  "😄 Tell a NexTalk joke"
];

export const INITIAL_STATUSES = [
  {
    userId: 'user-robi',
    userName: 'Robi Islam',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    statuses: [
      {
        id: 'status-robi-1',
        type: 'text',
        bg: '#005c4b',
        font: 'system-ui, -apple-system, sans-serif',
        content: '🚀 Rolling out new NexTalk features! Real-time typing and read receipts live.',
        timestamp: '35 minutes ago',
        views: 12
      },
      {
        id: 'status-robi-2',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
        caption: 'Sprint review with the team! 💻✨',
        timestamp: '25 minutes ago',
        views: 8
      }
    ]
  },
  {
    userId: 'user-sourav',
    userName: 'Sourav Das',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    statuses: [
      {
        id: 'status-sourav-1',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
        caption: 'Backend microservice stress testing at 100k req/s ⚡ All green!',
        timestamp: '1 hour ago',
        views: 15
      }
    ]
  },
  {
    userId: 'user-arka',
    userName: 'Arka Sen',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    statuses: [
      {
        id: 'status-arka-1',
        type: 'text',
        bg: '#5e35b1',
        font: 'Georgia, serif',
        content: 'Code, coffee ☕ & synthwave beats 🎧. Have a productive Friday everyone!',
        timestamp: '2 hours ago',
        views: 19
      }
    ]
  },
  {
    userId: 'user-pathik',
    userName: 'Pathik Roy',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    statuses: [
      {
        id: 'status-pathik-1',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
        caption: 'Architecting ultra-low latency distributed cloud clusters 🌐',
        timestamp: '3 hours ago',
        views: 22
      }
    ]
  },
  {
    userId: 'user-rishav',
    userName: 'Rishav Sharma',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    statuses: [
      {
        id: 'status-rishav-1',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
        caption: 'Pixel perfect NexTalk design system in Figma 🎨✨',
        timestamp: '5 hours ago',
        views: 14
      }
    ]
  }
];
