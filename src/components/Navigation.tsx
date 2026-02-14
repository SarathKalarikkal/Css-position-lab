import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="flex border-b border-slate-200">
      <Link
        to="/"
        className={`px-6 py-3 text-sm font-medium transition-colors relative ${
          isActive("/")
            ? "text-slate-900"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        Playground
        {isActive("/") && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900"></div>
        )}
      </Link>
      <Link
        to="/docs"
        className={`px-6 py-3 text-sm font-medium transition-colors relative ${
          isActive("/docs")
            ? "text-slate-900"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        Documentation
        {isActive("/docs") && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900"></div>
        )}
      </Link>
    </nav>
  );
};

export default Navigation;
