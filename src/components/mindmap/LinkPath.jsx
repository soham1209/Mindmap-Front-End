// src/components/mindmap/LinkPath.jsx
import React, { useEffect, useRef } from 'react'; 
import * as d3 from 'd3';
import { useMindmapStore } from '../../store/mindmapStore';

const LinkPath = ({ link, isHighlighted }) => {
  const { isDarkMode } = useMindmapStore();
  const pathRef = useRef(null);

  useEffect(() => {
    const generator = d3.linkHorizontal()
      .x(d => d.y)
      .y(d => d.x);
    
    d3.select(pathRef.current)
      .transition().duration(400).ease(d3.easeCubicOut)
        .attr("d", generator(link));
  }, [link.source.x, link.source.y, link.target.x, link.target.y]);

  const normalColor = isDarkMode ? 'stroke-slate-700' : 'stroke-slate-300';
  const highlightColor = isDarkMode ? 'stroke-indigo-400' : 'stroke-indigo-500';

  return (
    <path
      ref={pathRef}
      className={`fill-none transition-all duration-300 ${isHighlighted ? highlightColor : normalColor}`}
      strokeWidth={isHighlighted ? 3 : 2}
      d=""
    />
  );
};
export default LinkPath;