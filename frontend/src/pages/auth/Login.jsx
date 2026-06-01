import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { Coffee, Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password, remember);
      toast.success(`Selamat datang, ${data.user.name}!`);
      const role = data.user.role.name;
      navigate(role === 'owner' ? '/owner/dashboard' : '/barista/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login gagal');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-coffee-950 via-coffee-900 to-black relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-coffee-700/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-coffee-600/15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-coffee-800/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md mx-4">
        {/* Card */}
        <div className="rounded-3xl bg-coffee-900/60 backdrop-blur-xl border border-coffee-700/30 shadow-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-coffee-500 to-coffee-700 flex items-center justify-center mb-4 shadow-lg shadow-coffee-900/50">
              <img
              src="/logo.png"
              alt="Logo"
              className="w-14 h-14 object-contain"
              />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-coffee-200 to-coffee-400 bg-clip-text text-transparent">
              Kawulo
            </h1>
            <p className="text-coffee-500 text-sm mt-1">Coffee Shop POS System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-coffee-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="contoh@Kawulo.com"
                className="w-full px-4 py-3 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50 focus:border-coffee-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-coffee-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50 focus:border-coffee-500 transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-500 hover:text-coffee-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-coffee-600 bg-coffee-800/50 text-coffee-500 focus:ring-coffee-500"
              />
              <label htmlFor="remember" className="text-sm text-coffee-400">Ingat saya</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-semibold hover:from-coffee-500 hover:to-coffee-600 disabled:opacity-50 transition-all duration-300 shadow-lg shadow-coffee-900/50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Masuk...
                </>
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-6 pt-5 border-t border-coffee-800/50">
            <p className="text-xs text-coffee-600 text-center mb-3">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setEmail('owner@Kawulo.com'); setPassword('password'); }}
                className="text-xs py-2 px-3 rounded-lg bg-coffee-800/30 text-coffee-400 hover:text-coffee-200 hover:bg-coffee-800/60 transition-all border border-coffee-700/20"
              >
                👑 Owner
              </button>
              <button
                onClick={() => { setEmail('rina@Kawulo.com'); setPassword('password'); }}
                className="text-xs py-2 px-3 rounded-lg bg-coffee-800/30 text-coffee-400 hover:text-coffee-200 hover:bg-coffee-800/60 transition-all border border-coffee-700/20"
              >
                ☕ Barista
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
