import React from 'react';
import { motion } from 'framer-motion';
import AuraLogo from '../layout/AuraLogo';
import GradientBg from '../effects/GradientBg';
import { fadeUp } from './fadeUp';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ title, subtitle, children }) => (
  <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden p-6 font-['Plus_Jakarta_Sans',sans-serif]">
    <GradientBg />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative z-10 flex w-full max-w-[360px] flex-col items-center"
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
        className="mb-8"
      >
        <AuraLogo size={80} />
      </motion.div>

      <motion.h1
        {...fadeUp(0.3)}
        className="mb-2 text-center text-[28px] font-bold leading-[1.1] tracking-[-0.5px] text-[#2B2D42]"
      >
        {title}
      </motion.h1>

      <motion.p
        {...fadeUp(0.4)}
        className="mb-10 text-center text-base leading-snug text-[#6C757D]"
      >
        {subtitle}
      </motion.p>

      {children}
    </motion.div>
  </div>
);

export default AuthLayout;