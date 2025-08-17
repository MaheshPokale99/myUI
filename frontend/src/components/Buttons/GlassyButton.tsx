import React from "react";
import type { LucideIcon } from "lucide-react";

interface GlassyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon;    
  size?: number;           
  rounded?: string;   
  className?: string;    
}

const GlassyButton: React.FC<GlassyButtonProps> = ({
  icon: Icon,
  size = 48,
  rounded = "rounded-[37px]",
  className = "",
  ...props
}) => {
  return (
    <button
      {...props}
      className={`relative flex items-center justify-center w-[143px] h-[140px] 
        bg-gradient-to-r from-[#D0D0D0] via-[#FFFCFC] to-[#C8C8C8] 
        hover:from-[#D0D0D0] hover:via-[#E8E8E8] hover:to-[#C8C8C8]
        transition-all duration-300 cursor-pointer ${rounded} ${className}`}
      style={{
        boxShadow:
          "inset 2px 4px 5px rgba(0,0,0,0.25), inset 0px 0px 1px 1px rgba(255,255,255,0.4)",
      }}
    >
      {Icon && (
        <Icon
          size={size}
          className="text-black drop-shadow-[3px_3px_2px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-105"
        />
      )}
    </button>
  );
};

export default GlassyButton;
