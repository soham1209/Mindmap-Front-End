// src/components/mindmap/NodeGroup.jsx
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useMindmapStore } from '../../store/mindmapStore';

const NodeGroup = ({ node, isHighlighted }) => {
  const { selectedId, selectNode, toggleCollapse, collapsedIds, isDarkMode, hoveredId, setHovered } = useMindmapStore();
  
  const isSelected = selectedId === node.data.id;
  const isHovered = hoveredId === node.data.id;
  
  const hasChildren = node.data.children && node.data.children.length > 0;
  const isCollapsed = collapsedIds.has(node.data.id);
  const canExpand = hasChildren || node._children; 
  
  const gRef = useRef(null);

  useEffect(() => {
    d3.select(gRef.current)
      .transition().duration(400).ease(d3.easeCubicOut)
      .attr("transform", `translate(${node.y},${node.x})`);
  }, [node.x, node.y]);

  const handleNodeClick = (e) => {
    e.stopPropagation();
    selectNode(node.data.id);
  };

  const handleToggle = (e) => {
    e.stopPropagation();
    toggleCollapse(node.data.id);
  };

  // Color Logic
  const defaultFill = isDarkMode ? '#1e293b' : '#ffffff';
  const defaultStroke = isDarkMode ? '#475569' : '#cbd5e1';
  
  const fillColor = node.data.color || (node.depth === 0 ? "#4f46e5" : defaultFill);
  let strokeColor = node.data.color || defaultStroke;
  
  // Highlight override for stroke
  if (isHighlighted && !node.data.color && node.depth !== 0) {
    strokeColor = isDarkMode ? '#818cf8' : '#6366f1'; // Indigo-400/500
  }

  // Label Style
  let labelBg = isSelected 
    ? 'bg-indigo-100 text-indigo-900 border-indigo-200' 
    : (isDarkMode ? 'bg-slate-900/90 text-slate-200 border-slate-700 shadow-slate-900/20' : 'bg-white/80 text-slate-800 border-slate-100 shadow-sm');
  
  // Apply highlight style to label if in path but not selected
  if (isHighlighted && !isSelected) {
    labelBg = isDarkMode ? 'border-indigo-500/50 text-indigo-100 bg-slate-800' : 'border-indigo-200 text-indigo-700 bg-indigo-50';
  }

  // Tooltip Style
  const tooltipBg = isDarkMode ? 'bg-slate-800/95 text-slate-200 border-slate-700' : 'bg-white/95 text-slate-700 border-slate-200';

  return (
    <g 
      ref={gRef} 
      className="cursor-pointer"
      onClick={handleNodeClick}
      onMouseEnter={() => setHovered(node.data.id)}
      onMouseLeave={() => setHovered(null)}
      transform={`translate(${node.y},${node.x})`}
    >
      {/* Selected Glow */}
      {isSelected && (
        <circle r={28} className="fill-indigo-500/20 animate-pulse" />
      )}
      
      {/* Path Highlight Glow (static) */}
      {(isHighlighted && !isSelected) && (
        <circle r={25} className="fill-indigo-400/10" />
      )}

      <circle 
        r={20} 
        fill={fillColor} 
        stroke={strokeColor}
        strokeWidth={isSelected ? 3 : (isHighlighted ? 2.5 : 2)}
        className="transition-colors duration-300"
      />
      
      <foreignObject x={-10} y={-10} width={20} height={20} className="pointer-events-none">
        <div className={`w-full h-full flex items-center justify-center text-xs font-bold ${
          node.depth === 0 || node.data.color ? 'text-white' : (isDarkMode ? 'text-slate-300' : 'text-slate-600')
        }`}>
          {node.data.children ? null : ''}
        </div>
      </foreignObject>

      {canExpand && (
        <g 
          onClick={handleToggle} 
          className="cursor-pointer hover:scale-125 transition-transform"
          transform="translate(20, 0)"
        >
          <circle r={8} fill={isDarkMode ? '#0f172a' : 'white'} stroke={strokeColor} strokeWidth={1} />
          <text 
            textAnchor="middle" 
            dy={3} 
            fontSize={10} 
            fill={strokeColor} 
            className="select-none font-bold"
          >
            {isCollapsed ? '+' : '-'}
          </text>
        </g>
      )}

      {/* Main Title Label */}
      <foreignObject 
        x={-100} 
        y={28} 
        width={200} 
        height={40} 
        className="overflow-visible pointer-events-none"
      >
         <div className={`flex flex-col items-center text-center transition-opacity duration-300 ${isCollapsed && node.depth > 0 ? 'opacity-50' : 'opacity-100'}`}>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-md border transition-colors duration-300 ${labelBg}`}>
              {node.data.title}
            </span>
         </div>
      </foreignObject>

      {/* Hover Tooltip (Short Summary) */}
      {(isHovered && !isSelected && node.data.description) && (
        <foreignObject 
          x={-125} 
          y={-100} 
          width={250} 
          height={80} 
          className="overflow-visible pointer-events-none z-50"
        >
           <div className="flex flex-col items-center justify-end h-full pb-2 animate-in fade-in zoom-in-95 duration-200">
              <div className={`text-[10px] px-3 py-2 rounded-lg border shadow-xl backdrop-blur-sm max-w-55 text-center line-clamp-3 leading-tight ${tooltipBg}`}>
                 {node.data.description}
                 <div className={`absolute -bottom-1.25 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border-b border-r ${
                    isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                 }`}></div>
              </div>
           </div>
        </foreignObject>
      )}
    </g>
  );
};
export default NodeGroup;