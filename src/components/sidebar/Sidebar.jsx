// src/components/sidebar/Sidebar.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { Check, Edit2, Info, X } from 'lucide-react';
import { useMindmapStore } from '../../store/mindmapStore';
import { findNode } from '../../utils/treeHelpers';
import ConfirmationModal from '../sidebar/ConfirmationModal';

const Sidebar = () => {
  const { selectedId, data, updateNode, isDarkMode, pendingEdit, setPendingEdit } = useMindmapStore();

  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', color: '' });

  const selectedNode = useMemo(() => {
    if (!selectedId) return null;
    return findNode(data, selectedId);
  }, [data, selectedId]);

  useEffect(() => {
    if (selectedNode) {
      if (pendingEdit) {
        setIsEditing(true);
        setPendingEdit(false);
      } else {
        setIsEditing(false);
      }
      
      setShowConfirm(false);
      setFormData({
        title: selectedNode.title,
        description: selectedNode.description,
        color: selectedNode.color || ''
      });
    }
  }, [selectedNode?.id]); 

  const handleSaveClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmSave = () => {
    if (selectedId) {
      updateNode(selectedId, formData);
      setIsEditing(false);
      setShowConfirm(false);
    }
  };

  const handleCancelEdit = () => {
    // Revert changes
    if (selectedNode) {
      setFormData({
        title: selectedNode.title,
        description: selectedNode.description,
        color: selectedNode.color || ''
      });
    }
    setIsEditing(false);
  };

  const panelClass = `absolute right-4 top-4 bottom-4 w-80 shadow-xl rounded-2xl border flex flex-col overflow-hidden animate-in slide-in-from-right-10 fade-in duration-300 transition-colors duration-300 z-40 ${
    isDarkMode 
      ? 'bg-slate-900/95 border-slate-700 text-slate-100' 
      : 'bg-white/95 border-slate-200 text-slate-900'
  }`;

  const inputClass = `w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium ${
    isDarkMode 
      ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' 
      : 'bg-slate-50 border-slate-200 text-slate-900'
  }`;

  const labelClass = `text-xs font-bold uppercase tracking-wider mb-2 block ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`;

  if (!selectedNode) {
    return null;
  }

  return (
    <>
      <ConfirmationModal 
        isOpen={showConfirm} 
        onConfirm={handleConfirmSave} 
        onCancel={() => setShowConfirm(false)}
        isDarkMode={isDarkMode}
      />
      
      <div className={panelClass}>
        {/* Header */}
        <div className={`p-4 border-b flex justify-between items-center ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-slate-50/50'}`}>
          <div className="flex items-center gap-2 text-indigo-500">
            <Info size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">
              {isEditing ? 'Editing Node' : 'Node Details'}
            </span>
          </div>
          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className={`p-1.5 rounded-md transition-colors ${
                isDarkMode 
                  ? 'hover:bg-slate-800 text-slate-400 hover:text-indigo-400' 
                  : 'hover:bg-slate-200 text-slate-400 hover:text-indigo-600'
              }`}
              title="Edit Node"
            >
              <Edit2 size={16} />
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          
          {/* TITLE SECTION */}
          <div>
            <label className={labelClass}>Title</label>
            {isEditing ? (
              <input 
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={inputClass}
                autoFocus
              />
            ) : (
              <h2 className="text-xl font-bold leading-tight wrap-break-words">
                {selectedNode.title}
              </h2>
            )}
          </div>

          {/* DESCRIPTION SECTION */}
          <div>
            <label className={labelClass}>Description</label>
            {isEditing ? (
              <textarea 
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={`${inputClass} text-sm resize-none`}
              />
            ) : (
              <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {selectedNode.description || <span className="italic opacity-50">No description provided.</span>}
              </p>
            )}
          </div>

          {/* COLOR SECTION */}
          <div>
             <label className={labelClass}>Color Tag</label>
             {isEditing ? (
               <div className="flex gap-2 flex-wrap">
                 {['#4f46e5', '#0891b2', '#ca8a04', '#be185d', '#16a34a', '#475569'].map(c => (
                   <button
                    key={c}
                    onClick={() => setFormData({ ...formData, color: c })}
                    className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                      formData.color === c 
                        ? (isDarkMode ? 'border-white' : 'border-slate-800') 
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c }}
                   />
                 ))}
               </div>
             ) : (
               <div className="flex items-center gap-3">
                 <div 
                   className="w-6 h-6 rounded-full border border-black/10 shadow-sm"
                   style={{ backgroundColor: selectedNode.color || '#4f46e5' }}
                 />
                 <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                   {selectedNode.color ? 'Custom Color' : 'Default Color'}
                 </span>
               </div>
             )}
          </div>
        </div>

        {/* Footer Actions */}
        {isEditing && (
          <div className={`p-4 border-t flex gap-3 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
             <button 
               onClick={handleCancelEdit}
               className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                 isDarkMode 
                   ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' 
                   : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
               }`}
             >
               <X size={16} /> Cancel
             </button>
             <button 
               onClick={handleSaveClick}
               className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 transition-all"
             >
               <Check size={16} /> Save
             </button>
          </div>
        )}
      </div>
    </>
  );
};
export default Sidebar;