import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";


interface BlurTextRevealProps {
  text: string;
  className?: string;
}

const letterAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      duration: 0.4,
      bounce: 0,
    },
  },
};

const containerAnimation: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const BlurTextReveal: React.FC<BlurTextRevealProps> = ({
  text,
  className = "",
}) => {
  if (!text || typeof text !== "string") {
    return null;
  }

  return (
    <motion.div
      variants={containerAnimation}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0 }}
      className={`flex flex-wrap ${className}`}
    >
      {text.split(" ").map((word, wordIndex) => (
        <motion.span key={wordIndex} className="inline-block mr-2">
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={`${wordIndex}-${charIndex}`}
              variants={letterAnimation}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default BlurTextReveal;
