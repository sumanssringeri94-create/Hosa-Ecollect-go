import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authService } from '../../services/authService';
import { Recycle, Lock, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState(searchParams.get('token') || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    if (!token.trim()) {
      toast.error('Please enter the reset verification token.');
      return;
    }
    if (!password || !confirmPassword) {
      toast.error('Please enter and confirm your new password.');
      return;
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      const res = await authService.resetPassword(token.trim(), password);
      setDone(true);
      toast.success(res.message || 'Your password has been successfully updated!');
    } catch (err) {
      toast.error(err.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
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
        <span className="shichida-eyebrow justify-center">Update Security</span>
        <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Create New Password
        </h2>
        <p className="text-xs text-brand-slate max-w-sm mx-auto">
          Enter your verification code and choose a secure password.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="card p-7 sm:p-8 bg-white border border-cream-400 rounded-[28px] shadow-card space-y-6">
          {done ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-pastel-mint text-brand-navy flex items-center justify-center mx-auto">
                <CheckCircle size={26} className="text-emerald-700" />
              </div>
              <h3 className="text-lg font-bold text-brand-navy">Password Updated!</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Your credentials have been securely refreshed. You can now log into your account.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="btn-primary w-full py-3 text-xs justify-center shadow-btn-3d"
                >
                  Proceed to Login <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="label">Reset Verification Token</label>
                <input
                  type="text"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="input font-mono text-xs"
                />
              </div>

              <div>
                <label className="label">New Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="label">Confirm New Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input pl-10"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 justify-center text-sm font-extrabold shadow-btn-3d mt-2"
              >
                {loading ? 'Updating Password...' : 'Save & Update Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
