import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface SpinGalleryProps {
  images: { src: string; href?: string }[]
  radius?: number
  cardWidth?: number
  speed?: number
  autoplay?: boolean
  borderRadius?: string
  background?: string
}

const SpinGallery: React.FC<SpinGalleryProps> = ({
  images,
  radius = 300,
  cardWidth = 180,
  speed = 20,
  autoplay = true,
  borderRadius = "1rem",
  background = "bg-black",
}) => {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(() => {
        setRotation((prev) => prev + 0.5)
      }, speed)
      return () => clearInterval(interval)
    }
  }, [autoplay, speed])

  return (
    <div
      className={`relative flex items-center justify-center w-full h-[500px] overflow-hidden ${background}`}
    >
      <div
        className="relative preserve-3d"
        style={{
          transformStyle: "preserve-3d",
          perspective: "1000px",
        }}
      >
        {images.map((img, i) => {
          const angle = (i * 360) / images.length
          return (
            <motion.a
              key={i}
              href={img.href || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute"
              style={{
                width: cardWidth,
                transform: `rotateY(${angle + rotation}deg) translateZ(${radius}px)`,
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={img.src}
                alt={`spin-${i}`}
                style={{ borderRadius }}
                className="w-full h-auto object-cover shadow-xl"
              />
            </motion.a>
          )
        })}
      </div>
    </div>
  )
}

export default SpinGallery
