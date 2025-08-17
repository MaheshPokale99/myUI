import { motion } from "framer-motion"
import type { Easing } from "framer-motion"
import { useRef, useState } from "react"

interface ZoomImageProps {
    src: string
    zoomScale?: number
    borderRadius?: string
    background?: string
    transitionDuration?: number
    easing?: Easing | Easing[]
    className?: string
}

const ZoomImage: React.FC<ZoomImageProps> = ({
    src,
    zoomScale = 2.5,
    borderRadius = "rounded-lg",
    background = "bg-white",
    transitionDuration = 0.3,
    easing = [0.44, 0, 0.56, 1],
    className = "",
}) => {
    const [hovered, setHovered] = useState(false)
    const [origin, setOrigin] = useState({ x: 50, y: 50 })
    const containerRef = useRef<HTMLDivElement>(null)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return
        const rect = containerRef.current.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 100
        const y = ((e.clientY - rect.top) / rect.height) * 100
        setOrigin({ x, y })
    }

    return (
        <motion.div
            ref={containerRef}
            className={`inline-block overflow-hidden cursor-zoom-in ${borderRadius} ${background} ${className}`}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            onMouseMove={handleMouseMove}
        >
            <motion.img
                src={src}
                alt="Zoom"
                initial={{ scale: 1 }}
                animate={{ scale: hovered ? zoomScale : 1 }}
                transition={{ duration: transitionDuration, ease: easing }}
                style={{
                    transformOrigin: `${origin.x}% ${origin.y}%`,
                }}
                className="block w-full h-full object-fill"
            />
        </motion.div>
    )
}

export default ZoomImage
