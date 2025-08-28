import React, { useState } from "react";

const Ludo = () => {
  // 4 players ke liye initial counts
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  const colors = ["red", "green", "yellow", "blue"];

  // common handler
  const handleMove = (index) => {
    const newCounts = [...counts];
    newCounts[index] += 1;
    setCounts(newCounts);
  };

  return (
    <div className="w-full h-screen flex flex-col gap-5 items-center">
      <p className="text-lg font-bold">Game begins</p>

      {colors.map((color, index) => (
        <div key={color} className="flex flex-col items-center gap-1">
          <div className={`w-16 h-10 bg-${color}-500`}>
            <p className="text-white text-center mt-2.5 text-xs">
              count: {counts[index]}
            </p>
          </div>
          <button
            onClick={() => handleMove(index)}
            className="px-3 py-1 bg-sky-500 text-black text-xs rounded-md"
          >
            Move
          </button>
        </div>
      ))}
    </div>
  );
};

export default Ludo;
