import React, { useState } from "react";

export default function App() {
  const [selectedTop, setSelectedTop] = useState("#ffffff");
  const [selectedBottom, setSelectedBottom] = useState("#ffffff");

  const colorOptions = [
    "#ff0000","#0000ff","#ffff00","#00ff00","#ff00ff","#808080","#000000","#ffffff",
    "#ffa500","#800080","#8B0000","#006400","#00008B","#4B0082","#228B22","#20B2AA",
    "#87CEEB","#4682B4","#9932CC","#FF1493","#FF4500","#FFD700","#F0E68C","#F5DEB3",
    "#D2B48C","#A0522D","#8B4513","#BC8F8F","#708090","#2F4F4F"
  ];

  const handleDragStart = (e, color) => {
    e.dataTransfer.setData("color", color);
  };

  const handleDropOnTop = (e) => {
    e.preventDefault();
    setSelectedTop(e.dataTransfer.getData("color"));
  };

  const handleDropOnBottom = (e) => {
    e.preventDefault();
    setSelectedBottom(e.dataTransfer.getData("color"));
  };

  const allowDrop = (e) => e.preventDefault();

  return (
    <div className="flex flex-col items-center p-6 min-h-screen w-full">
      <h1 className="text-3xl font-bold mb-8 text-indigo-700">Dynamic Wardrobe</h1>

      <div className="flex flex-col md:flex-row w-full max-w-6xl gap-8">
        {/* Color palette */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4 text-center">Color Palette</h2>
          <p className="mb-4 text-sm text-gray-600 text-center">
            Drag colors to the outfit pieces
          </p>
          <div className="grid grid-cols-5 gap-3 justify-items-center p-2">
            {colorOptions.map((color) => (
              <div
                key={color}
                className="w-12 h-12 rounded-md shadow-sm cursor-move flex items-center justify-center"
                style={{ backgroundColor: color, border: "1px solid #ddd" }}
                draggable
                onDragStart={(e) => handleDragStart(e, color)}
              >
                {color === "#ffffff" && (
                  <span className="text-xs text-gray-400">White</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Outfit preview */}
        <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-6 text-center">Outfit Preview</h2>

          <div className="flex flex-col items-center gap-6">
            {/* Top (T-shirt) */}
            <div
              onDrop={handleDropOnTop}
              onDragOver={allowDrop}
            >
              <svg viewBox="0 0 24 24" width="180" height="140">
                <path
                  d="M16 2H8L6 6v3h2v13h8V9h2V6l-2-4z"
                  fill={selectedTop}
                  stroke="#333"
                  strokeWidth="0.2"
                />
              </svg>
            </div>

            {/* Bottom (Pants) */}
            <div
              onDrop={handleDropOnBottom}
              onDragOver={allowDrop}
            >
              <svg viewBox="0 0 200 200" width="120" height="140">
                <path
                  d="M60,20 L140,20 L150,180 L110,180 L100,100 L90,180 L50,180 L60,20 Z"
                  fill={selectedBottom}
                  stroke="#333"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
