import { useMemo } from 'react';
import * as d3 from 'd3';
import { useMindmapStore } from '../store/mindmapStore';
import { findNode } from '../utils/treeHelpers';

export const useMindmapLayout = () => {
  const data = useMindmapStore(s => s.data);
  const viewRootId = useMindmapStore(s => s.viewRootId);
  const collapsedIds = useMindmapStore(s => s.collapsedIds);
  
  return useMemo(() => {
    // 1. Find the sub-tree based on viewRootId
    const subTreeData = findNode(data, viewRootId) || data;

    // 2. Clone to avoid mutation
    const root = d3.hierarchy(JSON.parse(JSON.stringify(subTreeData)));

    // 3. Apply collapse logic
    root.descendants().forEach((d) => {
      if (collapsedIds.has(d.data.id)) {
        d._children = d.children;
        d.children = null;
      }
    });

    const nodeHeight = 60;
    const nodeWidth = 240; 
    
    const treeLayout = d3.tree()
      .nodeSize([nodeHeight, nodeWidth])
      .separation((a, b) => (a.parent === b.parent ? 1.2 : 1.5));

    treeLayout(root);

    return {
      nodes: root.descendants(),
      links: root.links(),
      root 
    };
  }, [data, viewRootId, collapsedIds]);
};