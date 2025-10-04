import { motion, AnimatePresence } from 'framer-motion';
import { Subtask } from '../types';

interface SubtaskListProps {
  subtasks: Subtask[];
  onToggleSubtask: (subtaskId: string) => void;
  onDeleteSubtask: (subtaskId: string) => void;
}

const SubtaskList = ({ subtasks, onToggleSubtask, onDeleteSubtask }: SubtaskListProps) => {
  if (subtasks.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-3xl mb-3">📋</div>
        <p className="text-dark-text-secondary">
          No subtasks yet. Add one above to break down this task.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence>
        {subtasks.map((subtask) => (
          <motion.div
            key={subtask.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center space-x-3 p-3 bg-dark-bg rounded-lg group"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onToggleSubtask(subtask.id)}
              className={`
                w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                ${subtask.completed 
                  ? 'bg-primary-orange border-primary-orange text-white' 
                  : 'border-dark-text-secondary hover:border-primary-orange'
                }
              `}
            >
              {subtask.completed && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-xs"
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
            
            <span
              className={`
                flex-1 transition-all
                ${subtask.completed 
                  ? 'text-dark-text-secondary line-through' 
                  : 'text-dark-text'
                }
              `}
            >
              {subtask.title}
            </span>
            
            <button
              onClick={() => {
                if (confirm(`Delete subtask "${subtask.title}"?`)) {
                  onDeleteSubtask(subtask.id);
                }
              }}
              className="opacity-0 group-hover:opacity-100 text-dark-text-secondary hover:text-red-400 transition-all p-1"
            >
              🗑️
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default SubtaskList;

