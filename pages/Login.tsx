import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setLoading(true);
    
    try {
      const success = await login(email, password);
      if (success) {
        navigate('/');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Failed to log in');
    }
    setLoading(false);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(forgotEmail)) {
      setError('Please enter a valid email address to reset password.');
      return;
    }
    setError('');
    setSuccessMsg(`Password reset link sent to ${forgotEmail}`);
    setShowForgot(false);
    setForgotEmail('');
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="glass-panel w-full max-w-md p-8 rounded-3xl relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg border-4 border-[#1a103c]">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
           </svg>
        </div>

        <h2 className="text-3xl font-bold text-center text-white mt-8 mb-6">
          {showForgot ? 'Reset Password' : 'Welcome Back'}
        </h2>
        
        {error && <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg mb-4 text-center text-sm">{error}</div>}
        {successMsg && <div className="bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-2 rounded-lg mb-4 text-center text-sm">{successMsg}</div>}

        {!showForgot ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-2">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-2">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
                placeholder="••••••••"
              />
              <div className="text-right mt-1">
                <button type="button" onClick={() => setShowForgot(true)} className="text-xs text-pink-300 hover:text-white transition">
                  Forgot Password?
                </button>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-pink-500/30 transition transform hover:-translate-y-1 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-6">
            <p className="text-sm text-purple-200 text-center">Enter your email address and we'll send you a link to reset your password.</p>
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-2">Email Address</label>
              <input 
                type="email" 
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
                placeholder="you@example.com"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-pink-500/30 transition transform hover:-translate-y-1"
            >
              Send Reset Link
            </button>
            <button 
              type="button" 
              onClick={() => setShowForgot(false)}
              className="w-full text-purple-300 text-sm hover:text-white transition"
            >
              Back to Login
            </button>
          </form>
        )}

        {!showForgot && (
          <p className="text-center text-purple-300 mt-6 text-sm">
            Don't have an account? <Link to="/signup" className="text-white font-bold hover:underline">Sign Up</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;