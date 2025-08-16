import { motion } from "framer-motion";
import { useState } from "react";

export interface DockItem {
    id: number;
    icon: string;
    label: string;
    glowColor?: string;
    onClick?: () => void;
}

interface DockProps {
    items: DockItem[];
    height?: number;
    backgroundColor?: string;
    borderColor?: string;
    borderRadius?: number;
    gap?: number;
}

const Dock: React.FC<DockProps> = ({
    items,
    height = 70,
    backgroundColor = "#262626",
    borderColor = "#222222",
    borderRadius = 18,
    gap = 2,
}) => {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <motion.div
            className="flex items-center justify-center relative"
            style={{
                gap,
                height,
                backgroundColor,
                border: `1px solid ${borderColor}`,
                borderRadius,
            }}
        >
            {items.map((item) => {
                const isHovered = hoveredId === item.id;

                return (
                    <motion.div
                        key={item.id}
                        className="relative flex items-center justify-center cursor-pointer overflow-visible group"
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={item.onClick}
                    >
                        <motion.div
                            className="absolute px-3 py-1 rounded-[8px] text-base text-white border border-[#262626] bg-transparent overflow-hidden"
                            style={{ top: -60 }}
                            initial={{ opacity: 0, y: -70 }}
                            animate={{
                                opacity: isHovered ? 1 : 0,
                                y: isHovered ? -5 : 20,
                                scale: isHovered ? 1.05 : 0,
                            }}
                            transition={{ type: "spring", duration: 0.3, bounce: 0.2 }}
                        >
                            {item.label}

                            <motion.div
                                className="absolute rounded-[8px] blur-[21px] overflow-hidden z-0"
                                style={{
                                    width: 36,
                                    height: 36,
                                    backgroundColor: item.glowColor || "#FDC400",
                                    top: 18,
                                }}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: isHovered ? 0.4 : 0 }}
                                transition={{ type: "spring", duration: 0.4, bounce: 0.25 }}
                            />
                        </motion.div>

                        <motion.img
                            src={item.icon}
                            alt={item.label}
                            className="w-[70px] h-[70px] group-hover:w-[110px] group-hover:h-[110px] group-hover:-translate-y-6 transition-all duration-300 ease-in-out rounded-[18px]"
                        />
                    </motion.div>
                );
            })}
        </motion.div>
    );
};

export default Dock;
