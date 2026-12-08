import React from 'react';

interface GradientBgProps {
  variant?: 'default' | 'mesh';
}

const GradientBg: React.FC<GradientBgProps> = ({ variant = 'default' }) => {
  if (variant === 'mesh') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          zIndex: 0,
          borderRadius: '0 0 40px 40px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: '120%',
            height: '120%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FFD6A5 0%, #FF9100 100%)',
            top: '-20%',
            left: '-10%',
            filter: 'blur(40px)',
            animation: 'meshMoveA 10s infinite alternate ease-in-out',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '120%',
            height: '120%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FF9100 0%, #FFD6A5 100%)',
            bottom: '-30%',
            right: '-20%',
            filter: 'blur(40px)',
            animation: 'meshMoveB 12s infinite alternate ease-in-out',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #A0E8AF 0%, #89C2D9 100%)',
            top: '10%',
            left: '20%',
            filter: 'blur(50px)',
            mixBlendMode: 'overlay',
            animation: 'meshMoveC 8s infinite alternate ease-in-out',
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 120%, #A0E8AF, #89C2D9, #EAF4F4)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(255, 214, 165, 0.6)',
          top: '-10%',
          left: '-20%',
          filter: 'blur(80px)',
          animation: 'moveBlob1 15s infinite alternate ease-in-out',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(160, 232, 175, 0.6)',
          bottom: '-10%',
          right: '-20%',
          filter: 'blur(80px)',
          animation: 'moveBlob2 18s infinite alternate ease-in-out',
        }}
      />
    </div>
  );
};

export default GradientBg;
