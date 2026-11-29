import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Recycle,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  User,
  Factory,
  Truck,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('sarah.chen@gmail.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const { login, getDashboardPath, demoPresets } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password.');
      return;
    }

    try {
      setLoading(true);
      const user = await login(email, password);
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'recycler') navigate('/recycler/dashboard');
      else if (user.role === 'logistics') navigate('/logistics/dashboard');
      else navigate('/user/dashboard');
    } catch (err) {
      // toast shown in context
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (preset) => {
    setEmail(preset.email);
    setPassword(preset.password);
    toast.success(`Loaded credentials for ${preset.label} (${preset.name})`);
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <Link to="/" className="inline-flex items-center gap-2.5 group mb-2 justify-center">
          <div className="w-11 h-11 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-sm">
            <Recycle size={24} className="text-brand-amber" />
          </div>
          <span className="text-2xl font-black tracking-tight text-brand-navy">
            eCollect<span className="text-brand-amber">-Go</span>
          </span>
        </Link>
        <span className="shichida-eyebrow justify-center">Secure Portal Gateway</span>
        <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Sign In to Your Portal
        </h2>
        <p className="text-xs text-brand-slate max-w-sm mx-auto">
          Access your digital custody records, pickup schedules, or facility dashboards.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="card p-7 sm:p-8 bg-white border border-cream-400 rounded-[28px] shadow-card space-y-6">
          {/* Quick Demo Autofill Tabs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-extrabold text-brand-navy uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={13} className="text-brand-amber" /> Instant Demo Autofill:
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {demoPresets.map((p) => (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => handleQuickFill(p)}
                  className={`text-left p-2.5 rounded-2xl border text-xs transition-all ${
                    email === p.email
                      ? 'bg-pastel-amber/40 border-brand-amber text-brand-navy font-bold shadow-sm'
                      : 'bg-cream-100/60 border-cream-400 text-brand-slate hover:bg-cream-200/50'
                  }`}
                >
                  <div className="font-bold text-brand-navy truncate">{p.label}</div>
                  <div className="text-[10px] text-brand-slate truncate">{p.name}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 pt-2 border-t border-cream-300">
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="input pl-10"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-brand-blue hover:underline font-semibold"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 justify-center text-sm font-extrabold shadow-btn-3d mt-3"
            >
              {loading ? 'Authenticating...' : 'Sign In'} <ArrowRight size={16} />
            </button>
          </form>

          <div className="pt-4 border-t border-cream-300 text-center text-xs text-brand-slate">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-bold text-brand-blue hover:underline">
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
