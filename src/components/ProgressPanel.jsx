import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

export default function ProgressPanel({ numbers, onReset }) {
  // Calculate stats based on current state
  const totalNumbers = numbers.length;
  const savedItems = numbers.filter((item) => item.saved);
  const countSaved = savedItems.length;
  
  // Total to save (Sum 1 to 100) = 5050
  const totalToSave = numbers.reduce((sum, item) => sum + item.value, 0);
  const currentSaved = savedItems.reduce((sum, item) => sum + item.value, 0);
  
  // Financial progress percentage
  const financialProgressPercent = totalToSave > 0 ? (currentSaved / totalToSave) * 100 : 0;
  
  // Number grid completeness percentage
  const gridCompletenessPercent = totalNumbers > 0 ? (countSaved / totalNumbers) * 100 : 0;

  // SVG dimensions for the circular progress
  const radius = 130;
  const strokeWidth = 24;
  const circumference = 2 * Math.PI * radius;
  
  // Dash offset: circumference at 0% progress, 0 at 100% progress
  const strokeDashoffset = circumference - (circumference * financialProgressPercent) / 100;

  // Animating the balance text count using framer-motion values
  const [displayedSaved, setDisplayedSaved] = useState(currentSaved);

  useEffect(() => {
    // Animates the displayed counter value to the new currentSaved value
    const controls = animate(displayedSaved, currentSaved, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (value) => {
        setDisplayedSaved(Math.round(value));
      }
    });
    return () => controls.stop();
  }, [currentSaved]);

  return (
    <div className="right-panel">
      <h2 className="progress-title">Progresso</h2>
      
      {/* Circular Progress Container */}
      <div className="chart-container">
        <svg className="chart-svg" viewBox="0 0 320 320" width="320" height="320">
          {/* Background circle */}
          <circle
            className="chart-bg-circle"
            cx="160"
            cy="160"
            r={radius}
            strokeWidth={strokeWidth}
          />
          {/* Animated progress circle */}
          <motion.circle
            className="chart-progress-circle"
            cx="160"
            cy="160"
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 16,
            }}
          />
        </svg>
        
        {/* Info at the center of the circle */}
        <div className="chart-inner-text">
          <motion.span 
            className="percentage-val"
            animate={{ scale: [0.95, 1.05, 1] }}
            transition={{ duration: 0.3 }}
            key={countSaved} // Flash on count change
          >
            {financialProgressPercent.toFixed(1)}%
          </motion.span>
          <span className="percentage-label">Acumulado</span>
        </div>
      </div>
      
      {/* Balance display */}
      <div className="balance-container">
        <motion.div 
          className="balance-pill"
          layout
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          R$ {displayedSaved.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </motion.div>
        
        <div className="meta-info">
          <div>
            Meta: <span className="meta-highlight">R$ {totalToSave.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={{ marginTop: "6px", fontSize: "14px", opacity: 0.8 }}>
            Você poupou <span className="meta-highlight">{countSaved}</span> de <span className="meta-highlight">{totalNumbers}</span> envelopes.
            <br />
            Restam <span className="meta-highlight">R$ {(totalToSave - currentSaved).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span> para atingir o objetivo!
          </div>
        </div>
        
        {/* Reset button if any progress was made */}
        {countSaved > 0 && (
          <motion.button
            className="btn-reset"
            onClick={onReset}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Reiniciar Progresso
          </motion.button>
        )}
      </div>
    </div>
  );
}
