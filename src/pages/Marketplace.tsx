import { useState, useEffect } from 'react';
import { Plus, Package } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { MarketplaceItem } from '../types';
import { useAuth } from '../contexts/AuthContext';

export default function Marketplace() {
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { profile } = useAuth();

  useEffect(() => {
    loadItems();
    checkAdminStatus();
  }, [profile]);

  const checkAdminStatus = () => {
    const adminPhones = ['07891052261', '07891052259'];
    setIsAdmin(adminPhones.includes(profile?.phone_number || ''));
  };

  const loadItems = async () => {
    try {
      const { data, error } = await supabase
        .from('marketplace_items')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error('Error loading marketplace items:', error);
    } finally {
      setLoading(false);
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
      <div className="bg-gradient-to-br from-[#0A1F44] to-[#1C1C1E] p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Marketplace</h1>
            <p className="text-gray-400 text-sm mt-1">Medical devices & parts</p>
          </div>
          {isAdmin && (
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl hover:scale-105 transition-transform">
              <Plus className="w-5 h-5 text-white" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <Package className="w-16 h-16 text-gray-500 mb-4" />
            <p className="text-gray-400 text-lg">No items available</p>
            <p className="text-gray-500 text-sm mt-2">
              {isAdmin
                ? 'Add new items to get started'
                : 'Check back soon for new listings'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                  {item.images && item.images.length > 0 ? (
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Package className="w-12 h-12 text-gray-400" />
                  )}
                </div>
                <div className="p-3">
                  <h3 className="text-white font-semibold text-sm line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-blue-400 font-bold">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-gray-500">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {!isAdmin && items.length > 0 && (
        <div className="p-4 bg-blue-500/10 border-t border-blue-500/30">
          <p className="text-blue-400 text-sm text-center">
            Contact admin to list your items: 07891052261 or 07891052259
          </p>
        </div>
      )}
    </div>
  );
}
