import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  AlertTriangle,
  Wrench,
  FileText,
  MessageSquare,
  StickyNote,
  Bookmark,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Device, DeviceDetails as DeviceDetailsType } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface DeviceDetailsProps {
  deviceId: string;
  onBack: () => void;
  onAIChat: (deviceId: string) => void;
}

export default function DeviceDetails({
  deviceId,
  onBack,
  onAIChat,
}: DeviceDetailsProps) {
  const [device, setDevice] = useState<Device | null>(null);
  const [details, setDetails] = useState<DeviceDetailsType | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [userNote, setUserNote] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    loadDeviceData();
    loadUserNote();
  }, [deviceId]);

  const loadDeviceData = async () => {
    try {
      const { data: deviceData, error: deviceError } = await supabase
        .from('devices')
        .select('*')
        .eq('id', deviceId)
        .maybeSingle();

      if (deviceError) throw deviceError;
      setDevice(deviceData);

      const { data: detailsData, error: detailsError } = await supabase
        .from('device_details')
        .select('*')
        .eq('device_id', deviceId)
        .maybeSingle();

      if (detailsError) throw detailsError;
      setDetails(detailsData);
    } catch (error) {
      console.error('Error loading device:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserNote = async () => {
    if (!user) return;

    try {
      const { data } = await supabase
        .from('user_notes')
        .select('content')
        .eq('device_id', deviceId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (data) setUserNote(data.content);
    } catch (error) {
      console.error('Error loading note:', error);
    }
  };

  const saveNote = async () => {
    if (!user) return;

    try {
      const { error } = await supabase.from('user_notes').upsert(
        {
          user_id: user.id,
          device_id: deviceId,
          content: userNote,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,device_id' }
      );

      if (error) throw error;
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!device) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-400">Device not found</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'faults', label: 'Faults', icon: AlertTriangle },
    { id: 'repairs', label: 'Repairs', icon: Wrench },
    { id: 'notes', label: 'Notes', icon: StickyNote },
  ];

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#000000] to-[#1C1C1E]">
      <div className="bg-gradient-to-br from-[#0A1F44] to-[#1C1C1E] p-4">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="bg-white/5 backdrop-blur-sm p-2 rounded-xl border border-white/10"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white flex-1 line-clamp-1">
            {device.name}
          </h1>
          <button className="bg-white/5 backdrop-blur-sm p-2 rounded-xl border border-white/10">
            <Bookmark className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-4 border border-white/10">
          {device.image_url ? (
            <img
              src={device.image_url}
              alt={device.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          ) : (
            <div className="text-6xl">🏥</div>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
              <h2 className="text-white font-bold text-lg mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                {device.overview || 'No overview available.'}
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
              <h2 className="text-white font-bold text-lg mb-3">
                Technical Specifications
              </h2>
              {Object.keys(device.technical_specs).length > 0 ? (
                <div className="space-y-2">
                  {Object.entries(device.technical_specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-gray-400">{key}:</span>
                      <span className="text-white">{String(value)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No specifications available.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'faults' && (
          <div className="space-y-3">
            {details?.common_faults && (details.common_faults as unknown[]).length > 0 ? (
              (details.common_faults as Array<{ title: string; description: string }>).map((fault, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                >
                  <h3 className="text-white font-semibold mb-2">{fault.title}</h3>
                  <p className="text-gray-300 text-sm">{fault.description}</p>
                </div>
              ))
            ) : (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center">
                <AlertTriangle className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400">No common faults documented yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'repairs' && (
          <div className="space-y-3">
            {details?.repairs_maintenance &&
            (details.repairs_maintenance as unknown[]).length > 0 ? (
              (details.repairs_maintenance as Array<{ title: string; description: string }>).map(
                (repair, index) => (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                  >
                    <h3 className="text-white font-semibold mb-2">{repair.title}</h3>
                    <p className="text-gray-300 text-sm">{repair.description}</p>
                  </div>
                )
              )
            ) : (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center">
                <Wrench className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400">No repair guides available yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <h3 className="text-white font-semibold mb-3">Your Notes</h3>
              <textarea
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                onBlur={saveNote}
                placeholder="Add your personal notes about this device..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 min-h-[200px]"
              />
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-10">
        <button
          onClick={() => onAIChat(deviceId)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
