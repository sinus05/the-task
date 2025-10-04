import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from '../hooks/useAppData';
import SubtaskList from '../components/SubtaskList';

interface TaskDetailPageProps extends ReturnType<typeof useAppData> {}

const TaskDetailPage = (props: TaskDetailPageProps) => {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDescription, setEditedDescription] = useState('');
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const task = props.data.tasks.find(t => t.id === taskId);
  const topic = task ? props.data.topics.find(t => t.id === task.topicId) : null;

  useEffect(() => {
    if (task) {
      setEditedTitle(task.title);
      setEditedDescription(task.description || '');
    }
  }, [task]);

  if (!task || !topic) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">❓</div>
        <h2 className="text-xl font-semibold text-dark-text mb-2">Task not found</h2>
        <p className="text-dark-text-secondary mb-6">
          The task you're looking for doesn't exist or may have been deleted.
        </p>
        <Link to="/" className="btn-primary">
          Back to Tasks
        </Link>
      </div>
    );
  }

  const handleSave = () => {
    if (editedTitle.trim()) {
      props.updateTask(task.id, {
        title: editedTitle.trim(),
        description: editedDescription.trim() || undefined,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedTitle(task.title);
    setEditedDescription(task.description || '');
    setIsEditing(false);
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSubtaskTitle.trim()) {
      props.addSubtask(task.id, newSubtaskTitle.trim());
      setNewSubtaskTitle('');
    }
  };

  const handleCompleteTask = () => {
    props.completeTask(task.id);
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-4 sm:space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center space-x-2 text-dark-text-secondary hover:text-primary-orange transition-colors"
        >
          <span>←</span>
          <span>Back to {topic.name}</span>
        </Link>
        
        <div className="flex items-center space-x-2">
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-secondary text-sm"
            >
              <span className="sm:hidden">✏️</span>
              <span className="hidden sm:inline">✏️ Edit</span>
            </button>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCompleteTask}
            className="btn-primary"
          >
            <span className="sm:hidden">✅</span>
            <span className="hidden sm:inline">✅ Complete Task</span>
          </motion.button>
        </div>
      </div>

      {/* Task Content */}
      <div className="card space-y-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-primary-orange text-white text-sm rounded-full">
              {topic.name}
            </span>
            <span className="text-dark-text-secondary text-sm">
              Created {task.createdAt.toLocaleDateString()}
            </span>
          </div>

          {/* Title */}
          <div>
            {isEditing ? (
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="input w-full text-2xl font-bold"
                placeholder="Task title"
              />
            ) : (
              <h1 className="text-2xl sm:text-3xl font-bold text-dark-text">{task.title}</h1>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-medium text-dark-text mb-3">Description</h3>
            {isEditing ? (
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                className="input w-full h-32 resize-none"
                placeholder="Add a description for this task..."
              />
            ) : (
              <div className="min-h-[2rem]">
                {task.description ? (
                  <p className="text-dark-text-secondary whitespace-pre-wrap">
                    {task.description}
                  </p>
                ) : (
                  <p className="text-dark-text-secondary italic">
                    No description added yet.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Edit Actions */}
          <AnimatePresence>
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex space-x-3 pt-2 border-t border-dark-bg-lighter"
              >
                <button onClick={handleSave} className="btn-primary flex-1">
                  Save Changes
                </button>
                <button onClick={handleCancel} className="btn-secondary flex-1">
                  Cancel
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Subtasks */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-dark-text">Subtasks</h2>
          <span className="text-dark-text-secondary text-sm">
            {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length} completed
          </span>
        </div>

        <SubtaskList
          subtasks={task.subtasks}
          onToggleSubtask={(subtaskId) => props.toggleSubtask(task.id, subtaskId)}
          onDeleteSubtask={(subtaskId) => props.deleteSubtask(task.id, subtaskId)}
        />

        <form onSubmit={handleAddSubtask} className="flex space-x-3">
          <input
            type="text"
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            placeholder="Add a subtask..."
            className="input flex-1"
          />
          <button type="submit" className="btn-primary">
            Add
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default TaskDetailPage;
