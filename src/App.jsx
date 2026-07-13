import React, { useState, useEffect } from "react";
import NumberGrid from "./components/NumberGrid";
import ProgressPanel from "./components/ProgressPanel";
import initialData from "./data.json";

export default function App() {
  const [numbers, setNumbers] = useState([]);

  // Load data from localStorage or fallback to initialData
  useEffect(() => {
    const savedState = localStorage.getItem("reserva5k_data");
    if (savedState) {
      try {
        setNumbers(JSON.parse(savedState));
      } catch (e) {
        console.error("Erro ao carregar dados salvos:", e);
        setNumbers(initialData.numbers);
      }
    } else {
      setNumbers(initialData.numbers);
    }
  }, []);

  // Update a number's saved status
  const handleToggleNumber = (numToToggle) => {
    const updatedNumbers = numbers.map((item) => {
      if (item.number === numToToggle) {
        return { ...item, saved: !item.saved };
      }
      return item;
    });
    
    setNumbers(updatedNumbers);
    localStorage.setItem("reserva5k_data", JSON.stringify(updatedNumbers));
  };

  // Reset progress to the initial spreadsheet state
  const handleReset = () => {
    if (window.confirm("Deseja realmente resetar o progresso para o estado original da planilha?")) {
      setNumbers(initialData.numbers);
      localStorage.setItem("reserva5k_data", JSON.stringify(initialData.numbers));
    }
  };

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">Reserva de 5K</h1>
      </header>
      <div className="app-container">
        {/* Left side: Grid of numbers */}
        <NumberGrid 
          numbers={numbers} 
          onToggleNumber={handleToggleNumber} 
        />

        {/* Right side: Progress wheel & Balance */}
        <ProgressPanel 
          numbers={numbers} 
          onReset={handleReset} 
        />
      </div>
    </>
  );
}
