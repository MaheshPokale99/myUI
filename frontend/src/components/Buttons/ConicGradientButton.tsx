
import React from "react";
import { motion } from "framer-motion";

interface ConicGradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  
  // Color customization
  gradientColor?: string;
  backgroundColor?: string;
  textColor?: string;
  
  // Size
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base", 
  lg: "px-8 py-4 text-lg"
};

export const ConicGradientButton: React.FC<ConicGradientButtonProps> = ({
  children,
  onClick,
  className = "",
  disabled = false,
  gradientColor = "#3B82F6",
  backgroundColor = "rgba(255, 255, 255, 0.1)",
  textColor = "#FFFFFF",
  size = 'md'
}) => {
  return (
    <motion.button
      className={`relative overflow-hidden rounded-xl font-medium transition-all duration-200 backdrop-blur-md border border-white/20 ${
        sizes[size]
      } ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      style={{
        backgroundColor,
        color: textColor,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}
      onClick={!disabled ? onClick : undefined}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      {/* Animated Border Effect */}
      <motion.div
        className="absolute inset-0 rounded-xl opacity-75"
        style={{
          background: `conic-gradient(from 0deg, ${gradientColor}, transparent 30%, transparent 70%, ${gradientColor})`,
          filter: 'blur(1px)'
        }}
        animate={{
          rotate: 360,
          transition: {
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      />
      
      {/* Glassmorphism Inner Background */}
      <div 
        className="absolute inset-0 z-10 rounded-xl m-[1px] backdrop-blur-sm"
        style={{ 
          backgroundColor,
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.1)'
        }}
      />
      
      {/* Content */}
      <span className="relative z-20 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};