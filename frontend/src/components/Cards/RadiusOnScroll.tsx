import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface RadiusOnScrollProps {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  maxRadius?: number;
  maxPadding?: number;
  startWidthPercent?: number;
  endWidthPercent?: number;  
}

const RadiusOnScroll: React.FC<RadiusOnScrollProps> = ({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  maxRadius = 48,
  maxPadding = 48,
  startWidthPercent = 80,
  endWidthPercent = 100,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end end", "center center"],
  });

  const borderRadius = useTransform(scrollYProgress, [0, 1], [0, maxRadius]);
  const padding = useTransform(scrollYProgress, [0, 1], [0, maxPadding]);
  const width = useTransform(
    scrollYProgress,
    [0, 1],
    [`${startWidthPercent}%`, `${endWidthPercent}%`]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        borderRadius,
        padding,
        width,
      }}
      onScroll={width=width}
      className={`overflow-hidden flex justify-center items-center ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        className={`w-full h-auto object-cover ${imgClassName}`}
        style={{ borderRadius }}
      />
    </motion.div>
  );
};

export default RadiusOnScroll;
