import { useRef } from "react";
import { downloadMindmap } from "./utils/downloadMindmap";
import Toolbar from "./components/toolbar/Toolbar";
import MindmapCanvas from "./components/mindmap/MindmapCanvas";
import Sidebar from "./components/sidebar/Sidebar";
import { useMindmapStore } from "./store/mindmapStore";

export default function App() {
  const { isDarkMode } = useMindmapStore();
  const svgRef = useRef(null);

  return (
    <div className={`w-screen h-screen flex flex-col overflow-hidden ${
      isDarkMode ? "bg-slate-950" : "bg-slate-50"
    }`}>
      <Toolbar onDownload={() => downloadMindmap(svgRef.current)} />

      <main className="flex-1 relative overflow-hidden">
        <MindmapCanvas ref={svgRef} />
        <Sidebar />
      </main>
    </div>
  );
}
