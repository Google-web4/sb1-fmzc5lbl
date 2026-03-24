import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, Phone, Lock, User } from 'lucide-react';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        if (step === 1) {
          setStep(2);
          setLoading(false);
          return;
        }
        await signUp(phone, fullName, password);
      } else {
        await signIn(phone, password);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#000000] via-[#0A1F44] to-[#1C1C1E] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 text-6xl animate-pulse">❤️</div>
        <div className="absolute bottom-40 left-20 text-5xl animate-pulse" style={{ animationDelay: '0.5s' }}>🧠</div>
        <div className="absolute top-1/2 right-1/4 text-6xl animate-pulse" style={{ animationDelay: '1s' }}>🫁</div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl mb-4 ring-4 ring-blue-400/20">
            <LogIn className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mt-4">EME</h1>
          <p className="text-gray-400 text-sm mt-1">موسوعة الهندسة الطبية العالمية</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 mb-6">
              <p className="text-red-400 text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && step === 1 ? (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-white">إنشاء حساب جديد</h2>
                  <p className="text-gray-400 text-sm mt-1">الخطوة 1 من 2</p>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">رقم الهاتف</label>
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                    <span className="text-gray-400 text-sm">🇮🇶 +964</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      maxLength="10"
                      className="flex-1 bg-transparent ml-3 text-white placeholder-gray-500 focus:outline-none"
                      placeholder="7XXXXXXXXX"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !phone}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg"
                >
                  {loading ? 'جاري المعالجة...' : 'التالي'}
                </button>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-white">
                    {isSignUp ? 'إكمال التسجيل' : 'تسجيل الدخول'}
                  </h2>
                  {isSignUp && <p className="text-gray-400 text-sm mt-1">الخطوة 2 من 2</p>}
                </div>

                {isSignUp && step === 2 && (
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">الاسم الكامل</label>
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="flex-1 bg-transparent ml-3 text-white placeholder-gray-500 focus:outline-none"
                        placeholder="أدخل اسمك الكامل"
                        required
                      />
                    </div>
                  </div>
                )}

                {!isSignUp || step === 2 ? (
                  <>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-3">رقم الهاتف</label>
                      <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-400 text-sm ml-3">🇮🇶 +964</span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          maxLength="10"
                          className="flex-1 bg-transparent ml-2 text-white placeholder-gray-500 focus:outline-none"
                          placeholder="7XXXXXXXXX"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-3">كلمة المرور</label>
                      <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                        <Lock className="w-5 h-5 text-gray-400" />
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="flex-1 bg-transparent ml-3 text-white placeholder-gray-500 focus:outline-none"
                          placeholder="أدخل كلمة مرورك"
                          required
                        />
                      </div>
                    </div>
                  </>
                ) : null}

                <div className="flex gap-3">
                  {isSignUp && step === 2 && (
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200"
                    >
                      السابق
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`${isSignUp && step === 2 ? 'flex-1' : 'w-full'} bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg`}
                  >
                    {loading ? 'جاري المعالجة...' : isSignUp ? 'إنشاء الحساب' : 'تسجيل الدخول'}
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setStep(1);
                setError('');
              }}
              className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
            >
              {isSignUp
                ? 'هل لديك حساب بالفعل؟ تسجيل الدخول'
                : 'لا تملك حساباً؟ إنشاء حساب جديد'}
            </button>
          </div>
        </div>

        <p className="text-gray-500 text-xs text-center mt-6">
          Version 1.0 • Secure Authentication Powered by Supabase
        </p>
      </div>
    </div>
  );
}
