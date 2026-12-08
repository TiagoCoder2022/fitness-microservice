import React from 'react';
import { Leaf } from 'lucide-react';

interface AuraLogoProps {
  size?: number;
  className?: string;
}

const AuraLogo: React.FC<AuraLogoProps> = ({ size = 80, className = '' }) => (
  <div
    className={`flex shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/45 shadow-[0_10px_30px_rgba(0,0,0,0.08),inset_0_2px_10px_rgba(255,255,255,0.5)] backdrop-blur-xl ${className}`}
    style={{ width: size, height: size }}
  >
    <Leaf size={size * 0.45} color="#52B788" strokeWidth={1.5} />
  </div>
);

export default AuraLogo;