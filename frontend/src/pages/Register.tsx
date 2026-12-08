import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import { fadeUp } from '../components/auth/fadeUp';
import { registerUser } from '../services/authService';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password.length < 8) {
      setError('Password must have at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...payload } = form;
      await registerUser(payload);
      navigate('/', { replace: true }); // volta ao login após criar a conta
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Join Aura"
      subtitle="Create your account and start tracking your movement."
    >
      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <AuthInput
            icon={User}
            delay={0.5}
            name="firstName"
            placeholder="First name"
            autoComplete="given-name"
            value={form.firstName}
            onChange={handleChange}
            required
          />
          <AuthInput
            icon={User}
            delay={0.5}
            name="lastName"
            placeholder="Last name"
            autoComplete="family-name"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </div>
        <AuthInput
          icon={Mail}
          delay={0.6}
          type="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <AuthInput
          icon={Lock}
          delay={0.7}
          type="password"
          name="password"
          placeholder="Password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <AuthInput
          icon={Lock}
          delay={0.8}
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        {error && (
          <p role="alert" className="text-center text-sm text-red-500">
            {error}
          </p>
        )}

        <motion.button
          {...fadeUp(0.9)}
          whileTap={{ scale: 0.97 }}
          type="submit"
          disabled={loading}
          className="mt-2 w-full cursor-pointer rounded-[20px] bg-gradient-to-br from-[#A0E8AF] to-[#89C2D9] py-[18px] text-base font-bold text-white shadow-[0_8px_25px_rgba(137,194,217,0.4)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </motion.button>
      </form>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        type="button"
        onClick={() => navigate('/')}
        className="mt-5 cursor-pointer text-sm text-[#6C757D]"
      >
        Already have an account?{' '}
        <span className="font-semibold text-[#2B2D42]">Sign in</span>
      </motion.button>
    </AuthLayout>
  );
};

export default Register;