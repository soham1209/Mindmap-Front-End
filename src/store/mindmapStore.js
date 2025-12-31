// src/store/mindmapStore.js
import {create} from "zustand";
import { INITIAL_DATA } from "../data/mindmapData";
import {
  findNode,
  findParent,
  updateTree,
  deleteFromTree,
  addChildToTree,
  collectAllIds,
} from "../utils/treeHelpers";

export const useMindmapStore = create((set, get) => ({
  data: INITIAL_DATA,
  viewRootId: INITIAL_DATA.id,
  collapsedIds: new Set(),
  selectedId: null,
  hoveredId: null,
  transform: { x: 0, y: 0, k: 1 },
  isDarkMode: false,
  pendingEdit: false,

  setData: (data) => set({ data }),

  toggleCollapse: (id) =>
    set((state) => {
      const newSet = new Set(state.collapsedIds);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return { collapsedIds: newSet };
    }),

  setCollapsed: (id, collapsed) =>
    set((state) => {
      const newSet = new Set(state.collapsedIds);
      if (collapsed) newSet.add(id);
      else newSet.delete(id);
      return { collapsedIds: newSet };
    }),

  selectNode: (id) => set({ selectedId: id }),
  setHovered: (id) => set({ hoveredId: id }),

  updateNode: (id, patch) =>
    set((state) => ({
      data: updateTree(state.data, id, patch),
    })),

  addNode: (parentId) =>
    set((state) => {
      const newNode = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).substring(2),
        title: "New Node",
        description: "Description pending...",
        children: [],
      };
      // Ensure parent is expanded so we can see the new child
      const newCollapsed = new Set(state.collapsedIds);
      newCollapsed.delete(parentId);

      return {
        data: addChildToTree(state.data, parentId, newNode),
        collapsedIds: newCollapsed,
        selectedId: newNode.id, // Auto select new node
        pendingEdit: true, // TRIGGER EDIT MODE
      };
    }),

  deleteNode: (id) =>
    set((state) => {
      if (id === state.data.id) return state; // Cannot delete root

      // If we delete the current View Root, reset view to main root
      const nextViewRootId =
        state.viewRootId === id ? state.data.id : state.viewRootId;

      return {
        data: deleteFromTree(state.data, id),
        selectedId: null,
        viewRootId: nextViewRootId,
      };
    }),

  setTransform: (t) => set({ transform: t }),

  expandAll: () => set({ collapsedIds: new Set() }),

  collapseAll: () =>
    set((state) => {
      const allIds = collectAllIds(state.data);
      const rootId = state.data.id;
      const toCollapse = new Set(allIds.filter((id) => id !== rootId));
      return { collapsedIds: toCollapse };
    }),

  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  drillDown: () =>
    set((state) => {
      if (state.selectedId) {
        // Reset transform to center when drilling down
        return {
          viewRootId: state.selectedId,
          transform: {
            x: window.innerWidth / 2 - 100,
            y: window.innerHeight / 2,
            k: 1,
          },
        };
      }
      return state;
    }),

  drillUp: () =>
    set((state) => {
      if (state.viewRootId === state.data.id) return state;
      const parent = findParent(state.data, state.viewRootId);
      if (parent) {
        return {
          viewRootId: parent.id,
          selectedId: parent.id, // Select parent when drilling up
          transform: {
            x: window.innerWidth / 2 - 100,
            y: window.innerHeight / 2,
            k: 1,
          },
        };
      }
      return state;
    }),

  setPendingEdit: (val) => set({ pendingEdit: val }),
}));
