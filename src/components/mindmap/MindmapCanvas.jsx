// src/components/mindmap/MindmapCanvas.jsx
import React, { useRef, useEffect, useMemo,forwardRef } from 'react';
import * as d3 from 'd3';
import { useMindmapStore } from '../../store/mindmapStore';
import {useMindmapLayout} from '../../hooks/useMindmapLayout';
import NodeGroup from './NodeGroup';
import LinkPath from './LinkPath';

const MindmapCanvas = forwardRef(
  (props, svgRef) => {

  const gRef = useRef(null);
  const { transform, setTransform, selectNode, selectedId, isDarkMode } = useMindmapStore();
  const { nodes, links } = useMindmapLayout();

  

  // Calculate highlighted path (Ancestors of selected node)
  const highlightedIds = useMemo(() => {
    const set = new Set();
    if (!selectedId) return set;

    const selectedNode = nodes.find(n => n.data.id === selectedId);
    if (!selectedNode) return set;

    let current = selectedNode;
    while (current) {
      set.add(current.data.id);
      current = current.parent;
    }
    return set;
  }, [selectedId, nodes]);

  useEffect(() => {
    if (!svgRef.current || !gRef.current) return;

    const zoom = d3.zoom()
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        setTransform(event.transform);
      });

    const selection = d3.select(svgRef.current);
    selection.call(zoom);
    
    // Check if initial transform is 0 (first load), then center
    if (transform.k === 1 && transform.x === 0 && transform.y === 0) {
       const initialTransform = d3.zoomIdentity
        .translate(window.innerWidth / 2 - 100, window.innerHeight / 2)
        .scale(1);
       selection.call(zoom.transform, initialTransform);
       setTransform(initialTransform);
    } else {
       const t = d3.zoomIdentity.translate(transform.x, transform.y).scale(transform.k);
    }

    return () => {
      selection.on(".zoom", null);
    };
  }, []); 

  // Sync D3 internal state when Store transform changes
  useEffect(() => {
    if (!svgRef.current) return;
    const selection = d3.select(svgRef.current);
    const current = d3.zoomTransform(svgRef.current);
    
    if (Math.abs(current.k - transform.k) > 0.001 ||
        Math.abs(current.x - transform.x) > 1 ||
        Math.abs(current.y - transform.y) > 1) {
          
        const newTransform = d3.zoomIdentity
          .translate(transform.x, transform.y)
          .scale(transform.k);
        selection.call(d3.zoom().transform, newTransform);
    }
  }, [transform.k, transform.x, transform.y]);

  return (
    <div className={`w-full h-full overflow-hidden relative transition-colors duration-500 cursor-grab active:cursor-grabbing ${isDarkMode ? 'bg-slate-950 selection:bg-indigo-500/30' : 'bg-slate-50 selection:bg-indigo-100'}`}>
      <svg 
        ref={svgRef}
        className="w-full h-full touch-none"
        onClick={() => selectNode(null)}
      >
        <defs>
           <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
             <path 
               d="M 40 0 L 0 0 0 40" 
               fill="none" 
               stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} 
               strokeWidth="1"
               className="transition-colors duration-500"
             />
           </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        <g 
          ref={gRef}
          transform={`translate(${transform.x},${transform.y}) scale(${transform.k})`}
          style={{ transition: 'transform 0.1s ease-out' }}
        >
          <g>
            {links.map((link) => (
              <LinkPath 
                key={`${link.source.data.id}-${link.target.data.id}`} 
                link={link} 
                isHighlighted={highlightedIds.has(link.target.data.id)} // Link belongs to target in tree
              />
            ))}
          </g>

          <g>
            {nodes.map((node) => (
              <NodeGroup 
                key={node.data.id} 
                node={node} 
                isHighlighted={highlightedIds.has(node.data.id)}
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
});

export default MindmapCanvas;