import React, { useState } from "react";
import { motion } from "framer-motion";

export interface TiltCardProps {
  image?: string;
  children?: React.ReactNode;
  tiltAmount?: number;
  perspective?: number;
  cornerRadius?: number;
  background?: string;
  shadowColor?: string;
  shadowIntensity?: number;
  animationSpeed?: number;
  hoverScale?: number;
  glareEffect?: boolean;
  glareIntensity?: number;
  glarePosition?: number;
  glareSize?: number;
  width?: number | string;
  height?: number | string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  image,
  children,
  tiltAmount = 15,
  perspective = 1000,
  cornerRadius = 12,
  background = "#ffffff",
  shadowColor = "#000000",
  shadowIntensity = 0.5,
  animationSpeed = 0.2,
  hoverScale = 1.05,
  glareEffect = true,
  glareIntensity = 0.5,
  glarePosition = 45,
  glareSize = 80,
  width = 300,
  height = 400,
}) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotation({
      x: (y / rect.height) * tiltAmount,
      y: -(x / rect.width) * tiltAmount,
    });
  };

  const handleMouseEnter = () => setHovering(true);
  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setHovering(false);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        width,
        height,
        perspective: `${perspective}px`,
      }}
    >
      <motion.div
        animate={{
          rotateX: rotation.x,
          rotateY: rotation.y,
          scale: hovering ? hoverScale : 1,
        }}
        transition={{
          duration: animationSpeed,
          ease: "easeOut",
        }}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: `${cornerRadius}px`,
          background,
          boxShadow: `0px 10px 30px rgba(${parseInt(shadowColor.slice(1, 3), 16)}, ${parseInt(
            shadowColor.slice(3, 5),
            16
          )}, ${parseInt(shadowColor.slice(5, 7), 16)}, ${shadowIntensity})`,
          backgroundImage: image ? `url(${image})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {children && (
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              height: "100%",
            }}
          >
            {children}
          </div>
        )}

        {glareEffect && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: `linear-gradient(${glarePosition}deg, rgba(255,255,255,${glareIntensity}) 0%, transparent ${glareSize}%)`,
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
};
