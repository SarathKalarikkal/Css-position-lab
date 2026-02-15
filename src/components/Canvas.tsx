import React from "react";
import type { BoxState } from "../hooks/usePositionState";

interface CanvasProps {
  state: any;
}

const Canvas: React.FC<CanvasProps> = ({ state }) => {
  const getBoxStyle = (box: BoxState): React.CSSProperties => {
    const style: React.CSSProperties = {
      position: box.position,
      zIndex: box.zIndex,
      backgroundColor: box.color,
      width: box.width,
      height: box.height,
    };

    if (box.horizontalAnchor === "left") {
      style.left = box.left;
    } else {
      style.right = box.right;
    }

    if (box.verticalAnchor === "top") {
      style.top = box.top;
    } else {
      style.bottom = box.bottom;
    }

    return style;
  };

  return (
    <div className="w-full h-full rounded-lg bg-slate-50 flex items-center justify-center overflow-auto relative border border-slate-200">
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #e2e8f0 1px, transparent 1px),
            linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Origin Indicator */}
      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 flex items-center gap-1 sm:gap-2 bg-white px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg shadow-sm border border-slate-200 z-10">
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full"></div>
        <span className="text-[10px] sm:text-xs font-medium text-slate-600">Origin (0,0)</span>
      </div>

      {/* Parent Container */}
      <div
        className="bg-white border-2 border-dashed border-slate-300 relative rounded-lg transition-all duration-200"
        style={{
          position: state.parentPosition,
          top: state.parentTop,
          left: state.parentLeft,
          width: state.parentWidth,
          height: state.parentHeight,
        }}
      >
        {/* Parent Label */}
        <div className="absolute -top-6 sm:-top-7 left-0 bg-slate-900 text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-t-lg text-[10px] sm:text-xs font-medium">
          Parent ({state.parentPosition})
        </div>

        {/* Child Boxes */}
        {state.boxes.map((box: BoxState) => (
          <div
            key={box.id}
            className={`text-white flex items-center justify-center rounded-lg cursor-pointer transition-all duration-150 ${
              state.selectedBoxId === box.id 
                ? "ring-2 ring-slate-900 ring-offset-2 shadow-lg" 
                : "shadow-md hover:shadow-lg"
            }`}
            style={getBoxStyle(box)}
            onClick={() => state.setSelectedBoxId(box.id)}
          >
            <div className="text-center px-1 sm:px-2">
              <div className="font-semibold text-xs sm:text-sm truncate max-w-[80px] sm:max-w-none">{box.name}</div>
              <div className="text-[10px] sm:text-xs opacity-90 mt-0.5">{box.position}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Canvas;
