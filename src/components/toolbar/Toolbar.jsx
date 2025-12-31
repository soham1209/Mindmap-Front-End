import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Focus,
  Maximize,
  Minimize,
  Moon,
  Plus,
  Sun,
  Trash2,
  Download,
} from "lucide-react";
import { useMindmapStore } from "../../store/mindmapStore";
const Toolbar = ({ onDownload }) => {
  const {
    addNode,
    deleteNode,
    selectedId,
    expandAll,
    collapseAll,
    setTransform,
    toggleTheme,
    isDarkMode,
    drillDown,
    drillUp,
    viewRootId,
    data,
  } = useMindmapStore();

  const handleResetZoom = () => {
    setTransform({ x: window.innerWidth / 2, y: window.innerHeight / 2, k: 1 });
  };

  const btnClass = `p-2 rounded-lg transition-colors ${
    isDarkMode
      ? "hover:bg-slate-800 text-slate-300 hover:text-white"
      : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
  }`;

  const containerClass = `absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 backdrop-blur-md shadow-lg rounded-xl p-2 border z-50 transition-colors duration-300 ${
    isDarkMode
      ? "bg-slate-900/90 border-slate-700"
      : "bg-white/90 border-slate-200"
  }`;

  const dividerClass = `border-r pr-2 mr-1 ${
    isDarkMode ? "border-slate-700" : "border-slate-200"
  }`;

  // Drill availability
  const canDrillDown = selectedId && selectedId !== viewRootId;
  const canDrillUp = viewRootId !== data.id;

  return (
    <div className={containerClass}>
      <div className={dividerClass}>
        <button
          onClick={handleResetZoom}
          title="Reset View"
          className={btnClass}
        >
          <Focus size={18} />
        </button>
      </div>

      <div className={dividerClass}>
        <button
          onClick={drillUp}
          disabled={!canDrillUp}
          title="Drill Up (Go to Parent)"
          className={`p-2 rounded-lg transition-colors ${
            !canDrillUp ? "opacity-30 cursor-not-allowed" : ""
          } ${
            isDarkMode
              ? "hover:bg-slate-800 text-slate-300"
              : "hover:bg-slate-100 text-slate-600"
          }`}
        >
          <ArrowUpFromLine size={18} />
        </button>
        <button
          onClick={drillDown}
          disabled={!canDrillDown}
          title="Drill Down (Focus Node)"
          className={`p-2 rounded-lg transition-colors ${
            !canDrillDown ? "opacity-30 cursor-not-allowed" : ""
          } ${
            isDarkMode
              ? "hover:bg-slate-800 text-slate-300"
              : "hover:bg-slate-100 text-slate-600"
          }`}
        >
          <ArrowDownToLine size={18} />
        </button>
      </div>

      <div className={dividerClass}>
        <button onClick={expandAll} title="Expand All" className={btnClass}>
          <Maximize size={18} />
        </button>
        <button onClick={collapseAll} title="Collapse All" className={btnClass}>
          <Minimize size={18} />
        </button>
      </div>

      <div className={dividerClass}>
        <button
          onClick={() => selectedId && addNode(selectedId)}
          disabled={!selectedId}
          title="Add Child Node"
          className={`p-2 rounded-lg transition-colors ${
            !selectedId ? "opacity-30 cursor-not-allowed" : ""
          } ${
            isDarkMode
              ? "hover:bg-indigo-900/50 hover:text-indigo-400 text-slate-300"
              : "hover:bg-indigo-50 hover:text-indigo-600 text-slate-600"
          }`}
        >
          <Plus size={18} />
        </button>
        <button
          onClick={() => selectedId && deleteNode(selectedId)}
          disabled={!selectedId}
          title="Delete Node"
          className={`p-2 rounded-lg transition-colors ${
            !selectedId ? "opacity-30 cursor-not-allowed" : ""
          } ${
            isDarkMode
              ? "hover:bg-red-900/50 hover:text-red-400 text-slate-300"
              : "hover:bg-red-50 hover:text-red-600 text-slate-600"
          }`}
        >
          <Trash2 size={18} />
        </button>
        <button
          onClick={onDownload}
          title="Download Mindmap"
          className={btnClass}
        >
          <Download size={18} />
        </button>
      </div>

      <div>
        <button onClick={toggleTheme} title="Toggle Theme" className={btnClass}>
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
};
export default Toolbar;
