🧠 Interactive Mindmap Visualizer
=================================

📌 Project Overview
-------------------

**Interactive Mindmap Visualizer** is a modern, data-driven web application that allows users to explore, edit, and visualize hierarchical information in the form of an interactive mindmap.

The project focuses on:

*   Visualizing complex hierarchical data
    
*   Rich user interactions (zoom, pan, expand, edit)
    
*   Clean frontend architecture
    
*   Scalable, data-driven UI design
    

This project can be used for:

*   Knowledge mapping
    
*   Project planning
    
*   Learning visualizations
    
*   Strategy breakdowns
    
*   Documentation exploration
    

✨ Key Features
--------------

### 🗂 Mindmap Visualization

*   Displays hierarchical parent → child relationships
    
*   Auto-layout using D3
    
*   Clear, readable structure with unlimited depth
    

### 🖱 Interactive Exploration

*   Hover to view quick summaries
    
*   Click to select nodes
    
*   Highlight connected paths
    
*   Expand / collapse nodes
    
*   Drill down into subtrees
    
*   Reset / fit view
    

### ✏️ Editable Nodes

*   Edit node title, description, and color
    
*   Changes update instantly in the UI
    
*   No page reloads required
    

### 📌 Side Panel

*   Shows detailed information for the selected node
    
*   Supports inline editing
    
*   Keeps focus on content while navigating
    

### 🔍 Zoom & Pan

*   Smooth zooming and panning
    
*   Trackpad and mouse supported
    

### 🌗 Theme Support

*   Light and dark mode toggle
    

### ⬇️ Export (Bonus Feature)

*   Download the current mindmap view as a **PNG image**
    
*   Preserves layout, colors, and zoom state
    

🛠️ Tech Stack
--------------

### Core Technologies

*   **React** – Component-based UI rendering
    
*   **D3.js** – Layout calculation, hierarchy processing, zoom & pan
    
*   **Zustand** – Lightweight global state management
    
*   **Tailwind CSS** – Utility-first styling
    

### Supporting Libraries

*   **lucide-react** – Icon system
    
*   **html-to-image** – Image export functionality
    

🧱 Overall Architecture & Approach
----------------------------------

This project follows a **data-driven, unidirectional UI architecture** with a clear separation of concerns between **data**, **layout logic**, **state management**, and **UI rendering**.

### Architectural Principles

*   **Single Source of Truth**All mindmap data and UI state are stored in a centralized global store.
    
*   **Separation of Responsibilities**
    
    *   Data → Structure
        
    *   D3 → Math & layout
        
    *   React → Rendering & interaction
        
    *   Zustand → State coordination
        
*   **Predictable Data Flow**All changes propagate in a single direction:**Data → Layout → UI**
    

### High-Level Architecture
```
   Structured Data (JSON)
            ↓
  Zustand Global Store
            ↓  
D3 Layout Computation (hooks)
            ↓  
    React SVG Rendering
            ↓  
    User Interaction
            ↓  
    State Update (Zustand)
            ↺   
```

### Responsibility Breakdown
```

Layer                           Responsibility
JSON Data                       Defines node structure & hierarchy
Zustand                         Global state (nodes, selection, collapse, zoom, theme)
D3.js                           Layout calculation, hierarchy processing, zoom math
ReactSVG                        rendering & UI components
Tailwind                        CSSStyling & layout
```

🔄 Data Flow: From JSON to UI
-----------------------------

The entire mindmap is rendered dynamically from structured data using the following pipeline:

### 1️⃣ Data Definition

Mindmap content is defined in a structured JSON-like format.Each node includes:

*   id
    
*   title
    
*   description
    
*   optional metadata
    
*   children\[\]
    
```
{
  "id": "root",
  "title": "Product Launch",
  "children": [
    {
      "id": "marketing",
      "title": "Marketing",
      "children": []
    }
  ]
}
```

### 2️⃣ State Initialization (Zustand)

*   The JSON data is loaded into the Zustand store.
    
*   This store acts as the **single source of truth** for:
    
    *   Mindmap structure
        
    *   Selection state
        
    *   Collapsed nodes
        
    *   Zoom & pan transform
        
    *   Theme state
        

### 3️⃣ Layout Computation (D3)

*   A custom React hook consumes the data from the store.
    
*   D3:
    
    *   Converts data into a hierarchy
        
    *   Computes node positions
        
    *   Generates link relationships
        
*   **D3 does not manipulate the DOM directly**.
    

### 4️⃣ Rendering (React + SVG)

*   React receives layout output from D3.
    
*   Nodes and links are rendered as SVG elements.
    
*   Visual states (highlighting, collapse, selection) are derived from the store.
    

### 5️⃣ User Interaction & Updates

*   User actions (hover, click, edit, expand, zoom) update Zustand state.
    
*   State changes trigger:
    
    *   Layout recalculation (when required)
        
    *   Automatic UI re-render
        

UI logic never needs to change when data changes.

### 6️⃣ Export & Side Effects

*   Export functionality captures the rendered SVG.
    
*   Current layout, zoom, and visual state are preserved in the output image.
    

🚀 Getting Started
------------------

### Install dependencies
`   npm install   `

### Run locally
`   npm run dev   `

📸 Screenshots & Demo
---------------------

*   Screenshots demonstrate:
    
    *   Full mindmap view
    ![alt text](image-1.png)
        
    *   Hover for summary
    ![alt text](image-2.png)
        
    *   Node selection & side panel
    ![alt text](image-3.png)
        
    *   Expanded and collapsed states
    ![alt text](image-4.png)
        
*   A short demo video shows real-time interactions.
[Watch Video](https://youtu.be/YhnONsObu08)
    

🔮 Future Improvements
----------------------

*   JSON import / export
    
*   Node search functionality
    
*   Keyboard shortcuts
    
*   Persistence via backend or local storage
    
*   Multiple mindmaps support
    

📝 Notes
--------

*   Frontend-only project
    
*   State is currently stored in memory
    
*   Designed with scalability, clarity, and UX in mind
    

✅ Why This Project Matters
--------------------------

This project demonstrates:

*   Strong frontend fundamentals
    
*   Effective integration of React with D3
    
*   Thoughtful state management
    
*   Real-world UI problem solving
    
*   Clean, scalable code structure
    

Suitable for:

*   Personal portfolio
    
*   GitHub showcase
    
*   Frontend interviews
    
*   Case study discussions

**Soham Sonwane**  
Full Stack Developer  
📍 India