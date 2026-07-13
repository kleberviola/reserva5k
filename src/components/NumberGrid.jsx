import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.006, // Efeito stagger rápido para os 100 círculos
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.5, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 18,
    },
  },
};

export default function NumberGrid({ numbers, onToggleNumber }) {
  return (
    <div className="grid-section">
      <motion.div
        className="numbers-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {numbers.map((item) => (
          <motion.button
            key={item.number}
            className={`number-circle ${item.saved ? "active" : "inactive"}`}
            variants={itemVariants}
            onClick={() => onToggleNumber(item.number)}
            whileHover={{ 
              scale: 1.12, 
              y: -3,
              transition: { duration: 0.15, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Número ${item.number}, ${item.saved ? "guardado" : "não guardado"}`}
          >
            {item.number}
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
