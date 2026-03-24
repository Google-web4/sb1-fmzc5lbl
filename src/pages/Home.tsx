import { useState, useEffect } from 'react';
import { Search, Bookmark } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Device } from '../types';

interface HomeProps {
  onDeviceClick: (deviceId: string) => void;
}

export default function Home({ onDeviceClick }: HomeProps) {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const { data, error } = await supabase
        .from('devices')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDevices(data || []);
    } catch (error) {
      console.error('Error loading devices:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDevices = devices.filter(
    (device) =>
      device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.manufacturer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gradient-to-br from-[#0A1F44] to-[#1C1C1E] p-6 pb-4">
        <h1 className="text-2xl font-bold text-white mb-4">Medical Devices</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search devices..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        {filteredDevices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No devices found</p>
            <p className="text-gray-500 text-sm mt-2">
              {searchQuery ? 'Try a different search' : 'Devices will appear here'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredDevices.map((device) => (
              <button
                key={device.id}
                onClick={() => onDeviceClick(device.id)}
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-200 hover:scale-[1.02] active:scale-95"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center relative">
                  {device.image_url ? (
                    <img
                      src={device.image_url}
                      alt={device.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-4xl">🏥</div>
                  )}
                  <button className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm p-2 rounded-full">
                    <Bookmark className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="p-3">
                  <h3 className="text-white font-semibold text-sm line-clamp-1">
                    {device.name}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2">
                    {device.short_description || device.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
