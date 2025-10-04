import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Task } from '../types';
import TaskCompletionAnimation from './TaskCompletionAnimation';

interface TaskListProps {
  tasks: Task[];
  onCompleteTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

const TaskList = ({ tasks, onCompleteTask, onDeleteTask }: TaskListProps) => {
  const [completingTask, setCompletingTask] = useState<Task | null>(null);

  const handleCompleteTask = (task: Task) => {
    setCompletingTask(task);
  };

  const handleAnimationComplete = () => {
    if (completingTask) {
      onCompleteTask(completingTask.id);
      setCompletingTask(null);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">✅</div>
        <h3 className="text-lg font-medium text-dark-text mb-2">No tasks yet</h3>
        <p className="text-dark-text-secondary">
          Add your first task using the + button
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.01 }}
            className="card group"
          >
            <div className="flex items-start justify-between">
              <Link
                to={`/task/${task.id}`}
                className="flex-1 space-y-2 hover:text-primary-orange transition-colors"
              >
                <h3 className="font-medium text-dark-text group-hover:text-primary-orange">
                  {task.title}
                </h3>
                
                {task.description && (
                  <p className="text-sm text-dark-text-secondary line-clamp-2">
                    {task.description}
                  </p>
                )}
                
                {task.subtasks.length > 0 && (
                  <div className="flex items-center space-x-2 text-xs text-dark-text-secondary">
                    <span>📋</span>
                    <span>
                      {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length} subtasks
                    </span>
                  </div>
                )}
              </Link>
              
              <div className="flex items-center space-x-2 ml-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCompleteTask(task)}
                  className="bg-primary-orange hover:bg-primary-orange-dark text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                >
                  Complete
                </motion.button>
                
                <button
                  onClick={() => {
                    if (confirm(`Delete "${task.title}"?`)) {
                      onDeleteTask(task.id);
                    }
                  }}
                  className="text-dark-text-secondary hover:text-red-400 transition-colors p-1"
                >
                  🗑️
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <TaskCompletionAnimation
        isVisible={!!completingTask}
        taskTitle={completingTask?.title || ''}
        onComplete={handleAnimationComplete}
      />
    </div>
  );
};

export default TaskList;
