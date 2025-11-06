import { motion } from "framer-motion";

interface FloatingShapeProps {
    color: string;
    size: string;
    top: string;
    left: string;
    delay: number;
}

const FloatingShape = ({ color, size, top, left, delay }: FloatingShapeProps) => {
    return (
        <motion.div className={`absolute rounded-full ${color} ${size} opacity-20 blur-xl`}
            style={{ top, left }}
            animate={{
                y: ["0%", "100%", "0%"],
                x: ["0%", "100%", "0%"],
                rotate: [0, 360],
                scale: [1, 1.01, 1],
            }}
            transition={{
                x: { duration: 25, ease: "linear", repeat: Infinity, delay },
                y: { duration: 25, ease: "linear", repeat: Infinity, delay },
                scale: { duration: 5, ease: "easeInOut", repeat: Infinity },
            }}
            aria-hidden="true"
        >
        </motion.div>
    )
}

export default FloatingShape