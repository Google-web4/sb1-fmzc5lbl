import { useState } from 'react';
import { LogOut, Camera, Award, Bookmark, MessageSquare, CreditCard as Edit2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { profile, signOut, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(profile?.full_name || '');

  const handleSave = async () => {
    try {
      await updateProfile({ full_name: fullName });
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'from-purple-500 to-pink-500';
      case 'Professional':
        return 'from-blue-500 to-purple-500';
      default:
        return 'from-green-500 to-blue-500';
    }
  };

  const getLevelNumber = () => {
    const levels = { Beginner: 1, Professional: 2, Expert: 3 };
    return levels[profile?.user_level as keyof typeof levels] || 1;
  };

  const progressPercent = ((profile?.points || 0) % 1000) / 10;

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#000000] to-[#1C1C1E] overflow-y-auto pb-20">
      <div className={`bg-gradient-to-br ${getLevelColor(profile?.user_level || 'Beginner')} px-6 py-8 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative flex items-start justify-between mb-6">
          <h1 className="text-3xl font-bold text-white">Profile</h1>
          <button
            onClick={() => signOut()}
            className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-xl hover:bg-white/30 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="relative mb-6">
            <div
              className={`w-32 h-32 bg-gradient-to-br ${getLevelColor(
                profile?.user_level || 'Beginner'
              )} rounded-full flex items-center justify-center border-4 border-white/20`}
            >
              {profile?.profile_picture ? (
                <img
                  src={profile.profile_picture}
                  alt={profile.full_name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-white text-5xl font-bold">
                  {profile?.full_name?.[0] || 'U'}
                </span>
              )}
            </div>
            <button className="absolute bottom-2 right-2 bg-white text-gray-800 p-3 rounded-full hover:scale-110 transition-transform shadow-lg">
              <Camera className="w-5 h-5" />
            </button>
          </div>

          {editing ? (
            <div className="w-full max-w-sm space-y-3 mt-2">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-white text-gray-900 font-bold py-3 rounded-xl hover:scale-105 transition-transform"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setEditing(false);
                    setFullName(profile?.full_name || '');
                  }}
                  className="px-6 bg-white/10 text-white font-semibold py-3 rounded-xl hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-white text-2xl font-bold mt-2 text-center">
                {profile?.full_name}
              </h2>
              <p className="text-white/80 text-sm mt-1">{profile?.phone_number}</p>
              <button
                onClick={() => setEditing(true)}
                className="mt-3 bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors flex items-center gap-2 text-sm"
              >
                <Edit2 className="w-4 h-4" />
                Edit Name
              </button>
            </>
          )}
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <Award className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Engineer Level</p>
                <p className="text-white text-lg font-bold">{profile?.user_level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-blue-400 font-bold text-xl">{getLevelNumber()}</p>
              <p className="text-gray-500 text-xs">of 3</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm">XP Progress</span>
              <span className="text-white font-semibold text-sm">{profile?.points || 0} pts</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="text-gray-500 text-xs mt-2">
              {Math.floor((profile?.points || 0) / 1000)} rank unlocked
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
            <MessageSquare className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-white font-bold text-lg">0</p>
            <p className="text-gray-400 text-xs mt-1">Questions</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
            <MessageSquare className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <p className="text-white font-bold text-lg">0</p>
            <p className="text-gray-400 text-xs mt-1">Answers</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
            <Bookmark className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
            <p className="text-white font-bold text-lg">0</p>
            <p className="text-gray-400 text-xs mt-1">Saved</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-bold text-lg mb-4">Settings</h3>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
              <span className="text-gray-300 group-hover:text-white transition-colors">Notifications</span>
              <div className="w-12 h-7 bg-blue-500 rounded-full relative transition-all">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full transition-all"></div>
              </div>
            </button>

            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
              <span className="text-gray-300 group-hover:text-white transition-colors">Dark Mode</span>
              <div className="w-12 h-7 bg-blue-500 rounded-full relative">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full"></div>
              </div>
            </button>

            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
              <span className="text-gray-300 group-hover:text-white transition-colors">Language</span>
              <div className="flex gap-2">
                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-lg text-sm font-medium">EN</span>
                <span className="bg-white/5 text-gray-400 px-3 py-1 rounded-lg text-sm font-medium">AR</span>
              </div>
            </button>
          </div>
        </div>

        <div className="bg-red-500/10 backdrop-blur-sm rounded-2xl p-4 border border-red-500/20">
          <p className="text-red-400 text-sm text-center">
            Version 1.0 • Medical Engineering Encyclopedia
          </p>
        </div>
      </div>
    </div>
  );
}
