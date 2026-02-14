import { useState } from "react";
import Canvas from "../components/Canvas";
import ControlPanel from "../components/ControlPanel";
import CodeModal from "../components/CodeModal";
import { usePositionState } from "../hooks/usePositionState";

function Playground() {
  const state = usePositionState();
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  return (
    <div className="h-[calc(100vh-180px)] flex gap-6">
      <div className="w-80 flex-shrink-0">
        <ControlPanel state={state} />
      </div>

      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-sm text-slate-700">
                <span className="font-semibold">{state.boxes.length}</span> {state.boxes.length === 1 ? 'Box' : 'Boxes'}
              </span>
            </div>
            <div className="w-px h-4 bg-slate-300"></div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">Selected:</span>
              <span className="text-sm font-semibold text-slate-900">
                {state.boxes.find((b: any) => b.id === state.selectedBoxId)?.name || 'None'}
              </span>
            </div>
          </div>
          
          <button
            onClick={() => setIsCodeModalOpen(true)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            View Code
          </button>
        </div>

        <div className="flex-1 bg-white rounded-lg shadow-sm border border-slate-200 p-6 overflow-hidden">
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
