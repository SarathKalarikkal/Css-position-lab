import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Playground from "./pages/Playground";
import Documentation from "./pages/Documentation";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">
                  CSS Positioning Playground
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 hidden sm:block">
                  Learn and experiment with CSS positioning properties
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-white border-b border-slate-200">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6">
            <Navigation />
          </div>
        </div>

        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <Routes>
            <Route path="/" element={<Playground />} />
            <Route path="/docs" element={<Documentation />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
