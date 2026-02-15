import React from "react";
import type { PositionType, BoxState } from "../hooks/usePositionState";

interface ControlPanelProps {
  state: any;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ state }) => {
  const selectedBox = state.boxes.find((box: BoxState) => box.id === state.selectedBoxId);

  return (
    <div className="h-full bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col">
      <div className="px-3 sm:px-5 py-3 sm:py-4 border-b border-slate-200">
        <h3 className="text-xs sm:text-sm font-semibold text-slate-900 uppercase tracking-wide">Properties</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4 sm:space-y-6">
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Parent Container</h4>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-2">Position</label>
              <select
                value={state.parentPosition}
                onChange={(e) => state.setParentPosition(e.target.value as PositionType)}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              >
                <option value="static">static</option>
                <option value="relative">relative</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Top <span className="text-slate-400">{state.parentTop}px</span>
                </label>
                <input
                  type="range"
                  min={-200}
                  max={200}
                  value={state.parentTop}
                  onChange={(e) => state.setParentTop(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Left <span className="text-slate-400">{state.parentLeft}px</span>
                </label>
                <input
                  type="range"
                  min={-200}
                  max={200}
                  value={state.parentLeft}
                  onChange={(e) => state.setParentLeft(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Width <span className="text-slate-400">{state.parentWidth}px</span>
                </label>
                <input
                  type="range"
                  min={200}
                  max={700}
                  value={state.parentWidth}
                  onChange={(e) => state.setParentWidth(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Height <span className="text-slate-400">{state.parentHeight}px</span>
                </label>
                <input
                  type="range"
                  min={200}
                  max={600}
                  value={state.parentHeight}
                  onChange={(e) => state.setParentHeight(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200"></div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Boxes</h4>
            <button
              onClick={state.addBox}
              className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-md transition-colors"
            >
              <span className="hidden sm:inline">+ Add Box</span>
              <span className="sm:hidden">+ Add</span>
            </button>
          </div>

          <div className="space-y-2">
            {state.boxes.map((box: BoxState) => (
              <div
                key={box.id}
                className={`flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg cursor-pointer transition-all ${
                  state.selectedBoxId === box.id
                    ? "bg-slate-100 border border-slate-300"
                    : "bg-slate-50 border border-transparent hover:border-slate-200"
                }`}
                onClick={() => state.setSelectedBoxId(box.id)}
              >
                <div
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded border border-slate-300 flex-shrink-0"
                  style={{ backgroundColor: box.color }}
                />
                <span className="flex-1 text-xs sm:text-sm font-medium text-slate-900 truncate">{box.name}</span>
                {state.boxes.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      state.removeBox(box.id);
                    }}
                    className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
                  >
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {selectedBox && (
          <>
            <div className="border-t border-slate-200"></div>
            
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 sm:mb-4">
                {selectedBox.name} Properties
              </h4>

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={selectedBox.name}
                    onChange={(e) => state.updateBox(selectedBox.id, { name: e.target.value })}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={selectedBox.color}
                      onChange={(e) => state.updateBox(selectedBox.id, { color: e.target.value })}
                      className="w-10 sm:w-12 h-8 sm:h-10 rounded-lg cursor-pointer border border-slate-300"
                    />
                    <input
                      type="text"
                      value={selectedBox.color}
                      onChange={(e) => state.updateBox(selectedBox.id, { color: e.target.value })}
                      className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">Position</label>
                  <select
                    value={selectedBox.position}
                    onChange={(e) =>
                      state.updateBox(selectedBox.id, { position: e.target.value as PositionType })
                    }
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  >
                    <option value="relative">relative</option>
                    <option value="absolute">absolute</option>
                    <option value="fixed">fixed</option>
                    <option value="sticky">sticky</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Width <span className="text-slate-400">{selectedBox.width}px</span>
                    </label>
                    <input
                      type="range"
                      min={50}
                      max={300}
                      value={selectedBox.width}
                      onChange={(e) => state.updateBox(selectedBox.id, { width: Number(e.target.value) })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Height <span className="text-slate-400">{selectedBox.height}px</span>
                    </label>
                    <input
                      type="range"
                      min={50}
                      max={300}
                      value={selectedBox.height}
                      onChange={(e) => state.updateBox(selectedBox.id, { height: Number(e.target.value) })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Horizontal</label>
                    <select
                      value={selectedBox.horizontalAnchor}
                      onChange={(e) =>
                        state.updateBox(selectedBox.id, {
                          horizontalAnchor: e.target.value as "left" | "right",
                        })
                      }
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                    >
                      <option value="left">left</option>
                      <option value="right">right</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Vertical</label>
                    <select
                      value={selectedBox.verticalAnchor}
                      onChange={(e) =>
                        state.updateBox(selectedBox.id, {
                          verticalAnchor: e.target.value as "top" | "bottom",
                        })
                      }
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                    >
                      <option value="top">top</option>
                      <option value="bottom">bottom</option>
                    </select>
                  </div>
                </div>

                {selectedBox.horizontalAnchor === "left" ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Left <span className="text-slate-400">{selectedBox.left}px</span>
                    </label>
                    <input
                      type="range"
                      min={-300}
                      max={300}
                      value={selectedBox.left}
                      onChange={(e) => state.updateBox(selectedBox.id, { left: Number(e.target.value) })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Right <span className="text-slate-400">{selectedBox.right}px</span>
                    </label>
                    <input
                      type="range"
                      min={-300}
                      max={300}
                      value={selectedBox.right}
                      onChange={(e) => state.updateBox(selectedBox.id, { right: Number(e.target.value) })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                )}

                {selectedBox.verticalAnchor === "top" ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Top <span className="text-slate-400">{selectedBox.top}px</span>
                    </label>
                    <input
                      type="range"
                      min={-300}
                      max={300}
                      value={selectedBox.top}
                      onChange={(e) => state.updateBox(selectedBox.id, { top: Number(e.target.value) })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Bottom <span className="text-slate-400">{selectedBox.bottom}px</span>
                    </label>
                    <input
                      type="range"
                      min={-300}
                      max={300}
                      value={selectedBox.bottom}
                      onChange={(e) => state.updateBox(selectedBox.id, { bottom: Number(e.target.value) })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">
                    Z-Index <span className="text-slate-400">{selectedBox.zIndex}</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedBox.zIndex}
                    onChange={(e) => state.updateBox(selectedBox.id, { zIndex: Number(e.target.value) })}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;
