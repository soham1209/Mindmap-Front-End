// src/components/sidebar/ConfirmationModal.jsx
import { AlertTriangle } from 'lucide-react';
const ConfirmationModal = ({ 
  isOpen, 
  onConfirm, 
  onCancel, 
  isDarkMode 
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`w-80 p-6 rounded-2xl shadow-2xl transform transition-all scale-100 ${
        isDarkMode ? 'bg-slate-900 border border-slate-700 text-white' : 'bg-white text-slate-900'
      }`}>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`p-3 rounded-full ${isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-lg font-bold">Confirm Changes?</h3>
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Are you sure you want to save these changes to the node?
          </p>
          <div className="flex gap-3 w-full mt-2">
            <button 
              onClick={onCancel}
              className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 px-4 py-2 rounded-lg font-medium text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30 transition-all"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ConfirmationModal;