import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from 'react-oauth2-code-pkce';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import { fadeUp } from '../components/auth/fadeUp';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { logIn, token, loginInProgress } = useContext(AuthContext);

  useEffect(() => {
    if (!loginInProgress && token) {
      navigate('/dashboard', { replace: true });
    }
  }, [token, loginInProgress, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    logIn();
  };

  return (
    <AuthLayout
      title="Welcome to Aura"
      subtitle="Track your movement, elevate your mind."
    >
      <form onSubmit={handleLogin} className="flex w-full flex-col gap-4">
        <AuthInput
          icon={Mail}
          delay={0.5}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthInput
          icon={Lock}
          delay={0.6}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <motion.button
          {...fadeUp(0.7)}
          whileTap={{ scale: 0.97 }}
          type="submit"
          disabled={loginInProgress}
          className="mt-2 w-full cursor-pointer rounded-[20px] bg-gradient-to-br from-[#A0E8AF] to-[#89C2D9] py-[18px] text-base font-bold text-white shadow-[0_8px_25px_rgba(137,194,217,0.4)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loginInProgress ? 'Authenticating...' : 'Start Your Journey'}
        </motion.button>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-5 flex flex-col items-center gap-3"
      >
        <button type="button" className="cursor-pointer text-sm text-[#6C757D]">
          Forgot Password?
        </button>
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="cursor-pointer text-sm font-semibold text-[#2B2D42]"
        >
          Create Account
        </button>
      </motion.div>
    </AuthLayout>
  );
};

export default Login;