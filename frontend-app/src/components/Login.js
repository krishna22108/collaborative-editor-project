import React, { useState, useEffect } from 'react';
import { 
  ArrowUpDown, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Globe,
  Sparkles,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { toast } from 'react-toastify';
import { cn } from '../lib/utils';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, user } = useAuth();
  
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (location.pathname === '/register') {
      setMode('signup');
    } else {
      setMode('signin');
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'signin') {
        const loggedInUser = await login(formData.email, formData.password);
        if (loggedInUser) {
          toast.success("Welcome back!");
          navigate('/dashboard');
        }
      } else {
        await register(formData);
        toast.success("Account created successfully! Please sign in.");
        setMode('signin');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Authentication failed";
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4 font-sans overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ 
            background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
            top: '-20%', 
            left: '-10%'
          }}
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
          className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ 
            background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            bottom: '-10%', 
            right: '-5%'
          }}
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 80, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="w-full max-w-[440px] relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-3 mb-3"
          >
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
            >
              <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-3 rounded-2xl text-white shadow-2xl shadow-indigo-500/40">
                <ArrowUpDown className="w-8 h-8" />
              </div>
              <motion.div 
                className="absolute -top-1 -right-1"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
              </motion.div>
            </motion.div>
            <h2 className="text-white text-3xl font-black tracking-tighter">SyncDocs</h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]"
          >
            Collaborative Document Editor
          </motion.p>
        </div>

        {/* Card */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-white/5 backdrop-blur-2xl shadow-2xl rounded-3xl p-8 border border-white/10 relative overflow-hidden"
        >
          {/* Mode Toggle */}
          <div className="flex bg-white/5 rounded-xl p-1 mb-8">
            <button
              type="button"
              onClick={() => { setMode('signin'); navigate('/login'); }}
              className={cn("flex-1 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all", mode === 'signin' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white')}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); navigate('/register'); }}
              className={cn("flex-1 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all", mode === 'signup' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white')}
            >
              Sign Up
            </button>
          </div>

          <div className="mb-6">
            <h1 className="text-white text-2xl font-black mb-1">
              {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-400 text-xs font-medium">
              {mode === 'signin' ? 'Sign in to access your docs' : 'Join thousands of professional writers'}
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest ml-1">Full Name</label>
                <div className={cn(
                  "relative rounded-2xl bg-white/5 border border-white/10 transition-all",
                  focusedField === 'fullname' && "ring-2 ring-indigo-500/30 border-indigo-500/50 bg-white/10"
                )}>
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    name="fullname"
                    type="text" 
                    placeholder="Enter your name"
                    value={formData.fullname}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('fullname')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full h-12 pl-12 pr-4 rounded-2xl bg-transparent text-sm font-bold text-white placeholder-slate-600 focus:outline-none"
                    required={mode === 'signup'}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest ml-1">Email Address</label>
              <div className={cn(
                "relative rounded-2xl bg-white/5 border border-white/10 transition-all",
                focusedField === 'email' && "ring-2 ring-indigo-500/30 border-indigo-500/50 bg-white/10"
              )}>
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  name="email"
                  type="email" 
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-12 pl-12 pr-4 rounded-2xl bg-transparent text-sm font-bold text-white placeholder-slate-600 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Password</label>
                {mode === 'signin' && (
                  <button type="button" className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 uppercase tracking-widest">Forgot?</button>
                )}
              </div>
              <div className={cn(
                "relative rounded-2xl bg-white/5 border border-white/10 transition-all",
                focusedField === 'password' && "ring-2 ring-indigo-500/30 border-indigo-500/50 bg-white/10"
              )}>
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  name="password"
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-12 pl-12 pr-12 rounded-2xl bg-transparent text-sm font-bold text-white placeholder-slate-600 focus:outline-none"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-indigo-500/25 disabled:opacity-70 mt-6 text-xs flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {mode === 'signin' ? 'Sign In' : 'Create Account'}
                  <span>→</span>
                </>
              )}
            </button>
            
            <div className="relative py-2 mt-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center text-[8px] font-black uppercase tracking-[0.3em]">
                <span className="bg-[#1e2330] px-3 text-slate-600">Secure Access</span>
              </div>
            </div>

            <button 
              type="button"
              className="w-full h-12 flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-bold text-xs transition-all group"
            >
              <Globe className="w-4 h-4 text-indigo-400" />
              Continue with Google
            </button>
          </form>

          <p className="mt-8 text-center text-[10px] font-bold text-slate-500">
            {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
            <button 
              type="button"
              onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); navigate(mode === 'signin' ? '/register' : '/login'); }}
              className="font-black text-indigo-400 hover:text-indigo-300 ml-1.5 uppercase tracking-widest"
            >
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
