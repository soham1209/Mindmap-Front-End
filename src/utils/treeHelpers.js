// src/utils/treeHelpers.js 
export const findNode = (root, id) => {
  if (root.id === id) return root;
  if (root.children) {
    for (const child of root.children) {
      const found = findNode(child, id);
      if (found) return found;
    }
  }
  return null;
};

export const findParent = (root, targetId) => {
  if (!root.children) return null;
  for (const child of root.children) {
    if (child.id === targetId) return root;
    const found = findParent(child, targetId);
    if (found) return found;
  }
  return null;
};

// Helper to update tree immutably
export const updateTree = (root, id, patch) => {
  if (root.id === id) return { ...root, ...patch };
  if (root.children) {
    return { ...root, children: root.children.map(c => updateTree(c, id, patch)) };
  }
  return root;
};

export const deleteFromTree = (root, id) => {
  if (root.id === id) return null; 
  if (root.children) {
    const newChildren = root.children
      .map(c => deleteFromTree(c, id))
      .filter(c => c !== null);
    return { ...root, children: newChildren };
  }
  return root;
};

export const addChildToTree = (root, parentId, newNode) => {
  if (root.id === parentId) {
    return { ...root, children: [...(root.children || []), newNode] };
  }
  if (root.children) {
    return { ...root, children: root.children.map(c => addChildToTree(c, parentId, newNode)) };
  }
  return root;
};

export const collectAllIds = (node, ids = []) => {
  ids.push(node.id);
  node.children?.forEach(c => collectAllIds(c, ids));
  return ids;
};