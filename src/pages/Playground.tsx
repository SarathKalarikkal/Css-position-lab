import { useState } from "react";
import Canvas from "../components/Canvas";
import ControlPanel from "../components/ControlPanel";
import CodeModal from "../components/CodeModal";
import { usePositionState } from "../hooks/usePositionState";

function Playground() {
  const state = usePositionState();
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  return (
    <div className="h-[calc(100vh-140px)] sm:h-[calc(100vh-160px)] md:h-[calc(100vh-180px)] flex flex-col lg:flex-row gap-4 sm:gap-6">
      <div className="w-full lg:w-80 flex-shrink-0 max-h-[40vh] lg:max-h-full overflow-y-auto lg:overflow-visible">
        <ControlPanel state={state} />
      </div>

      <div className="flex-1 flex flex-col gap-3 sm:gap-4 min-w-0 min-h-0">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 px-3 sm:px-5 py-2 sm:py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-xs sm:text-sm text-slate-700">
                <span className="font-semibold">{state.boxes.length}</span> {state.boxes.length === 1 ? 'Box' : 'Boxes'}
              </span>
            </div>
            <div className="w-px h-4 bg-slate-300 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-slate-500">Selected:</span>
              <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate max-w-[100px] sm:max-w-none">
                {state.boxes.find((b: any) => b.id === state.selectedBoxId)?.name || 'None'}
              </span>
            </div>
          </div>
          
          <button
            onClick={() => setIsCodeModalOpen(true)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors flex items-center gap-1 sm:gap-2 flex-shrink-0"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <span className="hidden sm:inline">View Code</span>
            <span className="sm:hidden">Code</span>
          </button>
        </div>

        <div className="flex-1 bg-white rounded-lg shadow-sm border border-slate-200 p-3 sm:p-4 md:p-6 overflow-hidden min-h-[300px]">
          <Canvas state={state} />
        </div>
      </div>

      <CodeModal 
        isOpen={isCodeModalOpen} 
        onClose={() => setIsCodeModalOpen(false)} 
        state={state} 
      />
    </div>
  );
}

export default Playground;
