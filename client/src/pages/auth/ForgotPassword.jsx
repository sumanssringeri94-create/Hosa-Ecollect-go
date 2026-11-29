import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../../services/authService';
import { Recycle, Mail, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      setLoading(true);
      await authService.forgotPassword(email);
      setSent(true);
      toast.success('Reset link dispatched to your email.');
    } catch (err) {
      toast.error('Unable to send reset email.');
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
        <span className="shichida-eyebrow justify-center">Account Assistance</span>
        <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Reset Your Password
        </h2>
        <p className="text-xs text-brand-slate max-w-sm mx-auto">
          Enter your registered email address to receive password recovery instructions.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="card p-7 sm:p-8 bg-white border border-cream-400 rounded-[28px] shadow-card space-y-6">
          {sent ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-pastel-mint text-brand-navy flex items-center justify-center mx-auto">
                <CheckCircle size={26} className="text-emerald-700" />
              </div>
              <h3 className="text-lg font-bold text-brand-navy">Reset Email Sent</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                We have sent an authentication reset token to <span className="font-semibold text-brand-navy">{email}</span>. Click the link in the message to reset your password.
              </p>
              <div className="pt-2">
                <Link to="/reset-password" className="btn-primary w-full py-3 text-xs justify-center shadow-btn-3d">
                  Continue to Enter Reset Token <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Registered Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah.chen@gmail.com"
                    className="input pl-10"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 justify-center text-sm font-extrabold shadow-btn-3d"
              >
                {loading ? 'Sending link...' : 'Send Password Reset Link'}
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-cream-300 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs text-brand-slate hover:text-brand-navy font-semibold"
            >
              <ArrowLeft size={13} /> Return to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
