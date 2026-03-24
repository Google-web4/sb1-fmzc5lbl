import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Home from './pages/Home';
import DeviceDetails from './pages/DeviceDetails';
import Videos from './pages/Videos';
import Community from './pages/Community';
import AIChat from './pages/AIChat';
import QA from './pages/QA';
import Marketplace from './pages/Marketplace';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';

function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [aiChatDeviceId, setAIChatDeviceId] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#000000] via-[#0A1F44] to-[#1C1C1E] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const handleDeviceClick = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
  };

  const handleBackFromDevice = () => {
    setSelectedDeviceId(null);
    setActiveTab('home');
  };

  const handleOpenAIChat = (deviceId?: string) => {
    setAIChatDeviceId(deviceId || null);
    setActiveTab('ai');
  };

  const handleBackFromAIChat = () => {
    setAIChatDeviceId(null);
  };

  const renderContent = () => {
    if (selectedDeviceId) {
      return (
        <DeviceDetails
          deviceId={selectedDeviceId}
          onBack={handleBackFromDevice}
          onAIChat={handleOpenAIChat}
        />
      );
    }

    if (aiChatDeviceId && activeTab === 'ai') {
      return (
        <AIChat
          deviceId={aiChatDeviceId}
          onBack={handleBackFromAIChat}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return <Home onDeviceClick={handleDeviceClick} />;
      case 'videos':
        return <Videos />;
      case 'community':
        return <Community />;
      case 'ai':
        return <AIChat />;
      case 'qa':
        return <QA />;
      case 'marketplace':
        return <Marketplace />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onDeviceClick={handleDeviceClick} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-[#000000] to-[#1C1C1E] overflow-hidden">
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
      {!selectedDeviceId && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
