import { useState, useEffect, useRef } from 'react';
import { Send, Smile } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userInitial: string;
  content: string;
  timestamp: string;
}

export default function Community() {
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const STORAGE_KEY = 'eme_community_chat';

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const loadedMessages = stored ? JSON.parse(stored) : [];
      setMessages(loadedMessages);
      setLoading(false);
    } catch (error) {
      console.error('Error loading messages:', error);
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = () => {
    if (!inputValue.trim() || !user || !profile) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      userName: profile.full_name,
      userInitial: profile.full_name[0].toUpperCase(),
      content: inputValue.trim(),
      timestamp: new Date().toLocaleTimeString('ar-IQ', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMessages));
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#000000] to-[#1C1C1E]">
      <div className="bg-gradient-to-br from-[#0A1F44] to-[#1C1C1E] p-4 border-b border-white/10">
        <h1 className="text-xl font-bold text-white">Engineering Community</h1>
        <p className="text-gray-400 text-sm">Connect with biomedical engineers worldwide</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div>
              <div className="text-5xl mb-4">💬</div>
              <p className="text-gray-400">No messages yet</p>
              <p className="text-gray-500 text-sm mt-2">Be the first to start the conversation!</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.userId === user?.id ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${
                    msg.userId === user?.id
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                      : 'bg-gradient-to-br from-purple-500 to-purple-600'
                  }`}
                >
                  {msg.userInitial}
                </div>
                <div className={`flex flex-col ${msg.userId === user?.id ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-300 text-sm font-semibold">{msg.userName}</span>
                    <span className="text-gray-500 text-xs">{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-xs mt-1 px-4 py-2 rounded-2xl break-words ${
                      msg.userId === user?.id
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                        : 'bg-white/5 border border-white/10 text-gray-200'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className="border-t border-white/10 bg-gradient-to-b from-[#1C1C1E] to-[#000000] p-4">
        <div className="flex gap-3">
          <button className="text-white p-3 hover:bg-white/5 rounded-xl transition-colors">
            <Smile className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="رسالة إلى المجتمع..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim()}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
