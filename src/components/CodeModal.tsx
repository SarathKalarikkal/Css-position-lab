import { useState } from "react";
import type { BoxState } from "../hooks/usePositionState";

interface CodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: any;
}

const generateCSS = (state: any) => {
  let css = `.parent {
  position: ${state.parentPosition};
  top: ${state.parentTop}px;
  left: ${state.parentLeft}px;
  width: ${state.parentWidth}px;
  height: ${state.parentHeight}px;
}\n\n`;

  state.boxes.forEach((box: BoxState) => {
    const horizontal =
      box.horizontalAnchor === "left" ? `left: ${box.left}px;` : `right: ${box.right}px;`;
    const vertical =
      box.verticalAnchor === "top" ? `top: ${box.top}px;` : `bottom: ${box.bottom}px;`;
    
    // Convert box name to valid CSS class name (lowercase, replace spaces with hyphens)
    const className = box.name.toLowerCase().replace(/\s+/g, '-');

    css += `.${className} {
  position: ${box.position};
  ${horizontal}
  ${vertical}
  width: ${box.width}px;
  height: ${box.height}px;
  z-index: ${box.zIndex};
  background-color: ${box.color};
}\n\n`;
  });

  return css;
};

const CodeModal = ({ isOpen, onClose, state }: CodeModalProps) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const code = generateCSS(state);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] sm:max-h-[85vh] overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="bg-slate-900 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between border-b border-slate-700">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-white">Generated CSS</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5 hidden sm:block">Copy and paste into your stylesheet</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-center text-slate-400 hover:text-white flex-shrink-0"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Code Content */}
        <div className="p-3 sm:p-6 max-h-[60vh] overflow-y-auto bg-slate-50">
          <div className="bg-slate-900 rounded-lg sm:rounded-xl p-3 sm:p-5 shadow-inner">
            <pre className="text-emerald-400 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
              {code}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 sm:px-6 py-3 sm:py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={handleCopy}
            className="flex-1 px-4 sm:px-5 py-2 sm:py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Code
              </>
            )}
          </button>
          <button
            onClick={onClose}
            className="px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodeModal;
