import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { fadeUp } from './fadeUp';

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon;
  delay?: number;
}

const AuthInput: React.FC<AuthInputProps> = ({ icon: Icon, delay = 0, ...inputProps }) => (
  <motion.div {...fadeUp(delay)}>
    <div className="flex items-center gap-3 rounded-[20px] border border-white/50 bg-white/35 px-5 py-4 shadow-[inset_0_2px_8px_rgba(0,0,0,0.04)] backdrop-blur-md">
      <Icon size={20} color="#6C757D" strokeWidth={1.5} />
      <input
        className="min-w-0 flex-1 border-none bg-transparent text-base text-[#2B2D42] outline-none placeholder:text-[#6C757D]/70"
        {...inputProps}
      />
    </div>
  </motion.div>
);

export default AuthInput;